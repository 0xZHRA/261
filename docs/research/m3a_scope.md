# Scope: M3a — Chapters `v6` (Verilog Part 1) & `v7` (Combinational Circuit Design Procedure)

## Architecture
- Milestone M3a authors two standalone HTML lesson fragments inside `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo`:
  - `sections\v6\page_v6.html` (`#page-v6`, widget `verilog1-tracer`, marker prefix `v6-`)
  - `sections\v7\page_v7.html` (`#page-v7`, widget `comb-7seg-lab`, marker prefix `v7-`)
- Strictly conforms to `playground/prompts/01_LESSON_WRITER_PROMPT.md`, `playground/templates/section_lesson.example.html`, `playground/reference/LESSONS_LEARNED_AND_PITFALLS.md`, and passes `playground/scripts/verify_lesson.py`.

## Feature Inventory
| # | Chapter | Scope & Key Requirements | Status |
|---|---------|--------------------------|--------|
| 10 | `v6` | Verilog Part 1 — Structural & Dataflow: syntax/lexical rules, `module`/`endmodule`, ports (`input`/`output`/`inout`), `wire` vs `reg`, vectors `[msb:lsb]` & bit-slicing, gate primitives (output-first!), positional vs named `.port(sig)` instantiation, `#delay` propagation (`#2`), continuous `assign`, testbench (`initial`, `$monitor`, `$finish`) & ModelSim flow, T261 M2 Q1a/Q1b pitfalls, `verilog1-tracer` widget, 3–6 SVGs (`v6-`), worked examples, `.why`, `.trap-compare-grid`, `.exam-five-box`, 2x2 `.quick-check` | IN_PROGRESS |
| 11 | `v7` | Combinational Circuit Design Procedure: 5-step procedure, code converters (BCD-to-XS3, Bin-to-Gray, Gray-to-Bin, invalid BCD don't-cares 10..15), BCD-to-7-seg decoder (CC active-high vs CA active-low, `a..g` mapping, don't-cares vs blanking), iterative/bit-slice concept, `comb-7seg-lab` widget, 3–6 SVGs (`v7-`), worked examples, `.why`, `.trap-compare-grid`, `.exam-five-box`, 2x2 `.quick-check` | IN_PROGRESS |

## Interface Contracts
- Preserve `<section class="topic-page-unit topic-page" id="page-vK" style="display: none;">`, `.page-header`, `.lesson-video-block`, and `.lesson-footer-nav` matching `course_config.json`.
- Pure declarative `<div class="coe-widget-card" data-widget="..." data-title="..."></div>` (no inline `<script>`).
- Verify via `verify_lesson.py v6 <path> none` and `v7 <path> none`, plus isolated `%TEMP%` Playwright check (desktop 1280px & mobile 390px 0px overflow, zero console errors, KaTeX & SVG rendering).
