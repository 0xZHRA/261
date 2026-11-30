# Scope: Milestone M2 — Chapters `v1..v5` (Major 1 Foundations, Weeks 1–5)

## Architecture
- Five independent chapter lesson pages in `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v1\page_v1.html` through `sections\v5\page_v5.html`, each adhering strictly to `playground/prompts/01_LESSON_WRITER_PROMPT.md`, `playground/templates/section_lesson.example.html`, `playground/reference/LESSONS_LEARNED_AND_PITFALLS.md`, and `playground/scripts/verify_lesson.py`.
- Each chapter embeds one declarative interactive widget slot `<div class="coe-widget-card" data-widget="<widget_id>" data-title="..."></div>` serviced by the M1-completed `js/interactive_widgets.js`, plus 3–6 inline SVGs in `.svg-figure-card` with unique `vK-` prefixed `<marker id="...">`.
- Each chapter is delegated to an independent `self` sub-orchestrator (`sub_orch_m2_v1`..`sub_orch_m2_v5`) executing the full 2B cycle (2 Explorers/Spec Miners -> 1 Worker -> Concurrent Wave [1 Reviewer + 1 Challenger + 1 Forensic Auditor]) with strictly disjoint write ownership.

## Feature Inventory
Every M2 feature from `PROJECT.md` and `DISPATCH.md` assigned to a sub-milestone (none unassigned).

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 5 | `v1`: Number Systems, Arithmetic & Codes (W1–2, L1–5) | Weighted number systems; dec/bin/oct/hex conversions (integers, fractions, repeating fractions); unsigned binary & hex arithmetic (add/sub/mult); BCD 8421, Excess-3, Gray code, ASCII; odd/even parity error detection; `data-widget="base-converter"`; 3–6 `v1-` SVGs; worked COE 202 problems & quick checks | M2.1 | `01-NumberSystems.pdf`, `Information_Processing.pdf`, `Nmbr_Sys.pdf`, `Base_Conv.pdf`, `Nmbr_Arith.pdf`, `Code.pdf`, `261-COE202_Guide.pdf` L1–L5 |
| 6 | `v2`: Binary Logic & Boolean Algebra (W2, L6–8) | Binary logic gates & truth tables; Boolean postulates & theorems (incl. absorption, consensus); Principle of Duality; DeMorgan's laws; step-by-step algebraic simplification; `data-widget="boolean-evaluator"`; 3–6 `v2-` SVGs; worked COE 202 problems & quick checks | M2.2 | `02-BooleanAlgebra.pdf`, `Binary_Logic.pdf`, `261-COE202_Guide.pdf` L6–L8 |
| 7 | `v3`: Canonical & Standard Forms (W3, L9–10) | Literals, product/sum terms; minterms $m_i$ & maxterms $M_i$; $\Sigma m$ / $\Pi M$ & complement switching; truth table to canonical SOM/POM; standard SOP/POS; 2-level AND-OR / OR-AND; `data-widget="canonical-builder"`; 3–6 `v3-` SVGs; worked COE 202 problems & quick checks | M2.3 | `03-StandardAndCanonicalForms.pdf`, `Std_Cnonic_Forms.pdf`, `261-COE202_Guide.pdf` L7–L10 |
| 8 | `v4`: Gate Timing, Universal Gates & XOR/Parity (W4, L10, L16–17) | Physical characteristics (voltage levels, noise margins, fan-in/fan-out, $t_{PLH}/t_{PHL}/t_{pd}$); timing waveforms & static glitches/hazards; tri-state buffers & bus contention; universal NAND/NOR 2-level & multilevel bubble-pushing; XOR/XNOR odd/even functions & parity generators/checkers; `data-widget="gate-timing-sim"`; 3–6 `v4-` SVGs; worked COE 202 problems & quick checks | M2.4 | `06 - Other Gates.pdf`, `Phys_P.pdf`, `261-COE202_Guide.pdf` L9–L10, L16–L17 |
| 9 | `v5`: Karnaugh Maps & Don't-Care Simplification (W5, L12–15) | 2/3/4-variable K-maps; Gray-code wrap-around; Implicants, Prime Implicants (PIs), Essential PIs (EPIs), cyclic maps; minimal SOP; minimal POS (grouping 0s); don't-care ($X$) optimization; `data-widget="kmap-solver"`; 3–6 `v5-` SVGs; worked COE 202 problems & quick checks | M2.5 | `05-Karnaugh Maps.pdf`, `261-COE202_Guide.pdf` L11–L15 |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|---|---|---|---|
| M2.1 | Chapter `v1` — Number Systems, Arithmetic & Codes | `coe202_repo/sections/v1/page_v1.html` (`display: block`, widget `base-converter`) | none | IN_PROGRESS (`sub_orch_m2_v1` `f49e181e-c065-45b9-b32a-ea030f0519c8`) |
| M2.2 | Chapter `v2` — Binary Logic & Boolean Algebra | `coe202_repo/sections/v2/page_v2.html` (`display: none`, widget `boolean-evaluator`) | none | IN_PROGRESS (`sub_orch_m2_v2` `8fa8cadb-0385-4f12-af95-7661fcb58752`) |
| M2.3 | Chapter `v3` — Canonical & Standard Forms | `coe202_repo/sections/v3/page_v3.html` (`display: none`, widget `canonical-builder`) | none | IN_PROGRESS (`sub_orch_m2_v3` `6e4e6c56-9e64-4159-9a32-26ed1584f354`) |
| M2.4 | Chapter `v4` — Gate Timing, Universal Gates & XOR/Parity | `coe202_repo/sections/v4/page_v4.html` (`display: none`, widget `gate-timing-sim`) | none | IN_PROGRESS (`sub_orch_m2_v4` `04d5ba24-e44b-4f2e-a38d-8269d5eed9f1`) |
| M2.5 | Chapter `v5` — Karnaugh Maps & Don't-Care Simplification | `coe202_repo/sections/v5/page_v5.html` (`display: none`, widget `kmap-solver`) | none | IN_PROGRESS (`sub_orch_m2_v5` `2e69febe-d143-4e6c-b792-b10652389c93`) |

## Interface Contracts
### `index.html` & `js/interactive_widgets.js` ↔ `sections/v1..v5/page_vK.html`
- Root element: `<section class="topic-page-unit topic-page" id="page-vK" style="display: block|none;">` (`block` ONLY for `v1`, `none` for `v2..v5`).
- Preserve `.page-header`, `.lesson-video-block` (verbatim YouTube IDs & structure from existing scaffold / `course_config.json`), and `.lesson-footer-nav` (if present in existing scaffold — inspect existing `page_vK.html` first!).
- Embed interactive widget mount point: `<div class="coe-widget-card" data-widget="<widget_id>" data-title="..."></div>` (no inline `<script>` inside `page_vK.html` unless scaffold requires; rely on `js/interactive_widgets.js`).
- Strict `verify_lesson.py` Fix 1+2 compliance: `.prior-knowledge-box.lesson`, `.body-text.lesson`, `.example` (`.problem`, `.step`, `.answer`), `.why`, `.formula-box` (with `.block-title`), `.quick-check` (exact 4 `<div>` inside `.options`, `.quick-check-details`, `.quick-check-ans` starting with `<strong>Answer: (X)`), `.trap-compare-grid` (`.trap-wrong` / `.trap-right`), `.exam-five-box`, `<span class="source-tag">`, `.svg-figure-card` (3–6 SVGs, `vK-` markers, plain-text `.svg-caption`).
- Each chapter must pass `python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py vK C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\vK\page_vK.html <block|none>` AND isolated Playwright browser verification in `%TEMP%` (desktop `1280x900` + mobile `390x844`, KaTeX rendered, widget mounted & functional, SVG markers valid, 0 console/page errors, 0px horizontal overflow) AND Reviewer + Challenger + Forensic Auditor intermediate audit.
