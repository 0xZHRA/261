# Handoff Report: Technical & Blueprint Investigation for Chapter `v4` (`sections/v4/page_v4.html`)

**Core Summary:** Chapter `v4` (`Ch4. Gate Timing, Universal Gates & XOR/Parity`) must wrap cleanly in `<section class="topic-page-unit topic-page" id="page-v4" style="display: none;">` with NO nested `<section>` tags, preserve the exact 3-video `.lesson-video-block` (`eiNIfxmXAys`, `2hvbQ-QkYvk`, `hBY3H3d2vEk`), omit static `.lesson-footer-nav` (injected dynamically at runtime by `index.html`), mount `<div class="coe-widget-card" data-widget="gate-timing-sim" data-title="..."></div>` cleanly inside `.body-text.lesson`, and satisfy every Fix 1+2, KaTeX, SVG (`v4-` markers, 3–6 figures), and citation rule enforced by `verify_lesson.py`.

---

## 1. Observation

### 1.1 Scaffold, Config & Footer Contract (`sections/v4/page_v4.html`, `sections/v4/video_block.html`, `course_config.json`, `index.html`)
- **`sections/v4/page_v4.html:1-101`** and **`index.html:4792-4892`** both contain the exact starter scaffold for `v4`:
  - Outer wrapper: `<section class="topic-page-unit topic-page" id="page-v4" style="display: none;">` ... `</section>`.
  - `.page-header`:
    - `.page-meta-badge`: `CONCEPT MASTERCLASS &bull; SECTION Ch04`
    - `h1.page-title`: `Ch4. Gate Timing, Universal Gates &amp; XOR/Parity`
    - `p.page-desc`: `Week 4 — Propagation Delay, Hazards, Tri-State Buffers, Universal NAND/NOR &amp; XOR/XNOR Parity Trees`
  - **`.lesson-video-block` (`sections/v4/video_block.html:1-19`, `sections/v4/page_v4.html:21-38`, `course_config.json:134-168`)**:
    - `topics[3]` in `course_config.json`: `vid: "v4"`, `section: "Ch04"`, `short_title: "4. Ch4 Timing & Other Gates"`, `chapter_group: "M1"`, with 3 videos (`duration: ""`, `start_sec: 0`, `timestamps: []`):
      1. `v4-vtab-0` -> `v4-vm-0`: `eiNIfxmXAys` — `"L10: Propagation Delay & Timing Diagrams"` (`"Gate propagation delays, signal skew, and physical gate timing behavior."`)
      2. `v4-vtab-1` -> `v4-vm-1`: `2hvbQ-QkYvk` — `"L16: Universal NAND/NOR 2-Level & Multilevel"` (`"Implementing arbitrary logic using only NAND or only NOR gates (2-level and multilevel bubble pushing)."`)
      3. `v4-vtab-2` -> `v4-vm-2`: `hBY3H3d2vEk` — `"L17: XOR/XNOR, Odd/Even Functions & Parity"` (`"XOR/XNOR properties, odd/even functions, and parity generation and checking."`)
- **`.lesson-footer-nav` (`index.html:7610-7671`, `SHORT_TITLES` at `6230-6244`, `TOPIC_TO_SECTION` at `7444-7497`)**:
  - `sections/v4/page_v4.html` contains **no** static `.lesson-footer-nav`.
  - On `DOMContentLoaded`, `enhanceLessonInteractivity()` (`index.html:7611-7671`) iterates `i = 1..13`, appends a `.teleport-chip-practice` chip (`Practice Ch04 (0 Qs) →`) to `.teleport-chips`, and if `!stream.querySelector('.lesson-footer-nav')`, appends `<nav class="lesson-footer-nav" aria-label="Lesson Navigation">` with:
    - Prev button: `← 3. Ch3 Canonical Forms` (`switchTopic('v3')`)
    - Middle button: `Practice Ch04 in Exam Bank (N Qs)` (`practiceSectionInBank('Ch04')`)
    - Next button: `5. Ch5 Karnaugh Maps →` (`switchTopic('v5')`)
- **Assembly constraint (`playground/scripts/assemble_portal.py:28-50`)**:
  - `assemble_portal.py:36` slices each section using `end = html.find('</section>', start) + len('</section>')`. Therefore, **no nested `<section>` tags** may appear inside `page_v4.html`.

### 1.2 `gate-timing-sim` Widget Contract (`js/interactive_widgets.js:719-901`, `2342-2415`, `index.html:1924-2050`, `6420-6422`, `7715-7717`)
- **Registry key**: `'gate-timing-sim': mountGateTimingSim` (`js/interactive_widgets.js:2346`).
- **Auto-mount lifecycle**:
  - `js/interactive_widgets.js:2408-2414` calls `mountAll()` on `DOMContentLoaded` (or immediately if ready).
  - `index.html:7715-7717` calls `window.COE202Widgets.mountAll()` on `DOMContentLoaded`.
  - `index.html:6420-6422` (`switchTopic`) and `6475-6477` (`switchTab`) call `window.COE202Widgets.mountInContainer(curNote)`.
  - `mountInContainer` sets `data-mounted="1"` so each `[data-widget]` mounts exactly once.
- **Attributes read by `mountGateTimingSim(el, data)`**:
  - `data-widget="gate-timing-sim"` (required).
  - `data-title="..."` (optional; falls back to `'Gate Propagation Delay & Static-1 Hazard Simulator'` at line `721`).
  - No other `data-*` attributes are read.
- **Rendered DOM, modes, controls, and mobile/theme behavior**:
  - Calls `renderShell(el, title, 'Ch 4 · Timing & Hazards', body)` (`lines 58-66, 883`), rendering `.coe-widget-header` (`.coe-widget-title` + `.coe-widget-badge`) and `.coe-widget-body`.
  - **3 mode toggle buttons (`[data-gt-mode]`, lines `866-868`)**:
    1. `hazard` (`1. Static-1 Hazard (AB+A'C)`, default): simulates $F = AB + A'C$ with $B=1, C=1$. Lanes: `A (input)`, `A' (t_INV)`, `P1 = A·B`, `P2 = A'·C`, `F_ideal`, `F_actual`. Shades the glitch interval where `F_actual !== F_ideal` with `var(--status-err-bg)`.
    2. `cascade` (`2. 3-Gate Cascade`): simulates $Y = (A \cdot B)' \oplus C$ with $B=1$ and $C$ stepping at $25\text{ ns}$, showing critical path delay `t_AND + t_OR`.
    3. `nand2` (`3. NAND-NAND vs AND-OR`): compares 2-level `AND-OR` vs `NAND-NAND` for $F = A\cdot B + C$ ($B=1$, $C$ stepping at $35\text{ ns}$).
  - **4 range sliders (`[data-gt-rng]`, lines `871-874`)**:
    - `tInv`: `0..8` ns (default `4`)
    - `tAnd`: `1..8` ns (default `3`, labeled `t_AND / NAND`)
    - `tOr`: `1..8` ns (default `3`, labeled `t_OR / XOR`)
    - `pulseStart`: `5..25` ns (default `15`, with `pulseEnd = 40`, labeled `A edge`)
  - **Responsive & theme styling**:
    - Sliders sit in `.coe-w-grid` (`repeat(auto-fit, minmax(150px, 1fr))`, collapses to `1fr` at `@media (max-width: 560px)` in `js/interactive_widgets.js:53`).
    - Waveform `<svg class="coe-w-svg" viewBox="0 0 640 <svgH>" style="min-width:520px;">` sits inside `.coe-w-scroll` (`max-width: 100%; overflow-x: auto;` in `index.html:2029-2032`), preventing page-level overflow on `390px` viewports while keeping `.coe-widget-card` constrained (`max-width: 100%; overflow: hidden;` in `index.html:1938-1939`, padding `14px 12px` at `<=640px` in `index.html:1924-1926`).
    - Uses semantic theme variables (`--accent`, `--text-primary`, `--text-secondary`, `--text-muted`, `--border-subtle`, `--status-ok`, `--status-err`, `--status-err-bg`) compatible with all 5 themes (`light`, `sepia`, `dark`, `tokyo-night`, `gruvbox-dark`).

### 1.3 `verify_lesson.py` & Blueprint Rules (`playground/scripts/verify_lesson.py:1-376`, `prompts/01_LESSON_WRITER_PROMPT.md:1-112`, `reference/LESSONS_LEARNED_AND_PITFALLS.md:1-49`)
Every mechanical check in `verify_lesson.py` was verified verbatim:
1. **Prefix/suffix (`lines 161-165`)**: Must start with `<section class="topic-page-unit topic-page" id="page-v4" style="display: none;">` and end with `</section>`.
2. **Video block (`167-169`)**: Must contain `id="v4-video"` and `lesson-video-block`.
3. **Tag balance (`171-176`)**: Balanced HTML tags; `<tspan>` is not in `VOID_TAGS` (`lines 42-46`) so `<tspan>...</tspan>` must be explicitly closed.
4. **`.lesson` class (`178-183`)**: Every `.body-text` and every `.prior-knowledge-box` must include `lesson` in its class list.
5. **Legacy classes (`185-192`)**: Zero occurrences of `worked-example-card`, `example-meta`, `problem-statement`, `final-ans-box`, `solution-steps`, `solution-step`, `verify-box`, `quick-check-card`, `quick-check-q`, `quick-check-opts`.
6. **`.example` blocks (`194-203`)**: Count `>= 6` (default `--min-examples 6`); each must contain `class="block-title"`, `class="problem"`, `class="step"`, and `class="answer"`. Zero `<p><strong>Example...` or `<p><strong>Tiny Example...` paragraph examples.
7. **`.why` blocks (`205-212`)**: Count `>= 3` (default `--min-whys 3`); each must have `class="block-title"`. Zero `<p><strong>Why It Works...`.
8. **`.formula-box` blocks (`214-232`)**: Count `>= 2`; each must have `class="block-title"` and zero `<h4`. Any `Theorem X.Y` mentioned outside `<svg>` must appear inside a `.formula-box` `<div class="block-title">`.
9. **`.quick-check` blocks (`234-248`)**: Count `>= 2`; each must have `class="block-title"`, `<details` (`.quick-check-details`), and exactly 1 `<div class="options">` containing **exactly 4 direct child tags** (`<div>(A) ...</div>`..`<div>(D) ...</div>`). Plus `index.html:7587-7597` requires `.quick-check-ans` to begin with `<strong>Answer: (X)...` (where `X` in `A..D`) so auto-grading detects the correct choice.
10. **SVGs (`250-272`)**: `3 <= count <= 6` `.svg-figure-card` blocks (`--min-svgs 3`, `--max-svgs 6`). Every `<marker id="...">` must start with `v4-` and be globally unique; every `marker-end/start/mid="url(#...)"` must resolve (`verify_portal.py:109-114`). Each `.svg-figure-card` must have `.svg-legend` and `<p class="svg-caption">...</p>` where `.svg-caption` has **zero** `$`, **zero** `\`, and **zero** `\d+\s*/\s*\d+` numeric fractions (write `"two-thirds"`, `"NAND-NOR"`, etc. in words). Inside `<svg><text>`, use `<tspan dy="3" font-size="9">...</tspan><tspan dy="-3">` instead of Unicode subscripts (`ₓ`, `ᵧ`, `₀..₃`) and use `fill="currentColor"` for neutral labels.
11. **KaTeX math (`274-311`)**:
    - Balanced `$$...$$` and `$...$` outside `<svg>`.
    - Zero control chars `['\x08', '\x0c', '\x0d', '\t']` inside math — **critical**: do not put literal tab characters (`\t`) inside multiline `$$...$$`, and write HTML directly via `write_file` (never non-raw Python strings).
    - Zero `\brac\{` or `\bight[)\\|\]]`.
    - Balanced `{` and `}` in `$$...$$`.
    - Zero side-by-side display formulas (`\qquad` or `\text{or/and ...}` inside `$$...$$` outside `aligned`/`cases`/`vmatrix`/`bmatrix`/`pmatrix`).
    - Inside inline `$...$`: zero `\frac`, `\dfrac`, `\sqrt`, and `len(content.strip()) <= 38`.
    - Outside math and `<svg>`: zero Unicode math symbols `\u2207, \u2202, \u222b, \u222c, \u222d, \u221a, \u2248, \u2260, \u2264, \u2265, \u00b1, \u00d7, \u27e8, \u27e9, \u2093, \u1d67, \u2080, \u2081, \u2082, \u2083` (`∇ ∂ ∫ ∬ ∭ √ ≈ ≠ ≤ ≥ ± × ⟨ ⟩ ₓ ᵧ ₀ ₁ ₂ ₃`).
12. **Paragraph sentence limit (`313-326`)**: Every `<p>` inside `.lesson` (excluding `p.svg-caption`) must have `<= 4` sentences (`01_LESSON_WRITER_PROMPT.md` recommends `<= 3`). Abbreviations handled are `e.g.`, `i.e.`, `cf.`, `Dr.`, `Ex.`, `Fig.`, `p.`, `pp.`, `vs.` — avoid `etc.` mid-paragraph.
13. **Source citations (`328-337`)**: At least 3 `<span class="source-tag">...</span>` tags. Outside `<span class="source-tag">` and `<svg>`, zero matches for `Textbook p`, `p. N` / `pp. N`, `page N` / `pages N`, `Ex. N`, `Exercise N`, `Figure X.Y` / `Fig. X.Y`, or `Notes p. N`.
14. **Teleport IDs (`339-342`)**: Every `teleportTo('...')` target ID must exist inside `page_v4.html`, and chips should be ordered top-to-bottom so `updateActiveTeleportChip()` (`index.html:7499-7516`) tracks scroll accurately.

---

## 2. Logic Chain

1. From `sections/v4/page_v4.html` and `sections/v4/video_block.html` (Observation 1.1), the video block and `.page-header` baseline already exist and match `course_config.json` verbatim; only `.teleport-chips` should be expanded to match all section IDs added to `page_v4.html`, and `.lesson-footer-nav` must remain omitted from the static HTML so `enhanceLessonInteractivity()` (`index.html:7627`) generates the connected prev/bank/next footer cleanly.
2. From `js/interactive_widgets.js:719-901` (Observation 1.2), `gate-timing-sim` simulates both Static-1 hazards / propagation delay (`hazard`, `cascade`) and 2-level `NAND-NAND` vs `AND-OR` delay (`nand2`), using only `data-widget="gate-timing-sim"` and `data-title="..."`. Placing it right after the timing/hazards theory and static timing diagram (inside `§2` or at the transition from gate timing/hazards to universal gates) lets students manipulate `t_INV`, `t_AND`, `t_OR`, and the falling/rising edge immediately after seeing the static diagram.
3. From `verify_lesson.py` and `assemble_portal.py` (Observation 1.3), every structural, KaTeX, SVG, and CSS-class constraint can be satisfied on the first pass if the Worker writes `page_v4.html` directly with `write_file` (spaces only, LF newlines, no nested `<section>`), keeps 3–6 `.svg-figure-card` SVGs with `v4-` markers, keeps inline math `<= 38` chars without `\frac`/`\sqrt`, and puts all page/figure/exercise citations exclusively in `<span class="source-tag">`.

---

## 3. Exact Copy-Paste Contracts for the Worker

### 3.1 Verbatim Outer Wrapper & `.page-header` Base
```html
<section class="topic-page-unit topic-page" id="page-v4" style="display: none;">
    <header class="page-header">
        <div class="page-meta-badge">CONCEPT MASTERCLASS &bull; SECTION Ch04</div>
        <h1 class="page-title">Ch4. Gate Timing, Universal Gates &amp; XOR/Parity</h1>
        <p class="page-desc">Week 4 — Propagation Delay, Hazards, Tri-State Buffers, Universal NAND/NOR &amp; XOR/XNOR Parity Trees</p>
        <div class="teleport-strip">
            <span class="teleport-label">Jump to section:</span>
            <div class="teleport-chips">
                <button class="teleport-chip" onclick="teleportTo('v4-video')">Lecture Video</button>
                <button class="teleport-chip" onclick="teleportTo('v4-sec-1')">&sect;1 Physical Gate Specs</button>
                <button class="teleport-chip" onclick="teleportTo('v4-sec-2')">&sect;2 Timing &amp; Hazards</button>
                <button class="teleport-chip" onclick="teleportTo('v4-sec-3')">&sect;3 Tri-State &amp; Universal Gates</button>
                <button class="teleport-chip" onclick="teleportTo('v4-sec-4')">&sect;4 XOR/XNOR &amp; Parity</button>
                <button class="teleport-chip" onclick="teleportTo('v4-formulas')">Master Formulas</button>
                <button class="teleport-chip" onclick="teleportTo('v4-traps')">Exam Traps</button>
                <button class="teleport-chip" onclick="teleportTo('v4-examples')">Worked Examples</button>
                <button class="teleport-chip" onclick="teleportTo('v4-summary')">5 Exam Takeaways</button>
            </div>
        </div>
    </header>
```

### 3.2 Verbatim `.lesson-video-block` (`sections/v4/video_block.html`)
Paste verbatim at the top of `<div class="page-stream">`:
```html
        <!-- LECTURE VIDEO BLOCK -->
        <div class="section-card lesson-video-block" id="v4-video">
            <div class="lesson-video-header">
                <div class="lesson-video-heading">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    <span>Lecture Video &bull; Ch4. Gate Timing, Universal Gates &amp; XOR/Parity</span>
                </div>
                <div class="lv-tabs-row"><button type="button" id="v4-vtab-0" class="lv-tab-btn active" data-title="L10: Propagation Delay &amp; Timing Diagrams" onclick="selectLessonVideo(this, 'eiNIfxmXAys', 0, 'v4-vm-0')">Video 1: L10: Propagation Delay &amp; Timing Diagrams</button><button type="button" id="v4-vtab-1" class="lv-tab-btn" data-title="L16: Universal NAND/NOR 2-Level &amp; Multilevel" onclick="selectLessonVideo(this, '2hvbQ-QkYvk', 0, 'v4-vm-1')">Video 2: L16: Universal NAND/NOR 2-Level &amp; Multilevel</button><button type="button" id="v4-vtab-2" class="lv-tab-btn" data-title="L17: XOR/XNOR, Odd/Even Functions &amp; Parity" onclick="selectLessonVideo(this, 'hBY3H3d2vEk', 0, 'v4-vm-2')">Video 3: L17: XOR/XNOR, Odd/Even Functions &amp; Parity</button></div>
            </div>
            <div class="lesson-video-player">
                <button type="button" class="lv-poster-btn" onclick="loadLessonVideoFrame(this.closest('.lesson-video-block'), 'eiNIfxmXAys', 0)" aria-label="Play L10: Propagation Delay &amp; Timing Diagrams">
                    <img src="https://img.youtube.com/vi/eiNIfxmXAys/hqdefault.jpg" alt="L10: Propagation Delay &amp; Timing Diagrams" loading="lazy" />
                    <span class="lv-play-pill"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Play Lecture Here</span></span>
                </button>
            </div>
            <div class="lesson-video-meta">
                <div class="lv-meta-pane" id="v4-vm-0" style="display: block;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L10: Propagation Delay &amp; Timing Diagrams</strong> &mdash; Gate propagation delays, signal skew, and physical gate timing behavior.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=eiNIfxmXAys" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v4-vm-1" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L16: Universal NAND/NOR 2-Level &amp; Multilevel</strong> &mdash; Implementing arbitrary logic using only NAND or only NOR gates (2-level and multilevel bubble pushing).</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=2hvbQ-QkYvk" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v4-vm-2" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L17: XOR/XNOR, Odd/Even Functions &amp; Parity</strong> &mdash; XOR/XNOR properties, odd/even functions, and parity generation and checking.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=hBY3H3d2vEk" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div>
            </div>
        </div>
```

### 3.3 `gate-timing-sim` Widget Mount Snippet
Place inside `<div class="body-text lesson">` of `v4-sec-2` (Propagation Delay, Timing Diagrams & Static Hazards), right after the timing/hazard explanation and static timing SVG diagram:
```html
                <div class="coe-widget-card" data-widget="gate-timing-sim" data-title="Interactive Lab: Gate Propagation Delay, Static-1 Hazards &amp; NAND-NAND Timing"></div>
```
- **Do NOT** add `<script>` tags inside `page_v4.html`.
- **Do NOT** hardcode `.lesson-footer-nav` inside `page_v4.html`.

---

## 4. Recommended Section Structure for `v4`

| Order | Element / ID | Class | Purpose & Suggested Visuals |
|---|---|---|---|
| 1 | `#v4-video` | `.section-card.lesson-video-block` | Verbatim 3-tab lecture video block (`eiNIfxmXAys`, `2hvbQ-QkYvk`, `hBY3H3d2vEk`) |
| 2 | *(no id)* | `.prior-knowledge-box.lesson` | Connects Ch2–3 Boolean algebra & 2-level SOP/POS to physical gates, delays, NAND/NOR, and XOR/XNOR |
| 3 | `#v4-sec-1` | `.section-card.concept-card` | **Physical Gate Characteristics**: logic voltage thresholds ($V_{OH}, V_{OL}, V_{IH}, V_{IL}$), noise margins ($NM_H, NM_L$), fan-in & fan-out, positive vs negative logic. Includes **SVG #1** (`v4-` voltage transfer / noise margin diagram), `.formula-box`, tiny `.example`, `.why`, `.quick-check` |
| 4 | `#v4-sec-2` | `.section-card.concept-card` | **Propagation Delay, Timing Diagrams & Hazards**: $t_{PHL}, t_{PLH}, t_{pd}$, inertial vs transport delay, critical-path delay in multilevel circuits, static-1 / static-0 / dynamic hazards & redundant consensus fix. Includes **SVG #2** (`v4-` waveform timing + glitch diagram), **`gate-timing-sim` widget**, `.formula-box`, tiny `.example`, `.why`, `.quick-check` |
| 5 | `#v4-sec-3` | `.section-card.concept-card` | **Tri-State Buffers & Universal NAND/NOR Gates**: Hi-Z (`Z`), active-high/low enable, bus contention, 2-level `AND-OR` $\leftrightarrow$ `NAND-NAND` and `OR-AND` $\leftrightarrow$ `NOR-NOR`, multilevel bubble-pushing (`AND-invert` / `invert-OR` duality). Includes **SVG #3** (`v4-` tri-state bus + **SVG #4** `v4-` bubble-pushing conversion diagram), `.formula-box`, tiny `.example`, `.why`, `.quick-check` |
| 6 | `#v4-sec-4` | `.section-card.concept-card` | **XOR/XNOR, Odd/Even Functions & Parity**: XOR/XNOR identities, odd-function ($\Sigma m$ with odd popcount) vs even-function K-map checkerboard, parity generator & parity checker trees. Includes **SVG #5** (`v4-` 3-bit/4-bit parity generator & checker XOR tree), `.formula-box`, tiny `.example`, `.why`, `.quick-check` |
| 7 | `#v4-formulas` | `.section-card.concept-card` | Master Formulas (`.formula-box` blocks covering noise margins, $t_{pd}$ & critical path, universal NAND/NOR rules, XOR/XNOR & parity identities) |
| 8 | `#v4-traps` | `.section-card.concept-card` | 5 Classic Mistakes using `.trap-compare-grid` (`.trap-wrong` vs `.trap-right`): e.g. confusing $t_{PHL}/t_{PLH}$ with transition direction, dropping bubbles at inputs/outputs in NAND/NOR conversion, enabling two tri-state drivers simultaneously, treating multi-input XNOR as "even 1s" for all $n$ vs odd/even parity, omitting consensus term for static-1 hazard |
| 9 | `#v4-examples` | `.section-card.question-card` | 4–5 graduated `.example` blocks (`v4-ex-1` .. `v4-ex-5`) from textbook basics to COE 202 exam level (timing waveform trace, noise margin/fan-out calculation, multilevel NAND-only / NOR-only conversion, tri-state bus/MUX, XOR/parity generator-checker) |
| 10 | `#v4-summary` | `.section-card.exam-five-box` | `<ol class="exam-five-list">` — The 5 Things to Know for the Exam |

*(SVG count = 5, squarely within the required `3..6` range; `.example` count = 4 tiny + 4–5 worked = 8–9 `>= 6`; `.why` count = 4 `>= 3`; `.quick-check` count = 4 `>= 2`.)*

---

## 5. Caveats

- Content/syllabus source PDFs (`06 - Other Gates.pdf`, `Phys_P.pdf`, `261-COE202_Guide.pdf`, past exam banks) were not mined in this technical/blueprint investigation; a separate content investigation or the Worker must verify exact COE 202 notation, examples, and citation page numbers against the staged course PDFs before writing `<span class="source-tag">` tags.
- `TOPIC_TO_SECTION["v4"].count` in `index.html:7458` is currently `0` in the M1 shell; M5/M6 will populate final exam-bank counts during assembly.

---

## 6. Conclusion

`sections/v4/page_v4.html` has an established, consistent contract across `course_config.json`, `sections/v4/video_block.html`, `index.html`, `js/interactive_widgets.js`, `assemble_portal.py`, and `verify_lesson.py`. Building `page_v4.html` directly via `write_file` using the verbatim wrapper, verbatim 3-tab video block, `<div class="coe-widget-card" data-widget="gate-timing-sim" data-title="..."></div>`, 5 `v4-`-prefixed SVGs, Fix 1+2 semantic blocks, and strict KaTeX/citation formatting will pass both `verify_lesson.py` and isolated Playwright rendering checks on the first pass.

---

## 7. Verification Method

1. **Static Mechanical Validator (must exit `0`):**
   ```powershell
   python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py v4 C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v4\page_v4.html none
   ```
2. **Nested `<section>` & Marker Sanity Check:** Confirm zero nested `<section` tags inside `page_v4.html` (beyond line 1) and all `url(#v4-...)` refs match `<marker id="v4-...">`.
3. **Isolated Headless Playwright Verification (outside `coe202_repo`, e.g., `%TEMP%` or scratch dir):**
   - Splice `page_v4.html` into a temporary copy of `index.html` (or test via `?topic=v4` on a temp assembled copy) served over local HTTP or `file://`.
   - Test **Desktop (`1280x900`)** and **Mobile (`390x844`)** across light & dark themes:
     - `pageerror` count === `0`, console `error` count === `0`.
     - `document.documentElement.scrollWidth <= window.innerWidth` (`0px` horizontal overflow).
     - KaTeX `.katex` rendered with zero `.katex-error` nodes and no raw `$...$`/`$$...$$` leftovers.
     - `[data-widget="gate-timing-sim"]` has `data-mounted="1"`, switching all 3 modes (`hazard`, `cascade`, `nand2`) and adjusting sliders updates the SVG timing diagram and status banner cleanly.
     - Quick Checks grade `(A)`–`(D)` accurately, `.lesson-footer-nav` injects cleanly, and `#scrollProgressBar` updates `0%` -> `100%`.
