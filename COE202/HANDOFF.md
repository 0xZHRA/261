# COE 202 Study Portal — AI Agent Continuation & Handoff Guide

> **Status update (2026-11-30): M2–M6 are complete.** All 13 chapter pages pass `verify_lesson.py`, the full `verify_portal.py` (without `--skip-lesson-content`) passes, the Exam Bank has 72 questions (T261 Exam 2 items + labelled practice), the Major 2 Review is assembled into `#major2View`, and `tests/e2e/runner.py --portal-dir . --tier all --run-playground-scripts` passes 57/57 + 5/5. The site is deployed with GitHub Pages at https://0xzhra.github.io/261/COE202/.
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
- Commit and push cleanly to `https://github.com/0xZHRA/261.git` (`main`, folder `COE202/`) using Git author:
  `0xZHRA <95636416+0xZHRA@users.noreply.github.com>`
- Deploy live via **GitHub Pages** (`https://0xzhra.github.io/261/COE202/`) — or Vercel if authenticated — and verify the live URL returns **HTTP 200** and passes `tests/e2e/runner.py --url <live_url> --tier all`.
- **Workspace hygiene:** Never leave a permanent clone inside `C:\Users\acer\Desktop\Automation\Academic`. Work in a scratch/temp folder and delete any temporary clone after pushing & verifying live.

---

## 3. Current Status

All milestones M1–M6 are **done**: 13 chapter pages (`sections/v1..v13/page_vK.html`, each passing `verify_lesson.py`), the Exam Bank (72 questions, `tools/build_bank.py`), the Major 2 Review (`sections/major2_review.html`, `figures/major2/`), assembly into `index.html` (`tools/assemble.py`), the new "Studio" look (`css/studio.css`, `js/studio.js`, with a New look / classic switch), and the E2E suite (`tests/e2e/`, 57/57 + 5/5). The site is deployed from `main` with GitHub Pages.

**Only open item:** replace the reconstructed Major 2 images with crops of the real scans on the student's computer (`python tools/major2_figures.py --scans <gradescope_audit> --preview`, check/tune `tools/major2_marks.json`, rerun without `--preview`, then `python tools/assemble.py`).

To edit a chapter: change `sections/vK/page_vK.html` (keep its `#vK-video` block), run `verify_lesson.py` on it, then `python tools/assemble.py`.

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

Because **`https://github.com/0xZHRA/261` (which contains this course) is a PUBLIC GitHub repository**, **DO NOT** commit raw student submission PDFs, cover page scans (`page_07.png` containing student ID/email), raw Gradescope HTML/JSON (`submission_page.html`, `react_props.json`), or multi-megabyte raw text dumps. Read them locally from these paths when building M2–M5:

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
