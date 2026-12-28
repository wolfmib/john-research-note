---
title: "Math Material — Logarithmic Function Context and Data Modeling"
topic: basic-math
example: math-material-logarithmic-function-context-and-data-modeling
course: Math Material
status: material
created: 2026-12-28
author: Wei-Che Hung
---

# Math Material — Logarithmic Function Context and Data Modeling

Start with a table, find its equation and use it to predict heights, sound levels and distances.

## 1. Equal jumps from equal factors

- A **logarithm** gives an exponent. For example, $\log_2 8$ asks which power of two gives eight.
- In a **logarithmic model**, multiplying a positive input by a fixed factor adds a fixed amount to the output.

![Double the input each time. x, 1, 2, 4, 8, 16. y, 4, 7, 10, 13, ?](media/log214-pattern.svg)

**Example:** Continue the pattern to find the missing output.

<details>
<summary><b>Working</b></summary>

The first three jumps all have the same size.

$$
\begin{aligned}
7-4 &= 3 \\
10-7 &= 3 \\
13-10 &= 3
\end{aligned}
$$

One more doubling gives one more jump.

$$
\begin{aligned}
y(16)&=13+3 \\
&=\boxed{16}
\end{aligned}
$$

</details>

**Your turn**

Continue this logarithmic pattern. Find the missing output.

![A new input pattern. x, 1, 3, 9, 27, 81. y, 6, 10, 14, 18, ?](media/log214-triples.svg)

| Question | Answer |
|---:|---:|
| $y(81)$ | ? |

<details>
<summary><b>Answer</b></summary>

The inputs triple each time. Each step adds four.

$$
\begin{aligned}
10-6&=4 \\
14-10&=4 \\
18-14&=4
\end{aligned}
$$

$$
\begin{aligned}
y(81)&=18+4 \\
&=\boxed{22}
\end{aligned}
$$

</details>

## 2. Turn a table into an equation

- When the inputs double, use **base two**. Write each input as a power of two.
- The middle row gives the **exponent** $u=\log_2 x$. Compare this row with the outputs.

![Read the powers of two. x, 2, 4, 8, 16, 32. log₂ x, 1, 2, 3, 4, 5. y, 1, 3, 5, 7, 9](media/log214-recap.svg)

**Example:** Find an equation for the bottom row.

<details>
<summary><b>Working</b></summary>

The inputs are $2^1,2^2,2^3,2^4,2^5$. The points in the new coordinates start at $(1,1)$ and $(2,3)$.

The **gradient** is the change in output per unit increase in the middle row.

$$
\begin{aligned}
m&=\frac{3-1}{2-1} \\
&=2
\end{aligned}
$$

Find the **intercept**, the output at $u=0$. Use the first point.

$$
\begin{aligned}
y&=mu+c \\
y&=2u+c \\
1&=2(1)+c \\
c&=-1
\end{aligned}
$$

Replace $u$ by the logarithm. Check the last input.

$$
\begin{aligned}
y&=2u-1 \\
y&=\boxed{2\log_2 x-1}
\end{aligned}
$$

$$
\begin{aligned}
y(32)&=2(5)-1 \\
&=9
\end{aligned}
$$

</details>

**Your turn**

Fit $y=m\log_2 x+c$ to this new table. What is the intercept?

![Find the missing intercept. x, 2, 4, 8, 16. y, 2, 7, 12, 17](media/log214-intercept.svg)

| Question | Answer |
|---:|---:|
| $c$ | ? |

<details>
<summary><b>Answer</b></summary>

The first two exponents are 1 and 2. The outputs increase by five per step.

$$
\begin{aligned}
m&=\frac{7-2}{2-1} \\
&=5 \\
2&=5(1)+c \\
c&=\boxed{-3}
\end{aligned}
$$

The resulting model is $y=5\log_2 x-3$.

</details>

## 3. Build a model from two points

- Here $\log$ means **base ten**. Write $y=a+b\log x$.
- The value of $a$ is the output at input 1. Each tenfold increase in input adds $b$.

![Two measurements. x, 1, 1000. log x, 0, 3. y, 7, 19](media/log214-pairs.svg)

**Example:** Find the model through both measurements.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
7&=a+b\log 1 \\
a&=7
\end{aligned}
$$

From 1 to 1000 there are three tenfold steps.

$$
\begin{aligned}
19&=7+3b \\
3b&=12 \\
b&=4
\end{aligned}
$$

$$
\begin{aligned}
y&=\boxed{7+4\log x}
\end{aligned}
$$

</details>

**Your turn**

Use $y=a+b\log x$. Find the change per tenfold step.

![Two points on a new curve. x, 1, 100. y, 11, 23](media/log214-pairs-turn.svg)

| Question | Answer |
|---:|---:|
| $b$ | ? |

<details>
<summary><b>Answer</b></summary>

At input 1 the logarithm is zero. At 100 it is two.

$$
\begin{aligned}
a&=11 \\
23&=11+2b \\
2b&=12 \\
b&=\boxed{6}
\end{aligned}
$$

</details>

## 4. Read a prediction from a curve

- A **prediction** uses a model to estimate an output. Read up from the time axis, then across to the height.
- A rising log curve gains less each day as time passes. It keeps rising.

![Rising curve, gradually flattening. Read the height in cm at t = 10.](media/log214-height.svg)

**Example:** A plant has height $h=4+6\log t$ in centimetres on day $t$. Predict its height on day 10.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
h(10)&=4+6\log 10 \\
&=4+6(1) \\
&=\boxed{10}\text{ cm}
\end{aligned}
$$

A tenfold increase from day 1 to day 10 adds six centimetres.

</details>

**Your turn**

A second plant follows $h=8+5\log t$. Predict its height in centimetres on day 100.

![Rising curve, gradually flattening. Read the height in cm at t = 100.](media/log214-plant.svg)

| Question | Answer |
|---:|---:|
| $h(100)$ | ? |

<details>
<summary><b>Answer</b></summary>

$$
\begin{aligned}
\log 100&=2 \\
h(100)&=8+5(2) \\
&=\boxed{18}\text{ cm}
\end{aligned}
$$

</details>

## 5. Sound levels in decibels

- A **decibel** (dB) measures a sound level on a logarithmic scale.
- **Intensity** is sound power per unit area. Write $L=10\log(I/I_0)$, using a fixed reference intensity $I_0$.
- A rise of 10 dB multiplies intensity by ten.

![Schematic waves at 42 and 62 dB.](media/log214-sound.svg)

**Example:** How many times as intense is the 62 dB sound as the 42 dB sound?

<details>
<summary><b>Working</b></summary>

Subtract the levels. The common reference cancels when the logs are subtracted.

$$
\begin{aligned}
L_2-L_1&=10\log(I_2/I_1) \\
62-42&=20
\end{aligned}
$$

$$
\begin{aligned}
\log(I_2/I_1)&=20/10 \\
I_2/I_1&=10^2 \\
&=\boxed{100}
\end{aligned}
$$

</details>

**Your turn**

Find the intensity ratio of the louder sound to the quieter one.

![Schematic waves at 48 and 78 dB.](media/log214-noise.svg)

| Question | Answer |
|---:|---:|
| $I_2/I_1$ | ? |

<details>
<summary><b>Answer</b></summary>

$$
\begin{aligned}
L_2-L_1&=78-48 \\
&=30
\end{aligned}
$$

Divide by ten before raising ten to that power.

$$
\begin{aligned}
I_2/I_1&=10^{30/10} \\
&=\boxed{1000}
\end{aligned}
$$

</details>

## 6. Earthquake wave amplitudes

- **Amplitude** is the distance from the middle of a wave to a peak.
- On the **Richter scale**, **magnitude** measures wave size on a log scale. Use $M=\log(A/A_0)$ for amplitudes with the same reference.
- Each additional magnitude unit multiplies amplitude by ten.

![Schematic waves at 3.8 and 5.8 mag.](media/log214-quake.svg)

**Example:** Find the ratio of the larger amplitude to the smaller.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
M_2-M_1&=5.8-3.8 \\
&=2
\end{aligned}
$$

The magnitude difference is already the exponent.

$$
\begin{aligned}
A_2/A_1&=10^2 \\
&=\boxed{100}
\end{aligned}
$$

</details>

**Your turn**

Find the larger amplitude divided by the smaller amplitude.

![Schematic waves at 2.6 and 6.6 mag.](media/log214-tremor.svg)

| Question | Answer |
|---:|---:|
| $A_2/A_1$ | ? |

<details>
<summary><b>Answer</b></summary>

$$
\begin{aligned}
M_2-M_1&=6.6-2.6 \\
&=4 \\
A_2/A_1&=10^4 \\
&=\boxed{10000}
\end{aligned}
$$

</details>

## 7. Use a fitted model

- **Regression** fits a curve to measurements. The points can lie above or below the curve.
- The **natural logarithm** $\ln$ uses base $e$, about 2.718. Use the ln key.
- Keep the full calculator value until the last step.

![Rising curve, gradually flattening. Read the height in km at t = 8.](media/log214-fit.svg)

**Example:** A runner’s distance in week $t$ follows $d=6+3\ln t$ km. Predict week 8 to one decimal place.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
d(8)&=6+3\ln 8 \\
&\approx12.2383 \\
&\approx\boxed{12.2}\text{ km}
\end{aligned}
$$

</details>

**Your turn**

Another fitted model is $d=5+4\ln t$ km. Predict week 12 to one decimal place.

![Rising curve, gradually flattening. Read the height in km at t = 12.](media/log214-fit-turn.svg)

| Question | Answer |
|---:|---:|
| $d(12)$ | ? |

<details>
<summary><b>Answer</b></summary>

$$
\begin{aligned}
d(12)&=5+4\ln 12 \\
&\approx14.9396 \\
&\approx\boxed{14.9}\text{ km}
\end{aligned}
$$

The hundredths digit is 3, so keep the tenths digit.

</details>
