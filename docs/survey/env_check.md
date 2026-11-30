# Target Repository, Environment & Course Structure Survey

## 1. Target Repository Status (`0xZHRA/COE202`)

Checked via non-destructive commands (`git ls-remote`, `gh repo view`, `gh api`):
- **Repository:** `https://github.com/0xZHRA/COE202` (`0xZHRA/COE202`)
- **Visibility:** `public`
- **Default Branch:** `main`
- **State:** **Empty repository** (`isEmpty: true`, `size: 0`, `git ls-remote` returns empty, `branches: []`)
- **GitHub Pages:** Not yet enabled (`has_pages: false`, `gh api repos/0xZHRA/COE202/pages` returns HTTP 404). Can be enabled immediately after pushing `main` via:
  `gh api -X POST repos/0xZHRA/COE202/pages -f "source[branch]=main" -f "source[path]=/"`
  (Matching sibling `0xZHRA/Math201` -> `https://0xzhra.github.io/Math201/`).
- **Workspace Hygiene:** No clone exists in `C:\Users\acer\Desktop\Automation\Academic`. Build/staging can use `<appDataDir>/scratch/teamwork_tmp/<conversation-id>` or a temporary clone cleaned up after pushing.

---

## 2. Installed CLI & Verification Tools

| Tool / Library | Status | Version / Path | Notes |
|---|---|---|---|
| `git` | Ready | `2.44.0.windows.1` | Use `-c user.name="0xZHRA" -c user.email="95636416+0xZHRA@users.noreply.github.com"` |
| `gh` | Ready | `2.102.0` | Logged in as `0xZHRA` (`repo`, `read:org`, `gist` scopes, HTTPS) |
| `vercel` | Installed (Logged out) | `62.2.0` | `vercel whoami` -> `Logged out`; prefer GitHub Pages via `gh` unless user logs in |
| `node` / `npm` | Ready | Node `v24.16.0`, npm `11.13.0` | Native `WebSocket` & `fetch` present for `cdp_screenshot_audit.js` |
| `python` | Ready | `3.11.9` | `C:\Users\acer\AppData\Local\hermes\hermes-agent\venv\Scripts\python.exe` |
| `fitz` (PyMuPDF) | Ready | `1.28.0` | Renders PDF pages to PNG for cropping & annotation |
| `PIL` (Pillow) | Ready | `12.2.0` | Image cropping, red-box/circle annotation, PNG export |
| `cv2` / `numpy` | Ready | `5.0.0` / `2.4.6` | Available if needed for crop alignment |
| `pypdf` / `pdfplumber` | Ready | `6.14.2` / `0.11.10` | PDF text/table extraction |
| `pdf2image` | Missing | — | Not needed; `fitz` (PyMuPDF) handles PDF rasterization without Poppler |
| Python `playwright` | Ready | Import OK | Headless browser verification + scroll/click automation |
| `npx playwright` | Not installed globally | — | Not needed; `cdp_screenshot_audit.js` uses Edge/Chrome directly + Python `playwright` works |
| Google Chrome | Ready | `C:\Program Files\Google\Chrome\Application\chrome.exe` | Auto-detected by `playground/scripts/cdp_screenshot_audit.js` |
| Microsoft Edge | Ready | `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe` | Also available |

---

## 3. Local `Academic` COE 202 Course Structure & Syllabus Mapping

### Top-Level `Academic` Folders
- **COE 202 Sources:**
  - `C:\Users\acer\Desktop\Automation\Academic\NotebookLM_COE202\` (most complete superset)
  - `C:\Users\acer\Desktop\Automation\Academic\ChatGPT_Drag_And_Drop\02_COE202\`
- **Other Courses / Non-COE202 (Exclude from COE 202 content):**
  - `Anas_Abu_Zahra_Videos` (MATH 201 videos)
  - `Ayman_Abdelrahim_Lectures` (5 Arabic general methodology/science-map lectures)
  - `EE201_*`, `Math201_*`, `ENGL214_*`, `ISE291_*` / `ISE_291_*`, `HW03` (ISE 291 HW3)
- **`C:\Users\acer\Desktop\Automation\etc files`:** Contains `ENGL214_ChatGPT_Reference_Bundle`, `Math201_Portal_GitHub`, `Math201_T261_Exam2_Key`, `wa-9924-device` (no COE 202 folders at top level).

### Complete COE 202 File Inventory (`NotebookLM_COE202` vs `ChatGPT_Drag_And_Drop\02_COE202`)

| File | Location(s) | Pages / Size | Role |
|---|---|---|---|
| `COE202_Syllabus.md` | Both | 7,756 B | Official syllabus topic-to-lecture map (Weeks 1–15, Lectures 1–40, Videos 44–53) |
| `00_MY_COE202_EXAM2_DIAGNOSIS_AND_WEAK_SPOTS.md` | `NotebookLM_COE202` | 14,953 B | Student T261 Exam 2 breakdown (31.0/50, 8 mistake modules) |
| `01-NumberSystems.pdf` | Both | 33p | Lecture 1: Number Systems & Base Conversions |
| `02-BooleanAlgebra.pdf` | Both | 16p | Lecture 2: Boolean Algebra, Identities, Duality, DeMorgan |
| `03-StandardAndCanonicalForms.pdf` | Both | 23p | Lecture 3: Minterms, Maxterms, SOP, POS, 2-Level Gates |
| `04-Verilog 1_3.pdf` | Both | 9p | Lecture 4: Verilog Part 1 (Modules, Gate Netlist, `assign`, Delay, Testbench) |
| `05-Karnaugh Maps.pdf` | Both | 26p | Lecture 5: 2/3/4-Var K-Maps, PI/EPI, POS, Don't-Cares |
| `06 - Other Gates.pdf` | Both | 22p | Lecture 6: Buffers, Tri-State, NAND/NOR, XOR/XNOR, Parity |
| `07 - Combinational Circuits Design.pdf` | Both | 11p | Lecture 7: Design Procedure, Delay/Timing, Code Converters, 7-Seg |
| `08 - Arithmetic Circuits - Lecture Notes.pdf` | Both | 42p | Lecture 8: Adders, RCA Delay, Magnitude Comparators, Signed Numbers, Subtractor |
| `Arithmetic_Circuits_Study_Guide.pdf` | `NotebookLM_COE202` | 36p | Supplementary arithmetic circuits guide |
| `09 - Functional Blocks 2.pdf` | Both | 31p | Lecture 9: Decoders, Encoders, Priority Encoders, MUX, DEMUX, MSI Design |
| `10 - Verilog 2.pdf` | Both | 33p | Lecture 10: Verilog Behavioral Modeling (`always`, `if`, `case`, MSI blocks) |
| `Introduction_to_Verilog_-_Lecture2_Old_Exams.pdf` | `NotebookLM_COE202` | 10p | Old exam Verilog Lecture 2 problems |
| `11 - Sequential Circuits Analysis and Design.pdf` | Both | 32p | Lecture 11: Latches, Flip-Flops, Timing ($f_{max}$), Analysis, Mealy/Moore Design |
| `12 - Registers and Counters.pdf` | Both | 20p | Lecture 12: Registers, Shift Registers, Ripple/Sync Counters, Counter Design |
| `13 - Introduction to Verilog - Lecture3.pdf` (+ `.ppt` in ChatGPT) | `NotebookLM_COE202` (`.pdf`), `ChatGPT` (`.ppt`) | 17p | Lecture 13: Verilog Sequential Modeling (Latches, FFs, FSMs, Registers, Counters) |
| `My_Graded_Exam2_Submission.pdf` / `graded_submission_448472865.pdf` | Both (same size 3,439,924 B) | 19p | Student's graded Term 261 Exam 2 submission (31/50) |
| `COE202_T261_Exam2_KEY.pdf` | Both | 12p | Official Term 261 Exam 2 Answer Key |
| `COE202_T231_Final_C.pdf` | `NotebookLM_COE202` | 18p | Term 231 Final Exam (Version C) |
| `T232_COE202_Final_Key.pdf` | `NotebookLM_COE202` | 10p | Term 232 Final Exam Key |
| `COE202_T241_Final_Exam_Key.pdf` | Both | 27p | Term 241 Final Exam Key |
| `242_COE202-Final-key_2.pdf` | `NotebookLM_COE202` | 12p | Term 242 Final Exam Key |

### Syllabus-to-Portal Alignment (`v1..v13`)

`COE202_Syllabus.md` maps Weeks 1–15 (Lectures 1–40 + Videos 44–53, **including exact YouTube video links for every week!**) cleanly 1:1 to the 13 local lecture PDFs (`01`–`13`):

1. `v1`: Number Systems, Arithmetic & BCD/ASCII Codes (`01-NumberSystems.pdf`, Weeks 1–2, L1–L5)
2. `v2`: Binary Logic & Boolean Algebra (`02-BooleanAlgebra.pdf`, Week 2, L6–L8)
3. `v3`: Canonical & Standard Forms (`03-StandardAndCanonicalForms.pdf`, Week 3, L9–L10)
4. `v4`: Gate Timing, Universal Gates & XOR/Parity (`06 - Other Gates.pdf`, Week 4, L10, L16–L17) *(Note: Lecture PDF order has `04-Verilog 1_3` before `05-K-Maps` and `06-Other Gates`, whereas Syllabus Week 4 is Timing/NAND/NOR/XOR, Week 5 is K-Maps, Week 6 is Verilog 1 — align `v1..v13` order cleanly with the Syllabus week progression or clearly indicate module sequence)*
5. `v5`: Karnaugh Maps & Don't-Care Simplification (`05-Karnaugh Maps.pdf`, Week 5, L12–L15)
6. `v6`: Introduction to Verilog — Part 1: Structural & Dataflow (`04-Verilog 1_3.pdf`, Week 6, L11, L11.5, Video 53)
7. `v7`: Combinational Circuit Design Procedure (`07 - Combinational Circuits Design.pdf`, Week 7, L18)
8. `v8`: Arithmetic Circuits, Signed Numbers & Delay Analysis (`08 - Arithmetic Circuits - Lecture Notes.pdf` + `Arithmetic_Circuits_Study_Guide.pdf`, Weeks 7–8, L18–L23, Videos 45–47)
9. `v9`: MSI Functional Blocks — Decoders, Encoders & MUX/DEMUX (`09 - Functional Blocks 2.pdf`, Weeks 9–10, L24–L28, Videos 44, 48)
10. `v10`: Verilog — Part 2: Behavioral Combinational Modeling (`10 - Verilog 2.pdf` + `Introduction_to_Verilog_-_Lecture2_Old_Exams.pdf`, Weeks 11–13, L29.1–L29.2)
11. `v11`: Sequential Circuits — Latches, Flip-Flops, Timing, Analysis & FSM Design (`11 - Sequential Circuits Analysis and Design.pdf`, Weeks 11–13, L30–L34, Videos 49–52)
12. `v12`: Registers & Counters (`12 - Registers and Counters.pdf`, Weeks 14–15, L35–L37, Video 52)
13. `v13`: Verilog — Part 3: Sequential, FSM, Register & Counter Modeling (`13 - Introduction to Verilog - Lecture3.pdf`, Weeks 14–15, L38–L40)

Plus two dedicated portal views/sections:
- **Exam Bank** (`#exambankView`): Extracted past exam problems across T261 Exam 2, T231, T232, T241, T242 Finals + `Introduction_to_Verilog_-_Lecture2_Old_Exams.pdf`.
- **Major 2 Review** (`R5`): Dedicated page/tab listing every Major 2 question with >=1 deducted point, step-by-step student walkthrough, annotated crops from `My_Graded_Exam2_Submission.pdf` with red boxes/circles, and better/correct step-by-step solutions grounded in `COE202_T261_Exam2_KEY.pdf`.
