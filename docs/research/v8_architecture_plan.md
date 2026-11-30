# Architecture & Visual Blueprint — Chapter `v8` (`sections/v8/page_v8.html`)

**Target File:** `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v8\page_v8.html`  
**Config Source:** `course_config.json` (`topics[7]`, `vid: "v8"`, `section: "Ch08"`, `chapter_group: "M2"`)  
**Interactive Widget:** `data-widget="arithmetic-rca-sim"` (`js/interactive_widgets.js` lines 1472–1604, 2350)  
**Validator Target:** `python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py v8 <path> none`

---

## 1. Exact Wrapper, Header, Video Block & Runtime Footer Contract

### 1.1 Outer Wrapper (Strict Prefix & Suffix)
`verify_lesson.py:161-165` and `assemble_portal.py:43-46` enforce the exact byte-for-byte wrapper:
- First line: `<section class="topic-page-unit topic-page" id="page-v8" style="display: none;">`
- Last line: `</section>`
- Must contain **zero** `<script>` tags inside `page_v8.html`.

### 1.2 Header (`<header class="page-header">`)
Preserve the exact metadata from `page_v8.html:2-5` & `course_config.json:267-273`:
- `.page-meta-badge`: `CONCEPT MASTERCLASS &bull; SECTION Ch08`
- `<h1 class="page-title">`: `Ch8. Arithmetic Circuits, Signed Numbers &amp; Delay`
- `<p class="page-desc">`: `Weeks 7–8 — HA/FA, Ripple-Carry &amp; Carry-Lookahead Adders, Comparators, Signed 2&#x27;s Comp &amp; Overflow`
  *(Note: Keep `–` and `—` plain dashes; zero raw Unicode math symbols, zero page/figure numbers.)*

### 1.3 Lecture Video Block (`#v8-video`)
Preserve `page_v8.html:21-38` **verbatim** (all 9 video tabs `v8-vtab-0` .. `v8-vtab-8` and `v8-vm-0` .. `v8-vm-8`, matching `course_config.json:274-347`):
1. `L18: Half/Full Adders & RCA Delay Analysis (45:44)` (`2OCxsgVz1pM`)
2. `L19: Magnitude Comparators & Iterative Design Pt.1 (26:52)` (`h6l-Je3NWXM`)
3. `L20: Iterative Combinational Design Pt.2 (48:41)` (`6nH6pMBfmc0`)
4. `L21: Signed Numbers SM/1's/2's & Signed Arith (48:06)` (`UuFqO6HnwUM`)
5. `L22: Binary Adder-Subtractor & Overflow (47:09)` (`vV_t9Z34w6Y`)
6. `L23: Arithmetic Design Examples & Contraction (50:48)` (`YCbcFNW_B-Q`)
7. `Video 45: Final T211 Q1 — Signed Arithmetic` (`-e3ECmT8L3s`)
8. `Video 46: Final T211 Q2 — Adder-Subtractor/Arith` (`XDBCnDASR4Q`)
9. `Video 47: Final T211 Q3 — Arithmetic Design` (`R6qJBB0Pdf4`)

### 1.4 Runtime-Injected Navigation (DO NOT Hand-Code)
`enhanceLessonInteractivity()` in `index.html:7611-7671` automatically injects:
- `.teleport-chip-practice` (`Practice Ch08 (N Qs) →`) into `.teleport-chips`
- `<nav class="lesson-footer-nav">` (`← 7. Ch7 Comb. Design`, `Practice Ch08 in Exam Bank`, `9. Ch9 MSI Blocks →`) at the end of `.page-stream`.
Therefore, **do not** author `.lesson-footer-nav` or `.teleport-chip-practice` manually in `page_v8.html`.

---

## 2. Exact Section IDs & `.teleport-chips` Map

`.teleport-chips` (`index.html:936-941`) uses `display: flex; flex-wrap: wrap; gap: 6px;`, so all 14 chips wrap cleanly across desktop and `390px` mobile without overflow. Every `teleportTo('...')` target ID MUST exist inside `page_v8.html` (`verify_lesson.py:339-342`).

| Order | Element ID | Teleport Chip Label | Card Class / Wrapper | Topics Covered |
|---|---|---|---|---|
| 1 | `v8-video` | `Lecture Video` | `.section-card.lesson-video-block` | 9 curated lecture & old-exam videos |
| — | *(no ID needed)* | *(not in chips)* | `.prior-knowledge-box.lesson` | "What You Already Know": Boolean gates, XOR/parity, combinational design procedure |
| 2 | `v8-sec-1` | `&sect;1 HA, FA &amp; RCA` | `.section-card.concept-card` | Half Adder, Full Adder (2 HAs + OR), $N$-bit Ripple-Carry Adder, Diagram 1 |
| 3 | `v8-sec-2` | `&sect;2 RCA Delay` | `.section-card.concept-card` | Parallel pre-logic ($P_i, G_i$) vs sequential carry chain; $M=1$ subtractor delay; M2 Q3a `22ns*N` trap; Diagram 2 |
| 4 | `v8-sec-3` | `&sect;3 Carry-Lookahead` | `.section-card.concept-card` | $P_i, G_i$, unrolled $C_1..C_4$, constant $O(1)$ carry delay, block $P_G/G_G$, Diagram 3 |
| 5 | `v8-sec-4` | `&sect;4 Comparators` | `.section-card.concept-card` | Equality $x_i = (A_i \oplus B_i)'$, $(A=B)$, $(A>B)$, $(A<B)$ equations, iterative cell cascade |
| 6 | `v8-sec-5` | `&sect;5 Signed Numbers` | `.section-card.concept-card` | Sign-Magnitude, 1's Complement, 2's Complement, bit ranges, shortcut flip, end-around carry vs discard, sizing & sign extension |
| 7 | `v8-sec-6` | `&sect;6 Adder-Subtractor` | `.section-card.concept-card` | Mode $M$ ($B_i \oplus M$, $C_0 = M$), unsigned borrow vs signed overflow $V = C_n \oplus C_{n-1}$, Diagram 4 |
| 8 | `v8-sim` | `Interactive Simulator` | `.coe-widget-card` inside `v8-sec-6` (or dedicated card) | Live `arithmetic-rca-sim` widget (4/8-bit, Add/Sub, Overflow, Borrow, Worst-Case Ripple, ns sliders) |
| 9 | `v8-sec-7` | `&sect;7 Contraction` | `.section-card.concept-card` | Design by contraction (incrementer, decrementer, $3A$, T261 M2 Q3b $A - 4B - 1 = A + (4B)'$ with 1 HA + 5 FAs), Diagram 5 |
| 10 | `v8-sec-8` | `&sect;8 Universal Comp` | `.section-card.concept-card` | Universal Signed + Unsigned 8-bit Comparator via 9-bit Subtractor ($A_8=S\cdot A_7, B_8=S\cdot B_7$), $C_9$ & $Z$ outputs (T261 M2 Q6), Diagram 6 |
| 11 | `v8-formulas` | `Master Formulas` | `.section-card.concept-card` | Boxed summary of all `v8` equations, ranges, delay formulas, overflow rules |
| 12 | `v8-traps` | `Exam Traps` | `.section-card.concept-card` | 5 side-by-side `.trap-compare-grid` (`trap-wrong` vs `trap-right`) blocks |
| 13 | `v8-examples` | `Worked Examples` | `.section-card.question-card` | 5–6 graduated `.example` blocks (`v8-ex-6`..`v8-ex-11` etc.) up to T261 M2 Q2/Q3/Q6 & T211 Final |
| 14 | `v8-summary` | `5 Exam Takeaways` | `.section-card.exam-five-box` | `<ol class="exam-five-list">` with 5 high-impact exam rules |

> **Per-Concept Pedagogical Sequence (inside every `v8-sec-1`..`v8-sec-8`):**
> `<div class="body-text lesson">` containing:
> 1. Short intuition `<p>` (1–3 sentences)
> 2. Optional `.note-diff-line` (where Dr. Ayman/course slides use specific notation, e.g., $P_i = A_i \oplus B_i$ vs $A_i + B_i$ in CLA, or unsigned borrow $C_n = 0$)
> 3. `.svg-figure-card` (in §1, §2, §3, §6, §7, §8 — total 6 SVGs)
> 4. Self-contained `<div class="formula-box">` with `<div class="block-title">`
> 5. Tiny concept `<div class="example">` (`.block-title`, `.problem`, `.step`, `.answer`)
> 6. Standalone `<div class="why">` (in at least 3+ sections — recommend §2, §3, §5, §6, §7, §8)
> 7. `<div class="quick-check">` (in at least 4–6 sections; min 2 required by `verify_lesson.py`)

---

## 3. Interactive Widget Contract (`arithmetic-rca-sim`)

Verified directly against `js/interactive_widgets.js` lines 1472–1604, 2350, 2358–2390 and `index.html` lines 60, 1930–2050, 6420–6422, 7715–7717:

### 3.1 Declarative Mount Tag
Place inside `<div class="body-text lesson">` of `#v8-sec-6` (or its own `.section-card` right below `#v8-sec-6`):
```html
<div class="coe-widget-card" id="v8-sim" data-widget="arithmetic-rca-sim" data-title="Interactive Lab: Ripple-Carry Adder/Subtractor, Overflow &amp; Delay"></div>
```
- **No inline `<script>`** needed in `page_v8.html`.
- `index.html` loads `js/interactive_widgets.js` with `defer`, runs `COE202Widgets.mountAll()` on `DOMContentLoaded` (line 7716), and calls `COE202Widgets.mountInContainer(curNote)` on `switchTopic('v8')` (line 6421) with idempotent `data-mounted="1"` guard.

### 3.2 Exact Widget Capabilities & Formulas (Verified in `mountArithmeticRcaSim`)
- **Initial State:** `4-bit`, `Add (M=0)`, `A = 5 (0101)`, `B = 4 (0100)`, `tXor = 2 ns`, `tAnd = 1 ns`, `tOr = 1 ns`.
- **Controls:**
  - Width buttons: `4-bit` (`data-ar-w="4"`), `8-bit` (`data-ar-w="8"`).
  - Mode buttons: `Add (M=0)` (`data-ar-m="0"`), `Sub (M=1)` (`data-ar-m="1"`).
  - Presets:
    - `Signed Overflow` (`data-ar-pre="ovf"`): sets `4-bit`, `M=0`, `A=5`, `B=4` -> `5 + 4 = -7 (1001)`, `V = C4 ^ C3 = 0 ^ 1 = 1 (OVERFLOW!)`.
    - `Sub Borrow` (`data-ar-pre="borrow"`): sets `4-bit`, `M=1`, `A=3`, `B=6` -> `C4 = 0 (Borrow: A < B)`, signed `3 - 6 = -3 (1101)`, `V = 0 (Valid)`.
    - `Worst-Case Ripple` (`data-ar-pre="ripple"`): sets `M=0`, `A = 2^n - 1 (1111/11111111)`, `B = 1` -> `P_i = 1` across every stage, carry ripples $C_0 \to C_n$.
  - Clickable operand bit buttons (`A` and `B`, `data-ar-bit="a:i"` / `data-ar-bit="b:i"`).
  - Gate delay sliders: `t_XOR` (1–5 ns), `t_AND` (1–5 ns), `t_OR` (1–5 ns).
- **Computed Stage Table & Readouts:**
  - Table inside `.coe-w-scroll` (prevents mobile horizontal overflow) showing `FA_{n-1}..FA_0`, `C_{i+1} <- C_i`, and `S_i (P=..., G=...)`.
  - Unsigned card: sum/difference, `C_n`, Carry-out / Borrow status (`A >= B` vs `A < B`).
  - Signed 2's Complement card: signed value, `V = C_n ^ C_{n-1}`, green `.is-ok` (`Valid`) or red `.is-err` (`OVERFLOW!`).
  - Delay bar:
    - `tBinv = M ? tXor : 0`
    - `tP = tBinv + tXor`
    - `tStage = tAnd + tOr`
    - `t(C_n) = tP + n * tStage`
    - `t(S_{n-1}) = tP + (n - 1) * tStage + tXor`
    - `CLA Carry Delay = tP + tStage`
- **Pedagogical Alignment:** Mention the 3 preset buttons (`Signed Overflow`, `Sub Borrow`, `Worst-Case Ripple`) and the gate delay sliders in the surrounding `<p>` prose of `#v8-sec-6` so the student knows to test M2-style overflow and worst-case carry ripple directly inside the simulator.

---

## 4. Inline SVG Diagram Specifications (6 Diagrams — Strict `max_svgs=6` Cap)

`verify_lesson.py:155,250-272` allows **3 to 6** `.svg-figure-card` blocks per chapter (default `max_svgs = 6`). Design **exactly 6** crisp diagrams (`viewBox="0 0 640 ..."`).

### Global SVG Rules (Mandatory for All 6)
1. Wrapper: `<div class="svg-figure-card"><svg viewBox="0 0 640 H" role="img" aria-label="...">...</svg><div class="svg-legend">...</div><p class="svg-caption">...</p></div>`.
2. **Unique `v8-` Markers:** Every `<marker id="...">` MUST start with `v8-` and be unique across the whole portal (e.g., `v8-arr-b1`, `v8-arr-o1`, `v8-arr-g2`, ...). Verify every `marker-end="url(#v8-...)"` resolves to an `<marker>` in the same `<svg>`.
3. **Theme Contrast:** Use `fill="currentColor"` and `stroke="currentColor"` (or explicit high-contrast mid-tones `#2563eb`, `#16a34a`, `#d97706`, `#dc2626`, `#7c3aed`, `#0284c7`, `#64748b` with light fill-opacity `0.12`–`0.16`) so diagrams read cleanly on Studio Paper, Warm Parchment, Carbon OLED, Tokyo Night, and Gruvbox Dark.
4. **Subscripts inside `<svg>`:** NEVER use Unicode `₀`, `₁`, `₂`, `₃`, `ₓ`, `ᵧ`. Always use `<tspan dy="3" font-size="9">...</tspan><tspan dy="-3">...</tspan>` (e.g., `C<tspan dy="3" font-size="9">i+1</tspan><tspan dy="-3"></tspan>`).
5. **Plain-Text `.svg-caption`:** ZERO `$`, ZERO `\`, ZERO numeric `X/Y` (write `"one-half"`, `"four-bit"`, `"eight-bit"` in words), ZERO page/figure numbers.
6. **Void SVG Tags:** Use self-closing `<line .../>`, `<rect .../>`, `<circle .../>`, `<path .../>`, `<polygon .../>`, `<polyline .../>`; pair `<defs>`, `<marker>`, `<g>`, `<text>`, `<tspan>`.

---

### Diagram 1 (`#v8-sec-1`): Half Adder & Full Adder from 2 HAs + OR Gate
- **ViewBox:** `0 0 640 260`
- **Markers:** `v8-arr-b1` (blue `#2563eb`), `v8-arr-g1` (green `#16a34a`)
- **Visual Content:**
  - Left dashed box (`HA 1`): inputs `A_i`, `B_i` -> XOR gate (`P_i = A_i ^ B_i`) and AND gate (`G_i = A_i B_i`).
  - Middle dashed box (`HA 2`): inputs `P_i` and `C_i` -> XOR gate (`S_i = P_i ^ C_i`) and AND gate (`P_i C_i`).
  - Right OR gate: inputs `G_i` and `P_i C_i` -> output `C_{i+1}`.
  - Highlight the 2 internal HA blocks cleanly and label `S_i` and `C_{i+1}` with `<tspan>` subscripts.
- **Legend:** Blue = Propagate & Sum path (`P_i`, `S_i`); Green = Generate & Carry path (`G_i`, `C_{i+1}`); Dashed boxes = Two Half Adders.
- **Caption:** `A full adder built from two half adders and one OR gate, showing how intermediate propagate and generate signals split the sum and carry paths.`

### Diagram 2 (`#v8-sec-2`): RCA Parallel Pre-Logic vs. Sequential Carry-Chain Delay Timeline
- **ViewBox:** `0 0 640 280`
- **Markers:** `v8-arr-r2` (red `#dc2626` critical path), `v8-arr-b2` (blue `#2563eb` parallel pre-logic)
- **Visual Content:**
  - 4 vertical stage columns (`Stage 0`, `Stage 1`, `Stage 2`, `Stage 3`) aligned to a horizontal time axis (`t = 0` at top -> increasing downward, or left-to-right stage cascade with vertical time bars).
  - Recommended layout (cleanest to read): **Horizontal time ruler** `0` to `t_max` at bottom, with 4 horizontal swimlanes (`FA 0` .. `FA 3`):
    - **Parallel Pre-Logic Band (`t = 0` to `t_P`):** All 4 stages compute `P_i` and `G_i` **simultaneously** (4 stacked blue bars starting at `t = 0`!).
    - **Sequential Carry Staircase (red critical path):**
      - `FA 0`: `AND+OR` produces `C_1` at `t_P + t_stage`
      - `FA 1`: waits for `C_1`, produces `C_2` at `t_P + 2 t_stage`
      - `FA 2`: waits for `C_2`, produces `C_3` at `t_P + 3 t_stage`
      - `FA 3`: waits for `C_3`, produces `C_4` at `t_P + 4 t_stage` (and `S_3` via XOR at `t_P + 3 t_stage + t_XOR`).
  - Red dashed callout contrasting `Wrong: 4 * Full_FA_Delay` vs `Right: t_pre + 4 * t_carry_stage`.
- **Legend:** Blue = Simultaneous pre-logic (`P_i, G_i` across all bits); Red = Sequential carry ripple (`C_1` to `C_4`); Amber = Final sum XOR (`S_3`).
- **Caption:** `Timing diagram of a four-bit ripple-carry adder showing parallel pre-logic across all bit positions followed by the sequential carry ripple staircase.`

### Diagram 3 (`#v8-sec-3`): 4-Bit Carry-Lookahead Adder (CLA) $P_i / G_i$ Constant-Depth Tree
- **ViewBox:** `0 0 640 270`
- **Markers:** `v8-arr-p3` (purple `#7c3aed`), `v8-arr-g3` (green `#16a34a`)
- **Visual Content:**
  - Top row (Layer 1 — Parallel): 4 `P/G` cells (`i = 0..3`) taking `(A_i, B_i)` and outputting `P_i, G_i` in parallel (`1 XOR + 1 AND` depth).
  - Middle block (Layer 2 — CLA Generator): Wide rounded box `Carry-Lookahead Logic (2-Level AND-OR)` receiving `C_0` and all `(P_i, G_i)` simultaneously and emitting `C_1, C_2, C_3, C_4` in **constant 2 gate delays** (no waiting for `C_1` to compute `C_4`!).
  - Bottom row (Layer 3 — Parallel Sum XORs): 4 XOR gates computing `S_i = P_i ^ C_i` simultaneously.
- **Legend:** Purple = Parallel `P_i, G_i` generation; Green = Unrolled 2-level lookahead carries (`C_1` to `C_4`); Blue = Parallel final sum XORs.
- **Caption:** `Four-bit carry-lookahead adder architecture where unrolled two-level carry logic computes all carries simultaneously in constant gate depth.`

### Diagram 4 (`#v8-sec-6`): 4-Bit Binary Adder-Subtractor with Mode $M$ & Overflow Detector
- **ViewBox:** `0 0 640 280`
- **Markers:** `v8-arr-b4` (blue `#2563eb`), `v8-arr-r4` (red `#dc2626`)
- **Visual Content:**
  - Mode control wire `M` (`0 = Add, 1 = Sub`) running across the top/side into `C_0` of `FA 0` and into 4 input XOR gates (`B_3 ^ M` .. `B_0 ^ M`).
  - 4 `FA` boxes (`FA 3` on left to `FA 0` on right, matching standard MSB-left bit order!), carry arrows `C_1, C_2, C_3, C_4` flowing right-to-left (`FA 0 -> FA 1 -> FA 2 -> FA 3`).
  - **Overflow Detector:** Tap wires from `C_3` (entering `FA 3`) and `C_4` (exiting `FA 3`) into a red-accented XOR gate outputting `V = C_4 ^ C_3`.
- **Legend:** Blue = Adder-subtractor data and mode `M` lines; Green = Sum bits (`S_3` to `S_0`); Red = Overflow check (`V = C_4 XOR C_3`).
- **Caption:** `Four-bit two's-complement adder-subtractor using XOR gates controlled by mode M and an overflow XOR detector comparing the final two carries.`

### Diagram 5 (`#v8-sec-7`): Design by Contraction — $A - 4B - 1 = A + (4B)'$ (1 HA + 5 FAs)
- **ViewBox:** `0 0 640 275`
- **Markers:** `v8-arr-o5` (amber `#d97706`), `v8-arr-g5` (green `#16a34a`)
- **Visual Content:**
  - Show the algebraic contraction visually across 6 bit columns (`Bit 5` on left down to `Bit 0` on right):
    - `4B` in 6-bit unsigned = `(B_3, B_2, B_1, B_0, 0, 0)`.
    - Bitwise complement `(4B)'` = `(B_3', B_2', B_1', B_0', 1, 1)` with `C_0 = 0` (because `A - 4B - 1 = A + (4B)' + 0`, NO `+1`!).
    - Highlight **Bit 0 (`FA 0` with `y_0 = 1, C_0 = 0`)**: contracts to **Invert `A_0`** (`S_0 = A_0'`) and **Pass-through carry** (`C_1 = A_0`) — **0 adders needed**!
    - Highlight **Bit 1 (`FA 1` with `y_1 = 1, C_1 = A_0`)**: contracts to **1 Half Adder** (`S_1 = A_1 ^ 1 ^ A_0 = (A_1 ^ A_0)'`, wait — check exact contraction carefully in §7! Actually with `y_1 = 1, C_1 = A_0`: `S_1 = A_1 ^ 1 ^ A_0 = (A_1 ^ A_0)'` and `C_2 = A_1 + A_0` — OR wait: if `FA 0` feeds `C_1 = A_0`, how do you get **1 HA + 5 FAs**?).
  - **CRITICAL ARITHMETIC CHECK FOR WORKER ON T261 M2 Q3b (`A - 4B - 1`):**
    Let's trace the exact math!
    Suppose `A` is 6-bit (`A_5..A_0`) and `B` is 4-bit (`B_3..B_0`), so `4B` is 6-bit `(B_3, B_2, B_1, B_0, 0, 0)`:
    $$A - 4B - 1 = A + (2^6 - 1 - 4B) = A + \overline{(4B)}$$
    Because $C_0 = 0$, look at the 6 adder stages (`i = 0..5`):
    - Stage `0`: `A_0 + 1 + 0` -> `S_0 = A_0'`, `C_1 = A_0` (just 1 inverter, OR wait: if you keep `FA 0` vs `HA 0`? Let's check: `B` has 4 bits `B_3..B_0` at positions `2..5`, so `FA_2, FA_3, FA_4, FA_5` are 4 FAs; what about bits `0` and `1`? Wait: `A_0 + 1` has `C_0 = 0`, so `S_0 = A_0'` and `C_1 = A_0`; then `FA_1` adds `A_1 + 1 + C_1`! Wait: why did `SCOPE.md` say `1 HA + 5 FAs`? Let's check!).
    - **HOLD ON — CHECK BOTH INTERPRETATIONS!**
      If you write $A - 4B - 1$ using a **6-bit subtractor** ($A - (4B + 1)$) or **6-bit adder** ($A + (4B)'$):
      - With $A + (4B)'$: bit 0 adds $A_0 + 1 + 0$ (NO carry-in, that's a **Half Adder** if you don't simplify constants, OR just inverter + wire if you simplify constants!), and bits 1..5 have carry-in $C_1..C_5$, which are **5 Full Adders** (`FA_1..FA_5`)!
      - Wait: what if `A` is 6-bit (`A_5..A_0`) and `B` is 4-bit (`B_3..B_0`):
        - Uncontracted 6-bit adder with `C_0 = 0` = **1 HA (`bit 0`) + 5 FAs (`bits 1..5`)** before constant-gate reduction, OR if `bit 0` is reduced to inverter (`S_0 = A_0'`, `C_1 = A_0`) and `bit 1` uses `HA` / `OR` + `XNOR`, wait — let the Worker check the actual `coe202_exam2_bank.json` / `T261 Exam 2 KEY` / `00_MY_COE202_EXAM2_DIAGNOSIS_AND_WEAK_SPOTS.md` via Explorer 1's source research! Do NOT guess the T261 M2 Q3b bit widths (`6-bit` vs `7-bit` or why the key said `1 HA + 5 FAs`); design Diagram 5 to depict the exact contraction of `A + (4B)'` matching the verified T261 M2 Q3b key from Explorer 1's report!
- **Legend:** Amber = Shifted & inverted `4B` inputs; Green = Contracted stages; Blue = Propagating carry chain.
- **Caption:** `Design by contraction for A minus 4B minus 1 implemented as A plus the bitwise complement of 4B with carry-in zero.`

### Diagram 6 (`#v8-sec-8`): Universal Signed + Unsigned 8-Bit Comparator via 9-Bit Subtractor
- **ViewBox:** `0 0 640 265`
- **Markers:** `v8-arr-b6` (blue `#2563eb`), `v8-arr-g6` (green `#16a34a`), `v8-arr-p6` (purple `#7c3aed`)
- **Visual Content:**
  - Left inputs: 8-bit `A[7:0]`, 8-bit `B[7:0]`, and control `S` (`S=0` unsigned, `S=1` signed).
  - Top extension gates: two 2-input AND gates computing `A_8 = S AND A_7` and `B_8 = S AND B_7`.
  - Center block: **9-Bit Subtractor (`A[8:0] - B[8:0] = A[8:0] + B'[8:0] + 1`)** producing 9-bit difference `D[8:0]` and carry-out `C_9`.
  - Right output logic:
    - `A >= B` = `C_9` (or `A < B` = `C_9'` — verify exact sense against T261 M2 Q6 key!)
    - `A == B` = `NOR(D_8, D_7, ..., D_0)` (Zero flag `Z`)
    - `A > B` = `C_9 AND Z'` (or `D_8' AND Z'` — verify against T261 M2 Q6 key!).
  - Note: For a 9-bit subtractor computing `A_9 - B_9` where `A_9, B_9` are valid 9-bit signed representations of the 8-bit inputs (so `|A_9 - B_9| <= 255` fits in 9-bit signed `[-256, 255]` with **zero signed overflow possible**!), verify whether `C_9` or `D_8` is the sign/borrow bit — when `A_9, B_9` are 9-bit 2's complement numbers in `[-128, 127]` (`S=1`) or `[0, 255]` (`S=0`), wait:
    - If `S=0`: `A_8=0, B_8=0`, so `A_9 >= B_9` iff `C_9 = 1` (and `D_8 = 1` iff `A < B` since `0 - 0 - borrow = 1`!).
    - If `S=1`: `A_8 = A_7, B_8 = B_7` (sign-extended to 9 bits, range `[-128, 127]`). Since `A_9 - B_9 in [-255, 255]` NEVER overflows 9-bit signed `[-256, 255]`, `D_8` is ALWAYS the true mathematical sign of `A - B` (`D_8 = 1` iff `A < B`, `D_8 = 0` iff `A >= B`)! Notice **`C_9` is NOT `A >= B` for signed numbers** (e.g., `A = -1 (111111111)`, `B = +1 (000000001)` -> `A - B = -2`: `111111111 + 111111110 + 1 = (1) 111111110`, so `C_9 = 1` even though `A < B`, while `D_8 = 1` correctly indicates `A < B`!).
    - **WHAT A CRITICAL CATCH!** Look at both cases:
      - `S=0`: `D_8 = 1` iff `A < B` (`A_8=0, B_8=0`, `A - B < 0` borrows into bit 8 -> `D_8 = 1`; `A >= B` -> no borrow -> `D_8 = 0`)!
      - `S=1`: `D_8 = 1` iff `A < B` (no 9-bit overflow possible, so `D_8` = exact sign bit of `A - B`)!
      - **Therefore `D_8` (the 9th difference bit, NOT `C_9`!) works identically for BOTH `S=0` (unsigned) AND `S=1` (signed)!**
      - Specifically: `A < B` = `D_8`, `A >= B` = `D_8'`, `A == B` = `Z = NOR(D_8..D_0)`, `A > B` = `D_8' AND Z'`.
      - Worker MUST verify this against T261 M2 Q6 in `coe202_exam2_bank.json` / `T261 Exam 2 KEY`!
- **Legend:** Purple = Mode-gated sign-extension (`S AND A_7`, `S AND B_7`); Blue = 9-bit subtractor (`A - B`); Green = Unified sign `D_8` and zero `Z` outputs.
- **Caption:** `Universal eight-bit comparator built from a nine-bit subtractor whose ninth difference bit indicates A less than B for both unsigned and signed inputs.`

---

## 5. Complete `verify_lesson.py` & KaTeX Compliance Checklist

Every item below is directly enforced by `playground/scripts/verify_lesson.py` (lines 33–344) and `playground/scripts/verify_portal.py`:

| # | Rule | Exact Threshold / Pattern | Failure Mode if Violated |
|---|---|---|---|
| 1 | Outer `<section>` prefix & suffix | Starts with `<section class="topic-page-unit topic-page" id="page-v8" style="display: none;">` and ends with `</section>` | `verify_lesson.py` & `assemble_portal.py` fail |
| 2 | Top video block | Contains `id="v8-video"` and `class="section-card lesson-video-block"` | `verify_lesson.py` fails |
| 3 | Balanced HTML tags | All non-void tags closed in LIFO order; `<tspan>` paired; SVG primitives (`line`, `rect`, `circle`, `path`, `polygon`, `polyline`, `ellipse`) self-closed `/>` | `TagBalanceChecker` fails |
| 4 | `.lesson` class | Every `.body-text` -> `class="body-text lesson"`; every `.prior-knowledge-box` -> `class="prior-knowledge-box lesson"` | `verify_lesson.py:178-183` fails |
| 5 | Zero legacy classes | Banned: `worked-example-card`, `example-meta`, `problem-statement`, `final-ans-box`, `solution-steps`, `solution-step`, `verify-box`, `quick-check-card`, `quick-check-q`, `quick-check-opts` | `verify_lesson.py:185-192` fails |
| 6 | `.example` blocks | Count `>= 6` (target 10–13: 1 per §1–§8 + 4–5 in `#v8-examples`). Must contain `class="block-title"`, `class="problem"`, `class="step"`, `class="answer"`. Zero `<p><strong>Example` | `verify_lesson.py:194-203` fails |
| 7 | `.why` blocks | Count `>= 3` (target 5–6). Standalone `<div class="why">` with `<div class="block-title">`. Zero `<p><strong>Why It Works` | `verify_lesson.py:205-212` fails |
| 8 | `.formula-box` blocks | Count `>= 2` (target 8–10). Must use `<div class="block-title">`, NEVER `<h4>`. Any `Theorem X.Y` mentioned in prose must appear in a `.formula-box` `.block-title` | `verify_lesson.py:214-232` fails |
| 9 | `.quick-check` blocks | Count `>= 2` (target 4–6). Each has `<div class="block-title">`, 1 `<div class="options">` with **4 direct child `<div>`s** (`(A)`..`(D)`), `<details class="quick-check-details">`, and `.quick-check-ans` starting with `<p><strong>Answer: (X)...` | `verify_lesson.py:234-248` & auto-grader fail |
| 10 | `.svg-figure-card` count & rules | Count **`3..6`** (use **6**, never 7!). Every `<marker id="...">` starts with `v8-`, unique across file, `url(#v8-...)` resolves. Has `.svg-legend` and plain-text `<p class="svg-caption">` (no `$`, `\`, `\d+/\d+`, or page/fig numbers) | `verify_lesson.py:250-272` fails |
| 11 | KaTeX integrity | Balanced `$` / `$$` / `{}`. Zero `\x08`, `\x0c`, `\x0d`, `\t` (NO literal TABs inside `$`/`$$`!). Zero `rac{` or `ight)`. Inline `$...$` MUST be **`<= 38` chars** and have **NO `\frac`, `\dfrac`, `\sqrt`**. No `\qquad` or `\text{or}/\text{and}` joining equations inside non-`aligned/cases/matrix` `$$...$$` | `verify_lesson.py:274-306` fails |
| 12 | Zero raw Unicode math | Outside `<svg>`, zero `∇ ∂ ∫ ∬ ∭ √ ≈ ≠ ≤ ≥ ± × ⟨ ⟩ ₓ ᵧ ₀ ₁ ₂ ₃`. Inside `<svg>`, use `<tspan dy="3" font-size="9">...</tspan><tspan dy="-3"></tspan>` instead of Unicode subscripts | `verify_lesson.py:307-311` fails |
| 13 | Paragraph sentence cap | Every `<p>` inside `.lesson` (except `.svg-caption`) has **`<= 4` sentences** (target 1–3). Avoid `Sec.`, `Ch.`, `No.` with space+dot unless in `[e.g, i.e, cf, Dr, Ex, Fig, p, pp, vs]` | `verify_lesson.py:313-326` fails |
| 14 | Citations & source tags | `>= 3` `<span class="source-tag">` tags. Zero `Textbook p`, `p. N`, `pp. N`, `page N`, `Ex. N`, `Exercise N`, `Fig. X.Y`, `Figure X.Y`, `Notes p. N` outside `<span class="source-tag">` | `verify_lesson.py:328-337` fails |
| 15 | Teleport anchors | Every `teleportTo('id')` matches an `id="id"` in `page_v8.html` | `verify_lesson.py:339-342` fails |

---

## 6. Isolated `%TEMP%` Playwright Verification Recipe (Zero Edits to `coe202_repo`)

**Environment Findings (Verified):**
- `Python 3.11.9` + `playwright` (`C:\Users\acer\AppData\Local\hermes\hermes-agent\venv\Lib\site-packages\playwright`) are installed.
- **Important Browser Channel Note:** Default `p.chromium.launch()` fails because `ms-playwright` lacks `chromium_headless_shell-1255`; however, **`channel='chrome'`** (`158.0.8127.37`) and **`channel='msedge'`** (`158.0.4370.45`) both launch cleanly in headless mode!
- Do **not** run `playground/scripts/cdp_screenshot_audit.js` or touch `coe202_repo/index.html` during M3b.

### Recipe for Worker / Reviewer
1. Create a temporary directory inside `%TEMP%` (or `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\v8_verify_<id>`), e.g., `$tmp = Join-Path $env:TEMP "coe202_v8_verify"`.
2. Copy `coe202_repo\index.html`, `coe202_repo\course_bank.js`, and `coe202_repo\js\interactive_widgets.js` into `$tmp` (preserving `js/interactive_widgets.js` relative path).
3. Splice the authored `sections/v8/page_v8.html` into `$tmp\index.html` by replacing the `<section class="topic-page-unit topic-page" id="page-v8" ...>...</section>` block via UTF-8 Python file I/O (or running a copy of `assemble_portal.py` against `$tmp`).
4. Serve `$tmp` over `http://127.0.0.1:<free_port>` using Python `http.server` in a background thread inside the Playwright script (so `defer` scripts, KaTeX CDN, and local `js/interactive_widgets.js` load cleanly with zero `file://` CORS quirks) and open `?topic=v8`.
5. Run automated Playwright assertions (`sync_playwright().chromium.launch(channel='chrome', headless=True)` with `channel='msedge'` fallback):
   - **Zero Errors:** `console` errors == 0, `pageerror` == 0, `requestfailed` for local assets == 0.
   - **Visibility & Layout:** `#page-v8` is `display: block`, `.lesson-video-block#v8-video` renders, `.lesson-footer-nav` and `.teleport-chip-practice` injected.
   - **KaTeX Rendering:** Wait for `.katex` inside `#page-v8`; assert `.katex` count > 0, `.katex-error` count == 0, and no raw `$$` or `$` math delimiters remain visible in rendered `.body-text.lesson` textNodes (excluding `<script>`/`<style>`/`annotation`).
   - **SVG Integrity:** Assert 6 `.svg-figure-card svg` elements inside `#page-v8`, each `getBoundingClientRect().width > 200 && height > 100`, all `marker-end="url(#...)"` resolve to `#v8-*` markers in DOM.
   - **Interactive Widget (`arithmetic-rca-sim`):**
     - Assert `#page-v8 [data-widget="arithmetic-rca-sim"][data-mounted="1"]` exists.
     - Click `[data-ar-pre="ovf"]` -> assert `OVERFLOW!` and `V = C4 ^ C3 = 0 ^ 1 = 1` appear.
     - Click `[data-ar-w="8"]` -> assert 8 `FA` columns (`FA7..FA0`) and `t(C8)=` delay readout update.
     - Click `[data-ar-pre="borrow"]` -> assert `Borrow: A<B` appears.
   - **Quick Checks & Teleport & Scroll Progress:**
     - Click option `(B)` (or any wrong option) on first `.quick-check` -> assert `.qc-status-row` renders and `<details>` opens; click `.qc-reset-btn` to restore.
     - Verify every `.teleport-chip[onclick*="teleportTo"]` target exists in `#page-v8`.
     - Scroll to `0` -> `#scrollProgressBar` width is `0px` (`0%`); scroll to bottom -> `#scrollProgressBar` width `>= 99%` of viewport width.
   - **Responsive & 5-Theme Parity Check:**
     - Test desktop (`1280x900`) and mobile (`390x844`) across all 5 themes (`light`, `sepia`, `dark`, `tokyo-night`, `gruvbox-dark`): assert `document.documentElement.scrollWidth <= window.innerWidth` (`0px` horizontal overflow!).
6. Delete `$tmp` after verification passes.
