// Algebra 1 Topic 3: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { arrows, pg, pieces, q4, scat, tab } from "./pics";

export const INTRO3 = intros({
  rel: `
# What goes in, what comes out
A **relation** is a set of pairs (x, y).
- The **domain** is the set of all x-values.
- The **range** is the set of all y-values.
Write each number only once, from the least to the greatest.
#example Example 1: A list of pairs
(30, 51), (−20, 64), (30, −17). The x-values are 30, −20 and 30 again, so the domain is {−20, 30}. The range is {−17, 51, 64}.
#example Example 2: Points in a graph
Look from left to right for the domain: the points have the x-values −4, −1, 2 and 4. Look from bottom to top for the range: the y-values are −2, 1 and 3. Two points have the height 1, but you write 1 only once.
#example Example 3: A graph without an end
The graph of y = |x| goes on to the left and to the right. So its domain is all real numbers. Its lowest point is (0, 0), and it goes up without end. So its range is y ≥ 0.
#example Example 4: Put the domain into a rule
f(x) = 20x − 7, and the domain is {−3, 0, 4}. Put in each number: −60 − 7 = −67, then −7, then 80 − 7 = 73. The range is {−67, −7, 73}.
#example Example 5: All numbers between two ends
y = 11x + 30 for −2 ≤ x ≤ 5. At the ends, y is −22 + 30 = 8 and 55 + 30 = 85. The range is 8 ≤ y ≤ 85.
#example Example 6: A negative factor
y = −11x + 30 for −2 ≤ x ≤ 5. Now the least x gives the greatest y: 22 + 30 = 52. The greatest x gives the least y: −55 + 30 = −25. The range is −25 ≤ y ≤ 52. The order is turned around.
#example Example 7: Back from the range
The domain of y = −10x + b is −3 ≤ x ≤ 4, and its range is −25 ≤ y ≤ 45. What is b?
1. The factor −10 is negative. So the least y, −25, belongs to the greatest x, 4.
2. Put them in: −25 = −40 + b, so b = 15.
3. Check the other end: −10 × (−3) + 15 = 30 + 15 = 45. It fits.
#watch Watch out
The edge of a picture is not the end of the graph. If a line goes on, its domain does, too.
#check Check yourself
The domain has only inputs, and the range has only outputs. Did you mix them up?
#sum Remember
- Domain: all x. Range: all y.
- With a negative factor, the greatest x gives the least y.`,
  dwp: `
# Which numbers make sense?
In a story, not every number fits.
- The **domain** has all inputs that make sense. A time does not go below 0, and the story ends when something is empty, full or over.
- The **range** has all outputs that the function reaches in this time.
#example Example 1: Until it is empty
A tank holds {910 liters|260 gallons}, and {70 liters|20 gallons} flow out every minute. {910 ÷ 70 = 13|260 ÷ 20 = 13}, so it is empty after 13 minutes. The domain is 0 ≤ t ≤ 13. The range is {0 ≤ V(t) ≤ 910|0 ≤ V(t) ≤ 260}.
#example Example 2: Count or measure?
A hall has 95 seats, and a ticket costs $7. The input is a number of tickets, so only the **whole numbers** from 0 to 95 make sense. For a time or an amount of water, all numbers between the ends make sense.
#example Example 3: A start that is not 0
A hiker starts at {410 m|1,350 ft} and climbs {9 m|25 ft} a minute for 20 minutes. The climb is {9 × 20 = 180 m|25 × 20 = 500 ft}. The range is {410 ≤ A(t) ≤ 590|1,350 ≤ A(t) ≤ 1,850}.
#example Example 4: Only a part of the time
C(h) = 21h + 6 is the cost of a bike for h hours. You can rent it for 2 to 5 hours. The costs at the ends are 42 + 6 = 48 and 105 + 6 = 111 dollars. So 48 ≤ C(h) ≤ 111.
#example Example 5: The values get less
{h(t) = 640 − 8t|h(t) = 1,900 − 20t} is the height of a hot-air balloon in {meters|feet} after t seconds, for 10 ≤ t ≤ 30. For t = 10 it is {560|1,700}, and for t = 30 it is {400|1,300}. The range is {400 ≤ h(t) ≤ 560|1,300 ≤ h(t) ≤ 1,700}.
#example Example 6: Read the domain from a graph
A graph shows the amount of fuel in a car. It starts at (0, {48|13}) and ends at (6, 0). The story goes from 0 to 6 hours, so the domain is 0 ≤ t ≤ 6. The range goes from 0 to {48 liters|13 gallons}.
#example Example 7: Back from the range to the domain
{h(t) = 640 − 8t|h(t) = 1,900 − 20t} is the height of the balloon. In one part of the story, the range is {320 ≤ h(t) ≤ 480|900 ≤ h(t) ≤ 1,500}. Which domain belongs to it?
1. Put in the greatest height: {480 = 640 − 8t, so 8t = 160|1,500 = 1,900 − 20t, so 20t = 400} and t = 20.
2. Put in the least height: {320 = 640 − 8t, so 8t = 320 and t = 40|900 = 1,900 − 20t, so 20t = 1,000 and t = 50}.
3. The balloon sinks, so the greatest height comes first. The domain is {20 ≤ t ≤ 40|20 ≤ t ≤ 50}.
#watch Watch out
If the values get less, the first input gives the **greatest** output.
#check Check yourself
Put both ends of the domain into the rule. You must get both ends of the range.
#sum Remember
- Domain: inputs that make sense. Range: outputs that are reached.
- Things that you count: whole numbers only.`,
  idf: `
# One y for each x
In a **function**, each x has exactly one y. So look for an x that comes twice with different y-values: then it is not a function.
Two x-values may share one y. That is still a function. If this does not happen either, the function is **one-to-one**: each y belongs to only one x.
#example Example 1: A list of pairs
(40, 7), (50, 7), (60, 9). Each x comes only once, so it is a function. But y = 7 comes twice, so it is not one-to-one.
#example Example 2: An x that comes twice
(40, 7), (50, 8), (40, 9). Here x = 40 has two y-values, 7 and 9. This is not a function.
#example Example 3: An equation
Is y a function of x in y = |x − 30|? Put in any x: you get exactly one y. So it is a function. Two x-values, such as 29 and 31, have the same y = 1. That is allowed.
#example Example 4: An equation with y²
x = y² + 60. Choose x = 160: then y² = 100, so y = 10 or y = −10. One x has two y-values. So y is not a function of x.
#example Example 5: Arrows
In an arrow diagram of a function, exactly one arrow starts at each number on the left. In a one-to-one function, no two arrows end at the same number on the right, either.
#example Example 6: Add one pair
(21, 34), (43, 55), (65, 76) is one-to-one. Which pair can you add so that it stays one-to-one? (87, 34) has an old y, and (21, 98) has an old x. (87, 98) has a new x and a new y, so this one is right.
#example Example 7: A letter in two pairs
(20k + 3, 51), (10k + 53, 62) and (18, 73) are the pairs of a relation. For which integer k is it not a function?
1. All three y-values are different. So it is not a function if one x comes twice.
2. Set the first two x-values equal: 20k + 3 = 10k + 53. So 10k = 50 and k = 5.
3. Then x = 103 has the two y-values 51 and 62.
4. Test the third pair: 20k + 3 = 18 gives k = 3/4, and that is not an integer. 10k + 53 = 18 does not give an integer, either.
#watch Watch out
An equal **y** is no problem. Only an equal **x** with two different y-values is one.
#check Check yourself
Put your finger on each x. Can you say its y without a choice?
#sum Remember
- Function: one y for each x.
- One-to-one: also only one x for each y.`,
  cvt: `
# One relation, four pictures
A relation can be a list of points, a table, a graph or an arrow diagram. All four show the same pairs:
- In a list and in a table, x comes first.
- In a graph, go x across and y up or down.
- In an arrow diagram, each arrow is one pair. It starts at x and ends at y.
#example Example 1: From arrows to pairs
The arrows go from −30 to 5, from 10 to 8 and from 20 to 5. So the pairs are (−30, 5), (10, 8) and (20, 5).
#example Example 2: From a graph to pairs
Read each point across first, and then up or down. The points are (−4, 2), (0, −1) and (3, 1).
#example Example 3: From a table to pairs
Each column of the table is one pair. The first column is (−11, 40), then come (0, 25) and (11, 10).
#example Example 4: Use a rule
x can be −20, 0 or 30, and y = 50 − |x|. For −20, y = 50 − 20 = 30. For 0, y = 50. For 30, y = 20. The list is (−20, 30), (0, 50), (30, 20).
#example Example 5: Find the wrong pair
Somebody writes the arrows of Example 1 as (−30, 5), (10, 5), (20, 5). Check each pair. The arrow from 10 ends at 8, so (10, 5) is wrong.
#example Example 6: Is it a function?
Two arrows that **end** at the same number are allowed, as in Example 1. Two arrows that **start** at the same number are not allowed. In a graph, that means two points above each other.
#example Example 7: How many functions?
In this diagram, 2 arrows start at 15 and 2 arrows start at 25. Take arrows away, until exactly one arrow starts at each number on the left. How many different functions can you get?
1. At 15 you have 2 choices: the arrow to 1 or the arrow to 2.
2. At 25 you also have 2 choices: 2 or 3.
3. Each choice at 15 goes together with each choice at 25. So there are 2 × 2 functions, and that is 4.
4. Write them down: 15 to 1 and 25 to 2, 15 to 1 and 25 to 3, 15 to 2 and 25 to 2, 15 to 2 and 25 to 3.
#watch Watch out
In the pair (4, −1) the first number goes across. (4, −1) and (−1, 4) are two different points.
#check Check yourself
Count: the list, the table, the graph and the diagram must all have the same number of pairs.
#sum Remember
- One pair is one column, one dot or one arrow.
- x always comes first.`,
  vlt: `
# The vertical line test
All points on a vertical line have the same x. So move a vertical line over the graph from left to right:
- If it meets the graph **more than once** somewhere, one x has two y-values. The graph is not a function.
- If it never meets the graph more than once, the graph is a function.
#example Example 1: A rising line
Every vertical line meets a rising line exactly once. So the graph is a function.
#example Example 2: A circle
A vertical line through the middle of a circle meets it twice, above and below. So a circle is not a function. But its upper half alone is a function.
#example Example 3: Two points above each other
Look at the points (−3, 2) and (−3, −1). They have the same x, so they lie on one vertical line. A graph with both points is not a function.
#example Example 4: Closed and open ends
This graph has two pieces that end at x = 1. The **closed** dot at (1, 2) belongs to the graph. The **open** circle at (1, −1) does not. So x = 1 has only one y-value, 2, and the graph is a function.
#example Example 5: Two closed ends
If the end at (1, −1) were closed, too, x = 1 would have two y-values, 2 and −1. Then the graph would not be a function.
#example Example 6: A horizontal line
A horizontal line may meet the graph as often as it likes. In y = x², the height 1 is reached at x = −1 and at x = 1. It is still a function. It is only not one-to-one.
#example Example 7: Two pieces that must meet
A graph has two pieces: y = 10x + 7 for x ≤ 3, and y = −20x + c for x ≥ 3. For which c is the whole graph a function?
1. x = 3 belongs to both pieces. So both must have the same y there.
2. The first piece has y = 30 + 7 = 37 at x = 3.
3. The second piece has −60 + c. So −60 + c = 37, and c = 97.
4. For every other c, x = 3 would have two y-values.
#watch Watch out
Look at the signs ≤ and <. With x ≤ 3 and x > 3, only one piece has a point at x = 3, and every c is fine.
#check Check yourself
Put a pencil upright on the graph and move it to the right. Does it ever touch two points?
#sum Remember
- Vertical line twice: not a function.
- An open circle does not belong to the graph.`,
  sit: `
# Function notation
**f(x)** is the output of the function f for the input x. Read it "f of x". For a linear function, f(x) = mx + b.
From a table to the rule:
1. Find the slope m: divide the change of f(x) by the change of x.
2. Find b = f(0). If the table has no column for 0, put one column into the rule and solve for b.
#example Example 1: The table has x = 0
f(0) = 13 and f(2) = 53. So b = 13. The slope is (53 − 13)/2 = 20. The rule is f(x) = 20x + 13.
#example Example 2: The table has no x = 0
f(10) = 90 and f(30) = 170. The slope is 80/20 = 4. Put in the first column: 90 = 40 + b, so b = 50. The rule is f(x) = 4x + 50.
#example Example 3: The outputs get less
g(5) = 70 and g(9) = 14. The change is 14 − 70 = −56 in 4 steps, so the slope is −14. Then 70 = −70 + b, so b = 140. The rule is g(x) = −14x + 140.
#example Example 4: The slope is a fraction
h(20) = 11 and h(50) = 31. The slope is 20/30 = 2/3. Then 11 = 40/3 + b, so b = 33/3 − 40/3 = −7/3. The rule is h(x) = 2/3 x − 7/3.
#example Example 5: The rows are switched
Read the names of the rows first. If f(x) stands above and x below, the change of the **first** row goes on top. For f(x): 30, 90 and x: 10, 40, the slope is 60/30 = 2, not 1/2.
#example Example 6: A story
A ride of 10 minutes costs $14, and a ride of 30 minutes costs $26. The slope is 12/20 = 0.6. So each minute costs $0.60. Go back 10 minutes: 14 − 6 = 8. The rule is C(n) = 0.6n + 8.
#example Example 7: A second function
In a table, f(1) = 24, f(3) = 48 and f(4) = 60. The linear function g has the same y-intercept, and its slope is 5 times the slope of f. What is g(−2)?
1. The slope of f is 24/2 = 12.
2. Go back from x = 1 to 0: the y-intercept is 24 − 12 = 12.
3. The slope of g is 5 × 12 = 60, and its y-intercept is 12, too.
4. g(−2) = 60 × (−2) + 12 = −120 + 12 = −108.
#watch Watch out
The first output in the table is the y-intercept only if it belongs to x = 0.
#check Check yourself
Test your rule with the last column of the table.
#sum Remember
- f(x) is a number: the output for x.
- Two functions with the same slope have parallel graphs.`,
  fgv: `
# Read f(x) from a graph
- **f(3)** is the height of the graph at x = 3. Go to 3 on the x-axis, then up or down to the graph, and read y.
- For **f(x) = 3**, go the other way. Start at 3 on the y-axis, go across to the graph, and read x.
#example Example 1: Find f(4)
The line of f goes through (4, 2). So f(4) = 2. And it crosses the y-axis at −2, so f(0) = −2.
#example Example 2: Solve f(x) = −1
Use the same graph. Start at −1 on the y-axis and go across to the line. It is there at x = 1. So the solution is x = 1.
#example Example 3: Add two values
Use the same graph. f(−2) = −4 and f(4) = 2. So f(−2) + f(4) = −4 + 2 = −2. Read both heights first, and then calculate.
#example Example 4: Two graphs
In the second picture, f(3) = 3 and g(3) = −2. The letter tells you which graph to use. So f(3) − g(3) = 3 − (−2) = 5.
#example Example 5: A value of a value
Find f(f(4)) in the graph of Example 1. First, f(4) = 2. Then use this 2 as the next x: f(2) = 0. So f(f(4)) = 0.
#example Example 6: Where are two functions equal?
f(x) = g(x) means that both graphs have the same height. That happens where they cross. Read the x of this point.
#example Example 7: A function made from f
Use the graph of Example 1, and g(x) = 50f(x) + 30. For which x is g(x) = 130?
1. Solve for f(x) first: 50f(x) + 30 = 130, so 50f(x) = 100 and f(x) = 2.
2. Now use the graph: the height 2 is at x = 4.
3. So g(4) = 130. Check: 50 × 2 + 30 = 130.
#watch Watch out
f(3) and f(x) = 3 are two different questions. In the first one, 3 is the input. In the second one, 3 is the output.
#check Check yourself
Say it as a point: f(4) = 2 means that (4, 2) is on the graph.
#sum Remember
- The number in the parentheses goes across.
- The value of f goes up or down.`,
  ewg: `
# What does a point say?
In the graph of a story, each point has two numbers. The first one is the input, such as a time. The second one is the output, such as a price.
Look at the axes first: one space can stand for 2, 20 or 100.
#example Example 1: Read a value
This graph shows the cost C(h) of a boat for h hours. Go to 4 on the h-axis, up to the line, and across: C(4) = 90. So 4 hours cost $90.
#example Example 2: Read the input
When does the boat cost $60? Go across from 60 to the line, and down: h = 2. So C(2) = 60.
#example Example 3: The start
The line starts at (0, 30). So you pay $30 before the first hour.
#example Example 4: The change for each one
From hour 0 to hour 4, the cost grows from 30 to 90 dollars. That is 60 dollars in 4 hours, so 60 ÷ 4 = 15. Each hour costs $15.
#example Example 5: The change between two inputs
How much more do 6 hours cost than 2 hours? Read both heights: 120 and 60. The difference is 120 − 60 = 60 dollars.
#example Example 6: Past the end of the picture
What do 20 hours cost? The picture ends before that, so use the rule: start plus change. C(20) = 15 × 20 + 30 = 330. That is $330.
#example Example 7: Compare with another shop
Another shop takes $18 for each hour and nothing at the start. For how many hours do both shops cost the same?
1. The first shop starts at $30, and each hour costs $15.
2. In the other shop, each hour costs 18 − 15 = 3 dollars more.
3. After h hours, this difference has eaten up the start of 30 dollars: 3h = 30, so h = 10.
4. Check: 15 × 10 + 30 = 180 and 18 × 10 = 180.
#watch Watch out
Do not count spaces without looking at the numbers of the axis. One space up is often not 1.
#check Check yourself
Say your answer as a sentence with both units: "After 4 hours, it costs 90 dollars."
#sum Remember
- Input across, output up.
- Past the picture: start + change × input.`,
  ilt: `
# The same rate everywhere
A function is **linear** if its rate of change is always the same. To test a table, divide the change of f(x) by the change of x, for each step.
#example Example 1: Equal steps
x: 10, 20, 30, 40 and f(x): 7, 12, 17, 22. Each x-step is 10, and each change of f(x) is 5. The rate is always 5/10 = 1/2. So f is linear.
#example Example 2: Steps of different sizes
x: 0, 2, 7 and f(x): 4, 30, 95. The changes are 26 for 2 and 65 for 5. 26 ÷ 2 = 13 and 65 ÷ 5 = 13. The rate is the same, so f is linear.
#example Example 3: Not linear
x: 0, 1, 2, 3 and f(x): 0, 1, 4, 9. The changes are 1, 3 and 5, but the x-steps are equal. So f is not linear. These are the square numbers.
#example Example 4: Equal changes can be a trap
x: 1, 2, 4, 8 and f(x): 10, 20, 30, 40. f(x) always grows by 10, but the x-steps are 1, 2 and 4. The rates are 10, 5 and 2.5. So f is **not** linear.
#example Example 5: A missing value
f is linear, f(10) = 25, f(14) = 73 and f(20) = k. The slope is 48/4 = 12. From 14 to 20 it is 6 steps, so f(x) grows by 72. So k = 145.
#example Example 6: One wrong pair
(1, 11), (2, 22), (3, 34), (4, 44). Three of the pairs fit the slope 11. For x = 3, f(x) should be 33. So (3, 34) is the wrong pair.
#example Example 7: A letter in two columns
f is linear, and the table has x: k, k + 10, 45 and f(x): 20, 80, 140. What is k?
1. From the first to the second column, x grows by (k + 10) − k = 10, for every k. f(x) grows by 60, so the slope is 6.
2. From the second to the third column, f(x) grows by 60 again. So x grows by 60 ÷ 6 = 10.
3. k + 10 + 10 = 45, so k = 25.
#watch Watch out
Do not look only at the row of f(x). Equal changes there mean a line only if the x-steps are equal, too.
#check Check yourself
Calculate the rate for the whole table, from the first to the last column. It must be the same number.
#sum Remember
- Linear: change of f(x) ÷ change of x is always the same.
- This number is the slope.`,
  cft: `
# Put in, or work back
The rule tells how to get f(x) from x.
- If **f(x)** is missing, put x into the rule.
- If **x** is missing, set the rule equal to the output and solve for x.
#example Example 1: f(x) is missing
f(x) = 30x − 11. For x = −4: 30 × (−4) − 11 = −120 − 11 = −131.
#example Example 2: Parentheses first
f(x) = 20(x − 5) + 9. For x = 12, the parentheses are 12 − 5 = 7. So f(12) = 140 + 9 = 149.
#example Example 3: x is missing
f(x) = 15x + 40, and the output is 190. So 15x + 40 = 190, then 15x = 150 and x = 10.
#example Example 4: A fraction
f(x) = 2/5 x + 31. For x = 45: 2/5 × 45 = 18, and 18 + 31 = 49. Divide by 5 first, and then multiply by 2.
#example Example 5: A function of f(x)
g(x) = 2f(x) + 1. The table has the rows x, f(x) and g(x). The input of g is the value f(x), not x. If f(x) = 35, then g(x) = 70 + 1 = 71.
#example Example 6: The rule has an unknown number
f(x) = mx + 25, and the table has f(6) = 103. So 6m + 25 = 103, then 6m = 78 and m = 13. Now you can fill in every other column: f(10) = 130 + 25 = 155.
#example Example 7: Two unknown numbers
In every column of this table, g(x) = a × f(x) + b, with the same a and b. Which number is missing?
1. From the first to the second column, f(x) grows by 6 and g(x) by 60. So a = 60 ÷ 6 = 10.
2. Put in the first column: 10 × 15 + b = 133. So b = 133 − 150 = −17.
3. Test the second column: 10 × 21 − 17 = 193. It fits.
4. The last column: 10 × 50 − 17 = 483.
#watch Watch out
In 20(x − 5) + 9, do not multiply only the x. The parentheses come first.
#check Check yourself
Put the x that you found into the rule. You must get the output of the table.
#sum Remember
- Forward: parentheses, then multiply, then add.
- Back: undo it in the opposite order.`,
  iel: `
# Say it in words
In C(8) = 120, the **8 is the input** and **120 is the output**. Look at what each letter means, and make a sentence. If C(n) is the cost in dollars of n shirts, then C(8) = 120 means: 8 shirts cost 120 dollars.
#example Example 1: From the equation to words
P(t) is the number of people in a stadium t minutes after it opens. P(25) = 610 means: after 25 minutes, 610 people are there.
#example Example 2: From words to the equation
"After 40 minutes, there are 975 people." The input is 40 and the output is 975: P(40) = 975.
#example Example 3: A difference
P(40) − P(25) = 975 − 610 = 365 means: from minute 25 to minute 40, 365 people come in. It is a change, not a number of people in the stadium.
#example Example 4: Inside or outside?
C(n + 1) is the cost of one more shirt. C(n) + 1 is one **dollar** more. In the same way, C(3n) is the cost of 3 times as many shirts, and 3C(n) is 3 times the cost.
#example Example 5: The change for each one
P(t + 1) = P(t) + 24 for every t. This says: each minute, 24 more people come in. It does not say how many people were there at the start.
#example Example 6: Two functions
C(n) is the cost and R(n) is the income for n shirts. R(70) − C(70) = 350 means: with 70 shirts, the profit is $350. R(70) = C(70) would mean: there is no profit and no loss.
#example Example 7: Several steps at once
L(d) is the number of lamps in a factory after d days. L(4) = 1,700, and for every d, L(d + 3) = L(d) + 90. What is L(19)?
1. In words: every 3 days, there are 90 lamps more.
2. From day 4 to day 19 it is 15 days. That is 15 ÷ 3 = 5 steps.
3. The number grows by 5 × 90 = 450.
4. L(19) = 1,700 + 450 = 2,150.
#watch Watch out
C(8) is not "C times 8". The parentheses after the name of a function hold its input.
#check Check yourself
Put the units into your sentence. Input and output have different units.
#sum Remember
- f(input) = output.
- A change inside the parentheses changes the input, and a change outside changes the output.`,
  tlf: `
# Outside or inside?
You can change a function in two places:
- **Outside** of f(x), you change the output. f(x) + 5 moves the graph 5 up, and f(x) − 5 moves it 5 down.
- **Inside** the parentheses, you change the input. f(x − 5) moves the graph 5 to the **right**, and f(x + 5) moves it 5 to the **left**.
#example Example 1: Move up
f(x) = 20x + 30. Then g(x) = f(x) + 45 is 20x + 75. The graph moves 45 up. The slope stays 20.
#example Example 2: Move right
g(x) = f(x − 4) with the same f. Put x − 4 in place of x: 20(x − 4) + 30 = 20x − 80 + 30 = 20x − 50. The graph moves 4 to the right.
#example Example 3: Why right and not left?
g(x) = f(x − 4). At x = 4, g has the value f(0). So everything that f does at 0, g does at 4, and that is 4 further to the right.
#example Example 4: Multiply outside
g(x) = 3f(x) = 3(20x + 30) = 60x + 90. Both the slope and the y-intercept are multiplied by 3.
#example Example 5: Multiply inside
g(x) = f(3x) = 20 × 3x + 30 = 60x + 30. Only the slope is multiplied. The y-intercept stays, because 3 × 0 is still 0.
#example Example 6: Compare two graphs
Both lines have the same slope, and g is 3 above f at every x. So g(x) = f(x) + 3.
#example Example 7: Find the move
The graph of f(x) = 15x + 20 is moved 10 up and k to the right. Now it is the graph of g(x) = 15x − 45. What is k?
1. The move up gives 15x + 30.
2. The move to the right puts x − k in place of x: 15(x − k) + 30 = 15x − 15k + 30.
3. Compare the numbers without x: −15k + 30 = −45. So −15k = −75, and k = 5.
4. Check: 15(x − 5) + 30 = 15x − 75 + 30 = 15x − 45.
#watch Watch out
Inside the parentheses, the direction is the opposite of the sign: x − 5 moves to the right.
#check Check yourself
Take one point of f, move it, and test if it is on the graph of g.
#sum Remember
- Outside: up, down, or a stretch of everything.
- Inside: left or right, against the sign.`,
  afm: `
# The formula for place n
In an **arithmetic sequence**, you always add the same number d from one term to the next. d is the **difference**. The term at place n is called aₙ, so a₁ is the first term.
From the first term to place n there are n − 1 steps:
aₙ = a₁ + d(n − 1)
#example Example 1: Find the formula
70, 90, 110, … The difference is 20. So aₙ = 70 + 20(n − 1) = 70 + 20n − 20. That is aₙ = 20n + 50.
#example Example 2: A quick way
The difference stands in front of n. The other number is **one step before** the first term. For 70, 90, 110, … it is 70 − 20 = 50. So aₙ = 20n + 50 again.
#example Example 3: The terms get less
200, 170, 140, … The difference is −30. One step before the first term is 200 + 30 = 230. So aₙ = −30n + 230. Test n = 1: −30 + 230 = 200.
#example Example 4: Fractions
1/10, 4/10, 7/10, … The difference is 3/10. One step before is 1/10 − 3/10 = −2/10. So aₙ = 3/10 n − 1/5.
#example Example 5: Two terms
a₄ = 65 and a₁₀ = 155. From place 4 to place 10 there are 6 steps, and 90 ÷ 6 = 15. So d = 15. Go back 4 steps from a₄: 65 − 60 = 5. So aₙ = 15n + 5.
#example Example 6: A story
On day 1 a shop sells 31 books, and each day 20 more. One step before is 31 − 20 = 11. So aₙ = 20n + 11 books on day n. On day 6 it is 120 + 11 = 131.
#example Example 7: The sum of two terms
The difference of an arithmetic sequence is 11, and a₃ + a₆ = 117. What is the formula?
1. Write both with a₁: a₃ = a₁ + 2 × 11 = a₁ + 22, and a₆ = a₁ + 5 × 11 = a₁ + 55.
2. Together: 2a₁ + 77 = 117. So 2a₁ = 40, and a₁ = 20.
3. One step before is 20 − 11 = 9. So aₙ = 11n + 9.
4. Check: a₃ = 42 and a₆ = 75, and 42 + 75 = 117.
#watch Watch out
The number without n is **not** the first term. Put in n = 1 to see it.
#check Check yourself
Test your formula with n = 1 and n = 2.
#sum Remember
- d stands in front of n.
- The other number is a₁ − d.`,
  arf: `
# From one term to the next
A **recursive formula** tells two things:
- the first term, a₁
- how you get each term from the one before it
aₙ₋₁ is the term just before aₙ. For an arithmetic sequence, the formula is always aₙ = aₙ₋₁ + d.
#example Example 1: Write the formula
70, 90, 110, … The first term is 70, and each term is 20 more than the one before. So a₁ = 70, aₙ = aₙ₋₁ + 20.
#example Example 2: The terms get less
150, 125, 100, … Each term is 25 less. So a₁ = 150, aₙ = aₙ₋₁ − 25.
#example Example 3: Use the formula
a₁ = 31, aₙ = aₙ₋₁ + 40. Go step by step: a₂ = 31 + 40 = 71, a₃ = 71 + 40 = 111 and a₄ = 111 + 40 = 151. You need every term before the one you want.
#example Example 4: Why is the first term needed?
70, 90, 110, … and 75, 95, 115, … have the same step, + 20. Only the first term tells them apart. Without it, the formula is not complete.
#example Example 5: From two terms
The 3rd term is 64 and the 7th term is 124. The change is 60 in 4 steps, so d = 15. Go back 2 steps from the 3rd term: 64 − 30 = 34. So a₁ = 34, aₙ = aₙ₋₁ + 15.
#example Example 6: A table with gaps
In the table, n is 2, 5 and 8, and aₙ is 11, 47 and 83. n grows by 3 each time, and the term by 36. So d = 36 ÷ 3 = 12. Go back one step from a₂: a₁ = 11 − 12 = −1.
#example Example 7: The same letter in both parts
a₁ = 5k − 7, aₙ = aₙ₋₁ + k, and a₁₁ = 158. What is k?
1. From the 1st to the 11th term there are 10 steps of k.
2. So a₁₁ = 5k − 7 + 10k = 15k − 7.
3. 15k − 7 = 158 gives 15k = 165, so k = 11.
4. Check: a₁ = 55 − 7 = 48, and 48 + 10 × 11 = 158.
#watch Watch out
From the 1st to the 10th term there are 9 steps, not 10.
#check Check yourself
Write down the first three terms with your formula. Are they the ones of the sequence?
#sum Remember
- A recursive formula needs a start and a step.
- It goes from term to term.`,
  cer: `
# Two formulas, one sequence
- An **explicit** formula gives aₙ directly from n: aₙ = dn + c.
- A **recursive** formula gives the first term and the step: a₁ = …, aₙ = aₙ₋₁ + d.
The difference d is in both of them.
#example Example 1: From explicit to recursive
aₙ = 30n + 50. The difference is 30. For the first term, put in n = 1: 30 + 50 = 80. So a₁ = 80, aₙ = aₙ₋₁ + 30.
#example Example 2: From recursive to explicit
a₁ = 45, aₙ = aₙ₋₁ + 20. The difference 20 stands in front of n. One step before the first term is 45 − 20 = 25. So aₙ = 20n + 25.
#example Example 3: Negative steps
a₁ = 61, aₙ = aₙ₋₁ − 30. One step before the first term is 61 + 30 = 91. So aₙ = −30n + 91. Test n = 1: −30 + 91 = 61.
#example Example 4: Multiply out
aₙ = 100 − 15(n − 1). Multiply: −15 × n and −15 × (−1) = 15. So aₙ = 100 − 15n + 15 = −15n + 115.
#example Example 5: As a function
f(1) = 72 and f(n) = f(n − 1) + 35. It is the same as a recursive formula with other letters. So f(n) = 35n + 37.
#example Example 6: A term far away
a₁ = 45, aₙ = aₙ₋₁ + 20. What is a₂₀₀? With the recursive formula, you would need 199 steps. The explicit formula is faster: 20 × 200 + 25 = 4,025.
#example Example 7: Two sequences
One sequence is aₙ = 20n + 11. Another one is b₁ = 131, bₙ = bₙ₋₁ + 10. For which n do both have the same term?
1. Write the second one as an explicit formula: one step before 131 is 121, so bₙ = 10n + 121.
2. Set them equal: 20n + 11 = 10n + 121.
3. So 10n = 110, and n = 11.
4. Check: 220 + 11 = 231 and 110 + 121 = 231.
#watch Watch out
In the explicit formula, the number without n is not a₁. It is one step before a₁.
#check Check yourself
Write the first three terms with both formulas. They must be the same.
#sum Remember
- To get a₁: put in n = 1.
- To get the number without n: a₁ − d.`,
  ars: `
# Equal steps
A sequence is **arithmetic** if the difference from each term to the next is always the same. The term at place n is n − 1 steps after the first one.
#example Example 1: Is it arithmetic?
15, 45, 75, 105: the differences are 30, 30 and 30. Yes. And 15, 30, 60, 120: the differences are 15, 30 and 60. No, here each term is doubled.
#example Example 2: A term far away
20, 50, 80, … What is the 61st term? There are 60 steps of 30 after the first term: 20 + 60 × 30 = 20 + 1,800 = 1,820.
#example Example 3: The place of a number
Which term of 20, 50, 80, … is 920? Subtract the first term: 920 − 20 = 900. Divide by the difference: 900 ÷ 30 = 30 steps. So it is term number 31.
#example Example 4: Is the number in the sequence?
Is 500 a term of 20, 50, 80, …? 500 − 20 = 480, and 480 ÷ 30 = 16. That is a whole number of steps, so yes. For 510 it would be 490 ÷ 30, and that is not a whole number.
#example Example 5: How many terms?
20, 50, 80, …, 620. How many terms are there? 600 ÷ 30 = 20 steps, so 21 terms. There is always one more term than steps.
#example Example 6: A letter in the terms
x + 10, 3x and 4x + 15 are an arithmetic sequence. The differences must be equal: 3x − (x + 10) = (4x + 15) − 3x. So 2x − 10 = x + 15 and x = 25. The terms are 35, 75 and 115.
#example Example 7: Terms between two numbers
How many terms of 9, 29, 49, … are between 100 and 300?
1. The difference is 20. The terms are 9 + 20k.
2. The first one above 100: 9 + 5 × 20 = 109, because 9 + 4 × 20 = 89 is too small.
3. The last one below 300: 9 + 14 × 20 = 289, because 309 is too large.
4. From 109 to 289 there are 14 − 5 = 9 steps, so there are 10 terms.
#watch Watch out
Steps and terms are not the same number. Count the fence posts, not the spaces.
#check Check yourself
Try your idea with a short sequence that you can count: 9, 29, 49 has 3 terms, but only 2 steps.
#sum Remember
- Term n = first term + (n − 1) × difference.
- Number of terms = steps + 1.`,
  isp: `
# Dots and their trend
Each dot of a **scatter plot** shows two numbers that belong together. Look at all the dots at once:
- They rise from left to right: both numbers mostly grow together.
- They fall: one number gets less when the other one grows.
- There is no direction: the numbers have no clear connection.
A **trend line** shows the direction. It predicts a y for each x.
#example Example 1: Read a dot
Each dot is a day. The dot at (6, 45) tells: on this day, there were 6 hours of sun, and 45 guests came.
#example Example 2: Name the trend
The dots in the plot rise. So more hours of sun mostly go with more guests. "Mostly" is important, because single dots can be different.
#example Example 3: Above and below the line
A dot above the line has more guests than the line predicts. A dot below it has fewer. For a dot exactly on the line, the prediction is right.
#example Example 4: How wrong is the prediction?
The line predicts 30 guests for 5 hours. The real dot is at 42. So there are 42 − 30 = 12 more guests than predicted. Measure straight up or down, never across.
#example Example 5: Use the slope
The line rises by 20 guests for each 4 hours. So 6 more hours go with 30 more guests, because 20 ÷ 4 × 6 = 30.
#example Example 6: A part of the dots
In a plot with 20 dots, 7 dots are above 50 guests. That is 7/20 = 35% of the days.
#example Example 7: A dot past the two points
The trend line goes through (4, 90) and (10, 120). The dot at x = 18 lies 11 below the line. Which y does it have?
1. The line rises by 30 for 6. So it rises by 5 for each 1.
2. From x = 10 to x = 18 it rises by 8 × 5 = 40. So the line is at 160.
3. The dot is 11 below it: 160 − 11 = 149.
#watch Watch out
A trend is not a rule for each single dot. Some dots can go against it.
#check Check yourself
Cover the line with your hand. Do the dots alone show the same direction?
#sum Remember
- A dot is a pair of numbers.
- The distance straight up or down to the line is the mistake of the prediction.`,
  wlf: `
# Two points of the line
For the equation of a **line of fit**, take two points **on the line itself**, not just any two dots.
1. The slope is the change of y divided by the change of x, in the numbers of the axes.
2. Put one point into y = mx + b and solve for b.
#example Example 1: Two points on the line
The line goes through (10, 90) and (30, 150). The slope is 60/20 = 3. Then 90 = 30 + b, so b = 60. The line is y = 3x + 60.
#example Example 2: The line falls
It goes through (20, 310) and (60, 110). The slope is −200/40 = −5. Then 310 = −100 + b, so b = 410. The line is y = −5x + 410.
#example Example 3: Axes that do not start at 0
In this plot, the left edge is x = 20, not x = 0. So the height of the line at the left edge is **not** b. Take two points: (20, 100) and (30, 120). The slope is 2, and 100 = 40 + b. So b = 60.
#example Example 4: Use the line to predict
With y = 3x + 60, what belongs to x = 50? y = 150 + 60 = 210. The real value can be a bit more or a bit less.
#example Example 5: Which line fits a table?
x: 1, 5, 9 and y: 21, 58, 101. Test y = 10x + 10: it gives 20, 60 and 100. All of them are close to the real values. So it is a good line of fit.
#example Example 6: A new start
y = −11x + 700 describes the birds in a forest, with x = 0 for the first year. Now x = 0 should be 10 years later. The slope stays −11. The new b is the old value for x = 10: −110 + 700 = 590. So y = −11x + 590.
#example Example 7: Which x belongs to a prediction?
A line of fit goes through (5, 110) and (9, 150). For which x does it predict y = 300?
1. The slope is 40/4 = 10.
2. 110 = 50 + b, so b = 60. The line is y = 10x + 60.
3. 300 = 10x + 60, so 10x = 240 and x = 24.
#watch Watch out
One space on the axis is often not 1. Read the numbers of the axes, do not count spaces.
#check Check yourself
Put the second point into your equation. Then look if the line has about as many dots above it as below it.
#sum Remember
- Use points of the line, not dots next to it.
- b is the value at x = 0, and that is not always the left edge.`,
  csp: `
# From data to dots
Each pair of numbers becomes one dot: the first number goes across, and the second one goes up.
# Before you draw
1. What goes on which axis? The number that you want to predict goes up.
2. Where does each axis start? It does not need to start at 0.
3. What does one space stand for? All data must fit, and they should fill most of the axis.
#example Example 1: Choose the axes
From the size of a house, you want to predict its price. So the size goes across and the price goes up.
#example Example 2: Draw the dots
x: 2, 4, 6, 8 and y: 30, 20, 50, 60. Take each column as a dot: (2, 30), (4, 20), (6, 50) and (8, 60).
#example Example 3: Choose a scale
The data go from 412 to 455, and the axis has 5 spaces. Start at 410 with 10 for each space. The axis ends at 460, so all data fit. If you start at 0, all dots are far from the corner, and you see no trend.
#example Example 4: Count the spaces
The axis starts at 700, with 20 for each space. Where is 1,000? Subtract the start: 1,000 − 700 = 300. Divide: 300 ÷ 20 = 15 spaces.
#example Example 5: Hours after a start
x is the number of hours after 7 a.m. Then 11 a.m. is x = 4, and 2 p.m. is x = 7. Small numbers are easier to draw.
#example Example 6: Find a wrong dot
The list has (4, 20), but a plot has a dot at (4, 30) and none at (4, 20). So this dot is one space too high. Compare the list and the plot dot by dot.
#example Example 7: Find the scale first
The y-axis starts at 150. The dot (3, 430) is 7 spaces above the line y = 150. How many spaces above this line is the dot (5, 590)?
1. 7 spaces stand for 430 − 150 = 280. So one space stands for 280 ÷ 7 = 40.
2. The second dot is 590 − 150 = 440 above the line.
3. 440 ÷ 40 = 11 spaces.
#watch Watch out
If an axis does not start at 0, subtract its start before you count spaces.
#check Check yourself
Count the dots. There must be as many as pairs in the list.
#sum Remember
- Across: the number that explains. Up: the number you predict.
- Spaces = (value − start) ÷ size of a space.`,
  rgl: `
# How good is the line?
The **regression line** is the line that fits the data best. For each data point, the **residual** is
real y − predicted y
It is positive if the point is above the line, and negative if it is below.
#example Example 1: Find a residual
The line y = 30x + 70 predicts 30 × 4 + 70 = 190 for x = 4. The real value is 205. The residual is 205 − 190 = 15.
#example Example 2: A negative residual
For x = 10, the line predicts 370. The real value is 348. The residual is 348 − 370 = −22. The point is 22 below the line.
#example Example 3: Back to the real value
For x = 2, the residual is −15. The line predicts 60 + 70 = 130. So the real value is 130 − 15 = 115.
#example Example 4: A residual plot
A **residual plot** shows all residuals, with 0 as a line in the middle. Here the dots lie on both sides of 0, without a pattern. So a line is a good model for the data.
#example Example 5: A residual plot with a pattern
These dots follow a curve: first below 0, then above, then below again. So the data are not linear, and a curve would fit better.
#example Example 6: The sum of the squares
To compare two lines, square each residual and add. Line A has the residuals 1, −4 and 2: 1 + 16 + 4 = 21. Line B has 3, −3 and 3: 9 + 9 + 9 = 27. Line A is better, because its sum is less.
#example Example 7: A missing number in the line
The data points are (1, 53), (2, 61) and (4, 90). The regression line is y = 12x + b, and its residuals add up to 0. What is b?
1. Without b, the line gives 12, 24 and 48.
2. Subtract them from the real values: 53 − 12 = 41, 61 − 24 = 37 and 90 − 48 = 42.
3. Each residual is one of these numbers minus b. Their sum is 41 + 37 + 42 − 3b = 120 − 3b.
4. This must be 0, so b = 40. The residuals are 1, −3 and 2, and together they are 0.
#watch Watch out
It is real minus predicted, not the other way around. The order decides the sign.
#check Check yourself
Point above the line: positive. Point below the line: negative.
#sum Remember
- Residual = real y − predicted y.
- No pattern in the residual plot: a line is a good model.`,
  cac: `
# Together does not mean because
Two numbers have a **correlation** if they mostly rise together, or if one falls when the other one rises. This does not tell **why**. There are three possible reasons:
- The first thing causes the second.
- The second thing causes the first.
- A third thing is behind both.
#example Example 1: A third thing
On days with more ice cream sold, more people go swimming. Ice cream does not make people swim. Hot weather is behind both.
#example Example 2: A real cause
The longer you boil a kettle of water, the more electricity you use. Here the first thing really changes the second.
#example Example 3: The other direction
Cities with more police officers have more crimes. That does not prove that police officers cause crimes. Cities with more crimes need more officers, and large cities have more of both.
#example Example 4: What does r tell?
r = 0.9 for the number of lamps and nurses in hospitals. It says: hospitals with more lamps mostly have more nurses. It does not say that lamps bring nurses. Large hospitals have more of both.
#example Example 5: A fair test
Does a new fertilizer make plants grow? Take 80 plants. Draw lots: 40 get it, and 40 do not. Then compare the two groups. Chance made the groups, so they differ only in the fertilizer. Such a test can show a cause.
#example Example 6: An unfair test
If people choose themselves who takes a vitamin, the groups can differ in many ways. Maybe people who care about their health take it. Then you cannot tell what the vitamin does.
#example Example 7: Sort by the third thing
Houses with a piano are compared with houses without one. This is the mean number of rooms, in the same order. Small families: 4 and 4. Large families: 8 and 8. All of them together show a correlation. What do the numbers say?
1. Compare inside each group: 4 and 4 are equal, and 8 and 8 are equal.
2. So in families of the same size, the piano makes no difference.
3. Large families more often have a piano, and they have more rooms. So only the size of the family is behind the correlation.
4. If the means inside a group were different, the size of the family would not explain everything.
#watch Watch out
Be careful with reports that say "makes", "leads to" or "because" when they only have a correlation.
#check Check yourself
Ask: what else could make both numbers rise?
#sum Remember
- Correlation: how two numbers go together.
- Cause: only a fair test shows it.`,
  ccc: `
# A number for the correlation
The **correlation coefficient r** is always between −1 and 1.
- Its **sign** shows the direction: positive for rising dots, negative for falling dots.
- Its **distance from 0** shows how close the dots are to one line. r = 1 and r = −1 mean: all dots lie exactly on a line.
- r near 0 means: no linear correlation.
#example Example 1: Read r
r = −0.95: the dots fall and lie close to a line. r = 0.3: the dots rise, but they are spread widely.
#example Example 2: Which one is stronger?
Compare r = −0.95 and r = 0.8. −0.95 is farther from 0, so it is the stronger correlation. The sign gives only the direction.
#example Example 3: All dots on a line
(10, 70), (20, 50), (30, 30) lie on a falling line. So r = −1. The slope is −2, but r is not the slope. It can never be less than −1.
# How to calculate r
1. Find the mean of x and the mean of y.
2. For each point, find both **deviations**: x minus its mean, and y minus its mean.
3. Multiply the two deviations of each point, and add the products. Call this sum S.
4. Square the deviations. A is the sum of the squares for x, and B is the sum for y.
5. r = S ÷ √(A × B)
#example Example 4: The last step
S = 600, A = 400 and B = 2,500. √(400 × 2,500) = √1,000,000 = 1,000. So r = 600 ÷ 1,000 = 0.6.
#example Example 5: The deviations
The x-values are 20, 50 and 80. Their mean is 50, so the deviations are −30, 0 and 30. The squares add up to 900 + 0 + 900 = 1,800. Deviations always add up to 0.
#example Example 6: Other units
If you write all lengths in other units, r does not change. Every deviation is multiplied by the same number, above and below, and this number cancels.
#example Example 7: The whole calculation
Calculate r for (10, 32), (20, 31), (30, 34), (40, 33), (50, 35).
1. The means are 30 and 33.
2. The deviations are −20, −10, 0, 10, 20 for x, and −1, −2, 1, 0, 2 for y.
3. The products are 20, 20, 0, 0 and 40. So S = 80.
4. The squares add up to A = 400 + 100 + 0 + 100 + 400 = 1,000 and B = 1 + 4 + 1 + 0 + 4 = 10.
5. √(1,000 × 10) = √10,000 = 100, so r = 80 ÷ 100 = 0.8.
#watch Watch out
A strong correlation does not prove a cause. r describes only the dots.
#check Check yourself
Is your r between −1 and 1? Does its sign fit the direction of the dots?
#sum Remember
- Sign: direction. Distance from 0: strength.
- r = S ÷ √(A × B).`,
}, {
  rel: { "Example 2: Points in a graph": q4([], 5, 3, { pts: [[-4, 1, ""], [-1, -2, ""], [2, 1, ""], [4, 3, ""]] }) },
  cvt: { "Example 1: From arrows to pairs": arrows([-30, 10, 20], [5, 8], [[0, 0], [1, 1], [2, 0]]), "Example 2: From a graph to pairs": q4([], 5, 3, { pts: [[-4, 2, ""], [0, -1, ""], [3, 1, ""]] }), "Example 3: From a table to pairs": tab([-11, 0, 11], [40, 25, 10]), "Example 7: How many functions?": arrows([15, 25], [1, 2, 3], [[0, 0], [0, 1], [1, 1], [1, 2]]) },
  vlt: { "Example 3: Two points above each other": q4([], 5, 3, { pts: [[-3, 2, ""], [-3, -1, ""]] }), "Example 4: Closed and open ends": pieces([[[-4, 2], [1, 2]], [[1, -1], [4, -1]]], [[1, 2]], [[1, -1]]) },
  fgv: { "Example 1: Find f(4)": q4([{ p: [[0, -2], [4, 2]], n: "f" }]), "Example 4: Two graphs": q4([{ p: [[0, 0], [3, 3]], n: "f" }, { p: [[0, 1], [3, -2]], n: "g" }]) },
  ewg: { "Example 1: Read a value": pg([{ p: [[0, 30], [6, 120]] }], 1, 30, { xl: "hours", yl: "dollars" }) },
  cft: { "Example 7: Two unknown numbers": tab([15, 21, 50], [133, 193, "?"], ["f(x)", "g(x)"]) },
  tlf: { "Example 6: Compare two graphs": q4([{ p: [[-2, -3], [2, -1]], n: "f" }, { p: [[-2, 0], [2, 2]], n: "g" }]) },
  arf: { "Example 6: A table with gaps": tab([2, 5, 8], [11, 47, 83], ["n", "aₙ"]) },
  isp: { "Example 2: Name the trend": scat({ nx: 10, ny: 6, sx: 1, sy: 10, xl: "hours of sun", yl: "guests" }, [[1, 14], [2, 9], [3, 24], [4, 19], [6, 45], [7, 33], [8, 51], [9, 44]], [{ p: [[0, 5], [10, 55]] }]) },
  wlf: { "Example 3: Axes that do not start at 0": scat({ nx: 10, ny: 6, sx: 2, sy: 10, x0: 20, y0: 90 }, [[22, 107], [25, 106], [28, 120], [32, 121], [35, 133], [38, 133]], [{ p: [[20, 100], [40, 140]] }]) },
  csp: { "Example 2: Draw the dots": scat({ nx: 10, ny: 6, sx: 1, sy: 10 }, [[2, 30], [4, 20], [6, 50], [8, 60]]) },
});
