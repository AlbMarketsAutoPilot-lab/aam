// Algebra 1 Topic 4: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { half2, pg, q4 } from "./pics";

export const INTRO4 = intros({
  grs: `
# Where two graphs meet
A **system** of two linear equations has two lines. Its solution is the point that lies on **both** lines. So draw both lines and read the point where they cross.
If an equation has the form ax + by = c, solve it for y first, or find its two intercepts.
#example Example 1: Read the solution
Line A is y = x − 1, and line B is y = −x + 3. In the graph they cross at (2, 1). Test it: 2 − 1 = 1 and −2 + 3 = 1. So the solution is x = 2, y = 1.
#example Example 2: Solve for y first
20x + 10y = 50 and y = x + 2. The first line is y = −2x + 5. Draw both lines: they cross at (1, 3).
#example Example 3: An equation with x on both sides
Solve 30x + 10 = 10x + 50 with a graph. Draw each side as a line: y = 30x + 10 and y = 10x + 50. They cross at x = 2, where both have the height 70. So x = 2 is the solution.
#example Example 4: Between the lines of the grid
y = 4x and y = −2x + 9 cross between two lines of the grid. Set both equal: 4x = −2x + 9, so 6x = 9 and x = 1.5. Then y = 6.
#example Example 5: f(x) and g(x)
Where two graphs cross, f(x) = g(x). If you look for f(x) = g(x) + 20, find the x where f is 20 **higher** than g.
#example Example 6: An area
The lines y = 2x and y = −2x + 40 and the x-axis make a triangle. The lines cross at (10, 20). The base goes from 0 to 20. The area is 20 × 20 ÷ 2 = 200.
#example Example 7: One height is a multiple of the other
f(x) = 10x + 20 and g(x) = 3x − 6. For which x is f(x) = 5g(x)?
1. Write 5g(x) as 5(3x − 6) = 15x − 30.
2. Set them equal: 10x + 20 = 15x − 30.
3. So 50 = 5x, and x = 10.
4. Check: f(10) = 120 and g(10) = 24, and 5 × 24 = 120.
In a graph, first read both equations from the lines.
#watch Watch out
For a point, x comes first. If the question asks for x only, do not give the height.
#check Check yourself
Put the point into **both** equations. Reading a graph is never perfectly exact.
#sum Remember
- Solution = crossing point.
- f(x) = g(x) is true at the x of the crossing point.`,
  ngr: `
# Cross, parallel or the same
Two lines can lie to each other in three ways:
- They **cross once**: one solution. Their slopes are different.
- They are **parallel**: no solution. The slopes are equal, but the y-intercepts are not.
- They are **the same line**: infinitely many solutions. Slopes and y-intercepts are equal.
So solve each equation for y, and compare both numbers.
#example Example 1: One solution
y = 50x + 10 and y = −20x + 80. The slopes 50 and −20 are different. So the lines cross exactly once, maybe outside of your picture.
#example Example 2: No solution
y = 50x + 10 and 2y = 100x + 70. The second one is y = 50x + 35. Same slope, other y-intercept: the lines are parallel, and there is no solution.
#example Example 3: Infinitely many
y = 50x + 10 and 3y = 150x + 30. The second one is y = 50x + 10, too. It is the same line, so every point of it is a solution.
#example Example 4: Lines through points
A goes through (10, 20) and (30, 80), and B through (10, 50) and (20, 80). The slopes are 60/20 = 3 and 30/10 = 3. For x = 10, A has the height 20 and B has 50. So the lines are parallel.
#example Example 5: Three lines
For three lines, a solution must lie on **all three**. If the lines cross in three different points, there is no solution for all of them.
#example Example 6: Past the picture
y = 1/10 x + 5 and y = 1/5 x + 1 do not cross in a small picture. But the slopes are different. 1/10 x + 5 = 1/5 x + 1 gives x = 40. So there is one solution, far on the right.
#example Example 7: Make two lines parallel
Line A is 30x − 10y = 70. Line B goes through (4, 11) and (9, k). For which k is there no solution?
1. Solve A for y: y = 3x − 7. Its slope is 3.
2. There is no solution if B has the same slope and is another line.
3. From (4, 11) to (9, k), x changes by 5. So y must change by 15, and k = 26.
4. Is (4, 11) on A? 3 × 4 − 7 = 5, not 11. So they are two lines.
#watch Watch out
"Exactly two solutions" is never possible. Two straight lines cannot cross twice.
#check Check yourself
If you find equal slopes, always look at the y-intercepts, too.
#sum Remember
- Different slopes: one solution.
- Equal slopes: none or infinitely many.`,
  grw: `
# Two stories, two lines
Each line tells a story: where it starts, and how much it changes for each step. Where the lines cross, both are equal.
The **gap** between the lines tells how much more one has than the other. It changes by the same amount in each step.
#example Example 1: Read the gap
Water tank A and water tank B are in this graph. After 2 hours, A has {500 liters|100 gallons} and B has {200 liters|40 gallons}. The gap is {300 liters|60 gallons}.
#example Example 2: Where are they equal?
The lines cross after 6 hours. Then both tanks have the same amount, {300 liters|60 gallons}.
#example Example 3: How fast does the gap change?
Tank A loses {50 liters|10 gallons} an hour, and tank B gains {25 liters|5 gallons} an hour. So the gap gets {75 liters|15 gallons} smaller in each hour. Add the two changes, because they go against each other.
#example Example 4: Both grow
Club A gains $70 a day, and club B gains $30. Both go up, so subtract: the gap changes by 70 − 30 = 40 dollars a day.
#example Example 5: After the crossing point
The clubs are equal on day 100. On day 110, club A is 10 × 40 = 400 dollars ahead. Count only the days after the crossing point, because the gap was 0 there.
#example Example 6: Who has more, and when?
Before the crossing point, the line that is higher on the left has more. After it, the other one has more. At the crossing point, they change places.
#example Example 7: Wait for a new gap
At the start, kite A is {42 m|140 ft} higher than kite B. After 7 minutes, they are at the same height. Their speeds stay the same. After how many minutes is B {78 m|260 ft} higher than A?
1. In 7 minutes the gap falls from {42 m|140 ft} to 0. So it changes by {42 ÷ 7 = 6 m|140 ÷ 7 = 20 ft} a minute.
2. After that it grows at the same rate, but now B is higher.
3. {78 ÷ 6 = 13|260 ÷ 20 = 13}, so it takes 13 more minutes.
4. Together: 7 + 13 = 20 minutes.
#watch Watch out
One space on an axis can stand for 2, 25 or 100. Read the numbers before you subtract.
#check Check yourself
Calculate both values for your time. Is the difference the gap that you need?
#sum Remember
- Crossing point: gap 0.
- The gap changes by the difference of the two rates.`,
  iss: `
# It must fit everywhere
A pair (x, y) is a solution of a system only if it makes **every** equation true. Put x and y into each equation. One equation that fails is enough to say no.
#example Example 1: It fits
Is (30, 20) a solution of x + y = 50 and x − y = 10? 30 + 20 = 50 is true, and 30 − 20 = 10 is true. Yes.
#example Example 2: It does not fit
Is (40, 10) a solution of the same system? 40 + 10 = 50 is true, but 40 − 10 = 30, not 10. No. It solves only the first equation.
#example Example 3: Negative numbers
Test (−20, 11) in 2x + 3y = −7. Use parentheses: 2 × (−20) + 3 × 11 = −40 + 33 = −7. It is true.
#example Example 4: A letter in the pair
(k, k + 5) solves 20x − 10y = 60. Put it in: 20k − 10(k + 5) = 60. So 10k − 50 = 60, and k = 11. The pair is (11, 16).
#example Example 5: Two pairs
Two different pairs solve both equations of a system. Then both lines go through the same two points. So they are one line, and there are infinitely many solutions.
#example Example 6: Add two equations
(30, 20) solves x + y = 50 and x − y = 10. Then it also solves their sum, 2x = 60. And it solves 3 times the first one plus the second one: 4x + 2y = 160.
#example Example 7: The numbers of the system are missing
(10, −3) is the solution of A: ax + 12y = 74 and B: 15x + by = 129. What is a + b?
1. Put the pair into A: 10a + 12 × (−3) = 74. So 10a − 36 = 74, then 10a = 110 and a = 11.
2. Put the pair into B: 150 − 3b = 129. So −3b = −21 and b = 7.
3. a + b = 11 + 7 = 18.
4. Check B: 15 × 10 + 7 × (−3) = 150 − 21 = 129.
#watch Watch out
Do not stop after the first equation. Also, x comes first in a pair.
#check Check yourself
Write the calculation with parentheses around every negative number.
#sum Remember
- All equations must be true.
- A pair with a letter: put it in, and solve for the letter.`,
  wsg: `
# From the picture to the equations
For each line in the picture:
1. Read the y-intercept b.
2. Find a second point on the grid, and calculate the slope m.
3. Write y = mx + b.
A vertical line is x = a number, and a horizontal line is y = a number.
#example Example 1: Two lines
Line A goes through (0, 2) and (2, −2). Its slope is −4/2 = −2, so A is y = −2x + 2. Line B goes through (0, −1) and (2, 3). Its slope is 4/2 = 2, so B is y = 2x − 1.
#example Example 2: The form ax + by = c
Write y = −2x + 2 with x on the left side: 2x + y = 2. And y = 3/4 x − 2 becomes 4y = 3x − 8, so 3x − 4y = 8.
#example Example 3: A vertical line
All points of a line have the x-coordinate −4. So its equation is x = −4. It has no y-intercept.
#example Example 4: The y-intercept is a fraction
A line goes through (1, 3) and (4, 1). The slope is −2/3. Put in the first point: 3 = −2/3 + b, so b = 11/3. The line is y = −2/3 x + 11/3, or 2x + 3y = 11.
#example Example 5: Test an equation
Does 5x − 2y = 1 belong to a line through (1, 2) and (3, 7)? 5 − 4 = 1 and 15 − 14 = 1. Yes, both points fit.
#example Example 6: Another system, the same solution
Two lines cross at (20, 30). Every other line through (20, 30) makes a system with the same solution, for example x + y = 50 or y = x + 10.
#example Example 7: Use the crossing point
In this picture, line A is ax + 20y = 70 and line B is 20x + by = 10. What is a + b?
1. Both lines go through (3, 2), so this point fits both equations.
2. In A: 3a + 40 = 70, so a = 10.
3. In B: 60 + 2b = 10, so b = −25.
4. a + b = 10 − 25 = −15.
#watch Watch out
One point is enough only if there is **one** unknown number. To find a whole line, you need two points.
#check Check yourself
Put the crossing point into both of your equations.
#sum Remember
- y-intercept and slope give y = mx + b.
- The crossing point fits both equations.`,
  sub: `
# Put an expression in
**Substitution** means: replace a letter by an expression with the same value.
1. Solve one equation for a letter. Choose one with 1 or −1 in front of it.
2. Put the expression, in parentheses, into the other equation.
3. Solve for the letter that is left.
4. Use it to find the other letter.
#example Example 1: y stands alone
y = x + 20 and 3x + y = 100. Put x + 20 in place of y: 3x + (x + 20) = 100. So 4x = 80, x = 20 and y = 40.
#example Example 2: Solve for a letter first
x + y = 70 and 3x + 2y = 160. From the first one, y = 70 − x. Then 3x + 2(70 − x) = 160. So x + 140 = 160, x = 20 and y = 50.
#example Example 3: Why parentheses?
In Example 2, the 2 multiplies all of 70 − x: 2 × 70 and 2 × (−x). Without parentheses, you would write 2 × 70 − x, and that is wrong.
#example Example 4: Put in a whole piece
4y = 7x − 10 and 2x + 4y = 80. Both have 4y. So write 2x + (7x − 10) = 80. Then 9x = 90 and x = 10. And 4y = 60, so y = 15.
#example Example 5: The answer is a fraction
y = 4x + 1 and 2x + 3y = 20. 2x + 12x + 3 = 20, so 14x = 17 and x = 17/14. That is fine. Not every solution is a whole number.
#example Example 6: Three letters
y = 2x, z = y + 5 and x + y + z = 55. Write everything with x: z = 2x + 5. So x + 2x + 2x + 5 = 55, then 5x = 50. So x = 10, y = 20 and z = 25.
#example Example 7: A fact instead of a number
In the solution of y = 11x − 46 and 10x + 20y = k, y is 4 greater than x. Which number is k?
1. The fact says y = x + 4.
2. Put it into the first equation: x + 4 = 11x − 46. So 50 = 10x and x = 5.
3. Then y = 9. Check: 55 − 46 = 9.
4. In the second equation: k = 10 × 5 + 20 × 9 = 50 + 180 = 230.
#watch Watch out
Put the expression into the **other** equation. If you put it into the same one, you only get something like 20 = 20.
#check Check yourself
Put x and y into both equations at the end.
#sum Remember
- Solve for a letter, put it in with parentheses, solve, go back.`,
  suw: `
# One amount in terms of the other
Many stories tell one amount with the help of the other one.
1. Give each unknown a letter.
2. Find the sentence that compares them: "50 more than 3 times y" is 3y + 50.
3. Find the second fact: a total, a perimeter or an interest.
4. Put the first into the second, and solve.
#example Example 1: Two parts of a prize
A prize of $700 is split. The first part is $100 more than 2 times the second part. With y for the second part: 2y + 100 + y = 700. So 3y = 600 and y = 200. The first part is $500.
#example Example 2: A rectangle
A garden has a perimeter of {140 m|460 ft}. Its length is {10 m|20 ft} more than 2 times its width. Length and width together are {70 m|230 ft}. So {w + 2w + 10 = 70|w + 2w + 20 = 230}, and {w = 20 m|w = 70 ft}. The length is {50 m|160 ft}.
#example Example 3: Angles
Two angles together make 180°. The larger one is 30° more than 4 times the smaller one. So s + 4s + 30 = 180, then 5s = 150. The smaller angle is 30°, and the larger one is 150°.
#example Example 4: Ages
A mother is 3 times as old as her son. In 14 years, she will be 2 times as old. Now they are 3s and s years old. In 14 years: 3s + 14 = 2(s + 14). So s = 14, and the mother is 42. Add the 14 years to **both**.
#example Example 5: Interest
Bond A pays 4%, and bond B pays 6%. In B there is 2 times as much money as in A. The interest is $320. With a dollars in A: 0.04a + 0.06 × 2a = 320. So 0.16a = 320 and a = 2,000.
#example Example 6: Supply and demand
At a price of p dollars, people buy 260 − 20p cups, and shops offer 20 + 10p cups. Both are equal for 260 − 20p = 20 + 10p. So 240 = 30p, and the price is $8.
#example Example 7: From a perimeter to an area
A rectangular poster has a perimeter of {300 cm|130 in.}. Its length is {30 cm|10 in.} less than 2 times its width. What is its area?
1. Length and width together are {150 cm|65 in.}.
2. {w + 2w − 30 = 150, so 3w = 180 and w = 60 cm|w + 2w − 10 = 65, so 3w = 75 and w = 25 in.}.
3. The length is {120 − 30 = 90 cm|50 − 10 = 40 in.}.
4. The area is {60 × 90 = 5,400 square centimeters|25 × 40 = 1,000 square inches}.
#watch Watch out
Read who is compared with whom. "x is 5 more than y" is x = y + 5, not y = x + 5.
#check Check yourself
Answer the question that was asked: a width, a length, or an area?
#sum Remember
- One letter for the smaller thing, and an expression for the other one.`,
  nos: `
# What is left at the end?
Solve a system and look at what is left:
- A number for a letter, such as x = 4: **one solution**.
- The letters are gone, and the rest is **false**, such as 70 = 90: **no solution**.
- The letters are gone, and the rest is **true**, such as 70 = 70: **infinitely many solutions**.
#example Example 1: No solution
y = 20x + 30 and 20x − y = 50. Put the first into the second: 20x − (20x + 30) = 50. That leaves −30 = 50, and this is false. The lines are parallel.
#example Example 2: Infinitely many
y = 20x + 30 and 20x − y = −30. Now −30 = −30 is left. This is always true. Every point of the line is a solution.
#example Example 3: 0 is a number
If you get 15y = 0, the letter is not gone. y = 0 is one number, so there is exactly one solution.
#example Example 4: See it without solving
20x + 30y = 10 and 40x + 60y = 20. The second equation is 2 times the first one, on **both** sides. So it is the same line. With 70 on the right side instead of 20, only the left side fits: the lines are parallel.
#example Example 5: Two orders
3 pens and 2 pads cost $11. 6 pens and 4 pads cost $22. The second order is 2 times the first one. So it tells nothing new, and many pairs of prices fit.
#example Example 6: Choose a number
For which c are 12x − 18y = 30 and 20x − 30y = c the same line? From 12 to 20, the factor is 5/3. So c = 30 × 5/3 = 50.
#example Example 7: The letter is in both equations
For which k does the system A: 20x + ky = 10 and B: kx + 45y = 15 have infinitely many solutions?
1. B must be a multiple of A. The right sides give the factor: 15 ÷ 10 = 3/2.
2. For x: k = 3/2 × 20 = 30.
3. For y: 3/2 × 30 = 45. It fits, too.
4. With k = −30, the left sides would also be multiples, but the factor would be −3/2. Then the right side would have to be −15, so there is no solution.
#watch Watch out
If only the left side is a multiple, the lines are parallel, not equal.
#check Check yourself
Compare all three numbers: in front of x, in front of y, and on the right side.
#sum Remember
- False at the end: none. True at the end: infinitely many.`,
  eli: `
# Make a letter disappear
**Elimination** means: add or subtract the two equations so that one letter disappears.
1. Write both equations in the same order: x, y, number.
2. If a letter has the same number in front in both, subtract. If the numbers are opposites, add.
3. If not, multiply one or both equations first. Multiply **every** part.
#example Example 1: Subtract
50x + 20y = 190 and 50x + 10y = 170. Subtract: 10y = 20, so y = 2. Then 50x = 150 and x = 3.
#example Example 2: Add
30x + 11y = 82 and 20x − 11y = 18. Add: 50x = 100, so x = 2. Then 11y = 22, and y = 2.
#example Example 3: Put them in order first
30x = 10y + 50 and 20y = 140 − 30x. In order: 30x − 10y = 50 and 30x + 20y = 140. Subtract the first from the second: 30y = 90, so y = 3.
#example Example 4: Multiply one equation
10x + 3y = 46 and 15x + y = 62. Multiply the second one by 3: 45x + 3y = 186. Subtract the first one: 35x = 140, so x = 4. Then y = 2.
#example Example 5: The least common multiple
12x + 14y = 50 and 18x − 10y = 44. The least common multiple of 12 and 18 is 36. So multiply the first equation by 3 and the second one by 2. Then x disappears when you subtract.
#example Example 6: Decimals
0.3x + 0.7y = 4.4. Multiply everything by 10 first: 3x + 7y = 44. Now go on as before.
#example Example 7: The sum at once
What is x + y? A: 12x + 13y = 88 and B: 13x + 12y = 87.
1. Look at the numbers in front: 12 and 13 in A, 13 and 12 in B.
2. Add both equations: 25x + 25y = 175.
3. Divide by 25: x + y = 7. You do not need x and y alone.
4. If you subtract A from B, you get x − y = −1. So x = 3 and y = 4, and the sum is 7.
#watch Watch out
When you subtract, subtract the **whole** equation. −10y − 20y is −30y, and −10y − (−20y) is 10y.
#check Check yourself
Put your pair into both equations of the beginning, not only into the last line.
#sum Remember
- Equal numbers: subtract. Opposite numbers: add.
- Multiply every part, also the right side.`,
  anw: `
# Find two facts
Two unknowns need two facts. Look for them in the story, and write each fact as an equation.
#example Example 1: A mixture
{20 liters|10 gallons} of a 30% juice drink and some of an 80% juice drink give a 60% juice drink. With y for the second amount, the juice is {6 + 0.8y|3 + 0.8y}. It must be 60% of everything: {6 + 0.8y = 0.6(20 + y)|3 + 0.8y = 0.6(10 + y)}. So {0.2y = 6, and y = 30 liters|0.2y = 3, and y = 15 gallons}.
#example Example 2: With and against a current
A boat goes {28 km|21 miles} an hour down a river and {20 km|15 miles} an hour up. With b for the boat and c for the current: {b + c = 28 and b − c = 20|b + c = 21 and b − c = 15}. Add: {2b = 48, so b = 24|2b = 36, so b = 18}. The current is {4 km|3 miles} an hour.
#example Example 3: Break-even
A workshop has costs of $910, and each toy costs $3 to make. It sells a toy for $16. Costs and income are equal for 910 + 3n = 16n. So 13n = 910 and n = 70 toys.
#example Example 4: A later start
A bus drives {55 km|35 miles} an hour. 2 hours later, a car follows it at {77 km|49 miles} an hour. The head start is {110 km|70 miles}. Each hour, the car gains {22 km|14 miles}. So it needs {110 ÷ 22 = 5|70 ÷ 14 = 5} hours.
#example Example 5: Percent changes
Last year a school had 900 students. This year there are 10% more girls and 5% fewer boys, and 930 students in all. So g + b = 900 and 1.1g + 0.95b = 930. Put in b = 900 − g: 0.15g = 75, so g = 500.
#example Example 6: Which method?
If a letter stands alone, put it in. If the numbers in front of a letter are equal or opposite, add or subtract the equations. Both ways give the same answer.
#example Example 7: Let some out and fill in
A tank holds {90 liters|60 gallons} of a drink that is 25% juice. Some of it is let out, and the same amount of pure juice is filled in. Now it is 50% juice. How much was replaced?
1. The tank holds as much as before. Its juice grows from 25% to 50%, so by 25% of {90|60}.
2. Each {liter|gallon} that goes out takes 25% juice with it. Each {liter|gallon} that comes in brings 100%. So each one brings 75% more.
3. {75x = 25 × 90 = 2,250, so x = 30|75x = 25 × 60 = 1,500, so x = 20}.
4. Check: {60 liters of the old drink have 15 of juice. With the 30 new ones it is 45, and that is half of 90|40 gallons of the old drink have 10 of juice. With the 20 new ones it is 30, and that is half of 60}.
#watch Watch out
30% and 80% do not simply make 55%. That is true only for equal amounts.
#check Check yourself
Put your numbers into the story, not only into your equations.
#sum Remember
- Mixture: total amount, and amount of the pure part.
- Current: add one way, subtract the other way.`,
  elw: `
# Compare two orders
Write each fact as an equation with the same order of letters. If one thing appears equally often in both, subtract the facts. The difference comes only from the other thing.
#example Example 1: Subtract two orders
2 desks and 5 chairs cost $610. 2 desks and 3 chairs cost $490. So 2 chairs cost 610 − 490 = 120 dollars, and one chair costs $60. Then 2 desks cost 490 − 180 = 310 dollars, and one desk costs $155.
#example Example 2: Buy the same order twice
1 cake and 3 cookies cost $14. 2 cakes and 1 cookie cost $18. Double the first order: 2 cakes and 6 cookies cost $28. Now subtract the second one: 5 cookies cost $10, so one costs $2. One cake costs $8.
#example Example 3: Something is taken away
A right answer gives 10 points, and a wrong one takes away 5. With 30 answers you have 210 points. So r + w = 30 and 10r − 5w = 210. Add 5 times the first one: 15r = 360, so r = 24.
#example Example 4: Two machines
Machine A for 3 hours and machine B for 1 hour make 250 parts. A for 1 hour and B for 1 hour make 130 parts. Subtract: 2 hours of A make 120 parts, so one hour makes 60. And B makes 70.
#example Example 5: Both together
How long do A and B need for 1,040 parts if both work? Together they make 130 parts an hour. 1,040 ÷ 130 = 8 hours.
#example Example 6: Weights
3 large and 2 small stones weigh {19 kg|43 lb}. 1 large and 2 small stones weigh {9 kg|21 lb}. So 2 large stones weigh {10 kg|22 lb}, and one weighs {5 kg|11 lb}. One small stone weighs {2 kg|5 lb}.
#example Example 7: The empty box
A box full of sugar weighs {2,100 grams|75 ounces}. When it is only one quarter full, it weighs {750 grams|30 ounces}. How much does the empty box weigh?
1. Subtract: {2,100 − 750 = 1,350 grams|75 − 30 = 45 ounces}. That is the weight of 3/4 of the sugar.
2. So 1/4 of the sugar weighs {450 grams|15 ounces}.
3. The box with one quarter weighs {750 grams|30 ounces}. Take the sugar away: {750 − 450 = 300 grams|30 − 15 = 15 ounces}.
4. Check: {300 + 4 × 450 = 2,100|15 + 4 × 15 = 75}.
#watch Watch out
One quarter full does not mean one quarter of the weight, because the box itself always weighs the same.
#check Check yourself
Put your two results into **both** facts.
#sum Remember
- Equal amounts of one thing: subtract.
- If they are not equal, multiply a fact first.`,
  any: `
# Choose your way
First bring the equations to a simple form: get rid of parentheses and fractions. Then choose:
- A letter stands alone: **substitution**.
- The numbers in front of a letter are equal or opposite, or easy to make equal: **elimination**.
Both ways give the same solution.
#example Example 1: Parentheses first
10(x + 2) − 20y = 50 and x + 2y = 13. The first one is 10x − 20y = 30, or x − 2y = 3. Add the second one: 2x = 16, so x = 8 and y = 5/2.
#example Example 2: Two equal fractions
x/11 = y/20 and x + y = 93. Call the value of both fractions k. Then x = 11k and y = 20k. So 31k = 93 and k = 3. That gives x = 33 and y = 60.
#example Example 3: A product of the solution
x = 20 and y = −3 is the solution. What is xy? Two letters side by side are multiplied: 20 × (−3) = −60.
#example Example 4: Find a and b
The line ax + by = 10 goes through (3, 1) and (2, −6). So 3a + b = 10 and 2a − 6b = 10. From the first one, b = 10 − 3a. Then 2a − 60 + 18a = 10, so 20a = 70 and a = 7/2.
#example Example 5: Letters as numbers
y = px + 30 and y = qx. Set them equal: qx = px + 30. So qx − px = 30, and (q − p)x = 30. If p and q are different, x = 30/(q − p).
#example Example 6: A condition for the solution
For which k does the solution of 30x + 20y = 100 and 15x − 11y = k have x = y? Put in x for y: 50x = 100, so x = 2. Then k = 30 − 22 = 8.
#example Example 7: The digits of a number
A number has two digits, and their sum is 12. If you switch the digits, the new number is 54 greater. What is the number?
1. Call the digits t and o. The number is 10t + o, and the new one is 10o + t.
2. The difference: 10o + t − (10t + o) = 9o − 9t = 54. So o − t = 6.
3. Together with t + o = 12: add, and 2o = 18. So o = 9 and t = 3.
4. The number is 39. Check: 93 − 39 = 54.
#watch Watch out
The digit in front stands for tens. The number with the digits t and o is 10t + o, not t + o.
#check Check yourself
Test your result in the story or in both equations of the beginning.
#sum Remember
- Simplify first, then choose a method.
- Letters such as a, b and k are treated like numbers.`,
  gli: `
# Half of the plane
The solutions of an inequality with x and y are all the points on **one side** of a line.
1. Draw the boundary line, as if the sign were =.
2. For < and >, the line is **dashed**: its points do not count. For ≤ and ≥, it is **solid**.
3. Shade one side. y > … is above the line, and y < … is below it.
#example Example 1: Above a dashed line
y > x − 2. The boundary line goes through (0, −2) and (2, 0). It is dashed. y is greater, so shade above it.
#example Example 2: Below a solid line
y ≤ −1/2 x + 1. The line goes through (0, 1) and (2, 0). It is solid, and the part below is shaded.
#example Example 3: Use a test point
Which side of 20x + 30y < 60 is shaded? Test (0, 0), because it is easy: 0 + 0 < 60 is true. So shade the side of (0, 0).
#example Example 4: Solve for y first
30x − 10y < 70. Subtract 30x: −10y < −30x + 70. Divide by −10 and turn the sign around: y > 3x − 7. So shade above the dashed line.
#example Example 5: Only one letter
−20x + 10 ≥ 50. So −20x ≥ 40, and x ≤ −2. The line is vertical and solid, and the left side is shaded.
#example Example 6: A number on the boundary
(10, −4) is on the boundary line of 7x + ky ≤ 30. There, both sides are equal: 70 − 4k = 30. So 4k = 40, and k = 10.
#example Example 7: The line goes through two points
The boundary line of ax − 20y > c goes through (4, 3) and (6, 8). What is a + c?
1. On the boundary line, both sides are equal. So 4a − 60 = c and 6a − 160 = c.
2. Set them equal: 4a − 60 = 6a − 160. So 100 = 2a and a = 50.
3. c = 200 − 60 = 140. Check: 300 − 160 = 140.
4. a + c = 50 + 140 = 190.
#watch Watch out
"Greater" is above only if **y** stands alone on the left side. In ax + by > c, test a point.
#check Check yourself
Take a point of the shaded side and put it into the inequality.
#sum Remember
- Dashed: < and >. Solid: ≤ and ≥.
- Test (0, 0), if it is not on the line.`,
  wiw: `
# Limits in words
Some words tell which sign you need:
- "at most", "no more than": **≤**
- "at least": **≥**
- "less than", "under": **<**
- "more than", "over": **>**
Multiply each number of things by its price, weight or time, and add.
#example Example 1: A goal
Tickets cost $70 and $90. The income should be at least $8,000: 70x + 90y ≥ 8,000.
#example Example 2: A part is used already
A van can carry at most {900 kg|2,100 lb}. The driver weighs {80 kg|170 lb}. Boxes weigh {20 kg|45 lb} and crates {35 kg|80 lb}. So {20x + 35y + 80 ≤ 900|45x + 80y + 170 ≤ 2,100}, and {20x + 35y ≤ 820|45x + 80y ≤ 1,930}.
#example Example 3: The same unit everywhere
A lap takes 4 minutes, and a break takes 90 seconds. All of it takes at most half an hour. In seconds: 240x + 90y ≤ 1,800.
#example Example 4: How many times as many?
There must be at least 9 times as many glasses as jugs. Glasses are g and jugs are j: g ≥ 9j. Test it with 1 jug: then at least 9 glasses.
#example Example 5: Is this plan possible?
A wall of {12 m|40 ft} holds shelves of {1.5 m|5 ft} and tables of {2 m|7 ft}: {1.5x + 2y ≤ 12|5x + 7y ≤ 40}. 4 shelves and 3 tables: {6 + 6 = 12|20 + 21 = 41}. {That is exactly the limit, so it is possible.|That is 1 ft too much, so it is not possible.}
#example Example 6: The greatest number
You have $95. A book costs $14, and a pen costs $4. You buy 5 books for $70. How many pens can you add? 4y ≤ 25, so y ≤ 6.25. Pens come in whole numbers: 6.
#example Example 7: One thing brings others with it
A lift can carry at most {1,000 kg|2,300 lb}. {110 kg|260 lb} are on it already. Motors weigh {75 kg|160 lb} each, and for every motor, 5 batteries of {9 kg|20 lb} must come along. How many motors fit?
1. One motor with its batteries weighs {75 + 45 = 120 kg|160 + 100 = 260 lb}.
2. {1,000 − 110 = 890 kg|2,300 − 260 = 2,040 lb} are left.
3. {120x ≤ 890. 7 × 120 = 840 fits, and 8 × 120 = 960 does not|260x ≤ 2,040. 7 × 260 = 1,820 fits, and 8 × 260 = 2,080 does not}.
4. So 7 motors fit.
#watch Watch out
"At least" does not mean "less". It means: this number or more, so ≥.
#check Check yourself
Put small numbers into your inequality. Does it say the same as the story?
#sum Remember
- Price × number for each kind, then add.
- Subtract what is used already, and use only one unit.`,
  wig: `
# Read the shaded side
1. Find the equation of the boundary line: the y-intercept and the slope.
2. Is the line dashed or solid? Dashed means < or >, and solid means ≤ or ≥.
3. Which side is shaded? Above means that y is greater. Below means that y is less.
#example Example 1: Below a solid line
The line goes through (0, 2) and (3, 1). Its slope is −1/3. It is solid, and the part below is shaded: y ≤ −1/3 x + 2.
#example Example 2: Above a dashed line
The line goes through (0, −3) and (1, 1). Its slope is 4. It is dashed, and the part above is shaded: y > 4x − 3.
#example Example 3: A vertical line
A dashed vertical line goes through (4, 0), and the left part is shaded. All those points have an x less than 4: x < 4.
#example Example 4: The form ax + by
The line is 50x − 20y = 30, it is solid, and (0, 0) is shaded. Test the point: 0 − 0 = 0, and 0 is less than 30. So the inequality is 50x − 20y ≤ 30.
#example Example 5: The rest of the plane
A graph shows y ≥ 7x + 20. Which points do **not** belong to it? The other side, without the line, because the solid line belongs to the graph. So y < 7x + 20.
#example Example 6: Only words
A dashed line goes through (0, 50) and (10, 90), and (20, 30) is shaded. The slope is 4. On the line, x = 20 has the height 130. The point is at 30, so it is below: y < 4x + 50.
#example Example 7: Move the whole graph
This graph is moved 2 to the right. Which inequality does it show then?
1. Read it first: the line goes through (0, −1) with the slope 3/2. It is solid, and the part above is shaded. So y ≥ 3/2 x − 1.
2. The point (0, −1) moves to (2, −1). The slope, the line and the shading stay as they are.
3. Put in the new point: −1 = 3/2 × 2 + b, so b = −4.
4. The new inequality is y ≥ 3/2 x − 4.
#watch Watch out
In the form ax + by, "greater" is not always above. If b is negative, it is the other way around.
#check Check yourself
Choose a point of the shaded part and one of the other part. Only the first one may fit.
#sum Remember
- Line, kind of line, side: three things to read.`,
  sat: `
# True or false?
To test a point, put its x and y into the inequality and compare both sides.
- The statement is true: the point **is a solution**.
- Both sides are equal: the point is **on the boundary line**. Then ≤ and ≥ are true, but < and > are false.
#example Example 1: Test a point
Is (20, −3) a solution of 2x + 5y > 11? 40 − 15 = 25, and 25 > 11 is true. Yes.
#example Example 2: On the line
Is (10, 2) a solution of x − 3y > 4? 10 − 6 = 4, and 4 > 4 is false. No. But it would be a solution of x − 3y ≥ 4.
#example Example 3: y stands alone
Is (−30, 50) a solution of y < −2x − 10? The right side is 60 − 10 = 50. 50 < 50 is false. So it is not a solution.
#example Example 4: A good test point
(0, 0) is the easiest test point. But for 30x − 70y < 0, the boundary line goes through (0, 0). Then you need another point, such as (1, 0): 30 < 0 is false, so its side is not shaded.
#example Example 5: A coordinate is missing
(k, 20) satisfies 3x − y ≤ 40. So 3k − 20 ≤ 40, then 3k ≤ 60 and k ≤ 20. The greatest k is 20.
#example Example 6: Count the pairs
How many pairs of positive whole numbers satisfy 10x + 20y < 70? For y = 1, x can be 1, 2, 3, 4: that is 4 pairs. For y = 2, x can be 1 or 2. For y = 3, no x is left. Together there are 6 pairs.
#example Example 7: The letter is in both coordinates
(k, 3k − 10) satisfies 20x − 10y > −45. What is the greatest integer that k can be?
1. Put the point in: 20k − 10(3k − 10) > −45.
2. Multiply out: 20k − 30k + 100 > −45, so −10k > −145.
3. Divide by −10 and turn the sign around: k < 14.5.
4. The greatest integer is 14. Check: −140 > −145 is true, but for 15, −150 > −145 is false.
#watch Watch out
Two negative numbers: −7 is greater than −9. Use a number line if you are not sure.
#check Check yourself
Test the next integer, too. It must not fit.
#sum Remember
- Put in both numbers, and compare.
- On the line: ≤ and ≥ yes, < and > no.`,
  sfy: `
# Get y alone
Solve an inequality for y in the same steps as an equation:
1. Bring x to the right side and everything with y to the left side.
2. Divide by the number in front of y.
There is one difference: if you multiply or divide by a **negative** number, the sign turns around.
#example Example 1: A positive number in front of y
30x + 10y ≤ 80. Subtract 30x: 10y ≤ −30x + 80. Divide by 10: y ≤ −3x + 8. The sign stays.
#example Example 2: A negative number in front of y
50x − 10y < 70. Subtract 50x: −10y < −50x + 70. Divide by −10 and turn the sign: y > 5x − 7.
#example Example 3: Why does it turn?
3 < 7 is true. Multiply both sides by −1: −3 and −7. Now −3 is **greater**: −3 > −7.
#example Example 4: y on both sides
15y − 20x > 5y + 40. Bring y to the left: 10y − 20x > 40. So 10y > 20x + 40, and y > 2x + 4.
#example Example 5: Parentheses
−20(x + y) ≥ 60x. Multiply out: −20x − 20y ≥ 60x. Add 20x: −20y ≥ 80x. Divide by −20: y ≤ −4x.
#example Example 6: Fractions
x/10 − y/20 > 3. Multiply by 20: 2x − y > 60. So −y > −2x + 60, and y < 2x − 60.
#example Example 7: Two forms of one inequality
kx − 11y ≤ c and y ≥ 10x − 12 have the same solutions. What is k + c?
1. Make the second one look like the first one. Multiply it by −11 and turn the sign around: −11y ≤ −110x + 132.
2. Bring x to the left: 110x − 11y ≤ 132.
3. Compare: k = 110 and c = 132. So k + c = 242.
4. The signs fit, too: both are ≤.
#watch Watch out
Subtracting a number does **not** turn the sign around. Only multiplying or dividing by a negative number does.
#check Check yourself
Test (0, 0) in the first and in the last inequality. Both must be true, or both must be false.
#sum Remember
- Divide every part on the right side.
- Negative factor: turn the sign.`,
  sig: `
# Where both parts meet
Each inequality has its own half plane. A solution of the **system** must lie in both. So draw both, and look for the part where the two shadings lie on each other.
The point where the boundary lines cross is the **corner** of this region.
#example Example 1: Two half planes
y ≥ x − 1 and y < −x + 3. Shade above the solid line and below the dashed line. The solutions are in the green part, on the left of the corner (2, 1).
#example Example 2: Does the corner count?
In Example 1, the corner (2, 1) lies on the dashed line. So it is not a solution. If both lines were solid, it would be one.
#example Example 3: Find the corner
Where is the corner of y ≤ 10x − 20 and 30x + 10y ≥ 60? Put the first line into the second: 30x + 100x − 200 = 60. So 130x = 260, x = 2 and y = 0. The corner is (2, 0).
#example Example 4: Parallel lines with a strip
y > 20x − 30 and y < 20x + 50. The lines are parallel. The solutions are in the strip between them.
#example Example 5: Parallel lines without a solution
y > 20x + 50 and y < 20x − 30. Now y must be above the upper line and below the lower line. No point can do that.
#example Example 6: A triangle
x ≥ 0, y ≥ 0 and 30x + 20y ≤ 120. The corners are (0, 0), (4, 0) and (0, 6). The area is 4 × 6 ÷ 2 = 12.
#example Example 7: A triangle with two slanted sides
A: y ≤ 5x + 40, B: y ≤ −10x + 100 and C: y ≥ −20. How large is the area of the triangle?
1. A and B cross where 5x + 40 = −10x + 100. So 15x = 60, x = 4 and y = 60.
2. On y = −20, A has 5x = −60, so x = −12. B has −10x = −120, so x = 12.
3. The base is 12 − (−12) = 24. The height is 60 − (−20) = 80.
4. The area is 24 × 80 ÷ 2 = 960.
#watch Watch out
Check the side of **every** line with a test point, not only the first one.
#check Check yourself
Take a point of the region that you found, and put it into all inequalities.
#sum Remember
- Solutions: where all the shadings meet.
- Corners: where two boundary lines cross.`,
  is2: `
# Every condition counts
A point solves a system of inequalities only if **every** inequality is true for it. Put x and y into each one.
If a point lies on a boundary line, look at the sign: ≤ and ≥ allow it, < and > do not.
#example Example 1: Both are true
Test (30, 20) in x + y ≤ 60 and y > 10. 30 + 20 = 50, and 50 ≤ 60 is true. 20 > 10 is true. So it is a solution.
#example Example 2: One is false
Test (40, 10) in the same system. 50 ≤ 60 is true, but 10 > 10 is false. So it is not a solution.
#example Example 3: On a solid line
Test (30, 30). 60 ≤ 60 is true, and 30 > 10 is true. The point lies on the solid line, and that is allowed.
#example Example 4: The corner
The corner of this system is (50, 10). It lies on the dashed line y = 10. So it is not a solution. One dashed line is enough to leave out the corner.
#example Example 5: A story
You work x hours for $15 and y hours for $20 an hour. You have at most 16 hours and want at least $260: x + y ≤ 16 and 15x + 20y ≥ 260. Is 8 and 7 a good plan? 15 hours are fine, and 120 + 140 = 260 dollars are enough. Yes.
#example Example 6: A letter
(k, 50) solves x + y < 90 and x > 15. So k < 40 and k > 15. The integers from 16 to 39 fit.
#example Example 7: Count the points
How many points with two integer coordinates solve A: x > 20, B: y ≥ 30 and C: x + y ≤ 53?
1. The least x is 21, because 20 itself is not allowed. The least y is 30.
2. For x = 21, y can be 30, 31 or 32: 3 points.
3. For x = 22, y can be 30 or 31: 2 points. For x = 23, only y = 30: 1 point.
4. For x = 24, no y is left. Together there are 3 + 2 + 1 = 6 points.
#watch Watch out
A point that solves one inequality is not a solution of the system yet.
#check Check yourself
Write "true" or "false" behind each inequality. You need only "true".
#sum Remember
- All inequalities must be true.
- On a line: look at its sign.`,
}, {
  grs: { "Example 1: Read the solution": q4([{ p: [[-1, -2], [4, 3]], n: "A" }, { p: [[0, 3], [5, -2]], n: "B" }]) },
  grw: { "M: Example 1: Read the gap": pg([{ p: [[0, 600], [10, 100]], n: "A" }, { p: [[0, 150], [10, 400]], n: "B" }], 2, 100, { xl: "hours", yl: "liters" }), "US: Example 1: Read the gap": pg([{ p: [[0, 120], [10, 20]], n: "A" }, { p: [[0, 30], [10, 80]], n: "B" }], 2, 20, { xl: "hours", yl: "gallons" }) },
  wsg: { "Example 1: Two lines": q4([{ p: [[0, 2], [2, -2]], n: "A" }, { p: [[0, -1], [2, 3]], n: "B" }]), "Example 7: Use the crossing point": q4([{ p: [[1, 3], [5, 1]], n: "A" }, { p: [[-2, -2], [3, 2]], n: "B" }]) },
  gli: { "Example 1: Above a dashed line": half2([{ p: [[0, -2], [2, 0]], s: 1, d: 1 }]), "Example 2: Below a solid line": half2([{ p: [[0, 1], [2, 0]], s: -1 }]), "Example 5: Only one letter": half2([{ p: [[-2, 0], [-2, 1]], s: -1 }]) },
  wig: { "Example 1: Below a solid line": half2([{ p: [[0, 2], [3, 1]], s: -1 }]), "Example 2: Above a dashed line": half2([{ p: [[0, -3], [1, 1]], s: 1, d: 1 }]), "Example 7: Move the whole graph": half2([{ p: [[0, -1], [2, 2]], s: 1 }]) },
  sig: { "Example 1: Two half planes": half2([{ p: [[2, 1], [0, -1]], s: 1 }, { p: [[2, 1], [0, 3]], s: -1, d: 1 }]), "Example 4: Parallel lines with a strip": half2([{ p: [[0, -1], [1, 1]], s: 1, d: 1 }, { p: [[0, 2], [1, 4]], s: -1, d: 1 }]) },
});
