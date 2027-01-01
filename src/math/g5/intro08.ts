// Grade 5 Topic 8: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import type { FBar, FGrid, FLine } from "../../render/art-frac";
import { lesson } from "../intro";

const bars = (...b: FBar[]): CountPic => ({ kind: "fbar", bars: b });
const hops = (n: number, to: number, h: number, step = 1, o: Partial<FLine> = {}): CountPic => ({ kind: "fline", n, to, from: 0, hops: h, step, ...o });
const sqr = (a: number, n: number, b: number, m: number, o: Partial<FGrid> = {}): CountPic => ({ kind: "fgrid", a, n, b, m, ...o });
const arr = (rows: number, cols: number, on: number): CountPic => ({ kind: "farr", rows, cols, on });

/** 8.3.3, each version with its own numbers */
const many = (x: { len: string; vol: string; k: string; f: string; kf: string; r: string; L: string; h: string; lh: string; c: string; left: string; a: string; A: string; b: string; B: string; AB: string; G: string; miss: string }) => lesson(`
# Two kinds of stories
A whole number and a fraction can meet in two ways.
- The same fraction comes again and again. 5 glasses with 1/4 ${x.vol} each: 5 times 1/4.
- You take a part of a whole number. 1/4 of 20 children: 1/4 times 20.
In both stories you multiply, and it does not matter which number you write first.
#example Example 1: Again and again
A ribbon for one gift is ${x.f} ${x.len} long. How many ${x.len}s do ${x.k} gifts need?
${x.k} × ${x.f} = ${x.kf} = **${x.r}** ${x.len}s.
#example Example 2: A part is used
A roll of wire is ${x.L} ${x.len}s long. 3/11 of it is used for a fence, and ${x.c} ${x.len}s are used for a gate. How much is left?
1. Find the part: 3/11 × ${x.L} = ${x.h}.
2. Take both things away: ${x.L} − ${x.h} = ${x.lh} and ${x.lh} − ${x.c} = **${x.left}** ${x.len}s.
#example Example 3: A part is known
A child has read 27 pages. That is 3/11 of the book. How many pages does the book have?
Three parts are 27 pages, so one part is 27 ÷ 3 = 9 pages. The book has 11 parts: 11 × 9 = 99 pages.
#example Example 4: Two groups and a goal
Mia pours 2 jugs with ${x.a} ${x.vol} each and 3 jugs with ${x.b} ${x.vol} each. She needs ${x.G} ${x.vol}s in all. How much is missing?
1. First group: 2 × ${x.a} = ${x.A}.
2. Second group: 3 × ${x.b} = ${x.B}.
3. Together: ${x.A} + ${x.B} = ${x.AB}.
4. Up to the goal: ${x.G} − ${x.AB} = **${x.miss}** ${x.vol}.
#watch Watch out
- "3/11 of the wire" and "3/11 ${x.len}" are not the same. The first is a part of the whole roll, the second is a length.
- Multiply only what comes again and again. A single piece is added or taken away once.
#check Check yourself
Less than 1 times a number must be less than the number. If one glass holds less than 1 ${x.vol}, then 5 glasses hold less than 5 ${x.vol}s.
#sum Remember
- Again and again, or a part of: multiply.
- A part is known and the whole is asked: find one part first.
- Write down every step with its unit.`);

/** 8.5.2, each version with its own numbers */
const partOf = (x: { vol: string; cap: string; full: string; cf: string; drink: string; rest: string; left: string; w: string; m: string; u: string; mu: string }) => lesson(`
# A part of a part
Half of the children in a class play soccer. One third of these children are goalkeepers. What part of the class is that? It is 1/3 of 1/2. The second fraction does not count the whole class, but only the soccer group.
In such stories the word "of" tells you to multiply.
#example Example 1: Find the whole of each fraction
10/11 of the plants in a garden are flowers. 3/10 of the flowers are red. What part of all the plants are red flowers?
- 10/11 is a part of all the plants.
- 3/10 is a part of the flowers.
So take 3/10 of 10/11: 3/10 × 10/11 = 30/110 = **3/11**.
#example Example 2: The others
What part of all the plants in example 1 are flowers, but not red? If 3/10 of the flowers are red, then 7/10 of them are not. 7/10 × 10/11 = 70/110 = **7/11**.
#example Example 3: An amount
A bag holds ${x.m} ${x.w} of rice. A cook uses ${x.u} of it. That is ${x.u} × ${x.m} = **${x.mu}** ${x.w}.
#example Example 4: Three steps in one story
A bottle that holds ${x.cap} ${x.vol} is ${x.full} full. Zoe drinks ${x.drink} of the juice. How much juice is left?
1. How much is in it? ${x.full} × ${x.cap} = ${x.cf} ${x.vol}.
2. What part is left? 1 − ${x.drink} = ${x.rest}.
3. ${x.rest} × ${x.cf} = **${x.left}** ${x.vol}.
You can also find out how much she drinks and take it away. Both ways lead to the same answer.
# Draw it
Draw a square for the whole. Cut it into columns for the first fraction. Then cut only these columns into rows for the second fraction. The part where both meet is the answer.
#watch Watch out
- Ask "a part of what?" for every fraction.
- Do not add the two fractions. They belong to different wholes.
- "What is left?" needs the other part: 1 minus the fraction.
#check Check yourself
A part of a part is smaller than the first part. 3/11 is less than 10/11, so the answer in example 1 makes sense.
#sum Remember
- "Of" means multiply.
- Each fraction has its own whole.
- For the rest, use 1 minus the fraction.`);

/** 8.6.2, each version with its own numbers */
const areas = (x: { u: string; a: string; b: string; ab: string; L: string; w: string; Lw: string; s: string; ss: string; rest: string; c: string; d: string; e: string; de: string; cde: string }) => lesson(`
# Area with fractions
The area tells how much space is inside a shape. For a rectangle you multiply the length by the width. This is also true when the sides are fractions.
Think of a square with sides of 1 ${x.u}. Its area is 1 square ${x.u}. A mat that is ${x.a} ${x.u} by ${x.b} ${x.u} fits into it, so its area must be less than 1 square ${x.u}.
#example Example 1: A mat
${x.a} × ${x.b} = **${x.ab}** square ${x.u}. Not the plain ${x.u}, but the square ${x.u} is the unit, because you count little squares and not a length.
#example Example 2: A long path
A path is ${x.L} ${x.u}s long and ${x.w} ${x.u} wide. Its area is ${x.L} × ${x.w} = **${x.Lw}** square ${x.u}s. It is less than ${x.L} square ${x.u}s, because the path is narrower than 1 ${x.u}.
#example Example 3: A part is cut out
From the mat in example 1 someone cuts out a square with sides of ${x.s} ${x.u}. The square has an area of ${x.s} × ${x.s} = ${x.ss}. What is left is ${x.ab} − ${x.ss} = **${x.rest}** square ${x.u}.
#example Example 4: A strip is cut off
A piece of cloth is ${x.c} ${x.u} long and ${x.d} ${x.u} wide. A strip that is ${x.e} ${x.u} wide is cut off along the whole long side. How much cloth is left?
1. The length stays ${x.c} ${x.u}.
2. The new width is ${x.d} − ${x.e} = ${x.de} ${x.u}.
3. The area is ${x.c} × ${x.de} = **${x.cde}** square ${x.u}.
One small drawing shows at once which side changes and which side stays.
#watch Watch out
- Around it or inside it? For a fence or a frame you add the sides. For cloth, paint or grass you multiply.
- A square with sides of ${x.s} ${x.u} does not have an area of ${x.s}. Multiply the side by itself.
- Take away areas from areas and lengths from lengths, never mixed.
#check Check yourself
Are both sides less than 1 ${x.u}? Then the area must be less than each of the two numbers.
#sum Remember
- Area = length × width, also with fractions.
- The unit is a square ${x.u}.
- Cut out: find both areas, then subtract.`);

/** 8.9.1, each version with its own numbers */
const mixedStories = (x: { dist: string; len: string; vol: string; r: string; t: string; rf: string; tf: string; p: string; P: string; a: string; m: string; am: string; more: string; l: string; w: string; lw: string; LW: string; h1: string; v1: string; d1: string; h2: string; v2: string; d2: string; dd: string }) => lesson(`
# When do I multiply mixed numbers?
There are three typical stories:
- So much for each one: ${x.r} ${x.dist}s in each hour, for ${x.t} hours.
- So many times as much: one tree is ${x.m} times as tall as another.
- Length and width: the area of a floor.
First write the mixed numbers as fractions greater than 1. Then multiply the numerators and the denominators.
#example Example 1: So much for each hour
A group walks ${x.r} ${x.dist}s each hour. How far does it get in ${x.t} hours?
1. ${x.t} = ${x.tf} and ${x.r} = ${x.rf}.
2. ${x.tf} × ${x.rf} = ${x.p} = **${x.P}** ${x.dist}s.
#example Example 2: How much more?
A bush is ${x.a} ${x.len}s tall. A tree is ${x.m} times as tall. How much taller is the tree?
1. The tree: ${x.m} × ${x.a} = ${x.am} ${x.len}s.
2. The question asks for the difference: ${x.am} − ${x.a} = **${x.more}** ${x.len}s.
#example Example 3: An area
A room is ${x.l} ${x.len}s long and ${x.w} ${x.len}s wide. ${x.l} × ${x.w} = ${x.lw} = **${x.LW}** square ${x.len}s.
#example Example 4: Two parts with different speeds
A boat goes ${x.v1} ${x.dist}s each hour for ${x.h1} hours. Then it goes ${x.v2} ${x.dist}s each hour for ${x.h2} hours. How far does it go in all?
1. First part: ${x.h1} × ${x.v1} = ${x.d1}.
2. Second part: ${x.h2} × ${x.v2} = ${x.d2}.
3. Together: ${x.d1} + ${x.d2} = **${x.dd}** ${x.dist}s.
You cannot add the speeds first, because they belong to different times.
#watch Watch out
- Do not multiply only the wholes and only the fractions. Two parts would be missing.
- "${x.m} times as tall" and "${x.m} ${x.len}s taller" are different stories.
- Read the question to the end: is it the new amount or the difference?
#check Check yourself
Round both numbers before you start. In example 1 the answer must lie between the product of the two smaller whole numbers and the product of the two greater ones.
#sum Remember
- Mixed numbers become fractions greater than 1.
- For each, times as much, area: multiply.
- Estimate first, then you will find your mistakes.`);

/** 8.9.2, each version with its own numbers */
const recipes = (x: { dry: string; wet: string; f: string; ff: string; k: string; kf: string; kfr: string; h: string; w: string; hw: string; n: string; n2: string; t: string; b: string; tb: string; fl: string; su: string; df: string; m: string; dfm: string; G: string; one: string; kone: string; miss: string }) => lesson(`
# Make the recipe bigger or smaller
A recipe is made for a certain number of people. If more people come, you need more of everything. If only a few come, you need less. Each amount is multiplied by the same number. Then the food tastes the same.
- Two times the recipe: every amount times 2.
- Half of the recipe: every amount times 1/2.
- One and a half times the recipe: every amount times 1 1/2.
#example Example 1: Several times
One bread needs ${x.f} ${x.dry}s of flour. How much do ${x.k} breads need?
${x.k} × ${x.f} = ${x.k} × ${x.ff} = ${x.kf} = **${x.kfr}** ${x.dry}s.
#example Example 2: Only a part
A soup needs ${x.w} ${x.wet}s of water. Sue makes only ${x.h} of the recipe. She needs ${x.h} × ${x.w} = **${x.hw}** ${x.wet}s.
#example Example 3: For more people
${x.b} ${x.dry}s of rice are enough for ${x.n} people. How much do you need for ${x.n2} people?
1. Do not think of the difference between the numbers of people. Ask how many times as many people come: ${x.n2} ÷ ${x.n} = ${x.t}.
2. So you need ${x.t} times as much rice: ${x.t} × ${x.b} = **${x.tb}** ${x.dry}s.
#example Example 4: Two amounts and their difference
A cake has ${x.fl} ${x.dry}s of flour and ${x.su} ${x.dry} of sugar. Ben makes ${x.m} times the recipe. How much more flour than sugar does he use?
You can find both amounts and subtract. Or you can subtract first: ${x.fl} − ${x.su} = ${x.df}, and then multiply: ${x.m} × ${x.df} = **${x.dfm}** ${x.dry}s. The second way is shorter.
#example Example 5: Is there enough?
One pan needs ${x.one} ${x.wet}s of milk. For 4 pans that is 4 × ${x.one} = ${x.kone} ${x.wet}s. There are only ${x.G} ${x.wet}s, so ${x.kone} − ${x.G} = **${x.miss}** ${x.wet} is missing.
#watch Watch out
- Never add the same amount to everything. A recipe grows by multiplying.
- Change all the ingredients, not only the first one.
#check Check yourself
More than 1 recipe: every amount must get greater. Less than 1 recipe: every amount must get smaller.
#sum Remember
- Find out how many times the recipe is made.
- Multiply each amount by this number.
- Then answer the question: the amount, the rest, or what is missing.`);

export const INTRO8 = {
  // ---- 8.1.1 ----
  um: lesson(`
# Hops of the same length
A unit fraction has a 1 on top: 1/2, 1/3, 1/11. It is one part of a whole that is cut into equal parts.
In the picture every hop is 1/6 long. There are 5 hops, and they start at 0. So they end at 5/6. We write 5 × 1/6 = 5/6. Multiplying is a short way to add the same number again and again.
#example Example 1: More than one whole
13 hops of 1/11 start at 0. Where do they end?
1. 13 × 1/11 = 13/11.
2. 11 parts make one whole, and 2 parts are left.
3. The hops end at **1 2/11**.
The denominator stays 11, because the size of the hops does not change.
#example Example 2: Strips
Two strips are cut into 14 parts each. On the first one all the parts are blue, and on the second one 7 of them. That is 14 + 7 = 21 parts of 1/14.
21 × 1/14 = 21/14 = 1 7/14, and in simplest form **1 1/2**.
#example Example 3: How many hops?
How many hops of 1/11 go from 0 to 3? One whole has 11 hops, so three wholes have 3 × 11 = 33 hops.
#example Example 4: Smaller hops to the same place
A rabbit makes 4 hops of 1/11 and stops at a flower. A mouse goes to the same flower with hops of 1/22. How many hops does the mouse make?
1. A hop of the mouse is half as long as a hop of the rabbit.
2. So the mouse needs two hops for each hop of the rabbit: 4 × 2 = 8 hops.
3. Check it: 4/11 and 8/22 are the same number.
#watch Watch out
- Do not multiply the denominator. 13 hops of 1/11 are not 1/143. That would be a tiny step!
- All the strips together are not one whole. Each strip is one whole.
#check Check yourself
Are there more hops than parts in a whole? Then you must land after 1.
#sum Remember
- k hops of 1/n end at k/n.
- As many parts as the denominator says make one whole.
- Write the answer in simplest form.`, { "Hops of the same length": hops(6, 1, 5) }),

  // ---- 8.1.2 ----
  cm: lesson(`
# Which picture fits?
3 × 2/11 means 3 groups with 2/11 in each group. A good model shows three things:
- the number of groups: 3,
- the parts in each group: 2,
- the parts of one whole: 11.
In the picture the strip has 11 parts. Every color is one group. You see 3 colors with 2 parts each, so this is a model of 3 × 2/11.
#example Example 1: Read a strip
A strip has 13 parts. There are 4 colors, and each color has 3 parts. Which multiplication is it?
Groups: 4. In each group: 3 of 13 parts. So it is 4 × 3/13. The colored parts together are 12/13.
#example Example 2: Read the hops
On a number line each whole is cut into 11 parts. There are 5 hops, and each hop goes over 4 parts. This is 5 × 4/11. The last hop ends at 20/11, and that is **1 9/11**.
#example Example 3: Find the mistake
Someone draws 3 × 5/13 with three strips. On every strip 6 parts are blue. What is wrong? The groups are right, but in each group there is one part too many.
#example Example 4: How many strips do I need?
You want to color 5 groups of 4/11, one right after the other, without leaving a gap. Each strip has 11 parts. How many strips do you need?
1. Count the parts: 5 × 4 = 20.
2. One strip has 11 parts. 20 is more than 11, but less than 22.
3. So one strip is not enough. You need 2 strips, and 2 parts stay white.
#watch Watch out
- 3 × 2/11 and 2 × 3/11 have the same product, but they are different pictures.
- Count the parts of one whole. Two strips with 11 parts each do not make a denominator of 22.
#check Check yourself
Say the picture aloud: "4 groups of 3 thirteenths". Then write the numbers in this order.
#sum Remember
- Groups first, then the fraction in one group.
- The denominator tells how many parts one whole has.
- Look at groups, parts in a group and parts in a whole.`, { "Which picture fits?": bars({ n: 11, k: 2, k2: 2, k3: 2 }) }),

  // ---- 8.1.3 ----
  qm: lesson(`
# An equation with a hole
An equation and a picture tell the same story. If a number is missing in the equation, look for it in the picture.
In the picture there are 2 hops, and each one goes over 4 parts of 1/5. So the picture says 2 × 4/5. It ends after 8 parts: 8/5, and that is 1 3/5.
#example Example 1: The product is missing
4 × 5/11 = ___
4 groups with 5 parts are 20 parts of 1/11: 20/11 = **1 9/11**.
#example Example 2: The number of groups is missing
___ × 3/11 = 1 7/11
1. Write the product as parts: 1 7/11 = 18/11.
2. Each group has 3 parts, and 18 ÷ 3 = 6.
3. So the blank is 6.
#example Example 3: The fraction is missing
4 × ___ = 2 2/11
2 2/11 = 24/11. Share the 24 parts into 4 equal groups: 24 ÷ 4 = 6. The fraction is **6/11**.
#example Example 4: Two sides
3 × 8/11 = 4 × ___
1. The left side has 3 × 8 = 24 parts.
2. The right side must have the same 24 parts, but in 4 groups: 6 parts in each.
3. The blank is 6/11.
#example Example 5: Something must be added
2 × 9/11 + ___ = 3
The groups make 18/11 = 1 7/11. Up to 3 it is 3 − 1 7/11 = **1 4/11**.
#watch Watch out
- Do not put the product into the blank when a group is missing.
- Count the blue parts of all the strips, but remember: one strip is one whole.
#check Check yourself
Put your number into the blank and work out the equation from the left to the right. Both sides must be the same.
#sum Remember
- Change mixed numbers into parts first.
- Groups times parts in a group = all the parts.
- A factor is missing: share the parts.`, { "An equation with a hole": hops(5, 2, 2, 4) }),

  // ---- 8.1.4 ----
  mu: lesson(`
# Counting with parts
You can count by ones, by twos or by tens. You can also count by a fraction. Count by 1/11:
1/11, 2/11, 3/11, 4/11 and so on.
These numbers are the multiples of 1/11. The 4th multiple is 4 × 1/11 = 4/11, and the 15th multiple is 15 × 1/11 = 15/11, or **1 4/11**.
# Simplest form can hide the pattern
Count by 1/14: 1/14, 1/7, 3/14, 2/7. It looks strange, but the steps are all equal. 1/7 is just 2/14 in simplest form, and 2/7 is 4/14. If you cannot see the pattern, write all the numbers with the same denominator.
#example Example 1: What comes next?
1 9/14, 1 5/7, 1 11/14, ___
1. With 14 in the denominator: 1 9/14, 1 10/14, 1 11/14.
2. The next one is 1 12/14, in simplest form **1 6/7**.
#example Example 2: Which multiple is it?
2 3/11 = ___ × 1/11
2 wholes are 22 parts, and 3 more are 25. So the number is 25.
#example Example 3: Is it a multiple?
Is 5/7 a multiple of 1/14? Yes, because 5/7 = 10/14. Is 1/3 a multiple of 1/14? No, 3 does not divide 14, so you cannot write 1/3 as fourteenths.
#example Example 4: How many are in between?
How many multiples of 1/11 are greater than 1 and less than 1 6/11?
1 is the 11th multiple, and 1 6/11 is the 17th one. Between them are the 12th, 13th, 14th, 15th and 16th. That makes 5 numbers, not 6, because the two ends do not count.
#watch Watch out
- The size of the parts stays. After 1 comes 1 1/11 and not 1 1/12.
- Do not count the ends if the question says "between".
#check Check yourself
Take the difference between two neighbors. It must always be the unit fraction.
#sum Remember
- The k-th multiple of 1/n is k/n.
- Write all the numbers with the same denominator to see the pattern.
- Wholes times n, plus the extra parts: that is the number of the multiple.`),

  // ---- 8.1.5 ----
  mf: lesson(`
# Bigger steps
Now the steps are not 1/11, but for example 4/11. Count by 4/11:
4/11, 8/11, 1 1/11, 1 5/11, 1 9/11 and so on.
Each time 4 parts are added. When you have 11 parts or more, you make a new whole.
#example Example 1: The next number
1 2/13, 1 7/13, 1 12/13, ___
1. Each step is 5/13.
2. 1 12/13 + 5/13 = 1 17/13.
3. 17/13 is one whole and 4/13. The next number is **2 4/13**.
#example Example 2: A multiple that is far away
What is the 9th multiple of 4/11? You do not have to count nine times. 9 × 4/11 = 36/11 = **3 3/11**.
#example Example 3: Which multiple is it?
4 4/11 = ___ × 4/11
4 4/11 is 48/11. 48 parts in steps of 4: 48 ÷ 4 = 12. It is the 12th multiple.
#example Example 4: The first one after a whole number
What is the least multiple of 4/11 that is greater than 2?
1. 2 wholes are 22 parts of 1/11.
2. Count by 4: 4, 8, 12, 16, 20, 24. The first one after 22 is 24.
3. 24/11 = **2 2/11**.
#example Example 5: From one multiple to another
The 3rd multiple of a fraction is 1 4/11. What is the 8th multiple? 1 4/11 = 15/11, so one step is 5/11. Then 8 × 5/11 = 40/11 = **3 7/11**.
#watch Watch out
- The numerator grows by the step, and the denominator stays.
- From the 3rd to the 8th multiple it is 5 steps, not 5.
#check Check yourself
Change the number into parts. The number of parts must be a multiple of the numerator: 48 is a multiple of 4.
#sum Remember
- The k-th multiple of a/n is k × a/n.
- Work with the number of parts. It is a whole number, and that is easy.
- Make new wholes at the end.`),

  // ---- 8.2.1 ----
  ar: lesson(`
# Parts of many things
Look at the array. It has 5 equal rows with 6 counters in each, 30 in all. 2 rows are blue.
One row is 1/5 of all the counters, and two rows are 2/5. So 2/5 × 30 = 12. Just count: 2 rows with 6 counters are 12.
# The two steps
1. Divide by the denominator: how many counters are in one row?
2. Multiply by the numerator: how many rows do you take?
#example Example 1: Find a part
What is 7/11 × 55? Think of 55 counters in 11 equal rows. 55 ÷ 11 = 5 in each row. 7 rows are 7 × 5 = **35** counters.
#example Example 2: The white counters
In an array with 11 rows 7 rows are blue. The other 4 rows are white. So 4/11 of the counters are white. Count the rows, not the columns!
#example Example 3: From the part to the whole
18 counters are 2/11 of an array. How many are there in all?
2 rows are 18 counters, so one row is 9. The whole array has 11 rows: 11 × 9 = **99**.
#example Example 4: Two colors
An array has 44 counters. 3/11 of them are blue. Half of the other counters are red. The rest stays white. How many are white?
1. Blue: 44 ÷ 11 = 4, and 3 × 4 = 12.
2. The others: 44 − 12 = 32.
3. Half of them are red: 16. So 16 counters stay white.
"Half of the others" is not half of all. Always ask: a part of what?
#watch Watch out
- 7/11 × 55 is not 7. The fraction counts rows, and a row has many counters.
- Do not stop after the division. That is only one row.
#check Check yourself
A fraction less than 1 gives a number that is less than all. And the blue and the white counters together must be all of them.
#sum Remember
- Divide by the denominator, multiply by the numerator.
- The denominator tells the number of equal rows.
- From a part to the whole: first find one row.`, { "Parts of many things": arr(5, 6, 2) }),

  // ---- 8.2.2 ----
  fo: lesson(`
# No picture needed
You know how to find 2/5 of 30 in an array. Now the numbers get greater, and you work without a picture. The two steps are the same: divide by the denominator, then multiply by the numerator.
#example Example 1: One step after the other
What is 6/13 of 169?
1. 169 ÷ 13 = 13. That is 1/13.
2. 6 × 13 = **78**.
Divide first. If you multiply first, you get 1,014, and then the division is harder. The answer is the same.
#example Example 2: Time and other units
How many minutes are 3/5 of an hour? An hour has 60 minutes. 60 ÷ 5 = 12, and 3 × 12 = 36 minutes.
#example Example 3: The whole is missing
77 is 7/11 of a number. Which number is it?
1. 7 parts are 77, so one part is 77 ÷ 7 = 11.
2. All 11 parts are 11 × 11 = **121**.
#example Example 4: From one part to another
4/11 of a number is 48. What is 3/4 of the same number?
1. One part is 48 ÷ 4 = 12, so the number is 11 × 12 = 132.
2. Now take the other fraction: 132 ÷ 4 = 33, and 3 × 33 = 99.
First find the number itself. Then you can take every part of it.
#example Example 5: What is left?
A bus has 52 seats. 9/13 of them are taken. Then 4/13 are free: 52 ÷ 13 = 4, and 4 × 4 = 16 seats. It is faster to take the other part than to subtract.
#watch Watch out
- "Of a number" or "is a number"? In "48 is 4/11 of a number" the 48 is the part, not the whole.
- With two groups, both fractions can belong to the same whole. Then find each part and take both away.
#check Check yourself
Is the fraction more than 1/2? Then the part must be more than half of the number.
#sum Remember
- Part: divide by the denominator, multiply by the numerator.
- Whole: divide by the numerator, multiply by the denominator.
- Keep track of what the whole is.`),

  // ---- 8.2.3 ----
  nl: lesson(`
# A part of the way
In the picture the way from 0 to 3 is cut into 5 equal hops. Each hop is 1/5 of the way. How long is one hop? 3 wholes shared into 5 hops: 3 ÷ 5 = 3/5. So 1/5 × 3 = 3/5.
Two hops go 2/5 of the way: 2/5 × 3 = 6/5, and that is 1 1/5.
#example Example 1: Where do the hops end?
11 equal hops go from 0 to 4. Where do 7 hops end?
1. One hop is 1/11 of 4: 4/11.
2. 7 hops: 7 × 4/11 = 28/11 = **2 6/11**.
#example Example 2: Two different questions
In example 1, which part of the way is it? That is 7/11. And which number is it? That is 2 6/11. Be careful: the part of the way is less than 1, but the number can be greater than 1.
#example Example 3: How far is it to the end?
From 2 6/11 to 4 it is 4 − 2 6/11 = 1 5/11. You can also count the hops that are left: 4 hops of 4/11 are 16/11, and that is **1 5/11**, too.
#example Example 4: Two points
Point A is 2/3 of the way from 0 to 5. Point B is 1/11 of the way from 0 to 5. How far is it from B to A?
1. A: 2/3 × 5 = 10/3 = 3 1/3.
2. B: 1/11 × 5 = 5/11.
3. Distance: 3 1/3 − 5/11 = 3 11/33 − 15/33 = **2 29/33**.
#watch Watch out
- The line does not always end at 1. Look at the last number!
- 7/11 of the way to 4 is not 7/11.
#check Check yourself
Half of the way to 4 is 2. 7/11 is a little more than 1/2, so the point must be a little after 2. It is.
#sum Remember
- One hop is the whole way divided by the number of hops.
- a/n × K: a hops, when n hops go to K.
- Part of the way and number on the line are two different things.`, { "A part of the way": hops(5, 3, 5, 3) }),

  // ---- 8.3.1 ----
  m1: lesson(`
# The rule without a picture
To multiply a fraction by a whole number, multiply the numerator by the whole number. The denominator stays.
Why? 6 × 2/13 are 6 groups of 2 parts. That makes 12 parts, and each part is still 1/13. So 6 × 2/13 = 12/13.
#example Example 1: A mixed number comes out
5/13 × 9 = 45/13. 13 goes into 45 three times, and 6 parts are left: **3 6/13**.
#example Example 2: Common factors first
What is 9/14 × 21?
1. 14 and 21 have the common factor 7. Divide both: 14 ÷ 7 = 2 and 21 ÷ 7 = 3.
2. Now it is 9/2 × 3 = 27/2 = **13 1/2**.
The numbers stay small, and you do not have to simplify at the end.
#example Example 3: Swap the factors
7 × 4/13 and 4 × 7/13 are both 28/13. You may swap the whole number and the numerator, because both are multiplied. But the denominator must stay where it is.
#example Example 4: Use what you know
13 × 5/13 = 5. What is 15 × 5/13? These are two groups more: 5 + 10/13 = **5 10/13**.
#example Example 5: A hole on one side
4 × 9/13 = ___ + 2 × 6/13
1. The left side: 36/13 = 2 10/13.
2. The known part on the right side: 12/13.
3. The blank: 36/13 − 12/13 = 24/13 = **1 11/13**.
#watch Watch out
- Multiplying the denominator makes the parts smaller. That is a division.
- Multiplying both numbers changes nothing: 10/26 is still 5/13.
#check Check yourself
Is the fraction less than 1? Then the product is less than the whole number. 9/14 × 21 must be less than 21.
#sum Remember
- Whole number times numerator, same denominator.
- Divide by common factors first.
- Write a mixed number in simplest form.`),

  // ---- 8.3.2 ----
  m2: lesson(`
# Greater numbers and more steps
Now a product is only one part of the task. Maybe something is added, or there are parentheses. The order is the same as with whole numbers:
1. Parentheses first.
2. Then multiply.
3. Then add and subtract.
#example Example 1: Multiply before you subtract
5 × 6/11 − 1/2
5 × 6/11 = 30/11 = 2 8/11. Then 2 8/11 − 1/2 = 2 16/22 − 11/22 = **2 5/22**.
#example Example 2: Parentheses
8 × (3/11 + 2/11)
In the parentheses: 5/11. Then 8 × 5/11 = 40/11 = **3 7/11**. You may also multiply each fraction by 8 and add: 24/11 + 16/11 = 40/11. But never only one of them!
#example Example 3: Compare without calculating everything
Which one is greater, 10/11 × 33 or 5/13 × 39? 10/11 is almost 1, so the first one is almost 33. 5/13 is less than 1/2, so the second one is less than 20. The first one is greater.
#example Example 4: Two times a part
Start with 110. Take away 3/11 of it. Then take away 1/8 of what is left. What number is left?
1. 3/11 of 110 is 30, and 110 − 30 = 80.
2. 1/8 of 80 is 10. Now 80 is the whole, not 110!
3. 80 − 10 = **70**.
Shorter: after the first step 8/11 is left, and after the second step 7/8 of it.
#example Example 5: Between which whole numbers?
7 × 8/13 = 56/13 = 4 4/13. It is greater than 4 and less than 5. The first whole number after it is 5.
#watch Watch out
- From left to right is not always right: × comes before + and −.
- "Of what is left" means that the whole has changed.
#check Check yourself
Estimate with 0, 1/2 and 1. Then you see at once if your answer can be true.
#sum Remember
- Parentheses, then ×, then + and −.
- Write one line for each step.
- Ask in each step: what is the whole now?`),

  // ---- 8.3.3 ----
  mw: many({ len: "meter", vol: "liter", k: "9", f: "4/11", kf: "36/11", r: "3 3/11", L: "22", h: "6", lh: "16", c: "4 1/2", left: "11 1/2", a: "7/11", A: "1 3/11", b: "3/11", B: "9/11", AB: "2 1/11", G: "3", miss: "10/11" }),

  // ---- 8.4.1 ----
  ug: lesson(`
# A piece of a piece
Take a piece of paper. Fold it into 3 equal columns and color one of them. That is 1/3. Now fold it the other way into 4 equal rows. Each column is cut into 4 pieces. One of these pieces is 1/4 of 1/3.
What part of the whole paper is it? There are 3 × 4 = 12 equal pieces, so one piece is 1/12. In the picture it is the green part, where the column and the row cross.
# The rule for unit fractions
Multiply the denominators. The numerator is 1 × 1 = 1.
1/3 × 1/4 = 1/12.
#example Example 1: A cake
There is 1/2 of a cake left. Ivy takes 1/11 of this piece. That is 1/11 × 1/2 = **1/22** of the whole cake. Ivy's piece is small, and the fraction is small, too: the denominator is greater.
#example Example 2: Folding
A strip is folded into 7 equal parts, and each part again into 11 equal parts. There are 7 × 11 = 77 small parts. Each one is **1/77** of the strip.
#example Example 3: A denominator is missing
1/11 × ___ = 1/99. What times 11 is 99? It is 9. So the missing fraction is 1/9.
#example Example 4: Two products that are equal
1/8 × 1/3 = 1/2 × ___
1. The left side: 1/24.
2. The right side must be 1/24, too. 2 × 12 = 24.
3. The missing fraction is **1/12**.
#watch Watch out
- Do not add the denominators. Columns and rows cross, so you multiply.
- A greater denominator means a smaller piece. 1/77 is less than 1/22.
#check Check yourself
A piece of a piece must be smaller than both fractions. 1/12 is smaller than 1/3 and smaller than 1/4.
#sum Remember
- 1/n × 1/m: n columns and m rows make n × m pieces.
- The product of two unit fractions is a unit fraction.
- The more pieces, the smaller each one is.`, { "A piece of a piece": sqr(1, 3, 1, 4, { mode: "mix" }) }),

  // ---- 8.4.2 ----
  fg: lesson(`
# Columns and rows
The square in the picture is 1 whole. 3 of the 5 columns are blue or green: 3/5. 2 of the 4 rows are yellow or green: 2/4. The green part is where both meet. It is 2/4 of the 3/5.
Count the small parts: in the whole square there are 5 × 4 = 20, and in the green part there are 3 × 2 = 6. So 3/5 × 2/4 = 6/20, in simplest form 3/10.
# What the picture tells
- All the small parts: denominator times denominator.
- The green parts: numerator times numerator.
#example Example 1: Without a picture
How many parts does a square for 4/11 × 2/3 have, and how many are green? 11 × 3 = 33 parts, and 4 × 2 = 8 of them are green. The product is **8/33**.
#example Example 2: A missing fraction
4/11 × ___ = 20/77. The square has 77 parts, so there are 77 ÷ 11 = 7 rows. 20 parts are green in 4 columns, so 20 ÷ 4 = 5 rows are used. The fraction is **5/7**.
#example Example 3: Only blue
In the square for 4/11 × 2/3, what part is blue, but not green? Blue and green together are 4 columns with 3 parts, that is 12 parts. 8 of them are green. So 12 − 8 = 4 parts are only blue: **4/33**.
#example Example 4: No color at all
What part of this square stays white? White are the columns without blue and the rows without yellow. 11 − 4 = 7 columns and 3 − 2 = 1 row: 7 × 1 = 7 parts. That is **7/33**. Do not just subtract 4/11 and 2/3 from 1. Then the green part would be taken away two times.
#watch Watch out
- Count all the small parts of the square, not only the white ones.
- Do not add. 4 columns and 2 rows make 8 parts, not 6.
#check Check yourself
The green part is smaller than the blue columns and smaller than the yellow rows.
#sum Remember
- Columns show one fraction, rows the other.
- Green parts over all parts is the product.
- The four areas of the square together are 1.`, { "Columns and rows": sqr(3, 5, 2, 4, { mode: "mix" }) }),

  // ---- 8.5.1 ----
  ff: lesson(`
# The rule
In the square model you counted columns and rows. Now you do it with numbers only:
- numerator times numerator,
- denominator times denominator.
2/11 × 5/7 = 10/77. That is all! You do not need a common denominator. Only adding and subtracting need it.
#example Example 1: Simplify at the end
6/11 × 2/9 = 12/99. Both numbers can be divided by 3: **4/33**.
#example Example 2: Simplify first
7/12 × 9/14
1. 7 and 14 have the factor 7: they become 1 and 2.
2. 9 and 12 have the factor 3: they become 3 and 4.
3. Now it is 1/4 × 3/2 = **3/8**.
You may divide a numerator and a denominator by the same number, also across the × sign. But never two numerators.
#example Example 3: Three fractions
2/3 × 9/11 × 1/4 = 18/132. Divide both by 6: **3/22**. Go on as with two fractions: all the numerators, all the denominators.
#example Example 4: Parentheses
(1/2 + 1/11) × 2/3
1. In the parentheses you need a common denominator: 11/22 + 2/22 = 13/22.
2. Then multiply: 13/22 × 2/3 = 26/66 = **13/33**.
#example Example 5: How much less?
How much less is 3/4 of 8/11 than 8/11? 3/4 × 8/11 = 24/44 = 6/11. The difference is 8/11 − 6/11 = **2/11**. And look: that is just 1/4 of 8/11, the part you did not take.
#watch Watch out
- Do not turn the second fraction around.
- Do not add the numerators or the denominators.
#check Check yourself
Two fractions less than 1: the product is less than each of them. If it is greater, something went wrong.
#sum Remember
- Top times top, bottom times bottom.
- Divide by common factors, before or after.
- "Of" means multiply.`),

  // ---- 8.5.2 ----
  fw: partOf({ vol: "liter", w: "kilogram", cap: "3/4", full: "10/11", cf: "15/22", drink: "3/5", rest: "2/5", left: "3/11", m: "9/10", u: "4/11", mu: "18/55" }),

  // ---- 8.5.3 ----
  b1: lesson(`
# Look at the top and at the bottom
In a multiplication the numerators make one little task and the denominators make another one. If a number is missing, look only at its own task.
#example Example 1: A whole fraction is missing
3/11 × ___ = 15/88
1. Top: 3 times what is 15? It is 5.
2. Bottom: 11 times what is 88? It is 8.
3. The missing fraction is **5/8**.
#example Example 2: Only one number is missing
7/13 × 4/___ = 28/39. The tops fit: 7 × 4 = 28. Bottom: 13 times what is 39? The number is **3**.
#example Example 3: The product was simplified
2/11 × ___ = 3/22
Top: 2 times what is 3? That does not work. So the product was simplified. Write it with greater numbers: 3/22 = 6/44. Now 2 × 3 = 6 and 11 × 4 = 44. The missing fraction is **3/4**.
Try the product with 2 times, 3 times or 4 times the numbers, until both tasks work.
#example Example 4: A secret fraction
3/11 times a secret fraction is 15/77. What is the secret fraction times 1/2?
1. First find the secret fraction: 3 × 5 = 15 and 11 × 7 = 77. It is 5/7.
2. Now multiply: 5/7 × 1/2 = **5/14**.
Do not multiply the product 15/77 by 1/2. The 3/11 is still in it.
#watch Watch out
- The numerators are multiplied, not added. 3 and what make 15? Not 12!
- A missing factor can be greater than the product. 5/8 is greater than 15/88.
#check Check yourself
Put the fraction into the blank and multiply. Then simplify. You must get the product.
#sum Remember
- Numerators and denominators: two small tasks.
- If a task does not work, write the product with greater numbers.
- "Which fraction of 2/11 is 3/22?" is the same question.`),

  // ---- 8.5.4 ----
  b2: lesson(`
# More than one thing in the way
The sentences get longer now. There may be three factors, or something on both sides, or something that is added. Do not guess. Make the sentence shorter, step by step, until you see the form you know: fraction times blank is product.
#example Example 1: Three factors
2/3 × ___ × 1/11 = 8/165
1. Put the two known factors together: 2/3 × 1/11 = 2/33.
2. Now it is short: 2/33 × ___ = 8/165.
3. 2 × 4 = 8 and 33 × 5 = 165. The blank is **4/5**.
#example Example 2: Both sides
5/11 × 3/7 = 3/11 × ___
The left side is 15/77. 3 × 5 = 15 and 11 × 7 = 77, so the blank is **5/7**. Did you see it? The numerators 5 and 3 just changed places.
#example Example 3: Something is added
1/3 × ___ + 2/11 = 1/3
1. Take away what was added: 1/3 − 2/11 = 11/33 − 6/33 = 5/33.
2. 1/3 × ___ = 5/33. The blank is **5/11**.
#example Example 4: First work out the other side
3/11 × ___ = 1/11 + 1/22
1. The right side: 2/22 + 1/22 = 3/22.
2. 3/11 × ___ = 3/22. 3 × 1 = 3 and 11 × 2 = 22.
3. The blank is **1/2**.
#example Example 5: The product is in simplest form
3/4 × ___/9 = 1/6. The bottom is 4 × 9 = 36, and 1/6 = 6/36. Top: 3 times what is 6? It is **2**.
#watch Watch out
- Undo + and − first, then look at the multiplication.
- The sum on the other side is not the blank.
#check Check yourself
Put your fraction in and work out each side alone. Are they equal?
#sum Remember
- Work out everything you can without the blank.
- Undo what was added.
- Then it is an easy sentence: two tasks, top and bottom.`),

  // ---- 8.6.1 ----
  ua: lesson(`
# Inside the unit square
The big square in the picture has sides of 1 unit. Its area is 1 square unit. It is cut into 4 columns and 3 rows, so there are 12 small rectangles. Each one is 1/4 unit wide and 1/3 unit tall, and its area is 1/4 × 1/3 = 1/12 square unit.
The blue rectangle is 3 columns wide and 2 rows tall. It has 3 × 2 = 6 small rectangles: 6/12, or 1/2 square unit. And this is the same as 3/4 × 2/3.
So area and multiplying fractions are one thing: width times height.
#example Example 1: Read the sides
A blue rectangle is 5 of 11 columns wide and 3 of 4 rows tall. Its sides are 5/11 and 3/4 unit. The area is 5/11 × 3/4 = **15/44** square unit.
#example Example 2: Tiles
How many tiles of 1/11 unit by 1/4 unit cover this rectangle? 5 fit across and 3 fit down: 5 × 3 = 15 tiles.
#example Example 3: Wider than 1 unit
A rectangle is 1 2/11 units wide and 3/4 unit tall. 1 2/11 is 13/11, so it is 13 columns wide: 13/11 × 3/4 = **39/44** square unit. All the small parts are still 1/44, because one unit square has 44 of them.
#example Example 4: Some tiles are missing
A rectangle of 5/11 unit by 3/4 unit is covered with tiles of 1/11 by 1/4 unit. Then 4 tiles fall off. What area is still covered?
1. 15 tiles were there, and 15 − 4 = 11 are left.
2. Each tile has an area of 1/44 square unit.
3. 11 tiles are 11/44 = **1/4** square unit.
#watch Watch out
- Two unit squares side by side do not change the size of the parts.
- The area of one tile is 1/44, not 1/11 and not 1/15.
#check Check yourself
Is the rectangle inside one unit square? Then its area is less than 1.
#sum Remember
- Count the tiles and multiply by the area of one tile.
- Or multiply width by height. Both give the same area.
- The unit is a square unit.`, { "Inside the unit square": sqr(3, 4, 2, 3) }),

  // ---- 8.6.2 ----
  ma: areas({ u: "meter", a: "7/11", b: "3/4", ab: "21/44", L: "26", w: "6/13", Lw: "12", s: "1/4", ss: "1/16", rest: "73/176", c: "8/11", d: "5/6", e: "1/3", de: "1/2", cde: "4/11" }),

  // ---- 8.6.3 ----
  rc: lesson(`
# Three numbers belong together
Length, width and area of a rectangle belong together: length × width = area. If you know two of them, you can find the third one. The area is a multiplication, and a missing side is a blank in a multiplication.
#example Example 1: The area
A rectangle is 6/11 unit long and 5/12 unit wide. 6/11 × 5/12 = 30/132 = **5/22** square unit.
#example Example 2: A missing side
The area is 15/77 square unit, and one side is 3/7 unit. 3/7 × ___ = 15/77. Top: 3 × 5 = 15. Bottom: 7 × 11 = 77. The other side is **5/11** unit.
#example Example 3: Around the rectangle
How long is the way around the rectangle in example 2? Add all four sides: 3/7 + 5/11 + 3/7 + 5/11. One of each makes 33/77 + 35/77 = 68/77, and two of each make 136/77 = **1 59/77** units.
#example Example 4: A square
All four sides of a square together are 1 9/11 units long. 1 9/11 = 20/11, and a fourth of it is 5/11. So one side is 5/11 unit, and the area is 5/11 × 5/11 = **25/121** square unit.
#example Example 5: The same area, another shape
A square has sides of 2/3 unit. A rectangle has the same area and is 8/11 unit long. How wide is it?
1. The area of the square: 2/3 × 2/3 = 4/9.
2. For the rectangle: 8/11 × ___ = 4/9. Write 4/9 as 88/198. 8 × 11 = 88, and 11 × 18 = 198.
3. The width is 11/18 unit.
#watch Watch out
- Area and perimeter are two different questions. Inside: multiply. Around: add.
- The area of a square is not its side. Multiply the side by itself.
#check Check yourself
Make a small drawing and write the numbers on the sides. Which one is missing?
#sum Remember
- Length × width = area.
- Missing side: find the missing factor.
- Two rectangles with the same height: add the widths, then multiply.`),

  // ---- 8.7.1 ----
  ep: lesson(`
# Almost a whole number
6 10/11 is almost 7, and 4 1/13 is almost 4. So 6 10/11 × 4 1/13 is about 7 × 4 = 28. You can do that in your head, and you know at once if an exact answer can be right.
# Round to the nearest whole number
- Fraction less than 1/2: the whole number stays.
- Fraction greater than 1/2: take the next whole number.
#example Example 1: Estimate an area
A garden is 11 2/13 units long and 7 11/12 units wide. About 11 × 8 = **88** square units.
#example Example 2: Between two products
Between which numbers is 6 4/11 × 8 7/13? If you make both numbers smaller, you get 6 × 8 = 48. That is too little. If you make both greater, you get 7 × 9 = 63. That is too much. So the product is between 48 and 63.
#example Example 3: Is the estimate too great?
For 6 10/11 × 7 11/13 the estimate is 7 × 8 = 56. Both numbers were made greater, so the estimate is greater than the exact product.
#example Example 4: A friendly number
Estimate 4/11 × 32 5/6. First look for a number close to 32 5/6 that you can divide by 11. That is 33. 33 ÷ 11 = 3, and 4 × 3 = **12**.
#example Example 5: Compare two products
About how much greater is 8 1/11 × 6 12/13 than 4 10/11 × 7 1/12?
1. First product: 8 × 7 = 56.
2. Second product: 5 × 7 = 35.
3. The difference is about **21**.
#watch Watch out
- Do not just cut off the fractions. 6 10/11 is almost 7, not 6.
- Two numbers that are only a little too small can make a product that is a lot too small.
#check Check yourself
Use the estimate for every exact answer in the next chapters. If you expect about 56 and get 13, you have added instead of multiplied.
#sum Remember
- Round each number, then multiply.
- Both up: too great. Both down: too small.
- With a fraction less than 1, take a number that the denominator divides.`),

  // ---- 8.7.2 ----
  am: lesson(`
# Four parts
A mixed number is a whole number plus a fraction. If you multiply two mixed numbers, every piece of the first one meets every piece of the second one. That makes four parts. The picture shows 2 1/4 × 1 1/3:
- blue: whole times whole,
- two parts with a whole and a fraction,
- and one small part: fraction times fraction.
#example Example 1: Add the four parts
What is 4 1/2 × 3 1/11?
1. 4 × 3 = 12.
2. 4 × 1/11 = 4/11.
3. 1/2 × 3 = 1 1/2.
4. 1/2 × 1/11 = 1/22.
Together: 12 + 4/11 + 1 1/2 + 1/22. With 22 in the denominator: 12 8/22 + 1 11/22 + 1/22 = 13 20/22 = **13 10/11**.
#example Example 2: A part is missing
An area model of 3 1/11 × 2 1/2 has the parts 6, 1 1/2, ___ and 1/22. Which one is missing? 3 × 2 = 6, 3 × 1/2 = 1 1/2 and 1/11 × 1/2 = 1/22 are there. So 1/11 × 2 = **2/11** is missing.
#example Example 3: Count the small parts
2 1/4 × 1 1/3 is 9/4 × 4/3. The picture has 9 columns and 4 rows: 36 small parts. One big square has 12 of them, so the product is 36/12 = 3.
#example Example 4: How much do the fractions add?
How much greater is 2 1/11 × 3 1/2 than 2 × 3? Here 2 × 3 = 6 is only the first of four parts. The other three are 2 × 1/2 = 1, 1/11 × 3 = 3/11 and 1/11 × 1/2 = 1/22. Together they make 1 7/22. So the product is **1 7/22** greater.
#watch Watch out
- The most common mistake is to multiply only whole by whole and fraction by fraction. Then two of the four parts are missing!
- One big square is one whole, not the whole model.
#check Check yourself
Estimate first. 4 1/2 × 3 1/11 must be more than 12 and less than 20.
#sum Remember
- Mixed times mixed: four parts.
- Write all four down, then add.
- Or count the small parts of the model.`, { "Four parts": sqr(9, 4, 4, 3, { mode: "parts", top: 1, left: 1 }) }),

  // ---- 8.7.3 ----
  mm: lesson(`
# One way for everything
Whole numbers, fractions and mixed numbers: there is one way that always works.
1. Write every number as a fraction. 5 is 5/1, and 2 3/11 is 25/11.
2. Divide by common factors if you can.
3. Multiply the numerators and the denominators.
4. Write a mixed number in simplest form.
# From a mixed number to a fraction
2 3/11: 2 wholes have 2 × 11 = 22 parts, and 3 more are 25 parts. So it is 25/11. The denominator stays.
#example Example 1: Mixed times mixed
2 3/11 × 1 4/5 = 25/11 × 9/5. Divide 25 and 5 by 5: 5/11 × 9/1 = 45/11 = **4 1/11**.
#example Example 2: Mixed times whole
3 2/11 × 4 = 35/11 × 4 = 140/11 = **12 8/11**. Or in parts: 3 × 4 = 12 and 2/11 × 4 = 8/11.
#example Example 3: Three numbers
1/2 × 6 × 1 2/11 = 1/2 × 6 × 13/11 = 78/22 = **3 6/11**. You can change the order: 1/2 × 6 is 3, and that is easy.
#example Example 4: The wrong sign
Ben should multiply a number by 3. But he adds 3 and gets 5 2/11. What is the right answer?
1. Undo the mistake: 5 2/11 − 3 = 2 2/11. That is the number.
2. Now do the right thing: 2 2/11 × 3 = **6 6/11**.
#example Example 5: Half of a mixed number
Half of 5 1/11 is 1/2 × 56/11 = 28/11 = **2 6/11**. Half of 5 alone would not be a whole number, so the way with fractions is easier.
#watch Watch out
- 2 3/11 is not 23/11 and not 6/11. It is 2 wholes plus 3 parts.
- Do not add the whole number to the numerator.
#check Check yourself
Round both numbers and multiply. 2 3/11 × 1 4/5 is about 2 × 2 = 4, and the answer 4 1/11 fits.
#sum Remember
- Everything becomes a fraction.
- Simplify before you multiply.
- Estimate to check.`),

  // ---- 8.7.4 ----
  im: lesson(`
# Fractions greater than 1 in a picture
In the picture every big square is 1 whole. It has 3 columns and 2 rows. The blue rectangle is 5 columns wide: 5/3. It is 3 rows tall: 3/2. So it shows 5/3 × 3/2.
The blue rectangle has 5 × 3 = 15 small parts. One big square has 3 × 2 = 6 small parts, so each part is 1/6. The product is 15/6, and that is 2 1/2.
#example Example 1: Without the picture
12/11 × 4/3 = 48/33. Divide both numbers by 3: 16/11 = **1 5/11**.
#example Example 2: How many parts are blue?
5/2 × 12/11 = ___/22. The rectangle has 5 columns and 12 rows: 5 × 12 = **60** parts. Each one is 1/22.
#example Example 3: The height is missing
13/11 × ___ = 26/33. 13 × 2 = 26 and 11 × 3 = 33. The height is **2/3**. It is less than 1, so the rectangle stays in the first row of squares.
#example Example 4: How much is white?
A rectangle is 12/11 units wide and 3/2 units tall. It lies on four big squares, 2 across and 2 down. How much of these squares is not covered?
1. The rectangle: 12/11 × 3/2 = 36/22 = 1 7/11.
2. The four squares: 2 × 2 = 4.
3. Not covered: 4 − 1 7/11 = **2 4/11** square units.
#example Example 5: Long hops
Each hop is 13/11 long. 4 hops end at 4 × 13/11 = 52/11 = **4 8/11**.
#watch Watch out
- Do not count all the small parts of two squares as one whole. The denominator comes from one square.
- 5/3 is 1 2/3. Both names are right, but for multiplying 5/3 is easier.
#check Check yourself
Both fractions are greater than 1, so the product must be greater than each of them.
#sum Remember
- Columns in one square: the first denominator. Rows in one square: the second one.
- Blue parts: numerator times numerator.
- One big square is always 1.`, { "Fractions greater than 1 in a picture": sqr(5, 3, 3, 2) }),

  // ---- 8.7.5 ----
  x1: lesson(`
# Rows with the same amount
In the picture every box is 1 whole. Each of the 3 rows shows 1 2/5: one full box and 2 parts of the next one. What is 3 × 1 2/5?
- The full boxes: 3 × 1 = 3.
- The parts: 3 × 2/5 = 6/5, and that is 1 1/5.
- Together: 4 1/5.
# Two ways
1. In two pieces: the wholes and the parts, then add.
2. As a fraction: 1 2/5 is 7/5, and 3 × 7/5 = 21/5 = 4 1/5.
Take the way you like better.
#example Example 1: In two pieces
6 × 2 3/11: 6 × 2 = 12 and 6 × 3/11 = 18/11 = 1 7/11. Together **13 7/11**.
#example Example 2: Which number of rows?
___ × 1 2/11 = 5 10/11. In parts of 1/11: one row has 13 parts, and 5 10/11 are 65 parts. 65 ÷ 13 = **5** rows.
#example Example 3: How much is in one row?
4 × ___ = 9 1/11. 9 1/11 = 100/11, and 100 ÷ 4 = 25. In each row are 25/11 = **2 3/11**.
#example Example 4: Up to the next full box
7 rows show 1 3/11 each. Push all the blue parts together. How much is missing so that the last box is full, too?
1. 7 × 1 3/11 = 7 × 14/11 = 98/11 = 8 10/11.
2. The next whole number is 9.
3. 9 − 8 10/11 = **1/11**.
#watch Watch out
- Multiply the whole number and the fraction. 6 × 2 3/11 is not 12 3/11.
- Every row has its own white part. They count all together, not only once.
#check Check yourself
6 × 2 3/11 must be more than 6 × 2 = 12 and less than 6 × 3 = 18.
#sum Remember
- k × mixed number: k times the wholes plus k times the fraction.
- If the parts make more than 1, they fill new boxes.
- Parts are easy to count: change everything into parts.`, { "Rows with the same amount": sqr(7, 5, 3, 1) }),

  // ---- 8.7.6 ----
  x2: lesson(`
# Long hops
A kangaroo makes hops that are longer than 1. In the picture each hop is 1 1/4 long. That is 5 parts of 1/4. Three hops are 3 × 5 = 15 parts, and 15/4 is 3 3/4.
So 3 × 1 1/4 = 3 3/4. Every hop is the same length, and you go on from the point where the last one ended.
#example Example 1: Many hops
8 hops of 2 3/11. 2 3/11 is 25/11, and 8 × 25/11 = 200/11 = **18 2/11**. Nobody wants to draw 200 parts, so calculate!
#example Example 2: How many hops?
How many hops of 1 2/11 go from 0 to 7 1/11? One hop has 13 parts. 7 1/11 has 78 parts. 78 ÷ 13 = **6** hops.
#example Example 3: How long is one hop?
5 equal hops end at 8 2/11. 8 2/11 is 90/11, and 90 ÷ 5 = 18 parts. One hop is 18/11 = **1 7/11** long.
#example Example 4: Forward and back
A frog starts at 0. It makes 5 hops of 1 4/11 to the right and then 2 hops of 1 1/2 back to the left. Where is it?
1. To the right: 5 × 15/11 = 75/11 = 6 9/11.
2. To the left: 2 × 1 1/2 = 3.
3. 6 9/11 − 3 = **3 9/11**.
#example Example 5: The hops you do not see
A picture shows 3 hops of 1 2/11, but the line ends. Where do 10 hops end? 10 × 13/11 = 130/11 = **11 9/11**. You do not need a longer line.
#watch Watch out
- Count the hops, not the marks. Three hops have four marks: the start and three ends.
- A hop of 1 2/11 has 13 parts, not 2 and not 12.
#check Check yourself
8 hops of 2 3/11 go farther than 8 × 2 = 16, but not as far as 8 × 3 = 24.
#sum Remember
- Change the hop into parts of the same size.
- Number of hops × parts in a hop = all the parts.
- Missing hops: divide the parts.`, { "Long hops": hops(4, 4, 3, 5) }),

  // ---- 8.8.1 ----
  sj: lesson(`
# Greater or smaller?
Does multiplying always make a number greater? No! Look at the number 88:
- 2 × 88 is greater than 88.
- 1 × 88 is 88. Nothing changes.
- 1/2 × 88 is only half of it. It is smaller.
So look at the factor and compare it with 1.
# The three cases
- Factor greater than 1: the product is greater than the number.
- Factor equal to 1: the product is the number itself.
- Factor less than 1: the product is smaller than the number.
Multiplying like this is called scaling. Think of a photo that you make bigger or smaller.
#example Example 1: Without multiplying
Is 14/11 × 61 more or less than 61? The numerator is greater than the denominator, so 14/11 is greater than 1. The product is more than 61. You do not have to know that it is 77 7/11.
#example Example 2: A tricky one
11/11 × 61 is 61 again, because 11/11 is 1. And so is 13/13 × 61.
#example Example 3: Put in order
A is 12/11 × 70, B is 9/11 × 70 and C is 70. The order from least to greatest is B, C, A. The number 70 is always the same, so only the factors count: 9/11, then 1, then 12/11.
#example Example 4: How many are greater?
How many of these products are greater than 70? 10/11 × 70, 15/13 × 70, 13/13 × 70, 12/11 × 70
Go through the factors: less than 1, greater than 1, equal to 1, greater than 1. So 2 products are greater. 13/13 × 70 does not count, because it is equal to 70.
#watch Watch out
- A fraction with big numbers is not always great. 99/100 is less than 1.
- "Not greater" can mean smaller or equal.
#check Check yourself
Compare the numerator with the denominator. That takes one second.
#sum Remember
- More than 1 makes greater, less than 1 makes smaller, 1 changes nothing.
- Same number in all products: compare only the factors.
- Say the reason, too: "because 9/11 is less than 1".`),

  // ---- 8.8.2 ----
  sf: lesson(`
# Scaling every kind of number
The rule with 1 is true for all numbers, also if you scale a fraction or a mixed number.
- 9/11 × 5 1/2 is less than 5 1/2.
- 1 3/11 × 5 1/2 is greater than 5 1/2.
- 1 3/11 × 2/13 is greater than 2/13.
It does not matter how big or small the number is. Only the factor in front of it counts.
#example Example 1: Two sides
Where is 6/11 × 3 1/4? Look from both sides.
1. 6/11 is less than 1, so the product is less than 3 1/4.
2. 3 1/4 is greater than 1, so the product is greater than 6/11.
3. It is between 6/11 and 3 1/4.
#example Example 2: More than two times as much
2 4/11 × 9 is more than two times 9, but less than three times 9. The whole number in the factor tells you that.
#example Example 3: Between one time and two times
Which one is greater than 7 1/2, but less than two times 7 1/2?
- 10/11 × 7 1/2: too small, the factor is less than 1.
- 1 5/11 × 7 1/2: right, the factor is between 1 and 2.
- 2 1/11 × 7 1/2: too great, the factor is greater than 2.
#example Example 4: Two times in a row
A picture is made 1 1/2 times as wide and then 4/11 times as wide as that. In all it is 1 1/2 × 4/11 = 3/2 × 4/11 = 12/22 = **6/11** times as wide. That is less than 1, so the picture is smaller than at the start.
#example Example 5: Ropes
Rope B is 1 2/11 times as long as Rope A, and Rope C is 7/11 times as long as Rope A. From short to long: C, A, B.
#watch Watch out
- Do not say "multiplying makes greater". That is only true for factors greater than 1.
- Making something greater and then smaller does not always bring you back to the start.
#check Check yourself
Put 1 in the place of the factor. Is your factor greater or less than that?
#sum Remember
- Compare the factor with 1, and then with 2.
- A product of a number less than 1 and a number greater than 1 lies between the two.
- You can scale several times: multiply the factors.`),

  // ---- 8.9.1 ----
  xw: mixedStories({ dist: "kilometer", len: "meter", vol: "liter", r: "4 2/5", t: "2 1/2", rf: "22/5", tf: "5/2", p: "110/10", P: "11", a: "2 1/4", m: "3 1/3", am: "7 1/2", more: "5 1/4", l: "5 1/2", w: "4 2/3", lw: "154/6", LW: "25 2/3", h1: "1 1/2", v1: "12 1/3", d1: "18 1/2", h2: "2", v2: "9 3/4", d2: "19 1/2", dd: "38" }),

  // ---- 8.9.2 ----
  re: recipes({ dry: "kilogram", wet: "liter", f: "1 1/11", ff: "12/11", k: "7", kf: "84/11", kfr: "7 7/11", h: "2/3", w: "2 2/5", hw: "1 3/5", n: "4", n2: "14", t: "3 1/2", b: "1 1/7", tb: "4", fl: "1 1/2", su: "3/5", df: "9/10", m: "2 1/3", dfm: "2 1/10", one: "1 2/5", kone: "5 3/5", G: "4 9/10", miss: "7/10" }),
};
/** 8.3.3, 8.5.2, 8.6.2, 8.9.1 and 8.9.2, US units */
export const INTRO8_US = {
  mw: many({ len: "yard", vol: "quart", k: "7", f: "6/11", kf: "42/11", r: "3 9/11", L: "33", h: "9", lh: "24", c: "5 1/4", left: "18 3/4", a: "8/11", A: "1 5/11", b: "4/11", B: "1 1/11", AB: "2 6/11", G: "3", miss: "5/11" }),
  fw: partOf({ vol: "quart", w: "pound", cap: "7/8", full: "8/11", cf: "7/11", drink: "5/7", rest: "2/7", left: "2/11", m: "3/4", u: "6/11", mu: "9/22" }),
  ma: areas({ u: "yard", a: "9/11", b: "2/3", ab: "6/11", L: "39", w: "5/13", Lw: "15", s: "1/3", ss: "1/9", rest: "43/99", c: "10/11", d: "3/4", e: "1/8", de: "5/8", cde: "25/44" }),
  xw: mixedStories({ dist: "mile", len: "yard", vol: "gallon", r: "2 3/4", t: "3 1/2", rf: "11/4", tf: "7/2", p: "77/8", P: "9 5/8", a: "1 3/4", m: "4 2/3", am: "8 1/6", more: "6 5/12", l: "6 1/2", w: "3 2/3", lw: "143/6", LW: "23 5/6", h1: "2 1/2", v1: "8 2/5", d1: "21", h2: "3", v2: "6 1/2", d2: "19 1/2", dd: "40 1/2" }),
  re: recipes({ dry: "cup", wet: "cup", f: "2 2/11", ff: "24/11", k: "6", kf: "144/11", kfr: "13 1/11", h: "3/4", w: "5 1/3", hw: "4", n: "6", n2: "15", t: "2 1/2", b: "1 3/5", tb: "4", fl: "2 1/3", su: "3/4", df: "1 7/12", m: "1 1/2", dfm: "2 3/8", one: "2 3/4", kone: "11", G: "10 1/3", miss: "2/3" }),
};
