// Grade 5 Topic 4: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

const squares = (ks: number[]): CountPic => ({ kind: "dgrid", n: 100, ks });
const grid = (a: number, b: number): CountPic => ({ kind: "mgrid", a, b });
const area = (left: number[], top: number[], show: number[]): CountPic => ({ kind: "amodel", top, side: left[0] + left[1], show, wide: true, left });

/** 4.4.3, in Metric or US units: each version has its own numbers. */
type Story = { d: string; m: string; m1: string; l: string; walk: [string, number, string]; pear: [string, string, string]; tank: [string, number, string, string, string]; dog: [string, number, string, string]; box: [number, string, string, string, string, number, string]; week: [string, string, string, string, string, string] };
const ww = (u: Story) => lesson(`
# Groups of decimals in real life
Bags of rice, water in buckets, a run every day: things often come in equal groups, and the amount in each group is a decimal. Equal groups mean multiplication. A story can hide more than one step, so make a plan before you calculate.
# A plan in four steps
1. Read the whole story. What is asked, and in which unit?
2. Find the equal groups: how many groups, and how much in each?
3. Write down each step and work it out.
4. Estimate to check the point. Then read the question again: did you answer it?
#example Example 1: Equal groups
A dog walks ${u.walk[0]} ${u.d} every day. How many ${u.d} does it walk in ${u.walk[1]} days?
There are ${u.walk[1]} equal groups: ${u.walk[1]} × ${u.walk[0]} = **${u.walk[2]}** ${u.d}.
#example Example 2: A price for each ${u.m1}
Pears cost $${u.pear[0]} per ${u.m1}. How much do ${u.pear[1]} ${u.m} cost?
The price is paid ${u.pear[1]} times: ${u.pear[1]} × $${u.pear[0]} = **$${u.pear[2]}**. A part of a ${u.m1} costs a part of the price.
#example Example 3: What is left?
A tank holds ${u.tank[0]} ${u.l} of water. ${u.tank[1]} watering cans with ${u.tank[2]} ${u.l} each are filled from it.
1. What is used: ${u.tank[1]} × ${u.tank[2]} = ${u.tank[3]} ${u.l}.
2. What is left: ${u.tank[0]} − ${u.tank[3]} = **${u.tank[4]}** ${u.l}.
#example Example 4: Times as much, and how much more
A cat weighs ${u.dog[0]} ${u.m}. A calf weighs ${u.dog[1]} times as much. How many more ${u.m} does the calf weigh?
1. The calf: ${u.dog[1]} × ${u.dog[0]} = ${u.dog[2]} ${u.m}.
2. How many more is a difference: ${u.dog[2]} − ${u.dog[0]} = **${u.dog[3]}** ${u.m}.
#example Example 5: The box weighs something, too
A box holds ${u.box[0]} jars. Each jar weighs ${u.box[1]} ${u.m}, and the empty box weighs ${u.box[2]} ${u.m}. How many ${u.m} do ${u.box[5]} full boxes weigh?
1. The jars in one box: ${u.box[0]} × ${u.box[1]} = ${u.box[3]}
2. One full box: ${u.box[3]} + ${u.box[2]} = ${u.box[4]}
3. All the boxes: ${u.box[5]} × ${u.box[4]} = **${u.box[6]}** ${u.m}
Every full box has its own empty box around the jars. So add the box first and multiply after that.
#example Example 6: Two kinds of days
On 4 days a boat sails ${u.week[0]} ${u.d} a day. On 3 more days it sails ${u.week[1]} ${u.d} more each day than before.
1. The first 4 days: 4 × ${u.week[0]} = ${u.week[2]}
2. One of the other days: ${u.week[0]} + ${u.week[1]} = ${u.week[3]}. The ${u.week[1]} is not the whole way of that day. It is only how much more.
3. The other 3 days: 3 × ${u.week[3]} = ${u.week[4]}
4. In all: ${u.week[2]} + ${u.week[4]} = **${u.week[5]}** ${u.d}
#watch Watch out
- "2 more than" means add. "2 times as much" means multiply.
- With boxes in a truck and bags in each box, there are three numbers to multiply. Do two of them first.
- Do not stop too early. The answer to step 1 is often one of the wrong answers.
#check Check yourself
Round every number and go through the story again. The estimate must be near your answer. Then look at the unit: does the question ask for ${u.d}, ${u.m}, ${u.l} or dollars?
#sum Remember
- Equal groups: multiply the number of groups by the amount in each.
- What is left and how much more: subtract.
- If each group has something extra, add it to one group before you multiply.`);

export const INTRO4 = {
  // ---- 4.1.1 ----
  pe: lesson(`
# A short way to write big powers
You know 10 × 10 × 10 = 1,000. There is a shorter way to write it: 10³. The small raised number is the exponent. It tells how many tens are multiplied. Scientists use powers of ten every day, because very big and very small numbers get easy with them.
- 10¹ = 10
- 10² = 100
- 10³ = 1,000
- 10⁴ = 10,000
Look at the zeros: the exponent is also the number of zeros.
# What happens to a decimal
When you multiply by 10, every digit gets ten times its value, so it moves one place to the left. On paper it looks as if the decimal point moves one place to the right. A power of ten does this again and again: the exponent tells how many places the point moves.
#example Example 1: Move the point
6.207 × 10²
1. The exponent is 2, so the point moves 2 places to the right.
2. 6.207 becomes 62.07 and then 620.7.
3. 6.207 × 10² = **620.7**
#example Example 2: The digits run out
0.58 × 10⁵
1. The point must move 5 places, but only two digits stand after it.
2. After 2 moves you have 58. Write a zero for each of the 3 other places.
3. 0.58 × 10⁵ = **58,000**
#example Example 3: Find the power
7.04 × ___ = 70,400
Count the places from the old point to the new one: 70.4, 704, 7,040, 70,400. That is 4 places, so the power is 10⁴. Do not count the zeros of 70,400. There are only two at the end, because two of the moves went past the digits 0 and 4.
#example Example 4: Use a power again
A power of ten turns 2.9 into 290. What does the power with an exponent 1 greater do to 0.046?
1. From 2.9 to 290 the point moves 2 places, so the first power is 10².
2. An exponent 1 greater: 10³.
3. 0.046 × 10³ = **46**
#example Example 5: Two powers in one line
3.2 × 10³ + 1.5 × 10²
Find each product first, then add: 3,200 + 150 = **3,350**. Each number keeps its own exponent.
#watch Watch out
- 10³ is not 10 × 3. It is 1,000, not 30.
- Writing zeros after a decimal changes nothing: 6.20700 is still 6.207. The point has to move.
- Multiplying by a power like 10² makes a number greater. If yours got smaller, the point went the wrong way.
#check Check yourself
Go back: move the point the same number of places to the left. You must get the number you started with.
#sum Remember
- The exponent tells how many tens are multiplied.
- The point moves that many places to the right.
- When the digits run out, write zeros.`),

  // ---- 4.1.2 ----
  pt: lesson(`
# From one sticker to a thousand
One sticker costs $0.35. How much do 1,000 stickers cost? You do not need a long calculation. Multiplying by 10, 100 or 1,000 only moves the digits to other places.
# Why the point moves
Ten tenths make 1 one, and ten ones make 1 ten. So when you multiply by 10, each digit moves one place to the left and is worth ten times as much. We see it as the decimal point moving one place to the right.
- times 10: 1 place
- times 100: 2 places
- times 1,000: 3 places
Count the zeros, and you know how far the point moves.
#example Example 1: Enough digits
52.614 × 100
100 has two zeros, so the point moves 2 places: 52.614 × 100 = **5,261.4**
#example Example 2: Write zeros
$0.35 × 1,000
1. The point moves 3 places, but only two digits stand after it.
2. After 2 places you have 35. Write a zero for the third place.
3. 1,000 stickers cost **$350**.
#example Example 3: Two factors
0.0086 × 10 × 100
The point moves 1 place and then 2 more, so 3 places in all. That is the same as × 1,000. The product is **8.6**. Do not add 10 and 100: times 110 is something else.
#example Example 4: How much more?
One bead costs $0.15. How much more do 1,000 beads cost than 10 beads?
1. 1,000 beads: $150.
2. 10 beads: $1.50.
3. How much more is a difference: $150 − $1.50 = **$148.50**.
#example Example 5: How many times as great?
How many times as great as 0.41 × 100 is 4.1 × 1,000?
1. Find both products: 0.41 × 100 = 41 and 4.1 × 1,000 = 4,100.
2. From 41 to 4,100 the point moves 2 places to the right.
3. So the second product is 100 times as great.
You can also think without the products. 4.1 is 10 times 0.41, and 1,000 is 10 times 100. Together that is 10 times 10.
#watch Watch out
- 52.61400 is not 100 times 52.614. Zeros at the end of a decimal change nothing.
- Going one place too far or not far enough is the most common mistake. Say it aloud: "100, two zeros, two places".
- The point moves to the right, because the number gets greater.
#check Check yourself
Think of a whole number near yours. 52.614 is about 50, and 50 × 100 = 5,000. So 5,261.4 makes sense, but 526.14 does not.
#sum Remember
- Count the zeros of 10, 100 or 1,000.
- Move the point that many places to the right.
- No digits left? Write zeros.`),

  // ---- 4.1.3 ----
  pm: lesson(`
# Be a detective
Somebody multiplied by a power of ten, and one number is missing. You can find it, because the point leaves a trail. Ask two questions: how far did the point move, and in which direction?
# The factor is missing
Compare the number at the start with the product and count the places.
#example Example 1: Which power?
7.06 × ___ = 70,600
The point goes from 7.06 to 70.6, 706, 7,060 and 70,600. That is 4 places, so the factor is 10,000, a 1 with four zeros.
# The number at the start is missing
Now go backward. Multiplying moved the point to the right, so going back moves it to the left.
#example Example 2: Go back
___ × 100 = 0.62
1. Times 100 moved the point 2 places to the right.
2. Go back 2 places to the left. There are not enough digits, so write zeros: 0.62, 0.062, 0.0062.
3. The missing number is **0.0062**. Check: 0.0062 × 100 = 0.62.
#example Example 3: Both sides have a power
5.6 × 10³ = ___ × 10²
1. Find the side you know: 5.6 × 10³ = 5,600.
2. The other side must be 5,600, too. Go back 2 places: 56.
3. The missing number is **56**. The right side has one ten less, so its number must be ten times as great.
#example Example 4: Two steps back
A number is multiplied by 100 and then by 10. The result is 38.5. Together the two steps moved the point 3 places, so go back 3 places: 38.5, 3.85, 0.385, **0.0385**.
#example Example 5: The same machine for two numbers
A machine multiplies every number by the same power of ten. It turns 0.93 into 93. Which number does it turn into 4.8?
1. Look at the pair you know. From 0.93 to 93 the point moves 2 places to the right, so the machine multiplies by 100.
2. 4.8 is what comes out. Go back 2 places to the left: **0.048**.
The first pair tells you the rule. The second pair uses it backward.
#watch Watch out
- Is the missing number at the start or at the end? At the start: go to the left. At the end: go to the right.
- When part of the change is done already, only the rest is missing. In 0.7 × 10 × ___ = 700 the 10 has moved the point 1 place. It moves 3 places in all, so 2 are missing: 100.
#check Check yourself
Put your number into the blank and multiply. Both sides must be equal.
#sum Remember
- Count the places the point moves to find the power.
- To find the number at the start, move the point back to the left.
- When both sides have a power, work out the side you know first.`),

  // ---- 4.2.1 ----
  es: lesson(`
# About how much?
You stand in a store with some money and three things in your basket. You do not need the exact total. You want to know: is it enough? An estimate is a quick answer that is near the exact one. It also shows whether an exact answer can be right.
# How to round
- Round a decimal to the nearest whole number. Look at the tenths: with 5 or more the ones go up, with less than 5 they stay.
- Round a two-digit number to the nearest ten.
- Then multiply in your head.
#example Example 1: One digit times a decimal
9 × 6.7
1. 6.7 is nearer to 7 than to 6.
2. 9 × 7 = **63**, so the product is about 63.
The exact product must lie between 9 × 6 = 54 and 9 × 7 = 63, because 6.7 lies between 6 and 7.
#example Example 2: Round both factors
63 × 8.2 is about 60 × 8 = **480**. Both factors were rounded down, so the exact product is more than 480. When both factors are rounded up, the exact product is less than the estimate.
#example Example 3: Back from an estimate
Somebody rounds a decimal to the nearest whole number, multiplies it by 4 and gets 48. Which decimal can it be: 11.3, 11.8 or 12.6?
1. Which whole number was used? 4 × 12 = 48, so it was 12.
2. Which decimal rounds to 12? 11.3 rounds to 11, and 12.6 rounds to 13. Only **11.8** fits.
#example Example 4: Is the money enough?
You have $44 and want 4 puzzles at $10.85 each. Is that enough?
Each puzzle costs less than $11, and 4 × 11 = 44. So all four cost less than $44: yes, it is enough. At $11.15 each the answer would be no, because each one would cost more than $11. You never needed the exact cost, but you did need to know if the price is above or below the rounded one.
#example Example 5: A plan with several steps
You have $90 and buy 3 books at $12.90 and 2 plants at $8.15. About how much is left?
1. The books: $12.90 is about $13, and 3 × 13 = 39.
2. The plants: $8.15 is about $8, and 2 × 8 = 16.
3. Together: 39 + 16 = 55 dollars.
4. What is left: 90 − 55 = 35, so about **$35**.
#watch Watch out
- $12.90 rounds to $13, not to $12. Do not just cut off the cents.
- "About how much is left" does not end with the cost. Subtract it from what you had.
- An estimate can be 10 or 20 away from the exact answer. An answer ten times as great is not near.
#check Check yourself
Is one factor a one-digit number? Then round the decimal down, round it up, and multiply both times. The exact product lies between the two results, and your estimate is the nearer one.
#sum Remember
- Round first, then multiply.
- Rounding down gives too little, rounding up gives too much.
- Use an estimate to check every exact product in this Topic.`),

  // ---- 4.3.1 ----
  bk: lesson(`
# See a decimal product
Before you multiply decimals with digits only, look at what happens with blocks or squares. Then you will know why the point stands where it stands.
# The blocks
- A flat is one whole.
- A rod is one tenth, 0.1. Ten rods make one flat.
- A small cube is one hundredth, 0.01. Ten small cubes make one rod.
So 0.38 is 3 rods and 8 small cubes.
# Equal groups
4 × 0.38 means 4 groups of 0.38. Here each square is one whole, and 38 hundredths are shaded in each one.
#example Example 1: Put the groups together
5 × 0.38
1. Rods: 5 × 3 = 15 rods. Small cubes: 5 × 8 = 40 small cubes.
2. Trade the small cubes: 40 small cubes are 4 rods. Now there are 19 rods.
3. Trade the rods: 10 rods are 1 flat, and 9 rods are left.
4. 1 flat and 9 rods are 1.9, so 5 × 0.38 = **1.9**.
#example Example 2: Fifteen tenths
15 rods are 15 tenths. That is 1.5, not 15! Ten of the tenths make 1 whole, and 5 tenths are left. If you ever get 15 for a few small parts, look at the picture: 5 squares that are not even half full can never make 15 wholes.
#example Example 3: How many groups?
How many groups of 0.15 make 1.05?
1. Think in hundredths: 105 small cubes, always 15 in a group.
2. 15, 30, 45, 60, 75, 90, 105: that is 7 groups.
3. Check: 7 × 0.15 = 1.05.
#example Example 4: How many blocks in the end?
3 groups of 6 rods and 7 small cubes are put together. After all possible trades, how many blocks are there?
1. The number: 3 × 0.67 = 2.01.
2. 2.01 is 2 flats, 0 rods and 1 small cube.
3. That is 2 + 0 + 1 = 3 blocks.
Before the trades there were 3 × 13 = 39 blocks. They show the same number. The digits of a number tell how many blocks are left when nothing more can be traded.
#watch Watch out
- Trade the small cubes first. They can make new rods, and then you may have ten rods.
- Do not forget the pieces that you traded. 40 small cubes become 4 rods, and these 4 rods are added to the others.
- Every square is one whole. A square with 38 small parts shaded is 0.38, not 38.
#check Check yourself
Use a whole number near by. 0.38 is less than one half, so 5 groups are less than 5 halves, which is 2 and a half. 1.9 fits.
#sum Remember
- Multiply the rods and the small cubes, then trade.
- 10 small cubes make 1 rod, and 10 rods make 1 flat.
- A decimal times a whole number is just equal groups.`, { "Equal groups": squares([38, 38, 38, 38]) }),

  // ---- 4.3.2 ----
  ar: lesson(`
# Cut a hard product into easy parts
56 × 3.4 looks hard. But 50 × 3 is easy, and 6 × 3 is easy, too. An area model is a rectangle that is cut into four easy parts. You already used it for whole numbers. With decimals it works in the same way.
# How to draw it
1. Split the two-digit number into tens and ones, and write them at the side.
2. Split the decimal into its places, and write them on top.
3. In each part, multiply the number at the side by the number on top.
4. Add the four parts.
# A finished model
This model shows 56 × 3.4. The side is 50 + 6 and the top is 3 + 0.4.
#example Example 1: The four parts
1. 50 × 3 = 150
2. 50 × 0.4 = 20, because 50 times 4 tenths is 200 tenths.
3. 6 × 3 = 18
4. 6 × 0.4 = 2.4, because 6 times 4 tenths is 24 tenths.
The sum is 150 + 20 + 18 + 2.4 = **190.4**.
#example Example 2: Only tenths and hundredths on top
58 × 0.67
1. Split 0.67 into 0.6 and 0.07.
2. The parts are 50 × 0.6 = 30, 50 × 0.07 = 3.5, 8 × 0.6 = 4.8 and 8 × 0.07 = 0.56.
3. Line up the points and add: 30 + 3.5 + 4.8 + 0.56 = **38.86**.
#example Example 3: A number is hidden
At the side stands 50, and the part next to it is 35. What stands on top?
50 times the hidden number is 35. 50 × 0.7 = 35, so the hidden number is **0.7**. A part is a product, and the number on top is one of its factors.
#example Example 4: Compare the parts
In the model for 56 × 3.4, how much greater is the greatest part than the smallest part?
1. The greatest part comes from the greater number at the side and the greater number on top: 50 × 3 = 150.
2. The smallest part comes from the smaller number at the side and the smaller number on top: 6 × 0.4 = 2.4.
3. The difference: 150 − 2.4 = **147.6**.
To answer it you need only two of the four parts, but you must know which ones.
#watch Watch out
- 6 × 0.4 is 2.4, not 24. Tenths times ones are tenths.
- There are four parts. If you add only the top row, the ones of the two-digit number are missing.
- Line up the points when you add. 150 is 150.0.
#check Check yourself
Estimate: 56 × 3.4 is about 60 × 3 = 180. 190.4 is near it. If one part looks wrong, multiply its side and its top once more.
#sum Remember
- Split both numbers by place value.
- Every number at the side is multiplied by every number on top.
- The sum of the four parts is the product.`, { "A finished model": area([50, 6], [3, 0.4], [150, 20, 18, 2.4]) }),

  // ---- 4.4.1 ----
  m1: lesson(`
# You already know how to do this
You can multiply 7 × 6,374. Then you can also multiply 7 × 6.374. The digits are the same. Only their value is different: 6.374 is 6,374 thousandths, so 7 groups of it are 7 times as many thousandths.
# The steps
1. Multiply as if there were no point.
2. Count the places after the point in the decimal.
3. Give the product the same number of places.
4. Estimate to check the point.
#example Example 1: Three places
7 × 6.374
1. Without the point: 7 × 6,374 = 44,618.
2. 6.374 has 3 places after the point.
3. The product gets 3 places, too: **44.618**.
4. Estimate: 7 × 6 = 42. That is near 44.618.
#example Example 2: How to regroup
4 × 2.86
1. 4 × 6 = 24. Write 4 and regroup 2.
2. 4 × 8 = 32, and the 2 makes 34. Write 4 and regroup 3.
3. 4 × 2 = 8, and the 3 makes 11.
4. That makes 1,144, and 2.86 has 2 places: **11.44**.
First multiply, then add the regrouped digit. Adding it before multiplying gives a wrong product.
#example Example 3: The same number again and again
2.35 + 2.35 + 2.35 is 3 groups of 2.35, so it is 3 × 2.35 = **7.05**. That is much shorter than adding.
#example Example 4: Back from a division
A number divided by 6 is 13.27. What is the number?
When you divide by 6, you make 6 equal parts, and each part is 13.27. Put the parts together again: 6 × 13.27 = **79.62**. Multiplication undoes division.
#example Example 5: One factor was wrong
Somebody should multiply 3.45 by 2 but multiplies by 8. How much too great is the product?
1. The long way: 8 × 3.45 = 27.6 and 2 × 3.45 = 6.9. The difference is 27.6 − 6.9 = 20.7.
2. The short way: 8 groups are 6 groups too many. 6 × 3.45 = **20.7**.
Both ways give the same, so you can use one to check the other.
#watch Watch out
- Do not forget the regrouped digits.
- A zero at the end can go: 8 × 72.65 is 581.20, the same as 581.2. Count the places first and leave out the zero after that.
- Do not add 7 and 6.374. The 7 tells how many groups there are.
#check Check yourself
Round the decimal to a whole number and multiply. If your product is about ten times as great or ten times as small, the point is in the wrong place.
#sum Remember
- Multiply the digits as with whole numbers.
- The product has as many places as the decimal.
- Estimate at the end.`),

  // ---- 4.4.2 ----
  mm: lesson(`
# Two rows, one point
86 × 5.07 needs more than one row, because 86 has tens and ones. You multiply by the ones, then by the tens, and add the two rows. The point waits until the end.
# The steps
1. Leave out the point and multiply the whole numbers.
2. The ones row: multiply by the ones.
3. The tens row: write a zero first, then multiply by the tens digit.
4. Add the rows. Then count the places of the decimal and set the point.
#example Example 1: Two places
86 × 5.07
1. Without the point it is 86 × 507.
2. The ones row: 6 × 507 = 3,042.
3. The tens row: 80 × 507 = 40,560. It ends in 0 because 80 is 8 tens.
4. The sum: 3,042 + 40,560 = 43,602.
5. 5.07 has 2 places: **436.02**. Estimate: 90 × 5 = 450. That is near.
#example Example 2: A zero in the middle
604 × 3.8 has only two rows, because 604 has no tens. 604 × 38 = 22,952, and 3.8 has 1 place: **2,295.2**. A number like 614 has three rows, and its hundreds row ends in two zeros.
#example Example 3: Use a product you know
86 × 507 = 43,602. Then 86 × 50.7 = **4,360.2**, because 50.7 has only 1 place. The digits stay, and the point follows the places.
#example Example 4: What does the forgotten zero cost?
Somebody finds 74 × 2.13 and forgets the zero in the tens row.
1. The right tens row is 70 × 2.13 = 149.1.
2. Without the zero it is 7 × 2.13 = 14.91.
3. The ones row is right. So the product is 149.1 − 14.91 = **134.19** too small.
The mistake turns 70 groups into 7 groups. That is why it is so big.
#example Example 5: A short way
13 × 4.7 + 87 × 4.7
Both products have the same factor, 4.7. 13 groups and 87 groups are 100 groups: 100 × 4.7 = **470**. Look at the numbers before you begin. Sometimes the short way is much easier.
#watch Watch out
- The 8 in 86 means 80. Without the zero in the tens row the product is far too small.
- Do not line up the points when you multiply. Line up the digits on the right, and set the point at the end.
- In the short way, add the groups, not the decimals. 13 × 4.7 + 87 × 4.7 is not 100 × 9.4.
#check Check yourself
Round both factors: 74 × 2.13 is about 70 × 2 = 140. The right product is 157.62. With the forgotten zero it is only 23.43, and the estimate shows at once that this is wrong.
#sum Remember
- One row for each digit of the whole number that is not 0. The tens row ends in one zero, the hundreds row in two.
- Add the rows, then set the point.
- An estimate finds a wrong point and a forgotten zero.`),

  // ---- 4.4.4 ----
  dp: lesson(`
# Break it up
How would you find 6 × 4.7 in your head? Many people think: 6 fours are 24, and 6 times 7 tenths is 42 tenths, which is 4.2. Together that is 28.2. They use the Distributive Property.
# What the property says
You may split one factor into parts. Then you multiply every part and add the products. 6 groups of 4.7 are 6 groups of 4 and 6 groups of 0.7. Nothing is lost, and nothing is added.
#example Example 1: Whole and tenths
6 × 4.7 = 6 × 4 + 6 × 0.7
1. 6 × 4 = 24
2. 6 × 0.7 = 4.2
3. 24 + 4.2 = **28.2**
#example Example 2: Three parts
4 × 8.35 = 4 × 8 + 4 × 0.3 + 4 × 0.05
32 + 1.2 + 0.2 = **33.4**. Each part is multiplied by 4, even the smallest one.
#example Example 3: A little less than a whole number
6 × 4.99
4.99 is 5 − 0.01. So take 6 groups of 5 and give back 6 times 0.01: 30 − 0.06 = **29.94**. This is a wonderful trick for prices.
#example Example 4: What is missing?
Somebody finds 7 × 5.3 as 35 + 0.3. How much is missing?
1. The 5 is multiplied by 7. That is right.
2. The 0.3 is there only once, but 7 of them are needed. So 6 of them are missing.
3. 6 × 0.3 = 1.8.
Check: 7 × 5.3 = 37.1, and 37.1 − 35.3 = 1.8. Only one part was multiplied. That is the most common mistake with this property.
#example Example 5: Read the property backward
5 × 6.4 + 5 × ___ = 65
1. Both products have the factor 5. Together they are 5 × (6.4 + ___).
2. 65 is 5 × 13, so 6.4 and the missing number make 13 together.
3. 13 − 6.4 = **6.6**
Check: 5 × 6.4 = 32 and 5 × 6.6 = 33. Together that is 65.
#watch Watch out
- Multiply every part. 6 × 4 + 0.7 is only 24.7.
- The part after the 4 in 4.7 is 0.7, not 7.
- When you rounded up to 5, you must subtract at the end, not add.
#check Check yourself
Add the parts: do they make the factor again? 4 + 0.7 is 4.7. Then estimate: 6 × 4.7 must be a little less than 6 × 5 = 30.
#sum Remember
- Split a factor, multiply every part, then add.
- Near a whole number, multiply the whole number and subtract.
- The same factor in two products can be taken together.`),

  // ---- 4.5.1 ----
  gr: lesson(`
# A part of a part
What is 0.3 × 0.8? It means 3 tenths of 8 tenths: a part of a part. So the product must be small, smaller than both factors. A grid shows how small.
# The grid
The big square is one whole. It has 10 columns and 10 rows, so each column is one tenth, and each row is one tenth, too. The 100 small squares are hundredths.
#example Example 1: Color and count
0.3 × 0.8
1. Color 3 columns blue. That is 0.3.
2. Color 8 rows yellow. That is 0.8.
3. Where both colors meet, the squares are green: 3 × 8 = 24 small squares.
4. Each small square is one hundredth, so 0.3 × 0.8 = **0.24**.
#example Example 2: The zero at the end
0.5 × 0.6 makes 30 green squares. 30 hundredths are 0.30, the same as **0.3**.
#example Example 3: Only a few squares
0.2 × 0.4 makes 8 green squares. 8 hundredths are **0.08**, not 0.8. The zero after the point shows that there are no full tenths.
#example Example 4: What has no color?
On the grid for 0.3 × 0.8, how much of the square has no color at all?
1. 3 columns are blue, so 7 columns have no blue.
2. 8 rows are yellow, so 2 rows have no yellow.
3. A square without color must be in one of the 7 columns and in one of the 2 rows: 7 × 2 = 14 small squares.
4. That is **0.14** of the whole square.
It is not 1 − 0.24. That would be everything that is not green, and it still has blue and yellow squares in it.
# Blue, yellow, green or no color
Look at the four kinds of squares in the picture: 24 are green, 6 are only blue, 56 are only yellow, and 14 have no color. Together they make 100. Can you find each kind?
#watch Watch out
- The small squares are hundredths. 24 of them are 0.24, not 2.4.
- Do not add the columns and the rows. 3 columns and 8 rows do not make 11 green squares.
- "Times" does not always make a number greater. A part of a part is smaller.
#check Check yourself
Compare the product with both factors. 0.24 is less than 0.3 and less than 0.8. If your product is greater than one of them, look at the point again.
#sum Remember
- Tenths times tenths are hundredths.
- The green squares show the product.
- The product of two numbers less than 1 is less than each of them.`, { "The grid": grid(3, 8) }),

  // ---- 4.6.1 ----
  gd: lesson(`
# More than one square
1.3 is more than one whole, so one grid is not enough. Take two squares. Each square is one whole.
# The picture for 1.3 × 0.6
13 columns are blue: all 10 columns of the first square and 3 columns of the second one. 6 rows are yellow on both squares. The green part shows the product.
#example Example 1: Count both squares
1.3 × 0.6
1. The first square: all columns are blue, so its 6 yellow rows are all green. That is 1 × 0.6 = 0.6.
2. The second square: 3 columns and 6 rows meet in 18 small squares. That is 0.3 × 0.6 = 0.18.
3. Together: 0.6 + 0.18 = **0.78**.
#example Example 2: Without a picture
1.8 × 0.9
18 tenths times 9 tenths is 18 × 9 = 162 hundredths, so the product is **1.62**. The two squares say the same: 0.9 in the first one and 0.72 in the second one.
#example Example 3: How much more?
How much more is 1.7 × 0.4 than 0.4?
1.7 × 0.4 is 1 × 0.4 and 0.7 × 0.4 more. So the answer is 0.7 × 0.4 = **0.28**. That is just the green part of the second square.
#example Example 4: Only a part is known
The first square is all blue, and both squares have 5 yellow rows. The green part of the second square is 0.35. What is the whole product?
1. In the first square, all columns are blue, so the 5 yellow rows are all green: 0.5.
2. Add the second square: 0.5 + 0.35 = **0.85**.
3. Which product is it? 0.35 is 0.7 × 0.5, so the second square has 7 blue columns. It is 1.7 × 0.5.
The first square is not all green. Only its yellow rows are.
#watch Watch out
- Do not forget the first square. 0.3 × 0.6 is only the second one.
- The yellow rows go across both squares.
- 6 rows of a whole square are 0.6, not 0.06. A row has 10 small squares.
#check Check yourself
1.3 is a little more than 1, so 1.3 × 0.6 must be a little more than 0.6. And because 0.6 is less than 1, the product must be less than 1.3. 0.78 fits both.
#sum Remember
- Each square is one whole, and all its small squares are hundredths.
- The first square gives 1 times the second factor.
- Add the green parts of both squares.`, { "The picture for 1.3 × 0.6": grid(13, 6) }),

  // ---- 4.6.2 ----
  av: lesson(`
# Two decimals, four parts
You know the area model for 56 × 3.4. Now both factors are decimals, like 3.7 × 2.4. The rectangle still has four parts. Split each factor into wholes and tenths.
# The model for 3.7 × 2.4
At the side stand 3 and 0.7, and on top stand 2 and 0.4.
#example Example 1: Fill in the parts
1. Wholes times wholes: 3 × 2 = 6
2. Wholes times tenths: 3 × 0.4 = 1.2
3. Tenths times wholes: 0.7 × 2 = 1.4
4. Tenths times tenths: 0.7 × 0.4 = 0.28
5. The sum: 6 + 1.2 + 1.4 + 0.28 = **8.88**
The last part is the smallest one, because tenths times tenths are hundredths.
#example Example 2: Find the mistake
In a model for 5.6 × 1.3 the parts are 5, 1.5, 0.6 and 1.8. One is wrong. Check each part: 5 × 1 = 5, 5 × 0.3 = 1.5 and 0.6 × 1 = 0.6 are right. But 0.6 × 0.3 is **0.18**, not 1.8. The right sum is 7.28.
#example Example 3: A hidden number
At the side stands 3, and the part next to it is 2.7. What stands on top? 3 × 0.9 = 2.7, so it is **0.9**.
#example Example 4: Two parts are missing
Somebody finds 4.5 × 6.2 and adds only 4 × 6 and 0.5 × 0.2. How much is missing?
1. The missing parts are the ones where a whole meets tenths: 4 × 0.2 = 0.8 and 0.5 × 6 = 3.
2. Together: 0.8 + 3 = **3.8**.
Check: 24 + 0.1 is 24.1, and 4.5 × 6.2 = 27.9. The difference is 3.8, too. We call these two parts the cross parts, because the numbers meet across the model. They are easy to forget.
#watch Watch out
- 0.7 × 0.4 is 0.28, not 2.8.
- 3 × 2 and 0.7 × 0.4 are not enough. The cross parts are missing.
- Line up the points before you add. 6 is 6.00.
#check Check yourself
Estimate: 3.7 × 2.4 is about 4 × 2 = 8. 8.88 is near it. Without the cross parts the sum would be only 6.28. That is less than 3 × 2.4, so it cannot be right.
#sum Remember
- Split both decimals into wholes and tenths.
- Multiply each number at the side by each number on top: four parts.
- Tenths times tenths are hundredths.`, { "The model for 3.7 × 2.4": area([3, 0.7], [2, 0.4], [6, 1.2, 1.4, 0.28]) }),

  // ---- 4.6.3 ----
  dd: lesson(`
# Count the places
The area model shows what happens when you multiply two decimals. Now you learn a faster way. Multiply as if there were no points, and count the places after the points at the end.
# Why it works
6.3 is 63 tenths, and 8.6 is 86 tenths. Tenths times tenths are hundredths. So 6.3 × 8.6 is 63 × 86 hundredths, and hundredths need 2 places after the point.
#example Example 1: The fast way
6.3 × 8.6
1. Without the points: 63 × 86 = 5,418.
2. 6.3 has 1 place and 8.6 has 1 place: 2 places in all.
3. The product is **54.18**. Estimate: 6 × 9 = 54. That is near.
#example Example 2: A factor less than 1
0.7 × 5.4
7 × 54 = 378, and 2 places give **3.78**. It is less than 5.4, because 0.7 is less than 1.
#example Example 3: Use what you know
8.7 × 6 = 52.2. What is 8.7 × 0.6?
0.6 is ten times smaller than 6. So the product is ten times smaller, too, and its point moves one place to the left: **5.22**.
#example Example 4: Product and sum
How much greater is the product of 3.5 and 2.4 than their sum?
1. The product: 3.5 × 2.4 = 8.4, because 35 × 24 = 840 and 2 places give 8.40.
2. The sum: 3.5 + 2.4 = 5.9.
3. The difference: 8.4 − 5.9 = **2.5**.
Look at the places: when you add tenths, you get tenths. When you multiply tenths, you get hundredths.
#example Example 5: First find the factor
Two numbers add up to 7.2, and one of them is 2.6. What is their product?
1. The second number is not given. It is 7.2 − 2.6 = 4.6.
2. 26 × 46 = 1,196, and 2 places give **11.96**.
3. Check the pair: 2.6 + 4.6 = 7.2.
#watch Watch out
- In 6.3 × 8.6, the products 6 × 8 and 0.3 × 0.6 are only two of the four parts. The fast way gives all of them at once.
- One place is not enough: 6.3 × 8.6 is not 541.8.
- Count the places before you leave out a zero at the end: 8.40 is 8.4.
#check Check yourself
Round both factors to whole numbers and multiply. Only one place for the point gives a number near your estimate.
#sum Remember
- Multiply without the points.
- Add the places of both factors. The product has that many.
- Estimate to check.`),

  // ---- 4.7.1 ----
  dt: lesson(`
# Three places after the point
Tenths times tenths are hundredths. What are tenths times hundredths? Cut one hundredth into ten equal parts, and you get thousandths. So the product can have 3 places after the point.
#example Example 1: Think in thousandths
0.4 × 0.69
1. 4 tenths times 69 hundredths is 4 × 69 = 276 thousandths.
2. 276 thousandths are **0.276**.
The factors have 1 place and 2 places, so the product has 3.
#example Example 2: A zero after the point
0.2 × 0.31
2 × 31 = 62, but 3 places are needed. So write a zero in front: **0.062**. 62 thousandths are less than one tenth, and the zero shows it.
#example Example 3: Greater numbers
3.47 × 0.8
347 × 8 = 2,776, and 3 places give **2.776**. Estimate: 3.47 × 0.8 must be a little less than 3.47. That fits.
# Properties that save work
You may change the order of the factors (Commutative Property) and group them as you like (Associative Property). Look for friends whose product is 1, 10 or 100:
- 0.5 × 2 = 1
- 0.25 × 4 = 1
- 2.5 × 4 = 10
- 1.25 × 8 = 10
- 12.5 × 8 = 100
#example Example 4: Friends first
0.25 × 7.163 × 4
0.25 and 4 are friends. Their product is 1, so the answer is just **7.163**.
#example Example 5: Find the friend
2.5 × 3.18 × ___ = 31.8
1. Compare 3.18 with 31.8. It is multiplied by 10.
2. So 2.5 times the missing number must be 10.
3. 2.5 × 4 = 10. The missing number is 4.
You did not have to multiply 3.18 at all.
#example Example 6: How much less?
How much less is 0.7 × 5.41 than 5.41?
1. 0.7 × 5.41 = 3.787
2. 5.41 − 3.787 = **1.623**
There is a second way. 0.7 is 0.3 less than 1, so the answer is 0.3 × 5.41 = 1.623. Both ways agree.
#watch Watch out
- Count the places of both factors, not only of the longer one.
- Do not mix adding and multiplying. (0.5 + 3) × 2 is 7, but 0.5 + 3 × 2 is 6.5. Group in a new way only when all the signs are ×.
- Two friends make 1 by multiplying, not by adding: 0.4 and 0.6 are no friends here, but 0.4 and 2.5 are.
#check Check yourself
Compare with a factor. Times a number less than 1 gives less, and times a number greater than 1 gives more.
#sum Remember
- Tenths times hundredths are thousandths.
- Write zeros in front when there are too few digits.
- Look at all the factors before you begin. Friends come first.`),

  // ---- 4.8.1 ----
  np: lesson(`
# The digits are right, but where is the point?
67 × 13 = 871. With this one product you also know 6.7 × 1.3, 0.67 × 1.3 and many more. The digits are always 8, 7 and 1. Only the point stands somewhere else. There are two ways to find its place.
# Way 1: Count the places
Add the places after the point in both factors. The product has just as many.
#example Example 1: Count
1. 6.7 × 1.3: 1 place and 1 place, 2 in all. The product is **8.71**.
2. 0.67 × 1.3: 2 places and 1 place, 3 in all. The product is **0.871**.
# Way 2: Estimate
Round the factors and see which place for the point makes sense.
#example Example 2: Estimate
The digits of 3.8 × 2.7 are 1, 0, 2 and 6. Is it 1.026, 10.26 or 102.6?
3.8 is about 4, and 2.7 is about 3. The product is about 12, so it is **10.26**.
# Greater or less?
Sometimes you do not need the product at all.
- Times a number greater than 1 gives more: 1.2 × 45.5 is more than 45.5.
- Times a number less than 1 gives less: 0.8 × 45.5 is less than 45.5.
Why? 1 × 45.5 is just 45.5. With 0.8 you do not even take it once.
#example Example 3: One factor changes
6.7 × 1.3 = 8.71. What is 6.7 × 13?
From 1.3 to 13 the point moves 1 place to the right. The product must do the same: **87.1**.
#example Example 4: A factor and the product change
5.2 × 1.6 = 8.32. What is missing in 0.52 × ___ = 83.2?
1. The digits stay the same, so the missing number has the digits 1 and 6.
2. 0.52 is ten times smaller than 5.2. With 1.6 the product would be 0.832.
3. But the product is 83.2. From 0.832 to 83.2 the point moves 2 places to the right.
4. So 1.6 must move 2 places to the right, too: **160**.
5. Check with an estimate: 0.52 is about one half, and half of 160 is 80. That is near 83.2.
#watch Watch out
- Count the places of both factors, not only of one.
- When one factor gets ten times smaller and the other one ten times greater, the product stays the same.
- "Multiplying always makes a number greater" is not true. Check whether the factor is greater than 1.
#check Check yourself
Use the other way. If you counted, estimate. If you estimated, count. Both must put the point in the same place.
#sum Remember
- The digits come from the whole numbers.
- The places of the product are the places of both factors together.
- An estimate shows at once if the point is wrong.`),

  // ---- 4.8.2 ----
  mo: lesson(`
# Dollars, cents and the point
$3.65 is a decimal: 3 dollars and 65 hundredths of a dollar. So you can multiply money like every other decimal. At the end, write two places for the cents.
# Two good ways
- Think in cents: $3.65 is 365 cents.
- Take dollars and cents apart, multiply both, and put them together again.
#example Example 1: Think in cents
7 × $3.65
1. 7 × 365 = 2,555 cents.
2. 100 cents are 1 dollar, so the point goes before the last two digits: **$25.55**.
#example Example 2: Dollars and cents apart
7 × $3.65
1. The dollars: 7 × $3 = $21.
2. The cents: 7 × 65 cents = 455 cents. That is $4.55.
3. Together: $21 + $4.55 = $25.55.
The 455 cents hold 4 whole dollars. Do not lose them!
#example Example 3: Half of it, or one and a half times
1.5 × $9.60
15 × 960 = 14,400. The factors have 1 place and 2 places, 3 in all: 14.400. That is **$14.40**. Here is a second way: once $9.60 and half of it, $4.80, make $14.40.
#example Example 4: How much is missing?
4 × $8.35 + ___ = $50
1. 4 × $8.35 = $33.40
2. $50 − $33.40 = **$16.60**
#example Example 5: Coins in a jar
A jar has 26 quarters and 41 dimes. How much more is needed to have $15?
1. A quarter is 25 cents: 26 × $0.25 = $6.50.
2. A dime is 10 cents: 41 × $0.10 = $4.10.
3. The jar holds $6.50 + $4.10 = $10.60.
4. $15 − $10.60 = **$4.40** is missing.
A nickel is 5 cents. The question does not tell the value of the coins, so you must know it.
#watch Watch out
- Always write two places for the cents: $4.50, not only one digit after the point.
- 0.5 times an amount is half of it, not 5 times it.
- 7 × 65 cents is not 55 cents. It is $4.55.
#check Check yourself
Round to whole dollars. 7 × $3.65 is about 7 × $4 = $28. $25.55 is near, but $2.55 and $255.50 are not.
#sum Remember
- Multiply money like a decimal, and write two places.
- 100 cents make a dollar: regroup the cents.
- What is missing is the amount you want minus the amount you have.`),

  // ---- 4.9.1 ----
  mw: lesson(`
# Money stories
Tickets, rent, pay for work: in all these stories something is paid again and again. A price is multiplied by how many things you buy. A price for an hour is multiplied by the number of hours.
# Three questions before you begin
1. What is paid more than once, and how many times?
2. What is paid only once?
3. What does the question ask: the cost, the change, the difference or what is still missing?
#example Example 1: A price for each
8 tickets at $11.45 each cost 8 × $11.45 = **$91.60**.
#example Example 2: A price for an hour
Somebody works 3.5 hours for $7.80 an hour. 3.5 × $7.80 = **$27.30**. The half hour counts, too: it brings half of $7.80.
#example Example 3: From a story to an expression
You buy 5 pens at $2.15 each and one map for $6.40. The pens are bought 5 times and the map once: 5 × $2.15 + $6.40. With parentheses, 5 × ($2.15 + $6.40), you would buy 5 maps, too.
#example Example 4: Change
4 games at $9.35 each are paid with a $50 bill.
1. The cost: 4 × $9.35 = $37.40.
2. The change: $50 − $37.40 = **$12.60**.
#example Example 5: Saved already
You want 6 balls at $7.85 each and have saved $25. How much more do you need?
1. The cost: 6 × $7.85 = $47.10.
2. You have $25 of it: $47.10 − $25 = **$22.10**.
#example Example 6: The first hour is special
A kayak costs $11.50 for the first hour and $6.20 for each hour after that. How much do 4.5 hours cost?
1. The first hour is paid with $11.50.
2. How many hours are left? 4.5 − 1 = 3.5 hours.
3. These hours: 3.5 × $6.20 = $21.70.
4. In all: $11.50 + $21.70 = **$33.20**.
If you multiply $6.20 by 4.5, the first hour is paid twice.
#watch Watch out
- "Times as much" means multiply. "How much more" means subtract.
- Change is what comes back, not what is paid.
- Look for the small words "each", "first", "one" and "after that". They tell how often something is paid.
#check Check yourself
Estimate with whole dollars: 8 × $11 = $88, so $91.60 makes sense. For change, add it to the cost. You must get the bill again.
#sum Remember
- Find what is multiplied, and how many times.
- Add what is paid once.
- Read the question again before you choose an answer.`),

  // ---- 4.9.2 ----
  ms: lesson(`
# Plan your steps
Real money questions seldom have only one step. You earn, you spend, you save, you compare. Each step is easy. The hard part is to put the steps in the right order. So write a plan, and give every result a name.
# How to make a plan
1. Start with the question. What do you want to know?
2. Which numbers do you need for it? Which of them are given?
3. What is not given must be found first. That is your first step.
#example Example 1: Save, then spend
You save $6.25 a week for 7 weeks and then spend $15.80.
1. Saved: 7 × $6.25 = $43.75.
2. Left: $43.75 − $15.80 = **$27.95**.
#example Example 2: Once or every time?
4 pizzas cost $10.55 each, and a coupon takes $3.50 off the total.
1. The pizzas: 4 × $10.55 = $42.20.
2. The coupon counts once: $42.20 − $3.50 = **$38.70**.
In the same way, a delivery is paid once, not for every pizza.
#example Example 3: Add the hours first
You work 2.5 hours on Monday and 4.5 hours on Tuesday for $9.20 an hour. That is 7 hours in all, and 7 × $9.20 = **$64.40**.
#example Example 4: A price that is not told
A museum ticket costs $14.30 for an adult and $5.80 less for a child. How much do 3 adults and 2 children pay?
1. The child's price first: $14.30 − $5.80 = $8.50. The $5.80 is only the difference.
2. Adults: 3 × $14.30 = $42.90. Children: 2 × $8.50 = $17.00.
3. In all: $42.90 + $17.00 = **$59.90**.
#example Example 5: Which one is cheaper?
Pool A costs $8.75 to enter and $1.50 for each slide. Pool B is free to enter, and each slide costs $2.95. You want to slide 6 times.
1. Pool A: 6 × $1.50 = $9.00, and with the entrance $17.75.
2. Pool B: 6 × $2.95 = $17.70.
3. Pool B is cheaper, by only $17.75 − $17.70 = **$0.05**. With more slides, pool A would be cheaper!
#example Example 6: Week after week
You want a tent for $180. Each week you work 3.5 hours for $8.40 an hour, spend $4.90 and save the rest. How much is missing after 5 weeks?
1. One week's pay: 3.5 × $8.40 = $29.40.
2. Saved in one week: $29.40 − $4.90 = $24.50.
3. Saved in 5 weeks: 5 × $24.50 = $122.50.
4. Still missing: $180 − $122.50 = **$57.50**.
You spend money every week, so subtract it before you multiply.
#watch Watch out
- Ask for each amount: is it paid once or every time?
- "$5.80 less" is not a price. Subtract it from the other price first.
- The result of a middle step is not the answer.
#check Check yourself
Go through your plan again with whole dollars. In example 6: about 30 − 5 = 25 a week, 5 weeks make 125, and 180 − 125 = 55. That is near $57.50.
#sum Remember
- Plan from the question back to the numbers.
- What happens every time goes before the multiplication, what happens once comes after it.
- To compare, find both costs and subtract.`),

  ww: ww({ d: "kilometers", m: "kilograms", m1: "kilogram", l: "liters", walk: ["3.85", 6, "23.1"], pear: ["3.45", "2.4", "8.28"], tank: ["98.6", 4, "7.25", "29", "69.6"], dog: ["4.15", 11, "45.65", "41.5"], box: [14, "0.55", "0.8", "7.7", "8.5", 6, "51"], week: ["12.6", "3.7", "50.4", "16.3", "48.9", "99.3"] }),
};
export const INTRO4_US = ww({ d: "miles", m: "pounds", m1: "pound", l: "gallons", walk: ["2.35", 6, "14.1"], pear: ["1.65", "3.8", "6.27"], tank: ["75.4", 5, "2.75", "13.75", "61.65"], dog: ["9.65", 13, "125.45", "115.8"], box: [15, "1.25", "1.75", "18.75", "20.5", 4, "82"], week: ["8.4", "2.9", "33.6", "11.3", "33.9", "67.5"] });
