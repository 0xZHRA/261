# Project: COE 202 Personal Study & Exam-Mastery Portal (`0xZHRA/COE202`)

## Architecture
- **Core Stack**: Single-file-centric Vanilla HTML5/CSS3/ES6 static web portal derived from `C:\Users\acer\Desktop\Automation\Academic\playground` (`templates/portal_shell.html`, `init_course_portal.py`, `assemble_portal.py`, KaTeX `0.16.9` CDN, zero external build toolchains). Works on both GitHub Pages HTTPS and offline `file://`.
- **Views & Navigation (`.top-nav-bar`)**:
  - `Notes` (`#notesView`, default): 13 syllabus chapters (`#page-v1` .. `#page-v13`) navigable via `#btnTopicSelect` modal (`#topicsModalOverlay`), prev/next footer links, and `?tab=notes&topic=vK`.
  - `Exam Bank` (`#exambankView`): Lazy-initialized interactive exam bank (`course_bank.js` / `course_bank.json`) filtered by unit/exam/difficulty, `?tab=exambank`.
  - `Major 2 Review` (`#major2View`): Dedicated top-level review view outside `#page-vN` (so `verify_portal.py` lesson rules stay strictly enforced on `v1..v13`), navigable via `#btnMajor2` and `?tab=major2`, with lazy KaTeX rendering (`renderTopicMath('major2View')`).
- **Scroll Progress Bar (R4)**: `#scrollProgressBar` fixed at top (`height: 2.5px`, `var(--accent)`), driven by `updateProgressBar()` with `rAF` throttling and height invalidation on `resize`, `<details>` `toggle`, `switchTopic()`, and `switchTab()` across all 3 views.
- **Interactive Chapter Simulations**: Shared `js/interactive_widgets.js` scans `[data-widget]` placeholders inside `#page-v1..#page-v13` and mounts lightweight, mobile-safe interactive widgets with instant feedback, keeping startup DOM lightweight and passing `node --check`.
- **5 Polarity-Authentic Themes**: `light`, `sepia`, `dark`, `tokyo-night`, `gruvbox-dark` with full `PORTAL_VARS` and `PAPER_VARS` token parity.

## Feature Inventory
Every Survey feature assigned a milestone (none unassigned).

| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 1 | Portal Shell, Config & Theme Parity | `course_config.json` (13 chapters + YouTube IDs), `.nojekyll`, `init_course_portal.py` scaffold, 5 themes | M1 | `playground/ARCHITECTURE.md`, `COE202_Syllabus.md` |
| 2 | Minimalistic Scroll Progress Bar (R4) | Top fixed `#scrollProgressBar` updating 0%–100% accurately across Notes, Exam Bank, Major 2 Review, `resize`, `<details>` toggle | M1 | `playground/templates/portal_shell.html`, R4 |
| 3 | Top Nav & `Major 2 Review` View Shell | `#btnMajor2` tab, `#major2View`, `switchTab('major2')`, `?tab=major2`, desktop `<=62px` & mobile `390px` `0px` overflow | M1 | `playground/AGENT_HANDOFF.md`, R4/R5 |
| 4 | Shared Interactive Widget Runtime (`js/interactive_widgets.js`) | Declarative `[data-widget]` engine for all 13 chapter simulators/visualizers, syntax-checked & mobile-safe | M1 | R3, `explorer_survey_1` |
| 5 | `v1`: Number Systems, Arithmetic & Codes (W1–2, L1–5) | Base conversions, unsigned arithmetic, BCD/XS-3/ASCII/parity + interactive base/code converter + SVGs + worked exam problems | M2 | `01-NumberSystems.pdf`, `261-COE202_Guide.pdf` |
| 6 | `v2`: Binary Logic & Boolean Algebra (W2, L6–8) | Gates, truth tables, identities, duality, DeMorgan + interactive Boolean evaluator + SVGs + worked exam problems | M2 | `02-BooleanAlgebra.pdf`, `Binary_Logic.pdf` |
| 7 | `v3`: Canonical & Standard Forms (W3, L9–10) | Minterms, maxterms, SOM/POM, SOP/POS, 2-level gates + interactive truth-table-to-SOP/POS builder + SVGs + worked exam problems | M2 | `03-StandardAndCanonicalForms.pdf`, `Std_Cnonic_Forms.pdf` |
| 8 | `v4`: Gate Timing, Universal Gates & XOR/Parity (W4, L10, L16–17) | Propagation delay, timing diagrams, tri-state, NAND/NOR 2-level & multilevel, XOR/XNOR parity + interactive timing/gate tracer + SVGs + worked exam problems | M2 | `06 - Other Gates.pdf`, `Phys_P.pdf`, `261-COE202_Guide.pdf` |
| 9 | `v5`: Karnaugh Maps & Don't-Care Simplification (W5, L12–15) | 2/3/4-var K-maps, PI/EPI, POS, don't-cares + interactive K-Map group solver + SVGs + worked exam problems | M2 | `05-Karnaugh Maps.pdf`, `261-COE202_Guide.pdf` |
| 10 | `v6`: Verilog Part 1 — Structural & Dataflow (W6, L11, L11.5, V53) | Expanded syntax, module instantiation, gate netlist, `assign`, `#delay`, testbench + interactive Verilog 1 delay/wire tracer + SVGs + worked exam problems (incl. T261 M2 Q1) | M3 | `04-Verilog 1_3.pdf`, `Lecture1.ppt`, `coe202_exam2_bank.json` |
| 11 | `v7`: Combinational Circuit Design Procedure (W7, L18) | Systematic design, code converters, 7-seg decoder, iterative design + interactive 7-seg & code converter lab + SVGs + worked exam problems | M3 | `07 - Combinational Circuits Design.pdf`, `Comb_Logic.pdf` |
| 12 | `v8`: Arithmetic Circuits, Signed Numbers & Delay (W7–8, L18–23, V45–47) | HA/FA, RCA parallel vs carry-chain delay, CLA, comparators, signed SM/1's/2's, adder-subtractor, contraction + interactive RCA delay & signed arithmetic simulator + SVGs + worked exam problems (incl. T261 M2 Q2/Q3/Q6) | M3 | `08 - Arithmetic Circuits - Lecture Notes.pdf`, `Arithmetic_Circuits_Study_Guide.pdf` |
| 13 | `v9`: MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX (W9–10, L24–28, V44, V48) | Decoders, decoder trees, active-low/high outputs, min/max-gate OR/NOR choice, encoders, priority encoders, MUX trees, Shannon expansion, DEMUX + interactive Decoder/MUX simulator + SVGs + worked exam problems (incl. T261 M2 Q4/Q5) | M3 | `09 - Functional Blocks 2.pdf`, `Dec_Enc.pdf`, `MUX_DEMUX.pdf`, `MSI_Examples.pdf` |
| 14 | `v10`: Verilog Part 2 — Behavioral Combinational Modeling (W11–13, L29.1–29.2) | Operators, `always @(*)`, blocking `=`, `if`/`else`, `case`, ALU, MUX, priority encoder, decoder, 7-seg + interactive behavioral simulator + SVGs + worked exam problems | M3 | `10 - Verilog 2.pdf`, `Introduction_to_Verilog_-_Lecture2_Old_Exams.pdf` |
| 15 | `v11`: Sequential Circuits — Latches, FFs, Timing & FSM Design (W11–13, L30–34, V49–52) | SR/D latches, D-FF (plus JK/T reference), `t_setup`/`t_hold`/`f_max`, characteristic/excitation tables, analysis, Mealy/Moore, state reduction/design + interactive FSM & timing simulator + SVGs + worked exam problems | M4 | `11 - Sequential Circuits Analysis and Design.pdf`, `Seq_*.pdf` |
| 16 | `v12`: Registers & Counters (W14–15, L35–37, V52) | Parallel-load registers, shift/universal shift registers, ripple & sync counters, up-down, custom modulo counters + interactive shift-register & modulo-counter stepper + SVGs + worked exam problems | M4 | `12 - Registers and Counters.pdf`, `registers.pdf`, `counters.pdf` |
| 17 | `v13`: Verilog Part 3 — Sequential, FSM, Registers & Counters (W14–15, L38–40) | Expanded D-latch/D-FF (sync vs async reset), `<=` vs `=`, structural sequential, FSM state encoding/modeling, registers & counters + interactive `<=` vs `=` timing/FSM tracer + SVGs + worked exam problems | M4 | `13 - Introduction to Verilog - Lecture3.pdf`, `Lecture3.ppt` |
| 18 | Exam Bank (`course_bank.js`, `course_bank.json`, `figures/qbank/`) | Complete solved question bank across `v1..v13`, M1, M2 (incl. T261 M2), Finals (T231, T232, T241, T242), Verilog old exams, verified image assets | M5 | `coe202_final_bank.json`, `coe202_exam2_bank.json`, Final PDFs |
| 19 | `Major 2 Review` Page & Annotated Paper Crops (`figures/major2/`) | Opening list of all deducted questions (`>=1` pt: 8 items + `Q1a`/`Q1b` for complete `-19.0` ledger), missing-records audit statement, student step-by-step walkthrough, high-DPI paper crops with red boxes/circles on exact errors, better/correct step-by-step solutions | M5 | `gradescope_audit/page_08..18.png`, `parsed_questions.txt`, `COE202_T261_Exam2_KEY.pdf`, `00_MY_COE202_EXAM2_DIAGNOSIS_AND_WEAK_SPOTS.md` |
| 20 | E2E Testing Track (Tiers 1–4 Opaque-Box Suite + `TEST_READY.md`) | Independent requirement-driven Playwright/CLI test suite verifying R1–R6 across desktop & mobile | E2E | `ORIGINAL_REQUEST.md`, `PROJECT.md` |
| 21 | Final Assembly, Tiers 1–4 E2E Pass, Tier 5 Adversarial Hardening | `assemble_portal.py` + `major2View` integration, `verify_portal.py`, `test_video_progress.js`, `cdp_screenshot_audit.js`, E2E Tiers 1–4 pass, Tier 5 Challenger hardening | M6 | `playground/scripts/`, `TEST_READY.md` |
| 22 | GitHub Push & Live Deployment (`0xZHRA/COE202`) | Clean commit (`0xZHRA <95636416+0xZHRA@users.noreply.github.com>`), push `main`, enable GitHub Pages, live HTTPS HTTP 200 E2E browser check, cleanup temp clone | M6 | R6, `env_check.md` |

## Milestones
| # | Name | Scope | Dependencies | Status |
|---|------|-------|-------------|--------|
| M1 | Portal Shell & Interactive Widgets Core | `course_config.json`, `.nojekyll`, `index.html` shell (`#scrollProgressBar`, `#major2View`, 5 themes, mobile nav), `js/interactive_widgets.js` | none | DONE (`sub_orch_m1_v2` `e0215d7e-5949-4588-a19c-81d88c9be778` — PASS) |
| M2 | Chapters v1–v5 (Major 1 Foundations) | `sections/v1/page_v1.html` .. `sections/v5/page_v5.html` | M1 | IN_PROGRESS (`c3ecabd1-96a8-467d-b245-92352aa634e8`) |
| M3 | Chapters v6–v10 (Verilog 1–2, Arithmetic, MSI) | `sections/v6/page_v6.html` .. `sections/v10/page_v10.html` | M1 | IN_PROGRESS (`ef4ab899-4628-4335-b372-5e2a83c7d142`) |
| M4 | Chapters v11–v13 (Sequential, Counters, Verilog 3) | `sections/v11/page_v11.html` .. `sections/v13/page_v13.html` | M1 | IN_PROGRESS (`0afa42fe-0acd-4cd2-bda3-021852c0c179`) |
| M5 | Exam Bank & Major 2 Review | `course_bank.js`, `course_bank.json`, `figures/qbank/*`, `figures/major2/*`, `sections/major2_review.html` | M1 | IN_PROGRESS (`94c51f09-c3a9-42e6-b2bb-a90dcf5cfea0`) |
| E2E | E2E Testing Track (Opaque-Box Suite) | Independent Tiers 1–4 verification suite in `teamwork_tmp/coe202_e2e_tests/` + `TEST_READY.md` | none | IN_PROGRESS (`e2e_orch_r2` `3edadada-322d-48be-98d5-0cc4b972be10`) |
| M6 | Final Milestone: Assembly, E2E Pass, Tier 5 & Live Deploy | Assemble portal, pass Tiers 1–4 E2E + Tier 5 adversarial, push `0xZHRA/COE202`, deploy GitHub Pages, verify live URL, cleanup temp dir | M2, M3, M4, M5, E2E | PLANNED |

## Interface Contracts

### `index.html` ↔ `sections/v1..v13/page_vK.html`
- Each `page_vK.html` wraps `<section class="topic-page-unit topic-page" id="page-vK" style="display: none;">` (`style="display: block;"` only for `v1`).
- Strictly conforms to `playground/scripts/verify_lesson.py` (`Fix 1+2` `.lesson` classes, balanced KaTeX, globally unique `<marker id="vK-...">`, 3–6 SVGs in `.svg-figure-card`, 0 prohibited classes/inline margins).
- Embeds interactive widget mount points using `<div class="coe-widget-card" data-widget="<widget_id>" data-title="..."></div>` (pure declarative HTML — no `<script>` inside `page_vK.html`).

### `index.html` ↔ `js/interactive_widgets.js`
- `index.html` includes `<script src="js/interactive_widgets.js" defer></script>` (or before closing `</body>`).
- `window.COE202Widgets.mountAll()` / `window.COE202Widgets.mountInContainer(el)` lazily or eagerly initializes every `[data-widget]` element once (`data-mounted="1"` guard).
- Supported `data-widget` IDs:
  - M2 (`v1..v5`): `base-converter`, `boolean-evaluator`, `canonical-builder`, `gate-timing-sim`, `kmap-solver`
  - M3 (`v6..v10`): `verilog1-tracer`, `comb-7seg-lab`, `arithmetic-rca-sim`, `msi-decoder-mux-sim`, `verilog2-behavioral-sim`
  - M4 (`v11..v13`): `seq-fsm-timing-sim`, `register-counter-sim`, `verilog3-seq-tracer`
- Every widget fits cleanly inside `.section-card` at both `1280px` desktop and `390px` mobile (`max-width: 100%; overflow-x: auto;` where tables/diagrams exist), uses theme CSS variables (`var(--bg-card)`, `var(--text-primary)`, `var(--accent)`, `var(--border-subtle)`), and never logs console errors.

### `index.html` ↔ `sections/major2_review.html` & `figures/major2/`
- `index.html` has `#btnMajor2` in `.top-nav-bar .tab-switch` calling `switchTab('major2')`, and `<div id="major2View" style="display: none;">` inside `.main-wrapper`.
- `switchTab('major2')` hides `#notesView` and `#exambankView`, shows `#major2View`, stops any playing YouTube video, invalidates `cachedScrollHeight = 0`, restores scroll position, updates `#scrollProgressBar`, and calls `renderTopicMath('major2View')`.
- `sections/major2_review.html` contains the complete Major 2 Review HTML (with relative asset links `figures/major2/major2_*.png` and KaTeX delimiters `$...$`/`$$...$$`) spliced cleanly into `#major2View` during assembly.

### `index.html` ↔ `course_bank.js` / `course_bank.json`
- `index.html` loads `<script src="course_bank.js?v=coe202_t261"></script>` defining `window.COURSE_BANK = [...]`.
- Every bank item has `id`, `topicId` (`"v1"`..`"v13"`), `topicTitle`, `source` (e.g., `"T261 Exam 2"`, `"T242 Final"`, `"T241 Final"`, `"T232 Final"`, `"T231 Final"`, `"Verilog L2 Old Exams"`), `questionNumber`, `difficulty`, `promptHtml`, `solutionHtml`, `answerText`, and any referenced `figures/qbank/...` images exist on disk.

### Scroll Progress Bar (`#scrollProgressBar`)
- Fixed top bar (`id="scrollProgressBar"`, `height: 2.5px`, `width: 0%` at `scrollY === 0`, `width: 100%` at `scrollY >= scrollHeight - innerHeight`).
- `updateProgressBar()` recalculates `cachedScrollHeight` when invalidated on `scroll`, `resize`, `<details>` `toggle`, `switchTopic()`, and `switchTab()`.

## Code Layout (Temporary Build & Repo Directory)
Repo working clone: `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo` (cleaned up after push & live verification):
```text
coe202_repo/
├── .nojekyll
├── index.html
├── course_config.json
├── course_bank.js
├── course_bank.json
├── js/
│   └── interactive_widgets.js
├── figures/
│   ├── major2/                  # Annotated student paper PNGs with red boxes/circles
│   └── qbank/                   # Extracted exam bank figures
└── sections/
    ├── v1/page_v1.html .. v13/page_v13.html
    └── major2_review.html
```
E2E Testing Suite directory (kept outside `coe202_repo` so repo stays clean):
```text
C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_e2e_tests\
```
