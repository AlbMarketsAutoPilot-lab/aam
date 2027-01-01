// Algebra 1 Topic 2: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { q4, tab } from "./pics";

export const INTRO2 = intros({
  sig: `
# Slope-intercept form
Every line that is not vertical has an equation **y = mx + b**. It shows two things at once:
- m is the **slope**. It is the change of y when x grows by 1.
- b is the **y-intercept**. It is the y-value at x = 0, where the line crosses the y-axis.
To find the slope from two points, divide the change of y (the rise) by the change of x (the run).
#example Example 1: Read the equation
What are the slope and the y-intercept of y = −60 + 14x? The order of the two terms does not matter. The number in front of x is the slope, so m = 14. The number that stands alone is the y-intercept, b = −60. The signs belong to the numbers.
#example Example 2: Read the graph
Start on the y-axis: the line crosses it at −2, so b = −2. Now go to another point that you can read exactly, (4, 1). From (0, −2) to (4, 1), y changes by 3 and x by 4. So m = 3/4, and the equation is y = 3/4 x − 2.
#example Example 3: b is a fraction
A line goes through (10, 70) and (40, 90). The rise is 20 and the run is 30, so the slope is 2/3. Put in the first point: 70 = 2/3 × 10 + b. That is 70 = 20/3 + b, so b = 210/3 − 20/3 = 190/3. Such a point is hard to read in a graph, but easy to calculate.
#example Example 4: Move a line up or down
y = 12x + 35 is moved 50 down. Every y-value gets 50 less: y = 12x + 35 − 50, so y = 12x − 15. The slope does not change, because the line keeps its direction.
#example Example 5: Reflect a line
Reflect y = 12x + 35 across the x-axis. Every y-value changes its sign: y = −12x − 35. Reflect it across the y-axis instead: now every x changes its sign, so y = −12x + 35. In both cases the slope changes its sign.
#example Example 6: The x-intercept
Where does y = 15x − 120 cross the x-axis? There, y is 0: 0 = 15x − 120. So 15x = 120 and x = 8. The x-intercept is 8. Do not confuse it with the y-intercept, −120.
#example Example 7: Move a line to the side, too
The line y = 20x + 65 is moved 3 to the right and 15 up. What is its new equation?
1. The slope stays 20.
2. Take one point of the old line: (0, 65). It moves to (3, 80).
3. Put this point into y = 20x + b: 80 = 60 + b, so b = 20.
4. The new line is y = 20x + 20.
#watch Watch out
A line that is moved 3 to the right does not get b + 3. Moving to the side changes b by 3 times the slope. The safe way is to move one point.
#check Check yourself
Put the coordinates of a point of the line into your equation. Both sides must be equal.
#sum Remember
- y = mx + b: slope m, y-intercept b.
- Slope = change of y divided by change of x.
- A move keeps the slope. A reflection across an axis changes its sign.`,
  wlw: `
# A story with a start and a change
Many stories have an amount at the **start** and a **change** that is the same for every hour, every piece or every mile. Such a story is a linear equation, y = mx + b:
- The start is b. It comes only once.
- The change for one is the slope m. It belongs to the letter.
If the amount gets less, the slope is negative.
#example Example 1: Start and change
A plant is {31 cm|13 in.} tall and grows {3 cm|2 in.} every week. Its height after w weeks is {H = 3w + 31|H = 2w + 13}. The {3|2} counts for each week, and the {31|13} only once.
#example Example 2: The amount gets less
A tank holds {900 liters|700 gallons} of water, and {45 liters|35 gallons} flow out every minute. After t minutes, {V = −45t + 900|V = −35t + 700}. The minus sign says that the amount falls.
#example Example 3: The change is given for several hours
{24 cm|9 in.} of snow lie on a field, and {7 cm|2 in.} melt every 3 hours. In one hour it is {7/3 cm|2/3 in.}. So the height after h hours is {S = −7/3 h + 24|S = −2/3 h + 9}. Divide the change by the time, not the time by the change.
#example Example 4: Two amounts for each one
A gym costs $110 to join. A month costs $43, and a locker costs $6 more a month. Each month costs 43 + 6 = 49 dollars. So the cost of m months is C = 49m + 110.
#example Example 5: Units that do not fit
An elevator starts at a height of {20 m|60 ft} and climbs {3 m|11 ft} every second. What is its height after t minutes? A minute has 60 seconds, so it climbs {3 × 60 = 180 m|11 × 60 = 660 ft} in a minute: {h = 180t + 20|h = 660t + 60}.
#example Example 6: Two readings
After 4 days a well is {39 m|130 ft} deep, and after 9 days it is {54 m|165 ft} deep. In 5 days it gets {54 − 39 = 15 m|165 − 130 = 35 ft} deeper, so in one day {3 m|7 ft}. Go back 4 days to the start: {39 − 12 = 27|130 − 28 = 102}. So {D = 3t + 27|D = 7t + 102}.
#example Example 7: Back to a time of the clock
Snow melts at a steady rate. At 1:10 it is {75 cm|40 in.} deep, and at 1:40 it is {66 cm|34 in.} deep. At what time is it {51 cm|26 in.} deep?
1. In 30 minutes it falls by {75 − 66 = 9 cm|40 − 34 = 6 in.}. So it falls by {3 cm|1 in.} in {10|5} minutes.
2. From 1:10 on, it must fall by {75 − 51 = 24 cm|40 − 26 = 14 in.}.
3. That takes {24 ÷ 3 × 10 = 80|14 × 5 = 70} minutes. And {80|70} minutes after 1:10 it is **{2:30|2:20}**.
#watch Watch out
The value of the first reading is the start only if the time is 0. In Example 6, {39|130} is the depth after 4 days, not at the start.
#check Check yourself
Put 0 into your equation: you must get the start. Then put in 1: it must have changed once.
#sum Remember
- Slope: the change for one. y-intercept: the start.
- Convert the units first, and divide if the change is given for several.`,
  isi: `
# What do the two numbers tell?
A linear function in a story has two numbers with a meaning. In y = mx + b:
- **The slope m** tells how much y changes when x grows by 1. Its unit is the unit of y for each 1 of x. If m is negative, y gets less.
- **The y-intercept b** is the value of y for x = 0. That is the amount at the start.
#example Example 1: Name both meanings
{V = −70t + 910|V = −20t + 260} is the water in a tank, in {liters|gallons}, after t minutes. The slope tells that {70 liters|20 gallons} flow out every minute. The y-intercept tells that the tank holds {910 liters|260 gallons} at the start.
#example Example 2: Where is the zero?
When is this tank empty? Then V is 0: {0 = −70t + 910|0 = −20t + 260}. So {70t = 910|20t = 260} and t = 13. The tank is empty after 13 minutes. In a graph, this is the x-intercept.
#example Example 3: How much does it change?
How much water flows out in 4 minutes? For a change, only the slope counts: {4 × 70 = 280 liters|4 × 20 = 80 gallons}. The start plays no part in it.
#example Example 4: Choose the unit
T = {−6.5k + 21|−3.5k + 70} is the temperature in degrees at a height of k {kilometers|thousand feet}. The slope means: for each {kilometer|thousand feet} up, it gets {6.5|3.5} degrees colder. Its unit is degrees per {kilometer|thousand feet}, not only degrees.
#example Example 5: Read the slope from a graph
A line shows the savings of a class. It goes through (0, 40) and (6, 130). The change is 130 − 40 = 90 dollars in 6 weeks, and 90 ÷ 6 = 15. The slope means: the class saves $15 every week.
#example Example 6: Compare two functions
Plan A costs C = 9n + 80 dollars for n visits, and Plan B costs C = 14n + 50 dollars. Plan B costs less at the start, because 50 is less than 80. But each visit costs more in Plan B, because 14 is greater than 9. Compare starts with starts and slopes with slopes.
#example Example 7: Two that end together
{W = −8t + 72|W = −6t + 54} is the water in a barrel, in {liters|gallons}, after t minutes. A second barrel holds {27 liters|18 gallons} more at the start, and both are empty at the same time. Which function fits the second barrel?
1. The first barrel is empty after {72 ÷ 8 = 9|54 ÷ 6 = 9} minutes.
2. The second barrel starts with {72 + 27 = 99 liters|54 + 18 = 72 gallons}.
3. It also needs 9 minutes, so it loses {99 ÷ 9 = 11 liters|72 ÷ 9 = 8 gallons} every minute.
4. So {W = −11t + 99|W = −8t + 72} fits.
#watch Watch out
"How much is there after 5 minutes?" needs both numbers. "How much does it change in 5 minutes?" needs only the slope.
#check Check yourself
Say the slope in a sentence with "every" or "for each", and the y-intercept in a sentence with "at the start".
#sum Remember
- Slope: the change for each 1 of x.
- y-intercept: the value at x = 0.
- The x for which y is 0 tells when something is used up.`,
  swe: `
# Two facts make a line
For the equation y = mx + b you need two numbers: m and b. Two facts are enough to find them: the slope and one point, or two points.
# The way to go
1. Find the slope m. From two points: divide the change of y by the change of x.
2. Put m and the coordinates of one point into y = mx + b.
3. Solve for b.
4. Write the equation.
#example Example 1: Slope and a point
The slope is 12, and the line goes through (20, 100). Put them in: 100 = 12 × 20 + b. So 100 = 240 + b and b = −140. The equation is y = 12x − 140.
#example Example 2: Two points
A line goes through (20, 30) and (25, 95). The slope is (95 − 30)/(25 − 20) = 65/5 = 13. Put in the first point: 30 = 260 + b, so b = −230. The equation is y = 13x − 230.
#example Example 3: The slope is a fraction
The slope is 3/50, and the line goes through (100, 20). Then 20 = 3/50 × 100 + b. That is 20 = 6 + b, so b = 14. The equation is y = 3/50 x + 14.
#example Example 4: Two intercepts
The x-intercept is 12 and the y-intercept is −60. An intercept is a point, too: (12, 0) and (0, −60). The slope is (0 + 60)/(12 − 0) = 5. And b is given already, so y = 5x − 60.
#example Example 5: Another form
Write 30x + 2y = 50 as y = mx + b. Subtract 30x: 2y = −30x + 50. Divide **every** term by 2: y = −15x + 25. The slope is −15, not 30.
#example Example 6: Read it from a graph
Choose two points that lie exactly on crossings of the grid: (−2, −2) and (2, 1). The slope is 3/4. Put in (2, 1): 1 = 3/2 + b, so b = −1/2. The equation is y = 3/4 x − 1/2.
#example Example 7: The slope is hidden
The x-intercept of a line is 10 times its y-intercept, and the y-intercept is not 0. The line goes through (30, 14). What is its equation?
1. Call the y-intercept b. Then the line goes through (0, b) and (10b, 0).
2. From the first to the second point, y changes by −b and x by 10b. The slope is −b/(10b) = −1/10.
3. Put in (30, 14): 14 = −3 + b, so b = 17.
4. The equation is y = −1/10 x + 17. Check: for y = 0, x is 170, and that is 10 times 17.
#watch Watch out
The y-coordinate of a point is the y-intercept only if its x-coordinate is 0.
#check Check yourself
Put **both** points into your equation. If only one of them fits, the slope is wrong.
#sum Remember
- First the slope, then b.
- Each intercept is a point with a 0 in it.`,
  sft: `
# Is it a line?
The points of a table are on one line if the **slope** between any two of them is the same. The slope is the change of y divided by the change of x.
If the steps in the x-row are equal, the steps in the y-row must be equal, too. If the x-steps are not equal, compare the quotients.
#example Example 1: Read two columns
Take two columns: (20, 70) and (50, 160). The change of y is 160 − 70 = 90, and the change of x is 50 − 20 = 30. The slope is 90 ÷ 30 = 3.
#example Example 2: y falls
From x = 20 to x = 50, y falls from 190 to 40. The change of y is 40 − 190 = −150, so the slope is −150 ÷ 30 = −5. Keep the same order in both subtractions.
#example Example 3: Steps of different sizes
The points are (0, 11), (2, 25) and (7, 60). The y-steps are 14 and 35, and the x-steps are 2 and 5. 14 ÷ 2 = 7 and 35 ÷ 5 = 7. The quotients are equal, so the points are on one line.
#example Example 4: A column that does not fit
In the table, the steps in the x-row are all 3. The steps in the y-row are 12, 15 and 9. Without the third column, from 23 to 47, y changes by 24 in two steps, and that is 12 for each. So the third y-value must be 35, not 38.
#example Example 5: y is in the first row
Look at the letters before you start. If y stands in the first row, the change of the **first** row goes on top. For (x, y) = (15, 40) and (35, 50), the slope is 10/20 = 1/2, not 2.
#example Example 6: A letter in the table
The points are (k, 13) and (k + 6, 43). The change of x is (k + 6) − k = 6, for every k. The change of y is 30. The slope is 30 ÷ 6 = 5.
#example Example 7: Two missing numbers
All points of this table are on one line. What is a + b?
1. Two columns are complete: (−20, 15) and (20, 35). The slope is 20/40 = 1/2.
2. For x = 30: from x = 20, x grows by 10, so y grows by 5. So a = 40.
3. For y = −5: from y = 15, y falls by 20. Divide by the slope: x falls by 40. So b = −60.
4. a + b = 40 − 60 = −20.
#watch Watch out
Do not simply go on with the last step. First look if the steps in the x-row are equal.
#check Check yourself
Calculate the slope once more from two other columns. It must be the same number.
#sum Remember
- Slope = change of y divided by change of x.
- From the slope to a missing y: multiply. To a missing x: divide.`,
  mcs: `
# A missing coordinate
You know the slope of a line and two of its points, but one coordinate is missing. Call it k. Put everything into the slope formula, and you get an equation for k:
slope = (change of y)/(change of x)
Keep the same order above and below: if you start with the second point above, start with it below, too.
#example Example 1: k is a y-coordinate
The slope through (10, k) and (30, 90) is 4. The change of x is 30 − 10 = 20. So the change of y is 4 × 20 = 80. Then 90 − k = 80, and k = 10.
#example Example 2: k is an x-coordinate
The slope through (k, 15) and (40, 75) is 3. The change of y is 75 − 15 = 60, so the change of x is 60 ÷ 3 = 20. Then 40 − k = 20 and k = 20.
#example Example 3: The slope is a fraction
The slope through (11, 30) and (k, 50) is 2/7. The change of y is 20, and 20 ÷ 2/7 = 20 × 7/2 = 70. So x grows by 70: k = 81.
#example Example 4: A negative slope
The slope through (−30, k) and (20, −60) is −2. The change of x is 20 − (−30) = 50, so y changes by −100. Then −60 − k = −100, and k = 40. From 40 down to −60, y really falls.
#example Example 5: Horizontal or vertical
For which k is the line through (17, k) and (28, 45) horizontal? Then y does not change, so k = 45. For which k is the line through (k, 17) and (28, 45) vertical? Then x does not change, so k = 28.
#example Example 6: Three points on one line
(10, 20), (30, 60) and (k, 110) are on one line. First use the two complete points: the slope is 40/20 = 2. Then from (30, 60), y grows by 50, so x grows by 25. So k = 55.
#example Example 7: Two missing coordinates
The points (50, a), (20, 11) and (b, −19) are on a line with the slope −2/3. What is a + b?
1. Start at (20, 11), the point with both coordinates.
2. To x = 50, x changes by 30. So y changes by −2/3 × 30 = −20: a = −9.
3. To y = −19, y changes by −30. So x changes by −30 ÷ (−2/3) = 45: b = 65.
4. a + b = −9 + 65 = 56.
#watch Watch out
For a missing y, **multiply** the change of x by the slope. For a missing x, **divide** the change of y by the slope.
#check Check yourself
Put your k into the point and calculate the slope again. It must be the given one.
#sum Remember
- Write the slope with k, and solve the equation.
- Equal y-values: horizontal. Equal x-values: vertical.`,
  psg: `
# Point-slope form
The equation **y − b = m(x − a)** is the point-slope form of a line. It shows two things at once:
- m is the slope.
- (a, b) is a point of the line.
Why? For x = a and y = b, both sides are 0. So the point (a, b) is on the line.
#example Example 1: Read slope and point
y − 70 = 12(x − 30). The slope is 12, and the point is (30, 70). In the equation the x-coordinate stands in the parentheses, and the y-coordinate stands next to y.
#example Example 2: Look at the signs
y + 45 = −16(x + 20). The form has minus signs. So write y − (−45) = −16(x − (−20)). The point is (−20, −45). The signs in the equation are the opposite ones.
#example Example 3: Go on from the point
Find another point of y − 70 = 12(x − 30). Start at (30, 70). If x grows by 1, y grows by 12. So (31, 82) is on the line, too.
#example Example 4: The y-intercept
Where does y − 15 = 4(x + 20) cross the y-axis? Put in 0 for x: y − 15 = 4 × 20 = 80. So y = 95. The y-intercept is 95, not 15.
#example Example 5: Two equations, one line
Are y − 50 = 3(x − 10) and y − 80 = 3(x − 20) the same line? Solve both for y. The first one: y = 3x − 30 + 50 = 3x + 20. The second one: y = 3x − 60 + 80 = 3x + 20. It is the same line. Each of its points gives one such equation.
#example Example 6: Is a point on the line?
Is (40, 100) on y + 20 = 4(x − 10)? Put it in. Left: 100 + 20 = 120. Right: 4 × 30 = 120. Both sides are equal, so the point is on the line.
#example Example 7: Two equal coordinates
On the line y − 41 = 11(x − 21), one point has two equal coordinates. Which number are they?
1. If both coordinates are equal, y is the same number as x. Write x for y: x − 41 = 11(x − 21).
2. Multiply out: x − 41 = 11x − 231.
3. Bring x to one side: 190 = 10x, so x = 19.
4. Check with the point (19, 19): 19 − 41 = −22 and 11 × (−2) = −22.
#watch Watch out
x + 5 in the parentheses means that the x-coordinate is −5, because x + 5 is 0 for x = −5.
#check Check yourself
Put the point into the equation. Both sides must be 0.
#sum Remember
- y − b = m(x − a): slope m, point (a, b).
- Put in 0 for x to get the y-intercept.`,
  psw: `
# Write an equation in point-slope form
You need the slope m and one point (a, b). Then the equation is
y − b = m(x − a)
Put in the coordinates with their signs. Subtracting a negative number means adding.
#example Example 1: Slope and a point
The slope is 30, and the point is (20, 50). The equation is y − 50 = 30(x − 20).
#example Example 2: Negative coordinates
The slope is −11, and the point is (−40, −25). Then y − (−25) = −11(x − (−40)). Write it in a shorter way: y + 25 = −11(x + 40).
#example Example 3: Two points
A line goes through (30, 20) and (34, 72). The slope is 52/4 = 13. Now take either point: y − 20 = 13(x − 30) or y − 72 = 13(x − 34). Both equations are right. They show the same line.
#example Example 4: A story
A club has 260 members in the year 11 of a list, and it gets 24 more every year. The point is (11, 260) and the slope is 24. So m − 260 = 24(t − 11). You do not need the number in the year 0.
#example Example 5: Go on to y = mx + b
y − 50 = 30(x − 20). Multiply out: y − 50 = 30x − 600. Add 50 on both sides: y = 30x − 550.
#example Example 6: From a graph
The line goes through (−3, 2) and (1, −1). The slope is −3/4. With the first point, the equation is y − 2 = −3/4 (x + 3). You do not need the y-intercept, and here it would be a fraction.
#example Example 7: The point on the x-axis
A line goes through (12, 30) and (16, 50). Write its equation in point-slope form with the point where it meets the x-axis.
1. The slope is 20/4 = 5.
2. On the x-axis, y is 0. From (12, 30), y must change by −30. So x changes by −30 ÷ 5 = −6.
3. The point is (6, 0).
4. The equation is y − 0 = 5(x − 6), or shorter: y = 5(x − 6).
#watch Watch out
Do not mix the two points: a and b must belong to the **same** point.
#check Check yourself
Put the other point into your equation. It must fit, too.
#sum Remember
- First the slope, then one point.
- y stands with the y-coordinate, and x with the x-coordinate.
- If the point is on the x-axis, only y stands on the left.`,
  sfi: `
# Standard form
Many lines are written as **Ax + By = C**, with both letters on the left side. This is the standard form. Its intercepts are easy to find:
- On the x-axis, y is 0. Put in 0 for y and solve for x: that is the x-intercept.
- On the y-axis, x is 0. Put in 0 for x and solve for y: that is the y-intercept.
#example Example 1: Both intercepts
70x − 20y = 280. For y = 0, 70x = 280, so x = 4. For x = 0, −20y = 280, so y = −14. The line goes through (4, 0) and (0, −14).
#example Example 2: The numbers in front are not the intercepts
In 30x + 50y = 600, the x-intercept is not 30. It is 600 ÷ 30 = 20. The y-intercept is 600 ÷ 50 = 12. The larger number in front belongs to the smaller intercept.
#example Example 3: A fraction
40x − 90y = 60. For y = 0, x = 60/40 = 3/2. For x = 0, y = −60/90 = −2/3. Intercepts can be fractions.
#example Example 4: A story
Chairs cost $20 and tables cost $70. Together they cost $840: 20c + 70t = 840. For t = 0, c = 42. That means: without any table, the money is enough for 42 chairs. For c = 0, t = 12.
#example Example 5: From an intercept back to the equation
The x-intercept of 15x + By = 90 is easy: x = 6. Its y-intercept is 10. What is B? Put in (0, 10): B × 10 = 90, so B = 9.
#example Example 6: A line through the origin
30x + 70y = 0. For y = 0, x is 0. For x = 0, y is 0. Both intercepts are 0, and the two points are the same one. To draw the line, you need another point, such as (7, −3).
#example Example 7: A triangle with the axes
20x + 30y = c, and c is greater than 0. The line makes a triangle with the two axes, and its area is 300 square units. What is c?
1. The intercepts are c/20 and c/30. They are the base and the height of the triangle.
2. The area is half of their product: c²/1,200 = 300.
3. So c² = 360,000, and c = 600.
4. Check: the intercepts are 30 and 20, and half of 30 × 20 = 600 is 300.
#watch Watch out
For the **x**-intercept, **y** is 0. Many mistakes come from mixing up the two.
#check Check yourself
Put the point (x, 0) into the equation: the left side must be C.
#sum Remember
- x-intercept: C ÷ A. y-intercept: C ÷ B.
- In a story, an intercept tells what happens without the other kind.`,
  sfl: `
# Two points are enough
To draw the line Ax + By = C, you need two points. The intercepts are quick to find:
1. Put in 0 for y. You get the point on the x-axis.
2. Put in 0 for x. You get the point on the y-axis.
3. Mark both points and draw the line through them.
#example Example 1: Draw a line
30x + 40y = 120. For y = 0, x = 4. For x = 0, y = 3. Mark (4, 0) and (0, 3), and draw the line.
#example Example 2: A negative intercept
30x − 60y = 120. For y = 0, x = 4. For x = 0, −60y = 120, so y = −2. The line goes through (4, 0) and (0, −2).
#example Example 3: Up or down?
Solve for y to see the slope. 30x + 40y = 120 gives 40y = −30x + 120, and so y = −3/4 x + 3. The slope is −A/B. If A and B have the same sign, the line goes down. If their signs are different, it goes up.
#example Example 4: The intercepts are fractions
20x + 30y = 70. For y = 0, x is 7/2, and that is hard to mark exactly. Look for whole numbers: for x = 2, 30y = 30 and y = 1. For x = −1, 30y = 90 and y = 3. So draw the line through (2, 1) and (−1, 3).
#example Example 5: Is the point on the line?
Is (5, −1) on 20x + 30y = 70? Put it in: 20 × 5 + 30 × (−1) = 100 − 30 = 70. Yes, it is on the line.
#example Example 6: Which equation fits the graph?
A graph goes through (−3, 0) and (0, 2). Test 20x − 30y = −60. First point: 20 × (−3) = −60. Second point: −30 × 2 = −60. Both points fit, so this is the equation. One point alone would not be enough.
#example Example 7: Two missing numbers
This line has the equation ax + by = 60. What is a + b?
1. Read the intercepts: (−4, 0) and (0, 3).
2. Put in the first point: −4a = 60, so a = −15.
3. Put in the second point: 3b = 60, so b = 20.
4. a + b = −15 + 20 = 5.
#watch Watch out
The numbers A and B are **not** the intercepts. Divide C by them.
#check Check yourself
Look at the signs of A and B, and ask if the line goes up or down. Does it fit your graph?
#sum Remember
- Two intercepts make the graph.
- If they are fractions, look for two points with whole numbers.
- A point is on the line if it makes the equation true.`,
  ghv: `
# Only one letter
Some equations have only one letter. In the plane they are lines, too:
- **y = 3** is the line of all points with the y-coordinate 3. They lie at the same height, so the line is **horizontal**.
- **x = 3** is the line of all points with the x-coordinate 3. The line is **vertical**.
Often you must solve the equation for its letter first.
#example Example 1: A horizontal line
y = 2. The points (−4, 2), (0, 2) and (5, 2) are on it. x can be any number. The line crosses the y-axis at 2 and is parallel to the x-axis.
#example Example 2: A vertical line
x = −3. The points (−3, −2), (−3, 0) and (−3, 2) are on it. The line crosses the x-axis at −3 and is parallel to the y-axis.
#example Example 3: Solve first
70y + 90 = 790. Subtract 90: 70y = 700. So y = 10. There is only y, so the line is horizontal and crosses the y-axis at 10.
#example Example 4: The letter on both sides
50x − 120 = 20x. Subtract 20x and add 120: 30x = 120, so x = 4. It is the vertical line through (4, 0).
#example Example 5: Is the point on the line?
Is (−20, 35) on the line y − 15 = 20? Solve it: y = 35. The y-coordinate of the point is 35, so it is on the line. Its x-coordinate does not matter.
#example Example 6: Lines that meet
Where do x = 11 and y = −13 meet? The point must have the x-coordinate 11 and the y-coordinate −13. So it is (11, −13). A horizontal and a vertical line meet at a right angle.
#example Example 7: A rectangle of lines
The lines 20x − 10 = 30, 10x + 25 = 75, 30y + 20 = −40 and y = k make a rectangle with an area of 36 square units. The line y = k is above the other horizontal line. What is k?
1. Solve: x = 2, x = 5 and y = −2.
2. The vertical lines are 5 − 2 = 3 apart.
3. The height of the rectangle is 36 ÷ 3 = 12.
4. Go up 12 from y = −2: k = −2 + 12 = 10.
#watch Watch out
x = 3 is **not** parallel to the x-axis. All its points have the same x, so it goes straight up and down.
#check Check yourself
Write down two points of the line. Which coordinate is the same?
#sum Remember
- Only y: horizontal. Only x: vertical.
- Solve the equation first.`,
  wsf: `
# The rules of standard form
The standard form of a line is Ax + By = C. We write it with these rules:
- A, B and C are integers, so there are no fractions.
- A is positive.
- A, B and C have no common factor but 1.
#example Example 1: Bring x to the left
y = −40x + 90. Add 40x on both sides: 40x + y = 90. All rules are kept, so this is the standard form.
#example Example 2: A must be positive
y = 15x − 80. Subtract 15x: −15x + y = −80. Now A is negative. Multiply every term by −1: 15x − y = 80. All three signs change.
#example Example 3: A fraction
y = 7/10 x − 3. Multiply **every** term by 10: 10y = 7x − 30. Then −7x + 10y = −30, and with a positive A it is 7x − 10y = 30.
#example Example 4: Two fractions
y = 1/20 x + 3/50. The smallest common denominator is 100. Multiply by it: 100y = 5x + 6. So 5x − 100y = −6.
#example Example 5: From point-slope form
y − 12 = 30(x + 2). Multiply out: y − 12 = 30x + 60. Bring the letters to the left and the numbers to the right: −30x + y = 72. So 30x − y = −72.
#example Example 6: A story with two kinds
Small boxes hold 12 eggs and large boxes hold 30 eggs. All boxes together hold 540 eggs. With s small and g large boxes: 12s + 30g = 540. Each kind gives one term, and C is the total. Divide by the common factor 6: 2s + 5g = 90.
#example Example 7: From two points to one sum
The line through (10, 20) and (30, 50) is written in standard form. What is A + B + C?
1. The slope is 30/20 = 3/2.
2. Put in the first point: 20 = 15 + b, so b = 5. The line is y = 3/2 x + 5.
3. Multiply by 2: 2y = 3x + 10. So 3x − 2y = −10.
4. Check the rules: A is positive, and 3, 2 and 10 have no common factor but 1.
5. A + B + C = 3 − 2 − 10 = −9.
#watch Watch out
When you multiply an equation by a number, multiply every term, also the number without a letter.
#check Check yourself
Put a point of the line into the standard form. Both sides must be equal.
#sum Remember
- No fractions, no common factor, and A is positive.
- To change the sign of A, change all three signs.`,
  ehv: `
# What stays the same?
To find the equation of a horizontal or a vertical line, look at its points and ask: which coordinate is always the same?
- All y-coordinates are the same: the line is **horizontal**. Its equation is y = a number, and its slope is **0**.
- All x-coordinates are the same: the line is **vertical**. Its equation is x = a number, and its slope is undefined.
#example Example 1: Two points
A line goes through (70, 15) and (70, 95). The x-coordinate does not change. So the line is vertical, and its equation is x = 70.
#example Example 2: Two other points
A line goes through (−30, 45) and (60, 45). Now the y-coordinate does not change. So y = 45, and the line is horizontal.
#example Example 3: A slope of 0, and a slope that is undefined
For (−30, 45) and (60, 45), the slope is 0/90 = 0. For (70, 15) and (70, 95), it would be 80/0. You cannot divide by 0, so the slope is undefined.
#example Example 4: Parallel and perpendicular
What is the equation of the line through (20, 35) that is perpendicular to y = −60? The line y = −60 is horizontal, so the other one is vertical. Its points have the x-coordinate 20. So it is x = 20.
#example Example 5: The line in the middle
Which line reflects the point (10, 50) onto (10, 90)? The two points lie above each other, so the mirror line is horizontal. It lies in the middle: (50 + 90) ÷ 2 = 70. So it is y = 70.
#example Example 6: A side of a rectangle
Three corners of a rectangle are (11, 20), (45, 20) and (45, 60), and its sides are parallel to the axes. The fourth corner is (11, 60). So the left side is on x = 11, and the upper side is on y = 60.
#example Example 7: Cut a rectangle
The lines x = 20, x = 80, y = 10 and y = 50 make a rectangle. A vertical line cuts it, and the left part is 3 times as large as the right part. What is its equation?
1. The rectangle is 80 − 20 = 60 wide.
2. Both parts have the same height, so only the widths count: 3 shares and 1 share make 4 shares. One share is 60 ÷ 4 = 15.
3. The left part is 3 × 15 = 45 wide. Start at x = 20: 20 + 45 = 65.
4. The equation is x = 65.
#watch Watch out
The equation of a vertical line starts with x, not with y. Look at the coordinate that stays the same, not at the direction.
#check Check yourself
Put both points into your equation. They must both fit.
#sum Remember
- Same y: y = a number. The slope is 0, and the line is horizontal.
- Same x: x = a number. The slope is undefined, and the line is vertical.`,
  spp: `
# Parallel and perpendicular
Look at the slopes to see how two lines lie to each other:
- **Parallel** lines have the same slope, but different y-intercepts. They never meet.
- **Perpendicular** lines meet at a right angle. The product of their slopes is −1.
To get a perpendicular slope, turn the slope upside down and change its sign.
#example Example 1: Turn it and change the sign
A line has the slope 7/10. A parallel line has the slope 7/10, too. A perpendicular line has the slope −10/7. Check: 7/10 × (−10/7) = −1.
#example Example 2: A whole number
A line has the slope −20. Write it as −20/1. Turned upside down, with the other sign, it is 1/20. So a perpendicular line has the slope 1/20.
#example Example 3: Solve for y first
Are 30x + 2y = 50 and y = 1/15 x + 4 perpendicular? The first line is y = −15x + 25. Its slope is −15, and −15 × 1/15 = −1. Yes, they are.
#example Example 4: Same slope, same line?
y = 11x + 40 and 2y = 22x + 80 have the same slope. But the second one is y = 11x + 40, too. It is the same line, so the two are not parallel lines, but one line.
#example Example 5: From points
One line goes through (10, 20) and (40, 80), another one through (15, 70) and (55, 50). The slopes are 60/30 = 2 and −20/40 = −1/2. Their product is −1. The lines are perpendicular.
#example Example 6: A missing number in front of x
For which k is y = kx + 9 perpendicular to y = −3/20 x? Turn −3/20 upside down and change its sign: k = 20/3.
#example Example 7: A right angle in a triangle
A(50, 30), B(20, 10) and C(k, 40) are the corners of a triangle with a right angle at B. What is k?
1. The right angle is at B, so the sides BA and BC are perpendicular.
2. The slope from B to A is 20/30 = 2/3. So the slope from B to C must be −3/2.
3. From B to C, y changes by 40 − 10 = 30. So x changes by 30 ÷ (−3/2) = −20.
4. k = 20 − 20 = 0.
#watch Watch out
Two steps are needed: turn the fraction **and** change the sign. 2/3 and 3/2 are not perpendicular slopes, and 2/3 and −2/3 are not, either.
#check Check yourself
Multiply the two slopes. For perpendicular lines you must get −1.
#sum Remember
- Parallel: same slope. Perpendicular: product −1.
- Horizontal and vertical lines are perpendicular, too.`,
  wpp: `
# First the slope, then the point
You look for a line through a given point that is parallel or perpendicular to another line.
1. Find the slope of the given line. Solve its equation for y, if you must.
2. Parallel: keep this slope. Perpendicular: turn it upside down and change its sign.
3. Put the new slope and the point into y = mx + b and solve for b.
#example Example 1: A parallel line
Parallel to y = 15x + 40 through (10, 80). The slope is 15. Then 80 = 150 + b, so b = −70. The line is y = 15x − 70.
#example Example 2: A perpendicular line
Perpendicular to y = 1/15 x + 3 through (10, 80). The slope is −15. Then 80 = −150 + b, so b = 230. The line is y = −15x + 230.
#example Example 3: Solve for y first
Parallel to 40x − 2y = 70 through (5, 30). Solve: −2y = −40x + 70, so y = 20x − 35. The slope is 20. Then 30 = 100 + b and b = −70. The line is y = 20x − 70.
#example Example 4: The perpendicular line in the graph
The line goes through (0, −1) and (4, 1), so its slope is 1/2. The perpendicular line through (1, 2) has the slope −2. Then 2 = −2 + b, so b = 4: y = −2x + 4.
#example Example 5: The perpendicular bisector
Find the perpendicular bisector of the segment from (10, 20) to (50, 40). It goes through the middle of the segment, (30, 30). The slope of the segment is 20/40 = 1/2, so the bisector has the slope −2. Then 30 = −60 + b, so y = −2x + 90.
#example Example 6: In standard form
Parallel to 30x + 70y = 400 through (20, 10). A parallel line keeps the numbers in front of x and y. Only the right side changes: 30 × 20 + 70 × 10 = 1,300. So 30x + 70y = 1,300.
#example Example 7: Where do they meet?
A line goes through (10, 70) and is perpendicular to y = 1/3 x + 20. At which point do the two lines meet?
1. The perpendicular slope is −3.
2. 70 = −30 + b, so the second line is y = −3x + 100.
3. Set the right sides equal: 1/3 x + 20 = −3x + 100. So 10/3 x = 80, and x = 24.
4. Put it in: y = −72 + 100 = 28. The point is (24, 28). Check in the first line: 8 + 20 = 28.
#watch Watch out
Do not keep the old y-intercept. The new line goes through another point, so b must be calculated again.
#check Check yourself
Two things must be right: the slope, and the given point makes your equation true.
#sum Remember
- Parallel: the same slope and a new b.
- Perpendicular: the turned slope with the other sign, and a new b.`,
}, {
  sig: { "Example 2: Read the graph": q4([{ p: [[0, -2], [4, 1]] }]), "Example 4: Move a line up or down": q4([{ p: [[-3, 1], [0, 3]], n: "before" }, { p: [[0, -1], [3, 1]], n: "after" }]) },
  swe: { "Example 6: Read it from a graph": q4([{ p: [[-2, -2], [2, 1]] }]) },
  sft: { "Example 4: A column that does not fit": tab([2, 5, 8, 11], [11, 23, 38, 47]), "Example 7: Two missing numbers": tab(["b", -20, 20, 30], [-5, 15, 35, "a"]) },
  psw: { "Example 6: From a graph": q4([{ p: [[-3, 2], [1, -1]] }]) },
  sfl: { "Example 1: Draw a line": q4([{ p: [[4, 0], [0, 3]] }]), "Example 2: A negative intercept": q4([{ p: [[4, 0], [0, -2]] }]), "Example 4: The intercepts are fractions": q4([{ p: [[2, 1], [-1, 3]] }]), "Example 7: Two missing numbers": q4([{ p: [[-4, 0], [0, 3]] }]) },
  ghv: { "Example 1: A horizontal line": q4([{ p: [[-4, 2], [5, 2]] }]), "Example 2: A vertical line": q4([{ p: [[-3, -2], [-3, 2]] }]) },
  wpp: { "Example 4: The perpendicular line in the graph": q4([{ p: [[0, -1], [4, 1]], n: "given" }, { p: [[1, 2], [2, 0]], n: "new" }]) },
});
