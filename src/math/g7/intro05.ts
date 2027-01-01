// Grade 7 Topic 5: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";

/** the solutions on a number line: a circle at `at`, an arrow to the right (1) or to the left (−1) */
const ray = (at: number, open: boolean, dir: 1 | -1): CountPic => ({ kind: "ray", lo: at - 3, hi: at + 3, lab: 2, at, open, dir }) as CountPic;

export const INTRO5 = intros({
  cw: `
# From a story to an equation
1. Look for the unknown number, and give it a letter.
2. Ask what happens to it in the story, step by step.
3. Write the result on the other side of the equals sign.
#example Example 1: It repeats, and something is added
A car costs $70 per day and $95 once for insurance. Kai pays $655. Let d be the number of days: **70d + 95 = 655**.
#example Example 2: It gets less
A shop has 700 candles and sells 45 each day. Now 340 are left. Start with the 700 and subtract: **700 − 45d = 340**.
#example Example 3: Shared equally
20 friends share a prize equally. Ana spends $35 of one share and keeps $55 of it. Let w be the whole prize: **w ÷ 20 − 35 = 55**. First share, then subtract.
#example Example 4: The same two parts for each
Each of 20 children gets a map for $3 and a ticket. Together they pay $360. One child costs t + 3 dollars. So it is **20(t + 3) = 360**. The parentheses say: everything inside comes 20 times.
#example Example 5: Below zero
A game starts at 50 points, and each mistake costs 15 points. Now the score is −40. So 50 − 15m = −40. A number below zero is written with its sign.
#example Example 6: Two things depend on one number
A club buys caps for $12 each and 3 times as many pens for $2 each. The shipping costs $25. In all that is $475. Let n be the number of caps. Which equation is right?
1. The caps cost 12n dollars.
2. There are 3n pens, and they cost 2 × 3n = 6n dollars.
3. 12n + 6n + 25 = 475. Like terms together: **18n + 25 = 475**.
#watch Watch out
20t + 3 = 360 and 20(t + 3) = 360 are two different stories. In the first one, there is only one map for all.
#check Check yourself
Take an easy number for the letter, and go through the story and through the equation. Do you do the same steps?
#sum Remember
- "Each" and "per": multiply by the letter.
- Once: add or subtract.
- The same two parts for each one: use parentheses.
- The result stands alone on the other side.`,
  ww: `
# Read it in parts
A sentence about numbers can become an equation. "Is" stands for the **equals sign**. Read the left part piece by piece.
- sum: the result of adding
- difference: the result of subtracting
- product: the result of multiplying
- quotient: the result of dividing
#example Example 1: "Less than" turns the order around
"60 less than 40 times n is 180": start with 40n, and take 60 away: **40n − 60 = 180**.
#example Example 2: "The difference of" keeps the order
"The difference of 60 and 15 times n is −30": **60 − 15n = −30**. Also "60 minus the product of 15 and n" means 60 − 15n.
#example Example 3: A quotient
"35 more than the quotient of k and 12 is 41": **k ÷ 12 + 35 = 41**.
#example Example 4: Times a sum
"20 times the sum of m and 7 is 300": the whole sum is multiplied, so it needs parentheses: **20(m + 7) = 300**. But "the sum of 20 times m and 7" is 20m + 7.
#example Example 5: From the equation to words
12t − 45 = 15 can be read as "12 times t, decreased by 45, is 15" or as "45 less than 12 times t is 15".
#example Example 6: A longer sentence
"12 times the sum of n and 4, decreased by 5 times n, is 90." Which equation in simplest form is it?
1. "12 times the sum of n and 4" is 12(n + 4).
2. "Decreased by 5 times n" means − 5n: 12(n + 4) − 5n = 90.
3. Expand: 12n + 48 − 5n = 90. Like terms together: **7n + 48 = 90**.
#watch Watch out
"60 less than a number" is n − 60, not 60 − n. And "60 is less than a number" is no subtraction at all: 60 < n.
#check Check yourself
Read your equation aloud. Do you say the same as the sentence?
#sum Remember
- "Is" means =.
- "More than" and "less than": the number that comes first in the sentence is written last.
- "Times the sum" and "times the difference" need parentheses.`,
  st: `
# Undo the steps
In −20x + 75 = 275, x is first multiplied by −20, and then 75 is added. **Undo** these steps in the opposite order. Do every step on **both sides**.
1. Clear the number that stands alone.
2. Clear the number at the letter.
#example Example 1: Subtract, then divide
−20x + 75 = 275. Subtract 75: −20x = 200. Divide by −20: **x = −10**.
#example Example 2: The number stands first
40 − 15n = 130. Subtract 40: −15n = 90. Divide by −15: **n = −6**. The minus sign belongs to 15n.
#example Example 3: With a division
−35 + k ÷ (−10) = −32. Add 35: k ÷ (−10) = 3. Multiply by −10: **k = −30**.
#example Example 4: Decimals
25.5 + 5.5y = −18.5. Subtract 25.5: 5.5y = −44. Divide by 5.5: y = −8.
#example Example 5: Like terms first
20m − 45 + 15m = 60. 20m and 15m are 35m. So 35m − 45 = 60, and 35m = 105. That gives m = 3.
#example Example 6: One solution for two equations
12x − 50 = 46 and −15x + k = 10 have the same solution. Which number is k?
1. Solve the first equation: 12x = 96, so x = 8.
2. Put 8 into the second one: −15 × 8 + k = 10. So −120 + k = 10.
3. Add 120 to both sides: k = **130**.
#watch Watch out
Do not divide first. In −20x + 75 = 275, you would have to divide the 75, too.
#check Check yourself
Put your solution into the first equation: −20 × (−10) + 75 = 200 + 75 = 275. It fits.
#sum Remember
- The opposite order: first the number that is added, then the number at the letter.
- The same on both sides.
- Like terms first.
- Test the solution in the first equation.`,
  sf: `
# The same steps with fractions
Clear the number that is added or subtracted first. Then clear the fraction at the letter: multiply both sides by its **reciprocal**.
#example Example 1: A fraction at the letter
2/9 x + 40 = 60. Subtract 40: 2/9 x = 20. Multiply by 9/2: 20 × 9/2 = 90, so **x = 90**.
#example Example 2: A fraction alone
−7m + 2 1/2 = 9 1/2. Subtract 2 1/2: −7m = 7. Divide by −7: m = −1.
#example Example 3: Clear all the fractions
−2/3 k + 1/4 = 3/4: multiply **every** part by the common denominator 12. −8k + 3 = 9. Now there are no fractions: −8k = 6, and k = −3/4.
#example Example 4: The other side first
−10 1/3 = 3/7 n − 4 1/3. Add 4 1/3: −6 = 3/7 n. Multiply by 7/3: n = −14.
#example Example 5: A story
Ana reads 2/5 of a book on Monday and 70 pages on Tuesday. That is 210 pages so far. 2/5 p + 70 = 210, so 2/5 p = 140, and p = 140 × 5/2 = **350** pages.
#example Example 6: What is left?
Tao spends 1/3 of the money on a game and 2/5 of the money on a gift. $72 are left. How much money was it at first?
1. The parts that are gone: 1/3 + 2/5 = 5/15 + 6/15 = 11/15.
2. The part that is left: 1 − 11/15 = 4/15.
3. 4/15 m = 72, so m = 72 × 15/4 = **270** dollars.
Both fractions are taken from the whole money. So you can add them.
#watch Watch out
If you clear the fractions, multiply every part on both sides, also a number that stands alone.
#check Check yourself
Put your solution in. For Example 6: 1/3 of 270 is 90, and 2/5 of 270 is 108. 270 − 90 − 108 = 72.
#sum Remember
- First clear the number that is added or subtracted.
- Then multiply by the reciprocal, and keep its sign.
- Or multiply every part by a common denominator at the start.`,
  at: `
# Two rows of the same value
The tiles on the left and the tiles on the right have the same value. Blue is x, and yellow is 1. Red tiles are the opposites: −x and −1.
You may do the same on both sides. They stay equal.
#example Example 1: Read the tiles
12 tiles with x and 5 with −1 on the left, and 19 with 1 on the right: **12x − 5 = 19**.
#example Example 2: Clear the small tiles
To clear 20 tiles with −1, add 20 tiles with 1 on both sides. On the left, they make zero pairs and go away.
#example Example 3: Share equally
2 tiles with x and 20 with −1 equal 40 with 1. Add 20: 2x = 60. Now share the 60 tiles equally between the two x: **x = 30**.
#example Example 4: Red tiles with −x
3 tiles with −x and 15 with 1 equal 51 with 1. Take away 15: −3x = 36. So −x is 12, and **x = −12**.
#example Example 5: Equal groups
Left: 3 groups, and each has one x and 15 tiles with 1. Right: 75 tiles with 1. That is 3(x + 15) = 75. Each group has the value 25, so x = 10.
#example Example 6: Zero pairs on both sides
Left: 6 tiles with x, 2 with −x and 15 with 1. Right: 3 with 1 and 24 with −1. Which number is x?
1. On the left, take away 2 zero pairs: 4x + 15.
2. On the right, take away 3 zero pairs: −21.
3. 4x + 15 = −21. Take away 15 on both sides: 4x = −36.
4. Share equally: **x = −9**.
#watch Watch out
If you add tiles on one side only, the two sides are not equal any more.
#check Check yourself
Put your number in place of each x tile, and count both sides.
#sum Remember
- A tile and its opposite make 0.
- First clear the small tiles at the x tiles.
- Then share the other side equally.
- Red x tiles: find −x first, then change the sign.`,
  sp: `
# First the factor, then the parentheses
In −20(x − 35) = 400, the whole parentheses are multiplied by −20. So undo this factor **first**.
#example Example 1: Divide first
−20(x − 35) = 400. Divide by −20: x − 35 = −20. Add 35: **x = 15**.
#example Example 2: Expand first
20(n + 7) = 60. Expand: 20n + 140 = 60. Subtract 140: 20n = −80. Divide by 20: n = −4. Dividing first gives the same: n + 7 = 3, and n = −4.
#example Example 3: The parentheses are divided
(k − 30) ÷ 12 = −4. Multiply by 12: k − 30 = −48. Add 30: **k = −18**.
#example Example 4: Decimals
−45.5 = 3.5(t + 20). Divide by 3.5: −13 = t + 20. So t = **−33**.
#example Example 5: A number is missing
x = 20 is the solution of 15(x + k) = −75. Divide by 15: x + k = −5. Put in 20: 20 + k = −5, so k = −25.
#example Example 6: Two equations, one after the other
12(x − 5) = 72 and −15(x + y) = 60. Which number is y?
1. The first equation: divide by 12, so x − 5 = 6, and x = 11.
2. The second equation: divide by −15, so x + y = −4.
3. Put in 11: 11 + y = −4, so y = **−15**.
#watch Watch out
Do not add 35 first in −20(x − 35) = 400. The 35 is inside the parentheses, and it is multiplied by −20, too.
#check Check yourself
Put your solution in: −20 × (15 − 35) = −20 × (−20) = 400. It fits.
#sum Remember
- Undo the factor in front first: divide both sides by it.
- If the parentheses are divided, multiply both sides.
- Or expand first, and then solve in two steps.
- Watch the sign if the factor is negative.`,
  cs: `
# A chain of equations
A solution is a chain of equations. All of them have the **same solution**. From one line to the next, the same thing is done to both sides.
#example Example 1: A gap in the chain
50x + 80 = 430; 50x = ___; x = 7. From the first line to the second, 80 is subtracted: the gap is **350**. From the third line, you get the same: 50 × 7 = 350.
#example Example 2: What was done?
From −25n = 200 to n = −8: both sides were divided by −25. From k − 110 = 30 to k = 140: 110 was added on both sides.
#example Example 3: Expand
−20(m + 9) = 60; −20m + ___ = 60. Every term gets the factor: −20 × 9 = **−180**.
#example Example 4: The first mistake
Ana solves 12(y − 5) = 36.
- Step 1: 12y − 60 = 36
- Step 2: 12y = −24
- Step 3: y = −2
Step 2 is wrong: 60 must be added, and that gives 96. Step 3 follows from the wrong line, but the first mistake is in Step 2.
#example Example 5: Use the solution
15t + ___ = −10; 15t = −30; t = −2. The sum −30 + ___ must be −10. So the gap is 20.
#example Example 6: The factor is missing
a(x − 7) = 60 becomes ax − 84 = 60. Which number is x?
1. Expand the first line: a × x − a × 7. So a × 7 = 84, and a = 12.
2. Put it into the second line: 12x − 84 = 60.
3. Add 84: 12x = 144. Divide by 12: **x = 12**.
#watch Watch out
A mistake in one line goes on in all lines after it. So always look for the **first** line that does not fit.
#check Check yourself
Put the solution into every line of the chain. It must fit each one.
#sum Remember
- Both sides get the same step.
- For a gap, look at the line before and at the line after it.
- When you expand, every term gets the factor.`,
  wp: `
# Write it, solve it, read again
1. Give the unknown number a letter.
2. Write the story as an equation.
3. Solve it.
4. Read the question once more: what is asked?
#example Example 1: Once, and each time
Mia pays $45 once and $30 per lesson, $345 in all. 30n + 45 = 345, so 30n = 300, and **n = 10** lessons.
#example Example 2: The same two parts for each
Each of 20 friends pays $5 for a snack and also buys a ticket. Together they pay $540. 20(t + 5) = 540, so t + 5 = 27, and one ticket costs **$22**.
#example Example 3: Shared equally
12 friends share a prize. Ben spends $40 of one share and keeps $35. w ÷ 12 − 40 = 35, so w ÷ 12 = 75, and the whole prize is **$900**.
#example Example 4: A perimeter
A rectangle is 20 longer than it is wide. Its perimeter is 200. The width is w, and the length is w + 20. 2w + 2(w + 20) = 200. So 4w + 40 = 200, and w = **40**. The length is 60.
#example Example 5: Integers in a row
Three integers in a row add up to −150. Call the one in the middle n. Then the sum is 3n, so n = −50. The three integers are −51, −50 and −49.
#example Example 6: Two kinds of tickets
An adult ticket costs $7 more than a child ticket. 12 adults and 15 children pay $435 in all. How much does an adult ticket cost?
1. A child ticket costs c dollars, and an adult ticket costs c + 7 dollars.
2. 12(c + 7) + 15c = 435. So 27c + 84 = 435.
3. 27c = 351, and c = 13.
4. The question asks for the adult ticket: 13 + 7 = **20** dollars.
#watch Watch out
The letter is often only a step on the way. In Example 6, 13 is not the answer.
#check Check yourself
Go through the story with your number: 12 × $20 = $240 and 15 × $13 = $195. Together that is $435.
#sum Remember
- One letter for one unknown number. Write the other numbers with it.
- The same parts for each one: parentheses.
- Put the answer into the story, not only into the equation.`,
  pf: `
# A fraction in front
To undo a fraction in front of parentheses, multiply both sides by its **reciprocal**. A fraction times its reciprocal is 1, and then the parentheses stand alone.
#example Example 1: The reciprocal
2/7(x + 50) = 40. Multiply by 7/2: 40 × 7/2 = 140, so x + 50 = 140. Subtract 50: **x = 90**.
#example Example 2: A negative fraction
−5/11(n − 20) = 10. The reciprocal is −11/5. 10 × (−11/5) = −22. So n − 20 = −22, and n = −2.
#example Example 3: A mixed number
35 = −2 1/2(k + 30). −2 1/2 is −5/2, and its reciprocal is −2/5. 35 × (−2/5) = −14. So k + 30 = −14, and **k = −44**.
#example Example 4: A fraction inside
12(t − 1 1/6) = 22. Divide by 12: t − 1 1/6 = 1 5/6. Add 1 1/6: t = 3.
#example Example 5: A story
Ana gets 30 new cards. Then Ana gives away 2/5 of all the cards, and that is 36 cards. 2/5(c + 30) = 36. Multiply by 5/2: c + 30 = 90, so there were 60 cards before.
#example Example 6: A coupon, a part, and shipping
A tent is $25 off. Then Lea pays only 3/5 of this price, and $14 for shipping. That is $212 in all. How much did the tent cost at first?
1. The equation is 3/5(p − 25) + 14 = 212.
2. Subtract 14: 3/5(p − 25) = 198.
3. Multiply by 5/3: p − 25 = 330.
4. Add 25: p = **355** dollars.
#watch Watch out
The reciprocal of −5/11 is −11/5. The sign stays. Only the fraction is turned around.
#check Check yourself
Go forward with your number: $355 − $25 = $330, 3/5 of $330 is $198, and $198 + $14 = $212.
#sum Remember
- First clear what is added outside of the parentheses.
- Then multiply by the reciprocal.
- Clear the number inside last.
- In a story, the parentheses hold the whole after a change.`,
  ia: `
# Many solutions
An inequality such as x + 95 < 20 has many solutions. Solve it like an equation: add or subtract the same number on **both sides** until the letter is alone. The sign stays as it is.
#example Example 1: Subtract
x + 95 < 20. Subtract 95: **x < −75**. All numbers less than −75 are solutions, also −75.5.
#example Example 2: Add
n − 70 ≥ −100. Add 70: **n ≥ −30**. Here −30 itself is a solution, too.
#example Example 3: The letter stands on the right
150 > k + 40. Subtract 40: 110 > k. Read it from the letter: k is less than 110, so **k < 110**.
#example Example 4: Subtract a negative number
t − (−80) ≤ 15 is the same as t + 80 ≤ 15. So **t ≤ −65**.
#example Example 5: The greatest integer
Which is the greatest integer that makes x + 15.2 < 48.7 true? x < 33.5, so it is 33. For x ≤ 33 it would be 33, too. But for x < 33 it would be 32, because 33 itself does not fit.
#example Example 6: Two inequalities at once
How many integers are solutions of both x + 45 < 80 and x − 12 ≥ 9?
1. The first one: x < 35.
2. The second one: x ≥ 21.
3. The integers from 21 to 34 fit both. 34 − 21 = 13, and with the first one that makes **14** integers.
#watch Watch out
Count with care: from 21 to 34 there are 14 integers, not 13. Both ends count.
#check Check yourself
Take one number from your solutions and one that is not. The first one must make the inequality true, and the second one must not.
#sum Remember
- Add or subtract the same number on both sides.
- This never turns the sign around.
- ≤ and ≥ take the number in, and < and > leave it out.
- If the letter stands on the right, read from the letter.`,
  ga: `
# Solve first, then draw
The solutions of an inequality can be shown on a number line.
1. Get the letter alone.
2. Draw a circle at the number: **open** for < and >, **closed** for ≤ and ≥.
3. Draw the arrow: to the right for greater numbers, and to the left for lesser ones.
#example Example 1: Closed, to the right
x − 40 ≥ −10. Add 40: **x ≥ 30**. The circle at 30 is closed, because 30 is a solution.
#example Example 2: Open, to the left
n + 35 < 15. Subtract 35: n < −20. The circle at −20 is open, and the arrow goes to the left.
#example Example 3: The letter on the right
−50 ≥ y − 20. Add 20: −30 ≥ y, and that is y ≤ −30. So the arrow goes to the **left**. Turn the inequality around before you draw.
#example Example 4: Between two integers
t + 20 > 42 1/2. So t > 22 1/2. The circle stands between 22 and 23. 23 is the first integer on the graph.
#example Example 5: Check a graph
For x + 25 ≤ 40, somebody draws an open circle at 15 and an arrow to the left. The solutions are x ≤ 15. So the arrow is right, but the circle must be closed.
#example Example 6: A missing number, and a new inequality
The graph of x + a > 15 has an open circle at −25 and an arrow to the right. What is the least integer that makes x + a > 30 true?
1. At the circle, both sides are equal: −25 + a = 15. So a = 40.
2. The new inequality: x + 40 > 30, so x > −10.
3. −10 does not fit, so the least integer is **−9**.
#watch Watch out
The sign and the arrow look alike only if the letter stands on the left.
#check Check yourself
Take a number under the arrow and put it into the first inequality. It must be true.
#sum Remember
- Solve first, and draw the last line.
- Open: < or >. Closed: ≤ or ≥.
- Greater: to the right. Less: to the left.`,
  so: `
# Does it make it true?
A **solution** is a number that makes the inequality true. To test a number, put it in place of the letter, work out that side, and compare.
#example Example 1: One test
Is −20 a solution of −5x > 90? −5 × (−20) = 100, and 100 > 90 is true. Yes. Is −18 a solution? −5 × (−18) = 90, and 90 > 90 is not true. No.
#example Example 2: Equal sides
Is −15 a solution of 4n ≤ −60? 4 × (−15) = −60, and −60 ≤ −60 is true. With ≤ and ≥, equal sides are fine.
#example Example 3: Two steps
Is 6 a solution of 20 − 15k ≥ −70? 15 × 6 = 90, and 20 − 90 = −70. −70 ≥ −70 is true. Yes.
#example Example 4: How many of these?
Integers: −30, −26, −24, −20. How many make 3y + 10 < −62 true? The sides are −80, −68, −62 and −50. Only −80 and −68 are less than −62. So there are 2.
#example Example 5: Both must be true
Is 25 a solution of t − 10 > 12 and of −2t > −40? 15 > 12 is true, but −50 > −40 is not. So 25 does not fit both.
#example Example 6: All integers that fit both
Which integers make both 4x > −50 and x + 30 < 38 true? What is their sum?
1. 4 × (−12) = −48 fits, but 4 × (−13) = −52 does not. So x is −12 or greater.
2. x + 30 < 38: x must be less than 8. So x is 7 or less.
3. The integers from −12 to 7: the numbers from −7 to 7 add up to 0. −8, −9, −10, −11 and −12 are left.
4. Their sum is **−50**.
#watch Watch out
−48 is greater than −50. With negative numbers, the number nearer to 0 is the greater one.
#check Check yourself
Test the last number that fits, and the next one that should not fit any more.
#sum Remember
- Put the number in, in parentheses if it is negative.
- Compare the two sides.
- < and > need a real difference. ≤ and ≥ allow equal sides.
- "Both" means: each of the two must be true.`,
  gl: `
# Read the graph
The graph shows all the solutions at once. The arrow never ends.
- Open circle: the number is left out.
- Closed circle: the number is taken in.
#example Example 1: Words for the graph
"n is not less than −30" means n can be −30 or greater: **n ≥ −30**. Closed circle, arrow to the right.
"At most" and "not greater than" mean ≤. "More than" means >. "Below" and "fewer than" mean <.
#example Example 2: A story
"It never got as warm as 25 degrees." So every temperature was less than 25: open circle at 25, arrow to the left.
#example Example 3: The number stands first
20 ≥ k says: 20 is greater than or equal to k. So k ≤ 20, and the arrow goes to the left.
#example Example 4: Integers on the graph
The graph has an open circle at 15 and an arrow to the right. The least integer on it is 16, because 15 is left out. With a closed circle it would be 15. And for x > 15 1/2, it is 16, too.
#example Example 5: Move the graph
Add 20 to every number of x < −12. Each number moves 20 to the right, so the circle moves, too: y < 8. Open stays open, and the arrow keeps its side.
#example Example 6: A graph and a second rule
A graph has a closed circle at −18 and an arrow to the right. How many integers on it are also less than −9 1/2?
1. The graph shows x ≥ −18. So −18 is the first integer.
2. Less than −9 1/2: the last one is −10.
3. From −18 to −10 there are −10 − (−18) + 1 = **9** integers.
#watch Watch out
"Not less than" sounds like "less", but it means greater than or equal to.
#check Check yourself
Take a number under the arrow, and ask if the sentence is true for it. Then do the same with the number at the circle.
#sum Remember
- "At least", "not less than": ≥, closed, to the right.
- "At most", "not greater than": ≤, closed, to the left.
- "More than", "above": >, open. "Less than", "below": <, open.`,
  im: `
# When the sign turns around
2 < 3 is true. Multiply both sides by −1: −2 and −3. Now −2 > −3. So:
**If you multiply or divide both sides by a negative number, turn the sign around.**
With a positive number, the sign stays.
#example Example 1: Divide by a negative number
−20x < 7,000. Divide by −20 and turn the sign around: **x > −350**.
#example Example 2: The other side is negative
15n ≥ −450. Divide by 15: n ≥ −30. The sign stays. It only matters what you divide **by**.
#example Example 3: Multiply
k ÷ (−30) ≤ 4. Multiply by −30 and turn the sign around: **k ≥ −120**.
#example Example 4: Decimals and fractions
- −1.5m > 90: divide by −1.5, so m < −60.
- −3/11 y ≥ 9: multiply by −11/3, so y ≤ −33.
#example Example 5: Where does it turn?
−14t > −70: you divide by −14, so it turns: t < 5. 14t > −70: you divide by 14, so it stays: t > −5.
#example Example 6: Two inequalities at once
How many integers are solutions of both −14x < 120 and 13x < 30?
1. −14x < 120: 120 ÷ 14 is between 8 and 9. So x is greater than a number between −9 and −8. The least integer is −8.
2. 13x < 30: 30 ÷ 13 is between 2 and 3. So the greatest integer is 2.
3. From −8 to 2, there are 2 − (−8) + 1 = **11** integers.
#watch Watch out
Do not turn the sign because of a negative number on the other side. In 15n ≥ −450, nothing turns.
#check Check yourself
Test one of your solutions in the first inequality. For x > −350, take 0: −20 × 0 = 0, and 0 < 7,000 is true.
#sum Remember
- Multiply or divide by a positive number: the sign stays.
- By a negative number: < becomes >, and ≤ becomes ≥.
- Adding and subtracting never turn the sign.`,
  gm: `
# Draw the last line
1. Get the letter alone: multiply or divide both sides.
2. If you do it with a negative number, turn the sign around.
3. Draw the graph of the **last** line.
#example Example 1: It turns
−5x ≤ 100. Divide by −5 and turn the sign around: **x ≥ −20**. Closed circle at −20, arrow to the right.
#example Example 2: It stays
15n < −180. Divide by 15: n < −12. Open circle at −12, arrow to the left.
#example Example 3: Multiply
y ÷ (−11) > 2. Multiply by −11: y < −22. Open circle at −22, arrow to the left.
#example Example 4: Between two integers
−14t ≥ −91. Divide by −14: t ≤ 6 1/2. The closed circle stands halfway between 6 and 7.
#example Example 5: Which inequality?
A graph has an open circle at 15 and an arrow to the right: x > 15. Does −13x < −195 belong to it? Divide by −13 and turn the sign: x > 15. Yes. And 13x < 195 gives x < 15. No.
#example Example 6: The number at the letter is missing
The graph shows the solutions of kx ≤ −90. It has a closed circle at 18 and an arrow to the right. Which number is k?
1. At the circle, both sides are equal: k × 18 = −90. So k = −5.
2. Test the arrow: −5x ≤ −90 gives x ≥ 18. The sign turns, and the arrow goes to the right. It fits: **k = −5**.
#watch Watch out
The sign in the first inequality does not show the side of the arrow. In −5x ≤ 100, you see ≤, but the arrow goes to the right.
#check Check yourself
Take a number under the arrow. Put it into the first inequality. It must be true.
#sum Remember
- Solve first, and draw then.
- Negative factor or divisor: the sign turns around.
- At the circle, both sides of the inequality are equal.`,
  iw: `
# At least, at most
Many stories do not ask for one number, but for all the numbers that are enough.
- "at least" means ≥, and "at most" means ≤
- "more than" means >, and "fewer than" or "below" means <
#example Example 1: How many boxes?
One box holds 200 pens. For 900 pens, 200b ≥ 900, so b ≥ 4.5. There are no half boxes: **5 boxes** are needed.
#example Example 2: How many tickets?
One ticket costs $28. A class can spend at most $600. 28t ≤ 600, and 600 ÷ 28 is a little more than 21. So 21 tickets are possible. Here you round **down**: for 22 tickets, the money is not enough.
#example Example 3: Shared equally
20 friends share the money from a sale. Each one wants at least $50. m ÷ 20 ≥ 50, so m ≥ 1,000.
#example Example 4: It gets less
An account starts at $0, and $15 are taken out every day. The balance must stay above −$240. −15d > −240. Divide by −15 and turn the sign around: d < 16.
#example Example 5: How many more?
A player has −70 points and needs more than 90 points to win. −70 + p > 90, so p > 160.
#example Example 6: Some are there already
One shelf holds 60 books. A library has 1,300 books and 15 shelves. At least how many more shelves does it need?
1. s more shelves make 15 + s shelves. They must hold all books: 60(15 + s) ≥ 1,300.
2. 1,300 ÷ 60 is a little more than 21. So 22 shelves are needed in all.
3. 22 − 15 = **7** more shelves.
#watch Watch out
First ask what the number means. Boxes, buses and shelves are rounded up, so that everything fits. Things you buy with your money are rounded down.
#check Check yourself
Test your answer and the number next to it. One must fit, and the other one must not.
#sum Remember
- Find the word for the sign: at least, at most, more than, below.
- Solve the inequality.
- For things that you can only count, think about rounding up or down.`,
  io: `
# One step, and maybe a turn
To solve an inequality with one step, **undo** what happens to the letter.
- It is added: subtract. It is subtracted: add.
- It is multiplied: divide. It is divided: multiply.
Only multiplying or dividing by a **negative** number turns the sign around.
#example Example 1: Multiply by a negative number
x ÷ (−20) ≥ 30. Multiply by −20 and turn the sign around: **x ≤ −600**.
#example Example 2: Add
n − 75 < −200. Add 75: n < −125. The sign stays.
#example Example 3: The letter on the right
−390 < −13k. Divide by −13 and turn the sign around: 30 > k. Read it from the letter: k < 30.
#example Example 4: Decimals
−2.5y ≥ 120. Divide by −2.5: y ≤ −48.
#example Example 5: The least integer
What is the least integer that makes 13m > −200 true? −200 ÷ 13 is between −16 and −15. So m is greater than that, and the least integer is −15.
#example Example 6: The same solutions
x ÷ (−14) < 5 and x + a > −25 have the same solutions. Which number is a?
1. Solve the first one: multiply by −14 and turn the sign around. x > −70.
2. The second one must give x > −70, too. At −70, both sides are equal: −70 + a = −25.
3. So a = −25 + 70 = **45**.
#watch Watch out
Subtracting does not turn the sign, also if you subtract a great number. In n + 75 < 10, n < −65 still has <.
#check Check yourself
Test a solution in the first inequality. If it does not fit, look for a sign that should have turned.
#sum Remember
- Undo one step on both sides.
- × or ÷ with a negative number: turn the sign.
- + and −: never turn it.
- If two inequalities have the same solutions, they have the same number at the circle.`,
  go: `
# One graph, many inequalities
Different inequalities can have the same solutions. Then they have the same graph.
#example Example 1: The same graph
x + 25 > 5 gives x > −20. And −5x < 100 gives **x > −20**, too, because the sign turns around. Both have an open circle at −20 and an arrow to the right.
#example Example 2: From the inequality to the graph
n ÷ (−3) ≥ 10. Multiply by −3 and turn the sign around: n ≤ −30. Closed circle at −30, arrow to the left.
#example Example 3: Find the mistake
For −17x > −340, somebody draws an open circle at 20 and an arrow to the right. Solve it: x < 20. The circle is right, but the arrow must go to the **left**.
#example Example 4: A missing number
The graph of x + ___ ≤ 13 has a closed circle at 40. At the circle, both sides are equal: 40 + ___ = 13. So the missing number is −27.
#example Example 5: Which one has the same graph?
−16t ≤ −400 gives t ≥ 25. t + 30 ≥ 55 gives t ≥ 25, too. But t + 30 ≤ 55 gives t ≤ 25: the circle is the same, and the arrow is not.
#example Example 6: Two missing numbers
A graph has an open circle at −25 and an arrow to the left. It shows the solutions of x + a < 15, and also of bx > 200. What is a + b?
1. At the circle, both sides are equal: −25 + a = 15, so a = 40.
2. −25 × b = 200, so b = −8. The sign turns around: −8x > 200 gives x < −25. It fits.
3. a + b = 40 + (−8) = **32**.
#watch Watch out
Two inequalities can have the same circle and still two different graphs. Look at the arrow, too.
#check Check yourself
Put a number under the arrow into both inequalities. Both must be true.
#sum Remember
- Solve every inequality before you compare.
- Compare three things: the number, the circle, the arrow.
- At the circle, both sides are equal. That helps you to find a missing number.`,
  i2: `
# Two steps, one sign
Solve an inequality with two steps like an equation.
1. Clear the number that stands alone. The sign stays.
2. Multiply or divide to get the letter alone. With a **negative** number, turn the sign around.
#example Example 1: It turns
−5x + 40 ≤ 790. Subtract 40: −5x ≤ 750. Divide by −5: **x ≥ −150**.
#example Example 2: It stays
15n − 80 > −230. Add 80: 15n > −150. Divide by 15: n > −10.
#example Example 3: A division
k ÷ (−11) + 30 ≥ 32. Subtract 30: k ÷ (−11) ≥ 2. Multiply by −11: k ≤ −22.
#example Example 4: A fraction
−3/8 y − 20 < 10. Add 20: −3/8 y < 30. Multiply by −8/3: y > −80.
#example Example 5: Parentheses
−20(m − 6) > 140. Divide by −20: m − 6 < −7. Add 6: m < −1.
#example Example 6: What must be left?
Ana has $400 for a party. The room costs $65, and each guest costs $14. At least $50 must be left. What is the greatest number of guests?
1. The money that is left: 400 − 65 − 14g. So 335 − 14g ≥ 50.
2. Subtract 335: −14g ≥ −285. Divide by −14 and turn the sign around: g ≤ 285 ÷ 14.
3. 14 × 20 = 280, so 285 ÷ 14 is a little more than 20. The greatest number is **20** guests.
#watch Watch out
Turn the sign only in the step where you multiply or divide by a negative number, not when you subtract.
#check Check yourself
Test the answer and the next number. 20 guests: $400 − $65 − $280 = $55 are left. 21 guests: only $41 are left.
#sum Remember
- First clear the number, then the factor.
- Negative factor: the sign turns around.
- "For the first time" or "at least" asks for the least number. "At most" asks for the greatest one.`,
  g2: `
# Two steps to the graph
1. Clear the number that stands alone.
2. Divide or multiply. With a negative number, turn the sign around.
3. Draw the last line.
#example Example 1: Open, to the left
−20x − 50 > 350. Add 50: −20x > 400. Divide by −20: **x < −20**. Open circle at −20, arrow to the left.
#example Example 2: Closed, to the right
14n + 30 ≥ −250. Subtract 30: 14n ≥ −280. So n ≥ −20. Closed circle at −20, arrow to the right.
#example Example 3: Between two integers
−10t + 25 < 190. Subtract 25: −10t < 165. Divide by −10: t > −16.5. The circle stands halfway between −17 and −16.
#example Example 4: Check a graph
For −15y − 20 ≤ 100, somebody draws a closed circle at −8 and an arrow to the left. Solve it: −15y ≤ 120, so y ≥ −8. The arrow must go to the right.
#example Example 5: A missing number
The graph of 3x + ___ < 20 has an open circle at 15. At the circle, both sides are equal: 45 + ___ = 20. So the number is −25.
#example Example 6: The number at the letter is missing
The graph of ax + 30 ≤ −70 has a closed circle at 20 and an arrow to the right. Which number is a?
1. At the circle, both sides are equal: 20a + 30 = −70.
2. 20a = −100, so a = **−5**.
3. Test the arrow: −5x ≤ −100 gives x ≥ 20. The sign turns, so the arrow goes to the right. It fits.
#watch Watch out
Do not read the side of the arrow from the first line. It can turn around on the way.
#check Check yourself
Take 0, if it is not the number at the circle. Is the first inequality true for 0? Then 0 must lie under the arrow.
#sum Remember
- Solve in two steps, then draw.
- Open for < and >, closed for ≤ and ≥.
- At the circle, both sides are equal.`,
  i3: `
# Make it short first
A long inequality becomes an easy one if you **simplify** it first.
1. Expand the parentheses: the factor multiplies every term inside.
2. Put like terms together.
3. Solve it with two steps.
#example Example 1: Like terms
10x − 40 − 30x < 360. 10x − 30x = −20x. So −20x − 40 < 360, and −20x < 400. Divide by −20: **x > −20**.
#example Example 2: Parentheses
−15(n + 4) + 20 ≥ 110. Expand: −15n − 60 + 20 = −15n − 40. So −15n ≥ 150, and n ≤ −10.
#example Example 3: Both
14(k − 2) − 24k > 72. Expand: 14k − 28 − 24k = −10k − 28. So −10k > 100, and k < −10.
#example Example 4: The first mistake
−20(m − 3) + 5 < 125. Step 1: −20m + 65 < 125. Step 2: −20m < 60. Step 3: m < −3. The first mistake is in Step 3: the sign must turn around, so m > −3.
#example Example 5: A story
A party costs $90 for the room. Each guest costs $13 for food and $4 for drinks. At most $500 can be paid. 90 + 13g + 4g ≤ 500, so 17g ≤ 410. 410 ÷ 17 is a little more than 24, so 24 guests are possible.
#example Example 6: A perimeter
A rectangle is 15 longer than it is wide. Its perimeter must be less than 141. What is the greatest whole number for the width?
1. The width is w, and the length is w + 15. 2w + 2(w + 15) < 141.
2. Expand and put together: 4w + 30 < 141. So 4w < 111.
3. 111 ÷ 4 = 27.75, so w < 27.75. The greatest whole number is **27**.
#watch Watch out
Expanding, adding and subtracting never turn the sign. Only the last step can do it.
#check Check yourself
Put your number into the **first** line. Mistakes in the steps are found there.
#sum Remember
- Expand, put together, clear the number, divide.
- Turn the sign only if you divide or multiply by a negative number.
- In stories, think about the greatest or the least whole number.`,
  g3: `
# From a long line to a simple graph
A long inequality can have a very simple graph. Make it short, solve it, and draw the last line.
#example Example 1: Parentheses
−5(x + 10) + 30 ≥ 80. Expand: −5x − 50 + 30 = −5x − 20. So −5x ≥ 100, and **x ≤ −20**. Closed circle at −20, arrow to the left.
#example Example 2: Like terms
15n + 40 − 28n < −90. 15n − 28n = −13n. So −13n < −130. Divide by −13 and turn the sign around: n > 10. Open circle at 10, arrow to the right.
#example Example 3: Between two integers
−10(k − 3) + 15 > −120. Expand: −10k + 45 > −120, so −10k > −165, and k < 16.5. The open circle stands halfway between 16 and 17.
#example Example 4: Find the inequality
A graph shows x ≥ −14. Does 200 ≥ 30 − 12x + 2 belong to it? Put the letter first: −12x + 32 ≤ 200, so −12x ≤ 168, and x ≥ −14. Yes.
#example Example 5: Find the mistake
For 14(y − 2) − 20y ≤ 62, somebody draws a closed circle at −15 and an arrow to the left. Solve it: −6y − 28 ≤ 62, so −6y ≤ 90, and y ≥ −15. The arrow must go to the right.
#example Example 6: A missing number in the parentheses
The graph shows the solutions of −20(x + b) + 5x > 40. It has an open circle at −16 and an arrow to the left. Which number is b?
1. At the circle, both sides are equal: −20(−16 + b) − 80 = 40.
2. Add 80: −20(−16 + b) = 120. Divide by −20: −16 + b = −6.
3. So b = −6 + 16 = **10**.
#watch Watch out
The −50 and the 30 in Example 1 are like terms. Put them together before you go to the other side.
#check Check yourself
Test a number under the arrow in the first line, with all its parentheses.
#sum Remember
- Expand, put like terms together, solve, draw.
- Only the last line shows the side of the arrow.
- At the circle, both sides are equal. So you can find a missing number there.`,
}, {
  ga: { "Example 1: Closed, to the right": ray(30, false, 1), "Example 2: Open, to the left": ray(-20, true, -1) },
  gl: { "Example 1: Words for the graph": ray(-30, false, 1), "Example 2: A story": ray(25, true, -1) },
  gm: { "Example 1: It turns": ray(-20, false, 1), "Example 2: It stays": ray(-12, true, -1) },
  go: { "Example 1: The same graph": ray(-20, true, 1), "Example 2: From the inequality to the graph": ray(-30, false, -1) },
  g2: { "Example 1: Open, to the left": ray(-20, true, -1), "Example 2: Closed, to the right": ray(-20, false, 1) },
  g3: { "Example 1: Parentheses": ray(-20, false, -1), "Example 2: Like terms": ray(10, true, 1) },
});
