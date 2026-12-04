# EE 201 Final Exam & Major Exam 2 — Zero-to-Ready Complete Study Guide & Hands-On Roadmap

> **Interactive Portal (Passwords: `pass`, `pine`, `full`):** https://0xzhra.github.io/261/EE201/
> **Core 80% + Final Exam Ch. 8–10 Method:** Anchored around the **10 Core Term 261 Homework 3 &amp; Homework 4 Problems** + every remaining 20% exam trap across Sections 4.9–7.5 PLUS all **Final Exam Chapters 8–10 (Sec 8.1–8.4, 9.1–9.11, 10.1–10.6)**, with **zero skipped algebra/circuit steps** and **3 progressive hands-on drill stages** (Warm-Up -> Core -> Challenge Traps).
> After completing every stage in a chapter inside the portal, click **Launch Timed Mini-Quiz** to verify speed under pressure or **Advance to Next Chapter** until all 20 chapters unlock the **Full Final Exam Simulator**.

---

## Chapter 0 — Prerequisite Emergency Toolkit (Read Before Section 4.9)

Start Here if Behind

            
Prerequisite Emergency Toolkit

        

        
### Chapter 0 — The 6 Rules Every EE 201 Major 2 Problem Assumes You Already Know

        
Read this once before touching Section 4.9. Nothing in Ch. 4, 6, or 7 is magic—it all boils down to these 6 tools.

    

    

        

            
- 
                **Ohm's Law & Passive Sign Convention ($v = iR$):**
                Imagine current $i$ is water flowing downhill from a higher pressure ($+$) to a lower pressure ($-$).
                When current $i$ enters the **$+$ terminal** of a resistor $R$, Ohm's Law says $v = +iR$. If $i$ enters the **$-$ terminal**, flip the sign: $v = -iR$.

                *Power rule:* $p = v \cdot i$ (with $i$ entering $+$). If $p > 0$, the element **absorbs** (uses/stores) power; if $p < 0$, it **delivers** (supplies) power.
            
            
- 
                **KCL (Kirchhoff's Current Law — "What Flows In Must Flow Out"):**
                A *node* is ANY continuous copper wire (even if it bends around corners or splits into 3 branches!). Because charge cannot pile up at a dot:
                $$\sum i_{\text{entering node}} = \sum i_{\text{leaving node}} \quad\text{or in Nodal Analysis:}\quad \sum_{k} \frac{v_{\text{node}} - v_{\text{neighbor}}}{R_k} + \sum i_{\text{leaving sources}} = 0.$$
                *Golden check:* Always verify signs by asking: "Is this arrow pointing INTO my node (put $-$) or OUT OF my node (put $+$)?"
            
            
- 
                **KVL (Kirchhoff's Voltage Law — "Around Any Closed Loop, Pressure Changes Sum to Zero"):**
                Pick a starting corner and walk clockwise around one closed path: if you hit $-$ then $+$ (a battery rise), write $-V$; if you hit $+$ then $-$ (a voltage drop), write $+V$. Sum $= 0$.
            
            
- 
                **Series vs. Parallel & Exact Divider Formulas (Zero Guesswork):**
                

                    
- **Series (same current $i$ flows through both, no branch split in between):** $R_{\text{eq}} = R_1 + R_2$. Voltage splits directly by size (**Voltage Divider Rule — VDR**):
                    $$v_{R_1} = V_{\text{total}} \cdot \frac{R_1}{R_1 + R_2}$$
                    
- **Parallel (both ends touch the SAME two nodes, so same voltage $v$ across both):** $R_{\text{eq}} = R_1 \parallel R_2 = \frac{R_1 R_2}{R_1 + R_2}$. Current splits inversely (the **other** resistor goes on top! **Current Divider Rule — CDR**):
                    $$i_{R_1} = I_{\text{total}} \cdot \frac{R_2}{R_1 + R_2}$$
                

            
            
- 
                **Short Circuit ($0\,\Omega$) vs. Open Circuit ($\infty\,\Omega$) — Don't Confuse Them!**
                

                    
- **Short Circuit (plain wire):** Voltage across it is **ALWAYS $0\text{ V}$** ($v = 0$), while current $i$ can be ANY value dictated by the rest of the circuit. *Wait: anything wired in parallel with a short has $0\text{ V}$ across it, so it gets bypassed (zero current)!*
                    
- **Open Circuit (broken wire):** Current through it is **ALWAYS $0\text{ A}$** ($i = 0$), while voltage $v$ across the gap can be anything! *So any resistor in series with an open branch has $v_R = 0 \cdot R = 0\text{ V}$ (zero voltage drop—just read the node voltage right across it!).*
                

            
            
- 
                **Independent Sources (Circles) vs. Dependent Sources (Diamonds):**
                A **circle** ($10\text{ V}$ or $3\text{ A}$) pushes a fixed constant value no matter what. When you "turn off / deactivate" an independent source (for Superposition or $R_{Th}$):
                **Voltage source ($0\text{ V}$) $\to$ replace with a wire (Short); Current source ($0\text{ A}$) $\to$ erase it (Open).**

                A **diamond** ($2 v_x$ or $4 i_a$) is controlled by another voltage/current in the circuit—**NEVER erase or deactivate a diamond dependent source** during Superposition or $R_{Th}$!

---

## Chapter 1/20 — Section 4.9: Source Transformation (`v1`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v1
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 4.9 (pp. 113–115), Example 4.8, Problems 4.59–4.61
- **Prerequisite Toolkit Link:** Uses: Ohm's Law ($V = I R$), Series/Parallel Resistor Reduction, and Source Combination (adding series batteries or parallel current arrows).
- **80/20 Term 261 HW3 & HW4 Audit:** Not a standalone problem in Term 261 HW3/HW4 (remaining 20% speed-up tool that simplifies messy loops before Nodal/Thévenin)

### Zero-to-Ready Intuition
Suppose a circuit looks messy with 3 loops and 4 nodes. Source transformation lets you **swap any real voltage source** ($V_s$ in series with $R$) into a **real current source** ($I_s$ in parallel with the *exact same* $R$)—and vice versa—so neighboring series or parallel resistors can merge like dominoes! Think of swapping between pushing voltage with a series pipe vs. pumping current next to a bypass pipe: outside terminals $a$-$b$ feel the exact same voltage and current.

### Core Formulas & Sign Rules
- $$I_s = \frac{V_s}{R}\quad (\text{current arrow points toward the }+\text{ terminal of }V_s)$$
- $$V_s = I_s R\quad (+\text{ terminal sits where the }I_s\text{ arrow points})$$
- $$\text{Parallel }R_p\text{ across ideal }V_s\text{ or Series }R_s\text{ with ideal }I_s \implies \text{REDUNDANT for rest of circuit!}$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Step-by-Step Zero-Skip Example:** Find $i_o$ in a circuit where a $12\text{ V}$ source ($+$ on top) is in series with $4\,\Omega$, connected at node $A$ to a downward-pointing $3\text{ A}$ branch? No—let's trace a $12\,\Omega$ vertical resistor at node $A$, feeding a $6\,\Omega$ series resistor to a vertical $3\,\Omega$ load carrying $i_o\downarrow$.

**Step 1 (Spot a $V$-source in series with $R$):** Look at $12\text{ V}$ ($+$ top) in series with $4\,\Omega$. That matches the rule! Compute $I_s = \frac{V_s}{R} = \frac{12}{4} = 3\text{ A}$. Because $+$ was on top, draw the $3\text{ A}$ arrow pointing **UP** in parallel with the **same** $4\,\Omega$.

**Step 2 (Merge parallel resistors now touching the same two nodes):** Now $4\,\Omega$ sits side-by-side in parallel with $12\,\Omega$ between node $A$ and ground! Combine them:
$$R_p = \frac{4 \times 12}{4 + 12} = \frac{48}{16} = 3\,\Omega.$$
**Step 3 (Transform back to Voltage so we can add the series $6\,\Omega$):** Convert $3\text{ A}\uparrow \parallel 3\,\Omega$ back into a voltage source: $V_s' = I_s R_p = 3 \times 3 = 9\text{ V}$ ($+$ on top because the arrow pointed UP) in series with $3\,\Omega$.

**Step 4 (Combine series resistors & solve one single loop!):** Now $3\,\Omega$ (new source resistor) + $6\,\Omega$ (wire to load) + $3\,\Omega$ (load) all form ONE simple loop ($R_{\text{total}} = 3 + 6 + 3 = 12\,\Omega$). By Ohm's Law:
$$i_o = \frac{9\text{ V}}{12\,\Omega} = \mathbf{0.75\text{ A}}.$$

### Step-by-Step Solution Blueprint
1. **Step 1 — Check Target & Controlling Variable Safety:** Look at what the question asks for ($v_x, i_o$) AND whether there is a diamond dependent source controlled by $v_x$ or $i_x$. NEVER absorb or transform away the resistor holding $v_x$, $i_x$, or your target variable!
2. **Step 2 — Convert Outer Ends Inward:** Find a circle/diamond voltage source directly in **series** with one resistor $R$, OR a current source directly in **parallel** with one resistor $R$. Flip it using $V = I R$, keeping $R$ unchanged.
3. **Step 3 — Watch Arrow / $+$ Polarity Like a Hawk:** If $+$ of a voltage source is on top (or right), the transformed current arrow points UP (or right). If a battery is flipped upside down ($+$ on bottom), your current arrow MUST point DOWN!
4. **Step 4 — Merge Adjacent Elements:** Parallel current sources add/subtract (same direction adds, opposite subtracts) and parallel resistors shrink with $\frac{R_1 R_2}{R_1+R_2}$; series voltage sources add/subtract and series resistors add $R_1+R_2$. Repeat until 1 loop remains!

### Common Exam Traps & Sign Killers
- **Redundant Resistor Shortcut (Exam Favorite!):** Any resistor wired directly in *parallel* across an ideal voltage source $V_s$ does NOT change node voltages anywhere else (because $V_s$ locks that node at $V_s$ volts!). Similarly, any resistor in *series* with an ideal current source $I_s$ does NOT change current entering the node ($I_s$ forces $I_s$ through!). Drop them when solving external nodes!
- **Dependent Source Rule:** You CAN transform a dependent source ($k v_x$ in series with $R$ $\leftrightarrow$ $\frac{k v_x}{R}$ in parallel with $R$), AS LONG AS $v_x$ itself sits somewhere else untouched!

### Linked Hands-On Practice Stages (7 Interactive Questions in Portal `?view=v1`)

**Stage 1: Foundation Warm-Up (2 Qs):**
- `T252_Q8` (252 · MCQ) `[HW-Gap: Sec 4.9 Source Transformation Ladder Reduction (Not standalone in T261 HW3/HW4)]`
- `M2_201_Q7` (201 · MCQ) `[HW-Gap: Sec 4.9 Source Transformation Ladder Reduction (Not standalone in T261 HW3/HW4)]`

**Stage 2: Core Major 2 Exam Drills (3 Qs):**
- `T253_E1_P2a` (253 · WRITTEN) `[HW-Gap: Sec 4.9 Multi-Stage Bidirectional Source Transformation (Not standalone in T261 HW3/HW4)]`
- `T232_M2_P1` (232 · WRITTEN) `[HW-Gap: Sec 4.9 Source Transformation Cancel Trap (Not standalone in T261 HW3/HW4)]`
- `T241_M2_P1` (241 · WRITTEN) `[HW-Gap: Sec 4.9 Successive Source Transformation & Cancellation (Not standalone in T261 HW3/HW4)]`

**Stage 3: Missing-from-HW & Traps Challenge (2 Qs):**
- `M2_212_Q7` (212 · MCQ) `[HW-Gap: Sec 4.9 Redundant Series R with Current Source & Dependent Node (Not standalone in T261 HW3/HW4)]`
- `M2_221_W2_EX_NOTE` (TB · WRITTEN) `[HW-Gap: Sec 4.9 Source Transformation Power Developed (Not standalone in T261 HW3/HW4)]`

---

## Chapter 2/20 — Section 4.10–4.11: Thévenin & Norton Equivalents (`v2`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v2
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 4.10–4.11 (pp. 116–122), Examples 4.10 & 4.11
- **Prerequisite Toolkit Link:** Uses: Open-Circuit ($i=0$), Short-Circuit ($v=0$), Nodal Analysis (supernodes for floating batteries), or Mesh Analysis + Dependent-Source Test Source ($V_T / I_T$).
- **80/20 Term 261 HW3 & HW4 Audit:** Core 80% Blueprint = Term 261 HW3 P1 ($V_{oc}/i_{sc}$ with $2i_X$) + HW4 P2/P4 (test-source $I_T$ with dependent sources)! Remaining 20% Gap: Two-load modeling, $V_{Th}=0$ pure-dependent loops & floating $b$-$c$ ports.

### Zero-to-Ready Intuition
Suppose a huge, complicated circuit feeds two terminals $a$ and $b$. Thévenin's Theorem proves that **NO MATTER how big that linear circuit is**, as long as you only care about what connects to terminals $a$-$b$, you can replace the entire circuit with **ONE single battery $V_{Th}$ in series with ONE single resistor $R_{Th}$**! Norton's Theorem is just its Source Transformation twin: **ONE current source $I_N = V_{Th}/R_{Th}$ in parallel with the exact same resistor $R_{Th}$**.

### Core Formulas & Sign Rules
- $$V_{Th} = V_{oc} = V_a - V_b \quad(\text{terminals }a\text{-}b\text{ completely open})$$
- $$I_N = I_{sc} = \frac{V_{Th}}{R_{Th}} \quad(\text{short-circuit wire placed from }a\text{ down to }b)$$
- $$R_{Th} = \frac{V_T}{I_T} \quad(\text{turn OFF independent sources ONLY; inject }V_T\text{ or }I_T\text{ at }a\text{-}b)$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Core Walkthrough (Term 261 HW3 Problem 1 — Dependent Source $V_{oc}/i_{sc}$!):**

See `t261_hw3_p1.png`: $40\text{ V}$ in series with $4\,\Omega$ feeds Node $A$; a $4\,\Omega$ bridges $A \to 2$; Node $2$ connects $4\text{ A}\uparrow$, $8\,\Omega$ ($i_X\downarrow$), and a right $4\,\Omega$ to load $R_X$. Dependent source $2i_X\leftarrow$ pulls out of Node $2$ into Node $A$. Notice $i_X = \frac{v_2}{8}$, so $2i_X = \frac{v_2}{4}$ stays ACTIVE in EVERY step!

**Step 1 — Open-Circuit Voltage $V_{Th} = v_2$ (Remove $R_X$!):**

With $R_X$ removed, zero current flows through the right $4\,\Omega$, so there is NO drop across it and $V_{Th} = v_2$.

• KCL at Node $A$ (leaving): $\frac{v_A - 40}{4} + \frac{v_A - v_2}{4} - 2i_X = 0$. Substitute $2i_X = \frac{v_2}{4}$ and multiply by $4$:
$$(v_A - 40) + (v_A - v_2) - v_2 = 0 \implies 2v_A - 2v_2 = 40 \implies \mathbf{v_A - v_2 = 20}\quad (1)$$
• KCL at Node $2$ (leaving): $\frac{v_2 - v_A}{4} - 4 + \frac{v_2}{8} + 2i_X = 0$. Substitute $2i_X = \frac{v_2}{4}$ and multiply by $8$:
$$2(v_2 - v_A) - 32 + v_2 + 2v_2 = 0 \implies \mathbf{5v_2 - 2v_A = 32}\quad (2)$$
Plug $v_A = v_2 + 20$ into $(2)$: $5v_2 - 2(v_2 + 20) = 32 \implies 3v_2 = 72 \implies \mathbf{V_{Th} = v_2 = 24\text{ V}}$ ($v_A = 44\text{ V}$)!

**Step 2 — Short-Circuit Current $i_{sc}$ (Place wire across load!):**

Node $A$ is unchanged ($v_A = v_2 + 20$), while Node $2$ loses one extra current $\frac{v_2}{4}$ into the short:
$$5v_2 - 2v_A + 2v_2 = 32 \implies 7v_2 - 2(v_2 + 20) = 32 \implies 5v_2 = 72 \implies v_2 = 14.4\text{ V}.$$
Thus $i_{sc} = \frac{14.4}{4} = \mathbf{3.6\text{ A}}$, and $\mathbf{R_{Th} = \frac{V_{Th}}{i_{sc}} = \frac{24}{3.6} = \frac{20}{3} \approx 6.67\,\Omega}$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Pick the Right Method (3 Cases):**
(A) **Only independent circles**: Zero all independent sources ($V\to$ Short, $I\to$ Open) and shrink resistors series/parallel for $R_{Th}$; solve original circuit open-circuited for $V_{Th}$.
(B) **Mixed independent + diamond dependent sources**: Find TWO of $\{V_{oc},\, I_{sc},\, R_{Th}=V_T/I_T\}$. Computing $V_{oc}$ and then zeroing independent sources with $V_T = 1\text{ V}$ (or $I_T = 1\text{ A}$) is almost always cleanest!
(C) **ONLY diamond dependent sources (no circles!)**: Automatically $V_{Th} = 0\text{ V}$ and $I_N = 0\text{ A}$! Only $R_{Th} = V_T / I_T$ remains.
2. **Step 2 — Always Compute $V_{oc} = V_a - V_b$ Carefully:** Even if terminal $b$ is NOT the bottom ground rail (like floating $b$-$c$ in M2 222 Q4!), compute node voltage $V_a$ and node voltage $V_b$ separately, then subtract $V_a - V_b$!
3. **Step 3 — Watch Two-Load Lab Measurement Questions (HW Gap!):** If you are given TWO load tests $(R_{L1}, I_{L1})$ and $(R_{L2}, I_{L2})$, use $V_{Th} = I_L (R_{Th} + R_L)$ for BOTH tests and solve the 2-equation system for $V_{Th}$ and $R_{Th}$!

### Common Exam Traps & Sign Killers
- **NEVER Turn Off Dependent Sources:** Only circle sources go to zero when finding $R_{Th}$! A diamond source stays alive and reacts to your test voltage $V_T$ or test current $I_T$.
- **$I_{sc}$ Failure Case ($V_{Th}=0$):** If $V_{Th} = 0\text{ V}$, then $I_{sc} = 0\text{ A}$ too, so $V_{oc}/I_{sc} = 0/0$ is useless! Always switch to Test Source ($V_T = 1\text{ V}$ or $I_T = 1\text{ A}$) when $V_{Th} = 0$ (e.g., Ex 4.11 & M2 221 Q2!).

### Linked Hands-On Practice Stages (14 Interactive Questions in Portal `?view=v2`)

**Stage 1: Foundation Warm-Up (4 Qs):**
- `TB_EX4_10` (TB · WRITTEN)
- `T252_Q6` (252 · MCQ)
- `T232_Q3` (232 · MCQ)
- `M2_222_Q5` (222 · MCQ)

**Stage 2: Core Major 2 Exam Drills (5 Qs):**
- `T253_E1_P2b` (253 · WRITTEN)
- `T232_Q1` (232 · MCQ)
- `T232_Q2` (232 · MCQ)
- `M2_173_P5` (173 · MCQ)
- `TB_EX4_11` (TB · WRITTEN)

**Stage 3: Missing-from-HW & Traps Challenge (5 Qs):**
- `M2_221_Q6` (221 · MCQ) `[HW-Gap: Black-Box Experimental Norton/Thévenin from Two Loads (Not in HW3/HW4)]`
- `M2_201_Q8` (201 · MCQ) `[HW-Gap: Practical Two-Load Thévenin Modeling (Not in HW3/HW4)]`
- `M2_222_Q4` (222 · MCQ) `[HW-Gap: Sec 4.11 Norton Current Across Arbitrary Floating Port b-c (Not in T261 HW3/HW4)]`
- `M2_221_Q2` (221 · MCQ) `[HW-Gap: Sec 4.10 Source-Free Pure-Dependent Network R_Th (V_Th = 0, Not in T261 HW3/HW4)]`
- `M2_212_W1` (212 · WRITTEN)

---

## Chapter 3/20 — Section 4.12: Maximum Power Transfer (Written Slot 2) (`v3`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v3
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 4.12 (pp. 123–125), Example 4.12, Problems 4.78–4.85
- **Prerequisite Toolkit Link:** Uses: Sec 4.10–4.11 Thévenin Equivalent ($V_{Th}, R_{Th}$), Voltage Divider $v_L = V_{Th}\frac{R_L}{R_{Th}+R_L}$, and Power $P = I^2 R = V^2 / R$.
- **80/20 Term 261 HW3 & HW4 Audit:** Core 80% Blueprint = Term 261 HW3 P1 (V_Th=24 V, R_Th=20/3 Ohm, v_X/p_X table, R_X=R_Th, P_max=21.6 W)! Remaining 20% Gap: Source efficiency eta at P_max trap (M2 201 Q9) & bounded R_L.

### Zero-to-Ready Intuition
Imagine connecting a speaker or heater load resistor $R_L$ to a circuit whose Thévenin equivalent is $(V_{Th}, R_{Th})$. If you pick $R_L = 0$ (short), huge current flows but $v_L = 0$, so $P_L = v_L i_L = \mathbf{0\text{ W}}$. If you pick $R_L = \infty$ (open), full voltage appears across $R_L$ but $i_L = 0$, so $P_L = \mathbf{0\text{ W}}$! Calculus ($dP_L/dR_L = 0$) proves the exact sweet spot sits right in the middle: **match the load to the source's Thévenin resistance: $R_L = R_{Th}$**!

### Core Formulas & Sign Rules
- $$R_L = R_{Th} \quad\text{(Condition for Maximum Power into variable }R_L\text{)}$$
- $$P_{\max} = \frac{V_{Th}^2}{4 R_{Th}} = \frac{I_N^2 R_{Th}}{4}$$
- $$\eta = \frac{P_L}{P_{\text{delivered by actual source(s)}}} \times 100\% \quad\text{(Always compute in the ORIGINAL circuit!)}$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Derivation & Efficiency Trap Check:**

In the Thévenin circuit ($V_{Th}$ in series with $R_{Th}$ and $R_L$):

1. Total resistance $= R_{Th} + R_L \implies$ load current $i_L = \frac{V_{Th}}{R_{Th} + R_L}$.

2. Plug into $P_L = i_L^2 R_L = \frac{V_{Th}^2 R_L}{(R_{Th} + R_L)^2}$.

3. When $R_L = R_{Th}$: denominator becomes $(2 R_{Th})^2 = 4 R_{Th}^2$, so:
$$P_{\max} = \frac{V_{Th}^2 R_{Th}}{4 R_{Th}^2} = \mathbf{\frac{V_{Th}^2}{4 R_{Th}}}.$$
**Now check the Efficiency Trap (like M2 201 Q9!):** Suppose the ORIGINAL circuit before Thévenin was $360\text{ V}$ in series with $50\,\Omega$, feeding a $50\,\Omega$ shunt resistor in parallel with variable load $R$!

• Removing $R$: $V_{Th} = 360\cdot\frac{50}{50+50} = 180\text{ V}$, and $R_{Th} = 50\parallel 50 = 25\,\Omega \implies$ pick $R = \mathbf{25\,\Omega}$, giving $P_{\max} = \frac{180^2}{4(25)} = 324\text{ W}$.

• *Wait—is efficiency $50\%$?!* **NO!!** Go back to the ORIGINAL $360\text{ V}$ battery with $R = 25\,\Omega$ attached! Total load seen by $360\text{ V}$ is $50 + (50\parallel 25) = 50 + \frac{50}{3} = \frac{200}{3}\,\Omega$. Total current leaving $360\text{ V}$ is $I_{\text{src}} = \frac{360}{200/3} = 5.4\text{ A}$, so $P_{\text{src}} = 360 \times 5.4 = 1944\text{ W}$!! Therefore true efficiency is $\eta = \frac{324}{1944} = \mathbf{16.7\%}$ (NOT $50\%$)!

### Step-by-Step Solution Blueprint
1. **Step 1 — Disconnect $R_L$:** Erase the variable load $R_L$ cleanly, marking terminals $a$ and $b$ where it used to sit.
2. **Step 2 — Find $V_{Th}$ and $R_{Th}$ (Written Slot 2 Bread & Butter!):** Solve open-circuit voltage $V_{Th}$ (by Nodal, Mesh, or Superposition) and find $R_{Th}$ (series/parallel if no dependent sources; test source $1\text{ V}$/$1\text{ A}$ if dependent sources exist).
3. **Step 3 — Match & Plug:** State $R_L = R_{Th}$ explicitly, then plug into $P_{\max} = \frac{V_{Th}^2}{4 R_{Th}}$. Check units ($\text{k}\Omega$ makes $\text{V}^2/\text{k}\Omega = \text{mW}$!).
4. **Step 4 — Bounded $R_L$ or Efficiency Question Check:** If $R_L$ is restricted (e.g. $5 \le R_L \le 10\,\Omega$) and $R_{Th} = 2\,\Omega$, pick the closest allowed value ($5\,\Omega$) and compute $P_L = R_L\left(\frac{V_{Th}}{R_{Th}+R_L}\right)^2$.

### Common Exam Traps & Sign Killers
- **Thévenin Preserves $P_L$, NOT $P_{\text{source}}$:** Never assume $\eta = 50\%$ unless there are NO internal parallel/bleed resistors in the original circuit!
- **Negative $R_{Th}$ Check:** You cannot match a physical positive resistor $R_L > 0$ to a negative $R_{Th} < 0$; make sure no sign error flipped your test-source ratio.

### Linked Hands-On Practice Stages (14 Interactive Questions in Portal `?view=v3`)

**Stage 1: Foundation Warm-Up (4 Qs):**
- `T261_HW3_P1` (261_HW3 · WRITTEN)
- `T252_Q3` (252 · MCQ)
- `T252_Q9` (252 · MCQ)
- `TB_EX4_12` (TB · WRITTEN)

**Stage 2: Core Major 2 Exam Drills (5 Qs):**
- `T233_MT_MCQ8` (233_MT · MCQ)
- `M2_222_Q3` (222 · MCQ)
- `T251_Q3` (251_Q3 · WRITTEN)
- `M2_222_Q1` (222 · MCQ)
- `T241_M2_P4` (241 · WRITTEN)

**Stage 3: Missing-from-HW & Traps Challenge (5 Qs):**
- `M2_201_Q9` (201 · MCQ) `[HW-Gap: Power Transfer Efficiency at Pmax (Not in HW3/HW4)]`
- `M2_173_P6` (173 · MCQ)
- `M2_221_Q10` (221 · MCQ)
- `T231_M2_Q11` (231 · WRITTEN)
- `M2_221_W1` (221 · WRITTEN)

---

## Chapter 4/20 — Section 4.13: Superposition Theorem (Written Slot 1) (`v4`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v4
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 4.13 (pp. 125–128), Example 4.13, Problems 4.86–4.91
- **Prerequisite Toolkit Link:** Uses: Independent source deactivation (V-source $\to$ Short wire, I-source $\to$ Open gap), VDR, CDR, and Keeping Dependent Diamond Sources Active.
- **80/20 Term 261 HW3 & HW4 Audit:** Core 80% Blueprint = Term 261 HW3 P2 (10 V, 6 V, 3 A + active dependent CCCS v_x + Supernode {T, R})! Remaining 20% Gap: Black-box scaling y = k1*a + k2*b (M2 201 Q3) & why power cannot superpose!

### Zero-to-Ready Intuition
When 3 different batteries/current sources push electricity at once, solving everything simultaneously gets messy. Superposition lets you solve **ONE independent source at a time** (turn off the other circles cleanly), find the partial current $i'$ from Source 1, then $i''$ from Source 2, then $i'''$ from Source 3, and **ADD them together at the end**: $i = i' + i'' + i'''$!

### Core Formulas & Sign Rules
- $$v_{\text{total}} = v' + v'' + \dots,\qquad i_{\text{total}} = i' + i'' + \dots$$
- $$\text{Deactivate V-source } \longrightarrow \text{ Short Wire }(0\text{ V}),\qquad \text{Deactivate I-source } \longrightarrow \text{ Open Gap }(0\text{ A})$$
- $$P_{\text{total}} = R\,(i' + i'' + \dots)^2 \neq P' + P'' + \dots\quad (\text{NEVER add partial powers!})$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Core Walkthrough (Term 261 HW3 Problem 2 — With Dependent Source $v_x\uparrow$ & Supernode $\{T,R\}$!):**

See `t261_hw3_p2.png`: Three independent sources ($10\text{ V}$, $6\text{ V}$, $3\text{ A}$) PLUS dependent CCCS $v_x\uparrow$ from center node $M$ to top node $T$, where $v_x = -v_M$ ($+$ at ground, $-$ at $M$). Find $v_x$ and $i_y = \frac{v_T - v_L}{2}$!

**Step 1 (Write general equations ONCE keeping $v_x\uparrow$ active!):**

• At node $M$ (currents leaving): $\frac{v_M - v_L}{2} + \frac{v_M - v_R}{2} + \frac{v_M}{2} + v_x = 0$. Plug $v_x = -v_M$ & multiply by $2$: $\mathbf{v_M = v_L + v_R}\ (\text{I})$.
• At Supernode $\{T, R\}$ ($6\text{ V}$ floats between them): $\frac{v_T - v_L}{2} - v_x + \frac{v_R - v_M}{2} - I_3 = 0 \xrightarrow{v_x = -v_M,\times 2} \mathbf{v_T - v_L + v_M + v_R = 2I_3}\ (\text{II})$.

**Step 2 (Solve 3 Cases — one circle ON at a time, diamond $v_x$ stays ON in ALL 3!):**

• **$10\text{ V}$ alone** ($6\text{ V}\to\text{short } v_T=v_R,\ 3\text{ A}\to\text{open } I_3=0$): $v_M=10+v_R$, $3v_R=0 \implies v_R=v_T=0,\ v_M=10 \implies v_x'=\mathbf{-10\text{ V}},\ i_y'=\mathbf{-5\text{ A}}$.

• **$6\text{ V}$ alone** ($v_L=0, I_3=0, v_T=v_R+6$): $v_M=v_R$, $3v_R=-6 \implies v_R=-2, v_T=4 \implies v_x''=\mathbf{+2\text{ V}},\ i_y''=\mathbf{+2\text{ A}}$.

• **$3\text{ A}$ alone** ($v_L=0, v_T=v_R, I_3=3$): $v_M=v_R$, $3v_R=6 \implies v_R=v_T=2 \implies v_x'''=\mathbf{-2\text{ V}},\ i_y'''=\mathbf{+1\text{ A}}$.

**Step 3 (Sum linearly!):** $v_x = -10 + 2 - 2 = \mathbf{-10\text{ V}}$ and $i_y = -5 + 2 + 1 = \mathbf{-2\text{ A}}$. (Check Power Trap: never add partial powers $p_1 + p_2$ because $P = I^2 R$ is nonlinear!)

### Step-by-Step Solution Blueprint
1. **Step 1 — Count Independent Circle Sources ONLY:** If there are 3 circles and 1 diamond, you do **3 sub-circuits** (the diamond stays inside ALL 3 sub-circuits!).
2. **Step 2 — Draw Each Sub-Circuit Explicitly (For Partial Credit in Slot 1!):** Redraw the circuit clearly with the deactivated V-sources shorted and I-sources erased/open. Watch arrows: keeping track of $+$ vs $-$ direction in each sub-circuit prevents 90% of errors.
3. **Step 3 — Solve Each Sub-Circuit with VDR/CDR/Nodal:** Label your answers with primes ($v_x', v_x'', v_x'''$) and state units consistently (never mix $\text{k}\Omega$ with $\text{A}$ without converting to $\text{mA}$!).
4. **Step 4 — Sum Algebraically (Keep Minus Signs!):** Total response is $v_x = v_x' + v_x'' + v_x'''$. Only square AFTER summing if power is asked.

### Common Exam Traps & Sign Killers
- **Turning Off a Dependent Source:** NEVER replace a diamond ($3 v_x$ or $0.2 i_x$) with a short or open! Recompute $v_x'$ inside Pass 1, $v_x''$ inside Pass 2.
- **Mixing $\text{k}\Omega$ and $\text{A}$ (Term 252 W3 Errata!):** Even the official Term 252 W3 solution slipped $10^3$ when mixing $\text{k}\Omega$ with $2\text{ A}$! Convert every resistor to $\Omega$ (or every current source to $\text{mA}$) before writing KCL!

### Linked Hands-On Practice Stages (13 Interactive Questions in Portal `?view=v4`)

**Stage 1: Foundation Warm-Up (5 Qs):**
- `T261_HW3_P2` (261_HW3 · WRITTEN)
- `T233_MT_MCQ1` (233_MT · MCQ)
- `M2_221_Q5` (221 · MCQ)
- `M2_222_Q6` (222 · MCQ)
- `M2_212_Q8` (212 · MCQ)

**Stage 2: Core Major 2 Exam Drills (4 Qs):**
- `M2_222_Q7` (222 · MCQ)
- `T232_M2_P2` (232 · WRITTEN)
- `T241_M2_P2` (241 · WRITTEN)
- `M2_221_W2` (221 · WRITTEN)

**Stage 3: Missing-from-HW & Traps Challenge (4 Qs):**
- `M2_201_Q3` (201 · MCQ) `[HW-Gap: Black-Box Superposition Scaling Table y = k1*a + k2*b (Not in HW3/HW4)]`
- `T252_W3` (252 · WRITTEN)
- `M2_173_P3_W` (173 · WRITTEN)
- `TB_EX4_13` (TB · WRITTEN)

---

## Chapter 5/20 — Section 6.1: The Inductor (6.1) (`v5`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v5
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 6.1 (pp. 176–180), Examples 6.1–6.2, Problems 6.1–6.10
- **Prerequisite Toolkit Link:** Uses: Slope of a line = Rise/Run ($\Delta i / \Delta t$), Area of Rectangle ($b \cdot h$) & Triangle ($\frac{1}{2} b \cdot h$), and Unit Prefixes ($\text{mH} = 10^{-3}\text{ H}$, $\text{ms} = 10^{-3}\text{ s}$).
- **80/20 Term 261 HW3 & HW4 Audit:** Not standalone in Term 261 HW3/HW4 (remaining 20% topic — master all 9 derivative, area-integral & energy drills below!)

### Zero-to-Ready Intuition
A resistor turns energy into heat immediately. An **inductor** (coil of wire) stores energy in a magnetic field like a heavy spinning flywheel: **you CANNOT change its current $i_L$ instantaneously** (because jumping current in zero time would mean infinite $di/dt$, requiring infinite voltage!). So $i_L(0^+) = i_L(0^-)$ ALWAYS holds across any switch click. Meanwhile, if $i_L$ is steady (flat DC, slope $= 0$), $v_L = L(0) = 0\text{ V}$ — so under DC steady state, an inductor acts like a plain wire (**Short Circuit**)!

### Core Formulas & Sign Rules
- $$v_L(t) = L\frac{di_L}{dt} \quad\text{(Slope of }i_L\text{ graph} \times L\text{)}$$
- $$i_L(t) = \frac{1}{L}\int_{t_0}^{t} v_L(\tau)\,d\tau + i_L(t_0) \quad\text{(Signed area under }v_L\text{ graph}\div L + \text{initial }i_L\text{)}$$
- $$p_L(t) = v_L(t) i_L(t),\qquad w_L(t) = \frac{1}{2}L i_L^2(t) \ge 0$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Example ($v_L \to i_L$ from a Piecewise Graph):**

Given $L = 0.5\text{ H}$, initial current $i_L(0) = 0\text{ A}$, and $v_L(t)$ goes linearly from $(0, 100\text{ V}) \to (1\text{ s}, 0\text{ V})$ and then holds constant $-200\text{ V}$ on $[1\text{ s}, 2\text{ s}]$, then $0\text{ V}$ for $t > 2\text{ s}$. Find $i_L(2.5\text{ s})$!

**Step 1 (Understand the formula):** $i_L(t) = i_L(0) + \frac{1}{L}\int_0^t v_L(\tau)\,d\tau$. Remember: a definite integral is literally just the **geometric area** under the curve!

**Step 2 (Find Area 1 on $[0, 1\text{ s}]$):** It's a triangle with base $1\text{ s}$ and height $100\text{ V}$, so $\text{Area}_1 = \frac{1}{2}(1)(100) = +50\text{ V}\cdot\text{s}$.

**Step 3 (Find Area 2 on $[1\text{ s}, 2\text{ s}]$):** It's a rectangle BELOW the axis: base $1\text{ s}$, height $-200\text{ V}$, so $\text{Area}_2 = (1)(-200) = -200\text{ V}\cdot\text{s}$.

**Step 4 (Find Area 3 on $[2\text{ s}, 2.5\text{ s}]$):** Height is $0\text{ V}$, so $\text{Area}_3 = 0$.

**Step 5 (Divide Total Area by $L$ and add $i_L(0)$):** Total area $= +50 - 200 + 0 = -150\text{ V}\cdot\text{s}$. Dividing by $L = 0.5\text{ H}$ is multiplying by $\frac{1}{0.5} = 2$:
$$i_L(2.5\text{ s}) = 0 + \frac{-150}{0.5} = \mathbf{-300\text{ A}}.$$

### Step-by-Step Solution Blueprint
1. **Given formula $i_L(t)$, find $v_L(t)$:** Take the derivative $\frac{di_L}{dt}$ carefully (use product/chain rule if exponential), multiply by $L$, and plug in $t$.
2. **Given graph of $v_L(t)$, find $i_L(t)$:** Break time into shapes (triangles $\frac{1}{2}bh$, rectangles $bh$, trapezoids $\frac{h_1+h_2}{2}b$), watch negative areas below the axis, divide total area by $L$, and **ALWAYS add $i_L(t_0)$**!
3. **Even if $v_L(t) = 0$ after $t_1$:** Do NOT think $i_L$ drops to $0$! Zero voltage just means zero *change*, so $i_L(t)$ stays flat at $i_L(t_1)$!
4. **Absorbing vs. Delivering Check:** Calculate $p_L = v_L \cdot i_L$. Positive ($>0$) means storing/absorbing; negative ($<0$) means releasing/delivering back into the circuit!

### Common Exam Traps & Sign Killers
- **Forgetting $+i_L(t_0)$:** In T232 Q6, $i(0) = 100\text{ A}$! Finding area$/L = 750\text{ A}$ and forgetting to add $100\text{ A}$ (making $850\text{ A}$) is a classic MCQ distractor!
- **Series KVL Black-Box ($v_o = v_L + v_C$):** Notice T253 M2 P1b puts $L$ and $C$ in series: apply $v_L = L di/dt$ and $v_C = \frac{1}{C}\int_0^t i\,d\tau + v_C(0^+)$, then add them!

### Linked Hands-On Practice Stages (9 Interactive Questions in Portal `?view=v5`)

**Stage 1: Foundation Warm-Up (3 Qs):**
- `T252_Q11` (252 · MCQ) `[HW-Gap: Sec 6.1 Inductor Constant di/dt Voltage (Not in HW3/HW4)]`
- `T252_Q4` (252 · MCQ) `[HW-Gap: Sec 6.1 Inductor v-i Differentiation (Not in HW3/HW4)]`
- `M2_212_Q4` (212 · MCQ) `[HW-Gap: Sec 6.1 Stored Inductor Energy (Not in HW3/HW4)]`

**Stage 2: Core Major 2 Exam Drills (3 Qs):**
- `M2_222_Q11` (222 · MCQ) `[HW-Gap: Sec 6.1 Inductor Integral from Graph (Not in HW3/HW4)]`
- `T232_M2_Q6` (232 · MCQ) `[HW-Gap: Sec 6.1 Inductor Graphical Integral (Not in HW3/HW4)]`
- `M2_201_Q10` (201 · MCQ) `[HW-Gap: Sec 6.1 Inductor Area Integration (Not in HW3/HW4)]`

**Stage 3: Missing-from-HW & Traps Challenge (3 Qs):**
- `M2_173_P8` (173 · MCQ) `[HW-Gap: Sec 6.1 Inductor Power & Series KVL (Not in HW3/HW4)]`
- `T253_M2_P1b` (253 · WRITTEN) `[HW-Gap: Sec 6.1-6.2 Series L-C Terminal Voltage via KVL (Not in HW3/HW4)]`
- `TB_EX6_2` (TB · WRITTEN) `[HW-Gap: Sec 6.1 Inductor Current & Stored Energy (Not in HW3/HW4)]`

---

## Chapter 6/20 — Section 6.2: The Capacitor (6.2) (`v6`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v6
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 6.2 (pp. 180–185), Examples 6.3–6.4, Problems 6.11–6.19
- **Prerequisite Toolkit Link:** Uses: Exact dual of Inductor (swap $v \leftrightarrow i$ and $L \leftrightarrow C$), Slope = $\Delta v / \Delta t$, Trapezoid Area = $\frac{y_1 + y_2}{2}\Delta t$, and Energy $w_C = \frac{1}{2}Cv^2$.
- **80/20 Term 261 HW3 & HW4 Audit:** Core 80% Blueprint = Term 261 HW3 P3 ($C=2\text{ F}$, $v_C(0)=-10\text{ V}$, $i_C=90e^{-3t}$, $v_C, p, w$, zero-energy $t=0.366\text{ s}$, plot)! Remaining 20% Gap: Piecewise graphical area integration & $i_C=C\,dv_C/dt$ slopes.

### Zero-to-Ready Intuition
A **capacitor** (two metal plates separated by an insulator) stores energy in an electric field like a water tank storing water height: **you CANNOT change its voltage $v_C$ instantaneously** ($v_C(0^+) = v_C(0^-)$ ALWAYS!), because jumping voltage in zero time would mean infinite $dv/dt$ and infinite current! Under steady DC ($v_C =$ constant, slope $= 0$), $i_C = C(0) = 0\text{ A}$ — so in DC steady state, a capacitor acts like a broken wire (**Open Circuit**)!

### Core Formulas & Sign Rules
- $$i_C(t) = C\frac{dv_C}{dt} \quad\text{(Slope of }v_C\text{ graph} \times C\text{)}$$
- $$v_C(t) = \frac{1}{C}\int_{t_0}^{t} i_C(\tau)\,d\tau + v_C(t_0) \quad\text{(Signed area under }i_C\text{ graph}\div C + \text{initial }v_C\text{)}$$
- $$p_C(t) = v_C(t) i_C(t),\qquad w_C(t) = \frac{1}{2}C v_C^2(t) \ge 0$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Core Walkthrough (Term 261 HW3 Problem 3 — Voltage, Power, Energy & Zero-Energy Time!):**

Given $C = 2\text{ F}$, initial voltage $v_C(0) = -10\text{ V}$, and $i_C(t) = 90e^{-3t}\text{ A}$ ($t > 0$) entering the $+$ terminal.

**Step 1 — Voltage $v_C(t)$ (DON'T forget $+v_C(0)$!):**

$$v_C(t) = v_C(0) + \frac{1}{C}\int_0^t i_C(x)\,dx = -10 + \frac{1}{2}\int_0^t 90e^{-3x}\,dx = -10 + 45\left[\frac{e^{-3x}}{-3}\right]_0^t = -10 + 15(1 - e^{-3t}) = \mathbf{5 - 15e^{-3t}\text{ V}}.$$
**Step 2 — Power $p(t) = v_C(t) i_C(t)$ & Absorbing vs Delivering:**

$p(t) = (5 - 15e^{-3t})(90e^{-3t}) = \mathbf{450e^{-3t} - 1350e^{-6t}\text{ W}}$. At $t = 0^+$, $p(0^+) = -900\text{ W}$ (delivering energy while $v_C < 0$!).

**Step 3 — Energy $w(t) = \frac{1}{2}Cv_C^2$ & Exact Time When $w = 0$:**

$w(t) = \frac{1}{2}(2)(5 - 15e^{-3t})^2 = \mathbf{25 - 150e^{-3t} + 225e^{-6t}\text{ J}}$ (starts at $w(0) = 100\text{ J}$, hits $0$ when $5 - 15e^{-3t} = 0 \implies e^{-3t} = 1/3 \implies \mathbf{t = \frac{\ln 3}{3} = 0.366\text{ s}}$, then recharges toward $25\text{ J}$!).

### Step-by-Step Solution Blueprint
1. **Piecewise Equation Derivation (Like T232 M2 P3!):** On an interval $[t_k, t_{k+1}]$, write the straight-line formula for $i_C(t) = m t + b$ first, integrate $\frac{1}{C}\int_{t_k}^t (m\tau + b)\,d\tau$, and add the exact endpoint voltage $v_C(t_k)$!
2. **Single-Point Slope Question ($i_C(t_0)$):** Do NOT integrate anything! Look ONLY at the line segment containing $t_0$, compute slope $\frac{v_2 - v_1}{t_2 - t_1}$, and multiply by $C$!
3. **Energy & Power Check:** To find voltage from stored energy $w_C$, use $w = \frac{1}{2}Cv^2 \implies v = \sqrt{2w/C}$ (convert $\text{mJ} = 10^{-3}\text{ J}$ and $\mu\text{F} = 10^{-6}\text{ F}$ first!).

### Common Exam Traps & Sign Killers
- **Non-Zero Trapezoid Base (T252 Q5!):** Look closely at $t = 0$ on $i_C(t)$ graphs—often $i_C(0) \neq 0$, making the first shape a trapezoid rather than a triangle!
- **Radians in $\sin(\omega t)$ Differentiation (T252 Q10!):** Derivative of $50\sin(100t)$ is $50 \times 100 \cos(100t) = 5000\cos(100t)\text{ V/s}$—remember the chain-rule factor $\omega = 100$!

### Linked Hands-On Practice Stages (9 Interactive Questions in Portal `?view=v6`)

**Stage 1: Foundation Warm-Up (3 Qs):**
- `T261_HW3_P3` (261_HW3 · WRITTEN)
- `T252_Q12` (252 · MCQ)
- `T252_Q10` (252 · MCQ) `[HW-Gap: Sec 6.2 Sinusoidal Capacitor Current (Not in HW3/HW4)]`

**Stage 2: Core Major 2 Exam Drills (4 Qs):**
- `T252_Q5` (252 · MCQ) `[HW-Gap: Sec 6.2 Capacitor Graphical Integration (Not in HW3/HW4)]`
- `M2_221_Q3` (221 · MCQ) `[HW-Gap: Sec 6.2 Differentiating Applied Voltage Across Ceq (Not in HW3/HW4)]`
- `M2_212_Q5` (212 · MCQ) `[HW-Gap: Sec 6.2 Parallel R-C Total Absorbed Power (Not in HW3/HW4)]`
- `M2_222_Q12` (222 · MCQ) `[HW-Gap: Sec 6.2 Capacitor Slope Differentiation (Not in HW3/HW4)]`

**Stage 3: Missing-from-HW & Traps Challenge (2 Qs):**
- `M2_201_Q4` (201 · MCQ) `[HW-Gap: Sec 6.2 Instantaneous Capacitor Power p(t)=v(t)i(t) (Not in HW3/HW4)]`
- `T232_M2_P3` (232 · WRITTEN) `[HW-Gap: Sec 6.2 Piecewise Capacitor Derivation v(t) from i(t) Graph (Not in HW3/HW4)]`

---

## Chapter 7/20 — Section 6.3: Series-Parallel L/C & DC Steady State (6.3) (`v7`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v7
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 6.3 (pp. 185–189), Example 6.5, Problems 6.20–6.30
- **Prerequisite Toolkit Link:** Uses: Node Labeling (tracing every connected wire with the same letter before reducing), Resistor Series/Parallel intuition, and DC steady state ($L \to$ short, $C \to$ open).
- **80/20 Term 261 HW3 & HW4 Audit:** DC steady state ($L \to$ short, $C \to$ open) is practiced inside every Term 261 HW4 problem (P1–P4)! Standalone $C_{\text{eq}}/L_{\text{eq}}$ bridges & shorted-arm reductions are the remaining 20%.

### Zero-to-Ready Intuition
**Inductors** behave JUST like resistors ($L_{\text{series}} = L_1 + L_2$, $L_{\text{parallel}} = \frac{L_1 L_2}{L_1 + L_2}$). **Capacitors** are the EXACT OPPOSITE ($C_{\text{parallel}} = C_1 + C_2$ adds up because plates add area; $C_{\text{series}} = \frac{C_1 C_2}{C_1 + C_2}$ shrinks)! And once a DC circuit has sat untouched for a long time, replace EVERY inductor with a solid wire (**Short**) and EVERY capacitor with an empty gap (**Open**) — now it turns into an easy Ch. 2–3 DC resistive problem!

### Core Formulas & Sign Rules
- $$L_{\text{series}} = L_1 + L_2 + \dots, \qquad \frac{1}{L_{\text{parallel}}} = \frac{1}{L_1} + \frac{1}{L_2} + \dots$$
- $$C_{\text{parallel}} = C_1 + C_2 + \dots, \qquad \frac{1}{C_{\text{series}}} = \frac{1}{C_1} + \frac{1}{C_2} + \dots$$
- $$\text{DC Steady State: } L \longrightarrow \text{Short Wire }(v_L = 0),\qquad C \longrightarrow \text{Open Gap }(i_C = 0)$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Node-Labeling Trick (Works on Every Bridge!):**

When a capacitor/inductor diagram looks twisted (like M2 222 Q8 or Q9 or M2 201 Q5):

**Step 1 (Pick colored letters for EVERY distinct wire):** Start at terminal $a$ and trace EVERY wire connected directly to $a$ with zero components in between—label ALL those dots **$A$**! Do the same from $b$ (label **$B$**), then label internal islands **$M$**, **$N$**.

**Step 2 (Delete any shorted element):** If ANY capacitor or inductor has **$A$ on BOTH sides** (or $N_1$ on both sides, like top-left $12\text{ mH}$ in M2 222 Q9!), cross it out—it carries zero voltage/inductance!

**Step 3 (Group elements sharing the SAME pair of letters):** In M2 222 Q8 (`m2_222_q8.png`), two $C$'s touch $(A, M) \implies C+C = 2C$; three $C$'s touch $(M, B) \implies 3C$; and one $C$ touches $(A, B)$ directly! Now series $(2C \text{ and } 3C) = \frac{2\cdot 3}{2+3}C = \frac{6}{5}C$, plus $C$ in parallel across $(A, B) = \frac{6}{5}C + C = \mathbf{\frac{11}{5}C}$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Label Nodes FIRST ($A, B, C, \dots$):** Never guess whether elements are series or parallel by eye—label wires!
2. **Step 2 — Check Balance / Symmetry:** In a 5-element diamond bridge ($C_1, C_2, C_{\text{mid}}, C_3, C_4$), if $C_1/C_2 = C_3/C_4$ (e.g. all equal, $C/C = C/C$), zero voltage drops across the center bridge, so simply erase the middle crossbar!
3. **Step 3 — Pre-Charged $v_{ab}$ in Capacitor Networks (T252 Q2):** After reducing $C_{\text{eq}}$, walk ANY path from $b$ to $a$ summing signed initial capacitor voltages ($+$ to $-$)—just remember capacitors in parallel MUST share the same initial voltage or you track series loops by KVL!
4. **Step 4 — DC Steady-State Energy Questions:** Replace $L \to$ short and $C \to$ open, solve DC node voltages $v_C$ across open capacitor gaps and DC currents $i_L$ through shorted inductor wires, then plug into $\frac{1}{2}Cv_C^2$ or $\frac{1}{2}Li_L^2$!

### Common Exam Traps & Sign Killers
- **Reversing $C$ and $L$ Rules Under Exam Pressure:** Say out loud before calculating: *'Inductors add in SERIES; Capacitors add in PARALLEL.'*
- **Shorted Bridge Arm (M2 222 Q9!):** Look carefully for vertical/diagonal shorting wires bypassing a corner of a diamond!

### Linked Hands-On Practice Stages (15 Interactive Questions in Portal `?view=v7`)

**Stage 1: Foundation Warm-Up (4 Qs):**
- `T253_Q3_Q1` (253_Q3 · WRITTEN) `[HW-Gap: Sec 6.3 Nested Ladder Leq Reduction (Not in HW3/HW4)]`
- `T252_Q7` (252 · MCQ) `[HW-Gap: Sec 6.3 Series-Parallel Inductor Reduction (Not in HW3/HW4)]`
- `M2_221_Q1` (221 · MCQ) `[HW-Gap: Sec 6.3 Inductor Parallel/Series Node Tracing (Not in HW3/HW4)]`
- `M2_221_Q7` (221 · MCQ) `[HW-Gap: Sec 6.3 Capacitor Reduction Ceq (Not in HW3/HW4)]`

**Stage 2: Core Major 2 Exam Drills (6 Qs):**
- `T252_Q1` (252 · MCQ) `[HW-Gap: Sec 6.3 Series-Parallel Ceq Network (Not in HW3/HW4)]`
- `T252_Q2` (252 · MCQ) `[HW-Gap: Sec 6.3 Initial Voltage v_ab in Charged Capacitor Network (Not in HW3/HW4)]`
- `M2_222_Q8` (222 · MCQ) `[HW-Gap: Sec 6.3 Balanced Wheatstone Bridge Ceq (Not in HW3/HW4)]`
- `M2_222_Q10` (222 · MCQ) `[HW-Gap: Sec 6.3 DC Steady-State Energy in Capacitor (Not in HW3/HW4)]`
- `M2_212_Q9` (212 · MCQ) `[HW-Gap: Sec 6.3 DC Steady-State L/C Circuit (Not in HW3/HW4)]`
- `T252_W1` (252 · WRITTEN) `[HW-Gap: Sec 6.3 Multi-L / Multi-C DC Steady-State Network (Not in HW3/HW4)]`

**Stage 3: Missing-from-HW & Traps Challenge (5 Qs):**
- `T253_M2_P1a` (253 · WRITTEN) `[HW-Gap: Sec 6.3 Diamond Bridge Ceq Reduction (Not in HW3/HW4)]`
- `M2_222_Q9` (222 · MCQ) `[HW-Gap: Sec 6.3 Shorted-Branch Inductor Bridge Reduction (Not in HW3/HW4)]`
- `M2_212_Q6` (212 · MCQ) `[HW-Gap: Sec 6.3 Inverse Inductor Lattice Design L12=10mH (Not in HW3/HW4)]`
- `T231_M2_Q3` (231 · MCQ) `[HW-Gap: Sec 6.3 Node-Tracing Ceq Reduction (Not in HW3/HW4)]`
- `M2_173_P9` (173 · MCQ) `[HW-Gap: Sec 6.3 Dual Lab & Cab Reduction (Not in HW3/HW4)]`

---

## Chapter 8/20 — Section 6.4–6.5: Mutual Inductance & Dot Convention (Written Slot 3) (`v8`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v8
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 6.4–6.5 (pp. 189–197), Example 6.6, Problems 6.39–6.52
- **Prerequisite Toolkit Link:** Uses: Mesh KVL, Derivative of exponential/polynomial functions ($t^2, e^{-2t}$), and Right-Hand Grip Rule on physical core windings.
- **80/20 Term 261 HW3 & HW4 Audit:** Core 80% Blueprint = Term 261 HW3 P4 (3-Mesh $M=8\text{ H}$) & HW3 P5 (4-Mesh dual couplings $M_1=8\text{ H}, M_2=7\text{ H}$)! Remaining 20% Gap: Numeric $M=k\sqrt{L_1L_2}$, coupled energy $W$, 3-coil series & parallel $L_{\text{eq}}$.

### Zero-to-Ready Intuition
When two coils sit near each other (or share an iron core), changing current in Coil 1 sends magnetic flux through Coil 2 and creates an extra voltage $M\frac{di_1}{dt}$ in Coil 2! Because windings can wrap clockwise or counterclockwise around the core, engineers put a **Dot ($\bullet$)** on one terminal of each coil to tell you the voltage sign:

**THE ONLY SENTENCE YOU NEED:** *'When reference current $i_1$ ENTERS Coil 1's dotted terminal, the induced voltage on Coil 2 is POSITIVE ($+$) AT Coil 2's dotted terminal!'*

### Core Formulas & Sign Rules
- $$M = k\sqrt{L_1 L_2},\qquad 0 \le k \le 1$$
- $$v_1 = \pm L_1\frac{di_1}{dt} \pm M\frac{di_2}{dt},\qquad v_2 = \pm M\frac{di_1}{dt} \pm L_2\frac{di_2}{dt}$$
- $$w(t) = \frac{1}{2}L_1 i_1^2 + \frac{1}{2}L_2 i_2^2 \pm M i_1 i_2 \ge 0$$
- $$L_{\text{series}} = L_1 + L_2 \pm 2M,\qquad L_{\text{parallel}} = \frac{L_1 L_2 - M^2}{L_1 + L_2 \mp 2M}\quad (\text{aiding uses }-2M\text{ below!})$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Sign Walkthrough (Never Guess $\pm M$ Again!):**

**Scenario A — Terminal Voltages $v_1, v_2$:** Suppose $L_1 = 1\text{ H}$, $L_2 = 3\text{ H}$, $k = 0.8$.

1. **Compute $M$:** $M = k\sqrt{L_1 L_2} = 0.8\sqrt{1 \times 3} = 0.8\sqrt{3} = \mathbf{1.386\text{ H}}$.

2. **Check Self Signs ($L\,di/dt$):** Look at $i_1$ relative to $+v_1$: if $i_1$ enters $+$ of $v_1$, write $+L_1\frac{di_1}{dt}$. (If $i_1$ enters $-$, write $-L_1\frac{di_1}{dt}$.)

3. **Check Mutual Sign ($\pm M\,di_2/dt$ inside $v_1$'s formula):** Look at *two* things: Does $i_2$ ENTER or LEAVE Coil 2's dot? Does $+v_1$ sit AT or OPPOSITE Coil 1's dot? **If BOTH are the SAME (both enter dot, OR both at/away from dot in aiding polarity $\to$ i.e. $i_2$ enters Coil 2's dot AND $+v_1$ is at Coil 1's dot): put $+M$! If ONE is at dot and the OTHER is at undotted: put $-M$!**

**Scenario B — Coupled Energy $w(t)$:** Look ONLY at the two current arrows $i_1, i_2$!

• Both $i_1$ and $i_2$ ENTER their dots (or both LEAVE their dots) $\implies$ $+M i_1 i_2$.

• One ENTERS its dot and the other LEAVES $\implies$ $-M i_1 i_2$.

So $w = \frac{1}{2}L_1 i_1^2 + \frac{1}{2}L_2 i_2^2 \pm M i_1 i_2$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Right-Hand Rule for Physical Coils (Like T232 EE213 Q3!):** Put your right hand over the wire wrapped across the *front* of the iron core with fingers pointing along current. Your thumb points inside the core along magnetic flux $\Phi$. Two terminals are both dotted if entering current at BOTH creates flux in the SAME direction around the core!
2. **Step 2 — 3-Coil Series Formula (T232 EE213 Q1!):** Every pair $(i, j)$ adds $\pm 2 M_{ij}$! Sum $L_1 + L_2 + L_3 \pm 2M_{12} \pm 2M_{23} \pm 2M_{13}$ checking whether traversal enters both dots ($+$) or enters-then-leaves ($-$) for EACH pair!
3. **Step 3 — Experimental Battery Dot Test (TB P6.42):** If opening the primary switch makes $i_1$ *decrease* ($di_1/dt < 0$), trace which secondary terminal becomes negative when the voltmeter kicks downscale to locate the dot!

### Common Exam Traps & Sign Killers
- **Parallel Coupled Denominator Trap (TB P6.41):** When BOTH dots are at the top (aiding), $L_{\text{parallel}} = \frac{L_1 L_2 - M^2}{L_1 + L_2 - 2M}$ (MINUS $2M$ in the denominator, NOT $+2M$, and numerator is $L_1 L_2 - M^2$, NOT $L_1 L_2$!).
- **Max Stored-Energy Cancel Check (T232 EE213 Q4):** At $k = 1$, $M = \sqrt{L_1 L_2}$, so $W = \frac{1}{2}\left(\sqrt{L_1}i_1 \pm \sqrt{L_2}i_2\right)^2 = 0$ hits when $i_2 = \mp \sqrt{L_1/L_2}\,i_1$!

### Linked Hands-On Practice Stages (11 Interactive Questions in Portal `?view=v8`)

**Stage 1: Foundation Warm-Up (3 Qs):**
- `T261_HW3_P4` (261_HW3 · WRITTEN)
- `TB_P6_40` (TB · WRITTEN) `[HW-Gap: Sec 6.4 Series-Aiding & Series-Opposing Leq Formula Derivation (Not in T261 HW3)]`
- `T232_EE213_Q3` (232_213 · MCQ) `[HW-Gap: Sec 6.4 Deriving Dot Markings via Right-Hand Rule (Not in T261 HW3 P4-P5)]`

**Stage 2: Core Major 2 Exam Drills (3 Qs):**
- `T261_HW3_P5` (261_HW3 · WRITTEN)
- `T232_EE213_Q1` (232_213 · MCQ) `[HW-Gap: Sec 6.4-6.5 Three-Coil Series Coupled Leq (Not in T261 HW3 P4-P5 - Written Slot 3!)]`
- `TB_EX6_6` (TB · WRITTEN)

**Stage 3: Missing-from-HW & Traps Challenge (5 Qs):**
- `T253_M2_P3b` (253 · WRITTEN) `[HW-Gap: Sec 6.4-6.5 Numeric Coupled Terminal Voltages v1(t), v2(t) with M=k*sqrt(L1*L2) (Not in T261 HW3)]`
- `T232_EE213_Q4` (232_213 · MCQ) `[HW-Gap: Sec 6.5 Energy in Magnetically Coupled Coils W = 1/2 L1 i1^2 + 1/2 L2 i2^2 +- M i1 i2 (Not in T261 HW3)]`
- `TB_P6_41` (TB · WRITTEN) `[HW-Gap: Sec 6.4 Parallel Coupled Inductors (L1L2 - M^2)/(L1+L2-+2M) (Not in T261 HW3)]`
- `TB_P6_42` (TB · WRITTEN) `[HW-Gap: Sec 6.4 Experimental Dot Determination Using DC Voltmeter Kick (Not in T261 HW3)]`
- `TB_P6_39` (TB · WRITTEN) `[HW-Gap: Sec 6.4 Mutual Coupling with Switched Primary Current (Not in T261 HW3 P4-P5)]`

---

## Chapter 9/20 — Section 7.1: Natural Response of an RL Circuit (7.1) (`v9`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v9
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 7.1 (pp. 213–219), Examples 7.1–7.2, Problems 7.1–7.18
- **Prerequisite Toolkit Link:** Uses: DC Steady State ($L \to$ Short Wire for $t < 0$), $R_{Th}$ looking into inductor port ($t > 0$), and $e^{-t/\tau}$ exponential decay.
- **80/20 Term 261 HW3 & HW4 Audit:** Core 80% Blueprint = Term 261 HW4 P1 ($54\text{ V}, 0.27\text{ H}, i_1=3e^{-100t}, i_2\text{ jump}, 66.7\%$ energy, $t_{1/2}=3.47\text{ ms}$)! Remaining 20% Gap: Inverse R-L from waveforms & delayed $5\tau$ settling.

### Zero-to-Ready Intuition
Suppose a DC battery has charged up an inductor to current $I_0$ for a long time, and at $t = 0$ a switch **disconnects the battery**! Does the current vanish instantly? **NO!** Inductor current refuses to jump ($i_L(0^+) = I_0$). The inductor temporarily acts like a discharging battery, pushing current $I_0$ around the remaining resistors until all magnetic energy $\frac{1}{2}L I_0^2$ burns up as heat: $i_L(t) = I_0 e^{-t/\tau}$!

### Core Formulas & Sign Rules
- $$i_L(t) = I_0\,e^{-t/\tau}\quad (t \ge 0),\qquad \tau = \frac{L}{R_{Th}}$$
- $$v_L(t) = L\frac{di_L}{dt} = -I_0 R_{Th}\,e^{-t/\tau}\quad (t \ge 0^+)$$
- $$w_L(t) = \frac{1}{2}L i_L^2(t) = w_0\,e^{-2t/\tau}\quad (\text{Half-energy }w = 0.5w_0 \implies e^{-2t/\tau}=0.5)$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Example (Matching T261 HW4 P1 Line-by-Line):**

A $54\text{ V}$ battery in series with $6\,\Omega$ feeds two parallel branches: $18\,\Omega$ (with $i_2\downarrow$) and $(9\,\Omega + 0.27\text{ H}\text{ with }i_1\downarrow)$, through a switch that has been closed a long time and opens at $t=0$.

**Step 1 ($t = 0^-$ just BEFORE switch opens — Inductor = Short Wire!):**

Replace $0.27\text{ H}$ with a straight wire! Now $18\,\Omega \parallel 9\,\Omega = \frac{18\times 9}{18+9} = \frac{162}{27} = 6\,\Omega$. In series with $6\,\Omega$, total $R = 6 + 6 = 12\,\Omega$. Battery current $= 54/12 = 4.5\text{ A}$, so node voltage $= 4.5 \times 6 = 27\text{ V}$.

Therefore $i_1(0^-) = \frac{27}{9} = \mathbf{3\text{ A}}$ and $i_2(0^-) = \frac{27}{18} = 1.5\text{ A}$.

**Step 2 ($t = 0^+$ just AFTER switch opens — $i_1$ CANNOT jump!):**

By continuity, $i_1(0^+) = i_1(0^-) = \mathbf{3\text{ A}}$ downward! Because the $54\text{ V}$ source is now disconnected, those $3\text{ A}$ going down through $9\,\Omega$ have ONLY ONE path left: UPWARD backward through $18\,\Omega$! So $i_2(0^+) = \mathbf{-3\text{ A}}$ (it jumped from $+1.5\text{ A}$ to $-3\text{ A}$!).

**Step 3 ($t > 0$ — Find $R_{Th}$ and $\tau$):**

Seen by the inductor, $9\,\Omega$ and $18\,\Omega$ are in series: $R_{\text{eq}} = 9 + 18 = 27\,\Omega$. Time constant $\tau = \frac{L}{R_{\text{eq}}} = \frac{0.27}{27} = 0.01\text{ s} = 10\text{ ms}$, so $\frac{1}{\tau} = 100\text{ s}^{-1}$. Thus $\mathbf{i_1(t) = 3e^{-100t}\text{ A}}$!

**Step 4 (Energy split):** Initial energy $w_0 = \frac{1}{2}(0.27)(3)^2 = 1.215\text{ J}$. Since $9\,\Omega$ and $18\,\Omega$ share the same current in series, power splits by resistance: $18\,\Omega$ gets $\frac{18}{9+18} = \mathbf{66.7\%}$ ($0.81\text{ J}$)!

### Step-by-Step Solution Blueprint
1. **Step 1 — $t < 0$ (DC Steady State):** Replace $L$ with a short wire and solve ONLY for $i_L(0^-)$. Copy directly: $i_L(0^+) = i_L(0^-)$.
2. **Step 2 — $t > 0$ ($R_{Th}$ & $\tau = L/R_{Th}$):** Look at the circuit AFTER the switch moves. Compute $R_{Th}$ across the inductor terminals (keep dependent sources alive via $V_T / I_T$!).
3. **Step 3 — Other Branches ($v_x, i_2$):** At $t = 0^+$, freeze $L$ as a constant current source of value $i_L(0^+)$ and solve KCL/KVL/CDR for $i_2(0^+)$ or $v_x(0^+)$—those decay with the SAME $e^{-t/\tau}$!

### Common Exam Traps & Sign Killers
- **Factor of 2 in Energy Exponent ($e^{-2t/\tau}$)!** Current decays at $e^{-t/\tau}$, so energy $\frac{1}{2}Li^2$ decays TWICE as fast at $e^{-2t/\tau}$. Setting $e^{-t/\tau} = 0.5$ instead of $e^{-2t/\tau} = 0.5$ doubles your time answer!
- **Inverse Extraction from Waveforms (M2 221 Q12 — HW Gap!):** Given $v(t) = V_0 e^{-\alpha t}$ and $i(t) = I_0 e^{-\alpha t}$, immediately read $R = V_0 / I_0$ and $\alpha = R / L \implies L = R / \alpha$!
- **Settling Time Rule ($5\tau$):** A circuit takes $5\tau$ AFTER the switch clicks to settle ($<1\%$): $t_{\text{settle}} = t_{\text{switch}} + 5\tau$ (M2 212 Q2!).

### Linked Hands-On Practice Stages (11 Interactive Questions in Portal `?view=v9`)

**Stage 1: Foundation Warm-Up (4 Qs):**
- `T261_HW4_P1` (261_HW4 · WRITTEN)
- `T231_M2_Q1` (231 · MCQ)
- `M2_173_P2` (173 · MCQ)
- `TB_EX7_1` (TB · WRITTEN)

**Stage 2: Core Major 2 Exam Drills (4 Qs):**
- `T232_M2_Q4` (232 · MCQ)
- `M2_222_Q17` (222 · MCQ)
- `M2_212_Q1` (212 · MCQ)
- `M2_201_Q6` (201 · MCQ)

**Stage 3: Missing-from-HW & Traps Challenge (3 Qs):**
- `M2_221_Q12` (221 · MCQ) `[HW-Gap: Sec 7.1 Inverse R-L Identification from Exponential Waveforms (Not in HW3/HW4)]`
- `M2_212_Q2` (212 · MCQ) `[HW-Gap: Sec 7.1 Five-Tau Settling Time from Delayed t0 = 4ms (Not in HW3/HW4)]`
- `T231_M2_Q8` (231 · MCQ)

---

## Chapter 10/20 — Section 7.2: Natural Response of an RC Circuit (7.2) (`v10`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v10
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 7.2 (pp. 219–224), Examples 7.3–7.4, Problems 7.19–7.32
- **Prerequisite Toolkit Link:** Uses: DC Steady State ($C \to$ Open Gap for $t < 0$), $R_{Th}$ looking into capacitor port ($t > 0$), $\tau = R_{Th} C$, and VDR for output voltages.
- **80/20 Term 261 HW3 & HW4 Audit:** Core 80% Blueprint = Term 261 HW4 P2 ($0.5\,\mu\text{F}$ + dependent $15{,}000\,i_\Delta$ branch $= 20\text{ k}\Omega$, dependent energy split $1:3$, $75\%$ energy decay time)! Remaining 20% Gap: Inverse R-C waveform extraction.

### Zero-to-Ready Intuition
Dual of Section 7.1! A capacitor starts pre-charged to $V_0$ and at $t = 0$ the source disconnects, leaving $C$ connected to a resistive network $R_{Th}$. Voltage $v_C$ CANNOT jump ($v_C(0^+) = V_0$), so $v_C(t)$ drains exponentially toward $0\text{ V}$ with time constant $\tau = R_{Th} C$. Meanwhile, resistor voltages and $i_C$ CAN jump instantaneously at $t = 0^+$!

### Core Formulas & Sign Rules
- $$v_C(t) = V_0\,e^{-t/\tau}\quad (t \ge 0),\qquad \tau = R_{Th} C$$
- $$i_C(t) = C\frac{dv_C}{dt} = -\frac{V_0}{R_{Th}}\,e^{-t/\tau}\quad (t \ge 0^+)$$
- $$w_C(t) = \frac{1}{2}C V_0^2\,e^{-2t/\tau},\qquad w_{\text{diss}}(t) = w_0(1 - e^{-2t/\tau})$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Core Walkthrough (Term 261 HW4 Problem 2 — With Dependent CCVS $15{,}000\,i_\Delta$!):**

See `t261_hw4_p2.png`: $90\text{ V}$ + $2\text{ k}\Omega$ feeds node $a$ through $S_1$; $0.5\,\mu\text{F}$ ($+v-$) sits in the middle; to the right sits a series branch ($5\text{ k}\Omega$ carrying $i_\Delta\downarrow$ + dependent source $+15{,}000\,i_\Delta-$), plus $S_2$ to a $20\text{ k}\Omega$ resistor. Both switches open at $t=0$!

**Step 1 (Spot the dependent branch equivalent resistance FIRST!):**

Since $5\text{ k}\Omega$ and $+15{,}000\,i_\Delta-$ are in series carrying $i_\Delta$: $v_{\text{branch}} = 5000\,i_\Delta + 15000\,i_\Delta = 20{,}000\,i_\Delta \implies R_{\text{branch}} = \mathbf{20\text{ k}\Omega}$!

**Step 2 ($t < 0$ before $S_1, S_2$ open — $C$ is OPEN!):**

Node $a$ sees $20\text{ k}\Omega \parallel 20\text{ k}\Omega = 10\text{ k}\Omega$. By VDR: $v(0^-) = 90 \cdot \frac{10}{2+10} = \mathbf{75\text{ V}}$, and initial stored energy $w(0) = \frac{1}{2}(0.5\times 10^{-6})(75)^2 = \mathbf{1.406\text{ mJ}}$.

**Step 3 ($t > 0$ after $S_1, S_2$ open):**

$C$ sits ONLY across the dependent branch ($R_{\text{eq}} = 20\text{ k}\Omega$), so $\tau = (20\text{ k}\Omega)(0.5\,\mu\text{F}) = \mathbf{10\text{ ms}}$ ($1/\tau = 100\text{ s}^{-1}$). Thus $\mathbf{v(t) = 75e^{-100t}\text{ V}}$ and $i_\Delta(t) = \frac{v}{20\text{ k}} = \mathbf{3.75e^{-100t}\text{ mA}}$.

**Step 4 (Energy split $1:3$ & $75\%$ discharge time):**

Series drops split in ratio $5000 : 15000 = 1 : 3$: $w_{5\text{k}} = \frac{1}{4}(1.406) = 0.352\text{ mJ}$ and $w_{\text{dep}} = \frac{3}{4}(1.406) = 1.055\text{ mJ}$! $75\%$ leaves $\iff 25\%$ stays $\implies e^{-200t} = 0.25 \implies \mathbf{t = \frac{\ln 4}{200} = 6.93\text{ ms}}$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Pre-switching $v_C(0^-)$:** Replace every $C$ with an open gap and read the voltage across its plates (use VDR or Nodal!). Copy $v_C(0^+) = v_C(0^-)$.
2. **Step 2 — Combine $C_{\text{eq}}$ if multiple capacitors sit together:** Remember Sec 6.3 ($C_{\text{parallel}} = C_1 + C_2$, $C_{\text{series}} = \frac{C_1 C_2}{C_1+C_2}$) before computing $\tau = R_{Th} C_{\text{eq}}$!
3. **Step 3 — Dependent Source Test Voltage $V_T = 1\text{ V}$ at $t > 0$:** If the post-switch circuit contains a diamond dependent source, detach $C$, apply $V_T = 1\text{ V}$ across the capacitor's terminals, solve KCL/KVL for test current $I_T$, and plug $R_{Th} = 1 / I_T$ into $\tau = R_{Th} C$!

### Common Exam Traps & Sign Killers
- **Converting $\text{k}\Omega \times \mu\text{F}$ Fast Trick:** $\text{k}\Omega \times \mu\text{F} = (10^3)(10^{-6}) = 10^{-3}\text{ s} = \mathbf{\text{ms}}$! Checking units in your head prevents $1000\times$ exponent mistakes!
- **Inverse Extraction from Waveforms (M2 173 P10 — HW Gap!):** Given $v(t) = V_0 e^{-\alpha t}$ and $i(t) = I_0 e^{-\alpha t}$, immediately read $R = V_0 / I_0$ and $\alpha = \frac{1}{RC} \implies C = \frac{1}{R \alpha}$!

### Linked Hands-On Practice Stages (9 Interactive Questions in Portal `?view=v10`)

**Stage 1: Foundation Warm-Up (4 Qs):**
- `T261_HW4_P2` (261_HW4 · WRITTEN)
- `M2_222_Q13` (222 · MCQ)
- `T232_M2_Q5` (232 · MCQ)
- `M2_212_Q3` (212 · MCQ)

**Stage 2: Core Major 2 Exam Drills (3 Qs):**
- `M2_221_Q11` (221 · MCQ)
- `TB_EX7_3` (TB · WRITTEN)
- `T252_W2` (252 · WRITTEN)

**Stage 3: Missing-from-HW & Traps Challenge (2 Qs):**
- `M2_201_W2` (201 · WRITTEN)
- `M2_173_P10` (173 · MCQ) `[HW-Gap: Sec 7.2 Inverse R-C Identification from Exponential Waveforms (Not in HW3/HW4)]`

---

## Chapter 11/20 — Section 7.3–7.4: Step & General First-Order Response (Written Slot 4) (`v11`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v11
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 7.3–7.4 (pp. 224–238), Examples 7.5–7.10, Problems 7.33–7.71
- **Prerequisite Toolkit Link:** Uses: Sections 7.1–7.2 PLUS $t = 0^+$ Snapshot Rule (freeze $C$ as a fixed battery $v_C(0^+)$, freeze $L$ as a fixed current source $i_L(0^+)$) and DC Steady State as $t \to \infty$.
- **80/20 Term 261 HW3 & HW4 Audit:** Core 80% Blueprint = Term 261 HW4 P3 (RL Step) & HW4 P4 (RC Step with dependent $0.5\,i_\Delta$ Thévenin)! Remaining 20% Gap: Inverse waveform extraction (T253 M2 P2a) & switch-current KCL (M2 222 Q18).

### Zero-to-Ready Intuition
Now a DC battery or current source STAYS connected after $t = 0$! You do NOT need to solve a differential equation on an exam—EVERY single first-order variable $x(t)$ (inductor current, capacitor voltage, OR any resistor voltage/current!) obeys ONE magic universal recipe for $t \ge t_0^+$:
$$x(t) = x(\infty) + \bigl[x(t_0^+) - x(\infty)\bigr]\,e^{-(t - t_0)/\tau}$$
All you ever do is find **3 numbers**: (1) Starting value right after click $x(0^+)$, (2) Final steady-state value $x(\infty)$, and (3) Time constant $\tau$ after $t = 0$!

### Core Formulas & Sign Rules
- $$\boxed{x(t) = x(\infty) + \bigl[x(t_0^+) - x(\infty)\bigr]\,e^{-(t - t_0)/\tau},\qquad t \ge t_0^+}$$
- $$\tau = \frac{L}{R_{Th}}\ \text{($RL$)},\qquad \tau = R_{Th} C\ \text{($RC$)}$$
- $$\text{Always Continuous Across Switch: } v_C(0^+) = v_C(0^-),\qquad i_L(0^+) = i_L(0^-)$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Recipe (Even When Asked for a Resistor Voltage $v_o$ or Current $i_o$!):**

Suppose a switch changes at $t = 0$, and the question asks for a **resistor voltage $v_o(t)$** (NOT $v_C$ or $i_L$!) for $t \ge 0^+$. Follow these 4 exact snapshots:

**Snapshot 1 ($t = 0^-$, BEFORE switch clicks):** Treat $L$ as a Short (or $C$ as an Open) and solve ONLY for the *state variable* $i_L(0^-)$ or $v_C(0^-)$. Then lock it: $i_L(0^+) = i_L(0^-)$ or $v_C(0^+) = v_C(0^-)$. *(Do NOT solve $v_o(0^-)$ — it doesn't matter because $v_o$ can jump!)*

**Snapshot 2 ($t = 0^+$, 1 microsecond AFTER switch clicks):** Draw the NEW post-switch circuit, replace $C$ with a constant battery of value $v_C(0^+)$ (or replace $L$ with a constant current arrow $i_L(0^+)$), and solve that simple DC circuit to get $\mathbf{v_o(0^+)}$!

**Snapshot 3 ($t \to \infty$, NEW circuit at DC steady state):** In that SAME post-switch circuit, now replace $L \to$ Short (or $C \to$ Open) and solve for $\mathbf{v_o(\infty)}$!

**Snapshot 4 (Find $\tau$ in the NEW post-switch circuit):** Zero all independent circle sources, compute $R_{Th}$ seen by $L$ or $C$, get $\tau = L/R_{Th}$ or $R_{Th}C$, and plug all 3 numbers into $v_o(t) = v_o(\infty) + [v_o(0^+) - v_o(\infty)]e^{-t/\tau}$!

### Step-by-Step Solution Blueprint
1. **Step 1 — State at $t = 0^-$:** Find $v_C(0^-)$ or $i_L(0^-)$. Copy directly to $0^+$.
2. **Step 2 — If asked for $v_C(t)$ or $i_L(t)$ directly:** You already have $x(0^+)$! Skip Snapshot 2 and jump straight to $x(\infty)$ and $\tau$.
3. **Step 3 — If asked for $v_R(t)$, $i_R(t)$, $v_L(t)$, $i_C(t)$, or switch current $i_s(t)$:** You MUST either solve the Snapshot 2 resistive circuit for $x(0^+)$, OR solve $v_C(t)/i_L(t)$ first and then apply $i_C = C\frac{dv_C}{dt}$ / $v_L = L\frac{di_L}{dt}$ / VDR / KCL for $t \ge 0^+$!
4. **Step 4 — Check Your Formula at Two Points!** Plug $t = 0^+$ into your answer: do you get $x(0^+)$? Plug $t = \infty$ ($e^{-\infty} = 0$): do you get $x(\infty)$? This 5-second sanity check catches almost every sign mistake!

### Common Exam Traps & Sign Killers
- **Using $x(0^-)$ for Resistor/Switch Variables:** NEVER set $i_o(0^+) = i_o(0^-)$—resistor currents jump! Always use the $0^+$ battery/current-source replacement for $C$ or $L$!
- **Official M2 212 W2 PDF Errata:** That official PDF summary table printed $e^{+(20/3)t}$ (positive exponent!)—remember passive $RL/RC$ circuits ALWAYS decay with a MINUS sign ($e^{-t/\tau}$).
- **Inverse Extraction (T253 M2 P2a — HW Gap!):** Given $i(t) = I_\infty + A e^{-t/\tau}$ and $v_R(t)$, read $R = v_R(t)/i(t)$, $\tau = L/R \implies L = R\tau$, and $v_s = I_\infty R$!

### Linked Hands-On Practice Stages (14 Interactive Questions in Portal `?view=v11`)

**Stage 1: Foundation Warm-Up (4 Qs):**
- `T261_HW4_P3` (261_HW4 · WRITTEN)
- `T231_M2_Q2` (231 · MCQ)
- `T231_M2_Q4` (231 · MCQ)
- `TB_EX7_5` (TB · WRITTEN)

**Stage 2: Core Major 2 Exam Drills (6 Qs):**
- `T261_HW4_P4` (261_HW4 · WRITTEN)
- `T231_M2_Q5` (231 · MCQ)
- `M2_222_Q14` (222 · MCQ)
- `M2_222_Q15` (222 · MCQ)
- `M2_212_W2` (212 · WRITTEN)
- `T253_M2_P2b` (253 · WRITTEN)

**Stage 3: Missing-from-HW & Traps Challenge (4 Qs):**
- `T253_M2_P2a` (253 · WRITTEN) `[HW-Gap: Sec 7.3-7.4 Inverse Parameter Extraction (R, L, vs, Energy) from Step Waveforms (Not in HW3/HW4)]`
- `M2_222_Q18` (222 · MCQ) `[HW-Gap: Sec 7.3-7.4 Shorted Switch Current is(t) by KCL (Not in HW3/HW4)]`
- `M2_221_W3` (221 · WRITTEN)
- `T232_M2_P4` (232 · WRITTEN)

---

## Chapter 12/20 — Section 7.5: Sequential Switching (Written Slot 5) (`v12`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v12
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 7.5 (pp. 238–244), Examples 7.11–7.12, Problems 7.72–7.84
- **Prerequisite Toolkit Link:** Uses: Everything in Section 7.3–7.4 repeated end-to-end, carefully shifting the exponent to $e^{-(t - t_1)/\tau_2}$ at each switch click $t_1$!
- **80/20 Term 261 HW3 & HW4 Audit:** Core 80% Blueprint = Term 261 HW4 P5 (Make-before-break RL sequential with $10i_L$ dependent source)! Remaining 20% Gap: Sequential RC switching, 3-position/floating-C hold (P7.80), multi-interval energy & pulse response (P7.83).

### Zero-to-Ready Intuition
Sequential switching simply glues **two (or three) regular Chapter 7 problems back-to-back**! You solve Interval 1 ($0 \le t \le t_1$) normally using Section 7.3–7.4. Then at the exact moment Switch 2 clicks ($t = t_1$), you **plug $t = t_1$ into Interval 1's formula** to freeze the capacitor voltage $v_C(t_1^-)$ or inductor current $i_L(t_1^-)$. Because state variables NEVER jump, $v_C(t_1^+) = v_C(t_1^-)$ becomes your starting value for Interval 2 ($t \ge t_1$), using the NEW $R_{Th,2}$, NEW $\tau_2$, NEW $x(\infty_2)$, and shifted exponent $(t - t_1)$!

### Core Formulas & Sign Rules
- $$\text{Stage 1 }(0 \le t \le t_1):\quad x_1(t) = x(\infty_1) + \bigl[x(0^+) - x(\infty_1)\bigr]\,e^{-t/\tau_1}$$
- $$\text{Continuity Hand-Off:}\quad v_C(t_1^+) = v_C(t_1^-),\qquad i_L(t_1^+) = i_L(t_1^-)$$
- $$\text{Stage 2 }(t \ge t_1):\quad x_2(t) = x(\infty_2) + \bigl[x(t_1^+) - x(\infty_2)\bigr]\,e^{-(t - t_1)/\tau_2}$$
- $$\text{Check At Click: } x_2(t_1) = x(\infty_2) + [x(t_1) - x(\infty_2)]\underbrace{e^0}_{1} = x(t_1)\ \checkmark$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Sequential RC Walkthrough (Filling the Biggest HW4 Gap!):**

Suppose a $3\,\mu\text{F}$ capacitor starts at $v_C(0^-) = 20\text{ V}$. At $t=0$, Switch 1 connects $30\text{ V}$ ($-$ on top, $+$ on bottom!) via $10\text{ k}\Omega$ across a $2\text{ mA}\uparrow \parallel 10\text{ k}\Omega$ node; at $t = 10\text{ ms}$, Switch 2 connects $+15\text{ V}$ via $5\text{ k}\Omega$ (like T253 M2 P4!).

**Stage 1 ($0 \le t < 10\text{ ms}$):**

• Starting value: $v_C(0^+) = 20\text{ V}$.

• $R_{Th,1} = 10\text{ k} \parallel 10\text{ k} = 5\text{ k}\Omega \implies \tau_1 = (5\text{ k})(3\,\mu) = \mathbf{15\text{ ms}}$.

• Final value (open $C$): Norton currents sum: $I_N = +2\text{ mA} - \frac{30\text{ V}}{10\text{ k}} = -1\text{ mA} \implies v_C(\infty_1) = (-1\text{ mA})(5\text{ k}) = \mathbf{-5\text{ V}}$.

• Plug into universal formula: $v_C(t) = -5 + (20 - (-5))e^{-t/15\text{ms}} = \mathbf{-5 + 25e^{-t/15\text{ms}}\text{ V}}$.

**Hand-Off at $t_1 = 10\text{ ms}$ (DO NOT ASSUME STEADY STATE!):**

Plug $t = 10\text{ ms}$ into Stage 1: $v_C(10\text{ ms}^-) = -5 + 25e^{-10/15} = -5 + 25(0.5134) = \mathbf{+7.835\text{ V}} = v_C(10\text{ ms}^+)$.

**Stage 2 ($t \ge 10\text{ ms}$):**

• New $R_{Th,2} = 5\text{ k} \parallel 5\text{ k} = 2.5\text{ k}\Omega \implies \tau_2 = (2.5\text{ k})(3\,\mu) = \mathbf{7.5\text{ ms}}$.

• New $I_{N,2} = -1\text{ mA} + \frac{15\text{ V}}{5\text{ k}} = +2\text{ mA} \implies v_C(\infty_2) = (2\text{ mA})(2.5\text{ k}) = \mathbf{+5\text{ V}}$.

• Shift exponent by $(t - 10\text{ ms})$: $v_C(t) = 5 + (7.835 - 5)e^{-(t - 0.01)/7.5\text{ms}} = \mathbf{5 + 2.835e^{-(t - 0.01)/7.5\text{ms}}\text{ V}}$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Map the Timeline Clearly:** Draw 3 mini-circuits on your scrap paper labeled $t < 0$, $0 \le t < t_1$, and $t \ge t_1$ (showing ONLY the switches that are CLOSED in each interval!).
2. **Step 2 — Check If Interval 1 Reached Steady State ($t_1 \ge 5\tau_1$):** Always compute $x_1(t_1)$ numerically! If $t_1 \ge 5\tau_1$ (so $e^{-t_1/\tau_1} < 0.007$), steady state is nearly reached; otherwise (like Term 261 HW4 P5 or T253 P4 where $t_1 = 5\text{ ms} < 5\tau_1$), carry the exact exponential evaluation!
3. **Step 3 — Watch Floating Open-Circuit Capacitor Holds (TB P7.80!):** If an intermediate switch isolates $C$ with NO connected resistors, $i_C = 0 \implies v_C(t)$ stays **CONSTANT** horizontally across that whole interval!
4. **Step 4 — Pulse Sources (TB P7.83!):** A square/biphasic pulse stepping $+10\text{ V} \to -10\text{ V} \to 0\text{ V}$ is just sequential switching where $v_s$ changes instead of a mechanical switch—solve each flat pulse segment with $(t - t_k)$!

### Common Exam Traps & Sign Killers
- **Missing Time-Shift $(t - t_1)$:** Writing $e^{-t/\tau_2}$ instead of $e^{-(t - t_1)/\tau_2}$ gives completely wrong initial value at $t = t_1$! Always test your Stage 2 equation by plugging $t = t_1$ into your exponent to confirm it becomes $e^0 = 1$!
- **Pre- vs. Post-Switch Resistor/Inductor Voltage Jumps (TB P7.75!):** $i_L$ stays continuous at $t_1$, but $v_L$ and $v_R$ CAN jump at $t_1^+$ because $R_{\text{eq}}$ changes abruptly!
- **Official T241 M2 P5 Typo:** That PDF misprinted 
For -∞ < t < 0
 over its Stage 3 ($t &gt; 4\text{ s}$) solution—always check physical time bounds!

### Linked Hands-On Practice Stages (14 Interactive Questions in Portal `?view=v12`)

**Stage 1: Foundation Warm-Up (4 Qs):**
- `T261_HW4_P5` (261_HW4 · WRITTEN)
- `M2_222_Q19` (222 · MCQ)
- `M2_222_Q20` (222 · MCQ)
- `TB_EX7_11` (TB · WRITTEN)

**Stage 2: Core Major 2 Exam Drills (4 Qs):**
- `T253_Q3_Q2` (253_Q3 · WRITTEN) `[HW-Gap: Sec 7.5 Sequential RC Step-Response to Voltage Divider]`
- `T253_M2_P4` (253 · WRITTEN) `[HW-Gap: Sec 7.5 Sequential Switching of an RC Circuit (Term 261 HW4 P5 covers RL only)]`
- `TB_EX7_12` (TB · WRITTEN) `[HW-Gap: Sec 7.5 Two-Time Threshold Solving in Sequential RC Circuit]`
- `TB_P7_72` (TB · WRITTEN) `[HW-Gap: Sec 7.5 Three-Interval Sequential Switching (Switch Closes Then Re-Opens)]`

**Stage 3: Missing-from-HW & Traps Challenge (6 Qs):**
- `T241_M2_P5` (241 · WRITTEN) `[HW-Gap: Sec 7.5 Three-Position Sequential RC Switch + Official Errata Alert]`
- `M2_173_P2_W` (173 · WRITTEN) `[HW-Gap: Sec 7.5 Sequential RC Energy Dissipation Across Two Intervals]`
- `TB_P7_75` (TB · WRITTEN) `[HW-Gap: Sec 7.5 Pre- and Post-Switching Inductor Voltage Discontinuity ($v(1^-)$ vs $v(1^+)$)]`
- `TB_P7_76` (TB · WRITTEN) `[HW-Gap: Sec 7.5 Sequential Bridge RC Switch Current ($i_{\text{sw}}$)]`
- `TB_P7_80` (TB · WRITTEN) `[HW-Gap: Sec 7.5 Floating / Open-Circuited Capacitor Intermediate Interval]`
- `TB_P7_83` (TB · WRITTEN) `[HW-Gap: Sec 7.5/7.6 Step & Pulse Waveform Sequential Response (No Mechanical Switches)]`

---

## Chapter 13/20 — Section 8.1–8.2: Natural Response of Parallel RLC & Damping Cases (`v13`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v13
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 8.1–8.2 (pp. 266–278), Examples 8.1–8.5, Problems 8.1–8.28
- **Prerequisite Toolkit Link:** Uses: DC Steady State ($L \to$ Short, $C \to$ Open at $t=0^-$), Continuity ($v_C(0^+)=v_C(0^-),\ i_L(0^+)=i_L(0^-)$), Quadratic roots $s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}$.
- **80/20 Term 261 HW3 & HW4 Audit:** Post-Major 2 Week 10 (Final Exam): Parallel RLC natural response, critical/over/under-damping ($\alpha = \frac{1}{2RC}$), and finding initial derivatives $dv(0^+)/dt$ via KCL.

### Zero-to-Ready Intuition
When a resistor $R$, inductor $L$, and capacitor $C$ all sit in **parallel** (sharing the exact same node voltage $v(t)$), KCL says their three currents must sum to zero: $\frac{v}{R} + \frac{1}{L}\int v\,dt + C\frac{dv}{dt} = 0$. The resistor $R$ tries to burn off energy fast ($\alpha = \frac{1}{2RC}$), while $L$ and $C$ bounce energy back and forth at resonance ($\omega_0 = \frac{1}{\sqrt{LC}}$).

• If **$\alpha > \omega_0$ (Overdamped)**: Two real roots $s_1, s_2$ — smooth two-exponential decay.

• If **$\alpha = \omega_0$ (Critically Damped)**: Double root $s_1 = s_2 = -\alpha$ — fastest decay without ringing ($D_1 t e^{-\alpha t} + D_2 e^{-\alpha t}$).

• If **$\alpha < \omega_0$ (Underdamped)**: Complex roots $-\alpha \pm j\omega_d$ — decaying oscillation at $\omega_d = \sqrt{\omega_0^2 - \alpha^2}$!

### Core Formulas & Sign Rules
- $$\alpha_{\text{parallel}} = \frac{1}{2 R_{\text{eq}} C}, \qquad \omega_0 = \frac{1}{\sqrt{L_{\text{eq}} C_{\text{eq}}}}, \qquad s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}$$
- $$\text{Over (}\alpha > \omega_0\text{): } v = A_1 e^{s_1 t} + A_2 e^{s_2 t},\quad \text{Critical (}\alpha = \omega_0\text{): } v = (D_1 t + D_2)e^{-\alpha t}$$
- $$\text{Under (}\alpha < \omega_0\text{): } v = e^{-\alpha t}(B_1\cos\omega_d t + B_2\sin\omega_d t),\quad \omega_d = \sqrt{\omega_0^2 - \alpha^2}$$
- $$\text{Critical Parallel KCL Derivative: }\frac{dv(0^+)}{dt} = \frac{i_C(0^+)}{C} = \frac{-(v(0^+)/R + i_L(0^+))}{C}$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Recipe (Parallel RLC With Zero Guesswork — Like T212 Final Q17!):**

Suppose after $t=0$, $R=100\,\Omega$, $C=100\,\mu\text{F}$, and $L=6.25\text{ H}$ sit in parallel, with $v_C(0^+)=0\text{ V}$ and $i_L(0^+)=9\text{ A}$ downward.

**Step 1 — Compute $\alpha$ & $\omega_0$ (ALWAYS use $R_{\text{eq}}$ seen across $C \parallel L$!):**

$$\alpha = \frac{1}{2RC} = \frac{1}{2(100)(100\times 10^{-6})} = \mathbf{50\text{ s}^{-1}}, \qquad \omega_0 = \frac{1}{\sqrt{LC}} = \frac{1}{\sqrt{6.25 \times 10^{-4}}} = \frac{1}{0.025} = \mathbf{40\text{ rad/s}}.$$
**Step 2 — Pick Response Form & Roots ($\alpha = 50 > \omega_0 = 40 \implies$ Overdamped!):**

$s_{1,2} = -50 \pm \sqrt{50^2 - 40^2} = -50 \pm 30 \implies s_1 = \mathbf{-20\text{ s}^{-1}},\ s_2 = \mathbf{-80\text{ s}^{-1}}$.

So $v(t) = A_1 e^{-20t} + A_2 e^{-80t}$.

**Step 3 — Lock Initial Conditions at $t = 0^+$ (NEVER skip KCL!):**

• Eq. (1): $v(0^+) = 0 = A_1 + A_2 \implies A_2 = -A_1$.

• Eq. (2) by KCL at top node: $i_C(0^+) + \frac{v(0^+)}{R} + i_L(0^+) = 0 \implies C\frac{dv(0^+)}{dt} = -\frac{0}{100} - 9 \implies \mathbf{\frac{dv(0^+)}{dt} = \frac{-9}{10^{-4}} = -90{,}000\text{ V/s}}$.

Differentiate $v(t)$ at $0^+$: $-20 A_1 - 80 A_2 = 60 A_1 = -90{,}000 \implies \mathbf{A_1 = -1500,\ A_2 = +1500}$.

Thus $v(t) = 1500\bigl(e^{-80t} - e^{-20t}\bigr)\text{ V}$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Zero all independent sources for $t > 0$ to find $R_{\text{eq}}$:** If a battery $V_s$ stays connected in series with $R_1$, shorting $V_s$ puts $R_1 \parallel R_2$ across the RLC tank (like T212 Final Q4!).
2. **Step 2 — Find BOTH state variables at $t = 0^-$:** Inductor = Short, Capacitor = Open $\implies$ read $v_C(0^-)$ and $i_L(0^-)$. Copy directly to $t = 0^+$.
3. **Step 3 — Compute $\alpha, \omega_0$, classify damping, and solve $A_1, A_2$ (or $B_1, B_2$ or $D_1, D_2$):** Always differentiate your template at $t=0^+$ carefully: remember $\frac{d}{dt}(D_1 t e^{-\alpha t} + D_2 e^{-\alpha t})\big|_{0^+} = D_1 - \alpha D_2$, and $\frac{d}{dt}(e^{-\alpha t}(B_1\cos\omega_d t + B_2\sin\omega_d t))\big|_{0^+} = -\alpha B_1 + \omega_d B_2$!

### Common Exam Traps & Sign Killers
- **Mixing Up Parallel vs Series $\alpha$:** Parallel uses $\alpha = \frac{1}{2RC}$; Series uses $\alpha = \frac{R}{2L}$! Notice in T212 Q4, even though $10\text{ V}$ is in series with $R_1$, shorting it puts $R_1 \parallel R_2$ in PARALLEL with $L$ and $C$!
- **Sign of $i_L(0^+)$ in $i_C(0^+)$ KCL:** Draw passive-sign arrows for $v_C(+/-)$ and check whether $i_L(0^+)$ leaves the $+$ node ($i_C = -v/R - i_L$) or enters it!

### Linked Hands-On Practice Stages (6 Interactive Questions in Portal `?view=v13`)

**Stage 1: Foundation Warm-Up (3 Qs):**
- `F212_Q4` (212_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `ONL_FIN_P1Q6` (ONL_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F212_Q6` (212_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 2: Core Major 2 Exam Drills (2 Qs):**
- `ONL_FIN_P3Q5` (ONL_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F212_Q17` (212_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 3: Missing-from-HW & Traps Challenge (1 Qs):**
- `F131_Q5` (131_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

---

## Chapter 14/20 — Section 8.3–8.4: Series RLC & Step Response of 2nd-Order Circuits (`v14`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v14
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 8.3–8.4 (pp. 279–293), Examples 8.6–8.10, Problems 8.29–8.58
- **Prerequisite Toolkit Link:** Uses: Section 8.1–8.2 + Series KVL ($R i_L + L\frac{di_L}{dt} + v_C = V_s$ so $L\frac{di_L(0^+)}{dt} = V_{\text{after}} - v_C(0^+) - R i_L(0^+)$).
- **80/20 Term 261 HW3 & HW4 Audit:** Post-Major 2 Week 10 (Final Exam): Series RLC ($\alpha = \frac{R}{2L}$), Step response $x(t) = x_f + \text{transient}$, and inverse parameter extraction from roots $s_1, s_2$.

### Zero-to-Ready Intuition
Now $R$, $L$, and $C$ sit in **series** on a single loop, so they share the exact same current $i(t)$! Just swap the formula for $\alpha$: now **$\alpha = \frac{R}{2L}$** (because large $R$ blocks current quickly in series!). And if a DC source $V_s$ or $I_s$ stays connected after $t=0$ (**Step Response**), simply add the steady-state final value $x_f = x(\infty)$ onto the exact same transient template!

### Core Formulas & Sign Rules
- $$\alpha_{\text{series}} = \frac{R_{\text{eq}}}{2 L}, \qquad \omega_0 = \frac{1}{\sqrt{L C}}, \qquad s^2 + 2\alpha s + \omega_0^2 = (s - s_1)(s - s_2)$$
- $$\text{Series KVL Derivative: }\frac{di_L(0^+)}{dt} = \frac{v_L(0^+)}{L} = \frac{V_{\text{src,after}} - v_C(0^+) - R i_L(0^+)}{L}$$
- $$\text{Step Response: } x(t) = x(\infty) + \text{transient}(t) \implies x(0^+) = x(\infty) + A_1 + A_2\ (\text{don't drop }x(\infty)\text{!})$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Inverse + Step Walkthrough (Matching Term 253 Quiz 4!):**

Suppose a series $R$-$L$-$C$ loop ($C = 31.25\text{ nF}$) has roots $s_1 = -4000\text{ s}^{-1}$ and $s_2 = -6000\text{ s}^{-1}$, initial capacitor energy $w_C(0)=9\,\mu\text{J}$, and $i_L(0)=0$. Find $R, L$, and $i(t)$!

**Step 1 — Rebuild Characteristic Polynomial from Roots:**

$(s + 4000)(s + 6000) = s^2 + 10{,}000\,s + 24\times 10^6 \equiv s^2 + 2\alpha s + \omega_0^2$.

Match coefficients directly: $\mathbf{2\alpha = 10{,}000 \implies \alpha = 5000\text{ s}^{-1}}$, and $\mathbf{\omega_0^2 = \frac{1}{LC} = 24\times 10^6}$.

**Step 2 — Extract $L$ and $R$:**

$L = \frac{1}{24\times 10^6 \times 31.25\times 10^{-9}} = \mathbf{\frac{4}{3}\text{ H}}$, and $\frac{R}{L} = 2\alpha = 10{,}000 \implies R = \frac{40{,}000}{3}\,\Omega$!

**Step 3 — Find $i(0^+)$ & $di(0^+)/dt$ via KVL:**

$w_C(0) = \frac{1}{2}C v_C^2(0) \implies v_C(0) = \pm \sqrt{\frac{18\times 10^{-6}}{31.25\times 10^{-9}}} = \pm 24\text{ V}$. At $t=0^+$, KVL gives $\frac{di(0^+)}{dt} = \frac{-v_C(0^+) - R i(0^+)}{L} = \frac{\mp 24}{4/3} = \mathbf{\mp 18\text{ A/s}}$.

Plug into $i(t) = A_1(e^{-4000t} - e^{-6000t})$ (since $A_1 + A_2 = 0$): $2000 A_1 = \mp 18 \implies A_1 = \mp 9\text{ mA}$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Series or Parallel?:** After killing independent sources for $t>0$, look at $L$ and $C$: one closed single loop = **Series ($\alpha = R/2L$)**; sharing top & bottom nodes = **Parallel ($\alpha = 1/2RC$)**.
2. **Step 2 — Roots-to-Component Shortcut:** Given $s_1, s_2$, use $-(s_1 + s_2) = 2\alpha$ and $s_1 s_2 = \omega_0^2 = \frac{1}{LC}$ immediately!
3. **Step 3 — Complete Step Response Check:** Test BOTH $t=0^+$ (does formula equal $x(0^+)$?) AND $t \to \infty$ (does transient decay to $0$ leaving $x(\infty)$?).

### Common Exam Traps & Sign Killers
- **Finding $A_1, A_2$ Before Including $x(\infty)$:** In Step Response, $x(0^+) = x_f + A_1 + A_2$ (NOT $A_1 + A_2$)! Note the derivative $\frac{dx}{dt}$ ignores constant $x_f$!
- **Two-Side Mixed Topology (Like F131 Q5):** When a switch opens, only trace the side containing the asked variable—the other side decouples completely!

### Linked Hands-On Practice Stages (4 Interactive Questions in Portal `?view=v14`)

**Stage 1: Foundation Warm-Up (2 Qs):**
- `F133_Q12` (133_FIN · MCQ) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F212_Q2` (212_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 2: Core Major 2 Exam Drills (1 Qs):**
- `T253_M2_P3a` (253_Q · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 3: Missing-from-HW & Traps Challenge (1 Qs):**
- `T253_Q4_P1` (253_Q · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

---

## Chapter 15/20 — Section 9.1–9.4: Sinusoids, Complex Numbers & Phasor Domain (`v15`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v15
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 9.1–9.4 & App. B (pp. 306–319), Examples 9.1–9.4
- **Prerequisite Toolkit Link:** Uses: Euler's identity $e^{j\theta} = \cos\theta + j\sin\theta$, Rectangular $a + jb \leftrightarrow$ Polar $M\angle\theta$, and DEG vs RAD calculator care!
- **80/20 Term 261 HW3 & HW4 Audit:** Post-Major 2 Weeks 11–12 (Final Exam): $\sin \leftrightarrow \cos$ conversion ($-90^\circ$), App. B complex arithmetic, and $Z_R = R,\ Z_L = j\omega L,\ Z_C = -j/(\omega C)$.

### Zero-to-Ready Intuition
Solving differential equations ($L\frac{di}{dt}, \frac{1}{C}\int i\,dt$) when sources wiggle as $\cos(\omega t + \phi)$ is painful. Instead, since EVERY steady-state voltage/current shares the SAME frequency $\omega$, freeze just the **amplitude and angle** into one complex arrow (a **Phasor** $\mathbf{V} = V_m\angle\phi$). Now derivatives multiply by $j\omega$, integrals divide by $j\omega$, inductors become resistors with impedance $j\omega L$, and capacitors become $-\frac{j}{\omega C}$ — turning calculus back into Ch. 2–4 Ohm's Law!

### Core Formulas & Sign Rules
- $$V_m\cos(\omega t + \theta) \Longleftrightarrow \mathbf{V} = V_m\angle\theta, \qquad \sin(\theta) = \cos(\theta - 90^\circ), \qquad -\sin(\theta) = \cos(\theta + 90^\circ)$$
- $$Z_R = R, \qquad Z_L = j\omega L, \qquad Z_C = \frac{1}{j\omega C} = -\frac{j}{\omega C}$$
- $$\text{Conjugate \& Magnitude: }(a + jb)^* = a - jb, \qquad |a + jb| = \sqrt{a^2 + b^2}, \qquad \frac{1}{j} = -j$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Phasor Conversion Checklist:**

Given $v_1(t) = 12\cos(5000t + 30^\circ)\text{ V}$ and $i_2(t) = -8\sin(5000t - 20^\circ)\text{ A}$:

**Step 1 — Convert EVERY function to POSITIVE COSINE first!**

• Rule 1 (Sine $\to$ Cosine): $\sin(\theta) = \cos(\theta - 90^\circ)$.

• Rule 2 (Negative sign): $-\cos(\theta) = \cos(\theta \pm 180^\circ)$, and $-\sin(\theta) = \cos(\theta + 90^\circ)$!

Check $i_2$: $-8\sin(5000t - 20^\circ) = 8\cos(5000t - 20^\circ + 90^\circ) = \mathbf{8\cos(5000t + 70^\circ)\text{ A}} \implies \mathbf{I_2 = 8\angle +70^\circ\text{ A}}$.

**Step 2 — Convert every $R, L, C$ at $\omega = 5000\text{ rad/s}$:**

• $Z_R = R$

• $Z_L = j\omega L$ (inductor: $+90^\circ$, current LAGS voltage!)

• $Z_C = \frac{1}{j\omega C} = \mathbf{-j\frac{1}{\omega C}}$ (capacitor: $-90^\circ$, current LEADS voltage — *ELI the ICE man*!)

**Step 3 — Solve Complex Algebra in Polar/Rect, then Inverse Transform:**

$\mathbf{X} = M\angle\theta \implies x(t) = M\cos(\omega t + \theta)$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Lock Calculator to Complex Mode (CMPLX on Casio fx-991):** Practice typing $50\angle 30^\circ$ and converting $\to r\angle\theta$ vs $a+bi$ cleanly before the exam!
2. **Step 2 — Fix Signs & Trig BEFORE Phasors:** Always bring every source to $+A\cos(\omega t + \phi)$ with $A > 0$.
3. **Step 3 — Numerical Time Evaluation Trap:** When asked for $v(t=1\text{ s})$ like T212 Q3 or Q12, remember $\omega t$ inside $\cos(\omega t + \theta)$ is in **RADIANS** while $\theta$ is in **DEGREES**! Convert $\omega t \times \frac{180^\circ}{\pi}$ first!

### Common Exam Traps & Sign Killers
- **Adding $\sin$ and $\cos$ Without Converting (F133 Q8 & T212 Q11):** NEVER read a $\sin$ term directly as a phasor alongside $\cos$! Always convert $\sin \to \cos(\dots - 90^\circ)$ first.
- **Forgetting $\omega = 2\pi f$:** If given $f = 60\text{ Hz}$, plug $\omega = 120\pi \approx 377\text{ rad/s}$ (NOT $60$) into $j\omega L$ and $-j/(\omega C)$!

### Linked Hands-On Practice Stages (4 Interactive Questions in Portal `?view=v15`)

**Stage 1: Foundation Warm-Up (2 Qs):**
- `ONL_FIN_P2Q1` (ONL_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F133_Q14` (133_FIN · MCQ) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 2: Core Major 2 Exam Drills (1 Qs):**
- `T253_Q5_P1` (253_Q · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 3: Missing-from-HW & Traps Challenge (1 Qs):**
- `F212_Q12` (212_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

---

## Chapter 16/20 — Section 9.5–9.7: AC Impedance, Thévenin & AC/DC Superposition (`v16`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v16
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 9.5–9.7 (pp. 320–329), Examples 9.5–9.10
- **Prerequisite Toolkit Link:** Uses: Sec 9.1–9.4 Phasor domain + Ch. 4 Source Trans / Thévenin / Superposition rules generalized to complex numbers $Z$.
- **80/20 Term 261 HW3 & HW4 Audit:** Post-Major 2 Week 12 (Final Exam): Series/Parallel impedances (**Delta-to-Wye EXCLUDED** on Term 261 syllabus), AC Source Trans & Thévenin, and Multi-Frequency / AC+DC Superposition.

### Zero-to-Ready Intuition
Once every $R, L, C$ becomes a complex impedance $Z$, EVERY DC theorem from Chapters 3 & 4 works identically: VDR, CDR, Source Transformation ($V_s = I_s Z_s$), and Thévenin/Norton ($V_{Th}, Z_{Th}$)!

**TWO MASSIVE FINAL EXAM SECRETS:**

1. **Purely Resistive Input ($Z_{\text{in}}$):** Setting imaginary part $\text{Im}(Z_{\text{in}}) = 0$ solves resonant tuning questions (F212 Q10)!

2. **AC + DC (or Two Different $\omega$) Superposition (F212 Q3, F131 Q4, F071 P3):** You **CANNOT add phasors of different frequencies**! Solve the DC circuit ($\omega=0$: $L\to\text{Short}$, $C\to\text{Open}$) to get $x_1(t) = \text{const}$, solve the AC phasor circuit at $\omega$ to get $x_2(t) = M\cos(\omega t + \theta)$, and ONLY add them in the **time domain**: $x(t) = \text{const} + M\cos(\omega t + \theta)$!

### Core Formulas & Sign Rules
- $$Z_{\text{series}} = \sum Z_k, \qquad \frac{1}{Z_{\text{parallel}}} = \sum \frac{1}{Z_k}, \qquad Z_{\text{purely resistive}} \iff \text{Im}(Z) = 0$$
- $$Z_{Th} = \frac{V_{oc}}{I_{sc}} = \frac{V_{\text{test}}}{I_{\text{test}}}\ (\text{with dependent sources}), \qquad V_{Th} = V_{oc}$$
- $$\text{AC+DC: } x(t) = X_{\text{DC}} + |X_{\text{AC}}|\cos(\omega t + \theta) \quad (\text{NEVER add DC to AC phasor!})$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip AC + DC Superposition Walkthrough (Term 212 Final Q3!):**

$100\cos(10t)\text{ V}$ pushes through $5\,\Omega + 1.5\text{ H}$ ($i(t)\to$) into parallel $(10\text{ mF} \parallel 10\,\Omega \parallel 30\text{ A DC}\uparrow)$. Find $i(1\text{ s})$!

**Pass 1 — DC Source ($30\text{ A}$) Alone ($\omega = 0$):**

Short $100\cos(10t)\text{ V}$, replace $1.5\text{ H} \to$ Short wire, $10\text{ mF} \to$ Open gap! Now $30\text{ A}\uparrow$ splits between $10\,\Omega$ and $5\,\Omega$ to ground. By CDR (watch arrow: $i$ points LEFT-to-RIGHT INTO the node, opposite the branch current!):
$$i_{\text{DC}} = -30 \cdot \frac{10}{10 + 5} = \mathbf{-20\text{ A}}.$$
**Pass 2 — AC Source ($100\angle 0^\circ\text{ V}$) Alone ($\omega = 10\text{ rad/s}$):**

Open $30\text{ A}$. Compute $Z_L = j(10)(1.5) = j15\,\Omega$ and $Z_C = \frac{-j}{10(0.01)} = -j10\,\Omega$.

Parallel $(10\,\Omega \parallel -j10\,\Omega) = \frac{10(-j10)}{10 - j10} = \mathbf{5 - j5\,\Omega}$.

Add series $5 + j15$: $Z_{\text{tot}} = (5 + j15) + (5 - j5) = \mathbf{10 + j10\,\Omega} = 10\sqrt{2}\angle 45^\circ\,\Omega$.

So $\mathbf{I_{\text{AC}}} = \frac{100\angle 0^\circ}{10\sqrt{2}\angle 45^\circ} = 5\sqrt{2}\angle -45^\circ = \mathbf{7.071\angle -45^\circ\text{ A}} \implies i_{\text{AC}}(t) = 7.071\cos(10t - 45^\circ)\text{ A}$.

**Pass 3 — Sum ONLY in Time Domain & Evaluate at $t=1\text{ s}$:**

$i(t) = -20 + 7.071\cos(10t - 45^\circ)\text{ A}$. At $t = 1\text{ s}$, $10\text{ rad} = 572.96^\circ \implies i(1) = -20 + 7.071\cos(527.96^\circ) = \mathbf{-26.92\text{ A}}$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Series/Parallel ($9.6$):** Combine impedances with complex arithmetic. *(Note: Term 261 syllabus explicitly excludes $\Delta$-to-Y impedance conversions!)*
2. **Step 2 — AC Thévenin ($9.7$):** Zero independent circle sources; keep dependent diamond sources active using $1\angle 0^\circ\text{ V}$ test source or $V_{oc}/I_{sc}$ (like F131 P2 & F133 Q5–Q6!).
3. **Step 3 — Different Frequencies:** Partition sources by $\omega$: solve $\omega=0$, solve $\omega_1$, solve $\omega_2$, convert EACH to $\cos(\omega_k t + \theta_k)$, then sum $x_0 + x_1(t) + x_2(t)$!

### Common Exam Traps & Sign Killers
- **Adding $5 + 100\angle 120^\circ$ Directly (F131 Rubric Warning!):** KFUPM Final 131 Q4 grading key gives **0/3 points** if you add DC scalar and AC phasor before converting back to time domain!
- **Parallel Reactance Resonance Formula Error:** $(L \parallel C)$ at $\omega$ is $\frac{j\omega L (-j/\omega C)}{j\omega L - j/\omega C} = \frac{L/C}{j(\omega L - 1/\omega C)}$ — check sign carefully when tuning $\text{Im}(Z)=0$!

### Linked Hands-On Practice Stages (9 Interactive Questions in Portal `?view=v16`)

**Stage 1: Foundation Warm-Up (3 Qs):**
- `ONL_FIN_P1Q4` (ONL_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F212_Q10` (212_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F133_Q8` (133_FIN · MCQ) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 2: Core Major 2 Exam Drills (3 Qs):**
- `T253_Q5_P2` (253_Q · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F071_P3` (071_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F131_P2` (131_FIN · MCQ) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 3: Missing-from-HW & Traps Challenge (3 Qs):**
- `F212_Q3` (212_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F131_Q4` (131_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F133_Q5` (133_FIN · MCQ) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

---

## Chapter 17/20 — Section 9.8–9.9: Phasor Node-Voltage & Mesh-Current Analysis (`v17`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v17
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 9.8–9.9 (pp. 329–333), Examples 9.11–9.12, Problems 9.53–9.73
- **Prerequisite Toolkit Link:** Uses: Sec 9.4–9.6 Complex Impedances + Ch. 4 Nodal/Mesh Rules + Cramer's Rule / Complex Matrix Inversion.
- **80/20 Term 261 HW3 & HW4 Audit:** Post-Major 2 Week 12 (Final Exam): Full complex Nodal (supernodes) and Mesh (supermeshes) systems on multi-source AC networks with dependent sources.

### Zero-to-Ready Intuition
Nodal and Mesh Analysis in Chapter 9 follow the **100% identical KCL/KVL recipe as Chapters 2–4** — you literally just swap real resistors $R$ for complex impedances $Z$ (keep the exact signs on $jX_L$ and $-jX_C$!) and real battery numbers for phasors $V_m\angle\theta$! Once your $2\times 2$ complex matrix $A\mathbf{x} = \mathbf{b}$ is built, Cramer's Rule ($\det(A) = a_{11}a_{22} - a_{12}a_{21}$) solves complex numbers cleanly on any scientific calculator.

### Core Formulas & Sign Rules
- $$\text{Nodal KCL: }\sum \frac{V_{\text{node}} - V_{\text{nbr}}}{Z_{\text{branch}}} + \sum I_{\text{leaving}} = 0, \qquad \text{Cramer }2\times 2:\ x_1 = \frac{b_1 a_{22} - b_2 a_{12}}{a_{11}a_{22} - a_{12}a_{21}}$$
- $$\text{Inductor in Series w/ Current Source: } I_{\text{branch}} = I_s\text{ directly (only drops voltage across }I_s\text{!)}$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip AC Nodal Walkthrough (Term 131 Final Q3 — 18 Points!):**

See `f131_q3.png`: $\omega=200\text{ rad/s}$, $v_a = 100\cos(200t + 30^\circ)\text{ V}$ ($+$ at top), $v_b = 50\cos(200t)\text{ V}$ ($-$ at top, $+$ at bottom!!). Top $1\text{ mF}$ capacitor bridges from left ($v_a$) to node $V_2$; $8\,\Omega$ goes from $v_a$ to $V_1$; $30\text{ mH}$ goes from $V_1$ to ground; $20\text{ mH}$ goes from $V_1$ to $V_2$; $0.25\text{ mF}$ goes from $V_2$ to ground; $30\,\Omega$ goes from $V_2$ to $v_b$.

**Step 1 — Convert Every Element to $\mathbf{j\omega}$ Impedance ($\omega = 200$):**

• $1\text{ mF} \to \frac{-j}{200(10^{-3})} = \mathbf{-j5\,\Omega}$, $\quad 0.25\text{ mF} \to \frac{-j}{200(0.25\times 10^{-3})} = \mathbf{-j20\,\Omega}$.

• $30\text{ mH} \to j(200)(0.03) = \mathbf{j6\,\Omega}$, $\quad 20\text{ mH} \to j(200)(0.02) = \mathbf{j4\,\Omega}$.

• Sources: Left node $= \mathbf{100\angle 30^\circ\text{ V}}$; Right node $= \mathbf{-50\angle 0^\circ\text{ V}}$ (watch polarity: $+$ at ground!).

**Step 2 — Write KCL at Nodes $V_1$ and $V_2$:**

• At $V_1$: $\frac{V_1 - 100\angle 30^\circ}{8} + \frac{V_1}{j6} + \frac{V_1 - V_2}{j4} = 0$

• At $V_2$: $\frac{V_2 - V_1}{j4} + \frac{V_2}{-j20} + \frac{V_2 - 100\angle 30^\circ}{-j5} + \frac{V_2 - (-50\angle 0^\circ)}{30} = 0$

**Step 3 — Solve $2\times 2$ System & Inverse-Phasor:**

$V_1 = 82.77\angle 45.44^\circ\text{ V} \implies \mathbf{v_1(t) = 82.77\cos(200t + 45.44^\circ)\text{ V}}$, and $\mathbf{v_2(t) = 124.83\cos(200t + 42.31^\circ)\text{ V}}$!

### Step-by-Step Solution Blueprint
1. **Step 1 — Check Source Polarities BEFORE Writing KCL:** Notice in F131 Q3 that $v_b$ has $-$ on top, making the right node voltage $-50\angle 0^\circ$, so KCL uses $V_2 + 50\angle 0^\circ$!
2. **Step 2 — Label Admittances Clearly ($1/j = -j$):** Simplifying $\frac{1}{j4} = -j0.25$ and $\frac{1}{-j5} = +j0.20$ turns fraction-filled equations into clean $a+jb$ matrix entries for Cramer's Rule!
3. **Step 3 — Spot Series-with-Current-Source Traps (F212 Q11!):** An inductor or resistor in series with an ideal current source does NOT affect current entering the rest of the circuit—only use its impedance if asked for the voltage across the current source itself!

### Common Exam Traps & Sign Killers
- **Sign Flip on $1/(-jX_C)$:** Remember $\frac{1}{-jX_C} = \mathbf{+\frac{j}{X_C}}$ (PLUS $j$, not minus $j$!). Checking $\frac{1}{-j} = +j$ saves half of all AC nodal errors!
- **Missing Phase Angle Conversion in Final Answer:** Read the prompt carefully—does it ask for the phasor $\mathbf{V_x}$ or time domain $v_x(t) = V_m\cos(\omega t + \theta)$?

### Linked Hands-On Practice Stages (5 Interactive Questions in Portal `?view=v17`)

**Stage 1: Foundation Warm-Up (2 Qs):**
- `ONL_FIN_P4Q3` (ONL_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F133_Q15` (133_FIN · MCQ) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 2: Core Major 2 Exam Drills (2 Qs):**
- `F212_Q11` (212_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `ONL_FIN_P4Q5` (ONL_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 3: Missing-from-HW & Traps Challenge (1 Qs):**
- `F131_Q3` (131_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

---

## Chapter 18/20 — Section 9.10–9.11: Linear & Ideal Transformers (`v18`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v18
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 9.10–9.11 (pp. 333–342), Examples 9.13–9.14, AP 9.14–9.15, P9.74–9.82
- **Prerequisite Toolkit Link:** Uses: Sec 6.4–6.5 Mutual Inductance & Dot Convention ($\pm j\omega M$) + Sec 9.5–9.9 Phasor Mesh Analysis & Conjugate $Z_{22}^*$.
- **80/20 Term 261 HW3 & HW4 Audit:** Post-Major 2 Week 13 (Term 261 Syllabus Topic!): Linear Transformer reflected impedance $Z_r$ (Sec 9.10) & Ideal Transformer dot-polarity signs + $Z_{\text{IN}} = Z_L/a^2$ matching (Sec 9.11).

### Zero-to-Ready Intuition
Two magnetically coupled coils operated in AC steady state form a **Transformer**!

• **Linear Transformer (Sec 9.10):** Same finite $L_1, L_2, M = k\sqrt{L_1 L_2}$ from Sec 6.4, analyzed in phasors! From the primary side, the entire secondary loop disappears and simply adds a **Reflected Impedance $Z_r = \frac{\omega^2 M^2}{Z_{22}} = \left(\frac{\omega M}{|Z_{22}|}\right)^2 Z_{22}^*$** into the primary loop—notice it reflects the *CONJUGATE* of the secondary reactance (an inductive secondary reflects a *capacitive* $-j$ back to the primary!).

• **Ideal Transformer (Sec 9.11, $k=1, L_1,L_2\to\infty$):** Iron-core tight coupling forces exact ratios $\frac{V_1}{N_1} = \pm \frac{V_2}{N_2}$ and $N_1 I_1 = \pm N_2 I_2$, reflecting load impedance cleanly as **$Z_{\text{IN}} = \left(\frac{N_1}{N_2}\right)^2 Z_L = \frac{1}{a^2} Z_L$**!

### Core Formulas & Sign Rules
- $$Z_r = \frac{\omega^2 M^2}{Z_{22}} = \left(\frac{\omega M}{|Z_{22}|}\right)^2 Z_{22}^*, \qquad Z_{ab} = R_1 + j\omega L_1 + Z_r \quad (\text{Linear Transformer})$$
- $$\frac{V_1}{N_1} = \pm \frac{V_2}{N_2}, \qquad N_1 I_1 = \pm N_2 I_2 \quad \text{(Check dots: same polarity vs. one-in one-out!)}$$
- $$a = \frac{N_2}{N_1} \implies Z_{\text{IN}} = \left(\frac{N_1}{N_2}\right)^2 Z_L = \frac{1}{a^2}Z_L \quad (\text{Ideal Reflected Impedance})$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Dual Walkthrough (Linear Reflected $Z_r$ & Ideal Dot Sign Rules!):**

**Part A — Linear Transformer (Textbook Ex 9.13):** $R_1=200\,\Omega, L_1=9\text{ H}, R_2=100\,\Omega, L_2=4\text{ H}, k=0.5$, $\omega=400\text{ rad/s}$, load $= 800\,\Omega$ in series with $1\,\mu\text{F}$.

1. $M = 0.5\sqrt{9\times 4} = 3\text{ H} \implies \omega M = 400(3) = 1200\,\Omega$.

2. Reactances: $j\omega L_1 = j3600\,\Omega,\ j\omega L_2 = j1600\,\Omega,\ Z_C = \frac{-j}{400(10^{-6})} = -j2500\,\Omega$.

3. Secondary self-impedance: $Z_{22} = 100 + j1600 + 800 - j2500 = \mathbf{900 - j900\,\Omega}$.

4. Reflected into primary: $Z_r = \left(\frac{1200}{|900-j900|}\right)^2 (900 + j900) = \frac{1.44\times 10^6}{1.62\times 10^6}(900+j900) = \frac{8}{9}(900+j900) = \mathbf{800 + j800\,\Omega}$!

5. Input impedance at primary terminals $ab$: $Z_{ab} = R_1 + j\omega L_1 + Z_r = 200 + j3600 + 800 + j800 = \mathbf{1000 + j4400\,\Omega}$!

**Part B — Ideal Transformer Sign Rule (Two Golden Sentences — Zero Mistakes!):**

• **Voltages:** $\frac{V_1}{N_1} = \mathbf{+}\frac{V_2}{N_2}$ if BOTH $+V_1$ and $+V_2$ sit at dotted (or both undotted) terminals; otherwise MINUS!

• **Currents:** $N_1 I_1 + N_2 I_2 = 0$ if BOTH $I_1, I_2$ enter (or both leave) dots ($\implies I_1 = \mathbf{-}\frac{N_2}{N_1}I_2$); if ONE enters its dot and the other LEAVES its dot, $N_1 I_1 = \mathbf{+}N_2 I_2$ (standard $I_1$ in, $I_2$ out of dot)!

### Step-by-Step Solution Blueprint
1. **Step 1 — Identify Linear vs Ideal:** Finite $L_1, L_2, M$ or $k &lt; 1$ = **Linear Transformer** (use $Z_r$ or 2 coupled mesh KVL equations with $\pm j\omega M I$). Coils labeled 
Ideal
 with $N_1 : N_2$ = **Ideal Transformer**!
2. **Step 2 — Watch Ideal Dot Locations Closely (AP 9.15 & P9.82!):** If the secondary dot is moved to the BOTTOM while $+V_2$ stays on TOP, immediately write $\frac{V_1}{N_1} = -\frac{V_2}{N_2}$!
3. **Step 3 — Autotransformer / Direct Connection (P9.80–9.81):** When primary & secondary share a wire directly, NEVER use $Z_L/a^2$ blindly—write KVL $V_{ab} = V_1 + V_2$ and KCL $I_{\text{load}} = I_1 + I_2$ using the ideal constraint equations!

### Common Exam Traps & Sign Killers
- **Turns Ratio Convention $N_1 : N_2$ vs $a$:** The circuit label shows $N_1 : N_2$ (left : right), while Nilsson defines $a = N_2 / N_1$. So a label 
25 : 1
 means $N_1 = 25 N_2$ ($\mathbf{V_1 = 25 V_2}$), so $Z_{\text{IN}} = 25^2 Z_L = 625 Z_L$ (step-DOWN voltage steps UP impedance!).
- **Reflected Impedance Doesn't Depend on Dots (Unless Direct Wire Connects Coils!):** In an isolated two-winding linear/ideal transformer, reversing one dot flips $V_2$ and $I_2$ by $180^\circ$—so $Z_{ab} = V_1/I_1$ stays UNCHANGED! Only coupled/shared-terminal autotransformers (P9.80) change $Z_{ab}$!

### Linked Hands-On Practice Stages (8 Interactive Questions in Portal `?view=v18`)

**Stage 1: Foundation Warm-Up (3 Qs):**
- `TB_AP9_14` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `TB_EX9_14` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `TB_AP9_15` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 2: Core Major 2 Exam Drills (3 Qs):**
- `TB_EX9_13` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `TB_P9_74` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `TB_P9_82` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 3: Missing-from-HW & Traps Challenge (2 Qs):**
- `TB_P9_76` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `TB_P9_80` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

---

## Chapter 19/20 — Section 10.1–10.3: Instantaneous, Average (P), Reactive (Q) & RMS Power (`v19`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v19
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 10.1–10.3 (pp. 360–368), Examples 10.1–10.4, AP 10.1–10.3
- **Prerequisite Toolkit Link:** Uses: Sec 9.3–9.4 Peak phasors $V_m\angle\theta_v,\ I_m\angle\theta_i$, Cosine-before-angle rule, and Passive Sign Convention.
- **80/20 Term 261 HW3 & HW4 Audit:** Post-Major 2 Weeks 13–14 (Final Exam): Instantaneous power $p(t)$, average $P$ & reactive $Q$ power, passive sign convention, RMS effective values, and lagging vs. leading power factor.

### Zero-to-Ready Intuition
Why do engineers split AC power into **Average Power $P$ (Watts)** and **Reactive Power $Q$ (VARs)**?

• **$P$ (Real/Average Power)** is energy permanently converted to heat/work by resistors ($P = \frac{1}{2} V_m I_m \cos(\theta_v - \theta_i)$).

• **$Q$ (Reactive Power)** is energy sloshing back and forth twice every cycle inside inductors and capacitors with ZERO net energy burned ($Q = \frac{1}{2} V_m I_m \sin(\theta_v - \theta_i)$)!

And why use **RMS**? Because $V_{\text{rms}} = V_m/\sqrt{2}$ drops the annoying $\frac{1}{2}$ factor so AC formulas look identical to DC: $P = V_{\text{rms}} I_{\text{rms}} \cos(\theta_v - \theta_i)$ and $P_R = I_{\text{rms}}^2 R$!

### Core Formulas & Sign Rules
- $$P = \frac{1}{2}V_m I_m \cos(\theta_v - \theta_i) = V_{\text{rms}} I_{\text{rms}} \cos(\theta_v - \theta_i)\ [\text{W}]$$
- $$Q = \frac{1}{2}V_m I_m \sin(\theta_v - \theta_i) = V_{\text{rms}} I_{\text{rms}} \sin(\theta_v - \theta_i)\ [\text{VAR}]$$
- $$\text{pf} = \cos(\theta_v - \theta_i) \quad (\text{Lagging: }\theta_v - \theta_i > 0,\ Q > 0\text{ [inductive]};\quad \text{Leading: } Q < 0\text{ [capacitive]})$$
- $$V_{\text{rms}} = \frac{V_m}{\sqrt{2}}\ (\text{sinusoid}), \qquad X_{\text{rms}} = \sqrt{\frac{1}{T}\int_0^T x^2(t)\,dt}\ (\text{general periodic})$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip AC Power Sign & Trig Walkthrough (Textbook Ex 10.1 + Quiz 7!):**

**Case A (Time-Domain Signals — Ex 10.1):** Inside-box passive sign convention, $v(t) = 100\cos(\omega t + 15^\circ)\text{ V}$ and $i(t) = 4\sin(\omega t - 15^\circ)\text{ A}$. Find $P$ and $Q$!

1. **Convert $\sin \to \cos$ FIRST:** $i(t) = 4\cos(\omega t - 15^\circ - 90^\circ) = 4\cos(\omega t - 105^\circ)\text{ A}$, so $\theta_v = +15^\circ,\ \theta_i = -105^\circ \implies \theta_v - \theta_i = +120^\circ$.

2. **Peak Phasors $\implies$ Use the $\frac{1}{2}$ Factor!!**

$$P = \frac{1}{2}(100)(4)\cos(120^\circ) = 200(-0.5) = \mathbf{-100\text{ W}}\ (\text{delivering real power!})$$
$$Q = \frac{1}{2}(100)(4)\sin(120^\circ) = 200(0.866) = \mathbf{+173.21\text{ VAR}}\ (\text{absorbing magnetizing VARs!}).$$

**Case B (RMS Phasor Load — Quiz 7):** $V_L = 300\angle 75^\circ\text{ V}_{\text{rms}}$ across $Z_L = 120 + j50 = 130\angle 22.62^\circ\,\Omega$.

$I_L = \frac{300\angle 75^\circ}{130\angle 22.62^\circ} = 2.308\angle 52.38^\circ\text{ A}_{\text{rms}} \implies S = V_L I_L^* = 692.3\angle 22.62^\circ = \mathbf{639.1 + j266.3\text{ VA}}$ (No $\frac{1}{2}$ because $V_L$ is RMS!)!

### Step-by-Step Solution Blueprint
1. **Step 1 — Check PEAK vs RMS Immediately:** KFUPM Finals love mixing $10\cos(300t - 45^\circ)\text{ A}$ (PEAK $\implies I_{\text{rms}} = 10/\sqrt{2}$) with $220\angle 0^\circ\text{ V rms}$! Always label every phasor 
peak
 or 
rms
 in your first line!
2. **Step 2 — Check Lagging vs Leading:** *Current LAGS Voltage* ($Q > 0$, inductive $+jX$, $\theta = +\cos^{-1}(\text{pf})$); *Current LEADS Voltage* ($Q < 0$, capacitive $-jX$, $\theta = -\cos^{-1}(\text{pf})$)!
3. **Step 3 — Sign of $P$ and $Q$ Under Passive Sign Convention:** $P > 0$ = absorbing average power; $Q > 0$ = absorbing magnetizing VARs (like inductors); $Q < 0$ = delivering/supplying magnetizing VARs (like capacitors!).

### Common Exam Traps & Sign Killers
- **Missing the $\frac{1}{2}$ (or $2\times$ Too Big Power!):** Using $V_m I_m \cos\theta$ without dividing by $2$ (or using $V_m^2 / R$ instead of $V_m^2 / (2R)$) is the #1 Ch. 10 point deduction on KFUPM exams!
- **Forgetting $\sin(\theta_v - \theta_i)$ Order:** Always compute $\theta_v - \theta_i$ (voltage angle MINUS current angle), NOT $\theta_i - \theta_v$!

### Linked Hands-On Practice Stages (4 Interactive Questions in Portal `?view=v19`)

**Stage 1: Foundation Warm-Up (2 Qs):**
- `TB_EX10_1` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `Q7_071` (071_Q7 · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 2: Core Major 2 Exam Drills (1 Qs):**
- `TB_AP10_6` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 3: Missing-from-HW & Traps Challenge (1 Qs):**
- `F071_P4a` (071_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

---

## Chapter 20/20 — Section 10.4–10.6: Complex Power, PF Correction & Max AC Power Transfer (`v20`)

- **Direct Interactive Chapter Link:** https://0xzhra.github.io/261/EE201/?view=v20
- **Textbook Reference:** Nilsson & Riedel 10th Ed, Sec 10.4–10.6 (pp. 368–384), Examples 10.5–10.11, AP 10.4–10.7
- **Prerequisite Toolkit Link:** Uses: Sec 9.7 AC Thévenin ($V_{Th}, Z_{Th}$), Sec 9.11 Ideal Transformer ($Z_{\text{IN}} = Z_L/a^2$), and Sec 10.2–10.3 Power Triangle ($P, Q, |S|, \theta$).
- **80/20 Term 261 HW3 & HW4 Audit:** Post-Major 2 Weeks 14–16 (Final Exam High-Yield Finale!): $S = V_{\text{rms}} I_{\text{rms}}^* = P + jQ$, Load A+B balance, Shunt PF correction capacitor $C$, and $Z_L = Z_{Th}^*$ (+ Transformer matching!).

### Zero-to-Ready Intuition
Instead of computing $P$ and $Q$ separately, pack BOTH into one complex vector: **$S = P + jQ = \mathbf{V}_{\text{rms}} \mathbf{I}_{\text{rms}}^* = \frac{1}{2}\mathbf{V}\mathbf{I}^*$** (don't forget the star $*$ conjugate on $\mathbf{I}$!!). Because conservation of energy applies to BOTH real and reactive power, complex powers simply **ADD cleanly** across any circuit ($S_{\text{source}} = S_{\text{line}} + S_A + S_B$)!

And two classic Final Exam Written problems live right here:

1. **Power Factor Correction:** Add a parallel capacitor to supply $-jQ_{\text{add}}$, shrinking the angle $\theta_{\text{old}} \to \theta_{\text{new}}$ (or $0^\circ$ for unity pf) without changing real power $P$!

2. **Max AC Average Power Transfer:** Set load impedance equal to the **COMPLEX CONJUGATE** of Thévenin: **$Z_L = Z_{Th}^* = R_{Th} - jX_{Th}$** so the reactances cancel ($jX_{Th} - jX_{Th} = 0$) and only $2R_{Th}$ remains!

### Core Formulas & Sign Rules
- $$S = P + jQ = \mathbf{V}_{\text{rms}} \mathbf{I}_{\text{rms}}^* = \frac{1}{2}\mathbf{V}\mathbf{I}^* = |I_{\text{rms}}|^2 Z = \frac{|V_{\text{rms}}|^2}{Z^*}$$
- $$\text{Unity PF Shunt Cap: } Y_{\text{load}} = G + jB \implies \omega C = -B\ \ \text{OR}\ \ C = \frac{Q_{\text{old}} - Q_{\text{new}}}{\omega |V_{\text{rms}}|^2} = \frac{P(\tan\theta_{\text{old}} - \tan\theta_{\text{new}})}{\omega |V_{\text{rms}}|^2}$$
- $$\text{Max AC Power: } Z_L = Z_{Th}^* = R_{Th} - jX_{Th}, \qquad P_{\max} = \frac{|V_{Th,\text{rms}}|^2}{4 R_{Th}} = \frac{|V_{Th,\text{peak}}|^2}{8 R_{Th}}$$
- $$\text{Pure Resistive } R_L\text{ Constraint (AP 10.7!): } R_L = |Z_{Th}| = \sqrt{R_{Th}^2 + X_{Th}^2}\ (\text{NOT } R_{Th}!)$$

### Full Zero-Skip Worked Example (Every Step Shown)
**Full Zero-Skip Walkthrough — Two Guaranteed Final Exam Signatures:**

**1. Two-Load System + Line Drop (Final 082 P1):** $V_L = 250\angle 0^\circ\text{ V}_{\text{rms}}$, Load A absorbs $8\text{ kW}$ at $0.8$ *leading* pf; Load B absorbs $20\text{ kVA}$ at $0.6$ *lagging* pf.

• Load A ($\theta_A = -\cos^{-1}0.8 = -36.87^\circ$, negative since leading!): $P_A = 8000\text{ W},\ Q_A = 8000\tan(-36.87^\circ) = -6000\text{ VAR} \implies S_A = \mathbf{8000 - j6000\text{ VA}}$.

• Load B ($\theta_B = +\cos^{-1}0.6 = +53.13^\circ$, positive since lagging!): $S_B = 20{,}000(0.6 + j0.8) = \mathbf{12{,}000 + j16{,}000\text{ VA}}$.

• Total Load: $S_{\text{tot}} = S_A + S_B = \mathbf{20{,}000 + j10{,}000\text{ VA}}$ ($Q > 0 \implies \text{pf} = \frac{20}{\sqrt{20^2+10^2}} = \mathbf{0.894\text{ lagging}}$!).

• Find load impedance cleanly from $S = \frac{|V_{\text{rms}}|^2}{Z^*} \implies Z_A = \frac{250^2}{8000 + j6000} = \mathbf{5 - j3.75\,\Omega}$!

**2. Max AC Average Power (Final 071 P5):** Find $Z_{Th}$ and $V_{Th}$ first ($Z_{Th} = 4.62 + j13.08\,\Omega,\ |V_{Th,\text{peak}}| = 8.32\text{ V}$ at $\omega = 200\text{ rad/s}$).

• Match **$Z_L = Z_{Th}^* = 4.62 - j13.08\,\Omega$** $\implies R_L = 4.62\,\Omega$ in series with $C = \frac{1}{\omega |X_L|} = \frac{1}{200(13.08)} = \mathbf{382\,\mu\text{F}}$!

• Max Power (Peak Phasor!): $P_{\max} = \frac{|V_{Th,\text{peak}}|^2}{8 R_{Th}} = \frac{8.32^2}{8(4.62)} = \mathbf{1.87\text{ W}}$! (If RMS, use $4 R_{Th}$!)

### Step-by-Step Solution Blueprint
1. **Step 1 — Conjugate Check on Every $S$ Formula:** Always take the conjugate of $\mathbf{I}$ ($S = \mathbf{V}\mathbf{I}^*$) OR the conjugate of $Z$ in the denominator ($S = |\mathbf{V}_{\text{rms}}|^2 / Z^*$). Check: a positive $+jX$ inductor MUST give $Q > 0$!
2. **Step 2 — PF Correction at $\omega$ (F092 P3b & AP 10.4):** Convert the load to parallel admittance $Y_L = \frac{1}{Z_L} = G - jB_L$ (inductive). Shunt capacitor adds $+j\omega C$ directly $\implies \omega C = B_L$ gives unity pf ($1.0$)! Double-check $170\cos(\omega t)$ peak vs RMS does NOT change $\omega C = B_L$ when cancelling susceptance $B$ directly!
3. **Step 3 — Max AC Power With Ideal Transformer (Ex 10.11):** Find Thévenin $(V_{Th}, R_{Th})$ at the secondary load terminals $ab$ using ideal ratio constraints, OR reflect $Z_s$ to the secondary so $R_L = R_{Th}$!

### Common Exam Traps & Sign Killers
- **Peak $V_{Th}$ in $4 R_{Th}$ Instead of $8 R_{Th}$ (F071 P5 Rubric Warning!):** Final 071 rubric specifically states: if student uses $\frac{|V_{Th}|^2}{4 R_{Th}}$ with a PEAK phasor, deduct points! Peak $\implies 8 R_{Th}$; RMS $\implies 4 R_{Th}$!
- **Matching $Z_L = Z_{Th}$ Without Conjugate:** Setting $Z_L = Z_{Th}$ doubles the reactance ($2 j X_{Th}$) instead of cancelling it! Always flip the sign of $j$ ($Z_L = Z_{Th}^*$)!
- **Purely Resistive Load Constraint ($R_L = |Z_{Th}|$, AP 10.7):** If only a pure resistor $R_L$ can vary (zero reactance control), the optimal resistance is $\mathbf{R_L = \sqrt{R_{Th}^2 + X_{Th}^2}}$, NOT $R_{Th}$!

### Linked Hands-On Practice Stages (10 Interactive Questions in Portal `?view=v20`)

**Stage 1: Foundation Warm-Up (3 Qs):**
- `F071_P4b` (071_FIN · MCQ) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `QUIZ5_ACP` (ACP_Q5 · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `TB_AP10_4` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 2: Core Major 2 Exam Drills (4 Qs):**
- `F092_P3B` (092_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F092_P5` (092_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F071_P5` (071_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `TB_AP10_7` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

**Stage 3: Missing-from-HW & Traps Challenge (3 Qs):**
- `F082_P1` (082_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `F092_P6` (092_FIN · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`
- `TB_EX10_11` (TB · WRITTEN) `[HW-Gap: Post-Major 2 Final Exam Material (Ch. 8–10)]`

---
