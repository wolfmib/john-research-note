---
title: "AP Precalculus — Choosing the Correct Integral"
topic: basic-math
example: ap-precalculus-choosing-the-correct-integral
course: AP Precalculus
unit: "Review"
status: quiz
created: 2026-12-30
author: Wei-Che Hung
---

# AP Precalculus — Choosing the Correct Integral

Choose the integral that represents the shaded area or the volume shown. No calculation is needed. An **arc** is part of a circle’s circumference.

---

## 1. Area under a line

Which integral gives the shaded area?

![Shading beneath y = 3x from x = 0 to x = 5, with a vertical strip.](media/q1-figure.svg)

- **A.** $\displaystyle \int_0^{15}3x\,dx$
- **B.** $\displaystyle \int_0^5 3x\,dx$
- **C.** $\displaystyle \int_0^5 3\,dx$
- **D.** $\displaystyle \int_0^5 (3x)^2\,dx$

## 2. A shaded interval

Which integral gives only the shaded area?

![The region under y = x + 2 starts at x = 2 and ends at x = 6.](media/q2-figure.svg)

- **A.** $\displaystyle \int_0^6(x+2)\,dx$
- **B.** $\displaystyle \int_2^6x\,dx$
- **C.** $\displaystyle \int_4^8(x+2)\,dx$
- **D.** $\displaystyle \int_2^6(x+2)\,dx$

## 3. A solid of revolution

The region beneath $y=2x$ rotates about the $x$-axis from $x=0$ to $x=3$. Which integral gives the volume?

![A cone along the x-axis with a circular slice of radius 2x and thickness dx.](media/q3-figure.svg)

- **A.** $\displaystyle \int_0^3\pi(2x)^2\,dx$
- **B.** $\displaystyle \int_0^3 2x\,dx$
- **C.** $\displaystyle \int_0^3 2\pi(2x)\,dx$
- **D.** $\displaystyle \int_0^6\pi(2x)^2\,dx$

## 4. Concentric rings

Which integral adds the thin rings to give the area of the full disk?

![A disk of radius 6 with one ring of radius r and thickness dr.](media/q4-figure.svg)

- **A.** $\displaystyle \int_0^6\pi r^2\,dr$
- **B.** $\displaystyle \int_0^{12}2\pi r\,dr$
- **C.** $\displaystyle \int_0^6 2\pi r\,dr$
- **D.** $\displaystyle \int_0^6 2\pi(6)\,dr$

## 5. A polar area element

Which integral covers the entire disk of radius $5$ in polar coordinates?

![A small curved sector inside a disk. Its angle is dθ and its radial thickness is dr.](media/q5-figure.svg)

- **A.** $\displaystyle \int_0^\pi\int_0^5 r\,dr\,d\theta$
- **B.** $\displaystyle \int_0^{2\pi}\int_0^5 r\,dr\,d\theta$
- **C.** $\displaystyle \int_0^{2\pi}\int_0^5 1\,dr\,d\theta$
- **D.** $\displaystyle \int_0^{2\pi}\int_0^5 r^2\,dr\,d\theta$

---

<details>
<summary><b>Answers</b></summary>

**1. B** — The strip has height $3x$ and width $dx$. Its leftmost position is $x=0$ and its rightmost position is $x=5$.

- A uses the final height, 15, as the upper limit.
- C uses the slope instead of the height.
- D squares the height. The strip already has area $3x\,dx$.

**2. D** — The first strip starts at $x=2$ and the last ends at $x=6$. Each extends from the axis to $y=x+2$.

- A includes the unshaded region to the left.
- B leaves out two units of height.
- C uses the heights 4 and 8 as horizontal limits.

**3. A** — Each disk has radius $2x$, so its face has area $\pi(2x)^2$. Multiply by thickness $dx$ and add the disks from 0 to 3.

- B gives the area under the line before rotation.
- C uses the circumference of the disk.
- D uses the final radius 6 for the length of the cone.

**4. C** — The radius grows from 0 to 6. A thin ring opens into a strip of length $2\pi r$ and width $dr$.

- A counts the entire inner disk at each step.
- B uses the diameter 12 as the final radius.
- D gives every ring the outer circumference.

**5. B** — The arc length is $r\,d\theta$ and the thickness is $dr$. The radius runs from 0 to 5 and the angle runs from $0$ to $2\pi$ for one full turn.

- A sweeps only half the disk.
- C omits the radius that converts angle into arc length.
- D multiplies by the radius twice.

</details>
