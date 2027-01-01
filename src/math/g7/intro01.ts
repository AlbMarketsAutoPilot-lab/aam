// Grade 7 Topic 1: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";

/** a number line; arrows `jp` from a to b */
const nl = (lo: number, hi: number, st: number, lab: number, pts: [number, string][], jp?: [number, number][]): CountPic => ({ kind: "iline", lo, hi, st, lab, pts, ...(jp ? { jp } : {}) });
export const INTRO1 = intros({
  abo: `
# Two sides of 0
Integers are the whole numbers and their opposites: … −3, −2, −1, 0, 1, 2, 3 … Two opposite integers, such as −700 and 700, are on different sides of 0 and equally far from it.
The distance of a number from 0 is its **absolute value**. We write it with two bars: |−700| = 700 and |700| = 700. A distance is never negative.
#example Example 1: A letter between the bars
Let n = −650. Then |n| = 650. That is the opposite of n, so here |n| = −n. This looks strange, but −n is the opposite of a negative number, and that is positive.
- For positive numbers and for 0: |n| = n.
- For negative numbers and for 0: |n| = −n.
#example Example 2: How far apart are opposites?
−700 is 700 units to the left of 0, and 700 is 700 units to the right. Together that is 700 + 700 = **1,400** units.
So, if you know that two opposites are 1,400 units apart, take half: they are −700 and 700.
#example Example 3: The same side or different sides?
- −700 and 650 are on different sides of 0. Add the distances: 700 + 650 = 1,350.
- −700 and −650 are on the same side. Subtract the distances: 700 − 650 = 50.
#example Example 4: Count them all
Which integers have an absolute value less than 4? They lie between −4 and 4: −3, −2, −1, 0, 1, 2, 3. These are 3 negative ones, 3 positive ones, and 0. So count 3 + 3 + 1.
#example Example 5: Several letters
a and b are opposites, and a is negative. c is halfway between 0 and b. All three absolute values together are 1,000. Which number is c?
1. c is half as far from 0 as b. Call this distance one part.
2. Then b is 2 parts from 0, and a is 2 parts from 0, too. That makes 2 + 2 + 1 = 5 parts.
3. One part is 1,000 ÷ 5 = 200.
4. a is negative, so b is positive, and so is c: **c = 200**.
#watch Watch out
"Less than 4" does not include 4 itself. And do not forget 0: it is an integer, too, and |0| = 0.
#check Check yourself
Draw a short number line with 0 in the middle. Put both numbers on it. You see at once if you must add or subtract the distances.
#sum Remember
- The absolute value is the distance from 0, and it is never negative.
- Opposites have the same absolute value.
- Different sides of 0: add the distances. Same side: subtract them.`,
  zero: `
# Back to 0
A number and its opposite make 0 together: a + (−a) = 0. Many things in daily life work like this. Win 900 points and lose 900 points, and you have as many as before. Climb 900 steps and go down 900, and you are back at the start.
Two changes combine to 0 when they have the **same size** and go in **opposite directions**.
#example Example 1: An atom
An atom has protons and electrons. Every proton has the charge +1, and every electron has the charge −1. An atom with 100 protons and 100 electrons has the charges +100 and −100. Together they make 0.
#example Example 2: Which pair of changes?
- Win 75 points, then lose 75: together 0.
- Lose 75 points, then lose 75 again: the same size, but the same direction. That is not 0.
- Win 75 points, then lose 57: opposite directions, but not the same size.
#example Example 3: Tiles
You have 90 tiles worth +1 and 65 tiles worth −1. Each tile worth −1 cancels one tile worth +1. After 65 pairs, 90 − 65 = 25 tiles worth +1 are left. To make 0, add 25 tiles worth −1.
#example Example 4: Several changes
{A game figure goes 900 meters forward and then 650 meters back. It is 900 − 650 = 250 meters in front of the start. So **250 meters back** take it to the start again|A game figure goes 900 yards forward and then 650 yards back. It is 900 − 650 = 250 yards in front of the start. So **250 yards back** take it to the start again}.
#example Example 5: The same changes twice
{A diver sinks 30 meters and rises 12 meters. Then the diver does the same once more, and after that rises 16 meters. How many meters must the diver still rise to reach the surface?
1. Sinking 30 and rising 12 makes 30 − 12 = 18 meters down.
2. Twice that is 2 × 18 = 36 meters down.
3. After rising 16 meters, 36 − 16 = **20** meters are left|A diver sinks 90 feet and rises 35 feet. Then the diver does the same once more, and after that rises 40 feet. How many feet must the diver still rise to reach the surface?
1. Sinking 90 and rising 35 makes 90 − 35 = 55 feet down.
2. Twice that is 2 × 55 = 110 feet down.
3. After rising 40 feet, 110 − 40 = **70** feet are left}.
#watch Watch out
Do not only add all the numbers of a story. First decide the direction of every change: up or down, in or out.
#check Check yourself
Go through the whole story once more, with your answer at the end. You must arrive at 0.
#sum Remember
- A number and its opposite make 0.
- Put changes in the same direction together first.
- The change that leads back to 0 is the opposite of all the others together.`,
  uin: `
# What does 0 stand for?
Integers count in two directions from 0. So first ask what 0 means in the story. In golf, 0 is par. In a building, it is the ground floor or the lobby. For a rocket, it is the moment when it lifts off. Everything below it or before it is negative.
On a number line, less means farther to the left. So −950 is less than −940, although 950 looks greater.
#example Example 1: Golf
In golf, the lowest score wins. Four players have the scores +30, −20, 0 and −25. The lowest number is −25, because it is the farthest to the left. This player wins.
#example Example 2: Less than an opposite
Which integer is 40 less than the opposite of −500? The opposite of −500 is 500. And 40 less is 500 − 40 = **460**.
#example Example 3: How many levels?
A mine has levels from −950 up to 0. There are 950 levels below 0, and level 0 makes one more: 951 levels.
If a building goes from −10 to 100, count three groups: 10 floors below 0, floor 0, and 100 floors above it. That makes 10 + 1 + 100 = **111**.
#example Example 4: Before and after
A show starts at time 0. The doors open at −600 seconds, and the first song ends 850 seconds after that. From −600 to 0 it takes 600 seconds, and 850 − 600 = 250 seconds are left. So the song ends at 250 seconds.
#example Example 5: Find the top floor first
A building has 130 floors, numbered without a gap, from −9 to the top. The elevator starts at the top floor and goes 125 floors down. Where does it stop?
1. Below 0 are 9 floors, and floor 0 is one more. So 130 − 9 − 1 = 120 floors are above 0. The top floor is 120.
2. 120 floors down lead to floor 0.
3. 125 − 120 = 5 more floors lead to floor −5.
#watch Watch out
Two negative numbers turn the order around: if m < n and both are negative, then m is farther from 0. So |m| > |n|.
#check Check yourself
Count a small example with your fingers: from −2 to 3 there are the floors −2, −1, 0, 1, 2, 3. That is 2 + 1 + 3, and not 2 + 3.
#sum Remember
- First find out what 0 stands for.
- Less means farther to the left, also for negative numbers.
- From a negative to a positive number, 0 counts, too.`,
  inl: `
# One known number is enough
Sometimes a number line shows only 0 and one integer. That is enough to find all the others. Find out how many units one space has. Then count the spaces.
#example Example 1: The size of one space
In the picture, 4 spaces lead from 0 to A, and A is 1,000. So one space is 1,000 ÷ 4 = 250 units. B is 3 spaces to the left of 0. So B is −3 × 250, and that is −750.
#example Example 2: How far apart?
From B to A there are 7 spaces. 7 × 250 = **1,750** units. You can also add both distances from 0: 750 + 1,000 = 1,750.
#example Example 3: Halfway
Which integer is halfway between −900 and 400?
1. They are 900 + 400 = 1,300 units apart.
2. Half of it is 650.
3. From −900, go 650 to the right: **−250**.
#example Example 4: Two answers
A point is 300 units away from −120. It can lie to the left or to the right. To the left, you reach −420. To the right, you first need 120 to get to 0, and 300 − 120 = 180 are left. So it is **−420 or 180**.
#example Example 5: Three times as far
0 lies between A and B, A is on the left, and A is 3 times as far from 0 as B. They are 1,200 units apart. The distance has 3 + 1 = 4 equal parts, so one part is 1,200 ÷ 4 = 300. B is at 300, and A is at −900.
#example Example 6: The same step again
B is halfway between A and C. A is −850, and B is −300. Which integer is C, and which is its opposite?
1. From A to B it is 850 − 300 = 550 to the right.
2. From B to C it is 550 again. 300 of them lead to 0, and 550 − 300 = 250 are left. So C is 250.
3. The opposite of C is **−250**.
#watch Watch out
Count the spaces between the marks, not the marks. From 0 to the 4th mark there are 4 spaces.
#check Check yourself
Look at the side: a point to the left of 0 must be negative.
#sum Remember
- One space = known distance ÷ number of spaces.
- Halfway means half of the whole distance from each end.
- "So many units away" can go to both sides.`,
  gin: `
# Put a number in its place
On a number line from left to right, greater integers are farther to the right. On a vertical number line, greater integers are higher up. So a thermometer is a vertical number line.
#example Example 1: Find the step
A number line goes from −7,200 to 4,800, and it has 5 equal spaces. How many units is one space?
1. From −7,200 to 0 it is 7,200, and from 0 to 4,800 it is 4,800.
2. The whole line is 7,200 + 4,800 = 12,000 long.
3. One space is 12,000 ÷ 5 = **2,400**.
So the first mark after −7,200 is −4,800.
#example Example 2: Between two numbers
A point between −1,000 and −500 is less than −500 and greater than −1,000. So look to the left of −500 and to the right of −1,000, for example at −700.
#example Example 3: Count up and down
On a vertical number line, every mark is 50. You start at −300 and go 9 marks up. That is 9 × 50 = 450 units. After 300 units you are at 0, and 150 are left. So you stop at **150**.
#example Example 4: Signs and bars
Where is −|−80|? Work from the inside to the outside. First the absolute value: |−80| = 80. Then the minus sign in front: the opposite of 80 is −80. So −|−80| is at −80, to the left of 0.
#example Example 5: All together
A number line from −600 to 900 has 15 equal spaces. P is the 10th mark after −600. Which integer is −|P|?
1. The line is 600 + 900 = 1,500 long, and one space is 1,500 ÷ 15 = 100.
2. Ten spaces are 1,000. From −600, they lead to 400. So P is 400.
3. |400| = 400, and the minus sign makes it **−400**.
#watch Watch out
−(−80) and −|−80| are not the same. −(−80) is the opposite of −80, and that is 80. But −|−80| is −80.
#check Check yourself
Count from the last mark back to the first one. You must come back to the number where you started.
#sum Remember
- The step is the length of the line, divided by the number of spaces.
- Across 0, the length is the sum of both distances from 0.
- −|x| is never positive.`,
  toDec: `
# A fraction is a division
The fraction bar means "divided by". So you can write every fraction as a decimal: divide the numerator by the denominator. If the division ends, the decimal **terminates**. That means that it comes to an end.
#example Example 1: Divide
7/500 = 7 ÷ 500. You can also make the denominator 1,000: 7/500 = 14/1,000 = **0.014**.
#example Example 2: A mixed number with a minus sign
Write −3 7/500 as a decimal. Keep the whole number, change the fraction, and keep the sign: **−3.014**. The minus sign belongs to the whole number and to the fraction.
#example Example 3: Will it end?
Write the fraction in simplest form. Then look at the prime factors of the denominator.
- Only 2 and 5: the decimal ends. An example is 1/200, because 200 = 2 × 2 × 2 × 5 × 5.
- Another prime factor, for example 3 or 7: the decimal never ends. An example is 1/700.
But watch 21/700. In simplest form it is 3/100, and that is 0.03. It ends.
#example Example 4: How many places?
3/500 has three decimal places, because 500 goes into 1,000, but not into 100: 3/500 = 6/1,000 = 0.006.
#example Example 5: From a decimal to a fraction
−7.008 has thousandths. So it is −7 8/1,000. Divide the numerator and the denominator by 8: **−7 1/125**.
#example Example 6: A missing numerator
n/250 = −0.052. Which integer is n?
1. 0.052 is 52 thousandths: 52/1,000.
2. 1,000 ÷ 250 = 4. So divide the numerator and the denominator by 4: 52/1,000 = 13/250.
3. The decimal is negative, so n = **−13**.
#watch Watch out
Do not copy the digits: 7/500 is not 7.5 and not 0.7500. And 1/8 is not 0.8.
#check Check yourself
Multiply back: 0.014 × 500 = 7. Or estimate: a fraction less than 1/2 must give a decimal less than 0.5.
#sum Remember
- Fraction to decimal: numerator ÷ denominator.
- In simplest form, only the prime factors 2 and 5 in the denominator make a decimal that ends.
- The sign stays in front of the whole number.`,
  rat: `
# What is a rational number?
A number is **rational** if you can write it as a fraction of two integers. The word comes from "ratio". Integers are rational: −7 = −7/1. Decimals that end are rational: 0.49 = 49/100.
When you divide two integers, the decimal ends or the same digits repeat forever. So repeating decimals are rational, too. Decimals that never end and never repeat are **not rational**. A famous one is π = 3.14159…
#example Example 1: Divide until the digits repeat
8 ÷ 27 = 0.296296296… The group 296 repeats forever. So 8/27 is a **repeating decimal**.
#example Example 2: A pattern is not enough
0.90900900090000… has a pattern: each time there is one more zero. But no group of digits repeats in the same way. So this number is not rational.
#example Example 3: Which fraction repeats?
Look at the denominator in simplest form. 7/90 repeats, because 90 has the prime factor 3. But 9/90 is 1/10, and that is 0.1: it ends.
#example Example 4: From a decimal to a quotient
−10.5 has tenths: −105/10. Divide both numbers by 5: **−21/2**. So −10.5 is the quotient of −21 and 2.
#example Example 5: A repeating decimal as a fraction
Ninths and ninety-ninths help you:
- 1/9 = 0.111…, so 0.555… = 5/9.
- 1/99 = 0.0101…, so 0.6161… = 61/99.
Which fraction is equal to 7.0606…?
1. 0.0606… is 6/99. In simplest form that is 2/33.
2. So the number is 7 2/33.
3. As one fraction: 7 × 33 + 2 = 233, so it is **233/33**.
#watch Watch out
0.6161… is a little more than 0.61. So it is not 61/100.
#check Check yourself
Divide the numerator by the denominator. You must get the decimal back.
#sum Remember
- Rational means: a fraction of two integers.
- Decimals that end or repeat are rational.
- Decimals that never end and never repeat are not rational.
- One repeating digit: ninths. A group of two: ninety-ninths.`,
  cls: `
# Boxes inside boxes
Numbers belong to groups, and one group lies inside another:
- **Whole numbers:** 0, 1, 2, 3 and so on.
- **Integers:** the whole numbers and their opposites, such as −3.
- **Rational numbers:** all fractions of integers. They hold the other two groups, because 5 = 5/1 and −3 = −3/1.
#example Example 1: Work it out first
Do not judge a number by its look. First calculate.
- −996/3 = −332. That is an integer, but not a whole number.
- 995/3 is not an integer, because 995 ÷ 3 leaves a remainder. It is only rational.
- |−332| = 332. That is a whole number.
- −(−332) = 332. That is a whole number, too.
#example Example 2: The smallest box
332 is a whole number. So it is an integer and a rational number, too. Its smallest box is the whole numbers.
#example Example 3: Rational, but not an integer
Numbers such as −100.5 and 41/7 lie between two integers. They are only in the biggest box.
#example Example 4: Every possible result
Take two whole numbers and subtract them. 900 − 400 is a whole number. But 400 − 900 = −500 is not. One example that does not fit is enough. So "whole numbers" is wrong, and the smallest group that has every result is the integers.
#example Example 5: Count the possible numbers
For how many integers n is 100/n an integer, but not a whole number?
1. 100/n is an integer if n divides 100. The positive factors of 100 are 1, 2, 4, 5, 10, 20, 25, 50 and 100.
2. An integer that is not a whole number is negative. 100/n is negative if n is negative.
3. So n can be −1, −2, −4, −5, −10, −20, −25, −50 and −100. These are 9 integers.
#watch Watch out
0 is a whole number. And a number with a minus sign can still be a whole number: −(−6) is 6.
#check Check yourself
Ask three questions in this order: Is it 0, 1, 2 …? If not, is it the opposite of such a number? If not, is it a fraction of two integers?
#sum Remember
- Whole numbers lie inside the integers, and integers lie inside the rational numbers.
- First calculate, then look for the box.
- One example that does not fit shows that a rule is wrong.`,
  adl: `
# A sum is a walk
On a number line, every number of a sum is an arrow. Its length is the absolute value of the number. A positive number goes to the right. A negative number goes to the left.
#example Example 1: Two arrows
In the picture, you see 400 + (−700). The first arrow starts at 0 and ends at 400. The second one starts there and goes 700 to the left. You stop at **−300**.
#example Example 2: Twice to the left
−400 + (−700): both arrows go to the left. You stop at **−1,100**.
#example Example 3: Count the marks
Every mark is 50, and an arrow starts at −350. It goes 9 marks to the right. That adds 9 × 50 = 450. After 350 units you are at 0, and 100 are left. The sum is 100.
#example Example 4: Which number was added?
You are at 400, and then you are at −300. To get there, you go to the left, first 400 to reach 0 and then 300 more. That is 700 to the left. So −700 was added.
#example Example 5: Three arrows
−900 + 600 + (−400): from 0 go to −900, then 600 to the right to −300, then 400 to the left to **−700**.
#example Example 6: There and back
You start at −150. You make a jump. Then you make a second jump, twice as long, in the other direction. You stop at −650. Which number did the first jump add?
1. Together, both jumps lead 500 to the left.
2. The second jump goes back the whole first jump, and then the same length once more.
3. So the first jump is 500 long. The end is to the left of the start, so the second jump goes to the left, and the first one goes to the right.
4. The first jump adds **500**. Check: −150 + 500 = 350, and 350 + (−1,000) = −650.
#watch Watch out
The second arrow starts where the first one ends, not at 0.
#check Check yourself
Does the sum lie on the correct side of the first number? If you add a negative number, it must be to the left.
#sum Remember
- Positive: to the right. Negative: to the left.
- The sum is where the last arrow ends.
- To find a missing number, look for the way from the first point to the second.`,
  adi: `
# Two rules for every sum
You do not need a number line for every sum. Two rules are enough.
**Same signs:** add the absolute values, and keep the sign.
**Different signs:** subtract the smaller absolute value from the greater one. Take the sign of the number that is farther from 0.
#example Example 1: Same signs
−9,000 + (−6,500): both are negative. 9,000 + 6,500 = 15,500, so the sum is **−15,500**.
#example Example 2: Different signs
−9,000 + 6,500: 9,000 − 6,500 = 2,500. −9,000 is farther from 0, so the sum is **−2,500**.
Think of it like this: you owe $9,000 and pay back $6,500. You still owe $2,500.
#example Example 3: A missing number
−700 + a = 250. What is a? From −700 to 250 you go 700 and then 250 more to the right: a = **950**. You can also add the opposite of −700 to both sides: a = 250 + 700.
#example Example 4: The same letter twice
Find x + y + x for x = 800 and y = −2,100. Put 800 in the place of both x: 800 + (−2,100) + 800. First 800 + 800 = 1,600. Then 1,600 + (−2,100) = **−500**.
#example Example 5: Compare sums
Which is greater, −900 + 200 or 300 + (−1,100)? The first sum is −700, and the second one is −800. −700 is farther to the right, so it is greater.
#example Example 6: Two sums in a chain
a = −600, a + b = −450, and b + c = −1,000. What is c?
1. From a + b = −450: b = −450 + 600 = 150.
2. Now 150 + c = −1,000. So c = −1,000 + (−150) = **−1,150**.
#watch Watch out
"Two minus signs make a plus" is a rule for products. It is not a rule for sums: two negative numbers have a negative sum.
#check Check yourself
Put your number back into the equation: −600 + 150 = −450. It is true.
#sum Remember
- Same signs: add, and keep the sign.
- Different signs: subtract, and take the sign of the number farther from 0.
- A missing number: add the opposite of the known number to the sum.`,
  adr: `
# Think before you calculate
Often you can tell the sign of a sum without the exact result. Look at two things: the signs, and which number is farther from 0.
#example Example 1: Write it with positive numbers
- −900 + (−750) = −(900 + 750). Both are negative: add, and the result is negative.
- −900 + 750 = −(900 − 750). The signs are different: subtract, and −900 is farther from 0.
- 900 + (−750) = 900 − 750. Now the positive number is farther from 0.
#example Example 2: Positive, negative or 0?
- −510 + 640 is positive, because 640 is farther from 0.
- 510 + (−640) is negative, because −640 is farther from 0.
- −640 + |−640| = −640 + 640 = 0. A number and its opposite always make 0.
#example Example 3: With letters
p is negative and q is positive. Is p + q positive? You cannot know it yet. But if you also know that |p| > |q|, the negative number is farther from 0, and the sum is negative.
#example Example 4: Find the mistake
Someone writes −900 + 750 = 150. The size is right, because 900 − 750 = 150. But the sign is wrong: it must be −150. Someone else writes −1,650. Here the numbers were added, although the signs are different.
#example Example 5: The greatest possible sum
|a| = 800, |b| = 500 and |c| = 200. Exactly two of the three numbers are negative. What is the greatest possible value of a + b + c?
1. The sum is greatest when the one positive number is as great as possible. So a = 800.
2. Then b = −500 and c = −200. Together they are −700.
3. 800 + (−700) = **100**.
For the least sum, the positive number must be as small as possible: 200 + (−1,300) = **−1,100**.
#watch Watch out
"The sum of two integers is negative" does not mean that both are negative. One can be positive, if the other one is farther from 0.
#check Check yourself
Test a rule with small numbers, for example −5 and 3, and then −3 and 5.
#sum Remember
- Same signs: the sum has this sign.
- Different signs: the number farther from 0 decides.
- Opposites make 0.`,
  ad3: `
# Any order you like
In a sum, you may change the order of the numbers, and you may put them together as you like. So look for good partners first.
#example Example 1: Opposites
−800 + 350 + 800 + (−950): −800 and 800 make 0. Then 350 + (−950) = **−600** is left.
#example Example 2: Round numbers
−730 + 410 + (−270): −730 and −270 make −1,000. Then −1,000 + 410 = **−590**.
#example Example 3: First all positive, then all negative
250 + (−400) + 300 + (−650): the positive numbers make 250 + 300 = 550. The negative numbers make −1,050. Together that is 550 + (−1,050) = **−500**.
#example Example 4: A missing number
−900 + ___ + 250 = −100. Add the known numbers first: −900 + 250 = −650. From −650 to −100 you go 550 to the right. So the missing number is **550**.
#example Example 5: A very long sum
Add all integers from −100 to 102. Nobody has to add 203 numbers. −100 and 100 make 0, −99 and 99 make 0, and so on, and 0 changes nothing. Only 101 and 102 are left: 101 + 102 = **203**.
#example Example 6: Where does it end?
Somebody adds all integers from −100 to an integer n. The sum is 306. What is n?
1. Up to 100, everything makes 0.
2. Now go on: 101, then 101 + 102 = 203, then 203 + 103 = 306.
3. So the last number is 103.
#watch Watch out
Move a number together with its sign. In −730 + 410 + (−270), the partner of −270 is −730, not 730.
#check Check yourself
Calculate once more in another order. The sum must be the same.
#sum Remember
- Look for opposites and for round numbers.
- Or add all positive and all negative numbers, and then combine both results.
- In a long list from −n to n, everything makes 0.`,
  sul: `
# Subtracting goes the other way
To add a positive number, go to the right. Subtracting is the opposite of adding. So:
- To subtract a positive number, go to the **left**.
- To subtract a negative number, go to the **right**.
#example Example 1: Subtract a positive number
300 − 800: start at 300 and go 800 to the left. You pass 0 and stop at **−500**.
#example Example 2: Subtract a negative number
300 − (−400): the picture shows it. Start at 300. Subtracting 400 would go to the left, so subtracting −400 goes 400 to the right. You stop at **700**.
Think of a debt: if somebody takes away your debt of $400, you have $400 more.
#example Example 3: Read a difference
A is −600 and B is −150. Then A − B = −600 − (−150). Start at −600 and go 150 to the right: **−450**. A difference A − B is negative when A is to the left of B.
#example Example 4: The distance
How far apart are −600 and 250? The distance is |−600 − 250| = |−850| = **850**. The bars make sure that a distance is never negative.
#example Example 5: From point to point
A − B = −700, B − C = 250, and C = −100. Where is A?
1. B − C = 250 means: B is 250 to the right of C. So B is at −100 + 250 = 150.
2. A − B = −700 means: A is 700 to the left of B. So A is at 150 − 700 = **−550**.
#watch Watch out
300 − (−400) is not −100. Two signs stand side by side, but they have different jobs: the first one means "subtract", and the second one belongs to the number.
#check Check yourself
Add back: the result plus the number that you subtracted must be the first number. 700 + (−400) = 300. It is right.
#sum Remember
- Subtract a positive number: go left. Subtract a negative number: go right.
- A − B is negative when A is to the left of B.
- The distance of two points is the absolute value of their difference.`,
  sui: `
# Add the opposite
There is one rule for all differences: to subtract a number, add its opposite.
a − b = a + (−b)
The first number stays as it is. Only the second number changes. After that, use the rules for sums.
#example Example 1: Subtract a negative number
−9,500 − (−7,000) = −9,500 + 7,000 = **−2,500**.
#example Example 2: Subtract a positive number
−2,400 − 1,100 = −2,400 + (−1,100) = **−3,500**.
#example Example 3: The order matters
7,000 − 9,500 = −2,500, but 9,500 − 7,000 = 2,500. If you swap the numbers, you get the opposite.
#example Example 4: A longer line
600 − (−250) − 900: change every subtraction into an addition: 600 + 250 + (−900). First 600 + 250 = 850. Then 850 + (−900) = **−50**.
#example Example 5: A missing number
- x − 450 = −700: undo it. Add 450 to −700, and x = **−250**.
- −300 − y = −1,000: from −300 to −1,000 you go 700 to the left. So 700 was subtracted, and y = 700.
#example Example 6: From words to an equation
You subtract −270 from a number. The result is 150 less than −400. Which number is it?
1. 150 less than −400 is −400 − 150 = −550.
2. So x − (−270) = −550. That is the same as x + 270 = −550.
3. Undo it: x = −550 − 270 = **−820**.
#watch Watch out
Never change the first number. −9,500 − (−7,000) is not 9,500 + 7,000.
#check Check yourself
Add back: the difference plus the second number is the first number. −2,500 + (−7,000) = −9,500. It is right.
#sum Remember
- a − b = a + (−b).
- Subtracting a negative number is adding a positive one.
- Swap the numbers of a difference, and its sign changes.`,
  swp: `
# From words to signs
First decide what is negative: below 0 degrees, below sea level, a debt, or under par in golf. Then translate each change.
- Warmer, up, pay in: **add**.
- Colder, down, spend: **subtract**.
#example Example 1: Two changes
An elevator in a mine is at {−700 meters. It goes up 450 meters, then down 900 meters|−2,300 feet. It goes up 650 feet, then down 900 feet}. Where is it now?
{−700 + 450 = −250, and −250 − 900 = **−1,150**. It is 1,150 meters below the ground|−2,300 + 650 = −1,650, and −1,650 − 900 = **−2,550**. It is 2,550 feet below the ground}.
#example Example 2: How much higher?
{A hill is 650 meters high, and a lake lies at −420 meters|A hill is 2,950 feet high, and a lake lies at −1,350 feet}. "How much higher" asks for a difference. Subtract the lower number:
{650 − (−420) = 650 + 420 = **1,070** meters|2,950 − (−1,350) = 2,950 + 1,350 = **4,300** feet}.
#example Example 3: Money
An account shows −$350. That is a debt. After paying in $500, it shows −350 + 500 = 150, so $150. After spending $225, it shows 150 − 225 = −75, so **−$75**.
#example Example 4: One part is missing
A team plays four games with points above or below 0. Three games make −20, +35 and −40. All four make +10 together. The three known games make −20 + 35 − 40 = −25. From −25 to 10 it is 35. So the fourth game was **+35**.
#example Example 5: Two things move
{A fish is at −52 meters. A turtle is 30 meters above the fish, and a gull flies at 14 meters. The turtle dives 9 meters. How far apart are the gull and the turtle now?
1. The turtle starts at −52 + 30 = −22 meters.
2. After the dive, it is at −22 − 9 = −31 meters.
3. The distance is 14 − (−31) = 14 + 31 = **45** meters|A fish is at −190 feet. A turtle is 120 feet above the fish, and a gull flies at 55 feet. The turtle dives 25 feet. How far apart are the gull and the turtle now?
1. The turtle starts at −190 + 120 = −70 feet.
2. After the dive, it is at −70 − 25 = −95 feet.
3. The distance is 55 − (−95) = 55 + 95 = **150** feet}.
#watch Watch out
A height below sea level has a minus sign, but a distance never has one.
#check Check yourself
Make a small drawing with sea level at 0. Above it is positive, below it is negative. Does your answer fit?
#sum Remember
- Find 0 first, then give every number its sign.
- "How far apart" and "how much higher" ask for a difference.
- If one part is missing, take the known parts away from the total.`,
  sur: `
# What a difference tells you
A difference a − b is the same as the sum a + (−b). From this one rule, all others follow.
#example Example 1: Write it as a sum
- −640 − 710 = −640 + (−710)
- −640 − (−710) = −640 + 710
Only the second number changes its sign.
#example Example 2: Positive or negative?
A difference is positive when the first number is greater. It is negative when the first number is less.
- 500 − (−300) is positive, because 500 is greater than −300.
- −500 − 300 is negative, because −500 is less than 300.
- −500 − (−300) is negative, because −500 is farther to the left.
With two negative numbers, it depends: −300 − (−500) is positive.
#example Example 3: Swap the numbers
If a − b = −1,350, then b − a = **1,350**. Swapping gives the opposite.
#example Example 4: Greater or less than before?
- a − 400 is 400 less than a.
- a − (−400) is 400 greater than a.
So a − b is greater than a when b is negative.
#example Example 5: Find the mistake
Someone writes −640 − (−710) = −1,350. Here −710 was added and not subtracted. The right way: −640 + 710 = **70**.
#example Example 6: Use one difference twice
x − y = −900. What is (y − x) − (x − y)?
1. y − x is the opposite of x − y. So y − x = 900.
2. Now subtract: 900 − (−900) = 900 + 900 = **1,800**.
You never need to know x and y.
#watch Watch out
Two negative numbers can have a positive difference, a negative difference, or 0. Their signs alone are not enough.
#check Check yourself
Try small numbers that fit: x = 1 and y = 10 give x − y = −9 and y − x = 9.
#sum Remember
- a − b = a + (−b).
- The first number is greater: positive. The first number is less: negative.
- b − a = −(a − b).`,
  ceq: `
# Undo and check
A number sentence with a blank is a small puzzle. Undo the operation, and always check your answer.
#example Example 1: Blanks in a sum
___ + (−640) = −310. Take −640 away from −310: −310 − (−640) = −310 + 640 = **330**.
#example Example 2: The blank comes first in a difference
___ − (−640) = −310. Undo the subtraction: add −640 to −310. The blank is **−950**. Check: −950 − (−640) = −950 + 640 = −310.
#example Example 3: The blank comes second in a difference
−200 − ___ = 550. Here the blank is the first number minus the result: −200 − 550 = **−750**. Check: −200 − (−750) = −200 + 750 = 550.
#example Example 4: Both sides have a calculation
400 − ___ = −250 − 300. First work out the side without a blank: −250 − 300 = −550. Now 400 − ___ = −550. The blank is 400 + 550 = **950**.
#example Example 5: Which signs belong in the boxes?
−500 □ (−200) □ 100 = −200. Try the four ways:
- + and +: −700 + 100 = −600
- + and −: −700 − 100 = −800
- − and +: −300 + 100 = −200. This one fits.
- − and −: −300 − 100 = −400
#example Example 6: The same number twice
The same number goes into both blanks: ___ − 700 = −100 − ___. Which number is it?
1. Add the number to both sides. On the left you have it twice now, and on the right it is gone: twice the number − 700 = −100.
2. Add 700 to both sides: twice the number = 600.
3. The number is 300. Check: 300 − 700 = −400, and −100 − 300 = −400.
#watch Watch out
In −200 − ___ = 550, do not add −200 and 550. The blank is what is taken away, so look at Example 3 again.
#check Check yourself
Put your number into the blank. Both sides must have the same value and the same sign.
#sum Remember
- ___ + b = c: the blank is c − b.
- ___ − b = c: the blank is c + b.
- a − ___ = c: the blank is a − c.`,
  dst: `
# The distance is a difference
The distance between two numbers on a number line is the absolute value of their difference: |a − b|. It works for integers, fractions and decimals. It does not matter which number comes first.
#example Example 1: Different sides of 0
From −20.6 to 10.3 it is |−20.6 − 10.3| = |−30.9| = **30.9**. You can also add the two distances from 0: 20.6 + 10.3.
#example Example 2: The same side of 0
From −20.6 to −12.45 it is |−20.6 − (−12.45)| = |−20.6 + 12.45| = **8.15**.
#example Example 3: Fractions
How far is −10 1/2 from 2 3/4? The distance is |−10 1/2 − 2 3/4|. 10 1/2 + 2 3/4 = **13 1/4**.
#example Example 4: Two points are possible
Which numbers are 30.5 units from 12.2? Go to both sides: 12.2 − 30.5 = −18.3, and 12.2 + 30.5 = 42.7. So it is **−18.3 or 42.7**.
#example Example 5: A part of the way
Start at −20.6 and go one third of the way to 10.3.
1. The whole way is 30.9.
2. One third of it is 30.9 ÷ 3 = 10.3.
3. From the start: −20.6 + 10.3 = **−10.3**.
#example Example 6: Twice as far
C lies between A and B. It is twice as far from A as from B. A is −15.5, and B is 20.5. Where is C?
1. The whole way from A to B is 15.5 + 20.5 = 36.
2. It has 3 equal parts: 2 parts from A to C and 1 part from C to B. One part is 36 ÷ 3 = 12.
3. C is 2 parts from A: −15.5 + 24 = **8.5**.
Check: from C to B it is 20.5 − 8.5 = 12. That is half of 24.
#watch Watch out
|a + b| is not the distance. For −20.6 and 10.3 it would be 10.3, and that is too little.
#check Check yourself
Sketch a number line with 0. If 0 lies between the points, the distance is greater than both distances from 0.
#sum Remember
- Distance = |a − b|.
- 0 in between: add the distances from 0. The same side: subtract them.
- For a part of the way, find the whole way first.`,
  ars: `
# One way to write them
A sum can have decimals and fractions at the same time. Then write all numbers in the same way first. Decimals are easy when the denominator is 2, 4, 5, 8, 10 or 20.
#example Example 1: Change the fraction
−20 3/10 − (−30.7): 3/10 = 0.3, so the first number is −20.3. Subtract by adding the opposite: −20.3 + 30.7 = **10.4**.
#example Example 2: Both negative
−15.25 + (−10 1/4): 1/4 = 0.25. So −15.25 + (−10.25) = **−25.5**.
#example Example 3: Put good partners together
−12 2/5 − 8.3 − 2 3/5: the two fractions are easy together: −12 2/5 − 2 3/5 = −15. Then −15 − 8.3 = **−23.3**.
#example Example 4: Letters
Find m − n − n for m = −10.5 and n = −20 1/2. Put the number in twice: −10.5 − (−20.5) − (−20.5) = −10.5 + 20.5 + 20.5. That is **30.5**.
#example Example 5: A missing number
−30 1/2 + ___ = 12.25. The blank is 12.25 − (−30.5) = 12.25 + 30.5 = **42.75**.
#example Example 6: The third number
Three numbers have the sum −10.5. One is −14 3/4. Another is the opposite of −20.2. What is the third number?
1. The opposite of −20.2 is 20.2.
2. The two known numbers make −14.75 + 20.2 = 5.45.
3. The third one is −10.5 − 5.45 = **−15.95**.
Check: 5.45 + (−15.95) = −10.5.
#watch Watch out
3/10 is 0.3, not 3.10. And 1/4 is 0.25, not 0.4. Divide the numerator by the denominator.
#check Check yourself
Estimate with whole numbers: −20 − (−31) is about 11. So 10.4 can be right.
#sum Remember
- Write all numbers as decimals, or all as fractions.
- Then use the same rules for signs as for integers.
- Subtract by adding the opposite.`,
  aru: `
# The rules stay the same
All rules for integers also hold for fractions and decimals. You do not have to learn new ones.
- To subtract, add the opposite: a − b = a + (−b).
- In a sum, you may change the order.
- In a difference, you may not swap the numbers.
#example Example 1: Write it as a sum
−10 1/3 − (−15 1/2) = −10 1/3 + 15 1/2. And −10 1/3 − 15 1/2 = −10 1/3 + (−15 1/2).
#example Example 2: Good partners
−20.7 + 35.1 + (−40.3): −20.7 and −40.3 make the integer −61, because 7 tenths and 3 tenths make 1. Then −61 + 35.1 = **−25.9**.
With different signs, look for the same digits after the point: −20.7 + 50.7 = 30.
#example Example 3: A minus sign in front of parentheses
It takes the opposite of **every** number inside.
- −(20.7 + 35.1) = −20.7 − 35.1
- −(20.7 − 35.1) = −20.7 + 35.1 = **14.4**
#example Example 4: The sign without calculating
- −12.4 − (−19.5) = −12.4 + 19.5 is positive, because 19.5 is farther from 0.
- −12.4 − 19.5 is negative: both numbers go to the left.
#example Example 5: Find the mistake
Someone writes −10 1/4 − (−12 1/2) = −22 3/4. Here the second number was added. The right way is −10 1/4 + 12 1/2 = **2 1/4**.
#example Example 6: A letter that disappears
What is the value of −(x − 30.5) + (x − 12.2), whatever number x is?
1. Take away the first parentheses: −x + 30.5.
2. Now you have −x + 30.5 + x − 12.2.
3. −x and x are opposites. They make 0.
4. 30.5 − 12.2 = **18.3** is left.
#watch Watch out
−(20.7 − 35.1) is not −20.7 − 35.1. The second number changes its sign, too.
#check Check yourself
Put an easy number in the place of x, for example 0: −(0 − 30.5) + (0 − 12.2) = 30.5 − 12.2. It fits.
#sum Remember
- The rules for signs are the same for all rational numbers.
- −(a + b) = −a − b, and −(a − b) = −a + b.
- Opposites make 0, also with letters.`,
  dec2: `
# Point under point
With decimals, do two things one after the other: first decide on the sign, then calculate with the absolute values.
#example Example 1: Different signs
−64.5 + 70.25: the signs are different, so subtract. Write the points one under the other, and fill the empty place with 0: 70.25 − 64.50 = **5.75**. 70.25 is farther from 0, so the sum is positive.
#example Example 2: The same sign
−64.5 − 70.25 = −64.5 + (−70.25). Both are negative. 64.50 + 70.25 = 134.75, so the result is **−134.75**.
#example Example 3: Subtract a negative number
−64.5 − (−70.25) = −64.5 + 70.25. That is the same sum as in Example 1.
#example Example 4: A missing number
___ + (−64.5) = −80.2. Undo it: −80.2 + 64.5 = **−15.7**.
#example Example 5: Which result is closest to 0?
Compare the absolute values. 50.1 + (−50.06) = 0.04 is closer to 0 than −50.1 + 49.9 = −0.2, because 0.04 is less than 0.2.
#example Example 6: Look for the bill
An account shows −$72.40. Ana pays in $150. Then a bill is paid, and the account shows −$21.35. How much was the bill?
1. After paying in: −72.40 + 150 = 77.60.
2. The bill takes the account from $77.60 to −$21.35. First $77.60 down to 0, then $21.35 more.
3. 77.60 + 21.35 = 98.95. The bill was **$98.95**.
#watch Watch out
Line up the points, not the last digits. 64.5 is 64.50, not 6.45.
#check Check yourself
Round to whole numbers first: −65 + 70 is about 5. So 5.75 can be right, but 57.5 cannot.
#sum Remember
- First the sign, then the digits.
- Point under point, and 0 in the empty places.
- In an account, paying in is +, and paying a bill is −.`,
  frc: `
# Common denominator, then signs
Before you add or subtract fractions, they need a common denominator. Then add or subtract the numerators, each one with its sign. The denominator stays.
#example Example 1: The same denominator
−13/20 − (−16/20) = −13/20 + 16/20 = **3/20**.
#example Example 2: Different denominators
−7/9 + 1/18: the common denominator is 18. −14/18 + 1/18 = **−13/18**.
#example Example 3: Mixed numbers
−10 1/7 − (−12 1/14) = −10 2/14 + 12 1/14. The signs are different. 12 1/14 is 11 15/14. So 11 15/14 − 10 2/14 = **1 13/14**.
#example Example 4: How much greater?
How much greater is −10 1/3 than −12 5/6? That is a distance: 12 5/6 − 10 2/6 = **2 1/2**.
#example Example 5: A missing number
−15 1/2 − ___ = 10 1/4. The blank is the first number minus the result: −15 1/2 − 10 1/4 = **−25 3/4**.
#example Example 6: Two equations
−11 1/2 + a = 10 1/3, and a + b = −1 1/6. What is b?
1. a = 10 1/3 + 11 1/2 = 10 2/6 + 11 3/6 = 21 5/6.
2. 21 5/6 + b = −1 1/6. So b = −1 1/6 − 21 5/6.
3. Both go to the left: 1 1/6 + 21 5/6 = 22 6/6 = 23. So b = **−23**.
#watch Watch out
The minus sign of −10 1/7 belongs to both parts. It means −10 and −1/7, not −10 and +1/7.
#check Check yourself
Use whole numbers to estimate: −10 + 12 is about 2. So 1 13/14 can be right.
#sum Remember
- Find a common denominator first.
- Add the numerators with their signs.
- Subtract by adding the opposite.`,
  mur: `
# Why is minus times minus plus?
Look at this pattern. The first factor gets 1 less each time:
- 2 × (−500) = −1,000
- 1 × (−500) = −500
- 0 × (−500) = 0
- −1 × (−500) = ?
From line to line, the product grows by 500. So after 0 comes **500**. A negative number times a negative number is positive.
#example Example 1: The rule for two factors
- Same signs: the product is positive. −30 × (−40) = **1,200**.
- Different signs: the product is negative. −30 × 40 = **−1,200**.
You can write −30 × 40 as −(30 × 40).
#example Example 2: More factors
Count the negative factors. −30 × (−40) × (−2) has three. Two of them make a positive product, and the third one makes it negative again: **−2,400**.
- An even count (0, 2, 4 …): positive.
- An odd count (1, 3, 5 …): negative.
#example Example 3: Only −1
100 factors are all −1. 100 is even, so the product is 1. With 101 factors, it is −1.
#example Example 4: Think backward
p × q is negative, and q is negative. Then p must be positive, because the signs must be different.
#example Example 5: How many can be negative?
The product of 7 integers is positive. Then the count of negative factors is even: 0, 2, 4 or 6.
#example Example 6: The greatest possible count
The product of 30 integers is negative. At least 4 of them are positive. How many negative factors can there be at most?
1. If 4 are positive, 30 − 4 = 26 are left.
2. But 26 is even, and then the product would be positive.
3. The next smaller odd number is **25**.
#watch Watch out
These rules are for products. A sum of two negative numbers is negative: −30 + (−40) = −70.
#check Check yourself
Make pairs of negative factors. Every pair is positive. Is one negative factor left over? Then the product is negative.
#sum Remember
- Same signs: positive. Different signs: negative.
- Even count of negative factors: positive. Odd count: negative.
- If one factor is 0, the product is 0.`,
  mun: `
# Equal jumps
A product is a walk with equal jumps. 3 × (−500) means three jumps of −500, and each jump goes to the left.
#example Example 1: Jumps to the left
In the picture, you see 3 × (−500). The jumps end at −500, −1,000 and **−1,500**.
#example Example 2: The opposite
What is −3 × (−500)? It is the opposite of 3 × (−500). So it is equally far from 0, on the other side: 1,500.
#example Example 3: Turn the signs
- Turn the sign of one factor, and the product goes to the other side of 0.
- Turn the signs of both factors, and the product stays. So −3 × 500 = 3 × (−500).
#example Example 4: How many jumps?
How many jumps of −25 go from 0 to −1,000? 1,000 ÷ 25 = **40** jumps.
#example Example 5: Start at another number
Start at 800 and make 6 jumps of −300. The jumps together are 6 × (−300) = −1,800. And 800 + (−1,800) = **−1,000**.
#example Example 6: When for the first time?
You start at 250 and make jumps of −60. After how many jumps are you at a number less than −200 for the first time?
1. From 250 to −200 it is 450 units.
2. 450 ÷ 60 = 7.5. So 7 jumps are not enough.
3. After 8 jumps, you are at 250 − 480 = −230. That is less than −200. So it takes 8 jumps.
#watch Watch out
Do not stop at 0. From 250 to −200, the way is 250 and then 200 more.
#check Check yourself
Write down where you are after each jump: 190, 130, 70, 10, −50, −110, −170, −230.
#sum Remember
- n × (−a): n jumps to the left.
- −n × (−a) is the opposite of n × (−a), so it is to the right of 0.
- If you do not start at 0, add the start.`,
  mui: `
# Size and sign
Multiply integers in two steps. First find the sign: count the negative factors. Then multiply the absolute values.
#example Example 1: Two and three factors
- −60 × 70: one negative factor, and 60 × 70 = 4,200. The product is **−4,200**.
- −20 × (−15) × (−10): three negative factors. 20 × 15 × 10 = 3,000, so it is **−3,000**.
#example Example 2: Powers
- (−30)² = −30 × (−30) = **900**. The parentheses say that −30 is the factor.
- −30² = −(30 × 30) = **−900**. Here only 30 is the factor, and the minus sign stays in front.
- (−10)³ = −10 × (−10) × (−10) = **−1,000**.
#example Example 3: Parentheses first
−20 × (15 − 40) = −20 × (−25) = **500**.
#example Example 4: A missing factor
−40 × n = 1,200. The product is positive, so n must be negative, like −40. And 1,200 ÷ 40 = 30. So n = **−30**.
#example Example 5: Product and sum
Two integers have the product −400 and the sum −30. Which is the smaller one?
1. The product is negative. So one number is positive, and the other one is negative.
2. Look for two factors of 400 with the difference 30: 10 × 40 = 400, and 40 − 10 = 30.
3. The sum is negative, so the number farther from 0 is negative: −40 and 10.
4. The smaller one is **−40**. Check: −40 × 10 = −400, and −40 + 10 = −30.
If product and sum are both positive, both numbers are positive. If the product is positive and the sum is negative, both are negative.
#watch Watch out
(−30)² and −30² are not the same. Look for the parentheses.
#check Check yourself
Count the minus signs once more at the end. An even count must give a positive product.
#sum Remember
- First the sign, then the size.
- (−a)² is positive, and −a² is negative.
- A missing factor is the product ÷ the known factor.`,
  mur2: `
# Fractions, decimals and signs
The rules for signs are the same for all rational numbers. Same signs make a positive product, and different signs make a negative one. Then multiply the absolute values as you know it.
#example Example 1: A mixed number
−2 1/10 × (−500): write the mixed number as one fraction: 21/10 × 500 = **1,050**. Two negative factors, so the product is positive.
#example Example 2: A fraction and a decimal
−3/4 × 10.4: 3/4 = 0.75, and 0.75 × 10.4 = 7.8. Different signs, so the product is **−7.8**.
#example Example 3: Three factors
−2/5 × 50 × (−3/4): two negative factors. 2/5 × 50 = 20, and 20 × 3/4 = **15**.
#example Example 4: Powers
- (−10 1/2)² = 21/2 × 21/2 = 441/4 = **110 1/4**
- −(10 1/2)² = **−110 1/4**, because the minus sign stands outside.
#example Example 5: The same change again and again
The temperature changes by −2 1/2 degrees every hour. In 20 hours the change is 20 × (−2 1/2) = **−50** degrees.
#example Example 6: Back in time
Every hour the temperature changes by −1 1/2 degrees. Now it is −20 degrees. What was it 12 hours ago?
1. Going back 12 hours is like −12 hours: −12 × (−1 1/2) = 18. So it was 18 degrees warmer.
2. −20 + 18 = −2. It was −2 degrees.
This is a good picture for minus times minus: a falling temperature, seen backward, rises.
#watch Watch out
Do not multiply the whole numbers and the fractions of mixed numbers apart from each other. Write one fraction first.
#check Check yourself
Go forward again: −2 + 12 × (−1 1/2) = −2 − 18 = −20. It fits.
#sum Remember
- First the sign, then the size.
- Mixed numbers become one fraction first.
- With a fraction and a decimal, write both in the same way.`,
  mud: `
# Places and signs
Multiply decimals as if there were no points and no signs. Then put the point in, and look at the signs at the end.
#example Example 1: Count the places
−1.5 × 10.3: 15 × 103 = 1,545. The factors have two decimal places together, so the size is 15.45. One factor is negative: **−15.45**.
#example Example 2: Use a known product
36 × 215 = 7,740. So −3.6 × (−2.15) has three decimal places: 7.740, and that is **7.74**. It is positive, because both factors are negative.
#example Example 3: Three factors
−0.5 × (−20) × (−1.2): three negative factors. 0.5 × 20 = 10, and 10 × 1.2 = 12. So the product is **−12**.
#example Example 4: Compare products
Which is less, −10.1 × 2 or −10.1 × (−3)? The first product is negative, and the second one is positive. You do not have to multiply: the first one is less.
#example Example 5: Every month
$20.50 goes out of an account every month. In 15 months the change is 15 × (−20.50) = −307.50. So it is **−$307.50**.
#example Example 6: In and out
An account shows $30. Every month, $20.50 goes out and $14.25 comes in. What does it show after 12 months?
1. The change in one month is −20.50 + 14.25 = −6.25.
2. In 12 months it is 12 × (−6.25) = −75.
3. 30 − 75 = −45. The account shows **−$45**.
#watch Watch out
0.4 × 0.3 is 0.12, not 1.2. Count the places of both factors.
#check Check yourself
Estimate: −1.5 × 10 is −15. So −15.45 can be right, but −154.5 cannot.
#sum Remember
- Multiply without points, then count the decimal places.
- Even count of negative factors: positive. Odd count: negative.
- An estimate shows if the point is in the right place.`,
  muf: `
# Simplify before you multiply
Decide on the sign first. Then multiply numerator by numerator and denominator by denominator. It is easier if you first divide a numerator and a denominator by a common factor.
#example Example 1: Simplify first
−14/11 × (−11/28): 11 is above and below, so it cancels. 14 goes into 28 twice. So 1/2 is left. Two negative factors make a positive product: **1/2**.
#example Example 2: Mixed numbers
−10 1/2 × 1 1/7 = −21/2 × 8/7. Simplify: 21 ÷ 7 = 3, and 8 ÷ 2 = 4. The product is **−12**.
#example Example 3: Powers
(−2/7)³ means three factors: −2/7 × (−2/7) × (−2/7). Three negative factors make the product negative: **−8/343**.
#example Example 4: Multiply before you add
−1/7 × (−1/2) − (−3/14): first the product: 1/14. Then 1/14 + 3/14 = 4/14 = **2/7**.
#example Example 5: A missing factor
−5/11 × n = 10/33. Divide the product by the known factor: multiply by the reciprocal. 10/33 × (−11/5) = **−2/3**. The reciprocal of −5/11 is −11/5. It keeps the sign.
#example Example 6: First the number, then its square
−7/8 × a = 7/10. What is a × a?
1. a = 7/10 × (−8/7) = −8/10 = −4/5.
2. a × a = −4/5 × (−4/5) = **16/25**.
The product of a number with itself is never negative.
#watch Watch out
You may only cancel a factor above with a factor below. Two numerators do not cancel.
#check Check yourself
Put the factor back: −7/8 × (−4/5) = 28/40, and that is 7/10. It fits.
#sum Remember
- First the sign, then simplify, then multiply.
- The reciprocal keeps the sign.
- An odd power of a negative fraction is negative, and an even power is positive.`,
  der: `
# The same rule for signs
Division undoes multiplication. So its signs follow the same rule:
- Same signs: the quotient is **positive**.
- Different signs: the quotient is **negative**.
#example Example 1: Why it works
−900 ÷ (−30) = **30**, because 30 × (−30) = −900. And −900 ÷ 30 = **−30**, because −30 × 30 = −900.
#example Example 2: Check with a multiplication
Every division has a check: quotient × divisor = dividend. For 800 ÷ (−40) = −20, the check is −20 × (−40) = 800.
#example Example 3: Division and 0
- 0 ÷ (−50) = 0, because 0 × (−50) = 0.
- −50 ÷ 0 has no answer. No number times 0 is −50. You can never divide by 0.
#example Example 4: Letters
n is a negative integer. Then −n is positive, and |n| is positive, too. So |n| ÷ 50 is always positive, and n ÷ 50 is always negative.
If p ÷ q is negative and p is negative, then q is positive: the signs must be different.
#example Example 5: Find the mistake
Someone writes −900 ÷ (−45) = −20. The size is right, because 20 × 45 = 900. But the sign is wrong: same signs make a positive quotient.
#example Example 6: A chain
a ÷ b = −12, b ÷ c = 15, and c = −10. What is a?
1. b ÷ c = 15 means b = 15 × c = 15 × (−10) = −150.
2. a ÷ b = −12 means a = −12 × b = −12 × (−150) = **1,800**.
Go backward, one step at a time, and keep the signs.
#watch Watch out
−n is not always a negative number. If n is negative, −n is positive.
#check Check yourself
Multiply the quotient by the divisor. You must get the dividend, with the right sign.
#sum Remember
- Same signs: positive. Different signs: negative.
- 0 divided by another number is 0. Nobody can divide by 0.
- dividend = quotient × divisor.`,
  eqs: `
# Where can the minus sign stand?
A fraction is a quotient. If its value is negative, the one minus sign can stand in three places:
−(p/q) = (−p)/q = p/(−q)
#example Example 1: Three ways, one value
−(16,000/20), −16,000/20 and 16,000/(−20) are all **−800**. But −16,000/(−20) is 800: two minus signs make it positive.
#example Example 2: Multiply both numbers
A quotient stays the same when you multiply or divide both numbers by the same number. So −16,000 ÷ 20 = 32,000 ÷ (−40): both numbers were multiplied by −2. And 50 ÷ (−70) = 5 ÷ (−7).
#example Example 3: A missing number
900 ÷ (−30) = −900 ÷ ___. The first number got the opposite sign. So the second one must change its sign, too: the blank is **30**.
#example Example 4: Both sides are quotients
___ ÷ 40 = −900 ÷ 30. First work out the side without a blank: −900 ÷ 30 = −30. Then ___ = −30 × 40 = **−1,200**.
#example Example 5: Count the equal ones
Which of −(−450/15), −450/(−15) and −(450/15) are equal to −30?
- −(−450/15) is the opposite of −30, so it is 30.
- −450/(−15) has the same signs, so it is 30.
- −(450/15) is −30.
Only one of them is equal to −30.
#example Example 6: A minus sign in front of the blank
−(n/12) = 500/(−25). Which integer is n?
1. The right side is 500 ÷ (−25) = −20.
2. So −(n/12) = −20. Then n/12 is the opposite: 20.
3. n = 20 × 12 = **240**.
#watch Watch out
−450/15 and 15/(−450) are not equal. You may move the minus sign, but not turn the fraction around.
#check Check yourself
Count the minus signs: one or three make the value negative, two make it positive.
#sum Remember
- −(p/q) = (−p)/q = p/(−q).
- Two minus signs, one above and one below, make a positive value.
- Multiply both numbers by the same number: the quotient stays.`,
  div3: `
# Divide, then look at the signs
Divide the absolute values. Then find the sign: same signs make a positive quotient, different signs a negative one.
#example Example 1: One step
−7,200 ÷ (−90) = **80**, and 7,200 ÷ (−90) = **−80**.
#example Example 2: From left to right
900 ÷ (−30) × (−20): go from left to right. First 900 ÷ (−30) = −30. Then −30 × (−20) = **600**.
#example Example 3: Parentheses first
(−2,000 − 7,000) ÷ (−3) = −9,000 ÷ (−3) = **3,000**.
#example Example 4: A missing number
- x ÷ (−50) = 30: the dividend is quotient × divisor. x = 30 × (−50) = **−1,500**.
- −1,600 ÷ n = 40: the divisor is dividend ÷ quotient. n = −1,600 ÷ 40 = **−40**.
#example Example 5: The mean
Add all numbers with their signs. Then divide the sum by how many numbers there are. Temperatures of −30, 12 and −27 degrees: the sum is −45, and −45 ÷ 3 = −15. The mean is −15 degrees.
#example Example 6: The mean is known
The mean of 4 temperatures is −25 degrees. Three of them are −40, 10 and −36 degrees. What is the fourth one?
1. All four together make 4 × (−25) = −100.
2. The three known ones make −40 + 10 − 36 = −66.
3. The fourth one is −100 − (−66) = −100 + 66 = **−34** degrees.
#watch Watch out
For the mean, divide by the number of values, also if one of them is 0. A day with 0 degrees is a day, too.
#check Check yourself
Multiply back. Or look at the size: the mean must lie between the least and the greatest value.
#sum Remember
- × and ÷: from left to right.
- Sum = mean × number of values.
- Missing dividend: quotient × divisor. Missing divisor: dividend ÷ quotient.`,
  cmd: `
# Turn the equation around
Multiplication and division undo each other. So you can find every blank:
- A missing factor is product ÷ known factor.
- A missing dividend is quotient × divisor.
- A missing divisor is dividend ÷ quotient.
#example Example 1: A missing factor
−20 × ___ = 18,000: the blank is 18,000 ÷ (−20) = **−900**. Check: −20 × (−900) = 18,000.
#example Example 2: A missing dividend
___ ÷ (−50) = 40: the blank is 40 × (−50) = **−2,000**.
#example Example 3: A missing divisor
−3,600 ÷ ___ = −90: the blank is −3,600 ÷ (−90) = **40**.
#example Example 4: Both sides have a calculation
−30 × ___ = 1,800 ÷ (−2). First the side without a blank: 1,800 ÷ (−2) = −900. Then the blank is −900 ÷ (−30) = **30**.
#example Example 5: Which signs belong in the boxes?
400 □ (−20) □ 5 = −100. Go from left to right, and try:
- ÷ and ×: 400 ÷ (−20) = −20, and −20 × 5 = −100. It fits.
- ÷ and ÷: −20 ÷ 5 = −4. It does not fit.
#example Example 6: Work backward
Somebody takes a number, multiplies it by −8, adds 100, and divides the result by −10. The answer is 30. Which number was it?
1. Start at the end and undo each step. Before the division it was 30 × (−10) = −300.
2. Before adding 100 it was −300 − 100 = −400.
3. Before the multiplication it was −400 ÷ (−8) = **50**.
Check: 50 × (−8) = −400, then −400 + 100 = −300, then −300 ÷ (−10) = 30.
#watch Watch out
In −3,600 ÷ ___ = −90, do not multiply −3,600 by −90. The divisor is closer to 0 than the dividend here.
#check Check yourself
Put your number into the equation. Both the size and the sign must fit.
#sum Remember
- Undo × with ÷, and ÷ with ×.
- First work out the side without a blank.
- To work backward, take the last step first.`,
  drn: `
# Multiply by the reciprocal
Find the sign first. Same signs give a positive quotient, different signs a negative one. Then divide the absolute values as you know it from Grade 6.
#example Example 1: Fractions
−2/11 ÷ (−5/22) = 2/11 × 22/5. 11 goes into 22 twice, so it is 4/5. Same signs: **4/5**.
#example Example 2: Mixed numbers
20 1/4 ÷ (−2 1/4) = 81/4 ÷ (−9/4) = 81/4 × (−4/9) = **−9**.
#example Example 3: Decimals
−30.6 ÷ 0.02: move both points two places, until the divisor is a whole number. −3,060 ÷ 2 = **−1,530**.
#example Example 4: A decimal and a fraction
−40.5 ÷ (−3/4): write 3/4 as 0.75. 40.5 ÷ 0.75 = 4,050 ÷ 75 = **54**.
#example Example 5: A complex fraction
A complex fraction has a fraction in its numerator or its denominator. The long bar means "divided by". If the numerator is −10 1/2 and the denominator is 3/4, its value is −10 1/2 ÷ 3/4 = −21/2 × 4/3 = **−14**.
#example Example 6: The wrong button
Somebody divides a number by −3/8 and gets 24. What is the result if the same number is multiplied by −3/8?
1. Undo the division to find the number: 24 × (−3/8) = −9.
2. Now multiply: −9 × (−3/8) = 27/8 = **3 3/8**.
#watch Watch out
Only the divisor is turned around, never the first number. And the reciprocal of −5/22 is −22/5: the minus sign stays.
#check Check yourself
Multiply the quotient by the divisor: −9 × (−2 1/4) = 20 1/4. It fits.
#sum Remember
- Divide by a fraction: multiply by its reciprocal.
- Divide by a decimal: move both points.
- Same signs: positive. Different signs: negative.`,
  mdr: `
# Rules save work
Good calculators look for an easy way first. Three rules help you.
- You may multiply in any order.
- a × (b + c) = a × b + a × c. This is the **distributive property**.
- Dividing by a number is the same as multiplying by its reciprocal.
#example Example 1: Find good partners
−2.5 × 7.3 × (−400): multiply −2.5 × (−400) = 1,000 first. Then 1,000 × 7.3 = **7,300**.
#example Example 2: Multiply in two parts
−15 × (60 − 0.2) = −15 × 60 + (−15) × (−0.2) = −900 + 3 = **−897**. The second part is positive, because both signs are negative.
#example Example 3: A division as a product
−2/11 ÷ (−3/13) = −2/11 × (−13/3). The reciprocal keeps its minus sign.
#example Example 4: Where is the result?
Look at 200 × (−0.3). The product is negative. And 0.3 is between 0 and 1, so the product is nearer to 0 than 200: it lies between −200 and 0.
Look at −200 ÷ 0.3. Dividing by a number between 0 and 1 goes the other way: the result is farther from 0 than 200. It is less than −200.
#example Example 5: Is it right?
Someone writes −15 ÷ 0.3 = 50. The size is right, because 50 × 0.3 = 15. But the signs are different, so it must be −50.
#example Example 6: The distributive property backward
Find −30 × 17.4 + (−30) × 2.6.
1. Both products have the factor −30.
2. So put the other factors together: −30 × (17.4 + 2.6).
3. That is −30 × 20 = **−600**. You do not need to multiply 30 by 17.4.
With a minus sign between the products, subtract the other factors: −30 × 17.4 − (−30) × 7.4 = −30 × (17.4 − 7.4) = −30 × 10 = **−300**.
#watch Watch out
In −15 × (60 − 0.2), the factor −15 belongs to both numbers, not only to 60.
#check Check yourself
Round and estimate: −15 × 60 is −900. So −897 can be right.
#sum Remember
- Look for factors that make 10, 100 or 1,000.
- The distributive property works in both directions.
- Multiplying by a number between 0 and 1 brings you nearer to 0. Dividing by it takes you farther away.`,
  mdq: `
# From left to right
Products and quotients of rational numbers have one rule for signs: an even count of negative numbers gives a positive result, an odd count a negative one. Then work from left to right.
#example Example 1: Product and quotient in one line
−30.4 × 5 ÷ (−20): two negative numbers, so the result is positive. 30.4 × 5 = 152, and 152 ÷ 20 = **7.6**.
#example Example 2: Fractions
−11/12 ÷ (−2/3) × (−3/11): three negative numbers, so the result is negative. Turn only the divisor around: 11/12 × 3/2 × 3/11. 11 cancels, and 9/24 = 3/8. The result is **−3/8**.
#example Example 3: A decimal and a fraction
Find a ÷ b for a = −10.5 and b = 3/4. As decimals: −10.5 ÷ 0.75 = −1,050 ÷ 75 = **−14**.
#example Example 4: A missing factor
−0.05 × ___ = 3.1. Divide the product by the known factor: 3.1 ÷ (−0.05) = −310 ÷ 5 = **−62**.
#example Example 5: Places
−0.12 × 0.3: 12 × 3 = 36, and there are three decimal places: **−0.036**.
#example Example 6: The blank in the middle
−12.5 × n ÷ 0.5 = 300. Which number is n?
1. The last step was the division by 0.5. Undo it: 300 × 0.5 = 150.
2. So −12.5 × n = 150.
3. n = 150 ÷ (−12.5) = −1,500 ÷ 125 = **−12**.
Check: −12.5 × (−12) = 150, and 150 ÷ 0.5 = 300.
#watch Watch out
In a ÷ b × c, only b is turned around. Do not multiply b and c first.
#check Check yourself
Count the minus signs once more. Then estimate the size: 30 × 5 ÷ 20 is 7.5, so 7.6 can be right.
#sum Remember
- Count the negative numbers to find the sign.
- × and ÷: from left to right.
- To find a number in the middle, undo the last step first.`,
  quo: `
# What is divided by what?
A quotient can tell you two things:
- The change for **one part**: whole change ÷ number of parts.
- **How many times** a change fits: whole change ÷ change of one step.
#example Example 1: Equal parts
An account changes by −$950 in 19 equal steps. −950 ÷ 19 = −50, so each step is **−$50**. A negative change in equal parts stays negative.
#example Example 2: How many steps?
One step is −$50, and the whole change is −$950. −950 ÷ (−50) = **19** steps. Both numbers are negative, but the quotient is positive. That makes sense: it counts steps.
#example Example 3: The change in one hour
{In 1/4 hour, a machine digs 3/5 meter deeper. Its height changes by −3/5 meter. In one hour the change is −3/5 ÷ 1/4 = −3/5 × 4 = −12/5 meters. That is **−2 2/5** meters|In 1/4 hour, a machine digs 3/5 yard deeper. Its height changes by −3/5 yard. In one hour the change is −3/5 ÷ 1/4 = −3/5 × 4 = −12/5 yards. That is **−2 2/5** yards}.
#example Example 4: A story for a quotient
−600 ÷ 12 can mean: a loss of $600 is shared equally by 12 partners. Each one loses $50. The first number is what is shared, and the second number tells how many share it.
#example Example 5: What does the result mean?
{A robot starts at 0 and goes 3.5 meters deeper every minute. Now it is at −105 meters. −105 ÷ (−3.5) = 30. The 30 counts minutes, because we asked how many times −3.5 fits into −105|A robot starts at 0 and goes 12.5 feet deeper every minute. Now it is at −375 feet. −375 ÷ (−12.5) = 30. The 30 counts minutes, because we asked how many times −12.5 fits into −375}.
#example Example 6: It does not start at 0
{In 5 minutes, the height of a submarine changes by −35 meters. Now it is at −40 meters, and it goes on in the same way. After how many minutes will it be at −180 meters?
1. In one minute: −35 ÷ 5 = −7 meters.
2. The change still to come: −180 − (−40) = −140 meters.
3. −140 ÷ (−7) = **20** minutes|In 5 minutes, the height of a submarine changes by −125 feet. Now it is at −150 feet, and it goes on in the same way. After how many minutes will it be at −650 feet?
1. In one minute: −125 ÷ 5 = −25 feet.
2. The change still to come: −650 − (−150) = −500 feet.
3. −500 ÷ (−25) = **20** minutes}.
#watch Watch out
Do not turn the numbers around. What is shared or changed stands first.
#check Check yourself
Multiply back: number of parts × change of one part must be the whole change.
#sum Remember
- Negative change ÷ number of parts: a negative change for each part.
- Negative change ÷ negative change of one step: a positive count.
- First find the change for one minute, one hour or one part.`,
  msw: `
# One step after the other
Long stories become easy when you plan the steps. Read to the end first. What is the question? What must you know before you can answer it?
#example Example 1: Equal amounts, then what is left
{4 bags of 20 1/2 kilograms are taken from 100.4 kilograms of sand. First 4 × 20.5 = 82. Then 100.4 − 82 = **18.4** kilograms are left|4 bags of 30 1/2 pounds are taken from 150.4 pounds of sand. First 4 × 30.5 = 122. Then 150.4 − 122 = **28.4** pounds are left}.
#example Example 2: Own price and shared price
7 people each buy a ticket for $20.25 and share a taxi for $42 equally. One share of the taxi is 42 ÷ 7 = 6. One person pays 20.25 + 6 = 26.25, so **$26.25**.
#example Example 3: Two kinds of days
{Somebody walks 5.5 kilometers on each of 5 days and 7 1/4 kilometers on each of 2 days. 5 × 5.5 = 27.5, and 2 × 7.25 = 14.5. Together that is 27.5 + 14.5 = **42** kilometers|Somebody walks 5.5 miles on each of 5 days and 7 1/4 miles on each of 2 days. 5 × 5.5 = 27.5, and 2 × 7.25 = 14.5. Together that is 27.5 + 14.5 = **42** miles}.
#example Example 4: The other part
Somebody earns $600 and saves 2/5 of it. How much is not saved? Find the other part first: 1 − 2/5 = 3/5. Then 600 ÷ 5 × 3 = **$360**.
#example Example 5: Fill the rest
{A tank for 900 liters is 1/3 full. 2/3 are missing, and that is 600 liters. A pump adds 12.5 liters every minute. 600 ÷ 12.5 = **48** minutes|A tank for 900 gallons is 1/3 full. 2/3 are missing, and that is 600 gallons. A pump adds 12.5 gallons every minute. 600 ÷ 12.5 = **48** minutes}.
#example Example 6: In and out
{A barrel for 200 liters is 1/4 full. Somebody pours in 8 buckets of 10.5 liters each and then takes out 7 1/4 liters. How many liters still fit in?
1. At the start: 200 ÷ 4 = 50 liters.
2. The buckets: 8 × 10.5 = 84 liters. Now there are 50 + 84 = 134 liters.
3. After taking out: 134 − 7.25 = 126.75 liters.
4. Still free: 200 − 126.75 = **73.25** liters|A barrel for 100 gallons is 1/4 full. Somebody pours in 8 buckets of 4.5 gallons each and then takes out 7 1/4 gallons. How many gallons still fit in?
1. At the start: 100 ÷ 4 = 25 gallons.
2. The buckets: 8 × 4.5 = 36 gallons. Now there are 25 + 36 = 61 gallons.
3. After taking out: 61 − 7.25 = 53.75 gallons.
4. Still free: 100 − 53.75 = **46.25** gallons}.
#watch Watch out
Do not stop after the first step. Read the question once more before you answer.
#check Check yourself
Can the answer be true? More than the barrel holds can never fit in.
#sum Remember
- Equal amounts: multiply. Equal shares: divide. Used up: subtract.
- Write fractions and decimals in the same way.
- After every step, say what the number means.`,
  asw: `
# Add, subtract or go backward?
- Taking out, being less, what is left: **subtract**.
- Putting in, being more, altogether: **add**.
- You know the end and look for the start: **go backward**, and undo each step.
#example Example 1: What is left?
{A bag with flour weighs 20 3/4 kilograms. The empty bag weighs 0.3 kilograms. 20.75 − 0.3 = **20.45** kilograms of flour|A bag with flour weighs 50 3/4 pounds. The empty bag weighs 0.4 pounds. 50.75 − 0.4 = **50.35** pounds of flour}.
#example Example 2: Go backward
{A young tree grows 30 1/2 centimeters in a year. Now it is 190.8 centimeters high|A young tree grows 12 1/2 inches in a year. Now it is 75.8 inches high}. Before, it was lower, so subtract:
{190.8 − 30.5 = **160.3** centimeters|75.8 − 12.5 = **63.3** inches}.
#example Example 3: Compare
{Three boats: the first is 15.3 meters long. The second is 2 1/2 meters shorter: 15.3 − 2.5 = 12.8. The third is 0.9 meters longer than the second: 12.8 + 0.9 = **13.7** meters|Three boats: the first is 45.3 feet long. The second is 7 1/2 feet shorter: 45.3 − 7.5 = 37.8. The third is 1.9 feet longer than the second: 37.8 + 1.9 = **39.7** feet}.
#example Example 4: The third side
{The perimeter of a triangle is 50.5 meters. Two sides are 15 1/4 and 18.5 meters long|The perimeter of a triangle is 50.5 feet. Two sides are 15 1/4 and 18.5 feet long}. Together they are 15.25 + 18.5 = 33.75. The third side is 50.5 − 33.75 = **16.75** {meters|feet}.
#example Example 5: Undo two steps
{First 7 1/2 liters run out of a tank, then 12.3 liters are added. At the end there are 60 liters. Go backward: 60 − 12.3 = 47.7, and 47.7 + 7.5 = **55.2** liters|First 7 1/2 gallons run out of a tank, then 12.3 gallons are added. At the end there are 60 gallons. Go backward: 60 − 12.3 = 47.7, and 47.7 + 7.5 = **55.2** gallons}.
#example Example 6: Three parts of a whole
{Three ropes are 40.5 meters long together. The first is 15 3/4 meters long. The second is 2.6 meters shorter than the first. How long is the third?
1. The second: 15.75 − 2.6 = 13.15 meters.
2. The first two together: 15.75 + 13.15 = 28.9 meters.
3. The third: 40.5 − 28.9 = **11.6** meters|Three ropes are 40.5 yards long together. The first is 15 3/4 yards long. The second is 2.6 yards shorter than the first. How long is the third?
1. The second: 15.75 − 2.6 = 13.15 yards.
2. The first two together: 15.75 + 13.15 = 28.9 yards.
3. The third: 40.5 − 28.9 = **11.6** yards}.
#watch Watch out
When you go backward, the last step comes first, and every step turns into its opposite.
#check Check yourself
Play the story forward with your answer. Do you reach the number at the end?
#sum Remember
- Decide first: add, subtract or go backward.
- Write fractions as decimals, and put point under point.
- A part = the whole − the other parts.`,
  mdw: `
# Multiply or divide?
- You know the amount for **one** and want it for several, or for a part: multiply.
- You know it for several, or for a part, and want it for **one**: divide.
- How many pieces fit? That is a division, too.
#example Example 1: A part of one
{One kilogram of tea costs $30.50. 2/5 kilogram costs 30.50 × 0.4 = 12.20, so **$12.20**|One pound of tea costs $30.50. 2/5 pound costs 30.50 × 0.4 = 12.20, so **$12.20**}. That is less than the price for one, and so it must be.
#example Example 2: How many pieces?
{A cable of 30 meters is cut into pieces of 5/6 meter. 30 ÷ 5/6 = 30 × 6/5 = **36** pieces|A cable of 30 yards is cut into pieces of 5/6 yard. 30 ÷ 5/6 = 30 × 6/5 = **36** pieces}.
#example Example 3: Area
{A hall is 20 1/2 meters long and 10.4 meters wide. Its area is 20.5 × 10.4 = **213.2** square meters|A hall is 60 1/2 feet long and 30.4 feet wide. Its area is 60.5 × 30.4 = **1,839.2** square feet}.
#example Example 4: From a part to one
{A train goes 90 kilometers in 3/5 hour. In one hour it goes 90 ÷ 3/5 = 90 × 5/3 = **150** kilometers|A train goes 60 miles in 3/5 hour. In one hour it goes 60 ÷ 3/5 = 60 × 5/3 = **100** miles}.
#example Example 5: First one, then several
{2 1/2 liters of paint cover 21 square meters. One liter covers 21 ÷ 2.5 = 8.4. So 20 liters cover 20 × 8.4 = **168** square meters|2 1/2 gallons of paint cover 900 square feet. One gallon covers 900 ÷ 2.5 = 360. So 20 gallons cover 20 × 360 = **7,200** square feet}.
#example Example 6: How long does it take?
{A bus goes 30 kilometers in 3/4 hour. How many hours does it need for 140 kilometers at the same speed?
1. In one hour: 30 ÷ 3/4 = 30 × 4/3 = 40 kilometers.
2. How many times does 40 fit into 140? 140 ÷ 40 = 3.5. So the bus needs **3 1/2** hours|A bus goes 18 miles in 3/4 hour. How many hours does it need for 84 miles at the same speed?
1. In one hour: 18 ÷ 3/4 = 18 × 4/3 = 24 miles.
2. How many times does 24 fit into 84? 84 ÷ 24 = 3.5. So the bus needs **3 1/2** hours}.
#watch Watch out
"Divide" does not always make a number less. If you divide by a number between 0 and 1, the result is greater.
#check Check yourself
Should the answer be more or less than the number you know? Decide it before you calculate.
#sum Remember
- From one to many: multiply. From many to one: divide.
- If the question needs two steps, find the amount for one first.
- Write fractions as decimals if it is easier.`,
}, {
  inl: { "Example 1: The size of one space": nl(-1000, 1250, 250, 4, [[0, ""], [1000, "A"], [-750, "B"]]) },
  adl: { "Example 1: Two arrows": nl(-500, 600, 100, 5, [], [[0, 400], [400, -300]]) },
  sul: { "Example 2: Subtract a negative number": nl(-100, 800, 100, 4, [], [[0, 300], [300, 700]]) },
  mun: { "Example 1: Jumps to the left": nl(-2000, 500, 500, 1, [], [[0, -500], [-500, -1000], [-1000, -1500]]) },
});
