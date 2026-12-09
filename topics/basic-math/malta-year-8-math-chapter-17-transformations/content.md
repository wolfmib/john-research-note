---
title: "Malta Year 8 Math Chapter 17 — Transformations"
topic: basic-math
example: malta-year-8-math-chapter-17-transformations
course: Malta Year 8 Math
status: material
created: 2026-12-09
author: Wei-Che Hung
---

# Malta Year 8 Math Chapter 17 — Transformations

**Eight cards, one idea each.**

- Look at the picture: the orange shape moves to the dashed blue shape.
- Read the example, then tap **Show working**: the working opens right under it.
- Then try **Your turn**: type the new $x$ and the new $y$, and press **Check**.
- The **±** button puts in a minus sign.

**Three moves:**

- translation: **slide**
- reflection: **flip** over a mirror line
- rotation: **turn** about a point

## 17.1 Translation

### 1. Translation: slide the shape

- A **translation** slides a shape. It does not turn or flip.
- Every corner moves the **same** number of squares across and the same number up or down.
- Right adds to $x$, left takes away. Up adds to $y$, down takes away.

![A grid. Orange triangle ABC with A at (1, 1). An arrow goes from A to A′ at (4, 3). The dashed blue triangle A′B′C′ is the same shape, 3 squares to the right and 2 squares up.](media/t01-slide.svg)

- **Example:** slide triangle ABC 3 squares right and 2 squares up.
- Where does $A(1, 1)$ go?

<details>
<summary><b>Working</b></summary>

$$
\begin{aligned} x &= 1 + 3 \\ &= 4 \\ y &= 1 + 2 \\ &= 3 \end{aligned}
$$

$A$ goes to $\boxed{A'(4, 3)}$.

</details>

**Your turn**

The point $(2, 1)$ slides 4 squares right and 1 square up.

| Question | Answer |
|---:|---:|
| $\text{new } x$ | ? |
| $\text{new } y$ | ? |

### 2. Translation by a column vector

- A column vector is a short way to write a slide: $\begin{pmatrix} 3 \\ -2 \end{pmatrix}$.
- The **top** number moves across: plus is right, minus is left.
- The **bottom** number moves up or down: plus is up, minus is down.

![A grid. Orange triangle ABC with A at (−6, 3). An arrow goes from A to A′ at (−3, 1). The dashed blue triangle A′B′C′ is 3 squares to the right and 2 squares down.](media/t02-vector.svg)

- **Example:** translate triangle ABC by $\begin{pmatrix} 3 \\ -2 \end{pmatrix}$.
- Where does $A(-6, 3)$ go?

<details>
<summary><b>Working</b></summary>

- Top 3: 3 squares right.
- Bottom −2: 2 squares down.

$$
\begin{aligned} x &= -6 + 3 \\ &= -3 \\ y &= 3 - 2 \\ &= 1 \end{aligned}
$$

$A$ goes to $\boxed{A'(-3, 1)}$.

</details>

**Your turn**

Translate the point $(-1, 4)$ by $\begin{pmatrix} 2 \\ -3 \end{pmatrix}$.

| Question | Answer |
|---:|---:|
| $\text{new } x$ | ? |
| $\text{new } y$ | ? |

## 17.2 Reflection

### 3. Reflection in the y-axis

- A **reflection** flips a shape over a mirror line.
- Each corner ends up the **same distance** from the mirror, on the other side.
- Mirror = the $y$-axis: $x$ changes sign, $y$ stays the same.

![A grid. The y-axis is drawn as a dashed green mirror. Orange triangle ABC is on the right with B at (5, 1). The dashed blue triangle A′B′C′ is its mirror image on the left, with B′ at (−5, 1).](media/t03-mirror-y.svg)

- **Example:** reflect triangle ABC in the $y$-axis.
- Where does $B(5, 1)$ go?

<details>
<summary><b>Working</b></summary>

- $B$ is 5 squares right of the mirror, so $B'$ is 5 squares left of it.
- The height does not change.

$$
\begin{aligned} x &= -5 \\ y &= 1 \end{aligned}
$$

$B$ goes to $\boxed{B'(-5, 1)}$.

</details>

**Your turn**

Reflect the point $(4, 1)$ in the $y$-axis.

| Question | Answer |
|---:|---:|
| $\text{new } x$ | ? |
| $\text{new } y$ | ? |

### 4. Reflection in the x-axis

- Mirror = the $x$-axis: the shape flips **upside down**.
- $y$ changes sign, $x$ stays the same.

![A grid. The x-axis is drawn as a dashed green mirror. Orange triangle ABC is above it with C at (−4, 4). The dashed blue triangle A′B′C′ is its mirror image below, with C′ at (−4, −4).](media/t04-mirror-x.svg)

- **Example:** reflect triangle ABC in the $x$-axis.
- Where does $C(-4, 4)$ go?

<details>
<summary><b>Working</b></summary>

- $C$ is 4 squares above the mirror, so $C'$ is 4 squares below it.
- It stays at the same $x$.

$$
\begin{aligned} x &= -4 \\ y &= -4 \end{aligned}
$$

$C$ goes to $\boxed{C'(-4, -4)}$.

</details>

**Your turn**

Reflect the point $(-5, 2)$ in the $x$-axis.

| Question | Answer |
|---:|---:|
| $\text{new } x$ | ? |
| $\text{new } y$ | ? |

### 5. Reflection in the line x = 2

- The line $x = 2$ is the **up-and-down line** through 2 on the $x$-axis.
- Count the squares from the corner to the mirror.
- Count the same number of squares on the other side. $y$ stays the same.

![A grid. A dashed green mirror line goes straight up through 2 on the x-axis. Orange triangle ABC is to its right with B at (5, 1). The dashed blue triangle A′B′C′ is its mirror image on the left, with B′ at (−1, 1).](media/t05-mirror-x2.svg)

- **Example:** reflect triangle ABC in the line $x = 2$.
- Where does $B(5, 1)$ go?

<details>
<summary><b>Working</b></summary>

$B$ is 3 squares right of the mirror, so $B'$ is 3 squares left of it.

$$
\begin{aligned} \text{squares to the mirror} &= 5 - 2 \\ &= 3 \\ x &= 2 - 3 \\ &= -1 \end{aligned}
$$

$B$ goes to $\boxed{B'(-1, 1)}$.

</details>

**Your turn**

Reflect the point $(0, 3)$ in the line $x = 2$.

| Question | Answer |
|---:|---:|
| $\text{new } x$ | ? |
| $\text{new } y$ | ? |

## 17.3 Rotation

### 6. Rotation of 180° about (0, 0)

- A **rotation** turns a shape around a centre point. Here the centre is $(0, 0)$.
- A half turn is $180^\circ$. Clockwise or anticlockwise gives the same answer.
- Both numbers change sign.

![A grid with a green dot at (0, 0) and a curved green arrow for a half turn. Orange triangle ABC is top right with B at (5, 1). The dashed blue triangle A′B′C′ is bottom left, upside down, with B′ at (−5, −1).](media/t06-turn-180.svg)

- **Example:** rotate triangle ABC $180^\circ$ about $(0, 0)$.
- Where does $B(5, 1)$ go?

<details>
<summary><b>Working</b></summary>

Change the sign of both numbers.

$$
\begin{aligned} x &= -5 \\ y &= -1 \end{aligned}
$$

$B$ goes to $\boxed{B'(-5, -1)}$.

</details>

**Your turn**

Rotate the point $(2, -4)$ by $180^\circ$ about $(0, 0)$.

| Question | Answer |
|---:|---:|
| $\text{new } x$ | ? |
| $\text{new } y$ | ? |

### 7. Rotation of 90° clockwise about (0, 0)

- A quarter turn, the way the hands of a clock move.
- Swap the two numbers, then change the sign of the **second** one.
- Check with the picture: a corner top right ends up bottom right.

![A grid with a green dot at (0, 0) and a curved green arrow turning a quarter turn clockwise. Orange triangle ABC is top right with B at (5, 1). The dashed blue triangle A′B′C′ is bottom right, with B′ at (1, −5).](media/t07-turn-90-clockwise.svg)

- **Example:** rotate triangle ABC $90^\circ$ clockwise about $(0, 0)$.
- Where does $B(5, 1)$ go?

<details>
<summary><b>Working</b></summary>

- Swap: $(5, 1)$ becomes $(1, 5)$.
- Change the sign of the second number.

$$
\begin{aligned} x &= 1 \\ y &= -5 \end{aligned}
$$

$B$ goes to $\boxed{B'(1, -5)}$.

</details>

**Your turn**

Rotate the point $(2, 4)$ by $90^\circ$ clockwise about $(0, 0)$.

| Question | Answer |
|---:|---:|
| $\text{new } x$ | ? |
| $\text{new } y$ | ? |

### 8. Rotation of 90° anticlockwise about (0, 0)

- A quarter turn the **other** way, against the clock.
- Swap the two numbers, then change the sign of the **first** one.
- Check with the picture: a corner top right ends up top left.

![A grid with a green dot at (0, 0) and a curved green arrow turning a quarter turn anticlockwise. Orange triangle ABC is top right with B at (5, 1). The dashed blue triangle A′B′C′ is top left, with B′ at (−1, 5).](media/t08-turn-90-anticlockwise.svg)

- **Example:** rotate triangle ABC $90^\circ$ anticlockwise about $(0, 0)$.
- Where does $B(5, 1)$ go?

<details>
<summary><b>Working</b></summary>

- Swap: $(5, 1)$ becomes $(1, 5)$.
- Change the sign of the first number.

$$
\begin{aligned} x &= -1 \\ y &= 5 \end{aligned}
$$

$B$ goes to $\boxed{B'(-1, 5)}$.

</details>

**Your turn**

Rotate the point $(4, 2)$ by $90^\circ$ anticlockwise about $(0, 0)$.

| Question | Answer |
|---:|---:|
| $\text{new } x$ | ? |
| $\text{new } y$ | ? |
