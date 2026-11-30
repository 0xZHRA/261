# M3d (`v10`) Blueprint, Scaffold, Widget, SVG & Verification Analysis

**Target Deliverable:** `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v10\page_v10.html`
**Topic:** `Ch10. Verilog Part 2 — Behavioral Combinational Modeling` (Weeks 11–13, `chapter_group: "Final"`)

---

## 1. Exact Structural Contract (`page_v10.html`, `course_config.json`, `index.html`)

### 1.1 Outer Wrapper (`verify_lesson.py:161-165`, `assemble_portal.py:43-46`)
Because `v10` is not `v1`, `display_mode` MUST be `none`. The file MUST begin and end with these exact character sequences (no leading/trailing junk):
```html
<section class="topic-page-unit topic-page" id="page-v10" style="display: none;">
...
</section>
```

### 1.2 `<header class="page-header">` (`page_v10.html:2-17`, `course_config.json:417-423`)
Preserve `.page-meta-badge`, `<h1 class="page-title">`, and `<p class="page-desc">` matching `course_config.json` (`topics[9]`):
```html
    <header class="page-header">
        <div class="page-meta-badge">CONCEPT MASTERCLASS &bull; SECTION Ch10</div>
        <h1 class="page-title">Ch10. Verilog Part 2 — Behavioral Combinational Modeling</h1>
        <p class="page-desc">Weeks 11–13 — Operators, `always @(*)`, `if/else`, `case`, Inferred Latches, MUX, Encoders &amp; ALU</p>
        <div class="teleport-strip">
            <span class="teleport-label">Jump to section:</span>
            <div class="teleport-chips">
                <button class="teleport-chip" onclick="teleportTo('v10-video')">Lecture Video</button>
                <button class="teleport-chip" onclick="teleportTo('v10-sec-1')">&sect;1 Operators &amp; Precedence</button>
                <button class="teleport-chip" onclick="teleportTo('v10-sec-2')">&sect;2 always @(*) &amp; Latches</button>
                <button class="teleport-chip" onclick="teleportTo('v10-sec-3')">&sect;3 if/else vs case</button>
                <button class="teleport-chip" onclick="teleportTo('v10-sec-4')">&sect;4 Combinational Designs</button>
                <button class="teleport-chip" onclick="teleportTo('v10-formulas')">Master Formulas</button>
                <button class="teleport-chip" onclick="teleportTo('v10-traps')">Exam Traps</button>
                <button class="teleport-chip" onclick="teleportTo('v10-examples')">Worked Examples</button>
                <button class="teleport-chip" onclick="teleportTo('v10-summary')">5 Exam Takeaways</button>
            </div>
        </div>
    </header>
```
- **Teleport contract (`verify_lesson.py:339-342`):** Every `teleportTo('v10-...')` target ID MUST exist as an `id="..."` inside `page_v10.html`.
- Note on `.page-desc`: Starter `page_v10.html:5` uses verbatim `course_config.json:421` subtitle (`Weeks 11–13 — Operators, \`always @(*)\`, \`if/else\`, \`case\`, Inferred Latches, MUX, Encoders &amp; ALU`). Keep it clean (zero page numbers, zero `$` signs). Note `enhanceLessonInteractivity()` (`index.html:7617-7625`) automatically appends `<button class="teleport-chip teleport-chip-practice">Practice Ch10 (N Qs) →</button>` inside `.teleport-chips`.

### 1.3 Top `.lesson-video-block` (`page_v10.html:20-38` & `sections/v10/video_block.html:1-19`)
Paste **byte-for-byte verbatim** at the top of `<div class="page-stream">`:
```html
        <!-- LECTURE VIDEO BLOCK -->
        <div class="section-card lesson-video-block" id="v10-video">
            <div class="lesson-video-header">
                <div class="lesson-video-heading">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                    <span>Lecture Video &bull; Ch10. Verilog Part 2 — Behavioral Combinational Modeling</span>
                </div>
                <div class="lv-tabs-row"><button type="button" id="v10-vtab-0" class="lv-tab-btn active" data-title="L29.1: Verilog Operators, Always Block &amp; Behavioral Adder" onclick="selectLessonVideo(this, 'c89Sy0hZrhw', 0, 'v10-vm-0')">Video 1: L29.1: Verilog Operators, Always Block &amp; Behavioral Adder (47:36)</button><button type="button" id="v10-vtab-1" class="lv-tab-btn" data-title="L29.2: If/Case, ALU, MUX, Encoders &amp; 7-Segment" onclick="selectLessonVideo(this, 'TH5bpe28_84', 0, 'v10-vm-1')">Video 2: L29.2: If/Case, ALU, MUX, Encoders &amp; 7-Segment (38:04)</button></div>
            </div>
            <div class="lesson-video-player">
                <button type="button" class="lv-poster-btn" onclick="loadLessonVideoFrame(this.closest('.lesson-video-block'), 'c89Sy0hZrhw', 0)" aria-label="Play L29.1: Verilog Operators, Always Block &amp; Behavioral Adder">
                    <img src="https://img.youtube.com/vi/c89Sy0hZrhw/hqdefault.jpg" alt="L29.1: Verilog Operators, Always Block &amp; Behavioral Adder" loading="lazy" />
                    <span class="lv-play-pill"><svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true"><path d="M8 5v14l11-7z"/></svg><span>Play Lecture Here</span></span>
                </button>
            </div>
            <div class="lesson-video-meta">
                <div class="lv-meta-pane" id="v10-vm-0" style="display: block;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L29.1: Verilog Operators, Always Block &amp; Behavioral Adder</strong> (47:36) &mdash; Verilog operators, precedence, always @(*) sensitivity, and behavioral combinational circuits.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=c89Sy0hZrhw" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div><div class="lv-meta-pane" id="v10-vm-1" style="display: none;"><div class="lv-summary-row"><div class="lv-cover-line"><strong>L29.2: If/Case, ALU, MUX, Encoders &amp; 7-Segment</strong> (38:04) &mdash; Procedural if/else and case statements, avoiding inferred latches, and ALU/7-seg modeling.</div><a class="lv-yt-ext" href="https://www.youtube.com/watch?v=TH5bpe28_84" target="_blank" rel="noopener noreferrer">Watch on YouTube &nearr;</a></div><div class="lv-no-ts-note">Full topic lecture (no chapter timestamp index provided).</div></div>
            </div>
        </div>
```
- **Do NOT invent timestamps** (`01_LESSON_WRITER_PROMPT.md:31`). Both videos have `start_sec: 0` and `.lv-no-ts-note`.

### 1.4 `.lesson-footer-nav` Contract (`index.html:7611-7671`)
- **Important Observation:** Neither `sections/v10/page_v10.html` nor `templates/section_lesson.example.html` contains a static `.lesson-footer-nav`.
- Instead, `index.html:7626-7670` (`enhanceLessonInteractivity()`) dynamically appends `<nav class="lesson-footer-nav" aria-label="Lesson Navigation">` to `#page-v10 > .page-stream` on `DOMContentLoaded` (`← 9. Ch9 MSI Blocks`, `Practice Ch10 in Exam Bank (N Qs)`, `11. Ch11 Sequential & FSMs →`).
- **Requirement:** Do **NOT** hardcode a static `.lesson-footer-nav` inside `page_v10.html`; ensure `<div class="page-stream">` directly wraps the video block, `.prior-knowledge-box.lesson`, `.section-card` blocks, and `.exam-five-box` so `enhanceLessonInteractivity()` injects the live footer cleanly.

---

## 2. Exhaustive `verify_lesson.py` & Blueprint Rules Checklist

Every rule below is mechanically enforced by `playground/scripts/verify_lesson.py` (and `01_LESSON_WRITER_PROMPT.md` / `LESSONS_LEARNED_AND_PITFALLS.md`):

| # | Rule Category | Exact Constraint | Code Reference |
|---|---|---|---|
| 1 | Outer Wrapper | Starts `<section class="topic-page-unit topic-page" id="page-v10" style="display: none;">` and ends `</section>` | `verify_lesson.py:161-165` |
| 2 | Video Block | Contains `id="v10-video"` and `lesson-video-block` | `verify_lesson.py:167-169` |
| 3 | Tag Balance | All non-void HTML & SVG tags (`<defs>`, `<marker>`, `<text>`, `<tspan>`, `<g>`, `<div>`, `<p>`, `<pre>`, `<code>`, `<table>`) closed cleanly | `verify_lesson.py:41-71, 171-176` |
| 4 | `.lesson` Class | EVERY `.body-text` MUST be `class="body-text lesson"`, EVERY `.prior-knowledge-box` MUST be `class="prior-knowledge-box lesson"` | `verify_lesson.py:178-183` |
| 5 | Banned Legacy Classes | Zero `worked-example-card`, `example-meta`, `problem-statement`, `final-ans-box`, `solution-steps`, `solution-step`, `verify-box`, `quick-check-card`, `quick-check-q`, `quick-check-opts`. Also avoid inline margin/padding `style="..."` | `verify_lesson.py:185-192`, `01_LESSON_WRITER_PROMPT.md:48` |
| 6 | `.example` Blocks | At least `6` `<div class="example">` blocks (`--min-examples 6`). Each MUST have `.block-title`, `.problem`, `>=1` `.step`, and `.answer`. ZERO `<p><strong>Example` / `<p><strong>Tiny Example` | `verify_lesson.py:194-203` |
| 7 | `.why` Blocks | At least `3` `<div class="why">` blocks (`--min-whys 3`). Each MUST have `<div class="block-title">`. ZERO `<p><strong>Why It Works` | `verify_lesson.py:205-212` |
| 8 | `.formula-box` | At least `2` `<div class="formula-box">` blocks. Each MUST have `<div class="block-title">` and MUST NOT contain `<h4>`. Any `Theorem X.Y` mentioned in prose must be defined in a `.formula-box` title | `verify_lesson.py:214-232` |
| 9 | `.quick-check` | At least `2` `<div class="quick-check">` blocks (recommend 4). Each MUST have `<div class="block-title">`, exactly `1` `<div class="options">` with **exactly 4 direct child `<div>`s** (for 2×2 grid), and `<details class="quick-check-details">` with `.quick-check-ans` starting `<strong>Answer: (X)...` (`index.html:7588` regex `/\(([A-D])\)/`) | `verify_lesson.py:234-248`, `index.html:4355, 7582-7608` |
| 10 | `.svg-figure-card` | `3..6` `<div class="svg-figure-card">` blocks (`--min-svgs 3 --max-svgs 6`). Each MUST contain `<svg>`, `<div class="svg-legend">`, and `<p class="svg-caption">`. Every `<marker id="...">` MUST start with `v10-` and be unique. `.svg-caption` MUST be 100% plain text (zero `$`, zero `\`, zero `\d+/\d+` fractions like `4/1` or `1/0`, zero page/fig numbers) | `verify_lesson.py:250-273`, `01_LESSON_WRITER_PROMPT.md:100-105` |
| 11 | KaTeX & Code `$` Trap | Balanced `$$...$$` and `$...$` (outside `<svg>`). Zero control chars (`\x08,\x0c,\x0d,\t`), zero `rac{`/`ight)`, balanced `{}` in `$$...$$`, no side-by-side formulas via `\qquad` or `\text{or/and}` outside `aligned`/`cases`/`matrix`. Inline `$...$` MUST NOT contain `\frac`/`\dfrac`/`\sqrt` and MUST be `<= 38` chars. **VERILOG CRITICAL:** `split_math()` does NOT skip `<pre>`/`<code>` — NEVER put bare `$` (such as `$display` or `$monitor`) anywhere in prose or `<pre><code>`! Also escape `<` as `&lt;`, `>` as `&gt;`, `&` as `&amp;` in all Verilog code and prose (`<=`, `<<`, `A < B`) so `TagBalanceChecker` never sees `<` as a malformed HTML tag! | `verify_lesson.py:118-145, 274-306` |
| 12 | Unicode Math Ban | Zero raw Unicode math (`∇ ∂ ∫ ∬ ∭ √ ≈ ≠ ≤ ≥ ± × ⟨ ⟩ ₓ ᵧ ₀ ₁ ₂ ₃`) outside `<svg>`. Inside `<svg>`, avoid `ₓ`/`ᵧ`/subscript Unicode — use `<tspan dy="3" font-size="9">...</tspan><tspan dy="-3">` | `verify_lesson.py:33-37, 307-311`, `LESSONS_LEARNED_AND_PITFALLS.md:19-20` |
| 13 | Paragraph Length | Max `<= 4` sentences per `<p>` inside `.lesson` (aim for 1–3). Put `<pre>` blocks OUTSIDE `<p>` so periods/dots don't miscount sentences | `verify_lesson.py:313-326` |
| 14 | Source Tags | `>= 3` `<span class="source-tag">...</span>` tags. Zero page/exercise/figure numbers (`p.`, `pp.`, `page`, `Ex.`, `Exercise`, `Fig.`, `Figure`, `Notes p.`) outside `<span class="source-tag">` | `verify_lesson.py:328-338` |
| 15 | Required Sections | `.prior-knowledge-box.lesson`, core concept cards (`v10-sec-1..4`), `#v10-formulas`, `#v10-traps` (`.trap-compare-grid` with `.trap-wrong` & `.trap-right`), `#v10-examples`, `#v10-summary` (`.exam-five-box` + `<ol class="exam-five-list">`) | `01_LESSON_WRITER_PROMPT.md:28-44`, `page_v10.html:40-100` |

### 2.1 Critical CSS Observations from `index.html` for Verilog Code & Tables
1. **No bare `<pre>` style in `index.html`:** `index.html` has `0` global `pre` CSS rules; `.coe-w-pre` and `.coe-w-mono` are injected by `js/interactive_widgets.js:26,35` (`background: var(--bg-body); border: 1px solid var(--border-subtle); border-radius: 8px; padding: 10px 12px; font-size: 12.5px; line-height: 1.55; overflow-x: auto; max-width: 100%; color: var(--text-primary); white-space: pre;`). Use `<pre class="coe-w-pre coe-w-mono"><code>...</code></pre>` for all multi-line Verilog code listings!
2. **Tables in `.lesson`:** Wrap every Verilog operator/truth/7-seg table in `<div class="coe-w-scroll"><table class="coe-widget-table">...</table></div>` (`index.html:2028-2050`) so tables adapt to all 5 themes and scroll cleanly inside `.section-card` on `390px` mobile without overflowing the viewport.
3. **`.trap-compare-grid` on `390px` mobile:** `.trap-wrong` and `.trap-right` (`index.html:4265-4280`) do not set `min-width: 0`. Keep any `<pre class="coe-w-pre coe-w-mono">` inside `.trap-wrong`/`.trap-right` to short lines (`<= 34` chars) or use inline `<code>...</code>` with `<br/>` so mobile grid tracks never exceed `390px`.

---

## 3. Interactive Widget Deep Dive: `verilog2-behavioral-sim`

### 3.1 Declarative Mount Markup (`interactive_widgets.js:2352, 2358-2386`)
Place this empty declarative card inside `page_v10.html` (e.g., at the end of `§2` or `§3` right after explaining `always @(*)`, `if/else`, `case`, and latch prevention — NO inline `<script>` inside `page_v10.html`):
```html
<div class="coe-widget-card" data-widget="verilog2-behavioral-sim" data-title="Interactive Lab: always @(*), Priority vs. Case, Latches &amp; Precedence"></div>
```
- `data-widget="verilog2-behavioral-sim"` → calls `mountVerilog2BehavioralSim(el, el.dataset)` (`interactive_widgets.js:1783-1915`).
- `data-title="..."` → sets `.coe-widget-title` (fallback: `'Verilog Pt.2 Behavioral always @(*) & Latch Detector'`).
- `.coe-widget-badge` → `'Ch 10 · Behavioral & Latch'`.

### 3.2 Exact Modes, Controls & State Machine (`interactive_widgets.js:1784-1915`)
Initial state: `{ preset: 'mux', omitDefault: false, sel: 3, a: 5, b: 3, op: 0, req: [0, 1, 0, 1], prevOut: 9 }`.

1. **Mode 1: `4:1 MUX case` (`preset: 'mux'`)**
   - Control: `<select data-v2-f="sel">` (`0..3`, initial `3`).
   - Code shown: `always @(*) begin case (sel) 2'd0: Y = A; 2'd1: Y = B; 2'd2: Y = A ^ B; default: Y = 4'd0; endcase end` (with `A=5`, `B=3`).
   - When `Omit else/default: ON (Bug)` is toggled and `sel = 3`: `assigned = false`, `Y` retains `prevOut` (e.g. `5` if `sel=0` was visited first, or `9` initially) and prints `⚠ INFERRED LATCH RISK` (`sel=3 hit NO case arm and default was omitted -> Y retains prevOut=...`).
   - **Pedagogical insight for prose:** Even when `sel = 0` is currently selected with `Omit else/default: ON`, the widget still flags `⚠ INFERRED LATCH RISK` because hardware synthesis inspects *all* reachable paths of `case(sel)`, not only the currently active test vector.

2. **Mode 2: `Priority Encoder if/else` (`preset: 'penc'`)**
   - Controls: 4 bit-toggle buttons `req[3]`, `req[2]`, `req[1]`, `req[0]` (initial `req = [0, 1, 0, 1]`, meaning `req[3]=0, req[2]=1, req[1]=0, req[0]=1`).
   - Code shown: `if (req[3]) Y = 2'd3; else if (req[2]) Y = 2'd2; else if (req[1]) Y = 2'd1; else if (req[0]) Y = 2'd0; else Y = 2'd0;`.
   - Demonstrates **priority masking** (`req[2]=1` beats `req[0]=1` → `Y=2`) and **missing-`else` latch** when all `req` bits are `0` with `Omit else/default: ON`.

3. **Mode 3: `ALU + Precedence` (`preset: 'alu'`)**
   - Controls: `A` (`0..15`, initial `5`), `B` (`0..15`, initial `3`), `op` (`0..3`, initial `0`).
   - Code shown: `2'd0: Y = A + B; 2'd1: Y = A - B; 2'd2: Y = (A << 1) + A; default: Y = 4'd0;`.
   - Live precedence comparison in status output:
     - Correct `(A << 1) + A`: with `A = 5`, `(5 << 1) + 5 = 10 + 5 = 15` (`4'b1111`).
     - Buggy `A << 1 + A`: because `+` has **higher precedence** than `<<`, Verilog parses `A << (1 + A) = 5 << 6 = 320`, which truncates in 4 bits to `320 & 0xF = 0`!
   - With `op = 3` and `Omit else/default: ON`: latch retains `prevOut`.

### 3.3 Recommended Guided Experiments in Lesson Prose
Right above/below the widget card, include a short **"Try This in the Simulator (3 Quick Experiments)"** guide:
- **Experiment 1 (Catch a Latch Live):** On `4:1 MUX case`, pick `sel = 0` (`Y = 5`), turn `Omit else/default: ON (Bug)`, then change `sel` to `3` — watch `Y` stay frozen at `5` instead of `0`.
- **Experiment 2 (Verify Priority Order):** Switch to `Priority Encoder if/else`. Notice both `req[2]` and `req[0]` are `1`, yet `Y = 2`. Toggle `req[2]` to `0` so `req[0]` wins (`Y = 0`), then toggle `req[0]` to `0` with `Omit else/default: ON` to see `4'b0000` trigger a latch.
- **Experiment 3 (Test `+` vs `<<` Precedence):** Switch to `ALU + Precedence`, keep `A = 5`, and choose `op = 2` — compare `(5 << 1) + 5 = 15` against the unparenthesized trap `5 << 1 + 5 = 0` (4-bit truncation of `320`).

---

## 4. Concrete SVG Designs for `v10` (5 Diagrams, `3..6` Allowed)

All SVGs use `viewBox="0 0 640 ..."`, `role="img"`, `fill="currentColor"` for neutral labels, `fill-opacity="0.13"` for theme-safe boxes across all 5 themes, `<tspan>` for subscripts (zero Unicode `ₓ`/`ᵧ`/`₀`..`₃`), `<marker id="v10-...">` unique prefixes, `.svg-legend`, and 100% plain-text `.svg-caption`.

| # | Placement | Title & Concept | `viewBox` | `v10-` Marker IDs | Plain-Text Caption Check |
|---|---|---|---|---|---|
| 1 | `§1` Operators & Precedence | **Precedence Trap: `A << 1 + A` vs `(A << 1) + A`** — Two side-by-side parse trees (`A = 5`): left (red `#dc2626`) evaluates `1 + 5 = 6` first giving `5 << 6 = 320` (4-bit `0`); right (green `#16a34a`) evaluates `5 << 1 = 10` first giving `10 + 5 = 15`. Bottom bar shows key precedence tiers (`! ~` → `* / %` → `+ -` → `<< >>` → `< <= > >=` → `== ===` → `& ^ |` → `&& ||` → `?:`) | `0 0 640 250` | `v10-arrRed1`, `v10-arrGreen1` | Plain text only (write `"A shifted left by one plus A"` / `"four-bit"`, no `$`, `\`, or `4/1`) |
| 2 | `§2` `always @(*)` & Latches | **Incomplete `always @(*)` (Inferred Latch) vs Complete Combinational Logic** — Left panel shows missing `else`/`default` synthesizing a gated D-latch (`D`, `Enable`, feedback hold loop, red warning); right panel shows pre-assigned default / full `else` synthesizing a pure combinational gate/MUX network (no memory loop, green check) | `0 0 640 245` | `v10-arrRed2`, `v10-arrGreen2`, `v10-arrBlue2` | Plain text only |
| 3 | `§3` `if/else` vs `case` | **Priority Chain (`if / else if`) vs Parallel MUX (`case` / `casez`)** — Left panel shows cascaded 2-to-1 MUXes (`req[3]` overrides `req[2]`, `req[1]`, `req[0]`, longer critical path); right panel shows parallel 4-to-1 MUX (`sel[1:0]` selects all 4 arms in 1 stage) plus `casez` wildcard bit-mask inset (`4'b1???`) | `0 0 640 245` | `v10-arrOrange3`, `v10-arrBlue3` | Plain text only (write `"two-to-one"` and `"four-to-one"`, NEVER `2/1` or `4/1`!) |
| 4 | `§2` / `§4` Blocking `=` Order | **Blocking `=` Top-to-Bottom Execution in `always @(*)`** — Left shows correct order (`t1 = A & B;` → `t2 = ~C;` → `Y = t1 | t2;`) where `Y` gets new `t1, t2`; right shows swapped order (`Y = t1 | t2;` first!) reading stale `t1, t2` and causing a simulation mismatch / unintended latch dependency | `0 0 640 215` | `v10-arrGreen4`, `v10-arrRed4` | Plain text only |
| 5 | `§4` Combinational Building Blocks | **Behavioral Adder `{Cout, Sum}` & BCD-to-7-Segment Mapping** — Left shows 5-bit concatenation `{Cout, Sum[3:0]} = A + B + Cin` preventing carry loss; right shows `bcd[3:0] -> case(bcd) -> seg[6:0]` with labeled 7-segment diagram displaying digit `5` (`a,c,d,f,g` lit) and `default` blanking | `0 0 640 245` | `v10-arrBlue5`, `v10-arrTeal5` | Plain text only |

---

## 5. Recommended Lesson Outline & Pedagogical Flow (`page_v10.html`)

1. **`<header class="page-header">`** + **`#v10-video`** (verbatim).
2. **`<div class="prior-knowledge-box lesson">`**: Connects `v6` (`module`, `wire`, `assign`, structural gates) and `v8`/`v9` (adders, comparators, MUX, priority encoder, decoder, 7-seg) to behavioral modeling in `v10`.
3. **`#v10-sec-1` — Operators, Bit-Widths, Concatenation & Precedence Traps**:
   - Intuition + full operator precedence table (`.coe-w-scroll` + `.coe-widget-table`) covering arithmetic, bitwise (`~ & | ^`), logical (`! && ||`), reduction (`&a |a ^a`), relational/equality (`< <= == != === !==`), shift (`<< >>`), `{a, b}` & `{N{x}}`, and ternary `?:`.
   - Diagram 1 (`Precedence Trap`), `.formula-box` (Operator Rules & Reduction/Logical vs Bitwise), tiny `.example` (evaluating `4'b1010 & 4'b1100` vs `&&`, `&4'b1101`, `{2{2'b01}}`), `.why` (why `+` binds tighter than `<<`), `Quick Check 1`.
4. **`#v10-sec-2` — `always @(*)`, `reg` Declaration, Blocking `=` & Latch Prevention**:
   - Multi-angle explanation: (1) Intuition ("`reg` in Verilog means procedural variable, NOT automatically a flip-flop!"), (2) Concrete step-by-step trace of `always @(*)` re-evaluating on any RHS change + blocking `=` top-to-bottom execution, (3) Complete vs incomplete path analysis.
   - Diagram 2 (Latch vs Pure Combinational) + Diagram 4 (Blocking `=` order), `.formula-box` (3 Golden Rules for Combinational `always @(*)`), tiny `.example` (fixing a missing `else` / incomplete sensitivity list), `.why` (why missing a branch synthesizes a memory element), `Quick Check 2`.
5. **`#v10-sec-3` — `if / else if / else`, `case / casez / casex` & Live Simulator**:
   - Priority (`if/else if`) vs parallel (`case`), exact 4-state `case` (`0,1,x,z`) vs `casez` (`?`/`z` wildcard) vs `casex` (`x`/`z` wildcard danger in simulation).
   - Diagram 3 (`if/else` chain vs `case` parallel MUX), `.formula-box` (`case` vs `casez` vs `casex` & Synthesis Rules), embedded `<div class="coe-widget-card" data-widget="verilog2-behavioral-sim" ...></div>` + 3 guided experiments, tiny `.example` (priority encoder with `casez`), `.why` (why `casez` is safer than `casex`), `Quick Check 3`.
6. **`#v10-sec-4` — Standard Behavioral Combinational Designs**:
   - Step-by-step templates for: `{Cout, Sum} = A + B + Cin` & Adder/Subtractor, Magnitude Comparator, 4-op ALU, `N:1` MUX, Priority Encoder, Decoder with Enable & Active-Low outputs, BCD-to-7-Segment (`seg[6:0]`).
   - Diagram 5 (`{Cout, Sum}` & 7-Seg), `.formula-box` (Behavioral Module Templates), tiny `.example` (`{Cout, Sum}` bit-width sizing), `.why` (why 4-bit `A + B` drops `Cout` without 5-bit LHS), `Quick Check 4`.
7. **`#v10-formulas`** — Master Formulas & Behavioral Syntax Reference (`.formula-box` blocks).
8. **`#v10-traps`** — 5 Classic Exam Traps (`.trap-compare-grid`): (1) `+` before `<<` precedence, (2) missing `else`/`default` → inferred latch, (3) thinking `reg` always means flip-flop, (4) bitwise `&`/`|` vs logical `&&`/`||` on multi-bit buses, (5) `case` matching `x`/`z` literally vs `casez` + incomplete sensitivity list `always @(a)` missing `b`.
9. **`#v10-examples`** — 4–5 graduated `.example` blocks grounded in local COE 202 Verilog Pt.2 lecture notes and old-exam problems (Explorer 1's source analysis).
10. **`#v10-summary`** — `.section-card.exam-five-box` with `<ol class="exam-five-list">` (5 takeaways).

---

## 6. Verification Commands & Isolated `%TEMP%` Playwright Recipe

### 6.1 Exact `verify_lesson.py` Command
```powershell
python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py v10 C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v10\page_v10.html none
```
Must exit `0` with `LESSON AUDIT PASSED for v10`.

### 6.2 Isolated `%TEMP%` Playwright Verification Recipe (No `cdp_screenshot_audit.js`, No Port `9341`)
Python Playwright (`playwright.sync_api`) is installed and verified (`py pw ok`). Do NOT use `cdp_screenshot_audit.js` or port `9341`. Instead, run a self-contained Python script (written to `%TEMP%\v10_pw_verify.py` or deleted after use) that:
1. Creates a temporary staging folder `tmp_dir = tempfile.mkdtemp(prefix="v10_pw_")` under `%TEMP%`.
2. Reads `coe202_repo\index.html`, replaces ONLY `<section class="topic-page-unit topic-page" id="page-v10" ...>...</section>` with `coe202_repo\sections\v10\page_v10.html`, and writes `tmp_dir/index.html` (UTF-8).
3. Copies `coe202_repo\js\interactive_widgets.js` to `tmp_dir/js/interactive_widgets.js` and writes a minimal `tmp_dir/course_bank.js` (`window.COURSE_BANK = [];`) — or copies `coe202_repo\course_bank.js` if present.
4. Starts Python's `ThreadingHTTPServer(("127.0.0.1", 0), ...)` serving `tmp_dir` on an OS-assigned ephemeral free port (avoiding port `9341` completely).
5. Launches Chromium via `playwright.sync_api`:
   - **Desktop (`1280x900`)**: Opens `http://127.0.0.1:<port>/index.html?topic=v10&tab=notes` (`wait_until="networkidle"`).
     - Asserts `console` error count `== 0` and `pageerror` count `== 0`.
     - Asserts `#page-v10` is visible (`display !== 'none'`) and `#page-v10 .katex` count `> 0` (KaTeX rendered).
     - Asserts every `<svg>` in `#page-v10` has `width > 0 && height > 0`, and all `marker-end="url(#...)"` IDs start with `v10-` and resolve inside `#page-v10`.
     - Asserts `#page-v10 .lesson-footer-nav` was dynamically injected by `enhanceLessonInteractivity()`.
     - Asserts `[data-widget="verilog2-behavioral-sim"]` has `data-mounted="1"`, then clicks:
       - `[data-v2-omit]` → asserts `"INFERRED LATCH RISK"` appears.
       - `[data-v2-pre="penc"]`, toggles `[data-v2-req="2"]` → asserts `Y = 0` (`req[0]` now wins).
       - `[data-v2-pre="alu"]`, selects `op = "2"` → asserts `Y = 15 (1111)` and `(5<<1)+5` / `320` precedence explanation appears.
     - Clicks a `.qc-opt-btn` inside `#page-v10 .quick-check` → asserts `.qc-status-row` renders and `<details>` opens.
     - Tests scroll progress bar: scrolls to `0` (`width == 0%`) and bottom (`>= 99%`).
     - Cycles all 5 themes (`light`, `sepia`, `dark`, `tokyo-night`, `gruvbox-dark`) with zero console errors.
     - Asserts `document.documentElement.scrollWidth <= 1280`.
   - **Mobile (`390x844`)**: Resizes viewport to `390x844`, cycles `mux` / `penc` / `alu` widget presets, and asserts `document.documentElement.scrollWidth <= 390` (`0px` horizontal overflow!).
6. Stops the HTTP server and deletes `tmp_dir` (`shutil.rmtree(tmp_dir, ignore_errors=True)`) in `finally`.
