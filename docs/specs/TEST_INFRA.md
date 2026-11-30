# E2E Test Infra: COE 202 Personal Study & Exam-Mastery Portal (`0xZHRA/COE202`)

## Test Philosophy
- **Opaque-box, requirement-driven**: Derived strictly from `ORIGINAL_REQUEST.md` (R1–R6), `PROJECT.md` (22 features & interface contracts), `playground` blueprint contracts, and `explorer_survey_2` syllabus & Major 2 inventories. Zero dependency on `coe202_repo` internal implementation files.
- **Dual-Target Execution**: Identical Playwright + HTTP behavioral assertions run against either:
  1. Local built portal (`--portal-dir <dir>` via ephemeral `127.0.0.1:0` HTTP server + optional `playground/scripts/` CLI checks),
  2. Live deployed URL (`--url <https://...>` / `--base-url <https://...>`), or
  3. Self-contained requirement-compliant mock fixture (`--mock`).
- **Methodology**: Category-Partition + Boundary Value Analysis (BVA) + Pairwise Combinatorial Testing + Real-World Student Workload Testing (Tiers 1–4).
- **Resilient Runtime**: Python 3.11 stdlib `unittest` + Playwright (`channel="chrome"` -> `"msedge"` -> `chromium-1228` fallback chain) + Pillow (`PIL`) pixel verification + Node `v24` syntax/bridge checks. Zero `pytest` dependency; zero hardcoded sleeps (`wait_for_function` polling + strict timeouts).

## Feature Inventory
| # | Feature Area | Source (`ORIGINAL_REQUEST.md` / `PROJECT.md`) | Tier 1 | Tier 2 | Tier 3 | Tier 4 |
|---|---|---|---|---|---|---|
| 1 | Portal Shell, Config & 5-Theme Parity | R4, R6, `PROJECT.md` #1 | `T1-SHELL-01..06` | `T2-BND-01..02` | `T3-X-01..04, 06` | `T4-STU-04` |
| 2 | Minimalistic Scroll Progress Bar (`#scrollProgressBar`) | R4, `PROJECT.md` #2 | `T1-SCROLL-01..05` | `T2-BND-03..04` | `T3-X-01..02` | `T4-STU-01, 03` |
| 3 | Top Nav & `Major 2 Review` Shell (`#btnMajor2`, `#major2View`) | R4, R5, `PROJECT.md` #3 | `T1-SHELL-05..06`, `T1-M2-01` | `T2-BND-01..02` | `T3-X-01..04` | `T4-STU-03` |
| 4 | Shared Interactive Widget Engine (`js/interactive_widgets.js`) | R3, `PROJECT.md` #4 | `T1-VIS-01..05` | `T2-BND-05..06` | `T3-X-02, 06` | `T4-STU-01, 02, 05` |
| 5–17 | Syllabus Chapters `v1..v13` (Explanations, SVGs, Worked Examples, Quick Checks, Widgets) | R1, R2, R3, `PROJECT.md` #5–17 | `T1-SYL-01..06`, `T1-EXPL-01..05`, `T1-VIS-01..06` | `T2-BND-02..06` | `T3-X-02, 05, 06` | `T4-STU-01, 02, 05` |
| 18 | Exam Bank (`#exambankView`, `course_bank.js/json`, `figures/qbank/`) | R3, `PROJECT.md` #18 | `T1-BANK-01..05` | `T2-BND-07` | `T3-X-01..06` | `T4-STU-02, 05` |
| 19 | `Major 2 Review` & Annotated PNGs (`figures/major2/*.png`) | R5, `PROJECT.md` #19 | `T1-M2-01..06` | `T2-BND-02..03` | `T3-X-01..06` | `T4-STU-03` |
| 20–22 | E2E Track, Playground Scripts Integration & Live HTTP 200 Deploy | R6, `PROJECT.md` #20–22 | `T1-SHELL-01..02` + `playground_bridge` | `T2-BND-01` | `T3-X-06` | `T4-STU-01..05` |

## Test Architecture
- **Suite Directory (strictly outside `coe202_repo`):** `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_e2e_tests\`
- **Runner Entrypoint:** `python runner.py`
  - `--portal-dir <path>`: Starts ephemeral `ThreadingHTTPServer` on `127.0.0.1:0` serving `<path>` and runs Playwright tests against `http://127.0.0.1:<port>/index.html`.
  - `--url <url>` / `--base-url <url>`: Targets a live deployed HTTP/HTTPS portal URL directly.
  - `--mock`: Targets bundled `mock_fixture/` for standalone E2E suite self-verification.
  - `--tier all|1|2|3|4`: Runs all tiers or a selected tier.
  - `--run-playground-scripts`: (Local `--portal-dir` / `--mock` modes) Runs `verify_portal.py`, `test_video_progress.js`, `cdp_screenshot_audit.js`, and `node --check` on `js/interactive_widgets.js` & `course_bank.js`.
  - `--json-out <path>`: Writes machine-readable pass/fail summary.
- **Directory Layout:**
  - `runner.py`, `config.py`, `server.py`, `browser.py`, `helpers.py`, `playground_bridge.py`
  - `tiers/base.py`, `tiers/tier1_features.py`, `tiers/tier2_boundaries.py`, `tiers/tier3_cross_feature.py`, `tiers/tier4_workflows.py`
  - `mock_fixture/` (requirement-compliant self-test portal fixture with 13 chapters, 13 widgets, exam bank, and Pillow-annotated Major 2 PNGs)
- **Pass/Fail Semantics:** Exit code `0` iff all executed tests and enabled checks pass; non-zero (`1`) on any assertion failure, `pageerror`, `console.error`, broken `<img>`, HTTP `>= 400` asset response, mobile horizontal overflow (`scrollWidth > 392`), KaTeX error/leak, or missing red annotation pixels on `Major 2 Review` PNGs.

## Real-World Application Scenarios (Tier 4)
| # | Scenario | Features Exercised | Complexity |
|---|---|---|---|
| 1 | `T4-STU-01`: Struggling Student Chapter Mastery (`v1` -> modal `v8` RCA sim -> Quick Check -> `<details>` -> scroll bar -> `v9`) | Nav, Modal, Explanations, Widget, Quick Check, Scroll Bar | Medium |
| 2 | `T4-STU-02`: Chapter -> Exam Bank Practice -> Return (`v5` K-map solver -> Practice teleport -> Filter/Answer/Solution -> Return `Notes`) | Widget, Teleport, Exam Bank Filter/Reveal, Tab State | Medium |
| 3 | `T4-STU-03`: Major 2 Post-Exam Regrade & Error Review (`#btnMajor2` -> Deducted List -> Annotated PNGs -> Correct Solution -> Scroll 100% -> Jump `v8`/`v9`) | Major 2 Review, PIL Red-Mark PNGs, Scroll Bar, Topic Jump | High |
| 4 | `T4-STU-04`: Reload Persistence & Theme/State Recovery (`tokyo-night` theme + `v11` / `major2` -> `reload()`) | Theme Persistence, `localStorage`, Query/State Sync | Low-Medium |
| 5 | `T4-STU-05`: Mobile Study & Exam Bank Session (`390x844` -> `?tab=notes&topic=v11` -> `seq-fsm-timing-sim` -> Exam Bank search/filter -> `0px` overflow) | Mobile Responsive, Query Routing, Widget, Exam Bank, Overflow | High |

## Coverage Thresholds
- **Tier 1 (Feature Coverage):** `>= 5` isolated tests per feature area (39 tests total across Areas A–G, with per-chapter subtests covering all `v1..v13`).
- **Tier 2 (Boundary & Corner):** 7 targeted boundary/stress tests (invalid query params, rapid switching, `<details>` scrollHeight invalidation, zero-scroll viewport, widget extremes `0`/2's-comp min/max width, K-map all-0/all-1/all-X, empty Exam Bank search).
- **Tier 3 (Cross-Feature Combinations):** 6 pairwise/invariant tests (desktop nav height `<= 62px` & `0px` overflow, mobile `390x844` `0px` overflow across views/chapters/widgets, 5 themes x 3 tabs 15-state matrix, modal/overlay dismissal, KaTeX rendering & delimiter leak check, zero console/page/HTTP `>=400` errors).
- **Tier 4 (Real-World Student Workflows):** 5 end-to-end multi-step student journeys (`T4-STU-01..05`).
- **Total:** **57** structured E2E test methods (plus per-chapter/per-theme subtests) + optional `playground/scripts/` CLI checks.
