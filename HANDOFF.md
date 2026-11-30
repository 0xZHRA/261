# COE 202 Study Portal — AI Agent Continuation & Handoff Guide

> **Status update (2026-11-30): M2–M6 are complete.** All 13 chapter pages pass `verify_lesson.py`, the full `verify_portal.py` (without `--skip-lesson-content`) passes, the Exam Bank has 72 questions (T261 Exam 2 items + labelled practice), the Major 2 Review is assembled into `#major2View`, and `tests/e2e/runner.py --portal-dir . --tier all --run-playground-scripts` passes 57/57 + 5/5. The site is deployed with GitHub Pages at https://0xzhra.github.io/COE202/.
>
> **One open item for the student's own computer:** the Gradescope scans were not reachable from the build machine, so `figures/major2/*.png` are clearly labelled reconstructions. Run `python tools/major2_figures.py --scans <gradescope_audit> --preview`, check/tune `tools/major2_marks.json`, then rerun without `--preview`, `python tools/assemble.py`, and push. Rebuild tools live in `tools/` (see README).

**Stop! Read this entire document before writing a single line of code.**  
This repository contains a clean, mid-flight snapshot of the **COE 202 Personal Study & Exam-Mastery Portal** project (`0xZHRA/COE202`). A multi-agent teamwork build completed **M1 (Portal Shell + 13 Interactive Widgets)**, nearly completed the **57-test E2E suite**, and archived **deep syllabus, Major 2, and chapter research** before the previous account's subscription/quota limit ended.

Your mission is to **pick up seamlessly from where work paused and carry M2 → M6 to completion** **without altering any of the user's direction, goals, pedagogy, or vision.**

---

## 1. Immediate First Steps (Read & Baseline Verify)

1. **Read the authoritative specification & inventory files inside this repo (in order):**
   - `docs/specs/ORIGINAL_REQUEST.md` — **Immutable** user requirements (`R1`–`R6`) and acceptance criteria.
   - `docs/specs/PROJECT.md` — Full architecture, 22-feature inventory, milestone plan, and interface contracts.
   - `docs/survey/syllabus_mapping.md` — Authoritative Term 261 syllabus (`261-COE202-IBL-Syllabus.pdf`, Dr. Ali Al-Suwaiyan) mapped 1:1 to `v1..v13`.
   - `docs/survey/major2_inventory.md` — Complete 21-item Major 2 Gradescope ledger (`31.0 / 50.0`), exact `%` crop coordinates, grader red-stroke coordinates, error explanations, and official key solutions.
   - `docs/survey/source_inventory.md` — Every local COE 202 file path on the user's Windows machine.
   - `docs/specs/TEST_INFRA.md` — Opaque-box 57-test E2E test architecture.
2. **Verify the intact M1 + E2E baseline right away:**
   ```powershell
   node --check js\interactive_widgets.js
   python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_portal.py --portal index.html --skip-lesson-content
   python tests\e2e\runner.py --mock --tier all --run-playground-scripts -v
   ```
   All three should pass with exit code `0`.

---

## 2. Non-Negotiable Vision, Goals & Tone (DO NOT ALTER)

Every decision must serve a struggling KFUPM COE 202 student trying to truly understand the material and master exams:

### R1 — Exhaustive Source Research & 100% Syllabus Coverage (`v1..v13`)
- Cover **all 13 syllabus units** (`v1` through `v13`, Weeks 1–15) — never omit a syllabus topic.
- Ground explanations, notation, and examples in **Dr. Ali Al-Suwaiyan's Term 261 PDFs (`01`–`13`), `261-COE202_Guide.pdf`, `06_Lecture_Notes_&_Topic_Summaries/`, and KFUPM old exams** first.
- Where local notes are thin (notably **Week 6 Verilog Pt.1** `04-Verilog 1_3.pdf`, **Week 4 Propagation Delay**, and **Week 15 Verilog Pt.3**), expand clearly using standard COE 202 curriculum concepts aligned to the Term 261 syllabus.
- Note: Do **not** include legacy out-of-syllabus `RAM_ROM.pdf` or `PLDs.pdf` as required chapters; the syllabus (`261-COE202-IBL-Syllabus.pdf`) uses **Marcovitz 3rd Ed.** (local PDF is Wakerly 4th Ed. only, so treat Suwaiyan PDFs + IBL Guide as primary truth).

### R2 — Deeply Simplified, Non-Antagonizing, Multi-Angle Explanations (CRITICAL)
- Write in **plain, warm, patient, supportive English** as if tutoring someone who feels overwhelmed by digital logic.
- **Never antagonize or rush.** Never say *"obviously"*, *"clearly"*, *"trivially"*, or skip intermediate algebra/bit-tracing steps.
- For hard concepts (e.g., dual/DeMorgan proofs, propagation delay & hazards, ripple-carry parallel vs carry-chain delay — student lost `4.5/5` on Q3a!, MSI active-low decoders, setup/hold/$f_{\max}$, Mealy vs Moore, blocking `=` vs non-blocking `<=`), **explain them multiple ways**:
  1. **Intuition / Plain-English analogy** (what is happening in hardware physically)
  2. **Concrete step-by-step bit trace** (small 2–3 bit numbers traced stage by stage)
  3. **Visual SVG diagram + Interactive Widget prompt** inviting the student to manipulate the live widget

### R3 — Visuals, Interactive Simulations & Worked Exam Problems INSIDE Chapters (CRITICAL)
- **Every chapter (`v1..v13`) must make the student *see and interact***, not just read walls of theory:
  - Include **3–6 crisp inline SVG diagrams** inside `.svg-figure-card` cards with plain-text `.svg-caption` (no fractions/roots in captions!).
  - Embed the chapter's interactive `<div class="coe-widget-card" data-widget="..." data-title="..."></div>` right where the concept is taught (`js/interactive_widgets.js` already implements all 13 widgets!).
- **CRITICAL USER REQUIREMENT:** Fill the **actual material/lesson pages themselves** (`sections/v1/page_v1.html`..`page_v13.html`) with **real worked KFUPM exam-style problems** alongside the theory (using `<div class="example">`), plus `<div class="quick-check">` self-tests, **in addition to** the dedicated Exam Bank (`#exambankView`). The student wants to relate concepts to exam questions *immediately while studying each chapter*.

### R4 — Minimalistic Scroll Progress Bar & `playground` Shell Fidelity
- `#scrollProgressBar` (fixed `2.5px` top bar using `var(--accent)`, `0%`–`100%`) is already implemented and verified in `index.html`.
- Preserve all `0xZHRA/playground` improvements: 5 polarity-authentic themes (`light`, `sepia`, `dark`, `tokyo-night`, `gruvbox-dark`), YouTube single-playback pause + persistent timestamp progress (`coe202_portal` storage prefix), lazy KaTeX & Exam Bank rendering, clean mobile layout (`0px` horizontal overflow at `390px`), and desktop header height `<= 62px`.

### R5 — `Major 2 Review` Page (`#major2View`) with Red-Annotated Paper Crops
- Dedicated top-level tab `#btnMajor2` (`#major2View`, `?tab=major2`) with exact structure:
  1. **Opening Deducted Questions Summary & Missing-Records Audit:**
     - List **every Major 2 question where >= 1 point was deducted** (there are **8 items `>= 1.0` pt**: `Q3a` `-4.50`, `Q4a` `-4.00`, `Q4b` `-2.00` [active regrade], `Q6` `-2.00`, `Q2d(ii)-(iii)` `-1.50`, `Q5a` `-1.50`, `Q3b` `-1.25`, `Q2d(i)` `-1.00`) **AND also include `Q1(a)` (`-0.50`) and `Q1(b)` (`-0.75`)** (`Q1` combined `-1.25 / 7.0`) clearly labeled as `< 1 pt` subparts so **100% of the `19.0 / 50.0` deducted points** (`31.0 / 50.0` earned) are accounted for!
     - Explicitly state on the page that the missing-records check was performed: **all 12/12 scanned exam pages (`page_08..page_18` for Q1–Q6 + cover `page_07`) and all 21/21 Gradescope rubric records are accounted for locally (0 missing pages/records)**.
  2. **For each deducted question (in full detail):**
     - **What You Wrote (Step-by-Step Walkthrough):** Explain what the student did on paper calmly and clearly.
     - **Where It Went Wrong + Annotated Paper Crop (`figures/major2/major2_*.png`):** Crop the exact question region from `gradescope_audit/page_08.png..page_18.png` using Pillow (`PIL`) and draw **clear red boxes (`#ef4444` / `(239,68,68)`) or circles (`width >= 4`) directly around the exact incorrect equations/wiring/numbers**, with brief callout labels explaining *why* that circled part lost marks. Mention `Q4b`'s Nov 25 regrade status respectfully without misrepresenting what's on the paper.
     - **A Better, Exam-Proof Solution (Step-by-Step):** Teach the official key method (`COE202_T261_Exam2_KEY.pdf`) step by step, plus a takeaway mental checklist so the mistake never repeats.
  3. Quick-Jump links back to the corresponding lesson chapters (e.g., `Q1a/b -> v6`, `Q2d/Q3a/Q3b/Q6 -> v8`, `Q4a/b/Q5a -> v9`).

### R6 — Clean Public GitHub Repo & Live Deployment
- Commit and push cleanly to `https://github.com/0xZHRA/COE202.git` (`main`) using Git author:
  `0xZHRA <95636416+0xZHRA@users.noreply.github.com>`
- Deploy live via **GitHub Pages** (`https://0xzhra.github.io/COE202/`) — or Vercel if authenticated — and verify the live URL returns **HTTP 200** and passes `tests/e2e/runner.py --url <live_url> --tier all`.
- **Workspace hygiene:** Never leave a permanent clone inside `C:\Users\acer\Desktop\Automation\Academic`. Work in a scratch/temp folder and delete any temporary clone after pushing & verifying live.

---

## 3. Detailed Current Status Snapshot

### What Is DONE and Verified
1. **Milestone M1 (`index.html`, `course_config.json`, `.nojekyll`, `js/interactive_widgets.js`, `sections/v1..v13` scaffolds):**
   - **Gate Result:** **PASS** (`docs/verification/m1_gate_status.md`, `docs/verification/m1_gate_handoff.md`).
   - `course_config.json` maps **13 syllabus chapters (`v1..v13`)** and **53 verified YouTube lecture IDs** (`TjVBJxnch9g`, etc. from `COE202_Syllabus.md`).
   - `index.html` (`423,615` bytes) includes `#scrollProgressBar`, `#btnMajor2` + `#major2View` (`<!-- MAJOR2_REVIEW_INJECT -->` splice point), all 5 themes (`light`, `sepia`, `dark`, `tokyo-night`, `gruvbox-dark`), YouTube single-playback pause + progress persistence (`storage_prefix: "coe202_portal"`), lazy Exam Bank loader, and `isValidTopicId()` bounds clamping (`v1..v13`).
   - `js/interactive_widgets.js` (`144,424` bytes) implements **all 13 chapter simulators**, adversarially verified (14,284 Quine-McCluskey + Petrick checks, 200 Boolean AST fuzz trials, 0 `NaN`s, 0 console errors, mobile `docW === 390`).
   - Scaffold files `sections/v1..v13/page_vK.html` and `video_block.html` exist ready for lesson content replacement + `assemble_portal.py`.
2. **E2E Verification Suite (`tests/e2e/`):**
   - **57 structured Playwright/unittest cases + 5 playground/syntax checks** (`57/57` passing in `--mock` mode).
   - `e2e_reviewer_r2` = **APPROVE** (`docs/verification/e2e_reviewer_report.md`).
   - `e2e_auditor_r2` = **CLEAN** (`docs/verification/e2e_auditor_report.md`).
   - Only `e2e_challenger_r2` did not finish before quota end (optional to re-run once real portal is built).
3. **Exhaustive Survey & Chapter Research (`docs/`):**
   - **Survey:** Complete in `docs/survey/` (`syllabus_mapping.md`, `source_inventory.md`, `major2_inventory.md`, `blueprint_analysis.md`, `env_check.md`).
   - **Completed Chapter Research Docs:**
     - `v1`: `docs/research/v1_research.md`
     - `v2`: `docs/research/v2_analysis.md`
     - `v3`: `docs/research/v3_research.md`
     - `v4`: `docs/research/v4_research.md`
     - `v5`: `docs/research/v5_research.md`
     - `v8`: `docs/research/v8_architecture_plan.md`
     - `v9`: `docs/research/v9_research.md`
     - `v10`: `docs/research/v10_analysis.md`
     - `M4` helper scripts: `docs/research/m4_extract_scripts/extract_pdfs.py` & `scan_older_finals.py`

### What Remains To Do (M2 → M6 Roadmap)
1. **M2 (`v1..v5`) Content Authoring:** Write rich, compliant lesson HTML into `sections/v1/page_v1.html` .. `sections/v5/page_v5.html` using `docs/research/v1_research.md`..`v5_research.md` and `docs/research/m2_scope.md`.
2. **M3 (`v6..v10`) Research & Content Authoring:**
   - Complete brief source reading for **`v6`** (`04-Verilog 1_3.pdf`, `Introduction to Verilog - Lecture1.ppt`, `coe202_exam2_bank.json` Unit 1) and **`v7`** (`07 - Combinational Circuits Design.pdf`, `Comb_Logic.pdf`, `261-COE202_Guide.pdf` L13).
   - Author `sections/v6/page_v6.html` .. `sections/v10/page_v10.html` (note `v8`, `v9`, `v10` research docs are already done!).
3. **M4 (`v11..v13`) Research & Content Authoring:**
   - Extract/read PDFs for `11 - Sequential Circuits Analysis and Design.pdf`, `12 - Registers and Counters.pdf`, `13 - Introduction to Verilog - Lecture3.pdf`, `06_Lecture_Notes_&_Topic_Summaries\Seq_*.pdf`, `Flip_Flops.pdf`, `registers.pdf`, `counters.pdf`, `rip_counters.pdf`, `more_counter.pdf`, and Finals `T231`–`T242` (you can adapt `docs/research/m4_extract_scripts/*.py`).
   - Author `sections/v11/page_v11.html` .. `sections/v13/page_v13.html`.
4. **M5 (Exam Bank + `Major 2 Review`):**
   - **Exam Bank (`course_bank.js`, `course_bank.json`, `figures/qbank/`):** Harvest and normalize the 111+ solved questions from `C:\Users\acer\Desktop\Studying\COE\coe202_exam2_bank.json`, `coe202_final_bank.json`, `qbank_assets/`, plus Major 1/2/Final/Verilog PDFs into `window.COURSE_BANK = [...]` covering all `v1..v13`. Make sure every `<img src="figures/qbank/...">` exists on disk.
   - **Major 2 Review (`sections/major2_review.html`, `figures/major2/`):**
     - Crop `page_08.png`..`page_18.png` from `C:\Users\acer\.gemini\antigravity\brain\25873e5b-14d6-432a-8f1f-ffe9fb5cf2ad\scratch\gradescope_audit\` using the exact percentages in `docs/survey/major2_inventory.md`.
     - Draw **bold red boxes/circles** (`PIL.ImageDraw`) on the exact error areas verified visually on each crop (`major2_q1a.png`, `major2_q1b.png`, `major2_q2di.png`, `major2_q2d_ii_iii.png`, `major2_q3a.png`, `major2_q3b.png`, `major2_q4a.png`, `major2_q4b.png`, `major2_q5a.png`, `major2_q6.png`). **Inspect every cropped/annotated PNG visually** to guarantee the red box lands on the real error and no PII appears!
     - Write `sections/major2_review.html` with `#major2Ledger` / summary table, missing-records note, student walkthroughs, `<img src="figures/major2/...">` crops, and step-by-step better solutions.
5. **M6 (Final Assembly, Full Verification & Live Deploy):**
   - Run `python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\assemble_portal.py ...` to splice `sections/v1..v13/page_vK.html` into `index.html`. **Important:** Also splice `sections/major2_review.html` cleanly into `<!-- MAJOR2_REVIEW_INJECT -->` inside `#major2View` (don't leave the stub comment!).
   - Run full verification:
     - `python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_portal.py --portal index.html` (**without** `--skip-lesson-content`!)
     - `python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py` on every `sections/vK/page_vK.html`
     - `node C:\Users\acer\Desktop\Automation\Academic\playground\scripts\test_video_progress.js --html index.html`
     - `node C:\Users\acer\Desktop\Automation\Academic\playground\scripts\cdp_screenshot_audit.js --html index.html --out <temp_dir>` (delete `<temp_dir>` afterward!)
     - `python tests\e2e\runner.py --portal-dir . --tier all --run-playground-scripts -v`
   - Commit & push to `0xZHRA/COE202` `main` (author `0xZHRA <95636416+0xZHRA@users.noreply.github.com>`).
   - Enable GitHub Pages (`gh api -X POST repos/0xZHRA/COE202/pages -f "source[branch]=main" -f "source[path]=/"` if not enabled yet) and verify live URL:
     - `curl.exe -sI https://0xzhra.github.io/COE202/` -> `HTTP/2 200` (wait for Pages build workflow if 404 initially)
     - `python tests\e2e\runner.py --url https://0xzhra.github.io/COE202/ --tier all -v`
   - Delete any temporary working clone outside `C:\Users\acer\Desktop\Automation\Academic`.

---

## 4. Technical Contracts & Blueprint Rules (CRITICAL DETAILS)

### A. Blueprint Scripts & Lesson Rules (`C:\Users\acer\Desktop\Automation\Academic\playground`)
Read `playground\AGENT_HANDOFF.md`, `playground\ARCHITECTURE.md`, and `playground\prompts\LESSON_PROMPT_TEMPLATE.md` before writing `page_vK.html`. Key strict rules enforced by `verify_lesson.py` & `verify_portal.py`:
- Every `page_vK.html` wraps `<section class="topic-page-unit topic-page" id="page-vK" style="display: none;">` (`display: block;` only for `v1`).
- Keep the existing `video-block` placeholder (`<!-- VIDEO_BLOCK_vK -->` or assembled `.video-card`) intact when assembling.
- Inside `<div class="lesson">`:
  - Allowed block classes: `.block-title`, `.example` (`.problem`, `.step`, `.answer`, `.source-tag`), `.why`, `.formula-box`, `.quick-check` (`.options` with 4 option children for 2x2 grid), `.svg-figure-card` (`.svg-caption` with **plain text only — no fractions/roots!**).
  - **Max 3 sentences per `<p>`**, one idea per paragraph.
  - **No prohibited classes or inline margins** inside `.lesson`.
  - **Globally unique SVG `<marker>` IDs** prefixed with chapter ID (`id="v3-arrow"` not `id="arrow"`!).
  - **Zero `<script>` tags** inside `sections/vK/page_vK.html`.
- **KaTeX Safety Rules:**
  - Always double-check backslash integrity (`\frac`, `\overline`, `\text{...}`, `\begin{aligned}...\end{aligned}`, `\sqrt`, `\Delta`, `\approx`). Never let `\f` or `\t` or `\r` get interpreted as string escapes in Python generators (always use raw strings `r"""..."""` or `\\`).
  - Never put unslashed English prose like `and`, `or`, `implies` inside `$...$` or `$$...$$` — wrap prose in `\text{ ... }`.
  - Never put two display formulas on one line; stack them with labels. Any fraction/root/`>25` chars goes in `$$...$$` (or `\tfrac` inline).

### B. Exact `data-widget` Mount IDs (`js/interactive_widgets.js`)
Place `<div class="coe-widget-card" data-widget="<id>" data-title="<title>"></div>` inside each chapter `page_vK.html`:

| Chapter | `data-widget` ID | Interactive Capability |
|---|---|---|
| `v1` | `base-converter` | Rational Dec/Bin/Oct/Hex converter (`BigInt`, repeating `...`) + BCD/XS-3/Gray/ASCII/Parity |
| `v2` | `boolean-evaluator` | Interactive Boolean expression truth-table evaluator & identity checker |
| `v3` | `canonical-builder` | Truth-table to canonical SOM/POM (`m`/`M`) & 2-level SOP/POS builder |
| `v4` | `gate-timing-sim` | Gate delay waveform & Static-1 hazard simulator (`t_INV` slider `0..8`) + NAND/NOR/XOR |
| `v5` | `kmap-solver` | 2/3/4-var interactive K-map solver (`0`/`1`/`X`), exact Quine-McCluskey + Petrick PIs/EPIs |
| `v6` | `verilog1-tracer` | Structural netlist vs continuous `assign #delay` waveform & execution tracer |
| `v7` | `comb-7seg-lab` | BCD-to-7-Segment & code converter interactive segment/truth-table lab |
| `v8` | `arithmetic-rca-sim` | Signed SM/1's/2's + Ripple-Carry Adder pre-adder parallel vs sequential carry-chain delay calc |
| `v9` | `msi-decoder-mux-sim` | Active-high/low Decoder + min-gate OR/NOR builder & 4x1/8x1 MUX Shannon-expansion lab |
| `v10` | `verilog2-behavioral-sim` | `always @(*)` `if`/`case`/ALU simulator with `omitDefault` inferred-latch detector |
| `v11` | `seq-fsm-timing-sim` | SR/D latch vs D-FF waveform, `t_setup`/`t_hold`/`f_max` calculator & Mealy/Moore FSM stepper |
| `v12` | `register-counter-sim` | Shift register & Modulo-$N$ Up/Down Sync vs Async reload counter stepper |
| `v13` | `verilog3-seq-tracer` | Blocking `=` vs Non-blocking `<=` delta-cycle trace + sync vs async reset D-FF simulator |

*(Note: verify `v7`, `v10` widget `data-*` attributes in `js/interactive_widgets.js` if adding custom presets, though all 13 work with `<div class="coe-widget-card" data-widget="..." data-title="..."></div>` out of the box.)*

### C. `course_bank.js` Schema (Expected by `index.html` & `tests/e2e/`)
`course_bank.js` defines `window.COURSE_BANK = [...]` (`course_bank.json` holds the matching JSON array). Each entry requires:
- `id`: unique string (e.g. `"t261_m2_q3a"`)
- `topicId`: `"v1"` .. `"v13"`
- `topicTitle`: matching chapter title
- `source`: exam label (e.g. `"T261 Exam 2"`, `"T242 Final"`, `"T241 Final"`, `"T232 Final"`, `"T231 Final"`, `"Verilog L2 Old Exams"`, `"Unit Bank"`)
- `questionNumber`: e.g. `"Q3(a)"`
- `difficulty`: `"Easy"` | `"Medium"` | `"Hard"`
- `promptHtml`: HTML/LaTeX question prompt (with `<img src="figures/qbank/...">` where diagrams exist)
- `solutionHtml`: Detailed step-by-step HTML/LaTeX solution
- `answerText`: concise final answer summary

---

## 5. Local Machine Source Locations & Public-Repo Safety

Because **`https://github.com/0xZHRA/COE202` is a PUBLIC GitHub repository**, **DO NOT** commit raw student submission PDFs, cover page scans (`page_07.png` containing student ID/email), raw Gradescope HTML/JSON (`submission_page.html`, `react_props.json`), or multi-megabyte raw text dumps. Read them locally from these paths when building M2–M5:

| Local Path | Contents |
|---|---|
| `C:\Users\acer\Desktop\Automation\Academic\playground\` | Blueprint templates, prompts, `verify_portal.py`, `verify_lesson.py`, `assemble_portal.py`, `test_video_progress.js`, `cdp_screenshot_audit.js` |
| `C:\Users\acer\Desktop\Automation\Academic\NotebookLM_COE202\Drag_Into_NotebookLM_Sources\` | Term 261 lecture PDFs `01`–`13`, `COE202_Syllabus.md`, `COE202_T261_Exam2_KEY.pdf`, `00_MY_COE202_EXAM2_DIAGNOSIS_AND_WEAK_SPOTS.md`, Finals `T231`, `T232`, `T241`, `T242`, `Arithmetic_Circuits_Study_Guide.pdf`, `Introduction_to_Verilog_-_Lecture2_Old_Exams.pdf` |
| `C:\Users\acer\Desktop\Automation\Academic\ChatGPT_Drag_And_Drop\02_COE202\Drag_Into_Project_Sources\` | Original `Introduction to Verilog - Lecture3.ppt` + matching PDFs |
| `C:\Users\acer\Desktop\Studying\COE\` | `coe202_exam2_bank.json`, `coe202_final_bank.json`, `coe202_final_meta.py`, `qbank_assets/`, `COE202_Resources\01..09\` (28 topic handouts, Verilog `.ppt`s, past M1/M2/Finals/Quizzes/HW) |
| `C:\Users\acer\.gemini\antigravity\brain\49a8368b-9eda-4305-9b94-530dbb6ab8b8\scratch\syllabi_downloads\` | `261-COE202-IBL-Syllabus.pdf` & `261-COE202_Guide.pdf` (184 pp.) |
| `C:\Users\acer\.gemini\antigravity\brain\25873e5b-14d6-432a-8f1f-ffe9fb5cf2ad\scratch\gradescope_audit\` | **Major 2 scans & rubrics:** `page_08.png`..`page_18.png` (Exam pp. 2–12, NO cover PII), `parsed_questions.txt`, `graded_pdf_text.txt` |
| `C:\Users\acer\.gemini\antigravity\brain\ee4c74ae-8e77-46b0-a372-ffd1571fb74d\` | `COE202_Suwaiyan_Final_Playlist.md`, Telegram HW/Assignments (`tg_downloads\`) |

> **Warning on Stale NotebookLM Prompt Files:** `NotebookLM_COE202\02_FIRST_CHAT_PROMPT_Paste_To_Start.txt` and `03_STUDIO_PROMPTS_...txt` contain wrong question numbers (e.g. calling Q3a "Q1b" or mentioning nonexistent "Q3c"/"Q5b-d"). Ignore those typos; trust `COE202_T261_Exam2_KEY.pdf` + `gradescope_audit\parsed_questions.txt` + `docs\survey\major2_inventory.md`.

---

## 6. Environment & Windows Pitfalls

1. **PowerShell 5.1:** Never use `&&` (not valid in PS 5.1 — use `$ErrorActionPreference = 'Stop'` and separate lines). Never run raw `curl` (aliased to `Invoke-WebRequest`, hangs on `-I` — always use `curl.exe` or Node `fetch()`).
2. **`cdp_screenshot_audit.js` Port `9341`:** Hardcodes CDP port `9341` — never run two instances concurrently. Delete any temporary screenshot output directory after inspecting screenshots.
3. **Git Author:** Always commit with `0xZHRA <95636416+0xZHRA@users.noreply.github.com>` so GitHub Pages / Vercel deploys never hit author permission blocks.
4. **Workspace Rule:** Do **not** leave a permanent `COE202` clone inside `C:\Users\acer\Desktop\Automation\Academic`.
5. **E2E Suite Caution:** Keep `tests/e2e/` clean of `__pycache__` before pushing, and always run `tests/e2e/runner.py --portal-dir . --tier all --run-playground-scripts` once M6 assembly is complete!
