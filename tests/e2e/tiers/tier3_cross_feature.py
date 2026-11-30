"""Tier 3: Cross-feature combinations, layout & invariant checks (6 tests total)."""

from __future__ import annotations

from config import (
    DESKTOP_VIEWPORT,
    EXPECTED_CHAPTERS,
    EXPECTED_THEMES,
    MOBILE_VIEWPORT,
)
from helpers import (
    audit_katex_in_container,
    select_topic_via_modal,
    switch_tab_via_button,
)
from tiers.base import BaseE2ETestCase


class TestTier3CrossFeature(BaseE2ETestCase):
    """Tier 3 Cross-Feature Combinations & Invariants (T3-X-01..06)."""

    def test_T3_X_01_desktop_1280_layout_and_nav_height(self) -> None:
        _, page, _ = self.open_portal(viewport=DESKTOP_VIEWPORT)
        for tab in ("notes", "exambank", "major2"):
            with self.subTest(tab=tab):
                switch_tab_via_button(page, tab)
                metrics = page.evaluate(
                    """() => {
                        const nav = document.querySelector('.top-nav-bar');
                        return {
                            navH: nav ? nav.getBoundingClientRect().height : 999,
                            scrollW: document.documentElement.scrollWidth,
                        };
                    }"""
                )
                self.assertLessEqual(
                    metrics["navH"],
                    62.0,
                    f"Desktop .top-nav-bar height {metrics['navH']}px exceeds 62px on tab={tab}",
                )
                self.assertLessEqual(
                    metrics["scrollW"],
                    1280,
                    f"Desktop horizontal overflow on tab={tab}: scrollWidth={metrics['scrollW']}",
                )

    def test_T3_X_02_mobile_390_zero_horizontal_overflow_across_views(self) -> None:
        _, page, _ = self.open_portal(viewport=MOBILE_VIEWPORT)
        for vid in ("v1", "v5", "v8", "v11"):
            with self.subTest(view=f"notes:{vid}"):
                select_topic_via_modal(page, vid)
                sw = page.evaluate("() => document.documentElement.scrollWidth")
                self.assertLessEqual(
                    sw, 392, f"Mobile horizontal overflow on {vid}: scrollWidth={sw}"
                )

        for tab in ("exambank", "major2"):
            with self.subTest(view=tab):
                switch_tab_via_button(page, tab)
                sw = page.evaluate("() => document.documentElement.scrollWidth")
                self.assertLessEqual(
                    sw, 392, f"Mobile horizontal overflow on {tab}: scrollWidth={sw}"
                )

    def test_T3_X_03_5_themes_x_3_tabs_15_state_matrix(self) -> None:
        _, page, telemetry = self.open_portal()
        for theme in EXPECTED_THEMES:
            page.locator("#btnThemeToggle").click()
            page.wait_for_function(
                "() => document.getElementById('themePickerMenu')?.classList.contains('open')",
                timeout=3000,
            )
            page.locator(f"#themePickerMenu [data-theme-choice='{theme}']").click()
            page.wait_for_function(
                "(t) => document.documentElement.getAttribute('data-theme') === t",
                arg=theme,
                timeout=3000,
            )
            for tab in ("notes", "exambank", "major2"):
                with self.subTest(theme=theme, tab=tab):
                    switch_tab_via_button(page, tab)
                    colors = page.evaluate(
                        """() => {
                            const bodyCs = getComputedStyle(document.body);
                            return { fg: bodyCs.color, bg: bodyCs.backgroundColor };
                        }"""
                    )
                    self.assertNotEqual(
                        colors["fg"],
                        colors["bg"],
                        f"Contrast failure in theme={theme}, tab={tab}: fg==bg=={colors['fg']}",
                    )
        self.assertEqual(telemetry.summary_errors(), [])

    def test_T3_X_04_modal_and_overlay_dismissal_across_tabs(self) -> None:
        _, page, _ = self.open_portal()
        # Open Topics Modal and dismiss via backdrop or close button
        page.locator("#btnTopicSelect").click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('topicsModalOverlay')).display !== 'none'",
            timeout=3000,
        )
        close_btn = page.locator("#topicsModalOverlay .modal-close-btn, #btnCloseTopicsModal").first
        if close_btn.count() == 1 and close_btn.is_visible():
            close_btn.click()
        else:
            page.locator("#topicsModalOverlay").click(position={"x": 5, "y": 5})
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('topicsModalOverlay')).display === 'none'",
            timeout=3000,
        )

        # Open Theme Menu and switch tab
        page.locator("#btnThemeToggle").click()
        switch_tab_via_button(page, "major2")
        # Verify #major2View is interactive and not blocked
        heading = page.locator("#major2View").inner_text()
        self.assertTrue(len(heading.strip()) > 0)

    def test_T3_X_05_katex_integrity_and_no_raw_delimiter_leaks(self) -> None:
        _, page, _ = self.open_portal()
        # Check v1, v8, v11
        for vid in ("v1", "v8", "v11"):
            with self.subTest(container=vid):
                select_topic_via_modal(page, vid)
                res = audit_katex_in_container(page, f"#page-{vid}")
                self.assertTrue(res["found"])
                self.assertEqual(res["katexErrors"], 0, f"KaTeX parse errors in {vid}")
                self.assertFalse(res["hasControlCorrupt"], f"KaTeX control-char corruption in {vid}")
                if res["katex_ready"]:
                    self.assertGreater(res["katexNodes"], 0, f"Expected .katex nodes in {vid}")
                    self.assertEqual(
                        res["unrenderedCount"],
                        0,
                        f"Unrendered TeX leaked in {vid}: {res['unrenderedSample']}",
                    )

        # Check Exam Bank with solution opened
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        page.locator("#questionsContainer .q-card .accordion-header").first.click()
        res_eb = audit_katex_in_container(page, "#exambankView")
        self.assertEqual(res_eb["katexErrors"], 0)
        self.assertFalse(res_eb["hasControlCorrupt"])
        if res_eb["katex_ready"]:
            self.assertEqual(res_eb["unrenderedCount"], 0, f"Leaked TeX in Exam Bank: {res_eb['unrenderedSample']}")

        # Check Major 2 Review
        switch_tab_via_button(page, "major2")
        res_m2 = audit_katex_in_container(page, "#major2View")
        self.assertEqual(res_m2["katexErrors"], 0)
        self.assertFalse(res_m2["hasControlCorrupt"])
        if res_m2["katex_ready"]:
            self.assertEqual(res_m2["unrenderedCount"], 0, f"Leaked TeX in Major 2: {res_m2['unrenderedSample']}")

    def test_T3_X_06_zero_broken_assets_and_zero_console_page_errors(self) -> None:
        _, page, telemetry = self.open_portal()
        for ch in EXPECTED_CHAPTERS:
            select_topic_via_modal(page, ch.vid)
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        switch_tab_via_button(page, "major2")
        self.assertEqual(
            telemetry.summary_errors(),
            [],
            f"Full portal traversal hit runtime/network errors: {telemetry.summary_errors()}",
        )
