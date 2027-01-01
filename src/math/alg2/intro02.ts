// Algebra 2 Topic 2: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions. {metric|US} in the two chapters with units.
import { intros } from "./build";
import { graph } from "./shared";

const Q = (a: number, h: number, k: number) => (x: number) => a * (x - h) ** 2 + k;

export const INTRO02 = intros({
  tp: `
# Follow the vertex
f(x) = a(x − h)² + k is the **vertex form** of a quadratic function. Its graph is a parabola with the vertex (h, k). To move, reflect or stretch the graph, ask two questions:
- Where does the vertex go?
- What happens to a, the number in front?
#example Example 1: A move
f(x) = 3(x − 20)² + 50 moves 30 left and 10 down. The vertex (20, 50) goes to (−10, 40). a stays: g(x) = 3(x + 10)² + 40.
#example Example 2: See it
The vertex goes from (−2, −1) to (1, 2). That is 3 right and 3 up. Both graphs have the same shape.
#example Example 3: Two reflections
f(x) = 4(x − 30)² + 20.
- Over the x-axis, every height changes its sign: −4(x − 30)² − 20.
- Over the y-axis, every x changes its sign: 4(x + 30)² + 20. The parabola still opens up.
#example Example 4: A vertical stretch
Multiply all heights of f(x) = 2(x − 30)² + 40 by 10. Both a and k change: 20(x − 30)² + 400. The vertex stays at x = 30.
#example Example 5: A horizontal change
f(x) = (x − 60)². What is f(10x)? 10x − 60 = 10(x − 6). Squared, the 10 becomes 100: f(10x) = 100(x − 6)². The vertex comes closer to the y-axis.
#example Example 6: Two steps
Stretch f(x) = (x − 20)² + 30 by 10, then move it 50 up. The height of the vertex goes 30, 300, 350. The other order gives 30, 80, 800. So the order counts.
#example Example 7: Another mirror
The graph of f(x) = (x − 30)² + 10 is reflected over the line y = 100. What is g(50) for the new graph?
1. f(50) = 20² + 10 = 410.
2. The mirror is in the middle between the old and the new height. So both heights add up to 2 × 100 = 200.
3. g(50) = 200 − 410 = −210.
#watch Watch out
In the parentheses stands x minus the x-value of the vertex. The vertex (−20, 0) belongs to (x + 20)².
#check Check yourself
Put the x-value of the new vertex into your rule. Do you get its height?
#sum Remember
- Moves change h and k. Stretches change a and k.
- A reflection over the x-axis changes the signs of a and k.`,
  qg: `
# What a parabola tells you
Read these features from the graph of a quadratic function:
- The **vertex** is the lowest or the highest point.
- The **axis of symmetry** is the vertical line through the vertex. Left and right of it, the graph is the same.
- The **zeros** are the x-values where the graph meets the x-axis.
- The graph rises or falls. Read from left to right, and answer with an interval of x.
#example Example 1: Rising and falling
The vertex is (20, −50), and the parabola opens up. It falls on (−∞, 20) and rises on (20, ∞).
#example Example 2: Read a graph
The vertex is (1, 4). The zeros are −1 and 3, and the axis is x = 1. The function is positive between the zeros.
#example Example 3: Above and below
A parabola opens down and has the zeros 20 and 60. So f(x) > 0 on (20, 60), and f(x) < 0 on (−∞, 20) or (60, ∞).
#example Example 4: The average rate of change
From (20, 300) to (30, 700), the height changes by 400 while x changes by 10. The average rate of change is 400 ÷ 10 = 40.
#example Example 5: The other side
The axis is x = 30, and f(50) = 800. x = 50 is 20 right of the axis. So x = 10, which is 20 left of it, has the same height: f(10) = 800.
#example Example 6: A value outside the picture
The vertex is (20, 30), and 1 beside it the height changes by 2. So a = 2, and f(x) = 2(x − 20)² + 30. Then f(30) = 2 × 100 + 30 = 230.
#example Example 7: Two points at the same height
The vertex is (20, 50), and a = 3. For which c does f(x) = c have two solutions that are 40 apart?
1. Each solution is half of 40 away from the axis, so 20.
2. The height changes by a × 20² = 3 × 400 = 1,200.
3. c = 50 + 1,200 = 1,250.
#watch Watch out
"Where does f rise?" asks for x-values, not for heights.
#check Check yourself
Fold the graph at the axis in your mind. Do both sides fit?
#sum Remember
- The graph changes its direction at the vertex.
- Points at the same height are equally far from the axis.`,
  vp: `
# A vertex and one more point
The vertex form is y = a(x − h)² + k. The vertex gives h and k. One more point gives a: put its x and y in and solve.
There is a short way, too. Go from the vertex to the point:
a = change of the height ÷ (change of x)²
#example Example 1: Find a
Vertex (20, 30), point (30, 330). The height changes by 300, and x by 10. a = 300 ÷ 100 = 3. So y = 3(x − 20)² + 30.
#example Example 2: Down
Vertex (20, 90), point (40, 10). The height changes by −80, and x by 20. a = −80 ÷ 400 = −1/5. The parabola opens down.
#example Example 3: From a graph
The vertex is (−1, −3). 2 right of it, the height is 1, so it changes by 4. a = 4 ÷ 4 = 1. The rule is y = (x + 1)² − 3.
#example Example 4: Then a value
Vertex (50, 20), point (60, 70). a = 50 ÷ 100 = 1/2. What is the height at x = 90? It is 40 away from the axis: 1/2 × 1,600 + 20 = 820.
#example Example 5: An arch
An arch is {40 meters|200 feet} wide and {20 meters|50 feet} high. x is the distance from its left end. The vertex is ({20, 20|100, 50}). At x = 0, the height is 0. So a = {−20 ÷ 400 = −1/20|−50 ÷ 10,000 = −1/200}.
#example Example 6: A height on the path
Go on with this arch. {10 meters|50 feet} from its left end, you are {10|50} away from the middle. The height is {20 − 100 ÷ 20 = 15 meters|50 − 2,500 ÷ 200 = 37.5 feet}.
#example Example 7: Does it fit under the arch?
A bridge is an arch, {40 meters|100 feet} wide and {16 meters|50 feet} high. A box-shaped boat is {20 meters|20 feet} wide. How high can it be?
1. Put the vertex at (0, {16|50}). The ends are {20|50} left and right of it.
2. a = {−16 ÷ 400 = −1/25|−50 ÷ 2,500 = −1/50}.
3. The corners of the boat are 10 left and right of the middle, half of its width.
4. The arch has come down by {100 ÷ 25 = 4|100 ÷ 50 = 2} there. So the boat can be {12 meters|48 feet} high.
#watch Watch out
Square the distance from the vertex, before you divide.
#check Check yourself
Put your point into the finished rule. Is it true?
#sum Remember
- The vertex gives h and k, the other point gives a.
- A point above the vertex: a is positive. Below: a is negative.`,
  qe: `
# The vertex from the standard form
f(x) = ax² + bx + c is the **standard form**. You can find all features without a graph:
- The axis is x = −b/(2a).
- Put this x into the rule. You get the height of the vertex: the least or the greatest value.
- c is the height on the y-axis, because f(0) = c.
- a positive: the parabola opens up. a negative: it opens down.
#example Example 1: The axis
f(x) = 2x² − 80x + 300. −b = 80 and 2a = 4, so the axis is x = 20.
#example Example 2: Least or greatest?
f(x) = x² − 40x + 500. The axis is x = 20. f(20) = 400 − 800 + 500 = 100. a is positive, so 100 is the least value. The range is [100, ∞).
#example Example 3: Rising and falling
f(x) = −x² + 60x. The axis is x = 30, and the parabola opens down. It rises on (−∞, 30) and falls on (30, ∞).
#example Example 4: A fraction
f(x) = 50x² + 50x. The axis is x = −50/100 = −1/2. The least value is f(−1/2) = 50/4 − 25 = −25/2.
#example Example 5: Two functions
The graph of f has the vertex (1, 3). g(x) = x² − 20x + 90 has its axis at x = 10, and g(10) = −10. So the least value of f is greater, by 13.
#example Example 6: The best price
At a price of x dollars, a shop takes in f(x) = −10x² + 800x dollars. The axis is x = 40. f(40) = −16,000 + 32,000 = 16,000. At $40, it takes in $16,000.
#example Example 7: The price goes up
A cinema sells 600 tickets at $20. For each $1 more, it sells 10 fewer. What is the most it can take in?
1. After x steps, the price is 20 + x, and 600 − 10x tickets are sold.
2. The product (20 + x)(600 − 10x) is 0 for x = −20 and x = 60.
3. The vertex is in the middle: x = 20.
4. The price is $40, and 400 tickets are sold: $16,000.
#watch Watch out
Divide by 2a, not by a. And watch the minus sign in front of b.
#check Check yourself
Take one x a little less and one a little greater than the axis. Both heights must be equal.
#sum Remember
- Axis: x = −b/(2a).
- Least or greatest value: the height there.`,
  gv: `
# From the rule to the graph
To graph f(x) = a(x − h)² + k, you need only a few points:
1. Mark the vertex (h, k).
2. Go 1 to the right. The height changes by a.
3. Go 2 to the right. The height changes by 4a.
4. Do the same on the left side.
#example Example 1: Three points
f(x) = 2(x − 30)² + 50. The vertex is (30, 50). At x = 31 and x = 29, the height is 52. At x = 32 and x = 28, it is 58.
#example Example 2: See it
f(x) = (x − 1)² − 3. The vertex is (1, −3). 1 beside it, the height is −2, and 2 beside it, the height is 1.
#example Example 3: A fraction in front
f(x) = (1/2)(x − 20)² + 10. Take steps of 2: 1/2 of 4 is 2, so the height changes by 2. The points (18, 12) and (22, 12) are on the graph.
#example Example 4: Is the point on it?
f(x) = −3(x − 20)² + 700. For x = 30, the parentheses are 10. −3 × 100 + 700 = 400. So (30, 400) lies on the graph.
#example Example 5: Only a piece
f(x) = (x − 20)² + 40 with the domain [20, 30). The graph starts at the vertex (20, 40) with a closed circle. It ends at (30, 140) with an open circle.
#example Example 6: Change f
f has the vertex (30, 20) and a = 2. For g(x) = −10f(x) + 50, all heights are multiplied by −10, and then 50 is added. The vertex goes to (30, −150), and a becomes −20.
#example Example 7: A line through two points
A line goes through the vertex of f(x) = 2(x − 30)² + 100 and through its point with x = 40. Where does it meet the y-axis?
1. The vertex is (30, 100), and f(40) = 2 × 100 + 100 = 300.
2. The slope is 200 ÷ 10 = 20.
3. From x = 30 to x = 0, the height falls by 30 × 20 = 600.
4. 100 − 600 = −500. The line meets the y-axis at −500.
#watch Watch out
A great number in front makes the parabola narrow. A number between 0 and 1 makes it wide.
#check Check yourself
Put x = 0 into the rule. Does your graph meet the y-axis at this height?
#sum Remember
- First the vertex, then steps to both sides.
- The sign of a tells if it opens up or down.`,
  tp3: `
# Three points, one parabola
y = ax² + bx + c has three unknown numbers: a, b and c. Each point of the graph gives one equation. So three points give a system of three equations.
It works if all x-values are different and the points do not lie on one line.
#example Example 1: One equation
The point (20, 900) gives 400a + 20b + c = 900.
#example Example 2: A point on the y-axis
(0, 70) gives c = 70 at once. Look for such a point first.
#example Example 3: Opposite x-values
(−10, 500), (0, 100) and (10, 300). c = 100. Then 100a − 10b = 400 and 100a + 10b = 200. Add: 200a = 600, so a = 3 and b = −10. The rule is y = 3x² − 10x + 100.
#example Example 4: Two points at the same height
(20, 50), (40, 50) and (50, 650). Both heights are 50, so y = a(x − 20)(x − 40) + 50. Put x = 50 in: a × 30 × 10 = 600, so a = 2.
#example Example 5: The system
The equations are a + b + c = 60, 4a + 2b + c = 110 and 9a + 3b + c = 180. Subtract the first from the second, and the second from the third: 3a + b = 50 and 5a + b = 70. Subtract again: 2a = 20, so a = 10, b = 20 and c = 30.
#example Example 6: No parabola
(10, 100), (20, 200) and (30, 300) lie on one line. A parabola meets a line at most twice. So no quadratic function goes through them.
#example Example 7: Find the vertex
f(10) = 30, f(11) = 51 and f(12) = 74. What is the least value of f?
1. The heights change by 21, then by 23. These two changes differ by 2, so 2a = 2 and a = 1.
2. From 10 to 11, x² changes by 21. So b = 0.
3. f(10) = 100 + c = 30, so c = −70.
4. f(x) = x² − 70. Its least value is −70, far away from the three points.
#watch Watch out
The square of a negative number is positive: (−20)² = 400.
#check Check yourself
Put all three points into your rule, not only one.
#sum Remember
- Three points give three equations.
- Subtract them, so that c disappears.`,
  gq: `
# Three forms, three quick looks
Each form shows other features at once:
- y = a(x − h)² + k shows the vertex (h, k).
- y = a(x − p)(x − q) shows the zeros p and q. The axis is in the middle between them.
- y = ax² + bx + c shows the height c on the y-axis. The axis is x = −b/(2a).
#example Example 1: From the zeros
y = (x − 20)(x − 40). The zeros are 20 and 40, so the axis is x = 30. There the height is 10 × (−10) = −100. The vertex is (30, −100).
#example Example 2: See it
y = −(x + 1)(x − 3). The zeros are −1 and 3, and the axis is x = 1. The vertex is (1, 4).
#example Example 3: From the standard form
y = 2x² − 80x + 500. The axis is x = 80 ÷ 4 = 20. The height there is 800 − 1,600 + 500 = −300. The graph meets the y-axis at 500.
#example Example 4: The sign of b
A parabola opens up, and its vertex is on the right of the y-axis. So −b/(2a) is positive. a is positive, so b must be negative.
#example Example 5: Signs from a graph
It opens down: a < 0. It meets the y-axis above 0: c > 0. Its vertex is on the left: a and b have the same sign, so b < 0.
#example Example 6: Find the rule
The axis is x = 30, one zero is 10, and the graph meets the y-axis at 1,000. The other zero is 50, as far from the axis. y = a(x − 10)(x − 50). At x = 0, the product is 500, so a = 2.
#example Example 7: The vertex on a line
The vertex of y = x² + bx + 700 lies on the line y = 10x + 100, and b is positive. Find b.
1. Write t for half of b. The axis is x = −t, and the height there is 700 − t².
2. On the line, the height at x = −t is 100 − 10t.
3. Both are equal: t² − 10t − 600 = 0, so (t − 30)(t + 20) = 0.
4. b is positive, so t = 30 and b = 60.
#watch Watch out
The sign of b alone does not tell on which side the vertex is. Look at a, too.
#check Check yourself
Work out the height at x = 0 from your rule, and compare it with the graph.
#sum Remember
- a and b with the same sign: the vertex is on the left. Different signs: on the right.`,
  fa: `
# Products from sums
To factor means to write a sum as a product. Go in this order:
1. Take out a common factor.
2. Look for a difference of two squares: a² − b² = (a + b)(a − b).
3. Look for two numbers with the right product and the right sum.
4. Look at each factor again. Can you factor it once more?
#example Example 1: A common factor first
20x² − 2,000 = 20(x² − 100) = 20(x + 10)(x − 10).
#example Example 2: A number in front
2x² + 70x + 600 = 2(x² + 35x + 300). Two numbers with the product 300 and the sum 35: 20 and 15. So it is 2(x + 20)(x + 15).
#example Example 3: Two letters
x² − 50xy + 600y² = (x − 20y)(x − 30y). Multiply out to check the middle part: −20xy − 30xy = −50xy.
#example Example 4: A square with a sum in it
(x + 30)² − 400. That is a difference of squares, with x + 30 in place of a: (x + 30 + 20)(x + 30 − 20) = (x + 50)(x + 10).
#example Example 5: Use another letter
(x − 40)² + 30(x − 40) + 200. Write u for x − 40: u² + 30u + 200 = (u + 10)(u + 20). Put x − 40 back in: (x − 30)(x − 20).
#example Example 6: x⁴
x⁴ − 500x² + 40,000. Write u for x²: (u − 100)(u − 400). So you get (x² − 100)(x² − 400), and both are differences of squares: (x + 10)(x − 10)(x + 20)(x − 20).
#example Example 7: Four factors
(x² + 50x)² + 1,000(x² + 50x) + 240,000 is the product of (x + a), (x + b), (x + c) and (x + d). Which is the greatest of these numbers?
1. Write u for x² + 50x: u² + 1,000u + 240,000 = (u + 400)(u + 600).
2. x² + 50x + 400 = (x + 10)(x + 40).
3. x² + 50x + 600 = (x + 20)(x + 30).
4. The numbers are 10, 20, 30 and 40. The greatest is 40.
#watch Watch out
x² + 100 is a sum of squares. You cannot factor it with real numbers.
#check Check yourself
Multiply your factors out. Do you get every part back, also the middle one?
#sum Remember
- First the common factor, and at the end look at every factor again.`,
  zp: `
# When is a product 0?
A product is 0 only if one of its factors is 0. This is the **zero product property**. So you can solve each factor alone.
It works only if the other side is 0.
#example Example 1: Three factors
x(x − 20)(2x − 60) = 0. So x = 0, x = 20 or x = 30.
#example Example 2: A squared factor
(x − 20)²(x + 50) = 0. The square is 0 only at x = 20. There are two solutions: −50 and 20.
#example Example 3: A factor with x²
(x² − 400)(x − 70) = 0. x² = 400 has two solutions, −20 and 20. Together: −20, 20 and 70.
#example Example 4: Do not divide by a factor
x(x − 30) = 50(x − 30). Bring all to one side and take out (x − 30): (x − 30)(x − 50) = 0. The solutions are 30 and 50. If you divide by x − 30, you lose one of them.
#example Example 5: An inequality
(x − 20)(x − 60) < 0. The product changes its sign only at 20 and 60. Test one number in each part:
- x = 0 gives (−20) × (−60), and that is positive.
- x = 30 gives 10 × (−30), and that is negative.
- x = 70 gives 50 × 10, and that is positive.
The solution is (20, 60).
#example Example 6: Three zeros
(x − 20)(x − 40)(x − 60) > 0. On the far right, all factors are positive. At each zero, the sign changes. So the solution is (20, 40) or (60, ∞).
#example Example 7: A square in an inequality
How many whole numbers solve (x − 70)²(x − 20)(x − 40) ≤ 0?
1. The square is never negative. So the sign depends on the other two factors.
2. Their product is negative between 20 and 40, and 0 at both ends: 20, 21, and so on up to 40. Those are 21 numbers.
3. At x = 70, the whole product is 0. That counts, too.
4. Together: 22 numbers.
#watch Watch out
At a squared factor, the sign does not change.
#check Check yourself
Put each solution into the equation. One factor must be 0.
#sum Remember
- One side 0, the other side a product: each factor gives its solutions.`,
  sf: `
# Solve by factoring
1. Bring everything to one side, so that the other side is 0.
2. Factor.
3. Set each factor equal to 0.
#example Example 1: Everything to one side
3x² − 20x = 2x² + 30x − 600. Subtract the right side: x² − 50x + 600 = 0. So (x − 20)(x − 30) = 0, and x is 20 or 30.
#example Example 2: x is a common factor
x³ − 50x² + 400x = 0. Take out x: x(x² − 50x + 400) = x(x − 10)(x − 40). The solutions are 0, 10 and 40.
#example Example 3: Fractions
x²/100 − x/2 + 4 = 0. Multiply everything by 100: x² − 50x + 400 = 0. Again, x is 10 or 40.
#example Example 4: x⁴
x⁴ − 1,300x² + 360,000 = 0. Write u for x²: (u − 400)(u − 900) = 0. So x² is 400 or 900. There are four solutions: −30, −20, 20 and 30.
#example Example 5: An inequality
x² − 50x + 400 ≥ 0. The zeros are 10 and 40, and the parabola opens up. So it is above the x-axis outside of them: (−∞, 10] or [40, ∞).
#example Example 6: A story with numbers
Two positive numbers have the product 1,000. One is 30 less than the other. x(x − 30) = 1,000 gives (x − 50)(x + 20) = 0. Only 50 is positive, so the numbers are 50 and 20.
#example Example 7: A shared solution
The positive solution of x² − 10x − 600 = 0 is also a solution of x² − 70x + k = 0. Find the other solution of the second equation.
1. (x − 30)(x + 20) = 0, so the positive solution is 30.
2. Put it in: 900 − 2,100 + k = 0. So k = 1,200.
3. x² − 70x + 1,200 = (x − 30)(x − 40).
4. The other solution is 40.
#watch Watch out
Never divide by x. You would lose the solution x = 0.
#check Check yourself
Put each solution into the first equation, before you changed it.
#sum Remember
- Make one side 0, then factor.
- For an inequality, look where the parabola is above or below the axis.`,
  fz: `
# From the zeros back to the rule
A quadratic function with the zeros p and q is f(x) = a(x − p)(x − q). One more value of f gives a.
Multiplied out with a = 1, you get x² − (p + q)x + pq. So:
- the number beside x is the sum of the zeros, with the other sign,
- the last number is their product.
#example Example 1: Two zeros
The zeros are 20 and −50. f(x) = (x − 20)(x + 50) = x² + 30x − 1,000.
#example Example 2: A fraction as a zero
The zeros are 1/20 and 30. 20x − 1 is 0 at x = 1/20. So f(x) = (20x − 1)(x − 30) has only whole numbers in its rule.
#example Example 3: It only touches
The graph touches the x-axis at x = 20 and meets the y-axis at 800. A double zero: f(x) = a(x − 20)². At x = 0, 400a = 800, so a = 2.
#example Example 4: Sum and product
The zeros have the sum 90 and the product 700. So f(x) = x² − 90x + 700.
#example Example 5: Zeros with roots
The zeros are 20 + √30 and 20 − √30. From x − 20 = ±√30, you get (x − 20)² = 30. So f(x) = x² − 40x + 370.
#example Example 6: Three zeros
The zeros are 10, 20 and −30, and f(0) = 12,000. f(x) = a(x − 10)(x − 20)(x + 30). At x = 0, the product is (−10) × (−20) × 30 = 6,000, so a = 2.
#example Example 7: New zeros
f(x) = x² − 50x + 30. Each zero of g is 10 greater than a zero of f, and g also starts with x². What is g(x)?
1. The zeros of f are no nice numbers. You do not need them.
2. Zeros that are 10 greater mean: the whole graph moves 10 to the right.
3. g(x) = (x − 10)² − 50(x − 10) + 30.
4. Multiplied out: x² − 20x + 100 − 50x + 500 + 30 = x² − 70x + 630.
#watch Watch out
The zero −30 belongs to the factor (x + 30).
#check Check yourself
Put one zero into your rule. The result must be 0.
#sum Remember
- f(x) = a(x − p)(x − q), and another value gives a.
- Sum with the other sign, product at the end.`,
  mg: `
# Which rule belongs to which graph?
You do not need to work out every point. Look for the quickest mistake:
1. Does the parabola open up or down? That is the sign of a.
2. Where does it meet the y-axis? That is the value for x = 0.
3. Where is the vertex, and where are the zeros?
4. Is it narrow or wide? Go 1 beside the vertex: the height changes by a.
#example Example 1: Read the zeros
y = 3(x − 20)(x + 40) is 0 at x = 20 and at x = −40. The axis is in the middle, at x = −10.
#example Example 2: A graph
The vertex is (1, −1), and the zeros are 0 and 2. The number in front is 1. Three rules fit: (x − 1)² − 1, x(x − 2) and x² − 2x. They are all the same function.
#example Example 3: Which one is different?
y = (x − 20)² − 100, y = (x − 10)(x − 30) and y = x² − 40x + 500. The first two have the height 300 at x = 0. The third one has 500 there. So it is another function.
#example Example 4: Same zeros, other width
y = (x − 20)(x − 40) and y = 5(x − 20)(x − 40) have the same zeros. In the middle, at x = 30, the heights are −100 and −500.
#example Example 5: How often does it meet the x-axis?
The **discriminant** tells it. That is b times b, minus 4 times a times c. Positive means two times, 0 means once, and negative means never.
#example Example 6: A fraction in front
The vertex is (20, 30). 10 beside it, the height changes by 20. So a = 20 ÷ 100 = 1/5.
#example Example 7: A new function from a graph
The graph of f has the vertex (20, 30), and a = 2. What is g(x) = −f(x + 50) in standard form?
1. x + 50 moves the graph 50 left: the vertex goes to (−30, 30).
2. The minus sign reflects it over the x-axis: (−30, −30), and a becomes −2.
3. g(x) = −2(x + 30)² − 30.
4. Multiplied out: −2x² − 120x − 1,800 − 30 = −2x² − 120x − 1,830.
#watch Watch out
One right feature is not enough. A wrong rule can have the same vertex or the same zeros.
#check Check yourself
Take one more point of the graph, and put it into your rule.
#sum Remember
- Direction, y-axis, vertex, zeros, width: check one after the other.`,
  sr: `
# A new number: i
No real number has a negative square. So x² = −400 has no real solution. But there is a number for it: i is the number with the square −1.
- i × i = −1
- √(−400) = √400 × √(−1) = 20i
- Numbers such as 20i are called **imaginary numbers**.
The rest works as before: get the square alone, then take the root, with both signs.
#example Example 1: Two solutions
x² = −900. The solutions are 30i and −30i, in short: ±30i. Check: (−30i)² = 900 × (−1) = −900.
#example Example 2: A root that stays
√(−1,100): 1,100 = 100 × 11, so the root is 10i√11. The i stands in front of the root.
#example Example 3: A number in front
3x² + 1,500 = 300. Subtract 1,500: 3x² = −1,200. Divide by 3: x² = −400. So x = ±20i.
#example Example 4: Parentheses
(x − 50)² = −400. So x − 50 = ±20i, and x = 50 ± 20i. A number without i and a number with i cannot be put together. So leave it like this.
#example Example 5: A fraction
(20x − 30)² = −100. So 20x = 30 ± 10i. Divide both parts by 20: x = (3 ± i)/2.
#example Example 6: Real or not?
2(x − 30)² + 50 = 30 gives (x − 30)² = −10, so x = 30 ± i√10. But 2(x − 30)² + 50 = 70 gives (x − 30)² = 10. Here the solutions are real: 30 ± √10.
#example Example 7: One solution tells the rule
f(x) = a(x − h)² + c. One solution of f(x) = 0 is 10 + 20i, and f(0) = 1,000. What is the least value of f?
1. The solutions look like h ± 20i. So h = 10.
2. At the solution, the square is (20i)² = −400. So −400a + c = 0, and c = 400a.
3. f(0) = 100a + 400a = 500a. That is 1,000, so a = 2.
4. c = 800. That is the least value.
#watch Watch out
−√400 is −20, a real number. √(−400) is 20i. Look where the minus sign stands.
#check Check yourself
Square your solution. Do you get the negative number back?
#sum Remember
- The root of a negative number: i in front of the root of the positive one.
- Do not forget ±.`,
  ca: `
# Numbers with two parts
A **complex number** looks like a + bi. a is the real part, and b is the imaginary part: the number beside i. Both are real numbers.
To add or subtract, put the parts without i together, and the parts with i. It works as with x: 200 + 300x and 400 + 100x give 600 + 400x.
#example Example 1: Add
(200 + 300i) + (400 − 100i) = 600 + 200i.
#example Example 2: Subtract
(200 + 300i) − (400 − 100i). The minus sign counts for both parts: 200 − 400 = −200, and 300 + 100 = 400. The result is −200 + 400i.
#example Example 3: A number in front
3(200 − 100i) − 2(100 + 400i) = 600 − 300i − 200 − 800i = 400 − 1,100i.
#example Example 4: Roots first
(200 + √(−10,000)) + (300 − √(−40,000)). The roots are 100i and 200i. So you get 200 + 100i + 300 − 200i = 500 − 100i.
#example Example 5: Equal numbers
Two complex numbers are equal only if both parts are equal. (x + 200i) + (100 + yi) = 400 + 900i gives two equations: x + 100 = 400 and 200 + y = 900. So x = 300 and y = 700.
#example Example 6: An equation
2z + (100 − 300i) = 500 + 700i. Subtract: 2z = 400 + 1,000i. Divide both parts by 2: z = 200 + 500i.
#example Example 7: Two equations
z + w = 800 + 200i and z − w = 400 − 600i. What is 2z − 3w?
1. Add both equations: w disappears, and 2z = 1,200 − 400i. So z = 600 − 200i.
2. w is the rest of the sum: 800 + 200i − (600 − 200i) = 200 + 400i.
3. 2z − 3w = 1,200 − 400i − 600 − 1,200i = 600 − 1,600i.
#watch Watch out
200 + 300i is not 500i. Real and imaginary parts stay apart.
#check Check yourself
After a subtraction, add back: does it give the first number?
#sum Remember
- Real part with real part, imaginary part with imaginary part.
- A minus sign in front of parentheses changes both signs.`,
  cm: `
# Multiply with i
Multiply as you do with x: each part by each part. Then one rule is new: in place of i², write −1. So a product of two parts with i becomes a real number.
#example Example 1: One part
20i(30 + 40i) = 600i + 800i². Now 800i² is −800. In the form a + bi: −800 + 600i.
#example Example 2: Four products
(20 + 30i)(40 + 50i) = 800 + 1,000i + 1,200i + 1,500i². The last part is −1,500. Together: −700 + 2,200i.
#example Example 3: A square
(20 + 30i)² has a middle part, as always: 400 + 1,200i + 900i² = 400 − 900 + 1,200i = −500 + 1,200i.
#example Example 4: Powers of i
i¹ = i, i² = −1, i³ = −i, i⁴ = 1. Then it starts again: i⁵ = i. So divide the power by 4 and look at the remainder. i¹⁰³: 103 ÷ 4 leaves the remainder 3. So it is −i.
#example Example 5: Two steps
(10 + 20i)(30 − 10i) + 20i(50 − i).
- First product: 300 − 100i + 600i + 200 = 500 + 500i.
- Second product: 1,000i + 20.
- Together: 520 + 1,500i.
#example Example 6: Find a number
k is real, and (20 + 30i)(40 + ki) is a real number. Find k. The parts with i are 20ki and 1,200i. They must add up to 0: 20k = −1,200, so k = −60.
#example Example 7: Back from the square
a and b are whole numbers, a is positive, and (a + bi)² = 500 − 1,200i. What is a + b?
1. Multiplied out: a² − b² + 2abi.
2. The parts with i: 2ab = −1,200, so ab = −600.
3. The other parts: a² − b² = 500.
4. a is positive, so b is negative. Try the factors of 600: 30 and −20 fit, because 900 − 400 = 500.
5. a + b = 30 − 20 = 10.
#watch Watch out
30i² is −30. The sign changes.
#check Check yourself
Count your products: two numbers with two parts give four of them.
#sum Remember
- Multiply each part by each part, and replace i² by −1.
- The powers of i repeat after 4 steps.`,
  cd: `
# No i in the bottom
A quotient such as 1,000/(10 + 20i) is not finished: there is still an i in the bottom. Multiply the top and the bottom by the same number, so that the bottom becomes real.
(a + bi)(a − bi) = a² + b²: the parts with i add up to 0. So take the number of the bottom, and turn the sign of its part with i around. a − bi is called the **conjugate** of a + bi.
#example Example 1: Divide by a real number
(200 + 300i)/10 = 20 + 30i. Divide both parts.
#example Example 2: Only i in the bottom
(200 + 300i)/(10i). Multiply the top and the bottom by i: (200i − 300)/(−10) = 30 − 20i.
#example Example 3: A real number on top
1,000/(10 + 20i). Multiply by 10 − 20i: the bottom is 100 + 400 = 500. So you get 2(10 − 20i) = 20 − 40i.
#example Example 4: Two complex numbers
(−400 + 700i)/(10 + 20i). The top times 10 − 20i is −4,000 + 8,000i + 7,000i + 14,000 = 10,000 + 15,000i. The bottom is 500. The result is 20 + 30i.
#example Example 5: A fraction stays
(10 + 10i)/(20 + 10i). Top: (10 + 10i)(20 − 10i) = 200 − 100i + 200i + 100 = 300 + 100i. Bottom: 500. The result is (3 + i)/5.
#example Example 6: An equation
(10 + 20i)z − 300 = 200. Add 300: (10 + 20i)z = 500. So z = 500/(10 + 20i) = 10 − 20i.
#example Example 7: z on both sides
(30 + 50i)z + 100 = (20 + 30i)z + 600. Find z.
1. Bring z to one side: (30 + 50i) − (20 + 30i) = 10 + 20i. So (10 + 20i)z = 500.
2. Divide, with the conjugate 10 − 20i: the top is 5,000 − 10,000i, and the bottom is 500.
3. z = 10 − 20i.
#watch Watch out
The bottom becomes a² plus b², because i² brings another minus sign.
#check Check yourself
Multiply your result by the bottom. You must get the top.
#sum Remember
- Multiply the top and the bottom by the conjugate of the bottom.
- Then divide both parts by the real number.`,
  cj: `
# Two numbers that belong together
a + bi and a − bi are **complex conjugates**. Only the part with i has another sign. They have two special results:
- Their sum is 2a, a real number.
- Their product is a² + b², also a real number.
If a quadratic equation has only real numbers in it and one solution is a + bi, then the other solution is a − bi.
#example Example 1: The conjugate
The conjugate of 20 − 30i is 20 + 30i. The conjugate of 40i + 50 is 50 − 40i. The real part keeps its sign.
#example Example 2: The product
(20 + 30i)(20 − 30i) = 400 + 900 = 1,300. The middle parts 600i and −600i add up to 0.
#example Example 3: A sum of squares
Now you can factor x² + 400: it is (x + 20i)(x − 20i). With real numbers, that was not possible.
#example Example 4: From a solution to the equation
One solution is 20 + 30i. The other one is 20 − 30i. Their sum is 40, and their product is 1,300. So the equation is x² − 40x + 1,300 = 0.
#example Example 5: Find z
z and its conjugate have the sum 60 and the product 2,500. So a = 30, and 900 + b² = 2,500. Then b² = 1,600, and b is 40 or −40. With a positive b, z = 30 + 40i.
#example Example 6: A number in front
2x² + bx + c = 0 has the solution 10 + 20i. Sum: 20. Product: 500. So the left side is 2(x² − 20x + 500) = 2x² − 40x + 1,000.
#example Example 7: One zero and one value
A quadratic function f with real numbers in its rule has the zero 20 + 10i, and f(0) = 1,500. What is f(30)?
1. The other zero is 20 − 10i. Sum: 40. Product: 500.
2. f(x) = a(x² − 40x + 500).
3. f(0) = 500a = 1,500, so a = 3.
4. f(30) = 3(900 − 1,200 + 500) = 600.
#watch Watch out
The conjugate of 20 − 30i is not −20 + 30i. That is the opposite number.
#check Check yourself
Multiply the two conjugates. Is there still an i? Then look for a mistake.
#sum Remember
- Conjugates: the same real part, the other sign beside i.
- Solutions with i come in pairs.`,
  csq: `
# Make a perfect square
(x + d)² = x² + 2dx + d². So half of the number beside x is d, and d² belongs at the end. If another number stands there, add d² and take it away again. This is called **completing the square**.
#example Example 1: The missing number
x² + 60x + c: half of 60 is 30, and 30² = 900. So c = 900, and the square is (x + 30)².
#example Example 2: A number in front of x²
400x² + 1,200x + c. The square is (20x + d)², and its middle part is 40dx. So d = 30, and c = 900.
#example Example 3: Vertex form
x² − 40x + 700 = (x² − 40x + 400) + 700 − 400 = (x − 20)² + 300. The vertex is (20, 300).
#example Example 4: Take the number out first
3x² − 120x + 2,000 = 3(x² − 40x) + 2,000. Add 400 in the parentheses. That is 3 × 400 = 1,200 in all, so take away 1,200: 3(x − 20)² + 800.
#example Example 5: A minus sign in front
−x² + 60x + 100 = −(x² − 60x) + 100. Add 900 in the parentheses. With the minus sign, that is −900, so add 900 at the end: −(x − 30)² + 1,000.
#example Example 6: Two letters
x² + 40xy + 500y². Half of 40y is 20y, and its square is 400y². So it is (x + 20y)² + 100y².
#example Example 7: Two squares
What is the least value of x² + y² − 40x + 60y + 1,500?
1. With x: x² − 40x + 400 = (x − 20)².
2. With y: y² + 60y + 900 = (y + 30)².
3. You added 400 and 900. So take them away: 1,500 − 1,300 = 200.
4. (x − 20)² + (y + 30)² + 200. Squares are at least 0. So the least value is 200, for x = 20 and y = −30.
#watch Watch out
What you add in parentheses counts as often as the number in front of them says.
#check Check yourself
Put x = 0 into both forms. The values must be equal.
#sum Remember
- Take half, square it, add it and take it away.`,
  sc: `
# Solve with a square
Every quadratic equation can be solved in this way:
1. Divide by the number in front of x².
2. Bring the number without x to the other side.
3. Add the square of half of the number beside x, on both sides.
4. Write the left side as a square and take the root, with ±.
If the right side is negative, the solutions have an i.
#example Example 1: Real solutions
x² − 60x + 500 = 0. x² − 60x + 900 = −500 + 900 = 400. So (x − 30)² = 400, x − 30 = ±20, and x is 10 or 50.
#example Example 2: Solutions with i
x² − 40x + 1,300 = 0. x² − 40x + 400 = −1,300 + 400 = −900. So (x − 20)² = −900, and x = 20 ± 30i.
#example Example 3: A root that stays
x² + 40x + 420 = 0. (x + 20)² = −420 + 400 = −20. So x = −20 ± 2i√5.
#example Example 4: Divide first
5x² − 200x + 2,500 = 0. Divide by 5: x² − 40x + 500 = 0. Then (x − 20)² = −100, and x = 20 ± 10i.
#example Example 5: An odd number
x² + 21x + 200 = 0. Half of 21 is 21/2, and its square is 441/4. (x + 21/2)² = 441/4 − 800/4 = −359/4. So x = (−21 ± i√359)/2.
#example Example 6: Fractions after dividing
20x² − 20x + 25 = 0. Divide by 20: x² − x + 5/4 = 0. Half of 1 is 1/2, and its square is 1/4. (x − 1/2)² = −5/4 + 1/4 = −1. So x = 1/2 ± i.
#example Example 7: Find b
x² + bx + 1,000 = 0 has the solutions p ± 10i, and b is positive. Find b.
1. (x − p)² = (10i)² = −100.
2. Multiplied out: x² − 2px + p² + 100 = 0.
3. p² + 100 = 1,000, so p² = 900. p is 30 or −30.
4. b = −2p is positive, so p = −30 and b = 60.
#watch Watch out
Add the square on both sides, not only on the left.
#check Check yourself
The two solutions add up to the number beside x with the other sign (if x² stands alone).
#sum Remember
- Half, square, add on both sides, root with ±.`,
  qfm: `
# One formula for all
Complete the square in ax² + bx + c = 0 with letters, and you get the **quadratic formula**:
x = (−b ± √(b² − 4ac))/(2a)
It always works. First bring everything to one side. Then read a, b and c with their signs.
#example Example 1: Put the numbers in
2x² − 50x + 300 = 0: a = 2, b = −50, c = 300. So x = (50 ± √(2,500 − 2,400))/4 = (50 ± 10)/4. That is 15 or 10.
#example Example 2: A negative number under the root
x² − 40x + 500 = 0. 1,600 − 2,000 = −400, and its root is 20i. x = (40 ± 20i)/2 = 20 ± 10i.
#example Example 3: A root that stays
x² + 20x + 130 = 0. 400 − 520 = −120, and its root is 2i√30. x = (−20 ± 2i√30)/2 = −10 ± i√30.
#example Example 4: Bring all to one side
20x² = 20x − 10 becomes 20x² − 20x + 10 = 0. So b = −20 and c = 10. 400 − 800 = −400. x = (20 ± 20i)/40 = (1 ± i)/2.
#example Example 5: Sum and product
The two roots in the formula have different signs. So they disappear in the sum:
- Sum of the solutions: −b/a.
- Product of the solutions: c/a.
For 20x² − 600x + 800 = 0, the sum is 30, and the product is 40. You do not need the solutions.
#example Example 6: Back to the equation
The solutions are (30 ± 10i)/2, that is 15 ± 5i. Sum: 30. Product: 225 + 25 = 250. The equation is x² − 30x + 250 = 0.
#example Example 7: The sum of the squares
p and q are the solutions of x² − 50x + 300 = 0. What is p² + q²?
1. p + q = 50, and pq = 300.
2. (p + q)² = p² + 2pq + q². So p² + q² is the square of the sum minus 2pq.
3. 2,500 − 600 = 1,900.
It works without a single root.
#watch Watch out
The whole top is divided by 2a, also the −b.
#check Check yourself
Add your two solutions. Do you get −b/a?
#sum Remember
- Everything on one side, then a, b and c with their signs.
- Sum −b/a, product c/a.`,
  di: `
# What is under the root?
In the quadratic formula, b² − 4ac stands under the root. It is called the **discriminant**. It tells what kind of solutions there are, before you solve:
- Positive: two real solutions. If it is a square, such as 400, they are rational. If not, they are irrational.
- 0: one real solution.
- Negative: two solutions with i.
#example Example 1: Three equations
- x² − 30x + 200 = 0: 900 − 800 = 100. Two rational solutions.
- x² − 40x + 400 = 0: 1,600 − 1,600 = 0. One solution.
- x² − 20x + 300 = 0: 400 − 1,200 = −800. Two solutions with i.
#example Example 2: First one side
20x² = 50x − 30. Bring all to one side: 20x² − 50x + 30 = 0. The discriminant is 2,500 − 2,400 = 100.
#example Example 3: A missing number c
For which k does x² − 60x + k = 0 have no real solution? 3,600 − 4k < 0, so k > 900.
#example Example 4: A missing number b
For which k does x² + kx + 400 = 0 have two real solutions? k² − 1,600 > 0. So k is less than −40 or greater than 40: (−∞, −40) or (40, ∞).
#example Example 5: Does the ball get so high?
A ball has the height {−5t² + 40t|−16t² + 160t} in {meters|feet} after t seconds. Does it reach {100 meters|500 feet}? {−5t² + 40t − 100 = 0 has the discriminant 1,600 − 2,000 = −400|−16t² + 160t − 500 = 0 has the discriminant 25,600 − 32,000 = −6,400}. There is no real solution, so it does not get there.
#example Example 6: k in front of x²
kx² − 40x + 10 = 0 has two different real solutions. 1,600 − 40k > 0, so k < 40. But k = 0 leaves no x², so k is not 0.
#example Example 7: Count the numbers
For how many whole numbers k does x² + kx + 20k + 500 = 0 have no real solution?
1. The discriminant is k² − 4(20k + 500) = k² − 80k − 2,000. It must be negative.
2. Its zeros are −20 and 100, because (k + 20)(k − 100) = k² − 80k − 2,000.
3. It is negative between them: from −19 to 99.
4. Those are 119 whole numbers.
#watch Watch out
At the ends, the discriminant is 0. Then there is one real solution.
#check Check yourself
Put one k from your answer into the equation. Is the discriminant right?
#sum Remember
- Positive: two real. 0: one. Negative: two with i.`,
  lq: `
# A line meets a parabola
At a common point, both rules give the same y. So set the right sides equal. You get a quadratic equation for x:
- two real solutions: the line cuts the parabola twice,
- one solution: the line only touches it,
- no real solution: they do not meet.
#example Example 1: Two points
y = x² − 20x + 300 and y = 30x − 300. Equal: x² − 50x + 600 = 0. So x is 20 or 30. The line gives the heights: (20, 300) and (30, 600).
#example Example 2: See it
y = x² − 2x − 2 and y = x − 2. Equal: x² − 3x = 0, so x is 0 or 3. The points are (0, −2) and (3, 1).
#example Example 3: How many points?
y = x² + 500 and y = 40x. Equal: x² − 40x + 500 = 0. The discriminant is 1,600 − 2,000 = −400. They do not meet.
#example Example 4: Two parabolas
y = 2x² − 20x and y = x² + 30x − 400. Equal: x² − 50x + 400 = 0, so x is 10 or 40.
#example Example 5: A whole family of lines
y = x² and y = 40x + k. x² − 40x − k = 0 has the discriminant 1,600 + 4k. They do not meet if it is negative: k < −400.
#example Example 6: Above or below?
y = x² and y = 50x − 600 meet at x = 20 and x = 30. The parabola opens up. So it is below the line between them, on (20, 30), and above the line outside.
#example Example 7: A line that touches
The line y = mx + 100 only touches the parabola y = x² + 10x + 500, and m is positive. Where does it touch?
1. Equal: x² + (10 − m)x + 400 = 0.
2. One solution, so the discriminant is 0: (10 − m)² = 1,600.
3. 10 − m is 40 or −40, so m is −30 or 50. Only 50 is positive.
4. x² − 40x + 400 = (x − 20)², so x = 20. The height is 50 × 20 + 100 = 1,100.
The point is (20, 1,100).
#watch Watch out
x alone is not the whole answer if you look for points. Find y, too.
#check Check yourself
Put x into both rules. The heights must be equal.
#sum Remember
- Set the right sides equal, and solve for x.
- The discriminant tells how many points there are.`,
}, {
  tp: { "Example 2: See it": graph([Q(1, -2, -1), Q(1, 1, 2)], { pts: [[-2, -1], [1, 2]], n: ["f", "g"] }) },
  qg: { "Example 2: Read a graph": graph([Q(-1, 1, 4)], { pts: [[1, 4], [-1, 0], [3, 0]] }) },
  vp: { "Example 3: From a graph": graph([Q(1, -1, -3)], { pts: [[-1, -3], [1, 1]] }), "M: Example 5: An arch": { kind: "arch", w: "40 m", h: "20 m" }, "US: Example 5: An arch": { kind: "arch", w: "200 ft", h: "50 ft" } },
  gv: { "Example 2: See it": graph([Q(1, 1, -3)], { pts: [[-1, 1], [0, -2], [1, -3], [2, -2], [3, 1]] }) },
  gq: { "Example 2: See it": graph([Q(-1, 1, 4)], { pts: [[-1, 0], [1, 4], [3, 0]] }) },
  mg: { "Example 2: A graph": graph([Q(1, 1, -1)], { pts: [[0, 0], [1, -1], [2, 0]] }) },
  lq: { "Example 2: See it": graph([Q(1, 1, -3), (x) => x - 2], { pts: [[0, -2], [3, 1]] }) },
});
