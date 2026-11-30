# Blueprint & Starter Kit Analysis (`Academic\playground`)

**Inspected Root:** `C:\Users\acer\Desktop\Automation\Academic\playground`
**Git State:** Branch `main` at commit `2fc5d59` (`origin` = `https://github.com/0xZHRA/playground.git`), clean working tree.

---

## 1. Directory Tree

```text
playground/
├── .gitignore
├── AGENT_HANDOFF.md                     # 6-phase SOP, non-negotiable user preferences, course_config reference
├── ARCHITECTURE.md                      # 8 technical subsystems in templates/portal_shell.html
├── README.md                            # Overview & 60-second quickstart
├── prompts/
│   ├── 01_LESSON_WRITER_PROMPT.md       # System/task prompt for parallel vK lesson authoring
│   ├── 02_EXAM_BANK_EXTRACTOR_PROMPT.md # Exam bank extraction rules + JSON/JS schema
│   └── 03_UI_QA_AUDIT_PROMPT.md         # Desktop/Mobile screenshot QA checklist
├── reference/
│   └── LESSONS_LEARNED_AND_PITFALLS.md  # Windows PowerShell, KaTeX, CSS, YouTube, perf, theme pitfalls
├── scripts/
│   ├── init_course_portal.py            # Scaffolds index.html, sections/v1..vN/, bank stubs, .nojekyll
│   ├── assemble_portal.py               # UTF-8 safe splicer for sections/v1..vN -> index.html
│   ├── verify_lesson.py                 # Strict mechanical Fix 1+2 HTML/KaTeX/SVG validator per vK
│   ├── verify_portal.py                 # Full-portal CI gate (themes, all v1..vN, SVG markers, node --check)
│   ├── test_video_progress.js           # Node VM unit tests for YouTube slot persistence & pre-seek guard
│   └── cdp_screenshot_audit.js          # Headless Chrome/Edge CDP audit (1280x900 + 390x844)
└── templates/
    ├── portal_shell.html                # Single-file HTML5/CSS/JS shell (7,830 lines)
    ├── course_config.example.json       # Declarative config schema (EE 201 example)
    ├── section_lesson.example.html      # Gold-standard lesson section (MATH 201 §13.7, 857 lines)
    ├── video_block.example.html         # Single/multi-video top block snippet
    └── exam_bank.example.js             # Sample window.COURSE_BANK entry
```

---

## 2. Portal Architecture, Routing & Navigation

- **Zero-build single-file architecture:** `index.html` + `course_bank.js` + `course_bank.json` + `.nojekyll` (+ optional `figures/*.png`). Designed for both GitHub Pages HTTPS and offline `file://` usage.
- **Top Sticky Navigation (`.top-nav-bar`, `portal_shell.html:3404-3470`):**
  - Left: `.brand-group` (`{{COURSE_CODE}}` + `{{EXAM_BADGE}}`) and Topic Selector button (`#btnTopicSelect` -> opens `#topicsModalOverlay`).
  - Right (`.nav-right-controls`):
    - `.tab-switch`: `Notes` (`#btnNotes` -> `switchTab('notes')`) and `Exam Bank` (`#btnExams` -> `switchTab('exambank')` with `{{TOTAL_QUESTIONS}} Qs` badge).
    - Theme Picker (`#themePickerWrap`): 5-theme menu (`#themePickerMenu`).
    - Profile Pill (`#btnProfileSwitch`): `pass` / `pine` / `full` (`localStorage` + optional `KV_BASE` sync; disabled cleanly when `kv_base_url: ""` and `auth_enabled: false`).
  - Mobile (`@media (max-width: 640px)`, `portal_shell.html:1821-1903`): packs cleanly into 2 rows (`<= 92px`), hides `.exam-bank-badge` and `.profile-sync-text`, shows `.profile-sync-dot`.
- **View Switching & URL Routing:**
  - `switchTab(tab)` (`portal_shell.html:4736-4787`) toggles `#notesView` vs `#exambankView`, sets `.main-wrapper` max-width (`860px` for Notes, `960px` for Exam Bank), stops playing YouTube iframes, lazily calls `initExamBank()` or `renderTopicMath("page-" + portalState.activeTopic)`, restores per-view scroll, and persists to `localStorage` (`{{STORAGE_PREFIX}}_portal_state_v1`).
  - `switchTopic(topicId)` (`portal_shell.html:4671-4734`) validates `/^v([1-9]\d*)$/`, shows `#page-vK`, hides others, stops hidden videos, renders KaTeX lazily, and updates modal selection + scroll position.
  - Query param `?tab=notes|exambank|exams` handled on `DOMContentLoaded` (`portal_shell.html:6287-6291`).
- **Implication for `Major 2 Review` Page (R5):**
  - `verify_portal.py` (line 81) iterates over all `<section class="topic-page-unit topic-page" id="page-vN">` elements and runs `verify_lesson.audit()` on each.
  - Therefore, `Major 2 Review` should **not** be disguised as an irregular `page-vN` if its structure differs from a chapter lesson (e.g., graded paper crops, deduction list, no lecture video); instead, adding a dedicated top-level view (`#major2View`) + tab button (`#btnMajor2`, calling `switchTab('major2')` and `renderTopicMath('major2View')`) — OR extending `switchTab` + mobile navbar width checks — keeps `verify_portal.py` clean while giving 1-click access from anywhere in the portal. Must verify `desktopNavH <= 62` and `390px` mobile width (`0px` overflow) via `cdp_screenshot_audit.js`.

---

## 3. Scroll Progress Bar Analysis (R4)

`templates/portal_shell.html` **already includes** a minimalistic scroll progress bar:
- **HTML (`portal_shell.html:3402`):** `<div id="scrollProgressBar"></div>` placed immediately above `<nav class="top-nav-bar">`.
- **CSS (`portal_shell.html:313-324`):**
  ```css
  #scrollProgressBar {
      position: fixed;
      top: 0;
      inset-inline-start: 0;
      height: 2.5px;
      background: var(--accent, var(--text-primary));
      width: 0%;
      z-index: 9999;
      pointer-events: none;
      transition: width 0.1s ease-out;
  }
  ```
- **JS (`portal_shell.html:4615-4659`):** `updateProgressBar()` calculates `(scrollY / (scrollHeight - innerHeight)) * 100` clamped to `[0, 100]` using `requestAnimationFrame` throttling and a `400ms` cached `scrollHeight` window, invalidated (`cachedScrollHeight = 0`) inside `switchTopic()` and `switchTab()` and refreshed after `applyScroll()`.
- **Identified Edge Cases to Harden for R4:**
  1. `content-visibility: auto; contain-intrinsic-size: auto 520px;` on `.page-stream > .section-card:not(:first-child)` (`portal_shell.html:4070-4073`) and expanding `<details>` boxes cause `document.documentElement.scrollHeight` to change dynamically. Adding invalidation on `resize` and `<details>` `toggle` events (or computing `scrollHeight` directly on scroll since `rAF` already throttles to 1/frame) ensures exact 0% -> 100% tracking without 400ms lag.
  2. When adding a `#major2View` tab (if implemented as a 3rd tab), `switchTab('major2')` must reset `cachedScrollHeight = 0`, save/restore scroll position, and call `applyScroll(...)` so `updateProgressBar()` updates immediately.
  3. Add `#scrollProgressBar { display: none !important; }` inside `@media print` if not already hidden, so printed sheets do not show a fixed bar.
  4. Verify via Playwright/CDP across Notes, Exam Bank, and Major 2 Review that `scrollY = 0` gives `0%` width and scrolling to `scrollHeight - innerHeight` gives `100%` width.

---

## 4. Styling, CSS & HTML Conventions (`Fix 1 + Fix 2`)

- **5 Polarity-Authentic Themes:** `light` (Studio Paper), `sepia` (Warm Parchment), `dark` (Carbon OLED), `tokyo-night`, `gruvbox-dark`. Set atomically via `data-theme`, `data-scheme` (`light`|`dark`), and `style.colorScheme`. All 5 must define all 18 `PORTAL_VARS` and 8 `PAPER_VARS` (`verify_portal.py:26-36`).
- **Lesson HTML Building Blocks (`#lesson-readability-patch`, `portal_shell.html:4044-4204`):**
  - Outer wrapper: `<section class="topic-page-unit topic-page" id="page-vK" style="display: block|none;">`
  - Header: `<header class="page-header">` with `.page-meta-badge`, `h1.page-title`, `p.page-desc`, `.teleport-strip` (`.teleport-chips` with `teleportTo(...)` buttons matching element IDs in the section).
  - Body container: `<div class="page-stream">` containing:
    - Top `.section-card.lesson-video-block` (`id="vK-video"`).
    - `<div class="prior-knowledge-box lesson"><h3>What You Already Know</h3>...</div>`
    - Concept cards: `<div class="section-card concept-card" id="vK-sec-...">` with `<div class="body-text lesson">`.
    - Mandatory block classes: `.block-title` (never `<h4>` inside `.formula-box`), `.example` (with `.problem`, `.step`, `.answer`), `.why`, `.formula-box`, `.quick-check` (exact 4 direct child `<div>` inside `.options` + `<details class="quick-check-details">` + `.quick-check-ans` starting with `<strong>Answer: (X)`), `.trap-compare-grid` (`.trap-wrong` / `.trap-right`), `.exam-five-box` (`.exam-five-list`), `<span class="source-tag">`, `.note-diff-line`.
  - **Prohibited:** Inline spacing styles (`style="margin-top:..."`), legacy classes (`worked-example-card`, `example-meta`, `problem-statement`, `final-ans-box`, `solution-steps`, `solution-step`, `verify-box`, `quick-check-card`, `quick-check-q`, `quick-check-opts`), paragraph-style examples (`<p><strong>Example...`), >4 sentences per `<p>` inside `.lesson`, and page/exercise/figure numbers outside `<span class="source-tag">`.

---

## 5. KaTeX, SVG & Interactive Widget Conventions

- **KaTeX (`0.16.9` CDN, `portal_shell.html:56-58, 5563-5595`):**
  - Delimiters: `$$...$$`, `$...$`, `\(...\)`, `\[...\]`.
  - Strict rules checked by `verify_lesson.py`: balanced `$`/`$$`/`{}`, zero control chars (`\x08`, `\x0c`, `\x0d`, `\t`), zero corrupted `rac{` / `ight)` macros, no `\frac`/`\dfrac`/`\sqrt` or `>38`-char expressions inside inline `$...$`, no side-by-side equations via `\qquad` or `\text{or}` inside single `$$...$$` (unless `aligned`/`cases`/`vmatrix`/`bmatrix`/`pmatrix`), zero raw Unicode math (`∇ ∂ ∫ ∬ ∭ √ ≈ ≠ ≤ ≥ ± × ⟨ ⟩ ₓ ᵧ ₀ ₁ ₂ ₃`) outside `<svg>`, and no bare currency `$` pairs in prose.
- **SVG Diagrams (`verify_lesson.py:250-273`, `verify_portal.py:101-115`):**
  - Wrapped in `<div class="svg-figure-card">...<div class="svg-legend">...</div><p class="svg-caption">...</p></div>`.
  - Default `verify_lesson.py` expects `3..6` SVGs per lesson (overridable via `--min-svgs` / `--max-svgs`).
  - Every `<marker id="...">` must be prefixed with `vK-` and be globally unique across `index.html`; all `url(#...)` refs must resolve.
  - `.svg-caption` must be 100% plain text (no `$`, `\`, numeric `2/3`, or figure/page numbers).
  - Use `fill="currentColor"` for neutral text and `<tspan dy="3" font-size="9">...</tspan>` instead of Unicode `ₓ`/`ᵧ`.
- **Interactive Widgets:**
  - Built-in: `enhanceLessonInteractivity()` upgrades `.quick-check` to auto-grading 2×2 buttons, injects `Practice X.Y (N Qs) →` chip and `.lesson-footer-nav`.
  - Custom lesson widgets (e.g., interactive binary/base converter, truth-table/K-map solver, gate/adder delay simulator, MUX/decoder tracer, FSM state stepper): place inline HTML controls inside `.section-card` and JS inside `<script>` (or a dedicated script block) — all inline `<script>` blocks are syntax-checked by `verify_portal.py` via `node --check`. Keep custom interactive widgets lightweight so startup DOM nodes stay `< 45,000` and mobile `390px` width has `0px` overflow.

---

## 6. Validation Commands & Deployment Conventions

1. **Scaffold:** `python scripts/init_course_portal.py --config <course_config.json> --out <dir>`
2. **Per-Section Validation:** `python scripts/verify_lesson.py vK <dir>/sections/vK/page_vK.html <block|none> [--min-examples N] [--min-whys N] [--min-svgs N] [--allow-no-video]`
3. **Assemble:** `python scripts/assemble_portal.py --portal <dir>/index.html --sections <dir>/sections`
4. **Full CI Gate:**
   - `python scripts/verify_portal.py --portal <dir>/index.html [--allow-no-video]`
   - `node scripts/test_video_progress.js --html <dir>/index.html`
   - `node scripts/cdp_screenshot_audit.js --html <dir>/index.html --out <dir>/_qa_shots` (delete `_qa_shots` before committing)
   - `node --check <dir>/<bank_js_file>`
5. **Commit & Live Deployment:**
   - Required Git author: `0xZHRA <95636416+0xZHRA@users.noreply.github.com>`
   - Include empty `.nojekyll` at repo root; cache-bust `course_bank.js?v=...`.
   - Sibling portal `0xZHRA/Math201` deploys via GitHub Pages from `main` branch `/` (`https://0xzhra.github.io/Math201/`).
