# Exhaustive Local COE 202 Source Inventory

**Investigated Roots:**
1. `C:\Users\acer\Desktop\Automation\Academic`
2. `C:\Users\acer\Desktop\Automation\etc files`
3. `C:\Users\acer\.gemini\antigravity\brain` (non-teamwork conversation artifacts, gradescope audit, and scratch downloads)
4. **Discovered External Local COE 202 Repository:** `C:\Users\acer\Desktop\Studying\COE` (referenced by `brain\5038e4a5-2b03-40fb-a8c5-1f3d9a00b996\scratch\build_coe202_portal.py`)

---

## 1. `C:\Users\acer\Desktop\Automation\Academic`

### A. `NotebookLM_COE202\` (Primary Term 261 Dr. Ali Al-Suwaiyan Bundle)
| Classification | File / Path | Notes |
|---|---|---|
| **Syllabus / Course Outline** | `NotebookLM_COE202\Drag_Into_NotebookLM_Sources\COE202_Syllabus.md` | Week 1–15 syllabus mapped to 53 YouTube lectures (`COE 202 — Dr. Ali Al-Suwaiyan`) & exam scope (M1, M2, Final). |
| **Lecture Notes (PDFs 01–13)** | `Drag_Into_NotebookLM_Sources\01-NumberSystems.pdf` (33 pp.) | Number systems, base conversions, unsigned arithmetic, BCD/ASCII/parity. |
| | `Drag_Into_NotebookLM_Sources\02-BooleanAlgebra.pdf` (16 pp.) | Binary logic, Boolean algebra, identities, duality, DeMorgan's. |
| | `Drag_Into_NotebookLM_Sources\03-StandardAndCanonicalForms.pdf` (23 pp.) | Minterms, maxterms, SOM/POM, SOP/POS. |
| | `Drag_Into_NotebookLM_Sources\04-Verilog 1_3.pdf` (9 pp.) | Verilog Part 1: modules, gate netlist, `assign`, `#delay`, testbenches. |
| | `Drag_Into_NotebookLM_Sources\05-Karnaugh Maps.pdf` (26 pp.) | 2/3/4-var K-maps, PIs, EPIs, POS, don't-cares. |
| | `Drag_Into_NotebookLM_Sources\06 - Other Gates.pdf` (22 pp.) | Buffers, tri-state, NAND/NOR universal, XOR/XNOR, parity gen/check. |
| | `Drag_Into_NotebookLM_Sources\07 - Combinational Circuits Design.pdf` (11 pp.) | Design procedure, BCD-to-XS3, BCD-to-7-seg decoder. |
| | `Drag_Into_NotebookLM_Sources\08 - Arithmetic Circuits - Lecture Notes.pdf` (42 pp.) | RCA, delay, magnitude comparator, contraction, signed numbers & add/sub. |
| | `Drag_Into_NotebookLM_Sources\09 - Functional Blocks 2.pdf` (31 pp.) | Decoders, encoders, MUXes, DEMUXes, MSI design examples. |
| | `Drag_Into_NotebookLM_Sources\10 - Verilog 2.pdf` (33 pp.) | Verilog Part 2: operators, `always`, `if`/`case`, ALU, MUX, encoder, decoder, 7-seg. |
| | `Drag_Into_NotebookLM_Sources\11 - Sequential Circuits Analysis and Design.pdf` (32 pp.) | Latches, D-FF, timing (`t_setup`/`t_hold`/`f_max`), analysis, Mealy/Moore, design. |
| | `Drag_Into_NotebookLM_Sources\12 - Registers and Counters.pdf` (20 pp.) | Registers, parallel load, shift registers, ripple & sync counters, custom counters. |
| | `Drag_Into_NotebookLM_Sources\13 - Introduction to Verilog - Lecture3.pdf` (17 pp.) | Verilog Part 3: D-latch, D-FF (sync/async reset), structural seq., FSM, registers, counters. |
| **Study Guides & Diagnosis** | `Drag_Into_NotebookLM_Sources\Arithmetic_Circuits_Study_Guide.pdf` (36 pp.) | Complete concepts, worked examples, and practice questions for arithmetic circuits. |
| | `Drag_Into_NotebookLM_Sources\00_MY_COE202_EXAM2_DIAGNOSIS_AND_WEAK_SPOTS.md` (170 lines) | Student's Term 261 Exam 2 diagnosis (31.0/50, 8 mistake modules, official key summaries). |
| **Exam Keys & Old Exams** | `Drag_Into_NotebookLM_Sources\COE202_T261_Exam2_KEY.pdf` (12 pp.) | Official T261 Major Exam 2 key (Q1–Q6, 50 pts). |
| | `Drag_Into_NotebookLM_Sources\My_Graded_Exam2_Submission.pdf` (19 pp.) | Identical (`sha256: 5fd226912b0b894d`) to Gradescope `graded_submission_448472865.pdf`. |
| | `Drag_Into_NotebookLM_Sources\242_COE202-Final-key_2.pdf` (12 pp.) | Term 242 Final Exam key. |
| | `Drag_Into_NotebookLM_Sources\COE202_T241_Final_Exam_Key.pdf` (27 pp.) | Term 241 Final Exam key. |
| | `Drag_Into_NotebookLM_Sources\T232_COE202_Final_Key.pdf` (10 pp.) | Term 232 Final Exam key. |
| | `Drag_Into_NotebookLM_Sources\COE202_T231_Final_C.pdf` (18 pp.) | Term 231 Final Exam (Version C). |
| | `Drag_Into_NotebookLM_Sources\Introduction_to_Verilog_-_Lecture2_Old_Exams.pdf` (10 pp.) | Old exam problems on Verilog Lecture 2 (Behavioral combinational modeling). |
| **Tutoring Prompts** | `01_CONFIGURE_CHAT_Custom_Instructions.txt`, `02_FIRST_CHAT_PROMPT_Paste_To_Start.txt`, `03_STUDIO_PROMPTS_Audio_Video_Quiz_Flashcards.txt` | NotebookLM tutor configuration and prompts. Note: `02_FIRST_CHAT_PROMPT` and `03_STUDIO_PROMPTS` mention older/mismatched question numbers (e.g., Q1b critical path, Q5b-d) vs. actual `Q3a` critical path in `COE202_T261_Exam2_KEY.pdf`. |

### B. `ChatGPT_Drag_And_Drop\02_COE202\`
| Classification | File / Path | Notes |
|---|---|---|
| **Prompts** | `01_PROJECT_INSTRUCTIONS.txt`, `02_PROMPT_Paste_In_Chat.txt` | ChatGPT tutor instructions & 8-module Exam 2 tutor prompt (162 lines). |
| **Duplicates of NotebookLM Sources** | `Drag_Into_Project_Sources\01-NumberSystems.pdf` .. `12 - Registers and Counters.pdf`, `COE202_Syllabus.md`, `COE202_T241_Final_Exam_Key.pdf`, `COE202_T261_Exam2_KEY.pdf` | Byte-identical to `NotebookLM_COE202\Drag_Into_NotebookLM_Sources\`. |
| **Unique Format / Copies** | `Drag_Into_Project_Sources\Introduction to Verilog - Lecture3.ppt` (478 KB) | Original `.ppt` source corresponding to `13 - Introduction to Verilog - Lecture3.pdf`. |
| | `Drag_Into_Project_Sources\graded_submission_448472865.pdf` (19 pp.) | Byte-identical (`5fd226912b0b894d`) to `My_Graded_Exam2_Submission.pdf`. |

### C. `Ayman_Abdelrahim_Lectures\` (NOT COE 202 Course Material)
- Contains 5 `.mp4` videos by Eng. Ayman Abdelrahim (`01..04 - كيف أتعلّم؟ ماذا اتعلّم؟`, `05 - خريطة العلوم`).
- **Classification:** General study-skills / epistemology lectures in Arabic, **not** Digital Logic Design / COE 202 technical content.

### D. Other Folders in `C:\Users\acer\Desktop\Automation\Academic`
- `playground\` — Target portal blueprint & starter kit (`AGENT_HANDOFF.md`, `ARCHITECTURE.md`, `templates/`, `prompts/`, `scripts/`, `reference/`).
- Non-COE202 folders: `Anas_Abu_Zahra_Videos` (Math 201), `EE201_*`, `ENGL214_*`, `HW03` (ISE 291), `ISE291_*`, `ISE_291_*`, `Math201_*`.

---

## 2. `C:\Users\acer\Desktop\Automation\etc files`
- Contains ONLY: `ENGL214_ChatGPT_Reference_Bundle\`, `Math201_Portal_GitHub\`, `Math201_T261_Exam2_Key\`, and `wa-9924-device\` (WhatsApp bot + `node_modules`).
- **COE 202 Files Found:** **None (0 files)**.

---

## 3. `C:\Users\acer\.gemini\antigravity\brain\` (Non-Teamwork Artifacts)
| Folder | Classification | Key Files |
|---|---|---|
| `25873e5b-14d6-432a-8f1f-ffe9fb5cf2ad\scratch\gradescope_audit\` | **Major 2 Gradescope Audit & Scans (Authoritative for R5)** | `graded_submission_448472865.pdf` (19 pp.), `page_01.png`..`page_19.png` (2.5x PNG renders of every PDF page; pages 7–18 are the 12 scanned exam pages!), `parsed_questions.txt` (all 21 Gradescope questions, exact rubrics, applied/unapplied deductions, crop coordinates, and grader annotations), `react_props.json`, `dom_info.json`, `submission_page.html`, `graded_pdf_text.txt`, `q13_ui_text.txt`, `submission_ui_top.png`, `submission_ui_q13.png`, `course_page_text.txt` (also shows First Major Exam `31.0 / 60.0`, Verilog Assignment #1 `107.0 / 110.0`, Verilog Assignment 2 submitted), `assignment_page_text.txt`, `course_regrade_requests.txt`. |
| `71470718-6ad0-4127-a947-b0976cc15bfe\browser_sandbox\` | **Regrade Request Confirmation** | `screenshots\step_12_shot_1_regrade_requests_confirmation.png` & `outputs\step_12_hud.txt` — confirms `17: Q4b` regrade request submitted Nov 25 at 12:54 PM (`2.0/4.0 points`, Status: `In Review`). |
| `49a8368b-9eda-4305-9b94-530dbb6ab8b8\scratch\syllabi_downloads\` | **Official Term 261 COE 202 Syllabus & IBL Guide** | `261-COE202-IBL-Syllabus.pdf` + `.txt` (Dr. Ali Alsuwaiyan, Section 06 & F01, Term 261 weekly breakdown), `261-COE202_Guide.pdf` + `.txt` (184-page IBL Students' Guide, Lectures 1–28, textbook-aligned alarm clock project). |
| `ee4c74ae-8e77-46b0-a372-ffd1571fb74d\` | **Playlist, Tutor Prompt & Telegram Downloads** | `COE202_Suwaiyan_Final_Playlist.md`, `COE202_Exam2_AI_Tutor_Prompt.md`, `scratch\tg_downloads\` (`251_COE_202_Syllabus.pdf`, `251___COE202___Assignment1 (1).pdf`, `COE202_HW1_T241.pdf`, `COE202_HW2_T241.pdf`, `COE202_T241_Final_Exam (1).pdf`, `COE202_T251_Assignment_2.pdf`), `scratch\tg_coe202_finals.json`, `tg_coe202_gates.json`, `scratch\final_dumps\*.txt`. |
| `5038e4a5-2b03-40fb-a8c5-1f3d9a00b996\scratch\` | **Earlier COE202 Portal Build Scripts & Dumps** | `build_coe202_portal.py`, `dump_major2.py`, `qbank_data_part1.py`, `qbank_data_part2.py`, `m1_recent_dump.txt`, `m2_recent_dump.txt`, `m2_old_dump.txt`, `finals_recent_dump.txt`, `quizzes_recent_dump.txt`, `ass_recent_dump.txt`, `major2_pdfs\*.pdf`. |
| `3c9e9df4-5ed5-412e-8e3a-aca4781e110b\` | **Reference Tutor Prompt** | `browser_sandbox\references\coe202_tutor_prompt.txt` (same 8-module tutor prompt as `COE202_Exam2_AI_Tutor_Prompt.md`). |

*(Note: `f17e59fc-8a9d-4a91-a9c9-302c52ca040d` was verified to be a different course `1379252` with a 20-page exam, NOT COE 202.)*

---

## 4. Discovered External Archive: `C:\Users\acer\Desktop\Studying\COE\`
Contains a massive, pre-organized COE 202 resource library and prior portal build:
- **Structured Question Banks (111 solved questions across 22 units):**
  - `coe202_exam2_bank.json` / `.js` & `COE202_Major2_Question_Bank.html`
  - `coe202_final_bank.json` / `.js` & `COE202_Final_Question_Bank.html`
  - `coe202_final_meta.py` (Units 16–22 study notes + verified YouTube playlist timestamps/durations), `qbank_data_part1.py`, `qbank_data_part2.py`, `qbank_data_final.py`
  - `qbank_assets/` (45+ extracted figure PNGs/JPEGs), `quiz5_practice/` (HTML + 4 PNGs), `t221_t222_exams/` (HTML + 21 PNGs)
- **`COE202_Resources\` (`00_COE202_Resource_Guide.md`):**
  - `01_Major_Exam_1/`: Recent (`T201`, `T162`, `T161`, `T151`, `T142`, `T141`) + Older (`T052`–`T132`) — ~30 files (exams + keys).
  - `02_Major_Exam_2/`: Recent (`T162`, `T161`, `T151`, `T142`, `T141`) + Older (`T052`–`T132`) — ~34 files (exams + keys).
  - `03_Final_Exams/`: Recent (`T242`, `T241`, `T232`, `T231`, `T221`, `T213`, `T162`, `T161`, `T151`, `T142`, `T141`) + Older (`T052`–`T132`) — ~50+ files (exams + keys).
  - `04_Quizzes/`: Recent (`T201`, `T162`, `T151`, `T142`, `T141`) + Older (`T993`–`T132`) — ~100+ quiz & solution files.
  - `05_Assignments_&_Homework/`: Recent (`T203`, `T201`, `T162`, `T151`, `T142`, `T141`) + Older (`hw1`–`hw7`, `Ass1`–`Ass5`) — ~100+ HW & solution files.
  - `06_Lecture_Notes_&_Topic_Summaries/`: **28 concise topic PDFs** (`Information_Processing.pdf`, `Nmbr_Sys.pdf`, `Base_Conv.pdf`, `Nmbr_Arith.pdf`, `Code.pdf`, `Binary_Logic.pdf`, `Std_Cnonic_Forms.pdf`, `Phys_P.pdf`, `Comb_Logic.pdf`, `HA_FA.pdf`, `CLA.pdf`, `Comparator.pdf`, `Sign_Rep.pdf`, `Cmp_Arith.pdf`, `Dec_Enc.pdf`, `MUX_DEMUX.pdf`, `MSI_Examples.pdf`, `Seq_Crt.pdf`, `Flip_Flops.pdf`, `Seq_Analysis.pdf`, `Mealy_Moore.pdf`, `Seq_Design.pdf`, `registers.pdf`, `rip_counters.pdf`, `counters.pdf`, `more_counter.pdf`, `RAM_ROM.pdf`, `PLDs.pdf`).
  - `07_Verilog_Slides_&_Schedules/`: `Introduction to Verilog - Lecture1.ppt` through `Lecture4.ppt` + 12 historical lecture schedule files (`T993`–`T151`).
  - `08_Software_LogicWorks_&_Lab/`: LogicWorks 4 tutorials, `.cct` circuit files, `Number Base Converter.jar`.
  - `09_Course_Syllabus_&_Textbooks/`: **16 historical syllabi** (`251_COE_202_Syllabus.pdf`, `coe202syllabus162.pdf`, `151`, `142`, `141`, `131`, `122`, `121`, `112`, `052`, `coe200...`) + `Digital Design Principles and Practices 4th Edition Wakerly-OCR.pdf`.
