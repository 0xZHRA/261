window.COURSE_BANK_VERSION = "coe202_t261_v3";
window.COURSE_BANK = [
 {
  "id": "prac_v1_1",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch01",
  "topic": "Base conversion",
  "difficulty": "Easy",
  "question": "Convert $101101.011_2$ to decimal.",
  "choices": [
   "45.375",
   "45.75",
   "44.375",
   "45.3"
  ],
  "correct_answer": "A",
  "solution": "<p>Integer part: $32 + 8 + 4 + 1 = 45$. Fraction: $0.011_2 = 0.25 + 0.125 = 0.375$. So the value is $45.375$.</p>",
  "promptHtml": "Convert $101101.011_2$ to decimal.",
  "solutionHtml": "<p>Integer part: $32 + 8 + 4 + 1 = 45$. Fraction: $0.011_2 = 0.25 + 0.125 = 0.375$. So the value is $45.375$.</p>",
  "answerText": "(A) 45.375",
  "conceptIds": [
   "v1-sec-2"
  ]
 },
 {
  "id": "prac_v1_2",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch01",
  "topic": "Hex to octal",
  "difficulty": "Easy",
  "question": "Convert $7B_{16}$ to octal.",
  "choices": [
   "$123_8$",
   "$173_8$",
   "$763_8$",
   "$137_8$"
  ],
  "correct_answer": "B",
  "solution": "<p>Go through binary: $7B_{16} = 0111\\,1011_2$. Regroup in threes from the right: $1\\,111\\,011 = 173_8$. Check: $64 + 56 + 3 = 123 = 7 \\cdot 16 + 11$.</p>",
  "promptHtml": "Convert $7B_{16}$ to octal.",
  "solutionHtml": "<p>Go through binary: $7B_{16} = 0111\\,1011_2$. Regroup in threes from the right: $1\\,111\\,011 = 173_8$. Check: $64 + 56 + 3 = 123 = 7 \\cdot 16 + 11$.</p>",
  "answerText": "(B) $173_8$",
  "conceptIds": [
   "v1-sec-2"
  ]
 },
 {
  "id": "prac_v1_3",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch01",
  "topic": "Bit width",
  "difficulty": "Easy",
  "question": "What is the minimum number of bits needed to represent the unsigned decimal number 300?",
  "choices": [
   "8",
   "10",
   "9",
   "300"
  ],
  "correct_answer": "C",
  "solution": "<p>$2^8 = 256 \\le 300 < 512 = 2^9$, so 9 bits are needed.</p>",
  "promptHtml": "What is the minimum number of bits needed to represent the unsigned decimal number 300?",
  "solutionHtml": "<p>$2^8 = 256 \\le 300 < 512 = 2^9$, so 9 bits are needed.</p>",
  "answerText": "(C) 9",
  "conceptIds": [
   "v1-sec-1"
  ]
 },
 {
  "id": "prac_v1_4",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch01",
  "topic": "Excess-3 code",
  "difficulty": "Medium",
  "question": "What is the Excess-3 code of the decimal number 72?",
  "choices": [
   "0111 0010",
   "1010 0101",
   "1001 0101",
   "0100 1000"
  ],
  "correct_answer": "B",
  "solution": "<p>Add 3 to each digit: 7 becomes 10 (1010) and 2 becomes 5 (0101), giving 1010 0101.</p>",
  "promptHtml": "What is the Excess-3 code of the decimal number 72?",
  "solutionHtml": "<p>Add 3 to each digit: 7 becomes 10 (1010) and 2 becomes 5 (0101), giving 1010 0101.</p>",
  "answerText": "(B) 1010 0101",
  "conceptIds": [
   "v1-sec-4"
  ]
 },
 {
  "id": "prac_v1_5",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch01",
  "topic": "Unknown base",
  "difficulty": "Medium",
  "question": "For which base $r$ is $121_r = 64_{10}$?",
  "choices": [
   "6",
   "8",
   "9",
   "7"
  ],
  "correct_answer": "D",
  "solution": "<p>$r^2 + 2r + 1 = (r + 1)^2 = 64$, so $r + 1 = 8$ and $r = 7$. All digits (1, 2) are legal in base 7.</p>",
  "promptHtml": "For which base $r$ is $121_r = 64_{10}$?",
  "solutionHtml": "<p>$r^2 + 2r + 1 = (r + 1)^2 = 64$, so $r + 1 = 8$ and $r = 7$. All digits (1, 2) are legal in base 7.</p>",
  "answerText": "(D) 7",
  "conceptIds": [
   "v1-sec-6"
  ]
 },
 {
  "id": "prac_v1_6",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch01",
  "topic": "Parity",
  "difficulty": "Easy",
  "question": "What odd-parity bit is attached to the 7-bit data 1011001?",
  "choices": [
   "1",
   "0",
   "It depends on the MSB",
   "Parity is not defined for 7 bits"
  ],
  "correct_answer": "A",
  "solution": "<p>The data already has four 1s (an even count). Odd parity needs the total to be odd, so the parity bit is 1.</p>",
  "promptHtml": "What odd-parity bit is attached to the 7-bit data 1011001?",
  "solutionHtml": "<p>The data already has four 1s (an even count). Odd parity needs the total to be odd, so the parity bit is 1.</p>",
  "answerText": "(A) 1",
  "conceptIds": [
   "v1-sec-5"
  ]
 },
 {
  "id": "c_v1_1a",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch01",
  "topic": "Max value & shift",
  "difficulty": "Easy",
  "question": "In base $r = 5$, what is the largest $4$-digit unsigned integer in decimal?",
  "choices": [
   "$625$",
   "$624$",
   "$512$",
   "$1023$"
  ],
  "correct_answer": "B",
  "solution": "<p>With $n$ digits in base $r$, the largest integer is $r^n - 1 = 5^4 - 1 = 625 - 1 = 624$ (namely $4444_5$).</p>",
  "promptHtml": "In base $r = 5$, what is the largest $4$-digit unsigned integer in decimal?",
  "solutionHtml": "<p>With $n$ digits in base $r$, the largest integer is $r^n - 1 = 5^4 - 1 = 625 - 1 = 624$ (namely $4444_5$).</p>",
  "answerText": "(B) $624$",
  "conceptIds": [
   "v1-sec-1"
  ]
 },
 {
  "id": "c_v1_3a",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch01",
  "topic": "Binary arithmetic",
  "difficulty": "Easy",
  "question": "Compute the unsigned binary sum $10110_2 + 01111_2$.",
  "choices": [
   "$100101_2$",
   "$100001_2$",
   "$110101_2$",
   "$100111_2$"
  ],
  "correct_answer": "A",
  "solution": "<p>In decimal, $10110_2 = 22$ and $01111_2 = 15$. Their sum is $22 + 15 = 37 = 32 + 4 + 1 = 100101_2$.</p>",
  "promptHtml": "Compute the unsigned binary sum $10110_2 + 01111_2$.",
  "solutionHtml": "<p>In decimal, $10110_2 = 22$ and $01111_2 = 15$. Their sum is $22 + 15 = 37 = 32 + 4 + 1 = 100101_2$.</p>",
  "answerText": "(A) $100101_2$",
  "conceptIds": [
   "v1-sec-3"
  ]
 },
 {
  "id": "c_v1_3b",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch01",
  "topic": "Hexadecimal arithmetic",
  "difficulty": "Medium",
  "question": "Compute the unsigned hexadecimal subtraction $3A4_{16} - 1C9_{16}$.",
  "choices": [
   "$1DC_{16}$",
   "$1EB_{16}$",
   "$2DB_{16}$",
   "$1DB_{16}$"
  ],
  "correct_answer": "D",
  "solution": "<p>Units digit: $4 < 9$, borrow $16$ from $A$ ($10 \\to 9$): $(16 + 4) - 9 = 11 = B_{16}$. Sixteens digit: $9 < C$ ($12$), borrow $16$ from $3$ ($3 \\to 2$): $(16 + 9) - 12 = 13 = D_{16}$. Hundreds digit: $2 - 1 = 1$. Result: $1DB_{16}$.</p>",
  "promptHtml": "Compute the unsigned hexadecimal subtraction $3A4_{16} - 1C9_{16}$.",
  "solutionHtml": "<p>Units digit: $4 < 9$, borrow $16$ from $A$ ($10 \\to 9$): $(16 + 4) - 9 = 11 = B_{16}$. Sixteens digit: $9 < C$ ($12$), borrow $16$ from $3$ ($3 \\to 2$): $(16 + 9) - 12 = 13 = D_{16}$. Hundreds digit: $2 - 1 = 1$. Result: $1DB_{16}$.</p>",
  "answerText": "(D) $1DB_{16}$",
  "conceptIds": [
   "v1-sec-3"
  ]
 },
 {
  "id": "c_v1_4a",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch01",
  "topic": "Gray code",
  "difficulty": "Easy",
  "question": "Convert the 4-bit binary number $1010_2$ to its standard reflected Gray code.",
  "choices": [
   "$0101$",
   "$1101$",
   "$1111$",
   "$1110$"
  ],
  "correct_answer": "C",
  "solution": "<p>Copy the MSB: $G_3 = B_3 = 1$. Then XOR adjacent binary bits: $G_2 = 1 \\oplus 0 = 1$, $G_1 = 0 \\oplus 1 = 1$, $G_0 = 1 \\oplus 0 = 1$. So Gray code is $1111$.</p>",
  "promptHtml": "Convert the 4-bit binary number $1010_2$ to its standard reflected Gray code.",
  "solutionHtml": "<p>Copy the MSB: $G_3 = B_3 = 1$. Then XOR adjacent binary bits: $G_2 = 1 \\oplus 0 = 1$, $G_1 = 0 \\oplus 1 = 1$, $G_0 = 1 \\oplus 0 = 1$. So Gray code is $1111$.</p>",
  "answerText": "(C) $1111$",
  "conceptIds": [
   "v1-sec-4"
  ]
 },
 {
  "id": "c_v1_5a",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch01",
  "topic": "ASCII encoding",
  "difficulty": "Easy",
  "question": "Given ASCII <code>'A'</code> $= 41_{16} = 65_{10}$, what is the 7-bit ASCII hex code for <code>'E'</code>?",
  "choices": [
   "$44_{16}$",
   "$45_{16}$",
   "$65_{16}$",
   "$46_{16}$"
  ],
  "correct_answer": "B",
  "solution": "<p>Uppercase letters are contiguous in ASCII: <code>'E'</code> is $4$ positions after <code>'A'</code>, so $41_{16} + 4 = 45_{16}$ ($69_{10}$).</p>",
  "promptHtml": "Given ASCII <code>'A'</code> $= 41_{16} = 65_{10}$, what is the 7-bit ASCII hex code for <code>'E'</code>?",
  "solutionHtml": "<p>Uppercase letters are contiguous in ASCII: <code>'E'</code> is $4$ positions after <code>'A'</code>, so $41_{16} + 4 = 45_{16}$ ($69_{10}$).</p>",
  "answerText": "(B) $45_{16}$",
  "conceptIds": [
   "v1-sec-5"
  ]
 },
 {
  "id": "c_v1_6a",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch01",
  "topic": "Unknown base",
  "difficulty": "Medium",
  "question": "Solve for radix $r$: $(24)_r + (17)_r = (42)_r$.",
  "choices": [
   "$r = 9$",
   "$r = 8$",
   "$r = 10$",
   "$r = 11$"
  ],
  "correct_answer": "A",
  "solution": "<p>Convert to base 10: $(2r + 4) + (r + 7) = 4r + 2 \\implies 3r + 11 = 4r + 2 \\implies r = 9$. Every digit ($1, 2, 4, 7$) is strictly less than $9$, so $r = 9$ is valid.</p>",
  "promptHtml": "Solve for radix $r$: $(24)_r + (17)_r = (42)_r$.",
  "solutionHtml": "<p>Convert to base 10: $(2r + 4) + (r + 7) = 4r + 2 \\implies 3r + 11 = 4r + 2 \\implies r = 9$. Every digit ($1, 2, 4, 7$) is strictly less than $9$, so $r = 9$ is valid.</p>",
  "answerText": "(A) $r = 9$",
  "conceptIds": [
   "v1-sec-6"
  ]
 },
 {
  "id": "t201_m1_q2e",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "T201 Major 1",
  "term": "T201",
  "number": "2e",
  "questionNumber": "Q2e",
  "section": "Ch01",
  "topic": "Hex & base-4 fractional matching",
  "difficulty": "Medium",
  "question": "Given that the hexadecimal fraction $(0.1XC)_{16}$ equals the base-4 fraction $(0.01123)_4$, what is the hex digit $X$?",
  "choices": [
   "6",
   "4",
   "5",
   "3"
  ],
  "correct_answer": "A",
  "solution": "<p>Expand both into binary: $(0.1XC)_{16} = 0.0001\\,xxxx\\,1100_2$, and $(0.01123)_4 = 0.00\\,01\\,01\\,10\\,11_2 = 0.0001\\,0110\\,1100_2$. Matching the middle nibble gives $X = 0110_2 = 6$.</p>",
  "promptHtml": "Given that the hexadecimal fraction $(0.1XC)_{16}$ equals the base-4 fraction $(0.01123)_4$, what is the hex digit $X$?",
  "solutionHtml": "<p>Expand both into binary: $(0.1XC)_{16} = 0.0001\\,xxxx\\,1100_2$, and $(0.01123)_4 = 0.00\\,01\\,01\\,10\\,11_2 = 0.0001\\,0110\\,1100_2$. Matching the middle nibble gives $X = 0110_2 = 6$.</p>",
  "answerText": "(A) 6",
  "conceptIds": [
   "v1-sec-2"
  ]
 },
 {
  "id": "t201_m1_q3i",
  "topicId": "v1",
  "topicTitle": "Number Systems, Arithmetic & Codes",
  "source": "T201 Major 1",
  "term": "T201",
  "number": "3i",
  "questionNumber": "Q3i",
  "section": "Ch01",
  "topic": "Unknown radix equation",
  "difficulty": "Medium",
  "question": "The decimal value of the 3-digit base-$R$ number $(2\\,y\\,3)_R$ is $163$, and $R = 2y$. What is base $R$?",
  "choices": [
   "6",
   "7",
   "8",
   "10"
  ],
  "correct_answer": "C",
  "solution": "<p>$2R^2 + (R/2)\\cdot R + 3 = 163 \\implies 2.5 R^2 = 160 \\implies R^2 = 64 \\implies R = 8$ ($y = 4 &lt; 8$).</p>",
  "promptHtml": "The decimal value of the 3-digit base-$R$ number $(2\\,y\\,3)_R$ is $163$, and $R = 2y$. What is base $R$?",
  "solutionHtml": "<p>$2R^2 + (R/2)\\cdot R + 3 = 163 \\implies 2.5 R^2 = 160 \\implies R^2 = 64 \\implies R = 8$ ($y = 4 &lt; 8$).</p>",
  "answerText": "(C) 8",
  "conceptIds": [
   "v1-sec-6"
  ]
 },
 {
  "id": "prac_v2_1",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch02",
  "topic": "Simplification",
  "difficulty": "Easy",
  "question": "Simplify $AB + AB' + A'B$.",
  "choices": [
   "$A$",
   "$A + B$",
   "$AB$",
   "$B$"
  ],
  "correct_answer": "B",
  "solution": "<p>$AB + AB' = A$, so the expression is $A + A'B = A + B$ (shortcut identity).</p>",
  "promptHtml": "Simplify $AB + AB' + A'B$.",
  "solutionHtml": "<p>$AB + AB' = A$, so the expression is $A + A'B = A + B$ (shortcut identity).</p>",
  "answerText": "(B) $A + B$",
  "conceptIds": [
   "v2-sec-2",
   "v2-sec-5"
  ]
 },
 {
  "id": "prac_v2_2",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch02",
  "topic": "Duality",
  "difficulty": "Easy",
  "question": "What is the dual of $A(B + 0)$?",
  "choices": [
   "$A' + B' \\cdot 1$",
   "$A(B + 1)$",
   "$A + B \\cdot 1$",
   "$A' (B' + 0)$"
  ],
  "correct_answer": "C",
  "solution": "<p>Duality swaps AND with OR and 0 with 1, without complementing variables: $A + B \\cdot 1$.</p>",
  "promptHtml": "What is the dual of $A(B + 0)$?",
  "solutionHtml": "<p>Duality swaps AND with OR and 0 with 1, without complementing variables: $A + B \\cdot 1$.</p>",
  "answerText": "(C) $A + B \\cdot 1$",
  "conceptIds": [
   "v2-sec-3"
  ]
 },
 {
  "id": "prac_v2_3",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch02",
  "topic": "DeMorgan",
  "difficulty": "Medium",
  "question": "What is the complement of $F = (A + B)C'$?",
  "choices": [
   "$A'B' + C$",
   "$A'B'C$",
   "$(A' + B')C$",
   "$A' + B' + C$"
  ],
  "correct_answer": "A",
  "solution": "<p>Bracket the groups: $F' = ((A + B) \\cdot C')' = (A + B)' + C = A'B' + C$.</p>",
  "promptHtml": "What is the complement of $F = (A + B)C'$?",
  "solutionHtml": "<p>Bracket the groups: $F' = ((A + B) \\cdot C')' = (A + B)' + C = A'B' + C$.</p>",
  "answerText": "(A) $A'B' + C$",
  "conceptIds": [
   "v2-sec-4"
  ]
 },
 {
  "id": "prac_v2_4",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch02",
  "topic": "Truth tables",
  "difficulty": "Easy",
  "question": "How many rows does the truth table of a 5-input function have?",
  "choices": [
   "10",
   "25",
   "16",
   "32"
  ],
  "correct_answer": "D",
  "solution": "<p>$2^5 = 32$ rows.</p>",
  "promptHtml": "How many rows does the truth table of a 5-input function have?",
  "solutionHtml": "<p>$2^5 = 32$ rows.</p>",
  "answerText": "(D) 32",
  "conceptIds": [
   "v2-sec-1"
  ]
 },
 {
  "id": "prac_v2_5",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch02",
  "topic": "Consensus",
  "difficulty": "Medium",
  "question": "Simplify $AB + A'C + BC$.",
  "choices": [
   "$AB + BC$",
   "$AB + A'C$",
   "$A + C$",
   "$BC$"
  ],
  "correct_answer": "B",
  "solution": "<p>$BC$ is the consensus term of $AB$ and $A'C$, so it is redundant: $AB + A'C$.</p>",
  "promptHtml": "Simplify $AB + A'C + BC$.",
  "solutionHtml": "<p>$BC$ is the consensus term of $AB$ and $A'C$, so it is redundant: $AB + A'C$.</p>",
  "answerText": "(B) $AB + A'C$",
  "conceptIds": [
   "v2-sec-5"
  ]
 },
 {
  "id": "c_v2_1a",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch02",
  "topic": "Gate waveforms",
  "difficulty": "Easy",
  "question": "During an interval where inputs $A = 1$ and $B = 0$ on a 2-input NOR gate and a 2-input XOR gate, what are their outputs?",
  "choices": [
   "NOR $= 1$, XOR $= 0$",
   "NOR $= 1$, XOR $= 1$",
   "NOR $= 0$, XOR $= 0$",
   "NOR $= 0$, XOR $= 1$"
  ],
  "correct_answer": "D",
  "solution": "<p>For $A=1, B=0$: $(A + B)' = (1 + 0)' = 0$ (NOR), and $A \\oplus B = 1 \\oplus 0 = 1$ (XOR).</p>",
  "promptHtml": "During an interval where inputs $A = 1$ and $B = 0$ on a 2-input NOR gate and a 2-input XOR gate, what are their outputs?",
  "solutionHtml": "<p>For $A=1, B=0$: $(A + B)' = (1 + 0)' = 0$ (NOR), and $A \\oplus B = 1 \\oplus 0 = 1$ (XOR).</p>",
  "answerText": "(D) NOR $= 0$, XOR $= 1$",
  "conceptIds": [
   "v2-sec-1"
  ]
 },
 {
  "id": "c_v2_3a",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch02",
  "topic": "Operator precedence",
  "difficulty": "Easy",
  "question": "By standard Boolean operator precedence, how is $A + B \\cdot C'$ parenthesized?",
  "choices": [
   "$((A + B) \\cdot C)'$",
   "$(A + B) \\cdot (C')$",
   "$A + (B \\cdot (C'))$",
   "$(A + (B \\cdot C))'$"
  ],
  "correct_answer": "C",
  "solution": "<p>Highest precedence is NOT ($'$), then AND ($\\cdot$), then OR ($+$). So $C'$ is evaluated first, then $B \\cdot (C')$, then $A + (B \\cdot (C'))$.</p>",
  "promptHtml": "By standard Boolean operator precedence, how is $A + B \\cdot C'$ parenthesized?",
  "solutionHtml": "<p>Highest precedence is NOT ($'$), then AND ($\\cdot$), then OR ($+$). So $C'$ is evaluated first, then $B \\cdot (C')$, then $A + (B \\cdot (C'))$.</p>",
  "answerText": "(C) $A + (B \\cdot (C'))$",
  "conceptIds": [
   "v2-sec-3"
  ]
 },
 {
  "id": "c_v2_4a",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch02",
  "topic": "DeMorgan complement",
  "difficulty": "Medium",
  "question": "Find the complement $F'$ of $F = A(B'C + DE') + B$.",
  "choices": [
   "$A' + B(C' + D')E'$",
   "$(A' + (B + C')(D' + E))B'$",
   "$(A' + B'C + DE')B'$",
   "$A'(B + C') + (D' + E)B'$"
  ],
  "correct_answer": "B",
  "solution": "<p>Apply DeMorgan step by step: $F' = [A(B'C + DE')]' \\cdot B' = [A' + (B'C)'(DE')']B' = [A' + (B + C')(D' + E)]B'$.</p>",
  "promptHtml": "Find the complement $F'$ of $F = A(B'C + DE') + B$.",
  "solutionHtml": "<p>Apply DeMorgan step by step: $F' = [A(B'C + DE')]' \\cdot B' = [A' + (B'C)'(DE')']B' = [A' + (B + C')(D' + E)]B'$.</p>",
  "answerText": "(B) $(A' + (B + C')(D' + E))B'$",
  "conceptIds": [
   "v2-sec-4"
  ]
 },
 {
  "id": "c_v2_6a",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch02",
  "topic": "Literal & gate cost",
  "difficulty": "Easy",
  "question": "In the equation $F = AB' + AC + B'C'D$, how many literal occurrences and two-level gates (excluding input inverters) are used?",
  "choices": [
   "$7$ literals, $4$ gates",
   "$6$ literals, $4$ gates",
   "$7$ literals, $3$ gates",
   "$4$ literals, $3$ gates"
  ],
  "correct_answer": "A",
  "solution": "<p>Count each appearance of a variable: $AB'$ ($2$) $+$ $AC$ ($2$) $+$ $B'C'D$ ($3$) $= 7$ literals. Hardware gates: three AND gates for the three product terms plus one OR gate $= 4$ gates.</p>",
  "promptHtml": "In the equation $F = AB' + AC + B'C'D$, how many literal occurrences and two-level gates (excluding input inverters) are used?",
  "solutionHtml": "<p>Count each appearance of a variable: $AB'$ ($2$) $+$ $AC$ ($2$) $+$ $B'C'D$ ($3$) $= 7$ literals. Hardware gates: three AND gates for the three product terms plus one OR gate $= 4$ gates.</p>",
  "answerText": "(A) $7$ literals, $4$ gates",
  "conceptIds": [
   "v2-sec-6"
  ]
 },
 {
  "id": "c_v2_6b",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch02",
  "topic": "Equation from gate schematic",
  "difficulty": "Easy",
  "question": "An OR gate feeds $A$ and $B$ into an output AND gate whose other input is $C'$. What Boolean expression does the circuit implement?",
  "choices": [
   "$A'B'C$",
   "$AB + C'$",
   "$(A + B) + C'$",
   "$(A + B)C'$"
  ],
  "correct_answer": "D",
  "solution": "<p>The first gate produces $(A + B)$, and the second ANDs that output with $C'$, giving $F = (A + B)C'$.</p>",
  "promptHtml": "An OR gate feeds $A$ and $B$ into an output AND gate whose other input is $C'$. What Boolean expression does the circuit implement?",
  "solutionHtml": "<p>The first gate produces $(A + B)$, and the second ANDs that output with $C'$, giving $F = (A + B)C'$.</p>",
  "answerText": "(D) $(A + B)C'$",
  "conceptIds": [
   "v2-sec-6"
  ]
 },
 {
  "id": "c_v2_2a",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch02",
  "topic": "Boolean identities",
  "difficulty": "Easy",
  "question": "Using Huntington's Boolean algebra identities (absorption and consensus rules), simplify $A + A'B + AB$.",
  "choices": [
   "$B$",
   "$A$",
   "$A + B$",
   "$A' + B$"
  ],
  "correct_answer": "C",
  "solution": "<p>First absorb $AB$ into $A$ ($A + AB = A$). That leaves $A + A'B$, which reduces by the second distributive law to $(A + A')(A + B) = 1 \\cdot (A + B) = A + B$.</p>",
  "promptHtml": "Using Huntington's Boolean algebra identities (absorption and consensus rules), simplify $A + A'B + AB$.",
  "solutionHtml": "<p>First absorb $AB$ into $A$ ($A + AB = A$). That leaves $A + A'B$, which reduces by the second distributive law to $(A + A')(A + B) = 1 \\cdot (A + B) = A + B$.</p>",
  "answerText": "(C) $A + B$",
  "conceptIds": [
   "v2-sec-2"
  ]
 },
 {
  "id": "t201_m1_q1e",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "T201 Major 1",
  "term": "T201",
  "number": "1e",
  "questionNumber": "Q1e",
  "section": "Ch02",
  "topic": "Dual vs complement of XOR",
  "difficulty": "Medium",
  "question": "True or False: The dual and the complement of $F = ab' + a'b$ produce equivalent Boolean functions.",
  "choices": [
   "True ($F^D = F' = ab + a'b'$)",
   "False"
  ],
  "correct_answer": "A",
  "solution": "<p><strong>True!</strong> Dual: $F^D = (a+b')(a'+b) = ab + a'b'$. Complement: $F' = (a'+b)(a+b') = a'b' + ab$. Both equal XNOR ($a \\odot b$).</p>",
  "promptHtml": "True or False: The dual and the complement of $F = ab' + a'b$ produce equivalent Boolean functions.",
  "solutionHtml": "<p><strong>True!</strong> Dual: $F^D = (a+b')(a'+b) = ab + a'b'$. Complement: $F' = (a'+b)(a+b') = a'b' + ab$. Both equal XNOR ($a \\odot b$).</p>",
  "answerText": "(A) True ($F^D = F' = ab + a'b'$)",
  "conceptIds": [
   "v2-sec-3",
   "v2-sec-4"
  ]
 },
 {
  "id": "t201_m1_q3b",
  "topicId": "v2",
  "topicTitle": "Binary Logic & Boolean Algebra",
  "source": "T201 Major 1",
  "term": "T201",
  "number": "3b",
  "questionNumber": "Q3b",
  "section": "Ch02",
  "topic": "Complement SOP terms",
  "difficulty": "Easy",
  "question": "Given $F(a,b,c) = ab + c'$, how many 2-literal product terms are in $F'$ when written as a minimal SOP?",
  "choices": [
   "1",
   "4",
   "3",
   "2"
  ],
  "correct_answer": "D",
  "solution": "<p>$F' = (ab + c')' = (a' + b')c = a'c + b'c$ — exactly $2$ product terms, each with 2 literals.</p>",
  "promptHtml": "Given $F(a,b,c) = ab + c'$, how many 2-literal product terms are in $F'$ when written as a minimal SOP?",
  "solutionHtml": "<p>$F' = (ab + c')' = (a' + b')c = a'c + b'c$ — exactly $2$ product terms, each with 2 literals.</p>",
  "answerText": "(D) 2",
  "conceptIds": [
   "v2-sec-4",
   "v2-sec-6"
  ]
 },
 {
  "id": "prac_v3_1",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch03",
  "topic": "Minterms to maxterms",
  "difficulty": "Easy",
  "question": "$F(A,B,C) = \\sum m(0, 3, 6)$. Which product of maxterms is equal?",
  "choices": [
   "$\\prod M(0,3,6)$",
   "$\\prod M(1,2,4,5,7)$",
   "$\\prod M(1,2,4,5)$",
   "$\\prod M(4,5,6,7)$"
  ],
  "correct_answer": "B",
  "solution": "<p>The maxterm list is every index from 0 to 7 that is not a minterm: 1, 2, 4, 5, 7.</p>",
  "promptHtml": "$F(A,B,C) = \\sum m(0, 3, 6)$. Which product of maxterms is equal?",
  "solutionHtml": "<p>The maxterm list is every index from 0 to 7 that is not a minterm: 1, 2, 4, 5, 7.</p>",
  "answerText": "(B) $\\prod M(1,2,4,5,7)$",
  "conceptIds": [
   "v3-sec-2"
  ]
 },
 {
  "id": "prac_v3_2",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch03",
  "topic": "Minterm",
  "difficulty": "Easy",
  "question": "Which product is minterm $m_{11}$ of $F(A,B,C,D)$?",
  "choices": [
   "$A'BC'D'$",
   "$AB'CD$",
   "$ABC'D$",
   "$A + B' + C + D$"
  ],
  "correct_answer": "B",
  "solution": "<p>$11 = 1011_2$: $A = 1, B = 0, C = 1, D = 1$, so $m_{11} = AB'CD$.</p>",
  "promptHtml": "Which product is minterm $m_{11}$ of $F(A,B,C,D)$?",
  "solutionHtml": "<p>$11 = 1011_2$: $A = 1, B = 0, C = 1, D = 1$, so $m_{11} = AB'CD$.</p>",
  "answerText": "(B) $AB'CD$",
  "conceptIds": [
   "v3-sec-1"
  ]
 },
 {
  "id": "prac_v3_3",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch03",
  "topic": "Maxterm",
  "difficulty": "Easy",
  "question": "Which sum is maxterm $M_6$ of $F(A,B,C)$?",
  "choices": [
   "$A + B + C'$",
   "$A'BC'$",
   "$A' + B' + C$",
   "$A + B' + C'$"
  ],
  "correct_answer": "C",
  "solution": "<p>$6 = 110_2$. For a maxterm, prime the variables whose bit is 1: $A' + B' + C$.</p>",
  "promptHtml": "Which sum is maxterm $M_6$ of $F(A,B,C)$?",
  "solutionHtml": "<p>$6 = 110_2$. For a maxterm, prime the variables whose bit is 1: $A' + B' + C$.</p>",
  "answerText": "(C) $A' + B' + C$",
  "conceptIds": [
   "v3-sec-1"
  ]
 },
 {
  "id": "prac_v3_4",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch03",
  "topic": "Expansion",
  "difficulty": "Medium",
  "question": "Expand $F(A,B,C) = A'B + C$ into a sum of minterms.",
  "choices": [
   "$\\sum m(1,2,3,5,7)$",
   "$\\sum m(2,3,5,7)$",
   "$\\sum m(1,3,5,7)$",
   "$\\sum m(0,2,3,7)$"
  ],
  "correct_answer": "A",
  "solution": "<p>$A'B$ covers 010 and 011 (2, 3). $C$ covers 1, 3, 5, 7. The union is 1, 2, 3, 5, 7.</p>",
  "promptHtml": "Expand $F(A,B,C) = A'B + C$ into a sum of minterms.",
  "solutionHtml": "<p>$A'B$ covers 010 and 011 (2, 3). $C$ covers 1, 3, 5, 7. The union is 1, 2, 3, 5, 7.</p>",
  "answerText": "(A) $\\sum m(1,2,3,5,7)$",
  "conceptIds": [
   "v3-sec-3"
  ]
 },
 {
  "id": "prac_v3_5",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch03",
  "topic": "Gate inputs",
  "difficulty": "Medium",
  "question": "How many gate inputs does the two-level AND-OR circuit for $F = AB + BC' + A'C'D$ need (complemented inputs available)?",
  "choices": [
   "7",
   "9",
   "10",
   "12"
  ],
  "correct_answer": "C",
  "solution": "<p>AND gates: $2 + 2 + 3 = 7$ inputs; one 3-input OR: 3 inputs. Total 10.</p>",
  "promptHtml": "How many gate inputs does the two-level AND-OR circuit for $F = AB + BC' + A'C'D$ need (complemented inputs available)?",
  "solutionHtml": "<p>AND gates: $2 + 2 + 3 = 7$ inputs; one 3-input OR: 3 inputs. Total 10.</p>",
  "answerText": "(C) 10",
  "conceptIds": [
   "v3-sec-5"
  ]
 },
 {
  "id": "c_v3_2a",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch03",
  "topic": "Minterm set operations",
  "difficulty": "Medium",
  "question": "If $F_1(A,B,C) = \\sum m(0, 2, 5, 7)$ and $F_2(A,B,C) = \\sum m(1, 2, 4, 5)$, what is $F_1 \\cdot F_2$?",
  "choices": [
   "$\\sum m(0, 7)$",
   "$\\sum m(0, 1, 2, 4, 5, 7)$",
   "$\\sum m(2, 5)$",
   "$\\sum m(3, 6)$"
  ],
  "correct_answer": "C",
  "solution": "<p>The AND of two minterm lists keeps only the minterms present in BOTH sets: $\\{0,2,5,7\\} \\cap \\{1,2,4,5\\} = \\{2, 5\\}$.</p>",
  "promptHtml": "If $F_1(A,B,C) = \\sum m(0, 2, 5, 7)$ and $F_2(A,B,C) = \\sum m(1, 2, 4, 5)$, what is $F_1 \\cdot F_2$?",
  "solutionHtml": "<p>The AND of two minterm lists keeps only the minterms present in BOTH sets: $\\{0,2,5,7\\} \\cap \\{1,2,4,5\\} = \\{2, 5\\}$.</p>",
  "answerText": "(C) $\\sum m(2, 5)$",
  "conceptIds": [
   "v3-sec-2"
  ]
 },
 {
  "id": "c_v3_3a",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch03",
  "topic": "Canonical POM expansion",
  "difficulty": "Medium",
  "question": "Express $F(A,B,C) = (A + B')(B + C)$ as a Product of Maxterms $\\prod M(...)$.",
  "choices": [
   "$\\prod M(1, 5, 6, 7)$",
   "$\\prod M(0, 2, 3, 4)$",
   "$\\prod M(0, 1, 2, 4)$",
   "$\\prod M(2, 3, 5, 6)$"
  ],
  "correct_answer": "B",
  "solution": "<p>Find which rows force each sum factor to $0$: $(A + B') = 0$ when $A=0, B=1$, which covers rows $010_2 = M_2$ and $011_2 = M_3$. $(B + C) = 0$ when $B=0, C=0$, which covers rows $000_2 = M_0$ and $100_2 = M_4$. Combining all $0$-rows gives $F = \\prod M(0, 2, 3, 4)$.</p>",
  "promptHtml": "Express $F(A,B,C) = (A + B')(B + C)$ as a Product of Maxterms $\\prod M(...)$.",
  "solutionHtml": "<p>Find which rows force each sum factor to $0$: $(A + B') = 0$ when $A=0, B=1$, which covers rows $010_2 = M_2$ and $011_2 = M_3$. $(B + C) = 0$ when $B=0, C=0$, which covers rows $000_2 = M_0$ and $100_2 = M_4$. Combining all $0$-rows gives $F = \\prod M(0, 2, 3, 4)$.</p>",
  "answerText": "(B) $\\prod M(0, 2, 3, 4)$",
  "conceptIds": [
   "v3-sec-3"
  ]
 },
 {
  "id": "c_v3_4a",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch03",
  "topic": "Canonical vs standard",
  "difficulty": "Easy",
  "question": "Which of the following is in <strong>standard POS</strong> form (not canonical) for $F(A,B,C)$?",
  "choices": [
   "$(A + B')(B + C)$",
   "$A'B + BC'$",
   "$(A + B' + C)(A' + B + C')$",
   "$A(B + C') + B'$"
  ],
  "correct_answer": "A",
  "solution": "<p>A standard POS is a product of sum terms where each sum factor may omit variables, like $(A + B')(B + C)$. By contrast, $A'B + BC'$ is SOP, $(A + B' + C)(A' + B + C')$ is canonical POM (all 3 variables in every term), and $A(B + C') + B'$ is non-standard.</p>",
  "promptHtml": "Which of the following is in <strong>standard POS</strong> form (not canonical) for $F(A,B,C)$?",
  "solutionHtml": "<p>A standard POS is a product of sum terms where each sum factor may omit variables, like $(A + B')(B + C)$. By contrast, $A'B + BC'$ is SOP, $(A + B' + C)(A' + B + C')$ is canonical POM (all 3 variables in every term), and $A(B + C') + B'$ is non-standard.</p>",
  "answerText": "(A) $(A + B')(B + C)$",
  "conceptIds": [
   "v3-sec-4"
  ]
 },
 {
  "id": "c_v3_4b",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch03",
  "topic": "Term count rule",
  "difficulty": "Easy",
  "question": "A 3-variable function $F(A,B,C)$ has $m_0, m_2, m_5$ in its ON-set. How many maxterms are in its canonical POM?",
  "choices": [
   "$6$",
   "$3$",
   "$8$",
   "$5$"
  ],
  "correct_answer": "D",
  "solution": "<p>For $n = 3$, there are $2^3 = 8$ rows total. Since $3$ rows are $1$s (minterms), the remaining $8 - 3 = 5$ rows are $0$s (maxterms).</p>",
  "promptHtml": "A 3-variable function $F(A,B,C)$ has $m_0, m_2, m_5$ in its ON-set. How many maxterms are in its canonical POM?",
  "solutionHtml": "<p>For $n = 3$, there are $2^3 = 8$ rows total. Since $3$ rows are $1$s (minterms), the remaining $8 - 3 = 5$ rows are $0$s (maxterms).</p>",
  "answerText": "(D) $5$",
  "conceptIds": [
   "v3-sec-4"
  ]
 },
 {
  "id": "c_v3_5a",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch03",
  "topic": "Two-level OR-AND cost",
  "difficulty": "Easy",
  "question": "Compare implementing $F = (A + B')(C + D)(A' + C')$ directly as two-level OR-AND. How many gates and gate inputs are required (assuming complemented inputs are free)?",
  "choices": [
   "$4$ gates, $6$ inputs",
   "$3$ gates, $6$ inputs",
   "$4$ gates, $9$ inputs",
   "$5$ gates, $9$ inputs"
  ],
  "correct_answer": "C",
  "solution": "<p>Three 2-input OR gates ($2+2+2 = 6$ inputs) feed one 3-input AND gate ($3$ inputs), giving $4$ gates and $9$ total gate inputs.</p>",
  "promptHtml": "Compare implementing $F = (A + B')(C + D)(A' + C')$ directly as two-level OR-AND. How many gates and gate inputs are required (assuming complemented inputs are free)?",
  "solutionHtml": "<p>Three 2-input OR gates ($2+2+2 = 6$ inputs) feed one 3-input AND gate ($3$ inputs), giving $4$ gates and $9$ total gate inputs.</p>",
  "answerText": "(C) $4$ gates, $9$ inputs",
  "conceptIds": [
   "v3-sec-5"
  ]
 },
 {
  "id": "t201_m1_q1a",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "T201 Major 1",
  "term": "T201",
  "number": "1a",
  "questionNumber": "Q1a",
  "section": "Ch03",
  "topic": "Minterm vs product term",
  "difficulty": "Easy",
  "question": "True or False: Given a 3-variable function $F(a,b,c)$, the product term $bc$ represents minterm $m_3$.",
  "choices": [
   "True",
   "False — $bc$ covers BOTH $m_3$ and $m_7$"
  ],
  "correct_answer": "B",
  "solution": "<p><strong>False.</strong> A minterm of 3 variables must include all 3 literals. Because variable $a$ is missing, $bc = a'bc + abc = m_3 + m_7$.</p>",
  "promptHtml": "True or False: Given a 3-variable function $F(a,b,c)$, the product term $bc$ represents minterm $m_3$.",
  "solutionHtml": "<p><strong>False.</strong> A minterm of 3 variables must include all 3 literals. Because variable $a$ is missing, $bc = a'bc + abc = m_3 + m_7$.</p>",
  "answerText": "(B) False — $bc$ covers BOTH $m_3$ and $m_7$",
  "conceptIds": [
   "v3-sec-1"
  ]
 },
 {
  "id": "t201_m1_q2c",
  "topicId": "v3",
  "topicTitle": "Canonical & Standard Forms",
  "source": "T201 Major 1",
  "term": "T201",
  "number": "2c",
  "questionNumber": "Q2c",
  "section": "Ch03",
  "topic": "Canonical set intersection",
  "difficulty": "Medium",
  "question": "Given $F(a,b,c) = \\sum m(0, 3, 5, 7)$ and $G(a,b,c) = \\prod M(0, 1, 2)$, how many <strong>maxterms</strong> does $F \\cdot G'$ have?",
  "choices": [
   "1",
   "7",
   "5",
   "3"
  ],
  "correct_answer": "B",
  "solution": "<p>$G = \\prod M(0,1,2) \\implies G' = \\sum m(0,1,2)$. Then $F \\cdot G' = \\sum m(0,3,5,7) \\cap \\sum m(0,1,2) = \\sum m(0)$. Out of $8$ rows, $1$ minterm leaves $8 - 1 = 7$ maxterms.</p>",
  "promptHtml": "Given $F(a,b,c) = \\sum m(0, 3, 5, 7)$ and $G(a,b,c) = \\prod M(0, 1, 2)$, how many <strong>maxterms</strong> does $F \\cdot G'$ have?",
  "solutionHtml": "<p>$G = \\prod M(0,1,2) \\implies G' = \\sum m(0,1,2)$. Then $F \\cdot G' = \\sum m(0,3,5,7) \\cap \\sum m(0,1,2) = \\sum m(0)$. Out of $8$ rows, $1$ minterm leaves $8 - 1 = 7$ maxterms.</p>",
  "answerText": "(B) 7",
  "conceptIds": [
   "v3-sec-2"
  ]
 },
 {
  "id": "prac_v4_1",
  "topicId": "v4",
  "topicTitle": "Gate Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch04",
  "topic": "Universal gates",
  "difficulty": "Easy",
  "question": "How many 2-input NAND gates are needed to build a 2-input OR gate?",
  "choices": [
   "1",
   "2",
   "3",
   "4"
  ],
  "correct_answer": "C",
  "solution": "<p>Invert each input with a NAND (2 gates), then NAND the results: $(x'y')' = x + y$. Total 3.</p>",
  "promptHtml": "How many 2-input NAND gates are needed to build a 2-input OR gate?",
  "solutionHtml": "<p>Invert each input with a NAND (2 gates), then NAND the results: $(x'y')' = x + y$. Total 3.</p>",
  "answerText": "(C) 3",
  "conceptIds": [
   "v4-sec-3"
  ]
 },
 {
  "id": "prac_v4_2",
  "topicId": "v4",
  "topicTitle": "Gate Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch04",
  "topic": "Circuit delay",
  "difficulty": "Easy",
  "question": "A circuit has three input-to-output paths with delays 6 ns, 9 ns and 7 ns. What is the circuit delay?",
  "choices": [
   "22 ns",
   "9 ns",
   "7.3 ns",
   "6 ns"
  ],
  "correct_answer": "B",
  "solution": "<p>The circuit delay is the slowest path, not the sum: 9 ns.</p>",
  "promptHtml": "A circuit has three input-to-output paths with delays 6 ns, 9 ns and 7 ns. What is the circuit delay?",
  "solutionHtml": "<p>The circuit delay is the slowest path, not the sum: 9 ns.</p>",
  "answerText": "(B) 9 ns",
  "conceptIds": [
   "v4-sec-1"
  ]
 },
 {
  "id": "prac_v4_3",
  "topicId": "v4",
  "topicTitle": "Gate Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch04",
  "topic": "Parity",
  "difficulty": "Easy",
  "question": "What even-parity bit goes with the data 1101?",
  "choices": [
   "0",
   "1",
   "2",
   "Not defined"
  ],
  "correct_answer": "B",
  "solution": "<p>1101 has three 1s. To make the total even, the parity bit must be 1.</p>",
  "promptHtml": "What even-parity bit goes with the data 1101?",
  "solutionHtml": "<p>1101 has three 1s. To make the total even, the parity bit must be 1.</p>",
  "answerText": "(B) 1",
  "conceptIds": [
   "v4-sec-6"
  ]
 },
 {
  "id": "prac_v4_4",
  "topicId": "v4",
  "topicTitle": "Gate Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch04",
  "topic": "Hazards",
  "difficulty": "Medium",
  "question": "Which term removes the static-1 hazard in $F = AB' + BC$?",
  "choices": [
   "$AB$",
   "$B'C$",
   "$AC$",
   "$A'C'$"
  ],
  "correct_answer": "C",
  "solution": "<p>The two terms differ in B; their consensus is $AC$. Adding it covers the B transition when $A = C = 1$.</p>",
  "promptHtml": "Which term removes the static-1 hazard in $F = AB' + BC$?",
  "solutionHtml": "<p>The two terms differ in B; their consensus is $AC$. Adding it covers the B transition when $A = C = 1$.</p>",
  "answerText": "(C) $AC$",
  "conceptIds": [
   "v4-sec-1"
  ]
 },
 {
  "id": "prac_v4_5",
  "topicId": "v4",
  "topicTitle": "Gate Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch04",
  "topic": "XOR",
  "difficulty": "Easy",
  "question": "Simplify $A \\oplus A \\oplus B$.",
  "choices": [
   "$0$",
   "$A$",
   "$A'B$",
   "$B$"
  ],
  "correct_answer": "D",
  "solution": "<p>$A \\oplus A = 0$ and $0 \\oplus B = B$.</p>",
  "promptHtml": "Simplify $A \\oplus A \\oplus B$.",
  "solutionHtml": "<p>$A \\oplus A = 0$ and $0 \\oplus B = B$.</p>",
  "answerText": "(D) $B$",
  "conceptIds": [
   "v4-sec-5"
  ]
 },
 {
  "id": "c_v4_2a",
  "topicId": "v4",
  "topicTitle": "Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch04",
  "topic": "Tri-state buffers",
  "difficulty": "Easy",
  "question": "When two tri-state buffers share a common bus wire, what must be true during normal operation?",
  "choices": [
   "Both buffers must be enabled simultaneously",
   "At most one buffer is enabled; the other(s) are in high-impedance <code>Z</code>",
   "Both buffers must be active-high OR-tied",
   "Enable lines must be tied to $V_{DD}$ permanently"
  ],
  "correct_answer": "B",
  "solution": "<p>Tri-state bus sharing requires at most one active driver at any time; all other buffers must be in <code>Hi-Z</code> (<code>Z</code>) to avoid $V_{DD}$-to-GND contention.</p>",
  "promptHtml": "When two tri-state buffers share a common bus wire, what must be true during normal operation?",
  "solutionHtml": "<p>Tri-state bus sharing requires at most one active driver at any time; all other buffers must be in <code>Hi-Z</code> (<code>Z</code>) to avoid $V_{DD}$-to-GND contention.</p>",
  "answerText": "(B) At most one buffer is enabled; the other(s) are in high-impedance <code>Z</code>",
  "conceptIds": [
   "v4-sec-2"
  ]
 },
 {
  "id": "c_v4_2b",
  "topicId": "v4",
  "topicTitle": "Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch04",
  "topic": "Tri-state 2-to-1 MUX",
  "difficulty": "Medium",
  "question": "Two active-high tri-state buffers drive output $Y$: Buffer 1 takes input $A$ with enable $E_1 = S'$, and Buffer 2 takes input $B$ with enable $E_2 = S$. What is $Y$?",
  "choices": [
   "$Y = A$ when $S = 0$, $Y = B$ when $S = 1$ (a 2-to-1 MUX)",
   "$Y = A + B$ for all $S$",
   "$Y = A \\cdot B$ when $S = 1$",
   "$Y = Z$ for all values of $S$"
  ],
  "correct_answer": "A",
  "solution": "<p>Because $E_1 = S'$ and $E_2 = S$ are complements, exactly one buffer drives $Y$ at any time: $S=0$ selects $A$, and $S=1$ selects $B$.</p>",
  "promptHtml": "Two active-high tri-state buffers drive output $Y$: Buffer 1 takes input $A$ with enable $E_1 = S'$, and Buffer 2 takes input $B$ with enable $E_2 = S$. What is $Y$?",
  "solutionHtml": "<p>Because $E_1 = S'$ and $E_2 = S$ are complements, exactly one buffer drives $Y$ at any time: $S=0$ selects $A$, and $S=1$ selects $B$.</p>",
  "answerText": "(A) $Y = A$ when $S = 0$, $Y = B$ when $S = 1$ (a 2-to-1 MUX)",
  "conceptIds": [
   "v4-sec-2"
  ]
 },
 {
  "id": "c_v4_3a",
  "topicId": "v4",
  "topicTitle": "Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch04",
  "topic": "Universal NOR & non-associativity",
  "difficulty": "Medium",
  "question": "Using only 2-input NOR gates, how many NOR gates are needed to build an inverter, a 2-input OR, and a 2-input AND?",
  "choices": [
   "$1$ for NOT, $1$ for OR, $2$ for AND",
   "$1$ for NOT, $3$ for OR, $2$ for AND",
   "$2$ for NOT, $2$ for OR, $3$ for AND",
   "$1$ for NOT, $2$ for OR, $3$ for AND"
  ],
  "correct_answer": "D",
  "solution": "<p>NOT ties the inputs ($1$ NOR); OR inverts a NOR ($2$ NORs); AND inverts both inputs then NORs them ($A \\cdot B = (A' + B')'$, $3$ NORs).</p>",
  "promptHtml": "Using only 2-input NOR gates, how many NOR gates are needed to build an inverter, a 2-input OR, and a 2-input AND?",
  "solutionHtml": "<p>NOT ties the inputs ($1$ NOR); OR inverts a NOR ($2$ NORs); AND inverts both inputs then NORs them ($A \\cdot B = (A' + B')'$, $3$ NORs).</p>",
  "answerText": "(D) $1$ for NOT, $2$ for OR, $3$ for AND",
  "conceptIds": [
   "v4-sec-3"
  ]
 },
 {
  "id": "c_v4_4a",
  "topicId": "v4",
  "topicTitle": "Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch04",
  "topic": "Two-level POS to NOR",
  "difficulty": "Easy",
  "question": "Converting a minimal 2-level POS $F = (A + B)(C' + D)$ directly into an all-NOR circuit replaces each OR gate and the output AND gate with:",
  "choices": [
   "NAND gates at Level 1 and NOR at Level 2",
   "NOR gates at both levels (keeping literals uninverted except single-literal factors)",
   "NAND gates at both levels with all inputs inverted",
   "NOR at Level 1 followed by an inverter and AND"
  ],
  "correct_answer": "B",
  "solution": "<p>By bubble pushing on OR-AND: add bubbles to the OR outputs (making Level 1 NOR) and matching bubbles to the AND inputs (making Level 2 invert-AND $\\equiv$ NOR).</p>",
  "promptHtml": "Converting a minimal 2-level POS $F = (A + B)(C' + D)$ directly into an all-NOR circuit replaces each OR gate and the output AND gate with:",
  "solutionHtml": "<p>By bubble pushing on OR-AND: add bubbles to the OR outputs (making Level 1 NOR) and matching bubbles to the AND inputs (making Level 2 invert-AND $\\equiv$ NOR).</p>",
  "answerText": "(B) NOR gates at both levels (keeping literals uninverted except single-literal factors)",
  "conceptIds": [
   "v4-sec-4"
  ]
 },
 {
  "id": "c_v4_4b",
  "topicId": "v4",
  "topicTitle": "Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch04",
  "topic": "Multilevel NAND conversion",
  "difficulty": "Medium",
  "question": "When converting the multilevel equation $F = (A + B)C + D'$ to all-NAND gates (assuming inverted literals are available), what replaces the stray single literal $D'$ feeding the output OR-become-NAND?",
  "choices": [
   "Invert it to $D$ before feeding the output NAND gate",
   "Keep $D'$ as-is because bubbles cancel",
   "Add an extra 2-input NAND buffer before $C$",
   "Replace the output NAND with a NOR gate"
  ],
  "correct_answer": "A",
  "solution": "<p>Replacing the final OR by invert-AND ($\\equiv$ NAND) puts a bubble on the $D'$ input leg. To preserve logic, compensate by inverting $D'$ to $D$.</p>",
  "promptHtml": "When converting the multilevel equation $F = (A + B)C + D'$ to all-NAND gates (assuming inverted literals are available), what replaces the stray single literal $D'$ feeding the output OR-become-NAND?",
  "solutionHtml": "<p>Replacing the final OR by invert-AND ($\\equiv$ NAND) puts a bubble on the $D'$ input leg. To preserve logic, compensate by inverting $D'$ to $D$.</p>",
  "answerText": "(A) Invert it to $D$ before feeding the output NAND gate",
  "conceptIds": [
   "v4-sec-4"
  ]
 },
 {
  "id": "c_v4_5a",
  "topicId": "v4",
  "topicTitle": "Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch04",
  "topic": "Odd/even XOR properties",
  "difficulty": "Medium",
  "question": "Which expression is identically equal to the 3-input Odd function $A \\oplus B \\oplus C$?",
  "choices": [
   "$\\sum m(0, 3, 5, 6)$",
   "$(A \\oplus B) \\odot C$",
   "$A \\odot (B \\oplus C)$",
   "$(A \\odot B) \\odot C$"
  ],
  "correct_answer": "D",
  "solution": "<p>Count inversion bubbles: each XNOR ($\\odot$) adds $1$ bubble. Two XNORs give $2$ bubbles (even), so $(A \\oplus B)'$'s second bubble cancels out: $(A \\odot B) \\odot C = A \\oplus B \\oplus C$. Expressions with an odd bubble count or $\\sum m(0, 3, 5, 6)$ give the Even function instead.</p>",
  "promptHtml": "Which expression is identically equal to the 3-input Odd function $A \\oplus B \\oplus C$?",
  "solutionHtml": "<p>Count inversion bubbles: each XNOR ($\\odot$) adds $1$ bubble. Two XNORs give $2$ bubbles (even), so $(A \\oplus B)'$'s second bubble cancels out: $(A \\odot B) \\odot C = A \\oplus B \\oplus C$. Expressions with an odd bubble count or $\\sum m(0, 3, 5, 6)$ give the Even function instead.</p>",
  "answerText": "(D) $(A \\odot B) \\odot C$",
  "conceptIds": [
   "v4-sec-5"
  ]
 },
 {
  "id": "c_v4_6a",
  "topicId": "v4",
  "topicTitle": "Timing, Universal Gates & XOR/Parity",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch04",
  "topic": "Parity error checker",
  "difficulty": "Medium",
  "question": "A transmitter sends 4-bit data $1011$ with an odd-parity bit $P_{odd}$. A receiver checks the 5 bits for odd parity error $E$. What is $P_{odd}$ sent, and what is $E$ if bit $2$ flips to produce $1111$ + $P_{odd}$?",
  "choices": [
   "$P_{odd} = 0$, receiver misses error ($E = 0$)",
   "$P_{odd} = 1$, receiver detects error $E = 1$",
   "$P_{odd} = 0$, receiver detects error $E = 1$",
   "$P_{odd} = 1$, receiver misses error ($E = 0$)"
  ],
  "correct_answer": "C",
  "solution": "<p>Data $1011$ already has $3$ (odd) ones, so $P_{odd} = 0$ makes the 5-bit frame $10110$ have odd parity. A single bit flip changes the count to $4$ (even), so the odd-parity checker flags $E = 1$.</p>",
  "promptHtml": "A transmitter sends 4-bit data $1011$ with an odd-parity bit $P_{odd}$. A receiver checks the 5 bits for odd parity error $E$. What is $P_{odd}$ sent, and what is $E$ if bit $2$ flips to produce $1111$ + $P_{odd}$?",
  "solutionHtml": "<p>Data $1011$ already has $3$ (odd) ones, so $P_{odd} = 0$ makes the 5-bit frame $10110$ have odd parity. A single bit flip changes the count to $4$ (even), so the odd-parity checker flags $E = 1$.</p>",
  "answerText": "(C) $P_{odd} = 0$, receiver detects error $E = 1$",
  "conceptIds": [
   "v4-sec-6"
  ]
 },
 {
  "id": "t201_m1_q1d",
  "topicId": "v4",
  "topicTitle": "Timing, Universal Gates & XOR/Parity",
  "source": "T201 Major 1",
  "term": "T201",
  "number": "1d",
  "questionNumber": "Q1d",
  "section": "Ch04",
  "topic": "4-input NAND tree count",
  "difficulty": "Medium",
  "question": "True or False: A 4-input NAND gate can be implemented using only three 2-input NAND gates.",
  "choices": [
   "True",
   "False — at least 5 two-input NAND gates are needed"
  ],
  "correct_answer": "B",
  "solution": "<p><strong>False.</strong> Because NAND is NOT associative, $((AB)' \\text{ NAND } (CD)')$ does NOT give $(ABCD)'$. Computing $AB$ (2 NANDs) and $CD$ (2 NANDs) then NANDing them takes $5$ two-input NAND gates minimum (or 3 NOR/NAND mixed gates).</p>",
  "promptHtml": "True or False: A 4-input NAND gate can be implemented using only three 2-input NAND gates.",
  "solutionHtml": "<p><strong>False.</strong> Because NAND is NOT associative, $((AB)' \\text{ NAND } (CD)')$ does NOT give $(ABCD)'$. Computing $AB$ (2 NANDs) and $CD$ (2 NANDs) then NANDing them takes $5$ two-input NAND gates minimum (or 3 NOR/NAND mixed gates).</p>",
  "answerText": "(B) False — at least 5 two-input NAND gates are needed",
  "conceptIds": [
   "v4-sec-3"
  ]
 },
 {
  "id": "prac_v5_1",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Care Simplification",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch05",
  "topic": "K-map corners",
  "difficulty": "Medium",
  "question": "<p>The K-map below shows $F(A,B,C,D)$. What is the minimal SOP?</p><img src=\"figures/qbank/qbank_kmap.png\" width=\"760\" height=\"560\" alt=\"Four-variable K-map with ones at the corners and the centre\" style=\"max-width:100%;height:auto\">",
  "choices": [
   "$BD + B'D'$",
   "$B \\oplus D$",
   "$AB + CD$",
   "$A'B'C'D'$"
  ],
  "correct_answer": "A",
  "solution": "<p>Centre quad (5, 7, 13, 15) is $BD$; the four corners (0, 2, 8, 10) wrap into the quad $B'D'$. So $F = BD + B'D'$.</p>",
  "promptHtml": "<p>The K-map below shows $F(A,B,C,D)$. What is the minimal SOP?</p><img src=\"figures/qbank/qbank_kmap.png\" width=\"760\" height=\"560\" alt=\"Four-variable K-map with ones at the corners and the centre\" style=\"max-width:100%;height:auto\">",
  "solutionHtml": "<p>Centre quad (5, 7, 13, 15) is $BD$; the four corners (0, 2, 8, 10) wrap into the quad $B'D'$. So $F = BD + B'D'$.</p>",
  "answerText": "(A) $BD + B'D'$",
  "conceptIds": [
   "v5-sec-2"
  ]
 },
 {
  "id": "prac_v5_2",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Care Simplification",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch05",
  "topic": "3-variable map",
  "difficulty": "Easy",
  "question": "Simplify $F(A,B,C) = \\sum m(0,1,2,3)$.",
  "choices": [
   "$A$",
   "$A'$",
   "$B'C$",
   "$A'B'$"
  ],
  "correct_answer": "B",
  "solution": "<p>All four cells with $A = 0$ form a quad: $F = A'$.</p>",
  "promptHtml": "Simplify $F(A,B,C) = \\sum m(0,1,2,3)$.",
  "solutionHtml": "<p>All four cells with $A = 0$ form a quad: $F = A'$.</p>",
  "answerText": "(B) $A'$",
  "conceptIds": [
   "v5-sec-2"
  ]
 },
 {
  "id": "prac_v5_3",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Care Simplification",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch05",
  "topic": "EPIs",
  "difficulty": "Medium",
  "question": "How many essential prime implicants does $F = \\sum m(0,1,2,4,5,6,8,9,12,13,14)$ have?",
  "choices": [
   "1",
   "2",
   "3",
   "4"
  ],
  "correct_answer": "C",
  "solution": "<p>$C'$ (octet), $BD'$ and $A'D'$ are all prime and each is the only cover of some cell (9, 14 and 2), so there are 3 EPIs.</p>",
  "promptHtml": "How many essential prime implicants does $F = \\sum m(0,1,2,4,5,6,8,9,12,13,14)$ have?",
  "solutionHtml": "<p>$C'$ (octet), $BD'$ and $A'D'$ are all prime and each is the only cover of some cell (9, 14 and 2), so there are 3 EPIs.</p>",
  "answerText": "(C) 3",
  "conceptIds": [
   "v5-sec-3"
  ]
 },
 {
  "id": "prac_v5_4",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Care Simplification",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch05",
  "topic": "Don't-cares",
  "difficulty": "Medium",
  "question": "Minimal SOP of $F = \\sum m(1,3,7,11,15) + d(0,2,5)$?",
  "choices": [
   "$CD + A'B'$",
   "$CD + A'D$",
   "$D$",
   "$A'B' + BD$"
  ],
  "correct_answer": "A",
  "solution": "<p>Column CD = 11 is a quad ($CD$). Using X at 0 and 2, row AB = 00 is a quad ($A'B'$). The X at 5 is not needed.</p>",
  "promptHtml": "Minimal SOP of $F = \\sum m(1,3,7,11,15) + d(0,2,5)$?",
  "solutionHtml": "<p>Column CD = 11 is a quad ($CD$). Using X at 0 and 2, row AB = 00 is a quad ($A'B'$). The X at 5 is not needed.</p>",
  "answerText": "(A) $CD + A'B'$",
  "conceptIds": [
   "v5-sec-5"
  ]
 },
 {
  "id": "prac_v5_5",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Care Simplification",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch05",
  "topic": "POS",
  "difficulty": "Hard",
  "question": "Minimal POS of $F(A,B,C,D) = \\sum m(0,1,2,5,8,9,10)$?",
  "choices": [
   "$(B' + D)(A' + B')(C' + D')$",
   "$(B + D)(A + B)$",
   "$B'(C' + D')$",
   "$(A' + C')(B' + D')$"
  ],
  "correct_answer": "A",
  "solution": "<p>The zeros 3, 4, 6, 7, 11, 12, 13, 14, 15 group as $\\{4,6,12,14\\} = (B' + D)$, $\\{12..15\\} = (A' + B')$ and $\\{3,7,11,15\\} = (C' + D')$.</p>",
  "promptHtml": "Minimal POS of $F(A,B,C,D) = \\sum m(0,1,2,5,8,9,10)$?",
  "solutionHtml": "<p>The zeros 3, 4, 6, 7, 11, 12, 13, 14, 15 group as $\\{4,6,12,14\\} = (B' + D)$, $\\{12..15\\} = (A' + B')$ and $\\{3,7,11,15\\} = (C' + D')$.</p>",
  "answerText": "(A) $(B' + D)(A' + B')(C' + D')$",
  "conceptIds": [
   "v5-sec-4"
  ]
 },
 {
  "id": "c_v5_1a",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Cares",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch05",
  "topic": "K-map Gray ordering",
  "difficulty": "Easy",
  "question": "In a 4-variable K-map with columns labeled $CD$, what is the correct column header order from left to right?",
  "choices": [
   "$00, 01, 10, 11$",
   "$00, 01, 11, 10$",
   "$00, 10, 01, 11$",
   "$00, 11, 10, 01$"
  ],
  "correct_answer": "B",
  "solution": "<p>Adjacent columns must differ in only one bit (Gray code): $00 \\to 01 \\to 11 \\to 10$, and $10$ wraps cleanly back to $00$.</p>",
  "promptHtml": "In a 4-variable K-map with columns labeled $CD$, what is the correct column header order from left to right?",
  "solutionHtml": "<p>Adjacent columns must differ in only one bit (Gray code): $00 \\to 01 \\to 11 \\to 10$, and $10$ wraps cleanly back to $00$.</p>",
  "answerText": "(B) $00, 01, 11, 10$",
  "conceptIds": [
   "v5-sec-1"
  ]
 },
 {
  "id": "c_v5_1b",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Cares",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch05",
  "topic": "Adjacency in K-maps",
  "difficulty": "Easy",
  "question": "In a 4-variable K-map $F(A,B,C,D)$, which cell is <strong>not</strong> logically adjacent to minterm $m_5$ ($0101_2$)?",
  "choices": [
   "$m_3$ ($0011_2$)",
   "$m_1$ ($0001_2$)",
   "$m_7$ ($0111_2$)",
   "$m_{13}$ ($1101_2$)"
  ],
  "correct_answer": "A",
  "solution": "<p>Two cells are adjacent iff they differ in exactly $1$ bit. $m_5 = 0101_2$ differs from $m_3 = 0011_2$ in TWO bits ($B$ and $C$), so they cannot be grouped together.</p>",
  "promptHtml": "In a 4-variable K-map $F(A,B,C,D)$, which cell is <strong>not</strong> logically adjacent to minterm $m_5$ ($0101_2$)?",
  "solutionHtml": "<p>Two cells are adjacent iff they differ in exactly $1$ bit. $m_5 = 0101_2$ differs from $m_3 = 0011_2$ in TWO bits ($B$ and $C$), so they cannot be grouped together.</p>",
  "answerText": "(A) $m_3$ ($0011_2$)",
  "conceptIds": [
   "v5-sec-1"
  ]
 },
 {
  "id": "c_v5_3a",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Cares",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch05",
  "topic": "Prime implicants & EPIs",
  "difficulty": "Medium",
  "question": "What makes a prime implicant an <strong>Essential Prime Implicant (EPI)</strong>?",
  "choices": [
   "It eliminates more than two variables",
   "It is the largest possible group in the entire K-map",
   "It includes at least one don't-care ($X$) cell",
   "It covers at least one $1$-minterm covered by no other prime implicant"
  ],
  "correct_answer": "D",
  "solution": "<p>By definition, a prime implicant is essential if there is at least one target minterm ($1$, NOT $X$) inside it that no other prime implicant can cover.</p>",
  "promptHtml": "What makes a prime implicant an <strong>Essential Prime Implicant (EPI)</strong>?",
  "solutionHtml": "<p>By definition, a prime implicant is essential if there is at least one target minterm ($1$, NOT $X$) inside it that no other prime implicant can cover.</p>",
  "answerText": "(D) It covers at least one $1$-minterm covered by no other prime implicant",
  "conceptIds": [
   "v5-sec-3"
  ]
 },
 {
  "id": "c_v5_4a",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Cares",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch05",
  "topic": "K-map POS from 0s",
  "difficulty": "Medium",
  "question": "Find the minimal POS for $F(A,B,C) = \\sum m(0, 1, 2, 4, 6)$.",
  "choices": [
   "$C' + A'B'$",
   "$(A + C)(B + C)$",
   "$(A' + C')(B' + C')$",
   "$(A' + B)(B' + C)$"
  ],
  "correct_answer": "C",
  "solution": "<p>The zeros are $M_3 (011)$, $M_5 (101)$, and $M_7 (111)$. Grouping $(3,7)$ gives $F'=BC$, and grouping $(5,7)$ gives $F'=AC$. Complementing $F' = BC + AC$ via DeMorgan gives $F = (B'+C')(A'+C')$.</p>",
  "promptHtml": "Find the minimal POS for $F(A,B,C) = \\sum m(0, 1, 2, 4, 6)$.",
  "solutionHtml": "<p>The zeros are $M_3 (011)$, $M_5 (101)$, and $M_7 (111)$. Grouping $(3,7)$ gives $F'=BC$, and grouping $(5,7)$ gives $F'=AC$. Complementing $F' = BC + AC$ via DeMorgan gives $F = (B'+C')(A'+C')$.</p>",
  "answerText": "(C) $(A' + C')(B' + C')$",
  "conceptIds": [
   "v5-sec-4"
  ]
 },
 {
  "id": "c_v5_5a",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Cares",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch05",
  "topic": "Don't-care rule",
  "difficulty": "Easy",
  "question": "How should don't-care ($X$) cells be treated when forming K-map loops?",
  "choices": [
   "Cover every $X$ cell just like a $1$ cell",
   "Include an $X$ ONLY if it helps enlarge a loop containing at least one $1$; never loop $X$'s alone",
   "Treat all $X$ cells strictly as $0$s",
   "Use $X$ cells to form extra 1-cell prime implicants"
  ],
  "correct_answer": "B",
  "solution": "<p>Don't-care conditions need not be covered; they are wildcards used purely to grow valid loops containing actual target $1$s (or $0$s in POS).</p>",
  "promptHtml": "How should don't-care ($X$) cells be treated when forming K-map loops?",
  "solutionHtml": "<p>Don't-care conditions need not be covered; they are wildcards used purely to grow valid loops containing actual target $1$s (or $0$s in POS).</p>",
  "answerText": "(B) Include an $X$ ONLY if it helps enlarge a loop containing at least one $1$; never loop $X$'s alone",
  "conceptIds": [
   "v5-sec-5"
  ]
 },
 {
  "id": "c_v5_6a",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Cares",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch05",
  "topic": "K-map to NOR-NOR",
  "difficulty": "Medium",
  "question": "To obtain the cheapest two-level <strong>all-NOR</strong> circuit directly from a K-map, which groups should you solve first?",
  "choices": [
   "Group the $0$-cells to get minimal POS, then implement directly as NOR-NOR",
   "Group the $1$-cells to get SOP, then convert every gate to NAND",
   "Group only isolated $1$-cells",
   "Convert minterms to maxterms using a 3-to-8 decoder"
  ],
  "correct_answer": "A",
  "solution": "<p>NOR-NOR matches OR-AND directly! Grouping the $0$-cells yields a minimal POS expression, which maps straight to two-level NOR-NOR without extra inverters.</p>",
  "promptHtml": "To obtain the cheapest two-level <strong>all-NOR</strong> circuit directly from a K-map, which groups should you solve first?",
  "solutionHtml": "<p>NOR-NOR matches OR-AND directly! Grouping the $0$-cells yields a minimal POS expression, which maps straight to two-level NOR-NOR without extra inverters.</p>",
  "answerText": "(A) Group the $0$-cells to get minimal POS, then implement directly as NOR-NOR",
  "conceptIds": [
   "v5-sec-6"
  ]
 },
 {
  "id": "c_v5_6b",
  "topicId": "v5",
  "topicTitle": "Karnaugh Maps & Don't-Cares",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch05",
  "topic": "5-variable K-map",
  "difficulty": "Medium",
  "question": "In a 5-variable K-map $F(A,B,C,D,E)$ drawn as two stacked 4-variable maps ($A=0$ and $A=1$), when can a group in the $A=0$ map merge with a group in the $A=1$ map?",
  "choices": [
   "Never — the two maps must be solved independently",
   "Whenever both sub-maps have groups of the same size anywhere",
   "Only along the bottom row $CD = 10$",
   "When they occupy the exact same row/column coordinates (mirror positions) in both sub-maps"
  ],
  "correct_answer": "D",
  "solution": "<p>Mirror cells across the $A=0$ and $A=1$ maps share $B,C,D,E$ and differ only in $A$, so identical-coordinate groups merge to eliminate $A$.</p>",
  "promptHtml": "In a 5-variable K-map $F(A,B,C,D,E)$ drawn as two stacked 4-variable maps ($A=0$ and $A=1$), when can a group in the $A=0$ map merge with a group in the $A=1$ map?",
  "solutionHtml": "<p>Mirror cells across the $A=0$ and $A=1$ maps share $B,C,D,E$ and differ only in $A$, so identical-coordinate groups merge to eliminate $A$.</p>",
  "answerText": "(D) When they occupy the exact same row/column coordinates (mirror positions) in both sub-maps",
  "conceptIds": [
   "v5-sec-6"
  ]
 },
 {
  "id": "t261_m2_v6_1a",
  "topicId": "v6",
  "topicTitle": "Verilog Part 1 — Structural & Dataflow",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "1(a)",
  "questionNumber": "Q1(a)",
  "section": "Ch06",
  "topic": "Continuous assign with delay",
  "difficulty": "Easy",
  "question": "In ABS1Bit, Fout must be $F_{in} + X_i$ through a continuous assignment with a delay of 2. Which line is correct?",
  "choices": [
   "<code>assign Fout = Xi | Fin;</code>",
   "<code>assign #2 Fout = Fin | Xi;</code>",
   "<code>or #2 (Fin, Xi, Fout);</code>",
   "<code>assign Fout #2 = Fin | Xi;</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>The delay goes right after <code>assign</code>: <code>assign #2 Fout = Fin | Xi;</code>. Leaving out <code>#2</code> cost 0.5 point on the exam. (Official key.)</p>",
  "promptHtml": "In ABS1Bit, Fout must be $F_{in} + X_i$ through a continuous assignment with a delay of 2. Which line is correct?",
  "solutionHtml": "<p>The delay goes right after <code>assign</code>: <code>assign #2 Fout = Fin | Xi;</code>. Leaving out <code>#2</code> cost 0.5 point on the exam. (Official key.)</p>",
  "answerText": "(B) assign #2 Fout = Fin | Xi;",
  "conceptIds": [
   "v6-sec-4",
   "v6-sec-6"
  ]
 },
 {
  "id": "t261_m2_v6_1b",
  "topicId": "v6",
  "topicTitle": "Verilog Part 1 — Structural & Dataflow",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "1(b)",
  "questionNumber": "Q1(b)",
  "section": "Ch06",
  "topic": "Module instantiation",
  "difficulty": "Medium",
  "question": "ABS1Bit has ports (Xi, S, Fin, Yi, Fout). Which is the correct bit-0 instance of ABS2Bit (sign bit X1 drives S, chaining wire F1)?",
  "choices": [
   "<code>ABS1Bit M0 (X0, X1, Fin, Y0, Y0, F1);</code>",
   "<code>ABS1Bit M0 (X1, X0, Fin, F1, Y0);</code>",
   "<code>ABS1Bit M0 (X0, X1, Fin, Y0, F1);</code>",
   "<code>ABS1Bit (X0, X1, Fin, Y0, F1) M0;</code>"
  ],
  "correct_answer": "C",
  "solution": "<p>Five connections in header order: Xi = X0, S = X1, Fin, Yi = Y0, Fout = F1, plus <code>wire F1;</code>. (Official key.)</p>",
  "promptHtml": "ABS1Bit has ports (Xi, S, Fin, Yi, Fout). Which is the correct bit-0 instance of ABS2Bit (sign bit X1 drives S, chaining wire F1)?",
  "solutionHtml": "<p>Five connections in header order: Xi = X0, S = X1, Fin, Yi = Y0, Fout = F1, plus <code>wire F1;</code>. (Official key.)</p>",
  "answerText": "(C) ABS1Bit M0 (X0, X1, Fin, Y0, F1);",
  "conceptIds": [
   "v6-sec-3",
   "v6-sec-6"
  ]
 },
 {
  "id": "prac_v6_1",
  "topicId": "v6",
  "topicTitle": "Verilog Part 1 — Structural & Dataflow",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch06",
  "topic": "Primitive gates",
  "difficulty": "Easy",
  "question": "In <code>and #3 g1 (y, a, b);</code>, which signal is the output?",
  "choices": [
   "g1",
   "a",
   "b",
   "y"
  ],
  "correct_answer": "D",
  "solution": "<p>Primitive gates list the output first; g1 is the instance name and #3 is the delay.</p>",
  "promptHtml": "In <code>and #3 g1 (y, a, b);</code>, which signal is the output?",
  "solutionHtml": "<p>Primitive gates list the output first; g1 is the instance name and #3 is the delay.</p>",
  "answerText": "(D) y",
  "conceptIds": [
   "v6-sec-2"
  ]
 },
 {
  "id": "prac_v6_2",
  "topicId": "v6",
  "topicTitle": "Verilog Part 1 — Structural & Dataflow",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch06",
  "topic": "Delay trace",
  "difficulty": "Medium",
  "question": "<code>not #1 (na, a); and #2 (w, na, b); or #3 (y, w, c);</code> with b = 1, c = 0. Input a falls at t = 5. When does y rise?",
  "choices": [
   "t = 6",
   "t = 8",
   "t = 11",
   "t = 5"
  ],
  "correct_answer": "C",
  "solution": "<p>na rises at 6, w at 8, y at 11.</p>",
  "promptHtml": "<code>not #1 (na, a); and #2 (w, na, b); or #3 (y, w, c);</code> with b = 1, c = 0. Input a falls at t = 5. When does y rise?",
  "solutionHtml": "<p>na rises at 6, w at 8, y at 11.</p>",
  "answerText": "(C) t = 11",
  "conceptIds": [
   "v6-sec-2",
   "v6-sec-6"
  ]
 },
 {
  "id": "prac_v6_3",
  "topicId": "v6",
  "topicTitle": "Verilog Part 1 — Structural & Dataflow",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch06",
  "topic": "Testbench",
  "difficulty": "Easy",
  "question": "In a testbench, how are the signals that drive the module's inputs declared?",
  "choices": [
   "wire",
   "reg",
   "input",
   "output"
  ],
  "correct_answer": "B",
  "solution": "<p>They are assigned inside an <code>initial</code> block, so they must be <code>reg</code>; observed outputs are <code>wire</code>.</p>",
  "promptHtml": "In a testbench, how are the signals that drive the module's inputs declared?",
  "solutionHtml": "<p>They are assigned inside an <code>initial</code> block, so they must be <code>reg</code>; observed outputs are <code>wire</code>.</p>",
  "answerText": "(B) reg",
  "conceptIds": [
   "v6-sec-5"
  ]
 },
 {
  "id": "c_v6_1a",
  "topicId": "v6",
  "topicTitle": "Verilog Pt.1: Structural & Delays",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch06",
  "topic": "Verilog module ports",
  "difficulty": "Easy",
  "question": "In ANSI-style Verilog-2001 module headers, which port declaration is valid and defines a 4-bit input bus?",
  "choices": [
   "<code>port a [3:0];</code>",
   "<code>input wire [3,0] a;</code> inside parameter list",
   "<code>input [3:0] a,</code>",
   "<code>output [3:0] input a;</code>"
  ],
  "correct_answer": "C",
  "solution": "<p>Verilog vector ranges use <code>[msb:lsb]</code> (<code>[3:0]</code>) between direction and port name, separated by commas in ANSI headers.</p>",
  "promptHtml": "In ANSI-style Verilog-2001 module headers, which port declaration is valid and defines a 4-bit input bus?",
  "solutionHtml": "<p>Verilog vector ranges use <code>[msb:lsb]</code> (<code>[3:0]</code>) between direction and port name, separated by commas in ANSI headers.</p>",
  "answerText": "(C) <code>input [3:0] a,</code>",
  "conceptIds": [
   "v6-sec-1"
  ]
 },
 {
  "id": "c_v6_1b",
  "topicId": "v6",
  "topicTitle": "Verilog Pt.1: Structural & Delays",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch06",
  "topic": "Verilog identifiers & comments",
  "difficulty": "Easy",
  "question": "Which Verilog line declares two single-bit internal wires named <code>n1</code> and <code>n2</code>?",
  "choices": [
   "<code>wire n1 n2;</code>",
   "<code>wire n1, n2;</code>",
   "<code>net n1, n2;</code>",
   "<code>reg wire n1, n2;</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>Internal structural connections between gate outputs and inputs are declared with <code>wire</code> separated by commas and ended with a semicolon.</p>",
  "promptHtml": "Which Verilog line declares two single-bit internal wires named <code>n1</code> and <code>n2</code>?",
  "solutionHtml": "<p>Internal structural connections between gate outputs and inputs are declared with <code>wire</code> separated by commas and ended with a semicolon.</p>",
  "answerText": "(B) <code>wire n1, n2;</code>",
  "conceptIds": [
   "v6-sec-1"
  ]
 },
 {
  "id": "c_v6_3a",
  "topicId": "v6",
  "topicTitle": "Verilog Pt.1: Structural & Delays",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch06",
  "topic": "Named port instantiation",
  "difficulty": "Easy",
  "question": "Module <code>FA</code> has ports <code>(output sum, cout, input a, b, cin)</code>. Which positional or named instantiation is safest against port-order mistakes?",
  "choices": [
   "<code>FA u1 (.a(x), .b(y), .cin(c0), .sum(s), .cout(c1));</code>",
   "<code>FA u1 (x, y, c0, s, c1);</code>",
   "<code>call FA(x, y, c0, s, c1);</code>",
   "<code>FA u1 (.x(a), .y(b), .c0(cin));</code>"
  ],
  "correct_answer": "A",
  "solution": "<p>Named port mapping <code>.module_port(local_signal)</code> binds each port explicitly by name, preventing wrong positional wiring (note <code>.sum</code> and <code>.cout</code> are first in <code>FA</code>'s header!).</p>",
  "promptHtml": "Module <code>FA</code> has ports <code>(output sum, cout, input a, b, cin)</code>. Which positional or named instantiation is safest against port-order mistakes?",
  "solutionHtml": "<p>Named port mapping <code>.module_port(local_signal)</code> binds each port explicitly by name, preventing wrong positional wiring (note <code>.sum</code> and <code>.cout</code> are first in <code>FA</code>'s header!).</p>",
  "answerText": "(A) <code>FA u1 (.a(x), .b(y), .cin(c0), .sum(s), .cout(c1));</code>",
  "conceptIds": [
   "v6-sec-3"
  ]
 },
 {
  "id": "c_v6_4a",
  "topicId": "v6",
  "topicTitle": "Verilog Pt.1: Structural & Delays",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch06",
  "topic": "Bitwise assign & reduction",
  "difficulty": "Easy",
  "question": "Given <code>wire [3:0] a = 4'b1100; wire [3:0] b = 4'b1010;</code>, what does <code>assign y = ^a;</code> assign to 1-bit wire <code>y</code>?",
  "choices": [
   "<code>4'b1100</code>",
   "<code>1'b1</code>",
   "<code>4'b0110</code>",
   "<code>1'b0</code>"
  ],
  "correct_answer": "D",
  "solution": "<p>Unary <code>^a</code> is the XOR reduction operator across all bits of <code>a</code>: $1 \\oplus 1 \\oplus 0 \\oplus 0 = 0$ (even number of $1$s).</p>",
  "promptHtml": "Given <code>wire [3:0] a = 4'b1100; wire [3:0] b = 4'b1010;</code>, what does <code>assign y = ^a;</code> assign to 1-bit wire <code>y</code>?",
  "solutionHtml": "<p>Unary <code>^a</code> is the XOR reduction operator across all bits of <code>a</code>: $1 \\oplus 1 \\oplus 0 \\oplus 0 = 0$ (even number of $1$s).</p>",
  "answerText": "(D) <code>1'b0</code>",
  "conceptIds": [
   "v6-sec-4"
  ]
 },
 {
  "id": "c_v6_5a",
  "topicId": "v6",
  "topicTitle": "Verilog Pt.1: Structural & Delays",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch06",
  "topic": "Testbench stimulus timing",
  "difficulty": "Medium",
  "question": "In a Verilog testbench <code>initial</code> block: <code>a = 0; #10 a = 1; #5 b = 1;</code>. At what simulation time does <code>b</code> become <code>1</code>?",
  "choices": [
   "$t = 10$",
   "$t = 5$",
   "$t = 15$",
   "$t = 0$"
  ],
  "correct_answer": "C",
  "solution": "<p>Delays inside an <code>initial begin ... end</code> sequential block accumulate: <code>a=0</code> at $t=0$, <code>#10</code> advances to $t=10$, then <code>#5</code> advances to $t = 10 + 5 = 15$.</p>",
  "promptHtml": "In a Verilog testbench <code>initial</code> block: <code>a = 0; #10 a = 1; #5 b = 1;</code>. At what simulation time does <code>b</code> become <code>1</code>?",
  "solutionHtml": "<p>Delays inside an <code>initial begin ... end</code> sequential block accumulate: <code>a=0</code> at $t=0$, <code>#10</code> advances to $t=10$, then <code>#5</code> advances to $t = 10 + 5 = 15$.</p>",
  "answerText": "(C) $t = 15$",
  "conceptIds": [
   "v6-sec-5"
  ]
 },
 {
  "id": "vl2_t213_q4c",
  "topicId": "v6",
  "topicTitle": "Verilog Pt.1: Structural & Delays",
  "source": "Verilog L2 Old Exams (T213 Q4c)",
  "term": "Verilog_L2",
  "number": "4c",
  "questionNumber": "Q4c",
  "section": "Ch06",
  "topic": "Iterative 4-bit ALU instantiation & OV",
  "difficulty": "Medium",
  "question": "When instantiating four 1-bit <code>ALU_cell</code> blocks to build a 4-bit <code>ALU_iterative (input [3:0] A, B, input [2:0] Op, output [3:0] R, output Cout, OV)</code>, what feeds bit-0's <code>Cin</code> and how is 2's complement overflow <code>OV</code> computed via continuous assignment?",
  "choices": [
   "Bit-0 <code>Cin</code> gets <code>Op[2]</code>, and <code>assign OV = A[3] &amp; B[3];</code>",
   "Bit-0 <code>Cin</code> is tied to <code>1</code>, and <code>assign OV = Cout;</code>",
   "Bit-0 <code>Cin</code> gets <code>Op[0]</code> (<code>0</code> for add, <code>1</code> for sub), and <code>assign OV = c[3] ^ Cout;</code> (XOR of last two carries)",
   "Use <code>reg OV</code> driven inside an <code>assign</code> statement"
  ],
  "correct_answer": "C",
  "solution": "<p><code>Op = 3'b000</code> adds (<code>Op[0]=0</code>), and <code>Op = 3'b001</code> subtracts by computing $A + \\sim B + 1$ (<code>Op[0]=1</code>). Overflow in 2's complement equals $C_{in\\text{-MSB}} \\oplus C_{out}$ (<code>c[3] ^ Cout</code>), driven onto a wire via continuous <code>assign</code>.</p>",
  "promptHtml": "When instantiating four 1-bit <code>ALU_cell</code> blocks to build a 4-bit <code>ALU_iterative (input [3:0] A, B, input [2:0] Op, output [3:0] R, output Cout, OV)</code>, what feeds bit-0's <code>Cin</code> and how is 2's complement overflow <code>OV</code> computed via continuous assignment?",
  "solutionHtml": "<p><code>Op = 3'b000</code> adds (<code>Op[0]=0</code>), and <code>Op = 3'b001</code> subtracts by computing $A + \\sim B + 1$ (<code>Op[0]=1</code>). Overflow in 2's complement equals $C_{in\\text{-MSB}} \\oplus C_{out}$ (<code>c[3] ^ Cout</code>), driven onto a wire via continuous <code>assign</code>.</p>",
  "answerText": "(C) Bit-0 <code>Cin</code> gets <code>Op[0]</code> (<code>0</code> for add, <code>1</code> for sub), and <code>assign OV = c[3] ^ Cout;</code> (XOR of last two carries)",
  "conceptIds": [
   "v6-sec-3",
   "v10-sec-2"
  ]
 },
 {
  "id": "prac_v7_1",
  "topicId": "v7",
  "topicTitle": "Combinational Circuit Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch07",
  "topic": "BCD to XS-3",
  "difficulty": "Easy",
  "question": "In a BCD-to-Excess-3 converter (inputs ABCD, outputs wxyz), what is z?",
  "choices": [
   "$D$",
   "$D'$",
   "$C \\oplus D$",
   "$A + D$"
  ],
  "correct_answer": "B",
  "solution": "<p>Adding 3 always flips the last bit, so $z = D'$.</p>",
  "promptHtml": "In a BCD-to-Excess-3 converter (inputs ABCD, outputs wxyz), what is z?",
  "solutionHtml": "<p>Adding 3 always flips the last bit, so $z = D'$.</p>",
  "answerText": "(B) $D'$",
  "conceptIds": [
   "v7-sec-2"
  ]
 },
 {
  "id": "prac_v7_2",
  "topicId": "v7",
  "topicTitle": "Combinational Circuit Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch07",
  "topic": "7-segment",
  "difficulty": "Easy",
  "question": "For which BCD digit is segment c of a 7-segment display OFF?",
  "choices": [
   "2",
   "5",
   "6",
   "0"
  ],
  "correct_answer": "A",
  "solution": "<p>Segment c (lower right) is on for every digit except 2, so $c = B + C' + D$.</p>",
  "promptHtml": "For which BCD digit is segment c of a 7-segment display OFF?",
  "solutionHtml": "<p>Segment c (lower right) is on for every digit except 2, so $c = B + C' + D$.</p>",
  "answerText": "(A) 2",
  "conceptIds": [
   "v7-sec-3"
  ]
 },
 {
  "id": "prac_v7_3",
  "topicId": "v7",
  "topicTitle": "Combinational Circuit Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch07",
  "topic": "Don't-cares",
  "difficulty": "Easy",
  "question": "A circuit takes one BCD digit as input. How many input combinations are don't-cares?",
  "choices": [
   "0",
   "4",
   "10",
   "6"
  ],
  "correct_answer": "D",
  "solution": "<p>Four bits give 16 codes; BCD uses 10, leaving 6 (10 to 15).</p>",
  "promptHtml": "A circuit takes one BCD digit as input. How many input combinations are don't-cares?",
  "solutionHtml": "<p>Four bits give 16 codes; BCD uses 10, leaving 6 (10 to 15).</p>",
  "answerText": "(D) 6",
  "conceptIds": [
   "v7-sec-1"
  ]
 },
 {
  "id": "prac_v7_4",
  "topicId": "v7",
  "topicTitle": "Combinational Circuit Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch07",
  "topic": "Design",
  "difficulty": "Medium",
  "question": "Input ABCD is a BCD digit. Output G = 1 when the digit is greater than 5. Minimal G?",
  "choices": [
   "$A + BC$",
   "$AB + C$",
   "$A + B$",
   "$BC$"
  ],
  "correct_answer": "A",
  "solution": "<p>Digits 6 to 9 with d(10..15): the octet $A$ plus the quad $BC$ (6, 7, 14, 15).</p>",
  "promptHtml": "Input ABCD is a BCD digit. Output G = 1 when the digit is greater than 5. Minimal G?",
  "solutionHtml": "<p>Digits 6 to 9 with d(10..15): the octet $A$ plus the quad $BC$ (6, 7, 14, 15).</p>",
  "answerText": "(A) $A + BC$",
  "conceptIds": [
   "v7-sec-4"
  ]
 },
 {
  "id": "prac_v7_5",
  "topicId": "v7",
  "topicTitle": "Combinational Circuit Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch07",
  "topic": "Output width",
  "difficulty": "Medium",
  "question": "A circuit outputs the square of a 3-bit unsigned input. How many output bits are needed?",
  "choices": [
   "3",
   "5",
   "6",
   "9"
  ],
  "correct_answer": "C",
  "solution": "<p>The largest output is $7^2 = 49$, and $32 \\le 49 < 64$, so 6 bits.</p>",
  "promptHtml": "A circuit outputs the square of a 3-bit unsigned input. How many output bits are needed?",
  "solutionHtml": "<p>The largest output is $7^2 = 49$, and $32 \\le 49 < 64$, so 6 bits.</p>",
  "answerText": "(C) 6",
  "conceptIds": [
   "v7-sec-1"
  ]
 },
 {
  "id": "c_v7_2a",
  "topicId": "v7",
  "topicTitle": "Combinational Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch07",
  "topic": "Binary to Gray equations",
  "difficulty": "Easy",
  "question": "In a 4-bit Binary ($B_3B_2B_1B_0$) to Gray ($G_3G_2G_1G_0$) code converter, what is the Boolean equation for $G_2$?",
  "choices": [
   "$G_2 = B_2 \\oplus B_1$",
   "$G_2 = B_3 \\oplus B_2$",
   "$G_2 = B_3 \\cdot B_2$",
   "$G_2 = B_3' + B_2$"
  ],
  "correct_answer": "B",
  "solution": "<p>Standard Binary-to-Gray conversion keeps $G_3 = B_3$ and computes $G_i = B_{i+1} \\oplus B_i$ for $i = 2, 1, 0$, so $G_2 = B_3 \\oplus B_2$.</p>",
  "promptHtml": "In a 4-bit Binary ($B_3B_2B_1B_0$) to Gray ($G_3G_2G_1G_0$) code converter, what is the Boolean equation for $G_2$?",
  "solutionHtml": "<p>Standard Binary-to-Gray conversion keeps $G_3 = B_3$ and computes $G_i = B_{i+1} \\oplus B_i$ for $i = 2, 1, 0$, so $G_2 = B_3 \\oplus B_2$.</p>",
  "answerText": "(B) $G_2 = B_3 \\oplus B_2$",
  "conceptIds": [
   "v7-sec-2"
  ]
 },
 {
  "id": "c_v7_3a",
  "topicId": "v7",
  "topicTitle": "Combinational Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch07",
  "topic": "7-segment display logic",
  "difficulty": "Easy",
  "question": "For an active-HIGH 7-segment display (segments <code>a</code> top clockwise through <code>f</code>, <code>g</code> middle), which BCD digit turns ON ALL 7 segments?",
  "choices": [
   "$8$",
   "$0$",
   "$9$",
   "$6$"
  ],
  "correct_answer": "A",
  "solution": "<p>Digit <code>0</code> leaves middle segment <code>g</code> OFF; digit <code>8</code> lights <code>a, b, c, d, e, f, g</code> (all 7 segments).</p>",
  "promptHtml": "For an active-HIGH 7-segment display (segments <code>a</code> top clockwise through <code>f</code>, <code>g</code> middle), which BCD digit turns ON ALL 7 segments?",
  "solutionHtml": "<p>Digit <code>0</code> leaves middle segment <code>g</code> OFF; digit <code>8</code> lights <code>a, b, c, d, e, f, g</code> (all 7 segments).</p>",
  "answerText": "(A) $8$",
  "conceptIds": [
   "v7-sec-3"
  ]
 },
 {
  "id": "c_v7_4a",
  "topicId": "v7",
  "topicTitle": "Combinational Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch07",
  "topic": "Shared terms in multi-output",
  "difficulty": "Medium",
  "question": "A 2-output circuit needs $F_1 = AB + BC$ and $F_2 = A'C' + BC$. How many 2-input gates are saved by sharing the product term $BC$ instead of realizing each SOP independently?",
  "choices": [
   "$0$ gates saved",
   "$2$ OR gates saved",
   "$3$ gates saved",
   "$1$ AND gate saved"
  ],
  "correct_answer": "D",
  "solution": "<p>Realized separately: four ANDs + two ORs ($6$ gates). Computing $BC$ once and wiring its output to both OR gates uses three ANDs + two ORs ($5$ gates), saving $1$ AND gate.</p>",
  "promptHtml": "A 2-output circuit needs $F_1 = AB + BC$ and $F_2 = A'C' + BC$. How many 2-input gates are saved by sharing the product term $BC$ instead of realizing each SOP independently?",
  "solutionHtml": "<p>Realized separately: four ANDs + two ORs ($6$ gates). Computing $BC$ once and wiring its output to both OR gates uses three ANDs + two ORs ($5$ gates), saving $1$ AND gate.</p>",
  "answerText": "(D) $1$ AND gate saved",
  "conceptIds": [
   "v7-sec-4"
  ]
 },
 {
  "id": "c_v7_5a",
  "topicId": "v7",
  "topicTitle": "Combinational Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch07",
  "topic": "Step 5 verification",
  "difficulty": "Easy",
  "question": "In Step 5 of combinational design (verifying a gate schematic back against its truth table), you trace $F = (A \\oplus B) + B'C$ at input $(A,B,C) = (1, 1, 0)$. What should $F$ equal?",
  "choices": [
   "$X$",
   "$1$",
   "$0$",
   "High-$Z$"
  ],
  "correct_answer": "C",
  "solution": "<p>Substitute directly: $A \\oplus B = 1 \\oplus 1 = 0$, and $B'C = 0 \\cdot 0 = 0$. Therefore $F = 0 + 0 = 0$.</p>",
  "promptHtml": "In Step 5 of combinational design (verifying a gate schematic back against its truth table), you trace $F = (A \\oplus B) + B'C$ at input $(A,B,C) = (1, 1, 0)$. What should $F$ equal?",
  "solutionHtml": "<p>Substitute directly: $A \\oplus B = 1 \\oplus 1 = 0$, and $B'C = 0 \\cdot 0 = 0$. Therefore $F = 0 + 0 = 0$.</p>",
  "answerText": "(C) $0$",
  "conceptIds": [
   "v7-sec-5"
  ]
 },
 {
  "id": "c_v7_5b",
  "topicId": "v7",
  "topicTitle": "Combinational Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch07",
  "topic": "Logic level verification",
  "difficulty": "Easy",
  "question": "Suppose your BCD-to-Excess-3 circuit gives output $wxyz = 1000$ for input $ABCD = 0101$ (decimal $5$). Which output bit(s) indicate an error?",
  "choices": [
   "$w$ should be $0$",
   "All OK! $5 + 3 = 8 = 1000_2$",
   "$z$ should be $1$",
   "$x$ and $y$ should be $1$"
  ],
  "correct_answer": "B",
  "solution": "<p>Excess-3 adds $3$ to the BCD digit: $5 + 3 = 8 = 1000_2$. Step 5 verification passes for this row.</p>",
  "promptHtml": "Suppose your BCD-to-Excess-3 circuit gives output $wxyz = 1000$ for input $ABCD = 0101$ (decimal $5$). Which output bit(s) indicate an error?",
  "solutionHtml": "<p>Excess-3 adds $3$ to the BCD digit: $5 + 3 = 8 = 1000_2$. Step 5 verification passes for this row.</p>",
  "answerText": "(B) All OK! $5 + 3 = 8 = 1000_2$",
  "conceptIds": [
   "v7-sec-5"
  ]
 },
 {
  "id": "c_v7_6a",
  "topicId": "v7",
  "topicTitle": "Combinational Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch07",
  "topic": "Iterative bit-slice design",
  "difficulty": "Medium",
  "question": "Why do we design an $N$-bit combinational circuit iteratively (copying a 1-bit cell $N$ times) instead of building one giant $2N$-input truth table?",
  "choices": [
   "A 32-bit adder truth table would have $2^{64}$ rows, whereas iterative design designs one small slice once",
   "Because $N$-bit circuits cannot be expressed in SOP form",
   "Because iterative circuits always have zero propagation delay",
   "Because K-maps do not work above 2 variables"
  ],
  "correct_answer": "A",
  "solution": "<p>For $N=16$ or $32$ bits, direct truth-table/K-map synthesis explodes exponentially ($2^{2N}$ rows). Designing one reusable bit-slice scales linearly to any $N$.</p>",
  "promptHtml": "Why do we design an $N$-bit combinational circuit iteratively (copying a 1-bit cell $N$ times) instead of building one giant $2N$-input truth table?",
  "solutionHtml": "<p>For $N=16$ or $32$ bits, direct truth-table/K-map synthesis explodes exponentially ($2^{2N}$ rows). Designing one reusable bit-slice scales linearly to any $N$.</p>",
  "answerText": "(A) A 32-bit adder truth table would have $2^{64}$ rows, whereas iterative design designs one small slice once",
  "conceptIds": [
   "v7-sec-6"
  ]
 },
 {
  "id": "c_v7_6b",
  "topicId": "v7",
  "topicTitle": "Combinational Design Procedure",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch07",
  "topic": "Ripple vs parallel signals",
  "difficulty": "Easy",
  "question": "In an iterative bit-slice chain (like ripple comparison or ripple addition), which signal passes from slice $i$ to slice $i+1$ (or $i-1$)?",
  "choices": [
   "A tri-state bus shared by all slices",
   "A master clock wire toggling all slices simultaneously",
   "Only power and ground",
   "An inter-cell state/carry/flag wire carrying summary info from prior slices"
  ],
  "correct_answer": "D",
  "solution": "<p>Each iterative cell receives local operand bit(s) plus a boundary flag/carry wire from the neighboring slice and outputs the updated flag to the next slice.</p>",
  "promptHtml": "In an iterative bit-slice chain (like ripple comparison or ripple addition), which signal passes from slice $i$ to slice $i+1$ (or $i-1$)?",
  "solutionHtml": "<p>Each iterative cell receives local operand bit(s) plus a boundary flag/carry wire from the neighboring slice and outputs the updated flag to the next slice.</p>",
  "answerText": "(D) An inter-cell state/carry/flag wire carrying summary info from prior slices",
  "conceptIds": [
   "v7-sec-6"
  ]
 },
 {
  "id": "t261_m2_v8_3a",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "3(a)",
  "questionNumber": "Q3(a)",
  "section": "Ch08",
  "topic": "Ripple-carry delay",
  "difficulty": "Hard",
  "question": "<p>Each bit slice of an adder has pre-logic NOT (1 ns), MUX (5 ns), AND (2 ns), the full adder's XOR1 (5 ns), carry gates AND2 (2 ns) and OR (2 ns), and sum gate XOR2 (5 ns), as in the figure. What is the worst-case delay of an <strong>8-bit</strong> adder built from these slices?</p><img src=\"figures/qbank/qbank_rca_slice.png\" width=\"900\" height=\"360\" alt=\"Bit slice with pre-adder logic, carry gates and sum gate\" style=\"max-width:100%;height:auto\">",
  "choices": [
   "176 ns",
   "46 ns",
   "66 ns",
   "40 ns"
  ],
  "correct_answer": "B",
  "solution": "<p>First slice to its carry: $1 + 5 + 2 + 5 + 2 + 2 = 17$ ns. Six middle slices add 4 ns each (pre-logic already done in parallel). The last sum adds 5 ns: $17 + 24 + 5 = 46$ ns. (Official key.)</p>",
  "promptHtml": "<p>Each bit slice of an adder has pre-logic NOT (1 ns), MUX (5 ns), AND (2 ns), the full adder's XOR1 (5 ns), carry gates AND2 (2 ns) and OR (2 ns), and sum gate XOR2 (5 ns), as in the figure. What is the worst-case delay of an <strong>8-bit</strong> adder built from these slices?</p><img src=\"figures/qbank/qbank_rca_slice.png\" width=\"900\" height=\"360\" alt=\"Bit slice with pre-adder logic, carry gates and sum gate\" style=\"max-width:100%;height:auto\">",
  "solutionHtml": "<p>First slice to its carry: $1 + 5 + 2 + 5 + 2 + 2 = 17$ ns. Six middle slices add 4 ns each (pre-logic already done in parallel). The last sum adds 5 ns: $17 + 24 + 5 = 46$ ns. (Official key.)</p>",
  "answerText": "(B) 46 ns",
  "conceptIds": [
   "v8-sec-2"
  ]
 },
 {
  "id": "t261_m2_v8_3a3bit",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "3(a)-3bit",
  "questionNumber": "Q3(a)-3bit",
  "section": "Ch08",
  "topic": "Ripple-carry delay",
  "difficulty": "Medium",
  "question": "Using the same bit slice as above, what is the worst-case delay of a <strong>3-bit</strong> adder?",
  "choices": [
   "66 ns",
   "22 ns",
   "26 ns",
   "30 ns"
  ],
  "correct_answer": "C",
  "solution": "<p>$17 + 4 + 5 = 26$ ns. Multiplying the 22 ns slice delay by 3 assumes no parallelism and is wrong. (Official key.)</p>",
  "promptHtml": "Using the same bit slice as above, what is the worst-case delay of a <strong>3-bit</strong> adder?",
  "solutionHtml": "<p>$17 + 4 + 5 = 26$ ns. Multiplying the 22 ns slice delay by 3 assumes no parallelism and is wrong. (Official key.)</p>",
  "answerText": "(C) 26 ns",
  "conceptIds": [
   "v8-sec-2"
  ]
 },
 {
  "id": "t261_m2_v8_3b",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "3(b)",
  "questionNumber": "Q3(b)",
  "section": "Ch08",
  "topic": "Design by contraction",
  "difficulty": "Hard",
  "question": "A and B are 3-bit 2's complement numbers. Which is the minimum design for $Y = A - 4B - 1$?",
  "choices": [
   "Two 6-bit adders: A + 4B', then + 3",
   "5-bit adder computing A - 4B, then a decrementer",
   "One 6-bit addition $A + (4B)'$ with $C_{in} = 0$ (1 HA + 5 FAs) and inverters on B",
   "An 8-bit adder-subtractor"
  ],
  "correct_answer": "C",
  "solution": "<p>Range $-17$ to $+18$ needs 6 bits. $A - 4B - 1 = A + (4B)'$, where $(4B)' = B_2'B_2'B_1'B_0'11$: one adder is enough. (Official key.)</p>",
  "promptHtml": "A and B are 3-bit 2's complement numbers. Which is the minimum design for $Y = A - 4B - 1$?",
  "solutionHtml": "<p>Range $-17$ to $+18$ needs 6 bits. $A - 4B - 1 = A + (4B)'$, where $(4B)' = B_2'B_2'B_1'B_0'11$: one adder is enough. (Official key.)</p>",
  "answerText": "(C) One 6-bit addition $A + (4B)'$ with $C_{in} = 0$ (1 HA + 5 FAs) and inverters on B",
  "conceptIds": [
   "v8-sec-6"
  ]
 },
 {
  "id": "t261_m2_v8_6",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch08",
  "topic": "Signed/unsigned comparison",
  "difficulty": "Hard",
  "question": "In the universal max-min circuit, A and B are extended to 9 bits ($A_8 = A_7 \\cdot type$) and $S = A_{ext} - B_{ext}$ is computed. What does $S_8 = 1$ mean?",
  "choices": [
   "Overflow occurred",
   "$A > B$",
   "$A = B$",
   "$A < B$ (in both signed and unsigned mode)"
  ],
  "correct_answer": "D",
  "solution": "<p>The 9-bit difference cannot overflow, so its sign bit is 1 exactly when $A < B$. Two MUXes on the original A, B then select max and min. (Official key.)</p>",
  "promptHtml": "In the universal max-min circuit, A and B are extended to 9 bits ($A_8 = A_7 \\cdot type$) and $S = A_{ext} - B_{ext}$ is computed. What does $S_8 = 1$ mean?",
  "solutionHtml": "<p>The 9-bit difference cannot overflow, so its sign bit is 1 exactly when $A < B$. Two MUXes on the original A, B then select max and min. (Official key.)</p>",
  "answerText": "(D) $A < B$ (in both signed and unsigned mode)",
  "conceptIds": [
   "v8-sec-3"
  ]
 },
 {
  "id": "t261_m2_v8_2di",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "2(d)(i)",
  "questionNumber": "Q2(d)(i)",
  "section": "Ch08",
  "topic": "Bits for a signed range",
  "difficulty": "Medium",
  "question": "A signed output Z takes values between $-2$ and $+4$. How many bits does Z need in 2's complement?",
  "choices": [
   "3",
   "4",
   "5",
   "6"
  ],
  "correct_answer": "B",
  "solution": "<p>3 bits hold $-4..+3$ (no room for $+4$); 4 bits hold $-8..+7$. (Official key.)</p>",
  "promptHtml": "A signed output Z takes values between $-2$ and $+4$. How many bits does Z need in 2's complement?",
  "solutionHtml": "<p>3 bits hold $-4..+3$ (no room for $+4$); 4 bits hold $-8..+7$. (Official key.)</p>",
  "answerText": "(B) 4",
  "conceptIds": [
   "v8-sec-4"
  ]
 },
 {
  "id": "prac_v8_1",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch08",
  "topic": "2's complement",
  "difficulty": "Easy",
  "question": "What is $-13$ in 8-bit 2's complement?",
  "choices": [
   "10001101",
   "11110010",
   "11110011",
   "00001101"
  ],
  "correct_answer": "C",
  "solution": "<p>$+13 = 00001101$, flip to 11110010, add 1: 11110011.</p>",
  "promptHtml": "What is $-13$ in 8-bit 2's complement?",
  "solutionHtml": "<p>$+13 = 00001101$, flip to 11110010, add 1: 11110011.</p>",
  "answerText": "(C) 11110011",
  "conceptIds": [
   "v8-sec-4"
  ]
 },
 {
  "id": "prac_v8_2",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch08",
  "topic": "Overflow",
  "difficulty": "Medium",
  "question": "4-bit 2's complement: $0110 + 0101$. What is the result and is there overflow?",
  "choices": [
   "1011, overflow",
   "1011, no overflow",
   "0011, overflow",
   "1111, no overflow"
  ],
  "correct_answer": "A",
  "solution": "<p>$6 + 5 = 11$ does not fit in $-8..+7$. Carries $C_3 = 1$, $C_4 = 0$, so $V = C_4 \\oplus C_3 = 1$.</p>",
  "promptHtml": "4-bit 2's complement: $0110 + 0101$. What is the result and is there overflow?",
  "solutionHtml": "<p>$6 + 5 = 11$ does not fit in $-8..+7$. Carries $C_3 = 1$, $C_4 = 0$, so $V = C_4 \\oplus C_3 = 1$.</p>",
  "answerText": "(A) 1011, overflow",
  "conceptIds": [
   "v8-sec-5"
  ]
 },
 {
  "id": "prac_v8_3",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch08",
  "topic": "Signed range",
  "difficulty": "Easy",
  "question": "What is the range of a 6-bit 2's complement number?",
  "choices": [
   "$-31$ to $+31$",
   "$0$ to $63$",
   "$-64$ to $+63$",
   "$-32$ to $+31$"
  ],
  "correct_answer": "D",
  "solution": "<p>$-2^5$ to $2^5 - 1$.</p>",
  "promptHtml": "What is the range of a 6-bit 2's complement number?",
  "solutionHtml": "<p>$-2^5$ to $2^5 - 1$.</p>",
  "answerText": "(D) $-32$ to $+31$",
  "conceptIds": [
   "v8-sec-4"
  ]
 },
 {
  "id": "prac_v8_4",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits, Signed Numbers & Delay",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch08",
  "topic": "Carry lookahead",
  "difficulty": "Medium",
  "question": "With $G_i = A_iB_i$ and $P_i = A_i \\oplus B_i$, which is $C_2$?",
  "choices": [
   "$G_1 + P_1 G_0 + P_1 P_0 C_0$",
   "$G_1 G_0 + P_1 C_0$",
   "$P_1 + G_1 G_0$",
   "$G_1 + G_0 + C_0$"
  ],
  "correct_answer": "A",
  "solution": "<p>Expand $C_2 = G_1 + P_1 C_1$ with $C_1 = G_0 + P_0 C_0$.</p>",
  "promptHtml": "With $G_i = A_iB_i$ and $P_i = A_i \\oplus B_i$, which is $C_2$?",
  "solutionHtml": "<p>Expand $C_2 = G_1 + P_1 C_1$ with $C_1 = G_0 + P_0 C_0$.</p>",
  "answerText": "(A) $G_1 + P_1 G_0 + P_1 P_0 C_0$",
  "conceptIds": [
   "v8-sec-7"
  ]
 },
 {
  "id": "c_v8_1a",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits & Signed Numbers",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch08",
  "topic": "Half Adder vs Full Adder",
  "difficulty": "Easy",
  "question": "A Full Adder adds three bits $A, B, C_{in}$. How many Half Adders and what extra gate are needed to build one Full Adder?",
  "choices": [
   "$3$ Half Adders and $1$ XOR gate",
   "$2$ Half Adders and $1$ AND gate",
   "$2$ Half Adders and $1$ OR gate",
   "$1$ Half Adder and $1$ OR gate"
  ],
  "correct_answer": "C",
  "solution": "<p>The first HA gives $S_1 = A \\oplus B, C_1 = AB$; the second adds $S_1$ and $C_{in}$ to give $S = A \\oplus B \\oplus C_{in}$ and $C_2 = (A \\oplus B)C_{in}$; one OR combines $C_{out} = C_1 + C_2$.</p>",
  "promptHtml": "A Full Adder adds three bits $A, B, C_{in}$. How many Half Adders and what extra gate are needed to build one Full Adder?",
  "solutionHtml": "<p>The first HA gives $S_1 = A \\oplus B, C_1 = AB$; the second adds $S_1$ and $C_{in}$ to give $S = A \\oplus B \\oplus C_{in}$ and $C_2 = (A \\oplus B)C_{in}$; one OR combines $C_{out} = C_1 + C_2$.</p>",
  "answerText": "(C) $2$ Half Adders and $1$ OR gate",
  "conceptIds": [
   "v8-sec-1"
  ]
 },
 {
  "id": "c_v8_1b",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits & Signed Numbers",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch08",
  "topic": "Full Adder outputs",
  "difficulty": "Easy",
  "question": "If Full Adder inputs are $A = 1, B = 0, C_{in} = 1$, what are $(C_{out}, S)$?",
  "choices": [
   "$C_{out} = 0, S = 1$",
   "$C_{out} = 1, S = 0$",
   "$C_{out} = 1, S = 1$",
   "$C_{out} = 0, S = 0$"
  ],
  "correct_answer": "B",
  "solution": "<p>Sum is $1 + 0 + 1 = 2_{10} = 10_2$, so carry-out $C_{out} = 1$ and sum bit $S = 0$.</p>",
  "promptHtml": "If Full Adder inputs are $A = 1, B = 0, C_{in} = 1$, what are $(C_{out}, S)$?",
  "solutionHtml": "<p>Sum is $1 + 0 + 1 = 2_{10} = 10_2$, so carry-out $C_{out} = 1$ and sum bit $S = 0$.</p>",
  "answerText": "(B) $C_{out} = 1, S = 0$",
  "conceptIds": [
   "v8-sec-1"
  ]
 },
 {
  "id": "c_v8_3a",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits & Signed Numbers",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch08",
  "topic": "4-bit magnitude comparator",
  "difficulty": "Easy",
  "question": "When comparing $A = 1011_2$ and $B = 1001_2$ starting from the MSB ($i = 3$), which bit position first decides that $A > B$?",
  "choices": [
   "Bit $i = 1$ ($A_1 = 1, B_1 = 0$)",
   "Bit $i = 3$ ($A_3 = 1, B_3 = 1$)",
   "Bit $i = 0$ ($A_0 = 1, B_0 = 1$)",
   "All 4 bits must tie before deciding"
  ],
  "correct_answer": "A",
  "solution": "<p>Bits $3$ and $2$ match ($1=1, 0=0$). At bit $i = 1$, $A_1 = 1$ and $B_1 = 0$, so $A_1B_1' = 1$ immediately flags $A > B$.</p>",
  "promptHtml": "When comparing $A = 1011_2$ and $B = 1001_2$ starting from the MSB ($i = 3$), which bit position first decides that $A > B$?",
  "solutionHtml": "<p>Bits $3$ and $2$ match ($1=1, 0=0$). At bit $i = 1$, $A_1 = 1$ and $B_1 = 0$, so $A_1B_1' = 1$ immediately flags $A > B$.</p>",
  "answerText": "(A) Bit $i = 1$ ($A_1 = 1, B_1 = 0$)",
  "conceptIds": [
   "v8-sec-3"
  ]
 },
 {
  "id": "c_v8_5a",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits & Signed Numbers",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "13",
  "questionNumber": "Q13",
  "section": "Ch08",
  "topic": "2's complement adder-subtractor",
  "difficulty": "Easy",
  "question": "In a 4-bit combined adder-subtractor using XOR gates on input $B$ and control signal $M$, what values do the XOR gates and $C_0$ receive to compute $A - B$?",
  "choices": [
   "$M = 0$, inverting $B$ and setting $C_0 = 0$",
   "$M = 0$, keeping $B$ unchanged and setting $C_0 = 1$",
   "$M = 1$, inverting $A$ via XOR and setting $C_0 = 0$",
   "$M = 1$, inverting $B$ via XOR and setting $C_0 = 1$"
  ],
  "correct_answer": "D",
  "solution": "<p>Setting $M = 1$ makes $B_i \\oplus 1 = B_i'$ (1's complement) and feeds $C_0 = 1$, computing $A + B' + 1 = A - B$.</p>",
  "promptHtml": "In a 4-bit combined adder-subtractor using XOR gates on input $B$ and control signal $M$, what values do the XOR gates and $C_0$ receive to compute $A - B$?",
  "solutionHtml": "<p>Setting $M = 1$ makes $B_i \\oplus 1 = B_i'$ (1's complement) and feeds $C_0 = 1$, computing $A + B' + 1 = A - B$.</p>",
  "answerText": "(D) $M = 1$, inverting $B$ via XOR and setting $C_0 = 1$",
  "conceptIds": [
   "v8-sec-5"
  ]
 },
 {
  "id": "c_v8_6a",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits & Signed Numbers",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "14",
  "questionNumber": "Q14",
  "section": "Ch08",
  "topic": "Design by contraction",
  "difficulty": "Medium",
  "question": "Using design by contraction on a 4-bit adder to compute the constant increment $Y = A + 1$ ($C_0 = 1$, $B = 0000$), what does Full Adder slice $i$ with $B_i = 0$ simplify to?",
  "choices": [
   "An XNOR gate only",
   "A 2-input OR gate",
   "A Half Adder adding $A_i$ and carry $C_i$",
   "A Full Subtractor"
  ],
  "correct_answer": "C",
  "solution": "<p>For $B_i = 0$, $S_i = A_i \\oplus 0 \\oplus C_i = A_i \\oplus C_i$ and $C_{i+1} = A_i \\cdot 0 + C_i(A_i \\oplus 0) = A_i C_i$, which are exact Half Adder equations!</p>",
  "promptHtml": "Using design by contraction on a 4-bit adder to compute the constant increment $Y = A + 1$ ($C_0 = 1$, $B = 0000$), what does Full Adder slice $i$ with $B_i = 0$ simplify to?",
  "solutionHtml": "<p>For $B_i = 0$, $S_i = A_i \\oplus 0 \\oplus C_i = A_i \\oplus C_i$ and $C_{i+1} = A_i \\cdot 0 + C_i(A_i \\oplus 0) = A_i C_i$, which are exact Half Adder equations!</p>",
  "answerText": "(C) A Half Adder adding $A_i$ and carry $C_i$",
  "conceptIds": [
   "v8-sec-6"
  ]
 },
 {
  "id": "c_v8_7a",
  "topicId": "v8",
  "topicTitle": "Arithmetic Circuits & Signed Numbers",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "15",
  "questionNumber": "Q15",
  "section": "Ch08",
  "topic": "BCD adder correction",
  "difficulty": "Medium",
  "question": "In a single-digit BCD adder adding two BCD digits plus $C_{in}$, when is the binary correction $+6$ ($0110_2$) added to the 4-bit sum $Z_3Z_2Z_1Z_0$?",
  "choices": [
   "Only when $Z_3 = 1$",
   "When $C_{out} = 1$, OR $Z_3Z_2 = 1$, OR $Z_3Z_1 = 1$ (raw sum $> 9$)",
   "Whenever $Z_0 = 0$",
   "Only when both BCD inputs equal $9$"
  ],
  "correct_answer": "B",
  "solution": "<p>A valid BCD sum lies in $0..9$. Sums $10..15$ trigger $Z_3Z_2 + Z_3Z_1 = 1$, and sums $16..19$ raise the 4-bit adder's carry-out $K = 1$; condition $C = K + Z_3Z_2 + Z_3Z_1$ adds $6$ to skip the 6 invalid states.</p>",
  "promptHtml": "In a single-digit BCD adder adding two BCD digits plus $C_{in}$, when is the binary correction $+6$ ($0110_2$) added to the 4-bit sum $Z_3Z_2Z_1Z_0$?",
  "solutionHtml": "<p>A valid BCD sum lies in $0..9$. Sums $10..15$ trigger $Z_3Z_2 + Z_3Z_1 = 1$, and sums $16..19$ raise the 4-bit adder's carry-out $K = 1$; condition $C = K + Z_3Z_2 + Z_3Z_1$ adds $6$ to skip the 6 invalid states.</p>",
  "answerText": "(B) When $C_{out} = 1$, OR $Z_3Z_2 = 1$, OR $Z_3Z_1 = 1$ (raw sum $> 9$)",
  "conceptIds": [
   "v8-sec-7"
  ]
 },
 {
  "id": "t261_m2_v9_4a",
  "topicId": "v9",
  "topicTitle": "MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "4(a)",
  "questionNumber": "Q4(a)",
  "section": "Ch09",
  "topic": "Decoder trees",
  "difficulty": "Medium",
  "question": "What is the minimum number of 2-to-4 decoders (with enable) needed to build a 3-to-8 decoder with enable?",
  "choices": [
   "2",
   "3",
   "4",
   "5"
  ],
  "correct_answer": "B",
  "solution": "<p>Two output decoders (d0..d3 and d4..d7) plus one selector decoder driven by $a_2$ and the external EN. (Official key.)</p>",
  "promptHtml": "What is the minimum number of 2-to-4 decoders (with enable) needed to build a 3-to-8 decoder with enable?",
  "solutionHtml": "<p>Two output decoders (d0..d3 and d4..d7) plus one selector decoder driven by $a_2$ and the external EN. (Official key.)</p>",
  "answerText": "(B) 3",
  "conceptIds": [
   "v9-sec-2"
  ]
 },
 {
  "id": "t261_m2_v9_4b",
  "topicId": "v9",
  "topicTitle": "MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "4(b)",
  "questionNumber": "Q4(b)",
  "section": "Ch09",
  "topic": "Decoder function",
  "difficulty": "Medium",
  "question": "With an active-high 3-to-8 decoder, $f(w,x,y)$ is 0 only for minterms 0, 1, 3. What is the minimum gate for f?",
  "choices": [
   "5-input OR on outputs 2, 4, 5, 6, 7",
   "3-input NOR on outputs 0, 1, 3",
   "3-input AND on outputs 0, 1, 3",
   "5-input NAND on outputs 2, 4, 5, 6, 7"
  ],
  "correct_answer": "B",
  "solution": "<p>f has 5 ones but only 3 zeros, so NOR the zero outputs: $f = (d_0 + d_1 + d_3)'$. (Official key.)</p>",
  "promptHtml": "With an active-high 3-to-8 decoder, $f(w,x,y)$ is 0 only for minterms 0, 1, 3. What is the minimum gate for f?",
  "solutionHtml": "<p>f has 5 ones but only 3 zeros, so NOR the zero outputs: $f = (d_0 + d_1 + d_3)'$. (Official key.)</p>",
  "answerText": "(B) 3-input NOR on outputs 0, 1, 3",
  "conceptIds": [
   "v9-sec-3",
   "v9-sec-7"
  ]
 },
 {
  "id": "t261_m2_v9_5a",
  "topicId": "v9",
  "topicTitle": "MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX",
  "source": "T261 Exam 2",
  "term": "T261",
  "number": "5(a)",
  "questionNumber": "Q5(a)",
  "section": "Ch09",
  "topic": "MUX implementation",
  "difficulty": "Medium",
  "question": "<p>$F(A,B,C) = \\sum m(0,5,6,7)$ is built with the 4-to-1 MUX shown ($S_1 = A$, $S_0 = B$). What are $D_0, D_1, D_2, D_3$?</p><img src=\"figures/qbank/qbank_mux.png\" width=\"640\" height=\"380\" alt=\"4-to-1 multiplexer with A and B on the select inputs\" style=\"max-width:100%;height:auto\">",
  "choices": [
   "$C', C, 0, C$",
   "$C, 0, C', 1$",
   "$C', 0, C, 1$",
   "$1, 0, C, C'$"
  ],
  "correct_answer": "C",
  "solution": "<p>Pair rows on AB: (0,1) = 1,0 gives $C'$; (2,3) = 0,0 gives 0; (4,5) = 0,1 gives $C$; (6,7) = 1,1 gives 1. (Official key.)</p>",
  "promptHtml": "<p>$F(A,B,C) = \\sum m(0,5,6,7)$ is built with the 4-to-1 MUX shown ($S_1 = A$, $S_0 = B$). What are $D_0, D_1, D_2, D_3$?</p><img src=\"figures/qbank/qbank_mux.png\" width=\"640\" height=\"380\" alt=\"4-to-1 multiplexer with A and B on the select inputs\" style=\"max-width:100%;height:auto\">",
  "solutionHtml": "<p>Pair rows on AB: (0,1) = 1,0 gives $C'$; (2,3) = 0,0 gives 0; (4,5) = 0,1 gives $C$; (6,7) = 1,1 gives 1. (Official key.)</p>",
  "answerText": "(C) $C', 0, C, 1$",
  "conceptIds": [
   "v9-sec-6",
   "v9-sec-7"
  ]
 },
 {
  "id": "prac_v9_1",
  "topicId": "v9",
  "topicTitle": "MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch09",
  "topic": "Priority encoder",
  "difficulty": "Easy",
  "question": "A 4-input priority encoder ($D_3$ highest) receives $D_3D_2D_1D_0 = 0110$. Output?",
  "choices": [
   "$y_1y_0 = 01$, V = 1",
   "$y_1y_0 = 11$, V = 1",
   "$y_1y_0 = 00$, V = 0",
   "$y_1y_0 = 10$, V = 1"
  ],
  "correct_answer": "D",
  "solution": "<p>The highest active input is $D_2$, code 10, and V = 1.</p>",
  "promptHtml": "A 4-input priority encoder ($D_3$ highest) receives $D_3D_2D_1D_0 = 0110$. Output?",
  "solutionHtml": "<p>The highest active input is $D_2$, code 10, and V = 1.</p>",
  "answerText": "(D) $y_1y_0 = 10$, V = 1",
  "conceptIds": [
   "v9-sec-4"
  ]
 },
 {
  "id": "prac_v9_2",
  "topicId": "v9",
  "topicTitle": "MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch09",
  "topic": "Active-low decoder",
  "difficulty": "Medium",
  "question": "A 3-to-8 decoder has active-LOW outputs. Which single gate implements $F = \\sum m(1,4,6)$?",
  "choices": [
   "3-input OR on outputs 1, 4, 6",
   "3-input NAND on outputs 1, 4, 6",
   "5-input AND on the other outputs",
   "3-input NOR on outputs 1, 4, 6"
  ],
  "correct_answer": "B",
  "solution": "<p>Each output is $m_i'$, and $m_1 + m_4 + m_6 = (m_1' m_4' m_6')'$: a NAND.</p>",
  "promptHtml": "A 3-to-8 decoder has active-LOW outputs. Which single gate implements $F = \\sum m(1,4,6)$?",
  "solutionHtml": "<p>Each output is $m_i'$, and $m_1 + m_4 + m_6 = (m_1' m_4' m_6')'$: a NAND.</p>",
  "answerText": "(B) 3-input NAND on outputs 1, 4, 6",
  "conceptIds": [
   "v9-sec-3"
  ]
 },
 {
  "id": "prac_v9_3",
  "topicId": "v9",
  "topicTitle": "MSI Functional Blocks — Decoders, Encoders, MUX/DEMUX",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch09",
  "topic": "MUX trees",
  "difficulty": "Easy",
  "question": "How many 2-to-1 MUXes are needed to build an 8-to-1 MUX?",
  "choices": [
   "4",
   "8",
   "7",
   "3"
  ],
  "correct_answer": "C",
  "solution": "<p>A binary tree with 8 leaves has $8 - 1 = 7$ two-input nodes.</p>",
  "promptHtml": "How many 2-to-1 MUXes are needed to build an 8-to-1 MUX?",
  "solutionHtml": "<p>A binary tree with 8 leaves has $8 - 1 = 7$ two-input nodes.</p>",
  "answerText": "(C) 7",
  "conceptIds": [
   "v9-sec-5"
  ]
 },
 {
  "id": "c_v9_1a",
  "topicId": "v9",
  "topicTitle": "MSI Building Blocks",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch09",
  "topic": "Decoder basics",
  "difficulty": "Easy",
  "question": "A 4-to-16 binary decoder with active-HIGH outputs and Enable $EN = 1$ receives input $A_3A_2A_1A_0 = 1010_2$. Which output pin is $1$?",
  "choices": [
   "Only $D_{10} = 1$; all other $15$ outputs are $0$",
   "All outputs except $D_{10}$ are $1$",
   "$D_5 = 1$ and $D_{10} = 1$",
   "$D_4 = 1$ only"
  ],
  "correct_answer": "A",
  "solution": "<p>$1010_2 = 8 + 2 = 10$, so an active-high decoder asserts its $10$-th minterm output $D_{10} = 1$ and keeps every other output $0$.</p>",
  "promptHtml": "A 4-to-16 binary decoder with active-HIGH outputs and Enable $EN = 1$ receives input $A_3A_2A_1A_0 = 1010_2$. Which output pin is $1$?",
  "solutionHtml": "<p>$1010_2 = 8 + 2 = 10$, so an active-high decoder asserts its $10$-th minterm output $D_{10} = 1$ and keeps every other output $0$.</p>",
  "answerText": "(A) Only $D_{10} = 1$; all other $15$ outputs are $0$",
  "conceptIds": [
   "v9-sec-1"
  ]
 },
 {
  "id": "c_v9_1b",
  "topicId": "v9",
  "topicTitle": "MSI Building Blocks",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch09",
  "topic": "Active-low decoder with enable",
  "difficulty": "Easy",
  "question": "An active-LOW 2-to-4 decoder has active-LOW enable $\\overline{EN} = 1$ (disabled) and inputs $A_1A_0 = 10$. What are its 4 outputs $Y_3Y_2Y_1Y_0$?",
  "choices": [
   "$0100$",
   "$0000$",
   "$1011$",
   "$1111$"
  ],
  "correct_answer": "D",
  "solution": "<p>Because the enable pin is active-LOW, setting $\\overline{EN} = 1$ disables the chip, forcing all active-LOW outputs to their inactive HIGH state ($1111$).</p>",
  "promptHtml": "An active-LOW 2-to-4 decoder has active-LOW enable $\\overline{EN} = 1$ (disabled) and inputs $A_1A_0 = 10$. What are its 4 outputs $Y_3Y_2Y_1Y_0$?",
  "solutionHtml": "<p>Because the enable pin is active-LOW, setting $\\overline{EN} = 1$ disables the chip, forcing all active-LOW outputs to their inactive HIGH state ($1111$).</p>",
  "answerText": "(D) $1111$",
  "conceptIds": [
   "v9-sec-1"
  ]
 },
 {
  "id": "c_v9_2a",
  "topicId": "v9",
  "topicTitle": "MSI Building Blocks",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch09",
  "topic": "Decoder tree enable wiring",
  "difficulty": "Medium",
  "question": "You build a 4-to-16 decoder using two 3-to-8 decoders with active-HIGH enables $E$, inputs $(w,x,y,z)$. How is MSB $w$ connected?",
  "choices": [
   "$z$ drives the enables while $w,x,y$ feed both decoders",
   "$w$ feeds all $3$ address pins of both decoders",
   "$w'$ enables the lower $0..7$ decoder; $w$ enables the upper $8..15$ decoder; $x,y,z$ feed both",
   "A third decoder is always required for $w$"
  ],
  "correct_answer": "C",
  "solution": "<p>When $w = 0$, $w' = 1$ enables minterms $0..7$ indexed by $(x,y,z)$; when $w = 1$, $w = 1$ enables minterms $8..15$ indexed by $(x,y,z)$.</p>",
  "promptHtml": "You build a 4-to-16 decoder using two 3-to-8 decoders with active-HIGH enables $E$, inputs $(w,x,y,z)$. How is MSB $w$ connected?",
  "solutionHtml": "<p>When $w = 0$, $w' = 1$ enables minterms $0..7$ indexed by $(x,y,z)$; when $w = 1$, $w = 1$ enables minterms $8..15$ indexed by $(x,y,z)$.</p>",
  "answerText": "(C) $w'$ enables the lower $0..7$ decoder; $w$ enables the upper $8..15$ decoder; $x,y,z$ feed both",
  "conceptIds": [
   "v9-sec-2"
  ]
 },
 {
  "id": "c_v9_4a",
  "topicId": "v9",
  "topicTitle": "MSI Building Blocks",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch09",
  "topic": "Priority encoder valid bit",
  "difficulty": "Easy",
  "question": "Why does a 4-to-2 priority encoder have a third output $V$ (valid bit)?",
  "choices": [
   "To invert the MSB when all inputs are $1$",
   "To distinguish input $0001$ (code $00$, $V=1$) from no active inputs $0000$ (code $XX$, $V=0$)",
   "To double the number of priority levels to $8$",
   "To store the output on a clock edge"
  ],
  "correct_answer": "B",
  "solution": "<p>Both $D_0=1$ and no-input ($0000$) would otherwise output $00$. Output $V = D_3 + D_2 + D_1 + D_0$ equals $1$ only when at least one input is active.</p>",
  "promptHtml": "Why does a 4-to-2 priority encoder have a third output $V$ (valid bit)?",
  "solutionHtml": "<p>Both $D_0=1$ and no-input ($0000$) would otherwise output $00$. Output $V = D_3 + D_2 + D_1 + D_0$ equals $1$ only when at least one input is active.</p>",
  "answerText": "(B) To distinguish input $0001$ (code $00$, $V=1$) from no active inputs $0000$ (code $XX$, $V=0$)",
  "conceptIds": [
   "v9-sec-4"
  ]
 },
 {
  "id": "c_v9_5a",
  "topicId": "v9",
  "topicTitle": "MSI Building Blocks",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch09",
  "topic": "DEMUX vs decoder",
  "difficulty": "Easy",
  "question": "How does a 1-to-4 Demultiplexer (DEMUX) with data input $D$ and select lines $(S_1, S_0)$ relate to a 2-to-4 decoder with Enable $E$?",
  "choices": [
   "They are the exact same circuit: wire $D$ to the decoder's Enable $E$, and $(S_1,S_0)$ to its address inputs",
   "A DEMUX uses 4 OR gates whereas a decoder uses 4 XOR gates",
   "A DEMUX compresses 4 lines to 1 line",
   "They cannot perform each other's roles"
  ],
  "correct_answer": "A",
  "solution": "<p>When $E$ is driven by data bit $D$, the selected decoder line outputs $D$ while all unselected lines stay inactive ($0$), which is the exact 1-to-4 DEMUX function.</p>",
  "promptHtml": "How does a 1-to-4 Demultiplexer (DEMUX) with data input $D$ and select lines $(S_1, S_0)$ relate to a 2-to-4 decoder with Enable $E$?",
  "solutionHtml": "<p>When $E$ is driven by data bit $D$, the selected decoder line outputs $D$ while all unselected lines stay inactive ($0$), which is the exact 1-to-4 DEMUX function.</p>",
  "answerText": "(A) They are the exact same circuit: wire $D$ to the decoder's Enable $E$, and $(S_1,S_0)$ to its address inputs",
  "conceptIds": [
   "v9-sec-5"
  ]
 },
 {
  "id": "c_v9_6a",
  "topicId": "v9",
  "topicTitle": "MSI Building Blocks",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch09",
  "topic": "MUX folding 4-to-1",
  "difficulty": "Medium",
  "question": "Implement $F(A,B,C) = \\sum m(1, 2, 4, 7)$ with a 4-to-1 MUX whose select lines are $S_1 = A, S_0 = B$. What are $(I_0, I_1, I_2, I_3)$ in terms of $C$?",
  "choices": [
   "$(C, C, C', C')$",
   "$(C', C, C, C')$",
   "$(1, 0, C, C')$",
   "$(C, C', C', C)$"
  ],
  "correct_answer": "D",
  "solution": "<p>For $AB=00$ ($m_0,m_1$): $m_1$ is in $F \\implies I_0 = C$. For $AB=01$ ($m_2,m_3$): $m_2$ is in $F \\implies I_1 = C'$. For $AB=10$ ($m_4,m_5$): $m_4$ is in $F \\implies I_2 = C'$. For $AB=11$ ($m_6,m_7$): $m_7$ is in $F \\implies I_3 = C$.</p>",
  "promptHtml": "Implement $F(A,B,C) = \\sum m(1, 2, 4, 7)$ with a 4-to-1 MUX whose select lines are $S_1 = A, S_0 = B$. What are $(I_0, I_1, I_2, I_3)$ in terms of $C$?",
  "solutionHtml": "<p>For $AB=00$ ($m_0,m_1$): $m_1$ is in $F \\implies I_0 = C$. For $AB=01$ ($m_2,m_3$): $m_2$ is in $F \\implies I_1 = C'$. For $AB=10$ ($m_4,m_5$): $m_4$ is in $F \\implies I_2 = C'$. For $AB=11$ ($m_6,m_7$): $m_7$ is in $F \\implies I_3 = C$.</p>",
  "answerText": "(D) $(C, C', C', C)$",
  "conceptIds": [
   "v9-sec-6"
  ]
 },
 {
  "id": "t213_fin_q2",
  "topicId": "v9",
  "topicTitle": "MSI Building Blocks",
  "source": "T213 Final Exam",
  "term": "T213",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch09",
  "topic": "Building 4-to-16 with 2x4 decoders",
  "difficulty": "Medium",
  "question": "How many <strong>2-to-4 decoders (with enable)</strong> minimum are needed to construct a full 4-to-16 decoder tree?",
  "choices": [
   "4 decoders",
   "5 decoders",
   "6 decoders",
   "8 decoders"
  ],
  "correct_answer": "B",
  "solution": "<p>Use $1$ top 2-to-4 decoder (decoding MSBs $AB$) whose 4 active outputs enable $4$ lower 2-to-4 decoders (decoding LSBs $CD$): $1 + 4 = 5$ decoders total.</p>",
  "promptHtml": "How many <strong>2-to-4 decoders (with enable)</strong> minimum are needed to construct a full 4-to-16 decoder tree?",
  "solutionHtml": "<p>Use $1$ top 2-to-4 decoder (decoding MSBs $AB$) whose 4 active outputs enable $4$ lower 2-to-4 decoders (decoding LSBs $CD$): $1 + 4 = 5$ decoders total.</p>",
  "answerText": "(B) 5 decoders",
  "conceptIds": [
   "v9-sec-2"
  ]
 },
 {
  "id": "t213_fin_q3",
  "topicId": "v9",
  "topicTitle": "MSI Building Blocks",
  "source": "T213 Final Exam",
  "term": "T213",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch09",
  "topic": "4x1 MUX realization",
  "difficulty": "Medium",
  "question": "Implement $F(A,B,C) = ABC + A'B' + A'C'$ using a single 4-to-1 MUX with select lines $(S_1, S_0) = (A, B)$ and at most an inverter. What are data inputs $(I_0, I_1, I_2, I_3)$?",
  "choices": [
   "$(1, C', 0, C)$",
   "$(C', 1, 0, C)$",
   "$(1, C, C', 0)$",
   "$(0, C', 1, C)$"
  ],
  "correct_answer": "A",
  "solution": "<p>Break by $AB$: when $AB=00$, $A'B'=1 \\implies I_0=1$. When $AB=01$, $A'C'=C' \\implies I_1=C'$. When $AB=10$, all terms $0 \\implies I_2=0$. When $AB=11$, $ABC=C \\implies I_3=C$. Thus $(1, C', 0, C)$.</p>",
  "promptHtml": "Implement $F(A,B,C) = ABC + A'B' + A'C'$ using a single 4-to-1 MUX with select lines $(S_1, S_0) = (A, B)$ and at most an inverter. What are data inputs $(I_0, I_1, I_2, I_3)$?",
  "solutionHtml": "<p>Break by $AB$: when $AB=00$, $A'B'=1 \\implies I_0=1$. When $AB=01$, $A'C'=C' \\implies I_1=C'$. When $AB=10$, all terms $0 \\implies I_2=0$. When $AB=11$, $ABC=C \\implies I_3=C$. Thus $(1, C', 0, C)$.</p>",
  "answerText": "(A) $(1, C', 0, C)$",
  "conceptIds": [
   "v9-sec-6"
  ]
 },
 {
  "id": "prac_v10_1",
  "topicId": "v10",
  "topicTitle": "Verilog Part 2 — Behavioral Combinational Modeling",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch10",
  "topic": "Inferred latches",
  "difficulty": "Medium",
  "question": "Which combinational block infers a latch?",
  "choices": [
   "<code>always @(*) y = a &amp; b;</code>",
   "<code>always @(*) if (s) y = a;</code>",
   "<code>always @(*) if (s) y = a; else y = b;</code>",
   "<code>always @(*) begin y = 0; if (s) y = a; end</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>When s = 0 nothing assigns y, so it must remember its old value: a latch.</p>",
  "promptHtml": "Which combinational block infers a latch?",
  "solutionHtml": "<p>When s = 0 nothing assigns y, so it must remember its old value: a latch.</p>",
  "answerText": "(B) always @(*) if (s) y = a;",
  "conceptIds": [
   "v10-sec-4",
   "v10-sec-6"
  ]
 },
 {
  "id": "prac_v10_2",
  "topicId": "v10",
  "topicTitle": "Verilog Part 2 — Behavioral Combinational Modeling",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch10",
  "topic": "reg vs wire",
  "difficulty": "Easy",
  "question": "A signal is assigned inside <code>always @(*)</code>. How must it be declared?",
  "choices": [
   "reg",
   "wire",
   "input",
   "parameter"
  ],
  "correct_answer": "A",
  "solution": "<p>Procedural assignments need a reg target (it still synthesises to plain logic here).</p>",
  "promptHtml": "A signal is assigned inside <code>always @(*)</code>. How must it be declared?",
  "solutionHtml": "<p>Procedural assignments need a reg target (it still synthesises to plain logic here).</p>",
  "answerText": "(A) reg",
  "conceptIds": [
   "v10-sec-3"
  ]
 },
 {
  "id": "prac_v10_3",
  "topicId": "v10",
  "topicTitle": "Verilog Part 2 — Behavioral Combinational Modeling",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch10",
  "topic": "Concatenation",
  "difficulty": "Easy",
  "question": "Inputs a, b are 4 bits. Which statement keeps the carry of a 4-bit adder?",
  "choices": [
   "<code>assign s = a + b + cin;</code>",
   "<code>assign {cout, s} = a + b + cin;</code>",
   "<code>assign cout = a + b;</code>",
   "<code>assign s = {a, b};</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>A 5-bit target keeps the carry in its MSB.</p>",
  "promptHtml": "Inputs a, b are 4 bits. Which statement keeps the carry of a 4-bit adder?",
  "solutionHtml": "<p>A 5-bit target keeps the carry in its MSB.</p>",
  "answerText": "(B) assign {cout, s} = a + b + cin;",
  "conceptIds": [
   "v10-sec-2"
  ]
 },
 {
  "id": "prac_v10_4",
  "topicId": "v10",
  "topicTitle": "Verilog Part 2 — Behavioral Combinational Modeling",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch10",
  "topic": "Operators",
  "difficulty": "Medium",
  "question": "With a = 4'b1010 and b = 4'b0110, what are <code>a &amp; b</code> and <code>a &amp;&amp; b</code>?",
  "choices": [
   "0010 and 1",
   "1110 and 0",
   "0010 and 0010",
   "1 and 0010"
  ],
  "correct_answer": "A",
  "solution": "<p>Bitwise AND gives 0010; logical AND of two non-zero values gives 1 (one bit).</p>",
  "promptHtml": "With a = 4'b1010 and b = 4'b0110, what are <code>a &amp; b</code> and <code>a &amp;&amp; b</code>?",
  "solutionHtml": "<p>Bitwise AND gives 0010; logical AND of two non-zero values gives 1 (one bit).</p>",
  "answerText": "(A) 0010 and 1",
  "conceptIds": [
   "v10-sec-1"
  ]
 },
 {
  "id": "prac_v10_5",
  "topicId": "v10",
  "topicTitle": "Verilog Part 2 — Behavioral Combinational Modeling",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch10",
  "topic": "if vs case",
  "difficulty": "Easy",
  "question": "An if / else if / else chain synthesises to:",
  "choices": [
   "a single parallel MUX",
   "a priority chain of 2-to-1 MUXes",
   "a latch",
   "a flip-flop"
  ],
  "correct_answer": "B",
  "solution": "<p>The first true condition wins, which is priority logic; <code>case</code> on one selector gives a parallel MUX.</p>",
  "promptHtml": "An if / else if / else chain synthesises to:",
  "solutionHtml": "<p>The first true condition wins, which is priority logic; <code>case</code> on one selector gives a parallel MUX.</p>",
  "answerText": "(B) a priority chain of 2-to-1 MUXes",
  "conceptIds": [
   "v10-sec-4",
   "v10-sec-6"
  ]
 },
 {
  "id": "c_v10_1a",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch10",
  "topic": "Verilog sized literals",
  "difficulty": "Easy",
  "question": "In Verilog, what decimal value does the constant <code>6'h2A</code> represent?",
  "choices": [
   "$34$",
   "$26$",
   "$42$",
   "$10$"
  ],
  "correct_answer": "C",
  "solution": "<p><code>6'h2A</code> is a 6-bit hexadecimal literal: $2 \\times 16 + 10 = 42_{10} = 101010_2$.</p>",
  "promptHtml": "In Verilog, what decimal value does the constant <code>6'h2A</code> represent?",
  "solutionHtml": "<p><code>6'h2A</code> is a 6-bit hexadecimal literal: $2 \\times 16 + 10 = 42_{10} = 101010_2$.</p>",
  "answerText": "(C) $42$",
  "conceptIds": [
   "v10-sec-1"
  ]
 },
 {
  "id": "c_v10_2a",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch10",
  "topic": "Signed vs unsigned Verilog comparison",
  "difficulty": "Medium",
  "question": "Given <code>wire [3:0] a = 4'b1111;</code> and <code>wire [3:0] b = 4'b0001;</code> (unsigned), what is <code>a > b</code>? And what if both are declared <code>signed</code>?",
  "choices": [
   "Unsigned: <code>0</code>; Signed: <code>1</code>",
   "Unsigned: <code>1</code> ($15 > 1$); Signed: <code>0</code> ($-1 > 1$ is false)",
   "Both evaluate to <code>1</code>",
   "Both evaluate to <code>0</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>By default Verilog vectors are unsigned ($4'b1111 = 15 > 1$). With <code>signed</code>, $4'b1111$ is $-1$ in 2's complement, and $-1 > 1$ is <code>0</code>.</p>",
  "promptHtml": "Given <code>wire [3:0] a = 4'b1111;</code> and <code>wire [3:0] b = 4'b0001;</code> (unsigned), what is <code>a > b</code>? And what if both are declared <code>signed</code>?",
  "solutionHtml": "<p>By default Verilog vectors are unsigned ($4'b1111 = 15 > 1$). With <code>signed</code>, $4'b1111$ is $-1$ in 2's complement, and $-1 > 1$ is <code>0</code>.</p>",
  "answerText": "(B) Unsigned: <code>1</code> ($15 > 1$); Signed: <code>0</code> ($-1 > 1$ is false)",
  "conceptIds": [
   "v10-sec-2"
  ]
 },
 {
  "id": "c_v10_3a",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch10",
  "topic": "Sensitivity list bug",
  "difficulty": "Easy",
  "question": "Why is <code>always @(a)</code> dangerous for combinational logic computing <code>y = a & b;</code>?",
  "choices": [
   "Changes to <code>b</code> while <code>a</code> stays constant will NOT re-trigger simulation (<code>y</code> stays stale)",
   "It causes a syntax error in Verilog-2001",
   "It forces <code>y</code> to be declared <code>wire</code>",
   "It automatically converts <code>y</code> into an edge-triggered flip-flop"
  ],
  "correct_answer": "A",
  "solution": "<p>Omitting <code>b</code> from the sensitivity list creates a simulation mismatch against hardware; use <code>always @(*)</code> so every read signal is auto-included.</p>",
  "promptHtml": "Why is <code>always @(a)</code> dangerous for combinational logic computing <code>y = a & b;</code>?",
  "solutionHtml": "<p>Omitting <code>b</code> from the sensitivity list creates a simulation mismatch against hardware; use <code>always @(*)</code> so every read signal is auto-included.</p>",
  "answerText": "(A) Changes to <code>b</code> while <code>a</code> stays constant will NOT re-trigger simulation (<code>y</code> stays stale)",
  "conceptIds": [
   "v10-sec-3"
  ]
 },
 {
  "id": "c_v10_5a",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch10",
  "topic": "casez don't-care bits",
  "difficulty": "Medium",
  "question": "In a Verilog priority encoder using <code>casez (req)</code>, which case item matches any 4-bit <code>req</code> whose MSB <code>req[3]</code> is <code>1</code>?",
  "choices": [
   "<code>4'b?000: y = 2'd3;</code>",
   "<code>4'b1xxx: y = 2'd3;</code> with standard <code>case</code>",
   "<code>4'b0111: y = 2'd3;</code>",
   "<code>4'b1???: y = 2'd3;</code>"
  ],
  "correct_answer": "D",
  "solution": "<p><code>casez</code> treats <code>?</code> (and <code>z</code>) as wildcard don't-care bits during comparison, so <code>4'b1???</code> matches whenever bit 3 is <code>1</code>.</p>",
  "promptHtml": "In a Verilog priority encoder using <code>casez (req)</code>, which case item matches any 4-bit <code>req</code> whose MSB <code>req[3]</code> is <code>1</code>?",
  "solutionHtml": "<p><code>casez</code> treats <code>?</code> (and <code>z</code>) as wildcard don't-care bits during comparison, so <code>4'b1???</code> matches whenever bit 3 is <code>1</code>.</p>",
  "answerText": "(D) <code>4'b1???: y = 2'd3;</code>",
  "conceptIds": [
   "v10-sec-5"
  ]
 },
 {
  "id": "c_v10_5b",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch10",
  "topic": "MUX via case block",
  "difficulty": "Easy",
  "question": "When writing a 4-to-1 MUX inside <code>always @(*) case (sel)</code>, why include <code>default: y = 1'b0;</code>?",
  "choices": [
   "To convert the MUX into a clock-enabled flip-flop",
   "Because <code>case</code> requires at least 5 branches to compile",
   "To prevent an unintentional latch if <code>sel</code> takes <code>x</code>/<code>z</code> or non-covered branches",
   "To make <code>y</code> active-low"
  ],
  "correct_answer": "C",
  "solution": "<p>Covering all branches or adding <code>default:</code> guarantees <code>y</code> is always assigned for every input case, ensuring pure combinational synthesis with no inferred latch.</p>",
  "promptHtml": "When writing a 4-to-1 MUX inside <code>always @(*) case (sel)</code>, why include <code>default: y = 1'b0;</code>?",
  "solutionHtml": "<p>Covering all branches or adding <code>default:</code> guarantees <code>y</code> is always assigned for every input case, ensuring pure combinational synthesis with no inferred latch.</p>",
  "answerText": "(C) To prevent an unintentional latch if <code>sel</code> takes <code>x</code>/<code>z</code> or non-covered branches",
  "conceptIds": [
   "v10-sec-5"
  ]
 },
 {
  "id": "t241_fin_q1c",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "1c",
  "questionNumber": "Q1c",
  "section": "Ch10",
  "topic": "Verilog combinational comparator",
  "difficulty": "Medium",
  "question": "Which Verilog module correctly models a parameterized $n$-bit equality comparator <code>EQComparator #(parameter n=32) (input [n-1:0] A, B, output reg EQ)</code> without latches or syntax errors?",
  "choices": [
   "<code>assign EQ = (A = B);</code>",
   "<code>always @(A, B) if (A == B) EQ = 1;</code>",
   "<code>assign EQ = (A == B);</code> (keeping <code>output reg EQ</code>)",
   "<code>always @(A, B) begin EQ = 0; if (A == B) EQ = 1; end</code>"
  ],
  "correct_answer": "D",
  "solution": "<p>Assigning the default <code>EQ = 0;</code> before <code>if (A == B) EQ = 1;</code> prevents an inferred latch and drives <code>output reg EQ</code> legally inside a combinational <code>always @(A, B)</code> block.</p>",
  "promptHtml": "Which Verilog module correctly models a parameterized $n$-bit equality comparator <code>EQComparator #(parameter n=32) (input [n-1:0] A, B, output reg EQ)</code> without latches or syntax errors?",
  "solutionHtml": "<p>Assigning the default <code>EQ = 0;</code> before <code>if (A == B) EQ = 1;</code> prevents an inferred latch and drives <code>output reg EQ</code> legally inside a combinational <code>always @(A, B)</code> block.</p>",
  "answerText": "(D) <code>always @(A, B) begin EQ = 0; if (A == B) EQ = 1; end</code>",
  "conceptIds": [
   "v10-sec-3",
   "v10-sec-4"
  ]
 },
 {
  "id": "t221_fin_q5",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "T221 Final Exam",
  "term": "T221",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch10",
  "topic": "Verilog 3x multiply & Abs(A)",
  "difficulty": "Medium",
  "question": "In a behavioral Verilog signed $n$-bit ALU, how do you compute $R = 3A$ (using shift/add) and $R = |A|$ (2's complement absolute value)?",
  "choices": [
   "<code>R = (A &lt;&lt; 2) - A;</code> and <code>R = A[0] ? -A : A;</code>",
   "<code>R = A &gt;&gt; 1 + A;</code> and <code>R = ~A;</code>",
   "<code>R = (A &lt;&lt; 1) + A;</code> and <code>R = A[n-1] ? -A : A;</code>",
   "<code>R = A &lt;&lt; 3;</code> and <code>R = A[n-1] ? A + 1 : A;</code>"
  ],
  "correct_answer": "C",
  "solution": "<p>Shifting left by 1 computes $2A$, so $(A \\ll 1) + A = 3A$ (note parentheses because <code>+</code> binds tighter than <code>&lt;&lt;</code> in Verilog!). For 2's complement $|A|$, test sign bit $A[n-1]$ and negate $-A$ if negative.</p>",
  "promptHtml": "In a behavioral Verilog signed $n$-bit ALU, how do you compute $R = 3A$ (using shift/add) and $R = |A|$ (2's complement absolute value)?",
  "solutionHtml": "<p>Shifting left by 1 computes $2A$, so $(A \\ll 1) + A = 3A$ (note parentheses because <code>+</code> binds tighter than <code>&lt;&lt;</code> in Verilog!). For 2's complement $|A|$, test sign bit $A[n-1]$ and negate $-A$ if negative.</p>",
  "answerText": "(C) <code>R = (A &lt;&lt; 1) + A;</code> and <code>R = A[n-1] ? -A : A;</code>",
  "conceptIds": [
   "v10-sec-1",
   "v10-sec-5"
  ]
 },
 {
  "id": "vl2_t213_q4b",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "Verilog L2 Old Exams (T213 Q4b)",
  "term": "Verilog_L2",
  "number": "4b",
  "questionNumber": "Q4b",
  "section": "Ch10",
  "topic": "Behavioral 1-bit ALU cell",
  "difficulty": "Medium",
  "question": "<p>In <code>ALU_cell (input A, B, Cin, input [2:0] F, output reg Cout, R)</code>, <code>F=3'b000</code> computes <code>{Cout, R} = A + B + Cin</code>, <code>F=3'b001</code> computes <code>A + ~B + Cin</code>, and <code>F=3'b010..111</code> are pure logic ops (<code>Cout</code> don't-care / 0). Which combinational coding prevents latches and matches this table?</p>",
  "choices": [
   "<code>assign {Cout, R} = always @(*) ...</code>",
   "<code>always @(posedge F) case (F) ... endcase</code>",
   "<code>always @(A, B) case (F) ... endcase</code> (omitting <code>Cin</code> and <code>F</code>)",
   "<code>always @(*) begin Cout = 1'b0; case (F) 3'b000: {Cout,R}=A+B+Cin; 3'b001: {Cout,R}=A+~B+Cin; ... endcase end</code>"
  ],
  "correct_answer": "D",
  "solution": "<p>Assigning default <code>Cout = 1'b0;</code> inside <code>always @(*)</code> avoids inferred latches on logic-operation cases where <code>Cout</code> isn't set explicitly, while concatenation <code>{Cout, R}</code> captures the carry for addition/subtraction.</p>",
  "promptHtml": "<p>In <code>ALU_cell (input A, B, Cin, input [2:0] F, output reg Cout, R)</code>, <code>F=3'b000</code> computes <code>{Cout, R} = A + B + Cin</code>, <code>F=3'b001</code> computes <code>A + ~B + Cin</code>, and <code>F=3'b010..111</code> are pure logic ops (<code>Cout</code> don't-care / 0). Which combinational coding prevents latches and matches this table?</p>",
  "solutionHtml": "<p>Assigning default <code>Cout = 1'b0;</code> inside <code>always @(*)</code> avoids inferred latches on logic-operation cases where <code>Cout</code> isn't set explicitly, while concatenation <code>{Cout, R}</code> captures the carry for addition/subtraction.</p>",
  "answerText": "(D) <code>always @(*) begin Cout = 1'b0; case (F) 3'b000: {Cout,R}=A+B+Cin; 3'b001: {Cout,R}=A+~B+Cin; ... endcase end</code>",
  "conceptIds": [
   "v10-sec-2",
   "v10-sec-5"
  ]
 },
 {
  "id": "vl2_t221_q5",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "Verilog L2 Old Exams (T221 Q5)",
  "term": "Verilog_L2",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch10",
  "topic": "Operator precedence in Verilog ALU",
  "difficulty": "Easy",
  "question": "In a behavioral Verilog ALU computing $R = 3 \\cdot A$ via shift and add, why is <code>R = A &lt;&lt; 1 + A;</code> a classic bug compared to <code>R = (A &lt;&lt; 1) + A;</code>?",
  "choices": [
   "<code>&lt;&lt;</code> only works on 1-bit wires",
   "In Verilog, <code>+</code> has higher precedence than <code>&lt;&lt;</code>, so <code>A &lt;&lt; 1 + A</code> parses as <code>A &lt;&lt; (1 + A)</code>!",
   "<code>+</code> cannot be used inside a <code>case</code> statement",
   "<code>A &lt;&lt; 1</code> divides $A$ by 2"
  ],
  "correct_answer": "B",
  "solution": "<p>In Verilog operator precedence, addition <code>+</code> binds tighter than shift <code>&lt;&lt;</code>! Without parentheses, <code>A &lt;&lt; 1 + A</code> computes $A \\ll (1 + A)$ instead of $2A + A = 3A$.</p>",
  "promptHtml": "In a behavioral Verilog ALU computing $R = 3 \\cdot A$ via shift and add, why is <code>R = A &lt;&lt; 1 + A;</code> a classic bug compared to <code>R = (A &lt;&lt; 1) + A;</code>?",
  "solutionHtml": "<p>In Verilog operator precedence, addition <code>+</code> binds tighter than shift <code>&lt;&lt;</code>! Without parentheses, <code>A &lt;&lt; 1 + A</code> computes $A \\ll (1 + A)$ instead of $2A + A = 3A$.</p>",
  "answerText": "(B) In Verilog, <code>+</code> has higher precedence than <code>&lt;&lt;</code>, so <code>A &lt;&lt; 1 + A</code> parses as <code>A &lt;&lt; (1 + A)</code>!",
  "conceptIds": [
   "v10-sec-1",
   "v10-sec-6"
  ]
 },
 {
  "id": "vl2_t241_q1c",
  "topicId": "v10",
  "topicTitle": "Verilog Pt.2: Dataflow & Behavioral",
  "source": "Verilog L2 Old Exams (T241 Q1c)",
  "term": "Verilog_L2",
  "number": "1c",
  "questionNumber": "Q1c",
  "section": "Ch10",
  "topic": "Verilog == vs = equality bug",
  "difficulty": "Easy",
  "question": "Spot the exact bug in <code>assign EQ = (A = B);</code> inside a combinational comparator module:",
  "choices": [
   "Using blocking assignment <code>=</code> instead of equality comparison <code>==</code>",
   "Using <code>assign</code> outside an <code>initial</code> block",
   "<code>EQ</code> must be 32 bits wide",
   "<code>(A = B)</code> computes bitwise XOR"
  ],
  "correct_answer": "A",
  "solution": "<p>Equality comparison in Verilog is <code>==</code> (double equals), whereas <code>=</code> is procedural assignment and is illegal inside a continuous assignment expression.</p>",
  "promptHtml": "Spot the exact bug in <code>assign EQ = (A = B);</code> inside a combinational comparator module:",
  "solutionHtml": "<p>Equality comparison in Verilog is <code>==</code> (double equals), whereas <code>=</code> is procedural assignment and is illegal inside a continuous assignment expression.</p>",
  "answerText": "(A) Using blocking assignment <code>=</code> instead of equality comparison <code>==</code>",
  "conceptIds": [
   "v10-sec-1",
   "v10-sec-3"
  ]
 },
 {
  "id": "prac_v11_1",
  "topicId": "v11",
  "topicTitle": "Sequential Circuits — Latches, FFs, Timing & FSM Design",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch11",
  "topic": "Maximum frequency",
  "difficulty": "Medium",
  "question": "$t_{pFF} = 3$ ns, worst logic path 5 ns, $t_{setup} = 2$ ns. What is $f_{\\max}$?",
  "choices": [
   "125 MHz",
   "200 MHz",
   "100 MHz",
   "50 MHz"
  ],
  "correct_answer": "C",
  "solution": "<p>$T_{\\min} = 3 + 5 + 2 = 10$ ns, so $f_{\\max} = 100$ MHz.</p>",
  "promptHtml": "$t_{pFF} = 3$ ns, worst logic path 5 ns, $t_{setup} = 2$ ns. What is $f_{\\max}$?",
  "solutionHtml": "<p>$T_{\\min} = 3 + 5 + 2 = 10$ ns, so $f_{\\max} = 100$ MHz.</p>",
  "answerText": "(C) 100 MHz",
  "conceptIds": [
   "v11-sec-4"
  ]
 },
 {
  "id": "prac_v11_2",
  "topicId": "v11",
  "topicTitle": "Sequential Circuits — Latches, FFs, Timing & FSM Design",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch11",
  "topic": "JK flip-flop",
  "difficulty": "Easy",
  "question": "What does a JK flip-flop do on the clock edge when J = K = 1?",
  "choices": [
   "Holds",
   "Resets",
   "Sets",
   "Toggles"
  ],
  "correct_answer": "D",
  "solution": "<p>$Q^{+} = JQ' + K'Q = Q'$: it toggles.</p>",
  "promptHtml": "What does a JK flip-flop do on the clock edge when J = K = 1?",
  "solutionHtml": "<p>$Q^{+} = JQ' + K'Q = Q'$: it toggles.</p>",
  "answerText": "(D) Toggles",
  "conceptIds": [
   "v11-sec-3"
  ]
 },
 {
  "id": "prac_v11_3",
  "topicId": "v11",
  "topicTitle": "Sequential Circuits — Latches, FFs, Timing & FSM Design",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch11",
  "topic": "Mealy vs Moore",
  "difficulty": "Easy",
  "question": "The output of a Mealy machine depends on:",
  "choices": [
   "the present state only",
   "the present state and the present input",
   "the clock only",
   "the next state only"
  ],
  "correct_answer": "B",
  "solution": "<p>That is why Mealy outputs are written on the transitions.</p>",
  "promptHtml": "The output of a Mealy machine depends on:",
  "solutionHtml": "<p>That is why Mealy outputs are written on the transitions.</p>",
  "answerText": "(B) the present state and the present input",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "prac_v11_4",
  "topicId": "v11",
  "topicTitle": "Sequential Circuits — Latches, FFs, Timing & FSM Design",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch11",
  "topic": "State count",
  "difficulty": "Medium",
  "question": "A Moore machine outputs 1 after two consecutive 1s (overlapping). How many states and D flip-flops does it need?",
  "choices": [
   "2 states, 1 FF",
   "3 states, 2 FFs",
   "4 states, 2 FFs",
   "3 states, 3 FFs"
  ],
  "correct_answer": "B",
  "solution": "<p>States: last input 0, one 1 seen, two 1s seen (output 1). Three states need $\\lceil \\log_2 3 \\rceil = 2$ flip-flops.</p>",
  "promptHtml": "A Moore machine outputs 1 after two consecutive 1s (overlapping). How many states and D flip-flops does it need?",
  "solutionHtml": "<p>States: last input 0, one 1 seen, two 1s seen (output 1). Three states need $\\lceil \\log_2 3 \\rceil = 2$ flip-flops.</p>",
  "answerText": "(B) 3 states, 2 FFs",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "prac_v11_5",
  "topicId": "v11",
  "topicTitle": "Sequential Circuits — Latches, FFs, Timing & FSM Design",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch11",
  "topic": "Excitation table",
  "difficulty": "Easy",
  "question": "A JK flip-flop must change from Q = 1 to Q = 0. Required J, K?",
  "choices": [
   "J = 1, K = X",
   "J = 0, K = 0",
   "J = X, K = 1",
   "J = X, K = 0"
  ],
  "correct_answer": "C",
  "solution": "<p>Excitation table row 1 to 0 is X1: K = 1, J don't-care.</p>",
  "promptHtml": "A JK flip-flop must change from Q = 1 to Q = 0. Required J, K?",
  "solutionHtml": "<p>Excitation table row 1 to 0 is X1: K = 1, J don't-care.</p>",
  "answerText": "(C) J = X, K = 1",
  "conceptIds": [
   "v11-sec-3"
  ]
 },
 {
  "id": "prac_v11_6",
  "topicId": "v11",
  "topicTitle": "Sequential Circuits — Latches, FFs, Timing & FSM Design",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch11",
  "topic": "Mealy trace",
  "difficulty": "Medium",
  "question": "<p>The Mealy machine in the figure starts in S0. What output sequence does the input 0, 1, 1, 1, 0 produce?</p><img src=\"figures/qbank/qbank_fsm.png\" width=\"700\" height=\"340\" alt=\"Two-state Mealy machine detecting two consecutive ones\" style=\"max-width:100%;height:auto\">",
  "choices": [
   "0, 0, 1, 1, 0",
   "0, 1, 1, 1, 0",
   "0, 0, 0, 1, 0",
   "0, 0, 1, 0, 0"
  ],
  "correct_answer": "A",
  "solution": "<p>S0 -0/0-> S0, -1/0-> S1, -1/1-> S1, -1/1-> S1, -0/0-> S0. Outputs: 0, 0, 1, 1, 0.</p>",
  "promptHtml": "<p>The Mealy machine in the figure starts in S0. What output sequence does the input 0, 1, 1, 1, 0 produce?</p><img src=\"figures/qbank/qbank_fsm.png\" width=\"700\" height=\"340\" alt=\"Two-state Mealy machine detecting two consecutive ones\" style=\"max-width:100%;height:auto\">",
  "solutionHtml": "<p>S0 -0/0-> S0, -1/0-> S1, -1/1-> S1, -1/1-> S1, -0/0-> S0. Outputs: 0, 0, 1, 1, 0.</p>",
  "answerText": "(A) 0, 0, 1, 1, 0",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "c_v11_1a",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch11",
  "topic": "NOR SR latch",
  "difficulty": "Easy",
  "question": "A NOR $SR$ latch starts at $Q = 0, Q' = 1$. You apply $(S, R) = (1, 0)$, then $(0, 0)$, then $(0, 1)$, then $(0, 0)$. What is the final $(Q, Q')$?",
  "choices": [
   "$Q = 1, Q' = 0$",
   "$Q = 0, Q' = 1$",
   "$Q = 0, Q' = 0$ (forbidden)",
   "$Q = 1, Q' = 1$ (forbidden)"
  ],
  "correct_answer": "B",
  "solution": "<p>First $(1,0)$ Sets $Q=1, Q'=0$; then $(0,0)$ holds $1$; then $(0,1)$ Resets $Q=0, Q'=1$; finally $(0,0)$ holds $Q = 0, Q' = 1$.</p>",
  "promptHtml": "A NOR $SR$ latch starts at $Q = 0, Q' = 1$. You apply $(S, R) = (1, 0)$, then $(0, 0)$, then $(0, 1)$, then $(0, 0)$. What is the final $(Q, Q')$?",
  "solutionHtml": "<p>First $(1,0)$ Sets $Q=1, Q'=0$; then $(0,0)$ holds $1$; then $(0,1)$ Resets $Q=0, Q'=1$; finally $(0,0)$ holds $Q = 0, Q' = 1$.</p>",
  "answerText": "(B) $Q = 0, Q' = 1$",
  "conceptIds": [
   "v11-sec-1"
  ]
 },
 {
  "id": "c_v11_1b",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch11",
  "topic": "NAND active-low SR latch",
  "difficulty": "Medium",
  "question": "In a cross-coupled NAND $\\bar{S}\\bar{R}$ latch, which input combination is the <strong>Hold</strong> state and which is the <strong>Forbidden</strong> state?",
  "choices": [
   "Hold: $(\\bar{S}, \\bar{R}) = (1, 1)$; Forbidden: $(0, 0)$ (forces $Q=Q'=1$)",
   "Hold: $(\\bar{S}, \\bar{R}) = (0, 0)$; Forbidden: $(1, 1)$",
   "Hold: $(\\bar{S}, \\bar{R}) = (1, 0)$; Forbidden: $(0, 1)$",
   "Hold: $(\\bar{S}, \\bar{R}) = (0, 1)$; Forbidden: $(1, 1)$"
  ],
  "correct_answer": "A",
  "solution": "<p>For NAND, $0$ forces output $1$, while $1$ lets the cross-coupled loop hold its bit. So $(1,1)$ holds the stored state and $(0,0)$ forces $Q = Q' = 1$ (forbidden).</p>",
  "promptHtml": "In a cross-coupled NAND $\\bar{S}\\bar{R}$ latch, which input combination is the <strong>Hold</strong> state and which is the <strong>Forbidden</strong> state?",
  "solutionHtml": "<p>For NAND, $0$ forces output $1$, while $1$ lets the cross-coupled loop hold its bit. So $(1,1)$ holds the stored state and $(0,0)$ forces $Q = Q' = 1$ (forbidden).</p>",
  "answerText": "(A) Hold: $(\\bar{S}, \\bar{R}) = (1, 1)$; Forbidden: $(0, 0)$ (forces $Q=Q'=1$)",
  "conceptIds": [
   "v11-sec-1"
  ]
 },
 {
  "id": "c_v11_1c",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch11",
  "topic": "Gated SR latch with enable C",
  "difficulty": "Medium",
  "question": "A gated $SR$ latch has inputs $(S, R) = (1, 0)$ while enable $C = 0$, and it currently stores $Q = 0$. What happens to $Q$?",
  "choices": [
   "$Q$ toggles on every change of $S$",
   "$Q$ immediately becomes $1$ because $S = 1$",
   "$Q$ enters the forbidden state",
   "$Q$ stays $0$ (Hold) because $C = 0$ blocks $S$ and $R$"
  ],
  "correct_answer": "D",
  "solution": "<p>When $C = 0$, the front steering NAND gates output $(\\bar{S}, \\bar{R}) = (1, 1)$ regardless of $S$ and $R$, keeping the inner latch frozen in Hold mode.</p>",
  "promptHtml": "A gated $SR$ latch has inputs $(S, R) = (1, 0)$ while enable $C = 0$, and it currently stores $Q = 0$. What happens to $Q$?",
  "solutionHtml": "<p>When $C = 0$, the front steering NAND gates output $(\\bar{S}, \\bar{R}) = (1, 1)$ regardless of $S$ and $R$, keeping the inner latch frozen in Hold mode.</p>",
  "answerText": "(D) $Q$ stays $0$ (Hold) because $C = 0$ blocks $S$ and $R$",
  "conceptIds": [
   "v11-sec-1"
  ]
 },
 {
  "id": "c_v11_2a",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch11",
  "topic": "Gated D latch transparency",
  "difficulty": "Easy",
  "question": "When is a gated $D$ latch called <strong>transparent</strong>?",
  "choices": [
   "Whenever $C = 0$ and $D = 1$",
   "Only on the positive rising edge of $C$",
   "Whenever enable $C = 1$, because any change on $D$ passes straight through to $Q$ immediately",
   "Only when $D$ toggles faster than the clock"
  ],
  "correct_answer": "C",
  "solution": "<p>Unlike an edge-triggered flip-flop, a $D$ latch is level-sensitive: for the entire time $C = 1$, $Q$ follows $D$ continuously.</p>",
  "promptHtml": "When is a gated $D$ latch called <strong>transparent</strong>?",
  "solutionHtml": "<p>Unlike an edge-triggered flip-flop, a $D$ latch is level-sensitive: for the entire time $C = 1$, $Q$ follows $D$ continuously.</p>",
  "answerText": "(C) Whenever enable $C = 1$, because any change on $D$ passes straight through to $Q$ immediately",
  "conceptIds": [
   "v11-sec-2"
  ]
 },
 {
  "id": "c_v11_2b",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch11",
  "topic": "Why latches fail in FSM loops",
  "difficulty": "Medium",
  "question": "Why must you NEVER use level-sensitive gated $D$ latches as state registers in a synchronous feedback loop (such as $D = Q'$)?",
  "choices": [
   "Because a $D$ latch has an extra forbidden state when $D = 1$",
   "While $C = 1$, changes in $Q$ race back through the combinational logic and open latch multiple times in one clock pulse",
   "Because a $D$ latch takes twice as many clock cycles to reset",
   "Because $D$ latches cannot hold a $0$ when $C = 0$"
  ],
  "correct_answer": "B",
  "solution": "<p>In a feedback loop while $C = 1$, the new $Q$ changes $D$, which passes right through the still-open latch again (transparency trap), leaving an unpredictable final state.</p>",
  "promptHtml": "Why must you NEVER use level-sensitive gated $D$ latches as state registers in a synchronous feedback loop (such as $D = Q'$)?",
  "solutionHtml": "<p>In a feedback loop while $C = 1$, the new $Q$ changes $D$, which passes right through the still-open latch again (transparency trap), leaving an unpredictable final state.</p>",
  "answerText": "(B) While $C = 1$, changes in $Q$ race back through the combinational logic and open latch multiple times in one clock pulse",
  "conceptIds": [
   "v11-sec-2"
  ]
 },
 {
  "id": "c_v11_2c",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch11",
  "topic": "D latch vs Edge-triggered D-FF",
  "difficulty": "Medium",
  "question": "A positive-edge-triggered $D$ flip-flop and a positive-level-sensitive $D$ latch both start at $Q = 0$ and share clock $C = 1$ from $t=0..10$ ns. Input $D$ pulses HIGH only from $t = 4$ ns to $t = 7$ ns. What are their outputs at $t = 8$ ns?",
  "choices": [
   "D latch: $Q = 0$ (dropped back at $7$ ns); D flip-flop: $Q = 0$ (sampled $D=0$ at rising edge $t=0$)",
   "D latch: $Q = 1$; D flip-flop: $Q = 1$",
   "D latch: $Q = 0$; D flip-flop: $Q = 1$",
   "D latch: $Q = 1$; D flip-flop: $Q = 0$"
  ],
  "correct_answer": "A",
  "solution": "<p>The $D$ latch followed $D$ up to $1$ at $t=4$ ns and back down to $0$ at $t=7$ ns ($Q=0$ at $t=8$ ns). The positive-edge D-FF only sampled $D=0$ at the rising edge $t=0$, so it stayed $0$ the whole time.</p>",
  "promptHtml": "A positive-edge-triggered $D$ flip-flop and a positive-level-sensitive $D$ latch both start at $Q = 0$ and share clock $C = 1$ from $t=0..10$ ns. Input $D$ pulses HIGH only from $t = 4$ ns to $t = 7$ ns. What are their outputs at $t = 8$ ns?",
  "solutionHtml": "<p>The $D$ latch followed $D$ up to $1$ at $t=4$ ns and back down to $0$ at $t=7$ ns ($Q=0$ at $t=8$ ns). The positive-edge D-FF only sampled $D=0$ at the rising edge $t=0$, so it stayed $0$ the whole time.</p>",
  "answerText": "(A) D latch: $Q = 0$ (dropped back at $7$ ns); D flip-flop: $Q = 0$ (sampled $D=0$ at rising edge $t=0$)",
  "conceptIds": [
   "v11-sec-2"
  ]
 },
 {
  "id": "c_v11_4a",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "13",
  "questionNumber": "Q13",
  "section": "Ch11",
  "topic": "Setup & hold timing",
  "difficulty": "Medium",
  "question": "A synchronous sequential circuit uses flip-flops with $t_{pFF} = 2\\text{ ns}$, $t_{setup} = 1.5\\text{ ns}$, $t_{hold} = 1\\text{ ns}$, and combinational path delays ranging from $t_{comb,\\min} = 1.5\\text{ ns}$ to $t_{comb,\\max} = 6.5\\text{ ns}$. What is the minimum valid clock period $T_{\\min}$, and is the hold constraint satisfied?",
  "choices": [
   "$T_{\\min} = 10\\text{ ns}$; hold violated ($1.5 < 2$)",
   "$T_{\\min} = 8.5\\text{ ns}$; hold violated",
   "$T_{\\min} = 5\\text{ ns}$; hold satisfied",
   "$T_{\\min} = 10\\text{ ns}$; hold satisfied ($2 + 1.5 = 3.5\\text{ ns} \\ge 1\\text{ ns}$)"
  ],
  "correct_answer": "D",
  "solution": "<p>Setup requires $T_{\\min} = t_{pFF} + t_{comb,\\max} + t_{setup} = 2 + 6.5 + 1.5 = 10\\text{ ns}$. Hold requires $t_{pFF} + t_{comb,\\min} \\ge t_{hold}$, and $2 + 1.5 = 3.5\\text{ ns} \\ge 1\\text{ ns}$, so hold is safely met.</p>",
  "promptHtml": "A synchronous sequential circuit uses flip-flops with $t_{pFF} = 2\\text{ ns}$, $t_{setup} = 1.5\\text{ ns}$, $t_{hold} = 1\\text{ ns}$, and combinational path delays ranging from $t_{comb,\\min} = 1.5\\text{ ns}$ to $t_{comb,\\max} = 6.5\\text{ ns}$. What is the minimum valid clock period $T_{\\min}$, and is the hold constraint satisfied?",
  "solutionHtml": "<p>Setup requires $T_{\\min} = t_{pFF} + t_{comb,\\max} + t_{setup} = 2 + 6.5 + 1.5 = 10\\text{ ns}$. Hold requires $t_{pFF} + t_{comb,\\min} \\ge t_{hold}$, and $2 + 1.5 = 3.5\\text{ ns} \\ge 1\\text{ ns}$, so hold is safely met.</p>",
  "answerText": "(D) $T_{\\min} = 10\\text{ ns}$; hold satisfied ($2 + 1.5 = 3.5\\text{ ns} \\ge 1\\text{ ns}$)",
  "conceptIds": [
   "v11-sec-4"
  ]
 },
 {
  "id": "c_v11_6a",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "14",
  "questionNumber": "Q14",
  "section": "Ch11",
  "topic": "Mealy vs Moore state count",
  "difficulty": "Easy",
  "question": "When designing an overlapping <code>101</code> sequence detector from scratch, how many states are needed in a minimal <strong>Mealy</strong> machine vs. a minimal <strong>Moore</strong> machine?",
  "choices": [
   "$2$ Mealy states vs. $3$ Moore states",
   "$4$ Mealy states vs. $3$ Moore states",
   "$3$ Mealy states vs. $4$ Moore states",
   "$3$ Mealy states vs. $3$ Moore states"
  ],
  "correct_answer": "C",
  "solution": "<p>A Mealy machine outputs $1$ on the transition when seeing the final <code>1</code> in state <code>S2</code> (so it needs <code>3</code> states: <code>S0</code> reset, <code>S1</code> got <code>1</code>, <code>S2</code> got <code>10</code>). A Moore machine must move into an extra state <code>S3</code> where output $Z = 1$, taking <code>4</code> states.</p>",
  "promptHtml": "When designing an overlapping <code>101</code> sequence detector from scratch, how many states are needed in a minimal <strong>Mealy</strong> machine vs. a minimal <strong>Moore</strong> machine?",
  "solutionHtml": "<p>A Mealy machine outputs $1$ on the transition when seeing the final <code>1</code> in state <code>S2</code> (so it needs <code>3</code> states: <code>S0</code> reset, <code>S1</code> got <code>1</code>, <code>S2</code> got <code>10</code>). A Moore machine must move into an extra state <code>S3</code> where output $Z = 1$, taking <code>4</code> states.</p>",
  "answerText": "(C) $3$ Mealy states vs. $4$ Moore states",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "c_v11_7a",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "15",
  "questionNumber": "Q15",
  "section": "Ch11",
  "topic": "State equivalence / reduction",
  "difficulty": "Medium",
  "question": "In a state table, states $S_2$ and $S_4$ produce identical outputs for every input AND transition to the exact same next states for every input. What can you do?",
  "choices": [
   "Remove both states immediately",
   "Merge $S_2$ and $S_4$ into one state (they are equivalent), potentially saving a flip-flop",
   "Force $S_2$ to transition only to $S_0$",
   "Duplicate $S_2$ if it is a Mealy machine"
  ],
  "correct_answer": "B",
  "solution": "<p>Two states with identical outputs and identical (or equivalent) next states for every input $X$ are redundant/equivalent and can be merged cleanly.</p>",
  "promptHtml": "In a state table, states $S_2$ and $S_4$ produce identical outputs for every input AND transition to the exact same next states for every input. What can you do?",
  "solutionHtml": "<p>Two states with identical outputs and identical (or equivalent) next states for every input $X$ are redundant/equivalent and can be merged cleanly.</p>",
  "answerText": "(B) Merge $S_2$ and $S_4$ into one state (they are equivalent), potentially saving a flip-flop",
  "conceptIds": [
   "v11-sec-7"
  ]
 },
 {
  "id": "c_v11_7b",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "16",
  "questionNumber": "Q16",
  "section": "Ch11",
  "topic": "Serial binary adder FSM",
  "difficulty": "Medium",
  "question": "How many states (and flip-flops) does a minimal serial binary adder FSM need to add two $N$-bit numbers bit-by-bit starting from the LSB?",
  "choices": [
   "$2$ states ($C=0$ carry-clear and $C=1$ carry-set), $1$ D flip-flop",
   "$N$ states, $N$ flip-flops",
   "$4$ states, $2$ flip-flops",
   "$1$ state, $0$ flip-flops"
  ],
  "correct_answer": "A",
  "solution": "<p>A serial adder only needs to remember one bit of information between clock ticks—the previous carry-out ($C = 0$ or $C = 1$)—which requires just $2$ states ($1$ flip-flop).</p>",
  "promptHtml": "How many states (and flip-flops) does a minimal serial binary adder FSM need to add two $N$-bit numbers bit-by-bit starting from the LSB?",
  "solutionHtml": "<p>A serial adder only needs to remember one bit of information between clock ticks—the previous carry-out ($C = 0$ or $C = 1$)—which requires just $2$ states ($1$ flip-flop).</p>",
  "answerText": "(A) $2$ states ($C=0$ carry-clear and $C=1$ carry-set), $1$ D flip-flop",
  "conceptIds": [
   "v11-sec-7"
  ]
 },
 {
  "id": "t242_fin_q1_1",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.1",
  "questionNumber": "Q1.1",
  "section": "Ch11",
  "topic": "NOR SR latch control",
  "difficulty": "Medium",
  "question": "<p>To \"Reset\" the shown latch circuit (i.e. force $Q \\leftarrow 0$), we should apply:</p><img src=\"figures/qbank/t242_q1_1.png\" alt=\"T242 Q1.1 gated NOR SR latch circuit\" />",
  "choices": [
   "$X = 1,\\; Y = 0,\\; Z = 0$",
   "$X = 1,\\; Y = 1,\\; Z = 0$",
   "$X = 0,\\; Y = 1,\\; Z = 0$",
   "$X = 0,\\; Y = 1,\\; Z = 1$",
   "None of the above"
  ],
  "correct_answer": "B",
  "solution": "<p>Top NOR drives $Q$, so making top AND output $R_{eff} = X \\cdot Y = 1$ resets $Q = 0$ immediately while keeping bottom AND output $S_{eff} = Y \\cdot Z = 0$. That requires $X = 1, Y = 1, Z = 0$.</p>",
  "promptHtml": "<p>To \"Reset\" the shown latch circuit (i.e. force $Q \\leftarrow 0$), we should apply:</p><img src=\"figures/qbank/t242_q1_1.png\" alt=\"T242 Q1.1 gated NOR SR latch circuit\" />",
  "solutionHtml": "<p>Top NOR drives $Q$, so making top AND output $R_{eff} = X \\cdot Y = 1$ resets $Q = 0$ immediately while keeping bottom AND output $S_{eff} = Y \\cdot Z = 0$. That requires $X = 1, Y = 1, Z = 0$.</p>",
  "answerText": "(B) $X = 1,\\; Y = 1,\\; Z = 0$",
  "conceptIds": [
   "v11-sec-1"
  ]
 },
 {
  "id": "t242_fin_q1_3",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.3",
  "questionNumber": "Q1.3",
  "section": "Ch11",
  "topic": "Sequence detector states",
  "difficulty": "Medium",
  "question": "If we want to design a circuit that detects the occurrence of the serial input <strong>0100</strong> (non-overlapping detection), we need a minimum of ____ state(s):",
  "choices": [
   "2",
   "3",
   "5",
   "4",
   "None of the above"
  ],
  "correct_answer": "D",
  "solution": "<p>A Mealy non-overlapping sequence detector for a 4-bit pattern (<code>0100</code>) needs $4$ states: reset/initial ($S_0$), seen <code>0</code> ($S_1$), seen <code>01</code> ($S_2$), and seen <code>010</code> ($S_3$, which outputs $1$ and resets to $S_0$ on <code>0</code>).</p>",
  "promptHtml": "If we want to design a circuit that detects the occurrence of the serial input <strong>0100</strong> (non-overlapping detection), we need a minimum of ____ state(s):",
  "solutionHtml": "<p>A Mealy non-overlapping sequence detector for a 4-bit pattern (<code>0100</code>) needs $4$ states: reset/initial ($S_0$), seen <code>0</code> ($S_1$), seen <code>01</code> ($S_2$), and seen <code>010</code> ($S_3$, which outputs $1$ and resets to $S_0$ on <code>0</code>).</p>",
  "answerText": "(D) 4",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t242_fin_q1_4",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.4",
  "questionNumber": "Q1.4",
  "section": "Ch11",
  "topic": "FSM transition arrows",
  "difficulty": "Easy",
  "question": "Given a sequential circuit with 2 inputs, 5 flip-flops, and 3 outputs. What is the maximum possible number of state transition arrows <strong>out</strong> from any single state?",
  "choices": [
   "2",
   "8",
   "4",
   "16",
   "None of the above"
  ],
  "correct_answer": "C",
  "solution": "<p>Every input combination defines one outgoing transition from a state. With $k = 2$ inputs, there are $2^2 = 4$ outgoing arrows per state regardless of flip-flop or output counts.</p>",
  "promptHtml": "Given a sequential circuit with 2 inputs, 5 flip-flops, and 3 outputs. What is the maximum possible number of state transition arrows <strong>out</strong> from any single state?",
  "solutionHtml": "<p>Every input combination defines one outgoing transition from a state. With $k = 2$ inputs, there are $2^2 = 4$ outgoing arrows per state regardless of flip-flop or output counts.</p>",
  "answerText": "(C) 4",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t242_fin_q1_11",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.11",
  "questionNumber": "Q1.11",
  "section": "Ch11",
  "topic": "FSM parameters & flip-flop count",
  "difficulty": "Easy",
  "question": "<p>Consider the FSM state diagram shown below. How many D flip-flops (minimum), inputs, and outputs does this circuit have, and is it Moore or Mealy?</p><img src=\"figures/qbank/t242_q1_fsm.png\" alt=\"T242 Q1.11-14 6-state S0..S5 FSM state diagram\" />",
  "choices": [
   "3 FFs, 1 input, 2 outputs, Mealy",
   "3 FFs, 2 inputs, 1 output, Mealy",
   "6 FFs, 1 input, 2 outputs, Mealy",
   "3 FFs, 1 input, 2 outputs, Moore"
  ],
  "correct_answer": "D",
  "solution": "<p>There are 6 states ($S_0..S_5$), requiring $\\lceil \\log_2 6 \\rceil = 3$ D flip-flops, with $1$ input ($x$) and $2$ outputs ($y_1y_0$). Notice every outgoing transition from a given state carries the exact same output ($S_0,S_1 \\to 00$; $S_2,S_3 \\to 10$; $S_4,S_5 \\to 01$), so the output depends purely on state (<strong>Moore</strong>).</p>",
  "promptHtml": "<p>Consider the FSM state diagram shown below. How many D flip-flops (minimum), inputs, and outputs does this circuit have, and is it Moore or Mealy?</p><img src=\"figures/qbank/t242_q1_fsm.png\" alt=\"T242 Q1.11-14 6-state S0..S5 FSM state diagram\" />",
  "solutionHtml": "<p>There are 6 states ($S_0..S_5$), requiring $\\lceil \\log_2 6 \\rceil = 3$ D flip-flops, with $1$ input ($x$) and $2$ outputs ($y_1y_0$). Notice every outgoing transition from a given state carries the exact same output ($S_0,S_1 \\to 00$; $S_2,S_3 \\to 10$; $S_4,S_5 \\to 01$), so the output depends purely on state (<strong>Moore</strong>).</p>",
  "answerText": "(D) 3 FFs, 1 input, 2 outputs, Moore",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t242_fin_q3",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch11",
  "topic": "State reduction (2's complement)",
  "difficulty": "Medium",
  "question": "It is required to design a Moore sequential circuit that receives one serial bit stream $X$ (LSB to MSB) and outputs the serial 2's complement of $X$. How many states remain after minimal state reduction?",
  "choices": [
   "2 states",
   "4 states",
   "3 states",
   "5 states"
  ],
  "correct_answer": "C",
  "solution": "<p>In serial 2's complement (LSB first), we copy bits while in state <code>A</code> (seeing 0s, output 0), then transition on the first <code>1</code> to copy-with-output-1 or inverted states. Expanding gives 4 candidate states <code>A, B, C, D</code>, where states <code>B</code> and <code>D</code> have identical next states <code>(D, C)</code> and output <code>1</code> and merge, leaving <strong>3 minimized states</strong>.</p>",
  "promptHtml": "It is required to design a Moore sequential circuit that receives one serial bit stream $X$ (LSB to MSB) and outputs the serial 2's complement of $X$. How many states remain after minimal state reduction?",
  "solutionHtml": "<p>In serial 2's complement (LSB first), we copy bits while in state <code>A</code> (seeing 0s, output 0), then transition on the first <code>1</code> to copy-with-output-1 or inverted states. Expanding gives 4 candidate states <code>A, B, C, D</code>, where states <code>B</code> and <code>D</code> have identical next states <code>(D, C)</code> and output <code>1</code> and merge, leaving <strong>3 minimized states</strong>.</p>",
  "answerText": "(C) 3 states",
  "conceptIds": [
   "v11-sec-7"
  ]
 },
 {
  "id": "t241_fin_q2a",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "2a",
  "questionNumber": "Q2a",
  "section": "Ch11",
  "topic": "Clocked SR latch gate schematic",
  "difficulty": "Easy",
  "question": "<p>Identify the storage element represented by the circuit shown below:</p><img src=\"figures/qbank/t241_q2a.png\" alt=\"T241 Q2a active-high clocked SR latch schematic\" />",
  "choices": [
   "Active-low SR-latch",
   "D-latch",
   "D-Flip-Flop",
   "None of the above (Active-high gated SR-latch)"
  ],
  "correct_answer": "D",
  "solution": "<p>Two AND gates steer active-high $S$ and $R$ gated by enable $C$ into a cross-coupled NOR latch. That makes an <strong>active-high gated SR-latch</strong> (Choice D / None of the listed specific types).</p>",
  "promptHtml": "<p>Identify the storage element represented by the circuit shown below:</p><img src=\"figures/qbank/t241_q2a.png\" alt=\"T241 Q2a active-high clocked SR latch schematic\" />",
  "solutionHtml": "<p>Two AND gates steer active-high $S$ and $R$ gated by enable $C$ into a cross-coupled NOR latch. That makes an <strong>active-high gated SR-latch</strong> (Choice D / None of the listed specific types).</p>",
  "answerText": "(D) None of the above (Active-high gated SR-latch)",
  "conceptIds": [
   "v11-sec-1"
  ]
 },
 {
  "id": "t241_fin_q2bc",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "2b-c",
  "questionNumber": "Q2b-c",
  "section": "Ch11",
  "topic": "Clocked SR latch waveform trace",
  "difficulty": "Medium",
  "question": "<p>In the timing diagram below, $Q_0$ is the output of an <strong>active-high clocked SR-latch</strong> (ignore propagation delays). What are the symbolic values of intervals <strong>$b$</strong> and <strong>$g$</strong>?</p><img src=\"figures/qbank/t241_q2w.png\" alt=\"T241 Q2 waveform comparison for C, S, R, D, Q0..Q3\" />",
  "choices": [
   "$b = a,\\; g = a$",
   "$b = 0,\\; g = 1$",
   "$b = 1,\\; g = 0$",
   "$b = a,\\; g = 1$"
  ],
  "correct_answer": "D",
  "solution": "<p>In interval $b$, $C = 1$ with $S = 0, R = 0$ (Hold), so $Q_0$ keeps the previous unknown value $a$. During interval $g$, $C$ goes LOW ($C = 0$) right after $S = 1, R = 0$ had set the latch in interval $f$, so $g$ holds $1$.</p>",
  "promptHtml": "<p>In the timing diagram below, $Q_0$ is the output of an <strong>active-high clocked SR-latch</strong> (ignore propagation delays). What are the symbolic values of intervals <strong>$b$</strong> and <strong>$g$</strong>?</p><img src=\"figures/qbank/t241_q2w.png\" alt=\"T241 Q2 waveform comparison for C, S, R, D, Q0..Q3\" />",
  "solutionHtml": "<p>In interval $b$, $C = 1$ with $S = 0, R = 0$ (Hold), so $Q_0$ keeps the previous unknown value $a$. During interval $g$, $C$ goes LOW ($C = 0$) right after $S = 1, R = 0$ had set the latch in interval $f$, so $g$ holds $1$.</p>",
  "answerText": "(D) $b = a,\\; g = 1$",
  "conceptIds": [
   "v11-sec-1"
  ]
 },
 {
  "id": "t241_fin_q2def",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "2d-f",
  "questionNumber": "Q2d-f",
  "section": "Ch11",
  "topic": "Latch vs D-FF waveforms",
  "difficulty": "Medium",
  "question": "<p>Refer to the timing diagram below. Match (1) an <strong>active-high SR-latch</strong> (unclocked), (2) a <strong>negative-edge triggered D flip-flop</strong>, and (3) an <strong>active-high D-latch</strong> to waveforms $Q_1, Q_2, Q_3$:</p><img src=\"figures/qbank/t241_q2w.png\" alt=\"T241 Q2 waveform Q1, Q2, Q3 comparison\" />",
  "choices": [
   "SR-latch: $Q_2$, Neg-edge D-FF: $Q_1$, D-latch: $Q_3$",
   "SR-latch: $Q_1$, Neg-edge D-FF: $Q_2$, D-latch: $Q_3$",
   "SR-latch: $Q_3$, Neg-edge D-FF: $Q_1$, D-latch: $Q_2$",
   "SR-latch: $Q_3$, Neg-edge D-FF: $Q_2$, D-latch: $Q_1$"
  ],
  "correct_answer": "C",
  "solution": "<p>An unclocked SR-latch holds unknown until $S=1, R=1$ ends with $S=1, R=0$ setting it high forever ($Q_3$). A negative-edge D-FF samples $D$ strictly on falling edges of $C$ ($Q_1$). An active-high D-latch transparently copies $D$ whenever $C=1$ and holds whenever $C=0$ ($Q_2$).</p>",
  "promptHtml": "<p>Refer to the timing diagram below. Match (1) an <strong>active-high SR-latch</strong> (unclocked), (2) a <strong>negative-edge triggered D flip-flop</strong>, and (3) an <strong>active-high D-latch</strong> to waveforms $Q_1, Q_2, Q_3$:</p><img src=\"figures/qbank/t241_q2w.png\" alt=\"T241 Q2 waveform Q1, Q2, Q3 comparison\" />",
  "solutionHtml": "<p>An unclocked SR-latch holds unknown until $S=1, R=1$ ends with $S=1, R=0$ setting it high forever ($Q_3$). A negative-edge D-FF samples $D$ strictly on falling edges of $C$ ($Q_1$). An active-high D-latch transparently copies $D$ whenever $C=1$ and holds whenever $C=0$ ($Q_2$).</p>",
  "answerText": "(C) SR-latch: $Q_3$, Neg-edge D-FF: $Q_1$, D-latch: $Q_2$",
  "conceptIds": [
   "v11-sec-2",
   "v11-sec-1"
  ]
 },
 {
  "id": "t241_fin_q3b",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "3b",
  "questionNumber": "Q3b",
  "section": "Ch11",
  "topic": "State table equation extraction",
  "difficulty": "Medium",
  "question": "<p>From the partial state table below ($F_1F_0 = 00 \\to (00\\text{ or }01),\\; 01 \\to (00\\text{ or }10),\\; 10 \\to (00\\text{ or }10)$), what is the minimized next-state equation for $F_1^+$?</p><table class=\"coe-widget-table\"><thead><tr><th>$F_1F_0$</th><th>$X$</th><th>$F_1^+F_0^+$</th><th>$Y$</th></tr></thead><tbody><tr><td>00</td><td>0</td><td>00</td><td>1</td></tr><tr><td>00</td><td>1</td><td>01</td><td>1</td></tr><tr><td>01</td><td>0</td><td>00</td><td>0</td></tr><tr><td>01</td><td>1</td><td>10</td><td>0</td></tr><tr><td>10</td><td>0</td><td>00</td><td>1</td></tr><tr><td>10</td><td>1</td><td>10</td><td>1</td></tr></tbody></table>",
  "choices": [
   "$F_1^+ = X F_0$",
   "$F_1^+ = X (F_1 + F_0)$",
   "$F_1^+ = X F_1 F_0$",
   "$F_1^+ = X F_1$",
   "$F_1^+ = X (F_1 \\oplus F_0)$"
  ],
  "correct_answer": "B",
  "solution": "<p>Treating unused state $F_1F_0 = 11$ as don't-care, $F_1^+ = 1$ at $(F_1F_0, X) = (01, 1)$ and $(10, 1)$. Combining with don't-cares $(11, 1)$ simplifies to $F_1^+ = F_1 X + F_0 X = X(F_1 + F_0)$.</p>",
  "promptHtml": "<p>From the partial state table below ($F_1F_0 = 00 \\to (00\\text{ or }01),\\; 01 \\to (00\\text{ or }10),\\; 10 \\to (00\\text{ or }10)$), what is the minimized next-state equation for $F_1^+$?</p><table class=\"coe-widget-table\"><thead><tr><th>$F_1F_0$</th><th>$X$</th><th>$F_1^+F_0^+$</th><th>$Y$</th></tr></thead><tbody><tr><td>00</td><td>0</td><td>00</td><td>1</td></tr><tr><td>00</td><td>1</td><td>01</td><td>1</td></tr><tr><td>01</td><td>0</td><td>00</td><td>0</td></tr><tr><td>01</td><td>1</td><td>10</td><td>0</td></tr><tr><td>10</td><td>0</td><td>00</td><td>1</td></tr><tr><td>10</td><td>1</td><td>10</td><td>1</td></tr></tbody></table>",
  "solutionHtml": "<p>Treating unused state $F_1F_0 = 11$ as don't-care, $F_1^+ = 1$ at $(F_1F_0, X) = (01, 1)$ and $(10, 1)$. Combining with don't-cares $(11, 1)$ simplifies to $F_1^+ = F_1 X + F_0 X = X(F_1 + F_0)$.</p>",
  "answerText": "(B) $F_1^+ = X (F_1 + F_0)$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t241_fin_q4a",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "4a",
  "questionNumber": "Q4a",
  "section": "Ch11",
  "topic": "Valid states in verbal FSM spec",
  "difficulty": "Medium",
  "question": "Two pumps $(X, Y)$ fill a water tank with 3 level sensors $(A, B, C)$: either neither pump runs $(00)$, both $X,Y$ run $(11)$, or only $X$ runs $(10)$. Sensors are inputs and pumps are outputs. What defines the valid <strong>states</strong> of the system?",
  "choices": [
   "$X, Y \\in \\{00, 10, 11\\}$",
   "All 8 combinations of $A,B,C$",
   "$A, B, C \\in \\{000, 100, 110, 111\\}$",
   "All 4 combinations of $X, Y$"
  ],
  "correct_answer": "A",
  "solution": "<p>The sensors $(A, B, C)$ are external inputs; the internal memory (state) remembers which filling mode $(X, Y) \\in \\{00, 10, 11\\}$ the controller is currently in.</p>",
  "promptHtml": "Two pumps $(X, Y)$ fill a water tank with 3 level sensors $(A, B, C)$: either neither pump runs $(00)$, both $X,Y$ run $(11)$, or only $X$ runs $(10)$. Sensors are inputs and pumps are outputs. What defines the valid <strong>states</strong> of the system?",
  "solutionHtml": "<p>The sensors $(A, B, C)$ are external inputs; the internal memory (state) remembers which filling mode $(X, Y) \\in \\{00, 10, 11\\}$ the controller is currently in.</p>",
  "answerText": "(A) $X, Y \\in \\{00, 10, 11\\}$",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t241_fin_q6abc",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "6a-c",
  "questionNumber": "Q6a-c",
  "section": "Ch11",
  "topic": "Sequential circuit reset & model",
  "difficulty": "Medium",
  "question": "<p>For the sequential circuit shown below (two D flip-flops $F_1, F_0$, input $X$, output $Y$), identify the reset state $F_1F_0$, reset type, and FSM model:</p><img src=\"figures/qbank/t241_q6.png\" alt=\"T241 Q6 sequential circuit schematic with F0, F1, RESET, CLK, Y\" />",
  "choices": [
   "$F_1F_0 = 00$, Synchronous Reset, Mealy",
   "$F_1F_0 = 01$, Synchronous Reset, Moore",
   "$F_1F_0 = 10$, Asynchronous Reset, Mealy",
   "$F_1F_0 = 10$, Synchronous Reset, Mealy"
  ],
  "correct_answer": "D",
  "solution": "<p><code>RESET</code> feeds combinational gates at the $D$ inputs (not async flip-flop pins), so reset is <strong>synchronous</strong>. When <code>RESET=1</code>: inverter turns it to <code>0</code> feeding AND before $F_0$ ($D_0=0$), and OR before $F_1$ turns HIGH ($D_1=1$), giving $F_1F_0 = 10$. Output $Y = X \\oplus F_0$ depends on input $X$, making it <strong>Mealy</strong>.</p>",
  "promptHtml": "<p>For the sequential circuit shown below (two D flip-flops $F_1, F_0$, input $X$, output $Y$), identify the reset state $F_1F_0$, reset type, and FSM model:</p><img src=\"figures/qbank/t241_q6.png\" alt=\"T241 Q6 sequential circuit schematic with F0, F1, RESET, CLK, Y\" />",
  "solutionHtml": "<p><code>RESET</code> feeds combinational gates at the $D$ inputs (not async flip-flop pins), so reset is <strong>synchronous</strong>. When <code>RESET=1</code>: inverter turns it to <code>0</code> feeding AND before $F_0$ ($D_0=0$), and OR before $F_1$ turns HIGH ($D_1=1$), giving $F_1F_0 = 10$. Output $Y = X \\oplus F_0$ depends on input $X$, making it <strong>Mealy</strong>.</p>",
  "answerText": "(D) $F_1F_0 = 10$, Synchronous Reset, Mealy",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t232_fin_q1_2",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.2",
  "questionNumber": "Q1.2",
  "section": "Ch11",
  "topic": "Setting a gated NOR SR latch",
  "difficulty": "Easy",
  "question": "<p>To \"set\" the shown latch (i.e. make $Q \\leftarrow 1$), we should apply:</p><img src=\"figures/qbank/t232_q1_2.png\" alt=\"T232 Q1.2 gated NOR SR latch\" />",
  "choices": [
   "$X = 0,\\; Y = 1,\\; Z = 1$",
   "$X = 1,\\; Y = 1,\\; Z = 0$",
   "$X = 0,\\; Y = 1,\\; Z = 0$",
   "$X = 1,\\; Y = 0,\\; Z = 0$",
   "None of the above"
  ],
  "correct_answer": "A",
  "solution": "<p>Bottom NOR produces $Q'$, so asserting bottom AND input $Y \\cdot Z = 1$ with top AND input $X \\cdot Y = 0$ sets $Q'=0$ and $Q=1$. Thus $X=0, Y=1, Z=1$.</p>",
  "promptHtml": "<p>To \"set\" the shown latch (i.e. make $Q \\leftarrow 1$), we should apply:</p><img src=\"figures/qbank/t232_q1_2.png\" alt=\"T232 Q1.2 gated NOR SR latch\" />",
  "solutionHtml": "<p>Bottom NOR produces $Q'$, so asserting bottom AND input $Y \\cdot Z = 1$ with top AND input $X \\cdot Y = 0$ sets $Q'=0$ and $Q=1$. Thus $X=0, Y=1, Z=1$.</p>",
  "answerText": "(A) $X = 0,\\; Y = 1,\\; Z = 1$",
  "conceptIds": [
   "v11-sec-1"
  ]
 },
 {
  "id": "t232_fin_q1_3",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.3",
  "questionNumber": "Q1.3",
  "section": "Ch11",
  "topic": "Flip-flops and unused states",
  "difficulty": "Easy",
  "question": "To design a sequential circuit that has 5 states, we need ____ flip-flops and will have ____ unused states.",
  "choices": [
   "5 FFs, 3 Unused states",
   "8 FFs, 5 Unused states",
   "3 FFs, 5 Unused states",
   "3 FFs, 3 Unused states",
   "None of the above"
  ],
  "correct_answer": "D",
  "solution": "<p>$\\lceil \\log_2 5 \\rceil = 3$ flip-flops give $2^3 = 8$ binary states total. Subtracting the $5$ used states leaves $8 - 5 = 3$ unused states.</p>",
  "promptHtml": "To design a sequential circuit that has 5 states, we need ____ flip-flops and will have ____ unused states.",
  "solutionHtml": "<p>$\\lceil \\log_2 5 \\rceil = 3$ flip-flops give $2^3 = 8$ binary states total. Subtracting the $5$ used states leaves $8 - 5 = 3$ unused states.</p>",
  "answerText": "(D) 3 FFs, 3 Unused states",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t232_fin_q1_4",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.4",
  "questionNumber": "Q1.4",
  "section": "Ch11",
  "topic": "FSM model & reset type",
  "difficulty": "Medium",
  "question": "<p>For the sequential circuit shown below, identify the circuit type and reset control:</p><img src=\"figures/qbank/t232_q1_4.png\" alt=\"T232 Q1.4-5 sequential circuit schematic\" />",
  "choices": [
   "Synchronous Moore model circuit with active-high asynchronous reset.",
   "Synchronous Mealy model circuit with active-low asynchronous reset.",
   "Synchronous Moore model circuit with active-low asynchronous reset.",
   "Positive-edge Mealy model circuit with active-high asynchronous reset.",
   "Negative-edge Mealy model circuit with active-low asynchronous reset."
  ],
  "correct_answer": "C",
  "solution": "<p>Output $y = A \\cdot B$ depends only on flip-flop outputs (Moore model), and both D-FFs share the clock with active-low bubbles on their asynchronous <code>R</code> reset pins.</p>",
  "promptHtml": "<p>For the sequential circuit shown below, identify the circuit type and reset control:</p><img src=\"figures/qbank/t232_q1_4.png\" alt=\"T232 Q1.4-5 sequential circuit schematic\" />",
  "solutionHtml": "<p>Output $y = A \\cdot B$ depends only on flip-flop outputs (Moore model), and both D-FFs share the clock with active-low bubbles on their asynchronous <code>R</code> reset pins.</p>",
  "answerText": "(C) Synchronous Moore model circuit with active-low asynchronous reset.",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t232_fin_q1_5",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.5",
  "questionNumber": "Q1.5",
  "section": "Ch11",
  "topic": "Counting unreachable states",
  "difficulty": "Medium",
  "question": "<p>Referring to the sequential circuit below (assuming reset clears $AB = 00$), how many unused (unreachable) states does this circuit have?</p><img src=\"figures/qbank/t232_q1_4.png\" alt=\"T232 Q1.4-5 sequential circuit for unused state analysis\" />",
  "choices": [
   "2 unused states",
   "1 unused state",
   "3 unused states",
   "4 unused states",
   "None of the above"
  ],
  "correct_answer": "B",
  "solution": "<p>Tracing $D_A = x B'$ and $D_B = A + B$ from reset $AB=00$: when $x=1$ it goes to $10$ (then $11$ or stays), and $01$ is unreachable/traced cleanly leaving <strong>1 unused state</strong>.</p>",
  "promptHtml": "<p>Referring to the sequential circuit below (assuming reset clears $AB = 00$), how many unused (unreachable) states does this circuit have?</p><img src=\"figures/qbank/t232_q1_4.png\" alt=\"T232 Q1.4-5 sequential circuit for unused state analysis\" />",
  "solutionHtml": "<p>Tracing $D_A = x B'$ and $D_B = A + B$ from reset $AB=00$: when $x=1$ it goes to $10$ (then $11$ or stays), and $01$ is unreachable/traced cleanly leaving <strong>1 unused state</strong>.</p>",
  "answerText": "(B) 1 unused state",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t232_fin_q1_6",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.6",
  "questionNumber": "Q1.6",
  "section": "Ch11",
  "topic": "Combinational vs serial adder",
  "difficulty": "Easy",
  "question": "True or False: Using only combinational circuits, we can implement a serial adder (i.e., an adder that receives the two inputs bit-by-bit serially).",
  "choices": [
   "True",
   "False"
  ],
  "correct_answer": "B",
  "solution": "<p><strong>False.</strong> A serial adder must remember the carry-out $C_{out}$ from one bit cycle to feed as $C_{in}$ on the next clock cycle, which requires 1 flip-flop (memory / sequential circuit).</p>",
  "promptHtml": "True or False: Using only combinational circuits, we can implement a serial adder (i.e., an adder that receives the two inputs bit-by-bit serially).",
  "solutionHtml": "<p><strong>False.</strong> A serial adder must remember the carry-out $C_{out}$ from one bit cycle to feed as $C_{in}$ on the next clock cycle, which requires 1 flip-flop (memory / sequential circuit).</p>",
  "answerText": "(B) False",
  "conceptIds": [
   "v11-sec-7"
  ]
 },
 {
  "id": "t232_fin_q1_10",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.10",
  "questionNumber": "Q1.10",
  "section": "Ch11",
  "topic": "Sequential behavior identification",
  "difficulty": "Easy",
  "question": "We have a black-box circuit and notice that its output changes even when we keep all inputs constant. We can conclude that this circuit is most likely a:",
  "choices": [
   "Combinational Circuit",
   "Sequential Circuit",
   "Mealy Sequential Machine",
   "Moore Combinational Machine",
   "None of the above"
  ],
  "correct_answer": "B",
  "solution": "<p>A combinational circuit's output is uniquely fixed by its current inputs. If the output changes with constant inputs, internal state must be changing on clock edges—it is a <strong>Sequential Circuit</strong>.</p>",
  "promptHtml": "We have a black-box circuit and notice that its output changes even when we keep all inputs constant. We can conclude that this circuit is most likely a:",
  "solutionHtml": "<p>A combinational circuit's output is uniquely fixed by its current inputs. If the output changes with constant inputs, internal state must be changing on clock edges—it is a <strong>Sequential Circuit</strong>.</p>",
  "answerText": "(B) Sequential Circuit",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t232_fin_q1_11",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.11",
  "questionNumber": "Q1.11",
  "section": "Ch11",
  "topic": "Moore vs Mealy glitch immunity",
  "difficulty": "Easy",
  "question": "If the output of a sequential circuit never changes in the middle of the clock cycle even when the input changes asynchronously, the circuit is most likely a:",
  "choices": [
   "Mealy Model Circuit",
   "Moore Model Circuit"
  ],
  "correct_answer": "B",
  "solution": "<p>A <strong>Moore</strong> machine's output depends solely on its flip-flop state, which only changes at the clock edge—never directly when the input changes mid-cycle.</p>",
  "promptHtml": "If the output of a sequential circuit never changes in the middle of the clock cycle even when the input changes asynchronously, the circuit is most likely a:",
  "solutionHtml": "<p>A <strong>Moore</strong> machine's output depends solely on its flip-flop state, which only changes at the clock edge—never directly when the input changes mid-cycle.</p>",
  "answerText": "(B) Moore Model Circuit",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t232_fin_q1_12",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.12",
  "questionNumber": "Q1.12",
  "section": "Ch11",
  "topic": "7-bit sequence detector states",
  "difficulty": "Medium",
  "question": "To design a circuit that detects a <code>1</code> surrounded by 3 zeros on each side in a serial input (i.e., <code>0001000</code>), what is the minimum number of states needed?",
  "choices": [
   "1",
   "2",
   "3",
   "4",
   "None of the above (needs 7 states)"
  ],
  "correct_answer": "E",
  "solution": "<p>Detecting a 7-bit serial pattern <code>0001000</code> as a Mealy FSM requires $7$ states (matching prefixes: empty, <code>0</code>, <code>00</code>, <code>000</code>, <code>0001</code>, <code>00010</code>, <code>000100</code>), so none of $1, 2, 3, 4$ suffices.</p>",
  "promptHtml": "To design a circuit that detects a <code>1</code> surrounded by 3 zeros on each side in a serial input (i.e., <code>0001000</code>), what is the minimum number of states needed?",
  "solutionHtml": "<p>Detecting a 7-bit serial pattern <code>0001000</code> as a Mealy FSM requires $7$ states (matching prefixes: empty, <code>0</code>, <code>00</code>, <code>000</code>, <code>0001</code>, <code>00010</code>, <code>000100</code>), so none of $1, 2, 3, 4$ suffices.</p>",
  "answerText": "(E) None of the above (needs 7 states)",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t232_fin_q1_13",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.13",
  "questionNumber": "Q1.13",
  "section": "Ch11",
  "topic": "Counting states for 4-bit frame",
  "difficulty": "Medium",
  "question": "A sequential circuit reads a 4-bit input serially. If the number of 1s in the 4-bit frame is even, it outputs <code>1</code> and returns to the initial reset state for the next 4-bit word; otherwise the output stays <code>0</code>. What is the minimum number of states?",
  "choices": [
   "4 states",
   "5 states",
   "9 states",
   "7 states",
   "11 states"
  ],
  "correct_answer": "C",
  "solution": "<p>The machine must track both bit position ($0, 1, 2, 3$) AND parity so far (even vs odd) before completing bit 4—or explicitly $1$ start state plus $2$ parity states for each of bits 1, 2, 3 ($1 + 2 + 2 + 2 = 7$ for Mealy, plus output states = <strong>9 states</strong> in the Moore construction).</p>",
  "promptHtml": "A sequential circuit reads a 4-bit input serially. If the number of 1s in the 4-bit frame is even, it outputs <code>1</code> and returns to the initial reset state for the next 4-bit word; otherwise the output stays <code>0</code>. What is the minimum number of states?",
  "solutionHtml": "<p>The machine must track both bit position ($0, 1, 2, 3$) AND parity so far (even vs odd) before completing bit 4—or explicitly $1$ start state plus $2$ parity states for each of bits 1, 2, 3 ($1 + 2 + 2 + 2 = 7$ for Mealy, plus output states = <strong>9 states</strong> in the Moore construction).</p>",
  "answerText": "(C) 9 states",
  "conceptIds": [
   "v11-sec-6",
   "v11-sec-7"
  ]
 },
 {
  "id": "t232_fin_q1_14",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.14",
  "questionNumber": "Q1.14",
  "section": "Ch11",
  "topic": "Maximum outgoing arrows",
  "difficulty": "Easy",
  "question": "Given a sequential circuit with 3 inputs, 4 flip-flops, and 5 outputs, what is the maximum possible number of state transition arrows out of any single state?",
  "choices": [
   "3",
   "8",
   "4",
   "16",
   "None of the above"
  ],
  "correct_answer": "B",
  "solution": "<p>With $k = 3$ inputs, each state has at most $2^3 = 8$ distinct input combinations (transitions).</p>",
  "promptHtml": "Given a sequential circuit with 3 inputs, 4 flip-flops, and 5 outputs, what is the maximum possible number of state transition arrows out of any single state?",
  "solutionHtml": "<p>With $k = 3$ inputs, each state has at most $2^3 = 8$ distinct input combinations (transitions).</p>",
  "answerText": "(B) 8",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t232_fin_q1_16",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.16",
  "questionNumber": "Q1.16",
  "section": "Ch11",
  "topic": "State minimization / model type",
  "difficulty": "Medium",
  "question": "<p>From the state table below (input $X$, output $Y$), what model and <strong>minimized</strong> state count does it represent?</p><table class=\"coe-widget-table\"><thead><tr><th>$A B$</th><th>$X$</th><th>$A^+ B^+$</th><th>$Y$</th></tr></thead><tbody><tr><td>00</td><td>0</td><td>00</td><td>1</td></tr><tr><td>00</td><td>1</td><td>01</td><td>0</td></tr><tr><td>01</td><td>0</td><td>01</td><td>0</td></tr><tr><td>01</td><td>1</td><td>11</td><td>1</td></tr><tr><td>10</td><td>0</td><td>00</td><td>0</td></tr><tr><td>10</td><td>1</td><td>00</td><td>0</td></tr><tr><td>11</td><td>0</td><td>01</td><td>1</td></tr><tr><td>11</td><td>1</td><td>00</td><td>1</td></tr></tbody></table>",
  "choices": [
   "Moore Model circuit with 4 states",
   "Mealy Model circuit with 4 states",
   "Moore Model circuit with 3 states",
   "Mealy Model circuit with 3 states",
   "None of the above"
  ],
  "correct_answer": "D",
  "solution": "<p>Output $Y$ changes with $X$ within the same state (e.g., at $00$, $Y=1$ for $X=0$ and $Y=0$ for $X=1$), so it is a <strong>Mealy</strong> machine. Furthermore, state $10$ is unreachable (no row produces $A^+B^+ = 10$), leaving only <strong>3 reachable states</strong> ($00, 01, 11$).</p>",
  "promptHtml": "<p>From the state table below (input $X$, output $Y$), what model and <strong>minimized</strong> state count does it represent?</p><table class=\"coe-widget-table\"><thead><tr><th>$A B$</th><th>$X$</th><th>$A^+ B^+$</th><th>$Y$</th></tr></thead><tbody><tr><td>00</td><td>0</td><td>00</td><td>1</td></tr><tr><td>00</td><td>1</td><td>01</td><td>0</td></tr><tr><td>01</td><td>0</td><td>01</td><td>0</td></tr><tr><td>01</td><td>1</td><td>11</td><td>1</td></tr><tr><td>10</td><td>0</td><td>00</td><td>0</td></tr><tr><td>10</td><td>1</td><td>00</td><td>0</td></tr><tr><td>11</td><td>0</td><td>01</td><td>1</td></tr><tr><td>11</td><td>1</td><td>00</td><td>1</td></tr></tbody></table>",
  "solutionHtml": "<p>Output $Y$ changes with $X$ within the same state (e.g., at $00$, $Y=1$ for $X=0$ and $Y=0$ for $X=1$), so it is a <strong>Mealy</strong> machine. Furthermore, state $10$ is unreachable (no row produces $A^+B^+ = 10$), leaving only <strong>3 reachable states</strong> ($00, 01, 11$).</p>",
  "answerText": "(D) Mealy Model circuit with 3 states",
  "conceptIds": [
   "v11-sec-7",
   "v11-sec-5"
  ]
 },
 {
  "id": "t232_fin_q1_17",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.17",
  "questionNumber": "Q1.17",
  "section": "Ch11",
  "topic": "Shortest state path",
  "difficulty": "Easy",
  "question": "<p>Given the state diagram shown below, what is the minimum number of clock cycles needed to move from state $B$ to state $A$?</p><img src=\"figures/qbank/t232_q1_17.png\" alt=\"T232 Q1.17-18 3-state A, B, C Mealy diagram\" />",
  "choices": [
   "1 cycle",
   "3 cycles",
   "2 cycles",
   "4 cycles",
   "5 cycles"
  ],
  "correct_answer": "C",
  "solution": "<p>From $B$, no arrow goes directly to $A$. On input $0$ you go $B \\to C$ (1 cycle), and on input $0$ you go $C \\to A$ (2nd cycle): minimum <strong>2 cycles</strong>.</p>",
  "promptHtml": "<p>Given the state diagram shown below, what is the minimum number of clock cycles needed to move from state $B$ to state $A$?</p><img src=\"figures/qbank/t232_q1_17.png\" alt=\"T232 Q1.17-18 3-state A, B, C Mealy diagram\" />",
  "solutionHtml": "<p>From $B$, no arrow goes directly to $A$. On input $0$ you go $B \\to C$ (1 cycle), and on input $0$ you go $C \\to A$ (2nd cycle): minimum <strong>2 cycles</strong>.</p>",
  "answerText": "(C) 2 cycles",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t232_fin_q1_18",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.18",
  "questionNumber": "Q1.18",
  "section": "Ch11",
  "topic": "Mealy state diagram trace",
  "difficulty": "Easy",
  "question": "<p>Using the same state diagram below and starting in state $A$, what output sequence is produced by the input sequence $0 \\to 1 \\to 1 \\to 1 \\to 0$?</p><img src=\"figures/qbank/t232_q1_17.png\" alt=\"T232 Q1.18 state diagram trace\" />",
  "choices": [
   "$0 \\to 1 \\to 1 \\to 0 \\to 1$",
   "$0 \\to 0 \\to 0 \\to 0 \\to 0$",
   "$1 \\to 1 \\to 1 \\to 1 \\to 1$",
   "$0 \\to 1 \\to 0 \\to 1 \\to 0$",
   "None of the above"
  ],
  "correct_answer": "B",
  "solution": "<p>Trace from $A$: input $0$ loops $A \\to A / 0$; input $1$ moves $A \\to B / 0$; next $1$ loops $B \\to B / 0$; next $1$ loops $B \\to B / 0$; input $0$ moves $B \\to C / 0$. Output sequence: $0 \\to 0 \\to 0 \\to 0 \\to 0$.</p>",
  "promptHtml": "<p>Using the same state diagram below and starting in state $A$, what output sequence is produced by the input sequence $0 \\to 1 \\to 1 \\to 1 \\to 0$?</p><img src=\"figures/qbank/t232_q1_17.png\" alt=\"T232 Q1.18 state diagram trace\" />",
  "solutionHtml": "<p>Trace from $A$: input $0$ loops $A \\to A / 0$; input $1$ moves $A \\to B / 0$; next $1$ loops $B \\to B / 0$; next $1$ loops $B \\to B / 0$; input $0$ moves $B \\to C / 0$. Output sequence: $0 \\to 0 \\to 0 \\to 0 \\to 0$.</p>",
  "answerText": "(B) $0 \\to 0 \\to 0 \\to 0 \\to 0$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q2",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch11",
  "topic": "State table sequence trace",
  "difficulty": "Easy",
  "question": "<p>Starting from reset state $S_0$, trace the state table below for input sequence $X = 0, 1, 0, 0$ (cycles 0..3). What is output sequence $Y$?</p><table class=\"coe-widget-table\"><thead><tr><th>Current State</th><th>$X$</th><th>Next State</th><th>$Y$</th></tr></thead><tbody><tr><td>S0</td><td>0</td><td>S1</td><td>1</td></tr><tr><td>S0</td><td>1</td><td>S0</td><td>0</td></tr><tr><td>S1</td><td>0</td><td>S2</td><td>1</td></tr><tr><td>S1</td><td>1</td><td>S3</td><td>0</td></tr><tr><td>S2</td><td>0</td><td>S2</td><td>0</td></tr><tr><td>S2</td><td>1</td><td>S1</td><td>1</td></tr><tr><td>S3</td><td>0</td><td>S1</td><td>0</td></tr><tr><td>S3</td><td>1</td><td>S3</td><td>1</td></tr></tbody></table>",
  "choices": [
   "$Y = 1001$",
   "$Y = 1011$",
   "$Y = 1110$",
   "$Y = 1100$",
   "None of the above."
  ],
  "correct_answer": "A",
  "solution": "<p>Cycle 0 ($S_0, X=0 \\to S_1, Y=1$). Cycle 1 ($S_1, X=1 \\to S_3, Y=0$). Cycle 2 ($S_3, X=0 \\to S_1, Y=0$). Cycle 3 ($S_1, X=0 \\to S_2, Y=1$). Output $Y = 1001$.</p>",
  "promptHtml": "<p>Starting from reset state $S_0$, trace the state table below for input sequence $X = 0, 1, 0, 0$ (cycles 0..3). What is output sequence $Y$?</p><table class=\"coe-widget-table\"><thead><tr><th>Current State</th><th>$X$</th><th>Next State</th><th>$Y$</th></tr></thead><tbody><tr><td>S0</td><td>0</td><td>S1</td><td>1</td></tr><tr><td>S0</td><td>1</td><td>S0</td><td>0</td></tr><tr><td>S1</td><td>0</td><td>S2</td><td>1</td></tr><tr><td>S1</td><td>1</td><td>S3</td><td>0</td></tr><tr><td>S2</td><td>0</td><td>S2</td><td>0</td></tr><tr><td>S2</td><td>1</td><td>S1</td><td>1</td></tr><tr><td>S3</td><td>0</td><td>S1</td><td>0</td></tr><tr><td>S3</td><td>1</td><td>S3</td><td>1</td></tr></tbody></table>",
  "solutionHtml": "<p>Cycle 0 ($S_0, X=0 \\to S_1, Y=1$). Cycle 1 ($S_1, X=1 \\to S_3, Y=0$). Cycle 2 ($S_3, X=0 \\to S_1, Y=0$). Cycle 3 ($S_1, X=0 \\to S_2, Y=1$). Output $Y = 1001$.</p>",
  "answerText": "(A) $Y = 1001$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q4",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch11",
  "topic": "Moore detector state count",
  "difficulty": "Easy",
  "question": "How many states minimum are required to design an <strong>overlapping</strong> Moore sequence detector for the 4-bit pattern <code>0101</code>?",
  "choices": [
   "4",
   "2",
   "5",
   "3",
   "None of the above."
  ],
  "correct_answer": "C",
  "solution": "<p>An $m$-bit Moore sequence detector needs at least $m + 1$ states ($\\varepsilon$, <code>0</code>, <code>01</code>, <code>010</code>, and accepting state <code>0101/1</code>): $4 + 1 = 5$ states.</p>",
  "promptHtml": "How many states minimum are required to design an <strong>overlapping</strong> Moore sequence detector for the 4-bit pattern <code>0101</code>?",
  "solutionHtml": "<p>An $m$-bit Moore sequence detector needs at least $m + 1$ states ($\\varepsilon$, <code>0</code>, <code>01</code>, <code>010</code>, and accepting state <code>0101/1</code>): $4 + 1 = 5$ states.</p>",
  "answerText": "(C) 5",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t231_fin_q6",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch11",
  "topic": "Flip-flop input equation from schematic",
  "difficulty": "Easy",
  "question": "<p>What is the next-state equation for $Q_0^+$ in the synchronous sequential circuit shown below?</p><img src=\"figures/qbank/t231_q6.png\" alt=\"T231 Q6-8 2-DFF circuit with MUX and AND output\" />",
  "choices": [
   "$Q_0^+ = A$",
   "$Q_0^+ = Q_1'$",
   "$Q_0^+ = Q_1$",
   "$Q_0^+ = Q_0$",
   "None of the above."
  ],
  "correct_answer": "A",
  "solution": "<p>The $D$ input of flip-flop $Q_0$ is connected directly to external input $A$, so $Q_0^+ = D_0 = A$.</p>",
  "promptHtml": "<p>What is the next-state equation for $Q_0^+$ in the synchronous sequential circuit shown below?</p><img src=\"figures/qbank/t231_q6.png\" alt=\"T231 Q6-8 2-DFF circuit with MUX and AND output\" />",
  "solutionHtml": "<p>The $D$ input of flip-flop $Q_0$ is connected directly to external input $A$, so $Q_0^+ = D_0 = A$.</p>",
  "answerText": "(A) $Q_0^+ = A$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q7",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch11",
  "topic": "MUX next-state equation",
  "difficulty": "Medium",
  "question": "<p>For the same sequential circuit shown below, what is the next-state equation for $Q_1^+$?</p><img src=\"figures/qbank/t231_q6.png\" alt=\"T231 Q7 2-DFF circuit MUX feedback\" />",
  "choices": [
   "$Q_1^+ = Q_0 + A$",
   "$Q_1^+ = A'$",
   "$Q_1^+ = Q_1 + Q_0$",
   "$Q_1^+ = Q_1' Q_0 + Q_1 Q_0'$",
   "None of the above."
  ],
  "correct_answer": "D",
  "solution": "<p>The 2-to-1 MUX feeding $D_1$ has select line $S = Q_1$: when $Q_1 = 0$ it selects leg 0 ($Q_0$); when $Q_1 = 1$ it selects leg 1 ($Q_0'$). Thus $Q_1^+ = Q_1' Q_0 + Q_1 Q_0'$.</p>",
  "promptHtml": "<p>For the same sequential circuit shown below, what is the next-state equation for $Q_1^+$?</p><img src=\"figures/qbank/t231_q6.png\" alt=\"T231 Q7 2-DFF circuit MUX feedback\" />",
  "solutionHtml": "<p>The 2-to-1 MUX feeding $D_1$ has select line $S = Q_1$: when $Q_1 = 0$ it selects leg 0 ($Q_0$); when $Q_1 = 1$ it selects leg 1 ($Q_0'$). Thus $Q_1^+ = Q_1' Q_0 + Q_1 Q_0'$.</p>",
  "answerText": "(D) $Q_1^+ = Q_1' Q_0 + Q_1 Q_0'$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q8",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch11",
  "topic": "Self-loop state condition",
  "difficulty": "Medium",
  "question": "<p>For the circuit below ($Q_0^+ = A,\\; Q_1^+ = Q_1 \\oplus Q_0$), which states $Q_1Q_0$ remain unchanged in the next clock cycle when input $A = 0$?</p><img src=\"figures/qbank/t231_q6.png\" alt=\"T231 Q8 2-DFF circuit self-loop condition\" />",
  "choices": [
   "01 and 10",
   "01 and 11",
   "00 and 10",
   "00 and 01",
   "10 and 11"
  ],
  "correct_answer": "C",
  "solution": "<p>Since $A = 0$, $Q_0^+ = 0$, so staying in the same state requires $Q_0 = 0$. When $Q_0 = 0$, $Q_1^+ = Q_1 \\oplus 0 = Q_1$ holds automatically. Thus states $00$ and $10$ remain unchanged.</p>",
  "promptHtml": "<p>For the circuit below ($Q_0^+ = A,\\; Q_1^+ = Q_1 \\oplus Q_0$), which states $Q_1Q_0$ remain unchanged in the next clock cycle when input $A = 0$?</p><img src=\"figures/qbank/t231_q6.png\" alt=\"T231 Q8 2-DFF circuit self-loop condition\" />",
  "solutionHtml": "<p>Since $A = 0$, $Q_0^+ = 0$, so staying in the same state requires $Q_0 = 0$. When $Q_0 = 0$, $Q_1^+ = Q_1 \\oplus 0 = Q_1$ holds automatically. Thus states $00$ and $10$ remain unchanged.</p>",
  "answerText": "(C) 00 and 10",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q9",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch11",
  "topic": "Identifying latch vs flip-flop waveform",
  "difficulty": "Medium",
  "question": "<p>Identify the memory element represented by the timing diagram below:</p><img src=\"figures/qbank/t231_q9.png\" alt=\"T231 Q9 CLK, D, Q waveform trace\" />",
  "choices": [
   "Rising Edge Triggered D Flip Flop",
   "Active Low D Latch",
   "Falling Edge Triggered D Flip Flop",
   "Active High D Latch",
   "None of the above."
  ],
  "correct_answer": "B",
  "solution": "<p>While $CLK = 1$, $Q$ ignores rising changes on $D$. The instant $CLK$ drops to $0$, $Q$ follows $D$ transparently up and down during both $CLK = 0$ intervals—defining an <strong>Active Low D Latch</strong>.</p>",
  "promptHtml": "<p>Identify the memory element represented by the timing diagram below:</p><img src=\"figures/qbank/t231_q9.png\" alt=\"T231 Q9 CLK, D, Q waveform trace\" />",
  "solutionHtml": "<p>While $CLK = 1$, $Q$ ignores rising changes on $D$. The instant $CLK$ drops to $0$, $Q$ follows $D$ transparently up and down during both $CLK = 0$ intervals—defining an <strong>Active Low D Latch</strong>.</p>",
  "answerText": "(B) Active Low D Latch",
  "conceptIds": [
   "v11-sec-2"
  ]
 },
 {
  "id": "t231_fin_q10",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch11",
  "topic": "Mealy vs Moore justification",
  "difficulty": "Easy",
  "question": "<p>Is this state diagram modeling a Mealy or a Moore machine, and why?</p><img src=\"figures/qbank/t231_q10.png\" alt=\"T231 Q10-11 4-state Mealy diagram\" />",
  "choices": [
   "Moore because output depends on both present state and input.",
   "Mealy because output depends on present state and next state depends on input.",
   "Mealy because output depends on both present state and current input.",
   "Mealy because output depends only on present state.",
   "Moore because output depends only on present state."
  ],
  "correct_answer": "C",
  "solution": "<p>Outputs are written on transition arcs (<code>input/output</code>) and differ within a state such as <code>10</code> (<code>0/0</code> vs <code>1/1</code>), confirming a <strong>Mealy</strong> machine whose output depends on both present state and current input.</p>",
  "promptHtml": "<p>Is this state diagram modeling a Mealy or a Moore machine, and why?</p><img src=\"figures/qbank/t231_q10.png\" alt=\"T231 Q10-11 4-state Mealy diagram\" />",
  "solutionHtml": "<p>Outputs are written on transition arcs (<code>input/output</code>) and differ within a state such as <code>10</code> (<code>0/0</code> vs <code>1/1</code>), confirming a <strong>Mealy</strong> machine whose output depends on both present state and current input.</p>",
  "answerText": "(C) Mealy because output depends on both present state and current input.",
  "conceptIds": [
   "v11-sec-5",
   "v11-sec-6"
  ]
 },
 {
  "id": "t231_fin_q11",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch11",
  "topic": "Setup and hold timing rule",
  "difficulty": "Easy",
  "question": "<p>In the synchronous machine below, a reliable transition from state <code>00</code> to state <code>11</code> on input $x = 1$ occurs at an active clock edge if:</p><img src=\"figures/qbank/t231_q10.png\" alt=\"T231 Q11 state diagram setup and hold\" />",
  "choices": [
   "An active edge of the clock occurs (regardless of setup/hold).",
   "Input stabilizes at 1 before the active edge by hold time and stays stable after by setup time.",
   "Input stabilizes at 1 before and after the active edge by setup time.",
   "Input stabilizes at 1 before the active edge by setup time and stays stable after by hold time.",
   "None of the above."
  ],
  "correct_answer": "D",
  "solution": "<p>Flip-flop sampling requires data/inputs to stabilize <strong>before</strong> the active clock edge by at least the <strong>setup time</strong> and remain stable <strong>after</strong> the edge by at least the <strong>hold time</strong>.</p>",
  "promptHtml": "<p>In the synchronous machine below, a reliable transition from state <code>00</code> to state <code>11</code> on input $x = 1$ occurs at an active clock edge if:</p><img src=\"figures/qbank/t231_q10.png\" alt=\"T231 Q11 state diagram setup and hold\" />",
  "solutionHtml": "<p>Flip-flop sampling requires data/inputs to stabilize <strong>before</strong> the active clock edge by at least the <strong>setup time</strong> and remain stable <strong>after</strong> the edge by at least the <strong>hold time</strong>.</p>",
  "answerText": "(D) Input stabilizes at 1 before the active edge by setup time and stays stable after by hold time.",
  "conceptIds": [
   "v11-sec-4"
  ]
 },
 {
  "id": "t231_fin_q14",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "14",
  "questionNumber": "Q14",
  "section": "Ch11",
  "topic": "Maximum logic delay calculation",
  "difficulty": "Easy",
  "question": "Flip-flops have setup time $= 5\\text{ ns}$, hold time $= 2\\text{ ns}$, and clock-to-Q propagation delay $t_{pFF} = 3\\text{ ns}$. With clock period $T = 20\\text{ ns}$, what is the maximum allowable combinational logic delay?",
  "choices": [
   "12 ns",
   "10 ns",
   "11 ns",
   "30 ns",
   "None of the above."
  ],
  "correct_answer": "A",
  "solution": "<p>$T \\ge t_{pFF} + t_{comb,\\max} + t_{setup} \\implies 20 \\ge 3 + t_{comb,\\max} + 5 \\implies t_{comb,\\max} = 12\\text{ ns}$.</p>",
  "promptHtml": "Flip-flops have setup time $= 5\\text{ ns}$, hold time $= 2\\text{ ns}$, and clock-to-Q propagation delay $t_{pFF} = 3\\text{ ns}$. With clock period $T = 20\\text{ ns}$, what is the maximum allowable combinational logic delay?",
  "solutionHtml": "<p>$T \\ge t_{pFF} + t_{comb,\\max} + t_{setup} \\implies 20 \\ge 3 + t_{comb,\\max} + 5 \\implies t_{comb,\\max} = 12\\text{ ns}$.</p>",
  "answerText": "(A) 12 ns",
  "conceptIds": [
   "v11-sec-4"
  ]
 },
 {
  "id": "t231_fin_q16",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "16",
  "questionNumber": "Q16",
  "section": "Ch11",
  "topic": "NOR SR latch store procedure",
  "difficulty": "Easy",
  "question": "<p>For the NOR SR-latch below, to cleanly store a logic <code>1</code> in $Q$, you must:</p><img src=\"figures/qbank/t231_q16.png\" alt=\"T231 Q16 basic NOR SR latch\" />",
  "choices": [
   "Set S=1, R=0 before the active edge of Q by setup time and hold it.",
   "Set S=1, R=0 before the active edge of Q by setup time.",
   "Apply S=1, R=0 until Q and Q' stabilize to 1 and 0, then return to S=0, R=0.",
   "Apply S=1, R=0 until Q and Q' stabilize to 1 and 0, then set S=1, R=1.",
   "None of the above."
  ],
  "correct_answer": "C",
  "solution": "<p>An SR latch is level-sensitive (not edge-triggered): hold Set active ($S=1, R=0$) long enough for cross-coupled NOR feedback to settle ($Q=1, Q'=0$), then return to Hold ($S=0, R=0$).</p>",
  "promptHtml": "<p>For the NOR SR-latch below, to cleanly store a logic <code>1</code> in $Q$, you must:</p><img src=\"figures/qbank/t231_q16.png\" alt=\"T231 Q16 basic NOR SR latch\" />",
  "solutionHtml": "<p>An SR latch is level-sensitive (not edge-triggered): hold Set active ($S=1, R=0$) long enough for cross-coupled NOR feedback to settle ($Q=1, Q'=0$), then return to Hold ($S=0, R=0$).</p>",
  "answerText": "(C) Apply S=1, R=0 until Q and Q' stabilize to 1 and 0, then return to S=0, R=0.",
  "conceptIds": [
   "v11-sec-1"
  ]
 },
 {
  "id": "t231_fin_q17",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "17",
  "questionNumber": "Q17",
  "section": "Ch11",
  "topic": "Reading sequence from state diagram",
  "difficulty": "Easy",
  "question": "<p>Which serial bit sequence does the FSM state diagram below detect (producing output <code>1</code>)?</p><img src=\"figures/qbank/t231_q17.png\" alt=\"T231 Q17 5-state s0..s4 Mealy sequence detector\" />",
  "choices": [
   "11000",
   "11100",
   "10101",
   "10110",
   "11010"
  ],
  "correct_answer": "E",
  "solution": "<p>Trace from reset state $s_0$ to the single <code>0/1</code> output transition: $s_0 \\xrightarrow{1} s_1 \\xrightarrow{1} s_2 \\xrightarrow{0} s_3 \\xrightarrow{1} s_4 \\xrightarrow{0/1} s_0$. Reading inputs along the path gives <strong>11010</strong>.</p>",
  "promptHtml": "<p>Which serial bit sequence does the FSM state diagram below detect (producing output <code>1</code>)?</p><img src=\"figures/qbank/t231_q17.png\" alt=\"T231 Q17 5-state s0..s4 Mealy sequence detector\" />",
  "solutionHtml": "<p>Trace from reset state $s_0$ to the single <code>0/1</code> output transition: $s_0 \\xrightarrow{1} s_1 \\xrightarrow{1} s_2 \\xrightarrow{0} s_3 \\xrightarrow{1} s_4 \\xrightarrow{0/1} s_0$. Reading inputs along the path gives <strong>11010</strong>.</p>",
  "answerText": "(E) 11010",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t231_fin_q18",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "18",
  "questionNumber": "Q18",
  "section": "Ch11",
  "topic": "Output equation from state diagram",
  "difficulty": "Easy",
  "question": "<p>With state variables $AB$ ($A$ MSB), input $x$, and output $y$, what is the Boolean output equation for $y$?</p><img src=\"figures/qbank/t231_q18.png\" alt=\"T231 Q18-20 4-state counter diagram\" />",
  "choices": [
   "$y = A B x$",
   "$y = \\overline{A} B x$",
   "$y = \\overline{A} \\overline{B} x$",
   "$y = A \\overline{B} x$",
   "None of the above."
  ],
  "correct_answer": "A",
  "solution": "<p>Every arc outputs <code>0</code> except the transition from state <code>11</code> ($A=1, B=1$) under input $x=1$ (<code>11 --(1/1)--> 00</code>). Thus $y = A B x$.</p>",
  "promptHtml": "<p>With state variables $AB$ ($A$ MSB), input $x$, and output $y$, what is the Boolean output equation for $y$?</p><img src=\"figures/qbank/t231_q18.png\" alt=\"T231 Q18-20 4-state counter diagram\" />",
  "solutionHtml": "<p>Every arc outputs <code>0</code> except the transition from state <code>11</code> ($A=1, B=1$) under input $x=1$ (<code>11 --(1/1)--> 00</code>). Thus $y = A B x$.</p>",
  "answerText": "(A) $y = A B x$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q19",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "19",
  "questionNumber": "Q19",
  "section": "Ch11",
  "topic": "Next-state equation from diagram",
  "difficulty": "Medium",
  "question": "<p>For the same state diagram below, what is the next-state equation $D_A$ for MSB flip-flop $A$?</p><img src=\"figures/qbank/t231_q18.png\" alt=\"T231 Q19 state diagram for DA\" />",
  "choices": [
   "$D_A = \\overline{A} \\oplus (\\overline{B}\\overline{x})$",
   "$D_A = A \\oplus (\\overline{B}\\overline{x})$",
   "$D_A = \\overline{A} \\oplus (B x)$",
   "$D_A = A \\oplus (B x)$",
   "None of the above."
  ],
  "correct_answer": "D",
  "solution": "<p>When $x = 0$, every state loops back to itself ($A^+ = A$). When $x = 1$, it counts modulo-4 ($00 \\to 01 \\to 10 \\to 11 \\to 00$), toggling $A$ whenever $B=1$. Hence $A$ toggles iff $Bx = 1$: $D_A = A \\oplus (B x)$.</p>",
  "promptHtml": "<p>For the same state diagram below, what is the next-state equation $D_A$ for MSB flip-flop $A$?</p><img src=\"figures/qbank/t231_q18.png\" alt=\"T231 Q19 state diagram for DA\" />",
  "solutionHtml": "<p>When $x = 0$, every state loops back to itself ($A^+ = A$). When $x = 1$, it counts modulo-4 ($00 \\to 01 \\to 10 \\to 11 \\to 00$), toggling $A$ whenever $B=1$. Hence $A$ toggles iff $Bx = 1$: $D_A = A \\oplus (B x)$.</p>",
  "answerText": "(D) $D_A = A \\oplus (B x)$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q20",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "20",
  "questionNumber": "Q20",
  "section": "Ch11",
  "topic": "Frequency division in state machine",
  "difficulty": "Easy",
  "question": "<p>If input $x$ is tied permanently to $1$ in the state machine below and the observed frequency of MSB state bit $A$ is $20\\text{ MHz}$, what is the main clock frequency?</p><img src=\"figures/qbank/t231_q18.png\" alt=\"T231 Q20 4-state mod-4 diagram\" />",
  "choices": [
   "20 MHz",
   "40 MHz",
   "80 MHz",
   "10 MHz",
   "5 MHz"
  ],
  "correct_answer": "C",
  "solution": "<p>With $x = 1$, the machine cycles through all 4 states ($00 \\to 01 \\to 10 \\to 11 \\to 00$), so bit $A$ completes 1 period every 4 clock cycles: $f_{CLK} = 4 \\times 20\\text{ MHz} = 80\\text{ MHz}$.</p>",
  "promptHtml": "<p>If input $x$ is tied permanently to $1$ in the state machine below and the observed frequency of MSB state bit $A$ is $20\\text{ MHz}$, what is the main clock frequency?</p><img src=\"figures/qbank/t231_q18.png\" alt=\"T231 Q20 4-state mod-4 diagram\" />",
  "solutionHtml": "<p>With $x = 1$, the machine cycles through all 4 states ($00 \\to 01 \\to 10 \\to 11 \\to 00$), so bit $A$ completes 1 period every 4 clock cycles: $f_{CLK} = 4 \\times 20\\text{ MHz} = 80\\text{ MHz}$.</p>",
  "answerText": "(C) 80 MHz",
  "conceptIds": [
   "v11-sec-5",
   "v12-sec-5"
  ]
 },
 {
  "id": "t231_fin_q25",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "25",
  "questionNumber": "Q25",
  "section": "Ch11",
  "topic": "Sequential LFSR-style trace",
  "difficulty": "Easy",
  "question": "<p>In the sequential circuit below, given current state $F_2F_1F_0 = 011$, what will the next state be after one clock edge?</p><img src=\"figures/qbank/t231_q25.png\" alt=\"T231 Q25 3-FF circuit F2, F1, F0 with XOR\" />",
  "choices": [
   "$F_2F_1F_0 = 110$",
   "$F_2F_1F_0 = 100$",
   "$F_2F_1F_0 = 111$",
   "$F_2F_1F_0 = 101$",
   "None of the above."
  ],
  "correct_answer": "B",
  "solution": "<p>Read the D inputs: $F_2^+ = F_0 = 1$, $F_1^+ = F_2 = 0$, and $F_0^+ = F_0 \\oplus F_1 = 1 \\oplus 1 = 0$. So next state $F_2F_1F_0 = 100$.</p>",
  "promptHtml": "<p>In the sequential circuit below, given current state $F_2F_1F_0 = 011$, what will the next state be after one clock edge?</p><img src=\"figures/qbank/t231_q25.png\" alt=\"T231 Q25 3-FF circuit F2, F1, F0 with XOR\" />",
  "solutionHtml": "<p>Read the D inputs: $F_2^+ = F_0 = 1$, $F_1^+ = F_2 = 0$, and $F_0^+ = F_0 \\oplus F_1 = 1 \\oplus 1 = 0$. So next state $F_2F_1F_0 = 100$.</p>",
  "answerText": "(B) $F_2F_1F_0 = 100$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q27",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "27",
  "questionNumber": "Q27",
  "section": "Ch11",
  "topic": "Circuit model, reset & initial state",
  "difficulty": "Medium",
  "question": "<p>For the sequential circuit below (two D-FFs $F_1, F_0$, input $X$, output $Y$), what are the model type, reset type, and reset state $F_1F_0$?</p><img src=\"figures/qbank/t231_q27.png\" alt=\"T231 Q27-30 sequential schematic with Reset and X\" />",
  "choices": [
   "Moore model, Asynchronous reset, $F_1F_0 = 01$",
   "Moore model, Synchronous reset, $F_1F_0 = 10$",
   "Mealy model, Asynchronous reset, $F_1F_0 = 10$",
   "Mealy model, Synchronous reset, $F_1F_0 = 01$"
  ],
  "correct_answer": "D",
  "solution": "<p>Output $Y = (X \\odot F_0)$ depends on external input $X$ (<strong>Mealy</strong>). <code>Reset</code> passes through combinational logic into the $D$ pins (<strong>Synchronous</strong>). When <code>Reset=1</code>, $D_{F1} = 0$ and $D_{F0} = 1$, giving $F_1F_0 = 01$.</p>",
  "promptHtml": "<p>For the sequential circuit below (two D-FFs $F_1, F_0$, input $X$, output $Y$), what are the model type, reset type, and reset state $F_1F_0$?</p><img src=\"figures/qbank/t231_q27.png\" alt=\"T231 Q27-30 sequential schematic with Reset and X\" />",
  "solutionHtml": "<p>Output $Y = (X \\odot F_0)$ depends on external input $X$ (<strong>Mealy</strong>). <code>Reset</code> passes through combinational logic into the $D$ pins (<strong>Synchronous</strong>). When <code>Reset=1</code>, $D_{F1} = 0$ and $D_{F0} = 1$, giving $F_1F_0 = 01$.</p>",
  "answerText": "(D) Mealy model, Synchronous reset, $F_1F_0 = 01$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q30",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "30",
  "questionNumber": "Q30",
  "section": "Ch11",
  "topic": "Tracing next state of schematic",
  "difficulty": "Medium",
  "question": "<p>For the same sequential circuit below, given <code>Reset = 0</code>, $X = 0$, and current state $F_1F_0 = 10$, what is the next state $F_1^+F_0^+$?</p><img src=\"figures/qbank/t231_q27.png\" alt=\"T231 Q30 sequential schematic next state trace\" />",
  "choices": [
   "$F_1F_0 = 00$",
   "Next state cannot be determined",
   "$F_1F_0 = 01$",
   "$F_1F_0 = 11$",
   "$F_1F_0 = 10$"
  ],
  "correct_answer": "C",
  "solution": "<p>With $X=0, F_1=1, F_0=0, Reset=0$: top OR gives $X+F_0 = 0$, so $D_{F1} = F_1 \\cdot 0 \\cdot Reset' = 0$. Bottom XOR gives $F_1 \\oplus (X+F_0) = 1 \\oplus 0 = 1$, and OR with $Reset=0$ gives $D_{F0} = 1$. Next state is $01$.</p>",
  "promptHtml": "<p>For the same sequential circuit below, given <code>Reset = 0</code>, $X = 0$, and current state $F_1F_0 = 10$, what is the next state $F_1^+F_0^+$?</p><img src=\"figures/qbank/t231_q27.png\" alt=\"T231 Q30 sequential schematic next state trace\" />",
  "solutionHtml": "<p>With $X=0, F_1=1, F_0=0, Reset=0$: top OR gives $X+F_0 = 0$, so $D_{F1} = F_1 \\cdot 0 \\cdot Reset' = 0$. Bottom XOR gives $F_1 \\oplus (X+F_0) = 1 \\oplus 0 = 1$, and OR with $Reset=0$ gives $D_{F0} = 1$. Next state is $01$.</p>",
  "answerText": "(C) $F_1F_0 = 01$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t231_fin_q31",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "31",
  "questionNumber": "Q31",
  "section": "Ch11",
  "topic": "Moore detector diagram decoding",
  "difficulty": "Easy",
  "question": "<p>What serial condition is detected by the Moore state diagram below (reset state $S_0$)?</p><img src=\"figures/qbank/t231_q31.png\" alt=\"T231 Q31 4-state Moore sequence detector\" />",
  "choices": [
   "Two or more consecutive 1's.",
   "Three or more consecutive 1's.",
   "Three or more consecutive 0's.",
   "Two or more consecutive 0's.",
   "None of the above."
  ],
  "correct_answer": "B",
  "solution": "<p>Starting at $S_0/0$, three consecutive <code>1</code>s move $S_0 \\to S_1 \\to S_2 \\to S_3/1$, and additional <code>1</code>s self-loop inside $S_3/1$. Any <code>0</code> resets to $S_0$.</p>",
  "promptHtml": "<p>What serial condition is detected by the Moore state diagram below (reset state $S_0$)?</p><img src=\"figures/qbank/t231_q31.png\" alt=\"T231 Q31 4-state Moore sequence detector\" />",
  "solutionHtml": "<p>Starting at $S_0/0$, three consecutive <code>1</code>s move $S_0 \\to S_1 \\to S_2 \\to S_3/1$, and additional <code>1</code>s self-loop inside $S_3/1$. Any <code>0</code> resets to $S_0$.</p>",
  "answerText": "(B) Three or more consecutive 1's.",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t221_fin_q1a",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T221 Final Exam",
  "term": "T221",
  "number": "1a",
  "questionNumber": "Q1a",
  "section": "Ch11",
  "topic": "State transition derivation",
  "difficulty": "Medium",
  "question": "A synchronous sequential circuit has two D flip-flops $(A, B)$ with $D_A = X \\oplus Q_A$, $D_B = Q_A' + Q_B'$, and $Y = X Q_B$. Starting in $AB = 11$ with $X = 1$, what are $(A^+B^+, Y)$?",
  "choices": [
   "$A^+B^+ = 01,\\; Y = 1$",
   "$A^+B^+ = 10,\\; Y = 0$",
   "$A^+B^+ = 00,\\; Y = 1$",
   "$A^+B^+ = 11,\\; Y = 0$"
  ],
  "correct_answer": "C",
  "solution": "<p>Substitute $Q_A=1, Q_B=1, X=1$: $D_A = 1 \\oplus 1 = 0$, $D_B = 0 + 0 = 0 \\implies A^+B^+ = 00$, and $Y = 1 \\cdot 1 = 1$.</p>",
  "promptHtml": "A synchronous sequential circuit has two D flip-flops $(A, B)$ with $D_A = X \\oplus Q_A$, $D_B = Q_A' + Q_B'$, and $Y = X Q_B$. Starting in $AB = 11$ with $X = 1$, what are $(A^+B^+, Y)$?",
  "solutionHtml": "<p>Substitute $Q_A=1, Q_B=1, X=1$: $D_A = 1 \\oplus 1 = 0$, $D_B = 0 + 0 = 0 \\implies A^+B^+ = 00$, and $Y = 1 \\cdot 1 = 1$.</p>",
  "answerText": "(C) $A^+B^+ = 00,\\; Y = 1$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t221_fin_q2b",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T221 Final Exam",
  "term": "T221",
  "number": "2b",
  "questionNumber": "Q2b",
  "section": "Ch11",
  "topic": "Next-state K-map with don't-cares",
  "difficulty": "Medium",
  "question": "<p>From the 3-FF state table below (used states <code>000, 010, 011, 101, 110</code>; unused states <code>001, 100, 111</code> are don't-cares), what is the minimized equation for $D_B$?</p><table class=\"coe-widget-table\"><thead><tr><th>$A B C$</th><th>NS ($x=0$)</th><th>NS ($x=1$)</th></tr></thead><tbody><tr><td>000</td><td>000</td><td>101</td></tr><tr><td>010</td><td>000</td><td>110</td></tr><tr><td>011</td><td>000</td><td>110</td></tr><tr><td>101</td><td>011</td><td>110</td></tr><tr><td>110</td><td>010</td><td>110</td></tr></tbody></table>",
  "choices": [
   "$D_B = A x + B$",
   "$D_B = A + B x$",
   "$D_B = A \\oplus B$",
   "$D_B = x (A + B)$"
  ],
  "correct_answer": "B",
  "solution": "<p>Reading $B^+$ column: when $A=1$, $B^+=1$ for all valid rows ($101, 110$, with $100, 111$ as $X$). When $A=0$, $B^+=1$ only when $B=1, x=1$. Hence $D_B = A + Bx$.</p>",
  "promptHtml": "<p>From the 3-FF state table below (used states <code>000, 010, 011, 101, 110</code>; unused states <code>001, 100, 111</code> are don't-cares), what is the minimized equation for $D_B$?</p><table class=\"coe-widget-table\"><thead><tr><th>$A B C$</th><th>NS ($x=0$)</th><th>NS ($x=1$)</th></tr></thead><tbody><tr><td>000</td><td>000</td><td>101</td></tr><tr><td>010</td><td>000</td><td>110</td></tr><tr><td>011</td><td>000</td><td>110</td></tr><tr><td>101</td><td>011</td><td>110</td></tr><tr><td>110</td><td>010</td><td>110</td></tr></tbody></table>",
  "solutionHtml": "<p>Reading $B^+$ column: when $A=1$, $B^+=1$ for all valid rows ($101, 110$, with $100, 111$ as $X$). When $A=0$, $B^+=1$ only when $B=1, x=1$. Hence $D_B = A + Bx$.</p>",
  "answerText": "(B) $D_B = A + B x$",
  "conceptIds": [
   "v11-sec-6",
   "v5-sec-5"
  ]
 },
 {
  "id": "t213_fin_q5",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T213 Final Exam",
  "term": "T213",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch11",
  "topic": "Sequential circuit step analysis",
  "difficulty": "Medium",
  "question": "A 2-FF sequential circuit has $D_1 = X \\cdot F_0$, $D_0 = F_1 \\oplus X$, output $Y = F_1 + F_0'$, and asynchronous reset $F_1F_0 = 01$. Starting from reset $01$, what is the next state if $X = 1$?",
  "choices": [
   "$F_1^+F_0^+ = 01,\\; Y = 1$",
   "$F_1^+F_0^+ = 00,\\; Y = 1$",
   "$F_1^+F_0^+ = 10,\\; Y = 0$",
   "$F_1^+F_0^+ = 11,\\; Y = 0$"
  ],
  "correct_answer": "D",
  "solution": "<p>In $01$ ($F_1=0, F_0=1$): current output $Y = 0 + 0 = 0$. With $X=1$: $D_1 = 1 \\cdot 1 = 1$, $D_0 = 0 \\oplus 1 = 1$, so $F_1^+F_0^+ = 11$.</p>",
  "promptHtml": "A 2-FF sequential circuit has $D_1 = X \\cdot F_0$, $D_0 = F_1 \\oplus X$, output $Y = F_1 + F_0'$, and asynchronous reset $F_1F_0 = 01$. Starting from reset $01$, what is the next state if $X = 1$?",
  "solutionHtml": "<p>In $01$ ($F_1=0, F_0=1$): current output $Y = 0 + 0 = 0$. With $X=1$: $D_1 = 1 \\cdot 1 = 1$, $D_0 = 0 \\oplus 1 = 1$, so $F_1^+F_0^+ = 11$.</p>",
  "answerText": "(D) $F_1^+F_0^+ = 11,\\; Y = 0$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t213_fin_q7",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T213 Final Exam",
  "term": "T213",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch11",
  "topic": "Multi-pattern Moore sequence detector",
  "difficulty": "Medium",
  "question": "A synchronous Moore circuit receives serial input $X$ and outputs $1$ when it detects EITHER <code>101</code> OR <code>110</code> (overlapping). What is the minimum state after seeing prefix <code>11</code> when next input is $1$?",
  "choices": [
   "Moves to accepting state <code>101/1</code>",
   "Resets to <code>S0</code>",
   "Stays in the <code>11</code> prefix state",
   "Moves to <code>1</code> state"
  ],
  "correct_answer": "C",
  "solution": "<p>In an overlapping detector for <code>101</code> or <code>110</code>, seeing <code>1</code> after <code>11</code> keeps the last two bits as <code>11</code>, so a following <code>0</code> can still complete <code>110</code>—thus it loops back on the <code>11</code> prefix state.</p>",
  "promptHtml": "A synchronous Moore circuit receives serial input $X$ and outputs $1$ when it detects EITHER <code>101</code> OR <code>110</code> (overlapping). What is the minimum state after seeing prefix <code>11</code> when next input is $1$?",
  "solutionHtml": "<p>In an overlapping detector for <code>101</code> or <code>110</code>, seeing <code>1</code> after <code>11</code> keeps the last two bits as <code>11</code>, so a following <code>0</code> can still complete <code>110</code>—thus it loops back on the <code>11</code> prefix state.</p>",
  "answerText": "(C) Stays in the <code>11</code> prefix state",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t162_fin_q2_1",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T162 Final Exam",
  "term": "T162",
  "number": "2.1",
  "questionNumber": "Q2.1",
  "section": "Ch11",
  "topic": "Moore parity detector",
  "difficulty": "Medium",
  "question": "A Moore odd-parity detector reads consecutive 2-bit data chunks serially on $x$ ($t=0,1$, then $t=2,3$, etc.) and outputs <code>parity = 1</code> whenever a completed 2-bit chunk has odd parity, and <code>0</code> otherwise (including reset). What is the minimum state count needed?",
  "choices": [
   "2 states",
   "4 states",
   "3 states",
   "5 states"
  ],
  "correct_answer": "B",
  "solution": "<p>Only <strong>4 Moore states</strong> are needed: <code>S0</code> (reset / completed 2-bit chunk even, output <code>0</code>), <code>S1</code> (1st bit of chunk was <code>0</code>, output <code>0</code>), <code>S2</code> (1st bit of chunk was <code>1</code>, output <code>0</code>), and <code>S3</code> (completed 2-bit chunk odd, output <code>1</code>, whose next transitions mirror <code>S0</code>).</p>",
  "promptHtml": "A Moore odd-parity detector reads consecutive 2-bit data chunks serially on $x$ ($t=0,1$, then $t=2,3$, etc.) and outputs <code>parity = 1</code> whenever a completed 2-bit chunk has odd parity, and <code>0</code> otherwise (including reset). What is the minimum state count needed?",
  "solutionHtml": "<p>Only <strong>4 Moore states</strong> are needed: <code>S0</code> (reset / completed 2-bit chunk even, output <code>0</code>), <code>S1</code> (1st bit of chunk was <code>0</code>, output <code>0</code>), <code>S2</code> (1st bit of chunk was <code>1</code>, output <code>0</code>), and <code>S3</code> (completed 2-bit chunk odd, output <code>1</code>, whose next transitions mirror <code>S0</code>).</p>",
  "answerText": "(B) 4 states",
  "conceptIds": [
   "v11-sec-6",
   "v11-sec-7"
  ]
 },
 {
  "id": "t162_fin_q3_1",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T162 Final Exam",
  "term": "T162",
  "number": "3.1",
  "questionNumber": "Q3.1",
  "section": "Ch11",
  "topic": "Detecting unused states in table",
  "difficulty": "Easy",
  "question": "<p>Given the state table below (asynchronous reset to $00$), does this circuit have any unused (unreachable) states?</p><table class=\"coe-widget-table\"><thead><tr><th>PS ($AB$)</th><th>NS ($X=0$)</th><th>NS ($X=1$)</th></tr></thead><tbody><tr><td>00</td><td>00</td><td>01</td></tr><tr><td>01</td><td>00</td><td>10</td></tr><tr><td>10</td><td>00</td><td>10</td></tr><tr><td>11</td><td>01</td><td>10</td></tr></tbody></table>",
  "choices": [
   "Yes, state <code>11</code> is unused (no row transitions into <code>11</code>)",
   "No, all 4 states are reachable",
   "Yes, state <code>00</code> is unused",
   "Yes, both <code>10</code> and <code>11</code> are unused"
  ],
  "correct_answer": "A",
  "solution": "<p>Scanning both Next-State columns shows transitions only to <code>00, 01, 10</code>. State <code>11</code> never appears in the Next-State columns, so starting from reset <code>00</code> it is unreachable (unused).</p>",
  "promptHtml": "<p>Given the state table below (asynchronous reset to $00$), does this circuit have any unused (unreachable) states?</p><table class=\"coe-widget-table\"><thead><tr><th>PS ($AB$)</th><th>NS ($X=0$)</th><th>NS ($X=1$)</th></tr></thead><tbody><tr><td>00</td><td>00</td><td>01</td></tr><tr><td>01</td><td>00</td><td>10</td></tr><tr><td>10</td><td>00</td><td>10</td></tr><tr><td>11</td><td>01</td><td>10</td></tr></tbody></table>",
  "solutionHtml": "<p>Scanning both Next-State columns shows transitions only to <code>00, 01, 10</code>. State <code>11</code> never appears in the Next-State columns, so starting from reset <code>00</code> it is unreachable (unused).</p>",
  "answerText": "(A) Yes, state <code>11</code> is unused (no row transitions into <code>11</code>)",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t162_fin_q3_2",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T162 Final Exam",
  "term": "T162",
  "number": "3.2",
  "questionNumber": "Q3.2",
  "section": "Ch11",
  "topic": "Deriving FF equations from table",
  "difficulty": "Medium",
  "question": "<p>From the same state table above, derive the simplified equations for $D_A$, $D_B$, and $Y$ (where $Y=1$ at $(01,0), (00,1), (10,1), (11,0)$):</p><table class=\"coe-widget-table\"><thead><tr><th>$AB$</th><th>NS ($X=0$)</th><th>NS ($X=1$)</th><th>$Y$ ($X=0,1$)</th></tr></thead><tbody><tr><td>00</td><td>00</td><td>01</td><td>0, 1</td></tr><tr><td>01</td><td>00</td><td>10</td><td>1, 0</td></tr><tr><td>10</td><td>00</td><td>10</td><td>0, 1</td></tr><tr><td>11</td><td>01</td><td>10</td><td>1, 0</td></tr></tbody></table>",
  "choices": [
   "$D_A = X A',\\; D_B = X B',\\; Y = A \\oplus B$",
   "$D_A = A+B,\\; D_B = X,\\; Y = X \\odot B$",
   "$D_A = ABX,\\; D_B = A'B',\\; Y = A \\oplus X$",
   "$D_A = X(A+B),\\; D_B = XA'B',\\; Y = X \\oplus B$"
  ],
  "correct_answer": "D",
  "solution": "<p>$A^+=1$ only when $X=1$ and $(AB) \\ne 00 \\implies D_A = X(A+B)$ ($11, X=1$ already gives $10$, consistent!). For $X=0$ with unused $11$, $D_B = XA'B'$ (if treating $11, X=0$ as needed, $D_B = XA'B' + X'AB$). Output $Y = X \\oplus B$ matches all 4 rows identically.</p>",
  "promptHtml": "<p>From the same state table above, derive the simplified equations for $D_A$, $D_B$, and $Y$ (where $Y=1$ at $(01,0), (00,1), (10,1), (11,0)$):</p><table class=\"coe-widget-table\"><thead><tr><th>$AB$</th><th>NS ($X=0$)</th><th>NS ($X=1$)</th><th>$Y$ ($X=0,1$)</th></tr></thead><tbody><tr><td>00</td><td>00</td><td>01</td><td>0, 1</td></tr><tr><td>01</td><td>00</td><td>10</td><td>1, 0</td></tr><tr><td>10</td><td>00</td><td>10</td><td>0, 1</td></tr><tr><td>11</td><td>01</td><td>10</td><td>1, 0</td></tr></tbody></table>",
  "solutionHtml": "<p>$A^+=1$ only when $X=1$ and $(AB) \\ne 00 \\implies D_A = X(A+B)$ ($11, X=1$ already gives $10$, consistent!). For $X=0$ with unused $11$, $D_B = XA'B'$ (if treating $11, X=0$ as needed, $D_B = XA'B' + X'AB$). Output $Y = X \\oplus B$ matches all 4 rows identically.</p>",
  "answerText": "(D) $D_A = X(A+B),\\; D_B = XA'B',\\; Y = X \\oplus B$",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t161_fin_q1_1",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T161 Final Exam",
  "term": "T161",
  "number": "1.1",
  "questionNumber": "Q1.1",
  "section": "Ch11",
  "topic": "NAND latch hold inputs",
  "difficulty": "Easy",
  "question": "Applying HIGH (1) to both $\\bar{S}$ and $\\bar{R}$ inputs of a cross-coupled NAND latch will ____ the state/output of the latch.",
  "choices": [
   "Set to 1",
   "Cause No Change (Hold)",
   "Reset to 0",
   "Put in Forbidden state"
  ],
  "correct_answer": "B",
  "solution": "<p>A NAND $\\bar{S}\\bar{R}$ latch is active-LOW ($0$ sets or resets). When both inputs are $1$, both NANDs invert each other cleanly, causing <strong>No Change</strong> (Hold).</p>",
  "promptHtml": "Applying HIGH (1) to both $\\bar{S}$ and $\\bar{R}$ inputs of a cross-coupled NAND latch will ____ the state/output of the latch.",
  "solutionHtml": "<p>A NAND $\\bar{S}\\bar{R}$ latch is active-LOW ($0$ sets or resets). When both inputs are $1$, both NANDs invert each other cleanly, causing <strong>No Change</strong> (Hold).</p>",
  "answerText": "(B) Cause No Change (Hold)",
  "conceptIds": [
   "v11-sec-1"
  ]
 },
 {
  "id": "t161_fin_q1_2",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T161 Final Exam",
  "term": "T161",
  "number": "1.2",
  "questionNumber": "Q1.2",
  "section": "Ch11",
  "topic": "Asynchronous reset clock independence",
  "difficulty": "Easy",
  "question": "True or False: An asynchronous reset applied to a flip-flop does NOT depend on the clock edge.",
  "choices": [
   "True",
   "False"
  ],
  "correct_answer": "A",
  "solution": "<p><strong>True.</strong> Asynchronous Set/Clear inputs override $D$ and act immediately without waiting for any clock edge.</p>",
  "promptHtml": "True or False: An asynchronous reset applied to a flip-flop does NOT depend on the clock edge.",
  "solutionHtml": "<p><strong>True.</strong> Asynchronous Set/Clear inputs override $D$ and act immediately without waiting for any clock edge.</p>",
  "answerText": "(A) True",
  "conceptIds": [
   "v11-sec-3"
  ]
 },
 {
  "id": "t161_fin_q1_3",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T161 Final Exam",
  "term": "T161",
  "number": "1.3",
  "questionNumber": "Q1.3",
  "section": "Ch11",
  "topic": "9-state flip-flops & unused count",
  "difficulty": "Easy",
  "question": "A synchronous sequential circuit has 9 states. How many flip-flops minimum and how many unused states will it have?",
  "choices": [
   "3 FFs, 1 unused",
   "9 FFs, 0 unused",
   "4 FFs, 9 unused",
   "4 FFs, 7 unused"
  ],
  "correct_answer": "D",
  "solution": "<p>$2^3 = 8 &lt; 9 \\le 2^4 = 16$, so $\\lceil \\log_2 9 \\rceil = 4$ flip-flops, leaving $16 - 9 = 7$ unused states.</p>",
  "promptHtml": "A synchronous sequential circuit has 9 states. How many flip-flops minimum and how many unused states will it have?",
  "solutionHtml": "<p>$2^3 = 8 &lt; 9 \\le 2^4 = 16$, so $\\lceil \\log_2 9 \\rceil = 4$ flip-flops, leaving $16 - 9 = 7$ unused states.</p>",
  "answerText": "(D) 4 FFs, 7 unused",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t242_t161_q1_8",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T161 Final Exam",
  "term": "T161",
  "number": "1.8",
  "questionNumber": "Q1.8",
  "section": "Ch11",
  "topic": "Master-slave storage capacity",
  "difficulty": "Easy",
  "question": "True or False: Two SR level-sensitive latches and one inverter connected as a master-slave flip-flop can store up to <strong>two</strong> independent bits.",
  "choices": [
   "True",
   "False — stores 1 bit only"
  ],
  "correct_answer": "B",
  "solution": "<p><strong>False.</strong> Master and Slave latches work in series as a single edge-triggered <strong>1-bit</strong> storage element (Master holds the next sample while Slave holds the current external output).</p>",
  "promptHtml": "True or False: Two SR level-sensitive latches and one inverter connected as a master-slave flip-flop can store up to <strong>two</strong> independent bits.",
  "solutionHtml": "<p><strong>False.</strong> Master and Slave latches work in series as a single edge-triggered <strong>1-bit</strong> storage element (Master holds the next sample while Slave holds the current external output).</p>",
  "answerText": "(B) False — stores 1 bit only",
  "conceptIds": [
   "v11-sec-2"
  ]
 },
 {
  "id": "t161_fin_q1_11",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T161 Final Exam",
  "term": "T161",
  "number": "1.11",
  "questionNumber": "Q1.11",
  "section": "Ch11",
  "topic": "Mealy vs Moore state counts",
  "difficulty": "Easy",
  "question": "True or False: For any given sequential problem, the minimum number of states required by a Mealy machine and a Moore machine is always identical.",
  "choices": [
   "True",
   "False — Moore often requires at least 1 extra state"
  ],
  "correct_answer": "B",
  "solution": "<p><strong>False.</strong> Because a Mealy machine emits outputs on transitions while Moore ties outputs to states, Moore often needs at least one additional state (e.g., sequence detectors need $m$ Mealy states vs. $m+1$ Moore states).</p>",
  "promptHtml": "True or False: For any given sequential problem, the minimum number of states required by a Mealy machine and a Moore machine is always identical.",
  "solutionHtml": "<p><strong>False.</strong> Because a Mealy machine emits outputs on transitions while Moore ties outputs to states, Moore often needs at least one additional state (e.g., sequence detectors need $m$ Mealy states vs. $m+1$ Moore states).</p>",
  "answerText": "(B) False — Moore often requires at least 1 extra state",
  "conceptIds": [
   "v11-sec-6"
  ]
 },
 {
  "id": "t151_fin_q1",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T151 Final Exam",
  "term": "T151",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch11",
  "topic": "Sequential circuit trace from equations",
  "difficulty": "Medium",
  "question": "A Moore sequential circuit has $D_A = X(A+B)$, $D_B = X(A+B')$, and $Y = AB$. Starting from state $AB = 10$, what output sequence $Y$ (including initial output, or after each of 3 inputs $X = 1 \\to 1 \\to 0$) occurs after the three clock edges?",
  "choices": [
   "0, 0, 1",
   "0, 1, 1",
   "1, 0, 0",
   "1, 1, 0"
  ],
  "correct_answer": "D",
  "solution": "<p>Start $10$ ($Y=0$). Apply $X=1$: $D_A=1(1+0)=1,\\; D_B=1(1+1)=1 \\implies 11$ ($Y=1$). Apply $X=1$: stays $11$ ($Y=1$). Apply $X=0$: $D_A=0,\\; D_B=0 \\implies 00$ ($Y=0$). Post-edge outputs: <strong>1, 1, 0</strong>.</p>",
  "promptHtml": "A Moore sequential circuit has $D_A = X(A+B)$, $D_B = X(A+B')$, and $Y = AB$. Starting from state $AB = 10$, what output sequence $Y$ (including initial output, or after each of 3 inputs $X = 1 \\to 1 \\to 0$) occurs after the three clock edges?",
  "solutionHtml": "<p>Start $10$ ($Y=0$). Apply $X=1$: $D_A=1(1+0)=1,\\; D_B=1(1+1)=1 \\implies 11$ ($Y=1$). Apply $X=1$: stays $11$ ($Y=1$). Apply $X=0$: $D_A=0,\\; D_B=0 \\implies 00$ ($Y=0$). Post-edge outputs: <strong>1, 1, 0</strong>.</p>",
  "answerText": "(D) 1, 1, 0",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t151_fin_q2",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T151 Final Exam",
  "term": "T151",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch11",
  "topic": "Serial +2 FSM equations",
  "difficulty": "Medium",
  "question": "<p>For the serial increment-by-2 ($Z = X + 2$) state table below (reset state $Y_1Y_0 = 10$, unused state $11$ = don't-care), find $D_1$, $D_0$, and $Z$:</p><table class=\"coe-widget-table\"><thead><tr><th>PS ($Y_1Y_0$)</th><th>NS ($X=0$)</th><th>NS ($X=1$)</th><th>$Z$ ($X=0, 1$)</th></tr></thead><tbody><tr><td>00</td><td>00</td><td>00</td><td>0, 1</td></tr><tr><td>01</td><td>00</td><td>01</td><td>1, 0</td></tr><tr><td>10</td><td>01</td><td>01</td><td>0, 1</td></tr></tbody></table>",
  "choices": [
   "$D_1 = X Y_1,\\; D_0 = Y_0,\\; Z = X + Y_0$",
   "$D_1 = Y_1,\\; D_0 = X Y_0',\\; Z = X \\odot Y_0$",
   "$D_1 = 0,\\; D_0 = Y_1 + X Y_0,\\; Z = X \\oplus Y_0$",
   "$D_1 = 0,\\; D_0 = Y_1' + X,\\; Z = X Y_0$"
  ],
  "correct_answer": "C",
  "solution": "<p>$Y_1^+$ is always $0 \\implies D_1 = 0$. $Y_0^+ = 1$ at $Y_1Y_0=10$ (regardless of $X$) and at $01$ when $X=1 \\implies D_0 = Y_1 + X Y_0$ (with $11$ don't-care). Output $Z = X \\oplus Y_0$.</p>",
  "promptHtml": "<p>For the serial increment-by-2 ($Z = X + 2$) state table below (reset state $Y_1Y_0 = 10$, unused state $11$ = don't-care), find $D_1$, $D_0$, and $Z$:</p><table class=\"coe-widget-table\"><thead><tr><th>PS ($Y_1Y_0$)</th><th>NS ($X=0$)</th><th>NS ($X=1$)</th><th>$Z$ ($X=0, 1$)</th></tr></thead><tbody><tr><td>00</td><td>00</td><td>00</td><td>0, 1</td></tr><tr><td>01</td><td>00</td><td>01</td><td>1, 0</td></tr><tr><td>10</td><td>01</td><td>01</td><td>0, 1</td></tr></tbody></table>",
  "solutionHtml": "<p>$Y_1^+$ is always $0 \\implies D_1 = 0$. $Y_0^+ = 1$ at $Y_1Y_0=10$ (regardless of $X$) and at $01$ when $X=1 \\implies D_0 = Y_1 + X Y_0$ (with $11$ don't-care). Output $Z = X \\oplus Y_0$.</p>",
  "answerText": "(C) $D_1 = 0,\\; D_0 = Y_1 + X Y_0,\\; Z = X \\oplus Y_0$",
  "conceptIds": [
   "v11-sec-7",
   "v11-sec-6"
  ]
 },
 {
  "id": "t142_fin_q2_ii",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T142 Final Exam",
  "term": "T142",
  "number": "2.II",
  "questionNumber": "Q2.II",
  "section": "Ch11",
  "topic": "Don't-care behavior on power-up",
  "difficulty": "Medium",
  "question": "In a circuit designed with unused state $00$ treated as don't-care ($X$) in K-maps, suppose upon power-up (before reset) the circuit wakes in $00$. Why can the next state still be predicted cleanly?",
  "choices": [
   "The flip-flops oscillate at $f_{\\max}$",
   "Substitute $00$ and current inputs directly into the final simplified D-FF equations",
   "All unused states jump to $11$ automatically",
   "Don't-care states become high-impedance <code>Z</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>Once K-maps are finalized into actual Boolean gates, every don't-care cell gets resolved to a concrete $0$ or $1$. Substituting $y_1y_0=00$ and the input into the actual $D_1, D_0$ equations tells you the exact next state.</p>",
  "promptHtml": "In a circuit designed with unused state $00$ treated as don't-care ($X$) in K-maps, suppose upon power-up (before reset) the circuit wakes in $00$. Why can the next state still be predicted cleanly?",
  "solutionHtml": "<p>Once K-maps are finalized into actual Boolean gates, every don't-care cell gets resolved to a concrete $0$ or $1$. Substituting $y_1y_0=00$ and the input into the actual $D_1, D_0$ equations tells you the exact next state.</p>",
  "answerText": "(B) Substitute $00$ and current inputs directly into the final simplified D-FF equations",
  "conceptIds": [
   "v5-sec-5",
   "v11-sec-5"
  ]
 },
 {
  "id": "t142_fin_q4",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T142 Final Exam",
  "term": "T142",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch11",
  "topic": "Serial 2-operand Moore adder",
  "difficulty": "Medium",
  "question": "You want to design a Moore sequential circuit receiving two serial binary numbers $X$ and $Y$ starting from the LSB and outputting their sum bit $S$. What is the minimum number of states in a <strong>Moore</strong> model (note output must stay fixed per state!)?",
  "choices": [
   "4 states (combinations of Carry $C \\in \\{0,1\\}$ and Output $S \\in \\{0,1\\}$)",
   "3 states",
   "2 states ($C=0, C=1$)",
   "8 states"
  ],
  "correct_answer": "A",
  "solution": "<p>A serial adder takes 2 states in a Mealy model (Carry $0$ or $1$), because $S = X \\oplus Y \\oplus C_{in}$ depends on $X,Y$. In a <strong>Moore</strong> model, output $S \\in \\{0,1\\}$ must live inside the state, multiplying Carry ($0,1$) $\\times$ Output ($0,1$) $= 4$ states.</p>",
  "promptHtml": "You want to design a Moore sequential circuit receiving two serial binary numbers $X$ and $Y$ starting from the LSB and outputting their sum bit $S$. What is the minimum number of states in a <strong>Moore</strong> model (note output must stay fixed per state!)?",
  "solutionHtml": "<p>A serial adder takes 2 states in a Mealy model (Carry $0$ or $1$), because $S = X \\oplus Y \\oplus C_{in}$ depends on $X,Y$. In a <strong>Moore</strong> model, output $S \\in \\{0,1\\}$ must live inside the state, multiplying Carry ($0,1$) $\\times$ Output ($0,1$) $= 4$ states.</p>",
  "answerText": "(A) 4 states (combinations of Carry $C \\in \\{0,1\\}$ and Output $S \\in \\{0,1\\}$)",
  "conceptIds": [
   "v11-sec-7",
   "v11-sec-6"
  ]
 },
 {
  "id": "t141_fin_q1c",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T141 Final Exam",
  "term": "T141",
  "number": "1.I",
  "questionNumber": "Q1.I",
  "section": "Ch11",
  "topic": "Edge polarity & state equation trace",
  "difficulty": "Medium",
  "question": "A falling-edge Moore sequential circuit has $D_1 = q_1 q_0 + x q_1'$, $D_0 = x q_1 + q_1' q_0'$, and $z = q_0$. Starting from $q_1q_0 = 00$ with $x = 1$, what is the next state and next output?",
  "choices": [
   "$q_1^+q_0^+ = 00,\\; z = 0$",
   "$q_1^+q_0^+ = 01,\\; z = 1$",
   "$q_1^+q_0^+ = 10,\\; z = 0$",
   "$q_1^+q_0^+ = 11,\\; z = 1$"
  ],
  "correct_answer": "D",
  "solution": "<p>At $q_1q_0=00, x=1$: $D_1 = 0 + 1 \\cdot 1 = 1$, $D_0 = 0 + 1 \\cdot 1 = 1$, so next state is $11$ and new output $z^+ = q_0^+ = 1$.</p>",
  "promptHtml": "A falling-edge Moore sequential circuit has $D_1 = q_1 q_0 + x q_1'$, $D_0 = x q_1 + q_1' q_0'$, and $z = q_0$. Starting from $q_1q_0 = 00$ with $x = 1$, what is the next state and next output?",
  "solutionHtml": "<p>At $q_1q_0=00, x=1$: $D_1 = 0 + 1 \\cdot 1 = 1$, $D_0 = 0 + 1 \\cdot 1 = 1$, so next state is $11$ and new output $z^+ = q_0^+ = 1$.</p>",
  "answerText": "(D) $q_1^+q_0^+ = 11,\\; z = 1$",
  "conceptIds": [
   "v11-sec-5"
  ]
 },
 {
  "id": "t141_fin_q2a",
  "topicId": "v11",
  "topicTitle": "Latches, Flip-Flops & Sequential FSMs",
  "source": "T141 Final Exam",
  "term": "T141",
  "number": "2.I",
  "questionNumber": "Q2.I",
  "section": "Ch11",
  "topic": "Deriving FF logic from state table",
  "difficulty": "Medium",
  "question": "<p>From the state table below ($A,B$ FFs, input $x$), what are the minimized Boolean expressions for $D_A, D_B$, and $z$?</p><table class=\"coe-widget-table\"><thead><tr><th>$AB$</th><th>$x$</th><th>$D_AD_B$</th><th>$z$</th></tr></thead><tbody><tr><td>00</td><td>0</td><td>00</td><td>0</td></tr><tr><td>00</td><td>1</td><td>01</td><td>0</td></tr><tr><td>01</td><td>0</td><td>00</td><td>1</td></tr><tr><td>01</td><td>1</td><td>11</td><td>0</td></tr><tr><td>10</td><td>0</td><td>00</td><td>1</td></tr><tr><td>10</td><td>1</td><td>10</td><td>0</td></tr><tr><td>11</td><td>0</td><td>10</td><td>1</td></tr><tr><td>11</td><td>1</td><td>11</td><td>0</td></tr></tbody></table>",
  "choices": [
   "$D_A = x(A+B),\\; D_B = Bx,\\; z = x(A+B)$",
   "$D_A = A+B,\\; D_B = Ax + B,\\; z = A \\oplus B$",
   "$D_A = x(A+B) + AB,\\; D_B = Bx + A'x,\\; z = x'(A+B)$",
   "$D_A = ABx,\\; D_B = A'B',\\; z = x'AB$"
  ],
  "correct_answer": "C",
  "solution": "<p>$D_A=1$ at $011, 101, 110, 111 \\implies x(A+B)+AB$. $D_B=1$ at $001, 011, 111 \\implies A'x + Bx$. Output $z=1$ at $010, 100, 110 \\implies x'(A+B)$.</p>",
  "promptHtml": "<p>From the state table below ($A,B$ FFs, input $x$), what are the minimized Boolean expressions for $D_A, D_B$, and $z$?</p><table class=\"coe-widget-table\"><thead><tr><th>$AB$</th><th>$x$</th><th>$D_AD_B$</th><th>$z$</th></tr></thead><tbody><tr><td>00</td><td>0</td><td>00</td><td>0</td></tr><tr><td>00</td><td>1</td><td>01</td><td>0</td></tr><tr><td>01</td><td>0</td><td>00</td><td>1</td></tr><tr><td>01</td><td>1</td><td>11</td><td>0</td></tr><tr><td>10</td><td>0</td><td>00</td><td>1</td></tr><tr><td>10</td><td>1</td><td>10</td><td>0</td></tr><tr><td>11</td><td>0</td><td>10</td><td>1</td></tr><tr><td>11</td><td>1</td><td>11</td><td>0</td></tr></tbody></table>",
  "solutionHtml": "<p>$D_A=1$ at $011, 101, 110, 111 \\implies x(A+B)+AB$. $D_B=1$ at $001, 011, 111 \\implies A'x + Bx$. Output $z=1$ at $010, 100, 110 \\implies x'(A+B)$.</p>",
  "answerText": "(C) $D_A = x(A+B) + AB,\\; D_B = Bx + A'x,\\; z = x'(A+B)$",
  "conceptIds": [
   "v11-sec-6",
   "v5-sec-2"
  ]
 },
 {
  "id": "prac_v12_1",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch12",
  "topic": "Ripple counter delay",
  "difficulty": "Easy",
  "question": "A 4-bit ripple counter uses flip-flops with $t_{pFF} = 4$ ns. Worst-case settling time?",
  "choices": [
   "4 ns",
   "8 ns",
   "16 ns",
   "32 ns"
  ],
  "correct_answer": "C",
  "solution": "<p>The change can ripple through all four flip-flops: $4 \\times 4 = 16$ ns.</p>",
  "promptHtml": "A 4-bit ripple counter uses flip-flops with $t_{pFF} = 4$ ns. Worst-case settling time?",
  "solutionHtml": "<p>The change can ripple through all four flip-flops: $4 \\times 4 = 16$ ns.</p>",
  "answerText": "(C) 16 ns",
  "conceptIds": [
   "v12-sec-4"
  ]
 },
 {
  "id": "prac_v12_2",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch12",
  "topic": "Synchronous counter",
  "difficulty": "Easy",
  "question": "In a synchronous binary up counter with T flip-flops, what is $T_2$?",
  "choices": [
   "$Q_1 Q_0$",
   "$1$",
   "$Q_0$",
   "$Q_2 Q_1 Q_0$"
  ],
  "correct_answer": "A",
  "solution": "<p>Bit 2 toggles only when bits 1 and 0 are both 1.</p>",
  "promptHtml": "In a synchronous binary up counter with T flip-flops, what is $T_2$?",
  "solutionHtml": "<p>Bit 2 toggles only when bits 1 and 0 are both 1.</p>",
  "answerText": "(A) $Q_1 Q_0$",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "prac_v12_3",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch12",
  "topic": "Modulo counters",
  "difficulty": "Medium",
  "question": "A 4-bit counter with an ASYNCHRONOUS clear is turned into a mod-10 counter. Which state must the clear detect?",
  "choices": [
   "1001",
   "1111",
   "0000",
   "1010"
  ],
  "correct_answer": "D",
  "solution": "<p>An async clear acts at once, so detect state 10 (1010); a NAND of $Q_3$ and $Q_1$ suffices.</p>",
  "promptHtml": "A 4-bit counter with an ASYNCHRONOUS clear is turned into a mod-10 counter. Which state must the clear detect?",
  "solutionHtml": "<p>An async clear acts at once, so detect state 10 (1010); a NAND of $Q_3$ and $Q_1$ suffices.</p>",
  "answerText": "(D) 1010",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "prac_v12_4",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch12",
  "topic": "Johnson counter",
  "difficulty": "Easy",
  "question": "How many distinct states does a 4-bit Johnson (twisted ring) counter have?",
  "choices": [
   "4",
   "8",
   "16",
   "15"
  ],
  "correct_answer": "B",
  "solution": "<p>A Johnson counter has $2n = 8$ states.</p>",
  "promptHtml": "How many distinct states does a 4-bit Johnson (twisted ring) counter have?",
  "solutionHtml": "<p>A Johnson counter has $2n = 8$ states.</p>",
  "answerText": "(B) 8",
  "conceptIds": [
   "v12-sec-2"
  ]
 },
 {
  "id": "prac_v12_5",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch12",
  "topic": "Shift register",
  "difficulty": "Medium",
  "question": "A 4-bit shift-right register starts at 0000; the serial input is 1, 0, 1, 1 on four clocks. Final $Q_3Q_2Q_1Q_0$?",
  "choices": [
   "1011",
   "0111",
   "1101",
   "1100"
  ],
  "correct_answer": "C",
  "solution": "<p>1000, 0100, 1010, 1101.</p>",
  "promptHtml": "A 4-bit shift-right register starts at 0000; the serial input is 1, 0, 1, 1 on four clocks. Final $Q_3Q_2Q_1Q_0$?",
  "solutionHtml": "<p>1000, 0100, 1010, 1101.</p>",
  "answerText": "(C) 1101",
  "conceptIds": [
   "v12-sec-2"
  ]
 },
 {
  "id": "c_v12_1a",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch12",
  "topic": "Parallel-load register",
  "difficulty": "Easy",
  "question": "In a 4-bit parallel-load register built with D flip-flops and 2-to-1 MUXes controlled by <code>Load</code>, what should happen when <code>Load = 0</code>?",
  "choices": [
   "Clock edges are disconnected directly via an AND gate",
   "All flip-flops clear to $0000$ immediately",
   "The register shifts right by 1 bit",
   "Each flip-flop reloads its own current $Q_i$ on the clock edge (Hold)"
  ],
  "correct_answer": "D",
  "solution": "<p>To avoid clock gating glitches, <code>Load = 0</code> routes each $Q_i$ back to $D_i$ through a 2-to-1 MUX, cleanly holding the stored value on every clock edge.</p>",
  "promptHtml": "In a 4-bit parallel-load register built with D flip-flops and 2-to-1 MUXes controlled by <code>Load</code>, what should happen when <code>Load = 0</code>?",
  "solutionHtml": "<p>To avoid clock gating glitches, <code>Load = 0</code> routes each $Q_i$ back to $D_i$ through a 2-to-1 MUX, cleanly holding the stored value on every clock edge.</p>",
  "answerText": "(D) Each flip-flop reloads its own current $Q_i$ on the clock edge (Hold)",
  "conceptIds": [
   "v12-sec-1"
  ]
 },
 {
  "id": "c_v12_1b",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch12",
  "topic": "Register clock gating pitfall",
  "difficulty": "Easy",
  "question": "Why do standard parallel-load registers use a MUX on each $D$ input (<code>Load ? I_i : Q_i</code>) instead of gating the clock with <code>clk & Load</code>?",
  "choices": [
   "Because MUXes use fewer transistors than an AND gate",
   "Because D flip-flops do not support <code>Load = 1</code>",
   "Clock gating causes clock skew and false glitches if <code>Load</code> changes while <code>clk</code> is high",
   "Because clock-gating clears the register asynchronously"
  ],
  "correct_answer": "C",
  "solution": "<p>Gating the clock creates skew relative to other registers and glitches whenever <code>Load</code> changes mid-pulse. Feedback MUXing keeps a clean global clock.</p>",
  "promptHtml": "Why do standard parallel-load registers use a MUX on each $D$ input (<code>Load ? I_i : Q_i</code>) instead of gating the clock with <code>clk & Load</code>?",
  "solutionHtml": "<p>Gating the clock creates skew relative to other registers and glitches whenever <code>Load</code> changes mid-pulse. Feedback MUXing keeps a clean global clock.</p>",
  "answerText": "(C) Clock gating causes clock skew and false glitches if <code>Load</code> changes while <code>clk</code> is high",
  "conceptIds": [
   "v12-sec-1"
  ]
 },
 {
  "id": "c_v12_3a",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch12",
  "topic": "Universal shift register modes",
  "difficulty": "Easy",
  "question": "A 4-bit universal shift register has mode select $(s_1, s_0)$: <code>00</code> Hold, <code>01</code> Shift-Right, <code>10</code> Shift-Left, <code>11</code> Parallel Load. To double an unsigned stored value (shift left toward MSB) on the next clock edge, set $(s_1, s_0)$ to:",
  "choices": [
   "<code>01</code>",
   "<code>10</code> (with serial left-shift input <code>0</code>)",
   "<code>00</code>",
   "<code>11</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>Mode <code>10</code> shifts each bit toward the higher index ($Q_i^+ = Q_{i-1}$, multiplying unsigned binary by $2$ when shifting in <code>0</code>).</p>",
  "promptHtml": "A 4-bit universal shift register has mode select $(s_1, s_0)$: <code>00</code> Hold, <code>01</code> Shift-Right, <code>10</code> Shift-Left, <code>11</code> Parallel Load. To double an unsigned stored value (shift left toward MSB) on the next clock edge, set $(s_1, s_0)$ to:",
  "solutionHtml": "<p>Mode <code>10</code> shifts each bit toward the higher index ($Q_i^+ = Q_{i-1}$, multiplying unsigned binary by $2$ when shifting in <code>0</code>).</p>",
  "answerText": "(B) <code>10</code> (with serial left-shift input <code>0</code>)",
  "conceptIds": [
   "v12-sec-3"
  ]
 },
 {
  "id": "c_v12_3b",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch12",
  "topic": "Universal shift register hardware",
  "difficulty": "Easy",
  "question": "Inside one bit slice $i$ of a bidirectional universal shift register (Hold, Shift-Right, Shift-Left, Parallel Load), what combinational block feeds $D_i$ of its flip-flop?",
  "choices": [
   "A 4-to-1 MUX selecting among $(Q_i, Q_{i+1}, Q_{i-1}, I_i)$ via $(s_1, s_0)$",
   "A 2-to-1 MUX only",
   "A 3-to-8 decoder",
   "A Half Adder"
  ],
  "correct_answer": "A",
  "solution": "<p>Four operating modes require a 4-to-1 MUX per bit stage driven by $(s_1, s_0)$ choosing Hold ($Q_i$), Shift-Right ($Q_{i+1}$), Shift-Left ($Q_{i-1}$), or Load ($I_i$).</p>",
  "promptHtml": "Inside one bit slice $i$ of a bidirectional universal shift register (Hold, Shift-Right, Shift-Left, Parallel Load), what combinational block feeds $D_i$ of its flip-flop?",
  "solutionHtml": "<p>Four operating modes require a 4-to-1 MUX per bit stage driven by $(s_1, s_0)$ choosing Hold ($Q_i$), Shift-Right ($Q_{i+1}$), Shift-Left ($Q_{i-1}$), or Load ($I_i$).</p>",
  "answerText": "(A) A 4-to-1 MUX selecting among $(Q_i, Q_{i+1}, Q_{i-1}, I_i)$ via $(s_1, s_0)$",
  "conceptIds": [
   "v12-sec-3"
  ]
 },
 {
  "id": "c_v12_4a",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch12",
  "topic": "Ripple counter clock wiring",
  "difficulty": "Easy",
  "question": "In a 4-bit binary UP ripple counter using negative-edge-triggered $T$ flip-flops ($T = 1$ for all FFs), what clocks flip-flop $Q_2$?",
  "choices": [
   "The AND gate $Q_0 \\cdot Q_1$",
   "The global system clock directly",
   "The output $Q_1'$",
   "The output $Q_1$ of the previous stage"
  ],
  "correct_answer": "D",
  "solution": "<p>When $Q_1$ falls from $1 \\to 0$ (after counting $0011 \\to 0100$), that falling edge clocks a negative-edge-triggered $Q_2$ to toggle it.</p>",
  "promptHtml": "In a 4-bit binary UP ripple counter using negative-edge-triggered $T$ flip-flops ($T = 1$ for all FFs), what clocks flip-flop $Q_2$?",
  "solutionHtml": "<p>When $Q_1$ falls from $1 \\to 0$ (after counting $0011 \\to 0100$), that falling edge clocks a negative-edge-triggered $Q_2$ to toggle it.</p>",
  "answerText": "(D) The output $Q_1$ of the previous stage",
  "conceptIds": [
   "v12-sec-4"
  ]
 },
 {
  "id": "c_v12_5a",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch12",
  "topic": "Synchronous counter unused state",
  "difficulty": "Medium",
  "question": "In a synchronous 4-bit up/down counter with <code>Enable</code> and <code>Up/Down'</code> (<code>Up=1</code> counts up, <code>Up=0</code> counts down), what happens if <code>Enable = 0</code>?",
  "choices": [
   "The counter switches to ripple mode",
   "The counter resets to <code>0000</code>",
   "All flip-flop toggle/load inputs hold $Q$ (count stays frozen on clock edges)",
   "Only $Q_0$ continues toggling"
  ],
  "correct_answer": "C",
  "solution": "<p>When <code>Enable = 0</code>, every stage receives toggle $T_i = 0$ (or $D_i = Q_i$), so all bits remain unchanged on clock edges.</p>",
  "promptHtml": "In a synchronous 4-bit up/down counter with <code>Enable</code> and <code>Up/Down'</code> (<code>Up=1</code> counts up, <code>Up=0</code> counts down), what happens if <code>Enable = 0</code>?",
  "solutionHtml": "<p>When <code>Enable = 0</code>, every stage receives toggle $T_i = 0$ (or $D_i = Q_i$), so all bits remain unchanged on clock edges.</p>",
  "answerText": "(C) All flip-flop toggle/load inputs hold $Q$ (count stays frozen on clock edges)",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "c_v12_6a",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch12",
  "topic": "Synchronous mod-6 counter",
  "difficulty": "Medium",
  "question": "A 3-bit binary counter has a <strong>SYNCHRONOUS</strong> clear (<code>Clear</code> takes effect on the next clock edge) and is wired to build a mod-6 counter ($0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 0$). Which state must trigger the <code>Clear</code> logic?",
  "choices": [
   "$6$ ($110_2$)",
   "$5$ ($101_2$)",
   "$4$ ($100_2$)",
   "$7$ ($111_2$)"
  ],
  "correct_answer": "B",
  "solution": "<p>Because synchronous clear acts at the NEXT clock edge, state $5$ ($101_2$) must be decoded so the counter stays at $5$ for one full clock cycle and clears to $000_2$ on the next edge (whereas async clear decodes $6$).</p>",
  "promptHtml": "A 3-bit binary counter has a <strong>SYNCHRONOUS</strong> clear (<code>Clear</code> takes effect on the next clock edge) and is wired to build a mod-6 counter ($0 \\to 1 \\to 2 \\to 3 \\to 4 \\to 5 \\to 0$). Which state must trigger the <code>Clear</code> logic?",
  "solutionHtml": "<p>Because synchronous clear acts at the NEXT clock edge, state $5$ ($101_2$) must be decoded so the counter stays at $5$ for one full clock cycle and clears to $000_2$ on the next edge (whereas async clear decodes $6$).</p>",
  "answerText": "(B) $5$ ($101_2$)",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t242_fin_q1_2",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.2",
  "questionNumber": "Q1.2",
  "section": "Ch12",
  "topic": "Universal shift register",
  "difficulty": "Medium",
  "question": "<p>Using a Universal Register connected as shown below, and assuming that setting $S_1 = 1, S_0 = 1$ selects the parallel load operation. If initially $Q_3Q_2Q_1Q_0 = 1100$, then after 2 clock cycles:</p><img src=\"figures/qbank/t242_q1_2.png\" alt=\"T242 Q1.2 Universal Register wired with XNOR/XOR feedback\" />",
  "choices": [
   "$Q_3Q_2Q_1Q_0 = 0000$",
   "$Q_3Q_2Q_1Q_0 = 1010$",
   "$Q_3Q_2Q_1Q_0 = 0101$",
   "$Q_3Q_2Q_1Q_0 = 1111$",
   "None of the above"
  ],
  "correct_answer": "A",
  "solution": "<p>Both $S_1$ and $S_0$ are tied to $1$, so the register loads $D_3D_2D_1D_0$ every clock edge. Tracing the wiring: $D_3 = D_2 = Q_2 \\oplus Q_3$ and $D_1 = D_0 = Q_0 \\oplus Q_1$. From $1100$: cycle 1 loads $D_3D_2 = 1 \\oplus 1 = 0$, $D_1D_0 = 0 \\oplus 0 = 0$, giving $0000$. Cycle 2 keeps $0000$.</p>",
  "promptHtml": "<p>Using a Universal Register connected as shown below, and assuming that setting $S_1 = 1, S_0 = 1$ selects the parallel load operation. If initially $Q_3Q_2Q_1Q_0 = 1100$, then after 2 clock cycles:</p><img src=\"figures/qbank/t242_q1_2.png\" alt=\"T242 Q1.2 Universal Register wired with XNOR/XOR feedback\" />",
  "solutionHtml": "<p>Both $S_1$ and $S_0$ are tied to $1$, so the register loads $D_3D_2D_1D_0$ every clock edge. Tracing the wiring: $D_3 = D_2 = Q_2 \\oplus Q_3$ and $D_1 = D_0 = Q_0 \\oplus Q_1$. From $1100$: cycle 1 loads $D_3D_2 = 1 \\oplus 1 = 0$, $D_1D_0 = 0 \\oplus 0 = 0$, giving $0000$. Cycle 2 keeps $0000$.</p>",
  "answerText": "(A) $Q_3Q_2Q_1Q_0 = 0000$",
  "conceptIds": [
   "v12-sec-3"
  ]
 },
 {
  "id": "t242_fin_q1_5",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.5",
  "questionNumber": "Q1.5",
  "section": "Ch12",
  "topic": "Asynchronous counter frequency",
  "difficulty": "Easy",
  "question": "For a 4-bit asynchronous binary counter (outputs $Q_3, Q_2, Q_1, Q_0$) with input clock frequency of $256\\text{ MHz}$, the frequency of $Q_3$ is ____ MHz.",
  "choices": [
   "4",
   "16",
   "8",
   "32",
   "None of the above"
  ],
  "correct_answer": "B",
  "solution": "<p>Stage $Q_k$ divides the clock frequency by $2^{k+1}$. For $Q_3$ ($k=3$): $f_{Q_3} = 256 / 2^4 = 256 / 16 = 16\\text{ MHz}$.</p>",
  "promptHtml": "For a 4-bit asynchronous binary counter (outputs $Q_3, Q_2, Q_1, Q_0$) with input clock frequency of $256\\text{ MHz}$, the frequency of $Q_3$ is ____ MHz.",
  "solutionHtml": "<p>Stage $Q_k$ divides the clock frequency by $2^{k+1}$. For $Q_3$ ($k=3$): $f_{Q_3} = 256 / 2^4 = 256 / 16 = 16\\text{ MHz}$.</p>",
  "answerText": "(B) 16",
  "conceptIds": [
   "v12-sec-4"
  ]
 },
 {
  "id": "t242_fin_q1_8",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.8",
  "questionNumber": "Q1.8",
  "section": "Ch12",
  "topic": "Synchronous clear frequency divider",
  "difficulty": "Medium",
  "question": "<p>Given the circuit below made of a 4-bit counter with synchronous clear and a clock frequency of $80\\text{ MHz}$, signal <code>OCLK</code> will have a frequency of ____ MHz:</p><img src=\"figures/qbank/t242_q1_8.png\" alt=\"T242 Q1.8 4-bit counter with synchronous clear Q2 AND Q0\" />",
  "choices": [
   "40",
   "20",
   "16",
   "11.25",
   "None of the above"
  ],
  "correct_answer": "E",
  "solution": "<p><code>OCLK = Q2 &amp; Q0</code> first asserts at binary $0101_2 = 5$. Because clear is <strong>synchronous</strong>, the counter counts $0, 1, 2, 3, 4, 5$ (6 clock cycles) before clearing to $0$. Therefore $f_{OCLK} = 80 / 6 \\approx 13.33\\text{ MHz}$, so (E) None of the above.</p>",
  "promptHtml": "<p>Given the circuit below made of a 4-bit counter with synchronous clear and a clock frequency of $80\\text{ MHz}$, signal <code>OCLK</code> will have a frequency of ____ MHz:</p><img src=\"figures/qbank/t242_q1_8.png\" alt=\"T242 Q1.8 4-bit counter with synchronous clear Q2 AND Q0\" />",
  "solutionHtml": "<p><code>OCLK = Q2 &amp; Q0</code> first asserts at binary $0101_2 = 5$. Because clear is <strong>synchronous</strong>, the counter counts $0, 1, 2, 3, 4, 5$ (6 clock cycles) before clearing to $0$. Therefore $f_{OCLK} = 80 / 6 \\approx 13.33\\text{ MHz}$, so (E) None of the above.</p>",
  "answerText": "(E) None of the above",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t242_fin_q1_9",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.9",
  "questionNumber": "Q1.9",
  "section": "Ch12",
  "topic": "Modulo counter with sync load",
  "difficulty": "Medium",
  "question": "<p>Given the circuit below made of a 4-bit counter with <strong>synchronous</strong> load and a clock frequency of $90\\text{ MHz}$, the circuit will count from ____ to ____ (in binary):</p><img src=\"figures/qbank/t242_q1_9.png\" alt=\"T242 Q1.9 4-bit counter with synchronous load 0010 on Q3 AND Q0\" />",
  "choices": [
   "0010 to 1000",
   "0010 to 1001",
   "0011 to 1000",
   "0011 to 1001",
   "None of the above"
  ],
  "correct_answer": "B",
  "solution": "<p>Parallel inputs load $D_3D_2D_1D_0 = 0010_2$ ($2$) whenever <code>Q3 &amp; Q0 = 1</code> ($1001_2 = 9$). With synchronous load, state $1001$ stays visible for one cycle and reloads $0010$ on the next rising clock edge, giving $0010$ to $1001$.</p>",
  "promptHtml": "<p>Given the circuit below made of a 4-bit counter with <strong>synchronous</strong> load and a clock frequency of $90\\text{ MHz}$, the circuit will count from ____ to ____ (in binary):</p><img src=\"figures/qbank/t242_q1_9.png\" alt=\"T242 Q1.9 4-bit counter with synchronous load 0010 on Q3 AND Q0\" />",
  "solutionHtml": "<p>Parallel inputs load $D_3D_2D_1D_0 = 0010_2$ ($2$) whenever <code>Q3 &amp; Q0 = 1</code> ($1001_2 = 9$). With synchronous load, state $1001$ stays visible for one cycle and reloads $0010$ on the next rising clock edge, giving $0010$ to $1001$.</p>",
  "answerText": "(B) 0010 to 1001",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t242_fin_q1_10",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.10",
  "questionNumber": "Q1.10",
  "section": "Ch12",
  "topic": "Modulo counter with async load",
  "difficulty": "Medium",
  "question": "<p>Given the circuit below made of a 4-bit counter with <strong>asynchronous</strong> load and a clock frequency of $90\\text{ MHz}$, the circuit will count from ____ to ____ (in binary):</p><img src=\"figures/qbank/t242_q1_10.png\" alt=\"T242 Q1.10 4-bit counter with asynchronous load 0010 on Q3 AND Q0\" />",
  "choices": [
   "0010 to 1000",
   "0010 to 1001",
   "0011 to 1000",
   "0011 to 1001",
   "None of the above"
  ],
  "correct_answer": "A",
  "solution": "<p>Parallel inputs load $0010_2$ when <code>Q3 &amp; Q0 = 1</code> ($1001_2 = 9$). Because load is <strong>asynchronous</strong>, $1001$ resets immediately back to $0010$ in nanoseconds and never completes a clock cycle, so the stable count range is $0010$ to $1000$.</p>",
  "promptHtml": "<p>Given the circuit below made of a 4-bit counter with <strong>asynchronous</strong> load and a clock frequency of $90\\text{ MHz}$, the circuit will count from ____ to ____ (in binary):</p><img src=\"figures/qbank/t242_q1_10.png\" alt=\"T242 Q1.10 4-bit counter with asynchronous load 0010 on Q3 AND Q0\" />",
  "solutionHtml": "<p>Parallel inputs load $0010_2$ when <code>Q3 &amp; Q0 = 1</code> ($1001_2 = 9$). Because load is <strong>asynchronous</strong>, $1001$ resets immediately back to $0010$ in nanoseconds and never completes a clock cycle, so the stable count range is $0010$ to $1000$.</p>",
  "answerText": "(A) 0010 to 1000",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t241_fin_q7a",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "7a",
  "questionNumber": "Q7a",
  "section": "Ch12",
  "topic": "5-bit synchronous counter freq",
  "difficulty": "Easy",
  "question": "For a 5-bit synchronous binary up-counter with outputs $Q_4, Q_3, Q_2, Q_1, Q_0$ and an input clock frequency of $400\\text{ MHz}$, what is the frequency of $Q_3$?",
  "choices": [
   "100 MHz",
   "50 MHz",
   "25 MHz",
   "200 MHz",
   "400 MHz"
  ],
  "correct_answer": "C",
  "solution": "<p>Bit $Q_n$ divides the input clock by $2^{n+1}$. For $Q_3$ ($n=3$): $f_{Q_3} = 400 / 2^{4} = 400 / 16 = 25\\text{ MHz}$.</p>",
  "promptHtml": "For a 5-bit synchronous binary up-counter with outputs $Q_4, Q_3, Q_2, Q_1, Q_0$ and an input clock frequency of $400\\text{ MHz}$, what is the frequency of $Q_3$?",
  "solutionHtml": "<p>Bit $Q_n$ divides the input clock by $2^{n+1}$. For $Q_3$ ($n=3$): $f_{Q_3} = 400 / 2^{4} = 400 / 16 = 25\\text{ MHz}$.</p>",
  "answerText": "(C) 25 MHz",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "t241_fin_q7b",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "7b",
  "questionNumber": "Q7b",
  "section": "Ch12",
  "topic": "Mod-7 synchronous counter clock",
  "difficulty": "Medium",
  "question": "<p>In the 3-bit synchronous up-counter below (<code>EN = 1</code>, external <code>Reset = 0</code>, synchronous <code>Reset</code>) with <code>CLK = 840 MHz</code>, what is the frequency of signal <code>NCLK</code>?</p><img src=\"figures/qbank/t241_q7b.png\" alt=\"T241 Q7b 3-bit Up Counter clearing when Q2 AND Q1 = 1\" />",
  "choices": [
   "210 MHz",
   "120 MHz",
   "140 MHz",
   "168 MHz",
   "105 MHz"
  ],
  "correct_answer": "B",
  "solution": "<p><code>NCLK = Q2 &amp; Q1</code> triggers first at binary $110_2 = 6$. Since <code>Reset</code> is synchronous, the counter stays at $6$ for one clock cycle and resets to $0$ on the next rising edge (counting $0..6$: <strong>7 clock cycles</strong>). Thus $f_{NCLK} = 840 / 7 = 120\\text{ MHz}$.</p>",
  "promptHtml": "<p>In the 3-bit synchronous up-counter below (<code>EN = 1</code>, external <code>Reset = 0</code>, synchronous <code>Reset</code>) with <code>CLK = 840 MHz</code>, what is the frequency of signal <code>NCLK</code>?</p><img src=\"figures/qbank/t241_q7b.png\" alt=\"T241 Q7b 3-bit Up Counter clearing when Q2 AND Q1 = 1\" />",
  "solutionHtml": "<p><code>NCLK = Q2 &amp; Q1</code> triggers first at binary $110_2 = 6$. Since <code>Reset</code> is synchronous, the counter stays at $6$ for one clock cycle and resets to $0$ on the next rising edge (counting $0..6$: <strong>7 clock cycles</strong>). Thus $f_{NCLK} = 840 / 7 = 120\\text{ MHz}$.</p>",
  "answerText": "(B) 120 MHz",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t241_fin_q7c",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "7c",
  "questionNumber": "Q7c",
  "section": "Ch12",
  "topic": "3-bit asynchronous counter type",
  "difficulty": "Easy",
  "question": "<p>Identify the exact counter type shown below (positive-edge D flip-flops):</p><img src=\"figures/qbank/t241_q7c.png\" alt=\"T241 Q7c 3-bit ripple counter clocked by Q outputs\" />",
  "choices": [
   "Asynchronous down-counter",
   "Synchronous down-counter",
   "Asynchronous up-counter",
   "Synchronous up-counter"
  ],
  "correct_answer": "A",
  "solution": "<p>Each stage is positive-edge triggered and is clocked directly by the previous $Q_i$ output ($Q_0$ clocks $Q_1$; $Q_1$ clocks $Q_2$). When $Q_0$ rises ($0 \\to 1$), $Q_1$ toggles—tracing $111 \\to 110 \\to 101 \\dots$ gives an <strong>Asynchronous down-counter</strong>.</p>",
  "promptHtml": "<p>Identify the exact counter type shown below (positive-edge D flip-flops):</p><img src=\"figures/qbank/t241_q7c.png\" alt=\"T241 Q7c 3-bit ripple counter clocked by Q outputs\" />",
  "solutionHtml": "<p>Each stage is positive-edge triggered and is clocked directly by the previous $Q_i$ output ($Q_0$ clocks $Q_1$; $Q_1$ clocks $Q_2$). When $Q_0$ rises ($0 \\to 1$), $Q_1$ toggles—tracing $111 \\to 110 \\to 101 \\dots$ gives an <strong>Asynchronous down-counter</strong>.</p>",
  "answerText": "(A) Asynchronous down-counter",
  "conceptIds": [
   "v12-sec-4"
  ]
 },
 {
  "id": "t241_fin_q7d",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "7d",
  "questionNumber": "Q7d",
  "section": "Ch12",
  "topic": "Step-size counter circuit",
  "difficulty": "Medium",
  "question": "<p>In the 3-bit counter circuit shown below, when <code>EN = 1</code> the counter will:</p><img src=\"figures/qbank/t241_q7d.png\" alt=\"T241 Q7d 3-bit counter with Q0 held and Q1, Q2 XNOR feedback\" />",
  "choices": [
   "Count up by 1",
   "Count up by 2",
   "Count down by 1",
   "Count down by 2"
  ],
  "correct_answer": "D",
  "solution": "<p>$D_0 = Q_0$ holds $Q_0$ constant while $Q_2Q_1$ counts down by $1$ each step ($D_1 = \\overline{Q_1 \\oplus \\overline{EN}}$ toggles $Q_1$ every clock when <code>EN = 1</code>, and $Q_2$ toggles when $Q_1 = 0$), decrementing the 3-bit value by $2$ each clock cycle (<strong>Count down by 2</strong>).</p>",
  "promptHtml": "<p>In the 3-bit counter circuit shown below, when <code>EN = 1</code> the counter will:</p><img src=\"figures/qbank/t241_q7d.png\" alt=\"T241 Q7d 3-bit counter with Q0 held and Q1, Q2 XNOR feedback\" />",
  "solutionHtml": "<p>$D_0 = Q_0$ holds $Q_0$ constant while $Q_2Q_1$ counts down by $1$ each step ($D_1 = \\overline{Q_1 \\oplus \\overline{EN}}$ toggles $Q_1$ every clock when <code>EN = 1</code>, and $Q_2$ toggles when $Q_1 = 0$), decrementing the 3-bit value by $2$ each clock cycle (<strong>Count down by 2</strong>).</p>",
  "answerText": "(D) Count down by 2",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "t241_fin_q7e",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "7e",
  "questionNumber": "Q7e",
  "section": "Ch12",
  "topic": "Cascaded 8-bit down counter range",
  "difficulty": "Medium",
  "question": "<p>Two 4-bit synchronous down counters with synchronous load (<code>LD</code>) load hex <code>F</code> into each nibble when <code>PR = 1</code>. When <code>PR = 0</code> and <code>EN = 1</code>, the 8-bit circuit repeats:</p><img src=\"figures/qbank/t241_q7e.png\" alt=\"T241 Q7e two cascaded 4-bit down counters\" />",
  "choices": [
   "Count down from 255 to 3",
   "Count down from 255 to 4",
   "Count down from 255 to 227",
   "Count down from 255 to 228",
   "Count down from 255 to 243"
  ],
  "correct_answer": "C",
  "solution": "<p>Top counter holds the upper nibble (<code>F</code> = 15) and only decrements when enabled; the bottom logic detects upper $Q_7..Q_4$ ($1110_2 = E$) and lower nibble $0011_2 = 3$ ($E3_{16} = 227$), reloading $FF_{16} = 255$ on the next clock edge. Thus it counts down from $255$ to $227$.</p>",
  "promptHtml": "<p>Two 4-bit synchronous down counters with synchronous load (<code>LD</code>) load hex <code>F</code> into each nibble when <code>PR = 1</code>. When <code>PR = 0</code> and <code>EN = 1</code>, the 8-bit circuit repeats:</p><img src=\"figures/qbank/t241_q7e.png\" alt=\"T241 Q7e two cascaded 4-bit down counters\" />",
  "solutionHtml": "<p>Top counter holds the upper nibble (<code>F</code> = 15) and only decrements when enabled; the bottom logic detects upper $Q_7..Q_4$ ($1110_2 = E$) and lower nibble $0011_2 = 3$ ($E3_{16} = 227$), reloading $FF_{16} = 255$ on the next clock edge. Thus it counts down from $255$ to $227$.</p>",
  "answerText": "(C) Count down from 255 to 227",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t232_fin_q1_1",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.1",
  "questionNumber": "Q1.1",
  "section": "Ch12",
  "topic": "Ripple counter definition",
  "difficulty": "Easy",
  "question": "A ripple counter is a counter that:",
  "choices": [
   "Works synchronously but passes the carry from one bit to the next.",
   "Works asynchronously by using each bit as a clock to the next bit.",
   "Works synchronously or asynchronously.",
   "Counts \"up\" synchronously and \"down\" asynchronously.",
   "None of the above"
  ],
  "correct_answer": "B",
  "solution": "<p>In a ripple (asynchronous) counter, only bit 0 receives the external clock; each subsequent flip-flop is clocked by the output (or complement) of the preceding flip-flop.</p>",
  "promptHtml": "A ripple counter is a counter that:",
  "solutionHtml": "<p>In a ripple (asynchronous) counter, only bit 0 receives the external clock; each subsequent flip-flop is clocked by the output (or complement) of the preceding flip-flop.</p>",
  "answerText": "(B) Works asynchronously by using each bit as a clock to the next bit.",
  "conceptIds": [
   "v12-sec-4"
  ]
 },
 {
  "id": "t232_fin_q1_7",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.7",
  "questionNumber": "Q1.7",
  "section": "Ch12",
  "topic": "Universal register with XOR feedback",
  "difficulty": "Medium",
  "question": "<p>Using a Universal Register with $S_1 = S_0 = 1$ (parallel load), if initially $Q_3Q_2Q_1Q_0 = 1010$, then after 2 clock cycles what is $Q_3Q_2Q_1Q_0$?</p><img src=\"figures/qbank/t232_q1_7.png\" alt=\"T232 Q1.7 Universal Register with XOR feedback\" />",
  "choices": [
   "$Q_3Q_2Q_1Q_0 = 1111$",
   "$Q_3Q_2Q_1Q_0 = 1010$",
   "$Q_3Q_2Q_1Q_0 = 0101$",
   "$Q_3Q_2Q_1Q_0 = 0000$",
   "None of the above"
  ],
  "correct_answer": "D",
  "solution": "<p>Cycle 1: $D_3D_2 = 1 \\oplus 0 = 1$, $D_1D_0 = 1 \\oplus 0 = 1$, giving $1111$. Cycle 2: $D_3D_2 = 1 \\oplus 1 = 0$, $D_1D_0 = 1 \\oplus 1 = 0$, giving $0000$.</p>",
  "promptHtml": "<p>Using a Universal Register with $S_1 = S_0 = 1$ (parallel load), if initially $Q_3Q_2Q_1Q_0 = 1010$, then after 2 clock cycles what is $Q_3Q_2Q_1Q_0$?</p><img src=\"figures/qbank/t232_q1_7.png\" alt=\"T232 Q1.7 Universal Register with XOR feedback\" />",
  "solutionHtml": "<p>Cycle 1: $D_3D_2 = 1 \\oplus 0 = 1$, $D_1D_0 = 1 \\oplus 0 = 1$, giving $1111$. Cycle 2: $D_3D_2 = 1 \\oplus 1 = 0$, $D_1D_0 = 1 \\oplus 1 = 0$, giving $0000$.</p>",
  "answerText": "(D) $Q_3Q_2Q_1Q_0 = 0000$",
  "conceptIds": [
   "v12-sec-3"
  ]
 },
 {
  "id": "t232_fin_q1_8",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.8",
  "questionNumber": "Q1.8",
  "section": "Ch12",
  "topic": "Counter schematic identification",
  "difficulty": "Medium",
  "question": "<p>Identify the 3-bit sequential circuit shown below:</p><img src=\"figures/qbank/t232_q1_8.png\" alt=\"T232 Q1.8 3-bit D-FF XNOR counter with En\" />",
  "choices": [
   "3-bit Shift Right Register with Enable",
   "3-bit Shift Left Register with Enable",
   "3-bit Down Counter with Enable",
   "3-bit Parallel Load Register",
   "None of the above"
  ],
  "correct_answer": "C",
  "solution": "<p>Each flip-flop uses XNOR/XOR toggle logic where $Q_0$ toggles when <code>En = 1</code>, $Q_1$ toggles when <code>En = 1</code> and $Q_0 = 0$, and $Q_2$ toggles when $Q_1 = Q_0 = 0$ — decrementing the binary count on each active edge: a <strong>3-bit Down Counter with Enable</strong>.</p>",
  "promptHtml": "<p>Identify the 3-bit sequential circuit shown below:</p><img src=\"figures/qbank/t232_q1_8.png\" alt=\"T232 Q1.8 3-bit D-FF XNOR counter with En\" />",
  "solutionHtml": "<p>Each flip-flop uses XNOR/XOR toggle logic where $Q_0$ toggles when <code>En = 1</code>, $Q_1$ toggles when <code>En = 1</code> and $Q_0 = 0$, and $Q_2$ toggles when $Q_1 = Q_0 = 0$ — decrementing the binary count on each active edge: a <strong>3-bit Down Counter with Enable</strong>.</p>",
  "answerText": "(C) 3-bit Down Counter with Enable",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "t232_fin_q1_15",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "1.15",
  "questionNumber": "Q1.15",
  "section": "Ch12",
  "topic": "Counter bit frequency",
  "difficulty": "Easy",
  "question": "For a 4-bit synchronous binary counter (outputs $Q_3, Q_2, Q_1, Q_0$) with an input clock frequency of $32\\text{ MHz}$, the frequency of $Q_2$ is ____ MHz.",
  "choices": [
   "4",
   "2",
   "8",
   "16",
   "None of the above"
  ],
  "correct_answer": "A",
  "solution": "<p>Bit $Q_2$ divides the input clock by $2^{2+1} = 2^3 = 8$: $f_{Q_2} = 32 / 8 = 4\\text{ MHz}$.</p>",
  "promptHtml": "For a 4-bit synchronous binary counter (outputs $Q_3, Q_2, Q_1, Q_0$) with an input clock frequency of $32\\text{ MHz}$, the frequency of $Q_2$ is ____ MHz.",
  "solutionHtml": "<p>Bit $Q_2$ divides the input clock by $2^{2+1} = 2^3 = 8$: $f_{Q_2} = 32 / 8 = 4\\text{ MHz}$.</p>",
  "answerText": "(A) 4",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "t231_fin_q1",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch12",
  "topic": "Register stage schematic",
  "difficulty": "Medium",
  "question": "<p>The diagram below represents one bit stage $i$ of an 8-bit register. Deduce the exact register type and control behavior:</p><img src=\"figures/qbank/t231_q1.png\" alt=\"T231 Q1 8-bit register bit slice\" />",
  "choices": [
   "Parallel-Load register with active-high clear and active-low asynchronous reset.",
   "Bi-directional shift register with active-low synchronous clear and active-high asynchronous reset.",
   "Left-shift register with active-high synchronous clear and active-low asynchronous reset.",
   "Up/Down counter with active-low synchronous clear and active-high asynchronous reset.",
   "None of the above."
  ],
  "correct_answer": "B",
  "solution": "<p>The 2-to-1 MUX feeds either $Q_{i-1}$ or $Q_{i+1}$ (bi-directional shifting). An active-low bubble on <code>clear</code> ANDed before $D$ makes <code>clear=0</code> force $D=0$ synchronously on the clock edge, and pin <code>R</code> has no bubble (active-high asynchronous reset).</p>",
  "promptHtml": "<p>The diagram below represents one bit stage $i$ of an 8-bit register. Deduce the exact register type and control behavior:</p><img src=\"figures/qbank/t231_q1.png\" alt=\"T231 Q1 8-bit register bit slice\" />",
  "solutionHtml": "<p>The 2-to-1 MUX feeds either $Q_{i-1}$ or $Q_{i+1}$ (bi-directional shifting). An active-low bubble on <code>clear</code> ANDed before $D$ makes <code>clear=0</code> force $D=0$ synchronously on the clock edge, and pin <code>R</code> has no bubble (active-high asynchronous reset).</p>",
  "answerText": "(B) Bi-directional shift register with active-low synchronous clear and active-high asynchronous reset.",
  "conceptIds": [
   "v12-sec-3"
  ]
 },
 {
  "id": "t231_fin_q3",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch12",
  "topic": "Synchronous up-counter enable logic",
  "difficulty": "Medium",
  "question": "<p>The 3-bit synchronous up-counter below counts up when <code>EN = 1</code> and holds otherwise. Which logic functions for $B$ and $C$ complete the design?</p><img src=\"figures/qbank/t231_q3.png\" alt=\"T231 Q3 3-bit synchronous up-counter with B and C missing\" />",
  "choices": [
   "$B = Q_0$ and $C = Q_1$",
   "$B = Q_0'$ and $C = Q_1'$",
   "$B = Q_0'$ and $C = Q_1' \\cdot Q_0'$",
   "$B = Q_0$ and $C = Q_1 \\cdot Q_0$",
   "None of the above."
  ],
  "correct_answer": "D",
  "solution": "<p>In a synchronous binary up-counter with enable <code>EN</code>, $Q_0$ toggles when $EN=1$, $Q_1$ toggles when $EN \\cdot Q_0 = 1$ ($B = Q_0$), and $Q_2$ toggles when $EN \\cdot Q_1 \\cdot Q_0 = 1$ ($C = Q_1 \\cdot Q_0$).</p>",
  "promptHtml": "<p>The 3-bit synchronous up-counter below counts up when <code>EN = 1</code> and holds otherwise. Which logic functions for $B$ and $C$ complete the design?</p><img src=\"figures/qbank/t231_q3.png\" alt=\"T231 Q3 3-bit synchronous up-counter with B and C missing\" />",
  "solutionHtml": "<p>In a synchronous binary up-counter with enable <code>EN</code>, $Q_0$ toggles when $EN=1$, $Q_1$ toggles when $EN \\cdot Q_0 = 1$ ($B = Q_0$), and $Q_2$ toggles when $EN \\cdot Q_1 \\cdot Q_0 = 1$ ($C = Q_1 \\cdot Q_0$).</p>",
  "answerText": "(D) $B = Q_0$ and $C = Q_1 \\cdot Q_0$",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "t231_fin_q5",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch12",
  "topic": "Parallel-load counter behavior",
  "difficulty": "Medium",
  "question": "<p>In the 3-bit counter circuit below, when <code>Load = 1</code> it loads $I_2I_1I_0$. When <code>Load = 0</code>, what counting operation does it perform?</p><img src=\"figures/qbank/t231_q5.png\" alt=\"T231 Q5 3-bit parallel load counter with Q0 held\" />",
  "choices": [
   "Counting down by 1",
   "Counting up by 2",
   "Counting up by 1",
   "Counting down by 2",
   "None of the above."
  ],
  "correct_answer": "B",
  "solution": "<p>When <code>Load = 0</code>, $D_0 = Q_0$ keeps $Q_0$ fixed; $D_1 = Q_1'$ toggles $Q_1$ every clock; $D_2 = Q_2 \\oplus Q_1$ toggles $Q_2$ whenever $Q_1=1$. Thus $(Q_2Q_1)$ increments by $1$ each edge, which is <strong>Counting up by 2</strong>.</p>",
  "promptHtml": "<p>In the 3-bit counter circuit below, when <code>Load = 1</code> it loads $I_2I_1I_0$. When <code>Load = 0</code>, what counting operation does it perform?</p><img src=\"figures/qbank/t231_q5.png\" alt=\"T231 Q5 3-bit parallel load counter with Q0 held\" />",
  "solutionHtml": "<p>When <code>Load = 0</code>, $D_0 = Q_0$ keeps $Q_0$ fixed; $D_1 = Q_1'$ toggles $Q_1$ every clock; $D_2 = Q_2 \\oplus Q_1$ toggles $Q_2$ whenever $Q_1=1$. Thus $(Q_2Q_1)$ increments by $1$ each edge, which is <strong>Counting up by 2</strong>.</p>",
  "answerText": "(B) Counting up by 2",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "t231_fin_q12",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch12",
  "topic": "Multifunction register from schematic",
  "difficulty": "Hard",
  "question": "<p>Determine the exact control table for the 3-bit multifunction circuit below (selected by $S_1S_0$):</p><img src=\"figures/qbank/t231_q12.png\" alt=\"T231 Q12 3-bit multifunction register with 4-to-1 MUXes\" />",
  "choices": [
   "00: No Change | 01: Sync Clear | 10: Count Down | 11: Count Up",
   "00: Sync Clear | 01: Parallel Load | 10: Shift Right | 11: Count Down",
   "00: No Change | 01: Sync Clear | 10: Shift Right | 11: Count Down",
   "00: No Change | 01: Parallel Load | 10: Count Up | 11: Count Down",
   "00: No Change | 01: Parallel Load | 10: Shift Right | 11: Shift Left"
  ],
  "correct_answer": "C",
  "solution": "<p>Leg <code>00</code> feeds $Q_i$ back (No Change). Leg <code>01</code> feeds constant <code>0</code> (Synchronous Clear). Leg <code>10</code> passes $Sin \\to Q_2 \\to Q_1 \\to Q_0$ (Shift Right). Leg <code>11</code> wires $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0'$, $D_2 = Q_2 \\oplus (Q_1' Q_0')$ — binary decrement (Count Down).</p>",
  "promptHtml": "<p>Determine the exact control table for the 3-bit multifunction circuit below (selected by $S_1S_0$):</p><img src=\"figures/qbank/t231_q12.png\" alt=\"T231 Q12 3-bit multifunction register with 4-to-1 MUXes\" />",
  "solutionHtml": "<p>Leg <code>00</code> feeds $Q_i$ back (No Change). Leg <code>01</code> feeds constant <code>0</code> (Synchronous Clear). Leg <code>10</code> passes $Sin \\to Q_2 \\to Q_1 \\to Q_0$ (Shift Right). Leg <code>11</code> wires $D_0 = Q_0'$, $D_1 = Q_1 \\oplus Q_0'$, $D_2 = Q_2 \\oplus (Q_1' Q_0')$ — binary decrement (Count Down).</p>",
  "answerText": "(C) 00: No Change | 01: Sync Clear | 10: Shift Right | 11: Count Down",
  "conceptIds": [
   "v12-sec-3"
  ]
 },
 {
  "id": "t231_fin_q13",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "13",
  "questionNumber": "Q13",
  "section": "Ch12",
  "topic": "Cascaded SISO shift registers",
  "difficulty": "Medium",
  "question": "<p>Initially, 4-bit SISO shift-right registers $A = 1101$ and $B = 0101$ (MSB left, LSB right). After 3 clock cycles, the contents of $(A, B)$ are:</p><img src=\"figures/qbank/t231_q13.png\" alt=\"T231 Q13 two 4-bit SISO shift registers with circular feedback on A\" />",
  "choices": [
   "0101, 1010",
   "0100, 0101",
   "1101, 0101",
   "1101, 1010",
   "1011, 1010"
  ],
  "correct_answer": "E",
  "solution": "<p>On each clock, $A$'s LSB enters both $A$'s MSB (rotate right) and $B$'s MSB (shift right). Cycle 1: $A=1110, B=1010$. Cycle 2: $A=0111, B=0101$. Cycle 3: $A=1011, B=1010$.</p>",
  "promptHtml": "<p>Initially, 4-bit SISO shift-right registers $A = 1101$ and $B = 0101$ (MSB left, LSB right). After 3 clock cycles, the contents of $(A, B)$ are:</p><img src=\"figures/qbank/t231_q13.png\" alt=\"T231 Q13 two 4-bit SISO shift registers with circular feedback on A\" />",
  "solutionHtml": "<p>On each clock, $A$'s LSB enters both $A$'s MSB (rotate right) and $B$'s MSB (shift right). Cycle 1: $A=1110, B=1010$. Cycle 2: $A=0111, B=0101$. Cycle 3: $A=1011, B=1010$.</p>",
  "answerText": "(E) 1011, 1010",
  "conceptIds": [
   "v12-sec-2"
  ]
 },
 {
  "id": "t231_fin_q15",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "15",
  "questionNumber": "Q15",
  "section": "Ch12",
  "topic": "Positive-edge ripple counter type",
  "difficulty": "Medium",
  "question": "<p>Identify the 3-bit counter circuit below (notice positive-edge clock inputs <code>C</code> and inverted outputs driving subsequent clocks):</p><img src=\"figures/qbank/t231_q15.png\" alt=\"T231 Q15 3-bit ripple counter clocked by Qbar\" />",
  "choices": [
   "Synchronous Up Counter",
   "Synchronous Down Counter",
   "Asynchronous Down Counter",
   "Asynchronous Up Counter",
   "None of the above."
  ],
  "correct_answer": "D",
  "solution": "<p>Each positive-edge FF toggles because $D_i = Q_i'$. Stage 1 is clocked by $Q_0'$, which rises ($0 \\to 1$) precisely when $Q_0$ falls ($1 \\to 0$). Toggling the next bit when the lower bit goes $1 \\to 0$ counts <strong>UP</strong> ($000 \\to 001 \\to 010 \\dots$) asynchronously.</p>",
  "promptHtml": "<p>Identify the 3-bit counter circuit below (notice positive-edge clock inputs <code>C</code> and inverted outputs driving subsequent clocks):</p><img src=\"figures/qbank/t231_q15.png\" alt=\"T231 Q15 3-bit ripple counter clocked by Qbar\" />",
  "solutionHtml": "<p>Each positive-edge FF toggles because $D_i = Q_i'$. Stage 1 is clocked by $Q_0'$, which rises ($0 \\to 1$) precisely when $Q_0$ falls ($1 \\to 0$). Toggling the next bit when the lower bit goes $1 \\to 0$ counts <strong>UP</strong> ($000 \\to 001 \\to 010 \\dots$) asynchronously.</p>",
  "answerText": "(D) Asynchronous Up Counter",
  "conceptIds": [
   "v12-sec-4"
  ]
 },
 {
  "id": "t231_fin_q21",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "21",
  "questionNumber": "Q21",
  "section": "Ch12",
  "topic": "Flip-flops for modulo-272 counter",
  "difficulty": "Easy",
  "question": "The minimum number of D flip-flops required to design a modulo-272 counter is:",
  "choices": [
   "27",
   "9",
   "11",
   "13",
   "8"
  ],
  "correct_answer": "B",
  "solution": "<p>$2^8 = 256 &lt; 272 \\le 2^9 = 512$, so $9$ flip-flops are required.</p>",
  "promptHtml": "The minimum number of D flip-flops required to design a modulo-272 counter is:",
  "solutionHtml": "<p>$2^8 = 256 &lt; 272 \\le 2^9 = 512$, so $9$ flip-flops are required.</p>",
  "answerText": "(B) 9",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t231_fin_q24",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "24",
  "questionNumber": "Q24",
  "section": "Ch12",
  "topic": "Cascading 3-bit counters into 6-bit",
  "difficulty": "Easy",
  "question": "<p>To cascade two 3-bit synchronous up counters into a 6-bit up counter below, what should drive enable <code>EN2</code> on the upper counter?</p><img src=\"figures/qbank/t231_q24.png\" alt=\"T231 Q24 two 3-bit counters cascaded\" />",
  "choices": [
   "$EN \\cdot Q_2$",
   "$Q_2 \\cdot Q_1 \\cdot Q_0$",
   "$EN \\cdot Q_2 \\cdot Q_1 \\cdot Q_0$",
   "$Q_2$",
   "None of the above."
  ],
  "correct_answer": "C",
  "solution": "<p>The upper counter should increment only when global counting is enabled ($EN = 1$) AND the lower 3-bit counter is rolling over from $111_2$ ($Q_2 \\cdot Q_1 \\cdot Q_0 = 1$). So $EN_2 = EN \\cdot Q_2 \\cdot Q_1 \\cdot Q_0$.</p>",
  "promptHtml": "<p>To cascade two 3-bit synchronous up counters into a 6-bit up counter below, what should drive enable <code>EN2</code> on the upper counter?</p><img src=\"figures/qbank/t231_q24.png\" alt=\"T231 Q24 two 3-bit counters cascaded\" />",
  "solutionHtml": "<p>The upper counter should increment only when global counting is enabled ($EN = 1$) AND the lower 3-bit counter is rolling over from $111_2$ ($Q_2 \\cdot Q_1 \\cdot Q_0 = 1$). So $EN_2 = EN \\cdot Q_2 \\cdot Q_1 \\cdot Q_0$.</p>",
  "answerText": "(C) $EN \\cdot Q_2 \\cdot Q_1 \\cdot Q_0$",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "t231_fin_q26",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "26",
  "questionNumber": "Q26",
  "section": "Ch12",
  "topic": "Counter control sequence",
  "difficulty": "Medium",
  "question": "<p>Assume synchronous <code>Clear</code> in the 4-bit binary up-counter below ($A_4$ MSB, $A_1$ LSB). Starting from $0$, what count sequence does it cycle through?</p><img src=\"figures/qbank/t231_q26.png\" alt=\"T231 Q26 4-bit counter with AND gate on A3 and A1\" />",
  "choices": [
   "0, 1, 2, 3, 4, 5",
   "0, 1, 2, 3, 4",
   "3, 4, 5",
   "3, 4",
   "None of the above"
  ],
  "correct_answer": "A",
  "solution": "<p><code>Load = 0, Count = 1</code> counts up from 0. <code>Clear = A3 &amp; A1</code> first hits $1$ at $0101_2 = 5$. Because <code>Clear</code> is <strong>synchronous</strong> (and holds priority over Count), count $5$ appears for one clock cycle and then clears to $0$ on the next rising edge: $0, 1, 2, 3, 4, 5$.</p>",
  "promptHtml": "<p>Assume synchronous <code>Clear</code> in the 4-bit binary up-counter below ($A_4$ MSB, $A_1$ LSB). Starting from $0$, what count sequence does it cycle through?</p><img src=\"figures/qbank/t231_q26.png\" alt=\"T231 Q26 4-bit counter with AND gate on A3 and A1\" />",
  "solutionHtml": "<p><code>Load = 0, Count = 1</code> counts up from 0. <code>Clear = A3 &amp; A1</code> first hits $1$ at $0101_2 = 5$. Because <code>Clear</code> is <strong>synchronous</strong> (and holds priority over Count), count $5$ appears for one clock cycle and then clears to $0$ on the next rising edge: $0, 1, 2, 3, 4, 5$.</p>",
  "answerText": "(A) 0, 1, 2, 3, 4, 5",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t231_fin_q32",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "32",
  "questionNumber": "Q32",
  "section": "Ch12",
  "topic": "Parallel-load vs shift priority",
  "difficulty": "Easy",
  "question": "<p>For bit 0 of the register below, when will parallel input $I_0$ be loaded into $A_0$ on the next rising clock edge?</p><img src=\"figures/qbank/t231_q32.png\" alt=\"T231 Q32 shift and load control logic on D-FF\" />",
  "choices": [
   "When <code>Load = 1</code> and <code>Shift = 0</code>",
   "When <code>Load = 0</code> and <code>Shift = 1</code>",
   "When <code>Load = 0</code> and <code>Shift = 0</code>",
   "When <code>Load = 1</code> and <code>Shift = 1</code>",
   "None of the above"
  ],
  "correct_answer": "A",
  "solution": "<p>The middle AND gate feeding OR into $D$ receives $I_0$, <code>Load</code> (direct), and inverted <code>Shift'</code>. So $I_0$ transfers only when <code>Load = 1</code> and <code>Shift = 0</code> (Shift has priority if both are 1).</p>",
  "promptHtml": "<p>For bit 0 of the register below, when will parallel input $I_0$ be loaded into $A_0$ on the next rising clock edge?</p><img src=\"figures/qbank/t231_q32.png\" alt=\"T231 Q32 shift and load control logic on D-FF\" />",
  "solutionHtml": "<p>The middle AND gate feeding OR into $D$ receives $I_0$, <code>Load</code> (direct), and inverted <code>Shift'</code>. So $I_0$ transfers only when <code>Load = 1</code> and <code>Shift = 0</code> (Shift has priority if both are 1).</p>",
  "answerText": "(A) When <code>Load = 1</code> and <code>Shift = 0</code>",
  "conceptIds": [
   "v12-sec-1",
   "v12-sec-2"
  ]
 },
 {
  "id": "t231_fin_q35",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "35",
  "questionNumber": "Q35",
  "section": "Ch12",
  "topic": "Clock frequency division",
  "difficulty": "Easy",
  "question": "A $256\\text{ Hz}$ clock drives a 10-bit binary up-counter ($Q_9Q_8\\dots Q_1Q_0$). To obtain a $1\\text{ Hz}$ output (<code>OneHzCLK</code>), which counter bit should you tap?",
  "choices": [
   "$Q_8$",
   "$Q_9$",
   "$Q_6$",
   "$Q_7$",
   "None of the above."
  ],
  "correct_answer": "D",
  "solution": "<p>Bit $Q_n$ divides the input clock by $2^{n+1}$. We need division by $256 = 2^8$, so $n + 1 = 8 \\implies n = 7$, i.e., tap $Q_7$.</p>",
  "promptHtml": "A $256\\text{ Hz}$ clock drives a 10-bit binary up-counter ($Q_9Q_8\\dots Q_1Q_0$). To obtain a $1\\text{ Hz}$ output (<code>OneHzCLK</code>), which counter bit should you tap?",
  "solutionHtml": "<p>Bit $Q_n$ divides the input clock by $2^{n+1}$. We need division by $256 = 2^8$, so $n + 1 = 8 \\implies n = 7$, i.e., tap $Q_7$.</p>",
  "answerText": "(D) $Q_7$",
  "conceptIds": [
   "v12-sec-4",
   "v12-sec-5"
  ]
 },
 {
  "id": "t221_fin_q4ii",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T221 Final Exam",
  "term": "T221",
  "number": "4.II",
  "questionNumber": "Q4.II",
  "section": "Ch12",
  "topic": "Cascading 4-bit counters for 5 Hz",
  "difficulty": "Medium",
  "question": "Two 4-bit synchronous binary up-counters ($Q_3Q_2Q_1Q_0$ each, with carry-out <code>Cout</code>) are cascaded cleanly (<code>Cout1</code> $\\to$ <code>EN2</code>) and clocked by $320\\text{ Hz}$. Which output signal produces $5\\text{ Hz}$?",
  "choices": [
   "$Q_3$ of the first counter ($\\div 16$)",
   "$Q_0$ of the second counter ($\\div 32$)",
   "$Q_2$ of the second counter ($\\div 128$)",
   "$Q_1$ of the second counter ($\\div 64$)"
  ],
  "correct_answer": "D",
  "solution": "<p>First counter produces <code>Cout1</code> once every $16$ clocks ($320 / 16 = 20\\text{ Hz}$). In the second counter, $Q_0$ toggles at $20/2 = 10\\text{ Hz}$, and $Q_1$ toggles at $20/4 = 5\\text{ Hz}$ (total $\\div 64$).</p>",
  "promptHtml": "Two 4-bit synchronous binary up-counters ($Q_3Q_2Q_1Q_0$ each, with carry-out <code>Cout</code>) are cascaded cleanly (<code>Cout1</code> $\\to$ <code>EN2</code>) and clocked by $320\\text{ Hz}$. Which output signal produces $5\\text{ Hz}$?",
  "solutionHtml": "<p>First counter produces <code>Cout1</code> once every $16$ clocks ($320 / 16 = 20\\text{ Hz}$). In the second counter, $Q_0$ toggles at $20/2 = 10\\text{ Hz}$, and $Q_1$ toggles at $20/4 = 5\\text{ Hz}$ (total $\\div 64$).</p>",
  "answerText": "(D) $Q_1$ of the second counter ($\\div 64$)",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "t213_fin_q8",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T213 Final Exam",
  "term": "T213",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch12",
  "topic": "3-digit BCD down counter 999 to 99",
  "difficulty": "Hard",
  "question": "Using three 4-bit synchronous BCD down-counters ($C_2$ hundreds, $C_1$ tens, $C_0$ units) with synchronous parallel <code>Load</code>, when counting repeatedly from $999$ down to $99$ and back to $999$, which state must trigger parallel loading of $999$?",
  "choices": [
   "$C_2=0,\\; C_1=9,\\; C_0=8$ ($098_{BCD}$)",
   "$C_2=0,\\; C_1=9,\\; C_0=9$ ($099_{BCD}$)",
   "$C_2=9,\\; C_1=9,\\; C_0=9$ ($999_{BCD}$)",
   "$C_2=0,\\; C_1=0,\\; C_0=0$ ($000_{BCD}$)"
  ],
  "correct_answer": "B",
  "solution": "<p>Because synchronous <code>Load</code> acts on the NEXT rising clock edge, decoding $C_2=0,\\; C_1=9,\\; C_0=9$ ($099$) displays $99$ for one cycle and reloads $999$ cleanly on the next edge.</p>",
  "promptHtml": "Using three 4-bit synchronous BCD down-counters ($C_2$ hundreds, $C_1$ tens, $C_0$ units) with synchronous parallel <code>Load</code>, when counting repeatedly from $999$ down to $99$ and back to $999$, which state must trigger parallel loading of $999$?",
  "solutionHtml": "<p>Because synchronous <code>Load</code> acts on the NEXT rising clock edge, decoding $C_2=0,\\; C_1=9,\\; C_0=9$ ($099$) displays $99$ for one cycle and reloads $999$ cleanly on the next edge.</p>",
  "answerText": "(B) $C_2=0,\\; C_1=9,\\; C_0=9$ ($099_{BCD}$)",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t162_fin_q6",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T162 Final Exam",
  "term": "T162",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch12",
  "topic": "Custom XOR register sequence",
  "difficulty": "Medium",
  "question": "A 3-bit synchronous circuit updates as $Q_2^+ = Q_1$, $Q_1^+ = Q_0$, $Q_0^+ = Q_2 \\oplus Q_0$. Starting from $Q_2Q_1Q_0 = 001$, what are the next two states?",
  "choices": [
   "$100 \\to 010$",
   "$010 \\to 101$",
   "$011 \\to 111$",
   "$011 \\to 101$"
  ],
  "correct_answer": "C",
  "solution": "<p>Start $001$: $Q_2^+=0, Q_1^+=1, Q_0^+=0 \\oplus 1 = 1 \\implies 011$. Next from $011$: $Q_2^+=1, Q_1^+=1, Q_0^+=0 \\oplus 1 = 1 \\implies 111$.</p>",
  "promptHtml": "A 3-bit synchronous circuit updates as $Q_2^+ = Q_1$, $Q_1^+ = Q_0$, $Q_0^+ = Q_2 \\oplus Q_0$. Starting from $Q_2Q_1Q_0 = 001$, what are the next two states?",
  "solutionHtml": "<p>Start $001$: $Q_2^+=0, Q_1^+=1, Q_0^+=0 \\oplus 1 = 1 \\implies 011$. Next from $011$: $Q_2^+=1, Q_1^+=1, Q_0^+=0 \\oplus 1 = 1 \\implies 111$.</p>",
  "answerText": "(C) $011 \\to 111$",
  "conceptIds": [
   "v12-sec-2"
  ]
 },
 {
  "id": "t161_fin_q1_7",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T161 Final Exam",
  "term": "T161",
  "number": "1.7",
  "questionNumber": "Q1.7",
  "section": "Ch12",
  "topic": "4-bit counter Q1 and Q3 frequencies",
  "difficulty": "Easy",
  "question": "A 4-bit synchronous binary counter ($Q_3Q_2Q_1Q_0$) is clocked at $48\\text{ MHz}$. What are the frequencies of $Q_1$ and $Q_3$?",
  "choices": [
   "$Q_1 = 24\\text{ MHz},\\; Q_3 = 6\\text{ MHz}$",
   "$Q_1 = 12\\text{ MHz},\\; Q_3 = 6\\text{ MHz}$",
   "$Q_1 = 12\\text{ MHz},\\; Q_3 = 3\\text{ MHz}$",
   "$Q_1 = 24\\text{ MHz},\\; Q_3 = 3\\text{ MHz}$"
  ],
  "correct_answer": "C",
  "solution": "<p>$f_{Q_1} = 48 / 2^2 = 12\\text{ MHz}$ and $f_{Q_3} = 48 / 2^4 = 48 / 16 = 3\\text{ MHz}$.</p>",
  "promptHtml": "A 4-bit synchronous binary counter ($Q_3Q_2Q_1Q_0$) is clocked at $48\\text{ MHz}$. What are the frequencies of $Q_1$ and $Q_3$?",
  "solutionHtml": "<p>$f_{Q_1} = 48 / 2^2 = 12\\text{ MHz}$ and $f_{Q_3} = 48 / 2^4 = 48 / 16 = 3\\text{ MHz}$.</p>",
  "answerText": "(C) $Q_1 = 12\\text{ MHz},\\; Q_3 = 3\\text{ MHz}$",
  "conceptIds": [
   "v12-sec-5"
  ]
 },
 {
  "id": "t151_fin_q5i",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T151 Final Exam",
  "term": "T151",
  "number": "5.i",
  "questionNumber": "Q5.i",
  "section": "Ch12",
  "topic": "Modulo-16 increment-by-3 counter",
  "difficulty": "Easy",
  "question": "Using a 4-bit register and a 4-bit binary adder to build a modulo-16 counter that increments by $3$ each clock edge ($0 \\to 3 \\to 6 \\to \\dots \\to 13 \\to 0$), what constant feeds the second operand $B$ and carry-in $C_{in}$ of the adder?",
  "choices": [
   "$B = 0010_2$ with $C_{in} = 0$",
   "$B = 0011_2$ with $C_{in} = 0$",
   "$B = 0100_2$ with $C_{in} = 0$",
   "$B = 0011_2$ with $C_{in} = 1$"
  ],
  "correct_answer": "B",
  "solution": "<p>Feeding current register output $Q$ into $A$, constant $B = 0011_2$ ($3$), and $C_{in} = 0$ computes $Q + 3 \\pmod{16}$ automatically on 4-bit wraparound.</p>",
  "promptHtml": "Using a 4-bit register and a 4-bit binary adder to build a modulo-16 counter that increments by $3$ each clock edge ($0 \\to 3 \\to 6 \\to \\dots \\to 13 \\to 0$), what constant feeds the second operand $B$ and carry-in $C_{in}$ of the adder?",
  "solutionHtml": "<p>Feeding current register output $Q$ into $A$, constant $B = 0011_2$ ($3$), and $C_{in} = 0$ computes $Q + 3 \\pmod{16}$ automatically on 4-bit wraparound.</p>",
  "answerText": "(B) $B = 0011_2$ with $C_{in} = 0$",
  "conceptIds": [
   "v12-sec-1",
   "v12-sec-6"
  ]
 },
 {
  "id": "t142_fin_q1b",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T142 Final Exam",
  "term": "T142",
  "number": "1.I",
  "questionNumber": "Q1.I",
  "section": "Ch12",
  "topic": "Async preset to 010",
  "difficulty": "Easy",
  "question": "Three D flip-flops $Q_2, Q_1, Q_0$ have active-high asynchronous <code>SET</code> and <code>CLR</code> inputs. How do you wire external <code>Reset</code> so that $Q_2Q_1Q_0$ asynchronously resets to $010$?",
  "choices": [
   "Connect <code>Reset</code> to the clock pins",
   "Connect <code>Reset</code> to <code>{SET, CLR, SET}</code>",
   "Connect <code>Reset</code> to all three <code>CLR</code> pins and tie $D_1 = 1$",
   "Connect <code>Reset</code> to <code>{CLR, SET, CLR}</code> respectively for $(Q_2, Q_1, Q_0)$"
  ],
  "correct_answer": "D",
  "solution": "<p>To force $Q_2=0, Q_1=1, Q_0=0$ asynchronously, assert <code>CLR</code> on $Q_2$, <code>SET</code> on $Q_1$, and <code>CLR</code> on $Q_0$.</p>",
  "promptHtml": "Three D flip-flops $Q_2, Q_1, Q_0$ have active-high asynchronous <code>SET</code> and <code>CLR</code> inputs. How do you wire external <code>Reset</code> so that $Q_2Q_1Q_0$ asynchronously resets to $010$?",
  "solutionHtml": "<p>To force $Q_2=0, Q_1=1, Q_0=0$ asynchronously, assert <code>CLR</code> on $Q_2$, <code>SET</code> on $Q_1$, and <code>CLR</code> on $Q_0$.</p>",
  "answerText": "(D) Connect <code>Reset</code> to <code>{CLR, SET, CLR}</code> respectively for $(Q_2, Q_1, Q_0)$",
  "conceptIds": [
   "v11-sec-3",
   "v12-sec-1"
  ]
 },
 {
  "id": "t142_fin_q1_inc3",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T142 Final Exam",
  "term": "T142",
  "number": "1.Id",
  "questionNumber": "Q1.Id",
  "section": "Ch12",
  "topic": "Decoding custom counter table",
  "difficulty": "Medium",
  "question": "<p>Analyze the partial state transition behavior below: what operation does input $x$ perform on $Q_2Q_1Q_0$?</p><table class=\"coe-widget-table\"><thead><tr><th>$Q_2Q_1Q_0$</th><th>$x=0$</th><th>$x=1$</th></tr></thead><tbody><tr><td>000</td><td>011</td><td>000</td></tr><tr><td>001</td><td>100</td><td>000</td></tr><tr><td>010</td><td>101</td><td>000</td></tr><tr><td>101</td><td>000</td><td>000</td></tr></tbody></table>",
  "choices": [
   "Mod-6 up-by-1 counter",
   "Input $x=0$ acts as synchronous clear to a down-by-3 counter",
   "Input $x=1$ acts as synchronous clear to a mod-8 increment-by-3 counter",
   "3-bit parallel-load shift-right register"
  ],
  "correct_answer": "C",
  "solution": "<p>When $x = 1$, every state transitions to $000$ on the next clock edge (synchronous clear). When $x = 0$, $0 \\to 3$, $1 \\to 4$, $2 \\to 5$, $5 \\to 0$ (mod-8 increment by 3).</p>",
  "promptHtml": "<p>Analyze the partial state transition behavior below: what operation does input $x$ perform on $Q_2Q_1Q_0$?</p><table class=\"coe-widget-table\"><thead><tr><th>$Q_2Q_1Q_0$</th><th>$x=0$</th><th>$x=1$</th></tr></thead><tbody><tr><td>000</td><td>011</td><td>000</td></tr><tr><td>001</td><td>100</td><td>000</td></tr><tr><td>010</td><td>101</td><td>000</td></tr><tr><td>101</td><td>000</td><td>000</td></tr></tbody></table>",
  "solutionHtml": "<p>When $x = 1$, every state transitions to $000$ on the next clock edge (synchronous clear). When $x = 0$, $0 \\to 3$, $1 \\to 4$, $2 \\to 5$, $5 \\to 0$ (mod-8 increment by 3).</p>",
  "answerText": "(C) Input $x=1$ acts as synchronous clear to a mod-8 increment-by-3 counter",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "t141_fin_q5a",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T141 Final Exam",
  "term": "T141",
  "number": "5a",
  "questionNumber": "Q5a",
  "section": "Ch12",
  "topic": "Asynchronous vs synchronous clocking",
  "difficulty": "Easy",
  "question": "In a 3-FF circuit where external <code>Clk</code> feeds ONLY the first flip-flop <code>A</code>, while <code>A</code>'s output clocks <code>B</code> and <code>B</code>'s output clocks <code>C</code>, the circuit is clocked:",
  "choices": [
   "Synchronously",
   "Asynchronously (Ripple clocking)"
  ],
  "correct_answer": "B",
  "solution": "<p>When flip-flops do not share a single common clock signal (because outputs clock later stages), the circuit is clocked <strong>asynchronously</strong>.</p>",
  "promptHtml": "In a 3-FF circuit where external <code>Clk</code> feeds ONLY the first flip-flop <code>A</code>, while <code>A</code>'s output clocks <code>B</code> and <code>B</code>'s output clocks <code>C</code>, the circuit is clocked:",
  "solutionHtml": "<p>When flip-flops do not share a single common clock signal (because outputs clock later stages), the circuit is clocked <strong>asynchronously</strong>.</p>",
  "answerText": "(B) Asynchronously (Ripple clocking)",
  "conceptIds": [
   "v12-sec-4"
  ]
 },
 {
  "id": "t141_fin_q6a",
  "topicId": "v12",
  "topicTitle": "Registers & Counters",
  "source": "T141 Final Exam",
  "term": "T141",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch12",
  "topic": "Modulo-12 months counter",
  "difficulty": "Medium",
  "question": "A digital calendar uses a 4-bit counter with synchronous <code>Clr</code> (to 0) or synchronous <code>Load</code> (to 1) to count months $1..12$ ($0001_2$ to $1100_2$). Which state triggers synchronous <code>Load = 1</code> (loading $0001_2$)?",
  "choices": [
   "Month $12$ ($1100_2 = m_3 m_2 m_1' m_0'$)",
   "Month $13$ ($1101_2$)",
   "Month $11$ ($1011_2$)",
   "Month $15$ ($1111_2$)"
  ],
  "correct_answer": "A",
  "solution": "<p>With <strong>synchronous</strong> Load, month $12$ ($m_3 m_2 = 11$ for $1100_2$ and higher) triggers <code>Load = m3 &amp; m2</code> so after staying at $12$ for one clock cycle, it reloads $1$ ($0001_2$) on the next edge.</p>",
  "promptHtml": "A digital calendar uses a 4-bit counter with synchronous <code>Clr</code> (to 0) or synchronous <code>Load</code> (to 1) to count months $1..12$ ($0001_2$ to $1100_2$). Which state triggers synchronous <code>Load = 1</code> (loading $0001_2$)?",
  "solutionHtml": "<p>With <strong>synchronous</strong> Load, month $12$ ($m_3 m_2 = 11$ for $1100_2$ and higher) triggers <code>Load = m3 &amp; m2</code> so after staying at $12$ for one clock cycle, it reloads $1$ ($0001_2$) on the next edge.</p>",
  "answerText": "(A) Month $12$ ($1100_2 = m_3 m_2 m_1' m_0'$)",
  "conceptIds": [
   "v12-sec-6"
  ]
 },
 {
  "id": "prac_v13_1",
  "topicId": "v13",
  "topicTitle": "Verilog Part 3 — Sequential, FSM, Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "1",
  "questionNumber": "Q1",
  "section": "Ch13",
  "topic": "Non-blocking",
  "difficulty": "Medium",
  "question": "In <code>always @(posedge clk) begin a &lt;= b; b &lt;= a; end</code> with a = 0, b = 1 before the edge, what happens?",
  "choices": [
   "Both become 0",
   "Both become 1",
   "They swap",
   "Nothing changes"
  ],
  "correct_answer": "C",
  "solution": "<p>All right-hand sides are read first, then all updates happen together: a = 1, b = 0.</p>",
  "promptHtml": "In <code>always @(posedge clk) begin a &lt;= b; b &lt;= a; end</code> with a = 0, b = 1 before the edge, what happens?",
  "solutionHtml": "<p>All right-hand sides are read first, then all updates happen together: a = 1, b = 0.</p>",
  "answerText": "(C) They swap",
  "conceptIds": [
   "v13-sec-3"
  ]
 },
 {
  "id": "prac_v13_2",
  "topicId": "v13",
  "topicTitle": "Verilog Part 3 — Sequential, FSM, Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "2",
  "questionNumber": "Q2",
  "section": "Ch13",
  "topic": "Asynchronous reset",
  "difficulty": "Easy",
  "question": "Which sensitivity list gives a D flip-flop with an asynchronous active-high reset?",
  "choices": [
   "<code>@(posedge clk)</code>",
   "<code>@(*)</code>",
   "<code>@(posedge clk or posedge rst)</code>",
   "<code>@(rst)</code>"
  ],
  "correct_answer": "C",
  "solution": "<p>The reset must appear in the list so it acts without waiting for the clock.</p>",
  "promptHtml": "Which sensitivity list gives a D flip-flop with an asynchronous active-high reset?",
  "solutionHtml": "<p>The reset must appear in the list so it acts without waiting for the clock.</p>",
  "answerText": "(C) @(posedge clk or posedge rst)",
  "conceptIds": [
   "v13-sec-2"
  ]
 },
 {
  "id": "prac_v13_3",
  "topicId": "v13",
  "topicTitle": "Verilog Part 3 — Sequential, FSM, Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "3",
  "questionNumber": "Q3",
  "section": "Ch13",
  "topic": "Shift in Verilog",
  "difficulty": "Easy",
  "question": "Which line (inside a clocked block) is a 4-bit shift-right register with serial input si?",
  "choices": [
   "<code>q &lt;= {q[2:0], si};</code>",
   "<code>q &lt;= {si, q[3:1]};</code>",
   "<code>q = q &gt;&gt; si;</code>",
   "<code>q &lt;= si;</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>The serial input becomes the new MSB and bits 3..1 move down.</p>",
  "promptHtml": "Which line (inside a clocked block) is a 4-bit shift-right register with serial input si?",
  "solutionHtml": "<p>The serial input becomes the new MSB and bits 3..1 move down.</p>",
  "answerText": "(B) q &lt;= {si, q[3:1]};",
  "conceptIds": [
   "v13-sec-4"
  ]
 },
 {
  "id": "prac_v13_4",
  "topicId": "v13",
  "topicTitle": "Verilog Part 3 — Sequential, FSM, Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "4",
  "questionNumber": "Q4",
  "section": "Ch13",
  "topic": "Blocking in clocked blocks",
  "difficulty": "Medium",
  "question": "<code>always @(posedge clk) begin q1 = d; q2 = q1; end</code> (blocking) is written for a 2-stage shift register. What is built?",
  "choices": [
   "A correct 2-stage shift register",
   "Effectively one stage: q2 copies d at the same edge",
   "A latch",
   "Nothing (syntax error)"
  ],
  "correct_answer": "B",
  "solution": "<p>The second line sees the new q1, so both registers get d at the same edge.</p>",
  "promptHtml": "<code>always @(posedge clk) begin q1 = d; q2 = q1; end</code> (blocking) is written for a 2-stage shift register. What is built?",
  "solutionHtml": "<p>The second line sees the new q1, so both registers get d at the same edge.</p>",
  "answerText": "(B) Effectively one stage: q2 copies d at the same edge",
  "conceptIds": [
   "v13-sec-3"
  ]
 },
 {
  "id": "prac_v13_5",
  "topicId": "v13",
  "topicTitle": "Verilog Part 3 — Sequential, FSM, Registers & Counters",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "5",
  "questionNumber": "Q5",
  "section": "Ch13",
  "topic": "FSM coding",
  "difficulty": "Medium",
  "question": "In the combinational next-state block of an FSM, why write <code>next = S0;</code> before the case?",
  "choices": [
   "It resets the flip-flops",
   "It avoids an inferred latch by giving next a value on every path",
   "It makes the block clocked",
   "It is required syntax"
  ],
  "correct_answer": "B",
  "solution": "<p>A default assignment guarantees every path assigns <code>next</code>.</p>",
  "promptHtml": "In the combinational next-state block of an FSM, why write <code>next = S0;</code> before the case?",
  "solutionHtml": "<p>A default assignment guarantees every path assigns <code>next</code>.</p>",
  "answerText": "(B) It avoids an inferred latch by giving next a value on every path",
  "conceptIds": [
   "v13-sec-5"
  ]
 },
 {
  "id": "c_v13_1a",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch13",
  "topic": "Verilog D latch vs D-FF",
  "difficulty": "Easy",
  "question": "Which <code>always</code> block correctly models an edge-triggered D flip-flop rather than a level-sensitive D latch?",
  "choices": [
   "<code>always @(posedge clk) q <= d;</code>",
   "<code>always @(clk, d) if (clk) q <= d;</code>",
   "<code>always @(*) if (clk) q = d;</code>",
   "<code>assign q = clk ? d : q;</code>"
  ],
  "correct_answer": "A",
  "solution": "<p><code>@(posedge clk)</code> triggers only on the $0 \\to 1$ rising transition of <code>clk</code>, modeling a flip-flop. <code>@(clk, d)</code> or <code>@(*)</code> with <code>if (clk)</code> models a transparent level-sensitive D latch.</p>",
  "promptHtml": "Which <code>always</code> block correctly models an edge-triggered D flip-flop rather than a level-sensitive D latch?",
  "solutionHtml": "<p><code>@(posedge clk)</code> triggers only on the $0 \\to 1$ rising transition of <code>clk</code>, modeling a flip-flop. <code>@(clk, d)</code> or <code>@(*)</code> with <code>if (clk)</code> models a transparent level-sensitive D latch.</p>",
  "answerText": "(A) <code>always @(posedge clk) q <= d;</code>",
  "conceptIds": [
   "v13-sec-1"
  ]
 },
 {
  "id": "c_v13_1b",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "7",
  "questionNumber": "Q7",
  "section": "Ch13",
  "topic": "Modeling D latch in Verilog",
  "difficulty": "Easy",
  "question": "Which Verilog behavioral code intentionally describes a transparent positive-level D latch?",
  "choices": [
   "<code>always @(negedge en) q <= d;</code>",
   "<code>always @(posedge en) q <= d;</code>",
   "<code>always @(*) q = en & d;</code>",
   "<code>always @(en, d) if (en) q = d;</code>"
  ],
  "correct_answer": "D",
  "solution": "<p>When <code>en</code> is in a level-sensitive sensitivity list without <code>posedge</code>/<code>negedge</code> and <code>q</code> is omitted when <code>en == 0</code>, synthesis creates a D latch that tracks <code>d</code> while <code>en = 1</code> and holds when <code>en = 0</code>.</p>",
  "promptHtml": "Which Verilog behavioral code intentionally describes a transparent positive-level D latch?",
  "solutionHtml": "<p>When <code>en</code> is in a level-sensitive sensitivity list without <code>posedge</code>/<code>negedge</code> and <code>q</code> is omitted when <code>en == 0</code>, synthesis creates a D latch that tracks <code>d</code> while <code>en = 1</code> and holds when <code>en = 0</code>.</p>",
  "answerText": "(D) <code>always @(en, d) if (en) q = d;</code>",
  "conceptIds": [
   "v13-sec-1"
  ]
 },
 {
  "id": "c_v13_2a",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "8",
  "questionNumber": "Q8",
  "section": "Ch13",
  "topic": "Synchronous reset in Verilog",
  "difficulty": "Easy",
  "question": "Which Verilog block describes a D flip-flop with a <strong>SYNCHRONOUS</strong> active-high reset <code>rst</code>?",
  "choices": [
   "<code>always @(posedge rst) q <= 0;</code>",
   "<code>always @(posedge clk, posedge rst) if (rst) q <= 0; else q <= d;</code>",
   "<code>always @(posedge clk) if (rst) q <= 0; else q <= d;</code>",
   "<code>always @(rst, d) if (rst) q = 0;</code>"
  ],
  "correct_answer": "C",
  "solution": "<p>With only <code>posedge clk</code> in the sensitivity list, <code>rst</code> is sampled exclusively at the rising clock edge—synchronous reset.</p>",
  "promptHtml": "Which Verilog block describes a D flip-flop with a <strong>SYNCHRONOUS</strong> active-high reset <code>rst</code>?",
  "solutionHtml": "<p>With only <code>posedge clk</code> in the sensitivity list, <code>rst</code> is sampled exclusively at the rising clock edge—synchronous reset.</p>",
  "answerText": "(C) <code>always @(posedge clk) if (rst) q <= 0; else q <= d;</code>",
  "conceptIds": [
   "v13-sec-2"
  ]
 },
 {
  "id": "c_v13_4a",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "9",
  "questionNumber": "Q9",
  "section": "Ch13",
  "topic": "Verilog up-counter with sync load",
  "difficulty": "Easy",
  "question": "Inside <code>always @(posedge clk)</code>, which code builds a 4-bit counter with synchronous clear (<code>clr</code>) and enable (<code>en</code>)?",
  "choices": [
   "<code>if (en) q <= 4'd0; else q <= q + 1;</code>",
   "<code>if (clr) q <= 4'd0; else if (en) q <= q + 1'b1;</code>",
   "<code>q = clr ? 0 : q + en;</code> inside <code>always @(*)</code>",
   "<code>always @(q) q <= q + 1;</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>Synchronous priority checks <code>clr</code> first to reset <code>q</code> to <code>0</code>, otherwise <code>else if (en)</code> increments <code>q</code> by <code>1</code> on each <code>posedge clk</code>, and holds <code>q</code> when both are <code>0</code>.</p>",
  "promptHtml": "Inside <code>always @(posedge clk)</code>, which code builds a 4-bit counter with synchronous clear (<code>clr</code>) and enable (<code>en</code>)?",
  "solutionHtml": "<p>Synchronous priority checks <code>clr</code> first to reset <code>q</code> to <code>0</code>, otherwise <code>else if (en)</code> increments <code>q</code> by <code>1</code> on each <code>posedge clk</code>, and holds <code>q</code> when both are <code>0</code>.</p>",
  "answerText": "(B) <code>if (clr) q <= 4'd0; else if (en) q <= q + 1'b1;</code>",
  "conceptIds": [
   "v13-sec-4"
  ]
 },
 {
  "id": "c_v13_5a",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "10",
  "questionNumber": "Q10",
  "section": "Ch13",
  "topic": "Mealy vs Moore in 2-block FSM",
  "difficulty": "Medium",
  "question": "In standard 2-block FSM Verilog style (Block 1: sequential <code>state <= next</code>; Block 2: combinational <code>always @(*)</code>), how does a Moore output differ from a Mealy output?",
  "choices": [
   "Moore output depends only on <code>state</code>, whereas Mealy output depends on both <code>state</code> and input(s) (e.g., <code>x</code>)",
   "Moore output must be assigned inside Block 1 with <code><=</code>",
   "Mealy output cannot appear inside <code>case (state)</code>",
   "Moore FSMs cannot have a <code>default:</code> branch"
  ],
  "correct_answer": "A",
  "solution": "<p>A Moore output is a function solely of current <code>state</code>; a Mealy output is evaluated inside the <code>case (state)</code> (or <code>assign</code>) as a function of both <code>state</code> and external input(s).</p>",
  "promptHtml": "In standard 2-block FSM Verilog style (Block 1: sequential <code>state <= next</code>; Block 2: combinational <code>always @(*)</code>), how does a Moore output differ from a Mealy output?",
  "solutionHtml": "<p>A Moore output is a function solely of current <code>state</code>; a Mealy output is evaluated inside the <code>case (state)</code> (or <code>assign</code>) as a function of both <code>state</code> and external input(s).</p>",
  "answerText": "(A) Moore output depends only on <code>state</code>, whereas Mealy output depends on both <code>state</code> and input(s) (e.g., <code>x</code>)",
  "conceptIds": [
   "v13-sec-5"
  ]
 },
 {
  "id": "c_v13_6a",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "11",
  "questionNumber": "Q11",
  "section": "Ch13",
  "topic": "Clock generation in testbench",
  "difficulty": "Easy",
  "question": "Which testbench snippet generates a clean $20$-time-unit period clock (<code>50%</code> duty cycle) starting at <code>0</code>?",
  "choices": [
   "<code>assign #10 clk = ~clk;</code>",
   "<code>always #20 clk = ~clk;</code> without initializing <code>clk</code>",
   "<code>initial #10 clk = 1;</code>",
   "<code>initial clk = 0; always #10 clk = ~clk;</code>"
  ],
  "correct_answer": "D",
  "solution": "<p>Initializing <code>clk = 0</code> prevents <code>clk = x</code> (<code>~x</code> stays <code>x</code> forever!), and toggling every <code>#10</code> gives $10$ low + $10$ high $= 20$ time units per full period.</p>",
  "promptHtml": "Which testbench snippet generates a clean $20$-time-unit period clock (<code>50%</code> duty cycle) starting at <code>0</code>?",
  "solutionHtml": "<p>Initializing <code>clk = 0</code> prevents <code>clk = x</code> (<code>~x</code> stays <code>x</code> forever!), and toggling every <code>#10</code> gives $10$ low + $10$ high $= 20$ time units per full period.</p>",
  "answerText": "(D) <code>initial clk = 0; always #10 clk = ~clk;</code>",
  "conceptIds": [
   "v13-sec-6"
  ]
 },
 {
  "id": "c_v13_6b",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "Practice (exam style)",
  "term": "Practice",
  "number": "12",
  "questionNumber": "Q12",
  "section": "Ch13",
  "topic": "Structural sequential instantiation",
  "difficulty": "Easy",
  "question": "When building a 2-bit shift register structurally in Verilog by instantiating two <code>DFF</code> modules <code>(input d, clk, output q)</code>, how must the internal stage wire <code>w</code> be declared?",
  "choices": [
   "<code>input w;</code> in the top module header",
   "<code>reg w;</code> connecting <code>ff0</code> to <code>ff1</code>",
   "<code>wire w;</code> connecting <code>ff0(.d(din), .clk(clk), .q(w))</code> to <code>ff1(.d(w), .clk(clk), .q(dout))</code>",
   "<code>localparam w = 0;</code>"
  ],
  "correct_answer": "C",
  "solution": "<p>Module output ports connected between child instances must always attach to <code>wire</code> nets, never <code>reg</code> variables.</p>",
  "promptHtml": "When building a 2-bit shift register structurally in Verilog by instantiating two <code>DFF</code> modules <code>(input d, clk, output q)</code>, how must the internal stage wire <code>w</code> be declared?",
  "solutionHtml": "<p>Module output ports connected between child instances must always attach to <code>wire</code> nets, never <code>reg</code> variables.</p>",
  "answerText": "(C) <code>wire w;</code> connecting <code>ff0(.d(din), .clk(clk), .q(w))</code> to <code>ff1(.d(w), .clk(clk), .q(dout))</code>",
  "conceptIds": [
   "v13-sec-6"
  ]
 },
 {
  "id": "t242_fin_q1_6",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.6",
  "questionNumber": "Q1.6",
  "section": "Ch13",
  "topic": "Verilog latch polarity",
  "difficulty": "Easy",
  "question": "<p>The given Verilog code below describes:</p><pre><code>module MyModule (output reg Q, input x, C);\n  always @(C, x)\n    if (C == 0) Q &lt;= x;\n    else Q &lt;= Q;\nendmodule</code></pre>",
  "choices": [
   "Active Low D-Latch",
   "Active High D-Latch",
   "Positive Edge D-Flip Flop",
   "Negative Edge D-Flip Flop",
   "None of the above"
  ],
  "correct_answer": "A",
  "solution": "<p>Level-sensitive sensitivity list <code>always @(C, x)</code> tracks $x$ transparently whenever $C == 0$ and holds $Q$ when $C == 1$, which models an active-low D-Latch.</p>",
  "promptHtml": "<p>The given Verilog code below describes:</p><pre><code>module MyModule (output reg Q, input x, C);\n  always @(C, x)\n    if (C == 0) Q &lt;= x;\n    else Q &lt;= Q;\nendmodule</code></pre>",
  "solutionHtml": "<p>Level-sensitive sensitivity list <code>always @(C, x)</code> tracks $x$ transparently whenever $C == 0$ and holds $Q$ when $C == 1$, which models an active-low D-Latch.</p>",
  "answerText": "(A) Active Low D-Latch",
  "conceptIds": [
   "v13-sec-1"
  ]
 },
 {
  "id": "t242_fin_q1_7",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T242 Final Exam",
  "term": "T242",
  "number": "1.7",
  "questionNumber": "Q1.7",
  "section": "Ch13",
  "topic": "Verilog sensitivity list trap",
  "difficulty": "Medium",
  "question": "<p>The given Verilog code below describes:</p><pre><code>module MyModule (output reg Q, input x, C, R);\n  always @(C)\n    if (R == 0) Q &lt;= 0;\n    else Q &lt;= x;\nendmodule</code></pre>",
  "choices": [
   "Active High D-Latch",
   "Active Low D-Latch",
   "Positive Edge D-Flip Flop",
   "Negative Edge D-Flip Flop",
   "None of the above"
  ],
  "correct_answer": "E",
  "solution": "<p>Using <code>always @(C)</code> without <code>posedge</code>/<code>negedge</code> triggers on BOTH edges of $C$, and omits $R$ and $x$ from the sensitivity list. Thus it models none of the listed standard storage elements.</p>",
  "promptHtml": "<p>The given Verilog code below describes:</p><pre><code>module MyModule (output reg Q, input x, C, R);\n  always @(C)\n    if (R == 0) Q &lt;= 0;\n    else Q &lt;= x;\nendmodule</code></pre>",
  "solutionHtml": "<p>Using <code>always @(C)</code> without <code>posedge</code>/<code>negedge</code> triggers on BOTH edges of $C$, and omits $R$ and $x$ from the sensitivity list. Thus it models none of the listed standard storage elements.</p>",
  "answerText": "(E) None of the above",
  "conceptIds": [
   "v13-sec-1",
   "v13-sec-2"
  ]
 },
 {
  "id": "t241_fin_q1a",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "1a",
  "questionNumber": "Q1a",
  "section": "Ch13",
  "topic": "Verilog active-high D latch",
  "difficulty": "Easy",
  "question": "Which Verilog module correctly models an <strong>active-high D latch</strong> (activated when <code>CLK = 1</code>)?",
  "choices": [
   "<code>module dlatch (output reg Q, input D, CLK); always @(posedge CLK) if (CLK) Q &lt;= D; endmodule</code>",
   "<code>module dlatch (output reg Q, input D, CLK); always @(CLK, D) if (CLK) Q &lt;= D; endmodule</code>",
   "<code>module dlatch (output Q, input D, CLK); assign Q = CLK ? Q : D; endmodule</code>",
   "<code>module dlatch (output reg Q, input D, CLK); always @(CLK, D) if (CLK) Q &lt;= D; else Q &lt;= 0; endmodule</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>A level-sensitive latch puts both <code>CLK</code> and <code>D</code> in <code>always @(CLK, D)</code> and updates only under <code>if (CLK)</code> without an <code>else</code> branch, so $Q$ holds its old value when $CLK = 0$.</p>",
  "promptHtml": "Which Verilog module correctly models an <strong>active-high D latch</strong> (activated when <code>CLK = 1</code>)?",
  "solutionHtml": "<p>A level-sensitive latch puts both <code>CLK</code> and <code>D</code> in <code>always @(CLK, D)</code> and updates only under <code>if (CLK)</code> without an <code>else</code> branch, so $Q$ holds its old value when $CLK = 0$.</p>",
  "answerText": "(B) <code>module dlatch (output reg Q, input D, CLK); always @(CLK, D) if (CLK) Q &lt;= D; endmodule</code>",
  "conceptIds": [
   "v13-sec-1"
  ]
 },
 {
  "id": "t241_fin_q1b",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "1b",
  "questionNumber": "Q1b",
  "section": "Ch13",
  "topic": "Verilog D-FF with sync reset",
  "difficulty": "Easy",
  "question": "Which Verilog module correctly models a rising-edge triggered D flip-flop with <strong>synchronous active-high</strong> <code>Reset</code>?",
  "choices": [
   "<code>always @(posedge CLK) if (Reset) Q &lt;= 0; else Q &lt;= D;</code>",
   "<code>always @(posedge CLK, posedge Reset) if (Reset) Q &lt;= 0; else Q &lt;= D;</code>",
   "<code>always @(CLK, D, Reset) if (Reset) Q &lt;= 0; else Q &lt;= D;</code>",
   "<code>always @(negedge CLK, negedge Reset) if (Reset) Q &lt;= 0; else Q &lt;= D;</code>"
  ],
  "correct_answer": "A",
  "solution": "<p>Only <code>posedge CLK</code> belongs in the sensitivity list when <code>Reset</code> is synchronous, and rising edge uses <code>posedge CLK</code>.</p>",
  "promptHtml": "Which Verilog module correctly models a rising-edge triggered D flip-flop with <strong>synchronous active-high</strong> <code>Reset</code>?",
  "solutionHtml": "<p>Only <code>posedge CLK</code> belongs in the sensitivity list when <code>Reset</code> is synchronous, and rising edge uses <code>posedge CLK</code>.</p>",
  "answerText": "(A) <code>always @(posedge CLK) if (Reset) Q &lt;= 0; else Q &lt;= D;</code>",
  "conceptIds": [
   "v13-sec-2"
  ]
 },
 {
  "id": "t241_fin_q1d",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "1d",
  "questionNumber": "Q1d",
  "section": "Ch13",
  "topic": "Testbench simulation timing trace",
  "difficulty": "Medium",
  "question": "<p>Consider the Verilog testbench below. What are the values of signal <code>a</code> at simulation times $t = 0, 6, 16, 22$, respectively?</p><pre><code>module tb;\n  reg [1:0] a; reg clk;\n  initial begin a = 0; clk = 0; forever #5 clk = ~clk; end\n  initial begin\n    @(posedge clk) a = 3;\n    @(posedge clk) a = 1;\n    #5 a = 0;\n    #15 a = 2;\n  end\nendmodule</code></pre>",
  "choices": [
   "0, 3, 1, 2",
   "X, 3, 1, 2",
   "0, 3, 1, 0",
   "X, 3, 1, 0"
  ],
  "correct_answer": "C",
  "solution": "<p>At $t=0$, <code>a</code> is initialized to <code>0</code>. Clock rises at $t=5, 15, 25$. After the 1st posedge ($t=5$), <code>a=3</code> (so at $t=6$, <code>a=3</code>). After the 2nd posedge ($t=15$), <code>a=1</code> (at $t=16$, <code>a=1</code>). After <code>#5</code> more ($t=20$), <code>a=0</code> (still <code>0</code> at $t=22$).</p>",
  "promptHtml": "<p>Consider the Verilog testbench below. What are the values of signal <code>a</code> at simulation times $t = 0, 6, 16, 22$, respectively?</p><pre><code>module tb;\n  reg [1:0] a; reg clk;\n  initial begin a = 0; clk = 0; forever #5 clk = ~clk; end\n  initial begin\n    @(posedge clk) a = 3;\n    @(posedge clk) a = 1;\n    #5 a = 0;\n    #15 a = 2;\n  end\nendmodule</code></pre>",
  "solutionHtml": "<p>At $t=0$, <code>a</code> is initialized to <code>0</code>. Clock rises at $t=5, 15, 25$. After the 1st posedge ($t=5$), <code>a=3</code> (so at $t=6$, <code>a=3</code>). After the 2nd posedge ($t=15$), <code>a=1</code> (at $t=16$, <code>a=1</code>). After <code>#5</code> more ($t=20$), <code>a=0</code> (still <code>0</code> at $t=22$).</p>",
  "answerText": "(C) 0, 3, 1, 0",
  "conceptIds": [
   "v13-sec-6"
  ]
 },
 {
  "id": "t241_fin_q1e",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T241 Final Exam",
  "term": "T241",
  "number": "1e",
  "questionNumber": "Q1e",
  "section": "Ch13",
  "topic": "Multifunction register Verilog",
  "difficulty": "Medium",
  "question": "A 4-bit multifunction register with asynchronous active-high <code>reset</code> has function code <code>F</code>: <code>00</code> hold, <code>01</code> shift left by 1 with <code>sin=0</code>, <code>10</code> shift right by 1 with <code>sin=0</code>, <code>11</code> parallel load <code>D</code>. Which <code>always</code> block is exact?",
  "choices": [
   "<code>always @(posedge clk, posedge reset) if (reset) Q&lt;=0; else case (F) 2'b00: Q&lt;=Q; 2'b01: Q&lt;={1'b0,Q[3:1]}; 2'b10: Q&lt;={Q[2:0],1'b0}; 2'b11: Q&lt;=D; endcase</code>",
   "<code>always @(posedge clk, posedge reset) if (reset) Q&lt;=0; else case (F) 2'b00: Q&lt;=Q; 2'b01: Q&lt;={Q[2:0],1'b0}; 2'b10: Q&lt;={1'b0,Q[3:1]}; 2'b11: Q&lt;=D; endcase</code>",
   "<code>always @(posedge clk) if (reset) Q&lt;=0; else case (F) 2'b00: Q&lt;=Q; 2'b01: Q&lt;=Q&gt;&gt;1; 2'b10: Q&lt;=Q&lt;&lt;1; 2'b11: Q&lt;=D; endcase</code>",
   "<code>always @(posedge clk, posedge reset) if (reset) Q&lt;=0; else case (F) 2'b00: Q&lt;=Q; 2'b01: Q&lt;=Q&gt;&gt;1; 2'b10: Q&lt;=Q&lt;&lt;1; 2'b11: Q&lt;=D; endcase</code>"
  ],
  "correct_answer": "B",
  "solution": "<p>Asynchronous reset requires <code>posedge reset</code> in the sensitivity list. Shifting left inserts <code>0</code> at the LSB: <code>{Q[2:0], 1'b0}</code> for <code>2'b01</code>; shifting right inserts <code>0</code> at the MSB: <code>{1'b0, Q[3:1]}</code> for <code>2'b10</code>.</p>",
  "promptHtml": "A 4-bit multifunction register with asynchronous active-high <code>reset</code> has function code <code>F</code>: <code>00</code> hold, <code>01</code> shift left by 1 with <code>sin=0</code>, <code>10</code> shift right by 1 with <code>sin=0</code>, <code>11</code> parallel load <code>D</code>. Which <code>always</code> block is exact?",
  "solutionHtml": "<p>Asynchronous reset requires <code>posedge reset</code> in the sensitivity list. Shifting left inserts <code>0</code> at the LSB: <code>{Q[2:0], 1'b0}</code> for <code>2'b01</code>; shifting right inserts <code>0</code> at the MSB: <code>{1'b0, Q[3:1]}</code> for <code>2'b10</code>.</p>",
  "answerText": "(B) <code>always @(posedge clk, posedge reset) if (reset) Q&lt;=0; else case (F) 2'b00: Q&lt;=Q; 2'b01: Q&lt;={Q[2:0],1'b0}; 2'b10: Q&lt;={1'b0,Q[3:1]}; 2'b11: Q&lt;=D; endcase</code>",
  "conceptIds": [
   "v13-sec-4"
  ]
 },
 {
  "id": "t232_fin_q2_1",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "2.1",
  "questionNumber": "Q2.1",
  "section": "Ch13",
  "topic": "Verilog multifunction register",
  "difficulty": "Easy",
  "question": "<p>Based on the behavioral Verilog model below, this multifunction register is:</p><img src=\"figures/qbank/t232_q2_mfr.png\" alt=\"T232 Q2 behavioral Verilog multifunction register\" />",
  "choices": [
   "Positive edge-triggered with synchronous reset.",
   "Positive edge-triggered with asynchronous reset.",
   "Negative edge-triggered with synchronous reset.",
   "Negative edge-triggered with asynchronous reset.",
   "None of the above."
  ],
  "correct_answer": "A",
  "solution": "<p>The sensitivity list is <code>always @(posedge Clock)</code> only (not <code>Reset</code>), so reset is <strong>synchronous</strong> and clocking is <strong>positive edge-triggered</strong>.</p>",
  "promptHtml": "<p>Based on the behavioral Verilog model below, this multifunction register is:</p><img src=\"figures/qbank/t232_q2_mfr.png\" alt=\"T232 Q2 behavioral Verilog multifunction register\" />",
  "solutionHtml": "<p>The sensitivity list is <code>always @(posedge Clock)</code> only (not <code>Reset</code>), so reset is <strong>synchronous</strong> and clocking is <strong>positive edge-triggered</strong>.</p>",
  "answerText": "(A) Positive edge-triggered with synchronous reset.",
  "conceptIds": [
   "v13-sec-2",
   "v13-sec-4"
  ]
 },
 {
  "id": "t232_fin_q2_3",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "2.3",
  "questionNumber": "Q2.3",
  "section": "Ch13",
  "topic": "Shift direction in Verilog",
  "difficulty": "Medium",
  "question": "<p>In the Verilog multifunction register below, when $S =$ ____, the register shifts and inserts $SI$ into ____:</p><img src=\"figures/qbank/t232_q2_mfr.png\" alt=\"T232 Q2 Verilog code for shift direction\" />",
  "choices": [
   "$S = 11,\\; Q_n \\leftarrow SI$",
   "$S = 01,\\; Q_n \\leftarrow SI$",
   "$S = 01,\\; Q_0 \\leftarrow SI$",
   "$S = 10,\\; Q_0 \\leftarrow SI$",
   "None of the above"
  ],
  "correct_answer": "D",
  "solution": "<p>Line 9 says <code>2'b10: Q &lt;= {Q[n-2:0], SI};</code> — moving <code>Q[n-2:0]</code> up to bits $[n-1:1]$ and placing serial input <code>SI</code> into LSB $Q_0$.</p>",
  "promptHtml": "<p>In the Verilog multifunction register below, when $S =$ ____, the register shifts and inserts $SI$ into ____:</p><img src=\"figures/qbank/t232_q2_mfr.png\" alt=\"T232 Q2 Verilog code for shift direction\" />",
  "solutionHtml": "<p>Line 9 says <code>2'b10: Q &lt;= {Q[n-2:0], SI};</code> — moving <code>Q[n-2:0]</code> up to bits $[n-1:1]$ and placing serial input <code>SI</code> into LSB $Q_0$.</p>",
  "answerText": "(D) $S = 10,\\; Q_0 \\leftarrow SI$",
  "conceptIds": [
   "v13-sec-4"
  ]
 },
 {
  "id": "t232_fin_q2_5",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T232 Final Exam",
  "term": "T232",
  "number": "2.5",
  "questionNumber": "Q2.5",
  "section": "Ch13",
  "topic": "Arithmetic shift right in Verilog",
  "difficulty": "Medium",
  "question": "<p>To replace the rotate operation in the Verilog register below with an <strong>arithmetic right shift</strong> (sign-extending $Q_{n-1}$), which line change is right?</p><img src=\"figures/qbank/t232_q2_mfr.png\" alt=\"T232 Q2 Verilog code rotate to arithmetic right shift\" />",
  "choices": [
   "<code>2'b01: Q &lt;= Din;</code> $\\to$ <code>2'b01: Q &lt;= Q;</code>",
   "<code>2'b10: Q &lt;= {Q[n-2:0], SI};</code> $\\to$ <code>2'b01: Q &lt;= {Q[n-2:0], Q[n-1]};</code>",
   "<code>2'b11: Q &lt;= {Q[0], Q[n-1:1]};</code> $\\to$ <code>2'b11: Q &lt;= {Q[n-1], Q[n-1:1]};</code>",
   "<code>2'b10: Q &lt;= {Q[n-2:0], SI};</code> $\\to$ <code>2'b01: Q &lt;= {Q[n-1], Q[n-2:0]};</code>",
   "None of the above"
  ],
  "correct_answer": "C",
  "solution": "<p>Rotate-right is <code>2'b11: Q &lt;= {Q[0], Q[n-1:1]};</code>. An arithmetic shift right keeps the sign bit $Q[n-1]$ entering the MSB instead of $Q[0]$: <code>{Q[n-1], Q[n-1:1]}</code>.</p>",
  "promptHtml": "<p>To replace the rotate operation in the Verilog register below with an <strong>arithmetic right shift</strong> (sign-extending $Q_{n-1}$), which line change is right?</p><img src=\"figures/qbank/t232_q2_mfr.png\" alt=\"T232 Q2 Verilog code rotate to arithmetic right shift\" />",
  "solutionHtml": "<p>Rotate-right is <code>2'b11: Q &lt;= {Q[0], Q[n-1:1]};</code>. An arithmetic shift right keeps the sign bit $Q[n-1]$ entering the MSB instead of $Q[0]$: <code>{Q[n-1], Q[n-1:1]}</code>.</p>",
  "answerText": "(C) <code>2'b11: Q &lt;= {Q[0], Q[n-1:1]};</code> $\\to$ <code>2'b11: Q &lt;= {Q[n-1], Q[n-1:1]};</code>",
  "conceptIds": [
   "v13-sec-4"
  ]
 },
 {
  "id": "t231_fin_q22",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "22",
  "questionNumber": "Q22",
  "section": "Ch13",
  "topic": "Verilog FSM always block from diagram",
  "difficulty": "Medium",
  "question": "<p>Which Verilog <code>always</code> block correctly models the state transitions below with <strong>asynchronous active-low reset</strong> (to <code>s0</code>, unused state <code>s3</code> mimics <code>s0</code>)?</p><img src=\"figures/qbank/t231_q22.png\" alt=\"T231 Q22 3-state s0, s1, s2 FSM diagram\" />",
  "choices": [
   "<code>always @(posedge clk, negedge reset) begin if (~reset) state &lt;= s0; else case (state) s0: state &lt;= s1; s1: state &lt;= x ? s2 : s1; s2: state &lt;= x ? s0 : s2; default: state &lt;= s1; endcase end</code>",
   "<code>always @(posedge clk, negedge reset) begin if (reset) state &lt;= s0; else case (state) s0: state &lt;= s1; s1: state &lt;= x ? s2 : s1; s2: state &lt;= x ? s0 : s2; default: state &lt;= s1; endcase end</code>",
   "<code>always @(posedge clk) begin if (~reset) state &lt;= s0; else case (state) s0: state &lt;= s1; s1: state &lt;= x ? s2 : s1; s2: state &lt;= x ? s0 : s2; default: state &lt;= s1; endcase end</code>",
   "<code>always @(posedge clk, posedge reset) begin if (~reset) state &lt;= s0; else case (state) s0: state &lt;= s1; s1: state &lt;= x ? s2 : s1; s2: state &lt;= x ? s0 : s2; default: state &lt;= s1; endcase end</code>"
  ],
  "correct_answer": "A",
  "solution": "<p>Asynchronous active-low reset must use <code>negedge reset</code> in the sensitivity list AND test <code>if (~reset)</code>. Notice <code>s0</code> unconditionally transitions to <code>s1</code> for both 0 and 1, matching <code>s0: state &lt;= s1;</code> and <code>default: state &lt;= s1;</code>.</p>",
  "promptHtml": "<p>Which Verilog <code>always</code> block correctly models the state transitions below with <strong>asynchronous active-low reset</strong> (to <code>s0</code>, unused state <code>s3</code> mimics <code>s0</code>)?</p><img src=\"figures/qbank/t231_q22.png\" alt=\"T231 Q22 3-state s0, s1, s2 FSM diagram\" />",
  "solutionHtml": "<p>Asynchronous active-low reset must use <code>negedge reset</code> in the sensitivity list AND test <code>if (~reset)</code>. Notice <code>s0</code> unconditionally transitions to <code>s1</code> for both 0 and 1, matching <code>s0: state &lt;= s1;</code> and <code>default: state &lt;= s1;</code>.</p>",
  "answerText": "(A) <code>always @(posedge clk, negedge reset) begin if (~reset) state &lt;= s0; else case (state) s0: state &lt;= s1; s1: state &lt;= x ? s2 : s1; s2: state &lt;= x ? s0 : s2; default: state &lt;= s1; endcase end</code>",
  "conceptIds": [
   "v13-sec-5",
   "v13-sec-2"
  ]
 },
 {
  "id": "t231_fin_q23",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T231 Final Exam",
  "term": "T231",
  "number": "23",
  "questionNumber": "Q23",
  "section": "Ch13",
  "topic": "Edge & reset polarity in Verilog",
  "difficulty": "Easy",
  "question": "<p>What type of D flip-flop does the Verilog module below model?</p><pre><code>module dff (output reg q, output qbar, input data, reset, clk);\n  assign qbar = !q;\n  always @(negedge clk, posedge reset)\n    if (reset) q &lt;= 0;\n    else q &lt;= data;\nendmodule</code></pre>",
  "choices": [
   "Positive edge triggered D-FF with synchronous active-high reset",
   "Negative edge triggered D-FF with synchronous active-high reset",
   "Positive edge triggered D-FF with asynchronous active-high reset",
   "Negative edge triggered D-FF with asynchronous active-high reset",
   "None of the above."
  ],
  "correct_answer": "D",
  "solution": "<p><code>negedge clk</code> triggers on falling clock edges, and <code>posedge reset</code> with <code>if (reset)</code> triggers asynchronously when <code>reset = 1</code>.</p>",
  "promptHtml": "<p>What type of D flip-flop does the Verilog module below model?</p><pre><code>module dff (output reg q, output qbar, input data, reset, clk);\n  assign qbar = !q;\n  always @(negedge clk, posedge reset)\n    if (reset) q &lt;= 0;\n    else q &lt;= data;\nendmodule</code></pre>",
  "solutionHtml": "<p><code>negedge clk</code> triggers on falling clock edges, and <code>posedge reset</code> with <code>if (reset)</code> triggers asynchronously when <code>reset = 1</code>.</p>",
  "answerText": "(D) Negative edge triggered D-FF with asynchronous active-high reset",
  "conceptIds": [
   "v13-sec-2"
  ]
 },
 {
  "id": "t221_fin_q2c",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T221 Final Exam",
  "term": "T221",
  "number": "2c",
  "questionNumber": "Q2c",
  "section": "Ch13",
  "topic": "Verilog FSM unused state reset",
  "difficulty": "Medium",
  "question": "In a 2-block Verilog FSM where states are $0, 2, 3$ and unused state $1$ must return unconditionally to reset state <code>0</code>, how is that handled cleanly in the combinational <code>case (state)</code> block?",
  "choices": [
   "Add <code>default: next = 0;</code> at the end of <code>case (state)</code>",
   "Omit state <code>1</code> and leave no <code>default</code> branch",
   "Assign <code>if (state == 1) state &lt;= 0;</code> inside <code>always @(*)</code>",
   "Add <code>@(posedge reset)</code> inside the combinational block"
  ],
  "correct_answer": "A",
  "solution": "<p>Including <code>default: next = 0;</code> catches unused state encodings cleanly and prevents inferred latches on <code>next</code>.</p>",
  "promptHtml": "In a 2-block Verilog FSM where states are $0, 2, 3$ and unused state $1$ must return unconditionally to reset state <code>0</code>, how is that handled cleanly in the combinational <code>case (state)</code> block?",
  "solutionHtml": "<p>Including <code>default: next = 0;</code> catches unused state encodings cleanly and prevents inferred latches on <code>next</code>.</p>",
  "answerText": "(A) Add <code>default: next = 0;</code> at the end of <code>case (state)</code>",
  "conceptIds": [
   "v13-sec-5"
  ]
 },
 {
  "id": "t151_fin_q6",
  "topicId": "v13",
  "topicTitle": "Verilog Pt.3: Sequential & FSMs",
  "source": "T151 Final Exam",
  "term": "T151",
  "number": "6",
  "questionNumber": "Q6",
  "section": "Ch13",
  "topic": "Verilog FSM 2-block structure",
  "difficulty": "Easy",
  "question": "When modeling a sequential circuit behaviorally in Verilog using a synchronous state register block and combinational next-state logic block, which assignments should be used in each block?",
  "choices": [
   "Non-blocking (<code>&lt;=</code>) in clocked register block; Blocking (<code>=</code>) in combinational block",
   "Blocking (<code>=</code>) in both blocks",
   "Non-blocking (<code>&lt;=</code>) in combinational block; Blocking (<code>=</code>) in clocked block",
   "<code>assign</code> inside the <code>always @(posedge clk)</code> block"
  ],
  "correct_answer": "A",
  "solution": "<p>Always follow the Verilog Golden Rule: <code>&lt;=</code> inside <code>always @(posedge clk)</code> sequential blocks and <code>=</code> inside <code>always @(*)</code> combinational blocks.</p>",
  "promptHtml": "When modeling a sequential circuit behaviorally in Verilog using a synchronous state register block and combinational next-state logic block, which assignments should be used in each block?",
  "solutionHtml": "<p>Always follow the Verilog Golden Rule: <code>&lt;=</code> inside <code>always @(posedge clk)</code> sequential blocks and <code>=</code> inside <code>always @(*)</code> combinational blocks.</p>",
  "answerText": "(A) Non-blocking (<code>&lt;=</code>) in clocked register block; Blocking (<code>=</code>) in combinational block",
  "conceptIds": [
   "v13-sec-3",
   "v13-sec-5"
  ]
 }
];
