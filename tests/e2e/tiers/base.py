"""Shared unittest base class with isolated BrowserContext per test."""

from __future__ import annotations

import unittest
from typing import Optional

from playwright.sync_api import BrowserContext, Page

from browser import PageTelemetry, SharedBrowserManager, get_shared_browser
from config import DESKTOP_VIEWPORT, RuntimeTarget, get_runtime_target
from helpers import build_url_with_params, wait_for_portal_ready


class BaseE2ETestCase(unittest.TestCase):
    """Base test case providing fresh isolated Playwright BrowserContext & error checks."""

    _fallback_mgr: Optional[SharedBrowserManager] = None

    @classmethod
    def setUpClass(cls) -> None:
        super().setUpClass()
        if get_shared_browser() is None:
            mgr = SharedBrowserManager()
            mgr.start()
            cls._fallback_mgr = mgr

    @classmethod
    def tearDownClass(cls) -> None:
        if cls._fallback_mgr is not None:
            cls._fallback_mgr.stop()
            cls._fallback_mgr = None
        super().tearDownClass()

    def _browser_mgr(self) -> SharedBrowserManager:
        mgr = get_shared_browser() or self._fallback_mgr
        if mgr is None:
            raise RuntimeError("No SharedBrowserManager available.")
        return mgr

    def open_portal(
        self,
        viewport: Optional[dict[str, int]] = None,
        query_params: Optional[dict[str, str]] = None,
        check_errors_on_teardown: bool = True,
    ) -> tuple[BrowserContext, Page, PageTelemetry]:
        target: RuntimeTarget = get_runtime_target()
        vp = viewport or DESKTOP_VIEWPORT
        url = (
            build_url_with_params(target.base_url, **query_params)
            if query_params
            else target.base_url
        )
        context, page, telemetry = self._browser_mgr().new_session(
            portal_url=url,
            viewport=vp,
            default_timeout_ms=target.default_timeout_ms,
            nav_timeout_ms=target.nav_timeout_ms,
        )

        def _cleanup() -> None:
            try:
                if check_errors_on_teardown:
                    errs = telemetry.summary_errors()
                    if errs:
                        self.fail(
                            "Unexpected browser/network runtime errors:\n"
                            + "\n".join(errs)
                        )
            finally:
                context.close()

        self.addCleanup(_cleanup)

        resp = page.goto(url, wait_until="domcontentloaded")
        self.assertIsNotNone(resp, f"Navigation returned None for {url}")
        assert resp is not None
        self.assertEqual(resp.status, 200, f"Expected HTTP 200 for {url}, got {resp.status}")
        wait_for_portal_ready(page)
        return context, page, telemetry
