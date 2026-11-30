"""Deterministic Playwright wait helpers, KaTeX checks, scroll metrics, and PIL red-mark verification."""

from __future__ import annotations

import io
import re
from typing import Any
from urllib.parse import urlparse, urlunparse, parse_qsl, urlencode

from PIL import Image
from playwright.sync_api import Locator, Page


def build_url_with_params(base_url: str, **params: str) -> str:
    parsed = urlparse(base_url)
    existing = dict(parse_qsl(parsed.query, keep_blank_values=True))
    existing.update({k: v for k, v in params.items() if v is not None})
    new_query = urlencode(existing)
    return urlunparse(
        (parsed.scheme, parsed.netloc, parsed.path, parsed.params, new_query, parsed.fragment)
    )


def wait_for_portal_ready(page: Page, timeout_ms: int = 8000) -> None:
    page.wait_for_function(
        """() => {
            if (document.readyState !== 'complete') return false;
            const bar = document.getElementById('scrollProgressBar');
            const notes = document.getElementById('notesView');
            const eb = document.getElementById('exambankView');
            const m2 = document.getElementById('major2View');
            return Boolean(bar && notes && eb && m2);
        }""",
        timeout=timeout_ms,
    )


def wait_for_katex_settled(page: Page, timeout_ms: int = 3500) -> bool:
    """Wait up to timeout_ms for KaTeX CDN if available; returns True if KaTeX rendered."""
    try:
        page.wait_for_function(
            """() => typeof window.renderMathInElement === 'function' || document.querySelectorAll('.katex').length > 0""",
            timeout=timeout_ms,
        )
        return True
    except Exception:
        return False


def get_visible_views(page: Page) -> dict[str, bool]:
    return page.evaluate(
        """() => {
            const isVis = (id) => {
                const el = document.getElementById(id);
                if (!el) return false;
                const st = getComputedStyle(el);
                return st.display !== 'none' && st.visibility !== 'hidden';
            };
            return {
                notes: isVis('notesView'),
                exambank: isVis('exambankView'),
                major2: isVis('major2View'),
            };
        }"""
    )


def switch_tab_via_button(page: Page, tab: str) -> None:
    btn_map = {
        "notes": "#btnNotes",
        "exambank": "#btnExams",
        "major2": "#btnMajor2",
    }
    view_map = {
        "notes": "notesView",
        "exambank": "exambankView",
        "major2": "major2View",
    }
    selector = btn_map[tab]
    target_view = view_map[tab]
    page.locator(selector).click()
    page.wait_for_function(
        """(vid) => {
            const el = document.getElementById(vid);
            return el && getComputedStyle(el).display !== 'none';
        }""",
        arg=target_view,
        timeout=5000,
    )


def select_topic_via_modal(page: Page, vid: str) -> None:
    btn = page.locator("#btnTopicSelect")
    if not btn.is_visible():
        switch_tab_via_button(page, "notes")
    btn.click()
    page.wait_for_function(
        """() => {
            const m = document.getElementById('topicsModalOverlay');
            return m && getComputedStyle(m).display !== 'none';
        }""",
        timeout=4000,
    )
    item = page.locator(f"#topicsModalOverlay .topic-sheet-item[data-vid='{vid}']")
    item.click()
    page.wait_for_function(
        """(targetVid) => {
            const sec = document.getElementById('page-' + targetVid);
            const modal = document.getElementById('topicsModalOverlay');
            return sec && getComputedStyle(sec).display !== 'none' &&
                   (!modal || getComputedStyle(modal).display === 'none');
        }""",
        arg=vid,
        timeout=5000,
    )


def scroll_to_and_measure_bar(
    page: Page,
    fraction: float,
    expect_min_pct: float | None = None,
    expect_max_pct: float | None = None,
    timeout_ms: int = 4000,
) -> dict[str, float]:
    """Scroll to fraction [0.0..1.0] of scrollable height and wait deterministically for #scrollProgressBar."""
    page.evaluate(
        """(frac) => {
            const maxY = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
            const y = frac >= 1 ? document.documentElement.scrollHeight : Math.round(maxY * frac);
            window.scrollTo(0, y);
            window.dispatchEvent(new Event('scroll'));
        }""",
        fraction,
    )

    page.wait_for_function(
        """([lo, hi]) => {
            const bar = document.getElementById('scrollProgressBar');
            if (!bar) return false;
            const inlineW = bar.style.width || '';
            const pct = inlineW.endsWith('%')
                ? parseFloat(inlineW)
                : (bar.getBoundingClientRect().width / Math.max(1, window.innerWidth)) * 100;
            if (Number.isNaN(pct)) return false;
            if (lo !== null && pct < lo) return false;
            if (hi !== null && pct > hi) return false;
            return true;
        }""",
        arg=[expect_min_pct, expect_max_pct],
        timeout=timeout_ms,
    )

    # Wait for CSS width transition / rAF settle by checking pixel/style ratio
    metrics = page.evaluate(
        """() => {
            const bar = document.getElementById('scrollProgressBar');
            const rect = bar.getBoundingClientRect();
            const inlineW = bar.style.width || '';
            const stylePct = inlineW.endsWith('%') ? parseFloat(inlineW) : null;
            const visualPct = (rect.width / Math.max(1, window.innerWidth)) * 100;
            return {
                scrollY: window.scrollY,
                scrollHeight: document.documentElement.scrollHeight,
                innerHeight: window.innerHeight,
                innerWidth: window.innerWidth,
                barWidthPx: rect.width,
                visualPct: visualPct,
                stylePct: stylePct !== null ? stylePct : visualPct,
            };
        }"""
    )
    return metrics


def audit_katex_in_container(page: Page, container_selector: str) -> dict[str, Any]:
    """Inspect rendered math, .katex-error count, control-char corruptions, and unrendered LaTeX leaks."""
    katex_ready = wait_for_katex_settled(page, timeout_ms=2500)
    data = page.evaluate(
        """(sel) => {
            const root = document.querySelector(sel);
            if (!root) return { found: false };
            const katexNodes = root.querySelectorAll('.katex').length;
            const katexErrors = root.querySelectorAll('.katex-error').length;

            // Collect visible text outside code, pre, script, style, svg, .katex
            const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
            const chunks = [];
            let node;
            while ((node = walker.nextNode())) {
                const p = node.parentElement;
                if (!p) continue;
                if (p.closest('script, style, code, pre, svg, .katex, .katex-mathml, .katex-html, textarea, input')) {
                    continue;
                }
                const cs = getComputedStyle(p);
                if (cs.display === 'none' || cs.visibility === 'hidden') continue;
                const txt = node.nodeValue || '';
                if (txt.trim()) chunks.push(txt);
            }
            const joined = chunks.join('\\n');
            const hasControlCorrupt = /[\\x08\\x0c]/.test(joined) || /(?:^|[^a-zA-Z])(?:rac\\{|ight\\))/.test(joined);
            const unrenderedMatches = joined.match(/\\$\\$[^$]+\\$\\$|\\\\frac\\s*\\{|\\\\sum\\b|\\\\begin\\{(?:aligned|cases|bmatrix|pmatrix)/g) || [];
            return {
                found: true,
                katexNodes,
                katexErrors,
                hasControlCorrupt,
                unrenderedSample: unrenderedMatches.slice(0, 5),
                unrenderedCount: unrenderedMatches.length,
                textLength: joined.length,
            };
        }""",
        container_selector,
    )
    data["katex_ready"] = katex_ready
    return data


def inspect_png_red_annotations(png_bytes: bytes) -> dict[str, Any]:
    """Verify via Pillow that PNG bytes decode cleanly and contain visible red boxes/circles."""
    with Image.open(io.BytesIO(png_bytes)) as img:
        rgb = img.convert("RGB")
        width, height = rgb.size
        # Downsample very large images > 2400px only if needed? No, 2x/2.5x crops are fast with getdata/tobytes
        raw = rgb.tobytes()

    red_pixels = 0
    non_white_pixels = 0
    # Scan RGB triplets efficiently in memoryview
    mv = memoryview(raw)
    total_bytes = len(mv)
    for i in range(0, total_bytes, 3):
        r = mv[i]
        g = mv[i + 1]
        b = mv[i + 2]
        if r < 245 or g < 245 or b < 245:
            non_white_pixels += 1
        if (r > 160 and g < 95 and b < 95) or (r > 120 and (r - (g if g > b else b)) >= 60):
            red_pixels += 1

    return {
        "width": width,
        "height": height,
        "red_pixels": red_pixels,
        "non_white_pixels": non_white_pixels,
    }


def normalize_ws(text: str) -> str:
    return re.sub(r"\s+", " ", text or "").strip()


def interact_with_widget_control(
    widget_locator: Locator,
    selector: str = (
        "button, select, input[type='checkbox'], input[type='radio'], "
        "input[type='range'], input[type='number'], input[type='text']"
    ),
    input_value: str = "8",
) -> str:
    """Interact deterministically with the first matching control inside a widget.

    - <select>: advances (selectedIndex + 1) % options.length when options.length > 1
    - <input type=checkbox|radio>: clicks to toggle
    - <input type=number|text|range>: fills a distinct value and dispatches input + change
    - <button> / other: clicks
    """
    ctrl = widget_locator.locator(selector).first
    meta = ctrl.evaluate(
        """(el) => ({
            tag: el.tagName,
            type: (el.getAttribute('type') || '').toLowerCase(),
            optionsLen: el.options ? el.options.length : 0,
            selectedIndex: typeof el.selectedIndex === 'number' ? el.selectedIndex : -1,
            value: el.value !== undefined && el.value !== null ? String(el.value) : '',
            min: el.getAttribute('min'),
            max: el.getAttribute('max'),
        })"""
    )
    tag = meta["tag"]
    itype = meta["type"]
    if tag == "SELECT":
        if meta["optionsLen"] > 1:
            next_idx = (meta["selectedIndex"] + 1) % meta["optionsLen"]
            ctrl.select_option(index=next_idx)
            return "SELECT"
        # Single-option select fallback: click another control if present
        fallback = widget_locator.locator("button, input[type='checkbox'], input[type='number']").first
        if fallback.count() == 1:
            return interact_with_widget_control(
                widget_locator,
                selector="button, input[type='checkbox'], input[type='number']",
                input_value=input_value,
            )
        ctrl.dispatch_event("change")
        return "SELECT"
    if tag == "INPUT" and itype in ("checkbox", "radio"):
        ctrl.click()
        return f"INPUT:{itype}"
    if tag == "INPUT":
        target_val = str(input_value)
        if meta["value"] == target_val:
            lo = int(float(meta["min"])) if meta["min"] is not None else 0
            hi = int(float(meta["max"])) if meta["max"] is not None else 15
            cand = lo + 1 if lo + 1 <= hi and str(lo + 1) != meta["value"] else lo
            target_val = str(cand)
        ctrl.fill(target_val)
        ctrl.dispatch_event("input")
        ctrl.dispatch_event("change")
        return f"INPUT:{itype or 'text'}"
    ctrl.click()
    return tag
