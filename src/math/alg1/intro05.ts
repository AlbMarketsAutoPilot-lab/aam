// Algebra 1 Topic 5: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { pg, pieces, tab } from "./pics";

/** a V with both arms up to the height or depth `e` */
const vee = (h: number, k: number, l: [number, number], r: [number, number], dots = false) => pieces([[l, [h, k], r]], dots ? [l, r] : [], []);

export const INTRO5 = intros({
  gsa: `
# The graph is a V
The bars make every number positive. So f(x) = |x| has the same value for x and −x. Its graph is a **V** with the corner at (0, 0).
- A number **after** the bars moves the V up or down.
- A number **between** the bars moves it left or right.
- The number **in front of** the bars tells how steep the arms are. If it is negative, the V opens down.
#example Example 1: The simplest V
For x = −3, |x| is 3, and for x = 3, it is 3, too. So both points, (−3, 3) and (3, 3), have the same height.
#example Example 2: A number after the bars
f(x) = |x| − 2. Every height is 2 less, so the corner is (0, −2).
#example Example 3: A number between the bars
f(x) = |x − 20|. The part between the bars is 0 for x = 20. So the corner is (20, 0), 20 to the **right**.
#example Example 4: A number in front of the bars
f(x) = −50|x| + 100. The V opens down from (0, 100). One step to the side, it is 50 lower.
#example Example 5: Find a missing number
(−4, 90) is a point of f(x) = a|x| + 10. |−4| is 4, so 4a + 10 = 90. Then 4a = 80 and a = 20.
#example Example 6: The triangle under the V
f(x) = 20|x| − 60 meets the x-axis where 20|x| = 60, so at x = −3 and x = 3. The triangle between the graph and the x-axis has the base 6 and the height 60. Its area is 6 × 60 ÷ 2 = 180.
#example Example 7: From two points to a third one
The graph of f(x) = a|x| + b goes through (−2, 45) and (6, 105). What is f(−10)?
1. The bars: |−2| = 2 and |6| = 6.
2. From 2 to 6, the value changes by 105 − 45 = 60. So 4a = 60 and a = 15.
3. 15 × 2 + b = 45, so b = 15.
4. f(−10) = 15 × 10 + 15 = 165.
#watch Watch out
Two points on different arms do not give the slope directly. First make both x-values positive.
#check Check yourself
Put the x of your point into the rule. Do you get its y?
#sum Remember
- f(x) = a|x| + b: corner (0, b).
- a tells how much the height changes for one step to the side.`,
  tba: `
# First the bars
To fill in a table, put x into the rule:
1. Work out the part between the bars, and make it positive.
2. Multiply by the number in front of the bars.
3. Add or subtract the number after them.
The result can be negative. Only the part between the bars turns positive.
#example Example 1: One value
f(x) = 20|x − 30| − 700 for x = 10: |10 − 30| = 20. Then 20 × 20 = 400, and 400 − 700 = −300.
#example Example 2: The same value twice
Take x = 50 in the same rule: |50 − 30| = 20, too. So f(50) is also −300. Both x-values are 20 steps away from 30.
#example Example 3: A minus sign in front
g(x) = −10|x + 2| + 5 for x = −6: |−6 + 2| = 4. Then −10 × 4 = −40, and −40 + 5 = −35.
#example Example 4: Go backwards
For which x is 10|x − 4| + 20 = 90? Then 10|x − 4| = 70, so |x − 4| = 7. So x is 11 or −3.
#example Example 5: Which one stands in the table?
The x-values of a table go up: 2, 6, ?, 15. In Example 4, only 11 fits between 6 and 15.
#example Example 6: Find the rule
A table has f(0) = 50, f(1) = 30, f(2) = 10, f(3) = 30. The least value is 10, for x = 2. Each step changes the value by 20. So f(x) = 20|x − 2| + 10.
#example Example 7: The corner is not in the table
In this table of f(x) = 20|x − h| + k, one number is missing.
1. f(−1) and f(9) are equal. So both are equally far from the corner. The middle of −1 and 9 is 4, so h = 4.
2. From 4 to 9, there are 5 steps: 20 × 5 + k = 70, so k = −30.
3. x = 11 is 7 steps away from 4. So f(11) = 20 × 7 − 30 = 110.
#watch Watch out
Count the steps from the **corner**, not from 0.
#check Check yourself
Are the values the same for two x with the same distance from h?
#sum Remember
- Bars first, then multiply, then add.
- Equal values: the corner is in the middle.`,
  drg: `
# How far does the graph go?
- The **domain** is the set of all x that have a point.
- The **range** is the set of all y that have a point.
For a V that goes on without end, the domain is all real numbers. The range starts at the height of the corner.
#example Example 1: A V without ends
The corner is (1, −2), and the V opens up. Every x has a point. The least height is −2. So the domain is all real numbers, and the range is y ≥ −2.
#example Example 2: Two ends
This graph stops at the dots (−3, 2) and (2, 1). The domain goes from left to right: −3 ≤ x ≤ 2. The lowest point is the corner (0, −1), and the highest one is the left dot: −1 ≤ y ≤ 2.
#example Example 3: An open circle
If the end at x = 20 is an open circle, this x does not belong to the domain. Then write < and not ≤: 0 ≤ x < 20.
#example Example 4: Open at the top
A V with the corner (0, 10) ends at a dot with the height 30 and at an open circle with the height 50. The range is 10 ≤ y < 50. The dot at 30 changes nothing, because the other arm passes this height.
#example Example 5: The V opens down
The corner (30, 70) is the highest point now. Without ends, the range is y ≤ 70.
#example Example 6: A new function
f has the range y ≥ 20. Which range has g(x) = −3f(x) + 10? At 20, g is −3 × 20 + 10 = −50. Larger values of f make g smaller. So the range is y ≤ −50.
#example Example 7: Lines that meet the graph twice
A V has the corner (1, −30). It ends at an open circle (−20, 12) and at a dot (40, 48). For how many integers k does the line y = k meet it exactly twice?
1. At the corner, y = −30, there is one meeting point only.
2. Above it, each line meets both arms, as long as both arms are there.
3. The shorter arm ends at 12, and the open circle does not count. So k goes from −29 to 11.
4. That is 29 + 1 + 11 = 41 integers. Do not forget 0.
#watch Watch out
For the range, always look at the corner, too, not only at the two ends.
#check Check yourself
Put your finger on the graph and move it from left to right. Then move it from the bottom to the top.
#sum Remember
- Domain: x, from left to right. Range: y, from the bottom to the top.
- Dot: ≤. Open circle: <.`,
  dre: `
# Read the range from the rule
In f(x) = a|x − h| + k, the part between the bars is never negative. It is 0 for x = h.
- a is positive: k is the **least** value, and the range is y ≥ k.
- a is negative: k is the **greatest** value, and the range is y ≤ k.
You can put in every x. So the domain is all real numbers, if the question does not say something else.
#example Example 1: A least value
f(x) = 20|x − 50| + 70. The least value is 70, for x = 50. The range is y ≥ 70.
#example Example 2: A greatest value
f(x) = −3|x + 40| + 200. Here x + 40 is 0 for x = −40. The greatest value is 200, and the range is y ≤ 200.
#example Example 3: From the range to the rule
The range is y ≤ −60. Then the number after the bars is −60, and the number in front is negative, for example f(x) = −2|x − 1| − 60.
#example Example 4: Only a part of the domain
f(x) = 10|x − 2| + 40 for 0 ≤ x ≤ 7. The corner x = 2 is inside, with the value 40. The ends have f(0) = 60 and f(7) = 90. So the range is 40 ≤ y ≤ 90.
#example Example 5: The corner is not inside
Take the same rule for 5 ≤ x ≤ 7. Now the corner is outside. f(5) = 70 and f(7) = 90, so the range is 70 ≤ y ≤ 90.
#example Example 6: Is this value possible?
Does f(x) = −10|x| + 35 ever have the value 36? No, 35 is the greatest value. And −1,000? Yes, far enough from 0.
#example Example 7: Find the other end
f(x) = a|x − 20| + k opens up. Its domain is 9 ≤ x ≤ 24, and its range is 50 ≤ y ≤ 160. What is f(24)?
1. The corner x = 20 is inside the domain. The V opens up, so k = 50.
2. x = 9 is 11 steps away from 20, and x = 24 only 4 steps. So the greatest value, 160, belongs to x = 9.
3. 11a + 50 = 160, so 11a = 110 and a = 10.
4. f(24) = 10 × 4 + 50 = 90.
#watch Watch out
Do not put only the two ends into the rule. The least or greatest value is mostly at the corner.
#check Check yourself
Is the corner inside the domain? Which end is farther away from it?
#sum Remember
- The number after the bars is the end of the range.
- The sign in front tells: up or down.`,
  rcl: `
# Change per step
The **rate of change** tells how much a value changes in one hour, one week or one step of x.
rate = change of the value ÷ change of the time
If the graph goes up, the rate is positive. If it goes down, it is negative.
#example Example 1: One piece
This graph shows the water in a tank. From hour 0 to hour 4, it goes up from {100 to 300 liters|20 to 60 gallons}. So the rate is {200 ÷ 4 = 50 liters|40 ÷ 4 = 10 gallons} an hour.
#example Example 2: A piece that falls
From hour 6 to hour 10, the water goes down from {300 to 100 liters|60 to 20 gallons}. The change is {−200 liters|−40 gallons} in 4 hours, so the rate is {−50 liters|−10 gallons} an hour.
#example Example 3: Nothing changes
From hour 4 to hour 6, the line is flat. The rate is 0.
#example Example 4: The fastest change
One piece gains 800 points in 40 minutes, another one 300 points in 10 minutes. The first one gains more **in all**. But the second one has the greater rate: 30 a minute, not 20.
#example Example 5: An average over several pieces
A value goes from 900 at hour 10 up to 1,200 and then down to 300 at hour 30. Only the start and the end count: −600 in 20 hours. The average rate is −30 per hour.
#example Example 6: The average rate is 0
From hour 0 to hour 10, the tank in the graph goes up and comes back to {100 liters|20 gallons}. Start and end are equal, so the average rate is 0.
#example Example 7: The average speed of a trip
A train goes {360 km at 90 km|210 miles at 70 miles} an hour, and then {960 km at 160 km|880 miles at 110 miles} an hour. What is its average speed?
1. The first part takes {360 ÷ 90 = 4|210 ÷ 70 = 3} hours.
2. The second part takes {960 ÷ 160 = 6|880 ÷ 110 = 8} hours.
3. The whole way is {1,320 km|1,090 miles}, and it takes {10|11} hours.
4. The average speed is {132 km|about 99 miles} an hour. That is **not** the middle of the two speeds, {125|90}, because {the train is at the faster speed for a longer time|the faster part takes longer}.
#watch Watch out
Divide by the **change** of the time, not by the time at the end.
#check Check yourself
Does the sign fit the picture? Up is positive, down is negative.
#sum Remember
- Rate: last value minus first value, divided by the time between them.
- For an average, only the start and the end count.`,
  gpw: `
# One function, several rules
A **piecewise function** has a rule for each part of its domain. Draw each piece only where its condition is true.
At the end of a piece, look at the sign:
- ≤ and ≥ take the end in: **closed** circle.
- < and > leave it out: **open** circle.
#example Example 1: Two pieces
f(x) = x + 1 for x < 1 and f(x) = −1 for x ≥ 1. The left piece ends at (1, 2) with an open circle. The right one is flat and starts at (1, −1) with a closed circle.
#example Example 2: The height at the end
f(x) = 20x − 50 for x ≤ 4. Put in the end: 20 × 4 − 50 = 30. So the piece ends at the closed circle (4, 30).
#example Example 3: Read a rule from the graph
A piece goes through (0, 30) and ends at the open circle (10, 80). Its slope is 50 ÷ 10 = 5. So the rule is f(x) = 5x + 30 for x < 10.
#example Example 4: No jump
f(x) = 10x + 20 for x < 3 and f(x) = 4x + k for x ≥ 3. At x = 3, the first rule gives 50. So 12 + k = 50, and k = 38. Then the graph has no jump.
#example Example 5: A V has two rules
f(x) = |x − 100|. For x ≥ 100, the part between the bars is not negative: f(x) = x − 100. For x < 100, it is negative, so the sign changes: f(x) = −x + 100.
#example Example 6: With a number in front
f(x) = 30|x + 2| + 7 for x < −2. There, x + 2 is negative, so the bars give −x − 2. Then 30 × (−x − 2) + 7 = −30x − 53.
#example Example 7: Three pieces without a jump
f(x) = 20x + a for x < 2, f(x) = 7x + 50 for 2 ≤ x ≤ 10, and f(x) = bx − 30 for x > 10. The graph has no jump. What is a + b?
1. At x = 2, the middle rule gives 7 × 2 + 50 = 64. So 40 + a = 64, and a = 24.
2. At x = 10, it gives 70 + 50 = 120. So 10b − 30 = 120, then 10b = 150 and b = 15.
3. a + b = 24 + 15 = 39.
#watch Watch out
One x has only one value. So two closed circles above each other are never possible.
#check Check yourself
Put the x where two pieces meet into **both** rules, and compare the heights.
#sum Remember
- Condition first, then the rule.
- No jump: both rules give the same height.`,
  epw: `
# Which rule counts?
To find f(x), look at the conditions first. Only **one** of them is true for your x. Then put x into this rule, and forget the others.
#example Example 1: Choose the rule
f(x) = 2x for x < 500 and f(x) = x + 30,000 for x ≥ 500. For x = 70, the first condition is true: f(70) = 140.
#example Example 2: At the limit
f(500): x < 500 is false, and x ≥ 500 is true. So f(500) = 500 + 30,000 = 30,500.
#example Example 3: Read a graph
At x = 1, this graph has an open circle at the height −1 and a dot at the height 2. The dot counts: f(1) = 2.
#example Example 4: Twice
f(x) = x + 60 for x < 0 and f(x) = 3x for x ≥ 0. What is f(f(−20))? First f(−20) = 40. Now 40 fits the second condition: f(40) = 120.
#example Example 5: Which x has this value?
f(x) = 10x for x ≤ 5 and f(x) = 10x − 20 for x > 5. Solve f(x) = 70. The first rule gives x = 7, but 7 ≤ 5 is false. The second one gives x = 9, and that fits. So x = 9.
#example Example 6: A price with a limit
Prints cost $3 each up to 40, and $2 for each one past 40. 55 prints cost 40 × 3 + 15 × 2 = 120 + 30 = 150 dollars. The lower price counts only for the last 15.
#example Example 7: Two shops, one price
Shop A sells bags for $40 each up to 25 bags, and for $28 for each one past 25. Shop B always takes $30. When do both ask for the same?
1. Up to 25 bags, shop A is more expensive.
2. For x bags past 25, A takes 1,000 + 28(x − 25) = 28x + 300.
3. B takes 30x. So 30x = 28x + 300, then 2x = 300 and x = 150.
4. Check: A takes 4,200 + 300 = 4,500 dollars, and B takes 30 × 150 = 4,500.
#watch Watch out
When you solve f(x) = a number, test the condition at the end. Not every x that you find is allowed.
#check Check yourself
Write "true" or "false" next to each condition.
#sum Remember
- Condition, then rule.
- At a limit, ≤ and ≥ take the number in.`,
  stf: `
# Flat pieces and jumps
A **step function** stays the same for a while, and then it jumps.
- **floor(x)** rounds down: the greatest integer that is not greater than x.
- **ceiling(x)** rounds up: the least integer that is not less than x.
For an integer, both change nothing.
#example Example 1: Down and up
floor(70.3) = 70 and ceiling(70.3) = 71. Even a small part is enough to go up.
#example Example 2: Negative numbers
floor(−70.3) is −71, because −71 is less than −70.3. And ceiling(−70.3) is −70. Down on the number line means farther away from 0.
#example Example 3: Read the steps
This is a part of the graph of floor(x). At x = 2, the dot has the height 2. The open circle at the height 1 does not count.
#example Example 4: Started hours
A hall costs $90 for each hour, and a started hour counts as a full one. 2 hours 10 minutes count as 3 hours: 3 × 90 = 270 dollars.
#example Example 5: Backwards
For which x is 100 floor(x) = 5,000? floor(x) = 50. So x is from 50 up to 51, without 51 itself: 50 ≤ x < 51.
#example Example 6: A first hour and more
A hall takes $80 for the first hour and $50 for each further started hour. You pay $230. 230 − 80 = 150, and that is 3 more hours. So you had it for more than 3 and at most 4 hours.
#example Example 7: How many trips?
A cable car takes at most 40 riders on each trip. Each trip costs the owner $150, and each rider pays $11. 130 riders want to go, in as few trips as possible. How much is left?
1. 130 ÷ 40 is more than 3. So ceiling(130/40) = 4 trips.
2. The trips cost 4 × 150 = 600 dollars.
3. The riders pay 130 × 11 = 1,430 dollars. Empty seats pay nothing.
4. 1,430 − 600 = 830 dollars are left.
#watch Watch out
Do not round as usual. floor(8.9) is 8, and ceiling(8.1) is 9.
#check Check yourself
Test both ends of your answer: which one still belongs to the step?
#sum Remember
- floor: down. ceiling: up.
- A started hour or trip counts in full.`,
  taf: `
# Move, reflect, stretch
In g(x) = a|x − h| + k, each number changes the V of |x|:
- **h** moves it left or right: x − 3 means 3 to the right, and x + 3 means 3 to the left.
- **k** moves it up or down.
- **a** multiplies every height. More than 1 stretches the V, and between 0 and 1 shrinks it. A minus sign **reflects** it over the x-axis.
#example Example 1: A move
g(x) = |x − 30| + 50. The corner moves from (0, 0) to (30, 50): 30 right and 50 up.
#example Example 2: Write the rule
Move |x| 70 to the left and 20 down: g(x) = |x + 70| − 20. Test the corner: x = −70 makes the bars 0.
#example Example 3: Stretch and reflect
g(x) = −4|x|. Every height is multiplied by 4, and then the minus sign turns the V over. The point (10, 10) becomes (10, −40).
#example Example 4: Move a V that has moved already
f(x) = 20|x − 30| + 50 moves 10 right and 60 down. The corner goes from (30, 50) to (40, −10). The 20 stays: g(x) = 20|x − 40| − 10.
#example Example 5: Any function f
(10, 20) is on the graph of f. Which point does g(x) = 5f(x − 100) + 7 have? x − 100 must be 10, so x = 110. The height is 5 × 20 + 7 = 107. The point is (110, 107).
#example Example 6: First multiply, then add
In a f(x) + k, the height is multiplied first. So a height of 20 in 3f(x) − 50 becomes 60 − 50 = 10, not 3 × (20 − 50).
#example Example 7: The order of the steps
The graph of f(x) = |x| is first moved 20 right and 30 up. Then it is stretched vertically by the factor 10, and at the end it is reflected over the x-axis. What is g(13)?
1. After the move: |x − 20| + 30. For x = 13, this is 7 + 30 = 37.
2. The stretch multiplies the **whole** height: 10 × 37 = 370.
3. The reflection changes the sign: g(13) = −370.
4. If the stretch came first, only the 7 would be multiplied: 70 + 30 = 100. So the order counts.
#watch Watch out
Left and right feel turned around: x + 3 moves to the **left**.
#check Check yourself
Follow the corner through all steps.
#sum Remember
- Between the bars: left or right. After them: up or down. In front: stretch and reflect.`,
  gaf: `
# Vertex first, then the arms
To graph f(x) = a|x − h| + k:
1. Mark the **vertex** (h, k). This is the corner of the V.
2. Go one step to the right, and change the height by a.
3. Do the same to the left, and draw both arms.
#example Example 1: Draw a V
f(x) = 2|x − 1| − 2. The vertex is (1, −2). One step to the right, the height is 0. One step to the left, it is 0, too.
#example Example 2: A fraction
f(x) = −1/2 |x| + 2. The vertex is (0, 2). Go **two** steps to the side and 1 down: (2, 1) and (−2, 1).
#example Example 3: Read the vertex
f(x) = 30|x + 40| − 70. x + 40 is 0 for x = −40. So the vertex is (−40, −70). Only the sign of the number between the bars changes.
#example Example 4: From a graph to the rule
Vertex (50, −60), and the graph goes through (60, 40). y changes by 100 in 10 steps, so a is 10. The rule is f(x) = 10|x − 50| − 60.
#example Example 5: Where does it cross the x-axis?
10|x − 50| − 60 = 0 gives |x − 50| = 6. So x = 44 and x = 56, both 6 steps away from 50.
#example Example 6: It does not cross
f(x) = 3|x − 5| + 80 opens up from the height 80. So it never comes down to the x-axis.
#example Example 7: Find the vertex from other points
The graph of f(x) = a|x − h| + k crosses the x-axis at 10 and 30, and it goes through (34, 48). What is the height of the vertex?
1. The vertex is in the middle of 10 and 30: h = 20.
2. From (30, 0) to (34, 48), there are 4 steps, and y changes by 48. So a = 12.
3. From the vertex to 30, there are 10 steps: 12 × 10 + k = 0.
4. So k = −120. The vertex is (20, −120).
#watch Watch out
a is the change for **one** step. If you have more steps, divide.
#check Check yourself
Put the vertex and one more point into your rule.
#sum Remember
- Vertex (h, k), then a for each step to the side.
- The V is the same on both sides of its vertex.`,
}, {
  gsa: { "Example 1: The simplest V": vee(0, 0, [-3, 3], [3, 3]), "Example 2: A number after the bars": vee(0, -2, [-5, 3], [5, 3]) },
  tba: { "Example 7: The corner is not in the table": tab(["−1", "9", "11"], ["70", "70", "?"], ["x", "f(x)"]) },
  drg: { "Example 2: Two ends": vee(0, -1, [-3, 2], [2, 1], true) },
  rcl: { "M: Example 1: One piece": pg([{ p: [[0, 100], [4, 300]], n: "" }, { p: [[4, 300], [6, 300]], n: "" }, { p: [[6, 300], [10, 100]], n: "" }], 2, 50, { xl: "hours", yl: "liters" }), "US: Example 1: One piece": pg([{ p: [[0, 20], [4, 60]], n: "" }, { p: [[4, 60], [6, 60]], n: "" }, { p: [[6, 60], [10, 20]], n: "" }], 2, 10, { xl: "hours", yl: "gallons" }) },
  gpw: { "Example 1: Two pieces": pieces([[[-4, -3], [1, 2]], [[1, -1], [5, -1]]], [[1, -1]], [[1, 2]]) },
  epw: { "Example 3: Read a graph": pieces([[[-3, -3], [1, -1]], [[1, 2], [5, 2]]], [[1, 2]], [[1, -1]]) },
  stf: { "Example 3: Read the steps": pieces([-2, -1, 0, 1, 2].map((k) => [[k, k], [k + 1, k]]), [-2, -1, 0, 1, 2].map((k) => [k, k]), [-2, -1, 0, 1, 2].map((k) => [k + 1, k])) },
  gaf: { "Example 1: Draw a V": vee(1, -2, [-1.5, 3], [3.5, 3]), "Example 2: A fraction": vee(0, 2, [-5, -0.5], [5, -0.5]) },
});
