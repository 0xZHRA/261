"""Resilient Playwright browser launcher, context isolation, and error collectors."""

from __future__ import annotations

import glob
import os
from dataclasses import dataclass, field
from typing import Any, Optional
from urllib.parse import urlparse

from playwright.sync_api import Browser, BrowserContext, Page, Playwright, sync_playwright


_EXTERNAL_THIRD_PARTY_HOSTS = (
    "cdn.jsdelivr.net",
    "fonts.googleapis.com",
    "fonts.gstatic.com",
    "www.youtube.com",
    "youtube.com",
    "i.ytimg.com",
)


def _is_benign_external_failure(url: str) -> bool:
    if not url:
        return False
    parsed = urlparse(url)
    host = (parsed.hostname or "").lower()
    return any(host == h or host.endswith("." + h) for h in _EXTERNAL_THIRD_PARTY_HOSTS)


def _is_favicon_url(url: str) -> bool:
    parsed = urlparse(url or "")
    return parsed.path.rstrip("/").endswith("favicon.ico")


def launch_browser(p: Playwright, verbose: bool = False) -> tuple[Browser, str]:
    """Launch headless Chromium using deterministic fallback order."""
    launch_args = ["--no-first-run", "--disable-gpu", "--disable-dev-shm-usage"]
    errors: list[str] = []

    env_path = os.environ.get("COE202_E2E_BROWSER_PATH", "").strip()
    if env_path:
        try:
            browser = p.chromium.launch(
                headless=True, executable_path=env_path, args=launch_args
            )
            return browser, f"env:{env_path}"
        except Exception as exc:
            errors.append(f"COE202_E2E_BROWSER_PATH({env_path}): {exc}")

    for channel in ("chrome", "msedge"):
        try:
            browser = p.chromium.launch(headless=True, channel=channel, args=launch_args)
            return browser, f"channel:{channel}"
        except Exception as exc:
            errors.append(f"channel={channel}: {exc}")

    local_app_data = os.environ.get("LOCALAPPDATA", "")
    if local_app_data:
        pattern = os.path.join(
            local_app_data, "ms-playwright", "chromium-*", "chrome-win64", "chrome.exe"
        )
        candidates = sorted(glob.glob(pattern), reverse=True)
        for exe in candidates:
            try:
                browser = p.chromium.launch(
                    headless=True, executable_path=exe, args=launch_args
                )
                return browser, f"executable:{exe}"
            except Exception as exc:
                errors.append(f"executable({exe}): {exc}")

    try:
        browser = p.chromium.launch(headless=True, args=launch_args)
        return browser, "chromium:default"
    except Exception as exc:
        errors.append(f"chromium:default: {exc}")

    raise RuntimeError(
        "Unable to launch any Playwright Chromium browser. Attempts:\n"
        + "\n".join(f"  - {e}" for e in errors)
    )


@dataclass
class PageTelemetry:
    portal_origin: str
    page_errors: list[str] = field(default_factory=list)
    console_errors: list[str] = field(default_factory=list)
    http_failures: list[str] = field(default_factory=list)
    external_warnings: list[str] = field(default_factory=list)

    def attach(self, page: Page) -> None:
        def on_pageerror(err: Any) -> None:
            self.page_errors.append(str(err))

        def on_console(msg: Any) -> None:
            if msg.type != "error":
                return
            text = msg.text or ""
            loc = msg.location or {}
            loc_url = loc.get("url", "") if isinstance(loc, dict) else ""
            # Ignore external CDN offline resource error logs; same-origin errors always fail
            if loc_url and _is_benign_external_failure(loc_url):
                self.external_warnings.append(f"console.error({loc_url}): {text}")
                return
            if "Failed to load resource" in text and any(
                h in text for h in _EXTERNAL_THIRD_PARTY_HOSTS
            ):
                self.external_warnings.append(text)
                return
            if "favicon.ico" in text or _is_favicon_url(loc_url):
                return
            self.console_errors.append(f"{text} [{loc_url}]".strip())

        def on_response(resp: Any) -> None:
            status = resp.status
            url = resp.url
            if status < 400:
                return
            if _is_favicon_url(url):
                return
            if _is_benign_external_failure(url):
                self.external_warnings.append(f"HTTP {status} external: {url}")
                return
            self.http_failures.append(f"HTTP {status}: {url}")

        page.on("pageerror", on_pageerror)
        page.on("console", on_console)
        page.on("response", on_response)

    def summary_errors(self) -> list[str]:
        errs: list[str] = []
        errs.extend(f"pageerror: {e}" for e in self.page_errors)
        errs.extend(f"console.error: {e}" for e in self.console_errors)
        errs.extend(f"http_error: {e}" for e in self.http_failures)
        return errs


class SharedBrowserManager:
    """Keeps one Playwright Browser alive across tests, isolating via BrowserContext."""

    def __init__(self, verbose: bool = False):
        self.verbose = verbose
        self._pw: Optional[Playwright] = None
        self.browser: Optional[Browser] = None
        self.browser_label: str = ""

    def start(self) -> "SharedBrowserManager":
        if self._pw is None:
            self._pw = sync_playwright().start()
            self.browser, self.browser_label = launch_browser(self._pw, verbose=self.verbose)
        return self

    def new_session(
        self,
        portal_url: str,
        viewport: dict[str, int],
        default_timeout_ms: int = 5000,
        nav_timeout_ms: int = 15000,
    ) -> tuple[BrowserContext, Page, PageTelemetry]:
        if self.browser is None:
            self.start()
        assert self.browser is not None
        context = self.browser.new_context(viewport=viewport)
        context.set_default_timeout(default_timeout_ms)
        context.set_default_navigation_timeout(nav_timeout_ms)
        page = context.new_page()
        parsed = urlparse(portal_url)
        origin = f"{parsed.scheme}://{parsed.netloc}" if parsed.scheme and parsed.netloc else ""
        telemetry = PageTelemetry(portal_origin=origin)
        telemetry.attach(page)
        return context, page, telemetry

    def stop(self) -> None:
        if self.browser is not None:
            try:
                self.browser.close()
            finally:
                self.browser = None
        if self._pw is not None:
            try:
                self._pw.stop()
            finally:
                self._pw = None

    def __enter__(self) -> "SharedBrowserManager":
        return self.start()

    def __exit__(self, exc_type, exc, tb) -> None:
        self.stop()


_SHARED_BROWSER: Optional[SharedBrowserManager] = None


def set_shared_browser(mgr: Optional[SharedBrowserManager]) -> None:
    global _SHARED_BROWSER
    _SHARED_BROWSER = mgr


def get_shared_browser() -> Optional[SharedBrowserManager]:
    return _SHARED_BROWSER
