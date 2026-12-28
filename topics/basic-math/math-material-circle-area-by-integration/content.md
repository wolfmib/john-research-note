---
title: "Math Material — Circle Area by Integration"
topic: basic-math
example: math-material-circle-area-by-integration
course: Math Material
status: material
created: 2026-12-28
author: Wei-Che Hung
---

# Math Material — Circle Area by Integration

Start with a radius and a right triangle. Build one quarter of a disk, then compare the result with thin rings.

## 1. Start with one quarter

- A **radius** $R$ is the distance from the centre to the circle. Put the centre at the origin.
- A **quadrant** is one of the four regions made by the axes. In the first quadrant both coordinates are nonnegative.
- A **leg** is one of the two sides forming the right angle of a right triangle.
- Write $Q$ for the shaded area. Reflections make four equal pieces.

![First quadrant. radius R, area Q, 4 equal parts. The upper right quarter is shaded.](media/area-quarters.svg)

**Example:** Find the circle equation and the fraction of the disk in the first quadrant.

<details>
<summary><b>Working</b></summary>

The horizontal and vertical legs have lengths $x$ and $y$. Apply Pythagoras to the radius.

$$
\begin{aligned}
x^2+y^2&=R^2
\end{aligned}
$$

The four quarters fill the disk, so the shaded fraction is

$$
\begin{aligned}
A&=4Q \\
\frac{Q}{A}&=\boxed{\frac14}
\end{aligned}
$$

</details>

**Your turn**

A point lies on a circle with radius 7. Find $x^2+y^2$.

![Distance. R = 7, (x, y), on the circle. Right triangle inside the first quadrant.](media/area-radius.svg)

| Question | Answer |
|---:|---:|
| $x^2+y^2$ | ? |

<details>
<summary><b>Answer</b></summary>

Use the squared distance to the centre.

$$
\begin{aligned}
x^2+y^2&=7^2 \\
&=\boxed{49}
\end{aligned}
$$

</details>

## 2. Find the height of the arc

- An **arc** is part of the curved edge of a circle.
- The **upper semicircle** is the half at or above the horizontal axis.
- For each position $x$, use the nonnegative square root to find the height.

![Upper arc. R = 5, x = 3, y = ?. Right triangle inside the first quadrant.](media/area-height.svg)

**Example:** Write the height in terms of the radius and horizontal position. Evaluate it at the marked point.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
x^2+y^2&=R^2 \\
y^2&=R^2-x^2 \\
y&=\sqrt{R^2-x^2}
\end{aligned}
$$

The negative root would put the point below the axis.

$$
\begin{aligned}
y&=\sqrt{5^2-3^2} \\
&=\sqrt{16} \\
&=\boxed{4}
\end{aligned}
$$

</details>

**Your turn**

Find the height at the marked point.

![Upper arc. R = 13, x = 5, y = ?. Right triangle inside the first quadrant.](media/area-height-turn.svg)

| Question | Answer |
|---:|---:|
| $y$ | ? |

<details>
<summary><b>Answer</b></summary>

$$
\begin{aligned}
y&=\sqrt{13^2-5^2} \\
&=\sqrt{169-25} \\
&=\sqrt{144} \\
&=\boxed{12}
\end{aligned}
$$

</details>

## 3. Build a vertical strip

- A **strip** is a narrow rectangle with its base on the horizontal axis. Its height comes from the arc.
- For a small width $\Delta x$, the rectangle approximates a slice of the disk. In the integral we write the width as $dx$.

![One slice. R = 5, x = 3, width 0.1. One narrow vertical rectangle under the arc.](media/area-strip.svg)

**Example:** Use the height from the previous example. Estimate the slice area.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
\Delta A&\approx y\,\Delta x \\
&\approx4(0.1) \\
&\approx\boxed{0.4}
\end{aligned}
$$

In the limit the area element is

$$
\begin{aligned}
dA&=\sqrt{R^2-x^2}\,dx
\end{aligned}
$$

</details>

**Your turn**

Use a rectangle at the marked input. Estimate its area in square units.

![One slice. R = 10, x = 6, width 0.25. One narrow vertical rectangle under the arc.](media/area-strip-turn.svg)

| Question | Answer |
|---:|---:|
| $\Delta A$ | ? |

<details>
<summary><b>Answer</b></summary>

$$
\begin{aligned}
y&=\sqrt{10^2-6^2} \\
&=8
\end{aligned}
$$

$$
\begin{aligned}
\Delta A&\approx8(0.25) \\
&\approx\boxed{2}
\end{aligned}
$$

</details>

## 4. Choose the limits

- An **integral** adds the areas of strips as their widths approach zero.
- Its **limits** are the starting and ending inputs. For vertical strips, read them on the horizontal axis.

![Sweep right. centre line, to the edge, area Q. Midpoint rectangles approximate a quarter disk.](media/area-bounds.svg)

**Example:** Set up the area of one quarter for any positive radius.

<details>
<summary><b>Working</b></summary>

The first strip starts at $x=0$. Its height is the radius.

The last position is $x=R$. Here the height is zero.

$$
\begin{aligned}
Q&=\int_0^R y\,dx \\
&=\boxed{\int_0^R\sqrt{R^2-x^2}\,dx}
\end{aligned}
$$

</details>

**Your turn**

A disk has diameter 26. The diameter spans the disk through its centre. Find the upper limit $b$ for the quarter disk.

![Right endpoint. diameter 26, 0 to b, height zero. Thin vertical strips approximate the quarter disk.](media/area-bounds-turn.svg)

| Question | Answer |
|---:|---:|
| $b$ | ? |

<details>
<summary><b>Answer</b></summary>

The upper limit is the positive horizontal intercept. It is one radius from the centre.

$$
\begin{aligned}
2R&=26 \\
R&=13 \\
b&=\boxed{13}
\end{aligned}
$$

</details>

## 5. Replace the position by an angle

- A **radian** is the angle at the centre for an arc as long as the radius. A full turn measures $2\pi$ radians.
- A **substitution** changes the variable in the integral. Measure $\theta$ from the upward vertical to the radius, in radians.
- The triangle shows the same angle at its top because its vertical side is parallel to the vertical axis.
- The horizontal leg lies opposite this angle. The vertical leg lies alongside it.

![Right triangle. radius R, x opposite, y adjacent. The angle at the upper vertex is opposite the horizontal leg.](media/area-angle.svg)

**Example:** Express the height, width and both endpoints using this angle.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
\sin\theta&=\frac{x}{R} \\
x&=R\sin\theta \\
y&=R\cos\theta
\end{aligned}
$$

Check the square root directly. Cosine is nonnegative throughout the first quadrant.

$$
\begin{aligned}
y&=\sqrt{R^2-R^2\sin^2\theta} \\
&=R\sqrt{1-\sin^2\theta} \\
&=R\sqrt{\cos^2\theta} \\
&=R\cos\theta
\end{aligned}
$$

The radius stays constant. The derivative of sine in radians is cosine. This changes the width as well.

$$
\begin{aligned}
\frac{dx}{d\theta}&=R\cos\theta \\
dx&=R\cos\theta\,d\theta
\end{aligned}
$$

At the top, $x=0$ gives $\theta=0$. At the right edge, $x=R$ gives $\theta=\pi/2$. This is a quarter turn.

Multiply the height by the new width. One cosine comes from each.

$$
\begin{aligned}
Q&=\int_0^{\pi/2}(R\cos\theta)^2\,d\theta \\
&=\boxed{R^2\int_0^{\pi/2}\cos^2\theta\,d\theta}
\end{aligned}
$$

</details>

**Your turn**

At $\theta=\pi/6$ the radius is 18. Find the horizontal position.

![Position. R = 18, θ = π/6, x = ?. The angle at the upper vertex is opposite the horizontal leg.](media/area-angle-turn.svg)

| Question | Answer |
|---:|---:|
| $x$ | ? |

<details>
<summary><b>Answer</b></summary>

Use the opposite leg. The angle is 30°, whose sine is one half.

$$
\begin{aligned}
x&=18\sin(\pi/6) \\
&=18\cdot\frac12 \\
&=\boxed{9}
\end{aligned}
$$

</details>

## 6. Remove the square

- A **unit circle** is a circle of radius one.
- An **identity** holds for every allowed angle. The double-angle identity turns a square into a constant plus a cosine.
- The dashed line marks the constant part of the curve. The **integrand** is the expression being integrated.

![Cosine squared descends from one to zero across a quarter turn. A quarter turn of cosine squared](media/area-double.svg)

**Example:** Rewrite $\cos^2\theta$ so that both terms are easy to integrate.

<details>
<summary><b>Working</b></summary>

Use the cosine addition rule with the same angle twice.

$$
\begin{aligned}
\cos(2\theta)&=\cos^2\theta-\sin^2\theta
\end{aligned}
$$

On the unit circle the squared coordinates add to one. Replace $\sin^2\theta$ by $1-\cos^2\theta$.

$$
\begin{aligned}
\cos(2\theta)&=2\cos^2\theta-1 \\
2\cos^2\theta&=1+\cos(2\theta) \\
\cos^2\theta&=\boxed{\frac{1+\cos(2\theta)}2}
\end{aligned}
$$

</details>

**Your turn**

For radius 8, write the transformed integrand as $k[1+\cos(2\theta)]$. Find $k$.

![Cosine squared descends from one to zero across a quarter turn. Scale the height by R²](media/area-factor.svg)

| Question | Answer |
|---:|---:|
| $k$ | ? |

<details>
<summary><b>Answer</b></summary>

Multiply both terms of the identity by the squared radius.

$$
\begin{aligned}
8^2\cos^2\theta&=64\cdot\frac{1+\cos(2\theta)}2 \\
&=32[1+\cos(2\theta)] \\
k&=\boxed{32}
\end{aligned}
$$

</details>

## 7. Evaluate the quarter area

- An **antiderivative** gives the integrand when differentiated. Evaluate it at the upper limit and subtract its value at the lower limit.
- Differentiating $\sin(2\theta)$ brings out a factor of two. Divide by two when integrating $\cos(2\theta)$.

![Quarter turn. θ from 0, to π/2, area Q. The arc runs from the top to the right intercept.](media/area-quarter.svg)

**Example:** Find the exact area of the first quadrant of the disk.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
Q&=R^2\int_0^{\pi/2}\frac{1+\cos(2\theta)}2\,d\theta
\end{aligned}
$$

The constant term gives half the angle. For the other term, check the factor of one quarter by differentiating.

$$
\begin{aligned}
\frac{d}{d\theta}\frac{\sin(2\theta)}4&=\frac{2\cos(2\theta)}4 \\
&=\frac{\cos(2\theta)}2
\end{aligned}
$$

$$
\begin{aligned}
Q&=R^2\left[\frac{\theta}{2}+\frac{\sin(2\theta)}4\right]_0^{\pi/2}
\end{aligned}
$$

Both sine terms vanish. At the top limit the argument is $\pi$, and at the bottom it is zero.

$$
\begin{aligned}
Q&=R^2\left(\frac{\pi}{4}-0\right) \\
&=\boxed{\frac{\pi R^2}{4}}
\end{aligned}
$$

</details>

**Your turn**

For radius 10, express the quarter area as $k\pi$. Find $k$.

![One quarter. R = 10, area kπ, k = ?. Thin vertical strips approximate the quarter disk.](media/area-quarter-turn.svg)

| Question | Answer |
|---:|---:|
| $k$ | ? |

<details>
<summary><b>Answer</b></summary>

$$
\begin{aligned}
Q&=\frac{\pi(10)^2}{4} \\
&=25\pi \\
k&=\boxed{25}
\end{aligned}
$$

</details>

## 8. Recover the whole disk

- Reflect the first quarter across both axes. The four equal areas give the whole disk.
- **Concentric rings** share a centre. They offer a second way to add up the same area.

![Two methods. radius R, 4 quarters, thin rings. Concentric rings inside the circle.](media/area-rings.svg)

**Example:** Show that vertical strips and thin rings give the same total area.

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned}
A&=4Q \\
&=4\cdot\frac{\pi R^2}{4} \\
&=\pi R^2
\end{aligned}
$$

A ring of radius $r$ has circumference $2\pi r$. Multiply by its thickness $dr$, then add from the centre to the outer edge.

$$
\begin{aligned}
A&=\int_0^R 2\pi r\,dr \\
&=[\pi r^2]_0^R \\
&=\boxed{\pi R^2}
\end{aligned}
$$

</details>

**Your turn**

A disk has radius 6 cm. Use its four quarters to find the total area in square centimetres to one decimal place.

![Whole disk. R = 6 cm, four quarters, area ?. The upper right quarter is shaded.](media/area-whole.svg)

| Question | Answer |
|---:|---:|
| $A$ | ? |

<details>
<summary><b>Answer</b></summary>

$$
\begin{aligned}
Q&=\frac{\pi(6)^2}{4} \\
&=9\pi
\end{aligned}
$$

$$
\begin{aligned}
A&=4(9\pi) \\
&=36\pi \\
&\approx\boxed{113.1}\text{ cm}^2
\end{aligned}
$$

</details>
