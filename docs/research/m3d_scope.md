# Scope: M3d (`v10` — Verilog Part 2: Behavioral Combinational Modeling)

## Ownership & Target
- Sole writable deliverable: `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v10\page_v10.html`
- Read-only portal references: `course_config.json`, `js/interactive_widgets.js` (`verilog2-behavioral-sim`)

## Required Technical Coverage
1. Verilog operators & precedence traps (arithmetic, bitwise `~ & | ^`, logical `! && ||`, reduction `&a |a ^a`, relational `< <= == ===`, shift `<< >>`, concatenation `{a,b}` & replication `{N{x}}`, ternary `?:`; explicitly highlighting **`+`/`-` have HIGHER precedence than `<<`/`>>`**!).
2. Behavioral `assign` Adder (carry-out `{Cout, Sum} = A + B + Cin`), Comparator, and ALU expressions.
3. Procedural blocks: `always @(*)` (and `always @(a or b)` sensitivity-list completeness), why LHS targets inside `always` MUST be `reg` (even for combinational circuits), blocking `=` assignment order in combinational blocks.
4. `if / else if / else` and `case / casez / casex` (exact bit matching vs don't-care `?` / `z` / `x` matching, priority vs parallel synthesis).
5. Inferred Latch Prevention: missing `else`, incomplete `case` without `default`, missing sensitivity-list signals — preventing unintended latches via `default` / pre-assignment defaults.
6. Standard Behavioral Combinational Designs: Behavioral Adder/Subtractor, Magnitude Comparator, ALU, 2x1/4x1/Nx1 MUX, Binary Encoder & Priority Encoder (`if/else` vs `casez`), Decoder (with enable & active-low outputs), BCD-to-7-Segment Decoder.
7. Worked Old-Exam Verilog Problems from `Introduction_to_Verilog_-_Lecture2_Old_Exams.pdf` and COE 202 Finals (`242`, `T241`, `T232`, `T231`, `coe202_final_bank.json`, `coe202_exam2_bank.json`).

## Required Structure, Pedagogy & Verification
- Preserve `<section class="topic-page-unit topic-page" id="page-v10" style="display: none;">`, `.page-header`, `.lesson-video-block`, and `.lesson-footer-nav` matching `course_config.json`.
- Plain, supportive, step-by-step explanations with multi-angle breakdowns (Intuition + Concrete Trace + Step-by-Step Walkthrough).
- Embed `<div class="coe-widget-card" data-widget="verilog2-behavioral-sim" data-title="..."></div>`.
- Include 3–6 crisp `.svg-figure-card` SVGs with unique `v10-` prefixed `<marker id="...">` and plain-text `.svg-caption`.
- Embed worked `.example` problems, `.why`, `.trap-compare-grid`, `.exam-five-box`, and 2x2 `.quick-check` self-tests.
- Must pass `python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py v10 <path> none`, isolated `%TEMP%` Playwright check (0 console errors, KaTeX & SVG rendering, desktop 1280px & mobile 390px 0px overflow), and `teamwork_auditor` intermediate milestone audit.
