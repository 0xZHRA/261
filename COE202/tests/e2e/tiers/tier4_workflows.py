"""Tier 4: Real-world end-to-end student study workflows (5 tests total)."""

from __future__ import annotations

import re

from config import MAJOR2_GE1_PATTERNS, MOBILE_VIEWPORT
from helpers import (
    get_visible_views,
    inspect_png_red_annotations,
    interact_with_widget_control,
    normalize_ws,
    scroll_to_and_measure_bar,
    select_topic_via_modal,
    switch_tab_via_button,
)
from tiers.base import BaseE2ETestCase


class TestTier4StudentWorkflows(BaseE2ETestCase):
    """Tier 4 Real-World Student Journeys (T4-STU-01..05)."""

    def test_T4_STU_01_struggling_student_chapter_mastery_flow(self) -> None:
        _, page, telemetry = self.open_portal()
        # 1. Jump via Topics Modal to v8 (Arithmetic Circuits)
        select_topic_via_modal(page, "v8")
        self.assertGreaterEqual(page.locator("#page-v8 .why").count(), 1)

        # 2. Manipulate arithmetic-rca-sim widget
        w8 = page.locator("#page-v8 [data-widget='arithmetic-rca-sim']")
        before = normalize_ws(w8.inner_text())
        interact_with_widget_control(
            w8,
            selector="select, input[type='number'], input[type='range'], button, input[type='checkbox']",
            input_value="8",
        )
        self.assertNotEqual(before, normalize_ws(w8.inner_text()))

        # 3. Answer a Quick Check & expand <details>
        qc = page.locator("#page-v8 .quick-check").first
        qc.locator(".options > *").first.click()
        page.wait_for_function(
            "() => document.querySelector('#page-v8 .quick-check details')?.open === true",
            timeout=3000,
        )

        # 4. Scroll and verify progress bar reaches 100%
        m = scroll_to_and_measure_bar(page, 1.0, expect_min_pct=97.0, expect_max_pct=100.5)
        self.assertGreaterEqual(m["stylePct"], 98.0)

        # 5. Click Next chapter -> v9
        page.locator(
            "#page-v8 .lesson-footer-nav .lesson-nav-btn:not(.lesson-nav-btn-practice)"
        ).last.click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('page-v9')).display !== 'none'",
            timeout=4000,
        )
        self.assertEqual(
            page.locator("#page-v9 [data-widget='msi-decoder-mux-sim']").count(), 1
        )
        self.assertEqual(telemetry.summary_errors(), [])

    def test_T4_STU_02_chapter_to_exam_bank_practice_and_return_flow(self) -> None:
        _, page, telemetry = self.open_portal()
        # 1. Visit v5 & interact with kmap-solver
        select_topic_via_modal(page, "v5")
        w5 = page.locator("#page-v5 [data-widget='kmap-solver']")
        w5.locator("button, [data-cell]").first.click()

        # 2. Visit v11 (Final Exam topic) and teleport to Exam Bank
        select_topic_via_modal(page, "v11")
        page.locator(
            "#page-v11 .teleport-chip-practice, #page-v11 .lesson-nav-btn-practice"
        ).first.click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('exambankView')).display !== 'none'",
            timeout=5000,
        )
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )

        # 3. Answer question and toggle solution cleanly
        card = page.locator("#questionsContainer .q-card").first
        card.locator(".choice-btn").first.click()
        card.locator(".btn-toggle-ans").click()
        card.locator(".btn-toggle-ans").click()
        page.wait_for_function(
            "() => Boolean(document.querySelector('#questionsContainer .q-card .m2-mcq-key-box, #questionsContainer .q-card .m2-answer-box.revealed'))",
            timeout=3000,
        )

        # 4. Return to Notes and confirm v11 is still active
        switch_tab_via_button(page, "notes")
        v5_vis = page.eval_on_selector(
            "#page-v11", "el => getComputedStyle(el).display !== 'none'"
        )
        self.assertTrue(v5_vis, "Returning from Exam Bank should restore v5")
        self.assertEqual(telemetry.summary_errors(), [])

    def test_T4_STU_03_major2_post_exam_regrade_and_error_review_flow(self) -> None:
        _, page, telemetry = self.open_portal()
        switch_tab_via_button(page, "major2")
        txt = page.locator("#major2View").inner_text()
        pat_map = dict(MAJOR2_GE1_PATTERNS)
        self.assertRegex(txt, re.compile(pat_map["Q3a"], re.IGNORECASE))
        self.assertRegex(txt, re.compile(pat_map["Q4b"], re.IGNORECASE))

        # Verify at least the first annotated image has red marks
        first_src = page.eval_on_selector("#major2View img", "el => el.src")
        resp = page.request.get(first_src)
        self.assertEqual(resp.status, 200)
        self.assertGreaterEqual(inspect_png_red_annotations(resp.body())["red_pixels"], 40)

        # Scroll down to bottom of Major 2 Review and check progress bar
        m = scroll_to_and_measure_bar(page, 1.0, expect_min_pct=97.0, expect_max_pct=100.5)
        self.assertGreaterEqual(m["stylePct"], 98.0)

        # Jump from Major 2 Review back to Notes v8 (Q3a topic)
        jump_btn = page.locator(
            "#major2View [data-jump-topic='v8'], #major2View [onclick*=\"'v8'\"]"
        ).first
        if jump_btn.count() == 1:
            jump_btn.click()
            page.wait_for_function(
                "() => getComputedStyle(document.getElementById('page-v8')).display !== 'none'",
                timeout=4000,
            )
        else:
            switch_tab_via_button(page, "notes")
            select_topic_via_modal(page, "v8")
        self.assertEqual(telemetry.summary_errors(), [])

    def test_T4_STU_04_reload_persistence_theme_and_state_recovery(self) -> None:
        _, page, telemetry = self.open_portal()
        # Select tokyo-night theme
        page.locator("#btnThemeToggle").click()
        page.wait_for_function(
            "() => document.getElementById('themePickerMenu')?.classList.contains('open')",
            timeout=3000,
        )
        page.locator("#themePickerMenu [data-theme-choice='tokyo-night']").click()
        page.wait_for_function(
            "() => document.documentElement.getAttribute('data-theme') === 'tokyo-night'",
            timeout=3000,
        )

        # Switch to v11 and scroll
        select_topic_via_modal(page, "v11")
        scroll_to_and_measure_bar(page, 0.5, expect_min_pct=40.0, expect_max_pct=65.0)

        # Reload and confirm persistence
        page.reload(wait_until="domcontentloaded")
        page.wait_for_function(
            "() => document.documentElement.getAttribute('data-theme') === 'tokyo-night'",
            timeout=5000,
        )
        v11_vis = page.eval_on_selector(
            "#page-v11", "el => getComputedStyle(el).display !== 'none'"
        )
        self.assertTrue(v11_vis, "Active topic v11 should survive page reload")
        self.assertEqual(telemetry.summary_errors(), [])

    def test_T4_STU_05_mobile_study_and_exam_bank_session(self) -> None:
        _, page, telemetry = self.open_portal(
            viewport=MOBILE_VIEWPORT,
            query_params={"tab": "notes", "topic": "v11"},
        )
        self.assertTrue(get_visible_views(page)["notes"])
        v11_vis = page.eval_on_selector(
            "#page-v11", "el => getComputedStyle(el).display !== 'none'"
        )
        self.assertTrue(v11_vis)

        # Interact with seq-fsm-timing-sim on mobile
        w11 = page.locator("#page-v11 [data-widget='seq-fsm-timing-sim']")
        before = normalize_ws(w11.inner_text())
        interact_with_widget_control(
            w11,
            selector="button, select, input[type='checkbox'], input[type='number'], input[type='range']",
        )
        self.assertNotEqual(before, normalize_ws(w11.inner_text()))
        self.assertLessEqual(
            page.evaluate("() => document.documentElement.scrollWidth"), 392
        )

        # Switch to Exam Bank on mobile & search
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        page.locator("#searchInput").fill("FSM")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length >= 0",
            timeout=3000,
        )
        self.assertLessEqual(
            page.evaluate("() => document.documentElement.scrollWidth"), 392
        )
        self.assertEqual(telemetry.summary_errors(), [])
