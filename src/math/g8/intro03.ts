// Grade 8 Topic 3: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";
import { lat, pg, q4, seg, tab, type XY } from "./pics";

const dots = (pts: XY[], x = 5, y = 3): CountPic => ({ kind: "quad4", x, y, pts: pts.map(([a, b]) => [a, b, ""]) }) as CountPic;
const curve = (f: (x: number) => number, a: number, b: number, x = 5, y = 3): CountPic => ({ kind: "quad4", x, y, pts: [], crv: [Array.from({ length: Math.round((b - a) * 8) + 1 }, (_, i): XY => [a + i / 8, Math.round(f(a + i / 8) * 100) / 100])] }) as CountPic;
const arrows = (l: number[], r: number[], to: XY[]): CountPic => ({ kind: "arrows", l: l.map(String), r: r.map(String), to }) as CountPic;
const sk = (p: XY[], b: string, xl: string, yl: string): CountPic => ({ kind: "sketch", xl, yl, p, b, nx: true }) as CountPic;

export const INTRO3 = intros({
  idf: `
# A machine with one answer
Think of a machine. You put a number in, and a number comes out. What goes in is the **input**. What comes out is the **output**. If each input always gives **exactly one output**, the machine is a **function**.
In a pair (x, y), x is the input and y is the output.
#example Example 1: Ordered pairs
(21, 40), (25, 33), (30, 33), (38, 50). Look only at the first numbers: 21, 25, 30 and 38 are all different. So every input has one output, and this is a function. The output 33 comes twice. That is allowed!
#example Example 2: An input that comes twice
(21, 40), (25, 33), (21, 47). The input 21 has two outputs, 40 and 47. So this is not a function.
What if the same pair is there twice, as in (21, 40), (25, 33), (21, 40)? Then 21 still has only one output, 40. It is a function.
#example Example 3: An arrow diagram
The picture shows a function: one arrow starts at each input on the left. Two arrows end at 60, and that is allowed.
#example Example 4: Rules from everyday life
- From a person to their height today: each person has one height. It is a function.
- From a height to a person: many people are equally tall. It is not a function.
#example Example 5: Turn the pairs around
(22, 31), (26, 45), (28, 31) is a function. Turned around, it is (31, 22), (45, 26), (31, 28). Now the input 31 has two outputs, 22 and 28. This is not a function any more.
#example Example 6: Inputs with a letter
(5n, 24), (n + 88, 35), (61, 50). n is a positive integer. For which n is this not a function?
1. Two inputs must be equal, and their outputs are different.
2. 5n = n + 88 gives 4n = 88, so n = 22. Both inputs are then 110.
3. Look at the third input, too. 5n = 61 gives no integer, and n + 88 = 61 gives a negative number.
So it is not a function for n = **22**.
#watch Watch out
Two inputs may share one output. Only one input with two outputs is not allowed.
#check Check yourself
Cover the outputs and look at the inputs alone. Is one of them there twice? Then compare its outputs.
#sum Remember
- Function: one output for each input.
- The same output may come again.
- Turned around, a function may stop being one.`,
  ifg: `
# One height above each x
A graph shows pairs (x, y). It is the graph of a **function** if each x has only one y. You can see this with a line.
#example Example 1: The vertical line test
Hold a pencil upright, like the y-axis, and move it slowly from left to right over the graph. The pencil is a **vertical line**. If it never meets the graph more than once at a time, the graph is a function.
#example Example 2: A curve that passes the test
The picture shows a curve that goes up and down. Every vertical line meets it once. So it is a function. It does not matter that the curve has the same height at different places.
#example Example 3: Shapes that do not pass
- A circle: a vertical line through its middle meets it at the top and at the bottom. That is two y-values for one x.
- A curve that opens to the right: it has an upper and a lower part. Not a function.
- A vertical line: one x has all y-values. Not a function.
#example Example 4: Lines
Every slanted line is a function. A horizontal line is a function, too: each x has one y, always the same one.
#example Example 5: A graph of single points
The points (−30, 20), (−10, 50), (20, 50) and (40, 10) are a function: all x are different. Now add the point (20, 70). The x-value 20 has two y-values, 50 and 70. So it is no function any more.
#example Example 6: Take points away
A graph has points above six x-values. Above one x there are 3 points, above another x there are 2, and above the others there is 1. At least how many points must go, so that a function is left?
1. Above each x, one point may stay.
2. From the 3 points, two must go. From the 2 points, one must go.
3. Together, **three points** must go.
#watch Watch out
Use a vertical line, not a horizontal one. A horizontal line may meet a function many times.
#check Check yourself
Choose an x where the graph looks strange. Go straight up and down from there, and count how often you meet the graph.
#sum Remember
- Move a vertical line over the graph.
- At most one point each time: a function.
- Two or more points for one x: not a function.`,
  tln: `
# From the rule to the table
A **linear function** has the form y = mx + b. A table shows some of its pairs: x in the upper row, y in the lower row. To fill the table, put each x into the rule.
#example Example 1: Find y
y = 12x + 35 and x = 20. First multiply: 12 × 20 = 240. Then add: 240 + 35 = 275. So y = 275.
#example Example 2: A negative x
y = 12x + 35 and x = −20. Now 12 × (−20) = −240, and −240 + 35 = −205. Use parentheses for a negative number.
#example Example 3: A negative slope
y = −11x + 50 and x = −30. Two negative factors give a positive product: −11 × (−30) = 330. Then 330 + 50 = 380.
#example Example 4: A fraction as slope
y = 3/8 x − 40 and x = 400. 3/8 of 400 is 150: divide by 8, then multiply by 3. 150 − 40 = 110.
#example Example 5: Find x
y = 12x + 35 and y = 515. Write the equation 12x + 35 = 515. Subtract 35: 12x = 480. Divide by 12: x = 40. Check it: 12 × 40 + 35 = 515.
#example Example 6: Another form
6x + 2y = 300 and x = 30. Put in x: 180 + 2y = 300. So 2y = 120, and y = 60.
#example Example 7: The slope is missing
The table in the picture shows y = kx + 25. What is the missing y?
1. One pair is complete: (20, 325). Put it in: 20k + 25 = 325.
2. So 20k = 300 and k = 15.
3. Now use the rule y = 15x + 25 for x = 60: 900 + 25 = **925**.
#watch Watch out
Only x is multiplied by the slope. The number b is added at the end, and it is not multiplied.
#check Check yourself
Do the y-values change in the right direction? With a positive slope, y must grow when x grows.
#sum Remember
- Find y: put in x, multiply, then add.
- Find x: write an equation and solve it.
- A complete pair helps you to find a missing slope.`,
  tgr: `
# From the rule to the table to the graph
You can draw the graph of every linear function in three steps: make a table, mark the points, and draw a line through them.
#example Example 1: y = 3x − 4
1. Choose some easy x: 0, 1 and 2.
2. Find y: −4, −1 and 2.
3. Mark (0, −4), (1, −1) and (2, 2), and draw the line. The points must lie on one straight line. You see it in the picture.
#example Example 2: A fraction as slope
y = 2/5 x + 1. Choose x-values that you can divide by 5: −5, 0 and 5. Then y is −1, 1 and 3, all without fractions.
#example Example 3: A point far away
y = −14x + 30 and x = −20. −14 × (−20) = 280, and 280 + 30 = 310. The point (−20, 310) is on the graph, even if your paper is too small for it.
#example Example 4: A dot in the wrong place
For y = 3x − 4, somebody marks (4, 9). Check it: 12 − 4 = 8, not 9. So this dot is wrong. You can also see it: it is not on the line with the others.
#example Example 5: From a table to the graph
A table has the points (−4, 3) and (4, −3). y falls by 6 while x grows by 8. So the slope is −6/8 = −3/4. In the middle, for x = 0, y is 0. The graph goes down through (0, 0).
#example Example 6: A special point
Which point of the graph of y = 15x − 220 has a y-value that is 4 times its x-value?
1. y must be 4x. Write 4x for y: 4x = 15x − 220.
2. Solve it: 220 = 11x, so x = 20.
3. y is 4 times 20, so 80. The point is **(20, 80)**.
4. Check it: 15 × 20 − 220 = 300 − 220 = 80.
#watch Watch out
The first number of a point goes right or left. The second number goes up or down. (1, −1) and (−1, 1) are different points.
#check Check yourself
Two points are enough for a line. Mark a third one. If it is not on the line, look for a mistake.
#sum Remember
- Choose easy x-values, and find each y.
- For a fraction, take multiples of its denominator.
- All points of a linear function are on one line.`,
  fvg: `
# Read a graph in two directions
A graph answers two kinds of questions: What is y for this x? And for which x is y equal to this number? You only need to know where to start.
#example Example 1: Find y
Start at x on the horizontal axis. Go straight up or down to the graph. Then go across to the y-axis and read y. In the picture, start at x = 2 and go up. You meet the graph at the height 3.
#example Example 2: Find x
Start at y on the vertical axis. Go across, to the left and to the right, until you meet the graph. Then go to the x-axis. There can be more than one answer! In the picture, the height 2 comes two times: at x = 0 and at x = 4.
#example Example 3: How many times?
Draw a horizontal line at the height you want. Count the places where it meets the graph. A curve with many turns can have the same height three or four times.
#example Example 4: The change of y
For x = −40, y is −25. For x = 30, y is 45. The change is the end minus the start: 45 − (−25) = 70. If y goes down, the change is negative.
#example Example 5: The greatest and the least value
Look for the highest point. Its height is the greatest value. At the point (35, 90), the greatest value is 90, not 35. In the same way, the lowest point gives the least value.
#example Example 6: Use an answer again
For x = 20, a graph has y = 50. For x = 50, it has y = −60. Start with 20 and use its y as the next x. Then you get 20 → 50 → −60.
#example Example 7: Above a height
For how many integers x is y greater than 2?
1. Draw a horizontal line at the height 2.
2. Look at the integers x one by one. Count only those with a point above the line.
3. A point on the line does not count, because 2 is not greater than 2.
In the picture, there are **three such integers**: 1, 2 and 3. For 0 and 4, the curve is exactly at the height 2.
#watch Watch out
Look at the numbers at the axes. One space can stand for 10 or 20, not only for 1.
#check Check yourself
Say your answer as a point (x, y). Is this point on the graph?
#sum Remember
- From x go up or down, from y go across.
- One x has one y. One y can have many x.
- Change of y: end minus start.`,
  tfg: `
# From the graph to the table
Every point of a graph gives one column of a table: x in the upper row, y in the lower row.
#example Example 1: Read the points
A line goes through (−40, 30), (−20, 10) and (10, −20). So the table has −40, −20 and 10 in the upper row and 30, 10 and −20 below them. Keep the order!
#example Example 2: Numbers at the axes
In the picture, one space across is 2, and one space up is 50. The line goes through the point that is 2 spaces to the right and 3 spaces up. That is x = 4 and y = 150.
#example Example 3: Find x
Which x belongs to y = 250? Start at 250 on the vertical axis and go across to the line. Then go down: x = 8.
#example Example 4: A column that does not fit
For the line in the picture, a table says x = 6, y = 180. Go up from 6: the line is at 200. So this column is wrong.
#example Example 5: Beyond the picture
What is y for x = 40 on the line of the picture?
1. The line starts at 50. For 2 more in x, y grows by 50.
2. From 0 to 40, there are 40 ÷ 2 = 20 steps.
3. 20 × 50 = 1,000. Add the start: y = 1,050.
#example Example 6: Beyond the picture, the other way
For which x is y = 17,550 on this line?
1. From 50 to 17,550, y must grow by 17,500.
2. That is 17,500 ÷ 50 = 350 steps.
3. Each step is 2 in x: 350 × 2 = 700. So x = **700**.
#watch Watch out
The start is not always 0. First take the start away, then count the steps.
#check Check yourself
Count the spaces, and multiply them by the number for one space. Or read the numbers at the axes directly.
#sum Remember
- One point, one column.
- Look at the numbers at both axes.
- On a line, equal steps in x give equal steps in y.`,
  slq: `
# What is a solution here?
An equation with x and y, such as 4x + 3y = 150, has no single number as its solution. A solution is a **pair** (x, y). Both numbers together make the equation true.
#example Example 1: Is it a solution?
Is (30, 10) a solution of 4x + 3y = 150? Put in x = 30 and y = 10: 120 + 30 = 150. Both sides are equal. Yes!
#example Example 2: Not a solution
Is (10, 30) a solution? 40 + 90 = 130, not 150. No. The order of the two numbers matters.
#example Example 3: Many solutions
(0, 50) is also a solution of 4x + 3y = 150, because 0 + 150 = 150. So is (60, −30): 240 − 90 = 150. There are infinitely many solutions. Together, they make a line.
#example Example 4: With y alone
Is (−20, 95) a solution of y = −4x + 15? The left side is 95. The right side is −4 × (−20) + 15 = 80 + 15 = 95. Yes.
#example Example 5: A missing number in the pair
(k, 20) is a solution of 9x − 5y = 260. Find k.
1. Put in y = 20: 9k − 100 = 260.
2. Add 100: 9k = 360. So k = 40.
#example Example 6: A missing number in the equation
(20, 11) is a solution of kx + 10y = 350. Put it in: 20k + 110 = 350. So 20k = 240, and k = 12.
#example Example 7: Two solutions of one equation
(20, 30) and (80, n) are solutions of 3x + ky = 420. What is n?
1. The first pair is complete. Put it in: 60 + 30k = 420. So 30k = 360, and k = 12.
2. Now you know the equation: 3x + 12y = 420.
3. Put in the second pair: 240 + 12n = 420. So 12n = 180, and n = **15**.
#watch Watch out
The first number is always x. And be careful with a minus: −5 × (−20) is positive.
#check Check yourself
Put both numbers into the equation. The left side and the right side must be the same number.
#sum Remember
- A solution is a pair that makes the equation true.
- A linear equation with x and y has infinitely many solutions.
- To find a missing letter, put in everything you know.`,
  snq: `
# Equations whose graph is a curve
In y = x², the x is squared. Such an equation has pairs (x, y) as solutions, too. You check them in the same way: put in both numbers. But the points do not make a straight line.
#example Example 1: A square
Is (20, 405) a solution of y = x² + 5? 20² = 400, and 400 + 5 = 405. Yes.
#example Example 2: A negative number
Is (−20, 405) a solution, too? (−20)² = −20 × (−20) = 400. So y is 405 again. Yes! The square of a negative number is positive.
#example Example 3: A minus sign in front
y = −x² + 50 and x = 30. First square: 900. Then the minus sign: −900. Then add: −900 + 50 = −850.
#example Example 4: A cube
y = 2x³ and x = −10. (−10)³ = −10 × (−10) × (−10) = −1,000. So y = −2,000. The cube of a negative number is negative.
#example Example 5: Divide by x
y = 360/x and x = −12. 360 ÷ (−12) = −30. So (−12, −30) is a solution.
#example Example 6: Find x
(k, 1,605) is a solution of y = x² + 5, and k is negative. k² = 1,600. The number 40 has this square, and so does −40. Because k is negative, k = −40.
#example Example 7: Find the equation first
(20, 1,207) is a solution of y = kx² + 7. What is y for x = −30?
1. Put in the pair: 400k + 7 = 1,207. So 400k = 1,200, and k = 3.
2. Now the equation is y = 3x² + 7.
3. For x = −30: (−30)² = 900, and 3 × 900 + 7 = **2,707**.
#watch Watch out
In 3x², only the x is squared. So for x = 20 it is 3 × 400, not 60². And x² is x times x, not 2 times x.
#check Check yourself
Square first. Then multiply by the number in front. Then add or subtract.
#sum Remember
- A solution is still a pair that makes the equation true.
- x and −x have the same square, but not the same cube.
- The graph is a curve, not a line.`,
  clf: `
# Two functions, two different forms
One function can be a table, another one an equation, a graph, or two points. To compare them, find the same thing for both: the **slope** or the **y-intercept**.
#example Example 1: The slope from a table
A is the table in the picture. From x = 20 to x = 30, y grows by 140. 140 ÷ 10 = 14. The slope of A is 14.
#example Example 2: The slope from an equation
B is y = 12x + 90. The number before x is the slope: 12. So A grows faster than B, because 14 is greater than 12.
#example Example 3: The y-intercept
Which one is higher for x = 0? B has 90. A has 25 in its table. So B starts higher, and A grows faster.
#example Example 4: Two points
C goes through (10, 80) and (30, 400). The rise is 320, and the run is 20. 320 ÷ 20 = 16. So the slope of C is 16, the greatest of the three.
#example Example 5: Negative slopes
−13 is less than −11. So y = −13x has a smaller slope than y = −11x. But it falls faster!
#example Example 6: Where are they equal?
A is y = 14x + 25, and B is y = 12x + 90. Set them equal: 14x + 25 = 12x + 90. So 2x = 65, and x = 32.5.
#example Example 7: How much greater?
A is the table in the picture. B goes through (0, 40) and (10, 150). How much greater is A than B for x = 100?
1. A has the slope 14 and starts at 25. For x = 100: 1,400 + 25 = 1,425.
2. B has the slope 110 ÷ 10 = 11 and starts at 40. For x = 100: 1,100 + 40 = 1,140.
3. The difference is 1,425 − 1,140 = **285**.
#watch Watch out
A function that starts higher does not have to grow faster. Look at the question: does it ask for the slope, for the start, or for a value?
#check Check yourself
Find the y-values of both functions for one more x. Do they fit your answer?
#sum Remember
- Table: change of y divided by change of x.
- Equation y = mx + b: m is the slope, b the y-intercept.
- Compare the same thing in both functions.`,
  iln: `
# Always the same change
A function is **linear** if y changes by the same amount for each 1 more in x. Its graph is a straight line, and it can be written as y = mx + b.
#example Example 1: Equations
- y = 20 − 13x is linear: m is −13, and b is 20.
- 30x + 10y = 50 is linear: solved for y, it is y = −3x + 5.
- y = x/25 is linear: that is 1/25 of x.
- y = 13x² is not linear: x is squared.
- y = 250/x is not linear: a number is divided by x.
#example Example 2: Equal steps in a table
x is 20, 21, 22, 23, and y is 50, 61, 72, 83. The changes of y are 11, 11 and 11. It is linear.
#example Example 3: Different steps in a table
The steps of x in the picture are 10, 20 and 40. So look at the slope of each step: 30 ÷ 10 = 3, 60 ÷ 20 = 3, and 120 ÷ 40 = 3. It is linear, with the slope 3.
#example Example 4: Not linear
x is 20, 21, 22, and y is 40, 50, 70. The changes are 10 and 20. They are not the same, so it is not linear.
#example Example 5: In words
- The side of a square and its perimeter: 1 more in the side gives 4 more in the perimeter. Linear.
- The side of a square and its area: from side 20 to 21 the area grows by 41, and from 21 to 22 by 43. Not linear.
#example Example 6: A number that must be 0
y = (k − 25)x² + 3kx + 40 is linear only for one number k. What is its slope then?
1. The term with x² must go. So k − 25 = 0, and k = 25.
2. But k stands in the next term, too! 3k = 75.
3. The function is y = 75x + 40. Its slope is **75**.
#watch Watch out
If the steps of x are not equal, equal changes of y mean nothing. Divide first.
#check Check yourself
Can you write it as y = mx + b, with no x², no x³ and no x under a fraction bar? Then it is linear.
#sum Remember
- Linear: the same slope everywhere.
- Table: compare the slopes of all steps.
- x², x³ or a number divided by x: not linear.`,
  elf: `
# Put a number into the function
To **evaluate** a function means to find its output. Put the input in for x, multiply, and then add or subtract.
#example Example 1: In words
"Multiply the input by 12, then subtract 30." For the input 20: 12 × 20 = 240, and 240 − 30 = 210. The output is 210.
#example Example 2: A negative input
y = −13x + 45 and x = −20. −13 × (−20) = 260. Then 260 + 45 = 305.
#example Example 3: A fraction
y = 7/8 x − 15 and x = 160. Divide by 8 first: 20. Then multiply by 7: 140. At the end: 140 − 15 = 125.
#example Example 4: From the output back to the input
y = 12x − 30 and y = 330. 12x − 30 = 330, so 12x = 360 and x = 30.
#example Example 5: Only the change
y = −13x + 45. By how much does y change when x goes from 20 to 50? You do not need both y-values. x changes by 30, and y by −13 × 30 = −390. The 45 does not matter here.
#example Example 6: Two functions in a row
First y = 5x − 20, then z = −3y + 50. For x = 30: y = 150 − 20 = 130. Now y is the input of the second function: z = −390 + 50 = −340.
#example Example 7: Two functions, backwards
First y = 5x − 20, then z = −3y + 50. For which x is z = −550?
1. Start at the end: −3y + 50 = −550. So −3y = −600, and y = 200.
2. Now the first function: 5x − 20 = 200. So 5x = 220, and x = **44**.
3. Check it forward: 5 × 44 − 20 = 200, and −3 × 200 + 50 = −550.
#watch Watch out
Multiply before you add. In 12x − 30, the 30 is not multiplied by 12.
#check Check yourself
Put your input in again. Do you get the output from the question?
#sum Remember
- Forward: multiply, then add or subtract.
- Backward: first undo the adding, then divide.
- For a change of y, only the slope counts.`,
  rcg: `
# How fast does it change?
The graph of a story often is a line. Its slope has a meaning: it is the **rate of change**. It tells how much y changes in 1 hour, in 1 minute or in 1 week.
#example Example 1: A line that goes up
The picture shows the pages from a printer. At 0 minutes, 120 pages are there. After 4 minutes, there are 360 pages. The change is 240 in 4 minutes. 240 ÷ 4 = 60. The rate is 60 pages per minute.
#example Example 2: A line that goes down
A card has $96. After 8 weeks, there are $0 left. The change is −96 in 8 weeks, so −12 per week. The minus sign says that it gets less.
#example Example 3: Two lines in one picture
The steeper line changes faster. To find out by how much, find both rates and subtract them. If one line gains 75 in an hour and the other one 48, the difference is 27 per hour.
#example Example 4: A line with parts
Some graphs are steep first and flat later. Then the rate is different in each part. Steep means a great change, flat means a small one, and level means no change at all.
#example Example 5: Far beyond the picture
{A tank starts with 120 liters and gets 60 liters per minute. After 30 minutes: 120 + 30 × 60 = 120 + 1,800 = 1,920 liters.|A tank starts with 30 gallons and gets 15 gallons per minute. After 30 minutes: 30 + 30 × 15 = 30 + 450 = 480 gallons.}
#example Example 6: The rate changes later
{The tank of Example 5 fills up like this until minute 25. Then a second hose helps, and the rate is twice as great. How many liters are there after 40 minutes?
1. In the first 25 minutes: 25 × 60 = 1,500 liters.
2. Then the rate is 120 liters per minute. 40 − 25 = 15 minutes are left: 15 × 120 = 1,800 liters.
3. Together with the start: 120 + 1,500 + 1,800 = **3,420 liters**.|The tank of Example 5 fills up like this until minute 25. Then a second hose helps, and the rate is twice as great. How many gallons are there after 40 minutes?
1. In the first 25 minutes: 25 × 15 = 375 gallons.
2. Then the rate is 30 gallons per minute. 40 − 25 = 15 minutes are left: 15 × 30 = 450 gallons.
3. Together with the start: 30 + 375 + 450 = **855 gallons**.}
#watch Watch out
The value at the start is not the rate. Take the start away before you divide.
#check Check yourself
Take another point of the line. Start plus rate times time must give its height.
#sum Remember
- Rate of change: change of y divided by change of x.
- Line goes down: the rate is negative.
- Look at the numbers at both axes.`,
  w2p: `
# Two points are enough
There is exactly one line through two points. So two points give you the whole function y = mx + b. First find the **slope** m, then the **y-intercept** b.
#example Example 1: One point with x = 0
(0, 40) and (20, 340). For x = 0, y is 40, so b = 40. The rise is 300 and the run is 20: m = 15. The function is y = 15x + 40.
#example Example 2: No point with x = 0
(20, 90) and (30, 210).
1. Slope: the rise is 120, the run is 10. So m = 12.
2. y-intercept: put one point in. 90 = 12 × 20 + b, so 90 = 240 + b, and b = −150.
3. The function is y = 12x − 150. Check the other point: 360 − 150 = 210.
#example Example 3: A line that goes down
(−20, 130) and (30, −420). The rise is −420 − 130 = −550, the run is 30 − (−20) = 50. So m = −11. Then b = 130 − (−11) × (−20) = 130 − 220 = −90.
#example Example 4: A fraction as slope
(40, 10) and (80, 35). The rise is 25, the run is 40. m = 25/40 = 5/8. b = 10 − 5/8 × 40 = 10 − 25 = −15.
#example Example 5: A third point
Is (100, 1,050) on the line of Example 2? 12 × 100 − 150 = 1,050. Yes.
#example Example 6: Where does it cross the x-axis?
A line goes through (20, 180) and (50, −270). At which x does it cross the x-axis?
1. Slope: −450 ÷ 30 = −15.
2. y-intercept: 180 + 300 = 480. So y = −15x + 480.
3. On the x-axis, y is 0: −15x + 480 = 0, so 15x = 480 and x = **32**.
#watch Watch out
The y of a point is b only if its x is 0. And subtract in the same order: second y minus first y, second x minus first x.
#check Check yourself
Put both points into your function. Both must fit.
#sum Remember
- m: rise divided by run.
- b: y minus m times x, for one of the points.
- Check with the point that you did not use.`,
  wft: `
# Find the rule behind a table
A table of a linear function shows pairs (x, y). Two columns are enough to find y = mx + b. The others are good for checking.
#example Example 1: The table has x = 0
In the picture, y is 35 for x = 0. So b = 35. From x = 0 to x = 20, y grows by 260. 260 ÷ 20 = 13, so m = 13. The function is y = 13x + 35.
#example Example 2: Steps that are not equal
x is 20, 30, 50 and y is 100, 210, 430. From 20 to 30: 110 ÷ 10 = 11. From 30 to 50: 220 ÷ 20 = 11. The slope is the same in both steps: m = 11.
#example Example 3: The table has no x = 0
Go on with Example 2. 100 = 11 × 20 + b, so 100 = 220 + b, and b = −120. The function is y = 11x − 120.
#example Example 4: Other letters
A table has the hours h and the cost C. For 20 hours it is $950, and for 30 hours $1,370. The change is 420 for 10 hours, so 42 for one. At the start: 950 − 840 = 110. So C = 42h + 110.
#example Example 5: Go on with the table
y = 13x + 35. What is y for x = 200? 2,600 + 35 = 2,635. You do not need all the columns in between.
#example Example 6: A second line from the first one
The table in the picture shows line A. Line B has the same y-intercept, but its slope is twice as great. What is y on line B for x = 50?
1. Line A is y = 13x + 35.
2. Line B has the slope 26 and the same b: y = 26x + 35.
3. For x = 50: 1,300 + 35 = **1,335**.
Be careful: y itself is not twice as great. On line A, it is 685.
#watch Watch out
Divide the change of y by the change of x, not the other way around. And do not take a y of the table as b if its x is not 0.
#check Check yourself
Test your function with a column you did not use.
#sum Remember
- Slope: change of y divided by change of x.
- y-intercept: the y for x = 0, or go back to it.
- One more column is your check.`,
  wsw: `
# A function for the story
In a story, look for two things: what is there at the **start**, and what is the **change** for each 1 more? The start is b, and the change is m.
#example Example 1: It gets more
{A tree is 210 centimeters high and grows 43 centimeters a year. h is its height after t years: h = 43t + 210.|A tree is 83 inches high and grows 17 inches a year. h is its height after t years: h = 17t + 83.}
#example Example 2: It gets less
A printer has 9,000 pages to print and prints 120 pages a minute. P is the number of pages left after t minutes: P = −120t + 9,000. The slope is negative.
#example Example 3: The change is for more than one step
A game gives 750 points every 5 levels. That is 750 ÷ 5 = 150 for one level. If you start with 400 points, then S = 150n + 400.
#example Example 4: Two values, no start
After 20 days, a store has 1,900 pens, and after 50 days 700 pens. The change is steady.
1. In 30 days, it changes by −1,200. That is −40 a day.
2. Go back 20 days to the start: 1,900 + 800 = 2,700.
3. N = −40d + 2,700.
#example Example 5: The first ones are in the price
A museum takes $180 for the first 20 visitors. Every visitor after that costs $12. For n visitors, n − 20 pay $12 each: C = 12(n − 20) + 180. Multiply out: C = 12n − 240 + 180, so C = 12n − 60.
#example Example 6: When is it there?
{After 20 minutes, a hot-air balloon is 1,460 meters high. After 32 minutes, it is 980 meters high. The change is steady. After how many minutes is it 300 meters high?
1. In 12 minutes, it changes by −480. That is −40 meters a minute.
2. From 980 down to 300, there are 680 meters to go.
3. 680 ÷ 40 = 17 more minutes. 32 + 17 = **49 minutes**.|After 20 minutes, a hot-air balloon is 4,620 feet high. After 32 minutes, it is 3,060 feet high. The change is steady. After how many minutes is it 850 feet high?
1. In 12 minutes, it changes by −1,560. That is −130 feet a minute.
2. From 3,060 down to 850, there are 2,210 feet to go.
3. 2,210 ÷ 130 = 17 more minutes. 32 + 17 = **49 minutes**.}
#watch Watch out
The change belongs to the letter, and the start stands alone. C = 43t + 210 and C = 210t + 43 are very different stories.
#check Check yourself
Put 0 in for the letter: you must get the start. Put in 1: you must get the start and one change.
#sum Remember
- Change for each 1: the slope.
- Value for 0: the y-intercept.
- It gets less: the slope is negative.`,
  wlf: `
# Read the equation from the line
A line in a picture shows both numbers of y = mx + b. The **y-intercept** b is where it crosses the y-axis. The **slope** m is the rise divided by the run.
#example Example 1: A line that goes up
In the picture, the line crosses the y-axis at −2. From there, it goes 4 right and 5 up. So m = 5/4 and b = −2: y = 5/4 x − 2.
#example Example 2: A line that goes down
A line crosses the y-axis at 30 and goes through (20, −190). It falls by 220 while x grows by 20. m = −220/20 = −11. So y = −11x + 30.
#example Example 3: Level and upright lines
- All points of a level line have the same y. Its equation is y = 25, for example. There is no x in it.
- All points of a vertical line have the same x. Its equation is x = 25. It is no function, and it has no slope.
#example Example 4: The y-axis is not in the picture
A line goes through (20, 50) and (30, 200). m = 150 ÷ 10 = 15. Then b = 50 − 15 × 20 = 50 − 300 = −250. So y = 15x − 250.
#example Example 5: Another form
Is 3x + 4y = 240 the equation of a line through (40, 30) and (80, 0)? Put in both points: 120 + 120 = 240, and 240 + 0 = 240. Yes.
#example Example 6: Move the line
Every point of the line y = 12x + 50 moves 10 to the right and 40 up. Which equation does the new line have?
1. Take one point of the old line: (0, 50). It moves to (10, 90).
2. The new line is as steep as the old one: its slope is 12, too.
3. Find b: 90 − 12 × 10 = −30. The new line is **y = 12x − 30**.
4. Check it with another point: (10, 170) moves to (20, 210), and 240 − 30 = 210.
#watch Watch out
The slope stands in front of x, and the y-intercept stands alone. Look at the numbers at the axes, too: one space is not always 1.
#check Check yourself
Put the numbers of two points of the line into your equation. Both must fit.
#sum Remember
- b: where the line crosses the y-axis.
- m: rise divided by run, negative if it goes down.
- Level line: y = a number. Vertical line: x = a number.`,
  wsp: `
# The slope and one point
If you know the **slope** and **one point** of a line, only the y-intercept b is missing. Put the point into y = mx + b and solve for b.
#example Example 1: Find b
The slope is 12, and the line goes through (20, 300). 300 = 12 × 20 + b, so 300 = 240 + b, and b = 60. The line is y = 12x + 60.
#example Example 2: Negative numbers
The slope is −11, and the line goes through (−30, 250). −11 × (−30) = 330. So 250 = 330 + b, and b = −80. The line is y = −11x − 80.
#example Example 3: A fraction
The slope is 5/8, and the line goes through (40, 5). 5/8 of 40 is 25. So 5 = 25 + b, and b = −20. The line is y = 5/8 x − 20.
#example Example 4: Parallel lines
Two **parallel** lines never meet. They have the same slope. Which line is parallel to y = 12x + 60 and goes through (10, 50)? The slope is 12 again. b = 50 − 120 = −70. So it is y = 12x − 70.
#example Example 5: In a story
A hall costs $75 an hour, and there is one fee. For 20 hours, you pay $1,640. The slope is 75. The fee: 1,640 − 1,500 = 140. So C = 75h + 140.
#example Example 6: The slope is hidden
A line is parallel to 30x − 2y = 50 and goes through (20, 180). Which line is it?
1. The slope of 30x − 2y = 50 is not 30! Solve for y first: −2y = −30x + 50, so y = 15x − 25.
2. Now you see the slope: 15.
3. Find b: 180 − 15 × 20 = 180 − 300 = −120.
4. The line is **y = 15x − 120**.
#watch Watch out
The y of the point is not b, unless its x is 0. And the sign matters: minus a negative number means adding.
#check Check yourself
Put the point into your equation. Both sides must be equal.
#sum Remember
- b is y minus m times x.
- Parallel lines: the same slope.
- Other forms: solve for y, then read the slope.`,
  ipg: `
# Every point tells something
In the graph of a story, a point (x, y) is one moment. The first number is read across, the second one going up. Together, they make a sentence.
#example Example 1: Make a sentence
{The graph shows the water in a tank over the minutes. The point (12, 450) says: after 12 minutes, there are 450 liters.|The graph shows the water in a tank over the minutes. The point (12, 110) says: after 12 minutes, there are 110 gallons.}
#example Example 2: The point at the start
The picture shows the paper in a printer. The line meets the vertical axis at 90. This is the point (0, 90): at the start, there are 90 sheets. It is not the change in a minute.
#example Example 3: The point on the horizontal axis
Where the line meets the horizontal axis, y is 0. In the picture, that is above 6 minutes: after 6 minutes, there is no paper left.
#example Example 4: One point is no change
{One point of a trip is (4, 290): after 4 hours, it is 290 kilometers. It does not say "290 kilometers in each hour".|One point of a trip is (4, 180): after 4 hours, it is 180 miles. It does not say "180 miles in each hour".} For a change, you need two points.
#example Example 5: Where two lines meet
Two lines meet at (45, 700). After 45 seconds, both are at 700. At this moment, nobody is ahead.
#example Example 6: A point without a picture
{h = −3t + 270 is the height of a balloon in meters after t seconds. At which point does its graph meet the horizontal axis, and what does it mean?
1. On the horizontal axis, h is 0: −3t + 270 = 0.
2. So 3t = 270, and t = 90.
3. The point is (90, 0): **after 90 seconds, the balloon is on the ground**.|h = −10t + 900 is the height of a balloon in feet after t seconds. At which point does its graph meet the horizontal axis, and what does it mean?
1. On the horizontal axis, h is 0: −10t + 900 = 0.
2. So 10t = 900, and t = 90.
3. The point is (90, 0): **after 90 seconds, the balloon is on the ground**.}
The other number is the start, and the number with t is the change in each second.
#watch Watch out
Do not switch the two numbers. First look which axis shows the time.
#check Check yourself
Say the sentence with both units. Does it fit the story?
#sum Remember
- (0, b): the value at the start.
- (a, 0): the moment when nothing is left.
- Two lines meet: both are equal at this moment.`,
  iid: `
# Up, down or level
Read a graph like a sentence, from left to right. Ask at each place: does y go up, go down, or stay the same?
- It goes up: the function is **increasing**.
- It goes down: the function is **decreasing**.
- It stays level: the function is **constant**.
#example Example 1: Name a part
Look at the picture. From x = 0 to x = 3, the graph goes up. So the function is increasing from 0 to 3. You name a part with its x-values, from where it begins to where it ends.
#example Example 2: The whole graph
The picture goes on: from 3 to 5, it stays level. From 5 to 8, it goes down. Then the graph ends.
#example Example 3: Tops and bottoms
Where a graph changes from increasing to decreasing, it has a top. Where it changes from decreasing to increasing, it has a bottom. To find this place, read the x below the top or the bottom.
#example Example 4: More than one part
A graph rises from 0 to 20, falls from 20 to 35, and rises again from 35 to 60. It is increasing in two parts: 0 to 20 and 35 to 60. Do not write "0 to 60", because in between, it falls.
#example Example 5: How long in all?
In Example 4, x is the time in hours. The rising parts are 20 and 25 hours long. In all, it rises for 45 hours.
#example Example 6: Compare rising and falling
A graph shows the temperature for 80 hours. It rises from 0 to 15, stays level from 15 to 40, falls from 40 to 62, and rises from 62 to 80. How many hours longer does it rise than fall?
1. It rises for 15 hours and for 80 − 62 = 18 hours. Together: 33 hours.
2. It falls for 62 − 40 = 22 hours.
3. The level part counts for neither of them.
4. 33 − 22 = **11 hours** longer.
#watch Watch out
Use the numbers at the horizontal axis, not the heights. And a high place is not the same as "increasing": a graph can be high and fall.
#check Check yourself
Put your finger on the left end and follow the graph. Say "up", "level" or "down" at each part.
#sum Remember
- Read from left to right.
- Name the parts with x-values.
- There can be several parts of the same kind.`,
  sgw: `
# A story as a line
A graph can tell a story without any numbers. Time goes from left to right. The height of the line shows an amount: the water in a tank, a distance or a temperature.
#example Example 1: From words to a line
A boat leaves the harbor, stops at an island, and comes back. Its distance from the harbor first **rises**, then **stays level**, then **falls**. You see this in the picture.
#example Example 2: From a line to words
A graph falls, stays level and falls again. It can be a bag of rice: some is used, then nobody cooks for a while, and then more is used.
#example Example 3: Fast and slow
A **steep** line means a fast change. A line that is almost flat means a slow change. Somebody who walks and then takes a train has a graph that rises slowly first, and then fast.
#example Example 4: The same all the time
If the change is the same in every minute, the graph is a straight line: it rises or falls **steadily**.
#example Example 5: Faster and faster
A ball rolls down a hill. In each second, it goes farther than in the second before. The graph of its way bends and gets steeper: it rises faster and faster. A ball that rolls on grass and comes to a stop gives a graph that rises more and more slowly.
#example Example 6: The form of a bucket
Water runs steadily into a bucket. The bucket is narrow at the bottom and wide at the top. How does the height of the water change?
1. The bottom is filled first. It is narrow, so a little water already makes the height grow a lot: the graph rises fast.
2. Then the water gets to the wide part. The same water spreads out, and the height grows slowly.
3. So the graph rises fast at first, and then slowly.
If water flows out, it is the other way around: the top part gets empty first.
#watch Watch out
The graph is not a picture of the place! A line that goes up does not mean that somebody climbs a hill. Read the name of the vertical axis first.
#check Check yourself
Point at each part of the line and say the part of the story that belongs to it. The number of parts must be the same.
#sum Remember
- Rises: more. Falls: less. Level: no change.
- Steep: fast. Flat: slow.
- A bend: the change itself changes.`,
}, {
  idf: { "Example 3: An arrow diagram": arrows([21, 30, 42], [55, 60, 75], [[0, 0], [1, 1], [2, 1]]) },
  ifg: { "Example 2: A curve that passes the test": curve((x) => 2 * Math.sin(x), -5, 5), "Example 5: A graph of single points": { ...dots([[-3, 2], [-1, 5], [2, 5], [4, 1]], 5, 8), sc: 10 } as CountPic },
  tln: { "Example 7: The slope is missing": tab([20, 60], [325, "?"]) },
  tgr: { "Example 1: y = 3x − 4": q4([{ p: [[0, -4], [1, -1], [2, 2]] }], 5, 5) },
  fvg: { "Example 1: Find y": curve((x) => 3 - ((x - 2) ** 2) / 4, -2.5, 5, 5, 4) },
  tfg: { "Example 2: Numbers at the axes": pg([{ p: lat(1, 1, 2, 50, 1) }], 2, 50) },
  clf: { "Example 1: The slope from a table": tab([0, 20, 30, 50], [25, 305, 445, 725]) },
  iln: { "Example 3: Different steps in a table": tab([20, 30, 50, 90], [65, 95, 155, 275]) },
  rcg: { "Example 1: A line that goes up": pg([{ p: lat(1, 1, 2, 120, 1) }], 2, 120, { xl: "minutes", yl: "pages" }) },
  wft: { "Example 1: The table has x = 0": tab([0, 20, 30, 70], [35, 295, 425, 945]) },
  wlf: { "Example 1: A line that goes up": seg([-4, -7], [0, -2], [4, 3]) },
  ipg: { "Example 2: The point at the start": pg([{ p: [[0, 90], [2, 60], [4, 30], [6, 0]] }], 1, 15, { xl: "minutes", yl: "sheets" }) },
  iid: { "Example 1: Name a part": sk([[0, 2], [3, 9], [5, 9], [8, 3]], "wlw", "x", "y") },
  sgw: { "Example 1: From words to a line": sk([[0, 0], [3, 8], [5, 8], [8, 0]], "lll", "time", "distance") },
});
