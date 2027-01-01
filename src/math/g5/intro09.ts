// Grade 5 Topic 9: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import type { FBar, FLine } from "../../render/art-frac";
import { lesson } from "../intro";

const bars = (...b: FBar[]): CountPic => ({ kind: "fbar", bars: b });
const hops = (n: number, to: number, h: number, step = 1, o: Partial<FLine> = {}): CountPic => ({ kind: "fline", n, to, from: 0, hops: h, step, ...o });
const sqr = (a: number, n: number, b: number, m: number): CountPic => ({ kind: "fgrid", a, n, b, m });

/** 9.1.1, each version with its own numbers */
const shares = (x: { u: string; a: string; n: string; q: string; thing: string; p: string; pn: string; ps: string; A: string; N: string; B: string; M: string; AB: string; NM: string; r: string }) => lesson(`
# A fraction is a division
3 pies for 14 families: nobody can get a whole pie. So cut every pie into 14 equal parts. Each family takes 1 part of every pie. That is 1/14 three times: 3/14 of a pie.
So 3 shared by 14 is 3/14. The number of things is the numerator, and the number of shares is the denominator.
#example Example 1: Sharing an amount
${x.a} ${x.u}s of ${x.thing} are shared equally by ${x.n} people. How much does each one get?
${x.a} ÷ ${x.n} = **${x.q}** ${x.u}.
#example Example 2: How many share?
Some children share 6 cakes equally, and each one gets 2/7 of a cake. How many children are there?
1. 2/7 means: 2 cakes for 7 children.
2. 6 cakes are 3 times as many cakes, so there are 3 times as many children: 3 × 7 = **21** children.
Check: 6/21 in simplest form is 2/7.
#example Example 3: Someone goes away
${x.p} ${x.u}s of water are for ${x.pn} hikers, but 2 of them stay at home. Now ${x.ps} hikers share the same water.
The amount is the same, but there are fewer shares. So every share is greater than before: ${x.p}/${x.ps} is greater than ${x.p}/${x.pn}.
#example Example 4: Two groups become one
One group has ${x.A} ${x.u}s of juice for ${x.N} children, another one has ${x.B} ${x.u}s for ${x.M} children. They put everything together and share it equally.
1. All the juice: ${x.A} + ${x.B} = ${x.AB} ${x.u}s.
2. All the children: ${x.N} + ${x.M} = ${x.NM}.
3. One share: ${x.AB} ÷ ${x.NM} = **${x.r}** ${x.u}.
Do not add the shares of the two groups. The new share is between the two old shares: one group gets a little more than before, and the other one a little less.
#watch Watch out
What is shared comes first. 3 ÷ 14 is a small part of one pie, but 14 ÷ 3 is more than 4 pies.
#check Check yourself
If there are fewer things than people, each one gets less than 1. Is your answer less than 1?
#sum Remember
- Things ÷ shares = things over shares, as a fraction.
- Write the fraction in simplest form.
- More people: smaller shares. More things: greater shares.`, { "A fraction is a division": bars({ n: 14, k: 1 }, { n: 14, k: 1 }, { n: 14, k: 1 }) });

/** 9.2.2, each version with its own numbers */
const rests = (x: { u: string; v: string; t: string; n: string; w: string; r: string; q: string; one: string; len: string; k: string; top: string; a: string; cut: string; d: string; m: string; e: string; s: string; sn: string; sq: string; add: string; res: string }) => lesson(`
# Share what is left over, too
28 pies for 13 families: each family gets 2 pies, and 2 pies are left over. In this story the 2 pies can be cut, too. Each family gets 2/13 of a pie more.
So 28 ÷ 13 = 28/13 = **2 2/13**. A mixed number shows the whole things and the part of one thing.
#example Example 1: An amount in equal parts
${x.t} ${x.u}s of soil are shared equally by ${x.n} gardens. How much does each garden get?
1. ${x.n} fits ${x.w} times into ${x.t}, and ${x.r} are left over.
2. Share the ${x.r} as well: ${x.r}/${x.n}.
3. Each garden gets **${x.q}** ${x.u}s.
#example Example 2: Back to the whole amount
A wire is cut into ${x.k} equal pieces, and each piece is ${x.one} ${x.v}s long. How long was the wire?
Write the mixed number as a fraction: ${x.one} = ${x.top}/${x.k}. That is ${x.top} ÷ ${x.k}. So the wire was **${x.top}** ${x.v}s long.
#example Example 3: Something happens first
A shop has ${x.a} ${x.v}s of cloth and sells ${x.cut} ${x.v}s. The rest is cut into ${x.m} equal pieces.
First subtract: ${x.a} − ${x.cut} = ${x.d}. Then share: ${x.d} ÷ ${x.m} = **${x.e}** ${x.v}s for each piece.
#example Example 4: Something happens after the sharing
${x.s} ${x.u}s of rice are filled equally into ${x.sn} bags. Then ${x.add} ${x.u} is added to every bag. How much is in each bag now?
1. Share: ${x.s} ÷ ${x.sn} = ${x.sq}.
2. Add: ${x.sq} + ${x.add} = **${x.res}** ${x.u}s.
Nothing was added before the sharing, so do not add to the ${x.s} ${x.u}s.
#watch Watch out
The remainder goes over the divisor, the number of shares. 2 left over for 13 families is 2/13, not 2/28.
#check Check yourself
Between which two whole numbers must the answer be? 13 × 2 = 26 and 13 × 3 = 39. 28 is between 26 and 39, so each share is between 2 and 3.
#sum Remember
- Divide. The remainder becomes a fraction: remainder over divisor.
- Read the story to the end and keep the order of the steps.
- Check by multiplying: shares times one share gives the whole amount.`);

/** 9.7.1, each version with its own numbers */
const kinds = (x: { u: string; v: string; L: string; n: string; c: string; p: string; k: string; q: string; j: string; jq: string; W: string; f: string; N: string; cost: string; each: string; all: string; gain: string }) => lesson(`
# Two kinds of stories
Ask two questions: What is divided? What do I look for?
- You know how great one part is, and you look for **how many** parts there are. 5 pies, and every child gets 1/14 of a pie: count the parts. 5 ÷ 1/14 = 5 × 14 = 70 children.
- You know how many parts there are, and you look for **how great** one part is. 1/14 of a pie for 5 children: 1/14 ÷ 5 = 1/70 of a pie.
The first answer is a great number, the second one is a very small part.
#example Example 1: How many parts?
A machine cuts a tape of ${x.L} ${x.u}s into pieces of 1/${x.n} ${x.u}. How many pieces are there?
Every ${x.u} gives ${x.n} pieces: ${x.L} × ${x.n} = **${x.c}** pieces.
#example Example 2: How great is a part?
1/${x.p} ${x.v} of honey is shared equally by ${x.k} people. How much does each one get?
1/${x.p} ÷ ${x.k} = **1/${x.q}** ${x.v}.
#example Example 3: Some of the parts
One person takes ${x.j} of these parts of 1/${x.q} ${x.v}. That is ${x.j} × 1/${x.q} = **${x.jq}** ${x.v}.
#example Example 4: Buying and selling
A maker buys ${x.W} ${x.u}s of ribbon for $${x.cost}. She cuts it into pieces of 1/${x.f} ${x.u} and sells every piece for $${x.each}. How much more money does she get than she paid?
1. Pieces: ${x.W} ÷ 1/${x.f} = ${x.N}.
2. Money for all the pieces: ${x.N} × $${x.each} = $${x.all}.
3. Take away what she paid: $${x.all} − $${x.cost} = **$${x.gain}**.
#watch Watch out
"1/${x.p} ${x.v} for each person" and "1/${x.p} ${x.v} for all the people" are two different stories. In the first one you know a part. In the second one you share a part.
#check Check yourself
Should the answer be greater than 1 or less than 1? You count parts: greater than 1. You cut a small part again: less than 1.
#sum Remember
- How many parts fit? Whole number ÷ unit fraction: multiply by the denominator.
- How great is a part of a part? Unit fraction ÷ whole number: the denominator grows.
- Then read the question again. Often one more step is left.`);

/** 9.8.1, each version with its own numbers */
const four = (x: { u: string; v: string; w: string; a: string; b: string; s: string; t: string; d: string; f: string; L: string; fL: string; p: string; n: string; np: string; g: string; h: string; gh: string; ghn: string; W: string; part: string; used: string; rest: string; k: string; one: string }) => lesson(`
# Tell the story, then choose
Tell the story in your own words. What happens to the amounts?
- Two amounts go together: **add**.
- Something is taken away, or you compare: **subtract**.
- A part **of** an amount, or equal groups: **multiply**.
- How many parts fit, or equal shares: **divide**.
#example Example 1: Add or subtract
A path is ${x.a} ${x.u}s long, and a second one is ${x.b} ${x.u}s long. Together they are **${x.s}** ${x.u}s. To compare them, subtract: ${x.a} − ${x.b} = ${x.d} ${x.u}s.
Use parts of the same size, and keep the whole numbers apart from the fractions.
#example Example 2: Multiply
${x.f} of a tank of ${x.L} ${x.v}s is water. How much water is that?
"Of" means multiply: ${x.f} × ${x.L} = **${x.fL}** ${x.v}s.
#example Example 3: Divide
How many jars of 1/${x.n} ${x.v} can you fill with ${x.p} ${x.v}s?
Every ${x.v} fills ${x.n} jars: ${x.p} ÷ 1/${x.n} = **${x.np}** jars.
#example Example 4: Two steps
${x.g} ${x.w}s and ${x.h} ${x.w}s of seeds are mixed and filled into bags of 1/${x.n} ${x.w}.
1. Put together: ${x.g} + ${x.h} = ${x.gh} ${x.w}s.
2. Count the bags: ${x.gh} × ${x.n} = **${x.ghn}** bags.
#example Example 5: Three steps
A farm has ${x.W} ${x.w}s of corn. ${x.part} of it goes to the horses. The rest is shared equally by ${x.k} families.
1. For the horses: ${x.part} × ${x.W} = ${x.used}.
2. The rest: ${x.W} − ${x.used} = ${x.rest}.
3. One family: ${x.rest} ÷ ${x.k} = **${x.one}** ${x.w}s.
#watch Watch out
"${x.part} of it" and "${x.part} ${x.w}" are different. The first is a part of all the corn: multiply. The second is a small amount: just take it away.
#check Check yourself
Estimate with whole numbers first. Is your answer about that great? And does it fit the story: is a part smaller than the whole?
#sum Remember
- Find the word that tells you what happens.
- Write down what every number means, with its unit.
- After every step ask: is this already the answer to the question?`);

export const INTRO9 = {
  fd: shares({ u: "liter", a: "5", n: "14", q: "5/14", thing: "honey", p: "7", pn: "16", ps: "14", A: "2", N: "7", B: "5", M: "9", AB: "7", NM: "16", r: "7/16" }),
  rd: lesson(`
# One number, two ways to write it
A fraction is a division that is already done. 5 ÷ 13 and 5/13 are the same number.
- The numerator is what is divided.
- The denominator is the divisor.
So you can read 5/13 as "5 divided by 13", and you can write every division of whole numbers as a fraction.
#example Example 1: The quotient is greater than 1
What is 45 ÷ 13?
1. As a fraction: 45/13.
2. 13 fits 3 times into 45: 13 × 3 = 39.
3. 45 − 39 = 6 is left over, and 6 ÷ 13 = 6/13.
So 45 ÷ 13 = **3 6/13**. The quotient is between 3 and 4.
#example Example 2: From the quotient to the division
Which division with the divisor 14 has the quotient 2 3/14?
2 wholes are 2 × 14 = 28 fourteenths. 3 more make 31 fourteenths: **31 ÷ 14**.
#example Example 3: Find the missing number
20 ÷ ___ = 4/13. Which number is missing?
From 4 to 20 you multiply by 5. Multiply the denominator by 5, too: 13 × 5 = **65**. So 20 ÷ 65 = 4/13.
#example Example 4: Two divisions with the same quotient
10 ÷ 26 = 15 ÷ ___. Which number is missing?
1. Write the first division in simplest form: 10/26 = 5/13.
2. 15 is 3 times 5, so the divisor is 3 × 13 = **39**.
Check: 15/39 = 5/13. It is a mistake to add 5 on both sides only because 10 + 5 = 15: 15/31 is another number.
#watch Watch out
The order counts. 5 ÷ 13 is less than 1, but 13 ÷ 5 is greater than 2.
#check Check yourself
Multiply the quotient by the divisor. You must get the number that was divided: 3 6/13 × 13 = 45.
#sum Remember
- a ÷ b = a/b: first number on top, second number below.
- Is the first number smaller? Then the quotient is less than 1.
- Two divisions are equal when their fractions have the same simplest form.`, { "One number, two ways to write it": bars({ n: 13, k: 5 }) }),
  md: rests({ u: "kilogram", v: "meter", t: "45", n: "14", w: "3", r: "3", q: "3 3/14", one: "3 2/11", len: "", k: "11", top: "35", a: "60", cut: "19", d: "41", m: "13", e: "3 2/13", s: "35", sn: "16", sq: "2 3/16", add: "3/4", res: "2 15/16" }),
  wm: lesson(`
# How many parts fit?
3 ÷ 1/11 asks: how many elevenths fit into 3 wholes?
Look at the line. From 0 to 1 there are 11 hops of 1/11. Every whole has the same number of hops. So there are 3 × 11 = **33** hops up to 3.
The answer is greater than 3. That is right: the parts are much smaller than 1, so many of them fit.
#example Example 1: Read the line
Look for three things:
1. Where does the line end? That is the number you divide.
2. How many hops are in 1 whole? That is the denominator of one hop.
3. How many hops are there in all? That is the quotient.
#example Example 2: Strips
2 strips have 13 equal parts each. 2 ÷ 1/13 = 2 × 13 = **26** parts.
#example Example 3: Find the size of a hop
A line from 0 to 4 has 56 equal parts. In one whole there are 56 ÷ 4 = 14 parts, so each part is **1/14**.
#example Example 4: The hops change
A snail starts at 0. It moves in hops of 1/11 up to 2. Then it is tired and moves in hops of 1/14 from 2 up to 5. How many hops are that in all?
1. First part, 2 wholes: 2 × 11 = 22 hops.
2. Second part, from 2 to 5: that is 5 − 2 = 3 wholes, so 3 × 14 = 42 hops.
3. Together: 22 + 42 = **64** hops.
In the second part, do not count 5 wholes. The snail is already at 2.
#watch Watch out
Count the spaces, not the marks. A line with 11 spaces has 12 marks.
#check Check yourself
Divide the number of hops by the hops in 1 whole. You must get the number where the line ends: 33 ÷ 11 = 3.
#sum Remember
- Whole number ÷ unit fraction: how many parts fit?
- Hops in 1 whole × wholes = all the hops.
- The smaller the hop, the more hops you need.`, { "How many parts fit?": hops(11, 1, 11), "Example 2: Strips": bars({ n: 13, k: 13 }, { n: 13, k: 13 }) }),
  wa: lesson(`
# Count the small parts
Each big square is 1 whole. It has 7 columns and 3 rows, so it has 7 × 3 = 21 small parts. One small part is 1/21 of a square.
Two squares have 2 × 21 = 42 small parts. So 2 ÷ 1/21 = **42**.
#example Example 1: Columns, rows or small parts
The same picture shows three divisions.
- A column is 1/7 of a square: 2 ÷ 1/7 = 14 columns.
- A row is 1/3 of a square. Two squares have 2 × 3 = 6 rows.
- A small part is 1/21 of a square: 42 small parts.
So read first which part the question means.
#example Example 2: Find the number of squares
A model has 84 small parts, and each square has 21 of them. 84 ÷ 21 = **4** squares.
#example Example 3: Smaller parts, more parts
5 ÷ 1/22 is twice as great as 5 ÷ 1/11. Each part is cut in half, so there are two times as many: 110 and not 55.
#example Example 4: Only some parts get a color
3 squares are cut into parts of 1/22. 5/6 of all the parts are red, and the others are white. How many parts are white?
1. All the parts: 3 ÷ 1/22 = 3 × 22 = 66.
2. White is 1 − 5/6 = 1/6 of them.
3. 66 ÷ 6 = **11** parts are white.
You can also find the red parts first: 5/6 of 66 is 55, and 66 − 55 = 11.
#watch Watch out
One small part is a part of ONE square, not of the whole picture. In the picture there are 42 small parts, but each of them is 1/21 of a square.
#check Check yourself
The quotient must be greater than the number of squares. If it is not, you multiplied by the unit fraction.
#sum Remember
- Columns × rows = small parts in one square.
- Small parts in one square × squares = all small parts.
- That is the same as: whole number ÷ unit fraction.`, { "Count the small parts": sqr(14, 7, 3, 3) }),
  wu: lesson(`
# Multiply by the denominator
One whole has 11 parts of 1/11. 50 wholes have 50 times as many. So you do not need a picture:
50 ÷ 1/11 = 50 × 11 = **550**.
To divide a whole number by a unit fraction, multiply it by the denominator. The quotient is greater than the number you started with.
#example Example 1: Find the missing fraction
6 ÷ ___ = 78. Each whole gives 78 ÷ 6 = 13 parts. So the missing fraction is **1/13**, not 13.
#example Example 2: Find the missing whole number
___ ÷ 1/14 = 70. Every whole gives 14 parts: 70 ÷ 14 = 5 wholes.
#example Example 3: Two divisions in one expression
What is 5 ÷ 1/13 − 3 ÷ 1/11?
Divide first: 5 × 13 = 65 and 3 × 11 = 33. Then subtract: 65 − 33 = **32**.
#example Example 4: How much greater does a number get?
You divide a secret number by 1/11. The quotient is 60 greater than the secret number. What is the number?
1. Every whole gives 11 parts. So for every whole of the number you get 11, that is 10 more than before.
2. 60 more in all: 60 ÷ 10 = **6**.
Check: 6 ÷ 1/11 = 66, and 66 − 6 = 60.
It is a mistake to divide 60 by 11. One of the 11 parts only takes the place of the whole itself.
#watch Watch out
"Divide by 1/11" and "take 1/11 of it" are opposite things. 22 ÷ 1/11 = 242, but 1/11 × 22 = 2.
#check Check yourself
Multiply the quotient by the unit fraction. You must come back to the number: 550 × 1/11 = 50.
#sum Remember
- Whole number ÷ unit fraction = whole number × denominator.
- A greater denominator gives a greater quotient.
- In long expressions: first parentheses, then × and ÷, then + and −.`),
  um: lesson(`
# Cut a part into parts
The square is cut into 11 columns. One column is blue: it is 1/11 of the square. Now cut this column into 3 equal parts. How great is one of them?
To find out, cut all the other columns in the same way. Now the square has 11 × 3 = 33 equal parts. One of them is 1/33 of the square.
So 1/11 ÷ 3 = **1/33**. It is less than 1/11, because it is a part of a part.
#example Example 1: On a strip
A strip has 13 equal parts, and one of them is blue. Cut the blue part into 2 pieces. 13 × 2 = 26 pieces of this size make the whole strip. So each piece is **1/26**.
#example Example 2: On a number line
Divide the way from 0 to 1/11 into 4 equal hops. 11 × 4 = 44 of these hops lead to 1. So each hop is 1/44 long.
#example Example 3: Take more than one piece
A column of 1/11 is cut into 6 equal parts, and you color 4 of them red. Each part is 1/66 of the square. 4 parts are 4/66 = **2/33**.
#example Example 4: Two columns, two kinds of parts
A square has 11 equal columns. The first column is cut into 2 equal parts, and the second one into 3 equal parts. You color one part of each column. What part of the square is that?
1. First column: 1/11 ÷ 2 = 1/22.
2. Second column: 1/11 ÷ 3 = 1/33.
3. Together: 1/22 + 1/33 = 3/66 + 2/66 = **5/66**.
#watch Watch out
Do not add: 1/11 cut into 3 parts is not 1/14. Every one of the 11 columns has 3 parts, so you must multiply.
#check Check yourself
Is your answer smaller than the part you started with? And do 3 pieces make the column again? 3 × 1/33 = 3/33 = 1/11.
#sum Remember
- Unit fraction ÷ whole number: cut a part into equal parts.
- Cut the other parts in the same way, and count the pieces in the whole.
- More pieces means smaller pieces.`, { "Cut a part into parts": sqr(1, 11, 3, 3), "Example 1: On a strip": bars({ n: 13, k: 1 }) }),
  uw: lesson(`
# Multiply the denominator
1/13 ÷ 4: one thirteenth is cut into 4 equal parts. 13 × 4 = 52 such parts make 1 whole. So 1/13 ÷ 4 = **1/52**.
To divide a unit fraction by a whole number, multiply the denominator by it.
It is the same as taking a part: 1/13 ÷ 4 = 1/4 × 1/13. Dividing by 4 and taking one fourth are the same thing.
#example Example 1: Find the missing whole number
1/14 ÷ ___ = 1/70. Ask: 14 times which number is 70? It is **5**.
#example Example 2: Find the missing fraction
___ ÷ 3 = 1/45. Ask: which number times 3 is 45? It is 15, so the missing fraction is 1/15.
#example Example 3: Compare
Which one is greater, 1/13 ÷ 3 or 1/11 ÷ 4? Work them out: 1/39 and 1/44. The greater the denominator, the smaller the part. So 1/39 is greater.
#example Example 4: Two divisions with the same quotient
1/22 ÷ 3 = 1/11 ÷ ___. Which number is missing?
1. Left side: 22 × 3 = 66, so it is 1/66.
2. Right side: 11 times which number is 66? It is **6**.
See why: 1/11 is twice as great as 1/22. So it must be cut into two times as many parts.
#example Example 5: Parentheses first
(1/11 − 1/22) ÷ 5: first 1/11 − 1/22 = 2/22 − 1/22 = 1/22. Then 1/22 ÷ 5 = **1/110**.
#watch Watch out
Do not divide the denominator. 1/14 ÷ 2 is not 1/7: 1/7 is greater than 1/14, but you cut 1/14 into parts.
#check Check yourself
Multiply back: 4 × 1/52 = 4/52 = 1/13.
#sum Remember
- Unit fraction ÷ whole number: multiply the denominator by the whole number.
- The quotient is smaller than the fraction.
- To find a missing number, look at the denominators only.`),
  am: lesson(`
# Two kinds of division in one square
Look at what is divided.
- Whole squares are divided into small parts. You **count** parts: how many?
- One blue column is divided into small parts. You look for the **size** of a part: how great?
In this square 11 columns and 2 rows make 22 small parts.
3 such squares have 3 ÷ 1/22 = 66 small parts. And one small part of the blue column is 1/11 ÷ 2 = 1/22 of the square.
#example Example 1: Greater than 1 or less than 1?
3 ÷ 1/13 = **39**, because 13 thirteenths fit into every whole. 1/13 ÷ 3 = **1/39**, because one thirteenth is cut again. The same numbers, but a very different answer.
#example Example 2: Area and side
Area = length × width. So area ÷ width = length.
A strip has an area of 2 square units and a width of 1/11 unit. Its length is 2 ÷ 1/11 = **22** units. It is long and thin.
#example Example 3: The area is a unit fraction
Another strip has an area of 1/14 square unit and a length of 4 units. Its width is 1/14 ÷ 4 = 1/56 unit.
#example Example 4: Two strips with the same length
Strip A has an area of 3 square units and is 1/11 unit wide. Strip B is as long as strip A, but its area is only 1/2 square unit. How wide is strip B?
1. Length of strip A: 3 ÷ 1/11 = 33 units.
2. Strip B is 33 units long, too.
3. Width of strip B: 1/2 ÷ 33 = **1/66** unit.
Here both kinds of division are in one story.
#watch Watch out
Always ask what is divided. It comes first in the division: 3 ÷ 1/22 starts with 3 squares, 1/22 ÷ 3 starts with one small part.
#check Check yourself
Check an area with a multiplication: 22 × 1/11 = 2.
#sum Remember
- Whole ÷ unit fraction: many parts, greater than 1.
- Unit fraction ÷ whole: a tiny part, less than 1.
- Area ÷ one side = the other side.`, { "Two kinds of division in one square": sqr(1, 11, 2, 2) }),
  nb: lesson(`
# Number of hops or length of a hop
A number line shows both kinds of division.
- You know how long one hop is, and you look for the **number** of hops. How many hops of 1/11 lead to 4? On the line there are 11 hops up to 1. So up to 4 there are 4 times as many: 4 ÷ 1/11 = 44 hops.
- You know the number of hops, and you look for the **length** of a hop. 4 equal hops lead to 1/11. How long is each one? 1/11 ÷ 4 = 1/44.
#example Example 1: From one point to another
How many hops of 1/13 lead from 2 to 7?
1. The way is 7 − 2 = 5 wholes long.
2. 5 ÷ 1/13 = 5 × 13 = **65** hops.
#example Example 2: Go on with the same hops
Point A is at 1/11, and 2 equal hops lead to it. Where do 5 of these hops end?
One hop is 1/11 ÷ 2 = 1/22. 5 hops end at **5/22**.
#example Example 3: Compare two hops
2 equal hops lead from 0 to 1/11. On another line, 3 equal hops lead from 0 to 1/11. How much longer is a hop on the first line?
1. First line: 1/11 ÷ 2 = 1/22.
2. Second line: 1/11 ÷ 3 = 1/33.
3. Subtract: 1/22 − 1/33 = 3/66 − 2/66 = **1/66**.
The line with fewer hops has the longer hops.
#example Example 4: Between two points
The way from 1/12 to 1/11 is cut into 2 equal hops. How long is one hop?
First find the length of the way: 1/11 − 1/12 = 12/132 − 11/132 = 1/132. Then divide: 1/132 ÷ 2 = **1/264**.
#watch Watch out
The point where a hop ends and the length of a hop are only the same for the first hop from 0.
#check Check yourself
Number of hops × length of one hop = the whole way. 44 × 1/11 = 4, and 4 × 1/44 = 1/11.
#sum Remember
- First find how long the way is: end − start.
- Way ÷ length of a hop = number of hops.
- Way ÷ number of hops = length of a hop.`, { "Number of hops or length of a hop": hops(11, 1, 11), "Example 2: Go on with the same hops": hops(22, 1, 2, 1, { pts: [[2, "A"]] }) }),
  bo: lesson(`
# Which number is divided?
12 ÷ 1/11 and 1/11 ÷ 12 look almost the same. But they ask different things.
- 12 ÷ 1/11: how many elevenths fit into 12 wholes? Very many: 12 × 11 = **132**.
- 1/11 ÷ 12: one eleventh is cut into 12 parts. Each part is very small: **1/132**.
In both you multiply 11 by 12. The difference is that the second answer is a unit fraction.
#example Example 1: Decide first
Is 14 ÷ 1/13 greater than 1 or less than 1? You start with 14 wholes and count small parts: greater than 1. It is 14 × 13 = 182.
Is 1/14 ÷ 13 greater than 1? No. You start with a small part and cut it. It is 1/182.
#example Example 2: Find the missing number
___ ÷ 1/11 = 77. Each whole gives 11 parts, so the number is 77 ÷ 11 = **7**.
1/13 ÷ ___ = 1/78. 13 times which number is 78? It is 6.
#example Example 3: Both in one expression
(2 ÷ 1/11) × (1/13 ÷ 2): first work out the parentheses. 2 ÷ 1/11 = 22 and 1/13 ÷ 2 = 1/26. Then 22 × 1/26 = 22/26 = **11/13**.
#example Example 4: A mix-up
Mia should divide a number by 11. By mistake she divides it by 1/11 and gets 242. What is the right answer?
1. What was the number? Dividing by 1/11 made it 11 times as great: 242 ÷ 11 = 22.
2. Now do it right: 22 ÷ 11 = **2**.
The wrong answer is 11 × 11 = 121 times as great as the right one. That is a big mistake for one small 1!
#watch Watch out
Turning the two numbers around changes the answer. In a division the order always counts.
#check Check yourself
Multiply back. 132 × 1/11 = 12 and 12 × 1/132 = 1/11.
#sum Remember
- Whole number first: the quotient is greater than the whole number.
- Unit fraction first: the quotient is smaller than the fraction.
- Read the division aloud: "How many … fit into …?" or "… cut into … parts".`),
  wp: kinds({ u: "meter", v: "kilogram", L: "7", n: "14", c: "98", p: "13", k: "4", q: "52", j: "6", jq: "3/26", W: "3", f: "11", N: "33", cost: "17", each: "4", all: "132", gain: "115" }),
  al: four({ u: "kilometer", v: "liter", w: "kilogram", a: "5 9/14", b: "2 1/14", s: "7 5/7", t: "", d: "3 4/7", f: "3/11", L: "26", fL: "7 1/11", p: "13", n: "11", np: "143", g: "4 3/13", h: "1 10/13", gh: "6", ghn: "66", W: "44", part: "4/11", used: "16", rest: "28", k: "13", one: "2 2/13" }),
};
export const INTRO9_US = {
  fd: shares({ u: "quart", a: "9", n: "16", q: "9/16", thing: "honey", p: "11", pn: "17", ps: "15", A: "5", N: "8", B: "4", M: "9", AB: "9", NM: "17", r: "9/17" }),
  md: rests({ u: "pound", v: "yard", t: "59", n: "14", w: "4", r: "3", q: "4 3/14", one: "2 7/11", len: "", k: "11", top: "29", a: "70", cut: "16", d: "54", m: "13", e: "4 2/13", s: "53", sn: "16", sq: "3 5/16", add: "1/2", res: "3 13/16" }),
  wp: kinds({ u: "yard", v: "pound", L: "9", n: "14", c: "126", p: "11", k: "6", q: "66", j: "4", jq: "2/33", W: "4", f: "13", N: "52", cost: "21", each: "3", all: "156", gain: "135" }),
  al: four({ u: "mile", v: "quart", w: "pound", a: "3 11/14", b: "1 3/14", s: "5", t: "", d: "2 4/7", f: "4/11", L: "29", fL: "10 6/11", p: "14", n: "13", np: "182", g: "3 5/11", h: "4 6/11", gh: "8", ghn: "104", W: "55", part: "3/11", used: "15", rest: "40", k: "13", one: "3 1/13" }),
};
