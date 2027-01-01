// Grade 5 Topic 2: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

const grid = (ks: number[], more: object = {}): CountPic => ({ kind: "dgrid", n: 100, ks, ...more });

/** 2.6.1, in Metric or US units: each version has its own numbers. */
const wp = (u: { d: string; m: string; l: string }, a: number) => lesson(`
# From a story to an equation
A word problem is a small story with a question at the end. The calculation is often the easy part. The hard part is to find out what happens in the story. For that you need a plan.
# A plan in four steps
1. Read the whole story. What do you know? What is asked?
2. Draw it. A bar for each amount is enough.
3. Write an equation and solve it. Line up the points.
4. Look back. Is the answer sensible, and does it answer the question?
# Add or subtract?
- Parts are put together: add. How much is it in all?
- A part is taken away: subtract. How much is left, or how far is it still?
- Two amounts are compared: subtract. How much heavier, how much farther?
Do not trust one single word. "More" can mean add or subtract. "She has 2 more than I do" tells about her, so you add to find hers. "How many more does she have?" asks for the difference, so you subtract.
#example Example 1: What is left?
A tank had ${a}.5 ${u.l} of water. A farmer used 7.625 ${u.l}. How many ${u.l} are left?
1. A part is taken away, so subtract.
2. Give both numbers three places: ${a}.500 and 7.625.
3. ${a}.5 − 7.625 = **${a - 8}.875** ${u.l}.
#example Example 2: Two steps
A small sack weighs 4.85 ${u.m}. A big sack weighs 1.375 ${u.m} more. How many ${u.m} do they weigh together?
1. First find the big sack: 4.85 + 1.375 = 6.225 ${u.m}.
2. Now add both sacks: 4.85 + 6.225 = **11.075** ${u.m}.
The 1.375 is not a sack. It only tells how much heavier the big sack is.
#example Example 3: Out and in
A cart carries 50.4 ${u.m} of sand. It drops off 12.75 ${u.m} and then picks up 3.625 ${u.m}.
1. Follow the story in its order: first take away, then add.
2. 50.4 − 12.75 = 37.65
3. 37.65 + 3.625 = **41.275** ${u.m}
#example Example 4: How much more fits?
A shelf can hold 40 ${u.m}. A box on it weighs 9.75 ${u.m}, and a second box is 2.125 ${u.m} lighter. How many more ${u.m} can the shelf hold?
1. The second box: 9.75 − 2.125 = 7.625 ${u.m}.
2. Both boxes: 9.75 + 7.625 = 17.375 ${u.m}.
3. What is still free: 40 − 17.375 = **22.625** ${u.m}.
The question asks about the shelf, so the weight of the boxes is not yet the answer. Always read the question once more at the end.
#watch Watch out
- "2.125 ${u.m} lighter" is not the weight of the box. It is a difference.
- Do not stop after the first step. Ask: is this what the question wants?
- Line up the points, not the last digits. 40 is 40.000.
#check Check yourself
Round every number to a whole number and go through the story again. In example 4 that is 10 and 8 on a shelf for 40, so about 22 ${u.m} are free. Then put your answer into the story and see if everything fits.
#sum Remember
- Find out what happens: put together, take away or compare.
- When an amount is told by a comparison, find that amount first.
- Estimate, and read the question again at the end.`);

export const INTRO2 = {
  // ---- 2.1.1 ----
  ap: lesson(`
# Find friends first
Try to add 6.37 + 4.8 + 2.63 in your head. From left to right that is hard work. But look at 6.37 and 2.63. The parts after the point, 37 hundredths and 63 hundredths, make 100 hundredths. That is exactly 1 whole!
Numbers like these are friends. When you add friends first, the rest is easy. But are you allowed to change the order? Yes, and two properties of addition tell you why.
# Two properties that help
The Commutative Property of Addition says: you can change the order.
4.8 + 2.63 = 2.63 + 4.8
The Associative Property of Addition says: you can change the grouping. The numbers stay in their order, and only the parentheses move.
(6.37 + 4.8) + 2.63 = 6.37 + (4.8 + 2.63)
In both cases the sum stays the same. Think of three bags of apples. It does not matter which two bags you empty into the basket first.
How can you tell them apart? Read the numbers from left to right on both sides. Is the order different? Then it is the Commutative Property. Is the order the same, but the parentheses are in another place? Then it is the Associative Property.
#example Example 1: Three numbers
6.37 + 4.8 + 2.63
1. Look for friends: 37 and 63 hundredths make 100 hundredths.
2. Add them: 6.37 + 2.63 = 9. That is 6 and 2, and 1 more from the hundredths.
3. Add the last number: 9 + 4.8 = **13.8**.
# How to find friends
Look at the last digits first. They must make 10: 7 and 3, 6 and 4, 5 and 5. The digits before them must make 9, because 1 more comes over: 3 and 6 in 37 and 63.
- Tenths: 0.2 and 0.8
- Hundredths: 0.41 and 0.59
- Thousandths: 0.785 and 0.215
#example Example 2: Four numbers
1.785 + 3.46 + 4.215 + 2.54
1. 785 and 215 thousandths make 1 whole: 1.785 + 4.215 = 6.
2. 46 and 54 hundredths make 1 whole: 3.46 + 2.54 = 6.
3. 6 + 6 = **12**
#example Example 3: How many points are missing?
A gymnast has 7.35, 8.4 and 8.65 points. She wants 33 points after four events. How many points does she need in the last one?
1. What does she have? The friends are 7.35 and 8.65: together 16.
2. 16 + 8.4 = 24.4
3. What is missing to 33? 33 − 24.4 = **8.6** points.
#watch Watch out
- Do not lose the new whole. 6.37 + 2.63 is 9, not 8.
- 4.8 means 4 and 8 tenths. It is not 0.48.
- Use every number once. Cross out the numbers you have added.
#check Check yourself
Add once more in another order. The sum must be the same.
#sum Remember
- You can add in any order and in any grouping.
- Friends have parts after the point that make 1 whole.
- Add the friends first, then the rest.`),

  // ---- 2.1.2 ----
  cp: lesson(`
# Make it easy, then make it right
A game costs $5.96 and a card costs $3.47. Would you like to add 5.96 + 3.47? Adding 6 is much nicer, and 5.96 is almost 6. Compensation is this trick: change a number a little so that it is easy, and then make up for the change.
# Adding: give and take
Think of two glasses of water. If you pour a little from one glass into the other, there is still as much water as before.
5.96 needs 0.04 to be 6. Take it from the other number:
- 5.96 + 0.04 = 6
- 3.47 − 0.04 = 3.43
So 5.96 + 3.47 is the same as 6 + 3.43. What you add to one number, you take from the other.
#example Example 1: Add
5.96 + 3.47
1. Give 0.04 to 5.96, and take 0.04 from 3.47.
2. 6 + 3.43 = **9.43**
Or fix it at the end: 6 + 3.47 = 9.47. That is 0.04 too much, so take it back: 9.43.
# Subtracting: both the same way
A difference is the distance between two numbers. If both numbers move by the same amount in the same direction, the distance stays the same. Your age and your friend's age both grow by 1 each year, but the difference never changes.
So when you subtract, add the same amount to both numbers.
#example Example 2: Subtract
8.25 − 3.97
1. 3.97 needs 0.03 to be 4. Add 0.03 to both numbers.
2. 8.28 − 4 = **4.28**
Or fix it at the end: 8.25 − 4 = 4.25. You took away 0.03 too much, so add it back: 4.28.
#example Example 3: Thousandths
12.6 − 4.995
1. Take away 5: 12.6 − 5 = 7.6.
2. 5 is 0.005 more than 4.995. Add it back: **7.605**.
#example Example 4: The same trick again and again
You buy 4 pens for $1.97 each and pay with a $10 bill. How much change do you get?
1. Pretend that each pen costs $2. Then 4 pens cost $8, and $2 are left.
2. But each pen costs $0.03 less, and there are 4 pens. That is 4 times $0.03, so $0.12.
3. You get that back, too: **$2.12**.
#watch Watch out
- For a sum, the changes go in opposite directions. For a difference, they go in the same direction.
- After you took away too much, add back. Do not take away again.
- From 3.97 to 4 is 0.03, not 0.3. Count up: 3.97, 3.98, 3.99, 4.
#check Check yourself
Was your easy number too big or too small? Then you know if the real answer must be a little less or a little more.
#sum Remember
- Sum: add to one number, take from the other.
- Difference: add the same to both numbers.
- Or use the easy number first and fix the answer at the end.`),

  // ---- 2.1.3 ----
  pr: lesson(`
# Rules you can trust
A property is a rule that is true for all numbers, small or big, whole or decimal. In this chapter you use the properties of addition to see if two sides are equal, often without adding anything.
# What you may change
- The order: 2.4 + 5.17 = 5.17 + 2.4
- The grouping: (2.4 + 5.17) + 1.6 = 2.4 + (5.17 + 1.6)
- Both together: 2.4 + 5.17 + 1.6 = (1.6 + 2.4) + 5.17
You can also put two addends together: 2.4 and 1.6 make 4, so 4 + 5.17 is equal, too.
# What you may not change
- The sign. 2.4 + 5.17 and 5.17 − 2.4 are not equal.
- The order when you subtract. 5.17 − 2.4 is not the same as 2.4 − 5.17.
- The place of the point. 5.17 is not 0.517.
- The numbers. No addend may be lost, and none may be used twice.
#example Example 1: Is it equal?
Which one has the same value as 3.29 + 0.6 + 7.08?
- 7.08 + (3.29 + 0.6) has the same three numbers, all added. It is equal.
- 7.08 + (3.29 − 0.6) has a minus sign. It is not equal.
- 7.08 + 3.29 + 6 has 6 and not 0.6. It is not equal.
You do not need to add. Just check the numbers and the signs.
#example Example 2: A long sum
14 + 2.3 + 6 + 0.7
1. The whole numbers first: 14 + 6 = 20.
2. Now the friends: 2.3 + 0.7 = 3.
3. 20 + 3 = **23**
#example Example 3: Find the missing number
5.35 + 1.9 + 3.65 = (1.9 + ___) + 2
1. Which numbers are on both sides? Only 1.9. Cover it.
2. On the left there is still 5.35 + 3.65 = 9.
3. So the rest of the right side must make 9, too: ___ + 2 = 9.
4. The missing number is **7**.
The 2 looks new, but it is a piece of the 9.
#example Example 4: Find a mistake
A student writes 4.85 + 2.7 + 1.15 = 7.7. Is that right?
1. The friends: 4.85 + 1.15 = 6. The student forgot the new whole and used 5.
2. 6 + 2.7 = **8.7**
#watch Watch out
- A question can ask which equation is NOT true. Then three are true, and you look for the one that is wrong.
- Same numbers are not enough. The signs must be plus everywhere.
- 85 and 15 hundredths make 1 whole more. Do not forget it.
#check Check yourself
Cross out the numbers that are on both sides. What is left on the two sides must have the same value.
#sum Remember
- When you only add, order and grouping do not matter.
- When you subtract, the order matters.
- Use each number once, with its point in the same place.`),

  // ---- 2.2.1 ----
  er: lesson(`
# About how much?
You are in a store with $50. Do your things cost too much? You do not need the exact total. You need to know about how much it is, and fast. That is an estimate.
An estimate also protects you from mistakes. If your exact answer is far from the estimate, something went wrong.
# Round first, then calculate
To round to the nearest whole number, look at the tenths.
- 0, 1, 2, 3 or 4 tenths: the whole number stays.
- 5, 6, 7, 8 or 9 tenths: go up to the next whole number.
To round to the nearest tenth, look at the hundredths in the same way.
Only then add or subtract the easy numbers.
#example Example 1: A sum
Estimate 46.72 + 18.39 to the nearest whole number.
1. 46.72 has 7 tenths, so it rounds up to 47.
2. 18.39 has 3 tenths, so it stays 18.
3. 47 + 18 = **65**
#example Example 2: A difference, to the nearest tenth
Estimate 9.468 − 3.734.
1. 9.468 has 6 hundredths: it rounds up to 9.5.
2. 3.734 has 3 hundredths: it rounds down to 3.7.
3. 9.5 − 3.7 = **5.8**
#example Example 3: Is the answer reasonable?
Someone writes 52.83 + 6.4 = 53.47. Can that be right?
1. Estimate: 53 + 6 = 59.
2. 53.47 is far from 59, so it is not reasonable.
3. What happened? The points were not lined up: 6.4 was added as if it were 0.64.
#example Example 4: How good is the estimate?
Three things cost $8.27, $4.85 and $6.79. How far is the estimate from the exact total?
1. The estimate: 8 + 5 + 7 = 20 dollars.
2. The exact total: 8.27 + 4.85 + 6.79 = 19.91 dollars.
3. The difference: 20 − 19.91 = **0.09** dollars, only 9 cents.
Some prices went up and some went down. That is why the estimate is so good.
#example Example 5: Go backward
Two numbers were rounded to whole numbers, and the estimate of the sum is 31. One number is 12.8. What could the other one be?
1. 12.8 rounds to 13.
2. 31 − 13 = 18, so the other number rounds to 18.
3. It can be 17.5 or a little more, up to just under 18.5. For example, 17.62 or 18.3 would fit.
#watch Watch out
- Do not just drop the digits after the point. 46.72 is nearer to 47 than to 46.
- Do not find the exact answer and round it at the end. Round each number first.
- Use the place the question names: whole number, tenth or dollar.
#check Check yourself
Compare each rounded number with the real one. To the nearest whole number, they are never more than 0.5 apart. To the nearest tenth, they are never more than 0.05 apart.
#sum Remember
- Round each number, then add or subtract.
- The digit to the right of the place decides.
- Compare the exact answer with the estimate.`),

  // ---- 2.2.2 ----
  eb: lesson(`
# Numbers that are easy to see
How far is 4.27? It is just past 4.25. And 1.74 is just before 1.75. Numbers like 4.25 and 1.75 are benchmarks. A benchmark is a number that is easy to think about, and that you use in place of a harder one.
The benchmarks in this chapter are the whole numbers and the quarter, the half and the three quarters between them:
3, 3.25, 3.5, 3.75, 4, 4.25 and so on
Think of quarters. One quarter is $0.25, two are $0.50 and three are $0.75.
#example Example 1: Find the closest benchmark
Which benchmark is closest to 3.27?
1. The neighbors are 3.25 and 3.5.
2. 3.27 is 0.02 from 3.25, but 0.23 from 3.5.
3. The closest benchmark is **3.25**.
Rounding to a tenth gives 3.3 and rounding to a whole number gives 3. Both are farther away.
#example Example 2: Add with benchmarks
Estimate 4.27 + 1.74.
1. 4.27 is close to 4.25, and 1.74 is close to 1.75.
2. 4.25 + 1.75 = **6**. One quarter and three quarters make a whole.
#example Example 3: Subtract with benchmarks
Estimate 7.52 − 2.23.
1. 7.52 is close to 7.5, and 2.23 is close to 2.25.
2. 7.5 − 2.25 = **5.25**
The exact answer is 5.29. The estimate is only 0.04 away.
# Benchmarks or whole numbers?
Two friends estimate 2.48 + 3.76.
- One rounds to whole numbers: 2 + 4 = 6.
- One uses benchmarks: 2.5 + 3.75 = 6.25.
The exact sum is 6.24. The first estimate is 0.24 away, the second only 0.01. To see which estimate is closer, find the distance of each one from the exact sum. The smaller distance wins.
#example Example 4: Find a number that fits
With benchmarks, the sum of three numbers is about 8. Two of the numbers are 2.77 and 1.49. Could the third one be 3.73 or 4.02?
1. The benchmarks of the two numbers are 2.75 and 1.5: together 4.25.
2. 8 − 4.25 = 3.75, so the third number must be close to 3.75.
3. 3.73 is close to it, but 4.02 is not. It can be **3.73**.
#watch Watch out
- The benchmark after 0.75 is the next whole number: 3.98 is close to 4.
- 0.25 is one quarter. 0.025 is much less.
- An estimate is not the exact answer. If the question asks for an estimate, use the benchmarks.
#check Check yourself
Put your finger on a number line. Is there no other benchmark that is nearer?
#sum Remember
- Benchmarks: whole numbers, quarters, halves and three quarters.
- Take the closest one for each number, then add or subtract.
- The estimate with the smaller distance from the exact answer is closer.`),

  // ---- 2.3.1 ----
  ab: lesson(`
# See the sum
When you add with a picture, you can see what really happens to the digits. Each big square is one whole. It has 10 strips, and each strip is one tenth. Each strip has 10 small squares, and each of them is one hundredth.
So one whole is 100 small squares. A number like 1.56 is 1 whole square, 5 strips and 6 small squares, or simply 156 small squares.
The first number is blue. The number you add is orange.
#example Example 1: Read the picture
What sum does this picture show?
1. Blue: 1 whole square, 5 strips and 6 small squares. That is 1.56.
2. Orange fills the second square: 44 small squares. In the third square there are 34 more. Together 78 small squares, so 0.78.
3. All together: 2 whole squares and 34 small squares.
1.56 + 0.78 = **2.34**
# Why we regroup
Now add the same numbers place by place.
1. Hundredths: 6 and 8 are 14 hundredths. Ten of them make a strip, so that is 1 tenth and 4 hundredths.
2. Tenths: 5 and 7 and the new one are 13 tenths. Ten of them make a whole square, so that is 1 whole and 3 tenths.
3. Wholes: 1 and the new one are 2.
Regrouping is not a trick. It only means: ten small ones are traded for one big one.
#example Example 2: Too many in one place
What number is 1 whole, 13 tenths and 16 hundredths?
1. 16 hundredths are 1 tenth and 6 hundredths. Now there are 14 tenths.
2. 14 tenths are 1 whole and 4 tenths. Now there are 2 wholes.
3. The number is **2.46**.
#example Example 3: How many more?
35 small squares are shaded. How many more must be shaded to show 1.2?
1. 1.2 is 120 small squares.
2. 120 − 35 = 85, so **85** more.
#example Example 4: Two colors, and still more
The blue part is 0.94 and the orange part is 0.38. How many more small squares must be shaded to show 1.8?
1. What is there already? 94 + 38 = 132 small squares.
2. What do you want? 1.8 is 180 small squares.
3. 180 − 132 = **48** more.
If each square stands for $1, then each small square is 1 cent. The question is the same.
#watch Watch out
- A strip is 0.1, and a small square is 0.01. Do not mix them up.
- 1.8 is 180 small squares, not 18.
- The orange part can begin in one square and go on in the next one. Count both pieces.
#check Check yourself
Count the full squares. If two of them are full, the sum must be 2 or more.
#sum Remember
- 10 small squares make a strip, and 10 strips make a whole.
- Count wholes, strips, then small squares.
- For "how many more", add what is there first, then subtract it from what you want.`, {
    "Example 1: Read the picture": grid([100, 56, 0], { k2: [0, 44, 34] }),
    "Example 4: Two colors, and still more": grid([94, 0], { k2: [6, 32] }),
  }),

  // ---- 2.3.2 ----
  sb: lesson(`
# See what is taken away
The shaded part of the picture is the number you start with. The part that is crossed out is taken away. What is shaded and not crossed out is left: that is the difference.
Each big square is one whole, each strip is a tenth, and each small square is a hundredth.
#example Example 1: Read the picture
Which subtraction does the picture show?
1. Shaded: 2 whole squares, 1 strip and 5 small squares. That is 2.15.
2. Crossed out: 15 in the last square and 53 in the one before it. Together 68 small squares, so 0.68.
3. Left: 1 whole square and 47 small squares.
2.15 − 0.68 = **1.47**
# When there are not enough hundredths
You want to take 8 hundredths from 2.15, but there are only 5. What now? Break up a strip! One tenth is 10 hundredths. Nothing is lost, the number only has another form.
- 4.3 is 4 wholes and 3 tenths.
- It is also 4 wholes, 2 tenths and 10 hundredths.
And if there is no strip? Then break up a whole square first. It gives 10 strips, and one of the strips gives 10 small squares.
- 6 is 6 wholes.
- It is also 5 wholes, 9 tenths and 10 hundredths.
#example Example 2: Place by place
2.15 − 0.68
1. Break up a strip: 2 wholes, 0 tenths and 15 hundredths. 15 − 8 = 7 hundredths.
2. There are 0 tenths now, but you need 6. Break up a whole: 1 whole and 10 tenths. 10 − 6 = 4 tenths.
3. 1 whole is left. The answer is 1.47.
#example Example 3: How many must go?
1.32 is shaded. How many small squares must be crossed out to leave 0.57?
1. 1.32 is 132 small squares, and 0.57 is 57.
2. 132 − 57 = **75** must be crossed out.
#example Example 4: Leave one half
1.24 is shaded, and 38 small squares are crossed out. How many more must be crossed out so that half of the shaded part is left?
1. All: 124 small squares. Half of 124 is 62.
2. So 62 must be crossed out in all.
3. 38 are crossed out already: 62 − 38 = **24** more.
Take half of what was shaded at the start, not half of what is left now.
#watch Watch out
- One tenth is 10 hundredths, not 1 hundredth.
- When you break up a strip, there is one strip less. Do not count it twice.
- Never turn the digits around. In 5 − 8 you cannot take 5 from 8. Regroup!
#check Check yourself
Put the crossed-out part back: 1.47 and 0.68 together must make 2.15 again.
#sum Remember
- Shaded is the start, crossed out is taken away, the rest is the difference.
- 1 whole = 10 tenths, and 1 tenth = 10 hundredths.
- Not enough in one place? Regroup from the place to its left.`, {
    "Example 1: Read the picture": grid([100, 100, 15], { x: [0, 53, 15] }),
    "Example 4: Leave one half": grid([100, 24], { x: [14, 24] }),
  }),

  // ---- 2.4.1 ----
  ad: lesson(`
# The point is the anchor
You already know how to add whole numbers: ones under ones, tens under tens. With decimals it is the same. There is only one more rule: put the points under each other. Then every digit is in the right place by itself.
Why does it matter? In 7.6 the 6 means tenths. In 12.847 the 7 means thousandths. You cannot add tenths and thousandths together, just as you cannot add dimes and pennies without changing them.
# Zeros help you
7.6 has one place after the point, and 12.847 has three. Write zeros at the end so that both have three places: 7.600 and 12.847. These zeros do not change the number.
A whole number has its point after the ones, even if you do not see it: 45 is 45.000.
#example Example 1: 7.6 + 12.847
1. Write 7.600 under 12.847, point under point.
2. Thousandths: 7 and 0 are 7. Hundredths: 4 and 0 are 4.
3. Tenths: 8 and 6 are 14. Write 4 and regroup 10 tenths as 1 whole.
4. Ones: 2 and 7 and 1 are 10. Write 0 and regroup 1 ten. Tens: 1 and 1 are 2.
7.6 + 12.847 = **20.447**
#example Example 2: Three numbers
45 + 8.36 + 0.975
1. Write them as 45.000, 8.360 and 0.975.
2. Add from the right, place by place.
45 + 8.36 + 0.975 = **54.335**
#example Example 3: What went wrong?
A student adds 7.6 and 12.847 and gets 12.923. What is the mistake?
1. The student wrote the last digits under each other: the 6 of 7.6 under the 7 of 12.847. The points were not lined up.
2. So 7.6 was added as if it were 0.076: 12.847 + 0.076 = 12.923.
An estimate shows the mistake at once. 8 and 13 are about 21, and 12.923 is far from it.
#example Example 4: Each one is more than the one before
A child saves $6.45 in week 1. In week 2 and in week 3 the child saves $0.85 more than in the week before. How much is that in three weeks?
1. Week 2: 6.45 + 0.85 = 7.30.
2. Week 3: 7.30 + 0.85 = 8.15.
3. Together: 6.45 + 7.30 + 8.15 = **21.90** dollars.
Write down every week. The third one is $0.85 more than the second, not more than the first.
#watch Watch out
- Line up the points, not the last digits.
- When a place makes 10 or more, regroup. Do not drop the 1.
- 45 is 45.000, not 0.045.
#check Check yourself
Round to whole numbers and add in your head. Is your answer close to that?
#sum Remember
- Points under points.
- Fill up with zeros at the end.
- Add from the right and regroup.`),

  // ---- 2.4.2 ----
  cs: lesson(`
# Working toward a target
Until now you got two numbers and found the sum. Now it is the other way around: you know the sum, and you look for the numbers. That is what you do when you want to spend exactly $10, or when a runner wants to reach an exact time.
# Look at the last digits
Which two of these numbers have a sum of 6.3? 2.46, 3.94, 3.84, 2.56
You could add all the pairs, and there are six of them. But the last digits save time. 6.3 is 6.30, so the hundredths must make 0 or 10.
- 2.46 and 3.84: 6 and 4 make 10. Possible!
- 2.46 and 3.94: 6 and 4 make 10. Possible, too.
- 2.46 and 2.56: 6 and 6 make 12. No.
Now test: 2.46 + 3.94 = 6.40 is too much, but 2.46 + 3.84 = 6.30. That is the pair **2.46 and 3.84**.
#example Example 1: One number is missing
What must you add to 3.66 to get 9.2?
1. The missing part is the sum minus the part you know.
2. 9.20 − 3.66 = **5.54**
3. Check: 3.66 + 5.54 = 9.20.
#example Example 2: Three numbers
Three things cost exactly $20 together. Two of them cost $6.35 and $4.80. What does the third one cost?
1. The two together: 6.35 + 4.80 = 11.15.
2. 20 − 11.15 = **8.85** dollars.
#example Example 3: The closest sum
Which sum is closest to 7.5? A sum of 7.492 is 0.008 away. A sum of 7.51 is 0.01 away. So 7.492 is closest.
Closest can be a little less or a little more. Only the distance counts.
#example Example 4: Keep the sum
5.48 + 3.72 = 9.2. The first number changes to 6.1. What must the second one be, so that the sum stays 9.2?
1. The two numbers must still make 9.2.
2. 9.2 − 6.1 = **3.1**
The first number got 0.62 more, so the second one gets 0.62 less.
#example Example 5: Two clues
Two numbers have a sum of 8.6, and one is 1.4 more than the other. Is it 5.2 and 3.4, or 5 and 3.6?
1. The sum: 5.2 + 3.4 = 8.6 and 5 + 3.6 = 8.6. Both pairs fit.
2. The difference: 5.2 − 3.4 = 1.8 does not fit. 5 − 3.6 = 1.4 fits.
3. The numbers are **5 and 3.6**.
A pair is right only if it fits both clues.
#watch Watch out
- Good last digits are only a hint. Always add to be sure.
- To find a missing part, subtract. Do not add the target.
- With two clues, test both of them.
#check Check yourself
Add the numbers you chose. Do you get the target exactly?
#sum Remember
- The last digits tell you which pairs are possible.
- Missing part = sum minus the known parts.
- Closest means the smallest distance.`),

  // ---- 2.4.3 ----
  ca: lesson(`
# A sentence with a hole
An addition sentence is a true statement, like 4.18 + 5.32 = 9.5. If one number is missing, you can find it, because both sides must have the same value.
Think of a bar. The whole bar is the sum. It has two parts. When you know the whole and one part, the other part is what is left. So you subtract.
#example Example 1: One part is missing
4.18 + ___ = 9.5
1. The whole is 9.5, and the known part is 4.18.
2. 9.50 − 4.18 = **5.32**
It makes no difference if the hole is first or second: ___ + 4.18 = 9.5 has the same answer.
#example Example 2: Three parts
2.75 + ___ + 1.4 = 8.625
1. Put the known parts together: 2.75 + 1.4 = 4.15.
2. Take them from the whole: 8.625 − 4.15 = **4.475**.
#example Example 3: A sum on both sides
2.7 + 0.65 = ___ + 1.2
1. The left side is complete: 2.7 + 0.65 = 3.35.
2. The right side must be 3.35, too. So ___ + 1.2 = 3.35.
3. 3.35 − 1.2 = **2.15**
The equal sign does not mean "here comes the answer". It means that both sides are worth the same, like a balanced scale.
#example Example 4: One digit is missing
3.□8 + 2.45 = 6.13
1. The hole is a digit, so think again: 6.13 − 2.45 = 3.68.
2. Compare with 3.□8. The digit is 6.
3. Check: 3.68 + 2.45 = 6.13.
#example Example 5: The same hole
2.35 + ___ = 6.1 and ___ + 3.35 = 7.1. Is the same number missing?
1. The first one: 6.1 − 2.35 = 3.75.
2. The second one: 7.1 − 3.35 = 3.75. Yes!
The known part grew by 1, and the sum grew by 1. So the missing part stays the same.
#example Example 6: Two sentences, two numbers
A + 2.35 = 6.8 and A + B = 10.2. What is B?
1. Only one of the sentences has just one unknown number. Start there: A = 6.8 − 2.35 = 4.45.
2. Write 4.45 for A in the other one: 4.45 + B = 10.2.
3. B = 10.2 − 4.45 = **5.75**
#watch Watch out
- Do not add the numbers you see. The hole is a part, so subtract.
- The sum of the left side is not yet the answer when there is a number next to the hole.
- Line up the points: 9.5 is 9.50.
#check Check yourself
Put your number into the hole and add. Is the sentence true now?
#sum Remember
- Missing part = whole minus the known parts.
- Both sides of the equal sign have the same value.
- With two sentences, begin with the one that has only one unknown.`),

  // ---- 2.5.1 ----
  sd: lesson(`
# Line up, fill up, regroup
Subtracting decimals needs three habits. Line up the points. Fill up with zeros. Regroup when the digit on top is too small. If you do these three things, every subtraction works, even with long numbers.
#example Example 1: 9 − 2.375
1. 9 is a whole number: write 9.000. Now there is something to subtract from.
2. You cannot take 5 thousandths from 0. There are no hundredths and no tenths to open, so open one of the 9 wholes.
3. 1 whole is 9 tenths, 9 hundredths and 10 thousandths. So 9.000 is 8 wholes, 9 tenths, 9 hundredths and 10 thousandths.
4. Subtract: 10 − 5 = 5, 9 − 7 = 2, 9 − 3 = 6 and 8 − 2 = 6.
9 − 2.375 = **6.625**
#example Example 2: Big numbers
504.2 − 168.75
1. Fill up: 504.20 − 168.75.
2. Subtract from the right and regroup where you must.
504.2 − 168.75 = **335.45**
An estimate: 504 and 169 are about 335 apart. That fits.
#example Example 3: Take away more than once
18 − 2.65 − 2.65 − 2.65
1. 18 − 2.65 = 15.35
2. 15.35 − 2.65 = 12.7
3. 12.7 − 2.65 = **10.05**
Go step by step. Or add what you take away, 7.95 in all, and subtract it once: 18 − 7.95 = 10.05.
# Two famous mistakes
For 30.8 − 1.42, these answers are wrong:
- 1.66: the last digits were lined up, not the points.
- 31.42: in each place the smaller digit was taken from the larger one, whatever was on top. The answer is even greater than 30.8!
The right way: 30.80 − 1.42 = 29.38.
#example Example 4: Find the second part first
A three-part race takes 95.5 seconds. Part 1 takes 33.4 seconds, and part 2 is 1.25 seconds faster. How long is part 3?
1. Faster means less time: 33.4 − 1.25 = 32.15 seconds for part 2.
2. Parts 1 and 2 together: 33.4 + 32.15 = 65.55 seconds.
3. The rest is part 3: 95.5 − 65.55 = **29.95** seconds.
The 1.25 is not the time of a part. It only tells the difference between two parts.
#watch Watch out
- 9 is 9.000, not 0.009.
- Never turn the digits around. Regroup.
- When you open a whole, there is one whole less.
#check Check yourself
Add the answer and the number you took away: 6.625 + 2.375 = 9. You must get the first number back.
#sum Remember
- Points under points, zeros at the end.
- Regroup from the left when the top digit is too small.
- Check by adding.`),

  // ---- 2.5.2 ----
  cd: lesson(`
# How far apart?
The difference of two numbers tells how far apart they are on a number line. You find it by taking the smaller number from the greater one. In this chapter you know the difference, and you look for the numbers.
#example Example 1: Find the pair
Which two numbers have a difference of 2.35? 7.8, 5.45, 5.35, 8.8
1. Start with the greatest number and take away 2.35: 8.8 − 2.35 = 6.45. It is not in the list.
2. Next: 7.8 − 2.35 = 5.45. It is in the list!
3. The pair is **7.8 and 5.45**.
#example Example 2: Less and greater
Which number is 1.25 less than 6.4? And which is 1.25 greater?
1. Less means go left on the number line: 6.40 − 1.25 = **5.15**.
2. Greater means go right: 6.40 + 1.25 = **7.65**.
# Two sides
A runner needs 12.3 seconds. The time of a friend is 0.4 seconds different. What is the friend's time? There are two possible answers. The friend can be faster, 11.9 seconds, or slower, 12.7 seconds. "Different" does not say which one.
So test an answer in both directions before you say no.
#example Example 3: The closest difference
Which pair has a difference closest to 1.6?
- 9.204 − 7.6 = 1.604: that is 0.004 away.
- 8.95 − 7.4 = 1.55: that is 0.05 away.
The first pair is closer. A difference can be a little more or a little less than the target.
#example Example 4: Compare through a third one
Ben has 2.4 points more than Zoe. Max has 1.35 points less than Zoe. What is the difference between Ben and Max?
1. Draw a line and put Zoe in the middle.
2. Ben is 2.4 to the right of Zoe. Max is 1.35 to the left.
3. From Max to Ben you walk over both pieces: 2.4 + 1.35 = **3.75** points.
And if Max also has more than Zoe, 1.35 more? Then both are on the right side. The piece from Max to Ben is only 2.4 − 1.35 = **1.05** points.
You never need to know Zoe's points. The picture tells you if you must add or subtract.
#watch Watch out
- "1.25 less than 6.4" starts at 6.4. Do not subtract 6.4 from 1.25.
- "Difference" in the question does not always mean subtract. Look at the line first.
- 0.4 different is not 0.04 different.
#check Check yourself
Subtract the smaller number of your pair from the greater one. Do you get the difference you were given?
#sum Remember
- The difference is a distance on the number line.
- Less goes left, greater goes right.
- On two sides of a number, add the distances. On the same side, subtract them.`),

  // ---- 2.5.3 ----
  ss: lesson(`
# Whole, part, part
Every subtraction sentence tells the same story: there is a whole, a part is taken away, and a part is left.
whole − part taken away = part left
For example, 8.1 − 4.65 = 3.45. When one of the three numbers is missing, first ask: is it the whole or a part?
- The whole is missing: add the two parts.
- A part is missing: subtract the other part from the whole.
#example Example 1: The whole is missing
___ − 2.6 = 4.75
1. The hole is in the first place, so it is the whole.
2. The parts are 2.6 and 4.75. Put them back together: 2.60 + 4.75 = **7.35**.
3. Check: 7.35 − 2.6 = 4.75.
#example Example 2: The part taken away is missing
8.1 − ___ = 3.45
1. The whole is 8.1, and 3.45 is left.
2. What was taken away? 8.10 − 3.45 = **4.65**.
There is a minus sign in both examples. But in the first one you add, and in the second one you subtract. So do not just copy the sign.
#example Example 3: Something on both sides
9.2 − ___ = 1.5 + 2.25
1. Work out the side without a hole: 1.5 + 2.25 = 3.75.
2. Now it is 9.2 − ___ = 3.75, a part is missing.
3. 9.2 − 3.75 = **5.45**
And 7.3 − 2.85 = ___ − 1.4? The left side is 4.45. On the right the whole is missing, so add: 4.45 + 1.4 = **5.85**.
#example Example 4: One digit is missing
9.4 − 2.□6 = 6.64
1. The part taken away is 9.40 − 6.64 = 2.76.
2. So the missing digit is 7.
#example Example 5: Undo a mistake
Someone wants to subtract 1.85 from a number, but adds it by mistake and gets 12.3. What is the correct answer?
1. Find the number at the start. 1.85 was added, so undo it: 12.3 − 1.85 = 10.45.
2. Now do what was planned: 10.45 − 1.85 = **8.6**.
You took away 1.85 two times: once to undo the mistake, and once to do it right. If someone subtracts by mistake, you add two times.
#watch Watch out
- A minus sign does not always mean that you subtract. Find the whole first.
- The whole is the greatest of the three numbers.
- When you undo a mistake, do not stop at the number at the start.
#check Check yourself
Put your number into the hole and subtract. Is the sentence true?
#sum Remember
- Whole missing: add the parts.
- Part missing: whole minus the other part.
- Work out the full side first when both sides have calculations.`),

  // ---- 2.5.4 ----
  as: lesson(`
# Plus and minus in one line
A piggy bank gets money and loses money. So a line like 7.5 − 2.25 + 1.6 has both signs. In which order do you work? There are only two rules.
1. Parentheses come first.
2. Then go from left to right, one step at a time.
#example Example 1: Left to right
7.5 − 2.25 + 1.6
1. 7.50 − 2.25 = 5.25
2. 5.25 + 1.60 = **6.85**
Do not add 2.25 and 1.6 first! The plus sign says that 1.6 comes in, not that it goes out.
#example Example 2: The same numbers with parentheses
7.5 − (2.25 + 1.6)
1. The parentheses first: 2.25 + 1.6 = 3.85.
2. 7.5 − 3.85 = **3.65**
Now both numbers go out. That is why the answer is smaller.
#example Example 3: A longer line
10.4 + 3.75 − 6.08 − 1.2
1. 10.4 + 3.75 = 14.15
2. 14.15 − 6.08 = 8.07
3. 8.07 − 1.2 = **6.87**
Write every result down. Then a small mistake does not get lost.
# A sign belongs to its number
The sign in front of a number tells what happens to it. You can move a number if you take its sign with it: 9.6 − 4.35 + 0.4 is the same as 9.6 + 0.4 − 4.35. That is 10 − 4.35, and you can do it in your head: 5.65.
#example Example 4: Money in, money out
A club has $24.50. It pays $8.75 for balls and then earns $6.40 with cookies. How much does it have now?
1. Pays means minus, and earns means plus: 24.50 − 8.75 + 6.40.
2. 24.50 − 8.75 = 15.75, and 15.75 + 6.40 = **22.15** dollars.
#example Example 5: How much greater?
How much greater is 12.6 − (5.4 − 1.35) than 12.6 − 5.4 − 1.35?
1. The first one: 5.4 − 1.35 = 4.05, and 12.6 − 4.05 = 8.55.
2. The second one: 12.6 − 5.4 = 7.2, and 7.2 − 1.35 = 5.85.
3. The difference: 8.55 − 5.85 = **2.7**.
Is that a surprise? It is 1.35 two times. In the first one you take away 1.35 less than 5.4, so you end 1.35 higher than 7.2. In the second one you end 1.35 lower.
#watch Watch out
- Plus does not come before minus. The one farther left comes first.
- Parentheses after a minus sign change the answer. Never leave them out.
- Line up the points in every step.
#check Check yourself
Use easy numbers and go along the line again. For example 1 that is 7.5 − 2.25 + 1.5 = 6.75. The answer 6.85 is close to it, so it is reasonable.
#sum Remember
- Parentheses first, then from left to right.
- Each sign belongs to the number after it.
- To compare two lines, find both values first.`),

  // ---- 2.6.1 ----
  wp: wp({ d: "kilometers", m: "kilograms", l: "liters" }, 36),
};
/** 2.6.1, US units */
export const INTRO2_US = wp({ d: "miles", m: "pounds", l: "gallons" }, 45);
