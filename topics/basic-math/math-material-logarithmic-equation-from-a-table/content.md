---
title: "Math Material — Find a Logarithmic Equation from a Table"
topic: basic-math
example: math-material-logarithmic-equation-from-a-table
course: Math Material
status: material
created: 2026-12-28
author: Wei-Che Hung
---

# Math Material — Find a Logarithmic Equation from a Table

Find a logarithmic equation that fits all five points.

![The original table. x, 2, 4, 8, 16, 32. y, 1, 3, 5, 7, 9](media/log214-given.svg)

## 1. Make the inputs equally spaced

- Each time $x$ doubles, $y$ increases by two. This suggests using a base-two logarithm.
- Ask which power of two gives each input. For instance, $8=2^3$, so the middle row under 8 is 3.

![One extra row. x, 2, 4, 8, 16, 32. log₂ x, 1, 2, 3, 4, 5. y, 1, 3, 5, 7, 9](media/log214-powers.svg)

<details>
<summary><b>Working</b></summary>

**1. Read the new coordinates.** Let $u=\log_2 x$. The first two points in the $u,y$ plane are $(1,1)$ and $(2,3)$.

**2. Find the gradient.** Each step of one in $u$ adds two to $y$.

$$
\begin{aligned}
m&=\frac{3-1}{2-1} \\
&=2
\end{aligned}
$$

**3. Find the intercept.** Start with the straight line in $u$. Substitute the first point.

$$
\begin{aligned}
y&=mu+c \\
y&=2u+c \\
1&=2(1)+c \\
c&=-1
\end{aligned}
$$

**4. Return to the original variable.** Replace $u$ with the power of two that gives $x$.

$$
\begin{aligned}
y&=2u-1 \\
y&=\boxed{2\log_2 x-1}
\end{aligned}
$$

**5. Check the table.** At $x=16$, the exponent is four.

$$
\begin{aligned}
y&=2\log_2 16-1 \\
&=2(4)-1 \\
&=7
\end{aligned}
$$

The same rule doubles every number in the middle row and subtracts one. That gives all five outputs, $1,3,5,7,9$.

</details>
