"""Tier 1: Isolated feature tests across Areas A-G (39 tests total)."""

from __future__ import annotations

import json
import re
from urllib.parse import urljoin

from config import (
    CHAPTER_BY_VID,
    DAYLIGHT_THEMES,
    EXPECTED_CHAPTERS,
    EXPECTED_THEMES,
    MAJOR2_GE1_PATTERNS,
    MAJOR2_LT1_PATTERNS,
    NIGHT_THEMES,
    get_runtime_target,
)
from helpers import (
    get_visible_views,
    inspect_png_red_annotations,
    interact_with_widget_control,
    normalize_ws,
    scroll_to_and_measure_bar,
    select_topic_via_modal,
    switch_tab_via_button,
    wait_for_portal_ready,
)
from tiers.base import BaseE2ETestCase


class TestTier1Shell(BaseE2ETestCase):
    """Area A: Portal Shell, Config, Themes & Navigation (6 tests)."""

    def test_T1_SHELL_01_initial_load_http_200(self) -> None:
        _, page, telemetry = self.open_portal()
        title = page.title()
        self.assertRegex(title, r"COE\s*202", f"Unexpected title: {title!r}")
        views = get_visible_views(page)
        self.assertTrue(views["notes"], "#notesView should be visible on default load")
        self.assertFalse(views["exambank"], "#exambankView should be hidden initially")
        self.assertFalse(views["major2"], "#major2View should be hidden initially")
        v1_vis = page.eval_on_selector(
            "#page-v1", "el => getComputedStyle(el).display !== 'none'"
        )
        self.assertTrue(v1_vis, "#page-v1 should be visible initially")
        self.assertEqual(telemetry.page_errors, [])

    def test_T1_SHELL_02_config_and_bank_assets_reachable(self) -> None:
        _, page, _ = self.open_portal()
        target = get_runtime_target()
        for rel in ("course_config.json", "course_bank.js", "js/interactive_widgets.js"):
            asset_url = urljoin(target.base_url, rel)
            resp = page.request.get(asset_url)
            self.assertEqual(resp.status, 200, f"Asset {asset_url} returned {resp.status}")
            body = resp.text()
            self.assertGreater(len(body.strip()), 20, f"Asset {rel} is unexpectedly empty")
            if rel == "course_config.json":
                cfg = json.loads(body)
                topics = cfg.get("topics") or cfg.get("chapters") or []
                self.assertEqual(
                    len(topics),
                    13,
                    f"course_config.json should list 13 topics, found {len(topics)}",
                )

    def test_T1_SHELL_03_all_5_themes_toggle_and_persist(self) -> None:
        _, page, _ = self.open_portal()
        bg_by_theme: dict[str, str] = {}

        for theme in EXPECTED_THEMES:
            page.locator("#btnThemeToggle").click()
            page.wait_for_function(
                "() => document.getElementById('themePickerMenu')?.classList.contains('open')",
                timeout=3000,
            )
            btn = page.locator(f"#themePickerMenu [data-theme-choice='{theme}']")
            self.assertEqual(btn.count(), 1, f"Missing theme button for {theme!r}")
            btn.click()
            page.wait_for_function(
                "(t) => document.documentElement.getAttribute('data-theme') === t",
                arg=theme,
                timeout=3000,
            )
            bg = page.evaluate("() => getComputedStyle(document.body).backgroundColor")
            bg_by_theme[theme] = bg

        for day_t in DAYLIGHT_THEMES:
            for night_t in NIGHT_THEMES:
                self.assertNotEqual(
                    bg_by_theme[day_t],
                    bg_by_theme[night_t],
                    f"Theme {day_t} and {night_t} share identical body background {bg_by_theme[day_t]}",
                )

        # Verify persisted theme survives reload
        page.reload(wait_until="domcontentloaded")
        wait_for_portal_ready(page)
        page.wait_for_function(
            "(t) => document.documentElement.getAttribute('data-theme') === t",
            arg=EXPECTED_THEMES[-1],
            timeout=4000,
        )

    def test_T1_SHELL_04_topic_modal_opens_and_selects_chapter(self) -> None:
        _, page, _ = self.open_portal()
        select_topic_via_modal(page, "v8")
        v8_vis = page.eval_on_selector(
            "#page-v8", "el => getComputedStyle(el).display !== 'none'"
        )
        self.assertTrue(v8_vis, "#page-v8 should be visible after selection")
        badge = normalize_ws(page.locator("#activeTopicBadge").inner_text())
        self.assertTrue(len(badge) > 0, "#activeTopicBadge should display selected topic")

    def test_T1_SHELL_05_top_nav_3_tab_switching(self) -> None:
        _, page, _ = self.open_portal()
        for tab in ("exambank", "major2", "notes"):
            switch_tab_via_button(page, tab)
            views = get_visible_views(page)
            active_count = sum(1 for v in views.values() if v)
            self.assertEqual(
                active_count, 1, f"Expected exactly 1 visible view on tab={tab}, got {views}"
            )
            self.assertTrue(views[tab], f"Expected {tab} view to be visible")

    def test_T1_SHELL_06_url_query_parameter_routing(self) -> None:
        _, page_m2, _ = self.open_portal(query_params={"tab": "major2"})
        self.assertTrue(get_visible_views(page_m2)["major2"])

        _, page_eb, _ = self.open_portal(query_params={"tab": "exambank"})
        self.assertTrue(get_visible_views(page_eb)["exambank"])

        _, page_v11, _ = self.open_portal(query_params={"tab": "notes", "topic": "v11"})
        self.assertTrue(get_visible_views(page_v11)["notes"])
        v11_vis = page_v11.eval_on_selector(
            "#page-v11", "el => getComputedStyle(el).display !== 'none'"
        )
        self.assertTrue(v11_vis, "?tab=notes&topic=v11 should display #page-v11")


class TestTier1Syllabus(BaseE2ETestCase):
    """Area B: Syllabus Coverage v1..v13 (6 tests)."""

    def test_T1_SYL_01_exact_13_chapter_presence(self) -> None:
        _, page, _ = self.open_portal()
        for ch in EXPECTED_CHAPTERS:
            with self.subTest(vid=ch.vid):
                sec = page.locator(f"#page-{ch.vid}")
                self.assertEqual(sec.count(), 1, f"Missing section #page-{ch.vid}")
                modal_item = page.locator(
                    f"#topicsModalOverlay .topic-sheet-item[data-vid='{ch.vid}']"
                )
                self.assertEqual(
                    modal_item.count(), 1, f"Missing topic modal item for {ch.vid}"
                )

    def _assert_chapter_keywords(self, vids: tuple[str, ...]) -> None:
        _, page, _ = self.open_portal()
        for vid in vids:
            ch = CHAPTER_BY_VID[vid]
            with self.subTest(vid=vid):
                select_topic_via_modal(page, vid)
                text = normalize_ws(page.locator(f"#page-{vid}").inner_text()).lower()
                matched = [kw for kw in ch.keywords if kw in text]
                self.assertGreaterEqual(
                    len(matched),
                    2,
                    f"Chapter {vid} matched too few syllabus keywords ({matched}) from {ch.keywords}",
                )

    def test_T1_SYL_02_major1_chapters_v1_to_v5_grounding(self) -> None:
        self._assert_chapter_keywords(("v1", "v2", "v3", "v4", "v5"))

    def test_T1_SYL_03_major2_chapters_v6_to_v10_grounding(self) -> None:
        self._assert_chapter_keywords(("v6", "v7", "v8", "v9", "v10"))

    def test_T1_SYL_04_final_chapters_v11_to_v13_grounding(self) -> None:
        self._assert_chapter_keywords(("v11", "v12", "v13"))

    def test_T1_SYL_05_lesson_video_block_and_no_nested_buttons(self) -> None:
        _, page, _ = self.open_portal()
        for ch in EXPECTED_CHAPTERS:
            with self.subTest(vid=ch.vid):
                block = page.locator(f"#page-{ch.vid} .lesson-video-block")
                self.assertGreaterEqual(
                    block.count(), 1, f"Missing .lesson-video-block in {ch.vid}"
                )
                nested_btns = page.locator(f"#page-{ch.vid} button button").count()
                self.assertEqual(
                    nested_btns, 0, f"Found nested <button> inside <button> in {ch.vid}"
                )

    def test_T1_SYL_06_lesson_footer_prev_next_navigation_chain(self) -> None:
        _, page, _ = self.open_portal()
        # Advance v1 -> v2 via footer next button
        next_btn = page.locator(
            "#page-v1 .lesson-footer-nav .lesson-nav-btn:not(.lesson-nav-btn-practice)"
        ).last
        prev_btn_v1 = page.locator(
            "#page-v1 .lesson-footer-nav .lesson-nav-btn:not(.lesson-nav-btn-practice)"
        ).first
        self.assertTrue(
            prev_btn_v1.is_disabled()
            or "disabled" in (prev_btn_v1.get_attribute("class") or ""),
            "Prev button on v1 should be disabled",
        )
        next_btn.click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('page-v2')).display !== 'none'",
            timeout=4000,
        )

        # Jump to v13 and go back to v12
        select_topic_via_modal(page, "v13")
        next_btn_v13 = page.locator(
            "#page-v13 .lesson-footer-nav .lesson-nav-btn:not(.lesson-nav-btn-practice)"
        ).last
        self.assertTrue(
            next_btn_v13.is_disabled()
            or "disabled" in (next_btn_v13.get_attribute("class") or ""),
            "Next button on v13 should be disabled",
        )
        prev_btn_v13 = page.locator(
            "#page-v13 .lesson-footer-nav .lesson-nav-btn:not(.lesson-nav-btn-practice)"
        ).first
        prev_btn_v13.click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('page-v12')).display !== 'none'",
            timeout=4000,
        )


class TestTier1Explanations(BaseE2ETestCase):
    """Area C: Explanations, Multi-Angle Breakdowns & Worked Examples (5 tests)."""

    def test_T1_EXPL_01_worked_examples_embedded_in_every_chapter(self) -> None:
        _, page, _ = self.open_portal()
        for ch in EXPECTED_CHAPTERS:
            with self.subTest(vid=ch.vid):
                examples = page.locator(f"#page-{ch.vid} .example")
                self.assertGreaterEqual(
                    examples.count(), 1, f"No .example block found in {ch.vid}"
                )
                first = examples.first
                self.assertGreaterEqual(first.locator(".problem").count(), 1)
                self.assertGreaterEqual(first.locator(".step").count(), 1)
                self.assertGreaterEqual(first.locator(".answer").count(), 1)

    def test_T1_EXPL_02_multi_angle_intuition_why_blocks_present(self) -> None:
        _, page, _ = self.open_portal()
        for ch in EXPECTED_CHAPTERS:
            with self.subTest(vid=ch.vid):
                whys = page.locator(f"#page-{ch.vid} .why").count()
                prose = page.locator(f"#page-{ch.vid} .body-text.lesson").count()
                self.assertGreaterEqual(whys, 1, f"Missing .why intuition block in {ch.vid}")
                self.assertGreaterEqual(prose, 1, f"Missing .body-text.lesson in {ch.vid}")

    def test_T1_EXPL_03_interactive_quick_checks_across_chapters(self) -> None:
        _, page, _ = self.open_portal()
        for vid in ("v1", "v5", "v8", "v11", "v13"):
            with self.subTest(vid=vid):
                select_topic_via_modal(page, vid)
                qc = page.locator(f"#page-{vid} .quick-check").first
                self.assertEqual(qc.count(), 1, f"Missing .quick-check in {vid}")
                opt = qc.locator(".options > *").first
                opt.click()
                page.wait_for_function(
                    """(targetVid) => {
                        const qcEl = document.querySelector(`#page-${targetVid} .quick-check`);
                        if (!qcEl) return false;
                        const det = qcEl.querySelector('details');
                        return qcEl.classList.contains('qc-locked') ||
                               qcEl.querySelectorAll('.is-correct, .is-wrong').length > 0 ||
                               (det && det.open);
                    }""",
                    arg=vid,
                    timeout=3000,
                )

    def test_T1_EXPL_04_readability_no_raw_escapes_or_html_leaks(self) -> None:
        _, page, _ = self.open_portal()
        for ch in EXPECTED_CHAPTERS:
            with self.subTest(vid=ch.vid):
                select_topic_via_modal(page, ch.vid)
                txt = page.evaluate(
                    """(vid) => {
                        const root = document.getElementById('page-' + vid);
                        const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
                        const out = [];
                        let n;
                        while ((n = w.nextNode())) {
                            const p = n.parentElement;
                            if (!p || p.closest('script, style, code, pre, svg, .katex-mathml')) continue;
                            out.push(n.nodeValue || '');
                        }
                        return out.join(' ');
                    }""",
                    ch.vid,
                )
                self.assertNotRegex(
                    txt,
                    r"[\x08\x0c]|(?:^|[^a-zA-Z])(?:rac\{|ight\))",
                    f"Corrupted KaTeX escape detected in {ch.vid}",
                )
                self.assertNotIn("<div", txt, f"Raw HTML tag string leaked in {ch.vid}")

    def test_T1_EXPL_05_practice_in_exam_bank_teleport_link(self) -> None:
        _, page, _ = self.open_portal()
        select_topic_via_modal(page, "v11")
        btn = page.locator(
            "#page-v11 .teleport-chip-practice, #page-v11 .lesson-nav-btn-practice"
        ).first
        self.assertEqual(btn.count(), 1, "Missing Practice teleport/footer button on v11")
        btn.click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('exambankView')).display !== 'none'",
            timeout=5000,
        )
        cards = page.locator("#questionsContainer .q-card")
        self.assertGreaterEqual(cards.count(), 1, "Teleport to Exam Bank yielded 0 cards")

    def test_T1_EXPL_06_concept_filtered_exam_practice_and_return(self) -> None:
        _, page, _ = self.open_portal()
        select_topic_via_modal(page, "v11")
        sr_btn = page.locator("#v11-sec-1 .concept-exam-btn")
        self.assertEqual(sr_btn.count(), 1, "Missing Practice Exam Questions button on v11-sec-1")
        sr_btn.click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('exambankView')).display !== 'none'",
            timeout=5000,
        )
        banner = page.locator("#conceptFilterBanner")
        self.assertTrue(banner.is_visible(), "#conceptFilterBanner should be visible after concept click")
        banner_txt = normalize_ws(banner.inner_text())
        self.assertIn("SR Latch", banner_txt)
        sr_count = page.locator("#questionsContainer .q-card").count()
        self.assertGreaterEqual(sr_count, 2, "Expected >= 2 filtered questions for SR Latch concept")

        # Return directly back to source concept
        banner.locator("button:has-text('Back to Concept')").click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('notesView')).display !== 'none' "
            "&& getComputedStyle(document.getElementById('page-v11')).display !== 'none'",
            timeout=5000,
        )

        # Jump from D-Latch / Transparency Trap concept, then expand to All Ch11 Qs
        dl_btn = page.locator("#v11-sec-2 .concept-exam-btn")
        self.assertEqual(dl_btn.count(), 1, "Missing Practice Exam Questions button on v11-sec-2")
        dl_btn.click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('exambankView')).display !== 'none'",
            timeout=5000,
        )
        dl_count = page.locator("#questionsContainer .q-card").count()
        self.assertGreaterEqual(dl_count, 2, "Expected >= 2 filtered questions for D-Latch concept")
        page.locator("#conceptFilterBanner button:has-text('All Ch11 Qs')").click()
        page.wait_for_function(
            "() => getComputedStyle(document.getElementById('conceptFilterBanner')).display === 'none'",
            timeout=3000,
        )
        all_ch11_count = page.locator("#questionsContainer .q-card").count()
        self.assertGreater(all_ch11_count, dl_count, "Clearing concept filter should show more Ch11 questions")


class TestTier1WidgetsAndSVGs(BaseE2ETestCase):
    """Area D: Interactive [data-widget] Simulators & SVGs (6 tests)."""

    def test_T1_VIS_01_all_13_widgets_present_and_mounted(self) -> None:
        _, page, _ = self.open_portal()
        for ch in EXPECTED_CHAPTERS:
            with self.subTest(vid=ch.vid, widget=ch.widget_id):
                select_topic_via_modal(page, ch.vid)
                w = page.locator(f"#page-{ch.vid} [data-widget='{ch.widget_id}']")
                self.assertEqual(
                    w.count(),
                    1,
                    f"Missing [data-widget='{ch.widget_id}'] inside #page-{ch.vid}",
                )
                page.wait_for_function(
                    """([vid, wid]) => {
                        const el = document.querySelector(`#page-${vid} [data-widget='${wid}']`);
                        if (!el) return false;
                        return el.getAttribute('data-mounted') === '1' ||
                               el.querySelectorAll('input, select, button').length > 0;
                    }""",
                    arg=[ch.vid, ch.widget_id],
                    timeout=4000,
                )

    def test_T1_VIS_02_base_converter_and_boolean_evaluator_compute(self) -> None:
        _, page, _ = self.open_portal()
        # v1: base-converter
        w1 = page.locator("#page-v1 [data-widget='base-converter']")
        inp = w1.locator("input[type='number'], input[type='text']").first
        inp.fill("42")
        inp.dispatch_event("input")
        inp.dispatch_event("change")
        page.wait_for_function(
            """() => {
                const txt = (document.querySelector("#page-v1 [data-widget='base-converter']")?.innerText || '').toUpperCase();
                return txt.includes('101010') && txt.includes('2A') && txt.includes('52');
            }""",
            timeout=3000,
        )

        # v2: boolean-evaluator
        select_topic_via_modal(page, "v2")
        w2 = page.locator("#page-v2 [data-widget='boolean-evaluator']")
        before = normalize_ws(w2.inner_text())
        interact_with_widget_control(
            w2,
            selector="input[type='checkbox'], button, select, input[type='text']",
        )
        after = normalize_ws(w2.inner_text())
        self.assertNotEqual(
            before,
            after,
            "boolean-evaluator did not update reactive output after interaction",
        )

    def test_T1_VIS_03_kmap_solver_and_canonical_builder_react(self) -> None:
        _, page, _ = self.open_portal()
        # v5: kmap-solver
        select_topic_via_modal(page, "v5")
        w5 = page.locator("#page-v5 [data-widget='kmap-solver']")
        before5 = normalize_ws(w5.inner_text())
        cell_btn = w5.locator("button, [data-cell], [role='button']").first
        cell_btn.click()
        page.wait_for_function(
            """(prev) => {
                const el = document.querySelector("#page-v5 [data-widget='kmap-solver']");
                return el && el.innerText.replace(/\\s+/g, ' ').trim() !== prev;
            }""",
            arg=before5,
            timeout=3000,
        )

        # v3: canonical-builder
        select_topic_via_modal(page, "v3")
        w3 = page.locator("#page-v3 [data-widget='canonical-builder']")
        before3 = normalize_ws(w3.inner_text())
        min_btn = w3.locator("button, input[type='checkbox']").first
        min_btn.click()
        page.wait_for_function(
            """(prev) => {
                const el = document.querySelector("#page-v3 [data-widget='canonical-builder']");
                return el && el.innerText.replace(/\\s+/g, ' ').trim() !== prev;
            }""",
            arg=before3,
            timeout=3000,
        )

    def test_T1_VIS_04_arithmetic_rca_sim_and_msi_decoder_mux_compute(self) -> None:
        _, page, _ = self.open_portal()
        # v8: arithmetic-rca-sim
        select_topic_via_modal(page, "v8")
        w8 = page.locator("#page-v8 [data-widget='arithmetic-rca-sim']")
        before8 = normalize_ws(w8.inner_text())
        interact_with_widget_control(
            w8,
            selector="select, input[type='range'], input[type='number'], button, input[type='checkbox']",
            input_value="8",
        )
        after8 = normalize_ws(w8.inner_text())
        self.assertNotEqual(before8, after8, "arithmetic-rca-sim output did not change")
        self.assertNotIn("NaN", after8)

        # v9: msi-decoder-mux-sim
        select_topic_via_modal(page, "v9")
        w9 = page.locator("#page-v9 [data-widget='msi-decoder-mux-sim']")
        before9 = normalize_ws(w9.inner_text())
        interact_with_widget_control(
            w9,
            selector="button, input[type='checkbox'], select, input[type='number'], input[type='range']",
        )
        after9 = normalize_ws(w9.inner_text())
        self.assertNotEqual(before9, after9, "msi-decoder-mux-sim did not update")

    def test_T1_VIS_05_sequential_widgets_v11_v12_v13_step(self) -> None:
        _, page, _ = self.open_portal()
        for vid, wid in (
            ("v11", "seq-fsm-timing-sim"),
            ("v12", "register-counter-sim"),
            ("v13", "verilog3-seq-tracer"),
        ):
            with self.subTest(vid=vid, widget=wid):
                select_topic_via_modal(page, vid)
                w = page.locator(f"#page-{vid} [data-widget='{wid}']")
                before = normalize_ws(w.inner_text())
                interact_with_widget_control(
                    w,
                    selector="button, select, input[type='checkbox'], input[type='number'], input[type='range']",
                )
                after = normalize_ws(w.inner_text())
                self.assertNotEqual(before, after, f"{wid} did not update on interaction")
                self.assertNotIn("NaN", after)
                self.assertNotIn("undefined", after)

    def test_T1_VIS_06_inline_svgs_render_nonzero_and_unique_markers(self) -> None:
        _, page, _ = self.open_portal()
        for ch in EXPECTED_CHAPTERS:
            with self.subTest(vid=ch.vid):
                select_topic_via_modal(page, ch.vid)
                svg_info = page.evaluate(
                    """(vid) => {
                        const cards = document.querySelectorAll(`#page-${vid} .svg-figure-card svg`);
                        const sizes = Array.from(cards).map(s => {
                            const r = s.getBoundingClientRect();
                            return { w: r.width, h: r.height };
                        });
                        return { count: cards.length, sizes };
                    }""",
                    ch.vid,
                )
                self.assertGreaterEqual(
                    svg_info["count"], 1, f"No SVG figure found in #page-{ch.vid}"
                )
                for sz in svg_info["sizes"]:
                    self.assertGreater(sz["w"], 0, f"Zero-width SVG in {ch.vid}")
                    self.assertGreater(sz["h"], 0, f"Zero-height SVG in {ch.vid}")

        marker_audit = page.evaluate(
            """() => {
                const markers = Array.from(document.querySelectorAll('svg marker[id]')).map(m => m.id);
                const dupes = markers.filter((id, i) => markers.indexOf(id) !== i);
                const defined = new Set(markers);
                const missingRefs = [];
                document.querySelectorAll('svg [marker-end], svg [marker-start], svg [marker-mid]').forEach(el => {
                    ['marker-end', 'marker-start', 'marker-mid'].forEach(attr => {
                        const val = el.getAttribute(attr) || '';
                        const m = val.match(/url\\(#([^)]+)\\)/);
                        if (m && !defined.has(m[1])) missingRefs.push(m[1]);
                    });
                });
                return { totalMarkers: markers.length, dupes, missingRefs };
            }"""
        )
        self.assertEqual(marker_audit["dupes"], [], f"Duplicate SVG marker IDs: {marker_audit['dupes']}")
        self.assertEqual(marker_audit["missingRefs"], [], f"Unresolved SVG marker refs: {marker_audit['missingRefs']}")


class TestTier1ScrollProgressBar(BaseE2ETestCase):
    """Area E: Minimalistic Scroll Progress Bar #scrollProgressBar (5 tests)."""

    def test_T1_SCROLL_01_present_fixed_top_minimalistic(self) -> None:
        _, page, _ = self.open_portal()
        styles = page.evaluate(
            """() => {
                const bar = document.getElementById('scrollProgressBar');
                const cs = getComputedStyle(bar);
                const r = bar.getBoundingClientRect();
                return {
                    position: cs.position,
                    top: cs.top,
                    height: r.height,
                    zIndex: parseInt(cs.zIndex, 10) || 0,
                };
            }"""
        )
        self.assertEqual(styles["position"], "fixed")
        self.assertEqual(styles["top"], "0px")
        self.assertGreater(styles["height"], 0)
        self.assertLessEqual(styles["height"], 6.0)
        self.assertGreater(styles["zIndex"], 0)

    def test_T1_SCROLL_02_width_is_zero_at_top(self) -> None:
        _, page, _ = self.open_portal()
        m = scroll_to_and_measure_bar(page, 0.0, expect_min_pct=0.0, expect_max_pct=1.0)
        self.assertLessEqual(m["stylePct"], 1.0)

    def test_T1_SCROLL_03_width_updates_proportionally_mid_page(self) -> None:
        _, page, _ = self.open_portal()
        m = scroll_to_and_measure_bar(page, 0.5, expect_min_pct=40.0, expect_max_pct=60.0)
        self.assertGreaterEqual(m["stylePct"], 45.0)
        self.assertLessEqual(m["stylePct"], 55.0)

    def test_T1_SCROLL_04_width_reaches_100_at_bottom(self) -> None:
        _, page, _ = self.open_portal()
        m = scroll_to_and_measure_bar(page, 1.0, expect_min_pct=97.0, expect_max_pct=100.5)
        self.assertGreaterEqual(m["stylePct"], 98.0)
        self.assertLessEqual(m["stylePct"], 100.1)

    def test_T1_SCROLL_05_updates_across_all_3_views(self) -> None:
        _, page, _ = self.open_portal()
        for tab in ("notes", "exambank", "major2"):
            with self.subTest(tab=tab):
                switch_tab_via_button(page, tab)
                m_top = scroll_to_and_measure_bar(page, 0.0, expect_min_pct=0.0, expect_max_pct=2.0)
                self.assertLessEqual(m_top["stylePct"], 2.0)
                m_bot = scroll_to_and_measure_bar(page, 1.0, expect_min_pct=96.0, expect_max_pct=100.5)
                self.assertGreaterEqual(m_bot["stylePct"], 97.0)


class TestTier1ExamBank(BaseE2ETestCase):
    """Area F: Exam Bank #exambankView (5 tests)."""

    def test_T1_BANK_01_populates_non_empty_questions(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        cards = page.locator("#questionsContainer .q-card")
        target = get_runtime_target()
        min_cards = 1 if target.is_mock else 10
        self.assertGreaterEqual(cards.count(), min_cards)

    def test_T1_BANK_02_filter_by_topic_and_term(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        stats_before = normalize_ws(page.locator("#filterStatsCount").inner_text())
        total_before = page.locator("#questionsContainer .q-card").count()
        # Click an actual filtering chip (exclude 'ALL' reset chips)
        chip = page.locator(
            "#sectionsChipsContainer .filter-chip:not([data-sec='ALL']), "
            "#termsChipsGrid .filter-chip:not([data-term='ALL'])"
        ).first
        self.assertGreaterEqual(chip.count(), 1, "No non-ALL filter chips rendered in Exam Bank")
        chip.click()
        page.wait_for_function(
            """(prevStats) => {
                const el = document.getElementById('filterStatsCount');
                const txt = el ? el.innerText.replace(/\\s+/g, ' ').trim() : '';
                return Boolean(txt) && txt !== prevStats;
            }""",
            arg=stats_before,
            timeout=3000,
        )
        stats_after = normalize_ws(page.locator("#filterStatsCount").inner_text())
        total_after = page.locator("#questionsContainer .q-card").count()
        self.assertNotEqual(
            stats_before,
            stats_after,
            "#filterStatsCount did not update after clicking a non-ALL filter chip",
        )
        self.assertGreaterEqual(total_after, 1)
        if page.locator("#pageSizeSelect").count() == 0 and total_before > 1:
            self.assertLess(total_after, total_before)
        else:
            self.assertLessEqual(total_after, total_before)

    def test_T1_BANK_03_search_input_filters_questions(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        search = page.locator("#searchInput")
        search.fill("Verilog")
        page.wait_for_function(
            """() => {
                const cards = document.querySelectorAll('#questionsContainer .q-card');
                return cards.length > 0 && Array.from(cards).every(c =>
                    c.innerText.toLowerCase().includes('verilog')
                );
            }""",
            timeout=3000,
        )

    def test_T1_BANK_04_answer_selection_and_solution_toggle(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        first_card = page.locator("#questionsContainer .q-card").first
        choice = first_card.locator(".choice-btn").first
        choice.click()
        page.wait_for_function(
            """() => {
                const c = document.querySelector('#questionsContainer .q-card');
                return c && c.querySelectorAll('.choice-btn.selected-correct, .choice-btn.selected-incorrect, .choice-btn.reveal-correct').length > 0;
            }""",
            timeout=3000,
        )
        toggle_btn = first_card.locator(".btn-toggle-ans")
        page.wait_for_function(
            """() => {
                const c = document.querySelector('#questionsContainer .q-card');
                return c && Boolean(c.querySelector('.m2-mcq-key-box, .m2-answer-box.revealed'));
            }""",
            timeout=3000,
        )
        toggle_btn.click()
        page.wait_for_function(
            """() => {
                const c = document.querySelector('#questionsContainer .q-card');
                return c && !c.querySelector('.m2-mcq-key-box, .m2-answer-box.revealed');
            }""",
            timeout=3000,
        )
        toggle_btn.click()
        page.wait_for_function(
            """() => {
                const c = document.querySelector('#questionsContainer .q-card');
                return c && Boolean(c.querySelector('.m2-mcq-key-box, .m2-answer-box.revealed'));
            }""",
            timeout=3000,
        )

    def test_T1_BANK_05_exam_bank_images_load_cleanly(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "exambank")
        page.wait_for_function(
            "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
            timeout=5000,
        )
        # Switch #pageSizeSelect to ALL (if paginated) so Page 2+ figure questions render
        page_sel = page.locator("#pageSizeSelect")
        if page_sel.count() == 1:
            chosen_val = page_sel.evaluate(
                """(el) => {
                    const opts = Array.from(el.options || []);
                    const allOpt = opts.find(
                        o => o.value.toUpperCase() === 'ALL' || o.text.trim().toUpperCase() === 'ALL'
                    );
                    if (allOpt) return allOpt.value;
                    let best = null;
                    let bestNum = -1;
                    for (const o of opts) {
                        const n = parseInt(o.value, 10);
                        if (!Number.isNaN(n) && n > bestNum) { bestNum = n; best = o.value; }
                    }
                    return best;
                }"""
            )
            if chosen_val is not None:
                page_sel.select_option(chosen_val)
                page.wait_for_function(
                    "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
                    timeout=4000,
                )

        def collect_imgs() -> list[dict]:
            try:
                page.wait_for_function(
                    "() => Array.from(document.querySelectorAll('#exambankView img')).every(i => i.complete)",
                    timeout=4000,
                )
            except Exception:
                pass
            return page.evaluate(
                """() => Array.from(document.querySelectorAll('#exambankView img')).map(img => ({
                    src: img.getAttribute('src') || '',
                    complete: img.complete,
                    nw: img.naturalWidth,
                    nh: img.naturalHeight,
                }))"""
            )

        img_stats = collect_imgs()
        # Fallback: if still paginated and Page 1 has no images, iterate Next pages
        if not img_stats:
            for _ in range(15):
                next_btn = page.locator(
                    "#paginationBar button:has-text('Next'), .pagination button:has-text('Next'), button[data-page-action='next']"
                ).first
                if next_btn.count() == 0 or next_btn.is_disabled():
                    break
                next_btn.click()
                page.wait_for_function(
                    "() => document.querySelectorAll('#questionsContainer .q-card').length > 0",
                    timeout=4000,
                )
                img_stats.extend(collect_imgs())

        self.assertGreaterEqual(len(img_stats), 1, "Expected at least 1 figure image in Exam Bank")
        for st in img_stats:
            self.assertTrue(st["complete"] and st["nw"] > 0, f"Broken Exam Bank img: {st}")


class TestTier1Major2Review(BaseE2ETestCase):
    """Area G: Major 2 Review #major2View & Annotated Paper Crops (6 tests)."""

    def test_T1_M2_01_dedicated_page_accessible_and_titled(self) -> None:
        _, page, _ = self.open_portal()
        btn = page.locator("#btnMajor2")
        self.assertEqual(btn.count(), 1, "Missing #btnMajor2 tab button")
        self.assertRegex(btn.inner_text(), r"Major\s*2\s*Review", "Button should say Major 2 Review")
        switch_tab_via_button(page, "major2")
        heading_txt = normalize_ws(page.locator("#major2View").inner_text())
        self.assertRegex(heading_txt, r"Major\s*2\s*Review")

    def test_T1_M2_02_opening_ledger_lists_all_deducted_questions(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "major2")
        # Inspect opening summary section in explicit priority order so intro .section-card never shadows <table>
        ledger_text = page.evaluate(
            """() => {
                const root = document.getElementById('major2View');
                if (!root) return '';
                const ledger =
                    root.querySelector('#major2Ledger') ||
                    root.querySelector('.major2-ledger') ||
                    root.querySelector('table') ||
                    root.querySelector('.section-card');
                return ledger ? ledger.innerText : root.innerText.slice(0, 3500);
            }"""
        )
        for label, pat in MAJOR2_GE1_PATTERNS:
            with self.subTest(question=label):
                self.assertRegex(
                    ledger_text,
                    re.compile(pat, re.IGNORECASE),
                    f"Opening Major 2 ledger missing >=1pt deducted item {label}",
                )
        full_text = page.locator("#major2View").inner_text()
        for label, pat in MAJOR2_LT1_PATTERNS:
            with self.subTest(question=label):
                self.assertRegex(
                    full_text,
                    re.compile(pat, re.IGNORECASE),
                    f"Major 2 ledger missing {label} for complete deduction accounting",
                )

    def test_T1_M2_03_missing_pages_and_records_audit_stated(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "major2")
        txt = normalize_ws(page.locator("#major2View").inner_text())
        self.assertRegex(
            txt,
            re.compile(r"(missing|located|12\s*/\s*12|21\s*/\s*21|0\s+missing)", re.IGNORECASE),
            "Major 2 Review must explicitly state missing pages/deduction records audit status",
        )

    def test_T1_M2_04_every_deducted_question_has_3_pedagogical_parts(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "major2")
        cards = page.locator(
            "#major2View .major2-question-card, #major2View [data-m2-question], #major2View .section-card:has(img)"
        )
        self.assertGreaterEqual(
            cards.count(), 8, "Expected >= 8 deducted question review sections on Major 2 Review"
        )
        count = cards.count()
        for idx in range(count):
            card = cards.nth(idx)
            txt = normalize_ws(card.inner_text()).lower()
            imgs = card.locator("img").count()
            with self.subTest(card_index=idx):
                self.assertGreaterEqual(imgs, 1, f"Major 2 card #{idx} missing annotated paper <img>")
                self.assertTrue(
                    "student" in txt or "submitted" in txt or "what you wrote" in txt,
                    f"Major 2 card #{idx} missing student's solution walkthrough",
                )
                self.assertTrue(
                    "correct" in txt or "better" in txt or "official" in txt,
                    f"Major 2 card #{idx} missing better/correct solution",
                )

    def test_T1_M2_05_annotated_pngs_load_http_200_and_nonzero_dims(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "major2")
        imgs = page.evaluate(
            """() => Array.from(document.querySelectorAll('#major2View img')).map(img => ({
                src: img.src,
                complete: img.complete,
                nw: img.naturalWidth,
                nh: img.naturalHeight,
            }))"""
        )
        self.assertGreaterEqual(len(imgs), 8, "Expected >= 8 annotated paper images in #major2View")
        for info in imgs:
            self.assertTrue(info["complete"], f"Image not complete: {info}")
            self.assertGreaterEqual(info["nw"], 100, f"Image too narrow: {info}")
            self.assertGreaterEqual(info["nh"], 50, f"Image too short: {info}")
            resp = page.request.get(info["src"])
            self.assertEqual(resp.status, 200, f"Failed fetching {info['src']}")

    def test_T1_M2_06_pil_pixel_level_red_annotation_verification(self) -> None:
        _, page, _ = self.open_portal()
        switch_tab_via_button(page, "major2")
        srcs = page.evaluate(
            "() => Array.from(document.querySelectorAll('#major2View img')).map(i => i.src)"
        )
        self.assertGreaterEqual(len(srcs), 8)
        for src in srcs:
            with self.subTest(img=src):
                resp = page.request.get(src)
                self.assertEqual(resp.status, 200)
                stats = inspect_png_red_annotations(resp.body())
                self.assertGreaterEqual(
                    stats["red_pixels"],
                    40,
                    f"Annotated paper image {src} has only {stats['red_pixels']} red pixels (<40)",
                )
