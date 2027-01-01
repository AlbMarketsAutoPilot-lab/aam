// Grade 5 Topic 6: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

const r3 = (n: number) => Math.round(n * 1000) / 1000;
/** an area model for a division: the divisor at the side, the quotient's parts on top, the dividend's parts inside */
const model = (top: number[], side: number, more: object = {}): CountPic => ({ kind: "amodel", top, side, show: top.map((t) => r3(t * side)), wide: true, ...more });

type U = { len: string; vol: string; dist: string };
/** the word problems: each version with its own numbers */
const wp = (u: U, n: { L: string; k: number; each: string; fact: string; tot: string; cup: string; tot10: string; cup10: string; cups: string; d: string; h: string; d10: string; h10: string; sp: string; T: string; use: string; rest: string; p: number; one: string }) => lesson(`
# Which number is shared, and by what?
A story never says "divide". You have to find out yourself. Two kinds of stories need division:
- Equal parts: something is shared, and you look for the size of one part. Divide by the number of parts.
- How many parts: you know the size of one part, and you look for how many of them there are. Divide by the size of one part. That size can be a decimal.
Before you calculate, say in your own words what one answer means. "Each piece is so long" or "so many cups are full". Then you know which unit belongs to the answer.
#example Example 1: Equal parts
A rope is ${n.L} ${u.len} long. It is cut into ${n.k} equal pieces. How long is each piece?
1. The rope is shared by ${n.k} pieces: ${n.L} ÷ ${n.k}.
2. ${n.fact}
3. Each piece is **${n.each}** ${u.len} long.
#example Example 2: How many parts
A jug holds ${n.tot} ${u.vol} of tea. One cup holds ${n.cup} ${u.vol}. How many cups can be filled?
1. How many times does ${n.cup} fit into ${n.tot}? That is ${n.tot} ÷ ${n.cup}.
2. Multiply both numbers by 100, so that the divisor is a whole number: ${n.tot10} ÷ ${n.cup10} = **${n.cups}**.
The answer is a number of cups, not ${u.vol}.
#example Example 3: In one hour
A bus drives ${n.d} ${u.dist} in ${n.h} hours at a steady speed. How far does it drive in one hour?
Divide the distance by the hours. Multiply both numbers by 10 first: ${n.d10} ÷ ${n.h10} = **${n.sp}** ${u.dist}.
#example Example 4: Two steps
A barrel holds ${n.T} ${u.vol} of water. ${n.use} ${u.vol} are used. The rest is poured equally into ${n.p} pots. How much water is in each pot?
1. The question is about the rest, so find it first: ${n.T} − ${n.use} = ${n.rest}.
2. Now share the rest: ${n.rest} ÷ ${n.p} = **${n.one}** ${u.vol}.
In some stories a price comes next. If you know how many jars there are, multiply by the price of one jar to find the price of all of them.
#watch Watch out
- The greater number does not always come first. Ask what is shared.
- A divisor less than 1 makes the quotient greater than the dividend. There are more small cups than ${u.vol} of tea, and that makes sense.
- To compare two offers, find the price of one thing in each shop. The two totals do not help.
#check Check yourself
Multiply back: number of parts times size of one part. In example 1, ${n.k} × ${n.each} must be ${n.L}.
Then read the question once more. Did you answer what it asks?
#sum Remember
- Size of one part: divide by the number of parts.
- Number of parts: divide by the size of one part.
- Two steps: find what is left, or the price of one, first.`);

export const INTRO6 = {
  // ---- 6.1.1 ----
  de: lesson(`
# Ten times smaller, again and again
Look at the number 1,204. Divide it by 10, and every digit is worth one tenth as much as before. The 1 stood for a thousand, now it stands for a hundred. We write 120.4. The digits are the same, only the decimal point has a new place: it is one place farther to the left.
Divide by 10 once more, and it moves again. This is why dividing by 10, 100 or 1,000 is so easy: you never have to calculate. You only move the point.
# What the exponent tells
10³ means 10 × 10 × 10, and that is 1,000. To divide by 10³ is the same as dividing by 10 three times. So the exponent tells you how many places the point moves:
- 1,204 ÷ 10¹ = 120.4, one place to the left
- 1,204 ÷ 10² = 12.04, two places to the left
- 1,204 ÷ 10³ = 1.204, three places to the left
A whole number has its point at the end, even if you do not see it: 1,204 is 1,204.0.
#example Example 1: Not enough digits
What is 6.1 ÷ 10³?
1. The exponent is 3, so the point moves three places to the left.
2. There is only one digit in front of the point. Write zeros in front: 0006.1.
3. Now move the point: **0.0061**.
#example Example 2: First times, then divided
What is (2.04 × 10⁴) ÷ 10³?
1. Times 10⁴ moves the point 4 places to the right: 2.04 becomes 20,400.
2. Divided by 10³ moves it 3 places to the left: 20,400 becomes **20.4**.
In all, the point moves only 1 place to the right. Right and left work against each other.
#example Example 3: Dividing in steps
Is 1,204 ÷ 10³ the same as 120.4 ÷ 10²? Yes! In 120.4 one of the three divisions by 10 is done already, so two are left. When the dividend has already become 10 times smaller, the exponent is 1 less.
#example Example 4: The number is a secret
A number divided by 10³ is 0.204. What is the same number divided by 10²?
Dividing by 10² is one division by 10 less. So the answer is 10 times as great as 0.204. It is 2.04. If you like it better, find the secret number first: 0.204 × 10³ = 204. Then 204 ÷ 10² = **2.04**.
#watch Watch out
- Dividing makes a number smaller. If your answer became greater, the point moved the wrong way.
- 10³ is not 10 × 3. Count three places, do not divide by 30.
- Count places, not digits. Use a finger or a small arrow for every place.
#check Check yourself
Go back with multiplication: 1.204 × 10³ must be 1,204 again.
#sum Remember
- Divide by a power of ten: the point moves to the left.
- The exponent tells how many places.
- Not enough digits? Write zeros in front.`),

  // ---- 6.1.2 ----
  dp: lesson(`
# One fact opens many doors
You know that 24 ÷ 2 = 12. With this one fact you can also find 2.4 ÷ 2 or 0.24 ÷ 20. You only need to know how a quotient changes when one of its two numbers changes.
# When the dividend gets smaller
- 24 ÷ 2 = 12
- 2.4 ÷ 2 = 1.2
- 0.24 ÷ 2 = 0.12
Think of 24 dollars for 2 people, then of 2.4 dollars for 2 people. There is 10 times less money, so each one gets 10 times less. The quotient does the same as the dividend.
# When the divisor gets greater
- 24 ÷ 2 = 12
- 24 ÷ 20 = 1.2
- 24 ÷ 200 = 0.12
Think of a big jug of juice that some tables share. The juice stays the same, but now 10 times as many tables want some. Each table gets 10 times less. The quotient does the opposite of the divisor: a greater divisor makes a smaller quotient.
# When both change
If both numbers become 10 times as great, nothing happens to the quotient. If the dividend is divided by 10 and the divisor is multiplied by 10, the quotient gets smaller twice. Follow the two changes one after the other.
#example Example 1: Go on with the pattern
56.5 ÷ 5 = 11.3, 5.65 ÷ 5 = 1.13, 0.565 ÷ 5 = ___
The dividend is divided by 10 each time. So the quotient is divided by 10, too: **0.113**.
#example Example 2: Use a fact
You know that 24 ÷ 2 = 12. What is 2.4 ÷ 200?
1. The dividend is 10 times smaller: 2.4 ÷ 2 = 1.2.
2. The divisor is 100 times as great, so divide the quotient by 100: 2.4 ÷ 200 = **0.012**.
#example Example 3: Two quotients from one fact
How much greater is 2.4 ÷ 2 than 0.24 ÷ 2?
Find both quotients with the fact first. They are 1.2 and 0.12. Then subtract, point under point: 1.20 − 0.12 = **1.08**.
#watch Watch out
- Do not mix up the two rules. A smaller dividend makes a smaller quotient, but a greater divisor makes a smaller quotient, too.
- Look at every number in the pattern. Which one changes, and which one stays?
#check Check yourself
Multiply back: 2 × 0.12 = 0.24. And ask: should the answer be greater or smaller than the last one in the pattern?
#sum Remember
- Dividend 10 times smaller: quotient 10 times smaller.
- Divisor 10 times as great: quotient 10 times smaller.
- Both 10 times as great: the quotient stays the same.`),

  // ---- 6.1.3 ----
  dm: lesson(`
# A number is missing
Sometimes the answer is there, but another number is hidden: ___ ÷ 100 = 0.204. You become a detective. First ask: which number is hidden? Is it the dividend, the divisor or the quotient? Each one is found in its own way.
# The dividend is hidden
Multiplication undoes division. If a number was divided by 100, multiply by 100 to get it back. The decimal point goes back to the right, the same number of places.
#example Example 1: Find the dividend
___ ÷ 100 = 0.204
Go back: 0.204 × 100 = **20.4**. Check it: 20.4 ÷ 100 = 0.204. It fits.
# The divisor is hidden
Compare the number at the start with the number at the end, and count how many places the point moved. The divisor has one zero for every place.
#example Example 2: Find the divisor
204 ÷ ___ = 2.04
The point moved from behind the 4 to behind the 2. That is two places, so the divisor has two zeros: 100.
#example Example 3: Something on both sides
20.4 ÷ 10³ = ___ ÷ 10²
The sign = says that both sides have the same value. So find the side that you can work out first.
1. Left side: 20.4 ÷ 10³ = 0.0204.
2. Now it is the old question: ___ ÷ 10² = 0.0204. Go back: 0.0204 × 10² = **2.04**.
#example Example 4: Undo two steps
(___ ÷ 10²) + 0.3 = 2.34
Something was done last: 0.3 was added. Undo the last step first.
1. 2.34 − 0.3 = 2.04, so ___ ÷ 10² = 2.04.
2. 2.04 × 10² = **204**.
It is like taking off your shoes and socks: what you put on last comes off first.
#watch Watch out
- The missing dividend is greater than the quotient. If yours is smaller, you divided again, but you must go back.
- Count the places of the point, not the digits of the number.
- A power like 10² is 100. It is not 10 × 2.
#check Check yourself
Put your number into the blank and read the whole line again. Both sides must have the same value.
#sum Remember
- Dividend missing: multiply the quotient by the divisor.
- Divisor missing: count how many places the point moved.
- Two steps: undo the last one first.`),

  // ---- 6.1.4 ----
  pd: lesson(`
# Zeros tell you how far
To divide by 10, 100 or 1,000, count the zeros of the divisor. The decimal point moves that many places to the left.
- 1,204 ÷ 10 = 120.4, one zero and one place
- 1,204 ÷ 100 = 12.04, two zeros and two places
- 1,204 ÷ 1,000 = 1.204, three zeros and three places
Why does this work? Dividing by 100 means making 100 equal parts. Each digit is then worth one hundredth as much as before, so it moves two places in the place-value chart.
# Dividing is the same as taking a part
One of 100 equal parts is one hundredth. So you can also multiply by 0.01:
- 1,204 ÷ 100 is the same as 1,204 × 0.01
- 1,204 ÷ 1,000 is the same as 1,204 × 0.001
It looks strange that a multiplication makes a number smaller. But 0.01 of something is only a small part of it.
#example Example 1: The price of one
1,000 paper clips cost $12. How much does one paper clip cost?
1. Divide the price by the number of clips: $12 ÷ 1,000.
2. Move the point three places to the left. Write zeros in front: 0012.0 becomes 0.012.
One clip costs $0.012, a little more than one cent. Real prices are written with two decimal places, such as $0.45 for 45 cents.
#example Example 2: Two divisions, one after the other
What is 1,204 ÷ 10 ÷ 100?
The point moves one place, then two more. That is three places in all: **1.204**. It is the same as dividing by 1,000.
#example Example 3: Buy many, sell few
A shop pays $20.40 for 100 bows. It sells packs of 10 bows for $3.05. How much more does the shop get for a pack than it paid for the 10 bows?
1. What did 10 bows cost the shop? 100 bows are 10 packs of 10, so $20.40 ÷ 10 = $2.04.
2. Compare the two prices of 10 bows: $3.05 − $2.04 = **$1.01**.
Always compare prices for the same number of things.
#watch Watch out
- Dividing by 100 and dividing by 1,000 look alike. Count the zeros each time.
- The point moves to the left. To the right would be multiplying.
#check Check yourself
Multiply back, or ask if the answer makes sense. One clip for $12? No! It must be much less than the whole box.
#sum Remember
- Count the zeros of 10, 100 or 1,000: that many places to the left.
- ÷ 100 is the same as × 0.01.
- To compare prices, use the same number of things.`),

  // ---- 6.2.1 ----
  es: lesson(`
# Why estimate at all?
An estimate is an answer that is close, and you can find it in your head. It helps you in two ways. Sometimes "about 7 dollars for each of us" is all you want to know. And when you have worked out an exact quotient, an estimate shows you whether the decimal point is in the right place.
# Compatible numbers
Two numbers are compatible when they are easy to divide in your head. You look for such numbers close to the real ones. For 23.6 ÷ 2, the number 24 is close to 23.6, and 24 ÷ 2 = 12 is a basic fact. So the quotient is about 12.
Do not simply round to the nearest ten. Look for the basic fact!
#example Example 1: A two-digit divisor
About how much is 117.5 ÷ 12?
1. Round the divisor to the nearest ten: 12 is close to 10.
2. Look for a number close to 117.5 that is easy to divide by 10: 120.
3. 120 ÷ 10 = 12, so the quotient is about 12.
#example Example 2: Between two whole numbers
Between which two whole numbers is 23.6 ÷ 2?
2 × 11 = 22 and 2 × 12 = 24. The number 23.6 is between 22 and 24, so the quotient is between 11 and 12.
#example Example 3: Where does the point go?
A friend worked out 23.6 ÷ 2 and found the digits 1, 1 and 8. Is it 1.18, 11.8 or 118? You know already that the answer is about 12. So it must be **11.8**.
#example Example 4: Two amounts in one story
12 friends pay $118.80 for a boat trip. Each of them also pays $4.95 for lunch. About how much does each friend pay in all?
1. The trip for one friend: $118.80 is close to $120, and $120 ÷ 12 = $10.
2. Lunch: $4.95 is about $5.
3. Together: $10 + $5 = $15. Each friend pays about $15.
# Is the exact quotient more or less?
Suppose you use 24 instead of 23.6. You made the dividend a little greater, so your estimate is a little too great: the exact quotient is less than 12. If you make the dividend smaller, the exact quotient is more than your estimate.
And there is a quick test for 1: if the dividend is less than the divisor, the quotient is less than 1. If it is greater, the quotient is greater than 1.
#watch Watch out
- An estimate is not a guess. You need numbers that are close to the real ones.
- Keep the size. 23.6 is close to 24, not to 240.
#check Check yourself
Multiply your estimate by the divisor. Is the product close to the dividend? 2 × 12 = 24, and that is close to 23.6.
#sum Remember
- Find numbers close by that make a basic fact.
- Use the estimate to place the decimal point.
- Dividend less than divisor: the quotient is less than 1.`),

  // ---- 6.3.1 ----
  a1: lesson(`
# A rectangle that divides
The area of a rectangle is side times side. So if you know the area and one side, you find the other side by dividing. An area model uses this idea for big or difficult numbers: it cuts the area into parts that are easy to divide.
In the picture the divisor 2 is at the side. The area, 24.6, is the dividend. It is cut into 24 and 0.6. On top you read how long each part is.
# Reading the model
- At the side: the divisor.
- Inside: the parts of the dividend.
- On top: the parts of the quotient.
Each part inside is the number on top of it times the number at the side.
#example Example 1: Divide part by part
What is 24.6 ÷ 2?
1. Split the dividend into parts that 2 divides easily: 24.6 = 24 + 0.6.
2. Divide each part: 24 ÷ 2 = 12, and 6 tenths ÷ 2 = 3 tenths, so 0.6 ÷ 2 = 0.3.
3. Add the numbers on top: 12 + 0.3 = **12.3**.
#example Example 2: A number is missing
On another model the side is 2, and one part inside is 0.08. What is on top of it?
Divide the part inside by the side: 0.08 is 8 hundredths, and 8 hundredths ÷ 2 = 4 hundredths. So it is **0.04**.
If the part inside is missing, multiply top and side. If the side is missing, divide a part inside by the number on top of it.
#example Example 3: Start from the whole quotient
A model has two parts. The side is 2. The left part has 22 inside. The quotient of the whole model is 11.4. What number is inside the right part?
1. On top of the left part: 22 ÷ 2 = 11.
2. The top makes 11.4 in all, so on top of the right part there is 11.4 − 11 = 0.4.
3. Inside the right part: 2 × 0.4 = **0.8**.
#watch Watch out
- The number inside is not the quotient. The quotient is on top.
- Add all the parts. If one is forgotten, the answer is too small.
- Tenths stay tenths: 0.6 ÷ 2 is 0.3, not 3.
#check Check yourself
Multiply the whole top by the side: 2 × 12.3 = 24.6. You get the dividend back.
#sum Remember
- Part inside = top × side.
- Top = part inside ÷ side.
- Quotient = all the numbers on top together.`, { "A rectangle that divides": model([12, 0.3], 2) }),

  // ---- 6.3.2 ----
  bk: lesson(`
# Blocks for decimals
Blocks make decimals visible. In this chapter a flat is one whole. A rod is one tenth, because ten rods make a flat. A small cube is one hundredth, because a hundred small cubes make a flat.
So 1 flat, 1 rod and 4 small cubes show 1 + 0.1 + 0.04 = 1.14.
# Share the biggest blocks first
To divide, share the blocks equally. Begin with the flats, then the rods, then the small cubes. Every group gets the same number of each kind.
# Trade when you cannot share
Often there are not enough flats for all groups. You cannot give half of them something and the others nothing. So you trade, just as you change a big bill into smaller ones:
- 1 flat for 10 rods
- 1 rod for 10 small cubes
A trade never changes the value. You only get smaller pieces.
#example Example 1: Trade flats for rods
1 flat and 1 rod are shared by 2 groups.
1. One flat cannot be shared by 2 groups. Trade it for 10 rods. Now there are 11 rods.
2. Each group gets 5 rods, and 1 rod is left.
3. Trade this rod for 10 small cubes. Each group gets 5 of them.
4. Each group has 5 rods and 5 small cubes: 1.1 ÷ 2 = **0.55**.
#example Example 2: Go back to the start
After sharing, each of 11 groups has 2 small cubes and 1 rod. What number was shared?
Put everything together again: 11 rods are 1.1, and 22 small cubes are 0.22. That makes 1.1 + 0.22 = **1.32**.
#example Example 3: Some of the groups
Blocks that show 3.3 are shared by 6 groups. How much do 4 of these groups have together?
1. First find one group: 3.3 ÷ 6 = 0.55.
2. 4 groups have 4 × 0.55 = **2.2**.
#watch Watch out
- A flat is 10 rods, not 1 rod. Three flats are 30 rods.
- After a trade, count the old pieces, too: 1 flat and 1 rod make 11 rods.
- Rods that are left over are not the end. Trade them and go on.
#check Check yourself
Multiply one share by the number of groups. 2 × 0.55 = 1.10, and that is what you had at the start.
#sum Remember
- Flat = 1, rod = 0.1, small cube = 0.01.
- Share the biggest blocks first.
- What cannot be shared is traded for 10 smaller ones.`),

  // ---- 6.4.1 ----
  a2: lesson(`
# The same model, a greater divisor
You know the area model: the divisor is at the side, the parts of the dividend are inside, and the quotient is on top. With a divisor like 11 it works in exactly the same way. You only need good parts: numbers that are easy to divide by 11.
#example Example 1: Find good parts
What is 25.3 ÷ 11?
1. How many whole groups of 11 are in 25.3? Two, and they use 22.
2. What is left? 25.3 − 22 = 3.3.
3. 3.3 is 33 tenths, and 33 tenths ÷ 11 = 3 tenths, so this part has 0.3 on top.
4. Add the top: 2 + 0.3 = **2.3**.
The picture shows it.
# Every missing number has its rule
- On top: divide the part inside by the side.
- Inside: multiply the number on top by the side.
- At the side: divide a part inside by the number on top of it.
The side is the same for all parts. So one complete part is enough to find it.
#example Example 2: Find a part first
On a model with 11 at the side, the top shows 3, 0.4 and 0.02. One part inside is hidden, the others show 33 and 0.22. What is the dividend?
1. The hidden part is under 0.4: 11 × 0.4 = 4.4.
2. Add all the parts: 33 + 4.4 + 0.22 = **37.62**.
#example Example 3: The side is a secret
A model has two parts. The left one has 30 on top and 330 inside. The right one has 0.5 on top. What is the whole dividend?
1. First the side: 330 ÷ 30 = 11.
2. Now the right part: 11 × 0.5 = 5.5.
3. The dividend: 330 + 5.5 = **335.5**.
Nobody told you to find the side. But without it you cannot go on. When you are stuck, ask: what can I find with the numbers that I have?
#watch Watch out
- Multiply the whole side, both digits of it: 11 × 0.4 is 4.4, not 0.4.
- The tenths part is small. 3.3 ÷ 11 is 0.3, not 3.
#check Check yourself
Estimate. 25.3 is a little more than 2 groups of 11, so 2.3 makes sense and 23 does not.
#sum Remember
- Choose parts that the divisor divides easily.
- One complete part tells you the side.
- Add the top for the quotient, add the inside for the dividend.`, { "Example 1: Find good parts": model([2, 0.3], 11) }),

  // ---- 6.4.2 ----
  dq: lesson(`
# No more remainders
Until now you wrote 23 ÷ 10 = 2 R 3. Something was left over. But if 10 friends share 23 dollars, they do not throw 3 dollars away. They change them into dimes and go on sharing! In the same way you can divide every remainder.
# Trade and go on
A whole number can be written with zeros after the point: 23 is the same as 23.0 and 23.00. So 3 ones that are left become 30 tenths. Tenths that are left become hundredths. You trade as often as you need to.
#example Example 1: One trade
What is 27 ÷ 18?
1. 18 goes into 27 once. 27 − 18 = 9 is left.
2. Write the decimal point in the quotient. 9 ones are 90 tenths.
3. 90 ÷ 18 = 5, so there are 5 tenths.
4. The quotient is **1.5**.
#example Example 2: The dividend is smaller
What is 9 ÷ 30?
1. 30 does not fit into 9. Write 0 and the decimal point.
2. 9 ones are 90 tenths, and 90 ÷ 30 = 3. The quotient is **0.3**.
A small number divided by a greater one always gives less than 1.
#example Example 3: From a remainder to a decimal
A number divided by 50 is 4 R 17. What is the quotient as a decimal?
1. The 4 is right already. Only the remainder 17 still has to be divided by 50.
2. 17 ones are 170 tenths: 3 tenths for each, and 170 − 150 = 20 tenths are left.
3. 20 tenths are 200 hundredths: 200 ÷ 50 = 4 hundredths.
4. Together: **4.34**.
#example Example 4: The same number, another divisor
A whole number divided by 18 is 1.5. What is the same number divided by 30?
1. Find the number first. Go back with multiplication: 18 × 1.5 = 27.
2. Now divide it by 30: 27 ones are 270 tenths, and 270 ÷ 30 = 9. The quotient is **0.9**.
#watch Watch out
- The remainder does not simply go behind the point. 4 R 17 is not 4.17! The remainder must be divided, too.
- Do not stop too early. Go on until nothing is left.
- Keep the order. 9 ÷ 30 and 30 ÷ 9 are two different questions.
#check Check yourself
Multiply back: 18 × 1.5 = 27. Or estimate: 27 is between one and two groups of 18, so the quotient is between 1 and 2.
#sum Remember
- A remainder can be divided, too.
- Write a zero after the point and trade for the next smaller place.
- Stop when nothing is left.`),

  // ---- 6.4.3 ----
  nz: lesson(`
# Almost like whole numbers
You can divide 253 by 11. Then you can also divide 25.3 by 11. 25.3 is 253 tenths, and 253 tenths ÷ 11 = 23 tenths. The digits are the same, only the unit is different.
So divide as with whole numbers, and put the decimal point of the quotient right above the point of the dividend.
#example Example 1: Point above point
What is 25.3 ÷ 11?
1. 25 ones ÷ 11: 2 ones, and 3 ones are left.
2. Now you pass the decimal point of the dividend. Write the point in the quotient, too.
3. 3 ones and 3 tenths are 33 tenths. 33 ÷ 11 = 3 tenths.
4. The quotient is **2.3**.
#example Example 2: A place gets nothing
What is 11.33 ÷ 11?
1. 11 ones ÷ 11: 1 one. Nothing is left. Write the point.
2. 3 tenths ÷ 11: that is not enough. Write a 0 in the tenths place!
3. 33 hundredths ÷ 11: 3 hundredths.
4. The quotient is **1.03**. Without the 0 it would be 1.3, and that is wrong: 11 × 1.3 = 14.3.
#example Example 3: Less than 1
What is 2.53 ÷ 11?
11 does not fit into 2 ones, so the quotient begins with 0 and the point. 25 tenths ÷ 11 is 2 tenths, and 33 hundredths ÷ 11 is 3 hundredths: **0.23**.
#example Example 4: The wrong button
Mia wants to divide a number by 11. She presses × instead of ÷ and gets 278.3. What should the answer be?
1. First undo the mistake. The number times 11 is 278.3, so the number is 278.3 ÷ 11 = 25.3.
2. Now do it right: 25.3 ÷ 11 = 2.3.
#watch Watch out
- Every place of the dividend after the point needs a digit in the quotient. Nothing to share means 0.
- Put the point where it belongs at once, not at the end. Then you cannot forget it.
#check Check yourself
Estimate first. 25.3 is a little more than 2 groups of 11, so the quotient is a little more than 2. Or multiply back: 11 × 2.3 = 25.3.
#sum Remember
- Divide as with whole numbers.
- The point of the quotient stands above the point of the dividend.
- If a place gets nothing, write 0.`),

  // ---- 6.5.1 ----
  pv: lesson(`
# How many times does it fit?
What does 1.2 ÷ 0.1 mean? You cannot share something by "0.1 friends". But you can ask: how many times does 0.1 fit into 1.2? Think of a paper strip that is 1.2 long and of little pieces that are 0.1 long. How many little pieces do you get?
# The same unit for both
1.2 is 12 tenths, and 0.1 is 1 tenth. How many times does 1 tenth fit into 12 tenths? 12 times! When both numbers have the same unit, you can forget the unit and simply divide the whole numbers.
This is the whole secret: write both numbers in the same unit.
#example Example 1: Tenths and tenths
What is 2.2 ÷ 0.2?
1. 2.2 is 22 tenths. 0.2 is 2 tenths.
2. 22 ÷ 2 = 11. So 0.2 fits **11** times.
#example Example 2: Tenths and hundredths
What is 2.2 ÷ 0.11?
1. The units are different. The smaller unit is hundredths, so use it for both.
2. 2.2 is the same as 2.20, and that is 220 hundredths. 0.11 is 11 hundredths.
3. 220 ÷ 11 = **20**.
#example Example 3: A whole number
What is 11 ÷ 0.01?
One whole has 100 hundredths, so 11 wholes have 1,100 hundredths. 0.01 is 1 hundredth. So the quotient is **1,100**.
# A pattern to know
- 22 ÷ 2 = 11
- 22 ÷ 0.2 = 110
- 22 ÷ 0.02 = 1,100
The pieces get 10 times smaller, so 10 times as many of them fit.
#example Example 4: Compare two kinds of pieces
How many more pieces of 0.02 than pieces of 0.2 fit into 2.2?
1. Pieces of 0.2: 22 tenths ÷ 2 tenths = 11.
2. Pieces of 0.02: 220 hundredths ÷ 2 hundredths = 110.
3. 110 − 11 = **99** more.
#watch Watch out
- If the divisor is less than 1, the quotient is greater than the dividend. That is right! Many small pieces fit.
- Never divide tenths by hundredths as if they were the same. Change the unit first.
#check Check yourself
Multiply back: 11 × 0.2 = 2.2.
#sum Remember
- Ask: how many times does it fit?
- Write both numbers in the same unit, then divide the whole numbers.
- Smaller pieces: more of them fit.`),

  // ---- 6.5.2 ----
  dw: lesson(`
# Make the divisor whole
It is easy to divide by 11, but not by 1.1. Good news: you may change the question without changing the answer. If you multiply both numbers by 10, the quotient stays the same.
Why? Think of 6 cookies for 2 children and of 60 cookies for 20 children. Everybody gets 3 in both cases.
# The two steps
1. Count the decimal places of the divisor. One place: multiply by 10. Two places: multiply by 100.
2. Multiply both numbers, the divisor and the dividend. Then divide as usual.
#example Example 1: One decimal place
What is 2.53 ÷ 1.1?
1. 1.1 has one place. Multiply both by 10: 25.3 ÷ 11.
2. 25.3 ÷ 11 = **2.3**.
The dividend may still have a decimal point. That does not matter. Only the divisor must be whole.
#example Example 2: Two decimal places
What is 0.253 ÷ 0.11?
Multiply both by 100: 25.3 ÷ 11. That is the same question as before, so the quotient is 2.3 again.
#example Example 3: Use a fact
You know that 253 ÷ 11 = 23. What is 2.53 ÷ 0.11?
Multiply both by 100: 253 ÷ 11. So the quotient is **23**.
#example Example 4: First find the number
A number times 1.1 is 24.2. What is the number divided by 0.11?
1. Go back with division: 24.2 ÷ 1.1 = 242 ÷ 11 = 22. The number is 22.
2. Now 22 ÷ 0.11. Multiply both by 100: 2,200 ÷ 11 = **200**.
# Is the answer greater or smaller?
- Divisor greater than 1: the quotient is less than the dividend.
- Divisor less than 1: the quotient is greater than the dividend.
#watch Watch out
- Multiply both numbers by the same power of ten. If you change only the divisor, the answer is wrong.
- Look at the places of the divisor, not of the dividend.
- At the end, do not move the point back. The quotient is already right.
#check Check yourself
Multiply the quotient by the first divisor: 1.1 × 2.3 = 2.53. It fits.
#sum Remember
- Times 10 or 100 on both numbers: the quotient stays the same.
- Go on until the divisor is a whole number.
- Divisor less than 1: the quotient is greater than the dividend.`),

  // ---- 6.6.1 ----
  wp: wp({ len: "meters", vol: "liters", dist: "kilometers" }, {
    L: "33", k: 6, each: "5.5", fact: "6 × 5 = 30, and 3 is left. 3 ones are 30 tenths: 30 ÷ 6 = 5 tenths.", tot: "6.6", cup: "0.22", tot10: "660", cup10: "22", cups: "30", d: "99.2", h: "3.1", d10: "992", h10: "31", sp: "32", T: "60", use: "13.8", rest: "46.2", p: 11, one: "4.2" }),
};
/** 6.6.1, US units */
export const INTRO6_US = {
  wp: wp({ len: "feet", vol: "quarts", dist: "miles" }, {
    L: "51", k: 6, each: "8.5", fact: "6 × 8 = 48, and 3 is left. 3 ones are 30 tenths: 30 ÷ 6 = 5 tenths.", tot: "8.8", cup: "0.22", tot10: "880", cup10: "22", cups: "40", d: "65.1", h: "3.1", d10: "651", h10: "31", sp: "21", T: "50", use: "14.8", rest: "35.2", p: 11, one: "3.2" }),
};
