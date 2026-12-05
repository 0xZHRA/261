window.COURSE_BANK_VERSION = "coe202_t261_v2";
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
 }
];
