# Technical Specification & Implementation Strategy — Chapter `v2` (`page_v2.html`)

**Target Output File:** `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v2\page_v2.html`
**Chapter:** Ch2. Binary Logic & Boolean Algebra (Week 2 — Lectures L6, L7.1, L7.2, L8)
**Interactive Widget:** `boolean-evaluator` (mounted via `js/interactive_widgets.js`)

---

## 1. Exact Preserved HTML Scaffold Snippets

### 1.1 Root `<section>` Wrapper (`display: none;`)
From `sections/v2/page_v2.html:1` and `verify_lesson.py:161-165`:
```html
<section class="topic-page-unit topic-page" id="page-v2" style="display: none;">
    <!-- header + page-stream -->
</section>
```
- **Rule:** File MUST start with the exact string `<section class="topic-page-unit topic-page" id="page-v2" style="display: none;">` and end with `</section>` (no trailing comments or tags).

### 1.2 Header & Teleport Strip (`<header class="page-header">`)
Adapted from `sections/v2/page_v2.html:2-17` and `course_config.json:65-71` (with updated `.teleport-chips` matching every `id="v2-..."` card in the finished lesson):
```html
    <header class="page-header">
        <div class="page-meta-badge">CONCEPT MASTERCLASS &bull; SECTION Ch02</div>
        <h1 class="page-title">Ch2. Binary Logic &amp; Boolean Algebra</h1>
        <p class="page-desc">Week 2 &mdash; Logic Gates, Truth Tables, Boolean Axioms, Duality, DeMorgan&#x27;s Laws &amp; Algebraic Simplification</p>
        <div class="teleport-strip">
            <span class="teleport-label">Jump to section:</span>
            <div class="teleport-chips">
                <button class="teleport-chip" onclick="teleportTo('v2-video')">Lecture Video</button>
                <button class="teleport-chip" onclick="teleportTo('v2-sec-1')">&sect;1 Logic Gates &amp; Truth Tables</button>
                <button class="teleport-chip" onclick="teleportTo('v2-sec-2')">&sect;2 Axioms &amp; Duality</button>
                <button class="teleport-chip" onclick="teleportTo('v2-sec-3')">&sect;3 DeMorgan &amp; Complements</button>
                <button class="teleport-chip" onclick="teleportTo('v2-sec-4')">&sect;4 Simplification &amp; Consensus</button>
                <button class="teleport-chip" onclick="teleportTo('v2-widget')">Interactive Lab</button>
                <button class="teleport-chip" onclick="teleportTo('v2-formulas')">Master Formulas</button>
                <button class="teleport-chip" onclick="teleportTo('v2-traps')">Exam Traps</button>
                <button class="teleport-chip" onclick="teleportTo('v2-examples')">Worked Examples</button>
                <button class="teleport-chip" onclick="teleportTo('v2-summary')">5 Exam Takeaways</button>
            </div>
        </div>
    </header>
```
- **Auto-injected Practice Chip (`index.html:7616-7625`):** Do NOT manually add a `.teleport-chip-practice` button; `enhanceLessonInteractivity()` automatically appends `Practice Ch02 (N Qs) →` to `.teleport-chips`.

### 1.3 Lecture Video Block (`#v2-video`) — Preserve Verbatim
From `sections/v2/page_v2.html:20-38` (verified 1:1 against `course_config.json:72-105`):
```html
        <!-- LECTURE VIDEO BLOCK -->
        <div class="section-card lesson-video-block" id="v2-video">
            <div class="lesson-video-header">
                <div class="lesson-video-heading">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    <span>Lecture Video &bull; Ch2. Binary Logic &amp; Boolean Algebra</span>
                </div>
                <div class="lv-tabs-row"><button type="button" id="v2-vtab-0" class="lv-tab-btn active" data-title="L6: Binary Logic, Gates &amp; Truth Tables" onclick="selectLessonVideo(this, 'wfl1xeczV48', 0, 'v2-vm-0')">Video 1: L6: Binary Logic, Gates &amp; Truth Tables</button><button type="button" id="v2-vtab-1" class="lv-tab-btn" data-title="L7.1: Boolean Algebra, Duality &amp; DeMorgan&#x27;s" onclick="selectLessonVideo(this, 'MMATG4-YTB4', 0, 'v2-vm-1')">Video 2: L7.1: Boolean Algebra, Duality &amp; DeMorgan&#x27;s</button><button type="button" id="v2-vtab-2" class="lv-tab-btn" data-title="L7.2: Algebraic Manipulation Pt.1" onclick="selectLessonVideo(this, 'sx6aEuvwPO8', 0, 'v2-vm-2')">Video 3: L7.2: Algebraic Manipulation Pt.1</button><button type="button" id="v2-vtab-3" class="lv-tab-btn" data-title="L8: Algebraic Manipulation Pt.2" onclick="selectLessonVideo(this, '8SNMbrRcskQ', 0, 'v2-vm-3')">Video 4: L8: Algebraic Manipulation Pt.2</button></div>
            </div>
            <div class="lesson-video-player">
                <button type="button" class="lv-poster-btn" onclick="loadLessonVideoFrame(this.closest('.lesson-video-block'), 'wfl1xeczV48', 0)" aria-label="Play L6: Binary Logic, Gates &amp; Truth Tables">
                    <img src="https://img.youtube.com/vi/wfl1xeczV48/hqdefault.jpg" alt="L6: Binary Logic, Gates &amp; Truth Tables" loading="lazy" />
                    <span class="lv-play-pill"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Play Lecture Here</span></span>
                </button>
            </div>
            <div class="lesson-video-meta">
                <div class="lv-meta-pane" id="v2-vm-0" style="display: block;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L6: Binary Logic, Gates &amp; Truth Tables</strong> &mdash; Fundamental logic operations (AND, OR, NOT), truth tables, and gate timing waveforms.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=wfl1xeczV48" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v2-vm-1" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L7.1: Boolean Algebra, Duality &amp; DeMorgan&#x27;s</strong> &mdash; Boolean postulates, theorems, principle of duality, and DeMorgan&#x27;s theorem.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=MMATG4-YTB4" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v2-vm-2" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L7.2: Algebraic Manipulation Pt.1</strong> &mdash; Simplifying Boolean expressions and finding complements algebraically.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=sx6aEuvwPO8" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v2-vm-3" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L8: Algebraic Manipulation Pt.2</strong> &mdash; Consensus theorem, absorption, and multi-step Boolean simplification practice.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=8SNMbrRcskQ" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div>
            </div>
        </div>
```

### 1.4 Interactive Widget Slot (`boolean-evaluator`)
From `js/interactive_widgets.js:492-599, 2344, 2358-2391` and `index.html:1924-2050`:
```html
        <div class="section-card concept-card" id="v2-widget">
            <div class="card-header concept-header">
                <span class="tag-pill tag-concept">Interactive Lab</span>
                <h2 class="card-title section-title">Boolean Expression Evaluator &amp; DeMorgan Comparator</h2>
            </div>
            <div class="body-text lesson">
                <p>Test any Boolean identity, DeMorgan conversion, or simplification step below using variables <code>A</code>, <code>B</code>, <code>C</code>, and <code>D</code>. Use <code>&#x27;</code>, <code>~</code>, or <code>!</code> for NOT, <code>*</code> or juxtaposition (such as <code>AB</code>) for AND, <code>+</code> for OR, and <code>^</code> for XOR.</p>
                <div class="coe-widget-card" data-widget="boolean-evaluator" data-title="Boolean Algebra Evaluator &amp; DeMorgan Comparator"></div>
            </div>
        </div>
```
- **Runtime behavior (`js/interactive_widgets.js:340-599`):**
  - Mounts automatically on `DOMContentLoaded` (`index.html:7715-7717`) and on `switchTopic('v2')` (`index.html:6420-6422`) via `[data-widget="boolean-evaluator"]`.
  - **Parser constraints (critical for any instructions/examples referencing the widget):**
    - Allowed variables: **only `A`, `B`, `C`, `D`** (case-insensitive `[A-Da-d]`). Do NOT tell students to type `X, Y, Z` into the widget!
    - Allowed constants: `0`, `1`.
    - Allowed operators: postfix `'`, prefix `~`/`!`, AND (`*`, `&`, `·`, `.`, or implicit `AB`), XOR (`^`, `⊕`), OR (`+`, `|`), parentheses `(` `)`.
    - Built-in presets: `DeMorgan 1`, `DeMorgan 2`, `Consensus`, `Absorption`, `Distributive`, `Trap: (A+B)' vs A'+B'`.
    - Displays equivalence badge (`≡ Identically Equivalent` vs `≢ Not Equivalent`), automatic `Dual(F1)`, and full truth table with error-row highlighting.
  - **Do NOT add `<script>` tags inside `page_v2.html`.**

### 1.5 Footer Navigation (`.lesson-footer-nav`) — Do NOT Hardcode
From `index.html:7611-7671`:
- `enhanceLessonInteractivity()` runs on `DOMContentLoaded` and checks `if (stream && !stream.querySelector('.lesson-footer-nav'))` to dynamically inject `<nav class="lesson-footer-nav" aria-label="Lesson Navigation">` at the end of `.page-stream` inside `#page-v2` with:
  - Previous: `← 1. Ch1 Number Systems` (`switchTopic('v1')`)
  - Middle: `Practice Ch02 in Exam Bank (N Qs)` (`practiceSectionInBank('Ch02')`)
  - Next: `3. Ch3 Canonical Forms →` (`switchTopic('v3')`)
- Leave `.lesson-footer-nav` out of `sections/v2/page_v2.html` (matching `section_lesson.example.html` and current `page_v2.html`).

---

## 2. CSS & KaTeX Rules from `index.html`

- **Lead Principle Callout (`index.html:1195-1205, 4339`):** Inside `.concept-card .body-text`, the **first direct `<p>`** (`> p:first-of-type`) is styled as an accented callout box (`background: var(--bg-subtle); border-inline-start: 3px solid var(--border-strong);`). Always make the first `<p>` in each `.concept-card`'s `.body-text.lesson` the **Intuition** paragraph (1–3 sentences).
- **Card Headers (`index.html:1158-1192`):**
  - Concept cards: `<div class="section-card concept-card" id="v2-sec-N"><div class="card-header concept-header"><span class="tag-pill tag-concept">Core Concept &bull; &sect;N</span><h2 class="card-title section-title">...</h2></div><div class="body-text lesson">...</div></div>`
  - Traps card: `<div class="section-card concept-card" id="v2-traps"><div class="card-header concept-header"><span class="tag-pill tag-pitfall">Exam Traps</span><h2 class="card-title section-title">...</h2></div><div class="body-text lesson">...</div></div>`
  - Worked examples card: `<div class="section-card question-card" id="v2-examples"><div class="card-header q-header"><span class="tag-pill tag-q">Worked Examples</span><h2 class="card-title section-title">...</h2></div><div class="body-text lesson">...</div></div>`
  - Summary card: `<div class="section-card exam-five-box" id="v2-summary"><div class="card-header rule-header"><span class="tag-pill tag-rule">One-Screen Summary</span><h2 class="card-title section-title">The 5 Things to Know for the Exam</h2></div><div class="body-text lesson"><ol class="exam-five-list">...</ol></div></div>`
- **Lazy KaTeX Rendering (`index.html:7311-7333`):** `renderTopicMath("page-v2")` runs `renderMathInElement` with delimiters `$$...$$` (display), `$...$` (inline), `\(...\)`, `\[...\]`, `throwOnError: false`. `.katex { white-space: nowrap; }` and `.katex-display { overflow-x: auto; }` prevent line breaks inside math and allow horizontal scrolling on narrow mobile screens (`390px`).
- **Mobile Responsiveness (`index.html:1903-1927, 4262-4264, 4426-4435`):**
  - `.trap-compare-grid` automatically collapses from `1fr 1fr` to `1fr` below `640px`.
  - `.quick-check .options` collapses from `1fr 1fr` to `1fr` below `640px`.
  - `.coe-w-grid` / `.coe-w-grid-2` collapse to `1fr` below `560px`; tables inside `.coe-w-scroll` scroll horizontally without expanding the viewport.
  - Keep wide display derivations wrapped in `\begin{aligned} ... \end{aligned}` with short lines so mobile `390px` does not clip.

---

## 3. Complete `verify_lesson.py` & `LESSONS_LEARNED_AND_PITFALLS.md` Checklist

Every item below is mechanically enforced or verified during CI (`verify_lesson.py` + `verify_portal.py` + CDP audit):

1. **Exact Wrapper & Video Block:**
   - Starts with `<section class="topic-page-unit topic-page" id="page-v2" style="display: none;">`, ends with `</section>`.
   - Contains verbatim `<div class="section-card lesson-video-block" id="v2-video">...</div>`.
2. **Tag Balance & Class Discipline:**
   - All HTML/SVG tags balanced; SVG primitives (`path`, `circle`, `rect`, `line`, `polygon`, `polyline`, `ellipse`) self-closed or closed; `<text>`, `<tspan>`, `<defs>`, `<marker>`, `<g>` explicitly closed.
   - Every `.body-text` has `lesson` (`class="body-text lesson"`).
   - Every `.prior-knowledge-box` has `lesson` (`class="prior-knowledge-box lesson"`).
   - **Zero legacy classes anywhere:** `worked-example-card`, `example-meta`, `problem-statement`, `final-ans-box`, `solution-steps`, `solution-step`, `verify-box`, `quick-check-card`, `quick-check-q`, `quick-check-opts`.
   - **Zero inline spacing styles** (`style="margin-..."`, `style="padding-..."`). Only `style="display: none;"` on root `<section>`, existing `style="display: ..."` on `.lv-meta-pane`, and `style="background:..."` on `.svg-swatch`.
3. **Mandatory Pedagogical Blocks & Counts:**
   - `>= 6` `<div class="example" id="v2-ex-...">` blocks (target **8–9**: 4 tiny concept examples + 5 main worked examples). Each MUST contain `class="block-title"`, `class="problem"`, `>= 1` `class="step"`, and `class="answer"`. Zero `<p><strong>Example...` paragraphs.
   - `>= 3` standalone `<div class="why">` blocks (target **4**, one per concept card), each with `class="block-title"`. Zero `<p><strong>Why It Works...` paragraphs.
   - `>= 2` `<div class="formula-box">` blocks (target **7–8** across concept cards + Master Formulas), each with `<div class="block-title">` (NEVER `<h4>`). Any `Theorem X.Y` mentioned in prose MUST have a matching `.formula-box` `.block-title` stating it in full (or avoid `Theorem X.Y` numbering and name theorems explicitly, e.g., `DeMorgan's Theorem`, `Consensus Theorem`, `Absorption Law`).
   - `>= 2` `<div class="quick-check">` blocks (target **4**, one per concept card). Each MUST have:
     - `<div class="block-title">Quick Check N</div>`
     - `<div class="options">` with **exact 4 direct child `<div>`s** starting with `(A) `, `(B) `, `(C) `, `(D) ` (no `<br>` or wrapper `<div>` directly inside `.options`!)
     - `<details class="quick-check-details"><summary>Check Answer &amp; Reason</summary><div class="quick-check-ans"><p><strong>Answer: (X)...</strong> ...</p></div></details>` (first `(A)`/`(B)`/`(C)`/`(D)` inside `.quick-check-ans` MUST be the correct letter for `enhanceLessonInteractivity()`!).
4. **SVG Diagrams (3–6 per page; target 4):**
   - Each wrapped in `<div class="svg-figure-card"><svg viewBox="0 0 640 ..." role="img" aria-label="...">...</svg><div class="svg-legend">...</div><p class="svg-caption">...</p></div>`.
   - Every `<marker id="...">` MUST start with `v2-` (e.g., `v2-arr1`, `v2-sig1`) and be globally unique across the entire portal. Every `marker-end="url(#...)"` must resolve.
   - Use `fill="currentColor"` for neutral labels so all 5 themes (`light`, `sepia`, `dark`, `tokyo-night`, `gruvbox-dark`) stay legible.
   - Use `<tspan dy="3" font-size="9">...</tspan><tspan dy="-3">` for subscripts inside `<svg><text>` (never Unicode `₀₁₂₃ₓᵧ`).
   - `<p class="svg-caption">` MUST be **100% plain text**: zero `$`, zero `\`, zero numeric fractions like `0/1` or `2/3` (write `"zero or one"`, `"two-thirds"`), zero textbook/page/figure numbers.
5. **KaTeX & Prose Rules:**
   - Write HTML directly via `write_file` (never via non-raw Python string literals that turn `\f`/`\r`/`\t`/`\b` into control chars).
   - Balanced `$$...$$`, `$...$`, and `{}` (excluding `\{`, `\}`). Zero `rac{` or `ight)`.
   - Inline `$...$`: **max 38 characters** (`len(content.strip()) <= 38`), NO `\frac`, `\dfrac`, or `\sqrt`. Anything longer or fractional goes in `$$...$$`.
   - Display `$$...$$`: NEVER put `\qquad` or `\text{ and }` / `\text{ or }` on one line outside `\begin{aligned}`, `\begin{cases}`, `\begin{vmatrix}`, `\begin{bmatrix}`, `\begin{pmatrix}`. Stack separate formulas into separate `$$...$$` blocks or `\begin{aligned}`!
   - Outside `<svg>`: **Zero raw Unicode math symbols** (`∇ ∂ ∫ ∬ ∭ √ ≈ ≠ ≤ ≥ ± × ⟨ ⟩ ₓ ᵧ ₀ ₁ ₂ ₃`). Watch out especially for `×` (write `2-by-2` or `$2 \times 2$`), `≠` (`$\neq$`), `≤`/`≥` (`$\le$`/`$\ge$`), and subscript digits `₀₁₂₃` (`$m_0$`, `$F_1$`).
   - Avoid bare currency `$` in prose.
   - Every `<p>` inside `.lesson` (except `.svg-caption`): **<= 4 sentences** (target 1–3 sentences). Avoid `etc.` inside `.lesson` `<p>` since `verify_lesson.py` splits on `. ` unless in its abbreviation list (`e.g.`, `i.e.`, `cf.`, `Dr.`, `Ex.`, `Fig.`, `p.`, `pp.`, `vs.`).
6. **Citations & Teleport Links:**
   - `>= 3` `<span class="source-tag">...</span>` tags.
   - Zero textbook/page/exercise/figure/notes citations (`Textbook p...`, `p. 42`, `pp. 10-12`, `Ex. 3`, `Exercise 4`, `Figure 2.1`, `Notes p. 5`) outside `<span class="source-tag">`.
   - Every `teleportTo('...')` target `id` MUST exist in `page_v2.html`.

---

## 4. Concrete Section-by-Section Implementation Blueprint

| Section ID | Component / Topic | Key Content & Grounding | Pedagogical Blocks |
|---|---|---|---|
| `#page-v2` header | `.page-header` | Ch2 title, Week 2 subtitle, 10 teleport chips (`v2-video`, `v2-sec-1..4`, `v2-widget`, `v2-formulas`, `v2-traps`, `v2-examples`, `v2-summary`) | `.page-meta-badge`, `h1.page-title`, `p.page-desc`, `.teleport-strip` |
| `#v2-video` | Lecture Video Block | Verbatim 4-video block (L6 `wfl1xeczV48`, L7.1 `MMATG4-YTB4`, L7.2 `sx6aEuvwPO8`, L8 `8SNMbrRcskQ`) | `.lesson-video-block` |
| *(no id)* | Prior Knowledge | Connects Ch1 binary digits `{0,1}` to Ch2 binary variables, switching hardware, and algebraic optimization | `.prior-knowledge-box.lesson` |
| `#v2-sec-1` | **&sect;1 Binary Logic, Logic Gates &amp; Truth Tables** (L6) | Logic vs arithmetic ($1+1=1$ vs $10_2$); AND/OR/NOT definitions, symbols, truth tables ($2^n$ rows); operator precedence (`()` $\rightarrow$ NOT $\rightarrow$ AND $\rightarrow$ OR); gate timing waveforms | **SVG 1** (`v2-` markers): 3 basic gates + aligned input/output timing waveform; `.note-diff-line` ($X \cdot Y$ vs $XY$, $X'$ vs $\overline{X}$); `.formula-box`; `.example` (`v2-ex-c1`); `.why`; `.quick-check` #1 |
| `#v2-sec-2` | **&sect;2 Boolean Axioms, Basic Theorems &amp; Principle of Duality** (L7.1) | Two-valued Boolean algebra postulates (closure, identity, commutative, both distributives, complement); single-variable laws (dominance, idempotence, involution); Principle of Duality ($+ \leftrightarrow \cdot$, $0 \leftrightarrow 1$, literals unchanged) | **SVG 2** (`v2-` markers): Duality mirror transforming an AND-OR network into its OR-AND dual; 2 `.formula-box`es; `.example` (`v2-ex-c2`: prove $x+xy=x$ from postulates + take dual); `.why` (why $x+yz=(x+y)(x+z)$ holds in Boolean algebra); `.quick-check` #2 |
| `#v2-sec-3` | **&sect;3 DeMorgan's Theorem &amp; Algebraic Complements** (L7.1–L7.2) | DeMorgan's laws $(X+Y)'=X'Y'$ and $(XY)'=X'+Y'$ and $n$-variable generalization; finding $F'$ via recursive DeMorgan vs Dual-and-Complement-Literals shortcut; preserving operator-precedence parentheses | **SVG 3** (`v2-` markers): DeMorgan gate equivalences (NAND $\equiv$ Bubbled-OR, NOR $\equiv$ Bubbled-AND); `.formula-box`; `.example` (`v2-ex-c3`: complement $F = A'B + CD'$ two ways); `.why` (truth-table proof $(A+B)' \neq A'+B'$); `.quick-check` #3 |
| `#v2-sec-4` | **&sect;4 Absorption, Redundancy &amp; Consensus Simplification** (L7.2–L8) | Reducing literal/gate counts; Uniting ($XY+XY'=X$), Absorption ($X+XY=X$, $X(X+Y)=X$), Redundancy ($X+X'Y=X+Y$, $X(X'+Y)=XY$), Consensus ($XY+X'Z+YZ = XY+X'Z$ and dual) | **SVG 4** (`v2-` markers): Gate-level circuit before vs. after Consensus simplification ($AB+A'C+BC \rightarrow AB+A'C$); `.formula-box`; `.example` (`v2-ex-c4`); `.why` (case-split & algebraic proof of Consensus); `.quick-check` #4 |
| `#v2-widget` | **Interactive Boolean Algebra Lab** | Brief `A`–`D` syntax guide + declarative `<div class="coe-widget-card" data-widget="boolean-evaluator" data-title="..."></div>` | `.coe-widget-card` |
| `#v2-formulas` | **Master Formulas** | 3 boxed summaries: (1) Single-Variable & Postulate Laws; (2) Multi-Variable, Absorption, Redundancy & Consensus Laws; (3) Duality vs Complement (DeMorgan) Comparison Rules | 3 `.formula-box` blocks |
| `#v2-traps` | **Exam Traps (WRONG vs. RIGHT)** | 5 classic mistakes: (1) $1+1=10_2$ vs Boolean $1+1=1$; (2) Complementing literals in Duality; (3) Distributing prime linearly $(A+B)'=A'+B'$; (4) Missing parentheses around AND terms in DeMorgan; (5) Misapplying $X+YZ=(X+Y)(X+Z)$ or $X+X'Y=X+Y$ | 5 `.trap-compare-grid` blocks |
| `#v2-examples` | **Worked Examples** (`v2-ex-1` .. `v2-ex-5`) | Graduated from basic postulate proofs (`v2-ex-1`), Dual vs Complement (`v2-ex-2`), multi-step SOP/POS simplification (`v2-ex-3`), Consensus in both SOP & POS dual form (`v2-ex-4`), to exam-level circuit/truth-table simplification & gate-count reduction (`v2-ex-5`) | 5 `.example` blocks (9 total on page, $\ge 6$ required) |
| `#v2-summary` | **One-Screen Summary** | 5 crisp exam-day rules covering truth-table equivalence checking, precedence/parentheses, Dual vs Complement distinction, both Distributive & Redundancy laws, and Consensus recognition | `.exam-five-box` + `<ol class="exam-five-list">` |

---

## 5. Worker Verification Gate (Mandatory Before Handoff)

1. Run mechanical validator:
   ```powershell
   python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py v2 C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v2\page_v2.html none
   ```
   Must exit `0` with `LESSON AUDIT PASSED for v2`.
2. Run isolated Playwright browser verification in `<appDataDir>/scratch/teamwork_tmp` (assemble or load `page_v2.html` inside `index.html` at `?topic=v2`) across desktop (`1280x900`) and mobile (`390x844`):
   - KaTeX renders with zero `.katex-error` and zero raw `$...$`/`$$...$$`.
   - `boolean-evaluator` mounts (`data-mounted="1"`), presets & custom input work, truth table & `Dual(F1)` update accurately.
   - All 4 Quick Checks grade interactively (clicking option highlights `.is-correct`/`.is-wrong` and opens `.quick-check-details`).
   - All `v2-` SVG markers resolve cleanly across themes (`light`, `dark`).
   - Zero console errors, zero page errors, `0px` horizontal overflow on desktop & `390px` mobile.
