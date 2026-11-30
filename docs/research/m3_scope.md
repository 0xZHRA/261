# Scope: M3 — Chapters `v6..v10` (Verilog 1–2, Combinational Design, Arithmetic, MSI Functional Blocks)

## Architecture
- Milestone M3 authors 5 standalone HTML lesson fragments inside `C:\Users\acer\.gemini\antigravity\scratch\teamwork_tmp\coe202_repo\sections\v6..v10\page_vK.html`.
- Each fragment conforms to `playground/templates/section_lesson.example.html`, `playground/prompts/01_LESSON_WRITER_PROMPT.md`, `playground/reference/LESSONS_LEARNED_AND_PITFALLS.md`, and passes `playground/scripts/verify_lesson.py vK <path> none`.
- Interactive widgets are mounted declaratively via `<div class="coe-widget-card" data-widget="<widget_id>" data-title="..."></div>` (no inline `<script>` inside `page_vK.html`).

## Feature Inventory
Every M3 feature from `PROJECT.md` assigned to a sub-milestone:
| # | Feature | Description | Milestone | Source |
|---|---------|-------------|-----------|--------|
| 10 | `v6`: Verilog Part 1 — Structural & Dataflow (W6, L11, L11.5, V53) | Modules, ports, `wire` vs `reg`, vectors, gate-level primitives (output-first!), instantiation (positional/named), `#delay`, `assign`, testbench & ModelSim flow + `data-widget="verilog1-tracer"` + 3–6 SVGs + worked examples (incl. T261 M2 Q1) | M3a | `04-Verilog 1_3.pdf`, `Lecture1.ppt`, `coe202_exam2_bank.json`, T261 M2 Q1 |
| 11 | `v7`: Combinational Circuit Design Procedure (W7, L18) | 5-step procedure, code converters (BCD-to-XS3, Bin-to-Gray, Gray-to-Binary), BCD-to-7-seg decoder (CC/CA + invalid BCD X), iterative design + `data-widget="comb-7seg-lab"` + 3–6 SVGs + worked examples | M3a | `07 - Combinational Circuits Design.pdf`, `Comb_Logic.pdf`, `261-COE202_Guide.pdf` L13/L18 |
| 12 | `v8`: Arithmetic Circuits, Signed Numbers & Delay (W7–8, L18–23, V45–47) | HA/FA, RCA parallel pre-logic vs sequential carry-chain delay (M2 Q3a `22ns*N` trap!), CLA ($P_i, G_i$), Magnitude Comparators, Signed reps (SM, 1's, 2's, sizing/sign-ext), Adder-Subtractor & Overflow ($V=C_n\oplus C_{n-1}$), Contraction ($A-4B-1=A+(4B)'$ M2 Q3b), Signed+Unsigned Comparator trick (M2 Q6) + `data-widget="arithmetic-rca-sim"` + 3–6 SVGs + worked examples (incl. M2 Q2/Q3/Q6) | M3b | `08 - Arithmetic Circuits - Lecture Notes.pdf`, `Arithmetic_Circuits_Study_Guide.pdf`, `HA_FA.pdf`, `CLA.pdf`, `Comparator.pdf`, `Sign_Rep.pdf`, `Cmp_Arith.pdf`, `261-COE202_Guide.pdf` L13–L17, T261 M2 |
| 13 | `v9`: MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX (W9–10, L24–28, V44, V48) | Decoders ($2\times4, 3\times8, 4\times16$, active-low/high), hierarchical decoder trees (strictly 3 decoders + external `EN`, M2 Q4a), decoder + OR vs NOR/NAND min-gate choice (M2 Q4b), Binary & Priority Encoders (valid $V$, MSB/LSB), MUXes & MUX trees, Shannon expansion & K-map column-order trap (`11` vs `10`, M2 Q5a), DEMUX, combined MSI examples + `data-widget="msi-decoder-mux-sim"` + 3–6 SVGs + worked examples (incl. M2 Q4/Q5) | M3c | `09 - Functional Blocks 2.pdf`, `Dec_Enc.pdf`, `MUX_DEMUX.pdf`, `MSI_Examples.pdf`, `261-COE202_Guide.pdf` L18–L21, T261 M2 |
| 14 | `v10`: Verilog Part 2 — Behavioral Combinational Modeling (W11–13, L29.1–29.2) | Operators & precedence (`+` before `<<`!), `always @(*)`, blocking `=`, `if/else`, `case/casez/casex`, inferred latch prevention, behavioral Adder/Comparator/ALU/MUX/Encoder/Decoder/7-Seg, worked old-exam Verilog problems + `data-widget="verilog2-behavioral-sim"` + 3–6 SVGs + worked examples | M3d | `10 - Verilog 2.pdf`, `Introduction_to_Verilog_-_Lecture2_Old_Exams.pdf`, `Introduction to Verilog - Lecture2.ppt` |

## Milestones
| # | Name | Scope (Disjoint Write Ownership) | Dependencies | Status |
|---|------|----------------------------------|--------------|--------|
| M3a | `v6` & `v7` (Verilog 1 & Comb Design) | `sections/v6/page_v6.html`, `sections/v7/page_v7.html` | none | IN_PROGRESS (`92f67ef7-a30f-4ddc-a03e-ea68e0d59839`) |
| M3b | `v8` (Arithmetic, Signed & Delay) | `sections/v8/page_v8.html` | none | IN_PROGRESS (`106307bd-94d9-4515-b489-bed85228fdba`) |
| M3c | `v9` (MSI Functional Blocks) | `sections/v9/page_v9.html` | none | IN_PROGRESS (`5dec28d4-13fc-4c95-aa44-96975894b2c6`) |
| M3d | `v10` (Verilog Part 2 Behavioral) | `sections/v10/page_v10.html` | none | IN_PROGRESS (`8e16a9e5-89f6-45b9-bfff-f48d8196162c`) |

## Interface Contracts
- `sections/vK/page_vK.html` must preserve existing `<section class="topic-page-unit topic-page" id="page-vK" style="display: none;">`, `.page-header`, `.lesson-video-block`, and `.lesson-footer-nav` matching `course_config.json`.
- Interactive widget placeholders: `<div class="coe-widget-card" data-widget="<id>" data-title="..."></div>` (`verilog1-tracer`, `comb-7seg-lab`, `arithmetic-rca-sim`, `msi-decoder-mux-sim`, `verilog2-behavioral-sim`).
- Every SVG `<marker id="...">` prefixed with `vK-` (`v6-`, `v7-`, `v8-`, `v9-`, `v10-`).
- Every chapter must pass `python C:\Users\acer\Desktop\Automation\Academic\playground\scripts\verify_lesson.py vK <path> none` and an isolated `%TEMP%` Playwright browser check (zero console errors, KaTeX & SVG rendering, desktop 1280px & mobile 390px 0px overflow).
