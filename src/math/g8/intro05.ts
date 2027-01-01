// Grade 8 Topic 5: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";
import { q4, type XY } from "./pics";

const plane = (x: number, y: number, sx: number, sy: number, xl: string, yl: string, a: XY[], b: XY[]): CountPic => ({ kind: "plane", x, y, sx, sy, xl, yl, lns: [{ p: a, n: "A" }, { p: b, n: "B" }] } as CountPic);

export const INTRO5 = intros({
  nos: `
# Two equations at the same time
A **system of equations** is two equations with the same letters. A solution is a pair (x, y) that makes both of them true. Each equation is a line. So the solution is a point that lies on both lines.
#example Example 1: Exactly one solution
y = 12x + 5 and y = 11x − 40. The slopes 12 and 11 are different. Such lines cross once: there is exactly one solution.
#example Example 2: No solution
y = 12x + 5 and y = 12x − 40. Equal slopes, but different y-intercepts. The lines are parallel and never meet: no solution.
#example Example 3: Infinitely many solutions
y = 12x + 24 and y = 12(x + 2). Work out the parentheses: 12x + 24. It is the same line, so every point of it is a solution.
#example Example 4: Write it as y = mx + b first
24x − 2y = 10. Subtract 24x: −2y = −24x + 10. Divide by −2: y = 12x − 5. Now you can compare it with any other line.
#example Example 5: Compare all the numbers
A is 13x + 12y = 11, and B is 26x + 24y = 22. Every number of B is two times the number of A. So it is the same line. With 26x + 24y = 30, only the left side is two times as large: parallel lines, no solution.
#example Example 6: A missing number
For which k do 13x + 12y = 11 and 39x + ky = 50 have no solution? 39 = 3 × 13, so k must be 3 × 12 = 36. The right side is not 3 × 11 = 33, so the lines are parallel and not the same.
#example Example 7: Two missing numbers
A is 13x − 12y = 15, and B is ax + by = 60. There are infinitely many solutions. What is a + b?
1. B must be a multiple of A. Look at the right sides: 60 ÷ 15 = 4.
2. So a = 4 × 13 = 52 and b = 4 × (−12) = −48.
3. a + b = 52 − 48 = **4**.
#watch Watch out
A system cannot have exactly two solutions. Straight lines never meet at exactly two points.
#check Check yourself
Are the slopes different? Then you are done: one solution. Are they equal? Then look at the y-intercepts.
#sum Remember
- Different slopes: one solution.
- Equal slopes, different y-intercepts: none.
- Equal slopes, equal y-intercepts: infinitely many.`,
  iss: `
# Test a pair
A pair (x, y) solves a system only if it makes **both** equations true. You can always test this: put in both numbers, and work out each side.
#example Example 1: It solves both
Test (12, 15) in y = 2x − 9 and 3x − 2y = 6.
1. First equation: 2 × 12 − 9 = 15. True.
2. Second one: 3 × 12 − 2 × 15 = 36 − 30 = 6. True.
So (12, 15) is a solution.
#example Example 2: It solves only one
Test (10, 11) in the same system. 2 × 10 − 9 = 11 is true. But 3 × 10 − 2 × 11 = 8, not 6. So it is no solution of the system.
#example Example 3: Negative numbers
Test (−10, 13) in 2x + 3y = 19. 2 × (−10) + 3 × 13 = −20 + 39 = 19. True. Put negative numbers in parentheses.
#example Example 4: The order counts
(12, 15) is not (15, 12). The first number is always x. In y = 2x − 9, x = 15 gives 21, not 12.
#example Example 5: In a table
Two rows show y for two lines. For x = 10 they have 40 and 25, for x = 11 they have 36 and 36, for x = 12 they have 32 and 47. Only for x = 11 are both equal. So the solution is (11, 36).
#example Example 6: A story
x large and y small boxes: 30 in all. A large one weighs 5 times as much as a small one. "12 large and 18 small" fits the first fact: 12 + 18 = 30. But you must test the second fact, too!
#example Example 7: Letters in the pair
(12, k) solves y = 2x − 7 and kx + by = 221. What is b?
1. Put x = 12 into the first equation: y = 24 − 7 = 17. So k = 17.
2. Now everything in the second one is known but b: 17 × 12 + b × 17 = 221.
3. 204 + 17b = 221, so 17b = 17 and **b = 1**.
#watch Watch out
One true equation is not enough. Many pairs fit one line, but only the point where the lines cross fits both.
#check Check yourself
Write "true" or "false" behind each equation. You need two times "true".
#sum Remember
- Put x and y into both equations.
- x is the first number of the pair.
- Two times true: it is a solution.`,
  grs: `
# Draw both lines
Every point of a line solves its equation. So the point where the two lines cross solves both. That is how you solve a system by **graphing**.
#example Example 1: Read the solution
In the picture, the lines cross 3 to the right and 1 up. So the solution is x = 3 and y = 1. Always write x first.
#example Example 2: Draw a line
y = 2x − 5. Start on the y-axis at −5. The slope 2 means: 1 to the right and 2 up. Mark this point, and draw the line.
#example Example 3: A slope with a fraction
y = −3/4 x + 10. Start at 10. Go 4 to the right and 3 down. Do not go 3 to the right and 4 down!
#example Example 4: From ax + by = c
5x − 4y = 40. For y = 0, 5x = 40, so x = 8. For x = 0, −4y = 40, so y = −10. Draw the line through (8, 0) and (0, −10).
#example Example 5: Between the grid lines
Sometimes the lines cross between two grid lines, such as at x = 2.5. Then a drawing is not exact. Test the numbers in both equations.
#example Example 6: Test what you read
You read (12, 7) for y = x − 5 and y = −2x + 31. 12 − 5 = 7 is true, and −24 + 31 = 7 is true, too. The reading is right.
#example Example 7: Lines given by points
A goes through (0, 20) and (2, 50). B goes through (0, 64) and (2, 72). Where do they cross?
1. A: 30 up for 2 across, so the slope is 15: y = 15x + 20.
2. B: 8 up for 2 across, so the slope is 4: y = 4x + 64.
3. At the crossing point, both have the same y: 15x + 20 = 4x + 64. So 11x = 44 and x = 4.
4. y = 15 × 4 + 20 = 80. They cross at **(4, 80)**.
#watch Watch out
The point where a line crosses the y-axis is only its start. It is not the solution of the system.
#check Check yourself
Put the point into both equations. Your eyes can be a little wrong, but a calculation is exact.
#sum Remember
- The crossing point is the solution.
- y-intercept first, then the slope.
- Always test in both equations.`,
  grw: `
# Two amounts that change
Many stories have two amounts that change, such as the prices of two shops. Each one is a line. Where the lines cross, both amounts are equal.
#example Example 1: Read the crossing point
The picture shows two gyms: weeks go across, dollars go up. The lines cross above 4 weeks, at the height of 80 dollars. So for 4 weeks, both cost $80.
#example Example 2: Look at the steps of the axes
One space does not always stand for 1. In the picture, one space up stands for 20 dollars. Four spaces up are 80 dollars, not 4.
#example Example 3: Who is cheaper?
The lower line is the cheaper one. To the left of the crossing point, A is lower: for less than 4 weeks, gym A is cheaper. To the right, it is gym B.
#example Example 4: Without a picture
{A hiker is 14 kilometers from a hut and walks away at 4 kilometers an hour. Another one is 23 kilometers away and walks away at 3 kilometers an hour. 14 + 4x = 23 + 3x, so x = 9 hours. Both are then 14 + 36 = 50 kilometers away.|A hiker is 11 miles from a hut and walks away at 3 miles an hour. Another one is 19 miles away and walks away at 2 miles an hour. 11 + 3x = 19 + 2x, so x = 8 hours. Both are then 11 + 24 = 35 miles away.}
#example Example 5: The start
The start of each line is on the left, at 0 weeks. Gym A starts at 0 dollars. Gym B starts at 40 dollars: you pay them even for 0 weeks.
#example Example 6: The steepness
The steeper line changes faster. A rises by 20 dollars a week, and B by 10.
#example Example 7: When is the difference a certain number?
In the picture, after how many weeks does gym A cost $110 more than gym B?
1. At 4 weeks, both cost the same.
2. After that, A rises by 20 a week and B only by 10. So each week, the difference grows by 10 dollars.
3. 110 ÷ 10 = 11 more weeks.
4. 4 + 11 = **15 weeks**. Test it: 20 × 15 = 300 and 40 + 150 = 190. The difference is 110.
#watch Watch out
Do not mix up the two numbers of the crossing point. One is a time or a number of things, the other one an amount.
#check Check yourself
Say a full sentence: "For … weeks, both cost … dollars."
#sum Remember
- Crossing point: both amounts are equal.
- Lower line: less.
- Look at the steps on both axes.`,
  ngr: `
# See the number of solutions
The graph of a system shows at once how many solutions it has.
#example Example 1: The lines cross
Lines with different slopes cross at exactly one point. So there is one solution, also if the crossing point is far outside the picture.
#example Example 2: Parallel lines
In the picture, both lines go up 1 for each 2 to the right. They never meet: no solution.
#example Example 3: One line on top of the other
y = 12x − 9 and 2y = 24x − 18 give the same line. Every point of it solves both equations: infinitely many solutions.
#example Example 4: Decide without drawing
15x + 3y = 21 means y = −5x + 7. And y = −5x − 11 has the same slope, but another y-intercept. So you would see two parallel lines.
#example Example 5: A line through two points
A has the slope 4. B goes through (0, 11) and (5, k). For which k are they parallel? B must also have the slope 4: 11 + 4 × 5 = 31. So k = 31.
#example Example 6: Be careful with a small picture
Slopes of 1/2 and 2/5 look nearly equal. In a small picture, the lines seem parallel. But 1/2 is not 2/5, so they cross somewhere.
#example Example 7: Three lines
A: y = 12x + 7, B: y = 12x − 15, C: y = −11x + 7. In how many points do two of these lines cross?
1. A and B have equal slopes and different y-intercepts: they are parallel.
2. A and C have different slopes: they cross once, at (0, 7).
3. B and C have different slopes, too. They cross at another point, because (0, 7) is not on B.
4. So there are **two points**.
#watch Watch out
"I cannot see a crossing point" does not mean that there is none. Compare the slopes!
#check Check yourself
Write both equations as y = mx + b. The slopes tell you more than your eyes.
#sum Remember
- Cross: one solution.
- Parallel: no solution.
- The same line: infinitely many solutions.`,
  sub: `
# Replace one letter
If one equation tells what y is, you can put that in the place of y in the other equation. This is called **substitution**. Then only one letter is left.
#example Example 1: Step by step
A: y = 2x + 10 and B: 3x + y = 85.
1. Replace y in B: 3x + (2x + 10) = 85.
2. Solve: 5x + 10 = 85, 5x = 75, x = 15.
3. Put x into A: y = 2 × 15 + 10 = 40.
The solution is (15, 40).
#example Example 2: Use parentheses
A: y = 4x − 20 and B: 7x − 2y = 25. Replace y: 7x − 2(4x − 20) = 25. The −2 multiplies all of it: 7x − 8x + 40 = 25. So −x = −15 and x = 15. Then y = 60 − 20 = 40.
#example Example 3: x stands alone
A: x = 3y − 31 and B: 2x + y = 50. Replace x: 2(3y − 31) + y = 50. So 7y − 62 = 50, 7y = 112, and y = 16. Then x = 48 − 31 = 17.
#example Example 4: Make a letter stand alone
A: x + 6y = 100. Subtract 6y: x = 100 − 6y. Choose a letter with the number 1 in front of it. Then you get no fractions.
#example Example 5: Find the mistake
Somebody writes 7x − 2(4x − 20) = 7x − 8x − 20. What is wrong? −2 × (−20) = 40. Only the first part was multiplied.
#example Example 6: Test the solution
(17, 16) in Example 3: 2 × 17 + 16 = 34 + 16 = 50. And 3 × 16 − 31 = 17. Both are true.
#example Example 7: Three letters
A: y = 3x − 12, B: z = x + y, C: x + y + z = 104. What is z?
1. B says that z is x + y. So C means z + z = 104, and z = 52.
2. If you do not see this, replace y and z by x: z = 4x − 12, and x + (3x − 12) + (4x − 12) = 104.
3. Then 8x − 24 = 104, 8x = 128, x = 16.
4. z = 4 × 16 − 12 = **52**. Both ways give the same.
#watch Watch out
You are not finished when you know one letter. A solution has two numbers.
#check Check yourself
Put the pair into the equation that you did not use last.
#sum Remember
- One letter must stand alone.
- Replace it, with parentheses.
- Solve, go back, and test.`,
  suw: `
# One amount told by the other
Many stories say how one amount depends on another one: "5 more than twice as many". This gives you an equation for substitution.
#example Example 1: Together
A tent and a lamp cost $210 together. The tent costs $15 more than 4 times the price of the lamp.
1. x is the price of the lamp. The tent costs 4x + 15.
2. x + (4x + 15) = 210, so 5x = 195 and x = 39.
3. The tent costs 210 − 39 = $171.
#example Example 2: Write the system
x red and y blue beads, 250 in all. There are 10 fewer red ones than 3 times the number of blue ones. The system is x = 3y − 10 and x + y = 250.
#example Example 3: A perimeter
{The perimeter of a field is 420 meters. It is 30 meters longer than wide. Length and width together are 210 meters. w + (w + 30) = 210, so w = 90 meters, and the length is 120 meters.|The perimeter of a field is 460 yards. It is 40 yards longer than wide. Length and width together are 230 yards. w + (w + 40) = 230, so w = 95 yards, and the length is 135 yards.}
#example Example 4: Prices and numbers
A stand sells 3 times as many small bags at $2 as large bags at $7. It takes in $650. With y large bags: 2(3y) + 7y = 650. So 13y = 650 and y = 50. It sells 150 small bags.
#example Example 5: Two speeds
{Mia walks at 5 kilometers an hour and runs at 9. The walk is 2 hours longer than the run, and the way is 38 kilometers long. 9t + 5(t + 2) = 38, so 14t = 28 and t = 2 hours.|Mia walks at 3 miles an hour and runs at 6. The walk is 2 hours longer than the run, and the way is 24 miles long. 6t + 3(t + 2) = 24, so 9t = 18 and t = 2 hours.}
#example Example 6: Which answer is asked?
In Example 1, the price of the lamp is 39. But if the question is about the tent, the answer is 171. Read the question again at the end.
#example Example 7: Three parts
{A rope of 240 meters is cut into three pieces. The second one is 3 times as long as the first one. The third one is 16 meters longer than the second one. How long is the third one?
1. x is the first piece. The others are 3x and 3x + 16.
2. x + 3x + 3x + 16 = 240, so 7x = 224 and x = 32.
3. The third piece: 3 × 32 + 16 = **112 meters**.|A rope of 300 feet is cut into three pieces. The second one is 3 times as long as the first one. The third one is 20 feet longer than the second one. How long is the third one?
1. x is the first piece. The others are 3x and 3x + 20.
2. x + 3x + 3x + 20 = 300, so 7x = 280 and x = 40.
3. The third piece: 3 × 40 + 20 = **140 feet**.}
#watch Watch out
"10 fewer than 3 times y" is 3y − 10, not 10 − 3y.
#check Check yourself
Add your amounts. Do they give the total of the story?
#sum Remember
- Choose a letter for the amount that the others depend on.
- Write the other amounts with this letter.
- At the end, answer the question.`,
  eli: `
# Make one letter disappear
You may add two equations, left side to left side and right side to right side. You may also subtract one from the other. If one letter disappears, the rest is easy. This is called **elimination**.
#example Example 1: Add
A: 12x + 5y = 185 and B: 3x − 5y = −35. The numbers of y are opposite. Add: 15x = 150, so x = 10. Put it into A: 120 + 5y = 185, so 5y = 65 and y = 13.
#example Example 2: Subtract
A: 12x + 4y = 176 and B: 12x + 7y = 218. The numbers of x are equal. Subtract A from B: 3y = 42, so y = 14. Then 12x + 56 = 176, and x = 10.
#example Example 3: Multiply first
A: 11x + 2y = 142 and B: 15x − 8y = 22. Multiply A by 4: 44x + 8y = 568. Add B: 59x = 590, so x = 10. Then 2y = 142 − 110 = 32 and y = 16.
#example Example 4: Multiply both
A: 3x + 10y = 156 and B: 2x + 15y = 194. Multiply A by 3 and B by 2: 9x + 30y = 468 and 4x + 30y = 388. Subtract: 5x = 80 and x = 16. Then 10y = 156 − 48 = 108, and y = 10.8.
#example Example 5: Multiply everything
4 × (11x + 2y = 142) also changes the right side: 4 × 142 = 568. Never forget it.
#example Example 6: Both letters disappear
If you get 0 = 25, the system has no solution. If you get 0 = 0, it has infinitely many.
#example Example 7: Missing numbers
ax + by = 62 and ax − by = −2 have the solution (10, 4). What are a and b?
1. Add both: 2ax = 60, so ax = 30. With x = 10, a = 3.
2. Subtract the second one: 2by = 64, so by = 32. With y = 4, b = 8.
3. Test it: 3 × 10 + 8 × 4 = 30 + 32 = 62. So **a = 3 and b = 8**.
#watch Watch out
Take care with a minus: −4y − (−4y) = 0, but −4y + (−4y) = −8y.
#check Check yourself
Equal numbers with equal signs: subtract. Opposite numbers: add.
#sum Remember
- Make the numbers of one letter equal or opposite.
- Add or subtract both sides.
- Find the second letter and test.`,
  elw: `
# Compare two totals
Sometimes a story gives two totals of the same two things. Then elimination helps.
#example Example 1: One thing is the same
4 rolls and 9 eggs cost $5.20. 4 rolls and 3 eggs cost $3.40. The rolls are the same. So 6 eggs cost $5.20 − $3.40 = $1.80, and one egg costs $0.30.
#example Example 2: Multiply one line first
2 tents and 5 chairs cost $310. 6 tents and 4 chairs cost $710. Take the first line 3 times: 6 tents and 15 chairs cost $930. Subtract: 11 chairs cost $220, and one costs $20.
#example Example 3: Sum and difference
Two numbers have the sum 900 and the difference 260. Add both facts: twice the greater number is 1,160, so it is 580. The smaller one is 900 − 580 = 320.
#example Example 4: With and against the current
{A ship goes 90 kilometers in 3 hours with the current, so 30 an hour. Against it, it goes 88 kilometers in 4 hours, so 22 an hour. Ship plus current is 30, and ship minus current is 22. So the ship goes 26 kilometers an hour, and the current 4.|A ship goes 84 miles in 4 hours with the current, so 21 an hour. Against it, it goes 75 miles in 5 hours, so 15 an hour. Ship plus current is 21, and ship minus current is 15. So the ship goes 18 miles an hour, and the current 3.}
#example Example 5: Both lines need a number
3 mugs and 4 plates cost $58. 5 mugs and 6 plates cost $90. Take the first line 3 times and the second one 2 times: both have 12 plates. 10 − 9 = 1 mug costs 180 − 174 = $6. Then 4 plates cost 58 − 18 = $40, so one costs $10.
#example Example 6: Test it
5 mugs at $6 and 6 plates at $10: 30 + 60 = $90. True.
#example Example 7: A river and a lake
{A ferry needs 4 hours for 96 kilometers down a river, and 6 hours back. How many hours does it need for 110 kilometers on a lake?
1. With the current: 96 ÷ 4 = 24 kilometers an hour. Against it: 96 ÷ 6 = 16.
2. Ferry alone: (24 + 16) ÷ 2 = 20 kilometers an hour.
3. On the lake, there is no current: 110 ÷ 20 = **5.5 hours**.|A ferry needs 4 hours for 72 miles down a river, and 6 hours back. How many hours does it need for 75 miles on a lake?
1. With the current: 72 ÷ 4 = 18 miles an hour. Against it: 72 ÷ 6 = 12.
2. Ferry alone: (18 + 12) ÷ 2 = 15 miles an hour.
3. On the lake, there is no current: 75 ÷ 15 = **5 hours**.}
#watch Watch out
You may not divide a total by the number of all things. The two things have different prices.
#check Check yourself
Put both prices into both lines of the story.
#sum Remember
- The same number in both lines: subtract.
- If not, multiply a line first.
- Sum plus difference is twice the greater number.`,
  any: `
# Choose the easy way
Graphing, substitution and elimination all give the same solution. Look at the system first, and take the easiest way.
#example Example 1: Two times y = …
y = 12x − 30 and y = 7x + 45. Both right sides are y, so they are equal: 12x − 30 = 7x + 45. So 5x = 75, x = 15 and y = 150.
#example Example 2: One letter stands alone
y = 12x − 30 and 5x + 2y = 172. Use substitution: 5x + 2(12x − 30) = 172. So 29x = 232, x = 8 and y = 66.
#example Example 3: Equal or opposite numbers
12x + 7y = 190 and 12x − 7y = 50. Use elimination. Add: 24x = 240, so x = 10. Then 7y = 70 and y = 10.
#example Example 4: Clear the fractions
1/4 x + 1/10 y = 7. Multiply every part by 20, because 4 and 10 both go into 20: 5x + 2y = 140. Now it is easy to use.
#example Example 5: Sum or difference only
7x + 4y = 150 and 4x + 7y = 125. Add: 11x + 11y = 275, so x + y = 25. Subtract: 3x − 3y = 25. You do not always need x and y alone.
#example Example 6: A third line
The lines y = 3x − 25 and y = x + 5 meet at (15, 20). Is this point on 2x + ky = 130, too? 30 + 20k = 130, so it is for k = 5.
#example Example 7: A triangle between lines
A: y = 3x + 10 and B: y = −2x + 60. These two lines and the y-axis make a triangle. How large is its area?
1. On the y-axis, the lines are at 10 and at 60. So this side is 50 long.
2. The lines meet where 3x + 10 = −2x + 60. So 5x = 50 and x = 10.
3. The point is 10 away from the y-axis. That is the height of the triangle.
4. The area is 50 × 10 ÷ 2 = **250 square units**.
#watch Watch out
Multiply every part of the equation, also the right side and the parts without a fraction.
#check Check yourself
Put the pair into both equations as they were at the start.
#sum Remember
- y = … two times: set them equal.
- One letter alone: substitution.
- Equal or opposite numbers: elimination.`,
  anw: `
# Two facts, two equations
Say first what x and y stand for. Then look for two facts in the story, and write one equation for each fact.
#example Example 1: Number and value
A bank has 120 coins, x of them quarters (25 cents) and y of them dimes (10 cents). They are worth 2,100 cents.
1. The number: x + y = 120.
2. The value: 25x + 10y = 2,100.
3. Multiply the first one by 10: 10x + 10y = 1,200. Subtract: 15x = 900. So x = 60 quarters and 60 dimes.
#example Example 2: Think "if all were …"
If all 120 coins were dimes, they would be worth 1,200 cents. 900 cents are missing, and each quarter gives 15 more. 900 ÷ 15 = 60 quarters.
#example Example 3: Digits
In 83, the tens digit 8 counts 80. If you switch the digits, you get 38. The change is 45, which is 9 times the difference of the digits: 9 × 5.
#example Example 4: A mix
{Coffee at $30 a kilogram and at $18 a kilogram: 12 kilograms of the mix are worth $25 a kilogram. x + y = 12 and 30x + 18y = 300. Then 12x = 300 − 216 = 84, so x = 7 kilograms.|Coffee at $28 a pound and at $16 a pound: 12 pounds of the mix are worth $21 a pound. x + y = 12 and 28x + 16y = 252. Then 12x = 252 − 192 = 60, so x = 5 pounds.}
#example Example 5: Percents
{Milk with 4% and with 1% fat give 90 liters with 2% fat. x + y = 90 and 4x + y = 180. So 3x = 90 and x = 30 liters.|Milk with 4% and with 1% fat give 60 gallons with 2% fat. x + y = 60 and 4x + y = 120. So 3x = 60 and x = 20 gallons.}
#example Example 6: Catch up
{A bus is 120 kilometers ahead. A car is 30 kilometers an hour faster. Each hour, the car comes 30 kilometers closer. 120 ÷ 30 = 4 hours.|A bus is 75 miles ahead. A car is 15 miles an hour faster. Each hour, the car comes 15 miles closer. 75 ÷ 15 = 5 hours.}
#example Example 7: They come closer from both sides
{Two trains start at the same time, 990 kilometers apart, and come toward each other. One is 40 kilometers an hour faster. They meet after 3 hours. How far did the faster one go?
1. Each hour, they come 990 ÷ 3 = 330 kilometers closer. So x + y = 330.
2. And x − y = 40. Add both: 2x = 370, so x = 185 kilometers an hour.
3. In 3 hours: 3 × 185 = **555 kilometers**.|Two trains start at the same time, 690 miles apart, and come toward each other. One is 30 miles an hour faster. They meet after 3 hours. How far did the faster one go?
1. Each hour, they come 690 ÷ 3 = 230 miles closer. So x + y = 230.
2. And x − y = 30. Add both: 2x = 260, so x = 130 miles an hour.
3. In 3 hours: 3 × 130 = **390 miles**.}
#watch Watch out
Do not mix the facts. One equation counts the things, the other one adds up their value.
#check Check yourself
Read the story again with your numbers. Does every sentence fit?
#sum Remember
- x and y: say what they mean.
- Two unknown numbers need two equations.
- Answer the question of the story, not only x.`,
}, {
  grs: { "Example 1: Read the solution": q4([{ p: [[0, -2], [3, 1]], n: "A" }, { p: [[0, 2], [3, 1]], n: "B" }], 5, 3) },
  grw: { "Example 1: Read the crossing point": plane(6, 6, 1, 20, "weeks", "dollars", [[0, 0], [6, 120]], [[0, 40], [6, 100]]) },
  ngr: { "Example 2: Parallel lines": q4([{ p: [[-2, 0], [2, 2]], n: "A" }, { p: [[-2, -3], [2, -1]], n: "B" }], 5, 3) },
});
