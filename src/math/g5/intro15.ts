// Grade 5 Topic 15: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

const tab = (head: [string, string], rows: [number, number][]): CountPic => ({ kind: "plane", x: 0, y: 0, bare: true, tab: { head, rows } } as CountPic);
const line = (d: number, n: number, a = 0): [number, number][] => Array.from({ length: n + 1 }, (_, i) => [i, a + i * d]);

/** 15.4.2: a truck that drives `d` each hour; c = kilometers or miles, l = liters or gallons, p = the unit of a plant */
const graph = (C: string, c: string, d: number, l: string, p: string, e: number) => lesson(`
# Read the line, fill the table
Each point of a graph is one row of a table. This line shows how far a van drives.
- Go right to 2, up to the line, and across: ${2 * d}. So the row is 2 and ${2 * d}.
- Go right to 4: ${4 * d}. So the row is 4 and ${4 * d}.
The axis going across belongs to the first column. The axis going up belongs to the second column.
#example Example 1: The first number is missing
The row says ___ and ${3 * d}. Start on the axis going up, at ${3 * d}. Go right to the line, and then down: 3.
#example Example 2: Between two marks
Is a point halfway between 1,000 and 2,000? Then it stands for **1,500**.
#example Example 3: Further than the graph
How far is the van after 30 hours? Each hour it drives ${d} ${c}. 30 × ${d} = **${(30 * d).toLocaleString("en-US")}** ${c}.
#example Example 4: A start that is not 0
A plant is 7 ${p} tall and grows 2 ${p} each week. After 30 weeks it is 7 + 30 × 2 = **67** ${p} tall.
And when is it 47 ${p} tall? Take the start away: 47 − 7 = 40. Then divide: 40 ÷ 2 = 20 weeks.
#example Example 5: A graph and a table
The graph shows the van. A table shows a bus: 3 hours and ${3 * e} ${c}, 5 hours and ${5 * e} ${c}. They start together on the same road. How far apart are they after 30 hours?
1. The van: ${d} ${c} each hour. Read it at 1 hour, or divide.
2. The bus: ${3 * e} ÷ 3 = ${e} ${c} each hour.
3. Each hour, the van gets ${d} − ${e} = ${d - e} ${c} farther ahead.
4. After 30 hours: 30 × ${d - e} = **${30 * (d - e)}** ${c}.
#watch Watch out
One space does not always stand for 1. Look at the marks before you read.
#check Check yourself
Say the row in words: "After 4 hours, ${4 * d} ${c}." With a tank it could be: "After 4 minutes, 90 ${l}."
#sum Remember
- Across is the first column, up is the second column.
- Look for what is added for each one more.
- The start counts once.`, { "Read the line, fill the table": { kind: "plane", x: 8, y: 6, sy: d, xl: "Hours", yl: C, lns: [{ p: line(d, 6) }] } });

export const INTRO15 = {
  np: lesson(`
# Do every step of the rule
A rule tells how to get from each number to the next one. Some rules have two steps. Rule: multiply by 10, then add 6. Start at 4.
1. 4 × 10 = 40, and 40 + 6 = **46**
2. 46 × 10 = 460, and 460 + 6 = **466**
The pattern is 4, 46, 466. Always use the last number that you found, not the first one.
#example Example 1: The order of the steps
"Add 6, then multiply by 10" is another rule. 4 + 6 = 10, and 10 × 10 = 100. So do the steps in the order of the words.
#example Example 2: Go backward
Rule: subtract 20, then multiply by 11. The second number is 110. What is the first one?
Start with the last step, and do the opposite: 110 ÷ 11 = 10. Then 10 + 20 = **30**.
#example Example 3: Find the rule
3, 33, 363: is it "add 30"? That fits only the first step. Multiply by 11 fits both. Test every step.
#example Example 4: Decimals and fractions
Rule: add 0.35. 2.9 + 0.35 = **3.25**: line up the points. Rule: add 1/8. Use the same denominator.
#example Example 5: A number is missing in the rule
Rule: multiply by ___, then add 11. The pattern starts with 2, 25. What comes next?
1. Take back the last step: 25 − 11 = 14.
2. 2 times which number is 14? 14 ÷ 2 = 7. So multiply by 7.
3. Now go on: 25 × 7 = 175, and 175 + 11 = **186**.
The first two numbers tell you the rule. After that, you need the whole rule for every step.
#watch Watch out
The numbers of such a pattern do not grow by the same amount. So do not only add the last difference again.
#check Check yourself
Start at the first number once more and go through the whole pattern. Do you come to the same numbers?
#sum Remember
- Both steps, each time, in the right order.
- Backward: last step first, and the opposite.
- A rule must fit every step.`),
  ct: lesson(`
# Put x into the rule
A rule can bind two numbers together: x and y. Look at y = 20 × (x + 50). Put the x of the row into the rule:
- x = 30: y = 20 × 80 = 1,600
- x = 100: y = 20 × 150 = 3,000
Work out the parentheses first. Then write y beside its x.
#example Example 1: x is missing
y = x ÷ 13, and y is 20. Undo it: 20 × 13 = 260. So x is **260**.
With two steps, undo the last one first. y = 11 × (x + 7), and y is 220. 220 ÷ 11 = 20, and 20 − 7 = **13**.
#example Example 2: A story with a start
A club costs $75 to join, and then $20 for each month. After 20 months it is 75 + 20 × 20 = **475** dollars. The $75 is paid once. The $20 is paid each month.
#example Example 3: Things get fewer
A roll has 500 stickers. A class uses 20 each day. After 13 days there are 500 − 13 × 20 = **240**.
#example Example 4: Which rule fits?
The table has x = 1 and y = 40, x = 2 and y = 60. Is it y = 40 × x? No, that gives 80 for x = 2. y = 20 × (x + 1) fits both.
#example Example 5: A number is missing in the rule
The rule is y = ___ × (x − 20). One row says x = 31 and y = 143. What is y for x = 50?
1. Inside the parentheses: 31 − 20 = 11.
2. 11 times which number is 143? 143 ÷ 11 = 13.
3. The rule is y = 13 × (x − 20). For x = 50: 13 × 30 = **390**.
One complete row is enough to find one missing number.
#watch Watch out
Rows can skip numbers. Do not just go on from the row above. Put x into the rule.
#check Check yourself
Put your x into the rule again. Does the y of the table come out?
#sum Remember
- Parentheses first.
- To find x, undo the steps, last one first.
- A start counts once. "For each" is multiplied.`, { "Put x into the rule": tab(["x", "y"], [[30, 1600], [50, 2000], [100, 3000]]) }),
  cp: lesson(`
# Look across, place by place
Compare the first number with the first one, the second with the second one, and so on.
Pattern A: start at 0, add 30. Pattern B: start at 0, add 600.
- A: 0, 30, 60, 90
- B: 0, 600, 1,200, 1,800
B is always 20 times A, because 600 is 20 times 30.
#example Example 1: The same step
A: start at 0, add 13. B: start at 50, add 13. B is ahead by 50 at the start, and it stays 50 ahead.
#example Example 2: The same start
Both start at 20. A adds 13, and B adds 24. Each time B gets 24 − 13 = 11 farther ahead: 11, 22, 33, and so on.
#example Example 3: The 20th number
The start is the 1st number. So the 20th number comes after 19 steps, not after 20. A starts at 20 and adds 13: 20 + 19 × 13 = **267**.
#example Example 4: Catch up
A starts at 100 and adds 10. B starts at 0 and adds 30. Each time B gets 20 closer. 100 ÷ 20 = 5, so after 5 steps both are at 150.
#example Example 5: Together in one place
A: start at 0, add 13. B: start at 0, add 20. In one place the two numbers add up to 363. What are they?
1. In each step, the two together grow by 13 + 20 = 33.
2. 363 ÷ 33 = 11. So it is after 11 steps.
3. A: 11 × 13 = 143. B: 11 × 20 = 220. Check: 143 + 220 = **363**.
You do not need to write down all the numbers.
#watch Watch out
"B is 11 more than A" can be true in one place and wrong in the next. Look at more than one place.
#check Check yourself
Write the first three numbers of both patterns, one under the other. Is your sentence true for all of them?
#sum Remember
- Both start at 0: compare the steps.
- The difference changes by the difference of the steps.
- After the start, the nth number needs one step fewer.`, { "Look across, place by place": tab(["Pattern A", "Pattern B"], [[30, 600], [60, 1200], [90, 1800]]) }),
  gr: lesson(`
# Two patterns, one point
Two patterns can make points. Pattern x: start at 2, add 2. Pattern y: start at 1, add 1.
- First numbers: 2 and 1, the point (2, 1)
- Second numbers: 4 and 2, the point (4, 2)
- Third numbers: 6 and 3, the point (6, 3)
Go right for x and up for y. The points lie in a line.
#example Example 1: From point to point
You always go 2 right and 1 up. These are the two steps of the patterns.
#example Example 2: Further than the graph
Pattern x: start at 0, add 40. Pattern y: start at 0, add 70. Where is the point with the x-coordinate 800? 800 ÷ 40 = 20 steps. So y is 20 × 70 = **1,400**.
#example Example 3: What is true for every point?
For (2, 1), (4, 2), and (6, 3): x is 2 times y. "x is 1 more than y" fits only the first point.
#example Example 4: Two equal coordinates
Pattern x: start at 60, add 13. Pattern y: start at 0, add 25. One point has the same number twice. Which number?
1. At the start, x is 60 ahead.
2. In each step, y gets 25 − 13 = 12 closer.
3. 60 ÷ 12 = 5 steps.
4. x: 60 + 5 × 13 = 125. y: 5 × 25 = 125. The point is (125, 125).
This is like a race: one has a head start, and the other one is faster.
#watch Watch out
Look at the scale. One space on the way up can stand for 5, 10, or more.
#check Check yourself
Put a ruler on your points. If one point is not on the line, work it out again.
#sum Remember
- x comes from the first pattern, y from the second one.
- The steps of the patterns are the way from point to point.
- Count steps to go further.`, { "Two patterns, one point": { kind: "plane", x: 10, y: 6, pts: [[2, 1, "A"], [4, 2, "B"], [6, 3, "C"]] } }),
  gv: lesson(`
# From a rule to a line
To graph a rule, choose some x, find each y, draw the points, and join them. Rule: y = x + 1.
- x = 0: y = 1
- x = 2: y = 3
- x = 5: y = 6
The line goes up, because y gets greater when x gets greater.
#example Example 1: A line that goes down
Rule: y = 100 − x. For x = 40, y = 60. For x = 50, y = 50. The more you take away, the less is left.
#example Example 2: Is the point on the line?
Is (40, 90) on the line of y = x + 50? Put in x: 40 + 50 = **90**. Yes. Is (90, 40)? No: 90 + 50 is not 40.
#example Example 3: Where does it start?
On the y-axis, x is 0. So y = 7 × x + 50 starts at (0, 50).
#example Example 4: A story
A boat costs $6, plus $3 for each hour. x is the hours, and y is the dollars: y = 6 + 3 × x. For 20 hours, it is 6 + 60 = **66** dollars.
#example Example 5: Two lines
Ben has $50 and saves $5 each week. Eva has $0 and saves $15 each week. Each week Eva gets $10 closer. So after 50 ÷ 10 = 5 weeks their lines meet: both have $75.
#example Example 6: One is finished
Ben and Eva have 700 cards each. Eva gives away 50 each week, and Ben gives away 20. When Eva has none left, how many does Ben have?
1. Eva: 700 ÷ 50 = 14 weeks.
2. In 14 weeks Ben gives away 14 × 20 = 280.
3. Ben has 700 − 280 = **420** left.
The question does not ask for the 14 weeks. But you need them.
#watch Watch out
One point that fits is not enough. Two rules can share one point. Test at least two points.
#check Check yourself
Does the line go up or down? Does your rule do the same?
#sum Remember
- x is what you choose, and y is what comes out.
- Where two lines meet, both have the same x and the same y.
- The steeper line grows faster.`, { "From a rule to a line": { kind: "plane", x: 10, y: 6, lns: [{ p: line(1, 5, 1) }] } as CountPic }),
  fr: lesson(`
# Find what stays the same
A table in a story often hides a rule. Look across each row, not only down. Here 50 crates hold 5,000 plums, and 70 crates hold 7,000. In each row: plums ÷ crates = 100. So there are 100 plums in each crate.
#example Example 1: Go further
How many plums are in 90 crates? 90 × 100 = **9,000**. How many crates hold 3,000 plums? 3,000 ÷ 100 = **30**.
#example Example 2: Test every row
3 and 39, 5 and 65: is it "add 36"? 3 + 36 = 39, but 5 + 36 = 41, not 65. "Multiply by 13" fits both rows.
#example Example 3: One number is wrong
2 bags: 62 nuts. 3 bags: 93 nuts. 4 bags: 142 nuts. Three rows, but only two fit: 62 ÷ 2 = 31 and 93 ÷ 3 = 31. So the last number should be 4 × 31 = **124**.
#example Example 4: A fee that is paid once
3 hours cost $110, and 4 hours cost $130. One hour more costs $20 more. 3 hours are 3 × 20 = 60 dollars. But it costs $110. So the fee is 110 − 60 = **50** dollars.
#example Example 5: Back from the price
Somebody pays $350 in the same shop. How many hours is that?
1. The price for one hour is $20, and the fee is $50.
2. Take the fee away first: 350 − 50 = 300.
3. 300 ÷ 20 = **15** hours.
Check: 50 + 15 × 20 = 350.
If you divide 350 by 20, you get 17.5. That is wrong, because the fee is not for hours.
#watch Watch out
When there is a fee, twice as many hours do not cost twice as much.
#check Check yourself
Put your rule into every row of the table. All of them must fit.
#sum Remember
- Look for what is the same in every row.
- Find the amount for 1, and then multiply or divide.
- Take a fee away before you divide.`, { "Find what stays the same": tab(["Crates", "Plums"], [[50, 5000], [70, 7000], [80, 8000]]) }),
  tg: graph("Kilometers", "kilometers", 70, "liters", "centimeters", 55),
};
export const INTRO15_US = { tg: graph("Miles", "miles", 55, "gallons", "inches", 42) };
