---
title: "AP Precalculus 3.7 — Sinusoidal Function Context and Data Modeling"
topic: basic-math
example: ap-precalculus-3-7-sinusoidal-function-context-and-data-modeling
course: AP Precalculus
unit: "3.7"
status: quiz
created: 2026-12-19
author: Wei-Che Hung
---

# AP Precalculus 3.7 — Sinusoidal Function Context and Data Modeling

**Words:**

- **sinusoidal** function: a repeating sine- or cosine-shaped model
- **midline**: average of the highest and lowest outputs
- **amplitude**: half the difference between the highest and lowest outputs
- **period**: input distance for one cycle
- **frequency**: one divided by the period
- **phase shift**: horizontal placement of the wave
- **contextual domain**: input interval for which the model makes sense

Every question has its own graph.

---

## 1. Find the amplitude

A periodic quantity has highest output 20 and lowest output 6. What is its amplitude?

![A contextual wave with highest output 20 and lowest output 6. Its amplitude is marked with a question mark.](media/3-7-q1.svg)

- **A.** $13$
- **B.** $7$
- **C.** $14$
- **D.** $26$

## 2. Find b from the period

Consecutive lowest points occur at $t=2$ and $t=12$. In $d+a\cos(b(t-h))$, what is the positive value of $b$?

![A contextual wave with consecutive lowest points at t equals 2 and t equals 12. The value of b is marked with a question mark.](media/3-7-q2.svg)

- **A.** $\frac{\pi}{10}$
- **B.** $10\pi$
- **C.** $\frac{2}{5}$
- **D.** $\frac{\pi}{5}$

## 3. Choose the aquarium model

An aquarium is warmest at 28°C when $t=3$ and coolest at 20°C when $t=9$. The period is 12 hours. Which model fits?

![An aquarium-temperature wave with a high of 28 at t equals 3 and a low of 20 at t equals 9.](media/3-7-q3.svg)

- **A.** $24+4\cos\left(\frac{\pi(t-3)}6\right)$
- **B.** $24-4\cos\left(\frac{\pi(t-3)}6\right)$
- **C.** $20+8\cos\left(\frac{\pi(t-3)}{12}\right)$
- **D.** $24+4\sin\left(\frac{\pi(t-3)}6\right)$

## 4. Predict the height

For $h(t)=15+6\sin(\pi t/6)$, what is $h(1)$?

![A contextual wave with t equals 1 marked and the output shown as a question mark.](media/3-7-q4.svg)

- **A.** $18$
- **B.** $15$
- **C.** $21$
- **D.** $12$

## 5. Find both times

For $0\leq t\leq12$, $h(t)=10-4\cos(\pi t/6)$. When is $h(t)=10$?

![A contextual wave crosses its midline twice between t equals 0 and t equals 12. Both times are marked with question marks.](media/3-7-q5.svg)

- **A.** $t=0,12$
- **B.** $t=3,9$
- **C.** $t=2,10$
- **D.** $t=6$

---

<details>
<summary><b>Answers</b></summary>

**1. B — Half the high-to-low distance**

$$
\begin{aligned}
\text{amplitude} &= \frac{20-6}{2} \\
&= \frac{14}{2} \\
&= \boxed{7}
\end{aligned}
$$

**2. D — The period is ten**

$$
\begin{aligned}
\text{period} &= 12-2 \\
&= 10 \\
b &= \frac{2\pi}{10} \\
&= \boxed{\frac{\pi}{5}}
\end{aligned}
$$

**3. A — Start at the highest point**

$$
\begin{aligned}
d &= \frac{28+20}{2} \\
&= 24 \\
|a| &= \frac{28-20}{2} \\
&= 4 \\
b &= \frac{2\pi}{12} \\
&= \frac{\pi}{6}
\end{aligned}
$$

The model is $\boxed{24+4\cos\left(\frac{\pi(t-3)}6\right)}$.

**4. A — Substitute t equals one**

$$
\begin{aligned}
h(1) &= 15+6\sin\left(\frac{\pi}{6}\right) \\
&= 15+3 \\
&= \boxed{18}
\end{aligned}
$$

**5. B — Cosine is zero twice**

$$
\begin{aligned}
\cos\left(\frac{\pi t}{6}\right) &= 0
\end{aligned}
$$

Within the domain, this happens at $\boxed{t=3\text{ and }t=9}$.

</details>
