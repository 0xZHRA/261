# Scope: Milestone M4 (`v11..v13` — Sequential Circuits, Registers & Counters, Verilog Part 3)

## Architecture & Write Ownership
- Target Repo: `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo`
- Disjoint Writable Files:
  1. `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v11\page_v11.html`
  2. `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v12\page_v12.html`
  3. `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v13\page_v13.html`
- Read-only References: `course_config.json`, `js/interactive_widgets.js`, `playground/*`, `ORIGINAL_REQUEST.md`, `PROJECT.md`, survey reports, local PDFs/PPTs/Finals.

## Feature Inventory
| # | Feature | Description | Target File | Status |
|---|---------|-------------|-------------|--------|
| 1 | `v11`: Sequential Circuits (W11–13, L30–34) | SR/D latches, D-FF & JK/T characteristic/excitation, async Preset/Clear, `t_setup`/`t_hold`/`f_max`, Sequential Analysis, Mealy vs Moore, State Reduction & Assignment, FSM design + `seq-fsm-timing-sim` widget + 3–6 SVGs + worked Final examples | `sections/v11/page_v11.html` | PLANNED |
| 2 | `v12`: Registers & Counters (W14–15, L35–37) | Parallel/parallel-load registers (MUX vs clock gating), SISO/SIPO/PISO/PIPO & Universal Shift Register (`S1 S0`), Ripple vs Sync counters & skew, Up-Down, Enable/Load/Sync-vs-Async Clear, Custom Modulo-N & arbitrary-sequence counters + `register-counter-sim` widget + 3–6 SVGs + worked Final examples | `sections/v12/page_v12.html` | PLANNED |
| 3 | `v13`: Verilog Part 3 (W14–15, L38–40) | D-latch (`always @(en, d)`), edge-triggered D-FF, Sync vs Async Reset/Set sensitivity & priority, `<=` vs `=` (pipeline & swap trace), structural sequential circuits, Mealy/Moore FSM (`localparam`, 3-block/2-block style), Verilog registers, shift registers, up-down/modulo-N counters + `verilog3-seq-tracer` widget + 3–6 SVGs + worked Final examples | `sections/v13/page_v13.html` | PLANNED |

## Interface Contracts
- Preserve existing `<section class="topic-page-unit topic-page" id="page-vK" style="display: none;">`, `.page-header`, `.lesson-video-block`, and `.lesson-footer-nav` matching `course_config.json`.
- Embed `<div class="coe-widget-card" data-widget="<id>" data-title="..."></div>` (`seq-fsm-timing-sim`, `register-counter-sim`, `verilog3-seq-tracer`) with zero `<script>` tags inside `page_vK.html`.
- Strictly pass `python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py vK <path> none` (Fix 1+2 `.lesson` classes, balanced KaTeX, unique `vK-` SVG markers, 3–6 `.svg-figure-card`, plain-text `.svg-caption`, 2x2 `.quick-check`, `.example`, `.why`, `.trap-compare-grid`, `.exam-five-box`).
