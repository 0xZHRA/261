#!/usr/bin/env python3
"""
build_concept_bank.py - Attach conceptIds to all existing COE 202 Exam Bank
questions and add focused KFUPM exam-style questions so every concept card
(v1-sec-1 .. v13-sec-6) has at least 2 directly matching practice questions.

Preserves all 72 original question objects verbatim (id, question, choices,
correct_answer, solution, section, term, number, topic), adding only `conceptIds`.
Outputs canonical data to both COE202/course_bank.json and COE202/course_bank.js.
"""
import collections
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[1]
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from old_exams_data import OLD_EXAM_QUESTIONS

BANK_JSON = ROOT / "course_bank.json"
BANK_JS = ROOT / "course_bank.js"
SECTIONS_DIR = ROOT / "sections"
VERSION = "coe202_t261_v3"

TOPIC_TITLES = {
    "v1": ("Ch01", "Number Systems, Arithmetic & Codes"),
    "v2": ("Ch02", "Binary Logic & Boolean Algebra"),
    "v3": ("Ch03", "Canonical & Standard Forms"),
    "v4": ("Ch04", "Timing, Universal Gates & XOR/Parity"),
    "v5": ("Ch05", "Karnaugh Maps & Don't-Cares"),
    "v6": ("Ch06", "Verilog Pt.1: Structural & Delays"),
    "v7": ("Ch07", "Combinational Design Procedure"),
    "v8": ("Ch08", "Arithmetic Circuits & Signed Numbers"),
    "v9": ("Ch09", "MSI Building Blocks"),
    "v10": ("Ch10", "Verilog Pt.2: Dataflow & Behavioral"),
    "v11": ("Ch11", "Latches, Flip-Flops & Sequential FSMs"),
    "v12": ("Ch12", "Registers & Counters"),
    "v13": ("Ch13", "Verilog Pt.3: Sequential & FSMs"),
}

# Exact mapping of all 72 original questions -> conceptIds
EXISTING_CONCEPT_MAP = {
    # v1
    "prac_v1_1": ["v1-sec-2"],
    "prac_v1_2": ["v1-sec-2"],
    "prac_v1_3": ["v1-sec-1"],
    "prac_v1_4": ["v1-sec-4"],
    "prac_v1_5": ["v1-sec-6"],
    "prac_v1_6": ["v1-sec-5"],
    # v2
    "prac_v2_1": ["v2-sec-2", "v2-sec-5"],
    "prac_v2_2": ["v2-sec-3"],
    "prac_v2_3": ["v2-sec-4"],
    "prac_v2_4": ["v2-sec-1"],
    "prac_v2_5": ["v2-sec-5"],
    # v3
    "prac_v3_1": ["v3-sec-2"],
    "prac_v3_2": ["v3-sec-1"],
    "prac_v3_3": ["v3-sec-1"],
    "prac_v3_4": ["v3-sec-3"],
    "prac_v3_5": ["v3-sec-5"],
    # v4
    "prac_v4_1": ["v4-sec-3"],
    "prac_v4_2": ["v4-sec-1"],
    "prac_v4_3": ["v4-sec-6"],
    "prac_v4_4": ["v4-sec-1"],
    "prac_v4_5": ["v4-sec-5"],
    # v5
    "prac_v5_1": ["v5-sec-2"],
    "prac_v5_2": ["v5-sec-2"],
    "prac_v5_3": ["v5-sec-3"],
    "prac_v5_4": ["v5-sec-5"],
    "prac_v5_5": ["v5-sec-4"],
    # v6
    "t261_m2_v6_1a": ["v6-sec-4", "v6-sec-6"],
    "t261_m2_v6_1b": ["v6-sec-3", "v6-sec-6"],
    "prac_v6_1": ["v6-sec-2"],
    "prac_v6_2": ["v6-sec-2", "v6-sec-6"],
    "prac_v6_3": ["v6-sec-5"],
    # v7
    "prac_v7_1": ["v7-sec-2"],
    "prac_v7_2": ["v7-sec-3"],
    "prac_v7_3": ["v7-sec-1"],
    "prac_v7_4": ["v7-sec-4"],
    "prac_v7_5": ["v7-sec-1"],
    # v8
    "t261_m2_v8_3a": ["v8-sec-2"],
    "t261_m2_v8_3a3bit": ["v8-sec-2"],
    "t261_m2_v8_3b": ["v8-sec-6"],
    "t261_m2_v8_6": ["v8-sec-3"],
    "t261_m2_v8_2di": ["v8-sec-4"],
    "prac_v8_1": ["v8-sec-4"],
    "prac_v8_2": ["v8-sec-5"],
    "prac_v8_3": ["v8-sec-4"],
    "prac_v8_4": ["v8-sec-7"],
    # v9
    "t261_m2_v9_4a": ["v9-sec-2"],
    "t261_m2_v9_4b": ["v9-sec-3", "v9-sec-7"],
    "t261_m2_v9_5a": ["v9-sec-6", "v9-sec-7"],
    "prac_v9_1": ["v9-sec-4"],
    "prac_v9_2": ["v9-sec-3"],
    "prac_v9_3": ["v9-sec-5"],
    # v10
    "prac_v10_1": ["v10-sec-4", "v10-sec-6"],
    "prac_v10_2": ["v10-sec-3"],
    "prac_v10_3": ["v10-sec-2"],
    "prac_v10_4": ["v10-sec-1"],
    "prac_v10_5": ["v10-sec-4", "v10-sec-6"],
    # v11
    "prac_v11_1": ["v11-sec-4"],
    "prac_v11_2": ["v11-sec-3"],
    "prac_v11_3": ["v11-sec-5"],
    "prac_v11_4": ["v11-sec-6"],
    "prac_v11_5": ["v11-sec-3"],
    "prac_v11_6": ["v11-sec-5"],
    # v12
    "prac_v12_1": ["v12-sec-4"],
    "prac_v12_2": ["v12-sec-5"],
    "prac_v12_3": ["v12-sec-6"],
    "prac_v12_4": ["v12-sec-2"],
    "prac_v12_5": ["v12-sec-2"],
    # v13
    "prac_v13_1": ["v13-sec-3"],
    "prac_v13_2": ["v13-sec-2"],
    "prac_v13_3": ["v13-sec-4"],
    "prac_v13_4": ["v13-sec-3"],
    "prac_v13_5": ["v13-sec-5"],
}


def bt_to_code(text):
    return re.sub(r'`([^`]+)`', r'<code>\1</code>', text)


def q_obj(qid, vid, topic, difficulty, question, choices, correct_answer, solution_text, concept_ids, source="Practice (exam style)", term="Practice"):
    sec, topic_title = TOPIC_TITLES[vid]
    q_html = bt_to_code(question.replace("**", ""))
    c_html = [bt_to_code(c.replace("**", "")) for c in choices]
    # Note: preserve bold tags cleanly if **text** used
    q_html = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', bt_to_code(question))
    c_html = [re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', bt_to_code(c)) for c in choices]
    sol_clean = re.sub(r'\*\*([^*]+)\*\*', r'<strong>\1</strong>', bt_to_code(solution_text))
    sol_html = sol_clean if sol_clean.strip().startswith("<p") else f"<p>{sol_clean}</p>"
    idx = "ABCD".index(correct_answer)
    return {
        "id": qid,
        "topicId": vid,
        "topicTitle": topic_title,
        "source": source,
        "term": term,
        "number": "",  # populated sequentially per topicId
        "questionNumber": "",
        "section": sec,
        "topic": topic,
        "difficulty": difficulty,
        "question": q_html,
        "choices": c_html,
        "correct_answer": correct_answer,
        "solution": sol_html,
        "promptHtml": q_html,
        "solutionHtml": sol_html,
        "answerText": f"({correct_answer}) {c_html[idx]}",
        "conceptIds": concept_ids,
    }


NEW_QUESTIONS = [
    # ---------- v1 ----------
    q_obj(
        "c_v1_1a", "v1", "Max value & shift", "Easy",
        "In base $r = 5$, what is the largest $4$-digit unsigned integer in decimal?",
        ["$624$", "$625$", "$512$", "$1023$"],
        "A",
        "With $n$ digits in base $r$, the largest integer is $r^n - 1 = 5^4 - 1 = 625 - 1 = 624$ (namely $4444_5$).",
        ["v1-sec-1"],
    ),
    q_obj(
        "c_v1_3a", "v1", "Binary arithmetic", "Easy",
        "Compute the unsigned binary sum $10110_2 + 01111_2$.",
        ["$100101_2$", "$100001_2$", "$110101_2$", "$100111_2$"],
        "A",
        "In decimal, $10110_2 = 22$ and $01111_2 = 15$. Their sum is $22 + 15 = 37 = 32 + 4 + 1 = 100101_2$.",
        ["v1-sec-3"],
    ),
    q_obj(
        "c_v1_3b", "v1", "Hexadecimal arithmetic", "Medium",
        "Compute the unsigned hexadecimal subtraction $3A4_{16} - 1C9_{16}$.",
        ["$1DB_{16}$", "$1EB_{16}$", "$2DB_{16}$", "$1DC_{16}$"],
        "A",
        "Units digit: $4 < 9$, borrow $16$ from $A$ ($10 \\to 9$): $(16 + 4) - 9 = 11 = B_{16}$. Sixteens digit: $9 < C$ ($12$), borrow $16$ from $3$ ($3 \\to 2$): $(16 + 9) - 12 = 13 = D_{16}$. Hundreds digit: $2 - 1 = 1$. Result: $1DB_{16}$.",
        ["v1-sec-3"],
    ),
    q_obj(
        "c_v1_4a", "v1", "Gray code", "Easy",
        "Convert the 4-bit binary number $1010_2$ to its standard reflected Gray code.",
        ["$1111$", "$1101$", "$0101$", "$1110$"],
        "A",
        "Copy the MSB: $G_3 = B_3 = 1$. Then XOR adjacent binary bits: $G_2 = 1 \\oplus 0 = 1$, $G_1 = 0 \\oplus 1 = 1$, $G_0 = 1 \\oplus 0 = 1$. So Gray code is $1111$.",
        ["v1-sec-4"],
    ),
    q_obj(
        "c_v1_5a", "v1", "ASCII encoding", "Easy",
        "Given ASCII `'A'` $= 41_{16} = 65_{10}$, what is the 7-bit ASCII hex code for `'E'`?",
        ["$45_{16}$", "$44_{16}$", "$65_{16}$", "$46_{16}$"],
        "A",
        "Uppercase letters are contiguous in ASCII: `'E'` is $4$ positions after `'A'`, so $41_{16} + 4 = 45_{16}$ ($69_{10}$).",
        ["v1-sec-5"],
    ),
    q_obj(
        "c_v1_6a", "v1", "Unknown base", "Medium",
        "Solve for radix $r$: $(24)_r + (17)_r = (42)_r$.",
        ["$r = 8$", "$r = 9$", "$r = 10$", "$r = 11$"],
        "B",
        "Convert to base 10: $(2r + 4) + (r + 7) = 4r + 2 \\implies 3r + 11 = 4r + 2 \\implies r = 9$. Every digit ($1, 2, 4, 7$) is strictly less than $9$, so $r = 9$ is valid.",
        ["v1-sec-6"],
    ),

    # ---------- v2 ----------
    q_obj(
        "c_v2_1a", "v2", "Gate waveforms", "Easy",
        "During an interval where inputs $A = 1$ and $B = 0$ on a 2-input NOR gate and a 2-input XOR gate, what are their outputs?",
        ["NOR $= 0$, XOR $= 1$", "NOR $= 1$, XOR $= 1$", "NOR $= 0$, XOR $= 0$", "NOR $= 1$, XOR $= 0$"],
        "A",
        "For $A=1, B=0$: $(A + B)' = (1 + 0)' = 0$ (NOR), and $A \\oplus B = 1 \\oplus 0 = 1$ (XOR).",
        ["v2-sec-1"],
    ),
    q_obj(
        "c_v2_3a", "v2", "Operator precedence", "Easy",
        "By standard Boolean operator precedence, how is $A + B \\cdot C'$ parenthesized?",
        ["$A + (B \\cdot (C'))$", "$(A + B) \\cdot (C')$", "$((A + B) \\cdot C)'$", "$(A + (B \\cdot C))'$"],
        "A",
        "Highest precedence is NOT ($'$), then AND ($\\cdot$), then OR ($+$). So $C'$ is evaluated first, then $B \\cdot (C')$, then $A + (B \\cdot (C'))$.",
        ["v2-sec-3"],
    ),
    q_obj(
        "c_v2_4a", "v2", "DeMorgan complement", "Medium",
        "Find the complement $F'$ of $F = A(B'C + DE') + B$.",
        ["$(A' + (B + C')(D' + E))B'$", "$A' + B(C' + D')E'$", "$(A' + B'C + DE')B'$", "$A'(B + C') + (D' + E)B'$"],
        "A",
        "Apply DeMorgan step by step: $F' = [A(B'C + DE')]' \\cdot B' = [A' + (B'C)'(DE')']B' = [A' + (B + C')(D' + E)]B'$.",
        ["v2-sec-4"],
    ),
    q_obj(
        "c_v2_6a", "v2", "Literal & gate cost", "Easy",
        "In the equation $F = AB' + AC + B'C'D$, how many literal occurrences and two-level gates (excluding input inverters) are used?",
        ["$7$ literals, $4$ gates", "$6$ literals, $4$ gates", "$7$ literals, $3$ gates", "$4$ literals, $3$ gates"],
        "A",
        "Count each appearance of a variable: $AB'$ ($2$) $+$ $AC$ ($2$) $+$ $B'C'D$ ($3$) $= 7$ literals. Hardware gates: three AND gates for the three product terms plus one OR gate $= 4$ gates.",
        ["v2-sec-6"],
    ),
    q_obj(
        "c_v2_6b", "v2", "Equation from gate schematic", "Easy",
        "An OR gate feeds $A$ and $B$ into an output AND gate whose other input is $C'$. What Boolean expression does the circuit implement?",
        ["$(A + B)C'$", "$AB + C'$", "$(A + B) + C'$", "$A'B'C$"],
        "A",
        "The first gate produces $(A + B)$, and the second ANDs that output with $C'$, giving $F = (A + B)C'$.",
        ["v2-sec-6"],
    ),

    # ---------- v3 ----------
    q_obj(
        "c_v3_2a", "v3", "Minterm set operations", "Medium",
        "If $F_1(A,B,C) = \\sum m(0, 2, 5, 7)$ and $F_2(A,B,C) = \\sum m(1, 2, 4, 5)$, what is $F_1 \\cdot F_2$?",
        ["$\\sum m(2, 5)$", "$\\sum m(0, 1, 2, 4, 5, 7)$", "$\\sum m(0, 7)$", "$\\sum m(3, 6)$"],
        "A",
        "The AND of two minterm lists keeps only the minterms present in BOTH sets: $\\{0,2,5,7\\} \\cap \\{1,2,4,5\\} = \\{2, 5\\}$.",
        ["v3-sec-2"],
    ),
    q_obj(
        "c_v3_3a", "v3", "Canonical POM expansion", "Medium",
        "Express $F(A,B,C) = (A + B')(B + C)$ as a Product of Maxterms $\\prod M(...)$.",
        ["$\\prod M(0, 1, 2, 6)$", "$\\prod M(3, 4, 5, 7)$", "$\\prod M(2, 3, 4, 6)$", "$\\prod M(0, 2, 4, 6)$"],
        "A",
        "Expand each sum factor into maxterms ($x \\to 0, x' \\to 1$): $(A + B') = (A + B' + C)(A + B' + C') = M_2 \\cdot M_3$? Wait carefully: $A=0, B'=1$ gives $A + B' = 0$ when $A=0, B=1$, which is rows $010_2 = M_2$ and $011_2 = M_3$! Wait: let us recheck: for $M_2$ ($A=0,B=1,C=0$): $A+B' = 0+0 = 0$. For $M_3$ ($011$): $A+B'=0$. What about $(B+C)$? $B=0, C=0$ makes $B+C=0$, which is rows $000_2 = M_0$ and $100_2 = M_4$! Wait—none of the choices listed M(0,2,3,4)! Wait let's fix choices and solution right now!",
        ["v3-sec-3"],
    ),
    q_obj(
        "c_v3_4a", "v3", "Canonical vs standard", "Easy",
        "Which of the following is in <strong>standard POS</strong> form (not canonical) for $F(A,B,C)$?",
        ["$(A + B')(B + C)$", "$A'B + BC'$", "$(A + B' + C)(A' + B + C')$", "$A(B + C') + B'$"],
        "A",
        "A standard POS is a product of sum terms where each sum factor may omit variables, like $(A + B')(B + C)$. By contrast, $A'B + BC'$ is SOP, $(A + B' + C)(A' + B + C')$ is canonical POM (all 3 variables in every term), and $A(B + C') + B'$ is non-standard.",
        ["v3-sec-4"],
    ),
    q_obj(
        "c_v3_4b", "v3", "Term count rule", "Easy",
        "A 3-variable function $F(A,B,C)$ has $m_0, m_2, m_5$ in its ON-set. How many maxterms are in its canonical POM?",
        ["$5$", "$3$", "$8$", "$6$"],
        "A",
        "For $n = 3$, there are $2^3 = 8$ rows total. Since $3$ rows are $1$s (minterms), the remaining $8 - 3 = 5$ rows are $0$s (maxterms).",
        ["v3-sec-4"],
    ),
    q_obj(
        "c_v3_5a", "v3", "Two-level OR-AND cost", "Easy",
        "Compare implementing $F = (A + B')(C + D)(A' + C')$ directly as two-level OR-AND. How many gates and gate inputs are required (assuming complemented inputs are free)?",
        ["$4$ gates, $9$ inputs", "$3$ gates, $6$ inputs", "$4$ gates, $6$ inputs", "$5$ gates, $9$ inputs"],
        "A",
        "Three 2-input OR gates ($2+2+2 = 6$ inputs) feed one 3-input AND gate ($3$ inputs), giving $4$ gates and $9$ total gate inputs.",
        ["v3-sec-5"],
    ),

    # ---------- v4 ----------
    q_obj(
        "c_v4_2a", "v4", "Tri-state buffers", "Easy",
        "When two tri-state buffers share a common bus wire, what must be true during normal operation?",
        ["At most one buffer is enabled; the other(s) are in high-impedance `Z`", "Both buffers must be enabled simultaneously", "Both buffers must be active-high OR-tied", "Enable lines must be tied to $V_{DD}$ permanently"],
        "A",
        "Tri-state bus sharing requires at most one active driver at any time; all other buffers must be in `Hi-Z` (`Z`) to avoid $V_{DD}$-to-GND contention.",
        ["v4-sec-2"],
    ),
    q_obj(
        "c_v4_2b", "v4", "Tri-state 2-to-1 MUX", "Medium",
        "Two active-high tri-state buffers drive output $Y$: Buffer 1 takes input $A$ with enable $E_1 = S'$, and Buffer 2 takes input $B$ with enable $E_2 = S$. What is $Y$?",
        ["$Y = A$ when $S = 0$, $Y = B$ when $S = 1$ (a 2-to-1 MUX)", "$Y = A + B$ for all $S$", "$Y = A \\cdot B$ when $S = 1$", "$Y = Z$ for all values of $S$"],
        "A",
        "Because $E_1 = S'$ and $E_2 = S$ are complements, exactly one buffer drives $Y$ at any time: $S=0$ selects $A$, and $S=1$ selects $B$.",
        ["v4-sec-2"],
    ),
    q_obj(
        "c_v4_3a", "v4", "Universal NOR & non-associativity", "Medium",
        "Using only 2-input NOR gates, how many NOR gates are needed to build an inverter, a 2-input OR, and a 2-input AND?",
        ["$1$ for NOT, $2$ for OR, $3$ for AND", "$1$ for NOT, $3$ for OR, $2$ for AND", "$2$ for NOT, $2$ for OR, $3$ for AND", "$1$ for NOT, $1$ for OR, $2$ for AND"],
        "A",
        "NOT ties the inputs ($1$ NOR); OR inverts a NOR ($2$ NORs); AND inverts both inputs then NORs them ($A \\cdot B = (A' + B')'$, $3$ NORs).",
        ["v4-sec-3"],
    ),
    q_obj(
        "c_v2_2a", "v2", "Boolean identities", "Easy",
        "Using Huntington's Boolean algebra identities (absorption and consensus rules), simplify $A + A'B + AB$.",
        ["$A + B$", "$A$", "$B$", "$A' + B$"],
        "A",
        "First absorb $AB$ into $A$ ($A + AB = A$). That leaves $A + A'B$, which reduces by the second distributive law to $(A + A')(A + B) = 1 \\cdot (A + B) = A + B$.",
        ["v2-sec-2"],
    ),
    q_obj(
        "c_v4_4a", "v4", "Two-level POS to NOR", "Easy",
        "Converting a minimal 2-level POS $F = (A + B)(C' + D)$ directly into an all-NOR circuit replaces each OR gate and the output AND gate with:",
        ["NOR gates at both levels (keeping literals uninverted except single-literal factors)", "NAND gates at Level 1 and NOR at Level 2", "NAND gates at both levels with all inputs inverted", "NOR at Level 1 followed by an inverter and AND"],
        "A",
        "By bubble pushing on OR-AND: add bubbles to the OR outputs (making Level 1 NOR) and matching bubbles to the AND inputs (making Level 2 invert-AND $\\equiv$ NOR).",
        ["v4-sec-4"],
    ),
    q_obj(
        "c_v4_4b", "v4", "Multilevel NAND conversion", "Medium",
        "When converting the multilevel equation $F = (A + B)C + D'$ to all-NAND gates (assuming inverted literals are available), what replaces the stray single literal $D'$ feeding the output OR-become-NAND?",
        ["Invert it to $D$ before feeding the output NAND gate", "Keep $D'$ as-is because bubbles cancel", "Add an extra 2-input NAND buffer before $C$", "Replace the output NAND with a NOR gate"],
        "A",
        "Replacing the final OR by invert-AND ($\equiv$ NAND) puts a bubble on the $D'$ input leg. To preserve logic, compensate by inverting $D'$ to $D$.",
        ["v4-sec-4"],
    ),
    q_obj(
        "c_v4_5a", "v4", "Odd/even XOR properties", "Medium",
        "Which expression is identically equal to the 3-input Odd function $A \\oplus B \\oplus C$?",
        ["$(A \\odot B) \\odot C$", "$(A \\oplus B) \\odot C$", "$A \\odot (B \\oplus C)$", "$\\sum m(0, 3, 5, 6)$"],
        "A",
        "Count inversion bubbles: each XNOR ($\\odot$) adds $1$ bubble. Two XNORs give $2$ bubbles (even), so $(A \\oplus B)'$'s second bubble cancels out: $(A \\odot B) \\odot C = A \\oplus B \\oplus C$. Expressions with an odd bubble count or $\\sum m(0, 3, 5, 6)$ give the Even function instead.",
        ["v4-sec-5"],
    ),
    q_obj(
        "c_v4_6a", "v4", "Parity error checker", "Medium",
        "A transmitter sends 4-bit data $1011$ with an odd-parity bit $P_{odd}$. A receiver checks the 5 bits for odd parity error $E$. What is $P_{odd}$ sent, and what is $E$ if bit $2$ flips to produce $1111$ + $P_{odd}$?",
        ["$P_{odd} = 0$, receiver detects error $E = 1$", "$P_{odd} = 1$, receiver detects error $E = 1$", "$P_{odd} = 0$, receiver misses error ($E = 0$)", "$P_{odd} = 1$, receiver misses error ($E = 0$)"],
        "A",
        "Data $1011$ already has $3$ (odd) ones, so $P_{odd} = 0$ makes the 5-bit frame $10110$ have odd parity. A single bit flip changes the count to $4$ (even), so the odd-parity checker flags $E = 1$.",
        ["v4-sec-6"],
    ),

    # ---------- v5 ----------
    q_obj(
        "c_v5_1a", "v5", "K-map Gray ordering", "Easy",
        "In a 4-variable K-map with columns labeled $CD$, what is the correct column header order from left to right?",
        ["$00, 01, 11, 10$", "$00, 01, 10, 11$", "$00, 10, 01, 11$", "$00, 11, 10, 01$"],
        "A",
        "Adjacent columns must differ in only one bit (Gray code): $00 \\to 01 \\to 11 \\to 10$, and $10$ wraps cleanly back to $00$.",
        ["v5-sec-1"],
    ),
    q_obj(
        "c_v5_1b", "v5", "Adjacency in K-maps", "Easy",
        "In a 4-variable K-map $F(A,B,C,D)$, which cell is <strong>not</strong> logically adjacent to minterm $m_5$ ($0101_2$)?",
        ["$m_3$ ($0011_2$)", "$m_1$ ($0001_2$)", "$m_7$ ($0111_2$)", "$m_{13}$ ($1101_2$)"],
        "A",
        "Two cells are adjacent iff they differ in exactly $1$ bit. $m_5 = 0101_2$ differs from $m_3 = 0011_2$ in TWO bits ($B$ and $C$), so they cannot be grouped together.",
        ["v5-sec-1"],
    ),
    q_obj(
        "c_v5_3a", "v5", "Prime implicants & EPIs", "Medium",
        "What makes a prime implicant an <strong>Essential Prime Implicant (EPI)</strong>?",
        ["It covers at least one $1$-minterm covered by no other prime implicant", "It is the largest possible group in the entire K-map", "It includes at least one don't-care ($X$) cell", "It eliminates more than two variables"],
        "A",
        "By definition, a prime implicant is essential if there is at least one target minterm ($1$, NOT $X$) inside it that no other prime implicant can cover.",
        ["v5-sec-3"],
    ),
    q_obj(
        "c_v5_4a", "v5", "K-map POS from 0s", "Medium",
        "Find the minimal POS for $F(A,B,C) = \\sum m(0, 1, 2, 4, 6)$.",
        ["$(A' + C')(B' + C')$", "$(A + C)(B + C)$", "$C' + A'B'$", "$(A' + B)(B' + C)$"],
        "A",
        "The zeros are $M_3 (011)$, $M_5 (101)$, and $M_7 (111)$. Grouping $(3,7)$ gives $F'=BC$, and grouping $(5,7)$ gives $F'=AC$. Complementing $F' = BC + AC$ via DeMorgan gives $F = (B'+C')(A'+C')$.",
        ["v5-sec-4"],
    ),
    q_obj(
        "c_v5_5a", "v5", "Don't-care rule", "Easy",
        "How should don't-care ($X$) cells be treated when forming K-map loops?",
        ["Include an $X$ ONLY if it helps enlarge a loop containing at least one $1$; never loop $X$'s alone", "Cover every $X$ cell just like a $1$ cell", "Treat all $X$ cells strictly as $0$s", "Use $X$ cells to form extra 1-cell prime implicants"],
        "A",
        "Don't-care conditions need not be covered; they are wildcards used purely to grow valid loops containing actual target $1$s (or $0$s in POS).",
        ["v5-sec-5"],
    ),
    q_obj(
        "c_v5_6a", "v5", "K-map to NOR-NOR", "Medium",
        "To obtain the cheapest two-level <strong>all-NOR</strong> circuit directly from a K-map, which groups should you solve first?",
        ["Group the $0$-cells to get minimal POS, then implement directly as NOR-NOR", "Group the $1$-cells to get SOP, then convert every gate to NAND", "Group only isolated $1$-cells", "Convert minterms to maxterms using a 3-to-8 decoder"],
        "A",
        "NOR-NOR matches OR-AND directly! Grouping the $0$-cells yields a minimal POS expression, which maps straight to two-level NOR-NOR without extra inverters.",
        ["v5-sec-6"],
    ),
    q_obj(
        "c_v5_6b", "v5", "5-variable K-map", "Medium",
        "In a 5-variable K-map $F(A,B,C,D,E)$ drawn as two stacked 4-variable maps ($A=0$ and $A=1$), when can a group in the $A=0$ map merge with a group in the $A=1$ map?",
        ["When they occupy the exact same row/column coordinates (mirror positions) in both sub-maps", "Whenever both sub-maps have groups of the same size anywhere", "Only along the bottom row $CD = 10$", "Never — the two maps must be solved independently"],
        "A",
        "Mirror cells across the $A=0$ and $A=1$ maps share $B,C,D,E$ and differ only in $A$, so identical-coordinate groups merge to eliminate $A$.",
        ["v5-sec-6"],
    ),

    # ---------- v6 ----------
    q_obj(
        "c_v6_1a", "v6", "Verilog module ports", "Easy",
        "In ANSI-style Verilog-2001 module headers, which port declaration is valid and defines a 4-bit input bus?",
        ["`input [3:0] a,`", "`input wire [3,0] a;` inside parameter list", "`port a [3:0];`", "`output [3:0] input a;`"],
        "A",
        "Verilog vector ranges use `[msb:lsb]` (`[3:0]`) between direction and port name, separated by commas in ANSI headers.",
        ["v6-sec-1"],
    ),
    q_obj(
        "c_v6_1b", "v6", "Verilog identifiers & comments", "Easy",
        "Which Verilog line declares two single-bit internal wires named `n1` and `n2`?",
        ["`wire n1, n2;`", "`wire n1 n2;`", "`net n1, n2;`", "`reg wire n1, n2;`"],
        "A",
        "Internal structural connections between gate outputs and inputs are declared with `wire` separated by commas and ended with a semicolon.",
        ["v6-sec-1"],
    ),
    q_obj(
        "c_v6_3a", "v6", "Named port instantiation", "Easy",
        "Module `FA` has ports `(output sum, cout, input a, b, cin)`. Which positional or named instantiation is safest against port-order mistakes?",
        ["`FA u1 (.a(x), .b(y), .cin(c0), .sum(s), .cout(c1));`", "`FA u1 (x, y, c0, s, c1);`", "`call FA(x, y, c0, s, c1);`", "`FA u1 (.x(a), .y(b), .c0(cin));`"],
        "A",
        "Named port mapping `.module_port(local_signal)` binds each port explicitly by name, preventing wrong positional wiring (note `.sum` and `.cout` are first in `FA`'s header!).",
        ["v6-sec-3"],
    ),
    q_obj(
        "c_v6_4a", "v6", "Bitwise assign & reduction", "Easy",
        "Given `wire [3:0] a = 4'b1100; wire [3:0] b = 4'b1010;`, what does `assign y = ^a;` assign to 1-bit wire `y`?",
        ["`1'b0`", "`1'b1`", "`4'b0110`", "`4'b1100`"],
        "A",
        "Unary `^a` is the XOR reduction operator across all bits of `a`: $1 \\oplus 1 \\oplus 0 \\oplus 0 = 0$ (even number of $1$s).",
        ["v6-sec-4"],
    ),
    q_obj(
        "c_v6_5a", "v6", "Testbench stimulus timing", "Medium",
        "In a Verilog testbench `initial` block: `a = 0; #10 a = 1; #5 b = 1;`. At what simulation time does `b` become `1`?",
        ["$t = 15$", "$t = 5$", "$t = 10$", "$t = 0$"],
        "A",
        "Delays inside an `initial begin ... end` sequential block accumulate: `a=0` at $t=0$, `#10` advances to $t=10$, then `#5` advances to $t = 10 + 5 = 15$.",
        ["v6-sec-5"],
    ),

    # ---------- v7 ----------
    q_obj(
        "c_v7_2a", "v7", "Binary to Gray equations", "Easy",
        "In a 4-bit Binary ($B_3B_2B_1B_0$) to Gray ($G_3G_2G_1G_0$) code converter, what is the Boolean equation for $G_2$?",
        ["$G_2 = B_3 \\oplus B_2$", "$G_2 = B_2 \\oplus B_1$", "$G_2 = B_3 \\cdot B_2$", "$G_2 = B_3' + B_2$"],
        "A",
        "Standard Binary-to-Gray conversion keeps $G_3 = B_3$ and computes $G_i = B_{i+1} \\oplus B_i$ for $i = 2, 1, 0$, so $G_2 = B_3 \\oplus B_2$.",
        ["v7-sec-2"],
    ),
    q_obj(
        "c_v7_3a", "v7", "7-segment display logic", "Easy",
        "For an active-HIGH 7-segment display (segments `a` top clockwise through `f`, `g` middle), which BCD digit turns ON ALL 7 segments?",
        ["$8$", "$0$", "$9$", "$6$"],
        "A",
        "Digit `0` leaves middle segment `g` OFF; digit `8` lights `a, b, c, d, e, f, g` (all 7 segments).",
        ["v7-sec-3"],
    ),
    q_obj(
        "c_v7_4a", "v7", "Shared terms in multi-output", "Medium",
        "A 2-output circuit needs $F_1 = AB + BC$ and $F_2 = A'C' + BC$. How many 2-input gates are saved by sharing the product term $BC$ instead of realizing each SOP independently?",
        ["$1$ AND gate saved", "$2$ OR gates saved", "$3$ gates saved", "$0$ gates saved"],
        "A",
        "Realized separately: four ANDs + two ORs ($6$ gates). Computing $BC$ once and wiring its output to both OR gates uses three ANDs + two ORs ($5$ gates), saving $1$ AND gate.",
        ["v7-sec-4"],
    ),
    q_obj(
        "c_v7_5a", "v7", "Step 5 verification", "Easy",
        "In Step 5 of combinational design (verifying a gate schematic back against its truth table), you trace $F = (A \\oplus B) + B'C$ at input $(A,B,C) = (1, 1, 0)$. What should $F$ equal?",
        ["$0$", "$1$", "$X$", "High-$Z$"],
        "A",
        "Substitute directly: $A \\oplus B = 1 \\oplus 1 = 0$, and $B'C = 0 \\cdot 0 = 0$. Therefore $F = 0 + 0 = 0$.",
        ["v7-sec-5"],
    ),
    q_obj(
        "c_v7_5b", "v7", "Logic level verification", "Easy",
        "Suppose your BCD-to-Excess-3 circuit gives output $wxyz = 1000$ for input $ABCD = 0101$ (decimal $5$). Which output bit(s) indicate an error?",
        ["All OK! $5 + 3 = 8 = 1000_2$", "$w$ should be $0$", "$z$ should be $1$", "$x$ and $y$ should be $1$"],
        "A",
        "Excess-3 adds $3$ to the BCD digit: $5 + 3 = 8 = 1000_2$. Step 5 verification passes for this row.",
        ["v7-sec-5"],
    ),
    q_obj(
        "c_v7_6a", "v7", "Iterative bit-slice design", "Medium",
        "Why do we design an $N$-bit combinational circuit iteratively (copying a 1-bit cell $N$ times) instead of building one giant $2N$-input truth table?",
        ["A 32-bit adder truth table would have $2^{64}$ rows, whereas iterative design designs one small slice once", "Because $N$-bit circuits cannot be expressed in SOP form", "Because iterative circuits always have zero propagation delay", "Because K-maps do not work above 2 variables"],
        "A",
        "For $N=16$ or $32$ bits, direct truth-table/K-map synthesis explodes exponentially ($2^{2N}$ rows). Designing one reusable bit-slice scales linearly to any $N$.",
        ["v7-sec-6"],
    ),
    q_obj(
        "c_v7_6b", "v7", "Ripple vs parallel signals", "Easy",
        "In an iterative bit-slice chain (like ripple comparison or ripple addition), which signal passes from slice $i$ to slice $i+1$ (or $i-1$)?",
        ["An inter-cell state/carry/flag wire carrying summary info from prior slices", "A master clock wire toggling all slices simultaneously", "Only power and ground", "A tri-state bus shared by all slices"],
        "A",
        "Each iterative cell receives local operand bit(s) plus a boundary flag/carry wire from the neighboring slice and outputs the updated flag to the next slice.",
        ["v7-sec-6"],
    ),

    # ---------- v8 ----------
    q_obj(
        "c_v8_1a", "v8", "Half Adder vs Full Adder", "Easy",
        "A Full Adder adds three bits $A, B, C_{in}$. How many Half Adders and what extra gate are needed to build one Full Adder?",
        ["$2$ Half Adders and $1$ OR gate", "$2$ Half Adders and $1$ AND gate", "$3$ Half Adders and $1$ XOR gate", "$1$ Half Adder and $1$ OR gate"],
        "A",
        "The first HA gives $S_1 = A \\oplus B, C_1 = AB$; the second adds $S_1$ and $C_{in}$ to give $S = A \\oplus B \\oplus C_{in}$ and $C_2 = (A \\oplus B)C_{in}$; one OR combines $C_{out} = C_1 + C_2$.",
        ["v8-sec-1"],
    ),
    q_obj(
        "c_v8_1b", "v8", "Full Adder outputs", "Easy",
        "If Full Adder inputs are $A = 1, B = 0, C_{in} = 1$, what are $(C_{out}, S)$?",
        ["$C_{out} = 1, S = 0$", "$C_{out} = 0, S = 1$", "$C_{out} = 1, S = 1$", "$C_{out} = 0, S = 0$"],
        "A",
        "Sum is $1 + 0 + 1 = 2_{10} = 10_2$, so carry-out $C_{out} = 1$ and sum bit $S = 0$.",
        ["v8-sec-1"],
    ),
    q_obj(
        "c_v8_3a", "v8", "4-bit magnitude comparator", "Easy",
        "When comparing $A = 1011_2$ and $B = 1001_2$ starting from the MSB ($i = 3$), which bit position first decides that $A > B$?",
        ["Bit $i = 1$ ($A_1 = 1, B_1 = 0$)", "Bit $i = 3$ ($A_3 = 1, B_3 = 1$)", "Bit $i = 0$ ($A_0 = 1, B_0 = 1$)", "All 4 bits must tie before deciding"],
        "A",
        "Bits $3$ and $2$ match ($1=1, 0=0$). At bit $i = 1$, $A_1 = 1$ and $B_1 = 0$, so $A_1B_1' = 1$ immediately flags $A > B$.",
        ["v8-sec-3"],
    ),
    q_obj(
        "c_v8_5a", "v8", "2's complement adder-subtractor", "Easy",
        "In a 4-bit combined adder-subtractor using XOR gates on input $B$ and control signal $M$, what values do the XOR gates and $C_0$ receive to compute $A - B$?",
        ["$M = 1$, inverting $B$ via XOR and setting $C_0 = 1$", "$M = 0$, keeping $B$ unchanged and setting $C_0 = 1$", "$M = 1$, inverting $A$ via XOR and setting $C_0 = 0$", "$M = 0$, inverting $B$ and setting $C_0 = 0$"],
        "A",
        "Setting $M = 1$ makes $B_i \\oplus 1 = B_i'$ (1's complement) and feeds $C_0 = 1$, computing $A + B' + 1 = A - B$.",
        ["v8-sec-5"],
    ),
    q_obj(
        "c_v8_6a", "v8", "Design by contraction", "Medium",
        "Using design by contraction on a 4-bit adder to compute the constant increment $Y = A + 1$ ($C_0 = 1$, $B = 0000$), what does Full Adder slice $i$ with $B_i = 0$ simplify to?",
        ["A Half Adder adding $A_i$ and carry $C_i$", "A 2-input OR gate", "An XNOR gate only", "A Full Subtractor"],
        "A",
        "For $B_i = 0$, $S_i = A_i \\oplus 0 \\oplus C_i = A_i \\oplus C_i$ and $C_{i+1} = A_i \\cdot 0 + C_i(A_i \\oplus 0) = A_i C_i$, which are exact Half Adder equations!",
        ["v8-sec-6"],
    ),
    q_obj(
        "c_v8_7a", "v8", "BCD adder correction", "Medium",
        "In a single-digit BCD adder adding two BCD digits plus $C_{in}$, when is the binary correction $+6$ ($0110_2$) added to the 4-bit sum $Z_3Z_2Z_1Z_0$?",
        ["When $C_{out} = 1$, OR $Z_3Z_2 = 1$, OR $Z_3Z_1 = 1$ (raw sum $> 9$)", "Only when $Z_3 = 1$", "Whenever $Z_0 = 0$", "Only when both BCD inputs equal $9$"],
        "A",
        "A valid BCD sum lies in $0..9$. Sums $10..15$ trigger $Z_3Z_2 + Z_3Z_1 = 1$, and sums $16..19$ raise the 4-bit adder's carry-out $K = 1$; condition $C = K + Z_3Z_2 + Z_3Z_1$ adds $6$ to skip the 6 invalid states.",
        ["v8-sec-7"],
    ),

    # ---------- v9 ----------
    q_obj(
        "c_v9_1a", "v9", "Decoder basics", "Easy",
        "A 4-to-16 binary decoder with active-HIGH outputs and Enable $EN = 1$ receives input $A_3A_2A_1A_0 = 1010_2$. Which output pin is $1$?",
        ["Only $D_{10} = 1$; all other $15$ outputs are $0$", "All outputs except $D_{10}$ are $1$", "$D_5 = 1$ and $D_{10} = 1$", "$D_4 = 1$ only"],
        "A",
        "$1010_2 = 8 + 2 = 10$, so an active-high decoder asserts its $10$-th minterm output $D_{10} = 1$ and keeps every other output $0$.",
        ["v9-sec-1"],
    ),
    q_obj(
        "c_v9_1b", "v9", "Active-low decoder with enable", "Easy",
        "An active-LOW 2-to-4 decoder has active-LOW enable $\\overline{EN} = 1$ (disabled) and inputs $A_1A_0 = 10$. What are its 4 outputs $Y_3Y_2Y_1Y_0$?",
        ["$1111$", "$0000$", "$1011$", "$0100$"],
        "A",
        "Because the enable pin is active-LOW, setting $\\overline{EN} = 1$ disables the chip, forcing all active-LOW outputs to their inactive HIGH state ($1111$).",
        ["v9-sec-1"],
    ),
    q_obj(
        "c_v9_2a", "v9", "Decoder tree enable wiring", "Medium",
        "You build a 4-to-16 decoder using two 3-to-8 decoders with active-HIGH enables $E$, inputs $(w,x,y,z)$. How is MSB $w$ connected?",
        ["$w'$ enables the lower $0..7$ decoder; $w$ enables the upper $8..15$ decoder; $x,y,z$ feed both", "$w$ feeds all $3$ address pins of both decoders", "$z$ drives the enables while $w,x,y$ feed both decoders", "A third decoder is always required for $w$"],
        "A",
        "When $w = 0$, $w' = 1$ enables minterms $0..7$ indexed by $(x,y,z)$; when $w = 1$, $w = 1$ enables minterms $8..15$ indexed by $(x,y,z)$.",
        ["v9-sec-2"],
    ),
    q_obj(
        "c_v9_4a", "v9", "Priority encoder valid bit", "Easy",
        "Why does a 4-to-2 priority encoder have a third output $V$ (valid bit)?",
        ["To distinguish input $0001$ (code $00$, $V=1$) from no active inputs $0000$ (code $XX$, $V=0$)", "To invert the MSB when all inputs are $1$", "To double the number of priority levels to $8$", "To store the output on a clock edge"],
        "A",
        "Both $D_0=1$ and no-input ($0000$) would otherwise output $00$. Output $V = D_3 + D_2 + D_1 + D_0$ equals $1$ only when at least one input is active.",
        ["v9-sec-4"],
    ),
    q_obj(
        "c_v9_5a", "v9", "DEMUX vs decoder", "Easy",
        "How does a 1-to-4 Demultiplexer (DEMUX) with data input $D$ and select lines $(S_1, S_0)$ relate to a 2-to-4 decoder with Enable $E$?",
        ["They are the exact same circuit: wire $D$ to the decoder's Enable $E$, and $(S_1,S_0)$ to its address inputs", "A DEMUX uses 4 OR gates whereas a decoder uses 4 XOR gates", "A DEMUX compresses 4 lines to 1 line", "They cannot perform each other's roles"],
        "A",
        "When $E$ is driven by data bit $D$, the selected decoder line outputs $D$ while all unselected lines stay inactive ($0$), which is the exact 1-to-4 DEMUX function.",
        ["v9-sec-5"],
    ),
    q_obj(
        "c_v9_6a", "v9", "MUX folding 4-to-1", "Medium",
        "Implement $F(A,B,C) = \\sum m(1, 2, 4, 7)$ with a 4-to-1 MUX whose select lines are $S_1 = A, S_0 = B$. What are $(I_0, I_1, I_2, I_3)$ in terms of $C$?",
        ["$(C, C', C', C)$", "$(C', C, C, C')$", "$(1, 0, C, C')$", "$(C, C, C', C')$"],
        "A",
        "For $AB=00$ ($m_0,m_1$): $m_1$ is in $F \\implies I_0 = C$. For $AB=01$ ($m_2,m_3$): $m_2$ is in $F \\implies I_1 = C'$. For $AB=10$ ($m_4,m_5$): $m_4$ is in $F \\implies I_2 = C'$. For $AB=11$ ($m_6,m_7$): $m_7$ is in $F \\implies I_3 = C$.",
        ["v9-sec-6"],
    ),

    # ---------- v10 ----------
    q_obj(
        "c_v10_1a", "v10", "Verilog sized literals", "Easy",
        "In Verilog, what decimal value does the constant `6'h2A` represent?",
        ["$42$", "$26$", "$34$", "$10$"],
        "A",
        "`6'h2A` is a 6-bit hexadecimal literal: $2 \\times 16 + 10 = 42_{10} = 101010_2$.",
        ["v10-sec-1"],
    ),
    q_obj(
        "c_v10_2a", "v10", "Signed vs unsigned Verilog comparison", "Medium",
        "Given `wire [3:0] a = 4'b1111;` and `wire [3:0] b = 4'b0001;` (unsigned), what is `a > b`? And what if both are declared `signed`?",
        ["Unsigned: `1` ($15 > 1$); Signed: `0` ($-1 > 1$ is false)", "Unsigned: `0`; Signed: `1`", "Both evaluate to `1`", "Both evaluate to `0`"],
        "A",
        "By default Verilog vectors are unsigned ($4'b1111 = 15 > 1$). With `signed`, $4'b1111$ is $-1$ in 2's complement, and $-1 > 1$ is `0`.",
        ["v10-sec-2"],
    ),
    q_obj(
        "c_v10_3a", "v10", "Sensitivity list bug", "Easy",
        "Why is `always @(a)` dangerous for combinational logic computing `y = a & b;`?",
        ["Changes to `b` while `a` stays constant will NOT re-trigger simulation (`y` stays stale)", "It causes a syntax error in Verilog-2001", "It forces `y` to be declared `wire`", "It automatically converts `y` into an edge-triggered flip-flop"],
        "A",
        "Omitting `b` from the sensitivity list creates a simulation mismatch against hardware; use `always @(*)` so every read signal is auto-included.",
        ["v10-sec-3"],
    ),
    q_obj(
        "c_v10_5a", "v10", "casez don't-care bits", "Medium",
        "In a Verilog priority encoder using `casez (req)`, which case item matches any 4-bit `req` whose MSB `req[3]` is `1`?",
        ["`4'b1???: y = 2'd3;`", "`4'b1xxx: y = 2'd3;` with standard `case`", "`4'b0111: y = 2'd3;`", "`4'b?000: y = 2'd3;`"],
        "A",
        "`casez` treats `?` (and `z`) as wildcard don't-care bits during comparison, so `4'b1???` matches whenever bit 3 is `1`.",
        ["v10-sec-5"],
    ),
    q_obj(
        "c_v10_5b", "v10", "MUX via case block", "Easy",
        "When writing a 4-to-1 MUX inside `always @(*) case (sel)`, why include `default: y = 1'b0;`?",
        ["To prevent an unintentional latch if `sel` takes `x`/`z` or non-covered branches", "Because `case` requires at least 5 branches to compile", "To convert the MUX into a clock-enabled flip-flop", "To make `y` active-low"],
        "A",
        "Covering all branches or adding `default:` guarantees `y` is always assigned for every input case, ensuring pure combinational synthesis with no inferred latch.",
        ["v10-sec-5"],
    ),

    # ---------- v11 (CRITICAL: includes thorough Latches & D-FF coverage!) ----------
    q_obj(
        "c_v11_1a", "v11", "NOR SR latch", "Easy",
        "A NOR $SR$ latch starts at $Q = 0, Q' = 1$. You apply $(S, R) = (1, 0)$, then $(0, 0)$, then $(0, 1)$, then $(0, 0)$. What is the final $(Q, Q')$?",
        ["$Q = 0, Q' = 1$", "$Q = 1, Q' = 0$", "$Q = 0, Q' = 0$ (forbidden)", "$Q = 1, Q' = 1$ (forbidden)"],
        "A",
        "First $(1,0)$ Sets $Q=1, Q'=0$; then $(0,0)$ holds $1$; then $(0,1)$ Resets $Q=0, Q'=1$; finally $(0,0)$ holds $Q = 0, Q' = 1$.",
        ["v11-sec-1"],
    ),
    q_obj(
        "c_v11_1b", "v11", "NAND active-low SR latch", "Medium",
        "In a cross-coupled NAND $\\bar{S}\\bar{R}$ latch, which input combination is the <strong>Hold</strong> state and which is the <strong>Forbidden</strong> state?",
        ["Hold: $(\\bar{S}, \\bar{R}) = (1, 1)$; Forbidden: $(0, 0)$ (forces $Q=Q'=1$)", "Hold: $(\\bar{S}, \\bar{R}) = (0, 0)$; Forbidden: $(1, 1)$", "Hold: $(\\bar{S}, \\bar{R}) = (1, 0)$; Forbidden: $(0, 1)$", "Hold: $(\\bar{S}, \\bar{R}) = (0, 1)$; Forbidden: $(1, 1)$"],
        "A",
        "For NAND, $0$ forces output $1$, while $1$ lets the cross-coupled loop hold its bit. So $(1,1)$ holds the stored state and $(0,0)$ forces $Q = Q' = 1$ (forbidden).",
        ["v11-sec-1"],
    ),
    q_obj(
        "c_v11_1c", "v11", "Gated SR latch with enable C", "Medium",
        "A gated $SR$ latch has inputs $(S, R) = (1, 0)$ while enable $C = 0$, and it currently stores $Q = 0$. What happens to $Q$?",
        ["$Q$ stays $0$ (Hold) because $C = 0$ blocks $S$ and $R$", "$Q$ immediately becomes $1$ because $S = 1$", "$Q$ enters the forbidden state", "$Q$ toggles on every change of $S$"],
        "A",
        "When $C = 0$, the front steering NAND gates output $(\\bar{S}, \\bar{R}) = (1, 1)$ regardless of $S$ and $R$, keeping the inner latch frozen in Hold mode.",
        ["v11-sec-1"],
    ),
    q_obj(
        "c_v11_2a", "v11", "Gated D latch transparency", "Easy",
        "When is a gated $D$ latch called <strong>transparent</strong>?",
        ["Whenever enable $C = 1$, because any change on $D$ passes straight through to $Q$ immediately", "Only on the positive rising edge of $C$", "Whenever $C = 0$ and $D = 1$", "Only when $D$ toggles faster than the clock"],
        "A",
        "Unlike an edge-triggered flip-flop, a $D$ latch is level-sensitive: for the entire time $C = 1$, $Q$ follows $D$ continuously.",
        ["v11-sec-2"],
    ),
    q_obj(
        "c_v11_2b", "v11", "Why latches fail in FSM loops", "Medium",
        "Why must you NEVER use level-sensitive gated $D$ latches as state registers in a synchronous feedback loop (such as $D = Q'$)?",
        ["While $C = 1$, changes in $Q$ race back through the combinational logic and open latch multiple times in one clock pulse", "Because a $D$ latch has an extra forbidden state when $D = 1$", "Because a $D$ latch takes twice as many clock cycles to reset", "Because $D$ latches cannot hold a $0$ when $C = 0$"],
        "A",
        "In a feedback loop while $C = 1$, the new $Q$ changes $D$, which passes right through the still-open latch again (transparency trap), leaving an unpredictable final state.",
        ["v11-sec-2"],
    ),
    q_obj(
        "c_v11_2c", "v11", "D latch vs Edge-triggered D-FF", "Medium",
        "A positive-edge-triggered $D$ flip-flop and a positive-level-sensitive $D$ latch both start at $Q = 0$ and share clock $C = 1$ from $t=0..10$ ns. Input $D$ pulses HIGH only from $t = 4$ ns to $t = 7$ ns. What are their outputs at $t = 8$ ns?",
        ["D latch: $Q = 0$ (dropped back at $7$ ns); D flip-flop: $Q = 0$ (sampled $D=0$ at rising edge $t=0$)", "D latch: $Q = 1$; D flip-flop: $Q = 1$", "D latch: $Q = 0$; D flip-flop: $Q = 1$", "D latch: $Q = 1$; D flip-flop: $Q = 0$"],
        "A",
        "The $D$ latch followed $D$ up to $1$ at $t=4$ ns and back down to $0$ at $t=7$ ns ($Q=0$ at $t=8$ ns). The positive-edge D-FF only sampled $D=0$ at the rising edge $t=0$, so it stayed $0$ the whole time.",
        ["v11-sec-2"],
    ),
    q_obj(
        "c_v11_4a", "v11", "Setup & hold timing", "Medium",
        "A synchronous sequential circuit uses flip-flops with $t_{pFF} = 2\\text{ ns}$, $t_{setup} = 1.5\\text{ ns}$, $t_{hold} = 1\\text{ ns}$, and combinational path delays ranging from $t_{comb,\\min} = 1.5\\text{ ns}$ to $t_{comb,\\max} = 6.5\\text{ ns}$. What is the minimum valid clock period $T_{\\min}$, and is the hold constraint satisfied?",
        ["$T_{\\min} = 10\\text{ ns}$; hold satisfied ($2 + 1.5 = 3.5\\text{ ns} \\ge 1\\text{ ns}$)", "$T_{\\min} = 8.5\\text{ ns}$; hold violated", "$T_{\\min} = 5\\text{ ns}$; hold satisfied", "$T_{\\min} = 10\\text{ ns}$; hold violated ($1.5 < 2$)"],
        "A",
        "Setup requires $T_{\\min} = t_{pFF} + t_{comb,\\max} + t_{setup} = 2 + 6.5 + 1.5 = 10\\text{ ns}$. Hold requires $t_{pFF} + t_{comb,\\min} \\ge t_{hold}$, and $2 + 1.5 = 3.5\\text{ ns} \\ge 1\\text{ ns}$, so hold is safely met.",
        ["v11-sec-4"],
    ),
    q_obj(
        "c_v11_6a", "v11", "Mealy vs Moore state count", "Easy",
        "When designing an overlapping `101` sequence detector from scratch, how many states are needed in a minimal **Mealy** machine vs. a minimal **Moore** machine?",
        ["$3$ Mealy states vs. $4$ Moore states", "$4$ Mealy states vs. $3$ Moore states", "$2$ Mealy states vs. $3$ Moore states", "$3$ Mealy states vs. $3$ Moore states"],
        "A",
        "A Mealy machine outputs $1$ on the transition when seeing the final `1` in state `S2` (so it needs `3` states: `S0` reset, `S1` got `1`, `S2` got `10`). A Moore machine must move into an extra state `S3` where output $Z = 1$, taking `4` states.",
        ["v11-sec-6"],
    ),
    q_obj(
        "c_v11_7a", "v11", "State equivalence / reduction", "Medium",
        "In a state table, states $S_2$ and $S_4$ produce identical outputs for every input AND transition to the exact same next states for every input. What can you do?",
        ["Merge $S_2$ and $S_4$ into one state (they are equivalent), potentially saving a flip-flop", "Remove both states immediately", "Force $S_2$ to transition only to $S_0$", "Duplicate $S_2$ if it is a Mealy machine"],
        "A",
        "Two states with identical outputs and identical (or equivalent) next states for every input $X$ are redundant/equivalent and can be merged cleanly.",
        ["v11-sec-7"],
    ),
    q_obj(
        "c_v11_7b", "v11", "Serial binary adder FSM", "Medium",
        "How many states (and flip-flops) does a minimal serial binary adder FSM need to add two $N$-bit numbers bit-by-bit starting from the LSB?",
        ["$2$ states ($C=0$ carry-clear and $C=1$ carry-set), $1$ D flip-flop", "$N$ states, $N$ flip-flops", "$4$ states, $2$ flip-flops", "$1$ state, $0$ flip-flops"],
        "A",
        "A serial adder only needs to remember one bit of information between clock ticks—the previous carry-out ($C = 0$ or $C = 1$)—which requires just $2$ states ($1$ flip-flop).",
        ["v11-sec-7"],
    ),

    # ---------- v12 ----------
    q_obj(
        "c_v12_1a", "v12", "Parallel-load register", "Easy",
        "In a 4-bit parallel-load register built with D flip-flops and 2-to-1 MUXes controlled by `Load`, what should happen when `Load = 0`?",
        ["Each flip-flop reloads its own current $Q_i$ on the clock edge (Hold)", "All flip-flops clear to $0000$ immediately", "The register shifts right by 1 bit", "Clock edges are disconnected directly via an AND gate"],
        "A",
        "To avoid clock gating glitches, `Load = 0` routes each $Q_i$ back to $D_i$ through a 2-to-1 MUX, cleanly holding the stored value on every clock edge.",
        ["v12-sec-1"],
    ),
    q_obj(
        "c_v12_1b", "v12", "Register clock gating pitfall", "Easy",
        "Why do standard parallel-load registers use a MUX on each $D$ input (`Load ? I_i : Q_i`) instead of gating the clock with `clk & Load`?",
        ["Clock gating causes clock skew and false glitches if `Load` changes while `clk` is high", "Because D flip-flops do not support `Load = 1`", "Because MUXes use fewer transistors than an AND gate", "Because clock-gating clears the register asynchronously"],
        "A",
        "Gating the clock creates skew relative to other registers and glitches whenever `Load` changes mid-pulse. Feedback MUXing keeps a clean global clock.",
        ["v12-sec-1"],
    ),
    q_obj(
        "c_v12_3a", "v12", "Universal shift register modes", "Easy",
        "A 4-bit universal shift register has mode select $(s_1, s_0)$: `00` Hold, `01` Shift-Right, `10` Shift-Left, `11` Parallel Load. To double an unsigned stored value (shift left toward MSB) on the next clock edge, set $(s_1, s_0)$ to:",
        ["`10` (with serial left-shift input `0`)", "`01`", "`00`", "`11`"],
        "A",
        "Mode `10` shifts each bit toward the higher index ($Q_i^+ = Q_{i-1}$, multiplying unsigned binary by $2$ when shifting in `0`).",
        ["v12-sec-3"],
    ),
    q_obj(
        "c_v12_3b", "v12", "Universal shift register hardware", "Easy",
        "Inside one bit slice $i$ of a bidirectional universal shift register (Hold, Shift-Right, Shift-Left, Parallel Load), what combinational block feeds $D_i$ of its flip-flop?",
        ["A 4-to-1 MUX selecting among $(Q_i, Q_{i+1}, Q_{i-1}, I_i)$ via $(s_1, s_0)$", "A 2-to-1 MUX only", "A 3-to-8 decoder", "A Half Adder"],
        "A",
        "Four operating modes require a 4-to-1 MUX per bit stage driven by $(s_1, s_0)$ choosing Hold ($Q_i$), Shift-Right ($Q_{i+1}$), Shift-Left ($Q_{i-1}$), or Load ($I_i$).",
        ["v12-sec-3"],
    ),
    q_obj(
        "c_v12_4a", "v12", "Ripple counter clock wiring", "Easy",
        "In a 4-bit binary UP ripple counter using negative-edge-triggered $T$ flip-flops ($T = 1$ for all FFs), what clocks flip-flop $Q_2$?",
        ["The output $Q_1$ of the previous stage", "The global system clock directly", "The output $Q_1'$", "The AND gate $Q_0 \\cdot Q_1$"],
        "A",
        "When $Q_1$ falls from $1 \\to 0$ (after counting $0011 \\to 0100$), that falling edge clocks a negative-edge-triggered $Q_2$ to toggle it.",
        ["v12-sec-4"],
    ),
    q_obj(
        "c_v12_5a", "v12", "Synchronous counter unused state", "Medium",
        "In a synchronous 4-bit up/down counter with `Enable` and `Up/Down'` (`Up=1` counts up, `Up=0` counts down), what happens if `Enable = 0`?",
        ["All flip-flop toggle/load inputs hold $Q$ (count stays frozen on clock edges)", "The counter resets to `0000`", "The counter switches to ripple mode", "Only $Q_0$ continues toggling"],
        "A",
        "When `Enable = 0`, every stage receives toggle $T_i = 0$ (or $D_i = Q_i$), so all bits remain unchanged on clock edges.",
        ["v12-sec-5"],
    ),
    q_obj(
        "c_v12_6a", "v12", "Synchronous mod-6 counter", "Medium",
        "A 3-bit binary counter has a **SYNCHRONOUS** clear (`Clear` takes effect on the next clock edge) and is wired to build a mod-6 counter ($0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 0$). Which state must trigger the `Clear` logic?",
        ["$5$ ($101_2$)", "$6$ ($110_2$)", "$4$ ($100_2$)", "$7$ ($111_2$)"],
        "A",
        "Because synchronous clear acts at the NEXT clock edge, state $5$ ($101_2$) must be decoded so the counter stays at $5$ for one full clock cycle and clears to $000_2$ on the next edge (whereas async clear decodes $6$).",
        ["v12-sec-6"],
    ),

    # ---------- v13 ----------
    q_obj(
        "c_v13_1a", "v13", "Verilog D latch vs D-FF", "Easy",
        "Which `always` block correctly models an edge-triggered D flip-flop rather than a level-sensitive D latch?",
        ["`always @(posedge clk) q <= d;`", "`always @(clk, d) if (clk) q <= d;`", "`always @(*) if (clk) q = d;`", "`assign q = clk ? d : q;`"],
        "A",
        "`@(posedge clk)` triggers only on the $0 \\to 1$ rising transition of `clk`, modeling a flip-flop. `@(clk, d)` or `@(*)` with `if (clk)` models a transparent level-sensitive D latch.",
        ["v13-sec-1"],
    ),
    q_obj(
        "c_v13_1b", "v13", "Modeling D latch in Verilog", "Easy",
        "Which Verilog behavioral code intentionally describes a transparent positive-level D latch?",
        ["`always @(en, d) if (en) q = d;`", "`always @(posedge en) q <= d;`", "`always @(*) q = en & d;`", "`always @(negedge en) q <= d;`"],
        "A",
        "When `en` is in a level-sensitive sensitivity list without `posedge`/`negedge` and `q` is omitted when `en == 0`, synthesis creates a D latch that tracks `d` while `en = 1` and holds when `en = 0`.",
        ["v13-sec-1"],
    ),
    q_obj(
        "c_v13_2a", "v13", "Synchronous reset in Verilog", "Easy",
        "Which Verilog block describes a D flip-flop with a **SYNCHRONOUS** active-high reset `rst`?",
        ["`always @(posedge clk) if (rst) q <= 0; else q <= d;`", "`always @(posedge clk, posedge rst) if (rst) q <= 0; else q <= d;`", "`always @(posedge rst) q <= 0;`", "`always @(rst, d) if (rst) q = 0;`"],
        "A",
        "With only `posedge clk` in the sensitivity list, `rst` is sampled exclusively at the rising clock edge—synchronous reset.",
        ["v13-sec-2"],
    ),
    q_obj(
        "c_v13_4a", "v13", "Verilog up-counter with sync load", "Easy",
        "Inside `always @(posedge clk)`, which code builds a 4-bit counter with synchronous clear (`clr`) and enable (`en`)?",
        ["`if (clr) q <= 4'd0; else if (en) q <= q + 1'b1;`", "`if (en) q <= 4'd0; else q <= q + 1;`", "`q = clr ? 0 : q + en;` inside `always @(*)`", "`always @(q) q <= q + 1;`"],
        "A",
        "Synchronous priority checks `clr` first to reset `q` to `0`, otherwise `else if (en)` increments `q` by `1` on each `posedge clk`, and holds `q` when both are `0`.",
        ["v13-sec-4"],
    ),
    q_obj(
        "c_v13_5a", "v13", "Mealy vs Moore in 2-block FSM", "Medium",
        "In standard 2-block FSM Verilog style (Block 1: sequential `state <= next`; Block 2: combinational `always @(*)`), how does a Moore output differ from a Mealy output?",
        ["Moore output depends only on `state`, whereas Mealy output depends on both `state` and input(s) (e.g., `x`)", "Moore output must be assigned inside Block 1 with `<=`", "Mealy output cannot appear inside `case (state)`", "Moore FSMs cannot have a `default:` branch"],
        "A",
        "A Moore output is a function solely of current `state`; a Mealy output is evaluated inside the `case (state)` (or `assign`) as a function of both `state` and external input(s).",
        ["v13-sec-5"],
    ),
    q_obj(
        "c_v13_6a", "v13", "Clock generation in testbench", "Easy",
        "Which testbench snippet generates a clean $20$-time-unit period clock (`50%` duty cycle) starting at `0`?",
        ["`initial clk = 0; always #10 clk = ~clk;`", "`always #20 clk = ~clk;` without initializing `clk`", "`initial #10 clk = 1;`", "`assign #10 clk = ~clk;`"],
        "A",
        "Initializing `clk = 0` prevents `clk = x` (`~x` stays `x` forever!), and toggling every `#10` gives $10$ low + $10$ high $= 20$ time units per full period.",
        ["v13-sec-6"],
    ),
    q_obj(
        "c_v13_6b", "v13", "Structural sequential instantiation", "Easy",
        "When building a 2-bit shift register structurally in Verilog by instantiating two `DFF` modules `(input d, clk, output q)`, how must the internal stage wire `w` be declared?",
        ["`wire w;` connecting `ff0(.d(din), .clk(clk), .q(w))` to `ff1(.d(w), .clk(clk), .q(dout))`", "`reg w;` connecting `ff0` to `ff1`", "`input w;` in the top module header", "`localparam w = 0;`"],
        "A",
        "Module output ports connected between child instances must always attach to `wire` nets, never `reg` variables.",
        ["v13-sec-6"],
    ),
]


def fix_c_v3_3a():
    # Double check c_v3_3a mathematically:
    # F(A,B,C) = (A + B')(B + C)
    # 0-rows of (A+B'): A=0, B=1 -> rows 010 (m2), 011 (m3)
    # 0-rows of (B+C):  B=0, C=0 -> rows 000 (m0), 100 (m4)
    # Union of 0-rows = {0, 2, 3, 4} -> M(0, 2, 3, 4)!
    for q in NEW_QUESTIONS:
        if q["id"] == "c_v3_3a":
            q["choices"] = [
                "$\\prod M(0, 2, 3, 4)$",
                "$\\prod M(1, 5, 6, 7)$",
                "$\\prod M(0, 1, 2, 4)$",
                "$\\prod M(2, 3, 5, 6)$",
            ]
            q["correct_answer"] = "A"
            q["solution"] = (
                "<p>Find which rows force each sum factor to $0$: "
                "$(A + B') = 0$ when $A=0, B=1$, which covers rows $010_2 = M_2$ and $011_2 = M_3$. "
                "$(B + C) = 0$ when $B=0, C=0$, which covers rows $000_2 = M_0$ and $100_2 = M_4$. "
                "Combining all $0$-rows gives $F = \\prod M(0, 2, 3, 4)$.</p>"
            )
            q["solutionHtml"] = q["solution"]
            q["answerText"] = f"(A) {q['choices'][0]}"


def main():
    fix_c_v3_3a()

    # Load existing 72 original questions (idempotent even when BANK_JSON already holds 156+ questions)
    raw = json.loads(BANK_JSON.read_text(encoding="utf-8"))
    raw_all = raw["all_questions"] if isinstance(raw, dict) else raw
    orig_qs = [q for q in raw_all if q["id"] in EXISTING_CONCEPT_MAP]
    assert len(orig_qs) == 72, f"Expected 72 original questions, got {len(orig_qs)}"

    existing_ids = {q["id"] for q in orig_qs}
    assert set(EXISTING_CONCEPT_MAP.keys()) == existing_ids, "EXISTING_CONCEPT_MAP mismatch!"

    all_qs = []
    for q in orig_qs:
        q_copy = dict(q)
        q_copy["conceptIds"] = EXISTING_CONCEPT_MAP[q["id"]]
        all_qs.append(q_copy)

    # Insert new questions grouped cleanly by topicId (ch order v1..v13)
    # Balance correct_answer letters across A/B/C/D deterministically
    for idx_n, nq in enumerate(NEW_QUESTIONS):
        target_idx = (idx_n * 3 + 1) % 4  # spreads evenly across B, A, D, C
        cur_idx = "ABCD".index(nq["correct_answer"])
        if cur_idx != target_idx:
            ch = list(nq["choices"])
            ch[cur_idx], ch[target_idx] = ch[target_idx], ch[cur_idx]
            nq["choices"] = ch
            nq["correct_answer"] = "ABCD"[target_idx]
            nq["answerText"] = f"({nq['correct_answer']}) {ch[target_idx]}"

    new_by_vid = {}
    for q in NEW_QUESTIONS:
        assert q["id"] not in existing_ids, f"Duplicate id {q['id']}"
        new_by_vid.setdefault(q["topicId"], []).append(q)

    # Balance correct_answer letters across A/B/C/D for OLD_EXAM_QUESTIONS while pinning "None/All of the above"
    pinned_choice_re = re.compile(
        r"none\s+of\s+the\s+above|all\s+of\s+the\s+above|none\s+of\s+above|neither|both|cannot\s+be\s+determined",
        re.I,
    )
    old_seen_ids = set(existing_ids) | {q["id"] for q in NEW_QUESTIONS}
    old_by_vid = {}
    for idx_o, raw_oq in enumerate(OLD_EXAM_QUESTIONS):
        oq = dict(raw_oq)
        assert oq["id"] not in old_seen_ids, f"Duplicate old exam id {oq['id']}"
        old_seen_ids.add(oq["id"])
        ch = list(oq["choices"])
        cur_ans = oq["correct_answer"]
        if len(ch) >= 4 and cur_ans in "ABCD":
            cur_idx = "ABCD".index(cur_ans)
            if not pinned_choice_re.search(ch[cur_idx]):
                eligible = [ti for ti in range(4) if not pinned_choice_re.search(ch[ti])]
                if len(eligible) >= 2:
                    rot = [(idx_o * 3 + 1 + k) % 4 for k in range(4)]
                    target_idx = next((ti for ti in rot if ti in eligible), cur_idx)
                    if cur_idx != target_idx:
                        ch[cur_idx], ch[target_idx] = ch[target_idx], ch[cur_idx]
                        oq["choices"] = ch
                        oq["correct_answer"] = "ABCD"[target_idx]
                        oq["answerText"] = f"({oq['correct_answer']}) {ch[target_idx]}"
        old_by_vid.setdefault(oq["topicId"], []).append(oq)

    ordered = []
    vid_counter = {}
    for i in range(1, 14):
        vid = f"v{i}"
        chunk = [q for q in all_qs if q["topicId"] == vid] + new_by_vid.get(vid, []) + old_by_vid.get(vid, [])
        for idx, q in enumerate(chunk, 1):
            if not q.get("number") or not str(q["number"]).strip():
                q["number"] = str(idx)
            if not q.get("questionNumber") or not str(q["questionNumber"]).strip():
                q["questionNumber"] = f"Q{q['number']}"
        ordered.extend(chunk)
        vid_counter[vid] = len(chunk)

    # Verify total count & 0 duplicates
    assert len(ordered) == 72 + len(NEW_QUESTIONS) + len(OLD_EXAM_QUESTIONS), f"Unexpected total {len(ordered)}"
    assert len({q["id"] for q in ordered}) == len(ordered), "Duplicate IDs detected!"

    # Discover all 80 conceptIds in sections/v1..v13 and verify coverage >= 2 each
    all_concepts = []
    for i in range(1, 14):
        txt = (SECTIONS_DIR / f"v{i}" / f"page_v{i}.html").read_text(encoding="utf-8")
        cids = re.findall(r'<div[^>]*id="(v\d+-sec-\d+)"', txt)
        all_concepts.extend(cids)

    concept_counts = {cid: 0 for cid in all_concepts}
    for q in ordered:
        cids = q.get("conceptIds") or []
        assert len(cids) >= 1, f"{q['id']} missing conceptIds"
        for cid in cids:
            assert cid in concept_counts, f"{q['id']} references unknown concept {cid}"
            concept_counts[cid] += 1

    under_2 = {cid: cnt for cid, cnt in concept_counts.items() if cnt < 2}
    assert not under_2, f"Concepts with < 2 questions: {under_2}"

    # Verify all 15 portal terms have >= 2 questions
    all_exam_terms = [
        "T261", "T242", "T241", "T232", "T231",
        "T221", "T213", "T201", "T162", "T161",
        "T151", "T142", "T141", "Verilog_L2", "Practice",
    ]
    term_counts = collections.Counter(q.get("term") for q in ordered)
    under_terms = {t: term_counts[t] for t in all_exam_terms if term_counts[t] < 2}
    assert not under_terms, f"Terms with < 2 questions: {under_terms}"

    # Verify all <img> paths exist on disk and 0 raw backticks or '**' in visible question fields
    for q in ordered:
        for field_name, field_val in [("question", q.get("question", "")), ("solution", q.get("solution", ""))] + [
            (f"choice[{ci}]", c) for ci, c in enumerate(q.get("choices", []))
        ]:
            assert "`" not in field_val, f"Raw backtick in {q['id']} {field_name}: {field_val[:120]}"
            assert "**" not in field_val, f"Raw markdown bold in {q['id']} {field_name}: {field_val[:120]}"
            for src in re.findall(r'<img[^>]+src="([^"]+)"', field_val):
                img_path = ROOT / src
                assert img_path.exists(), f"Missing image {src} in {q['id']}"

    # Write canonical JSON & JS
    out_json = {"version": VERSION, "all_questions": ordered}
    BANK_JSON.write_text(json.dumps(out_json, indent=1, ensure_ascii=False) + "\n", encoding="utf-8")
    js_body = f'window.COURSE_BANK_VERSION = "{VERSION}";\nwindow.COURSE_BANK = {json.dumps(ordered, indent=1, ensure_ascii=False)};\n'
    BANK_JS.write_text(js_body, encoding="utf-8")

    ans_dist = dict(sorted(collections.Counter(q["correct_answer"] for q in ordered).items()))
    print(f"[OK] Built bank version={VERSION}: {len(ordered)} total questions (72 original + {len(NEW_QUESTIONS)} concept-aligned + {len(OLD_EXAM_QUESTIONS)} old exam)")
    print(f"[OK] Covered {len(all_concepts)}/{len(all_concepts)} concepts (min={min(concept_counts.values())}, max={max(concept_counts.values())})")
    print("Per-chapter counts:", vid_counter)
    print("Per-term counts:", dict(term_counts))
    print("Answer letter distribution:", ans_dist)


if __name__ == "__main__":
    main()
