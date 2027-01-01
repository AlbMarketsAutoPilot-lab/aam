// Algebra 1 Topic 10: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { curves, tab } from "./pics";

const rt = (h: number, k: number, a = 1, g = 1) => (x: number) => (g * (x - h) < -1e-9 ? NaN : k + a * Math.sqrt(Math.abs(x - h)));

export const INTRO10 = intros({
  gsr: `
# Find the start first
The graph of a **square root function** f(x) = a√(x − h) + k starts at the point (h, k) and goes to the right.
- Under the root stands 0 at x = h. That is the start.
- a positive: the graph goes up. a negative: it goes down.
- From the start, 1 to the right changes the height by a. 4 to the right changes it by 2a, 9 to the right by 3a.
#example Example 1: The simplest one
f(x) = √x starts at (0, 0) and goes through (1, 1) and (4, 2).
#example Example 2: A move
f(x) = √(x − 20) + 30 starts at (20, 30). f(x) = √(x + 20) − 30 starts at (−20, −30).
#example Example 3: Down and stretched
f(x) = −2√(x + 3) + 4. The start is (−3, 4). 1 to the right, the height is 2. 4 to the right, it is 0.
#example Example 4: A value
f(x) = 10√(x − 20) + 7. For x = 56, under the root stands 36. So f(56) = 10 × 6 + 7 = 67.
#example Example 5: Where is it 0?
20√(x − 5) − 220 = 0. So the root is 11, and x − 5 = 121. That gives x = 126.
#example Example 6: Find the rule
The start is (20, 30), and (29, 51) is on the graph. 9 to the right is a root of 3. The height changes by 21. So a = 7, and f(x) = 7√(x − 20) + 30.
#example Example 7: Another point
A square root graph starts at (20, −40) and goes through (36, 0). At which x is f(x) = 80?
1. From the start, x changes by 16. So the root is 4.
2. The height changes by 40. So a = 10.
3. For the height 80, the change is 120. So the root must be 12.
4. Under the root stands 144. So x = 20 + 144 = 164.
#watch Watch out
√(x + 20) starts at **−20**. And the graph is not a straight line.
#check Check yourself
Put the x of the start in. Is the root 0?
#sum Remember
- Start (h, k). Then steps of 1, 4 and 9.`,
  dre: `
# What may stand under the root?
A negative number has no real square root. So:
- **Domain**: what stands under the root must be at least 0. Solve this inequality.
- **Range**: the root is 0 or more. Then look at the factor in front and the number at the end.
#example Example 1: The domain
f(x) = √(x − 20). x − 20 ≥ 0, so x ≥ 20.
#example Example 2: With a number in front of x
f(x) = √(10x + 70). 10x + 70 ≥ 0, so x ≥ −7.
#example Example 3: A negative number in front of x
f(x) = √(−10x + 70). −10x ≥ −70. Divide by −10, and turn the sign: x ≤ 7.
#example Example 4: The range
f(x) = 20√(x − 3) + 50. 20 times the root is 0 or more. So the range is y ≥ 50.
#example Example 5: Down
f(x) = −20√(x − 3) + 50. Now it is 0 or less. So the range is y ≤ 50.
#example Example 6: A root in the denominator
f(x) = 7/√(x − 20). The root must not be 0. So the domain is x > 20.
#example Example 7: Two missing numbers
f(x) = −10√(2x + b) + c has the domain x ≥ −30 and the range y ≤ 55. What is f(20)?
1. At the border x = −30, the root is 0: −60 + b = 0, so b = 60.
2. There the value is c. So c = 55.
3. For x = 20, under the root stands 40 + 60 = 100. The root is 10.
4. f(20) = −10 × 10 + 55 = −45.
#watch Watch out
The number at the end changes the range, not the domain.
#check Check yourself
Put the border into the function. The root must be 0.
#sum Remember
- Domain: under the root at least 0. Range: from the last number, up or down.`,
  drg: `
# Read the start and the direction
A square root graph has a **start**. Read two things:
- Does it go to the right or to the left? That gives the **domain**.
- Does it go up or down? That gives the **range**.
#example Example 1: Right and up
This graph starts at (−2, −1). It goes right and up. Domain: x ≥ −2. Range: y ≥ −1.
#example Example 2: Left and down
This graph starts at (3, 2). It goes left and down. Domain: x ≤ 3. Range: y ≤ 2.
#example Example 3: Two ends
A piece of a graph goes from (10, 30) to (19, 60), with filled dots. Domain: 10 ≤ x ≤ 19. Range: 30 ≤ y ≤ 60.
#example Example 4: An open circle
If (19, 60) is an open circle, it does not belong to the graph: 10 ≤ x < 19 and 30 ≤ y < 60.
#example Example 5: A moved graph
f starts at (20, 30). g(x) = f(x − 7) + 40 is 7 to the right and 40 up. So g starts at (27, 70).
#example Example 6: Where is it positive?
In Example 2, the graph meets the x-axis at x = −1. It falls to the left. So f(x) ≥ 0 for −1 ≤ x ≤ 3.
#example Example 7: The range of another function
f starts at (20, 30) and goes up. g(x) = −20f(x) + c has the range y ≤ 77. What is c?
1. The start has the height 30. In g, it becomes −20 × 30 + c = −600 + c.
2. f goes up. Multiplied by −20, it goes down. So the start is the highest point of g.
3. −600 + c = 77.
4. c = 677.
#watch Watch out
Domain: read x. Range: read y. Do not switch them.
#check Check yourself
Take one more point of the graph. Does it fit both inequalities?
#sum Remember
- Start and direction give domain and range.`,
  arc: `
# From the first point to the last
The **average rate of change** from x = a to x = b is
**(f(b) − f(a)) ÷ (b − a)**.
It tells how much the height changes on average when x grows by 1.
#example Example 1: Two points of a graph
From (20, 30) to (25, 80): the height changes by 50, and x by 5. The rate is 10.
#example Example 2: A falling graph
From (20, 80) to (30, 20): −60 ÷ 10 = −6.
#example Example 3: From the curve
This graph goes through (0, 0), (1, 2) and (4, 4). From x = 0 to x = 1, the rate is 2. From x = 1 to x = 4, it is 2/3. The curve becomes less and less steep.
#example Example 4: With a unit
A blog has 30 readers after 2 weeks and 75 readers after 11 weeks. 45 ÷ 9 = 5. So it gains 5 readers each week on average.
#example Example 5: Two functions
From x = 0 to x = 10, f changes by 90 and g by −20. The rates are 9 and −2. The difference is 11.
#example Example 6: With a rule
f(x) = 20√x. f(25) = 100 and f(100) = 200. The rate is 100 ÷ 75 = 4/3.
#example Example 7: Two parts together
From x = 10 to x = 30, the rate is 11. From x = 30 to x = 40, it is −10. What is it from x = 10 to x = 40?
1. In the first part, f changes by 20 × 11 = 220.
2. In the second part, it changes by 10 × (−10) = −100.
3. Together: 120. x changes by 30.
4. The rate is 120 ÷ 30 = 4. The middle of 11 and −10 would be wrong, because the parts are not equally wide.
#watch Watch out
Divide the change of **y** by the change of **x**, not the other way around.
#check Check yourself
Does the graph go up? Then the rate is positive.
#sum Remember
- Change of the height ÷ change of x.`,
  cbr: `
# The root that undoes a cube
The **cube root** ∛a is the number whose third power is a.
- ∛1,000 = 10, because 10 × 10 × 10 = 1,000.
- A negative number has a cube root, too: ∛(−1,000) = −10.
Cubes: 1, 8, 27, 64, 125, 216, 343, 512, 729, 1,000.
#example Example 1: Values
7 × ∛1,000 + ∛(−8,000) = 70 − 20 = 50.
#example Example 2: Simplify
Look for a **cube** as a factor. ∛2,000 = ∛(1,000 × 2) = 10∛2.
#example Example 3: Letters
Divide the exponent by 3. ∛(1,000x¹²) = 10x⁴.
#example Example 4: A letter stays
∛(1,000x¹³) = 10x⁴ × ∛x, because x¹³ = x¹² × x.
#example Example 5: An equation
(x − 20)³ = −1,000. So x − 20 = −10, and x = 10. There is only one solution.
#example Example 6: Multiply
∛20 × ∛50 = ∛1,000 = 10.
#example Example 7: One root for a sum
∛10,000 − ∛270 = ∛n. What is n?
1. 10,000 = 1,000 × 10, so the first root is 10∛10.
2. 270 = 27 × 10, so the second one is 3∛10.
3. The difference is 7∛10.
4. Back under the root: 7³ × 10 = 3,430. So n = 3,430.
#watch Watch out
∛1,000 is not 1,000 ÷ 3. And in front goes the **root** of the cube, 10, not 1,000.
#check Check yourself
Take the third power of your result.
#sum Remember
- Three equal factors come out as one.`,
  gcr: `
# A graph without a start
The graph of f(x) = a∛(x − h) + k goes on to **both** sides. Its **middle** is (h, k).
- a positive: it rises everywhere. a negative: it falls everywhere.
- From the middle, 1 to the right changes the height by a, and 8 to the right by 2a. To the left, it is the opposite.
#example Example 1: The simplest one
f(x) = ∛x goes through (−8, −2), (−1, −1), (0, 0), (1, 1) and (8, 2).
#example Example 2: The middle
f(x) = 7∛(x − 20) + 30 has the middle (20, 30).
#example Example 3: From the graph to the rule
The middle is (1, 2), and 1 to the right the graph is 3 lower. So f(x) = −3∛(x − 1) + 2.
#example Example 4: A value
f(x) = 20∛(x + 7) + 5. For x = −132, under the root stands −125. So f(−132) = 20 × (−5) + 5 = −95.
#example Example 5: Find a
The middle is (20, 30), and (47, 90) is on the graph. 27 to the right is a root of 3, and the height changes by 60. So a = 20.
#example Example 6: Less than 0
f(x) = 10∛(x − 4) − 30. It is 0 when the root is 3, at x = 31. The graph rises. So f(x) is less than 0 for x < 31.
#example Example 7: Where is the x-axis?
The middle is (20, −70), and the graph goes through (28, −50). At which x does it cross the x-axis?
1. 8 to the right is a root of 2. The height changes by 20. So a = 10.
2. On the x-axis: 10∛(x − 20) − 70 = 0. So the root is 7.
3. Under the root stands 7³ = 343.
4. x = 20 + 343 = 363.
#watch Watch out
Do not look for a start. A cube root exists for every number.
#check Check yourself
Put the x of the middle in. Is the root 0?
#sum Remember
- Middle (h, k). Then steps of 1, 8 and 27.`,
  drx: `
# Which heights are reached?
Look at the whole graph:
- **Linear and cube root**: every x and every y.
- **Square root**: a start, so one border for x and one for y.
- **Parabola and absolute value**: every x, and one border for y, at the turning point.
- **Exponential**: every x. The heights come closer and closer to a level, but never reach it.
#example Example 1: A parabola
This graph has the vertex (1, −3) and opens up. Domain: all real numbers. Range: y ≥ −3.
#example Example 2: An exponential graph
This graph comes closer and closer to the height −2. Range: y > −2. The level itself is not reached.
#example Example 3: An absolute value
f(x) = −20|x − 7| + 90. The corner is (7, 90), and the graph opens down. Range: y ≤ 90.
#example Example 4: A cube root
f(x) = 50∛(x + 4) − 11. Domain and range: all real numbers.
#example Example 5: A piece with ends
From an open circle at (20, 40) to a dot at (30, 90): domain 20 < x ≤ 30, range 40 < y ≤ 90.
#example Example 6: The range of another function
f has the range y ≥ 30. Then g(x) = −10f(x) + 7 has the range y ≤ −293: −10 × 30 + 7 = −293, and the sign turns.
#example Example 7: The level helps
f(x) = a × b^(x) + k has the range y > 50. f(0) = 57 and f(1) = 120. What is f(2)?
1. The level is k = 50.
2. f(0) = a + 50 = 57, so a = 7.
3. f(1) = 7b + 50 = 120, so 7b = 70 and b = 10.
4. f(2) = 7 × 100 + 50 = 750.
#watch Watch out
"Never reached" needs < or >, and not ≤ or ≥.
#check Check yourself
Ask: is there a lowest or a highest point? Does it belong to the graph?
#sum Remember
- Domain: x. Range: y. Look at turning points, starts and levels.`,
  trf: `
# Move a graph, change the rule
For every function f:
- g(x) = f(x) + 20: 20 up. g(x) = f(x) − 20: 20 down.
- g(x) = f(x − 20): 20 to the **right**. g(x) = f(x + 20): 20 to the **left**.
#example Example 1: A root
f(x) = √x, moved 20 right and 30 up: g(x) = √(x − 20) + 30.
#example Example 2: It does not start at the origin
f(x) = ∛(x − 20) + 30, moved 50 left and 10 down. Replace x by x + 50: g(x) = ∛(x + 30) + 20.
#example Example 3: From a graph
The point (0, 1) of f goes to (3, 3) of g. That is 3 right and 2 up. So g(x) = f(x − 3) + 2.
#example Example 4: From a table
f(27) = 64. What is g(20) for g(x) = f(x + 7) − 14? g(20) = f(27) − 14 = 50.
#example Example 5: Domain and range
f has the domain 10 ≤ x ≤ 30. g(x) = f(x − 50) has the domain 60 ≤ x ≤ 80. The range stays the same.
#example Example 6: In standard form
f(x) = x² + 20x, moved 10 to the right: (x − 10)² + 20(x − 10) = x² − 20x + 100 + 20x − 200 = x² − 100.
#example Example 7: How far does it move?
The graph of f(x) = x² − 40x + 430 moves to the graph of g(x) = x² + 20x + 183. How many units up?
1. The axis of f is x = 20, and f(20) = 400 − 800 + 430 = 30.
2. The axis of g is x = −10, and g(−10) = 100 − 200 + 183 = 83.
3. The vertex goes from (20, 30) to (−10, 83).
4. That is 30 left and 53 up.
#watch Watch out
Do not compare only the last numbers, 430 and 183. They are the heights at x = 0.
#check Check yourself
Follow one point. Put its new x into g.
#sum Remember
- Next to x: left and right, against the sign. At the end: up and down.`,
  rfl: `
# Which sign changes?
- g(x) = −f(x): the heights change their signs. That is a reflection over the **x-axis**.
- g(x) = f(−x): the x-values change their signs. That is a reflection over the **y-axis**.
- g(x) = −f(−x): both change. That is a reflection over both axes.
#example Example 1: A point
(20, −30) is on the graph of f. On −f(x) it is (20, 30). On f(−x) it is (−20, −30). On −f(−x) it is (−20, 30).
#example Example 2: A root
f(x) = 20√(x + 7) + 30. Over the y-axis: 20√(−x + 7) + 30.
#example Example 3: The whole value
Over the x-axis, every term changes its sign: −20√(x + 7) − 30.
#example Example 4: A polynomial
f(x) = x³ + 20x² − 30x + 40. f(−x) = −x³ + 20x² + 30x + 40. Only the terms with x and x³ change.
#example Example 5: The same graph again
f(x) = x² + 50. f(−x) is the same. So the graph is its own mirror image over the y-axis.
#example Example 6: Domain and range
f has the domain −20 ≤ x ≤ 70. f(−x) has the domain −70 ≤ x ≤ 20. Every border changes its sign, and the order turns around.
#example Example 7: Two values
f(x) = x³ + 20x² + 7x + 30 and g(x) = −f(−x). What is f(10) + g(10)?
1. f(10) = 1,000 + 2,000 + 70 + 30 = 3,100.
2. f(−10) = −1,000 + 2,000 − 70 + 30 = 960. So g(10) = −960.
3. f(10) + g(10) = 3,100 − 960 = 2,140.
4. Or with the rule: g(x) = x³ − 20x² + 7x − 30. In the sum, only 2x³ + 14x stays: 2,000 + 140 = 2,140.
#watch Watch out
The minus sign in front belongs to **all** terms.
#check Check yourself
Put x = 1 into g and the right number into f.
#sum Remember
- Minus in front: over the x-axis. Minus at x: over the y-axis.`,
  dil: `
# In front of f or next to x
- g(x) = a × f(x): every **height** is multiplied by a. a > 1 is a vertical stretch, and 0 < a < 1 is a vertical shrink.
- g(x) = f(bx): every **x-value** is divided by b. b > 1 makes the graph narrower. g(x) = f(x/b) makes it b times as wide.
#example Example 1: A vertical stretch
f(x) = |x + 20| − 30. 7f(x) = 7|x + 20| − 210. Both parts are multiplied.
#example Example 2: A point
(20, 30) is on the graph of f. On 7f(x) it is (20, 210).
#example Example 3: Next to x
(20, 30) is on the graph of f. On f(10x) it is (2, 30), because 10 × 2 = 20.
#example Example 4: Wider
On f(x/10), the point (20, 30) becomes (200, 30).
#example Example 5: Both
On 7f(x/10), it becomes (200, 210).
#example Example 6: The same graph in two ways
f(x) = |x|. f(20x) = |20x| = 20 × |x|. So it is narrower, and also 20 times as high.
#example Example 7: What happens to an area?
Three points of the graph of f make a triangle with the area 50. Its base is horizontal. What is the area on the graph of g(x) = 21f(7x)?
1. The heights are multiplied by 21. So the height of the triangle is 21 times as great.
2. The x-values are divided by 7. So the base is 7 times shorter.
3. 50 × 21 ÷ 7 = 150.
#watch Watch out
A number next to x works the other way around: f(10x) makes the graph **narrower**.
#check Check yourself
Follow one point. Put its new x into g.
#sum Remember
- In front: heights × a. Next to x: x-values ÷ b.`,
  tfn: `
# One step after the other
g(x) = a × f(x − h) + k puts several steps together. A good order is:
1. Move left or right (h).
2. Stretch, shrink or reflect (a).
3. Move up or down (k).
Each step works on the result of the step before.
#example Example 1: Read the steps
g(x) = −20∛(x + 30) + 7: 30 left, reflect over the x-axis, stretch by 20, 7 up.
#example Example 2: Write the rule
√x is stretched by 20 and then moved 7 down: 20√x − 7.
#example Example 3: The order counts
√x is first moved 7 down and then stretched by 20: 20(√x − 7) = 20√x − 140.
#example Example 4: A point
(20, 30) is on the graph of f. On g(x) = 4f(x − 50) + 11, it becomes (70, 131).
#example Example 5: With a number next to x
(20, 30) on g(x) = 4f(10x) + 11: 10x = 20, so x = 2. The height is 131.
#example Example 6: Find the rule from values
f(1) = 20, f(2) = 50, g(1) = 207 and g(2) = 507. f changes by 30, and g by 300. So the factor is 10. 10 × 20 + 7 = 207. So g(x) = 10f(x) + 7.
#example Example 7: Go back
The graph of f is moved 20 up, then stretched vertically by 10, then reflected over the x-axis and at last moved 50 up. Now it goes through (3, −370). What is f(3)?
1. Undo the last step first: −370 − 50 = −420.
2. Undo the reflection: 420.
3. Undo the stretch: 420 ÷ 10 = 42.
4. Undo the first move: 42 − 20 = 22. So f(3) = 22.
#watch Watch out
A stretch also changes a move that came **before** it.
#check Check yourself
Do all steps with your answer. Do you get the point?
#sum Remember
- Forward in the given order, back in the other order.`,
  asf: `
# Add the heights
- (f + g)(x) = f(x) + g(x)
- (f − g)(x) = f(x) − g(x)
For each x, add or subtract the two values. With rules, combine like terms.
#example Example 1: Add two rules
f(x) = 20x² + 30x and g(x) = 7x² − 50x + 11. (f + g)(x) = 27x² − 20x + 11.
#example Example 2: Subtract
(f − g)(x) = 20x² + 30x − 7x² + 50x − 11 = 13x² + 80x − 11. Every sign of g changes.
#example Example 3: A value
f(x) = 20x + 1 and g(x) = −|x − 50|. (f + g)(30) = 601 − 20 = 581.
#example Example 4: From graphs
At x = 3, f has the height 40, and g has the height −15. (f − g)(3) = 40 − (−15) = 55.
#example Example 5: Profit
Income R(x) = 95x dollars, costs C(x) = 30x + 1,000 dollars. The profit is R(x) − C(x) = 65x − 1,000 dollars.
#example Example 6: An equation
f(x) = 30x + 1, g(x) = 10x − 50 and (f − g)(x) = 251. 20x + 51 = 251 gives x = 10.
#example Example 7: Sum and difference are known
(f + g)(x) = 30x + 50 and (f − g)(x) = 10x − 90. What is f(20)?
1. At x = 20, the sum is 650, and the difference is 110.
2. Add them: g(20) cancels, and two times f(20) is 760.
3. f(20) = 380.
4. Check: g(20) = 650 − 380 = 270, and 380 − 270 = 110.
#watch Watch out
In f − g, the minus sign belongs to **all** terms of g.
#check Check yourself
Put one number into f, into g and into your rule.
#sum Remember
- Add or subtract the values for the same x.`,
  mlf: `
# Multiply the values
(f · g)(x) = f(x) × g(x). For each x, multiply the two values. With rules, multiply each term of f by each term of g.
#example Example 1: Two binomials
f(x) = x + 20 and g(x) = x − 30. (f · g)(x) = x² − 30x + 20x − 600 = x² − 10x − 600.
#example Example 2: A trinomial
f(x) = x + 20 and g(x) = x² + 30x + 1. The product is x³ + 30x² + x + 20x² + 600x + 20 = x³ + 50x² + 601x + 20.
#example Example 3: A value
f(x) = 20x and g(x) = −|x − 50|. (f · g)(45) = 900 × (−5) = −4,500.
#example Example 4: From graphs
At x = 3, f has the height −20, and g has the height 15. The product is −300.
#example Example 5: Where is the product 0?
f(x) = x − 20 and g(x) = x² − 900. The product is 0 where f or g is 0: at 20, −30 and 30.
#example Example 6: Money
After x price cuts, a cap costs 50 − 2x dollars, and 100 + 20x people buy one. After 10 cuts: 30 × 300 = 9,000 dollars.
#example Example 7: A missing number
f(x) = 10x + k and g(x) = x − 20, and (f · g)(30) = 3,300. What is (f · g)(50)?
1. g(30) = 10. So f(30) = 3,300 ÷ 10 = 330.
2. 300 + k = 330, so k = 30.
3. f(50) = 530 and g(50) = 30.
4. The product is 530 × 30 = 15,900.
#watch Watch out
f · g is a **product**. It does not mean "first g, then f".
#check Check yourself
Put x = 1 into f, into g and into the product.
#sum Remember
- Multiply the values for the same x.`,
  ivt: `
# Read the table backward
The **inverse function** f⁻¹ goes back: if f(3) = 20, then f⁻¹(20) = 3.
- In the table, look for the number in the row of f(x), and read x above it.
- A point (a, b) of f becomes the point (b, a) of f⁻¹.
An inverse function exists only if no value f(x) appears twice.
#example Example 1: Look it up
In this table, f(4) = 50. So f⁻¹(50) = 4.
#example Example 2: A point
(2, 31) is on the graph of f. So (31, 2) is on the graph of f⁻¹.
#example Example 3: f and f⁻¹ undo each other
f⁻¹(f(5)) = 5. And f(f⁻¹(31)) = 31.
#example Example 4: Something in between
f(f⁻¹(50) − 1): f⁻¹(50) = 4. One less is 3. f(3) = 44.
#example Example 5: No inverse
If f(1) = 20 and f(6) = 20, the inverse cannot decide: 1 or 6? So f has no inverse function.
#example Example 6: Another function
g(x) = 10f(x) + 7. What is g⁻¹(317)? 10f(x) + 7 = 317 gives f(x) = 31. In the table, that is x = 2.
#example Example 7: No table, but a line
f is linear. f⁻¹(50) = 10 and f⁻¹(90) = 20. What is f⁻¹(210)?
1. So f(10) = 50 and f(20) = 90.
2. The slope of f is 40 ÷ 10 = 4, and f(x) = 4x + 10.
3. Solve 4x + 10 = 210: 4x = 200.
4. x = 50. So f⁻¹(210) = 50.
#watch Watch out
f⁻¹ does **not** mean 1 ÷ f. It is only the name of the inverse.
#check Check yourself
Put your answer into f. Do you get the first number?
#sum Remember
- f: from x to the value. f⁻¹: from the value back to x.`,
  ivl: `
# Undo the steps in the other order
f(x) = 20x + 30 first multiplies by 20, and then adds 30. So the inverse first **subtracts 30**, and then **divides by 20**.
To find the rule: write x = f(y), and solve for y.
#example Example 1: Step by step
f(x) = 20x + 30. x = 20y + 30, so x − 30 = 20y and y = (x − 30)/20. So f⁻¹(x) = (x − 30)/20.
#example Example 2: A division
f(x) = x/20 − 7. First add 7, then multiply by 20: f⁻¹(x) = 20(x + 7) = 20x + 140.
#example Example 3: A fraction in front
f(x) = 3/10 x + 6. Subtract 6, and multiply by 10/3: f⁻¹(x) = 10/3 x − 20.
#example Example 4: Only one value
f(x) = 20x + 30. What is f⁻¹(430)? Solve 20x + 30 = 430: x = 20.
#example Example 5: In a story
A pool costs f(x) = 3x + 15 dollars for x visits. f⁻¹(x) = (x − 15)/3 tells the visits for x dollars.
#example Example 6: Where both are equal
f(x) = 21x − 400 and its inverse meet on the line y = x. So 21x − 400 = x, and x = 20.
#example Example 7: Find k first
f(x) = kx + 50 and f⁻¹(290) = 20. What is f⁻¹(−190)?
1. f⁻¹(290) = 20 means f(20) = 290.
2. 20k + 50 = 290, so 20k = 240 and k = 12.
3. Solve 12x + 50 = −190: 12x = −240.
4. x = −20.
#watch Watch out
Undo the **last** step first. (x − 30)/20 is not x/20 − 30.
#check Check yourself
Put a number into f, and the result into f⁻¹. You must get the number back.
#sum Remember
- Opposite steps in the other order.`,
  ivg: `
# Start at the height
To read f⁻¹(5) in the graph of **f**:
1. Start at the **height** 5.
2. Go to the graph.
3. Read the x-value there.
The graph of f⁻¹ is the mirror image of the graph of f over the line y = x: (a, b) becomes (b, a).
#example Example 1: Read a value
This graph goes through (2, 3). So f⁻¹(3) = 2.
#example Example 2: A point of the inverse
(20, −30) is on the graph of f. So (−30, 20) is on the graph of f⁻¹.
#example Example 3: Domain and range
f has the domain 10 ≤ x ≤ 20 and the range 50 ≤ y ≤ 90. They change places: f⁻¹ has the domain 50 ≤ x ≤ 90 and the range 10 ≤ y ≤ 20.
#example Example 4: Half of a parabola
f(x) = x² + 20 for x ≥ 0. f⁻¹(120): x² = 100, and x is not negative. So f⁻¹(120) = 10.
#example Example 5: A smaller domain
A whole parabola with the vertex (20, 30) has no inverse function: almost every height appears twice. With the domain x ≥ 20 (or x ≤ 20), it has one.
#example Example 6: A cube
f(x) = x³ + 50 rises everywhere. So it has an inverse without a smaller domain. f⁻¹(1,050) = 10.
#example Example 7: A height outside the picture
f is the half of a parabola that starts at (−20, 30) and goes to the left and up. 1 to the left, it is 1 higher. What is f⁻¹(430)?
1. f(x) = (x + 20)² + 30 for x ≤ −20.
2. (x + 20)² + 30 = 430, so (x + 20)² = 400.
3. The graph goes to the left. So x + 20 = −20.
4. x = −40.
#watch Watch out
For f⁻¹, start on the **y-axis**. And take only the half that belongs to f.
#check Check yourself
Put your x into f. Do you get the height?
#sum Remember
- f⁻¹: from the height to x.`,
}, {
  gsr: { "Example 1: The simplest one": curves([rt(0, 0)], [-1, 9], [-2, 5], { pts: [[0, 0], [1, 1], [4, 2]] }), "Example 3: Down and stretched": curves([rt(-3, 4, -2)], [-5, 5], [-4, 6], { pts: [[-3, 4], [-2, 2], [1, 0]] }) },
  drg: { "Example 1: Right and up": curves([rt(-2, -1)], [-5, 5], [-4, 4], { pts: [[-2, -1]] }), "Example 2: Left and down": curves([rt(3, 2, -1, -1)], [-5, 5], [-4, 4], { pts: [[3, 2]] }) },
  arc: { "Example 3: From the curve": curves([rt(0, 0, 2)], [-1, 9], [-1, 7], { pts: [[0, 0], [1, 2], [4, 4]] }) },
  gcr: { "Example 1: The simplest one": curves([Math.cbrt], [-9, 9], [-5, 5], { pts: [[-8, -2], [-1, -1], [0, 0], [1, 1], [8, 2]] }), "Example 3: From the graph to the rule": curves([(x) => 2 - 3 * Math.cbrt(x - 1)], [-4, 6], [-5, 7], { pts: [[1, 2], [2, -1]] }) },
  drx: { "Example 1: A parabola": curves([(x) => (x - 1) ** 2 - 3], [-4, 6], [-5, 5], { pts: [[1, -3]] }), "Example 2: An exponential graph": curves([(x) => 2 ** x - 2], [-5, 5], [-4, 6], { pts: [[0, -1], [1, 0]] }) },
  trf: { "Example 3: From a graph": curves([(x) => x * x + 1, (x) => (x - 3) ** 2 + 3], [-3, 7], [-1, 9], { n: ["f", "g"], pts: [[0, 1], [3, 3]] }) },
  ivt: { "Example 1: Look it up": tab([1, 2, 3, 4, 5], [20, 31, 44, 50, 73], ["x", "f(x)"]) },
  ivg: { "Example 1: Read a value": curves([(x) => x / 2 + 2], [-5, 5], [-4, 6], { pts: [[2, 3]] }) },
});
