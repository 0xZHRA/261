# Handoff Report — Codebase & Blueprint Explorer (`explorer_m2_v1_r1_1`) for M2.1 (`v1`)

**Core Summary:** `sections/v1/page_v1.html` must preserve its exact root `<section ... style="display: block;">` wrapper and `.lesson-video-block` verbatim, contain **no nested `<section>` tags** and **no hardcoded `.lesson-footer-nav`** (injected at runtime by `index.html`), mount the M1 `base-converter` widget via a declarative `<div class="coe-widget-card" data-widget="base-converter" ...></div>`, and follow every Fix 1+2 HTML, SVG (`3..6`, `v1-` markers), and KaTeX rule enforced by `playground/scripts/verify_lesson.py`.

---

## 1. Observation

### 1.1 Existing `coe202_repo\sections\v1\page_v1.html` Scaffold
File: `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v1\page_v1.html` (lines 1–101):
- **Root tag (line 1 & line 101):**
  ```html
  <section class="topic-page-unit topic-page" id="page-v1" style="display: block;">
  ...
  </section>
  ```
- **`.page-header` (lines 2–17):**
  ```html
  <header class="page-header">
      <div class="page-meta-badge">CONCEPT MASTERCLASS &bull; SECTION Ch01</div>
      <h1 class="page-title">Ch1. Number Systems, Arithmetic &amp; Binary Codes</h1>
      <p class="page-desc">Weeks 1–2 — Weighted Systems, Base Conversions, Unsigned Arithmetic, BCD, Excess-3, ASCII &amp; Parity</p>
      <div class="teleport-strip">
          <span class="teleport-label">Jump to section:</span>
          <div class="teleport-chips">
              <button class="teleport-chip" onclick="teleportTo('v1-video')">Lecture Video</button>
              <button class="teleport-chip" onclick="teleportTo('v1-sec-1')">&sect;1 Core Concept</button>
              <button class="teleport-chip" onclick="teleportTo('v1-formulas')">Master Formulas</button>
              <button class="teleport-chip" onclick="teleportTo('v1-traps')">Exam Traps</button>
              <button class="teleport-chip" onclick="teleportTo('v1-examples')">Worked Examples</button>
              <button class="teleport-chip" onclick="teleportTo('v1-summary')">5 Exam Takeaways</button>
          </div>
      </div>
  </header>
  ```
  *(Note: `.teleport-chips` may add chips for `&sect;2`, `&sect;3`, ..., and interactive lab, provided EVERY `teleportTo('<id>')` matches an `id="<id>"` inside `page_v1.html`.)*
- **`.lesson-video-block` (lines 20–38 — MUST BE PRESERVED VERBATIM):**
  ```html
  <!-- LECTURE VIDEO BLOCK -->
  <div class="section-card lesson-video-block" id="v1-video">
      <div class="lesson-video-header">
          <div class="lesson-video-heading">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
              <span>Lecture Video &bull; Ch1. Number Systems, Arithmetic &amp; Binary Codes</span>
          </div>
          <div class="lv-tabs-row"><button type="button" id="v1-vtab-0" class="lv-tab-btn active" data-title="L1: Intro &amp; Weighted Number Systems" onclick="selectLessonVideo(this, 'TjVBJxnch9g', 0, 'v1-vm-0')">Video 1: L1: Intro &amp; Weighted Number Systems</button><button type="button" id="v1-vtab-1" class="lv-tab-btn" data-title="L2: Number Systems &amp; Base Conversions Pt.1" onclick="selectLessonVideo(this, 'bJHJQROELDw', 0, 'v1-vm-1')">Video 2: L2: Number Systems &amp; Base Conversions Pt.1</button><button type="button" id="v1-vtab-2" class="lv-tab-btn" data-title="L3: Number Base Conversions Pt.2" onclick="selectLessonVideo(this, 'wtfh9EbMVSU', 0, 'v1-vm-2')">Video 3: L3: Number Base Conversions Pt.2</button><button type="button" id="v1-vtab-3" class="lv-tab-btn" data-title="L4: Binary &amp; Hex Arithmetic Pt.1" onclick="selectLessonVideo(this, 'JRzJrvIh4uc', 0, 'v1-vm-3')">Video 4: L4: Binary &amp; Hex Arithmetic Pt.1</button><button type="button" id="v1-vtab-4" class="lv-tab-btn" data-title="L5: Arithmetic, BCD, Excess-3, ASCII &amp; Parity" onclick="selectLessonVideo(this, 'ZamV94fEfDw', 0, 'v1-vm-4')">Video 5: L5: Arithmetic, BCD, Excess-3, ASCII &amp; Parity</button></div>
      </div>
      <div class="lesson-video-player">
          <button type="button" class="lv-poster-btn" onclick="loadLessonVideoFrame(this.closest('.lesson-video-block'), 'TjVBJxnch9g', 0)" aria-label="Play L1: Intro &amp; Weighted Number Systems">
              <img src="https://img.youtube.com/vi/TjVBJxnch9g/hqdefault.jpg" alt="L1: Intro &amp; Weighted Number Systems" loading="lazy" />
              <span class="lv-play-pill"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Play Lecture Here</span></span>
          </button>
      </div>
      <div class="lesson-video-meta">
          <div class="lv-meta-pane" id="v1-vm-0" style="display: block;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L1: Intro &amp; Weighted Number Systems</strong> &mdash; Course introduction and positional weighted number systems (decimal, binary, octal, hexadecimal).</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=TjVBJxnch9g" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v1-vm-1" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L2: Number Systems &amp; Base Conversions Pt.1</strong> &mdash; Integer and fractional conversions between decimal, binary, octal, and hexadecimal.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=bJHJQROELDw" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v1-vm-2" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L3: Number Base Conversions Pt.2</strong> &mdash; Direct binary-octal-hex grouping and fractional conversion precision.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=wtfh9EbMVSU" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v1-vm-3" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L4: Binary &amp; Hex Arithmetic Pt.1</strong> &mdash; Binary and hexadecimal addition, subtraction, and multiplication.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=JRzJrvIh4uc" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v1-vm-4" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L5: Arithmetic, BCD, Excess-3, ASCII &amp; Parity</strong> &mdash; Binary codes (BCD 8421, Excess-3, Gray, ASCII) and error-detection parity bits.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=ZamV94fEfDw" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div>
      </div>
  </div>
  ```
- **`.lesson-footer-nav` observation:** `sections/v1/page_v1.html` does **NOT** contain `.lesson-footer-nav`. In `index.html:7610-7671`, `enhanceLessonInteractivity()` (called on `DOMContentLoaded` at `index.html:7714`) dynamically appends both `.teleport-chip-practice` to `.teleport-chips` and `<nav class="lesson-footer-nav" aria-label="Lesson Navigation">` to `.page-stream` when `!stream.querySelector('.lesson-footer-nav')`.

### 1.2 `course_config.json` Metadata for `v1`
File: `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\course_config.json` (lines 14–63):
- `vid`: `"v1"`
- `section`: `"Ch01"`
- `short_title`: `"1. Ch1 Number Systems"`
- `title`: `"Ch1. Number Systems, Arithmetic & Binary Codes"`
- `subtitle`: `"Weeks 1–2 — Weighted Systems, Base Conversions, Unsigned Arithmetic, BCD, Excess-3, ASCII & Parity"`
- `chapter_group`: `"M1"`
- `videos`: 5 videos (`TjVBJxnch9g` L1, `bJHJQROELDw` L2, `wtfh9EbMVSU` L3, `JRzJrvIh4uc` L4, `ZamV94fEfDw` L5) — all already populated in the `.lesson-video-block` above.

### 1.3 `js/interactive_widgets.js` Contract for `data-widget="base-converter"`
File: `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\js\interactive_widgets.js` (lines 20–56, 58–66, 81–335, 2342–2415):
- **Mount mechanism:**
  - `index.html:60` loads `<script src="js/interactive_widgets.js" defer></script>`.
  - `COE202Widgets.mountAll()` runs on `DOMContentLoaded` (`interactive_widgets.js:2408-2413` and `index.html:7715-7717`) and `COE202Widgets.mountInContainer(curNote)` runs in `switchTopic()` (`index.html:6420-6422`) and `switchTab('notes')` (`index.html:6475-6477`).
  - Selector: `[data-widget]` (`interactive_widgets.js:2364`).
  - Registry key: `'base-converter': mountBaseConverter` (`interactive_widgets.js:2343`).
  - Guard attribute: sets `data-mounted="1"` (`interactive_widgets.js:2370-2373`).
- **Required HTML placeholder tag in `page_v1.html`:**
  ```html
  <div class="coe-widget-card" id="v1-lab" data-widget="base-converter" data-title="Interactive Number Systems, Fractions &amp; Codes Lab"></div>
  ```
  - `data-widget="base-converter"` is mandatory.
  - `data-title="..."` is read via `el.dataset.title` / `el.getAttribute('data-title')` (`interactive_widgets.js:59, 177`).
  - Class `coe-widget-card` applies the card styling from `index.html:1930-1941` (with `@media (max-width: 640px)` padding `14px 12px` at `index.html:1924-1926`).
  - **No inline `<script>` inside `page_v1.html`** is needed or desired.
- **Rendered DOM & interactive controls inside `mountBaseConverter` (`interactive_widgets.js:175-335`):**
  - Shell: `.coe-widget-header` (`.coe-widget-title` + `.coe-widget-badge` `"Ch 1 · BigInt Exact"`) + `.coe-widget-body`.
  - Controls:
    - Text input `[data-bc-in]` (initial `"26.625"`, `style="width:140px;"`, supports `0-9`, `A-F`, optional leading `-`, optional `.` fraction).
    - Source base `<select data-bc-from>`: `10` (Dec), `2` (Bin), `8` (Oct), `16` (Hex).
    - Trace base `<select data-bc-trace>`: `2`, `8`, `16`.
    - Signed bit-width toggle buttons `[data-bc-bits="4"]` / `[data-bc-bits="8"]`.
    - Preset buttons `[data-bc-preset]`: `'26.625'`, `'19.75'`, `'-18'`, `'94'`.
  - Outputs:
    - 4-box `.coe-w-grid`: Decimal (10), Binary (2), Octal (8), Hex (16).
    - 4-box `.coe-w-grid`: BCD (8421), Excess-3, Signed (4/8-bit 2C/1C/SM), Int Parity (`P_even`, `P_odd`).
    - 2-col `.coe-w-grid-2`: Integer `&divide; traceBase` table and Fraction `&times; traceBase` table (both wrapped in `.coe-w-scroll` with `.coe-widget-table.coe-w-mono`).
  - **Mobile/Theme safety:** Injected `<style id="coe202-widgets-styles">` collapses `.coe-w-grid` and `.coe-w-grid-2` to `1fr` at `@media (max-width: 560px)` (`interactive_widgets.js:53`), wraps tables in `.coe-w-scroll` (`overflow-x: auto; max-width: 100%;`), and uses only theme CSS variables (`--bg-card`, `--bg-subtle`, `--bg-body`, `--border-subtle`, `--border-strong`, `--accent`, `--accent-primary`, `--accent-fg`, `--text-primary`, `--text-secondary`, `--text-muted`, `--status-ok*`, `--status-err*`). Note: `mountBaseConverter` produces zero `$` signs, so KaTeX will not collide with it.

### 1.4 `index.html` CSS & JS Integration Points
File: `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\index.html`:
- **Themes (lines 146–300, 2724–2793, 7352–7358):** 5 polarity-authentic themes: `light`, `sepia`, `dark`, `tokyo-night`, `gruvbox-dark`. All define `PORTAL_VARS` and `PAPER_VARS`.
- **KaTeX `0.16.9` (lines 56–58, 7311–7347):** Delimiters `$$...$$` (display), `$...$` (inline), `\(...\)`, `\[...\]`. Runs lazily on `#page-v1` via `renderTopicMath('page-v1')`.
  - `.katex { white-space: nowrap; }` (`index.html:4333`) and `.katex-display { overflow-x: auto !important; max-width: 100% !important; }` (`index.html:78-85, 4334`).
- **Readability & Lesson Classes (`#lesson-readability-patch`, lines 4315–4475, plus lines 4137–4312):**
  - `.prior-knowledge-box.lesson` (`h3` inside)
  - `.section-card.concept-card` (`id="v1-sec-..."`, `.card-header.concept-header`, `<span class="tag-pill tag-concept">`, `<h2 class="card-title section-title">`, `<div class="body-text lesson">`)
  - `.section-card.question-card` (`id="v1-examples"`, `.card-header.q-header`, `<span class="tag-pill tag-q">`, `<h2 class="card-title section-title">`, `<div class="body-text lesson">`)
  - `.section-card.exam-five-box` (`id="v1-summary"`, `.card-header.rule-header`, `<span class="tag-pill tag-rule">`, `<h2 class="card-title section-title">`, `<div class="body-text lesson">`, `<ol class="exam-five-list">`)
  - `.note-diff-line` (amber callout; `> strong:first-child`)
  - `.svg-figure-card` -> `<svg viewBox="0 0 640 ..." role="img" aria-label="...">` + `<div class="svg-legend">` (`.svg-legend-item` + `<span class="svg-swatch" style="background:...;"></span>`) + `<p class="svg-caption">`
  - `.formula-box` -> `<div class="block-title">...</div>` + prose/math + `<span class="source-tag">`
  - `.example` -> `<div class="block-title">`, `<div class="problem">`, `<div class="step">` (1+), `<div class="answer">`, `<span class="source-tag">`
  - `.why` -> `<div class="block-title">`, `<p>` / `$$...$$`, `<span class="source-tag">`
  - `.quick-check` -> `<div class="block-title">`, `<p>` stem, `<div class="options">` with exact 4 `<div>(A) ...</div>`..`<div>(D) ...</div>`, `<details class="quick-check-details"><summary>Check Answer &amp; Reason</summary><div class="quick-check-ans"><p><strong>Answer: (X)...</strong>...</p></div></details>`. Note `enhanceLessonInteractivity()` (`index.html:7585-7608`) matches `/\(([A-D])\)/` in `.quick-check-ans` and `/^\(([A-D])\)/` at the start of each `.options > div`.
  - `.trap-compare-grid` -> `<div class="trap-wrong"><span class="trap-col-label">Wrong</span>...</div>` + `<div class="trap-right"><span class="trap-col-label">Right</span>...</div>` (collapses to 1 col at `@media (max-width: 640px)`).
  - For static reference tables in `.lesson` (e.g., 4-bit Binary / BCD / Excess-3 / Gray code comparison): wrap `<table>` in `<div class="coe-w-scroll"><table class="coe-widget-table coe-w-mono">...</table></div>` (styles at `index.html:2028-2050`) so wide tables scroll inside the card instead of overflowing `390px` mobile viewports.

### 1.5 `verify_lesson.py`, `verify_portal.py`, and `assemble_portal.py` Exact Rules
Files inspected:
- `c:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py` (lines 1–376)
- `c:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_portal.py` (lines 1–139)
- `c:\Users\acer\Desktop\Automation\Academic\playground\scripts\assemble_portal.py` (lines 1–64)
- `c:\Users\acer\Desktop\Automation\Academic\playground\prompts\01_LESSON_WRITER_PROMPT.md` (lines 1–112)
- `c:\Users\acer\Desktop\Automation\Academic\playground\reference\LESSONS_LEARNED_AND_PITFALLS.md` (lines 1–49)
- `c:\Users\acer\Desktop\Automation\Academic\playground\templates\section_lesson.example.html` (lines 1–857)

Exact mechanical checks in `verify_lesson.py` for `vid="v1"`, `display_mode="block"`:
1. **Exact wrapper (`lines 161-165`):** Starts with `<section class="topic-page-unit topic-page" id="page-v1" style="display: block;">`, ends with `</section>`.
   - **Critical splicer constraint (`assemble_portal.py:36`, `verify_portal.py:89`):** Both scripts use `html.find('</section>', start)`. Therefore, **NO nested `<section>` tags** may appear anywhere inside `page_v1.html`! Use `<div>` for all inner cards.
2. **Video block (`lines 167-169`):** Must contain `id="v1-video"` and `lesson-video-block`.
3. **Balanced HTML (`lines 41-70, 171-176`):** `TagBalanceChecker` verifies every non-void tag opens/closes in LIFO order. (Void tags: `area, base, br, col, embed, hr, img, input, link, meta, param, source, track, wbr, path, circle, rect, line, polygon, polyline, ellipse`. Note `<svg>`, `<defs>`, `<marker>`, `<text>`, `<tspan>`, `<g>` are NOT void — close them explicitly.)
4. **`.lesson` class (`lines 178-183`):** Every element whose `class="..."` contains `body-text` or `prior-knowledge-box` MUST include token `lesson`.
5. **Zero legacy classes (`lines 185-192`):** Forbidden anywhere: `worked-example-card`, `example-meta`, `problem-statement`, `final-ans-box`, `solution-steps`, `solution-step`, `verify-box`, `quick-check-card`, `quick-check-q`, `quick-check-opts`.
6. **`.example` blocks (`lines 194-203`):** `>= 6` (default `--min-examples 6`). Each must contain `class="block-title"`, `class="problem"`, `class="step"`, `class="answer"`. Zero `<p><strong>Tiny Example` or `<p><strong>Example`.
7. **`.why` blocks (`lines 205-212`):** `>= 3` (default `--min-whys 3`). Each must contain `class="block-title"`. Zero `<p><strong>Why It Works`.
8. **`.formula-box` blocks (`lines 214-232`):** `>= 2`. Each must contain `class="block-title"` and zero `<h4`. Any `Theorem X.Y` mentioned outside `<svg>` must match `<div class="block-title">Theorem X.Y...</div>` in a `.formula-box`.
9. **`.quick-check` blocks (`lines 234-248`):** `>= 2`. Each must contain `class="block-title"`, exactly 1 `<div class="options">` with **4 direct child tags** (`<div>(A)...</div>`..`<div>(D)...</div>`), and `<details`.
10. **SVG diagrams (`lines 250-272`):** `3..6` `.svg-figure-card` blocks (`--min-svgs 3`, `--max-svgs 6`). Every `<marker id="...">` MUST start with `v1-` and be unique; every `marker-end="url(#...)"` / `marker-start` / `marker-mid` must resolve (`verify_portal.py:109-112`); `.svg-legend` required; `<p class="svg-caption">` required with **no `$`, no `\`, no `\d+/\d+`** (write fractions in words, e.g. `"two-thirds"`).
11. **KaTeX math (`lines 274-311`):**
    - Balanced `$$...$$`, `$...$`, and `{}` inside `$$...$$`.
    - Zero control chars (`\x08`, `\x0c`, `\x0d`, `\t`) inside math.
    - Zero `\brac\{` or `\bight[)\|\]\}]` inside math.
    - No `\qquad` or `\text{...or/and...}` joining equations on one line in `$$...$$` unless inside `\begin{aligned}`, `cases`, `vmatrix`, `bmatrix`, or `pmatrix`.
    - Inline `$...$`: zero `\frac`, zero `\dfrac`, zero `\sqrt`, and `len(content.strip()) <= 38` characters!
    - Zero raw Unicode math symbols outside `<svg>`: `∇ ∂ ∫ ∬ ∭ √ ≈ ≠ ≤ ≥ ± × ⟨ ⟩ ₓ ᵧ ₀ ₁ ₂ ₃` (`\u2207, \u2202, \u222b, \u222c, \u222d, \u221a, \u2248, \u2260, \u2264, \u2265, \u00b1, \u00d7, \u27e8, \u27e9, \u2093, \u1d67, \u2080, \u2081, \u2082, \u2083`).
12. **Paragraph length (`lines 313-326`):** Inside every `.lesson` container, every `<p>` (except `.svg-caption`) must have `<= 4` sentences (Prompt 01 targets `<= 3`). Note `verify_lesson.py:323` only exempts `e.g.`, `i.e.`, `cf.`, `Dr.`, `Ex.`, `Fig.`, `p.`, `pp.`, `vs.` from sentence-splitting — avoid `etc.`, `Ch.`, `Sec.`, `No.` inside `<p>`.
13. **Source tags & dangling refs (`lines 328-337`):** `>= 3` `<span class="source-tag">...</span>` tags. Outside `<span class="source-tag">`, NEVER match `Textbook p`, `pp?. <d>`, `pages? <d>`, `Ex. <d>`, `Exercise <d>`, `Fig(ure)? <d>.<d>`, or `Notes p. <d>`. (Always write `Example 1` rather than `Ex. 1` in titles/prose.)
14. **Teleport targets (`lines 339-342`):** Every `teleportTo('<id>')` must match an `id="<id>"` in `page_v1.html`.

---

## 2. Logic Chain

1. **Preservation vs. Replacement:** Because `index.html` already has the spliced stub of `page_v1.html` and `course_config.json` defines `v1`'s 5 lecture videos, preserving `<section ... id="page-v1" style="display: block;">`, `<header class="page-header">` (expanding `.teleport-chips` to match all `v1-sec-*`, `v1-lab`, `v1-formulas`, `v1-traps`, `v1-examples`, `v1-summary`), and the verbatim `<div class="section-card lesson-video-block" id="v1-video">` guarantees 100% compatibility with `VIDEO_PROGRESS_STATE`, `assemble_portal.py`, and `test_video_progress.js`.
2. **Dynamic Footer & Quick Check Enhancement:** Because `enhanceLessonInteractivity()` (`index.html:7611-7671`) injects `.teleport-chip-practice` and `.lesson-footer-nav` on `DOMContentLoaded`, omitting `.lesson-footer-nav` from `page_v1.html` matches the stub and `section_lesson.example.html` and prevents duplicate nav footers. Structuring `.quick-check` with 4 `<div>(A)...</div>`..`<div>(D)...</div>` options and starting `.quick-check-ans` with `<strong>Answer: (X).</strong>` activates auto-grading.
3. **Widget Integration:** Placing `<div class="coe-widget-card" id="v1-lab" data-widget="base-converter" data-title="..."></div>` inside a `.section-card.concept-card` (or directly in `.page-stream`) triggers `COE202Widgets.mountAll()` / `mountInContainer()` automatically with zero inline `<script>` in `page_v1.html`, keeping `verify_lesson.py` happy and guaranteeing responsive rendering (`<=390px` mobile via `.coe-w-grid` / `.coe-w-scroll`).
4. **KaTeX & Number-Systems Specific Traps:** Ch1 heavily uses subscripts (`(1011)_2`, `(3A.F)_{16}`), multiplication (`\times`), inequalities (`0 \le d < r`), repeating fractions, and hex symbols. Using `$...$` / `$$...$$` exclusively (never raw `×`, `≤`, `≥`, `₀`, `₁`, `₂`, `₃`, or `$FF` currency-like hex prefixes), keeping inline `$...$` strictly `<= 38` chars with zero `\frac`/`\sqrt`, and writing `page_v1.html` directly via `write_file` (not Python strings) eliminates every KaTeX error in `verify_lesson.py` and browser console checks.

---

## 3. Caveats
- **Source Content Coverage:** This exploration verified codebase, template, widget, and validator contracts only; exact COE 202 Ch1 lecture notes, textbook references, and past exam problems (for `<span class="source-tag">` and `.note-diff-line`) are covered by the Content Researcher (`explorer_m2_v1_r1_2` / course PDFs).
- **Inline Style Discipline:** `01_LESSON_WRITER_PROMPT.md` & `LESSONS_LEARNED_AND_PITFALLS.md` forbid inline spacing styles (`style="margin-top:..."`) on lesson blocks; only `style="display: block;"` on `#page-v1`, the verbatim `.lesson-video-block` styles, and `style="background:#...;"` on `.svg-swatch` spans should use `style="..."`.

---

## 4. Conclusion — Concrete Implementation Blueprint & Checklist for Worker

### Blueprint Structure for `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v1\page_v1.html`

1. **Root Wrapper:**
   - First line: `<section class="topic-page-unit topic-page" id="page-v1" style="display: block;">`
   - Last line: `</section>` (no nested `<section>` anywhere inside!).
2. **`<header class="page-header">`:**
   - Keep `.page-meta-badge` (`CONCEPT MASTERCLASS &bull; SECTION Ch01`), `h1.page-title` (`Ch1. Number Systems, Arithmetic &amp; Binary Codes`), clean `p.page-desc` (no page numbers).
   - `.teleport-chips`: chips for `v1-video`, `v1-sec-1`, `v1-sec-2`, `v1-sec-3`, `v1-sec-4`, `v1-lab` (or whichever `v1-sec-*` IDs exist), `v1-formulas`, `v1-traps`, `v1-examples`, `v1-summary` — every ID must exist in `page_v1.html`.
3. **`<div class="page-stream">`:**
   - **Video Block:** Paste `v1-video` `.section-card.lesson-video-block` verbatim from the existing `page_v1.html` lines 20–38.
   - **Prior Knowledge:** `<div class="prior-knowledge-box lesson"><h3>What You Already Know</h3>...</div>` (3–4 short sentences).
   - **Core Concept Cards (`<div class="section-card concept-card" id="v1-sec-N">` with `<div class="body-text lesson">`):**
     Suggested logical breakdown matching `course_config.json` & `SCOPE.md`:
     - `v1-sec-1`: Positional & Weighted Number Systems (Decimal, Binary, Octal, Hexadecimal; MSB/LSB, radix point, power-of-2 table).
     - `v1-sec-2`: Base Conversions — Decimal $\leftrightarrow$ Base-$r$ (polynomial expansion, repeated division for integers, repeated multiplication for fractions & repeating binary fractions) + Direct Grouping (Binary $\leftrightarrow$ Octal 3-bit, Binary $\leftrightarrow$ Hex 4-bit).
     - `v1-sec-3`: Unsigned Binary & Hexadecimal Arithmetic (binary addition/subtraction with borrow, binary multiplication, hexadecimal addition/subtraction).
     - `v1-sec-4`: Binary Codes & Error Detection (BCD 8421 + invalid codes 1010–1111, Excess-3 self-complementing property, Gray code 1-bit adjacency, ASCII 7-bit/8-bit, Even & Odd Parity bits).
     - Each card follows Prompt 01 order: short Intuition `<p>` (1–3 sentences) -> optional `.note-diff-line` -> `.svg-figure-card` (3–6 total across page) -> `.formula-box` -> tiny `.example` -> `.why` -> `.quick-check`.
   - **Interactive Lab Card (`id="v1-lab"`):**
     ```html
     <div class="section-card concept-card" id="v1-lab">
         <div class="card-header concept-header">
             <span class="tag-pill tag-concept">Interactive Lab</span>
             <h2 class="card-title section-title">Interactive Base Converter, Fraction Tracer &amp; Binary Codes Simulator</h2>
         </div>
         <div class="body-text lesson">
             <p>Test any decimal, binary, octal, or hexadecimal number (including fractions and negative values) to inspect step-by-step division and multiplication traces alongside BCD, Excess-3, and parity bits.</p>
             <div class="coe-widget-card" data-widget="base-converter" data-title="Number Systems, Fractions &amp; Codes Lab"></div>
         </div>
     </div>
     ```
   - **Master Formulas (`id="v1-formulas"`):** `.section-card.concept-card` with `.body-text.lesson` and self-contained `.formula-box` blocks (each with `<div class="block-title">`).
   - **Exam Traps (`id="v1-traps"`):** `.section-card.concept-card` with `.body-text.lesson` and 4–5 `<div class="trap-compare-grid"><div class="trap-wrong"><span class="trap-col-label">Wrong</span>...</div><div class="trap-right"><span class="trap-col-label">Right</span>...</div></div>` pairs (e.g., reading remainders top-to-bottom vs bottom-to-top, reading fraction carries bottom-to-top vs top-to-bottom, grouping binary from radix point outward vs from outer ends, BCD vs pure binary, odd vs even parity bit count).
   - **Worked Examples (`id="v1-examples"`):** `.section-card.question-card` with `.body-text.lesson` and graduated `.example` blocks (`v1-ex-1`, ...) using COE 202 problems & textbook-level problems.
   - **One-Screen Summary (`id="v1-summary"`):** `<div class="section-card exam-five-box" id="v1-summary">` with `.body-text.lesson` and `<ol class="exam-five-list">` (5 exam takeaways).
   - **Do NOT add `.lesson-footer-nav` manually** (auto-injected by `index.html:7627`).

### Pre-Flight Checklist (Pass on First Try)
- [ ] Written directly via `write_file` (never via Python string literals).
- [ ] Root `<section class="topic-page-unit topic-page" id="page-v1" style="display: block;">` ... `</section>`; zero nested `<section>` tags.
- [ ] `v1-video` block preserved verbatim from existing `page_v1.html`.
- [ ] Every `.body-text` and `.prior-knowledge-box` has class `lesson`.
- [ ] Zero legacy classes (`worked-example-card`, `quick-check-card`, etc.) and zero inline spacing styles.
- [ ] `>= 6` `.example` blocks (each has `.block-title`, `.problem`, `.step`, `.answer`), zero `<p><strong>Example`.
- [ ] `>= 3` `.why` blocks (each has `.block-title`), zero `<p><strong>Why It Works`.
- [ ] `>= 2` `.formula-box` blocks (each has `.block-title`, zero `<h4>`).
- [ ] `>= 2` `.quick-check` blocks (each has `.block-title`, 1 `.options` with 4 direct `<div>(A)..(D)` children, `<details class="quick-check-details">`, `.quick-check-ans` starting with `<strong>Answer: (X)`).
- [ ] `3..6` `.svg-figure-card` blocks; every `<marker id="v1-...">` starts with `v1-` and is unique; every `url(#...)` resolves; `fill="currentColor"` for neutral text; `<tspan>` for subscripts (no `ₓ`/`ᵧ`/`₀`..`₃`); `.svg-caption` has zero `$`, `\`, `\d+/\d+`, or page/fig numbers; `.svg-legend` present.
- [ ] KaTeX: balanced `$`/`$$`/`{}`; inline `$...$` is `<= 38` chars with zero `\frac`/`\dfrac`/`\sqrt`; stacked `$$...$$` (no side-by-side `\qquad` equations); zero raw Unicode math (`× ≤ ≥ ≠ ≈ ± ₀ ₁ ₂ ₃`); zero bare `$` hex/currency prefixes.
- [ ] Every `<p>` in `.lesson` (excluding `.svg-caption`) has `<= 4` (target `<= 3`) sentences; avoid dotted abbreviations like `etc.`, `Ch.`, `Sec.`.
- [ ] `>= 3` `<span class="source-tag">` citations; zero dangling `Textbook p`, `p. 5`, `Ex. 1`, `Fig. 1.1` outside `.source-tag`.
- [ ] All `teleportTo('...')` IDs exist in `page_v1.html`; any static reference `<table>` wrapped in `<div class="coe-w-scroll"><table class="coe-widget-table coe-w-mono">`.

---

## 5. Verification Method
1. **Single-section validator:**
   ```powershell
   python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py v1 C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v1\page_v1.html block
   ```
   Expected exit code `0`, output `LESSON AUDIT PASSED for v1`.
2. **Isolated assembly + portal/browser verification (in `%TEMP%` without mutating other chapters or `index.html` permanently unless intended):**
   - Copy `coe202_repo` (or splice into a `%TEMP%` copy of `index.html`), run `python playground\scripts\assemble_portal.py`, run `python playground\scripts\verify_portal.py --portal <tmp>\index.html --skip-lesson-content` (or check `v1` specifically) + Playwright desktop (`1280x900`) and mobile (`390x844`) check verifying:
     - `#page-v1` KaTeX renders (`document.querySelectorAll('#page-v1 .katex').length > 0`, zero `.katex-error`)
     - `[data-widget="base-converter"]` has `data-mounted="1"`, renders conversion boxes & trace tables, responds to input/preset clicks (`-18`, `19.75`)
     - All Quick Checks grade `(A)-(D)` on click
     - All `v1-` SVG markers resolve
     - `0` console/page errors and `document.documentElement.scrollWidth <= window.innerWidth` at `390px`.
3. **Invalidation conditions:** Any edit to `js/interactive_widgets.js`, `course_config.json` video IDs for `v1`, or `verify_lesson.py` rules invalidates the corresponding contract sections above.
