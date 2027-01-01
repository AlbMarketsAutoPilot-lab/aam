// Grade 5 Topic 14: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

const plane = (pts: [number, number, string?][], more: Partial<Extract<CountPic, { kind: "plane" }>> = {}): CountPic => ({ kind: "plane", x: 10, y: 6, pts, ...more });
const row = (n: number, d: number, a = 0): [number, number][] => Array.from({ length: n + 1 }, (_, i) => [i, a + i * d]);

/** 14.3.1: c = kilometers, W = the same with a capital, p = plant unit */
const table = (c: string, W: string, v: number[], wat: string) => lesson(`
# From a table to a graph
The table shows the ${c} that Ben rides on four days. Each row gives one ordered pair: the left number goes first, the right number goes second.
- Day 1: (1, ${v[0]})
- Day 2: (2, ${v[1]})
- Day 4: (4, ${v[2]})
- Day 5: (5, ${v[3]})
Go right to the day, then up to the ${c}, and draw a point. Four rows, four points.
#example Example 1: The scale
Here one space on the y-axis stands for 3 ${c}. So do not count spaces: read the marks. On another graph a space can stand for 2, 5, 20, or 100.
#example Example 2: Between two marks
One space stands for 30. Where is 75? 60 and 90 are marks, and 75 is halfway between them. Half a space is **15**.
#example Example 3: Is everything there?
Count the rows and the points. A row without a point? Then one point is missing. A point that is not in the table is wrong.
#example Example 4: Two people
The graph shows Ben's ${c}. Eva rides on the same days: 4, 5, 11, and 14 ${c}. Who rides more in all, and how much more?
1. Read all four points: ${v.join(", ")}. Together that is ${v.reduce((a, b) => a + b, 0)}.
2. Add Eva's numbers: 4 + 5 + 11 + 14 = **34**.
3. Compare: ${Math.max(34, v.reduce((a, b) => a + b, 0))} − ${Math.min(34, v.reduce((a, b) => a + b, 0))} = ${Math.abs(34 - v.reduce((a, b) => a + b, 0))}. So ${v.reduce((a, b) => a + b, 0) > 34 ? "Ben" : "Eva"} rides ${Math.abs(34 - v.reduce((a, b) => a + b, 0))} ${c} more.
One day alone does not tell it. You need all of them.
#watch Watch out
For a tank with ${wat} of water, the time goes across and the ${wat} go up. If you switch them, the graph tells nonsense.
#check Check yourself
Put your finger on each point and read it: "On day 4 it is ${v[2]}." Does the table say the same?
#sum Remember
- Left number: go right. Right number: go up.
- Look at the scale before you draw or read.
- As many points as rows.`, { "From a table to a graph": { kind: "plane", x: 8, y: 6, sy: 3, xl: "Day", yl: W, pts: [[1, v[0]], [2, v[1]], [4, v[2]], [5, v[3]]], tab: { head: ["Day", W], rows: [[1, v[0]], [2, v[1]], [4, v[2]], [5, v[3]]] } } });

/** 14.4.1: l = liters for each minute */
const graph = (L: string, l: string, r: number, s: number) => lesson(`
# What a graph tells
Water flows into a basin. The line shows how much is in it. First read the names of the axes: minutes go across, ${l} go up.
Look at the point (2, ${2 * r}). It says: after 2 minutes there are ${2 * r} ${l}.
#example Example 1: Forward and backward
- How much after 4 minutes? Go right to 4, up to the line, and across to the y-axis: ${4 * r} ${l}.
- When are there ${3 * r} ${l}? Go up to ${3 * r}, right to the line, and down: after 3 minutes.
#example Example 2: How much each minute?
Look at 1 minute, or divide: ${4 * r} ÷ 4 = **${r}** ${l} each minute. The line goes up by the same amount at each step.
#example Example 3: Further than the graph
How much after 30 minutes? The picture ends before. But it goes on in the same way: 30 × ${r} = **${30 * r}** ${l}.
#example Example 4: A start that is not 0
Ben has $17 at the start and saves $6 each week. After 20 weeks he has 17 + 20 × 6 = **137** dollars. The 17 counts only once.
#example Example 5: Two amounts
Each minute, 7 ${l} more flow into a second basin than into the first one. How much is in it after 20 minutes?
1. Read the first basin from the graph: ${r} ${l} each minute.
2. The second basin: ${r} + 7 = ${r + 7} ${l} each minute.
3. 20 minutes: 20 × ${r + 7} = **${20 * (r + 7)}** ${l}.
The 7 more come in every minute, not only once.
#example Example 6: A trip
Is the line steep? Then you go fast. Is it flat? Then you rest: the distance stays the same. Does it go down? Then you go back home.
#watch Watch out
One space does not always stand for 1. Here one space on the way up stands for ${s} ${l}.
#check Check yourself
Say your answer with both names: "${4 * r} ${l} in 4 minutes." Does the graph say that?
#sum Remember
- Read the names and the scale first.
- The amount at 1 is the amount for each.
- To go further, multiply. Count the start only once.`, { "What a graph tells": { kind: "plane", x: 8, y: 6, sy: s, xl: "Minutes", yl: L, lns: [{ p: row(Math.min(7, Math.floor((6 * s) / r)), r) }] } });

export const INTRO14 = {
  dc: lesson(`
# Two number lines
A coordinate plane has two number lines. They are called axes. Look at the picture:
- The **x-axis** goes across.
- The **y-axis** goes up.
- They meet at the origin. That is the point (0, 0).
Every point has a name made of two numbers, an ordered pair. Point A is at (7, 4): go 7 to the right, then 4 up.
#example Example 1: Which number is which?
In (13, 11), the first number, 13, is the x-coordinate. It tells how far right. The second number, 11, is the y-coordinate. It tells how far up.
#example Example 2: The order matters
Point A is at (7, 4). Is it at (4, 7), too? No! For (4, 7) you go only 4 right, and then 7 up. That is another point. The order of the two numbers matters. That is why it is called an ordered pair.
#example Example 3: Points on the axes
(13, 0): go 13 right and do not go up. The point is on the x-axis.
(0, 13): do not go right, only up. The point is on the y-axis.
#example Example 4: How far apart?
(13, 2) and (13, 15) have the same first number, so one is straight above the other. 15 − 2 = 13 units are between them.
#example Example 5: Two clues at once
The coordinates of a point add up to 20. The x-coordinate is 6 more than the y-coordinate. Which point is it?
1. Try two numbers that add up to 20: 12 and 8. But 12 is only 4 more than 8.
2. Move them farther apart: 13 and 7. They add up to 20, and 13 is 6 more than 7.
3. The x-coordinate is the greater one. It goes first: (13, 7).
One clue alone fits many points. Only one point fits both clues.
#watch Watch out
Start to count at 0, not at 1. Count the spaces, not the lines.
#check Check yourself
Say it while your finger moves: "first right, then up". Do you come to the point?
#sum Remember
- x goes across, and y goes up.
- First number: right. Second number: up.
- A 0 means that the point is on an axis.`, { "Two number lines": plane([[7, 4, "A"], [4, 2, "B"]]) }),
  ob: lesson(`
# Read a map
A map can lie on a coordinate plane. Then every place has an ordered pair. On this map the school is at (3, 5), and the shop is at (9, 2).
Start at (0, 0). First count the spaces to the right, and then the spaces up.
#example Example 1: Walk from place to place
Ben goes from the school at (3, 5) to the shop at (9, 2) along the grid lines. He goes 6 right and 3 down. That is 6 + 3 = **9** units.
#example Example 2: What happens to the numbers?
- Right: the first number gets greater.
- Left: the first number gets smaller.
- Up: the second number gets greater.
- Down: the second number gets smaller.
#example Example 3: Go back
Eva walks 5 right and 1 up. Now she is at the shop, (9, 2). Where did she start? Go back the same way: 5 left and 1 down. 9 − 5 = 4 and 2 − 1 = 1. She started at (4, 1).
#example Example 4: Halfway
The point halfway between (11, 20) and (19, 30) is (15, 25): 15 is halfway from 11 to 19, and 25 is halfway from 20 to 30.
#example Example 5: All around
Ben goes from the school to the shop, then to the pond at (1, 1), and then back to the school. He needs 7 minutes for each unit. How long does he walk?
1. School to shop: 6 + 3 = 9 units.
2. Shop to pond: 8 + 1 = 9 units.
3. Pond to school: 2 + 4 = 6 units. Do not forget the way back!
4. All the way: 9 + 9 + 6 = 24 units, and 24 × 7 = **168** minutes.
#watch Watch out
You walk along the grid lines, not straight across. So count right or left, and then up or down.
#check Check yourself
Follow the way with your finger and count the units aloud.
#sum Remember
- Right and left change the first number.
- Up and down change the second number.
- To find the start, walk the other way around.`, { "Read a map": plane([[3, 5, "School"], [9, 2, "Shop"], [1, 1, "Pond"]]) }),
  gp: lesson(`
# Right, then up
To graph a point, put your pencil on the origin, on 0 and not on 1. For (8, 3):
1. Go 8 units to the right along the x-axis.
2. Go 3 units up.
3. Draw the point.
#example Example 1: A pattern
Look at the points A (1, 1), B (3, 2), and C (5, 3). Each step goes 2 right and 1 up. So the next point is (7, 4).
Look at the step from one point to the next, and do it again.
#example Example 2: Move a figure
Move the corner (13, 11) 4 to the left and 2 up: 13 − 4 = 9, and 11 + 2 = 13. The new corner is (9, 13). Every corner moves in the same way.
#example Example 3: A rectangle
The corners are (13, 20), (33, 20), (33, 31), and (13, 31).
- One side: 33 − 13 = **20** units.
- The other side: 31 − 20 = **11** units.
- Area: 20 × 11 = **220** square units.
#example Example 4: Find a corner from the area
One side of a rectangle goes from (20, 14) to (33, 14). The rectangle lies above it. The area is 143 square units. Where is the corner above (33, 14)?
1. The side is 33 − 20 = 13 units long.
2. The other side: 143 ÷ 13 = 11 units.
3. Go 11 units up from (33, 14): 14 + 11 = 25. The corner is (33, 25).
If you know the perimeter, take half of it. That is one long and one short side together.
#watch Watch out
The length of a side is not a coordinate. The side starts at 14, so its end is at 14 + 11, not at 11.
#check Check yourself
Corners straight above each other have the same first number. Corners side by side have the same second number.
#sum Remember
- Start at 0: first right, then up.
- For a side, subtract the coordinates.
- From a side to a corner: add the length to the place where you are.`, { "Right, then up": plane([[8, 3, "P"]]), "Example 1: A pattern": plane([[1, 1, "A"], [3, 2, "B"], [5, 3, "C"]]) }),
  gt: table("kilometers", "Kilometers", [6, 9, 12, 18], "liters"),
  rl: lesson(`
# One rule, many points
A rule tells how to find y from x. Take y = 11 × x. Put in each x, and write y beside it:
- x = 1: y = **11**, the point (1, 11)
- x = 2: y = **22**, the point (2, 22)
- x = 4: y = **44**, the point (4, 44)
Every row of the table is a point of the graph.
#example Example 1: Does a point fit?
Is (20, 240) a point of y = 11 × x? No: 11 × 20 = 220. Is (20, 220)? Yes.
#example Example 2: Go backward
y = x + 50, and y is 63. What is x? Undo it: 63 − 50 = **13**. Check: 13 + 50 = 63.
#example Example 3: Find the rule
The table has (1, 13), (2, 14), and (5, 17). Is it 13 × x? That fits only the first row. y = x + 12 fits all the rows. Always test every row.
#example Example 4: Two patterns
Pattern x starts at 0 and adds 11 each time. Pattern y starts at 0 and adds 33. The numbers in the same place are 11 and 33, 22 and 66, 33 and 99. y is always 3 times x, because 33 is 3 times 11.
#example Example 5: When are two rules the same?
y = 3 × x and y = x + 26. For which x do both give the same y? Make a list:
- x = 12: 36 and 38
- x = 13: 39 and 39. That is it!
#example Example 6: A number is missing in the rule
The point (5, 73) follows y = 11 × x + ___. What is y for x = 30?
1. 11 × 5 = 55. But y is 73. So 73 − 55 = 18 is added.
2. The whole rule: y = 11 × x + 18.
3. 11 × 30 + 18 = **348**.
The same number is added for every x. So find it with the point that you know.
#watch Watch out
"Each x is 11 more than y" is often true in one place only. Test other places, too.
#check Check yourself
Put your x into the rule again. Do you get the y of the question?
#sum Remember
- Put x in, and y comes out.
- Backward: undo the last step first.
- A rule must fit every row and every point.`, { "Example 1: Does a point fit?": { kind: "plane", x: 0, y: 0, bare: true, tab: { head: ["x", "y"], rows: [[1, 11], [2, 22], [4, 44], [20, 220]] } } }),
  an: graph("Liters", "liters", 11, 11),
};
export const INTRO14_US = { gt: table("miles", "Miles", [3, 6, 15, 18], "gallons"), an: graph("Gallons", "gallons", 7, 7) };
