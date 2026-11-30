# M2.3 (`v3` — Canonical & Standard Forms) Technical Specification & Handoff

**Core Finding:** `sections/v3/page_v3.html` must start with `<section class="topic-page-unit topic-page" id="page-v3" style="display: none;">`, preserve the verbatim `#v3-video` block (2 videos: `w1cmCSgzyoM`, `eiNIfxmXAys`), omit static `.lesson-footer-nav` (auto-injected by `index.html`), mount the interactive widget via `<div class="coe-widget-card" data-widget="canonical-builder" data-title="..."></div>`, and strictly pass `playground/scripts/verify_lesson.py`.

---

## 1. Observation

### 1.1 Target Scaffold (`coe202_repo/sections/v3/page_v3.html` & `course_config.json`)
- `sections/v3/page_v3.html:1` and `101`: wraps the entire file in `<section class="topic-page-unit topic-page" id="page-v3" style="display: none;">` ... `</section>`. (`v1` and `v2` are also currently starter stubs.)
- `course_config.json:108-133`:
  - `vid`: `"v3"`, `section`: `"Ch03"`, `short_title`: `"3. Ch3 Canonical Forms"`
  - `title`: `"Ch3. Canonical & Standard Forms"`
  - `subtitle`: `"Week 3 — Minterms, Maxterms, Sum of Minterms, Product of Maxterms, SOP, POS & 2-Level Implementations"`
  - `videos`:
    1. `L9: Canonical Forms, Minterms & Maxterms` (`video_id`: `"w1cmCSgzyoM"`, `start_sec`: `0`)
    2. `L10: Truth Tables to SOP/POS & 2-Level Gates` (`video_id`: `"eiNIfxmXAys"`, `start_sec`: `0`)
  - Neighbors in `course_config.json`: prev = `v2` (`2. Ch2 Boolean Algebra`), next = `v4` (`4. Ch4 Timing & Other Gates`).
- `index.html:7611-7670` (`enhanceLessonInteractivity()`): dynamically appends `.teleport-chip-practice` (`Practice Ch03 (0 Qs) →`) to `.teleport-chips`, and dynamically injects `<nav class="lesson-footer-nav" aria-label="Lesson Navigation">` at the end of `.page-stream` when `!stream.querySelector('.lesson-footer-nav')`. `sections/v3/page_v3.html` does **not** have a static `.lesson-footer-nav`.

### 1.2 Interactive Widget Contract (`coe202_repo/js/interactive_widgets.js` & `index.html`)
- `index.html:60`: loads `<script src="js/interactive_widgets.js" defer></script>`.
- `index.html:7715-7717`: `DOMContentLoaded` calls `window.COE202Widgets.mountAll()`.
- `js/interactive_widgets.js:2345, 2358-2386`: `mountInContainer()` queries `[data-widget]`, skips if `data-mounted="1"`, sets `data-mounted="1"`, and invokes `mountCanonicalBuilder(el, el.dataset || {})` for `data-widget="canonical-builder"`.
- `js/interactive_widgets.js:58-66, 604-714`:
  - Reads ONLY `data-widget="canonical-builder"` and optional `data-title` (`data.title || 'Canonical Forms Builder (Minterms, Maxterms, SOP & POS)'`).
  - `renderShell()` overwrites `el.innerHTML` with `.coe-widget-header` + `.coe-widget-body`. No inner placeholder HTML or inline `<script>` is needed.
  - Built-in interactive UI rendered by `mountCanonicalBuilder`:
    - Variable count toggle: `2-Var (A,B)` (`data-cb-vars="2"`) and `3-Var (A,B,C)` (`data-cb-vars="3"`).
    - Quick presets: `All 0`, `All 1`, `Odd Parity`, `Majority`, `Invert F`.
    - Interactive truth table (`m_i / M_i`, input bits, clickable `F` toggle button `.coe-w-bit`, minterm product literal, maxterm sum literal).
    - Live 4-box output grid: `Sum of Minterms (Σm)`, `Product of Maxterms (ΠM)`, `Canonical SOP (N gates)`, `Canonical POS (N gates)`, plus `Complement F' = Σm(...)`.
- `index.html:1924-2050`: `.coe-widget-card` already styles the card container (`background: var(--bg-card)`, `border-inline-start: 4px solid var(--accent)`, `border-radius: 12px`, `padding: 18px`, `max-width: 100%; overflow: hidden;`).

### 1.3 Styling & KaTeX Configuration (`coe202_repo/index.html`)
- KaTeX `0.16.9` (`index.html:56-58`, `7317-7325`): `renderMathInElement` uses delimiters `$$...$$` (display), `$...$` (inline), `\(...\)` (inline), `\[...\]` (display), with `throwOnError: false`.
- Themes (`index.html:146-300`, `7352-7358`): 5 themes (`light`, `sepia`, `dark`, `tokyo-night`, `gruvbox-dark`) with CSS variables `--bg-body`, `--bg-card`, `--bg-subtle`, `--bg-elevated`, `--border-subtle`, `--border-strong`, `--accent`, `--text-primary`, `--text-secondary`, `--text-muted`, `--status-ok`, `--status-err`.
- Lesson CSS (`index.html:891-1300`, `4137-4435`): `.page-header`, `.teleport-strip`, `.section-card`, `.concept-card`, `.question-card`, `.exam-five-box`, `.prior-knowledge-box.lesson`, `.body-text.lesson`, `.note-diff-line`, `.svg-figure-card`, `.svg-legend`, `.svg-caption`, `.formula-box`, `.example` (`.block-title`, `.problem`, `.step`, `.answer`), `.why`, `.quick-check` (`.options` 2×2 grid on desktop, 1-col `<=640px`), `.trap-compare-grid` (`.trap-wrong`, `.trap-right`).

### 1.4 Validator & Prompt Rules (`playground/scripts/verify_lesson.py`, `01_LESSON_WRITER_PROMPT.md`, `LESSONS_LEARNED_AND_PITFALLS.md`)
- `verify_lesson.py:148-344` enforces every rule summarized in Section 2.3 below.
- `verify_portal.py:101-128` additionally enforces global `<marker id="...">` uniqueness across `index.html`, `url(#...)` resolution, and `node --check` on all inline `<script>` blocks.

---

## 2. Logic Chain & Exact Contracts

### 2.1 Exact Scaffold Preservation Contract (`sections/v3/page_v3.html`)

1. **Root Tag (must match `verify_lesson.py:161-165` character-for-character):**
   - First line: `<section class="topic-page-unit topic-page" id="page-v3" style="display: none;">`
   - Last line: `</section>`

2. **Page Header (`<header class="page-header">`):**
   ```html
   <header class="page-header">
       <div class="page-meta-badge">CONCEPT MASTERCLASS &bull; SECTION Ch03</div>
       <h1 class="page-title">Ch3. Canonical &amp; Standard Forms</h1>
       <p class="page-desc">Week 3 — Minterms, Maxterms, Sum of Minterms, Product of Maxterms, SOP, POS &amp; 2-Level Implementations</p>
       <div class="teleport-strip">
           <span class="teleport-label">Jump to section:</span>
           <div class="teleport-chips">
               <button class="teleport-chip" onclick="teleportTo('v3-video')">Lecture Video</button>
               <button class="teleport-chip" onclick="teleportTo('v3-sec-1')">&sect;1 Minterms &amp; Maxterms</button>
               <button class="teleport-chip" onclick="teleportTo('v3-sec-2')">&sect;2 Canonical Forms</button>
               <button class="teleport-chip" onclick="teleportTo('v3-sec-3')">&sect;3 Standard SOP/POS &amp; 2-Level Gates</button>
               <button class="teleport-chip" onclick="teleportTo('v3-widget')">Interactive Builder</button>
               <button class="teleport-chip" onclick="teleportTo('v3-formulas')">Master Formulas</button>
               <button class="teleport-chip" onclick="teleportTo('v3-traps')">Exam Traps</button>
               <button class="teleport-chip" onclick="teleportTo('v3-examples')">Worked Examples</button>
               <button class="teleport-chip" onclick="teleportTo('v3-summary')">5 Exam Takeaways</button>
           </div>
       </div>
   </header>
   ```
   *(Every `teleportTo('...')` ID must exist in `page_v3.html`. Do NOT add page/figure numbers to `.page-desc`.)*

3. **Verbatim Lecture Video Block (`sections/v3/page_v3.html:21-38`, top of `.page-stream`):**
   ```html
        <!-- LECTURE VIDEO BLOCK -->
        <div class="section-card lesson-video-block" id="v3-video">
            <div class="lesson-video-header">
                <div class="lesson-video-heading">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    <span>Lecture Video &bull; Ch3. Canonical &amp; Standard Forms</span>
                </div>
                <div class="lv-tabs-row"><button type="button" id="v3-vtab-0" class="lv-tab-btn active" data-title="L9: Canonical Forms, Minterms &amp; Maxterms" onclick="selectLessonVideo(this, 'w1cmCSgzyoM', 0, 'v3-vm-0')">Video 1: L9: Canonical Forms, Minterms &amp; Maxterms</button><button type="button" id="v3-vtab-1" class="lv-tab-btn" data-title="L10: Truth Tables to SOP/POS &amp; 2-Level Gates" onclick="selectLessonVideo(this, 'eiNIfxmXAys', 0, 'v3-vm-1')">Video 2: L10: Truth Tables to SOP/POS &amp; 2-Level Gates</button></div>
            </div>
            <div class="lesson-video-player">
                <button type="button" class="lv-poster-btn" onclick="loadLessonVideoFrame(this.closest('.lesson-video-block'), 'w1cmCSgzyoM', 0)" aria-label="Play L9: Canonical Forms, Minterms &amp; Maxterms">
                    <img src="https://img.youtube.com/vi/w1cmCSgzyoM/hqdefault.jpg" alt="L9: Canonical Forms, Minterms &amp; Maxterms" loading="lazy" />
                    <span class="lv-play-pill"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Play Lecture Here</span></span>
                </button>
            </div>
            <div class="lesson-video-meta">
                <div class="lv-meta-pane" id="v3-vm-0" style="display: block;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L9: Canonical Forms, Minterms &amp; Maxterms</strong> &mdash; Minterms, maxterms, canonical sum-of-minterms and product-of-maxterms representations.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=w1cmCSgzyoM" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v3-vm-1" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L10: Truth Tables to SOP/POS &amp; 2-Level Gates</strong> &mdash; Converting between canonical forms, standard SOP/POS, and two-level gate circuits.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=eiNIfxmXAys" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div>
            </div>
        </div>
   ```

4. **Footer Navigation (`.lesson-footer-nav`):**
   - **Do NOT hardcode `.lesson-footer-nav`** inside `sections/v3/page_v3.html`.
   - `index.html:7627-7670` automatically generates `.lesson-footer-nav` at runtime with `← 2. Ch2 Boolean Algebra`, `Practice Ch03 in Exam Bank`, and `4. Ch4 Timing & Other Gates →`.

---

### 2.2 Exact `canonical-builder` Widget Contract
- **HTML Placeholder (declarative only, zero `<script>` tags inside `page_v3.html`):**
  ```html
  <div class="section-card concept-card" id="v3-widget">
      <div class="card-header concept-header">
          <span class="tag-pill tag-concept">Interactive Lab</span>
          <h2 class="card-title section-title">Interactive Truth-Table &amp; Canonical Forms Builder</h2>
      </div>
      <div class="body-text lesson">
          <p>Click any output bit $F$ in the truth table (or pick a preset) to watch minterms ($\Sigma m$), maxterms ($\Pi M$), canonical SOP/POS, 2-level gate counts, and $F'$ update live.</p>
          <div class="coe-widget-card" data-widget="canonical-builder" data-title="Canonical Forms Builder (Minterms, Maxterms, SOP &amp; POS)"></div>
      </div>
  </div>
  ```
- **Supported `data-*` attributes:** `data-widget="canonical-builder"` (required) and `data-title="..."` (optional). No other `data-*` attributes are supported by `mountCanonicalBuilder`.
- **DOM behavior:** Leave the `<div class="coe-widget-card" ...></div>` empty; `js/interactive_widgets.js` sets `data-mounted="1"` and replaces `innerHTML` with `.coe-widget-header` + `.coe-widget-body` using portal CSS variables.

---

### 2.3 Exact `verify_lesson.py` Validation Rules (Fix 1+2 Gate)

| Rule | Requirement in `verify_lesson.py` | Common Failure Modes to Avoid |
|---|---|---|
| **Wrapper & Video** | Starts with `<section class="topic-page-unit topic-page" id="page-v3" style="display: none;">`, ends with `</section>`, has `id="v3-video"` + `lesson-video-block`. | Wrong `display: block`, extra whitespace/wrapper outside `<section>`. |
| **HTML Tag Balance** | `TagBalanceChecker` must report 0 unclosed/mismatched tags. | Unclosed `<div>`, `<p>`, `<details>`, `<svg>`, `<g>`, `<tspan>`. |
| **Fix 1+2 `.lesson` Class** | **Every** `.body-text` must be `class="body-text lesson"` and **every** `.prior-knowledge-box` must be `class="prior-knowledge-box lesson"`. | Forgetting `lesson` on a new `.section-card` body. |
| **Prohibited Legacy Classes** | Zero occurrences of: `worked-example-card`, `example-meta`, `problem-statement`, `final-ans-box`, `solution-steps`, `solution-step`, `verify-box`, `quick-check-card`, `quick-check-q`, `quick-check-opts`. | Copying old templates or using `verify-box` inside `.example`. |
| **Inline Style Prohibition** | Per `01_LESSON_WRITER_PROMPT.md` & `LESSONS_LEARNED`, do NOT add inline spacing (`style="margin-top:..."`) on lesson prose/blocks; let `#lesson-readability-patch` control layout. (SVG `style="background:..."` on `.svg-swatch` is standard.) | Adding `style="margin-top: 16px"` on `<p>` or `<div>`. |
| **`.example` Blocks** | **`>= 6`** `<div class="example">` blocks total across the page (tiny concept examples + main worked examples). Each MUST contain `class="block-title"`, `class="problem"`, `class="step"` (>=1), `class="answer"`. Zero `<p><strong>Example` or `<p><strong>Tiny Example`. | Fewer than 6 examples, missing `.problem`/`.step`/`.answer`, or paragraph-style examples. |
| **`.why` Blocks** | **`>= 3`** standalone `<div class="why">` blocks, each with `<div class="block-title">`. Zero `<p><strong>Why It Works`. | Embedding "Why It Works" inside a `<p>` instead of `<div class="why">`. |
| **`.formula-box` Blocks** | **`>= 2`** `<div class="formula-box">` blocks, each with `<div class="block-title">`, **zero `<h4>` tags** inside `.formula-box`. Any named `Theorem X.Y` in prose must match a `<div class="block-title">Theorem X.Y:...`. | Using `<h4>` inside `.formula-box`. |
| **`.quick-check` Blocks** | **`>= 2`** `<div class="quick-check">` blocks. Each MUST have `<div class="block-title">`, **exactly 1** `<div class="options">` containing **exactly 4 direct child tags** (`<div>(A) ...</div>` ... `<div>(D) ...</div>`), and `<details class="quick-check-details">` with `<div class="quick-check-ans"><p><strong>Answer: (X)...`. | Putting `<p>` or 5 children inside `.options`; omitting `(X)` in `<strong>Answer: (X)` (breaks auto-grader in `index.html:7588`). |
| **SVGs (`3..6`)** | **`3 <= count <= 6`** `.svg-figure-card` containers. Every `<marker id="...">` MUST start with `v3-` and be unique. Every card MUST have `<div class="svg-legend">` and `<p class="svg-caption">`. `.svg-caption` MUST be **100% plain text** (NO `$`, NO `\`, NO numeric fractions like `2/3` — spell `"two-thirds"`). Use `<tspan dy="3" font-size="9">...</tspan><tspan dy="-3">` instead of Unicode `ₓ`/`ᵧ`; use `fill="currentColor"` for neutral labels. | Unprefixed marker ID (`arr1` instead of `v3-arr1`), `$m_0$` or `1/8` inside `.svg-caption`, missing `.svg-legend`. |
| **KaTeX & Math** | Balanced `$$`, `$`, `{}` (ignoring `\{`, `\}`). Zero control chars (`\x08`, `\x0c`, `\x0d`, `\t`). Zero corrupted `rac{` or `ight)`. Inside inline `$...$`: NO `\frac`, NO `\dfrac`, NO `\sqrt`, and length **`<= 38` chars** (move anything longer or tall to `$$...$$`). Inside display `$$...$$`: NO `\qquad` or `\text{or/and...}` putting two equations on one line (unless inside `aligned`/`cases`/`vmatrix`/`bmatrix`/`pmatrix`). Zero raw Unicode math (`∇ ∂ ∫ ∬ ∭ √ ≈ ≠ ≤ ≥ ± × ⟨ ⟩ ₓ ᵧ ₀ ₁ ₂ ₃`) outside `<svg>`. No bare `$` currency in prose. | Writing `$\overline{A+B} = \overline{A}\cdot\overline{B}$` (>38 chars) inline instead of `$$...$$`, writing Python-escaped strings, or putting `×` / `₀` in `<p>` prose. |
| **Paragraphs & Citations** | `<= 4` sentences per `<p>` inside `.lesson` (aim for 1–3). `>= 3` `<span class="source-tag">` tags. Zero `Textbook p`, `p. N`, `pp. N`, `page N`, `Ex. N`, `Exercise N`, `Figure X.Y`, `Notes p. N` outside `<span class="source-tag">`. | Writing `"See Textbook p. 52"` in `<p>` prose instead of `<span class="source-tag">`. |

---

## 3. Recommended Lesson Structure & SVG Figure Plan (`v3`)

### 3.1 Recommended Section Flow (All IDs wired to `.teleport-strip`)
1. **`#v3-video`**: Verbatim Lecture Video Block (`w1cmCSgzyoM`, `eiNIfxmXAys`).
2. **`.prior-knowledge-box.lesson`**: *What You Already Know* — connects Chapter 2 truth tables, AND/OR/NOT gates, and DeMorgan's laws to the need for one standardized algebraic blueprint that any engineer can read from a truth table.
3. **`#v3-sec-1` — §1 Literals, Product/Sum Terms, Minterms ($m_i$) & Maxterms ($M_i$):**
   - Intuition (how to "pick out" one exact row of a truth table: 1-detector = minterm, 0-detector = maxterm) + literal polarity contrast.
   - **SVG 1** (`v3-arr1` etc.): Minterm vs. Maxterm 1-Row Detector & Complement Duality ($m_5$ vs. $M_5$).
   - `.formula-box`: Definition of Minterms $m_i$ and Maxterms $M_i$ (for $n$ variables, $2^n$ rows, complement law $m_i' = M_i$ and $M_i' = m_i$).
   - `.example` #1 (tiny): Computing $m_3, m_6, M_3, M_6$ for $F(A,B,C)$ and verifying $m_3' = M_3$.
   - `.why` #1: *Why Minterm Polarity Is Inverted in Maxterms* (DeMorgan proof of $m_i' = M_i$ and why $M_i = 0$ only on row $i$).
   - `.quick-check` #1: Identify $m_5$ or $M_2$ for 3 variables (exact 4 `<div>` options).
4. **`#v3-sec-2` — §2 Canonical Forms: Sum of Minterms ($\Sigma m$), Product of Maxterms ($\Pi M$) & Algebraic Expansion:**
   - Intuition + step-by-step recipe for: (a) Truth table $\to \Sigma m$ and $\Pi M$, (b) Complementing $F \to F'$ by swapping index sets, (c) Converting $\Sigma m \leftrightarrow \Pi M$, (d) Expanding non-canonical SOP/POS algebraically into canonical form using $(X + X')$ or $(X \cdot X')$.
   - **SVG 2**: Truth-Table Dual-Lens Diagram ($\Sigma m$, $\Pi M$, and $F'$ Index Partitioning).
   - `.formula-box`: Canonical SOM & POM Equivalence and Complement Rules ($F = \Sigma m(S) = \Pi M(\bar{S})$, $F' = \Sigma m(\bar{S}) = \Pi M(S)$).
   - `.example` #2 (tiny): Given $F(X,Y,Z) = \Sigma m(1, 3, 6, 7)$, find $\Pi M$, $F'$ in $\Sigma m$, and $F'$ in $\Pi M$.
   - `.example` #3 (tiny): Expand $F(A,B,C) = A + B'C$ algebraically to canonical Sum of Minterms (showing every missing-variable step).
   - `.why` #2: *Why Missing Variables Expand via $1 = X + X'$ in SOP and $0 = X \cdot X'$ in POS*.
   - `.quick-check` #2: Convert between $\Sigma m$, $\Pi M$, and $F'$.
5. **`#v3-sec-3` — §3 Standard Forms (SOP & POS), Non-Standard Expressions & Two-Level Gate Implementations:**
   - Clear distinction: **Canonical** (every term has all $n$ variables) vs. **Standard** (SOP = OR of ANDs, POS = AND of ORs; terms may have $< n$ variables) vs. **Non-Standard** (factored/nested multi-level, e.g. $AB + C(D+E)$).
   - Two-level gate implementation (AND-OR for SOP, OR-AND for POS) + gate/literal/input counting vs. multi-level factoring.
   - **SVG 3**: Two-Level Canonical/Standard SOP (AND-OR) vs. POS (OR-AND) Gate Networks (2 gate delays).
   - **SVG 4**: Standard 2-Level SOP vs. Non-Standard 3-Level Factored Circuit (speed/delay vs. gate-input count tradeoff).
   - `.formula-box`: Standard SOP, Standard POS, and Two-Level Gate Structure Rules.
   - `.why` #3: *Why Two-Level SOP and POS Have Uniform $2$-Gate Delay (Excluding Input Inverters)*.
   - `.quick-check` #3: Classify an expression (Canonical SOP, Standard SOP, Standard POS, or Non-Standard) & count levels.
6. **`#v3-widget` — Interactive Truth-Table & Canonical Forms Builder:**
   - Mounts `<div class="coe-widget-card" data-widget="canonical-builder" data-title="Canonical Forms Builder (Minterms, Maxterms, SOP &amp; POS)"></div>`.
7. **`#v3-formulas` — Master Formulas:**
   - Self-contained `.formula-box` summary of Minterm/Maxterm construction, $\Sigma m \leftrightarrow \Pi M \leftrightarrow F'$ conversion identities, algebraic expansion identities ($X + X' = 1$ for SOP, $X \cdot X' = 0$ for POS), and Canonical vs. Standard vs. Non-Standard comparison.
8. **`#v3-traps` — Exam Traps (4–5 `.trap-compare-grid` cards):**
   - Trap 1: Flipping literal polarity between minterms ($1 \to X$, $0 \to X'$) and maxterms ($0 \to X$, $1 \to X'$).
   - Trap 2: Confusing $F' = \Sigma m(\text{remaining})$ with $F = \Pi M(\text{remaining})$ (forgetting to flip $\Sigma \leftrightarrow \Pi$ when moving between $F$ and $F'$).
   - Trap 3: Reversing variable bit order ($m_4$ in $F(A,B,C)$ is $AB'C'$, NOT $A'B'C$).
   - Trap 4: Calling a factored form like $F = A(B + C) + D$ a Standard SOP (it is 3-level non-standard until distributed to $AB + AC + D$).
   - Trap 5: Dropping a variable during algebraic expansion or miscounting double-counted minterms when expanding $A + B'C$.
9. **`#v3-examples` — Worked Examples (`#v3-ex-4` .. `#v3-ex-7` or more, bringing total `.example` >= 6):**
   - Graduated from textbook drills to COE 202 exam-style problems (e.g., truth-table-to-canonical-SOP/POS conversion, algebraic expansion of POS to $\Pi M$, proving two different Boolean expressions equal via $\Sigma m$ comparison, and designing/counting gates for 2-level SOP vs. POS implementations of a 3- or 4-variable function).
10. **`#v3-summary` — The 5 Things to Know for the Exam** (`<div class="section-card exam-five-box" id="v3-summary">` with `<ol class="exam-five-list">`).

### 3.2 SVG Figure Plan (4 Diagrams, Marker Prefix `v3-`)

| # | Section | Concept Visualized | Marker IDs (`v3-...`) | Plain-Text Caption Guidelines |
|---|---|---|---|---|
| 1 | `§1` | **Minterm vs. Maxterm 1-Row Detector**: 3-var input `A=1, B=0, C=1` (`i=5`) feeding an AND gate ($m_5 = AB'C \to 1$) vs. an OR gate ($M_5 = A'+B+C' \to 0$), illustrating $m_5' = M_5$. | `v3-arr-m1`, `v3-arr-m2` | No `$`, `\`, or `1/8`; spell out "one out of eight rows". |
| 2 | `§2` | **Truth-Table Dual-Lens Map**: 8-row table `0..7` showing how `F=1` rows form $\Sigma m$, `F=0` rows form $\Pi M$, and complementing `F` to `F'` swaps the two sets. | `v3-arr-tt1`, `v3-arr-tt2` | Plain text only; refer to "rows where output equals one" and "rows where output equals zero". |
| 3 | `§3` | **2-Level Canonical SOP (AND-OR) vs. POS (OR-AND) Schematics**: Side-by-side gate diagrams showing Level 1 gates feeding Level 2 gate with uniform 2-gate propagation depth. | `v3-arr-g1`, `v3-arr-g2` | Plain text only; spell out "two gate levels". |
| 4 | `§3` | **Standard 2-Level SOP vs. Non-Standard 3-Level Factored Circuit**: Compares $AB + ACD + ACE$ (2 levels) vs. $A(B + C(D + E))$ (3 levels) with critical path highlighted. | `v3-arr-d1`, `v3-arr-d2` | Plain text only; contrast "two-level parallel structure" vs. "three-level nested path". |

---

## 4. Caveats
- The Worker should also read local COE 202 source materials for `v3` (`03-StandardAndCanonicalForms.pdf`, `Std_Cnonic_Forms.pdf`, `261-COE202_Guide.pdf` L7–L10, and any `v3` past exam questions) to ensure every definition, notation (e.g., $F(A,B,C)$ vs $F(x,y,z)$), and worked example aligns 100% with the KFUPM COE 202 syllabus.
- `sections/v1/page_v1.html` and `sections/v2/page_v2.html` are currently still starter stubs in `coe202_repo`, so no completed sibling chapter styling nuances exist yet beyond `section_lesson.example.html` and `index.html`.
- `coe202_repo` was NOT modified during this read-only investigation.

---

## 5. Verification Method

After the Worker writes `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v3\page_v3.html`, verify with:

1. **Mechanical Fix 1+2 & KaTeX/SVG Audit:**
   ```powershell
   python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py v3 C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v3\page_v3.html none
   ```
   Expected: exit code `0`, output `LESSON AUDIT PASSED for v3`.
2. **Global Marker & Config Consistency Check:**
   - Confirm `#page-v3` starts with `<section class="topic-page-unit topic-page" id="page-v3" style="display: none;">` and ends with `</section>`.
   - Confirm `data-widget="canonical-builder"` is present, `#v3-video` matches `w1cmCSgzyoM` and `eiNIfxmXAys`, and no static `.lesson-footer-nav` was duplicated.
   - Confirm all `<marker id="...">` in `page_v3.html` begin with `v3-` and are unique.
3. **Browser Verification (when assembled or in isolated harness):**
   - Desktop (`1280x900`) & Mobile (`390x844`): KaTeX renders with zero unparsed `$` or red error spans, `canonical-builder` mounts (`data-mounted="1"`) and updates $\Sigma m$/$\Pi M$/SOP/POS on bit click and preset click, Quick Checks auto-grade on click, 0 console/page errors, 0px horizontal overflow.
