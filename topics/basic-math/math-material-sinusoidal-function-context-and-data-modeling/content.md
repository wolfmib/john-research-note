---
title: "Math Material — Sinusoidal Function Context and Data Modeling"
topic: basic-math
example: math-material-sinusoidal-function-context-and-data-modeling
course: Math Material
status: material
created: 2026-12-19
author: Wei-Che Hung
---

# Math Material — Sinusoidal Function Context and Data Modeling

Construct and use sinusoidal models of periodic contexts.

- Read the graph and example, then tap **Show working**.
- **Your turn:** enter one answer and press **Check**. Then **See answer** opens the full working.

## 1. Words first: read the wave

- A **sinusoidal** function models a repeating rise and fall.
- The **midline** is the average of the highest and lowest outputs.
- The **amplitude** is half their difference.
- A **contextual domain** keeps only input values that make sense in the situation.

![A contextual wave with high and low outputs, a midline, and a shaded valid input interval.](media/3-7-words.svg)

**Example:** the highest output is 16 and the lowest is 4. Find the midline.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
d &= \frac{16+4}{2} \\
&= \boxed{10}
\end{aligned}
$$

</details>

**Your turn**

A periodic quantity has highest output 20 and lowest output 6. Find its amplitude.

| Question | Answer |
|---:|---:|
| $\text{amplitude}$ | ? |

## 2. Period and frequency from repeats

- The **period** is the input distance between consecutive highest points or consecutive lowest points.
- The **frequency** is $1/\text{period}$: the number of cycles per input unit.

![A contextual wave with consecutive highest points at t equals 1 and t equals 5.](media/3-7-period.svg)

**Example:** consecutive highest points are at $t=1$ and $t=5$. Find the frequency.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
\text{period} &= 5-1 \\
&= 4 \\
\text{frequency} &= \frac14
\end{aligned}
$$

</details>

**Your turn**

Consecutive lowest points occur at $t=2$ and $t=12$. Find the frequency. Type a decimal.

| Question | Answer |
|---:|---:|
| $\text{frequency}$ | ? |

## 3. Choose sine or cosine from the start

- Cosine is convenient when the model starts at a highest or lowest point.
- Sine is convenient when it starts on the midline.
- A lowest-point cosine model uses a negative amplitude.

![Four small wave starts: highest, lowest, midline rising and midline falling.](media/3-7-start.svg)

**Example:** a wave ranges from 4 to 14 and starts at its lowest point. Find $a$ in $d+a\cos(bt)$.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
|a| &= \frac{14-4}{2} \\
&= 5 \\
a &= \boxed{-5}
\end{aligned}
$$

</details>

**Your turn**

A model ranges from 8 to 20 and starts at its lowest point. Find $a$ in $d+a\cos(bt)$.

| Question | Answer |
|---:|---:|
| $a$ | ? |

## 4. Construct a model from context

Use the outputs and the timing in this order:

- midline $d=(\text{high}+\text{low})/2$
- amplitude $|a|=(\text{high}-\text{low})/2$
- $b=2\pi/\text{period}$
- choose the wave and its starting point

![A Ferris-wheel height graph from a lowest point through a highest point and back.](media/3-7-model.svg)

**Example:** a cycle has period 12. Find the positive value of $b$, to two decimal places.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
b &= \frac{2\pi}{12} \\
&= \frac{\pi}{6} \\
&\approx \boxed{0.52}
\end{aligned}
$$

</details>

**Your turn**

A cycle has period 10. Find the positive value of $b$, to two decimal places. Type a decimal.

| Question | Answer |
|---:|---:|
| $b$ | ? |

## 5. Predict an output inside the domain

- Substitute the input into the model.
- Check that the input lies in the contextual domain.
- State the output with its unit.

![A height model over one cycle with t equals 3 marked and its output shown as a question mark.](media/3-7-predict.svg)

**Example:** for $H(t)=15+5\cos(\pi(t-3)/6)$, find $H(3)$.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
H(3) &= 15+5\cos 0 \\
&= 15+5 \\
&= \boxed{20}
\end{aligned}
$$

</details>

**Your turn**

For $H(t)=18+6\sin(\pi(t-4)/12)$, find $H(6)$.

| Question | Answer |
|---:|---:|
| $H(6)$ | ? |

## 6. Find an input inside the domain

- Set the model equal to the required output.
- Solve for every input in the contextual domain.
- A repeating equation may have more than one valid input.

![A Ferris-wheel graph crossing its midline twice in one cycle.](media/3-7-input.svg)

**Example:** for $h(t)=22-20\cos(\pi t/4)$, find the first time after $t=0$ when $h=22$.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
\cos\left(\frac{\pi t}{4}\right) &= 0 \\
\frac{\pi t}{4} &= \frac{\pi}{2} \\
t &= \boxed{2}
\end{aligned}
$$

</details>

**Your turn**

For $h(t)=10-4\cos(\pi t/6)$, find the first positive time when $h=10$.

| Question | Answer |
|---:|---:|
| $t$ | ? |

## 7. Regression and contextual domain

- A **sinusoidal regression** estimates a wave from data.
- Check that the period and output range make sense.
- Use the model only on its stated contextual domain unless the context supports extrapolation.

![Data points scattered close to a sinusoidal regression curve over a contextual domain.](media/3-7-regression.svg)

**Example:** a model has period 8 and domain $0\leq t\leq24$. How many complete cycles fit in the domain?

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
\text{cycles} &= \frac{24}{8} \\
&= \boxed{3}
\end{aligned}
$$

</details>

**Your turn**

A model has period 6 and domain $0\leq t\leq24$. How many complete cycles fit in the domain?

| Question | Answer |
|---:|---:|
| $\text{cycles}$ | ? |
