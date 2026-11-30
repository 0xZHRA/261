#!/usr/bin/env python3
"""
build_bank.py - generate course_bank.js / course_bank.json, the figures/qbank/*.png images,
and refresh the per-chapter question counts (TOPIC_TO_SECTION) inside index.html.

Every question carries both the fields the Exam Bank UI reads
(term, number, section, topic, difficulty, question, choices, correct_answer, solution)
and the portal contract fields (topicId, topicTitle, source, questionNumber,
promptHtml, solutionHtml, answerText).

Sources: "T261" items are the actual T261 Exam 2 questions (rewritten as multiple choice,
solutions from the official key). "Practice" items are exam-style practice problems
written for this portal; they are not taken from a specific past paper.

    python tools/build_bank.py
"""
from __future__ import annotations

import json
import pathlib
import re

from PIL import Image, ImageDraw, ImageFont

ROOT = pathlib.Path(__file__).resolve().parents[1]
FIG = ROOT / "figures" / "qbank"

TITLES = {
    "v1": "Number Systems, Arithmetic & Codes", "v2": "Binary Logic & Boolean Algebra",
    "v3": "Canonical & Standard Forms", "v4": "Gate Timing, Universal Gates & XOR/Parity",
    "v5": "Karnaugh Maps & Don't-Care Simplification", "v6": "Verilog Part 1 — Structural & Dataflow",
    "v7": "Combinational Circuit Design Procedure", "v8": "Arithmetic Circuits, Signed Numbers & Delay",
    "v9": "MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX",
    "v10": "Verilog Part 2 — Behavioral Combinational Modeling",
    "v11": "Sequential Circuits — Latches, FFs, Timing & FSM Design", "v12": "Registers & Counters",
    "v13": "Verilog Part 3 — Sequential, FSM, Registers & Counters",
}
SOURCE_LABEL = {"T261": "T261 Exam 2", "Practice": "Practice (exam style)"}

# (vid, term, number, difficulty, topic, question_html, [4 choices], correct_letter, solution_html)
Q = [
# ---------------- Ch01
("v1","Practice","1","Easy","Base conversion","Convert $101101.011_2$ to decimal.",
 ["45.375","45.75","44.375","45.3"],"A",
 "<p>Integer part: $32 + 8 + 4 + 1 = 45$. Fraction: $0.011_2 = 0.25 + 0.125 = 0.375$. So the value is $45.375$.</p>"),
("v1","Practice","2","Easy","Hex to octal","Convert $7B_{16}$ to octal.",
 ["$123_8$","$173_8$","$763_8$","$137_8$"],"B",
 "<p>Go through binary: $7B_{16} = 0111\\,1011_2$. Regroup in threes from the right: $1\\,111\\,011 = 173_8$. Check: $64 + 56 + 3 = 123 = 7 \\cdot 16 + 11$.</p>"),
("v1","Practice","3","Easy","Bit width","What is the minimum number of bits needed to represent the unsigned decimal number 300?",
 ["8","10","9","300"],"C",
 "<p>$2^8 = 256 \\le 300 < 512 = 2^9$, so 9 bits are needed.</p>"),
("v1","Practice","4","Medium","Excess-3 code","What is the Excess-3 code of the decimal number 72?",
 ["0111 0010","1010 0101","1001 0101","0100 1000"],"B",
 "<p>Add 3 to each digit: 7 becomes 10 (1010) and 2 becomes 5 (0101), giving 1010 0101.</p>"),
("v1","Practice","5","Medium","Unknown base","For which base $r$ is $121_r = 64_{10}$?",
 ["6","8","9","7"],"D",
 "<p>$r^2 + 2r + 1 = (r + 1)^2 = 64$, so $r + 1 = 8$ and $r = 7$. All digits (1, 2) are legal in base 7.</p>"),
("v1","Practice","6","Easy","Parity","What odd-parity bit is attached to the 7-bit data 1011001?",
 ["1","0","It depends on the MSB","Parity is not defined for 7 bits"],"A",
 "<p>The data already has four 1s (an even count). Odd parity needs the total to be odd, so the parity bit is 1.</p>"),
# ---------------- Ch02
("v2","Practice","1","Easy","Simplification","Simplify $AB + AB' + A'B$.",
 ["$A$","$A + B$","$AB$","$B$"],"B",
 "<p>$AB + AB' = A$, so the expression is $A + A'B = A + B$ (shortcut identity).</p>"),
("v2","Practice","2","Easy","Duality","What is the dual of $A(B + 0)$?",
 ["$A' + B' \\cdot 1$","$A(B + 1)$","$A + B \\cdot 1$","$A' (B' + 0)$"],"C",
 "<p>Duality swaps AND with OR and 0 with 1, without complementing variables: $A + B \\cdot 1$.</p>"),
("v2","Medium" and "Practice","3","Medium","DeMorgan","What is the complement of $F = (A + B)C'$?",
 ["$A'B' + C$","$A'B'C$","$(A' + B')C$","$A' + B' + C$"],"A",
 "<p>Bracket the groups: $F' = ((A + B) \\cdot C')' = (A + B)' + C = A'B' + C$.</p>"),
("v2","Practice","4","Easy","Truth tables","How many rows does the truth table of a 5-input function have?",
 ["10","25","16","32"],"D","<p>$2^5 = 32$ rows.</p>"),
("v2","Practice","5","Medium","Consensus","Simplify $AB + A'C + BC$.",
 ["$AB + BC$","$AB + A'C$","$A + C$","$BC$"],"B",
 "<p>$BC$ is the consensus term of $AB$ and $A'C$, so it is redundant: $AB + A'C$.</p>"),
# ---------------- Ch03
("v3","Practice","1","Easy","Minterms to maxterms","$F(A,B,C) = \\sum m(0, 3, 6)$. Which product of maxterms is equal?",
 ["$\\prod M(0,3,6)$","$\\prod M(1,2,4,5,7)$","$\\prod M(1,2,4,5)$","$\\prod M(4,5,6,7)$"],"B",
 "<p>The maxterm list is every index from 0 to 7 that is not a minterm: 1, 2, 4, 5, 7.</p>"),
("v3","Practice","2","Easy","Minterm","Which product is minterm $m_{11}$ of $F(A,B,C,D)$?",
 ["$A'BC'D'$","$AB'CD$","$ABC'D$","$A + B' + C + D$"],"B",
 "<p>$11 = 1011_2$: $A = 1, B = 0, C = 1, D = 1$, so $m_{11} = AB'CD$.</p>"),
("v3","Practice","3","Easy","Maxterm","Which sum is maxterm $M_6$ of $F(A,B,C)$?",
 ["$A + B + C'$","$A'BC'$","$A' + B' + C$","$A + B' + C'$"],"C",
 "<p>$6 = 110_2$. For a maxterm, prime the variables whose bit is 1: $A' + B' + C$.</p>"),
("v3","Medium","4","Medium","Expansion","Expand $F(A,B,C) = A'B + C$ into a sum of minterms.",
 ["$\\sum m(1,2,3,5,7)$","$\\sum m(2,3,5,7)$","$\\sum m(1,3,5,7)$","$\\sum m(0,2,3,7)$"],"A",
 "<p>$A'B$ covers 010 and 011 (2, 3). $C$ covers 1, 3, 5, 7. The union is 1, 2, 3, 5, 7.</p>"),
("v3","Practice","5","Medium","Gate inputs","How many gate inputs does the two-level AND-OR circuit for $F = AB + BC' + A'C'D$ need (complemented inputs available)?",
 ["7","9","10","12"],"C",
 "<p>AND gates: $2 + 2 + 3 = 7$ inputs; one 3-input OR: 3 inputs. Total 10.</p>"),
# ---------------- Ch04
("v4","Practice","1","Easy","Universal gates","How many 2-input NAND gates are needed to build a 2-input OR gate?",
 ["1","2","3","4"],"C",
 "<p>Invert each input with a NAND (2 gates), then NAND the results: $(x'y')' = x + y$. Total 3.</p>"),
("v4","Practice","2","Easy","Circuit delay","A circuit has three input-to-output paths with delays 6 ns, 9 ns and 7 ns. What is the circuit delay?",
 ["22 ns","9 ns","7.3 ns","6 ns"],"B",
 "<p>The circuit delay is the slowest path, not the sum: 9 ns.</p>"),
("v4","Practice","3","Easy","Parity","What even-parity bit goes with the data 1101?",
 ["0","1","2","Not defined"],"B",
 "<p>1101 has three 1s. To make the total even, the parity bit must be 1.</p>"),
("v4","Medium","4","Medium","Hazards","Which term removes the static-1 hazard in $F = AB' + BC$?",
 ["$AB$","$B'C$","$AC$","$A'C'$"],"C",
 "<p>The two terms differ in B; their consensus is $AC$. Adding it covers the B transition when $A = C = 1$.</p>"),
("v4","Practice","5","Easy","XOR","Simplify $A \\oplus A \\oplus B$.",
 ["$0$","$A$","$A'B$","$B$"],"D","<p>$A \\oplus A = 0$ and $0 \\oplus B = B$.</p>"),
# ---------------- Ch05
("v5","Practice","1","Medium","K-map corners","<p>The K-map below shows $F(A,B,C,D)$. What is the minimal SOP?</p><img src=\"figures/qbank/qbank_kmap.png\" width=\"760\" height=\"560\" alt=\"Four-variable K-map with ones at the corners and the centre\" style=\"max-width:100%;height:auto\">",
 ["$BD + B'D'$","$B \\oplus D$","$AB + CD$","$A'B'C'D'$"],"A",
 "<p>Centre quad (5, 7, 13, 15) is $BD$; the four corners (0, 2, 8, 10) wrap into the quad $B'D'$. So $F = BD + B'D'$.</p>"),
("v5","Practice","2","Easy","3-variable map","Simplify $F(A,B,C) = \\sum m(0,1,2,3)$.",
 ["$A$","$A'$","$B'C$","$A'B'$"],"B","<p>All four cells with $A = 0$ form a quad: $F = A'$.</p>"),
("v5","Practice","3","Medium","EPIs","How many essential prime implicants does $F = \\sum m(0,1,2,4,5,6,8,9,12,13,14)$ have?",
 ["1","2","3","4"],"C",
 "<p>$C'$ (octet), $BD'$ and $A'D'$ are all prime and each is the only cover of some cell (9, 14 and 2), so there are 3 EPIs.</p>"),
("v5","Medium","4","Medium","Don't-cares","Minimal SOP of $F = \\sum m(1,3,7,11,15) + d(0,2,5)$?",
 ["$CD + A'B'$","$CD + A'D$","$D$","$A'B' + BD$"],"A",
 "<p>Column CD = 11 is a quad ($CD$). Using X at 0 and 2, row AB = 00 is a quad ($A'B'$). The X at 5 is not needed.</p>"),
("v5","Practice","5","Hard","POS","Minimal POS of $F(A,B,C,D) = \\sum m(0,1,2,5,8,9,10)$?",
 ["$(B' + D)(A' + B')(C' + D')$","$(B + D)(A + B)$","$B'(C' + D')$","$(A' + C')(B' + D')$"],"A",
 "<p>The zeros 3, 4, 6, 7, 11, 12, 13, 14, 15 group as $\\{4,6,12,14\\} = (B' + D)$, $\\{12..15\\} = (A' + B')$ and $\\{3,7,11,15\\} = (C' + D')$.</p>"),
# ---------------- Ch06
("v6","T261","1(a)","Easy","Continuous assign with delay","In ABS1Bit, Fout must be $F_{in} + X_i$ through a continuous assignment with a delay of 2. Which line is correct?",
 ["<code>assign Fout = Xi | Fin;</code>","<code>assign #2 Fout = Fin | Xi;</code>","<code>or #2 (Fin, Xi, Fout);</code>","<code>assign Fout #2 = Fin | Xi;</code>"],"B",
 "<p>The delay goes right after <code>assign</code>: <code>assign #2 Fout = Fin | Xi;</code>. Leaving out <code>#2</code> cost 0.5 point on the exam. (Official key.)</p>"),
("v6","T261","1(b)","Medium","Module instantiation","ABS1Bit has ports (Xi, S, Fin, Yi, Fout). Which is the correct bit-0 instance of ABS2Bit (sign bit X1 drives S, chaining wire F1)?",
 ["<code>ABS1Bit M0 (X0, X1, Fin, Y0, Y0, F1);</code>","<code>ABS1Bit M0 (X1, X0, Fin, F1, Y0);</code>","<code>ABS1Bit M0 (X0, X1, Fin, Y0, F1);</code>","<code>ABS1Bit (X0, X1, Fin, Y0, F1) M0;</code>"],"C",
 "<p>Five connections in header order: Xi = X0, S = X1, Fin, Yi = Y0, Fout = F1, plus <code>wire F1;</code>. (Official key.)</p>"),
("v6","Practice","1","Easy","Primitive gates","In <code>and #3 g1 (y, a, b);</code>, which signal is the output?",
 ["g1","a","b","y"],"D","<p>Primitive gates list the output first; g1 is the instance name and #3 is the delay.</p>"),
("v6","Practice","2","Medium","Delay trace","<code>not #1 (na, a); and #2 (w, na, b); or #3 (y, w, c);</code> with b = 1, c = 0. Input a falls at t = 5. When does y rise?",
 ["t = 6","t = 8","t = 11","t = 5"],"C","<p>na rises at 6, w at 8, y at 11.</p>"),
("v6","Practice","3","Easy","Testbench","In a testbench, how are the signals that drive the module's inputs declared?",
 ["wire","reg","input","output"],"B","<p>They are assigned inside an <code>initial</code> block, so they must be <code>reg</code>; observed outputs are <code>wire</code>.</p>"),
# ---------------- Ch07
("v7","Practice","1","Easy","BCD to XS-3","In a BCD-to-Excess-3 converter (inputs ABCD, outputs wxyz), what is z?",
 ["$D$","$D'$","$C \\oplus D$","$A + D$"],"B","<p>Adding 3 always flips the last bit, so $z = D'$.</p>"),
("v7","Practice","2","Easy","7-segment","For which BCD digit is segment c of a 7-segment display OFF?",
 ["2","5","6","0"],"A","<p>Segment c (lower right) is on for every digit except 2, so $c = B + C' + D$.</p>"),
("v7","Practice","3","Easy","Don't-cares","A circuit takes one BCD digit as input. How many input combinations are don't-cares?",
 ["0","4","10","6"],"D","<p>Four bits give 16 codes; BCD uses 10, leaving 6 (10 to 15).</p>"),
("v7","Practice","4","Medium","Design","Input ABCD is a BCD digit. Output G = 1 when the digit is greater than 5. Minimal G?",
 ["$A + BC$","$AB + C$","$A + B$","$BC$"],"A","<p>Digits 6 to 9 with d(10..15): the octet $A$ plus the quad $BC$ (6, 7, 14, 15).</p>"),
("v7","Practice","5","Medium","Output width","A circuit outputs the square of a 3-bit unsigned input. How many output bits are needed?",
 ["3","5","6","9"],"C","<p>The largest output is $7^2 = 49$, and $32 \\le 49 < 64$, so 6 bits.</p>"),
# ---------------- Ch08
("v8","T261","3(a)","Hard","Ripple-carry delay","<p>Each bit slice of an adder has pre-logic NOT (1 ns), MUX (5 ns), AND (2 ns), the full adder's XOR1 (5 ns), carry gates AND2 (2 ns) and OR (2 ns), and sum gate XOR2 (5 ns), as in the figure. What is the worst-case delay of an <strong>8-bit</strong> adder built from these slices?</p><img src=\"figures/qbank/qbank_rca_slice.png\" width=\"900\" height=\"360\" alt=\"Bit slice with pre-adder logic, carry gates and sum gate\" style=\"max-width:100%;height:auto\">",
 ["176 ns","46 ns","66 ns","40 ns"],"B",
 "<p>First slice to its carry: $1 + 5 + 2 + 5 + 2 + 2 = 17$ ns. Six middle slices add 4 ns each (pre-logic already done in parallel). The last sum adds 5 ns: $17 + 24 + 5 = 46$ ns. (Official key.)</p>"),
("v8","T261","3(a)-3bit","Medium","Ripple-carry delay","Using the same bit slice as above, what is the worst-case delay of a <strong>3-bit</strong> adder?",
 ["66 ns","22 ns","26 ns","30 ns"],"C","<p>$17 + 4 + 5 = 26$ ns. Multiplying the 22 ns slice delay by 3 assumes no parallelism and is wrong. (Official key.)</p>"),
("v8","T261","3(b)","Hard","Design by contraction","A and B are 3-bit 2's complement numbers. Which is the minimum design for $Y = A - 4B - 1$?",
 ["Two 6-bit adders: A + 4B', then + 3","5-bit adder computing A - 4B, then a decrementer","One 6-bit addition $A + (4B)'$ with $C_{in} = 0$ (1 HA + 5 FAs) and inverters on B","An 8-bit adder-subtractor"],"C",
 "<p>Range $-17$ to $+18$ needs 6 bits. $A - 4B - 1 = A + (4B)'$, where $(4B)' = B_2'B_2'B_1'B_0'11$: one adder is enough. (Official key.)</p>"),
("v8","T261","6","Hard","Signed/unsigned comparison","In the universal max-min circuit, A and B are extended to 9 bits ($A_8 = A_7 \\cdot type$) and $S = A_{ext} - B_{ext}$ is computed. What does $S_8 = 1$ mean?",
 ["Overflow occurred","$A > B$","$A = B$","$A < B$ (in both signed and unsigned mode)"],"D",
 "<p>The 9-bit difference cannot overflow, so its sign bit is 1 exactly when $A < B$. Two MUXes on the original A, B then select max and min. (Official key.)</p>"),
("v8","T261","2(d)(i)","Medium","Bits for a signed range","A signed output Z takes values between $-2$ and $+4$. How many bits does Z need in 2's complement?",
 ["3","4","5","6"],"B","<p>3 bits hold $-4..+3$ (no room for $+4$); 4 bits hold $-8..+7$. (Official key.)</p>"),
("v8","Practice","1","Easy","2's complement","What is $-13$ in 8-bit 2's complement?",
 ["10001101","11110010","11110011","00001101"],"C","<p>$+13 = 00001101$, flip to 11110010, add 1: 11110011.</p>"),
("v8","Practice","2","Medium","Overflow","4-bit 2's complement: $0110 + 0101$. What is the result and is there overflow?",
 ["1011, overflow","1011, no overflow","0011, overflow","1111, no overflow"],"A",
 "<p>$6 + 5 = 11$ does not fit in $-8..+7$. Carries $C_3 = 1$, $C_4 = 0$, so $V = C_4 \\oplus C_3 = 1$.</p>"),
("v8","Practice","3","Easy","Signed range","What is the range of a 6-bit 2's complement number?",
 ["$-31$ to $+31$","$0$ to $63$","$-64$ to $+63$","$-32$ to $+31$"],"D","<p>$-2^5$ to $2^5 - 1$.</p>"),
("v8","Practice","4","Medium","Carry lookahead","With $G_i = A_iB_i$ and $P_i = A_i \\oplus B_i$, which is $C_2$?",
 ["$G_1 + P_1 G_0 + P_1 P_0 C_0$","$G_1 G_0 + P_1 C_0$","$P_1 + G_1 G_0$","$G_1 + G_0 + C_0$"],"A","<p>Expand $C_2 = G_1 + P_1 C_1$ with $C_1 = G_0 + P_0 C_0$.</p>"),
# ---------------- Ch09
("v9","T261","4(a)","Medium","Decoder trees","What is the minimum number of 2-to-4 decoders (with enable) needed to build a 3-to-8 decoder with enable?",
 ["2","3","4","5"],"B","<p>Two output decoders (d0..d3 and d4..d7) plus one selector decoder driven by $a_2$ and the external EN. (Official key.)</p>"),
("v9","T261","4(b)","Medium","Decoder function","With an active-high 3-to-8 decoder, $f(w,x,y)$ is 0 only for minterms 0, 1, 3. What is the minimum gate for f?",
 ["5-input OR on outputs 2, 4, 5, 6, 7","3-input NOR on outputs 0, 1, 3","3-input AND on outputs 0, 1, 3","5-input NAND on outputs 2, 4, 5, 6, 7"],"B",
 "<p>f has 5 ones but only 3 zeros, so NOR the zero outputs: $f = (d_0 + d_1 + d_3)'$. (Official key.)</p>"),
("v9","T261","5(a)","Medium","MUX implementation","<p>$F(A,B,C) = \\sum m(0,5,6,7)$ is built with the 4-to-1 MUX shown ($S_1 = A$, $S_0 = B$). What are $D_0, D_1, D_2, D_3$?</p><img src=\"figures/qbank/qbank_mux.png\" width=\"640\" height=\"380\" alt=\"4-to-1 multiplexer with A and B on the select inputs\" style=\"max-width:100%;height:auto\">",
 ["$C', C, 0, C$","$C, 0, C', 1$","$C', 0, C, 1$","$1, 0, C, C'$"],"C",
 "<p>Pair rows on AB: (0,1) = 1,0 gives $C'$; (2,3) = 0,0 gives 0; (4,5) = 0,1 gives $C$; (6,7) = 1,1 gives 1. (Official key.)</p>"),
("v9","Practice","1","Easy","Priority encoder","A 4-input priority encoder ($D_3$ highest) receives $D_3D_2D_1D_0 = 0110$. Output?",
 ["$y_1y_0 = 01$, V = 1","$y_1y_0 = 11$, V = 1","$y_1y_0 = 00$, V = 0","$y_1y_0 = 10$, V = 1"],"D","<p>The highest active input is $D_2$, code 10, and V = 1.</p>"),
("v9","Practice","2","Medium","Active-low decoder","A 3-to-8 decoder has active-LOW outputs. Which single gate implements $F = \\sum m(1,4,6)$?",
 ["3-input OR on outputs 1, 4, 6","3-input NAND on outputs 1, 4, 6","5-input AND on the other outputs","3-input NOR on outputs 1, 4, 6"],"B",
 "<p>Each output is $m_i'$, and $m_1 + m_4 + m_6 = (m_1' m_4' m_6')'$: a NAND.</p>"),
("v9","Practice","3","Easy","MUX trees","How many 2-to-1 MUXes are needed to build an 8-to-1 MUX?",
 ["4","8","7","3"],"C","<p>A binary tree with 8 leaves has $8 - 1 = 7$ two-input nodes.</p>"),
# ---------------- Ch10
("v10","Practice","1","Medium","Inferred latches","Which combinational block infers a latch?",
 ["<code>always @(*) y = a &amp; b;</code>","<code>always @(*) if (s) y = a;</code>","<code>always @(*) if (s) y = a; else y = b;</code>","<code>always @(*) begin y = 0; if (s) y = a; end</code>"],"B",
 "<p>When s = 0 nothing assigns y, so it must remember its old value: a latch.</p>"),
("v10","Practice","2","Easy","reg vs wire","A signal is assigned inside <code>always @(*)</code>. How must it be declared?",
 ["reg","wire","input","parameter"],"A","<p>Procedural assignments need a reg target (it still synthesises to plain logic here).</p>"),
("v10","Practice","3","Easy","Concatenation","Inputs a, b are 4 bits. Which statement keeps the carry of a 4-bit adder?",
 ["<code>assign s = a + b + cin;</code>","<code>assign {cout, s} = a + b + cin;</code>","<code>assign cout = a + b;</code>","<code>assign s = {a, b};</code>"],"B","<p>A 5-bit target keeps the carry in its MSB.</p>"),
("v10","Practice","4","Medium","Operators","With a = 4'b1010 and b = 4'b0110, what are <code>a &amp; b</code> and <code>a &amp;&amp; b</code>?",
 ["0010 and 1","1110 and 0","0010 and 0010","1 and 0010"],"A","<p>Bitwise AND gives 0010; logical AND of two non-zero values gives 1 (one bit).</p>"),
("v10","Practice","5","Easy","if vs case","An if / else if / else chain synthesises to:",
 ["a single parallel MUX","a priority chain of 2-to-1 MUXes","a latch","a flip-flop"],"B","<p>The first true condition wins, which is priority logic; <code>case</code> on one selector gives a parallel MUX.</p>"),
# ---------------- Ch11
("v11","Practice","1","Medium","Maximum frequency","$t_{pFF} = 3$ ns, worst logic path 5 ns, $t_{setup} = 2$ ns. What is $f_{\\max}$?",
 ["125 MHz","200 MHz","100 MHz","50 MHz"],"C","<p>$T_{\\min} = 3 + 5 + 2 = 10$ ns, so $f_{\\max} = 100$ MHz.</p>"),
("v11","Practice","2","Easy","JK flip-flop","What does a JK flip-flop do on the clock edge when J = K = 1?",
 ["Holds","Resets","Sets","Toggles"],"D","<p>$Q^{+} = JQ' + K'Q = Q'$: it toggles.</p>"),
("v11","Practice","3","Easy","Mealy vs Moore","The output of a Mealy machine depends on:",
 ["the present state only","the present state and the present input","the clock only","the next state only"],"B","<p>That is why Mealy outputs are written on the transitions.</p>"),
("v11","Practice","4","Medium","State count","A Moore machine outputs 1 after two consecutive 1s (overlapping). How many states and D flip-flops does it need?",
 ["2 states, 1 FF","3 states, 2 FFs","4 states, 2 FFs","3 states, 3 FFs"],"B","<p>States: last input 0, one 1 seen, two 1s seen (output 1). Three states need $\\lceil \\log_2 3 \\rceil = 2$ flip-flops.</p>"),
("v11","Practice","5","Easy","Excitation table","A JK flip-flop must change from Q = 1 to Q = 0. Required J, K?",
 ["J = 1, K = X","J = 0, K = 0","J = X, K = 1","J = X, K = 0"],"C","<p>Excitation table row 1 to 0 is X1: K = 1, J don't-care.</p>"),
("v11","Practice","6","Medium","Mealy trace","<p>The Mealy machine in the figure starts in S0. What output sequence does the input 0, 1, 1, 1, 0 produce?</p><img src=\"figures/qbank/qbank_fsm.png\" width=\"700\" height=\"340\" alt=\"Two-state Mealy machine detecting two consecutive ones\" style=\"max-width:100%;height:auto\">",
 ["0, 0, 1, 1, 0","0, 1, 1, 1, 0","0, 0, 0, 1, 0","0, 0, 1, 0, 0"],"A",
 "<p>S0 -0/0-> S0, -1/0-> S1, -1/1-> S1, -1/1-> S1, -0/0-> S0. Outputs: 0, 0, 1, 1, 0.</p>"),
# ---------------- Ch12
("v12","Practice","1","Easy","Ripple counter delay","A 4-bit ripple counter uses flip-flops with $t_{pFF} = 4$ ns. Worst-case settling time?",
 ["4 ns","8 ns","16 ns","32 ns"],"C","<p>The change can ripple through all four flip-flops: $4 \\times 4 = 16$ ns.</p>"),
("v12","Practice","2","Easy","Synchronous counter","In a synchronous binary up counter with T flip-flops, what is $T_2$?",
 ["$Q_1 Q_0$","$1$","$Q_0$","$Q_2 Q_1 Q_0$"],"A","<p>Bit 2 toggles only when bits 1 and 0 are both 1.</p>"),
("v12","Practice","3","Medium","Modulo counters","A 4-bit counter with an ASYNCHRONOUS clear is turned into a mod-10 counter. Which state must the clear detect?",
 ["1001","1111","0000","1010"],"D","<p>An async clear acts at once, so detect state 10 (1010); a NAND of $Q_3$ and $Q_1$ suffices.</p>"),
("v12","Practice","4","Easy","Johnson counter","How many distinct states does a 4-bit Johnson (twisted ring) counter have?",
 ["4","8","16","15"],"B","<p>A Johnson counter has $2n = 8$ states.</p>"),
("v12","Practice","5","Medium","Shift register","A 4-bit shift-right register starts at 0000; the serial input is 1, 0, 1, 1 on four clocks. Final $Q_3Q_2Q_1Q_0$?",
 ["1011","0111","1101","1100"],"C","<p>1000, 0100, 1010, 1101.</p>"),
# ---------------- Ch13
("v13","Practice","1","Medium","Non-blocking","In <code>always @(posedge clk) begin a &lt;= b; b &lt;= a; end</code> with a = 0, b = 1 before the edge, what happens?",
 ["Both become 0","Both become 1","They swap","Nothing changes"],"C","<p>All right-hand sides are read first, then all updates happen together: a = 1, b = 0.</p>"),
("v13","Practice","2","Easy","Asynchronous reset","Which sensitivity list gives a D flip-flop with an asynchronous active-high reset?",
 ["<code>@(posedge clk)</code>","<code>@(*)</code>","<code>@(posedge clk or posedge rst)</code>","<code>@(rst)</code>"],"C","<p>The reset must appear in the list so it acts without waiting for the clock.</p>"),
("v13","Practice","3","Easy","Shift in Verilog","Which line (inside a clocked block) is a 4-bit shift-right register with serial input si?",
 ["<code>q &lt;= {q[2:0], si};</code>","<code>q &lt;= {si, q[3:1]};</code>","<code>q = q &gt;&gt; si;</code>","<code>q &lt;= si;</code>"],"B","<p>The serial input becomes the new MSB and bits 3..1 move down.</p>"),
("v13","Practice","4","Medium","Blocking in clocked blocks","<code>always @(posedge clk) begin q1 = d; q2 = q1; end</code> (blocking) is written for a 2-stage shift register. What is built?",
 ["A correct 2-stage shift register","Effectively one stage: q2 copies d at the same edge","A latch","Nothing (syntax error)"],"B","<p>The second line sees the new q1, so both registers get d at the same edge.</p>"),
("v13","Practice","5","Medium","FSM coding","In the combinational next-state block of an FSM, why write <code>next = S0;</code> before the case?",
 ["It resets the flip-flops","It avoids an inferred latch by giving next a value on every path","It makes the block clocked","It is required syntax"],"B","<p>A default assignment guarantees every path assigns <code>next</code>.</p>"),
]


# ------------------------------------------------------------------ figures
def _f(size, bold=False):
    for p in (["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"] if bold else []) + [
        "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf", "C:/Windows/Fonts/arial.ttf"]:
        if pathlib.Path(p).exists():
            return ImageFont.truetype(p, size)
    return ImageFont.load_default()


INK = (30, 41, 59)


def fig_kmap(path):
    im = Image.new("RGB", (760, 560), "white"); d = ImageDraw.Draw(im)
    x0, y0, c = 220, 110, 110
    d.text((80, 60), "AB \\ CD", font=_f(24, True), fill=INK)
    for i, lab in enumerate(["00", "01", "11", "10"]):
        d.text((x0 + i * c + 38, 60), lab, font=_f(24), fill=INK)
        d.text((140, y0 + i * 95 + 30), lab, font=_f(24), fill=INK)
    ones = {(0, 0), (0, 3), (1, 1), (1, 2), (2, 1), (2, 2), (3, 0), (3, 3)}
    for r in range(4):
        for k in range(4):
            box = [x0 + k * c, y0 + r * 95, x0 + (k + 1) * c, y0 + (r + 1) * 95]
            d.rectangle(box, outline=INK, width=2)
            d.text((box[0] + 45, box[1] + 28), "1" if (r, k) in ones else "0", font=_f(32, True), fill=INK)
    d.text((170, 515), "F(A,B,C,D): rows AB, columns CD (Gray order)", font=_f(20), fill=INK)
    im.save(path, optimize=True)


def fig_rca(path):
    im = Image.new("RGB", (900, 360), "white"); d = ImageDraw.Draw(im)
    blocks = [("NOT 1", 40), ("MUX 5", 170), ("AND 2", 300), ("XOR1 5", 430)]
    for lab, x in blocks:
        d.rounded_rectangle([x, 60, x + 110, 140], 12, outline=(59, 130, 246), width=4); d.text((x + 14, 88), lab, font=_f(22, True), fill=INK)
        if x > 40: d.line([(x - 20, 100), (x, 100)], fill=INK, width=3)
    d.rounded_rectangle([600, 30, 760, 110], 12, outline=(245, 158, 11), width=4); d.text((612, 58), "AND2+OR 4", font=_f(20, True), fill=INK)
    d.rounded_rectangle([600, 170, 760, 250], 12, outline=(16, 185, 129), width=4); d.text((625, 198), "XOR2 5", font=_f(22, True), fill=INK)
    d.line([(540, 100), (570, 100), (570, 70), (600, 70)], fill=INK, width=3); d.line([(570, 100), (570, 210), (600, 210)], fill=INK, width=3)
    d.line([(760, 70), (860, 70)], fill=INK, width=3); d.text((800, 40), "C_i", font=_f(22), fill=INK)
    d.line([(760, 210), (860, 210)], fill=INK, width=3); d.text((800, 180), "S_i", font=_f(22), fill=INK)
    d.line([(680, 320), (680, 250)], fill=INK, width=3); d.line([(680, 300), (580, 300), (580, 110), (600, 90)], fill=INK, width=3)
    d.text((600, 322), "C_(i-1) from the previous slice", font=_f(18), fill=INK)
    d.text((40, 170), "pre-adder logic (sees only this slice's inputs)", font=_f(18), fill=(59, 130, 246))
    d.text((40, 200), "delays in ns", font=_f(18), fill=INK)
    im.save(path, optimize=True)


def fig_mux(path):
    im = Image.new("RGB", (640, 380), "white"); d = ImageDraw.Draw(im)
    d.polygon([(260, 40), (400, 90), (400, 290), (260, 340)], outline=INK, width=4)
    d.text((290, 170), "4-to-1", font=_f(24, True), fill=INK); d.text((295, 200), "MUX", font=_f(24, True), fill=INK)
    for i in range(4):
        y = 90 + i * 65
        d.line([(140, y), (260, y)], fill=INK, width=3); d.text((268, y - 12), f"D{i}", font=_f(20), fill=INK)
        d.text((80, y - 14), "?", font=_f(28, True), fill=(239, 68, 68))
    d.line([(400, 190), (520, 190)], fill=INK, width=3); d.text((530, 175), "F", font=_f(28, True), fill=INK)
    d.line([(300, 326), (300, 370)], fill=INK, width=3); d.line([(360, 305), (360, 370)], fill=INK, width=3)
    d.text((215, 345), "S1=A", font=_f(18), fill=INK); d.text((370, 345), "S0=B", font=_f(18), fill=INK)
    im.save(path, optimize=True)


def fig_fsm(path):
    im = Image.new("RGB", (700, 340), "white"); d = ImageDraw.Draw(im)
    for cx, lab in ((200, "S0"), (500, "S1")):
        d.ellipse([cx - 60, 110, cx + 60, 230], outline=(59, 130, 246), width=4)
        d.text((cx - 18, 155), lab, font=_f(28, True), fill=INK)
    d.arc([230, 40, 470, 200], 200, 340, fill=INK, width=3); d.text((330, 40), "1/0", font=_f(24, True), fill=INK)
    d.arc([230, 140, 470, 300], 20, 160, fill=INK, width=3); d.text((330, 280), "0/0", font=_f(24, True), fill=INK)
    d.polygon([(450, 92), (470, 112), (440, 112)], fill=INK); d.polygon([(250, 248), (230, 228), (262, 230)], fill=INK)
    d.arc([60, 60, 170, 170], 100, 330, fill=INK, width=3); d.text((30, 60), "0/0", font=_f(24, True), fill=INK)
    d.arc([530, 60, 640, 170], 210, 80, fill=INK, width=3); d.text((620, 60), "1/1", font=_f(24, True), fill=INK)
    d.text((150, 300), "label on each arrow: input / output", font=_f(18), fill=INK)
    im.save(path, optimize=True)


def main():
    FIG.mkdir(parents=True, exist_ok=True)
    fig_kmap(FIG / "qbank_kmap.png"); fig_rca(FIG / "qbank_rca_slice.png")
    fig_mux(FIG / "qbank_mux.png"); fig_fsm(FIG / "qbank_fsm.png")
    items, counts = [], {}
    for vid, term, number, diff, topic, qhtml, choices, ans, sol in Q:
        assert len(choices) == 4 and ans in "ABCD", (vid, number)
        if diff not in ("Easy", "Medium", "Hard"):
            diff = "Medium"
        if term not in ("T261", "Practice"):
            term = "Practice"
        sec = "Ch%02d" % int(vid[1:])
        counts[vid] = counts.get(vid, 0) + 1
        qid = f"{'t261_m2' if term == 'T261' else 'prac'}_{vid}_{re.sub(r'[^0-9a-z]+', '', number.lower())}"
        for src in re.findall(r'src="([^"]+)"', qhtml):
            assert (ROOT / src).exists(), src
        ans_text = re.sub(r"<[^>]+>", "", choices["ABCD".index(ans)])
        items.append({
            "id": qid, "topicId": vid, "topicTitle": TITLES[vid], "source": SOURCE_LABEL[term],
            "term": term, "number": number, "questionNumber": f"Q{number}", "section": sec, "topic": topic,
            "difficulty": diff, "question": qhtml, "choices": choices, "correct_answer": ans, "solution": sol,
            "promptHtml": qhtml, "solutionHtml": sol, "answerText": f"({ans}) {ans_text}",
        })
    ids = [i["id"] for i in items]
    assert len(ids) == len(set(ids)), "duplicate ids"
    (ROOT / "course_bank.json").write_text(json.dumps({"version": "coe202_t261", "all_questions": items}, ensure_ascii=False, indent=1), encoding="utf-8")
    (ROOT / "course_bank.js").write_text('window.COURSE_BANK_VERSION = "coe202_t261";\nwindow.COURSE_BANK = '
                                         + json.dumps(items, ensure_ascii=False, indent=1) + ";\n", encoding="utf-8")
    idx = ROOT / "index.html"
    html = idx.read_text(encoding="utf-8")
    for vid, n in counts.items():
        html, k = re.subn(r'("%s": \{\s*"sec": "Ch\d+",\s*"count": )\d+' % vid, r"\g<1>%d" % n, html)
        assert k == 1, vid
    html, k = re.subn(r'<span class="exam-bank-badge">\d+ Qs</span>', f'<span class="exam-bank-badge">{len(items)} Qs</span>', html)
    assert k == 1, "exam-bank-badge"
    idx.write_text(html, encoding="utf-8")
    print(f"{len(items)} questions; per chapter: {counts}")


if __name__ == "__main__":
    main()
