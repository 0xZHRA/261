# Deep Inventory for `Major 2 Review` (Requirement R5)

## 1. Authoritative Local Files & Image Sources
- **Graded Submission PDF (19 pages, byte-identical across 3 locations, `sha256: 5fd226912b0b894d`):**
  1. `C:\Users\acer\.gemini\antigravity\brain\25873e5b-14d6-432a-8f1f-ffe9fb5cf2ad\scratch\gradescope_audit\graded_submission_448472865.pdf`
  2. `C:\Users\acer\Desktop\Automation\Academic\NotebookLM_COE202\Drag_Into_NotebookLM_Sources\My_Graded_Exam2_Submission.pdf`
  3. `C:\Users\acer\Desktop\Automation\Academic\ChatGPT_Drag_And_Drop\02_COE202\Drag_Into_Project_Sources\graded_submission_448472865.pdf`
- **Pre-Rendered High-Res PNG Pages (2.5x scale from PDF):**
  - `C:\Users\acer\.gemini\antigravity\brain\25873e5b-14d6-432a-8f1f-ffe9fb5cf2ad\scratch\gradescope_audit\page_01.png` .. `page_06.png` (Gradescope Rubric Summary, PDF pp. 1–6)
  - `page_07.png` .. `page_18.png` (**All 12 scanned exam pages**, Exam Pages 1/12 through 12/12; Gradescope submission `page_number` 1..12 = `page_{06+N}.png`)
  - `page_19.png` (Blank trailing PDF page)
- **Gradescope Metadata, Rubrics, Bounding Boxes & Annotations:**
  - `...\gradescope_audit\parsed_questions.txt` (All 21 Gradescope items, exact scores, rubric items, `crop_rect_list` `%` coordinates `[x1, x2, y1, y2, page_number]`, and `question_submission.annotations` pixel coordinates)
  - `...\gradescope_audit\graded_pdf_text.txt`, `assignment_page_text.txt`, `dom_info.json`, `react_props.json`, `q13_ui_text.txt`, `submission_ui_top.png`, `submission_ui_q13.png`
- **Official Answer Key:**
  - `C:\Users\acer\Desktop\Automation\Academic\NotebookLM_COE202\Drag_Into_NotebookLM_Sources\COE202_T261_Exam2_KEY.pdf` (12 pages, `sha256: 371f3ebdb2b0320c`)
- **Diagnosis & Regrade Context:**
  - `C:\Users\acer\Desktop\Automation\Academic\NotebookLM_COE202\Drag_Into_NotebookLM_Sources\00_MY_COE202_EXAM2_DIAGNOSIS_AND_WEAK_SPOTS.md`
  - `C:\Users\acer\.gemini\antigravity\brain\71470718-6ad0-4127-a947-b0976cc15bfe\browser_sandbox\screenshots\step_12_shot_1_regrade_requests_confirmation.png` & `outputs\step_12_hud.txt` (`17: Q4b` regrade submitted Nov 25 at 12:54 PM, Status: `In Review`)

### Missing Pages / Records Audit
- **Missing Scanned Exam Pages:** **NONE.** All 12 pages (`Page 1/12` cover through `Page 12/12` Q6) are present in `page_07.png`..`page_18.png` (and PDF pp. 7–18).
- **Missing Deduction Records:** **NONE.** Every single one of the 21 Gradescope questions (`Q1a`..`Q6`), totaling **31.0 / 50.0 pts** (19.0 pts deducted), has complete rubric items, applied deductions, and bounding coordinates in `parsed_questions.txt` and `graded_pdf_text.txt`.
- **Warning About Stale Prompt Files:** `NotebookLM_COE202\02_FIRST_CHAT_PROMPT_Paste_To_Start.txt` and `03_STUDIO_PROMPTS_Audio_Video_Quiz_Flashcards.txt` mention wrong question numbers (e.g. `Q1b` critical path, `Q5b-d` Verilog delays, `Q3c`). Ignore those draft prompt typos; use `COE202_T261_Exam2_KEY.pdf` + `gradescope_audit\` + `00_MY_COE202_EXAM2_DIAGNOSIS_AND_WEAK_SPOTS.md`.

---

## 2. Complete Major 2 Question Ledger (All 21 Gradescope Items)

| # | Gradescope Title | Exam Q | Earned / Max | Deducted | >= 1 pt? | Exam Page (PNG File) | Crop Rect (`x1..x2, y1..y2 %`) |
|---:|---|---|---:|---:|:---:|---|---|
| 1 | `Q1a` | Q1(a) | 3.5 / 4.0 | **0.50** | No (<1) | Exam p.2 (`page_08.png`) | `x: 16.9–86.8, y: 38.2–66.3` |
| 2 | `Q1b` | Q1(b) | 2.25 / 3.0 | **0.75** | No (<1) | Exam p.3 (`page_09.png`) | `x: 18.0–85.5, y: 33.5–60.4` |
| 3 | `Q2a1-1` | Q2(a) pt 1.1 | 0.5 / 0.5 | 0.00 | — | Exam p.4 (`page_10.png`) | `x: 22.8–66.5, y: 18.4–21.4` |
| 4 | `Q2a2-1` | Q2(a) pt 1.2 | 0.5 / 0.5 | 0.00 | — | Exam p.4 (`page_10.png`) | `x: 22.8–66.5, y: 21.5–24.5` |
| 5 | `Q2a3-1` | Q2(a) pt 1.3 | 0.5 / 0.5 | 0.00 | — | Exam p.4 (`page_10.png`) | `x: 22.8–66.5, y: 24.2–27.2` |
| 6 | `Q2a1-2` | Q2(a) pt 2.1 | 0.5 / 0.5 | 0.00 | — | Exam p.4 (`page_10.png`) | `x: 23.5–67.2, y: 29.9–32.9` |
| 7 | `Q2a2-2` | Q2(a) pt 2.2 | 0.5 / 0.5 | 0.00 | — | Exam p.4 (`page_10.png`) | `x: 23.6–67.4, y: 32.8–35.8` |
| 8 | `Q2a3-2` | Q2(a) pt 2.3 | 0.5 / 0.5 | 0.00 | — | Exam p.4 (`page_10.png`) | `x: 23.6–67.4, y: 35.9–38.9` |
| 9 | `Q2b` | Q2(b) | 1.0 / 1.0 | 0.00 | — | Exam p.4 (`page_10.png`) | `x: 15.8–72.3, y: 39.6–48.9` |
| 10 | `Q2c-result` | Q2(c) res | 1.5 / 1.5 | 0.00 | — | Exam p.4 (`page_10.png`) | `x: 15.8–72.3, y: 49.4–58.7` |
| 11 | `Q2c-Overflow` | Q2(c) ovf | 0.5 / 0.5 | 0.00 | — | Exam p.4 (`page_10.png`) | `x: 15.0–71.6, y: 50.5–59.8` |
| **12** | **`Q2di`** | **Q2(d)(i)** | **0.0 / 1.0** | **1.00** | **YES** | Exam p.5 (`page_11.png`) | `x: 16.4–86.3, y: 15.5–24.9` |
| **13** | **`Q2d- (ii) and (iii)`** | **Q2(d)(ii)-(iii)** | **4.5 / 6.0** | **1.50** | **YES** | Exam p.5 (`page_11.png`) | `x: 16.4–86.3, y: 25.1–64.1` |
| **14** | **`Q3a`** | **Q3(a)** | **0.5 / 5.0** | **4.50** | **YES** | Exam p.6 (`page_12.png`) | `x: 18.0–86.1, y: 57.6–78.1` |
| **15** | **`Q3b`** | **Q3(b)** | **2.75 / 4.0** | **1.25** | **YES** | Exam p.7 (`page_13.png`) | `x: 17.3–85.1, y: 20.1–58.5` |
| **16** | **`Q4a`** | **Q4(a)** | **0.0 / 4.0** | **4.00** | **YES** | Exam p.8 (`page_14.png`) | `x: 13.4–84.5, y: 22.0–59.4` |
| **17** | **`Q4b`** | **Q4(b)** | **2.0 / 4.0** | **2.00** | **YES** | Exam p.9 (`page_15.png`) | `x: 12.8–98.5, y: 18.4–60.7` |
| **18** | **`Q5a`** | **Q5(a)** | **1.5 / 3.0** | **1.50** | **YES** | Exam p.10 (`page_16.png`) | `x: 17.5–85.7, y: 14.2–42.7` |
| 19 | `Q5b` | Q5(b) | 2.0 / 2.0 | 0.00 | — | Exam p.10 (`page_16.png`) | `x: 16.6–88.3, y: 56.3–77.2` |
| 20 | `Q5c` | Q5(c) | 3.0 / 3.0 | 0.00 | — | Exam p.11 (`page_17.png`) | `x: 17.6–85.8, y: 28.3–72.6` |
| **21** | **`Q6`** | **Q6** | **3.0 / 5.0** | **2.00** | **YES** | Exam p.12 (`page_18.png`) | `x: 17.1–86.5, y: 40.3–77.3` |
| **SUM** | **21 items** | **Q1–Q6** | **31.0 / 50.0** | **19.00** | **8 (>=1 pt), 2 (<1 pt)** | **12 exam pages** | All verified |

---

## 3. Detailed Question-by-Question Breakdown for Deducted Questions

### A. Questions with >= 1.0 Point Deducted (8 Items — 17.75 pts lost)

#### 1. `Q3a` (Question 14) — **0.5 / 5.0 pts** (`4.50 pts deducted`)
- **Scan Location:** `page_12.png` (Exam Page 6/12). Diagram at `y ≈ 23–52%`, answer box at `x: 18.0–86.1%, y: 57.6–78.1%`.
- **Grader Red Strokes:** Two red X marks over `66 ns` and `176 ns` on `page_12.png` (annotation IDs `306091826`, `306091822`).
- **Rubric Applied:** `+0.5 pts` `"Attempted but not correct"` (positive scoring).
- **What Student Wrote:**
  - Marked component delays on bit-slice 0 (`NOT=1`, `MUX=5`, `AND=2`, `XOR=5`, `AND=2`, `OR=2`, `XOR=5`, `OR=2`).
  - Wrote inside answer box: `3 bit circuit = 22 ns * 3 = 66 ns` and `8 bit -> 22 ns * 8 = 176 ns`. (In margin: `MSB = 2Δ1 + (N-1)Δ`).
- **What Went Wrong (Exact Annotation Target):**
  - Box/circle around `22 ns * 3 = 66 ns` and `22 ns * 8 = 176 ns`. Summed the full 1-bit slice delay (`22 ns`) and multiplied linearly by bit-width `n`, ignoring that the pre-adder logic (`NOT + MUX + AND + XOR1`) executes **in parallel** across all bit slices simultaneously, so only the carry chain (`AND2 + OR = 4 ns`) ripples sequentially from bit to bit.
- **Official Key Solution:**
  - First cell (`inputs -> C0`): `NOT(1) + MUX(5) + AND(2) + XOR1(5) + AND2(2) + OR(2) = 17 ns`.
  - Middle cell (`C_{i-1} -> C_i`): `AND2(2) + OR(2) = 4 ns`.
  - Last cell (`C_{n-1} -> S_{n-1}`): `XOR2(5) = 5 ns` (`> 4 ns` carry out).
  - 3-bit total = `17 + 4 + 5 = 26 ns`; 8-bit total = `17 + 6*4 + 5 = 46 ns`.

#### 2. `Q4a` (Question 16) — **0.0 / 4.0 pts** (`4.00 pts deducted`)
- **Scan Location:** `page_14.png` (Exam Page 8/12). Answer box at `x: 13.4–84.5%, y: 22.0–59.4%`.
- **Rubric Applied:** `-4.0 pts` `"Wrong / More than 2 mistakes"`.
- **What Student Wrote:**
  - Drew **5** `2-to-4` decoder blocks instead of 3:
    - Top-left selector decoder: `EN = 1` (hardwired to `1`, ignoring external `EN`), inputs `a2, a1`, outputs `I3, I2, I1` wired to enable lines of 3 downstream decoders (`Y8..Y5`, `Y3..Y0`, `Y8,Y7,Y6,Y5`), plus a 5th decoder at bottom-left with duplicated inputs `(a1, a1)` and `EN` wired to `I0`? Outputs mislabeled (`Y8..Y5` duplicated, `Y4` missing).
- **What Went Wrong (Exact Annotation Target):**
  - Box/circle across (1) all **5** decoders (should be **3**), (2) top-left decoder's `EN = 1` (external `EN` missing) and inputs `(a2, a1)` (should be `a1=0, a0=a2`), (3) bottom-left decoder's `(a1, a1)` inputs, and (4) duplicated output labels `Y8..Y5` / `Y3..Y0`.
- **Official Key Solution:**
  - **3** `2-to-4` decoders total:
    - Selector decoder: `a1 = 0`, `a0 = a2`, `EN = EN`; output `0` -> `EN` of upper decoder, output `1` -> `EN` of lower decoder (`2, 3` unused).
    - Upper decoder: `a1 = a1`, `a0 = a0`, outputs `0..3` -> `d0..d3`.
    - Lower decoder: `a1 = a1`, `a0 = a0`, outputs `0..3` -> `d4..d7`.

#### 3. `Q4b` (Question 17) — **2.0 / 4.0 pts** (`2.00 pts deducted` — **Regrade In Review**)
- **Scan Location:** `page_15.png` (Exam Page 9/12). Answer box at `x: 12.8–98.5%, y: 18.4–60.7%`. Note `w, x, y` labels at top-left of decoder (`y ≈ 31–40%`, `x ≈ 18%`), `EN = 1`, outputs `0..7`, 5-input OR gate for `f` (`2, 4, 5, 6, 7`), 2-input OR gate for `g` (`6, 7`).
- **Rubric Applied:** `-1.5 pts` `"Wrong input / WXY order?"` + `-0.5 pts` `"Wrong input f / 5-OR f"`.
- **Regrade Context:** Active regrade submitted Nov 25 (`In Review`), arguing `w, x, y` ARE clearly written in MSB-to-LSB top-to-bottom order on the 3-to-8 decoder left edge (visible on `page_15.png`: `w` top, `x` middle, `y` bottom — the grader likely misread `x: 12.8..` or missed the faint pencil `w, x, y` at `x ≈ 18.5%`, or questioned missing `a2,a1,a0` port labels).
- **What Student Wrote:**
  - `g(w,x,y) = prod M(0,1,2,3,4,5) -> sum m(6,7)`.
  - Single 3-to-8 decoder (`EN = 1`, inputs `w, x, y` top-to-bottom, outputs `0..7`).
  - `f` wired from outputs `2, 4, 5, 6, 7` into a **5-input OR gate**.
  - `g` wired from outputs `6, 7` into a **2-input OR gate**.
- **What Went Wrong (Exact Annotation Target):**
  - Red box/circle on the **5-input OR gate** for `f` (not minimum-gate/fan-in: `f` has only 3 zeros `{0,1,3}`, so a **3-input NOR** on `d0, d1, d3` — or 2-input OR + 2-input NOR — is minimal). Also highlight the faint `w, x, y` input wires on the left of the decoder where internal port names (`a2, a1, a0` or `MSB/LSB`) weren't explicitly marked, triggering the `-1.5` grader deduction.
- **Official Key Solution:**
  - `f = (m0 + m1 + m3)'`: 3-input NOR on `d0, d1, d3` (or 2-input OR of `d0, d1` feeding 2-input NOR with `d3`).
  - `g = m6 + m7`: 2-input OR on `d6, d7`.

#### 4. `Q6` (Question 21) — **3.0 / 5.0 pts** (`2.00 pts deducted`)
- **Scan Location:** `page_18.png` (Exam Page 12/12). Answer box at `x: 17.1–86.5%, y: 40.3–77.3%`.
- **Rubric Applied:** `+1` (max unsigned), `+1` (min unsigned), `+0` (max signed Incorrect), `+0` (min signed Incorrect), `+1` (signed/unsigned switch) = `3.0 / 5.0`.
- **What Student Wrote:**
  - Top row: tried to negate `A` and `B` using 1-bit `FA` symbols labeled `8 bits` (`Cin = [0,0,0,0,0,0,0,1]` floating/awkward, `A` inverted via single bubble, `B` inverted via single bubble).
  - Middle row: two 2-to-1 MUXes controlled by `type` (`A0, A1` on left MUX; **`B0, B1` swapped** on right MUX: `B0` on `0`? Wait — on `page_18.png`, left MUX has `A0` on `0` [direct `A`], `A1` on `1` [negated `A`]; right MUX has `B0` on left [`0` = negated `B`!] and `B1` on right [`1` = direct `B`!], wait: looking closely at `page_18.png`, the negated `B` wire goes into `B0` and direct `B` goes into `B1`, i.e., swapped!).
  - Bottom: fed the MUX outputs into an unsigned `Comp` (`X>Y, X=Y, X<Y`), and fed those same potentially-negated MUX outputs into the `max` and `min` 2-to-1 MUXes (`X<Y` controlling `S`, with `max` and `min` outputs).
- **What Went Wrong (Exact Annotation Target):**
  - (1) Conceptual flaw (top + comparator): taking 2's complement (`-A, -B`) when `type=1` does NOT allow an unsigned comparator to compare signed numbers (e.g., `A=+5, B=-3` -> `-A=251 > -B=3`, and negative numbers aren't negated while positives are!).
  - (2) Right `type` MUX (`B0` / `B1` swapped, breaking even `type=0` unsigned!).
  - (3) Final `max`/`min` MUXes take the negated MUX outputs instead of original `A, B`.
  - (4) Labeling issues: single inverter bubble instead of `8 NOT gates`, `FA` symbol used for 8-bit adder, missing `Cin` on adders.
- **Official Key Solution:**
  - Extend `A` and `B` to **9 bits** (`A8 = A7 & type`, `B8' = (B7 & type)'`), invert `B[7:0]` via `8 NOT gates`, feed `A_ext` and `B_ext'` into a **9-bit Adder** with `Cin = 1` (`A_ext - B_ext`).
  - Sign bit `S8 = 1 <=> A < B` (valid for both signed & unsigned!).
  - Two 8-bit `2-to-1 MUX`es controlled by `S8`: `max` (`I0=A, I1=B`), `min` (`I0=B, I1=A`).

#### 5. `Q2d- (ii) and (iii)` (Question 13) — **4.5 / 6.0 pts** (`1.50 pts deducted`)
- **Scan Location:** `page_11.png` (Exam Page 5/12). Table (ii) at `y: 25.1–40%`, SOP box (iii) at `y: 42–59%`. Also UI screenshot `submission_ui_q13.png`.
- **Rubric & Grader Comment:**
  - Applied: `-0.25` (ii `Z` error), `-0.5` (iii non-minimum SOP), plus `-0.75` Point adjustment (`-1.50` total).
  - Exact Grader Annotation (`id=306019459` at `[495, 1138]..[561, 1241]`): `"(ii) Z 010: require -2; 011/100/101: require DC (-1). Signs carried forward. (iii) Correct for your sign table but nonminimum (-0.5); minimum: x2' x1 + x1 x0' + x2 x1' x0."`
- **What Student Wrote:**
  - Truth table `(ii)`:
    - `000`: `X=0, Z=4, Sign=0` (correct)
    - `001`: `X=1, Z=0, Sign=0` (correct)
    - `010`: `X=2, Z=-10, Sign=1` (**Wrong Z**: `2^2 - 5(2) + 4 = -2`, not `-10`)
    - `011`: `X=3, Z=-2, Sign=1` (**Wrong**: should be `X` don't-care since `-2 <= X <= +2`)
    - `100`: `X=-4, Z=0, Sign=0` (**Wrong**: should be `X` don't-care)
    - `101`: `X=-3, Z=-2, Sign=1` (**Wrong**: should be `X` don't-care)
    - `110`: `X=-2, Z=-2, Sign=1` (correct)
    - `111`: `X=-1, Z=0, Sign=0` (correct)
  - Expression `(iii)`: `Z(x2, x1, x0) = sum m(2, 3, 5, 6) = x2' x1 x0' + x2' x1 x0 + x2 x1' x0 + x2 x1 x0'` (unsimplified 12-literal canonical SOP!).
- **What Went Wrong (Exact Annotation Target):**
  - Box/circle on row `010` (`Z = -10`), rows `011, 100, 101` (missing `X` don't-cares), and the unsimplified 4-minterm SOP box in `(iii)`.
- **Official Key Solution:**
  - `(ii)` `010 -> Z=-2, Sign=1`; `011, 100, 101 -> Z=X, Sign=X`.
  - `(iii)` With true don't-cares, `Sign bit = x1 · x0'` (2 literals).

#### 6. `Q5a` (Question 18) — **1.5 / 3.0 pts** (`1.50 pts deducted`)
- **Scan Location:** `page_16.png` (Exam Page 10/12). Answer box at `x: 17.5–85.7%, y: 14.2–42.7%`.
- **Rubric Applied:** `-1.5 pts` `"Three MUX inputs are incorrect"`.
- **What Student Wrote:**
  - Drew a 3-variable K-map in top-right of the box with rows `C', C` and columns `00, 01, 11, 10` (variable order `A, B` on columns, `C` on rows), **but numbered the cells in `CAB` order** (`0, 1, 3, 2` on row `C'`; `4, 5, 7, 6` on row `C`!). Circled `0, 5, 6` and crossed out `7`? Read column bottoms left-to-right as `C', C, 0, C`!
  - Connected `4-to-1 MUX` inputs top-to-bottom as `C', C, 0, C`, select lines `A, B` (unlabeled `S1, S0`, unlabeled `D0..D3`, unlabeled `4-to-1 MUX`, no inverter drawn for `C'`).
- **What Went Wrong (Exact Annotation Target):**
  - Box/circle on (1) the corrupted K-map cell numbering (`0, 4` in col 00; `1, 5` in col 01; `3, 7` in col 11; `2, 6` in col 10 -> actually `CAB` indexing instead of `ABC`!), (2) reading Gray-code column `11` before `10` onto MUX inputs, and (3) the resulting wrong MUX inputs `C', C, 0, C` (3 of 4 inputs wrong!).
- **Official Key Solution:**
  - `F = A'B'[C'] + A'B[0] + AB'[C] + AB[1]`.
  - `S1=A, S0=B`; `D0 = C'` (with inverter), `D1 = 0`, `D2 = C`, `D3 = 1`.

#### 7. `Q3b` (Question 15) — **2.75 / 4.0 pts** (`1.25 pts deducted`)
- **Scan Location:** `page_13.png` (Exam Page 7/12). Answer box at `x: 17.3–85.1%, y: 20.1–58.5%`.
- **Grader Red Strokes:** Multiple red underlines/slashes on `page_13.png` (`4B = [x0, 0, 0]`, `A + 4(B') + 3`, `[x2, x2, x0, x0, 0, 0]`, `A/B` 6-bit arrows, etc. — 8 red stroke annotations `306374769`..`306375082`).
- **Rubric Applied:** Positive partial credit (`+0.5 + 0.5 + 0.5 + 0.5 + 0.25 + 0.5 = 2.75 / 4.0`). *(Note: Student received generous partial credit despite major errors.)*
- **What Student Wrote:**
  - Wrote `Y = A - 4B - 1 => A + 4(B' + 1) - 1 = A + 4(B') + 3` (forgot to multiply `+1` by `4`! `4(B'+1)-1 = 4B'+3`, wait—that algebra actually equals `4B'+3`, which is algebraically valid for `-4B-1` ONLY if `4B'` is the 1's complement of `4B` shifted, wait: `4(B'+1) = -4B`, so `4B'+4-1 = 4B'+3`, EXCEPT in hardware `-4B-1 = (4B)'`, where `(4B)' = [B2', B2', B1', B0', 1, 1]`, NOT `[B2', B2', B1', B0', 0, 0] + 3`? Actually `4B'+3` adds `000011` which equals `B2'B2'B1'B0'11`, so it wastes an entire extra 6-bit adder!).
  - Computed `Max range of y: 18 -> 6 bits needed`, `min range of y: -1 -> 1 bit needed` (wrong min! `A=-4, B=+3 => Y=-17`).
  - **Dropped bit `B1` (written `x1`)**: wrote `4B = [x0, 0, 0]` and extended `B` as `[x2, x2, x0, x0, 0, 0]`!
  - Drew **two** 6-bit RCAs in series (adding `A + B`, then adding `3 = [0,0,0,0,1,1]`), and **forgot inverters** on `B`!
- **What Went Wrong (Exact Annotation Target):**
  - Red boxes/circles on: (1) `4B = [x0, 0, 0]` and `[x2, x2, x0, x0, 0, 0]` (dropped `x1`, missing inverters), (2) `min range of y: -1` (should be `-17`), and (3) the **second 6-bit RCA** adding `3` (unnecessary hardware; `Y = A + (4B)'` needs only **1 HA + 5 FAs**, or 1 6-bit RCA).
- **Official Key Solution:**
  - Range `-17..+18` -> **6 bits**.
  - `Y = A - 4B - 1 = A + (4B)' + 1 - 1 = A + (4B)'`.
  - Add `A2 A2 A2 A2 A1 A0` + `B2' B2' B1' B0' 1 1` using **1 HA + 5 FAs** (or 1 inverter at bit 0 + 5 FAs, or 1 6-bit RCA with `Cin=0`).

#### 8. `Q2di` (Question 12) — **0.0 / 1.0 pt** (`1.00 pt deducted`)
- **Scan Location:** `page_11.png` (Exam Page 5/12). Answer box at `x: 16.4–86.3%, y: 15.5–24.9%`.
- **Rubric Applied:** `-1.0 pt` `"Wrong"`.
- **What Student Wrote:**
  - `"When substituting in the table below, we have F(min, max) = (-10, 4) meaning we need 5 bits because F(min) = -2^(n-1) for 2's comp"`.
- **What Went Wrong (Exact Annotation Target):**
  - Circle/box around `(-10, 4)` and `5 bits` — arithmetic error on `X = +2` (`2^2 - 5(2) + 4 = -2`, not `-10`) caused wrong bit-width `5` instead of `4`.
- **Official Key Solution:**
  - `-2 <= Z <= +4` -> needs sign bit, 3-bit signed max is `+3 < 4`, so **4 bits** (`-8..+7`).

---

### B. Questions with < 1.0 Point Deducted (2 Items — 1.25 pts lost; include for completeness or verify scope with R5)

#### 9. `Q1b` (Question 2) — **2.25 / 3.0 pts** (`0.75 pts deducted`)
- **Scan Location:** `page_09.png` (Exam Page 3/12). Box at `x: 18.0–85.5%, y: 33.5–60.4%`.
- **Rubric Applied:** `-0.75 pts` `"Multiple inputs or outputs in the ABS1Bit instance are missing or incorrect"`.
- **What Student Wrote:**
  - `ABS1Bit M0 (X0, X1, Fin, Y0, Y0, F1)`  *(no `wire F1;`, 6 args instead of 5 — extra `Y0`!, no `;`)*
  - `ABS1Bit M1 (X1, X1, F1, Y0, Y1, Fout)` *(6 args instead of 5 — extra `Y0`!, no `;`)*
- **Official Key Solution:**
  - `wire F1;`
  - `ABS1Bit M0 (X0, X1, Fin, Y0, F1);`
  - `ABS1Bit M1 (X1, X1, F1, Y1, Fout);`

#### 10. `Q1a` (Question 1) — **3.5 / 4.0 pts** (`0.50 pts deducted`)
- **Scan Location:** `page_08.png` (Exam Page 2/12). Box at `x: 16.9–86.8%, y: 38.2–66.3%`.
- **Rubric Applied:** `-0.50 pts` `"Missing delay in the 'assign' statement"`.
- **What Student Wrote:**
  - `assign Fout = Xi | Fin)` *(missing `#2` delay, stray `)`, missing `;`)*
  - `and (W1, S, Fin)` *(capital `W1`, missing `wire w1;`, missing `;`)*
  - `xor (Yi, W1, Xi)` *(capital `W1`, missing `;`)*
- **Official Key Solution:**
  - `wire w1; and (w1, S, Fin); xor (Yi, Xi, w1); assign #2 Fout = Fin | Xi;`

*(Note on Requirement R5 wording: R5 says "listing every Major 2 question where even 1 point was deducted" — 8 items have `>= 1.0` deducted, while `Q1a` (`-0.5`) and `Q1b` (`-0.75`) are `< 1.0` individually, though `Q1` combined is `-1.25 / 7.0`! Including all 10 deducted items—clearly highlighting the 8 `>= 1.0`-pt items and also including `Q1a` & `Q1b` so `Q1` `(-1.25/7)` is covered—accounts for 100% of the 19.0 deducted points from 31.0/50.)*
