# Handoff Report: `explorer_v5_1` — COE 202 Portal Scaffold, `kmap-solver` Widget Contract & Validation Rules for Chapter `v5`

**Core Finding:** `sections/v5/page_v5.html` is currently a 101-line starter stub (`display: none`, 4 L12–L15 lecture videos wired cleanly) whose `.lesson-footer-nav` and `.teleport-chip-practice` are injected dynamically by `enhanceLessonInteractivity()` in `index.html`. The M1-completed `kmap-solver` widget (`js/interactive_widgets.js:906–1203`) implements an exact Quine-McCluskey + Petrick solver supporting 2/3/4 variables, SOP (`1`s), POS (`0`s), don't-cares (`X`), and PI/EPI highlighting via `<div class="coe-widget-card" data-widget="kmap-solver" data-title="..."></div>`, while `verify_lesson.py` enforces 14 strict Fix 1+2 HTML, KaTeX, SVG (`3–6` diagrams with `v5-` markers), paragraph, citation, and teleport checks.

---

## 1. Observation

### 1.1 Exact Verbatim Scaffold of `sections/v5/page_v5.html` & `course_config.json`
- **Root wrapper** (`coe202_repo/sections/v5/page_v5.html:1,101`, `playground/scripts/assemble_portal.py:43-45`, `playground/scripts/verify_lesson.py:161-165`):
  - Must start verbatim with:
    ```html
    <section class="topic-page-unit topic-page" id="page-v5" style="display: none;">
    ```
  - Must end verbatim with `</section>` (only `v1` uses `display: block;`; `v2..v13` must use `display: none;`).
- **Page header** (`coe202_repo/sections/v5/page_v5.html:2-17`):
  ```html
      <header class="page-header">
          <div class="page-meta-badge">CONCEPT MASTERCLASS &bull; SECTION Ch05</div>
          <h1 class="page-title">Ch5. Karnaugh Maps &amp; Don&#x27;t-Care Simplification</h1>
          <p class="page-desc">Week 5 — 2/3/4-Variable K-Maps, Prime &amp; Essential Prime Implicants, POS &amp; Don&#x27;t-Care Conditions</p>
          <div class="teleport-strip">
              <span class="teleport-label">Jump to section:</span>
              <div class="teleport-chips">
                  <button class="teleport-chip" onclick="teleportTo('v5-video')">Lecture Video</button>
                  <button class="teleport-chip" onclick="teleportTo('v5-sec-1')">&sect;1 Core Concept</button>
                  <button class="teleport-chip" onclick="teleportTo('v5-formulas')">Master Formulas</button>
                  <button class="teleport-chip" onclick="teleportTo('v5-traps')">Exam Traps</button>
                  <button class="teleport-chip" onclick="teleportTo('v5-examples')">Worked Examples</button>
                  <button class="teleport-chip" onclick="teleportTo('v5-summary')">5 Exam Takeaways</button>
              </div>
          </div>
      </header>
  ```
- **Lecture video block** (`coe202_repo/sections/v5/page_v5.html:21-38`, identical to `coe202_repo/sections/v5/video_block.html:1-19`, sourced from `coe202_repo/course_config.json:170-210`):
  - Container: `<div class="section-card lesson-video-block" id="v5-video">`
  - Four video tabs (`v5-vtab-0`..`v5-vtab-3`, meta panes `v5-vm-0`..`v5-vm-3`):

  | Tab ID | YouTube ID | Title | Duration | Meta Summary |
  |---|---|---|---|---|
  | `v5-vtab-0` | `cz4dYAa6yB4` | `L12: K-Map Simplification Pt.1 — 2/3/4-Var` | `24:12` | Gray-code K-map structure and power-of-two grouping for 2, 3, and 4 variables. |
  | `v5-vtab-1` | `qqYExtmBESc` | `L13: K-Map Simplification Pt.2 — PI & EPI` | *(empty)* | Identifying Prime Implicants (PIs), Essential Prime Implicants (EPIs), and minimal covers. |
  | `v5-vtab-2` | `W9sDbygk0To` | `L14: K-Map Pt.3 — 4-Var & POS Simplification` | *(empty)* | Grouping 0s to derive minimal Product-of-Sums (POS) expressions from K-maps. |
  | `v5-vtab-3` | `WBo90hmwRSY` | `L15: Don't-Care Conditions & K-Map Minimization` | `45:40` | Leveraging don't-care (X) conditions without forming redundant pure-X groups. |

  - Verbatim `.lesson-video-block` HTML (`sections/v5/video_block.html:1-19`) must be preserved intact at the top of `<div class="page-stream">`.
- **Footer navigation & Practice chip** (`coe202_repo/index.html:6230-6244, 7461-7464, 7610-7671`):
  - `page_v5.html` does **not** contain a static `.lesson-footer-nav` or `.teleport-chip-practice`.
  - `enhanceLessonInteractivity()` runs on `DOMContentLoaded` (`index.html:7714`), checks `if (stream && !stream.querySelector('.lesson-footer-nav'))`, and dynamically appends:
    - Teleport chip: `Practice Ch05 (N Qs) →` (`practiceSectionInBank('Ch05')`)
    - `<nav class="lesson-footer-nav" aria-label="Lesson Navigation">` with:
      - Prev button: `← 4. Ch4 Timing & Other Gates` (`switchTopic('v4')`)
      - Center button: `Practice Ch05 in Exam Bank (N Qs)` (`practiceSectionInBank('Ch05')`)
      - Next button: `6. Ch6 Verilog Pt.1 →` (`switchTopic('v6')`)

---

### 1.2 Exact `kmap-solver` Widget Contract (`js/interactive_widgets.js`)
- **Required HTML placeholder** (`coe202_repo/js/interactive_widgets.js:2342-2386`, `sub_orch_m2/SCOPE.md:5,32`, `coe202_repo/index.html:1930-1967`):
  ```html
  <div class="coe-widget-card" data-widget="kmap-solver" data-title="Interactive 2/3/4-Variable Karnaugh Map &amp; PI/EPI Solver"></div>
  ```
  - Pure declarative HTML — **no `<script>` tags** inside `page_v5.html`.
- **Auto-mounting lifecycle** (`coe202_repo/index.html:60, 6420-6422, 7715-7717`; `js/interactive_widgets.js:2358-2414`):
  - `index.html` loads `<script src="js/interactive_widgets.js" defer></script>`.
  - `COE202Widgets.mountAll()` runs on `DOMContentLoaded`, and `switchTopic('v5')` also calls `COE202Widgets.mountInContainer(curNote)`. Both skip elements with `data-mounted="1"`.
- **Accepted `data-*` attributes** (`js/interactive_widgets.js:58-66, 1061-1068, 2376`):
  - `data-widget="kmap-solver"` (required, exact registry key at line `2347`).
  - `data-title="..."` (optional; defaults to `'2/3/4-Variable Karnaugh Map & Quine-McCluskey Solver'` at line `1068`).
  - **Important caveat:** `mountKMapSolver` does **not** read `data-vars`, `data-mode`, or `data-cells` — it always initializes to `nVars: 4`, `mode: 'SOP'`, `cells: [1, 0, 1, 0, 1, 1, 1, 0, 'X', 0, 1, 'X', 0, 1, 1, 0]`, `hlPi: -1`.
- **Implemented capabilities & defaults** (`js/interactive_widgets.js:906-1203`):
  1. **Variable counts (`data-km-vars`)**: `2-Var` (`A\B`, cells `[0,1,1,'X']`), `3-Var` (`A\BC`, cells `[0,1,1,0,1,0,1,'X']`), `4-Var` (`AB\CD`, default `[1,0,1,0,1,1,1,0,'X',0,1,'X',0,1,1,0]`). Uses Gray-code axis ordering `gray2 = [0, 1, 3, 2]` (`00, 01, 11, 10`).
  2. **Mode toggle (`data-km-mode`)**: `SOP (1s)` and `POS (0s)`. Both `Minimal SOP` and `Minimal POS` outputs render side-by-side at all times (`lines 1138-1141`), while the active mode controls which PI/EPI pills are listed and highlighted.
  3. **Presets (`data-km-pre`)**:
     - `Clear`: all `0`s
     - `4-Var Non-EPI + DC`: `[1,1,0,0,0,1,1,0,'X',0,1,1,1,0,0,'X']` (demonstrates non-EPI cyclic selection + don't-cares)
     - `XOR Checkerboard`: `popcount(i) % 2` (all minterms isolated — no size-2+ groups)
     - `4 Corners Wrap`: 4-var `m0, m2, m8, m10 = 1` (yields $B'D'$)
  4. **Cell cycling (`data-km-cell`)**: Clicking any cell cycles `0 -> 1 -> X -> 0` and displays minterm index `i` in `.k-idx`.
  5. **Exact Quine-McCluskey + Petrick's Method (`solveKMapExact`, lines `906-1042`)**:
     - Strictly discards pure-`X` prime implicants (`pi.covers.some(m => targetSet.has(m))`).
     - Marks `[EPI]` strictly by checking target cells (`1`s for SOP, `0`s for POS) — **never** `X` cells.
     - Solves remaining uncovered targets via Petrick's Method, minimizing term count then literal count (`[Sel]` vs `[PI]`).
     - Clicking any PI/EPI pill (`data-km-pi`) toggles `.is-hl` outline on all cells covered by that implicant (including wrap-around groups).
  6. **Theme & mobile CSS (`js/interactive_widgets.js:25-54`, `index.html:1924-2050`)**: Uses portal CSS vars (`--bg-card`, `--bg-subtle`, `--accent`, `--accent-primary`, `--accent-fg`, `--status-ok`, `--status-err`), wraps the K-map table in `.coe-w-scroll` (`overflow-x: auto`), and shrinks cells to `42x38px` under `@media (max-width: 560px)`.

---

### 1.3 Exhaustive Rules Checklist (`verify_lesson.py`, `01_LESSON_WRITER_PROMPT.md`, `LESSONS_LEARNED_AND_PITFALLS.md`, `index.html`)

| Category | Exact Rule & Enforcement Source |
|---|---|
| **1. Outer Wrapper** | Must start with `<section class="topic-page-unit topic-page" id="page-v5" style="display: none;">` and end with `</section>` (`verify_lesson.py:161-165`). |
| **2. Video Block** | Top `<div class="section-card lesson-video-block" id="v5-video">` required (`verify_lesson.py:167-169`). Preserve `sections/v5/video_block.html` verbatim. |
| **3. Balanced HTML** | Zero unclosed or mismatched non-void HTML tags (`verify_lesson.py:41-70, 171-176`). |
| **4. Mandatory `.lesson` Class** | **Every** `.body-text` must include `lesson` (`class="body-text lesson"`), and **every** `.prior-knowledge-box` must include `lesson` (`class="prior-knowledge-box lesson"`) (`verify_lesson.py:178-183`). |
| **5. Prohibited Legacy Classes & Inline Margins** | Zero occurrences of `worked-example-card`, `example-meta`, `problem-statement`, `final-ans-box`, `solution-steps`, `solution-step`, `verify-box`, `quick-check-card`, `quick-check-q`, `quick-check-opts` (`verify_lesson.py:185-192`). Zero inline spacing styles (`style="margin-top:..."`) per Fix 1+2 (`LESSONS_LEARNED_AND_PITFALLS.md:23`). |
| **6. `.example` Blocks** | Minimum **6** `<div class="example">` blocks (`--min-examples 6`, `verify_lesson.py:152, 194-196`). Each MUST contain `class="block-title"`, `class="problem"`, at least one `class="step"`, and `class="answer"` (`verify_lesson.py:197-200`). Zero paragraph-style `<p><strong>Example` or `<p><strong>Tiny Example` (`verify_lesson.py:202-203`). |
| **7. `.why` Blocks** | Minimum **3** standalone `<div class="why">` blocks (`--min-whys 3`, `verify_lesson.py:153, 205-207`), each with `<div class="block-title">` (`lines 208-210`). Zero `<p><strong>Why It Works` (`lines 211-212`). |
| **8. `.formula-box` & Named Theorems** | Minimum **2** `<div class="formula-box">` blocks (`lines 214-216`), each with `<div class="block-title">` and **NO `<h4>`** (`lines 217-221`). Any `Theorem X.Y` mentioned outside SVG must have a matching `<div class="formula-box"><div class="block-title">Theorem X.Y: ...` (`lines 223-232`). |
| **9. `.quick-check` Blocks** | Minimum **2** `<div class="quick-check">` blocks (`lines 234-236`), each with `<div class="block-title">`, **exactly 1** `<div class="options">` containing **exactly 4** direct child tags (`<div>(A) ...</div>`..`<div>(D) ...</div>`) for the 2×2 grid, and `<details class="quick-check-details">` (`lines 237-248`). `.quick-check-ans` MUST start with `<strong>Answer: (X)...` (`01_LESSON_WRITER_PROMPT.md:90`) so `enhanceLessonInteractivity()` (`index.html:7588-7596`) auto-grades choices `(A)`–`(D)`. |
| **10. Inline SVGs (`3–6`)** | Exactly **3 to 6** `<div class="svg-figure-card">` blocks (`lines 250-252`). Every `<marker id="...">` must start with `v5-` and be unique (`lines 255-259`), and all `marker-end/start/mid="url(#...)"` refs must resolve (`verify_portal.py:109-112`). Must contain `.svg-legend` (`lines 269-270`) and `<p class="svg-caption">` (`lines 260-262`). `.svg-caption` MUST be **100% plain text**: zero `$`, zero `\`, zero numeric fractions like `2/3` (`lines 263-268`), and zero page/figure numbers (`01_LESSON_WRITER_PROMPT.md:25,105`). Use `fill="currentColor"` for neutral text and `<tspan dy="3" font-size="9">...</tspan>` instead of Unicode `ₓ`/`ᵧ` (`LESSONS_LEARNED_AND_PITFALLS.md:19-20`). |
| **11. KaTeX Integrity & Guardrails** | Balanced `$$`, `$`, and `{}` outside SVGs (`verify_lesson.py:274-286`). Zero control chars `\x08`, `\x0c`, `\x0d`, `\t` (`lines 279-281, 295-297`) — always write HTML directly via `write_file`, never Python non-raw string literals. Zero unslashed `rac{` or `ight)`/`ight]`/`ight|` (`lines 282-283, 298-299`). Inside inline `$...$`: NO `\frac`/`\dfrac`, NO `\sqrt`, and **length `<= 38` chars** (`lines 300-305`) — move anything longer or fractional to `$$...$$`. Outside `aligned`/`cases`/`vmatrix`/`bmatrix`/`pmatrix`, NO `\qquad` and NO `\text{or ...}` / `\text{and ...}` inside a single `$$...$$` (stack separate equations into separate `$$...$$` blocks, `lines 287-289`). Zero raw Unicode math symbols (`∇ ∂ ∫ ∬ ∭ √ ≈ ≠ ≤ ≥ ± × ⟨ ⟩ ₓ ᵧ ₀ ₁ ₂ ₃`) outside `<svg>` (`lines 33-37, 307-311`). Never use bare currency `$` in prose. |
| **12. Paragraph Length** | Every `<p>` inside `.lesson` (excluding `.svg-caption`) MUST have **<= 4 sentences** (`verify_lesson.py:313-326`; `01_LESSON_WRITER_PROMPT.md:93` recommends `<= 3`). |
| **13. Citations & Source Tags** | At least **3** `<span class="source-tag">...</span>` tags (`verify_lesson.py:328-330`). Outside `<span class="source-tag">` and `<svg>`, ZERO matches for `\bTextbook p`, `\bpp?\.\s*\d+`, `\bpages?\s+\d+`, `\bEx\.\s*\d+`, `\bExercise\s+\d+`, `\bFig(?:ure)?\s+\d+\.\d+`, `\bNotes\s+p\.\s*\d+` (`verify_lesson.py:332-337`). |
| **14. Teleport Links** | Every `teleportTo('<id>')` MUST match an existing `id="<id>"` element in `page_v5.html` (`verify_lesson.py:339-342`). |
| **15. CSS/Layout Details** | `.trap-compare-grid` wraps `.trap-wrong` (with `<span class="trap-col-label">Wrong</span>`) and `.trap-right` (`<span class="trap-col-label">Right</span>`) (`index.html:4256-4290`, `section_lesson.example.html:613-640`). `.exam-five-box` wraps `<ol class="exam-five-list">` (`index.html:4292-4303`). `.note-diff-line` uses `<strong>Note (Instructor Notes vs. Book):</strong> ... <span class="source-tag">...</span>` (`index.html:4154-4170`). |

---

## 2. Logic Chain

1. Reading `sections/v5/page_v5.html` and `sections/v5/video_block.html` together with `course_config.json` proves the `v5` header, 4-video L12–L15 block, and `display: none` wrapper are already aligned with `assemble_portal.py` and `verify_portal.py`.
2. Tracing `enhanceLessonInteractivity()` (`index.html:7610-7671`) proves `.lesson-footer-nav` and `.teleport-chip-practice` are created dynamically from `SHORT_TITLES` and `TOPIC_TO_SECTION`, so `page_v5.html` must omit them statically.
3. Reading `mountKMapSolver` (`js/interactive_widgets.js:906-1203`) proves the widget takes only `data-widget="kmap-solver"` and `data-title="..."`, defaults to a 4-var SOP+POS map with don't-cares, and includes `4-Var Non-EPI + DC`, `XOR Checkerboard`, and `4 Corners Wrap` presets—meaning lesson text should guide the student to test those exact interactive modes rather than assuming custom `data-cells` attributes.
4. Inspecting all 376 lines of `verify_lesson.py` reveals mechanical traps that fail builds immediately if overlooked (e.g., inline `$...$` > 38 chars, `\frac` inside `$...$` instead of `$$...$$`, `\text{and ...}` or `\qquad` inside single `$$...$$`, raw Unicode `×` or `₂` in prose/tables, numeric `2/3` in `.svg-caption`, `> 4` sentences in `<p>`, or missing `lesson` on `.body-text`/`.prior-knowledge-box`).

---

## 3. Caveats

- `coe202_repo/sections/v1/page_v1.html` and `page_v2.html` are still starter stubs (M2 chapters are running in parallel), so `playground/templates/section_lesson.example.html` was used as the gold-standard structural exemplar for populated blocks.
- Source content PDFs (`05-Karnaugh Maps.pdf`, `261-COE202_Guide.pdf`, past exam files) were outside `explorer_v5_1`'s scope (covered by the parallel content/source explorer). All section-specific examples, theorem citations, and page numbers in the final `page_v5.html` must come exclusively from those verified local sources.
- `verify_lesson.py` was inspected statically by line-by-line review; it has not yet been run on a drafted `page_v5.html`.

---

## 4. Conclusion — Recommended Blueprint for `sections/v5/page_v5.html`

### 4.1 Section-by-Section Architecture
1. **Header (`<header class="page-header">`)**: Preserve `.page-meta-badge`, `h1.page-title`, clean `.page-desc`, and `.teleport-strip` chips matching every section ID (`v5-video`, `v5-sec-1`..`v5-sec-5`, `v5-lab`, `v5-formulas`, `v5-traps`, `v5-examples`, `v5-summary`).
2. **`#v5-video`**: Paste `sections/v5/video_block.html` verbatim.
3. **Prior Knowledge (`<div class="prior-knowledge-box lesson">`)**: Connect Ch2 Boolean algebra ($XY + XY' = X$ adjacency law) and Ch3 canonical minterms/maxterms ($\Sigma m$, $\Pi M$) to geometric cell adjacency in K-maps.
4. **Core Concept Cards** (each `.section-card.concept-card` with `<div class="body-text lesson">`, following `Intuition -> optional .note-diff-line -> SVG (if applicable) -> .formula-box -> tiny .example -> .why -> .quick-check`):
   - **`#v5-sec-1` — Gray-Code K-Map Layout & Wrap-Around Adjacency (2, 3, 4 Variables)**: Cell indexing ($m_0..m_{15}$), `00, 01, 11, 10` Gray ordering, why opposite edges and all 4 corners are adjacent. **SVG #1** (`v5-` markers): 4-variable K-map cell index map + wrap-around toroidal adjacency arrows. Tiny `.example` + `.why` (why Gray order guarantees 1-bit Hamming distance) + Quick Check 1.
   - **`#v5-sec-2` — Power-of-Two Grouping & Reading Minimal Product Terms**: Valid group sizes $2^k \in \{1, 2, 4, 8, 16\}$; why a $2^k$-cell rectangle eliminates $k$ variables and leaves $n - k$ literals; SOP minimization rules (largest groups first, fewest groups, overlap allowed when needed to grow a group). **SVG #2**: Visual $2^k$ grouping sizes (pair, quad, octet, 4-corner quad) showing eliminated vs. surviving literals. Tiny `.example` + `.why` (why non-power-of-two like 3 or 6 fails $XY+XY'=X$).
   - **`#v5-sec-3` — Implicants, Prime Implicants (PIs), Essential PIs (EPIs) & Cyclic Maps**: Exact definitions in `.formula-box`; two-pass algorithm (find ALL PIs -> mark EPIs covering a unique `1` -> cover remaining `1`s minimally / cyclic non-EPI ties). **SVG #3**: Non-EPI vs EPI decision diagram / K-map illustrating a single cell covered by only 1 PI vs multiple PIs. Tiny `.example` + Quick Check 2.
   - **`#v5-sec-4` — Minimal Product-of-Sums (POS) via Grouping 0s**: Dual workflow (group `0`s as maxterm clusters or solve SOP for $F'$ then apply DeMorgan). **SVG #4**: Side-by-side 1-grouping (SOP) vs 0-grouping (POS) on the same K-map showing why SOP and POS can have different gate/literal counts. Tiny `.example` + `.why` (duality of grouping `0`s vs `F'$).
   - **`#v5-sec-5` — Don't-Care ($X$) Conditions & Invalid Input States**: Meaning of $d(m_i)$ / $X$ (e.g., BCD `10–15`); three golden rules ($X$ may join `1`s or `0`s to enlarge groups; **never** form a pure-$X$ group; **never** let an $X$ cell force an EPI). **SVG #5**: Valid vs invalid don't-care grouping (showing redundant pure-$X$ group error vs valid enlargement). Tiny `.example` + Quick Check 3.
5. **`#v5-lab` — Interactive K-Map Lab (`kmap-solver`)**:
   - Dedicated `.section-card.concept-card` with `<div class="body-text lesson">`, concise guided experiments pointing to the widget's real controls (`4-Var Non-EPI + DC`, `XOR Checkerboard`, `4 Corners Wrap`, `SOP (1s)` vs `POS (0s)`, clicking PI/EPI pills), and:
     ```html
     <div class="coe-widget-card" data-widget="kmap-solver" data-title="Interactive 2/3/4-Variable Karnaugh Map &amp; PI/EPI Solver"></div>
     ```
6. **`#v5-formulas` — Master Formulas**: Complete `.formula-box` cards for Group-Size Literal Elimination ($n - k$ literals for $2^k$ cells), PI/EPI Selection Rules, SOP-vs-POS 0-Grouping Rule, and Don't-Care Rules (zero `<h4>`, stacked `$$...$$`).
7. **`#v5-traps` — Exam Traps (5 `.trap-compare-grid` comparisons)**:
   - Trap 1: Non-Gray column/row ordering (`00, 01, 10, 11` instead of `00, 01, 11, 10`).
   - Trap 2: Grouping 3, 6, or diagonal cells instead of powers of 2 ($1, 2, 4, 8, 16$).
   - Trap 3: Including a redundant non-EPI group already covered by EPIs, or missing wrap-around corners (`B'D'`).
   - Trap 4: Treating don't-care `X` cells as mandatory `1`s (forming pure-`X` groups or counting `X` to declare an EPI).
   - Trap 5: In POS from `0`-groups, forgetting to invert literal polarity ($A=1 \to A'$, $A=0 \to A$ inside sum terms) or forgetting DeMorgan when converting $F'$ SOP to $F$ POS.
8. **`#v5-examples` — Worked Examples**: 4–5 graduated `.example` blocks (3-var SOP, 4-var wrap-around + PI/EPI counting, 4-var POS minimal cover, 4-var with don't-cares / exam-level problem, non-EPI cyclic map), using verified COE 202 lecture/exam problems with `<span class="source-tag">...</span>`. Combined with tiny concept examples, total `.example` count >= 6.
9. **`#v5-summary` — One-Screen Summary**: `<div class="section-card exam-five-box" id="v5-summary">` with `<ol class="exam-five-list">` containing 5 crisp exam takeaways.

---

## 5. Verification Method

1. **Static Mechanical Audit (Mandatory)**:
   ```powershell
   python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py v5 C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v5\page_v5.html none
   ```
   Must exit `0` and print `LESSON AUDIT PASSED for v5`.
2. **SVG Count & Marker Check**: Confirm `3 <= count(.svg-figure-card) <= 6`, every `<marker id="...">` starts with `v5-`, all `url(#v5-...)` resolve, and all `.svg-caption` texts contain zero `$`, `\`, or `2/3`-style fractions.
3. **Isolated Browser / Playwright Probe** (writing temporary test harness under `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\`, never modifying `coe202_repo/index.html` permanently unless assembling):
   - Splice `sections/v5/page_v5.html` into a temporary copy of `index.html` via `assemble_portal.py` and run `verify_portal.py --portal <temp_index.html> --skip-lesson-content` (or check `v5` directly).
   - Open `<temp_index.html>?topic=v5` in headless Chromium/Playwright at **Desktop (`1280x900`)** and **Mobile (`390x844`)** across `light` and `tokyo-night` themes:
     - Assert `0` console errors and `0` page errors.
     - Assert `document.documentElement.scrollWidth <= window.innerWidth` (`0px` horizontal overflow on `390px` mobile).
     - Assert KaTeX rendered inside `#page-v5` (`.katex` count > 0, zero `.katex-error`, zero raw `$$` or unslashed `rac`/`ight` in visible text).
     - Assert `[data-widget="kmap-solver"]` has `data-mounted="1"`, renders `.coe-w-kmap`, and responds to interactive clicks: switch `3-Var` -> `4-Var`, click `4-Var Non-EPI + DC`, click `POS (0s)`, click a K-map cell (`0 -> 1 -> X`), click a PI/EPI pill and confirm `.coe-w-kcell.is-hl` count > 0.
     - Assert `.quick-check` options are interactive (`qc-opt-btn` click marks `is-correct`/`is-wrong` and opens `<details>`).
     - Assert `#scrollProgressBar` updates from `0%` at `scrollY=0` to `100%` at bottom of `#page-v5`.
     - Delete any temporary probe copy after verification.
