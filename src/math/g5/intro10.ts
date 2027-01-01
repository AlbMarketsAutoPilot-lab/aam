// Grade 5 Topic 10: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

const plot = (q: number, from: number, xs: number[], w: string, of: string): CountPic => ({ kind: "flplot", q, from, to: from + xs.length - 1, xs, w, of, flat: true });
const freq = (h: string, rows: [string, number][]): CountPic => ({ kind: "freq", head: [h, "Frequency"], rows });

/** 10.2.1, each version with its own numbers */
const make = (x: { u: string; v: string; l: string; same: string; eq: string; w: string; n: string; q: string; A: string; B: string; W: string; W2: string; m: string; sum: string; two: string; one: string }) => lesson(`
# From a list to a line plot
A list of measurements is hard to read. In a line plot you see at once what comes often.
1. Draw a number line from the smallest to the greatest measurement.
2. Put a mark for every step, for example every 1/10 ${x.u}.
3. Draw one X over the right mark for every measurement in the list.
At the end, count: there must be as many X's as measurements.
#example Example 1: Different names for the same amount
A list in ${x.u}s: ${x.l}. Over which mark do most of the X's go?
${x.eq}. So ${x.same} are the same amount, and there are 3 X's over this mark.
Write every measurement in simplest form first. Then you do not miss one.
#example Example 2: Which marks do you need?
Some measurements are in halves, and some are in fifths. A mark every 1/2 is not enough, and a mark every 1/5 is not enough. Use the least common multiple of 2 and 5: a mark every **1/10**.
#example Example 3: Work out the X first
${x.w} ${x.v}s of syrup are filled equally into ${x.n} cans. ${x.w} ÷ ${x.n} = ${x.q}. So there are ${x.n} X's over ${x.q}.
#example Example 4: One X is missing
3 X's are over ${x.A}, and one more X is missing. Together all 4 have ${x.W} ${x.u}s.
3 × ${x.A} = ${x.B}, and ${x.W} − ${x.B} = **${x.W2}**. The last X goes there.
#example Example 5: Two X's are missing
A line plot shows ${x.m} ${x.u}s, but all the pieces together have ${x.sum} ${x.u}s. Two X's are missing, and both belong over the same mark.
1. What is missing: ${x.sum} − ${x.m} = ${x.two}.
2. This is for two pieces. One piece: ${x.two} ÷ 2 = **${x.one}**.
#watch Watch out
An X is not one ${x.u}. An X means: one thing has this measurement.
#check Check yourself
Count the X's and count the list. Is it the same number?
#sum Remember
- One measurement, one X.
- Equal fractions go over the same mark: 5/10 and 1/2.
- If the total is known, take away what you see.`, { "From a list to a line plot": plot(10, 0, [0, 1, 0, 2, 0, 3, 0, 1, 0], `${x.u}s`, "pieces") });

/** 10.3.1, each version with its own numbers */
const use = (x: { u: string; a: string; A: string; k: string; P: string; far: string; lo: string; hi: string; sum: string; each: string; top: string; all: string; miss: string }) => lesson(`
# Read, then work it out
Every X stands for one thing. The mark below it tells how great this thing is. So 3 X's over 7/10 mean: 3 things with 7/10 ${x.u} each.
Together they have 3 × 7/10 = 21/10 = 2 1/10 ${x.u}s.
#example Example 1: From the first X to the last X
The first X is over ${x.lo}, and the last one is over ${x.hi}. The distance is ${x.hi} − ${x.lo} = **${x.far}** ${x.u}s. Look for the X's, not for the ends of the line.
#example Example 2: Cut into small parts
4 X's are over ${x.a}. All this wire is cut into parts of 1/10 ${x.u}. How many parts are there?
1. All of it: 4 × ${x.a} = ${x.A} ${x.u}s.
2. Every ${x.u} has 10 parts: ${x.A} × 10 = **${x.k}** parts.
#example Example 3: Take a part
2/11 of these ${x.A} ${x.u}s are used. "Of" means multiply: 2/11 × ${x.A} = ${x.P} ${x.u}s.
#example Example 4: The same amount for each one
The line plot has 11 X's, and the total is ${x.sum} ${x.u}s. Now everybody gets the same. ${x.sum} ÷ 11 = **${x.each}** ${x.u}s.
Divide by the number of X's, not by the number of marks with an X.
#example Example 5: All as long as the longest
5 pieces have ${x.all} ${x.u}s in all. The longest one has ${x.top} ${x.u}s. How much is missing so that all 5 are as long as the longest?
1. Then there would be 5 × ${x.top} ${x.u}s.
2. Take away what is there already: that leaves **${x.miss}** ${x.u}s.
You could also add up what every single piece is missing. Try both ways!
#watch Watch out
If a mark has 3 X's, its number counts three times. Do not add it only once.
#check Check yourself
An equal share must be between the smallest and the greatest amount in the plot.
#sum Remember
- X's over a mark × the mark = the amount in this column.
- Add all the columns to get the total.
- Total ÷ number of X's = equal share.`, { "Read, then work it out": plot(10, 3, [2, 1, 0, 0, 3, 0, 1, 0, 1], `${x.u}s`, "pieces") });

/** 10.4.1, each version with its own numbers */
const steps = (x: { u: string; a: string; A: string; b: string; AB: string; wrong: string; t: string; need: string; p: string; pn: string; g: string; part: string }) => lesson(`
# Which X's belong to the question?
First find the X's that count. The small words decide.
- "More than 7/10" does not count 7/10. "At least 7/10" counts it.
- "Less than 7/10" does not count it. "At most 7/10" does.
Here 4 X's are at least 7/10, but only 1 X is more than 7/10.
#example Example 1: Check the work of someone else
There are 3 X's over ${x.a} and 1 X over ${x.b}. Somebody says: the total is ${x.wrong} ${x.u}s. What went wrong?
Every mark was added only once. Right is 3 × ${x.a} + ${x.b} = ${x.A} + ${x.b} = **${x.AB}** ${x.u}s.
#example Example 2: Common mistakes
- Every mark is added once, but there are more X's.
- The X's are counted, but the question asks for the amounts.
- The total is divided by the number of marks, but every X is one share.
- The last X is forgotten.
Work it out yourself first. Then look for the mistake that gives the other number.
#example Example 3: How much is needed?
A cook needs ${x.t} ${x.u}s of soup, and the pots have ${x.AB} ${x.u}s. ${x.t} − ${x.AB} = **${x.need}** ${x.u}s are needed.
#example Example 4: Sell it in small parts
${x.p} ${x.u}s are sold in parts of 1/10 ${x.u} for $3 each. ${x.p} × 10 = ${x.pn} parts, and ${x.pn} × $3 = **$${Number(x.pn) * 3}**.
#example Example 5: Some are emptied into the others
5 cans stand on a table. 2 of them have more than 7/10 ${x.u}, and together they have ${x.g} ${x.u}s. They are emptied equally into the other cans. How much more does each of the others get?
1. The other cans: 5 − 2 = 3.
2. Share: ${x.g} ÷ 3 = **${x.part}** ${x.u}.
#watch Watch out
One word can change everything. Put a finger on the number in the question: does it count, too?
#check Check yourself
Split all the X's into two groups, "counts" and "does not count". Together they must be all the X's.
#sum Remember
- First choose the X's, then calculate.
- Every X counts, not every mark.
- To find a mistake, work out the right answer first.`, { "Which X's belong to the question?": plot(10, 0, [0, 0, 2, 0, 1, 0, 0, 3, 0, 1], `${x.u}s`, "cans") });

export const INTRO10 = {
  wh: lesson(`
# One X is one whole group
The line plot shows the apples in each basket. One X is not one apple. It is one basket.
- 3 X's over 14 mean: 3 baskets have 14 apples each.
- To find the number of baskets, count the X's.
- To find the number of apples, multiply: 3 × 14 = **42** apples in these baskets.
#example Example 1: All the apples
There are 3 baskets with 14 apples, 2 baskets with 15 and 1 basket with 17.
3 × 14 + 2 × 15 + 1 × 17 = 42 + 30 + 17 = **89** apples.
#example Example 2: At least, at most
"At least 15" means 15 or more: 15 counts. That is 2 + 1 = 3 baskets. "More than 15" does not count 15: only 1 basket.
"At most 15" means 15 or less. "Fewer than 15" does not count 15.
#example Example 3: What part of the baskets?
There are 6 baskets, and 3 of them have 14 apples: 3/6, or one half of the baskets.
#example Example 4: The same number in each
4 baskets have 12, 12, 16 and 20 apples. You move apples until all have the same number. 12 + 12 + 16 + 20 = 60, and 60 ÷ 4 = **15** apples in each.
#example Example 5: Something is taken out
You take 2 apples out of every basket with more than 14 apples. How many apples are left in all the baskets?
1. All the apples: 89.
2. Baskets with more than 14 apples: 2 + 1 = 3.
3. Taken out: 3 × 2 = 6 apples.
4. Left: 89 − 6 = **83** apples.
#watch Watch out
Do not add 14 + 15 + 17. That is as if there were only one basket of each kind.
#check Check yourself
How many X's are there? How many things? The number of things must be much greater when the groups are big.
#sum Remember
- Count the X's: how many groups.
- X's × number below: how many things.
- Look at the words "at least", "at most", "more than" and "fewer than".`, { "One X is one whole group": plot(1, 12, [0, 0, 3, 2, 0, 1], "apples", "baskets") }),
  mk: make({ u: "meter", v: "liter", l: "3/10, 1/2, 9/10, 5/10, 1/2", eq: "5/10 = 1/2", same: "5/10 and 1/2", w: "23", n: "5", q: "4 3/5", A: "7/10", B: "2 1/10", W: "3", W2: "9/10", m: "7 2/5", sum: "9 3/5", two: "2 1/5", one: "1 1/10" }),
  ci: use({ u: "meter", a: "1 3/10", A: "5 1/5", k: "52", P: "52/55", lo: "3/10", hi: "1 1/10", far: "4/5", sum: "12 1/10", each: "1 1/10", top: "1 9/10", all: "7 7/10", miss: "1 4/5" }),
  f1: lesson(`
# How often? That is the frequency
A frequency table says how often something comes. In the first row is the number, and next to it is its frequency.
Look at the table. Under 12 is the frequency 14: 14 boxes have 12 crayons each.
Now there are two kinds of numbers. Always ask: is this a number of crayons, or a number of boxes?
#example Example 1: The most frequent number
The greatest frequency is 16. It belongs to 13 crayons. So **13** is the most frequent number of crayons. The answer is 13, not 16.
#example Example 2: Compare
How many more boxes have 13 crayons than 15 crayons? Compare the frequencies: 16 − 13 = 3 boxes.
#example Example 3: All the crayons of one kind
How many crayons are in all the boxes with 12 crayons? 14 boxes with 12 each: 14 × 12 = **168** crayons.
#example Example 4: A frequency is missing
All the frequencies together make the number of all boxes. If there are 60 boxes, and the other frequencies make 43, then the missing one is 60 − 43 = **17**.
#example Example 5: From the frequency to the things
There are 50 boxes in all. The frequency of 14 crayons is missing, and the others make 35. How many crayons are in all the boxes with 14 crayons?
1. The missing frequency: 50 − 35 = 15 boxes.
2. Each of them has 14 crayons: 15 × 14 = **210** crayons.
#watch Watch out
The greatest number in the table is not the most frequent one. Look at the frequencies to find what comes most often.
#check Check yourself
Read your answer with its word: "13 crayons", "16 boxes". Does it fit the question?
#sum Remember
- Frequency = how many times.
- Add all frequencies: how many groups there are.
- Frequency × number = how many things in these groups.`, { "How often? That is the frequency": freq("Crayons", [["12", 14], ["13", 16], ["14", 15], ["15", 13]]) }),
  f2: lesson(`
# More than one step
In a frequency table every column is a little multiplication: frequency × number. For all the things, do this for every column, and then add.
#example Example 1: All the crayons
13 boxes have 11 crayons, 14 boxes have 12 crayons and 3 boxes have 14 crayons.
1. 13 × 11 = 143
2. 14 × 12 = 168
3. 3 × 14 = 42
Together: 143 + 168 + 42 = **353** crayons.
#example Example 2: Only some columns
"More than 11" means the columns 12 and 14: 14 + 3 = 17 boxes with 168 + 42 = **210** crayons.
#example Example 3: How much do they cost?
Every crayon of these 210 costs $2: 210 × 2 = **$420**. First find the number of crayons, and multiply by the price at the end.
#example Example 4: A frequency is missing
All the boxes together have 400 crayons. The table shows 353 of them. The column with 47 crayons in a box has no frequency yet.
400 − 353 = 47 crayons are missing, and 47 ÷ 47 = 1. So there is one such box.
#example Example 5: Fill them up
Every box should have at least 14 crayons. How many crayons must be added?
1. Boxes with 11 need 14 − 11 = 3 each: 13 × 3 = 39.
2. Boxes with 12 need 14 − 12 = 2 each: 14 × 2 = 28.
3. Boxes with 14 need nothing.
Together: 39 + 28 = **67** crayons.
#watch Watch out
Do not add the frequencies when the question asks for crayons. The frequencies count boxes.
#check Check yourself
All the crayons ÷ all the boxes must be between the smallest and the greatest number in the table.
#sum Remember
- Read which columns the question needs.
- Multiply in every column, then add.
- Price, share or difference come at the end.`, { "More than one step": freq("Crayons", [["11", 13], ["12", 14], ["14", 3]]) }),
  fc: lesson(`
# Count the list, number by number
Here are the numbers of seeds in some flowers: 21, 22, 21, 24, 22, 21, 23. Make a frequency table of them.
1. Write every different number once, in order: 21, 22, 23, 24.
2. Count how often each one comes, and cross it out in the list.
3. Write the frequency: 21 comes 3 times, 22 two times, 23 once and 24 once.
4. Check: 3 + 2 + 1 + 1 = 7. The list has 7 numbers, too.
#example Example 1: Find a mistake in a table
A table says that 22 has the frequency 3. Count in the list: 22 comes only two times. So this frequency is wrong. The sum of the frequencies helps you: 8 is not 7.
#example Example 2: Groups of numbers
If there are many different numbers, put them into groups: 20–29, 30–39, 40–49. The number 30 belongs to 30–39, and 29 belongs to 20–29.
With 25, 29, 30, 38, 39 and 41 the frequencies are 2, 3 and 1.
#example Example 3: New numbers come
3 more numbers come: 33, 40 and 36. Two of them are from 30 to 39. So the frequency of this group grows from 3 to **5**.
#example Example 4: Every frequency the same
Look at the table again: the frequencies are 3, 2, 1 and 1. How many more flowers do you need at least, so that every number comes equally often?
1. The greatest frequency is 3. So every number must come 3 times.
2. That makes 4 × 3 = 12 flowers.
3. There are 7 already: 12 − 7 = **5** more flowers.
You may not take flowers away, so 3 is the smallest frequency that works.
#watch Watch out
The frequency of 21 is 3. The number itself is 21. Do not mix them up.
#check Check yourself
Add all the frequencies. You must get the length of the list.
#sum Remember
- One row for every different number, or for every group.
- Count, cross out, write.
- The frequencies together make the number of all the data.`, { "Count the list, number by number": freq("Seeds", [["21", 3], ["22", 2], ["23", 1], ["24", 1]]) }),
  cr: steps({ u: "liter", a: "9/10", A: "2 7/10", b: "1 1/10", AB: "3 4/5", wrong: "2", t: "6 1/2", need: "2 7/10", p: "4 3/10", pn: "43", g: "2 1/10", part: "7/10" }),
};
export const INTRO10_US = {
  mk: make({ u: "yard", v: "quart", l: "1/5, 7/10, 2/10, 1/5, 9/10", eq: "2/10 = 1/5", same: "2/10 and 1/5", w: "28", n: "5", q: "5 3/5", A: "9/10", B: "2 7/10", W: "4", W2: "1 3/10", m: "6 1/2", sum: "9 1/10", two: "2 3/5", one: "1 3/10" }),
  ci: use({ u: "yard", a: "1 7/10", A: "6 4/5", k: "68", P: "1 13/55", lo: "3/10", hi: "1 1/10", far: "4/5", sum: "14 3/10", each: "1 3/10", top: "1 7/10", all: "6 9/10", miss: "1 3/5" }),
  cr: steps({ u: "quart", a: "1 3/10", A: "3 9/10", b: "9/10", AB: "4 4/5", wrong: "2 1/5", t: "7 1/2", need: "2 7/10", p: "5 7/10", pn: "57", g: "2 7/10", part: "9/10" }),
};
