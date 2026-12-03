"""Tier 2: Boundary, Corner & Stress Tests (7 tests total)."""

from __future__ import annotations

from config import DESKTOP_VIEWPORT
from helpers import (
    get_visible_views,
    normalize_ws,
    scroll_to_and_measure_bar,
    select_topic_via_modal,
    switch_tab_via_button,
)
from tiers.base import BaseE2ETestCase


class TestTier2Boundaries(BaseE2ETestCase):
    """Tier 2 Boundary & Corner Cases (T2-BND-01..07)."""

    def test_T2_BND_01_invalid_url_query_params_recovery(self) -> None:
        _, page, telemetry = self.open_portal(
            query_params={"tab": "nonexistent", "topic": "v999", "theme": "cyberpunk"}
        )
        views = get_visible_views(page)
        self.assertTrue(views["notes"], "Invalid ?tab should fall back to notes")
        v1_vis = page.eval_on_selector(
            "#page-v1", "el => getComputedStyle(el).display !== 'none'"
        )
        self.assertTrue(v1_vis, "Invalid ?topic should fall back to v1")
        theme = page.evaluate("() => document.documentElement.getAttribute('data-theme')")
        self.assertIn(
            theme,
            ("light", "sepia", "dark", "tokyo-night", "gruvbox-dark"),
            f"Invalid ?theme resulted in invalid data-theme={theme!r}",
        )
        self.assertEqual(telemetry.summary_errors(), [])

    def test_T2_BND_02_rapid_tab_and_topic_switching_stress(self) -> None:
        _, page, telemetry = self.open_portal()
        # Rapidly dispatch topic & tab switches in quick succession
        for vid in ("v1", "v6", "v11", "v13"):
            page.evaluate("(v) => { if (typeof switchTopic === 'function') switchTopic(v); }", vid)
        page.locator("#btnExams").click()
        page.locator("#btnMajor2").click()
        page.locator("#btnNotes").click()
        select_topic_via_modal(page, "v4")

        views = get_visible_views(page)
        self.assertTrue(views["notes"])
        self.assertFalse(views["exambank"])
        self.assertFalse(views["major2"])
        v4_vis = page.eval_on_selector(
            "#page-v4", "el => getComputedStyle(el).display !== 'none'"
        )
        self.assertTrue(v4_vis, "Final state after rapid switches should be #page-v4")
        self.assertEqual(telemetry.summary_errors(), [])

    def test_T2_BND_03_details_toggle_scrollheight_recalculation(self) -> None:
        _, page, _ = self.open_portal()
        select_topic_via_modal(page, "v1")
        # Ensure all details start closed
        page.evaluate("() => document.querySelectorAll('#page-v1 details').forEach(d => d.open = false)")
        m_before = scroll_to_and_measure_bar(page, 1.0, expect_min_pct=97.0, expect_max_pct=100.5)
        h_before = m_before["scrollHeight"]

        # Open multiple <details> inside #page-v1 to grow document height
        toggled = page.evaluate(
            """() => {
                const dets = Array.from(document.querySelectorAll('#page-v1 details'));
                dets.forEach(d => {
                    d.open = true;
                    d.dispatchEvent(new Event('toggle'));
                });
                return dets.length;
            }"""
        )
        self.assertGreaterEqual(toggled, 1, "Expected >= 1 <details> in #page-v1")

        page.wait_for_function(
            """(prevH) => document.documentElement.scrollHeight > prevH""",
            arg=h_before,
            timeout=3000,
        )
        # Hold previous scrollY (countering browser scroll-anchoring) to verify bar drops from 100%
        page.evaluate(
            """(prevY) => {
                window.scrollTo(0, prevY);
                window.dispatchEvent(new Event('scroll'));
            }""",
            m_before["scrollY"],
        )
        page.wait_for_function(
            """() => {
                const bar = document.getElementById('scrollProgressBar');
                const w = parseFloat(bar?.style.width || '100');
                const expected = (window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight)) * 100;
                return !Number.isNaN(w) && w < 99.5 && Math.abs(w - expected) < 2.5;
            }""",
            timeout=3000,
        )
        # Scroll to new bottom and verify bar returns to ~100%
        m_after = scroll_to_and_measure_bar(page, 1.0, expect_min_pct=98.0, expect_max_pct=100.5)
        self.assertGreaterEqual(m_after["stylePct"], 98.0)

    def test_T2_BND_04_short_viewport_zero_scroll_edge_case(self) -> None:
        _, page, _ = self.open_portal()
        # Switch to collapsed/empty Exam Bank view so content height is minimal,
        # and ensure viewport height exceeds scrollHeight (zero-scroll condition).
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        search = page.locator("#searchInput")
        search.fill("zzzz_nonexistent_topic_999")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length === 0",
            timeout=3000,
        )
        dims = page.evaluate(
            """() => ({
                scrollH: document.documentElement.scrollHeight,
                innerH: window.innerHeight,
            })"""
        )
        if dims["scrollH"] > dims["innerH"]:
            target_h = min(12000, int(dims["scrollH"]) + 200)
            page.set_viewport_size({"width": 1280, "height": target_h})
            page.wait_for_function(
                "() => window.innerHeight >= document.documentElement.scrollHeight",
                timeout=3000,
            )

        bar_state = page.evaluate(
            """() => {
                window.dispatchEvent(new Event('resize'));
                window.scrollTo(0, 0);
                window.dispatchEvent(new Event('scroll'));
                const bar = document.getElementById('scrollProgressBar');
                return {
                    width: bar ? bar.style.width : '',
                    scrollH: document.documentElement.scrollHeight,
                    innerH: window.innerHeight,
                };
            }"""
        )
        self.assertLessEqual(
            bar_state["scrollH"],
            bar_state["innerH"],
            f"Expected zero-scroll state (scrollHeight <= innerHeight), got {bar_state}",
        )
        self.assertNotIn("NaN", bar_state["width"])
        self.assertNotIn("Infinity", bar_state["width"])
        self.assertTrue(
            bar_state["width"] in ("0%", "0px", ""),
            f"Expected 0% width on zero-scroll top, got {bar_state}",
        )
        page.set_viewport_size(DESKTOP_VIEWPORT)

    def test_T2_BND_05_widget_boundary_inputs_zero_and_2s_comp_min_max(self) -> None:
        _, page, telemetry = self.open_portal()
        # v1: base-converter extreme inputs 0 and 65535
        w1 = page.locator("#page-v1 [data-widget='base-converter']")
        inp1 = w1.locator("input[type='number'], input[type='text']").first
        for val in ("0", "65535"):
            inp1.fill(val)
            inp1.dispatch_event("input")
            inp1.dispatch_event("change")
            txt = normalize_ws(w1.inner_text())
            self.assertNotIn("NaN", txt)
            self.assertNotIn("undefined", txt)
        self.assertIn("FFFF", w1.inner_text().upper())

        # v8: arithmetic-rca-sim n=1, n=8, n=16 and 2's-comp min (-128)
        select_topic_via_modal(page, "v8")
        w8 = page.locator("#page-v8 [data-widget='arithmetic-rca-sim']")
        sel8 = w8.locator("select").first
        if sel8.count() == 1:
            opts = sel8.locator("option").all()
            for idx in range(len(opts)):
                sel8.select_option(index=idx)
                txt8 = normalize_ws(w8.inner_text())
                self.assertNotIn("NaN", txt8)
                self.assertNotIn("undefined", txt8)
        num_inputs = w8.locator("input[type='number']")
        if num_inputs.count() >= 1:
            num_inputs.first.fill("-128")
            num_inputs.first.dispatch_event("input")
            num_inputs.first.dispatch_event("change")
            txt8 = normalize_ws(w8.inner_text())
            self.assertNotIn("NaN", txt8)
            self.assertNotIn("undefined", txt8)
        self.assertEqual(telemetry.summary_errors(), [])

    def test_T2_BND_06_kmap_edge_cases_all_0_all_1_all_x(self) -> None:
        _, page, telemetry = self.open_portal()
        select_topic_via_modal(page, "v5")
        w5 = page.locator("#page-v5 [data-widget='kmap-solver']")
        # Use preset buttons if provided, else cycle cells
        all0 = w5.locator("[data-preset='0'], button:has-text('All 0')").first
        all1 = w5.locator("[data-preset='1'], button:has-text('All 1')").first
        allx = w5.locator("[data-preset='X'], button:has-text('All X')").first
        if all0.count() == 1 and all1.count() == 1 and allx.count() == 1:
            for btn in (all0, all1, allx):
                btn.click()
                txt = normalize_ws(w5.inner_text())
                self.assertNotIn("NaN", txt)
                self.assertNotIn("undefined", txt)
            all0.click()
            self.assertRegex(w5.inner_text(), r"\b0\b")
            all1.click()
            self.assertRegex(w5.inner_text(), r"\b1\b")
            allx.click()
            self.assertRegex(w5.inner_text(), r"\b1\b")
        else:
            cells = w5.locator("button, [data-cell], [role='button']")
            self.assertGreaterEqual(
                cells.count(),
                4,
                "Expected >= 4 interactive cell/control elements in kmap-solver",
            )
            for i in range(min(cells.count(), 16)):
                cells.nth(i).click()
            txt = normalize_ws(w5.inner_text())
            self.assertNotIn("NaN", txt)
            self.assertNotIn("undefined", txt)
        self.assertEqual(telemetry.summary_errors(), [])

    def test_T2_BND_07_exam_bank_empty_search_result_handling(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        initial = page.locator("#questionsContainer .q-card").count()
        search = page.locator("#searchInput")
        search.fill("zzzz_nonexistent_topic_999")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length === 0",
            timeout=3000,
        )
        empty_msg = normalize_ws(page.locator("#questionsContainer").inner_text())
        self.assertTrue(len(empty_msg) > 0, "Expected friendly empty-state message")

        search.fill("")
        page.wait_for_function(
            "(n) => document.querySelectorAll('#questionsContainer .q-card').length === n",
            arg=initial,
            timeout=3000,
        )
