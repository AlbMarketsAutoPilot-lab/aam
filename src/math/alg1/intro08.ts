// Algebra 1 Topic 8: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { curves, scat, tab } from "./pics";

export const INTRO8 = intros({
  cqg: `
# Read a parabola
The graph of a **quadratic function** is a **parabola**. It looks like a bowl that opens up or down.
- **Vertex**: the turning point, the lowest or the highest point.
- **Axis of symmetry**: the vertical line through the vertex. Both halves are mirror images.
- **Zeros**: the x-values where the graph meets the x-axis.
#example Example 1: Read the graph
The vertex is (1, −4). The axis of symmetry is the line x = 1. The zeros are −1 and 3.
#example Example 2: Up or down?
This graph opens down. Its vertex (−1, 3) is the highest point.
#example Example 3: Rising and falling
In Example 2, the graph rises for x < −1, and it falls for x > −1. Always read from left to right.
#example Example 4: Above and below the x-axis
In Example 1, f(x) is negative between the zeros, for −1 < x < 3. Outside, it is positive.
#example Example 5: Mirror points
The axis is x = 20, and the graph goes through (13, 70). 13 is 7 to the left of the axis. So 27, 7 to the right, has the same height: (27, 70).
#example Example 6: The zeros give the axis
The zeros are −14 and 30. The axis is in the middle: (−14 + 30) ÷ 2 = 8.
#example Example 7: From equal heights to a zero
f is a quadratic function, and f(−22) = f(50). One zero is x = −6. What is the other zero?
1. The heights at −22 and 50 are equal. So the axis is in the middle: (−22 + 50) ÷ 2 = 14.
2. The zero −6 is 20 to the left of the axis.
3. So the other one is 20 to the right: 14 + 20 = 34.
#watch Watch out
"x = 1" is a line, and (1, −4) is a point. The axis is a line, the vertex is a point.
#check Check yourself
Are both zeros just as far from the axis?
#sum Remember
- The axis cuts the parabola into two mirror halves.`,
  drq: `
# Which x, which heights?
- The **domain** is the set of all x-values of the graph. Read it from left to right.
- The **range** is the set of all heights y. Read it from the lowest to the highest point.
A filled dot belongs to the graph, an open circle does not.
#example Example 1: No ends
If both arms go on without end, the domain is all real numbers. The vertex here is (1, −2), and the graph opens up. So the range is y ≥ −2.
#example Example 2: Opens down
The vertex is (20, 65), and the graph opens down. The range is y ≤ 65.
#example Example 3: Two ends
A graph goes from (10, 50) down to the vertex (14, 34) and up to (16, 38). The domain is 10 ≤ x ≤ 16. The range is 34 ≤ y ≤ 50.
#example Example 4: The vertex counts
In Example 3, the lowest point is the vertex, not an end. And only the higher end, (10, 50), gives the greatest height.
#example Example 5: An open circle
If (10, 50) is an open circle, the height 50 does not belong to the range: 34 ≤ y < 50. The domain is 10 < x ≤ 16.
#example Example 6: How often is a height reached?
A graph opens up with the vertex (20, 30). The height 31 is reached twice, the height 30 once, and the height 29 never.
#example Example 7: How far can the graph go?
A parabola that opens up has the vertex (20, 15). Its graph goes from x = 9 to x = n. The range is 15 ≤ y ≤ 136. What is the greatest possible n?
1. x = 9 is 11 to the left of the axis x = 20.
2. The mirror point has the same height: 20 + 11 = 31.
3. Until x = 31, no new height comes. Farther on, the graph would be higher than 136.
4. So n is at most 31. And it must be at least 20, because the graph must reach the vertex.
#watch Watch out
Do not read the range only at the two ends. Look at the vertex first.
#check Check yourself
Domain: x, left to right. Range: y, low to high.
#sum Remember
- The vertex gives one end of the range.`,
  trq: `
# Move, reflect, stretch
Start with f(x) = x². The rule **g(x) = a(x − h)² + k** tells what happens to the graph:
- h: it moves right (or left, if h is negative).
- k: it moves up (or down, if k is negative).
- a > 1: it is stretched vertically. 0 < a < 1: it is shrunk.
- a negative: it is also reflected over the x-axis.
#example Example 1: A move
20 right and 30 up: g(x) = (x − 20)² + 30. The vertex is (20, 30). In the picture, g is the graph of f, moved 3 right and 2 up: g(x) = (x − 3)² + 2.
#example Example 2: To the left
20 left: g(x) = (x + 20)². At x = −20, the parentheses are 0.
#example Example 3: A stretch
g(x) = 20x². Every height is 20 times as large. (3, 9) becomes (3, 180).
#example Example 4: A reflection
g(x) = −x² + 30. The graph opens down, and its vertex is (0, 30).
#example Example 5: The order
First stretch by 10, then move 40 up: 10x² + 40. But first 40 up and then the stretch: 10(x² + 40) = 10x² + 400.
#example Example 6: Follow a point
g(x) = −20(x − 30)² + 11. The point (2, 4) goes 30 to the right. Its height becomes −20 × 4 + 11 = −69. So it becomes (32, −69).
#example Example 7: How far down?
The graph of x² is stretched by the factor 10 and then moved right and down. Now it goes through (16, 50) and (24, 50). How far was it moved down?
1. Both points have the same height. So the axis is in the middle: x = 20.
2. Each point is 4 beside the axis. So it is 10 × 4² = 160 higher than the vertex.
3. The height of the vertex is 50 − 160 = −110.
4. The graph was moved 110 down.
#watch Watch out
(x − 20)² is a move to the **right**. The sign in the parentheses looks the other way around.
#check Check yourself
Put the x-value of the vertex in. The parentheses must be 0.
#sum Remember
- In the parentheses: left and right. At the end: up and down.`,
  gvf: `
# Vertex first, then the arms
**Vertex form**: f(x) = a(x − h)² + k. The vertex is (h, k).
To graph it:
1. Mark the vertex.
2. Go 1 to the side: the height changes by a × 1.
3. Go 2 to the side: the height changes by a × 4. Three to the side: a × 9.
4. Mark the mirror points on the other side.
#example Example 1: Read the vertex
f(x) = 20(x − 30)² + 50 has the vertex (30, 50). It opens up, because 20 is positive.
#example Example 2: Plus in the parentheses
f(x) = −20(x + 30)² − 50 has the vertex (−30, −50), and it opens down.
#example Example 3: Draw it
f(x) = 2(x − 1)² − 3. The vertex is (1, −3). 1 to the side is 2 higher: (0, −1) and (2, −1).
#example Example 4: From the graph to the rule
The vertex is (−1, 4), and 1 to the side the graph is 3 lower. So f(x) = −3(x + 1)² + 4.
#example Example 5: The height on the y-axis
f(x) = 10(x − 5)² − 90. For x = 0, the square is 25. So f(0) = 250 − 90 = 160.
#example Example 6: A mirror point
f(x) = 10(x − 25)² + 7 goes through (28, 97). 28 is 3 to the right of the axis. So (22, 97) is the mirror point.
#example Example 7: A triangle in the parabola
The vertex of f(x) = 10(x − 20)² + 7 and its points at x = 14 and x = 26 are the corners of a triangle. What is its area?
1. The vertex is (20, 7). Both points are 6 beside it.
2. So they are 10 × 6² = 360 higher. That is the height of the triangle.
3. The base goes from 14 to 26. It is 12 long.
4. The area is 12 × 360 ÷ 2 = 2,160.
#watch Watch out
Square first, then multiply by a.
#check Check yourself
Are your points the same on both sides of the axis?
#sum Remember
- Vertex (h, k), then steps of a × 1, a × 4, a × 9.`,
  wvp: `
# Two points are enough
If you know the **vertex** (h, k) and **one more point**, you can find the rule:
1. Write f(x) = a(x − h)² + k with the vertex.
2. Put the other point in for x and f(x).
3. Solve for a.
#example Example 1: Find a
Vertex (20, 30), point (21, 37). So 37 = a × 1² + 30, and a = 7. The rule is f(x) = 7(x − 20)² + 30.
#example Example 2: Farther from the vertex
Vertex (20, 30), point (25, 80). 80 = a × 25 + 30. So 25a = 50, and a = 2.
#example Example 3: The point is lower
Vertex (10, 90), point (13, 0). 0 = a × 9 + 90. So a = −10. The graph opens down.
#example Example 4: A negative x
Vertex (−30, 5), point (−26, 37). The parentheses are −26 + 30 = 4. So 37 = 16a + 5, and a = 2.
#example Example 5: Read it from a graph
The vertex is (1, −2), and the graph goes through (3, 2). From the vertex, 2 to the side is 4 higher. So 4a = 4, a = 1, and f(x) = (x − 1)² − 2.
#example Example 6: Another value
For the function in Example 2: f(30) = 2 × 10² + 30 = 230.
#example Example 7: The vertex is hidden
The least value of a quadratic function f is −50, and f(13) = f(21) = 30. What is f(27)?
1. Equal heights: the axis is in the middle of 13 and 21. It is x = 17.
2. So the vertex is (17, −50).
3. Put 21 in: 30 = a × 4² − 50. So 16a = 80, and a = 5.
4. f(27) = 5 × 10² − 50 = 450.
#watch Watch out
Divide by the **square** of the distance, not by the distance.
#check Check yourself
Put the point into your rule. The height must be right.
#sum Remember
- Vertex into the form, point into the rule, solve for a.`,
  dft: `
# From f to g
You know the graph of f. Then you can find the graph of **g(x) = a × f(x + b) + c** step by step:
- f(x + b): b to the left. f(x − b): b to the right.
- a × f(x): every height is multiplied by a. A minus sign reflects the graph over the x-axis.
- f(−x): reflection over the y-axis.
- + c: up. − c: down.
#example Example 1: A move
g(x) = f(x − 20) + 30 is the graph of f, moved 20 right and 30 up.
#example Example 2: A move to the left
g(x) = f(x + 20) − 30: 20 left and 30 down.
#example Example 3: Stretch and reflect
g(x) = −20f(x): reflect over the x-axis, and stretch vertically by 20.
#example Example 4: Shrink
g(x) = 0.25f(x): every height becomes one fourth.
#example Example 5: Two vertices
f has the vertex (10, 15), and g has the vertex (−20, 55), and both have the same shape. The move is 30 left and 40 up. So g(x) = f(x + 30) + 40.
#example Example 6: Follow a point
f goes through (10, 7). On the graph of g(x) = 20f(x − 30) + 5, the point goes 30 right, and its height becomes 20 × 7 + 5 = 145. So it is (40, 145).
#example Example 7: The greatest value
The least value of f is 13. The greatest value of g(x) = −20f(x + 30) + c is 41. What is c?
1. The move to the left does not change any height.
2. Multiplied by −20, the least value of f becomes the greatest one: −20 × 13 = −260.
3. Then c is added: −260 + c = 41.
4. So c = 301.
#watch Watch out
First multiply, then add. And "+ 20" next to x means **left**.
#check Check yourself
Follow the vertex of f through all steps.
#sum Remember
- Inside: left and right, against the sign. Outside: heights.`,
  gsf: `
# Find the axis first
**Standard form**: f(x) = ax² + bx + c.
1. The axis of symmetry is x = −b/(2a).
2. Put this x into the rule. That gives the height of the vertex.
3. c is the height at x = 0. Mark (0, c) and its mirror point.
4. a positive: the graph opens up. a negative: it opens down.
#example Example 1: The axis
f(x) = x² − 60x + 500. Here a = 1 and b = −60. So x = 60/2 = 30.
#example Example 2: The vertex
In Example 1, f(30) = 900 − 1,800 + 500 = −400. The vertex is (30, −400).
#example Example 3: A number in front
f(x) = 10x² + 80x + 90. The axis is x = −80/20 = −4. f(−4) = 160 − 320 + 90 = −70. The vertex is (−4, −70).
#example Example 4: Draw it
f(x) = x² − 2x − 3. The axis is x = 1, and the vertex is (1, −4). At x = 0 and x = 2, the height is −3.
#example Example 5: Opens down
f(x) = −10x² + 200x. The axis is x = −200/(−20) = 10. The vertex is (10, 1,000).
#example Example 6: The mirror point of (0, c)
In Example 3, (0, 90) is 4 to the right of the axis. Its mirror point is (−8, 90).
#example Example 7: b is missing
The graph of f(x) = 10x² + bx + 33 has the axis of symmetry x = −2. What is the height of its vertex?
1. −b/(2a) = −2, and 2a = 20. So b = 40.
2. f(−2) = 10 × 4 + 40 × (−2) + 33.
3. That is 40 − 80 + 33 = −7.
#watch Watch out
Divide by **2a**, not by a. And mind the minus sign in front of b.
#check Check yourself
Put in two x-values that are just as far from the axis. The heights must be equal.
#sum Remember
- x = −b/(2a), then put it in.`,
  cqe: `
# Each form shows something
The same function can be written in three forms. Each one shows something at once:
- **Standard form** ax² + bx + c: the height c at x = 0.
- **Factored form** a(x − p)(x − q): the zeros p and q.
- **Vertex form** a(x − h)² + k: the vertex (h, k), and so the least or greatest value k.
#example Example 1: One function, three forms
f(x) = x² − 50x + 600 = (x − 20)(x − 30) = (x − 25)² − 25. The height at x = 0 is 600. The zeros are 20 and 30. The vertex is (25, −25).
#example Example 2: Minimum or maximum
f(x) = −10(x − 7)² + 80 has the maximum 80, because the graph opens down.
#example Example 3: The zeros
f(x) = 20(x + 30)(x − 40) is 0 at x = −30 and x = 40.
#example Example 4: The vertex from the zeros
In Example 3, the middle of −30 and 40 is 5. So the vertex is at x = 5.
#example Example 5: Increasing and decreasing
f(x) = x² − 50x + 600 has the axis x = 25 and opens up. So it decreases for x < 25 and increases for x > 25.
#example Example 6: Compare two functions
The minimum of x² + 40 is 40. The minimum of (x − 90)² + 30 is 30. So the second one is less, although 90 is a large number.
#example Example 7: From the zeros to the y-axis
f has the zeros −10 and 4, and its greatest value is 98. At which height does its graph cross the y-axis?
1. f(x) = a(x + 10)(x − 4).
2. The vertex is in the middle of −10 and 4, at x = −3.
3. There the factors are 7 and −7. So −49a = 98, and a = −2.
4. At x = 0: −2 × 10 × (−4) = 80.
#watch Watch out
The minimum is the **height** of the vertex, not its x-value.
#check Check yourself
Put x = 0 into every form. You must get the same number.
#sum Remember
- c: y-axis. Factors: zeros. Square: vertex.`,
  drqe: `
# Find the vertex, then look at a
For every quadratic function without limits, the **domain** is all real numbers: you can square every number.
The **range** ends at the vertex:
- a positive: y ≥ height of the vertex.
- a negative: y ≤ height of the vertex.
#example Example 1: Vertex form
f(x) = 20(x − 7)² + 90. The square is 0 or more. So the range is y ≥ 90.
#example Example 2: A minus sign in front
f(x) = −20(x + 7)² + 90. The range is y ≤ 90.
#example Example 3: Standard form
f(x) = x² − 40x + 350. The axis is x = 20, and f(20) = 400 − 800 + 350 = −50. So the range is y ≥ −50.
#example Example 4: A domain with two ends
f(x) = (x − 20)² + 30 for 17 ≤ x ≤ 30. The vertex is in the domain: 30 is the least value. The end farther from it is x = 30: 10² + 30 = 130. So the range is 30 ≤ y ≤ 130.
#example Example 5: The vertex is not in the domain
The same function for 25 ≤ x ≤ 30. Now the vertex does not count. f(25) = 55 and f(30) = 130. So the range is 55 ≤ y ≤ 130.
#example Example 6: Find a missing number
The range of x² − 40x + c is y ≥ 11. At the axis x = 20, the terms with x give −400. So c − 400 = 11, and c = 411.
#example Example 7: Count the whole numbers
The domain of f(x) = x² − 20x + 85 is 7 ≤ x ≤ 19. How many whole numbers are in its range?
1. The axis is x = 10, and f(10) = 100 − 200 + 85 = −15.
2. x = 7 is 3 from the axis, and x = 19 is 9 from it. So look at x = 19.
3. f(19) = −15 + 9² = 66.
4. The range is −15 ≤ y ≤ 66. From −15 to 66, with both ends, there are 81 + 1 = 82 whole numbers.
#watch Watch out
Putting in only the two ends of the domain is not enough. The vertex may lie between them.
#check Check yourself
Is the height of the vertex in your range?
#sum Remember
- Domain of the rule: all numbers. Range: from the vertex on.`,
  ipq: `
# What does this part mean?
A rule in a story has parts with a meaning. Look at the form, and ask: when is this part 0?
For a ball in the air, h(t) is the height after t seconds.
#example Example 1: The start
h(t) = {−5t² + 11t + 37|−16t² + 45t + 37}, in {meters|feet}. For t = 0, only 37 is left. So the ball starts at a height of {37 meters|37 feet}.
#example Example 2: The speed at the start
In Example 1, {11|45} belongs to t. It is the speed at the start: {11 meters|45 feet} per second. The term {−5t²|−16t²} comes from gravity.
#example Example 3: The landing
h(t) = {−5(t − 9)(t + 2)|−16(t − 9)(t + 2)}. At t = 9, the first factor is 0, so the height is 0. The ball lands after 9 seconds. t = −2 is before the start, so it has no meaning here.
#example Example 4: The highest point
h(t) = {−5(t − 3)² + 61|−16(t − 3)² + 213}. The square is 0 at t = 3. So the greatest height is {61 meters|213 feet}, after 3 seconds.
#example Example 5: A price
A museum sells 410 tickets at $23 each. For each $1 less, it sells 30 more. After x steps, the price is 23 − x, and the number of tickets is 410 + 30x. The product is the money that comes in.
#example Example 6: A profit
P(x) = −(x − 45)² + 2,300. At the price of $45, the profit is the greatest: $2,300.
#example Example 7: Two steps more
A model rocket starts from a tower: h(t) = {−5(t − 11)(t + 1) meters|−16(t − 11)(t + 1) feet}. How much higher than the start is its highest point?
1. The height is 0 at t = 11 and t = −1. The highest point is in the middle: t = 5.
2. h(5) = {−5 × (−6) × 6 = 180 meters|−16 × (−6) × 6 = 576 feet}.
3. At the start, t = 0: {−5 × (−11) × 1 = 55 meters|−16 × (−11) × 1 = 176 feet}.
4. The difference is {180 − 55 = 125 meters|576 − 176 = 400 feet}.
#watch Watch out
A time and a height are not the same. Look at the unit.
#check Check yourself
Put in t = 0. Does the start make sense?
#sum Remember
- Standard form: start. Factors: landing. Vertex form: highest point.`,
  wlqe: `
# Differences, second differences, quotients
Look at the values for equal steps of x:
- Equal **differences**: linear, f(x) = mx + b.
- Equal **second differences**: quadratic, f(x) = ax² + bx + c. The second difference is 2a.
- Equal **quotients**: exponential, f(x) = a × b^(x).
In all three, the value at x = 0 helps.
#example Example 1: Linear
30, 43, 56, 69: each step adds 13. So f(x) = 13x + 30.
#example Example 2: Exponential
7, 70, 700, 7,000: each step multiplies by 10. So f(x) = 7 × 10^(x).
#example Example 3: Quadratic
For x = 0, 1, 2, 3, the values are 30, 50, 110, 210. The differences are 20, 60, 100, and the second differences are 40. So a = 20, and f(x) = 20x² + 30.
#example Example 4: With a term bx
The values are 40, 65, 110, 175. The differences are 25, 45, 65, and the second differences are 20. So a = 10. At x = 0, the value is 40. From x = 0 to x = 1, it changes by a + b = 25, so b = 15. The rule is 10x² + 15x + 40.
#example Example 5: Read the vertex
In this table, the values are the same on both sides of x = 1. So the vertex is (1, 20). One step to the side adds 7. The rule is 7(x − 1)² + 20.
#example Example 6: Go on
In Example 4, the next difference is 85. So the next value is 175 + 85 = 260.
#example Example 7: Two functions, two kinds
f is linear, and g is exponential. f(0) = g(0) = 20 and f(1) = g(1) = 120. What is g(3) − f(3)?
1. f adds 100 in each step: f(3) = 20 + 300 = 320.
2. g multiplies by 6 in each step: g(3) = 20 × 216 = 4,320.
3. The difference is 4,320 − 320 = 4,000.
#watch Watch out
The second difference is **2a**, so take half of it.
#check Check yourself
Test your rule with a value that you did not use.
#sum Remember
- Differences, second differences, quotients: test them in this order.`,
  clq: `
# Who wins in the end?
Linear, quadratic and exponential functions grow in different ways:
- **Linear**: the same amount in each step.
- **Quadratic**: a little more in each step.
- **Exponential** with a base greater than 1: the same factor in each step.
In the end, exponential growth passes every linear and every quadratic function.
#example Example 1: Values far out
At x = 20: 1,000x is 20,000. 100x² is 40,000. 2^(x) is 1,048,576.
#example Example 2: Small at first
At x = 5, the same three functions have the values 5,000 and 2,500 and 32. The exponential one starts slowly.
#example Example 3: A base less than 1
900 × 0.25^(x) falls. So it does not pass anything.
#example Example 4: Average rate of change
From a to b, it is (f(b) − f(a)) ÷ (b − a). For f(x) = 20x² from 3 to 8: (1,280 − 180) ÷ 5 = 220.
#example Example 5: Double x
70x becomes 2 times as large. 70x² becomes 4 times as large. 70^(x) is squared.
#example Example 6: From which x on?
When does 3^(x) pass 90x²? At x = 7: 2,187 and 4,410. At x = 8: 6,561 and 5,760. So from x = 8 on.
#example Example 7: Where does the step end?
From x = 3 to x = n, the average rate of change of f(x) = 20x² is 300. What is n?
1. The change is 20n² − 20 × 3². Divide it by n − 3.
2. n² − 3² = (n + 3)(n − 3). So the rate is 20(n + 3).
3. 20(n + 3) = 300, so n + 3 = 15 and n = 12.
4. Check: f(12) = 2,880 and f(3) = 180. 2,700 ÷ 9 = 300.
#watch Watch out
"Greater now" does not mean "greater in the end".
#check Check yourself
Calculate two or three values far out.
#sum Remember
- In the end: exponential before quadratic before linear.`,
  ilq: `
# Three tests
You have a table with equal steps of x. Which kind of function is it?
1. Are the **differences** equal? Then it is linear.
2. Are the **second differences** equal? Then it is quadratic.
3. Are the **quotients** equal? Then it is exponential.
#example Example 1: First test
100, 119, 138, 157: the differences are all 19. Linear.
#example Example 2: Second test
10, 20, 50, 100, 170: the differences are 10, 30, 50, 70. The second differences are all 20. Quadratic.
#example Example 3: Third test
6, 60, 600, 6,000: the quotients are all 10. Exponential.
#example Example 4: None of them
1, 20, 21, 50, 52. The differences are 19, 1, 29, 2, and nothing is equal. It is none of the three.
#example Example 5: Falling values
800, 200, 50, 12.5: the quotients are all 0.25. That is exponential, too.
#example Example 6: Look at the steps of x
In this table, x grows by 10 each time. That is fine: the steps are equal. The second differences are all 200. So it is quadratic, and 200 = 2a × 10², so a = 1.
#example Example 7: A gap in the table
f is quadratic, with f(0) = 17, f(1) = 20 and f(3) = 86. Its second differences are all 20. What is f(2)?
1. The first difference is 20 − 17 = 3.
2. The next one is 3 + 20 = 23.
3. f(2) = 20 + 23 = 43.
4. Check: the third difference is 43, and 43 + 43 = 86.
#watch Watch out
If the steps of x are not equal, the three tests do not work.
#check Check yourself
Test **all** steps, not only the first two.
#sum Remember
- Linear: differences. Quadratic: second differences. Exponential: quotients.`,
  ere: `
# The best curve for data
Real data never fit a curve exactly. **Regression** finds the curve that fits best. For exponential regression, it is y = a × b^(x).
- a is the value at x = 0.
- b is the factor for each step.
- **Residual** = measured value − predicted value.
#example Example 1: What does a tell?
y = 730 × 1.04^(x), with x in years. At the start, the value is about 730.
#example Example 2: What does b tell?
1.04 = 104%. So the number grows by 4% each year. With 0.91, it would fall by 9%.
#example Example 3: Predict
For y = 700 × 1.1^(x), the prediction for x = 2 is 700 × 1.21 = 847.
#example Example 4: Look at the dots
The dots rise, and they rise faster and faster. So a curve with a base greater than 1 fits better than a line.
#example Example 5: A residual
The prediction is 847, and the measured value is 860. The residual is 860 − 847 = 13. The dot lies above the curve.
#example Example 6: How good is the fit?
Square each residual, and add the squares. Residuals of 10, −11 and 7 give 100 + 121 + 49 = 270. A smaller sum is a better fit.
#example Example 7: Back to the curve
Exponential regression gives y = a × 5^(x). The point (2, 760) has the residual 10. What does the curve predict for x = 3?
1. Predicted value = measured value − residual: 760 − 10 = 750.
2. From x = 2 to x = 3 is one step: multiply by 5.
3. 750 × 5 = 3,750.
4. You do not need a. But you can find it: 750 ÷ 25 = 30.
#watch Watch out
A point above the curve has a **positive** residual.
#check Check yourself
Measured = predicted + residual.
#sum Remember
- a: start. b: factor. Residual: measured − predicted.`,
}, {
  cqg: { "Example 1: Read the graph": curves([(x) => (x - 1) ** 2 - 4], [-3, 5], [-5, 5], { pts: [[1, -4]] }), "Example 2: Up or down?": curves([(x) => 3 - (x + 1) ** 2], [-5, 3], [-5, 5], { pts: [[-1, 3]] }) },
  drq: { "Example 1: No ends": curves([(x) => (x - 1) ** 2 - 2], [-3, 5], [-4, 6], { pts: [[1, -2]] }) },
  trq: { "Example 1: A move": curves([(x) => x * x, (x) => (x - 3) ** 2 + 2], [-3, 6], [-1, 9], { n: ["f", "g"] }) },
  gvf: { "Example 3: Draw it": curves([(x) => 2 * (x - 1) ** 2 - 3], [-2, 4], [-4, 6], { pts: [[1, -3], [0, -1], [2, -1]] }), "Example 4: From the graph to the rule": curves([(x) => 4 - 3 * (x + 1) ** 2], [-4, 2], [-5, 5], { pts: [[-1, 4], [0, 1]] }) },
  wvp: { "Example 5: Read it from a graph": curves([(x) => (x - 1) ** 2 - 2], [-3, 5], [-4, 6], { pts: [[1, -2], [3, 2]] }) },
  gsf: { "Example 4: Draw it": curves([(x) => x * x - 2 * x - 3], [-3, 5], [-5, 5], { pts: [[1, -4], [0, -3], [2, -3]] }) },
  wlqe: { "Example 5: Read the vertex": tab([-1, 0, 1, 2, 3], [48, 27, 20, 27, 48]) },
  ilq: { "Example 6: Look at the steps of x": tab([0, 10, 20, 30, 40], [5, 105, 405, 905, 1605]) },
  ere: { "Example 4: Look at the dots": scat({ nx: 7, ny: 6, sx: 1, sy: 10 }, [[0, 6], [1, 8], [2, 13], [3, 17], [4, 27], [5, 37], [6, 56]]) },
});
