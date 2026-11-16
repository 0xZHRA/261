# EE 201 Major Exam 2 — Remaining 20% Concepts Outside Term 261 HW3 & HW4 (ChatGPT Study Pack)

> **How to use this pack:** **Term 261 Homework 3 + Homework 4 (10 Core Problems)** cover the **~80% main concept foundation**. Use this pack for the **remaining ~20% syllabus concepts, alternative twists, and exam traps** not directly covered in Term 261 HW3 & HW4.

## Copy-Ready Prompt for ChatGPT
```text
I am preparing for my KFUPM EE 201 (Electric Circuits I, Nilsson & Riedel 10th Ed) Major Exam 2.
Term 261 Homework 3 and Homework 4 (attached/pasted below) are my 80% core foundation, and I want to cover the remaining ~20% concepts and exam edge cases from Sections 4.9–7.5.
Using the exact step-by-step teaching style of Term 261 HW3/HW4—starting from zero intuition, drawing/explaining node labels, and warning me about common traps—walk me through each missing-concept question below one at a time, wait for my attempt if I want, and quiz me on one follow-up twist after each.
```

## Summary Coverage Matrix (70 Curated Remaining-20% Questions across Sections 4.9–7.5)

| View | Section | Missing Concept Tag | Question ID | Format | Circuit Figure File |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `v1` | 4.9 | Sec 4.9 Source Transformation Ladder Reduction (Not standalone in T261 HW3/HW4) | **T252_Q8** | MCQ | `figures/t252_mcq_q8.png` |
| `v1` | 4.9 | Sec 4.9 Multi-Stage Bidirectional Source Transformation (Not standalone in T261 HW3/HW4) | **T253_E1_P2a** | WRITTEN | `figures/t253_e1_p2a.png` |
| `v1` | 4.9 | Sec 4.9 Successive Source Transformation & Cancellation (Not standalone in T261 HW3/HW4) | **T241_M2_P1** | WRITTEN | `figures/t241_m2_p1.png` |
| `v1` | 4.9 | Sec 4.9 Source Transformation Cancel Trap (Not standalone in T261 HW3/HW4) | **T232_M2_P1** | WRITTEN | `figures/t232_p1.png` |
| `v1` | 4.9 | Sec 4.9 Source Transformation Ladder Reduction (Not standalone in T261 HW3/HW4) | **M2_201_Q7** | MCQ | `figures/m2_201_q7.png` |
| `v1` | 4.9 | Sec 4.9 Source Transformation Power Developed (Not standalone in T261 HW3/HW4) | **M2_221_W2_EX_NOTE** | WRITTEN | `figures/tb_ex4_8.png` |
| `v1` | 4.9 | Sec 4.9 Redundant Series R with Current Source & Dependent Node (Not standalone in T261 HW3/HW4) | **M2_212_Q7** | MCQ | `figures/m2_212_q7.png` |
| `v2` | 4.10–4.11 | Sec 4.10 Source-Free Pure-Dependent Network R_Th (V_Th = 0, Not in T261 HW3/HW4) | **M2_221_Q2** | MCQ | `figures/m2_221_q2.png` |
| `v2` | 4.10–4.11 | Black-Box Experimental Norton/Thévenin from Two Loads (Not in HW3/HW4) | **M2_221_Q6** | MCQ | `figures/m2_221_q6.png` |
| `v2` | 4.10–4.11 | Sec 4.11 Norton Current Across Arbitrary Floating Port b-c (Not in T261 HW3/HW4) | **M2_222_Q4** | MCQ | `figures/m2_222_q4.png` |
| `v2` | 4.10–4.11 | Practical Two-Load Thévenin Modeling (Not in HW3/HW4) | **M2_201_Q8** | MCQ | `Text-only` |
| `v3` | 4.12 | Power Transfer Efficiency at Pmax (Not in HW3/HW4) | **M2_201_Q9** | MCQ | `figures/m2_201_q9.png` |
| `v4` | 4.13 | Black-Box Superposition Scaling Table y = k1*a + k2*b (Not in HW3/HW4) | **M2_201_Q3** | MCQ | `figures/m2_201_q3.png` |
| `v5` | 6.1 | Sec 6.1 Inductor v-i Differentiation (Not in HW3/HW4) | **T252_Q4** | MCQ | `figures/t252_mcq_q4.png` |
| `v5` | 6.1 | Sec 6.1 Inductor Constant di/dt Voltage (Not in HW3/HW4) | **T252_Q11** | MCQ | `Text-only` |
| `v5` | 6.1 | Sec 6.1 Inductor Graphical Integral (Not in HW3/HW4) | **T232_M2_Q6** | MCQ | `figures/t232_q6.png` |
| `v5` | 6.1 | Sec 6.1 Inductor Integral from Graph (Not in HW3/HW4) | **M2_222_Q11** | MCQ | `Text-only` |
| `v5` | 6.1 | Sec 6.1 Stored Inductor Energy (Not in HW3/HW4) | **M2_212_Q4** | MCQ | `figures/m2_212_q4.png` |
| `v5` | 6.1 | Sec 6.1 Inductor Area Integration (Not in HW3/HW4) | **M2_201_Q10** | MCQ | `figures/m2_201_q10.png` |
| `v5` | 6.1 | Sec 6.1 Inductor Power & Series KVL (Not in HW3/HW4) | **M2_173_P8** | MCQ | `figures/m2_173_p8.png` |
| `v5` | 6.1–6.2 | Sec 6.1-6.2 Series L-C Terminal Voltage via KVL (Not in HW3/HW4) | **T253_M2_P1b** | WRITTEN | `figures/t253_m2_p1b.png` |
| `v5` | 6.1 | Sec 6.1 Inductor Current & Stored Energy (Not in HW3/HW4) | **TB_EX6_2** | WRITTEN | `figures/tb_ex6_2.png` |
| `v6` | 6.2 | Sec 6.2 Capacitor Graphical Integration (Not in HW3/HW4) | **T252_Q5** | MCQ | `figures/t252_mcq_q5.png` |
| `v6` | 6.2 | Sec 6.2 Sinusoidal Capacitor Current (Not in HW3/HW4) | **T252_Q10** | MCQ | `Text-only` |
| `v6` | 6.2 | Sec 6.2 Piecewise Capacitor Derivation v(t) from i(t) Graph (Not in HW3/HW4) | **T232_M2_P3** | WRITTEN | `figures/t232_p3.png` |
| `v6` | 6.2 | Sec 6.2 Capacitor Slope Differentiation (Not in HW3/HW4) | **M2_222_Q12** | MCQ | `Text-only` |
| `v6` | 6.2 | Sec 6.2 Differentiating Applied Voltage Across Ceq (Not in HW3/HW4) | **M2_221_Q3** | MCQ | `figures/m2_221_q3.png` |
| `v6` | 6.2 | Sec 6.2 Parallel R-C Total Absorbed Power (Not in HW3/HW4) | **M2_212_Q5** | MCQ | `Text-only` |
| `v6` | 6.2 | Sec 6.2 Instantaneous Capacitor Power p(t)=v(t)i(t) (Not in HW3/HW4) | **M2_201_Q4** | MCQ | `figures/m2_201_q4.png` |
| `v7` | 6.3 | Sec 6.3 Series-Parallel Ceq Network (Not in HW3/HW4) | **T252_Q1** | MCQ | `figures/t252_mcq_q1_2.png` |
| `v7` | 6.3 | Sec 6.3 Initial Voltage v_ab in Charged Capacitor Network (Not in HW3/HW4) | **T252_Q2** | MCQ | `figures/t252_mcq_q1_2.png` |
| `v7` | 6.3 | Sec 6.3 Series-Parallel Inductor Reduction (Not in HW3/HW4) | **T252_Q7** | MCQ | `figures/t252_mcq_q7.png` |
| `v7` | 6.3 | Sec 6.3 Multi-L / Multi-C DC Steady-State Network (Not in HW3/HW4) | **T252_W1** | WRITTEN | `figures/t252_w1.png` |
| `v7` | 6.3 | Sec 6.3 Diamond Bridge Ceq Reduction (Not in HW3/HW4) | **T253_M2_P1a** | WRITTEN | `figures/t253_m2_p1a.png` |
| `v7` | 6.3 | Sec 6.3 Nested Ladder Leq Reduction (Not in HW3/HW4) | **T253_Q3_Q1** | WRITTEN | `figures/t253_q3_q1.png` |
| `v7` | 6.3 | Sec 6.3 Node-Tracing Ceq Reduction (Not in HW3/HW4) | **T231_M2_Q3** | MCQ | `figures/t231_q3.png` |
| `v7` | 6.3 | Sec 6.3 Balanced Wheatstone Bridge Ceq (Not in HW3/HW4) | **M2_222_Q8** | MCQ | `figures/m2_222_q8.png` |
| `v7` | 6.3 | Sec 6.3 Shorted-Branch Inductor Bridge Reduction (Not in HW3/HW4) | **M2_222_Q9** | MCQ | `figures/m2_222_q9.png` |
| `v7` | 6.3 | Sec 6.3 DC Steady-State Energy in Capacitor (Not in HW3/HW4) | **M2_222_Q10** | MCQ | `figures/m2_222_q10.png` |
| `v7` | 6.3 | Sec 6.3 Inductor Parallel/Series Node Tracing (Not in HW3/HW4) | **M2_221_Q1** | MCQ | `figures/m2_221_q1.png` |
| `v7` | 6.3 | Sec 6.3 Capacitor Reduction Ceq (Not in HW3/HW4) | **M2_221_Q7** | MCQ | `figures/m2_221_q7.png` |
| `v7` | 6.3 | Sec 6.3 Inverse Inductor Lattice Design L12=10mH (Not in HW3/HW4) | **M2_212_Q6** | MCQ | `figures/m2_212_q6.png` |
| `v7` | 6.3 | Sec 6.3 DC Steady-State L/C Circuit (Not in HW3/HW4) | **M2_212_Q9** | MCQ | `figures/m2_212_q9.png` |
| `v7` | 6.3 | Sec 6.3 Multi-Node Ceq Network (Not in HW3/HW4) | **M2_201_Q5** | MCQ | `figures/m2_201_q5.png` |
| `v7` | 6.3 | Sec 6.3 Dual Lab & Cab Reduction (Not in HW3/HW4) | **M2_173_P9** | MCQ | `figures/m2_173_p9.png` |
| `v8` | 6.4–6.5 | Sec 6.4-6.5 Numeric Coupled Terminal Voltages v1(t), v2(t) with M=k*sqrt(L1*L2) (Not in T261 HW3) | **T253_M2_P3b** | WRITTEN | `figures/t253_m2_p3b.png` |
| `v8` | 6.4–6.5 | Sec 6.4-6.5 Three-Coil Series Coupled Leq (Not in T261 HW3 P4-P5 - Written Slot 3!) | **T232_EE213_Q1** | MCQ | `figures/t232_ee213_q1.png` |
| `v8` | 6.4–6.5 | Sec 6.4 Deriving Dot Markings via Right-Hand Rule (Not in T261 HW3 P4-P5) | **T232_EE213_Q3** | MCQ | `figures/t232_ee213_q3.png` |
| `v8` | 6.4–6.5 | Sec 6.5 Energy in Magnetically Coupled Coils W = 1/2 L1 i1^2 + 1/2 L2 i2^2 +- M i1 i2 (Not in T261 HW3) | **T232_EE213_Q4** | MCQ | `figures/t232_ee213_q4.png` |
| `v8` | 6.4–6.5 | Sec 6.4 Mutual Coupling with Switched Primary Current (Not in T261 HW3 P4-P5) | **TB_P6_39** | WRITTEN | `figures/tb_p6_39.png` |
| `v8` | 6.4–6.5 | Sec 6.4 Series-Aiding & Series-Opposing Leq Formula Derivation (Not in T261 HW3) | **TB_P6_40** | WRITTEN | `figures/tb_p6_40.png` |
| `v8` | 6.4–6.5 | Sec 6.4 Parallel Coupled Inductors (L1L2 - M^2)/(L1+L2-+2M) (Not in T261 HW3) | **TB_P6_41** | WRITTEN | `figures/tb_p6_41.png` |
| `v8` | 6.4–6.5 | Sec 6.4 Experimental Dot Determination Using DC Voltmeter Kick (Not in T261 HW3) | **TB_P6_42** | WRITTEN | `figures/tb_p6_42.png` |
| `v9` | 7.1 | Sec 7.1 Inverse R-L Identification from Exponential Waveforms (Not in HW3/HW4) | **M2_221_Q12** | MCQ | `figures/m2_221_q12.png` |
| `v9` | 7.1 | Sec 7.1 Five-Tau Settling Time from Delayed t0 = 4ms (Not in HW3/HW4) | **M2_212_Q2** | MCQ | `figures/m2_212_q2.png` |
| `v10` | 7.2 | Sec 7.2 Inverse R-C Identification from Exponential Waveforms (Not in HW3/HW4) | **M2_173_P10** | MCQ | `figures/m2_173_p10.png` |
| `v11` | 7.3–7.4 | Sec 7.3-7.4 Inverse Parameter Extraction (R, L, vs, Energy) from Step Waveforms (Not in HW3/HW4) | **T253_M2_P2a** | WRITTEN | `figures/t253_m2_p2a.png` |
| `v11` | 7.3–7.4 | Sec 7.3-7.4 Shorted Switch Current is(t) by KCL (Not in HW3/HW4) | **M2_222_Q18** | MCQ | `figures/m2_222_q18.png` |
| `v12` | 7.5 | Sec 7.5 Sequential Switching of an RC Circuit (Term 261 HW4 P5 covers RL only) | **T253_M2_P4** | WRITTEN | `figures/t253_m2_p4.png` |
| `v12` | 7.5 | Sec 7.5 Sequential RC Step-Response to Voltage Divider | **T253_Q3_Q2** | WRITTEN | `figures/t253_q3_q2.png` |
| `v12` | 7.5 | Sec 7.5 Three-Position Sequential RC Switch + Official Errata Alert | **T241_M2_P5** | WRITTEN | `figures/t241_m2_p5.png` |
| `v12` | 7.5 | Sec 7.5 Sequential RC Energy Dissipation Across Two Intervals | **M2_173_P2_W** | WRITTEN | `figures/m2_173_w2.png` |
| `v12` | 7.5 | Sec 7.5 Two-Time Threshold Solving in Sequential RC Circuit | **TB_EX7_12** | WRITTEN | `figures/tb_ex7_12.png` |
| `v12` | 7.5 | Sec 7.5 Three-Interval Sequential Switching (Switch Closes Then Re-Opens) | **TB_P7_72** | WRITTEN | `figures/tb_p7_72.png` |
| `v12` | 7.5 | Sec 7.5 Pre- and Post-Switching Inductor Voltage Discontinuity ($v(1^-)$ vs $v(1^+)$) | **TB_P7_75** | WRITTEN | `figures/tb_p7_75.png` |
| `v12` | 7.5 | Sec 7.5 Sequential Bridge RC Switch Current ($i_{\text{sw}}$) | **TB_P7_76** | WRITTEN | `figures/tb_p7_76.png` |
| `v12` | 7.5 | Sec 7.5 Sequential RC Step + Parallel Current Source | **TB_P7_77** | WRITTEN | `figures/tb_p7_77.png` |
| `v12` | 7.5 | Sec 7.5 Reclosing-Switch Sequential RC + Voltage-Divided Output $v_o$ | **TB_P7_78** | WRITTEN | `figures/tb_p7_78.png` |
| `v12` | 7.5 | Sec 7.5 Floating / Open-Circuited Capacitor Intermediate Interval | **TB_P7_80** | WRITTEN | `figures/tb_p7_80.png` |
| `v12` | 7.5 | Sec 7.5/7.6 Step & Pulse Waveform Sequential Response (No Mechanical Switches) | **TB_P7_83** | WRITTEN | `figures/tb_p7_83.png` |

## Full Questions by Section (Ready to Copy/Paste)

### Sec 4.9 — Source Transformation (`v1`)

#### [T252_Q8] Sec 4.9 Source Transformation Ladder Reduction (Not standalone in T261 HW3/HW4)
- **Source:** 252 — Official Major 2 MCQ (8)
- **Textbook Reference:** 4.9 — Source Transformations (Example 4.8 (p. 117); Assessment Problem 4.13 (p. 118), pp. 116–118)
- **Attach Circuit Image:** `EE201_Portal/figures/t252_mcq_q8.png`
- **Question:** Using source transformation, find $V_{\text{out}}$ in the circuit shown.
  - **A)** $1.6\text{ V}$
  - **B)** $2.2\text{ V}$
  - **C)** $3.0\text{ V}$
  - **D)** $3.5\text{ V}$
  - **E)** $4.2\text{ V}$
- **Verified Final Answer:** C

#### [T253_E1_P2a] Sec 4.9 Multi-Stage Bidirectional Source Transformation (Not standalone in T261 HW3/HW4)
- **Source:** 253 — Official Exam 1 Solution (2a)
- **Textbook Reference:** 4.9 — Successive Source Transformations (Example 4.8 (p. 117); Problem 4.62 (p. 142), pp. 116–118)
- **Attach Circuit Image:** `EE201_Portal/figures/t253_e1_p2a.png`
- **Question:** Use the source transformation method to find the current $I_x$ in the circuit shown ($10\text{ k}\Omega, 8\text{ mA}, 20\text{ V}, 18\text{ k}\Omega, 14\text{ k}\Omega, 6\text{ k}\Omega, 12\text{ k}\Omega, 25\text{ V}, 10\text{ mA}, 5\text{ k}\Omega, 3\text{ k}\Omega, 5\text{ mA}, 2\text{ k}\Omega$).
- **Verified Final Answer:** $I_x = \frac{13}{7}\text{ mA} \approx 1.857\text{ mA}$

#### [T241_M2_P1] Sec 4.9 Successive Source Transformation & Cancellation (Not standalone in T261 HW3/HW4)
- **Source:** 241 — Official Major 2 Exam (P1)
- **Textbook Reference:** 4.9 — Successive Source Transformations (Example 4.8 (p. 117); Assessment Problem 4.13 (p. 118), pp. 116–118)
- **Attach Circuit Image:** `EE201_Portal/figures/t241_m2_p1.png`
- **Question:** Use successive source transformations to simplify the circuit ($100\text{ V}, 10\,\Omega, 15\,\Omega, 3\,\Omega, 6\,\Omega, 4\text{ A}, 20\,\Omega, 5\,\Omega$) and find the current $i_o$ flowing downward in the rightmost $15\,\Omega$ resistor.
- **Verified Final Answer:** $i_o = 1.6\text{ A}$

#### [T232_M2_P1] Sec 4.9 Source Transformation Cancel Trap (Not standalone in T261 HW3/HW4)
- **Source:** 232 — Official Major 2 Written (P1)
- **Textbook Reference:** 4.9 — Successive Source Transformations (Example 4.8 (p. 117); Assessment Problem 4.13 (p. 118), pp. 116–118)
- **Attach Circuit Image:** `EE201_Portal/figures/t232_p1.png`
- **Question:** Find the current $i_o$ in the circuit shown ($100\text{ V}, 10\,\Omega, 15\,\Omega, 3\,\Omega, 6\,\Omega, 4\text{ A}, 20\,\Omega, 5\,\Omega, 15\,\Omega$) by making a succession of appropriate source transformations.
- **Verified Final Answer:** $i_o = 0\text{ A}$

#### [M2_201_Q7] Sec 4.9 Source Transformation Ladder Reduction (Not standalone in T261 HW3/HW4)
- **Source:** 201 — Official Major 2 MCQ (7)
- **Textbook Reference:** 4.9 — Source Transformation (Example 4.8 (p. 117); Assessment Problem 4.13 (p. 118), pp. 116–118)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_201_q7.png`
- **Question:** For the circuit shown ($3\text{ k}\Omega, 3\text{ k}\Omega, 2\text{ mA}\downarrow, 12\text{ k}\Omega, 7\text{ k}\Omega, 12\text{ k}\Omega, 4\text{ k}\Omega, 32\text{ V}$), use source transformation to find $V_o$ (in Volts).
  - **A)** $-1$
  - **B)** $2$
  - **C)** $14$
  - **D)** $12$
  - **E)** $5$
  - **F)** $-3$
  - **G)** $8$
  - **H)** $-7$
- **Verified Final Answer:** G

#### [M2_221_W2_EX_NOTE] Sec 4.9 Source Transformation Power Developed (Not standalone in T261 HW3/HW4)
- **Source:** TB — Textbook Worked Example (Ex 4.8)
- **Textbook Reference:** 4.9 — Source Transformations (Example 4.8 (p. 117); Assessment Problem 4.13 (p. 118), pp. 116–118)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_ex4_8.png`
- **Question:** Use source transformations to reduce the circuit in Nilsson &amp; Riedel Example 4.8 ($6\text{ V}, 4\,\Omega, 30\,\Omega, 6\,\Omega, 10\,\Omega, 20\,\Omega, 5\,\Omega, 40\text{ V}$) so that the power developed by the $6\text{ V}$ source can be found.
- **Verified Final Answer:** $P_{6\text{ V}} = 1.5\text{ W}$ delivered

#### [M2_212_Q7] Sec 4.9 Redundant Series R with Current Source & Dependent Node (Not standalone in T261 HW3/HW4)
- **Source:** 212 — Official Major 2 MCQ (7)
- **Textbook Reference:** 4.9 — Source Transformation + Nodal Verification (Example 4.8 (p. 117); Problem 4.61 (p. 142), pp. 116–118)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_212_q7.png`
- **Question:** For the circuit shown ($12\text{ A}\uparrow, 6\,\Omega, 5\,\Omega, 1\,\Omega, 2i_o\uparrow, 6\,\Omega\text{ with }i_o\downarrow, 4\,\Omega, 8\text{ V}$), the current $i_o$ is:
  - **A)** $2\text{ A}$
  - **B)** $4\text{ A}$
  - **C)** $5\text{ A}$
  - **D)** $6\text{ A}$
  - **E)** $7\text{ A}$
  - **F)** $8\text{ A}$
- **Verified Final Answer:** F

### Sec 4.10–4.11 — Thévenin & Norton Equivalents (`v2`)

#### [M2_221_Q2] Sec 4.10 Source-Free Pure-Dependent Network R_Th (V_Th = 0, Not in T261 HW3/HW4)
- **Source:** 221 — Official Major 2 MCQ (2)
- **Textbook Reference:** 4.10 — Thévenin Resistance (Source-Free Dependent Network) (Example 4.11 (p. 122); Problem 4.74 (p. 143), pp. 121–122)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_221_q2.png`
- **Question:** The Thévenin equivalent resistance, $R_{eq}$, of the circuit shown ($2\,\Omega$ with $+ v_z -$, $10\,\Omega$, dependent current source $v_z$) is (in ohms):
  - **A)** $8$
  - **B)** $4$
  - **C)** $12$
  - **D)** $10$
  - **E)** $2$
  - **F)** $6$
  - **G)** $0$
  - **H)** None of the above
- **Verified Final Answer:** B

#### [M2_221_Q6] Black-Box Experimental Norton/Thévenin from Two Loads (Not in HW3/HW4)
- **Source:** 221 — Official Major 2 MCQ (6)
- **Textbook Reference:** 4.10–4.11 — Experimental Determination of $V_{Th}, R_{Th}, I_N$ (Section 4.10 (p. 118–119); Problem 4.63 (p. 142), pp. 118–122)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_221_q6.png`
- **Question:** The circuit shown is set up in a laboratory. A student varies the load resistor and observes: (1) For $R_L = 2\,\Omega$, $I_L = 1\text{ A}$; (2) For $R_L = 0.2\,\Omega$, $I_L = 5\text{ A}$. The Norton equivalent of the circuit in the box is:
  - **A)** $R_N = 3.75\,\Omega,\ I_N = \frac{23}{15}\text{ A}$
  - **B)** $R_N = 0.25\,\Omega,\ I_N = 9\text{ A}$
  - **C)** $R_N = 7.5\,\Omega,\ I_N = \frac{19}{15}\text{ A}$
  - **D)** $R_N = 1.25\,\Omega,\ I_N = \frac{13}{5}\text{ A}$
  - **E)** $R_N = 2.25\,\Omega,\ I_N = \frac{17}{9}\text{ A}$
  - **F)** $R_N = 7.5\,\Omega,\ I_N = \frac{9}{15}\text{ A}$
  - **G)** $R_N = 3.75\,\Omega,\ I_N = \frac{23}{5}\text{ A}$
  - **H)** $R_N = 2.25\,\Omega,\ I_N = 9\text{ A}$
- **Verified Final Answer:** B

#### [M2_222_Q4] Sec 4.11 Norton Current Across Arbitrary Floating Port b-c (Not in T261 HW3/HW4)
- **Source:** 222 — Official Major 2 MCQ (4)
- **Textbook Reference:** 4.11 — Norton Equivalent Short-Circuit Current (Section 4.11 (pp. 120–122); Problem 4.68 (p. 142), pp. 120–122)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_222_q4.png`
- **Question:** For the circuit shown ($24\text{ V}, 3\,\Omega, 3\,\Omega, 4\,\Omega, 1\,\Omega, 5\,\Omega, 2\text{ A}$), find the Norton current between terminals $b$ and $c$ ($I_N$ flowing from $b$ to $c$).
  - **A)** $4.4\text{ A}$
  - **B)** $1.4\text{ A}$
  - **C)** $12\text{ A}$
  - **D)** $2\text{ A}$
  - **E)** $8\text{ A}$
- **Verified Final Answer:** A

#### [M2_201_Q8] Practical Two-Load Thévenin Modeling (Not in HW3/HW4)
- **Source:** 201 — Official Major 2 MCQ (8)
- **Textbook Reference:** 4.10 — Thévenin Characterization via Terminal Measurements (Section 4.10 (pp. 118–119); Problem 4.63 (p. 142), pp. 118–120)
- **Question:** If an AA battery bank is connected to a sound speaker ($7\,\Omega$), it provides $3\text{ V}$, and if it is connected to a motor ($0.4\,\Omega$), it provides $0.23\text{ V}$. Modeling the battery bank by its Thévenin equivalent, what is $R_{Th}$?
  - **A)** $18.9\text{ m}\Omega$
  - **B)** $18.9\,\Omega$
  - **C)** $1.1\text{ m}\Omega$
  - **D)** $25\text{ m}\Omega$
  - **E)** $1.1\,\Omega$
  - **F)** $25\,\Omega$
  - **G)** $12\,\Omega$
  - **H)** Insufficient information
- **Verified Final Answer:** B

### Sec 4.12 — Maximum Power Transfer (`v3`)

#### [M2_201_Q9] Power Transfer Efficiency at Pmax (Not in HW3/HW4)
- **Source:** 201 — Official Major 2 MCQ (9)
- **Textbook Reference:** 4.12 — Efficiency vs. Maximum Power Transfer (Section 4.12 (p. 123–125); Problem 4.82 (p. 144), pp. 123–125)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_201_q9.png`
- **Question:** When $R$ is selected to receive the maximum power from the circuit ($360\text{ V}$ source, $50\,\Omega$ series resistor, $50\,\Omega$ shunt resistor in parallel with $R$), what percentage of the total power delivered by the $360\text{ V}$ source reaches $R$?
  - **A)** $50.0\%$
  - **B)** $11.6\%$
  - **C)** $35.7\%$
  - **D)** $33.4\%$
  - **E)** $10.1\%$
  - **F)** $16.7\%$
  - **G)** $60.0\%$
  - **H)** Cannot find
- **Verified Final Answer:** F

### Sec 4.13 — Superposition (`v4`)

#### [M2_201_Q3] Black-Box Superposition Scaling Table y = k1*a + k2*b (Not in HW3/HW4)
- **Source:** 201 — Official Major 2 MCQ (3)
- **Textbook Reference:** 4.13 — Superposition & Additivity/Homogeneity (Section 4.13 (pp. 125–127); Problem 4.91 (p. 144), pp. 125–127)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_201_q3.png`
- **Question:** For a linear circuit with two independent sources ($\alpha$ and $\beta$): when $\alpha = 2\text{ V}, \beta = 0\text{ A} \implies v = 4\text{ V}$; when $\alpha = 0\text{ V}, \beta = -3\text{ A} \implies v = 9\text{ V}$ (and doubling checks linearity). Find $v$ when $\alpha = 6\text{ V}$ and $\beta = 9\text{ A}$.
  - **A)** $-5\text{ V}$
  - **B)** $10\text{ V}$
  - **C)** $-15\text{ V}$
  - **D)** $20\text{ V}$
  - **E)** $15\text{ V}$
  - **F)** $-20\text{ V}$
  - **G)** $-35\text{ V}$
  - **H)** Cannot find
- **Verified Final Answer:** C

### Sec 6.1 — The Inductor (`v5`)

#### [T252_Q4] Sec 6.1 Inductor v-i Differentiation (Not in HW3/HW4)
- **Source:** 252 — Official Major 2 MCQ (4)
- **Textbook Reference:** 6.1 — Inductor Voltage-Current Relation (Example 6.1 (p. 176); Assessment Problem 6.1 (p. 178), pp. 175–180)
- **Attach Circuit Image:** `EE201_Portal/figures/t252_mcq_q4.png`
- **Question:** The current $i_L(t)$ through a $3\text{ H}$ inductor is $i_L(t) = 3t^2 - 2t + 1\text{ A}$. The voltage $v_L(t)$ across the inductor at $t = 2\text{ s}$ will be:
  - **A)** $9\text{ V}$
  - **B)** $10\text{ V}$
  - **C)** $27\text{ V}$
  - **D)** $30\text{ V}$
  - **E)** $0\text{ V}$
- **Verified Final Answer:** D

#### [T252_Q11] Sec 6.1 Inductor Constant di/dt Voltage (Not in HW3/HW4)
- **Source:** 252 — Official Major 2 MCQ (11)
- **Textbook Reference:** 6.1 — Constant Current Slope in an Inductor (Section 6.1 (pp. 175–178); Problem 6.2 (p. 203), pp. 175–180)
- **Question:** An inductor has an inductance of $200\text{ mH}$. If the current through it changes at a constant rate from $2\text{ A}$ to $5\text{ A}$ in $30\text{ ms}$, what is the magnitude of the voltage across the inductor during that period?
  - **A)** $20\text{ V}$
  - **B)** $15\text{ V}$
  - **C)** $30\text{ V}$
  - **D)** $45\text{ V}$
  - **E)** $35\text{ V}$
- **Verified Final Answer:** A

#### [T232_M2_Q6] Sec 6.1 Inductor Graphical Integral (Not in HW3/HW4)
- **Source:** 232 — Official Major 2 MCQ (6)
- **Textbook Reference:** 6.1 — Integral Relation $i(t) = \frac{1}{L}\int_{0}^{t} v\,d\tau + i(0)$ (Example 6.2 (p. 178); Problem 6.5 (p. 204), pp. 176–180)
- **Attach Circuit Image:** `EE201_Portal/figures/t232_q6.png`
- **Question:** The current in a $200\text{ mH}$ inductor is $100\text{ A}$ at $t = 0$. The voltage across the inductor is given by the piecewise graph for $t \ge 0$. What is the current $i(5)$ at $t = 5\text{ s}$?
  - **A)** $350\text{ A}$
  - **B)** $1000\text{ A}$
  - **C)** $850\text{ A}$
  - **D)** $-150\text{ A}$
  - **E)** $750\text{ A}$
  - **F)** $1100\text{ A}$
  - **G)** $-400\text{ A}$
  - **H)** None of the previous
- **Verified Final Answer:** C

#### [M2_222_Q11] Sec 6.1 Inductor Integral from Graph (Not in HW3/HW4)
- **Source:** 222 — Official Major 2 MCQ (11)
- **Textbook Reference:** 6.1 — Inductor Integral Form (Example 6.2 (p. 178); Problem 6.5 (p. 204), pp. 176–180)
- **Question:** For the $3\text{ H}$ inductor shown ($v_L(t)$ is $0$ for $t \le -1\text{ s}$, ramps linearly from $0$ to $10\text{ V}$ on $[-1, 0]$, holds constant at $10\text{ V}$ on $[0, 1]$, and ramps down linearly from $10\text{ V}$ to $0$ on $[1, 3]$), find the inductor current $i_L(1)$ at $t = 1\text{ s}$.
  - **A)** $8\text{ A}$
  - **B)** $10\text{ A}$
  - **C)** $5\text{ A}$
  - **D)** $7\text{ A}$
  - **E)** $3\text{ A}$
- **Verified Final Answer:** C

#### [M2_212_Q4] Sec 6.1 Stored Inductor Energy (Not in HW3/HW4)
- **Source:** 212 — Official Major 2 MCQ (4)
- **Textbook Reference:** 6.1 — Energy Stored in an Inductor (Equation 6.9 (p. 180); Problem 6.8 (p. 204), pp. 179–180)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_212_q4.png`
- **Question:** The current flowing through a $10\text{ mH}$ inductor is shown ($0 \to 12\text{ A}$ ramp on $[0, 20\text{ ms}]$, flat at $12\text{ A}$ on $[20, 40\text{ ms}]$, ramp back to $0$ at $100\text{ ms}$). What is the energy stored in the inductor at $t = 30\text{ ms}$?
  - **A)** $0.36\text{ J}$
  - **B)** $0.50\text{ J}$
  - **C)** $1.44\text{ J}$
  - **D)** $0.12\text{ J}$
  - **E)** $0.06\text{ J}$
  - **F)** $0.72\text{ J}$
- **Verified Final Answer:** F

#### [M2_201_Q10] Sec 6.1 Inductor Area Integration (Not in HW3/HW4)
- **Source:** 201 — Official Major 2 MCQ (10)
- **Textbook Reference:** 6.1 — Inductor Area Integration (Example 6.2 (p. 178); Problem 6.5 (p. 204), pp. 176–180)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_201_q10.png`
- **Question:** The voltage waveform shown ($v(t)$ decreases linearly from $100\text{ V}$ to $0$ on $[0, 1\text{ s}]$, holds $-200\text{ V}$ on $[1, 2\text{ s}]$, and is $0\text{ V}$ for $t > 2\text{ s}$) is across a $0.5\text{ H}$ inductor with $i(0) = 0\text{ A}$. Find $i(2.5\text{ s})$.
  - **A)** $-300\text{ A}$
  - **B)** $-500\text{ A}$
  - **C)** $-200\text{ A}$
  - **D)** $0\text{ A}$
  - **E)** $300\text{ A}$
  - **F)** $500\text{ A}$
  - **G)** $200\text{ A}$
  - **H)** Cannot find
- **Verified Final Answer:** A

#### [M2_173_P8] Sec 6.1 Inductor Power & Series KVL (Not in HW3/HW4)
- **Source:** 173 — Official Major 2 MCQ (8)
- **Textbook Reference:** 6.1 — Inductor Voltage & Instantaneous Power (Example 6.1 & 6.3 (pp. 176–180); Problem 6.6 (p. 204), pp. 175–180)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_173_p8.png`
- **Question:** For the series circuit shown ($v_s, R = 2\,\Omega, L = 1\text{ H}$), the current is $i(t) = 1 - e^{-2t}\text{ A}$ for $t \ge 0$ ($0$ for $t < 0$). Find for $t \ge 0$: (a) $v_L(t)$, (b) $v_R(t)$, (c) $v_s(t)$, and (d) power absorbed by the inductor $p_L(t)$.
  - **A)** (a) $2(1-e^{-2t})\text{ V}$; (b) $2e^{-2t}\text{ V}$; (c) $2\text{ V}$; (d) $2(e^{-2t}-e^{-4t})\text{ W}$
  - **B)** (a) $2e^{-2t}\text{ V}$; (b) $2(1-e^{-2t})\text{ V}$; (c) $3(1-e^{-2t})\text{ V}$; (d) $2(e^{-2t}-e^{-4t})\text{ W}$
  - **C)** (a) $2(1-e^{-2t})\text{ V}$; (b) $2-(1-e^{-2t})\text{ V}$; (c) $2\text{ V}$; (d) $2(e^{-2t}-e^{-4t})\text{ W}$
  - **D)** (a) $2e^{-2t}\text{ V}$; (b) $2(1-e^{-2t})\text{ V}$; (c) $2\text{ V}$; (d) $2(e^{-2t}-e^{-4t})\text{ W}$
  - **E)** (a) $2e^{-2t}\text{ V}$; (b) $2(1-e^{-2t})\text{ V}$; (c) $4\text{ V}$; (d) $2(1-e^{-4t})\text{ W}$
- **Verified Final Answer:** D

#### [T253_M2_P1b] Sec 6.1-6.2 Series L-C Terminal Voltage via KVL (Not in HW3/HW4)
- **Source:** 253 — Official Major 2 Written (1b)
- **Textbook Reference:** 6.1–6.2 — Series $L$ and $C$ Terminal KVL (Examples 6.2 & 6.5 (pp. 178, 185); Problem 6.18 (p. 205), pp. 175–186)
- **Attach Circuit Image:** `EE201_Portal/figures/t253_m2_p1b.png`
- **Question:** At $t = 0$, a series-connected $5\text{ mF}$ capacitor and $150\text{ mH}$ inductor are placed across the terminals of a black box. For $t > 0$, $i_o(t) = 5e^{-200t} - e^{-50t}\text{ A}$. If $v_c(0^+) = 5\text{ V}$, find $v_o(t)$ for $t > 0$.
- **Verified Final Answer:** $v_o(t) = 155e^{-200t} - 11.5e^{-50t} + 4\text{ V}$

#### [TB_EX6_2] Sec 6.1 Inductor Current & Stored Energy (Not in HW3/HW4)
- **Source:** TB — Textbook Worked Example (Ex 6.2)
- **Textbook Reference:** 6.1 — Inductor Integration & Energy (Example 6.2 (p. 178); Assessment Problem 6.2 (p. 180), pp. 177–180)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_ex6_2.png`
- **Question:** Textbook Example 6.2/6.3: The voltage across a $100\text{ mH}$ inductor is $v = 0$ for $t < 0$ and $v = 20 t e^{-10t}\text{ V}$ for $t > 0$. Assuming $i(0) = 0$, find $i(t)$, $p(t)$, and $w(t)$ for $t > 0$.
- **Verified Final Answer:** $i(t) = 2 - 20te^{-10t} - 2e^{-10t}\text{ A}$ (verify by integration by parts), peaking as $t\to\infty$ at $i(\infty) = 2\text{ A}$ ($w(\infty) = 0.2\text{ J}$)

### Sec 6.2 — The Capacitor (`v6`)

#### [T252_Q5] Sec 6.2 Capacitor Graphical Integration (Not in HW3/HW4)
- **Source:** 252 — Official Major 2 MCQ (5)
- **Textbook Reference:** 6.2 — Capacitor Voltage Integral (Example 6.5 (p. 185); Problem 6.14 (p. 205), pp. 181–186)
- **Attach Circuit Image:** `EE201_Portal/figures/t252_mcq_q5.png`
- **Question:** Given that a $2\text{ F}$ capacitor has an initial voltage $v_C(0) = 3\text{ V}$, and the current $i_C(t)$ is shown ($2\text{ A}$ at $t=0$ rising linearly to $8\text{ A}$ at $t=4\text{ s}$, then falling linearly from $8\text{ A}$ to $0$ at $t=12\text{ s}$, passing through $4\text{ A}$ at $t=8\text{ s}$), find $v_C(8\text{ s})$.
  - **A)** $22\text{ V}$
  - **B)** $19\text{ V}$
  - **C)** $25\text{ V}$
  - **D)** $11\text{ V}$
  - **E)** $14\text{ V}$
- **Verified Final Answer:** C

#### [T252_Q10] Sec 6.2 Sinusoidal Capacitor Current (Not in HW3/HW4)
- **Source:** 252 — Official Major 2 MCQ (10)
- **Textbook Reference:** 6.2 — Capacitor $i = C\,dv/dt$ (Section 6.2 (pp. 180–183); Problem 6.13 (p. 205), pp. 180–185)
- **Question:** A $2\,\mu\text{F}$ capacitor is connected to a voltage source $v(t) = 50\sin(100t)\text{ V}$. What is the maximum current flowing through the capacitor?
  - **A)** $2.5\text{ mA}$
  - **B)** $50\text{ mA}$
  - **C)** $10\text{ mA}$
  - **D)** $500\text{ mA}$
  - **E)** $200\text{ mA}$
- **Verified Final Answer:** C

#### [T232_M2_P3] Sec 6.2 Piecewise Capacitor Derivation v(t) from i(t) Graph (Not in HW3/HW4)
- **Source:** 232 — Official Major 2 Written (P3)
- **Textbook Reference:** 6.2 — Piecewise Integration for Capacitor Voltage (Example 6.5 (p. 185); Problem 6.15 (p. 205), pp. 182–186)
- **Attach Circuit Image:** `EE201_Portal/figures/t232_p3.png`
- **Question:** The current in and voltage across a $100\text{ mF}$ capacitor are zero for $t \le 0$. The current $i(t)$ is given by the piecewise graph for $t \ge 0$ (ramp $0 \to 100\text{ A}$ on $[0, 2]$; flat $100\text{ A}$ on $[2, 3]$; flat $60\text{ A}$ on $[3, 4]$; $0$ on $[4, 5]$; $-130\text{ A}$ on $[5, 7]$; $0$ for $t > 7$). Derive the full piecewise expression for $v(t)$.
- **Verified Final Answer:** $250t^2\ [0,2];\ 1000t-1000\ [2,3];\ 600t+200\ [3,4];\ 2600\ [4,5];\ -1300t+9100\ [5,7];\ 0\ [t>7]$

#### [M2_222_Q12] Sec 6.2 Capacitor Slope Differentiation (Not in HW3/HW4)
- **Source:** 222 — Official Major 2 MCQ (12)
- **Textbook Reference:** 6.2 — Capacitor $i = C\,dv/dt$ (Example 6.4 (p. 183); Problem 6.12 (p. 204), pp. 181–185)
- **Question:** For the $\frac{1}{5}\text{ F}$ capacitor shown ($v_c(t)$ ramps $0 \to 10\text{ V}$ on $[0, 2\text{ s}]$, holds flat at $10\text{ V}$ on $[2, 4\text{ s}]$, and ramps linearly $10 \to 30\text{ V}$ on $[4, 6\text{ s}]$), find the capacitor current $i_c(5)$ at $t = 5\text{ s}$.
  - **A)** $2\text{ A}$
  - **B)** $10\text{ A}$
  - **C)** $4\text{ A}$
  - **D)** $6\text{ A}$
  - **E)** $8\text{ A}$
- **Verified Final Answer:** A

#### [M2_221_Q3] Sec 6.2 Differentiating Applied Voltage Across Ceq (Not in HW3/HW4)
- **Source:** 221 — Official Major 2 MCQ (3)
- **Textbook Reference:** 6.2–6.3 — Derivative of Linear Voltage Ramp on $C_{\text{eq}}$ (Example 6.4 (p. 183); Problem 6.12 (p. 204), pp. 181–188)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_221_q3.png`
- **Question:** The triangular voltage $v_s(t)$ shown ($0 \to 3\text{ V}$ on $[0, 2\text{ s}]$, $3 \to 0\text{ V}$ on $[2, 3\text{ s}]$, $0$ otherwise) is applied to the $0.5\text{ F}$ equivalent capacitor network ($1\text{ F}$ series $1\text{ F}$). Find $i_{C_{\text{eq}}}(t)$.
  - **A)** $\{1.5t\ [0,2];\ 3t\ [2,3];\ 0\ \text{else}\}$
  - **B)** $\{1.5t\ [0,2];\ -3t\ [2,3];\ 0\ \text{else}\}$
  - **C)** $\{0.75\text{ A}\ [0,2];\ -1.5\text{ A}\ [2,3];\ 0\ \text{else}\}$
  - **D)** $\{0\ [t<0];\ 0.75\ [0,2];\ -1.5\ [2,3];\ -0.75\ \text{else}\}$
  - **E)** $\{0;\ 1.5t;\ 3t;\ -1.5t\}$
  - **F)** $\{-0.75;\ 0.5;\ 0\}$
  - **G)** $\{0.75t;\ -1.5t;\ 0\}$
  - **H)** $\{-1.5t;\ -1.5t;\ 3t;\ 0\}$
- **Verified Final Answer:** C

#### [M2_212_Q5] Sec 6.2 Parallel R-C Total Absorbed Power (Not in HW3/HW4)
- **Source:** 212 — Official Major 2 MCQ (5)
- **Textbook Reference:** 6.2 — Capacitor Power $p_C = C v\,dv/dt$ (Section 6.2 (pp. 183–184); Problem 6.17 (p. 205), pp. 181–185)
- **Question:** A voltage of $8e^{-2t}\text{ V}$ appears across a parallel combination of a $2\,\Omega$ resistor and a $\frac{1}{8}\text{ F}$ capacitor. The total power absorbed by this parallel combination (for $t > 0$) is:
  - **A)** $32e^{-4t}\text{ W}$
  - **B)** $48e^{-4t}\text{ W}$
  - **C)** $16e^{-2t}\text{ W}$
  - **D)** $8e^{-4t}\text{ W}$
  - **E)** $16e^{-4t}\text{ W}$
- **Verified Final Answer:** E

#### [M2_201_Q4] Sec 6.2 Instantaneous Capacitor Power p(t)=v(t)i(t) (Not in HW3/HW4)
- **Source:** 201 — Official Major 2 MCQ (4)
- **Textbook Reference:** 6.2 — Capacitor Voltage & Instantaneous Power (Example 6.5 (p. 185); Problem 6.14 (p. 205), pp. 182–185)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_201_q4.png`
- **Question:** The current through a $3\,\mu\text{F}$ capacitor is $+0.1\text{ A}$ for $0 < t < 1\text{ ms}$ and $-0.1\text{ A}$ for $1 < t < 2\text{ ms}$. Given $v(0) = 10\text{ V}$, find the capacitor power (in Watts) at $t = 1.25\text{ ms}$.
  - **A)** $-1$
  - **B)** $-1.67$
  - **C)** $-2.76$
  - **D)** $-3.12$
  - **E)** $-3.33$
  - **F)** $-3.5$
  - **G)** $-35$
  - **H)** $-4.33$
- **Verified Final Answer:** F

### Sec 6.3 — Series-Parallel L/C & DC Steady State (`v7`)

#### [T252_Q1] Sec 6.3 Series-Parallel Ceq Network (Not in HW3/HW4)
- **Source:** 252 — Official Major 2 MCQ (1)
- **Textbook Reference:** 6.3 — Series & Parallel Capacitor Combinations (Section 6.3 (pp. 187–188); Problem 6.22 (p. 206), pp. 186–189)
- **Attach Circuit Image:** `EE201_Portal/figures/t252_mcq_q1_2.png`
- **Question:** Consider the capacitor network shown ($2\text{ F}, 6\text{ F}, 8\text{ F}, 8\text{ F}, 4\text{ F}, 2\text{ F}, 3\text{ F}, 2\text{ F}, 5\text{ F}$). The equivalent capacitance $C_{\text{eq}}$ seen between terminals $a$ and $b$ is equal to:
  - **A)** $4.311\text{ F}$
  - **B)** $2.045\text{ F}$
  - **C)** $4.722\text{ F}$
  - **D)** $1.340\text{ F}$
  - **E)** None of the above
- **Verified Final Answer:** B

#### [T252_Q2] Sec 6.3 Initial Voltage v_ab in Charged Capacitor Network (Not in HW3/HW4)
- **Source:** 252 — Official Major 2 MCQ (2)
- **Textbook Reference:** 6.3 — KVL Around Initial Capacitor Voltages (Section 6.3 (pp. 187–188); Problem 6.23 (p. 206), pp. 186–189)
- **Attach Circuit Image:** `EE201_Portal/figures/t252_mcq_q1_2.png`
- **Question:** For the same capacitor circuit in Q1, the initial voltages on some capacitors are marked ($2\text{ V}, 5\text{ V}, 4\text{ V}, 3\text{ V}, 7\text{ V}$). The initial voltage $v_{ab}$ ($+$ at $a$, $-$ at $b$) across the equivalent capacitance is equal to:
  - **A)** $-4\text{ V}$
  - **B)** $-17\text{ V}$
  - **C)** $-5\text{ V}$
  - **D)** $-6\text{ V}$
  - **E)** $-3\text{ V}$
- **Verified Final Answer:** D

#### [T252_Q7] Sec 6.3 Series-Parallel Inductor Reduction (Not in HW3/HW4)
- **Source:** 252 — Official Major 2 MCQ (7)
- **Textbook Reference:** 6.3 — Series & Parallel Inductors (Example 6.4 (p. 187); Problem 6.20 (p. 206), pp. 186–188)
- **Attach Circuit Image:** `EE201_Portal/figures/t252_mcq_q7.png`
- **Question:** Find $L_{\text{eq}}$ looking into the terminals of the inductor network shown ($12\text{ H}, 10\text{ H}, 7\text{ H}, 4\text{ H}, 12\text{ H}, 1\text{ H}, 5\text{ H}$).
  - **A)** $6.64\text{ H}$
  - **B)** $5.20\text{ H}$
  - **C)** $4.75\text{ H}$
  - **D)** $4.18\text{ H}$
  - **E)** $3.55\text{ H}$
- **Verified Final Answer:** A

#### [T252_W1] Sec 6.3 Multi-L / Multi-C DC Steady-State Network (Not in HW3/HW4)
- **Source:** 252 — Official Major 2 Written (W1)
- **Textbook Reference:** 6.3 — DC Steady-State Inductor Short / Capacitor Open (Sections 6.1–6.2 (pp. 177, 182); Problem 6.24 (p. 206), pp. 177–189)
- **Attach Circuit Image:** `EE201_Portal/figures/t252_w1.png`
- **Question:** The circuit shown ($20\text{ V/R}$, $5\text{ H}$, $60\,\Omega$, $5\,\Omega$, $3\text{ F}$, $20\,\Omega$, $80\text{ V}$, $10\,\Omega$, $10\text{ H}$) was connected a very long time ago. No changes occurred. Find $v_A, v_B, v_C, i_1, i_2, i_3, i_4, i_5$.
- **Verified Final Answer:** $v_A=30\text{ V}, v_B=40\text{ V}, v_C=0\text{ V}; i_1=1.5\text{ A}, i_2=0.5\text{ A}, i_3=2\text{ A}, i_4=-10\text{ A}, i_5=8\text{ A}$

#### [T253_M2_P1a] Sec 6.3 Diamond Bridge Ceq Reduction (Not in HW3/HW4)
- **Source:** 253 — Official Major 2 Written (1a)
- **Textbook Reference:** 6.3 — Series & Parallel Capacitor Combinations (Section 6.3 (pp. 187–188); Problem 6.22 (p. 206), pp. 186–189)
- **Attach Circuit Image:** `EE201_Portal/figures/t253_m2_p1a.png`
- **Question:** Reduce the shown diamond capacitor circuit ($9$ identical capacitors of value $C$) into a single equivalent capacitor (in terms of $C$) between terminals $a$ and $b$.
- **Verified Final Answer:** $C_{\text{eq}} = \frac{2}{3}C$

#### [T253_Q3_Q1] Sec 6.3 Nested Ladder Leq Reduction (Not in HW3/HW4)
- **Source:** 253_Q3 — Official Quiz 3 Solution (1)
- **Textbook Reference:** 6.3 — Series & Parallel Inductor Combinations (Section 6.3 (pp. 187–188); Problem 6.20 (p. 206), pp. 186–188)
- **Attach Circuit Image:** `EE201_Portal/figures/t253_q3_q1.png`
- **Question:** Determine $L_{\text{eq}}$ in the circuit shown ($1, 1, 4, 3, 4$, plus two nested $3$-$3$-$3$ triangles on the right). All inductors are in Henrys.
- **Verified Final Answer:** $L_{\text{eq}} = 4\text{ H}$

#### [T231_M2_Q3] Sec 6.3 Node-Tracing Ceq Reduction (Not in HW3/HW4)
- **Source:** 231 — Official Major 2 MCQ (3)
- **Textbook Reference:** 6.3 — Node-Labeling for Capacitor Networks (Section 6.3 (pp. 187–188); Problem 6.22 (p. 206), pp. 186–189)
- **Attach Circuit Image:** `EE201_Portal/figures/t231_q3.png`
- **Question:** All capacitances are in $\text{mF}$ ($16, 27, 5, 20, 34, 9, 24\text{ mF}$). Find the equivalent capacitance at terminals $a$-$b$.
  - **A)** $20\text{ mF}$
  - **B)** $14.9\text{ mF}$
  - **C)** $16.6\text{ mF}$
  - **D)** $22\text{ mF}$
  - **E)** $16\text{ mF}$
  - **F)** $26.51\text{ mF}$
- **Verified Final Answer:** E

#### [M2_222_Q8] Sec 6.3 Balanced Wheatstone Bridge Ceq (Not in HW3/HW4)
- **Source:** 222 — Official Major 2 MCQ (8)
- **Textbook Reference:** 6.3 — Capacitor Bridge Symmetry / Y-Δ (Section 6.3 (pp. 187–188); Problem 6.23 (p. 206), pp. 186–189)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_222_q8.png`
- **Question:** Each capacitor in the 6-capacitor T/bridge network has capacitance $C$. Find the equivalent capacitance between nodes $A$ and $B$.
  - **A)** $\frac{11}{5}C$
  - **B)** $\frac{6}{5}C$
  - **C)** $2C$
  - **D)** $\frac{9}{11}C$
  - **E)** $\frac{3}{2}C$
- **Verified Final Answer:** A

#### [M2_222_Q9] Sec 6.3 Shorted-Branch Inductor Bridge Reduction (Not in HW3/HW4)
- **Source:** 222 — Official Major 2 MCQ (9)
- **Textbook Reference:** 6.3 — Series-Parallel Inductors & Node Reduction (Section 6.3 (pp. 187–188); Problem 6.21 (p. 206), pp. 186–188)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_222_q9.png`
- **Question:** Find the equivalent inductance $L_T$ of the inductor bridge shown ($12\text{ mH}, 12\text{ mH}$ top arms; $6\text{ mH}$ middle-right crossbar; $4\text{ mH}, 2\text{ mH}$ bottom arms), looking into the indicated terminals.
  - **A)** $\frac{4}{3}\text{ mH}$
  - **B)** $9\text{ mH}$
  - **C)** $2.4\text{ mH}$
  - **D)** $1.56\text{ mH}$
  - **E)** $2\text{ mH}$
- **Verified Final Answer:** C

#### [M2_222_Q10] Sec 6.3 DC Steady-State Energy in Capacitor (Not in HW3/HW4)
- **Source:** 222 — Official Major 2 MCQ (10)
- **Textbook Reference:** 6.3 — DC Steady State ($L$ Short, $C$ Open) (Sections 6.1–6.3 (pp. 177, 182); Problem 6.24 (p. 206), pp. 177–189)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_222_q10.png`
- **Question:** Assume the circuit shown ($15\text{ A}\uparrow, 3\,\Omega, 4\text{ F}, 4\,\Omega, 2\,\Omega, 5\text{ H}$) has been operating for a long time. The energy stored in the $4\text{ F}$ capacitor is:
  - **A)** $1296\text{ J}$
  - **B)** $288\text{ J}$
  - **C)** $36\text{ J}$
  - **D)** $144\text{ J}$
  - **E)** $648\text{ J}$
- **Verified Final Answer:** E

#### [M2_221_Q1] Sec 6.3 Inductor Parallel/Series Node Tracing (Not in HW3/HW4)
- **Source:** 221 — Official Major 2 MCQ (1)
- **Textbook Reference:** 6.3 — Series & Parallel Inductors (Example 6.4 (p. 187); Problem 6.20 (p. 206), pp. 186–188)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_221_q1.png`
- **Question:** Find equivalent inductance $L_{\text{eq}}$ (in H) for the five $10\text{ H}$ inductors shown.
  - **A)** $5$
  - **B)** $2.5$
  - **C)** $10$
  - **D)** $8.33$
  - **E)** $7.5$
  - **F)** $3.75$
  - **G)** $1$
  - **H)** $15$
- **Verified Final Answer:** F

#### [M2_221_Q7] Sec 6.3 Capacitor Reduction Ceq (Not in HW3/HW4)
- **Source:** 221 — Official Major 2 MCQ (7)
- **Textbook Reference:** 6.3 — Series & Parallel Capacitors (Example 6.4 (p. 187); Problem 6.22 (p. 206), pp. 186–189)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_221_q7.png`
- **Question:** Find equivalent capacitance $C_{\text{eq}}$ (in F) for the circuit shown ($3\text{ F}, 3\text{ F}, 1\text{ F}, 3\text{ F}, 4\text{ F}, 4\text{ F}$).
  - **A)** $4$
  - **B)** $-10$
  - **C)** $153/70$
  - **D)** $7/2$
  - **E)** $3$
  - **F)** $16$
  - **G)** $20$
  - **H)** $3/4$
- **Verified Final Answer:** E

#### [M2_212_Q6] Sec 6.3 Inverse Inductor Lattice Design L12=10mH (Not in HW3/HW4)
- **Source:** 212 — Official Major 2 MCQ (6)
- **Textbook Reference:** 6.3 — Series & Parallel Inductors (Section 6.3 (pp. 187–188); Problem 6.20 (p. 206), pp. 186–188)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_212_q6.png`
- **Question:** For the lattice network of identical inductors $L$, the equivalent inductance between nodes 1 and 2 is given as $L_{12} = 10\text{ mH}$. Find the value of each individual inductor $L$.
  - **A)** $10\text{ mH}$
  - **B)** $15\text{ mH}$
  - **C)** $18\text{ mH}$
  - **D)** $22\text{ mH}$
  - **E)** $25\text{ mH}$
- **Verified Final Answer:** D

#### [M2_212_Q9] Sec 6.3 DC Steady-State L/C Circuit (Not in HW3/HW4)
- **Source:** 212 — Official Major 2 MCQ (9)
- **Textbook Reference:** 6.3 — DC Steady State ($L$ Short, $C$ Open) (Sections 6.1–6.3 (pp. 177, 182); Problem 6.24 (p. 206), pp. 177–189)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_212_q9.png`
- **Question:** At DC steady state in the circuit shown ($5\text{ V}, 2\text{ H}, 4\,\Omega, 2\text{ F}, 3\,\Omega, 6\,\Omega, 3\text{ H}, 6\text{ A}\uparrow$), find the current flowing through the $6\,\Omega$ resistor.
  - **A)** $0.50\text{ A}$
  - **B)** $1.25\text{ A}$
  - **C)** $1.67\text{ A}$
  - **D)** $2.00\text{ A}$
  - **E)** $2.25\text{ A}$
  - **F)** $2.55\text{ A}$
- **Verified Final Answer:** F

#### [M2_201_Q5] Sec 6.3 Multi-Node Ceq Network (Not in HW3/HW4)
- **Source:** 201 — Official Major 2 MCQ (5)
- **Textbook Reference:** 6.3 — Series & Parallel Capacitor Combinations (Section 6.3 (pp. 187–188); Problem 6.22 (p. 206), pp. 186–189)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_201_q5.png`
- **Question:** Consider the capacitor circuit shown (values in Farads: $5, 15, 1, 8, 6, 3, 2, 6, 4$). The equivalent capacitance $C_{\text{eq}}$ between the left terminals is:
  - **A)** $2\text{ F}$
  - **B)** $6\text{ F}$
  - **C)** $5\text{ F}$
  - **D)** $3\text{ F}$
  - **E)** $4\text{ F}$
  - **F)** $8\text{ F}$
  - **G)** $9\text{ F}$
  - **H)** $12\text{ F}$
- **Verified Final Answer:** E

#### [M2_173_P9] Sec 6.3 Dual Lab & Cab Reduction (Not in HW3/HW4)
- **Source:** 173 — Official Major 2 MCQ (9)
- **Textbook Reference:** 6.3 — Dual Series-Parallel Reductions (Example 6.4 (p. 187); Problems 6.20 & 6.22 (p. 206), pp. 186–189)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_173_p9.png`
- **Question:** The equivalent inductance $L_{ab}$ and capacitance $C_{ab}$ across terminals $a, b$ for the two given circuits ($L_{ab}$ in $\text{mH}$/$H$, $C_{ab}$ in $\mu\text{F}$) are:
  - **A)** $L_{ab} = 13.468\text{ mH};\ C_{ab} = 0.047899\,\mu\text{F}$
  - **B)** $L_{ab} = 1.3468\text{ mH};\ C_{ab} = 0.0047899\,\mu\text{F}$
  - **C)** $L_{ab} = 13.468\text{ H};\ C_{ab} = 4.7899\,\mu\text{F}$
  - **D)** $L_{ab} = 134.68\text{ mH};\ C_{ab} = 0.0047899\,\mu\text{F}$
  - **E)** $L_{ab} = 13.468\text{ mH};\ C_{ab} = 0.0047899\,\mu\text{F}$
- **Verified Final Answer:** E

### Sec 6.4–6.5 — Mutual Inductance & Dot Convention (`v8`)

#### [T253_M2_P3b] Sec 6.4-6.5 Numeric Coupled Terminal Voltages v1(t), v2(t) with M=k*sqrt(L1*L2) (Not in T261 HW3)
- **Source:** 253 — Official Major 2 Written (3b)
- **Textbook Reference:** 6.4–6.5 — Mutual Inductance Terminal Equations (Equations 6.29–6.32 & Example 6.6 (pp. 191–195); Problems 6.39 & 6.45 (pp. 207–208), pp. 189–197)
- **Attach Circuit Image:** `EE201_Portal/figures/t253_m2_p3b.png`
- **Question:** Consider the coupled-inductor circuit shown ($L_1 = 1\text{ H}$, $L_2 = 3\text{ H}$, coupling coefficient $k = 0.8$; both $i_1$ and $i_2$ enter the dotted terminals, which are marked $+$ for $v_1$ and $v_2$). For $t > 0$, if $i_1(t) = 10e^{-2t} - 5e^{-3t} - 5\text{ A}$ and $i_2(t) = t^2 - 3t + 2\text{ A}$, find $v_1(t)$ and $v_2(t)$.
- **Verified Final Answer:** $M = 1.386\text{ H};\ v_1(t) = -20e^{-2t} + 15e^{-3t} + 2.772t - 4.158\text{ V};\ v_2(t) = 6t - 9 - 27.72e^{-2t} + 20.79e^{-3t}\text{ V}$

#### [T232_EE213_Q1] Sec 6.4-6.5 Three-Coil Series Coupled Leq (Not in T261 HW3 P4-P5 - Written Slot 3!)
- **Source:** 232_213 — Official EE213 Exam 1 MCQ (1)
- **Textbook Reference:** 6.4 — Series Coupled Inductors ($L_1 + L_2 \pm 2M$) (Section 6.4 (pp. 189–193); Problem 6.40 (p. 207), pp. 189–193)
- **Attach Circuit Image:** `EE201_Portal/figures/t232_ee213_q1.png`
- **Question:** The equivalent inductance for the three series-connected magnetically coupled coils shown ($L_1 = 12\text{ H}$ [dot left], $L_2 = 16\text{ H}$ [dot right], $L_3 = 20\text{ H}$ [dot left]; $M_{12} = 8\text{ H}$, $M_{23} = 10\text{ H}$, $M_{13} = 4\text{ H}$) is:
  - **A)** $10\text{ H}$
  - **B)** $2\text{ H}$
  - **C)** $18\text{ H}$
  - **D)** $20\text{ H}$
  - **E)** $26\text{ H}$
- **Verified Final Answer:** D

#### [T232_EE213_Q3] Sec 6.4 Deriving Dot Markings via Right-Hand Rule (Not in T261 HW3 P4-P5)
- **Source:** 232_213 — Official EE213 Exam 1 MCQ (3)
- **Textbook Reference:** 6.4 — Physical Origin of Dot Convention (Right-Hand Rule) (Section 6.4 (pp. 190–191); Problem 6.43 (p. 207), pp. 189–193)
- **Attach Circuit Image:** `EE201_Portal/figures/t232_ee213_q3.png`
- **Question:** Assume magnetic flux is confined in the core material shown ($N_A$ on left leg with $A_1$ top / $A_2$ bottom; $N_B$ on bottom leg with $C_1$ left / $C_2$ right; $N_C$ on right leg with $B_1$ top / $B_2$ bottom). Which should be the dot markings on each coil?
  - **A)** $A_1,\ C_2,\text{ and } B_2$
  - **B)** $A_1,\ C_1,\text{ and } B_2$
  - **C)** $A_1,\ C_2,\text{ and } B_1$
  - **D)** $A_2,\ C_2,\text{ and } B_2$
  - **E)** $A_2,\ C_1,\text{ and } B_2$
- **Verified Final Answer:** D

#### [T232_EE213_Q4] Sec 6.5 Energy in Magnetically Coupled Coils W = 1/2 L1 i1^2 + 1/2 L2 i2^2 +- M i1 i2 (Not in T261 HW3)
- **Source:** 232_213 — Official EE213 Exam 1 MCQ (4)
- **Textbook Reference:** 6.5 — Energy in Magnetically Coupled Coils (Equations 6.53–6.58 (pp. 195–197); Problems 6.47 & 6.48 (p. 208), pp. 194–197)
- **Attach Circuit Image:** `EE201_Portal/figures/t232_ee213_q4.png`
- **Question:** The self-inductances of the coils shown are $L_1 = 18\text{ mH}$ and $L_2 = 36\text{ mH}$. Both $i_1$ and $i_2$ enter the dotted terminals. If $k = 1.0$ and $i_1 = 6\text{ A}$, what value of $i_2$ results in zero stored energy ($W = 0$)?
  - **A)** $3.2\text{ A}$
  - **B)** $-4.5\text{ A}$
  - **C)** $2.5\text{ A}$
  - **D)** $-2.5\text{ A}$
  - **E)** None of the above
- **Verified Final Answer:** E

#### [TB_P6_39] Sec 6.4 Mutual Coupling with Switched Primary Current (Not in T261 HW3 P4-P5)
- **Source:** TB — Textbook Syllabus Problem (P 6.39)
- **Textbook Reference:** 6.4–6.5 — Coupled Coils Switching Transient (Problem 6.39 (p. 207); Example 6.6 (p. 193), pp. 191–195, 207)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p6_39.png`
- **Question:** Textbook Syllabus Problem 6.39: There is no energy stored in the circuit at $t = 0$ when the switch opens. Given $i_g(t)$, $L_1$, $L_2$, and $M$, write $v_1(t)$ and $i_2(t)$ using the coupled-coil equations.
- **Verified Final Answer:** $L_2\frac{di_2}{dt} + R i_2 = M\frac{di_1}{dt},\ v_1 = L_1\frac{di_1}{dt} - M\frac{di_2}{dt}$ (signs set by dot arrows!)

#### [TB_P6_40] Sec 6.4 Series-Aiding & Series-Opposing Leq Formula Derivation (Not in T261 HW3)
- **Source:** TB — Textbook Syllabus Problem (P 6.40)
- **Textbook Reference:** 6.4 — Equivalent Inductance of Series Coupled Coils (Problem 6.40 (p. 207); Solutions Manual p. 6-32, pp. 191–194, 207)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p6_40.png`
- **Question:** Textbook Syllabus Problem 6.40: Two magnetically coupled coils ($L_1, L_2, M$) are connected in series between terminals $a$ and $b$ as shown (both dots on left). (a) Find $L_{ab}$. (b) Find $L_{ab}$ if one coil's dot is reversed.
- **Verified Final Answer:** (a) $L_{ab} = L_1 + L_2 + 2M$ (series-aiding); (b) $L_{ab} = L_1 + L_2 - 2M$ (series-opposing)

#### [TB_P6_41] Sec 6.4 Parallel Coupled Inductors (L1L2 - M^2)/(L1+L2-+2M) (Not in T261 HW3)
- **Source:** TB — Textbook Syllabus Problem (P 6.41)
- **Textbook Reference:** 6.4 — Parallel Connected Coupled Inductors (Problem 6.41 (p. 207); Solutions Manual p. 6-32, pp. 191–194, 207)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p6_41.png`
- **Question:** Textbook Syllabus Problem 6.41: Two magnetically coupled coils ($L_1, L_2, M$) are connected in parallel across terminals $a$ and $b$ (both dots at top). Find $L_{ab}$, and state how $L_{ab}$ changes if coil 2's polarity is reversed.
- **Verified Final Answer:** (a) $L_{ab} = \frac{L_1 L_2 - M^2}{L_1 + L_2 - 2M}$; (b) $L_{ab} = \frac{L_1 L_2 - M^2}{L_1 + L_2 + 2M}$ (sign of $M$ flips)

#### [TB_P6_42] Sec 6.4 Experimental Dot Determination Using DC Voltmeter Kick (Not in T261 HW3)
- **Source:** TB — Textbook Syllabus Problem (P 6.42)
- **Textbook Reference:** 6.4 — Experimental Dot-Polarity Test (Section 6.4 (p. 191) & Problem 6.42 (p. 207); Solutions Manual p. 6-32, pp. 190–191, 207)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p6_42.png`
- **Question:** Textbook Syllabus Problem 6.42: The switch in the primary circuit has been closed for a long time and opens at $t = 0$. If the DC voltmeter across the secondary kicks DOWNSCALE (negative reading) when the switch is opened, where must the dot be placed on the unmarked secondary coil?
- **Verified Final Answer:** Place the dot on the UPPER terminal of the unmarked coil.

### Sec 7.1 — Natural Response of an RL Circuit (`v9`)

#### [M2_221_Q12] Sec 7.1 Inverse R-L Identification from Exponential Waveforms (Not in HW3/HW4)
- **Source:** 221 — Official Major 2 MCQ (12)
- **Textbook Reference:** 7.1 — Identifying Circuit Elements from Natural Response (Section 7.1 (pp. 214–219); Problem 7.11 (p. 249), pp. 213–219)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_221_q12.png`
- **Question:** The voltage and current of a parallel source-free $R$-$L$ circuit for $t > 0$ are given by $v(t) = 20e^{-1000t}\text{ V}$ and $i(t) = 4e^{-1000t}\text{ mA}$. Find the inductance $L$ (in H).
  - **A)** $80$
  - **B)** $0.25$
  - **C)** $5$
  - **D)** $10$
  - **E)** $2.5$
  - **F)** $0.2$
  - **G)** $100$
  - **H)** None of the above
- **Verified Final Answer:** C

#### [M2_212_Q2] Sec 7.1 Five-Tau Settling Time from Delayed t0 = 4ms (Not in HW3/HW4)
- **Source:** 212 — Official Major 2 MCQ (2)
- **Textbook Reference:** 7.1 — Five-Time-Constant Settling Rule ($5\tau$) (Section 7.1 (p. 216); Problem 7.10 (p. 249), pp. 214–219)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_212_q2.png`
- **Question:** At what time $t$ will the inductor current in the circuit shown ($8\text{ V}, 4\,\Omega, 3\,\Omega$, switch opening at $t = 4\text{ ms}$, $3\,\Omega, 4\,\Omega, 42\text{ mH}$) be approximately zero ($<1\%$)?
  - **A)** $30\text{ ms}$
  - **B)** $34\text{ ms}$
  - **C)** $24\text{ ms}$
  - **D)** $40\text{ ms}$
  - **E)** $18\text{ ms}$
- **Verified Final Answer:** B

### Sec 7.2 — Natural Response of an RC Circuit (`v10`)

#### [M2_173_P10] Sec 7.2 Inverse R-C Identification from Exponential Waveforms (Not in HW3/HW4)
- **Source:** 173 — Official Major 2 MCQ (10)
- **Textbook Reference:** 7.2 — Determining $R, C$ from Decay (Section 7.2 (pp. 220–224); Problem 7.25 (p. 251), pp. 219–223)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_173_p10.png`
- **Question:** In the parallel source-free $RC$ circuit shown, $v = 72e^{-500t}\text{ V}$ ($t \ge 0$) and $i = 9e^{-500t}\text{ mA}$ ($t \ge 0^+$). Find $R$ and $C$.
  - **A)** $R = 8\text{ k}\Omega,\ C = 0.5\,\mu\text{F}$
  - **B)** $R = 6\text{ k}\Omega,\ C = 0.5\,\mu\text{F}$
  - **C)** $R = 8\text{ k}\Omega,\ C = 0.25\,\mu\text{F}$
  - **D)** $R = 10\text{ k}\Omega,\ C = 0.5\,\mu\text{F}$
  - **E)** $R = 8\text{ k}\Omega,\ C = 0.52\,\mu\text{F}$
- **Verified Final Answer:** C

### Sec 7.3–7.4 — Step & General Response of RL and RC Circuits (`v11`)

#### [T253_M2_P2a] Sec 7.3-7.4 Inverse Parameter Extraction (R, L, vs, Energy) from Step Waveforms (Not in HW3/HW4)
- **Source:** 253 — Official Major 2 Written (2a)
- **Textbook Reference:** 7.3–7.4 — Inverse Parameter Identification in Step $RL$ (Section 7.3 (pp. 224–228); Problem 7.35 (p. 253), pp. 224–233)
- **Attach Circuit Image:** `EE201_Portal/figures/t253_m2_p2a.png`
- **Question:** For the series $v_s$-$R$-$L$ circuit shown ($v$ across $R$, $i$ flowing clockwise), $v(t) = 10e^{-2t} - 5\text{ V}$ ($t > 0$) and $i(t) = 2e^{-2t} - 1\text{ A}$ ($t \ge 0$). Find: (i) $R$ and $L$, (ii) $v_s$, (iii) initial inductor energy $W(0^+)$, and (iv) final energy $W(\infty)$.
- **Verified Final Answer:** $R = 5\,\Omega,\ L = 2.5\text{ H},\ v_s = -5\text{ V},\ W(0^+) = 1.25\text{ J},\ W(\infty) = 1.25\text{ J}$

#### [M2_222_Q18] Sec 7.3-7.4 Shorted Switch Current is(t) by KCL (Not in HW3/HW4)
- **Source:** 222 — Official Major 2 MCQ (18)
- **Textbook Reference:** 7.3–7.4 — Decoupled Loops with Closed Switch (Section 7.1 & 7.3 (pp. 216, 226); Problem 7.39 (p. 253), pp. 224–234)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_222_q18.png`
- **Question:** For the circuit shown ($25\text{ V}, 3\,\Omega$, switch closing across the vertical short at $t = 0$, $2\,\Omega, 4\text{ H}$ with $i\downarrow$), find the current through the short circuit of the switch $i_s(t)$ (downward) for $t > 0$.
  - **A)** $i_s(t) = 0.25 - 5e^{-t/2}$
  - **B)** $i_s(t) = \frac{25}{3} - 5e^{-2t/3}$
  - **C)** $i_s(t) = 10$
  - **D)** $i_s(t) = 0.25$
  - **E)** $i_s(t) = \frac{25}{3} - 5e^{-t/2}$
- **Verified Final Answer:** E

### Sec 7.5 — Sequential Switching (`v12`)

#### [T253_M2_P4] Sec 7.5 Sequential Switching of an RC Circuit (Term 261 HW4 P5 covers RL only)
- **Source:** 253 — Official Major 2 Written (P4)
- **Textbook Reference:** 7.5 — Sequential Switching in $RC$ Circuits (Example 7.12 (pp. 239–240); Problem 7.77 (p. 257), pp. 238–242)
- **Attach Circuit Image:** `EE201_Portal/figures/t253_m2_p4.png`
- **Question:** The switches shown ($5\text{ k}\Omega + 15\text{ V}$ [+ left, $-$ right], switch closing at $t = 10\text{ ms}$, $3\,\mu\text{F}$ with $i_C\downarrow$ and $+v_C-$, $10\text{ k}\Omega$, $2\text{ mA}\uparrow$, switch closing at $t = 0$, $30\text{ V}$ [$-$ top, $+$ bottom] $+ 10\text{ k}\Omega$) have both been open for a long time prior to $t = 0$. Find $v_c(t)$ and $i_c(t)$ for $t \ge 0$.
- **Verified Final Answer:** $0 \le t < 10\text{ ms}:\ v_c = -5 + 25e^{-t/15\text{ms}}\text{ V},\ i_c = -5e^{-t/15\text{ms}}\text{ mA}$;\quad $t \ge 10\text{ ms}:\ v_c = 5 + 2.835e^{-(t-0.01)/7.5\text{ms}}\text{ V},\ i_c = -1.13e^{-(t-0.01)/7.5\text{ms}}\text{ mA}$

#### [T253_Q3_Q2] Sec 7.5 Sequential RC Step-Response to Voltage Divider
- **Source:** 253_Q3 — Quiz 3 Solution (Q2)
- **Textbook Reference:** 7.5 — Sequential Switching ($RC$ Two-Stage Step) (Example 7.12 (pp. 239–240); Problem 7.77 (p. 257), pp. 238–242)
- **Attach Circuit Image:** `EE201_Portal/figures/t253_q3_q2.png`
- **Question:** The switches shown ($V_0 = 100\text{ V}$, $R_1 = 2\text{ k}\Omega$, Switch 1 closing at $t = 0$, capacitor $C = 50\,\mu\text{F}$, Switch 2 closing at $t = 5\text{ s}$, $R_2 = 3\text{ k}\Omega$) had both been open for a long time before $t = 0$. Find $v_c(t)$ for $t \ge 0$.
- **Verified Final Answer:** $0 \le t \le 5\text{ s}:\ 100(1 - e^{-10t})\text{ V}$;\quad $t \ge 5\text{ s}:\ 60 + 40e^{-(t - 5)/0.06}\text{ V}$

#### [T241_M2_P5] Sec 7.5 Three-Position Sequential RC Switch + Official Errata Alert
- **Source:** 241 — Official Major 2 Written (P5)
- **Textbook Reference:** 7.5 — Three-Position Switch Sequential $RC$ Response (Example 7.12 (pp. 239–240); Problem 7.80 (p. 258), pp. 238–242)
- **Attach Circuit Image:** `EE201_Portal/figures/t241_m2_p5.png`
- **Question:** In the circuit shown ($24\text{ V} + 12\,\Omega$ + $8\,\Omega$ at terminal $c$; $20\text{ V}$ [$-$ top, $+$ bottom] $+ 2\,\Omega$ at $b$; $3\text{ A}\uparrow \parallel 8\,\Omega$ at $a$; $8\,\Omega \parallel 2\text{ F}$ on the right), the switch has been at position $a$ for a long time, moves to $b$ at $t = 0$, and moves to $c$ at $t = 4\text{ s}$. Find $v_c(t)$ for $t \ge 0$.
- **Verified Final Answer:** $0 \le t \le 4\text{ s}:\ -16 + 28e^{-t/3.2}\text{ V}$;\quad $t \ge 4\text{ s}:\ 6 - 13.98e^{-(t - 4)/6}\text{ V}$

#### [M2_173_P2_W] Sec 7.5 Sequential RC Energy Dissipation Across Two Intervals
- **Source:** 173 — Official Major 2 Written (P2)
- **Textbook Reference:** 7.5 — Energy Distribution in Sequential $RC$ Discharge (Example 7.11(c–e) (pp. 238–239); Problem 7.79 (p. 258), pp. 238–242)
- **Attach Circuit Image:** `EE201_Portal/figures/m2_173_w2.png`
- **Question:** In the circuit shown ($20\text{ mA}\uparrow$, $20\text{ k}\Omega$, Switch 1 opening at $t = 0$, $30\text{ k}\Omega$, $50\text{ k}\Omega$, $2\,\mu\text{F}$ with $v_c(t)$, Switch 2 closing at $t = 50\text{ ms}$, $200\text{ k}\Omega$), switch 1 has been closed and switch 2 open for a long time. Switch 1 opens at $t = 0$, and switch 2 closes at $t = 50\text{ ms}$. Find $v_c(t)$ for $t \ge 0$, the initial energy $w_0$, and the percentage of $w_0$ dissipated in the $50\text{ k}\Omega$ and $200\text{ k}\Omega$ resistors.
- **Verified Final Answer:** $0 \le t \le 50\text{ ms}:\ 200e^{-10t}\text{ V}$;\quad $t \ge 50\text{ ms}:\ 121.31e^{-12.5(t-0.05)}\text{ V}$;\quad $w_{50\text{k}} = 37.057\text{ mJ}\ (92.64\%)$,\ $w_{200\text{k}} = 2.943\text{ mJ}\ (7.36\%)$

#### [TB_EX7_12] Sec 7.5 Two-Time Threshold Solving in Sequential RC Circuit
- **Source:** TB — Textbook Worked Example (Ex 7.12)
- **Textbook Reference:** 7.5 — Sequential Step-Then-Natural $RC$ Response (Example 7.12 (pp. 239–240); Problem 7.77 (p. 257), pp. 239–240)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_ex7_12.png`
- **Question:** Textbook Example 7.12 (Fig. 7.35): The uncharged $0.1\,\mu\text{F}$ capacitor is initially at terminal $a$ (open). At $t = 0$, the switch moves to $b$ ($400\text{ V} + 100\text{ k}\Omega$) for $15\text{ ms}$, and at $t = 15\text{ ms}$ it moves to $c$ ($50\text{ k}\Omega$ discharge) indefinitely. Find $v(t)$ for $t \ge 0$, and find both instants when $v(t) = 200\text{ V}$.
- **Verified Final Answer:** $0 \le t \le 15\text{ ms}:\ 400(1 - e^{-100t})\text{ V}$;\quad $t \ge 15\text{ ms}:\ 310.75e^{-200(t - 0.015)}\text{ V}$;\quad $v = 200\text{ V}$ at $t_1 = 6.93\text{ ms}$ and $t_2 = 17.20\text{ ms}$

#### [TB_P7_72] Sec 7.5 Three-Interval Sequential Switching (Switch Closes Then Re-Opens)
- **Source:** TB — Textbook End-of-Chapter Problem (P7.72)
- **Textbook Reference:** 7.5 — Three-Interval Sequential Natural Decay (Example 7.11 (pp. 238–239); Problem 7.72 (p. 257), pp. 238–239, 257)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p7_72.png`
- **Question:** Textbook Problem 7.72 (Fig. P7.72): For $t < 0$, switch 1 ($15\text{ A}\uparrow \parallel 10\,\Omega$, $5\,\Omega$, $50\text{ mH}$ with $+v_o-$, switch 2 in series with $20\,\Omega$) is at position $a$ and switch 2 is open for a long time. At $t = 0$, switch 1 moves to $b$. At $t = 10\text{ ms}$, switch 2 closes, remains closed for $10\text{ ms}$, and then opens. Find $v_o$ at $t = 25\text{ ms}$.
- **Verified Final Answer:** $v_o(25\text{ ms}) = -5.01\text{ V}$ ($i_L(25\text{ ms}) = 1.003\text{ A}$)

#### [TB_P7_75] Sec 7.5 Pre- and Post-Switching Inductor Voltage Discontinuity ($v(1^-)$ vs $v(1^+)$)
- **Source:** TB — Textbook End-of-Chapter Problem (P7.75)
- **Textbook Reference:** 7.5 — Voltage Discontinuity at Sequential Switch Instant (Example 7.11 (pp. 238–239); Problem 7.75 (p. 257), p. 257)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p7_75.png`
- **Question:** Textbook Problem 7.75 (Fig. P7.75): The switch ($20\text{ A}\uparrow \parallel 40\,\Omega$ at $a$; $120\,\Omega$ at $b$; open at $c$; right side $60\,\Omega \parallel [40\,\Omega + 80\text{ mH}\text{ with }i\rightarrow,\ +v-]$) has been at $a$ for a long time, moves to $b$ at $t = 0$ for $1\text{ ms}$, and moves to $c$ indefinitely. Find: (a) $i(0^+)$; (b) $i(200\,\mu\text{s})$; (c) $v(1^-\text{ ms})$; (d) $v(1^+\text{ ms})$; (e) $i(6\text{ ms})$.
- **Verified Final Answer:** (a) $7.5\text{ A}$;\quad (b) $6.14\text{ A}$;\quad (c) $-220.7\text{ V}$;\quad (d) $-275.9\text{ V}$;\quad (e) $5.33\text{ mA}$

#### [TB_P7_76] Sec 7.5 Sequential Bridge RC Switch Current ($i_{\text{sw}}$)
- **Source:** TB — Textbook End-of-Chapter Problem (P7.76)
- **Textbook Reference:** 7.5 — Sequential Bridge Switching ($RC$) (Example 7.12 (pp. 239–240); Problem 7.76 (p. 257), p. 257 (SM p. 349))
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p7_76.png`
- **Question:** Textbook Problem 7.76 (Fig. P7.76): The $\frac{10}{3}\text{ nF}$ capacitor is initially charged to $300\text{ V}$ ($+$ on top). Switch 1 closes at $t = 0$, connecting the capacitor to a 4-resistor bridge ($30\text{ k}\Omega$ top-left, $120\text{ k}\Omega$ bottom-left, $60\text{ k}\Omega$ top-right, $40\text{ k}\Omega$ bottom-right), and switch 2 closes across the bridge crossbar $200\,\mu\text{s}$ later. Find the magnitude and direction of the current in switch 2 at $t = 300\,\mu\text{s}$ ($100\,\mu\text{s}$ after switch 2 closes).
- **Verified Final Answer:** $i_{\text{sw2}}(300\,\mu\text{s}) = 0.505\text{ mA}$ from left to right

#### [TB_P7_77] Sec 7.5 Sequential RC Step + Parallel Current Source
- **Source:** TB — Textbook End-of-Chapter Problem (P7.77)
- **Textbook Reference:** 7.5 — Sequential Step Response of $RC$ Circuit (Example 7.12 (pp. 239–240); Problem 7.77 (p. 257), p. 257)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p7_77.png`
- **Question:** Textbook Problem 7.77 (Fig. P7.77): There is no energy stored in the $8\,\mu\text{F}$ capacitor ($+v_o-$) when switch 1 ($20\text{ V}$ [$-$ top, $+$ bottom] $+ 500\,\Omega$) closes at $t = 0$. Switch 2 ($2\text{ k}\Omega \parallel 25\text{ mA}\uparrow$) closes $2.5\text{ ms}$ later. Find $v_o(t)$ for $t \ge 0$.
- **Verified Final Answer:** $0 \le t \le 2.5\text{ ms}:\ -20(1 - e^{-250t})\text{ V}$;\quad $t \ge 2.5\text{ ms}:\ -6 - 3.30e^{-312.5(t - 0.0025)}\text{ V}$

#### [TB_P7_78] Sec 7.5 Reclosing-Switch Sequential RC + Voltage-Divided Output $v_o$
- **Source:** TB — Textbook End-of-Chapter Problem (P7.78)
- **Textbook Reference:** 7.5 — Three-Interval Sequential $RC$ Decay + Output Ratio (Example 7.12 (pp. 239–240); Problem 7.78 (p. 258), p. 258)
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p7_78.png`
- **Question:** Textbook Problem 7.78 (Fig. P7.78): Switch 1 ($10\text{ V} + 5\text{ k}\Omega$ at $a$; $10\text{ k}\Omega$ with $+v_o-$ at $b$; feeding $5\text{ k}\Omega + 25\text{ nF}$ + switch 2 in parallel with $30\text{ k}\Omega$) has been at $a$ and switch 2 closed for a long time. At $t = 0$, switch 1 moves to $b$. Two hundred microseconds later, switch 2 opens, remains open for $600\,\mu\text{s}$, and then recloses. Find $v_o$ $1\text{ ms}$ after switch 1 makes contact with terminal $b$.
- **Verified Final Answer:** $v_o(1\text{ ms}) = 203.8\text{ mV}$ ($v_C(1\text{ ms}) = 305.7\text{ mV}$)

#### [TB_P7_80] Sec 7.5 Floating / Open-Circuited Capacitor Intermediate Interval
- **Source:** TB — Textbook End-of-Chapter Problem (P7.80)
- **Textbook Reference:** 7.5 — Ideal Capacitor Holding Constant Voltage While Open (Section 7.5 (pp. 238–242); Problem 7.80 (p. 258), p. 258 (SM p. 350))
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p7_80.png`
- **Question:** Textbook Problem 7.80 (Fig. P7.80): The switch ($5\text{ mA}\downarrow \parallel 1\text{ k}\Omega$, $3.3\text{ k}\Omega$ at $a$; open terminal at $b$; $100\text{ k}\Omega$ at $c$; $100\,\mu\text{F}$ capacitor with $+v_o-$) has been at $a$ for a long time. At $t = 0$, it moves to $b$, remains at $b$ for $5\text{ s}$, and then moves to $c$. Find $v_o(t)$ for $t \ge 0$.
- **Verified Final Answer:** $0 \le t \le 5\text{ s}:\ -5\text{ V}$ (constant);\quad $t \ge 5\text{ s}:\ -5e^{-0.1(t - 5)}\text{ V}$

#### [TB_P7_83] Sec 7.5/7.6 Step & Pulse Waveform Sequential Response (No Mechanical Switches)
- **Source:** TB — Textbook End-of-Chapter Problem (P7.83)
- **Textbook Reference:** 7.5–7.6 — Sequential Switching via Time-Varying Step Pulse (Section 7.5 & Problem 7.83 (p. 258); Problems 7.81–7.84 (pp. 258–259), p. 258 (SM p. 351))
- **Attach Circuit Image:** `EE201_Portal/figures/tb_p7_83.png`
- **Question:** Textbook Problem 7.83 (Fig. P7.83): The uncharged $50\text{ nF}$ capacitor in series with $R = 4\text{ k}\Omega$ is driven by a biphasic voltage pulse $v_s(t)$ equal to $+10\text{ V}$ for $0 < t < 25\,\mu\text{s}$, $-10\text{ V}$ for $25\,\mu\text{s} < t < 50\,\mu\text{s}$, and $0\text{ V}$ for $t \ge 50\,\mu\text{s}$. Derive the numerical expressions for $v_o(t)$ in each of the three intervals.
- **Verified Final Answer:** $0..25\,\mu\text{s}:\ 10(1 - e^{-5000t})$;\quad $25..50\,\mu\text{s}:\ -10 + 11.175e^{-5000(t - 25\mu\text{s})}$;\quad $t \ge 50\,\mu\text{s}:\ -0.1381e^{-5000(t - 50\mu\text{s})}\text{ V}$
