window.COURSE_BANK_VERSION = "coe202_mock_v1";
window.COURSE_BANK = [
  {
    "id": "COE202-M1-V1",
    "topicId": "v1",
    "topicTitle": "Number Systems, Arithmetic & Codes",
    "term": "T241 M1",
    "number": "1",
    "section": "1.1 Number Systems",
    "topic": "Base Conversion & BCD",
    "difficulty": "Easy",
    "question": "Convert decimal $42_{10}$ into binary and hexadecimal.",
    "choices": [
      "A) $101010_2$ and $2A_{16}$",
      "B) $101100_2$ and $2C_{16}$",
      "C) $100110_2$ and $26_{16}$",
      "D) $110010_2$ and $32_{16}$"
    ],
    "correct_answer": "A",
    "solution": "<p>Divide $42$ by $2$ repeatedly: $42 = 32 + 8 + 2 = 101010_2$. Grouping nibbles gives $0010\\ 1010_2 = 2A_{16}$.</p>"
  },
  {
    "id": "COE202-M1-V2",
    "topicId": "v2",
    "topicTitle": "Binary Logic & Boolean Algebra",
    "term": "T241 M1",
    "number": "2",
    "section": "1.2 Boolean Algebra",
    "topic": "DeMorgan & Identities",
    "difficulty": "Easy",
    "question": "Apply DeMorgan's law to simplify $(A + B')'$:",
    "choices": [
      "A) $A' + B$",
      "B) $A' B$",
      "C) $A B'$",
      "D) $A + B$"
    ],
    "correct_answer": "B",
    "solution": "<p>Complement the OR to AND and complement each literal: $(A + B')' = A' \\cdot (B')' = A'B$.</p>"
  },
  {
    "id": "COE202-M1-V3",
    "topicId": "v3",
    "topicTitle": "Canonical & Standard Forms",
    "term": "T242 M1",
    "number": "3",
    "section": "1.3 Canonical Forms",
    "topic": "Minterms & Maxterms",
    "difficulty": "Medium",
    "question": "If $F(A,B,C) = \\sum m(1,3,5,7)$, what is $F$ in Product of Maxterms?",
    "choices": [
      "A) $\\prod M(1,3,5,7)$",
      "B) $\\prod M(0,2,4,6)$",
      "C) $\\prod M(0,1,2,3)$",
      "D) $\\prod M(4,5,6,7)$"
    ],
    "correct_answer": "B",
    "solution": "<p>Maxterm indices are the complement set of minterm indices: $\\{0,2,4,6\\}$.</p>"
  },
  {
    "id": "COE202-M1-V4",
    "topicId": "v4",
    "topicTitle": "Gate Timing, Universal Gates & XOR/Parity",
    "term": "T242 M1",
    "number": "4",
    "section": "1.4 Timing & Parity",
    "topic": "NAND Implementation & Delay",
    "difficulty": "Medium",
    "question": "A two-level SOP circuit with AND-OR gates converts directly to:",
    "choices": [
      "A) NOR-NOR two-level network",
      "B) NAND-NAND two-level network",
      "C) XOR-AND network",
      "D) Single OR gate"
    ],
    "correct_answer": "B",
    "solution": "<p>Inserting bubbles at AND outputs and OR inputs converts AND-OR into NAND-NAND.</p>"
  },
  {
    "id": "COE202-M1-V5",
    "topicId": "v5",
    "topicTitle": "Karnaugh Maps & Don't-Care Simplification",
    "term": "T241 M1",
    "number": "5",
    "section": "1.5 Karnaugh Maps",
    "topic": "K-Map Simplification",
    "difficulty": "Medium",
    "question": "Using the K-map grid shown below, simplify $F(A,B,C,D) = \\sum m(0,1,2,3,8,9,10,11)$:<br><img class=\"q-figure\" src=\"figures/qbank/qbank_kmap.png\" alt=\"K-map figure\">",
    "choices": [
      "A) $B'$",
      "B) $A'$",
      "C) $C'$",
      "D) $B$"
    ],
    "correct_answer": "A",
    "solution": "<p>Minterms $0..3$ and $8..11$ form a single 8-cell octet where $B=0$, simplifying to $B'$.</p>"
  },
  {
    "id": "COE202-M2-V6",
    "topicId": "v6",
    "topicTitle": "Verilog Part 1 — Structural & Dataflow",
    "term": "T261 Exam 2",
    "number": "1",
    "section": "2.1 Verilog Part 1",
    "topic": "Structural Instantiation & Delay",
    "difficulty": "Medium",
    "question": "In Verilog Part 1, which continuous statement models an OR gate with a 2 ns delay?",
    "choices": [
      "A) assign #2 Fout = Fin | Xi;",
      "B) assign Fout = Fin | Xi;",
      "C) wire #2 Fout = Fin | Xi;",
      "D) always Fout = Fin | Xi;"
    ],
    "correct_answer": "A",
    "solution": "<p>Continuous dataflow assignment places the delay right after <code>assign</code>: <code>assign #2 Fout = Fin | Xi;</code>.</p>"
  },
  {
    "id": "COE202-M2-V7",
    "topicId": "v7",
    "topicTitle": "Combinational Circuit Design Procedure",
    "term": "T242 M2",
    "number": "7",
    "section": "2.2 Comb. Design",
    "topic": "Code Converters",
    "difficulty": "Medium",
    "question": "How many outputs does a standard 4-bit BCD-to-7-segment combinational decoder require?",
    "choices": [
      "A) 4 outputs",
      "B) 7 outputs",
      "C) 8 outputs",
      "D) 10 outputs"
    ],
    "correct_answer": "B",
    "solution": "<p>One output per display segment $a,b,c,d,e,f,g$ yields 7 outputs.</p>"
  },
  {
    "id": "COE202-M2-V8",
    "topicId": "v8",
    "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
    "term": "T261 Exam 2",
    "number": "3",
    "section": "2.3 Arithmetic & RCA Delay",
    "topic": "Ripple Carry Adder Delay",
    "difficulty": "Hard",
    "question": "Consider the iterative adder slice below where pre-logic takes $13\\text{ ns}$, carry chain takes $4\\text{ ns}$, and final sum XOR takes $5\\text{ ns}$. What is the 8-bit worst-case delay?<br><img class=\"q-figure\" src=\"figures/qbank/qbank_rca.png\" alt=\"RCA critical path figure\">",
    "choices": [
      "A) $176\\text{ ns}$",
      "B) $46\\text{ ns}$",
      "C) $32\\text{ ns}$",
      "D) $26\\text{ ns}$"
    ],
    "correct_answer": "B",
    "solution": "<p>Pre-logic runs in parallel ($13 + 4 = 17\\text{ ns}$ to produce $C_0$). Six middle carries take $6 \\times 4 = 24\\text{ ns}$, and final XOR adds $5\\text{ ns}$: $17 + 24 + 5 = 46\\text{ ns}$.</p>"
  },
  {
    "id": "COE202-M2-V9",
    "topicId": "v9",
    "topicTitle": "MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX",
    "term": "T261 Exam 2",
    "number": "4",
    "section": "2.4 MSI Blocks",
    "topic": "Decoder Tree & MUX",
    "difficulty": "Medium",
    "question": "How many 2-to-4 decoders with active-high enable are needed to build a 3-to-8 decoder with enable EN?",
    "choices": [
      "A) 2 decoders",
      "B) 3 decoders",
      "C) 4 decoders",
      "D) 5 decoders"
    ],
    "correct_answer": "B",
    "solution": "<p>Use 1 selector 2-to-4 decoder (with $a_1=0, a_0=a_2$) driving the enables of 2 lower 2-to-4 decoders, totaling 3 decoders.</p>"
  },
  {
    "id": "COE202-F-V10",
    "topicId": "v10",
    "topicTitle": "Verilog Part 2 — Behavioral Combinational Modeling",
    "term": "T241 Final",
    "number": "10",
    "section": "3.1 Verilog Part 2",
    "topic": "Behavioral Combinational always",
    "difficulty": "Medium",
    "question": "In Verilog Part 2 behavioral combinational blocks, which sensitivity list prevents missing-input latches?",
    "choices": [
      "A) always @(posedge clk)",
      "B) always @(*)",
      "C) always @(a)",
      "D) initial begin"
    ],
    "correct_answer": "B",
    "solution": "<p><code>always @(*)</code> automatically tracks every signal read on the right-hand side of combinational assignments.</p>"
  },
  {
    "id": "COE202-F-V11",
    "topicId": "v11",
    "topicTitle": "Sequential Circuits — Latches, FFs, Timing & FSM Design",
    "term": "T242 Final",
    "number": "11",
    "section": "3.2 Sequential & FSM",
    "topic": "Setup, Hold & Max Clock Frequency",
    "difficulty": "Hard",
    "question": "A sequential FSM has $t_{p,FF} = 3\\text{ ns}$, $t_{\\text{comb}} = 6\\text{ ns}$, and $t_{\\text{setup}} = 1\\text{ ns}$. What is the minimum clock period $T_{\\min}$?",
    "choices": [
      "A) $9\\text{ ns}$",
      "B) $10\\text{ ns}$",
      "C) $12\\text{ ns}$",
      "D) $6\\text{ ns}$"
    ],
    "correct_answer": "B",
    "solution": "<p>$T_{\\min} = t_{p,FF} + t_{\\text{comb}} + t_{\\text{setup}} = 3 + 6 + 1 = 10\\text{ ns}$ ($f_{\\max} = 100\\text{ MHz}$).</p>"
  },
  {
    "id": "COE202-F-V12",
    "topicId": "v12",
    "topicTitle": "Registers & Counters",
    "term": "T232 Final",
    "number": "12",
    "section": "3.3 Registers & Counters",
    "topic": "Modulo Counters",
    "difficulty": "Medium",
    "question": "What is the minimum number of D flip-flops required to build a Mod-10 (BCD) counter?",
    "choices": [
      "A) 3 flip-flops",
      "B) 4 flip-flops",
      "C) 5 flip-flops",
      "D) 10 flip-flops"
    ],
    "correct_answer": "B",
    "solution": "<p>Since $2^3 = 8 < 10 \\le 16 = 2^4$, a Mod-10 counter requires 4 flip-flops.</p>"
  },
  {
    "id": "COE202-F-V13",
    "topicId": "v13",
    "topicTitle": "Verilog Part 3 — Sequential, FSM, Registers & Counters",
    "term": "T242 Final",
    "number": "13",
    "section": "3.4 Verilog Part 3",
    "topic": "Non-blocking Assignment & FSM",
    "difficulty": "Medium",
    "question": "Which assignment operator should be used inside a clocked sequential <code>always @(posedge clk)</code> block?",
    "choices": [
      "A) Blocking =",
      "B) Non-blocking <=",
      "C) Continuous assign",
      "D) Wire connection"
    ],
    "correct_answer": "B",
    "solution": "<p>Non-blocking <code>&lt;=</code> evaluates all right-hand sides on the clock edge before updating flip-flop outputs simultaneously.</p>"
  },
  {
    "id": "COE202-F-V11B",
    "topicId": "v11",
    "topicTitle": "Sequential Circuits — Latches, FFs, Timing & FSM Design",
    "term": "T231 Final",
    "number": "14",
    "section": "3.2 Sequential & FSM",
    "topic": "Mealy vs Moore FSM",
    "difficulty": "Easy",
    "question": "In a Moore FSM, the circuit outputs depend on:",
    "choices": [
      "A) Present state and external inputs",
      "B) Present state only",
      "C) External inputs only",
      "D) Clock duty cycle"
    ],
    "correct_answer": "B",
    "solution": "<p>A Moore machine's outputs depend solely on its present state, whereas a Mealy machine's outputs depend on both present state and inputs.</p>"
  }
];
