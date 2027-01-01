// Grade 5 Topic 17: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

const c = (v: number) => v.toLocaleString("en-US");
const P = (x: unknown) => x as CountPic;

/** 17.7.1: speeds and prices, w = the long way, w1 = one of them, kg = the weight */
type U = { w: string; w1: string; kg: string; kg1: string; d: number; v: number; d4: string; q: string; v4: string };
const unitRate = (u: U) => lesson(`
# How much for 1?
A rate compares two amounts with different units: ${u.w} and hours, or dollars and ${u.kg}. A unit rate tells the amount for 1. The word "per" means "for each".
- ${u.v} ${u.w} per hour: ${u.v} ${u.w} in 1 hour.
- $4 per ${u.kg1}: $4 for 1 ${u.kg1}.
To find the unit rate, divide by the number that should become 1.
#example Example 1: A speed
A train goes ${c(u.d)} ${u.w} in 11 hours. In 1 hour it goes ${c(u.d)} ÷ 11 = **${u.v}** ${u.w}.
#example Example 2: A price
11 cards cost $13.20. One card costs 13.20 ÷ 11 = **1.20** dollars.
#example Example 3: Two unit rates
Someone walks 1 ${u.w1} in 12 minutes. That is 12 minutes per ${u.w1}. And in 1 hour? 60 ÷ 12 = 5, so it is 5 ${u.w} per hour. Read which one is asked!
#example Example 4: The best offer
Shop A sells 20 cards for $22. Shop B sells 30 cards for $36. Which one is cheaper?
Shop A: 22 ÷ 20 = 1.10. Shop B: 36 ÷ 30 = 1.20. One card is cheaper in Shop A.
#example Example 5: Hours and minutes
A train goes ${u.d4} ${u.w} in 1 hour and 12 minutes. How far does it go in 1 hour?
1. 1 hour and 12 minutes do not make a whole number of hours. Look for a small piece that fits into both: 12 minutes.
2. 1 hour is 5 times 12 minutes. So 1 hour and 12 minutes are 6 times 12 minutes.
3. In 12 minutes: ${u.d4} ÷ 6 = ${u.q} ${u.w}.
4. In 1 hour: 5 × ${u.q} = **${u.v4}** ${u.w}.
#watch Watch out
12 minutes are not 0.12 hours. An hour has 60 minutes, not 100.
#check Check yourself
Go back: multiply your unit rate by the number of hours or things. Do you get the amount from the question?
#sum Remember
- "Per" means "for 1".
- Divide to find the unit rate.
- With hours and minutes, find a piece that fits into both.`, { "Example 3: Two unit rates": P({ kind: "rtab", heads: ["Hours", u.w[0].toUpperCase() + u.w.slice(1)], rows: [[1, 2, 3], [5, 10, 15]] }) });

type W = { w: string; l: string; v: number; d1: number; d13: number; a: number; b: number; aT: number; bT: number; sum: number; s: number; s2: number; f: number; gap: number };
const rates = (u: W) => lesson(`
# First the amount for 1
In most stories with rates, one number is the key: the amount for 1 hour, 1 minute, or 1 thing. Find it first.
- You know the time and want the way: multiply by the unit rate.
- You know the way and want the time: divide by the unit rate.
#example Example 1: More hours
A train goes ${c(u.d1)} ${u.w} in 12 hours. How far does it go in 13 hours?
1 hour: ${c(u.d1)} ÷ 12 = ${u.v}. 13 hours: 13 × ${u.v} = **${c(u.d13)}** ${u.w}.
#example Example 2: A trip with two parts
Work out each part with its own speed. 11 hours at ${u.a} ${u.w} per hour are ${c(u.aT)} ${u.w}. 10 hours at ${u.b} ${u.w} per hour are ${c(u.bT)} ${u.w}. Together: ${c(u.aT)} + ${c(u.bT)} = **${c(u.sum)}** ${u.w}.
#example Example 3: In and out
Each minute 50 ${u.l} run into a tank, and 20 ${u.l} run out. So each minute the tank gets 30 ${u.l} more. For 600 ${u.l} it takes 600 ÷ 30 = **20** minutes.
#example Example 4: Toward each other
Two boats come toward each other at 20 and 30 ${u.w} per hour. Each hour they come 50 ${u.w} closer. From 700 ${u.w} apart, they meet after 14 hours.
#example Example 5: Who catches whom?
A ship leaves at ${u.s} ${u.w} per hour. Five hours later, a faster ship follows it at ${u.f} ${u.w} per hour. After how many hours does it catch up?
1. How far ahead is the first ship? 5 × ${u.s} = ${c(u.s2)} ${u.w}.
2. Both go the same way. Each hour the second one comes ${u.f} − ${u.s} = ${u.gap} ${u.w} closer.
3. ${c(u.s2)} ÷ ${u.gap} = **${u.s2 / u.gap}** hours.
#watch Watch out
The first ship does not stop and wait. So do not divide by ${u.f}. Divide by the ${u.gap} ${u.w} that the second one gains each hour.
#check Check yourself
Work out both ways. The first ship has gone ${u.s2 / u.gap + 5} hours, the second one ${u.s2 / u.gap} hours. ${u.s2 / u.gap + 5} × ${u.s} and ${u.s2 / u.gap} × ${u.f} are both ${c((u.s2 / u.gap) * u.f)}. They meet!
#sum Remember
- First find the amount for 1.
- Toward each other: add the speeds.
- One behind the other: subtract the speeds.`, { "First the amount for 1": P({ kind: "rtab", heads: ["Hours", u.w[0].toUpperCase() + u.w.slice(1)], rows: [[1, 12, 13], [u.v, u.d1, u.d13].map((v) => v.toLocaleString("en-US"))] }) });

type A = { u: string; sq: string; b: number; h: number; sl: number; ar: number; pb: string; ph: number; par: string; c: number; W: number; H: number; wh: string; dw: number; dh: number; d: number; left: string; can: number; n: number };
const area = (a: A) => lesson(`
# Base times height
The area of a parallelogram is its base times its height. Any side can be the base. The height goes from the base straight to the opposite side, and it makes a right angle with the base. The length of the slanted side is not needed for the area.
The unit of an area is a square unit, such as square ${a.sq}.
#example Example 1: Three numbers, two of them count
A parallelogram has a base of ${a.b} ${a.u}, a height of ${a.h} ${a.u}, and slanted sides of ${a.sl} ${a.u}. Its area: ${a.b} × ${a.h} = **${c(a.ar)}** square ${a.u}. The ${a.sl} is only for the way around it.
#example Example 2: A decimal
Base ${a.pb} ${a.u}, height ${a.ph} ${a.u}: ${a.pb} × ${a.ph} = **${a.par}** square ${a.u}.
#example Example 3: A rhombus
A rhombus is a parallelogram with 4 equal sides. So its area is side times height, too. It is not side times side! If its perimeter is 200 ${a.u}, one side is 200 ÷ 4 = 50 ${a.u}.
#example Example 4: Go back
The area is ${c(a.ar)} square ${a.u}, and the base is ${a.b} ${a.u}. Then the height is ${c(a.ar)} ÷ ${a.b} = ${a.h} ${a.u}. This works for both pairs of sides: each side has its own height, but the area is the same.
#example Example 5: A wall with a window
A wall is a parallelogram: base ${a.W} ${a.u}, height ${a.H} ${a.u}. It has a window of ${a.dw} ${a.u} by ${a.dh} ${a.u}. One can of paint is enough for ${a.can} square ${a.u}. How many cans do you need?
1. The whole shape: ${a.W} × ${a.H} = ${a.wh} square ${a.u}.
2. The window: ${a.dw} × ${a.dh} = ${a.d} square ${a.u}. You do not paint it.
3. What is left: ${a.wh} − ${a.d} = ${a.left} square ${a.u}.
4. The cans: ${a.left} ÷ ${a.can} = **${a.n}**.
#watch Watch out
The height is never longer than the slanted side. If yours is, you have mixed them up.
#check Check yourself
Think of a rectangle with the same base and the same height. It must have the same area.
#sum Remember
- Area = base × height.
- Not the slanted side!
- Cut something out: subtract its area.`, { "Base times height": P({ kind: "para", b: a.b, h: a.h, sd: a.sl, u: a.c ? "ft" : "m" }) });

export const INTRO17 = {
  dm: lesson(`
# How many fit, or how much each?
A division with a fraction can ask two things.
- 5 ÷ 1/2: how many halves fit into 5?
- 1/2 ÷ 5: how much does each one get when 5 share a half?
#example Example 1: Hops on a number line
How many hops of 3/8 fit into 3? Start at 0, and hop 3/8 each time. Look at the picture: 8 hops reach 3. So 3 ÷ 3/8 = **8**.
Count the hops, not the small parts.
#example Example 2: Why does it work?
3 wholes are 24 eighths. One hop takes 3 eighths. 24 ÷ 3 = 8 hops.
#example Example 3: Share the parts
6/7 of a strip is blue. 3 people share it. 6 parts ÷ 3 = 2 parts for each. So 6/7 ÷ 3 = **2/7**. The size of a part does not change.
#example Example 4: Cut smaller parts
1/2 ÷ 5: one part cannot be shared by 5. So cut it into 5 smaller ones. Each of them is 1/10 of the whole.
#example Example 5: The last hop does not fit
How many pieces of 2/3 fit into 3? 3 wholes are 9 thirds. 9 ÷ 2 = 4, and 1 third is left over. It is half of a piece. So it is 4 1/2 pieces.
#example Example 6: Two frogs
A path is 10 units long. One frog hops 5/6 of a unit, the other one 2/6. How many more hops does the second one need?
1. The path has 60 sixths.
2. First frog: 60 ÷ 5 = 12 hops.
3. Second frog: 60 ÷ 2 = 30 hops.
4. 30 − 12 = **18** hops more.
#watch Watch out
Short hops need more of them, not fewer. When you divide by a smaller number, the answer is larger.
#check Check yourself
Multiply the number of hops by the size of one hop. Do you come to the end of the path?
#sum Remember
- A whole number ÷ a fraction: how many fit?
- A fraction ÷ a whole number: how much for each?
- Write both with the same small parts, and count.`, { "How many fit, or how much each?": P({ kind: "fline", n: 8, to: 3, hops: 8, step: 3 }) }),
  fw: lesson(`
# Turn the divisor around
You do not need a picture each time. To divide by a number, multiply by its reciprocal: the number turned around. Only the second number, the divisor, turns around.
#example Example 1: A whole number first
8 ÷ 4/11 = 8 × 11/4 = 88/4 = **22**.
Why? 1/11 fits 11 times into 1 whole, so it fits 88 times into 8. But 4/11 is 4 times as large, so it fits only 22 times.
#example Example 2: A fraction first
4/11 ÷ 3. The 3 is 3/1, and turned around it is 1/3. So 4/11 × 1/3 = **4/33**. Each of 3 people gets a small part.
#example Example 3: Will the answer be large or small?
Dividing by a fraction less than 1 gives more than you had: 8 became 22. Dividing by a whole number gives less: 4/11 became 4/33.
#example Example 4: The missing divisor
12 ÷ ___ = 33. Go back: 12 ÷ 33 = 12/33 = 4/11. Check it: 12 × 11/4 = 33.
#example Example 5: Three steps
Ana has 30 rolls of string and gives 8 of them away. One kite needs 2/11 of a roll. She sells each kite for $7. How many dollars does she get?
1. What is left: 30 − 8 = 22 rolls.
2. The kites: 22 ÷ 2/11 = 22 × 11/2 = **121** kites.
3. The money: 121 × 7 = **847** dollars.
The question does not name the steps. Ask yourself after each one: what do I know now?
#watch Watch out
Do not turn the first number around. 8 ÷ 4/11 is not 1/8 × 4/11.
#check Check yourself
Multiply the answer by the divisor: 22 × 4/11 = 8. You are back at the start.
#sum Remember
- Keep the first number.
- Turn the divisor around, and multiply.
- Divide by a fraction less than 1: the answer is larger than the first number.`, { "Turn the divisor around": P({ kind: "fline", n: 7, to: 3, hops: 7, step: 3 }) }),
  rc: lesson(`
# Two numbers that make 1
Two numbers are reciprocals when their product is 1. To find the reciprocal of a fraction, turn it around.
- 3/16 and 16/3: 3/16 × 16/3 = 48/48, and that is 1.
#example Example 1: A whole number
70 is 70/1. Turned around: **1/70**. And the reciprocal of 1/70 is 70 again.
#example Example 2: A mixed number
First write 3 1/7 as one fraction: 3 wholes are 21 sevenths, and one more makes 22/7. Turned around: **7/22**. Do not turn only the 1/7 around!
#example Example 3: A decimal
0.03 is 3/100. Turned around: **100/3**. And 0.5 is 1/2, so its reciprocal is 2.
#example Example 4: Large and small
If a number is larger than 1, its reciprocal is less than 1. The other way around it is the same. Only 1 is its own reciprocal. And 0 has none, because 0 times a number is never 1.
#example Example 5: The number and its reciprocal
When you multiply a number by 3/16, you get 1. How much larger is the number than 3/16?
1. The product is 1. So the number is the reciprocal of 3/16: it is 16/3.
2. Subtract. Write both with the denominator 48: 16/3 = 256/48, and 3/16 = 9/48.
3. 256/48 − 9/48 = **247/48**. That is 5 7/48.
The first step is hidden in the sentence "you get 1".
#watch Watch out
A reciprocal is not the number that you add to get 1. For 3/16 that would be 13/16.
#check Check yourself
Multiply the two numbers. The top and the bottom must be the same, so the product is 1.
#sum Remember
- Product 1: reciprocals.
- Write the number as one fraction, and then turn it around.
- Large numbers have small reciprocals.`, { "Two numbers that make 1": P({ kind: "fline", n: 3, to: 2, hops: 2, step: 3 }) }),
  gi: lesson(`
# Numbers on both sides of 0
Integers are 0, the numbers 1, 2, 3, and so on, and the same numbers with a minus sign.
- On a line that goes across, the negative integers are to the left of 0.
- On a line that goes up, they are below 0.
The sign tells the side. The number tells how far it is from 0. In the picture, A is at −9, and B is at 9.
#example Example 1: Look at the marks first
A line has the numbers 0, 40, and 80, with one mark between them. Then each mark is 20. Three marks to the left of 0 you are at −60.
#example Example 2: Move on the line
Start at −70, and go 90 to the right. It is 70 units to 0. Then 20 are left. You stop at **20**.
Start at 30, and go 80 to the left. It is 30 units to 0, and then 50 more: **−50**.
#example Example 3: How far apart?
From −70 to 60: 70 units to 0, and 60 more. Together it is 70 + 60 = **130** units. On different sides of 0, you add. From −70 to −50 it is only 20 units: on the same side, you subtract.
#example Example 4: Nearer to one point
A is at −70, and B is at 50. C is between them, and it is 5 times as far from B as from A. Where is C?
1. From A to B it is 70 + 50 = 120 units.
2. C is 1 part from A and 5 parts from B. That makes 6 equal parts: 120 ÷ 6 = 20 units.
3. Start at A, and go 20 units to the right: **−50**.
Many people divide by 5. But there are 5 + 1 parts!
#watch Watch out
A distance is never negative. But a place can be.
#check Check yourself
From −50 to 50 it is 100 units. From −70 to −50 it is 20 units. 100 is 5 times 20. That is right.
#sum Remember
- Left or below: negative.
- Go to 0 first, and then on.
- Different sides of 0: add the distances.`, { "Numbers on both sides of 0": P({ kind: "iline", lo: -10, hi: 10, st: 1, lab: 2, pts: [[-9, "A"], [9, "B"]] }) }),
  oi: lesson(`
# The same distance, the other side
Two integers are opposites when they are equally far from 0, but on different sides. The opposite of 150 is **−150**, and the opposite of −150 is 150. 0 is its own opposite.
#example Example 1: A minus sign means "the opposite of"
−(−150) means the opposite of −150. That is 150. With one more minus sign you go over to the other side again.
#example Example 2: Opposites in real life
- 150 dollars earned and 150 dollars spent
- 70 steps forward and 70 steps back
- 10 floors up and 10 floors down
When you do both, you are back where you were.
#example Example 3: How far is it?
How far is −150 from its opposite? 150 units to 0, and 150 more: **300** units. The way is twice as long as the way to 0.
#example Example 4: Go from the opposite
Start at the opposite of 70, and go 100 units to the right. The opposite is −70. 70 units bring you to 0, and 30 are left. You stop at 30.
#example Example 5: Only the distance is known
Two opposite integers are 180 units apart. Start at the negative one, and go 200 units to the right. Where are you?
1. 0 is exactly in the middle. So each one is 180 ÷ 2 = 90 units from 0.
2. They are −90 and 90. The negative one is −90.
3. 200 to the right: 90 units to 0, and then 110 more. You are at **110**.
#watch Watch out
The opposite is not the reciprocal. The opposite of 150 is −150. The reciprocal of 150 is 1/150.
#check Check yourself
Put your finger on 0. Are both numbers equally far away, on different sides?
#sum Remember
- Opposites: same distance, other side.
- Two minus signs bring you back.
- The two are twice as far apart as each one is from 0.`, { "The same distance, the other side": P({ kind: "iline", lo: -10, hi: 10, st: 1, lab: 2, pts: [[-10, "A"], [10, "B"]] }) }),
  co: lesson(`
# Farther left means less
On a number line, every number is less than the numbers to its right.
- Every negative integer is less than 0.
- Every negative integer is less than every positive one.
- Of two negative integers, the one farther from 0 is less.
In the picture, A is at −8 and B is at −3. A is farther left. So −8 < −3.
#example Example 1: Think of the cold
−60 degrees is much colder than −50 degrees. So −60 < −50, and you can also write −50 > −60. The open side of the sign looks at the greater number.
#example Example 2: Put them in order
70, −60, 0, −90, 50. From least to greatest:
1. The negative ones first. The farthest from 0 comes first: −90, −60.
2. Then 0.
3. Then the positive ones: 50, 70.
So it is −90, −60, 0, 50, 70.
#example Example 3: Where does it belong?
Where does −75 belong in this row? −75 is greater than −90, but less than −60. So it goes between −90 and −60.
#example Example 4: Count the integers between two numbers
How many integers are greater than −51 and less than 61? There are 50 negative ones, 0, and 60 positive ones: 50 + 1 + 60 = **111**. Do not forget 0!
#example Example 5: First find the numbers
Town A has −50 degrees. Town B is 30 degrees colder than A. Town C is 70 degrees warmer than B. Which one is the warmest?
1. Colder means down: B has −80 degrees.
2. Warmer means up: from −80, go 70 up. C has −10 degrees.
3. In order: −80, −50, −10. So C is the warmest, and B is the coldest.
Write each number down before you go on. C is compared with B, not with A.
#watch Watch out
90 is greater than 60, but −90 is less than −60. With a minus sign, the order turns around.
#check Check yourself
Draw a short number line, and put a dot for each number. Read them from left to right.
#sum Remember
- Farther left, farther down, colder: less.
- Negative, then 0, then positive.
- Find all the numbers first, and then compare.`, { "Farther left means less": P({ kind: "iline", lo: -10, hi: 10, st: 1, lab: 2, pts: [[-8, "A"], [-3, "B"]] }) }),
  ui: lesson(`
# What a minus sign tells
We use integers when things go two ways from a starting point: above or below, win or lose, have or owe. 0 is the starting point.
- 90 degrees below zero: −90
- 90 points won: 90
- a debt of $90: −90
An integer has no fraction or decimal part. So 1/2 and 70.5 are not integers, but 0 and −90 are.
#example Example 1: What does it tell?
A game shows −90 points. That tells where you are now: 90 points below 0. It does not tell how you got there.
#example Example 2: A change through 0
It is 60 degrees, and then it gets 90 degrees colder. 60 of the 90 bring you to 0, and 30 are left. So it is **−30** degrees.
#example Example 3: Distance from 0
Which one is nearer to 0: −60 or 70? −60 is only 60 units away, and 70 is 70 units away. So −60 is nearer. The sign does not matter for the distance.
#example Example 4: Two integers at the same distance
Which integers are 40 units from −60? Go 40 to the left: −100. Go 40 to the right: −20. There are always two of them.
#example Example 5: Back to the start
An elevator goes down 50 floors, and then up 30 floors. Now it is at floor −30. Where did it start?
1. You know the end, not the start. So go back, and turn each change around.
2. Begin with the last change. It went up 30, so go down 30: from −30 to −60.
3. Before that it went down 50, so go up 50: from −60 to **−10**.
It started at floor −10.
#watch Watch out
Do not do the same changes again. On the way back, up becomes down, and down becomes up.
#check Check yourself
Start at −10 and do the story: down 50 is −60, and up 30 is −30. That is right.
#sum Remember
- 0 is the starting point.
- The sign tells the side, the number tells how far.
- Going back, turn every change around.`, { "What a minus sign tells": P({ kind: "iline", lo: -50, hi: 50, st: 10, lab: 2, up: true, pts: [[-40, "A"]] }) }),
  cp: lesson(`
# Four quadrants
The two axes go on past 0. They cut the plane into four quadrants.
- The first number tells how far to go across: right, or left if it is negative.
- The second number tells how far to go up, or down if it is negative.
Quadrant I is at the top right. Go on counterclockwise, the opposite way of the hands of a clock: II at the top left, III at the bottom left, IV at the bottom right.
#example Example 1: Name a point
In the picture, A is at (−4, 3). From (0, 0) go 4 left and 3 up. B is at (4, −3): 4 right and 3 down.
#example Example 2: The signs tell the quadrant
(−50, −60): left and down. That is Quadrant III. You do not need a picture.
#example Example 3: Between the lines
Halfway between −3 and −4 is −3.5. It is farther left than −3.
#example Example 4: A mirror
Reflect (−50, 60) over the x-axis. Left and right stay as they are. Up becomes down: (−50, −60). Over the y-axis it is the other way: the point goes to (50, 60).
#example Example 5: A rectangle from two corners
The sides of a rectangle go across and up. Two opposite corners are (−30, 20) and (50, −40). How long is it all the way around?
1. Across: from −30 to 0 it is 30, and from 0 to 50 it is 50. Together it is 30 + 50 = 80 units.
2. Up: from −40 to 0 it is 40, and from 0 to 20 it is 20. Together it is 40 + 20 = 60 units.
3. All the way around: 80 + 60 + 80 + 60 = **280** units.
For the area, multiply: 80 × 60 = **4,800** square units.
#watch Watch out
From −30 to 50 it is not 20. You pass 0, so add the two distances.
#check Check yourself
Draw the axes, and put the two corners in the right quadrants. Does the rectangle go over the axes?
#sum Remember
- Across first, then up or down.
- The signs tell the quadrant.
- On different sides of an axis: add.`, { "Four quadrants": P({ kind: "quad4", x: 5, y: 3, pts: [[-4, 3, "A"], [4, -3, "B"]] }) }),
  ue: lesson(`
# A short way to multiply
When the same factor comes again and again, write a power. 15 × 15 × 15 × 15 = 15⁴.
- 15 is the base: the factor.
- 4 is the exponent: it counts how many times the base is a factor.
We say: "fifteen to the fourth power".
#example Example 1: Not a product of the two numbers
15⁴ is not 15 × 4. Adding 15 four times gives 60. Multiplying it four times gives 50,625.
#example Example 2: Two bases
15 × 15 × 13 × 13 × 13 = 15² × 13³. Each base gets its own exponent.
#example Example 3: One more factor
15⁴ × 15 is 15⁵. There were 4 factors, and now there is one more.
#example Example 4: Powers in a story
20 schools have 20 classes each. Each class has 20 students. 20 × 20 × 20 = 20³ students.
#example Example 5: A number that hides a power
Write 225 × 15⁶ as one power of 15.
1. 225 is not 15. But it is a power of 15: 15 × 15 = 225. So 225 = 15².
2. Now count the factors: 2 and 6 more.
3. Together there are 8 factors: 15⁸.
Another one: 169 × 13⁵. Here 169 = 13 × 13. So there are 7 factors: 13⁷.
Nobody tells you that the large number hides a power. Ask yourself: can I make it with the base?
#watch Watch out
Do not multiply the exponents. 15² × 15⁶ has 2 + 6 factors, not 2 × 6. Write all the factors in a row, and you see it.
#check Check yourself
Write the power out with all its factors. Count them one by one.
#sum Remember
- The base is the factor.
- The exponent counts the factors.
- The same base again: add up the factors.`, { "A short way to multiply": P({ kind: "table", comma: true, head: ["Power", "Value"], rows: [["15¹", 15], ["15²", 225], ["15³", 3375]] }) }),
  ep: lesson(`
# Work out the power first
To evaluate a power, multiply step by step, and count the factors.
15³ = 15 × 15 × 15. First 15 × 15 = 225. Then 225 × 15 = **3,375**.
#example Example 1: Squared and cubed
30² is "30 squared": 30 × 30 = 900. It is the area of a square with sides of 30. 30³ is "30 cubed": 30 × 30 × 30 = 27,000. It is the volume of a cube.
#example Example 2: A fraction
(2/15)² = 2/15 × 2/15 = **4/225**. The top and the bottom are both squared.
#example Example 3: A decimal
(0.15)² = 0.15 × 0.15 = **0.0225**. Two places and two places make four places.
#example Example 4: Which comes first?
100 + 2 × 15². First the power: 225. Then multiply: 450. Then add: **550**.
With parentheses, the inside comes first: (10 + 20)² = 30² = 900.
#example Example 5: Are they equal?
How much larger is (20 + 30)² than 20² + 30²?
1. Inside the parentheses first: 20 + 30 = 50. Then 50² = 2,500.
2. Without parentheses, square each number: 400 + 900 = 1,300.
3. 2,500 − 1,300 = **1,200**.
So they are far from equal! Think of a square with sides of 50. It holds a square of 20 by 20 and a square of 30 by 30. But two rectangles of 20 by 30 are in it, too.
#watch Watch out
15² is not 2 × 15. It is 15 × 15.
#check Check yourself
Is a power of a number larger than 1 larger than the number? It must be. Is a power of 2/15 smaller than 2/15? It must be, too.
#sum Remember
- Parentheses, then powers, then × and ÷, then + and −.
- Count the factors while you multiply.
- The square of a sum is not the sum of the squares.`, { "Example 5: Are they equal?": P({ kind: "table", comma: true, head: ["Number", "Its square"], rows: [["20", 400], ["30", 900], ["50", 2500]] }) }),
  mp: lesson(`
# Go back from a power
Sometimes you know the value of a power, but not its exponent, or not its base. The letter n stands for the missing number.
#example Example 1: The exponent is missing
13ⁿ = 2,197. Divide by 13 again and again: 2,197 ÷ 13 = 169, 169 ÷ 13 = 13, 13 ÷ 13 = 1. That is 3 times. So n is 3.
#example Example 2: The base is missing
n² = 2,500. Which number times itself is 2,500? 40 × 40 = 1,600 is too small, and 60 × 60 = 3,600 is too large. 50 × 50 is right. So n is **50**.
#example Example 3: Two bases, one value
Can you write 25³ with the base 5? Yes: 25 = 5 × 5. So 25³ has 3 times 2 factors of 5. It is 5⁶.
#example Example 4: Something stands in front
13 × 20ⁿ = 5,200. First divide by 13: 400. Then 400 = 20 × 20. So n is 2.
#example Example 5: Two things to undo
11 × 20ⁿ + 50 = 88,050. Which number is n?
1. The last step was adding 50. Undo it first: 88,050 − 50 = 88,000.
2. Before that, the power was multiplied by 11. Undo it: 88,000 ÷ 11 = 8,000.
3. Now only the power is left: 20ⁿ = 8,000. And 20 × 20 × 20 = 8,000.
4. So n is 3.
It is like taking off your shoes and your socks. The last thing that you put on comes off first.
#watch Watch out
8,000 is the power, not the exponent. And 8,000 ÷ 20 = 400 is not the exponent either. Count how many times 20 is a factor.
#check Check yourself
Put 3 in for n, and work it out again: 11 × 8,000 = 88,000, and 88,000 + 50 = 88,050.
#sum Remember
- Missing exponent: count the factors.
- Missing base: try numbers.
- Undo the last step first.`, { "Go back from a power": P({ kind: "table", comma: true, head: ["Power", "Value"], rows: [["13³", 2197], ["13²", 169], ["13¹", 13]] }) }),
  dx: lesson(`
# Put the number in for x
An equation says that two sides are equal. The letter x stands for a number. If the number makes both sides equal, we say: it satisfies the equation. Then it is a solution.
#example Example 1: Is 40 a solution?
x + 35 = 75. Put 40 in the place of x: 40 + 35 = 75. Both sides are 75. Yes!
#example Example 2: A number beside x
30x means 30 × x. With x = 40 it is 30 × 40 = **1,200**. It is not 3,040, and it is not 70.
#example Example 3: Two steps
Does x = 40 satisfy 30x − 100 = 1,000? Multiply first: 1,200. Then subtract: 1,100. The right side is 1,000. So no.
#example Example 4: x on both sides
Does x = 40 satisfy 30x = 20x + 400? Left: 1,200. Right: 800 + 400 = 1,200. Yes!
#example Example 5: Two equations, one x
x = 40 satisfies both equations: 20x + 50 = n and 30x − m = n. The letter n is the same number in both. Which number is m?
1. In the first equation you know everything but n: 20 × 40 + 50 = 850. So n is 850.
2. Put it into the second one: 30 × 40 is 1,200. So 1,200 − m = 850.
3. What do you take away? 1,200 − 850 = **350**. So m is 350.
Start with the equation in which only one letter is missing.
#watch Watch out
Work out both sides to the end before you compare. Do not stop after the first step.
#check Check yourself
Put all the numbers in: 800 + 50 = 850, and 1,200 − 350 = 850. Both are true.
#sum Remember
- A number beside x is multiplied by x.
- Multiply first, then add or subtract.
- Both sides equal: it is a solution.`, { "Put the number in for x": P({ kind: "table", comma: true, head: ["x", "30x"], rows: [["20", 600], ["30", 900], ["40", 1200]] }) }),
  wx: lesson(`
# Find the solution
The solution is the number that makes the equation true. There are two ways to find it.
- Try numbers: put each one in, and see if both sides are equal.
- Go back: undo what was done to x.
To undo + use −. To undo − use +. To undo × use ÷. To undo ÷ use ×.
#example Example 1: One step
x + 350 = 900. Undo the + 350: 900 − 350 = **550**. So x is 550.
x ÷ 30 = 20. Undo the ÷ 30: 20 × 30 = **600**. So x is 600.
#example Example 2: Decimals
x + 20.5 = 50.75. Undo it: 50.75 − 20.5 = **30.25**. Write the points one under the other.
#example Example 3: Fractions
x − 2/15 = 11/15. Undo it: 11/15 + 2/15 = **13/15**.
#example Example 4: Two steps
20x + 300 = 900. The last step was + 300. Undo it first: 600. Then undo × 20: 600 ÷ 20 = 30. So x is 30.
#example Example 5: The same x in two equations
20x + 100 = 1,100 and 3x + y = 200. The number x is the same in both. Which number is y?
1. Only the first equation has one letter. Start there: 1,100 − 100 = 1,000, and 1,000 ÷ 20 = 50. So x is 50.
2. Put 50 into the second one: 3 × 50 = 150. So 150 + y = 200.
3. y = 200 − 150 = 50. Here y is 50, too. That can happen!
#watch Watch out
y is not x. When you have found x, read the question once more. Is that the number you need?
#check Check yourself
Put both numbers in: 20 × 50 + 100 = 1,100, and 150 + 50 = 200. Both equations are true.
#sum Remember
- Undo the steps, the last one first.
- Use the opposite operation.
- Put your number in, and see if it is right.`, { "Find the solution": P({ kind: "table", comma: true, head: ["Done to x", "Undo it"], rows: [["+ 350", "− 350"], ["− 350", "+ 350"], ["× 30", "÷ 30"], ["÷ 30", "× 30"]] }) }),
  wr: lesson(`
# Compare two amounts
A ratio tells how many of one thing there are for a number of another thing. You can write it in two ways: 20 to 30, or 20:30.
The order matters. The thing that is named first has the first number.
#example Example 1: From the picture
There are 5 stars and 4 circles. Stars to circles: 5 to 4. Circles to stars: 4 to 5.
#example Example 2: Part and whole
In the same picture there are 5 + 4 = 9 shapes. Stars to all the shapes: 5 to 9. A ratio can compare a part with a part, or a part with the whole. Read which one is asked.
#example Example 3: Simplest form
50 stars and 70 circles: divide both numbers by 10. The ratio is 5:7. It tells: for every 5 stars there are 7 circles.
#example Example 4: Equal ratios
5:7 and 55:77 are equal, because both numbers are multiplied by 11. But 5:7 and 15:17 are not equal. Adding the same number to both changes the ratio.
#example Example 5: The ratio changes
A box has 50 red and 60 blue pencils. Someone puts in 30 more red ones. What is the ratio of red to blue now?
1. First the new number of red ones: 50 + 30 = 80. The blue ones stay as they are: 60.
2. The ratio is 80 to 60.
3. Simplest form: both can be divided by 20. That gives 4 to 3.
Before, it was 5 to 6. Now there are more red ones than blue ones.
#watch Watch out
Simplest form is not the real number. "4 to 3" does not mean that there are 4 red pencils.
#check Check yourself
Write the two words above the two numbers: red, blue. Are they in the order of the question?
#sum Remember
- First named, first number.
- Multiply or divide both numbers by the same number.
- When an amount changes, find the new amount first.`, { "Example 1: From the picture": P({ kind: "group", rows: [["star", "star", "circle", "star", "circle"], ["circle", "star", "circle", "star"]], bg: "card" }) }),
  td: lesson(`
# Equal boxes
A tape diagram shows a ratio with boxes. Every box stands for the same amount. So one question is always the key: how much is one box?
In the picture, the ratio of gold to silver coins is 9:8.
#example Example 1: You know a row
The gold row stands for 180 coins. One box is 180 ÷ 9 = 20. So there are 8 × 20 = **160** silver coins.
#example Example 2: You know all of them
There are 340 coins in all. Count all the boxes: 9 + 8 = 17. One box is 340 ÷ 17 = 20.
#example Example 3: You know the difference
There are 25 more gold coins than silver coins. The gold row has 1 box more. So one box is 25, and there are 9 × 25 = **225** gold coins.
#example Example 4: No picture
Two people share 480 dollars in the ratio 11:13. Think of 24 boxes. One box is 480 ÷ 24 = 20 dollars. They get $220 and $260.
#example Example 5: From the difference to equal shares
Ana and Ben have stamps in the ratio 11:15. Ben has 80 more than Ana. They put all of them together and share them equally. How many does each one get?
1. Ben has 15 − 11 = 4 boxes more. So 4 boxes are 80 stamps, and one box is 20.
2. All the boxes: 11 + 15 = 26. So they have 26 × 20 = **520** stamps.
3. Share them between two: 520 ÷ 2 = **260** stamps each.
#watch Watch out
The 80 are not one box. They are the 4 boxes that Ben has more. Look at the picture in your head before you divide.
#check Check yourself
Work out both rows: 220 and 300. The difference is 80, as in the story.
#sum Remember
- First find one box.
- A row, all the boxes, or only the difference: which one do you know?
- Then multiply.`, { "Equal boxes": P({ kind: "tdia", rows: [["Gold", 9], ["Silver", 8]] }) }),
  ur: unitRate({ w: "kilometers", w1: "kilometer", kg: "kilograms", kg1: "kilogram", d: 1320, v: 120, d4: "150", q: "25", v4: "125" }),
  rw: rates({ w: "kilometers", l: "liters", v: 115, d1: 1380, d13: 1495, a: 120, b: 20, aT: 1320, bT: 200, sum: 1520, s: 30, s2: 150, f: 40, gap: 10 }),
  rt: lesson(`
# Every column, the same ratio
A ratio table has one row for each thing. All its columns show the same ratio. In the picture, 11 stars go with 20 moons, 22 stars with 40 moons, and so on.
- Multiply both numbers by the same number: you get a new column.
- Divide both numbers by the same number: that is a new column, too.
#example Example 1: A missing number
How many moons go with 110 stars? 110 is 10 times 11. So take 10 times 20, too: **200** moons.
#example Example 2: The simplest form
A column has 60 and 80. Divide both by 20: the ratio is 3 to 4. Every column of the table gives the same simplest form.
#example Example 3: Through the first column
60 stars go with 80 moons. How many moons go with 300 stars? First go to 3 and 4. Then 300 is 100 times 3. So it is 100 times 4: **400** moons.
#example Example 4: Two mixtures
In a glass, 3 spoons of syrup go with 20 of water. In a cup, 2 go with 10. Which one is sweeter? Take the same water for both: 20. The glass has 3 spoons of syrup for it. The cup has 4. So the cup is sweeter.
#example Example 5: Only the difference is known
The ratio of stars to moons is 11 to 20. In one box there are 180 more moons than stars. How many stars are in this box?
1. In the first column the difference is 20 − 11 = 9.
2. All the columns are some times the first one. 180 ÷ 9 = 20, so it is 20 times.
3. The stars: 20 × 11 = **220**. The moons: 20 × 20 = 400.
#watch Watch out
Do not add the same number to both rows. 11 and 20 become 21 and 30, and that is another ratio.
#check Check yourself
400 − 220 = 180. That is the difference of the question.
#sum Remember
- Multiply or divide, never add.
- All the columns have the same simplest form.
- The difference grows in the same way: 2 times, 3 times, and so on.`, { "Every column, the same ratio": P({ kind: "rtab", heads: ["Stars", "Moons"], rows: [[11, 22, 33], [20, 40, 60]] }) }),
  pi: lesson(`
# The whole is 100%
Percent means "out of 100". The whole picture is always 100%.
In the picture, the big square has 100 small ones. Each of them is 1%. A full column is 10%. 3 of them are blue, so 3% is blue, and 97% is white.
#example Example 1: A strip with 20 parts
100% ÷ 20 = 5% for each part. If 13 parts are blue, it is 13 × 5 = 65, so 65%.
#example Example 2: A group of 50
7 of 50 apples are green. Each apple is 100% ÷ 50 = 2%. So 14% are green.
#example Example 3: More than 100%
Two big squares can be 200%. If the first one is full, and 3 small squares of the second one are blue, then 103% is blue.
#example Example 4: How many more?
80 squares should be blue, and 3 are blue now. 80 − 3 = 77 squares must turn blue.
#example Example 5: A part of the white squares
On another grid, 10 of 100 squares are blue. Somebody paints one sixth of the white squares blue. What percent is blue then?
1. White squares: 100 − 10 = 90.
2. One sixth of them: 90 ÷ 6 = 15 squares. They turn blue.
3. Blue now: 10 + 15 = 25 squares. That is 25%.
#watch Watch out
"One sixth of the white squares" is not one sixth of the grid. Ask each time: a part of what?
#check Check yourself
The blue part and the white part must make 100% together: 25 + 75 = 100.
#sum Remember
- The whole is 100%.
- One part: 100% divided by the number of parts.
- Always ask: percent of what?`, { "The whole is 100%": P({ kind: "dgrid", n: 100, ks: [3] }) }),
  bs: lesson(`
# Percents that are easy to see
Some percents cut a strip into a few equal parts.
- 50%: 2 parts
- 33 1/3%: 3 parts
- 25%: 4 parts
- 20%: 5 parts
- 10%: 10 parts
The percents stand above the strip, and the amounts stand below. The whole strip is always 100%.
#example Example 1: Find the part
75% of 4,000. 25% is one of 4 parts: 4,000 ÷ 4 = 1,000. So 75% is 3 parts: **3,000**.
#example Example 2: Find the whole
60% of a number is 3,000. That is 3 of 5 parts, so one part is 1,000. The whole is 5 parts: **5,000**.
#example Example 3: Thirds
66 2/3% of 6,000 is 2 of 3 parts: 2 × 2,000 = **4,000**.
#example Example 4: More than 100%
120% of 5,000: the whole is 5,000. One more part of 20% is 1,000. Together it is 6,000.
#example Example 5: From one percent to another
75% of a number is 6,000. How much is 10% of the same number?
1. 75% is 3 of 4 parts. One part: 6,000 ÷ 3 = 2,000.
2. The whole number: 4 × 2,000 = **8,000**.
3. Now a new strip with 10 parts: 8,000 ÷ 10 = **800**.
The question does not ask for the whole number. But you need it on your way: first back to 100%, then on to the other percent.
#watch Watch out
Do not take 10% of 6,000. That would be 10% of the part, not of the number.
#check Check yourself
10% of 8,000 is 800. 75% of 8,000 is 6,000. Both fit the same number.
#sum Remember
- Percent to parts: how many equal parts, and how many of them?
- One part first.
- Go over 100% when you need another percent.`, { "Percents that are easy to see": P({ kind: "pstrip", n: 4, k: 3, pct: "75%", part: 3000, whole: 4000 }) }),
  fg: lesson(`
# Paint the fraction
A grid of 100 squares shows fractions and percents at the same time. Each square is 1/100, and that is 1%.
To show a fraction, share the 100 squares into as many equal groups as the denominator says. Then paint as many groups as the numerator says.
#example Example 1: Half of the grid
1/2 of 100 squares is 50 squares. So 1/2 = 50%. In the picture, 50 squares are blue.
#example Example 2: With a multiplication
49/50: multiply both numbers by 2. 49/50 = 98/100. So it is 98%.
#example Example 3: From the grid to the fraction
98 squares are blue. 98/100: divide both numbers by 2. The fraction is 49/50.
#example Example 4: A part of a square
1/16 of 100 squares is 6.25 squares. So 1/16 = 6.25%. A percent can have decimals, too.
#example Example 5: Two colors
1/2 of the grid is blue, and 1/50 is green. Together: 50 + 2 = 52 squares. So 52% is painted, and 48% is not.
#example Example 6: A part of the rest
1/2 of the squares are blue. 7/10 of the other squares are green. The rest are white. What percent is white?
1. Blue: 50 squares. So 50 other squares are left.
2. Green: 7/10 of these 50. One tenth is 5 squares, so 7 tenths are 35 squares.
3. White: 50 − 35 = 15 squares. That is 15%.
#watch Watch out
7/10 of the other squares is 35 squares, not 70. Read what the fraction is a part of.
#check Check yourself
Add all the colors: 50 + 35 + 15 = 100. Nothing is missing, and nothing is there twice.
#sum Remember
- 1 square is 1%.
- Make the denominator 100.
- A fraction of the rest: find the rest first.`, { "Paint the fraction": P({ kind: "dgrid", n: 100, ks: [50] }) }),
  cv: lesson(`
# Three ways to write one number
1/2, 0.5, and 50% are the same number. Percent means "out of 100", so hundredths are the bridge between the three.
#example Example 1: Decimal and percent
0.02 is 2 hundredths, so it is 2%. Multiply by 100: the digits move two places to the left. And back: 2% is 2 ÷ 100 = 0.02.
#example Example 2: Fraction to percent
3/200: divide both numbers by 2. It is 1.5/100, so it is 1.5%.
49/50: multiply both numbers by 2. It is 98/100, so it is 98%.
#example Example 3: Percent to fraction
98% is 98/100. In simplest form it is 49/50.
#example Example 4: More than 1
500% is 5 wholes, and 550% is 5.5. Every 100% is one whole.
#example Example 5: Compare
Which one is greater: 49/50 or 0.99? Write both as percents: 98% and 99%. Now it is easy: 0.99 is greater.
#example Example 6: Exactly in the middle
Which percent is exactly in the middle between 1/50 and 0.98?
1. They are written in two ways. So first write both as percents: 1/50 = 2%, and 0.98 = 98%.
2. The middle of two numbers is half of their sum: 2 + 98 = 100.
3. 100 ÷ 2 = 50. So it is 50%.
#watch Watch out
0.2 is 20%, not 2%. Two tenths are 20 hundredths. Write a zero at the end if it helps: 0.20.
#check Check yourself
From 2% to 50% it is 48. From 50% to 98% it is 48, too. So 50% is in the middle.
#sum Remember
- Percent: hundredths.
- Times 100 to get the percent, divide by 100 to go back.
- Two different ways of writing: make them the same first.`, { "Three ways to write one number": P({ kind: "table", comma: true, head: ["Decimal", "Percent"], rows: [["0.02", "2%"], ["0.5", "50%"], ["0.98", "98%"]] }) }),
  cw: lesson(`
# Choose one way to write them
In a story, the parts can be fractions, decimals, or percents. To compare them or to add them, write them all in the same way. Percents are often the easiest.
#example Example 1: A part of a group
49 of 50 seats are taken. The part is above, and the whole group is below: 49/50. Times 2: 98/100. So 98% are taken, and 2% are free.
#example Example 2: What is left?
You have read 0.99 of a book. That is 99%. So 1% is left. All the parts together are always 100%.
#example Example 3: Three parts
1/2 of the people choose red, and 0.48 choose blue. The others choose green. That is 50% and 48%. So 100 − 50 − 48 = 2, and 2% choose green.
#example Example 4: A percent of a number
30% of 2,000 people: 10% is 200, so 30% is 3 times 200 = 600 people.
#example Example 5: How many are left?
A town has 2,000 people. 1/2 of them are adults under 65, and 30% are children. All the others are 65 or older. How many people are that?
1. Write both parts as percents: 1/2 = 50%, and 30%.
2. The others: 100 − 50 − 30 = 20, so 20%.
3. 20% of 2,000: that is one of 5 equal parts. 2,000 ÷ 5 = **400** people.
Another way: 1,000 adults and 600 children are 1,600 people. And 2,000 − 1,600 = 400. Both ways give the same.
#watch Watch out
20 is the percent, not the number of people. Read the end of the question once more: what percent, or how many?
#check Check yourself
Add all the groups: 1,000 + 600 + 400 = 2,000. That is the whole town.
#sum Remember
- One way of writing for all the parts.
- All the parts make 100%.
- From the percent to the number: one more step.`, { "Choose one way to write them": P({ kind: "pstrip", n: 5, k: 1, pct: "20%", part: 400, whole: 2000 }) }),
  ua: lesson(`
# From a slanted shape to a rectangle
Cut off a triangle on one side of a parallelogram, with a cut that goes straight up. Move the triangle to the other side. Now you have a rectangle.
The base is the same, the height is the same, and nothing was lost. So the area is the same, too: base times height.
#example Example 1: In the picture
The base is 9 units, and the height is 4 units. The area is 9 × 4 = **36** square units.
#example Example 2: Which one is the height?
A parallelogram has a base of 40, slanted sides of 30, and a height of 25. The height goes straight up from the base and makes a right angle with it. The area is 40 × 25 = **1,000**. The 30 is not needed.
#example Example 3: Push it over
Push the top of a rectangle to the side. The sides stay as long as they were, but the shape gets lower. So the area gets smaller.
#example Example 4: Half of it
A line from corner to corner cuts a parallelogram into 2 equal triangles. Each has half of the area. With an area of 1,000, each triangle has 500.
#example Example 5: The base is some times the height
The area of a parallelogram is 2,800 square units. Its base is 7 times as long as its height. How long is the base?
1. Write the base with the height: base = 7 × height.
2. So the area is 7 × height × height.
3. Divide by 7: 2,800 ÷ 7 = 400. So height × height = 400.
4. Which number times itself is 400? 20 × 20 = 400. The height is 20.
5. The base: 7 × 20 = **140** units.
Think of 7 equal squares in a row. Each of them has 400 square units.
#watch Watch out
Do not stop at 400. It is the area of one of the squares, not a length.
#check Check yourself
140 × 20 = 2,800. That is the area of the question.
#sum Remember
- Cut, move, and you have a rectangle.
- Area = base × height.
- Height and base make a right angle.`, { "From a slanted shape to a rectangle": P({ kind: "para", b: 9, h: 4, grid: 2, cut: true }) }),
  ap: area({ u: "meters", sq: "centimeters or square meters", b: 40, h: 25, sl: 30, ar: 1000, pb: "30.5", ph: 30, par: "915", c: 0, W: 30, H: 10, wh: "300", dw: 5, dh: 4, d: 20, left: "280", can: 14, n: 20 }),
};
export const INTRO17_US = {
  ur: unitRate({ w: "miles", w1: "mile", kg: "pounds", kg1: "pound", d: 770, v: 70, d4: "90", q: "15", v4: "75" }),
  rw: rates({ w: "miles", l: "gallons", v: 75, d1: 900, d13: 975, a: 70, b: 20, aT: 770, bT: 200, sum: 970, s: 20, s2: 100, f: 30, gap: 10 }),
  ap: area({ u: "feet", sq: "inches or square feet", b: 50, h: 30, sl: 36, ar: 1500, pb: "40.5", ph: 30, par: "1,215", c: 1, W: 50, H: 20, wh: "1,000", dw: 10, dh: 4, d: 40, left: "960", can: 60, n: 16 }),
};
