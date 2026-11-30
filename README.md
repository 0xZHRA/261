# COE 202 — Digital Logic Design Study & Exam-Mastery Portal

Personal, simplified, interactive study and exam-mastery portal for **KFUPM COE 202 (Digital Logic Design — Term 261, Dr. Ali Al-Suwaiyan)**, built on the `0xZHRA/playground` static portal architecture.

> **AI Agent Picking Up This Repository?**
> Read **[`HANDOFF.md`](./HANDOFF.md)** first. It preserves the exact user vision, non-negotiable pedagogy/design goals, current build status, local source file locations, interface contracts, verification commands, and step-by-step continuation instructions.

## Current Milestone Status

| Milestone | Scope | Status |
|---|---|---|
| **M1 — Portal Shell & Interactive Widgets Core** | `index.html` shell, `#scrollProgressBar`, `#major2View` tab shell, 5 polarity-authentic themes, `course_config.json` (13 chapters, 53 YouTube lectures), `js/interactive_widgets.js` (13 interactive chapter simulators) | **DONE (Gate PASSED)** |
| **E2E Testing Track (`tests/e2e/`)** | 57-test requirement-driven Playwright + CLI opaque-box verification suite (`--mock`, `--portal-dir`, `--url`) + `0xZHRA/playground` bridge | **57/57 Mock + 5/5 Playground Checks Passing** (`APPROVE` + `CLEAN`; final Challenger wrap-up optional) |
| **M2 — Chapters `v1..v5` (Major 1 Foundations)** | Number Systems, Boolean Algebra, Canonical/Standard Forms, Gate Timing & Universal/XOR Gates, K-Maps | **Research Done (`docs/research/v1..v5`) — Content HTML Pending** |
| **M3 — Chapters `v6..v10` (Verilog 1–2, Arithmetic, MSI)** | Verilog Pt.1, Combinational Design, Arithmetic Circuits & Delay, MSI Blocks, Verilog Pt.2 | **Partial Research Done (`v8`, `v9`, `v10`) — Content HTML Pending** |
| **M4 — Chapters `v11..v13` (Sequential, Counters, Verilog 3)** | Sequential/FSM Design, Registers & Counters, Verilog Pt.3 | **Extraction Scripts & Scope Ready (`docs/research/m4_*`) — Content HTML Pending** |
| **M5 — Exam Bank & `Major 2 Review`** | Full solved exam bank (`course_bank.js`, `figures/qbank/`) + `Major 2 Review` with red-annotated paper crops (`figures/major2/`) | **Complete Question & Coordinate Inventory Ready (`docs/survey/major2_inventory.md`) — Assembly Pending** |
| **M6 — Final Assembly, Verification & Deploy** | Assemble `v1..v13` + `Major 2 Review`, pass full E2E (`--portal-dir`), push `main`, enable GitHub Pages, verify live HTTPS 200 | **Pending M2–M5** |

## Repository Structure

```text
COE202/
├── .gitignore
├── .nojekyll                      # GitHub Pages static bypass
├── HANDOFF.md                     # Complete AI continuation & preservation guide
├── README.md
├── index.html                     # M1-verified portal shell (5 themes, #scrollProgressBar, #major2View)
├── course_config.json             # 13 chapters (v1..v13) + 53 Term 261 YouTube videos
├── course_bank.js                 # Exam Bank JS stub (window.COURSE_BANK, to be populated in M5)
├── course_bank.json               # Exam Bank JSON stub (to be populated in M5)
├── js/
│   └── interactive_widgets.js     # M1-verified engine for all 13 interactive chapter simulators
├── sections/
│   └── v1..v13/                   # Scaffolded chapter fragments (page_vK.html, video_block.html)
├── tests/
│   └── e2e/                       # Verified 57-test Playwright/unittest suite + mock_fixture
└── docs/
    ├── specs/                     # ORIGINAL_REQUEST.md, PROJECT.md, TEST_INFRA.md
    ├── survey/                    # syllabus_mapping.md, source_inventory.md, major2_inventory.md, env_check.md
    ├── verification/              # M1 Gate PASS & E2E verification reports
    └── research/                  # Chapter specs/handoffs (v1..v5, v8..v10) & M4 PDF extraction scripts
```
