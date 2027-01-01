// Grade 8 Topic 2: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";
import { lat, pg, q4, seg, tab } from "./pics";

const row = (x: number, n: number) => [...Array<string>(x).fill("x"), ...Array<string>(n).fill("1")];

export const INTRO2 = intros({
  slt: `
# Many terms, one unknown number
Some equations have the same letter in more than one term. Terms with the same letter are **like terms**. Put them together first: then only one term with x is left, and the equation is easy.
#example Example 1: Put the terms with x together
17x − 5x = −204
1. 17x − 5x = 12x, so 12x = −204.
2. Divide both sides by 12: **x = −17**.
#example Example 2: Like terms that stand apart
6x + 25 − 15x = −110
1. 6x and −15x are like terms. The sign in front belongs to the term: 6x − 15x = −9x.
2. Now −9x + 25 = −110. Subtract 25: −9x = −135.
3. Divide by −9: x = 15. A negative number divided by a negative number is positive.
#example Example 3: Fractions in front of x
5/6 x − 4/3 x + 9 = −1
1. Use the same denominator: 5/6 − 8/6 = −3/6, and that is −1/2.
2. −1/2 x + 9 = −1, so −1/2 x = −10.
3. Multiply by −2: x = 20.
#example Example 4: Decimals in front of x
3.4x − 0.9x − 6 = 44. Put the terms together: 2.5x − 6 = 44. Add 6: 2.5x = 50. Divide by 2.5: x = 20.
#example Example 5: Numbers in a row
Three consecutive odd integers add up to 177. Odd integers go up by 2: n, n + 2 and n + 4.
1. Add them: 3n + 6 = 177.
2. 3n = 171, so n = 57. The integers are 57, 59 and 61.
#example Example 6: Shares
Ana has some stickers. Sam has three times as many, and Kai has 5 more than Sam. Together they have 96.
1. Let Ana have x. Then Sam has 3x, and Kai has 3x + 5.
2. x + 3x + 3x + 5 = 96, so 7x + 5 = 96 and x = 13.
3. The question decides what you need: Kai has 3 × 13 + 5 = 44 stickers.
#example Example 7: A sum that nobody tells you
In a triangle, the second angle is three times as large as the first one. The third angle is 10 degrees smaller than the first one. How large are the angles? You know that the angles of every triangle add up to 180 degrees.
1. x + 3x + x − 10 = 180, so 5x − 10 = 180.
2. 5x = 190, so x = 38.
3. The angles have 38, 114 and 28 degrees.
#watch Watch out
25 and 6x are not like terms. 6x + 25 is not 31x, because 25 has no x.
#check Check yourself
Put your number into the first line. For x = 15 in Example 2, the left side is 90 + 25 − 225, and that is −110.
#sum Remember
- A letter alone means 1 of it: x is 1x.
- Combine like terms first, then undo the addition, then divide.
- Read the question again. It may not ask for x.`,
  wxe: `
# What does a solution do?
An equation is a question: for which number are both sides equal? A number that makes both sides equal **satisfies** the equation. You can test any number. You do not need to solve anything for this.
#example Example 1: Test a number
Does x = −3 satisfy 5x + 20 = −2x − 1?
1. Left side: 5 × (−3) + 20 = −15 + 20 = 5.
2. Right side: −2 × (−3) − 1 = 6 − 1 = 5.
3. Both sides are 5, so yes.
#example Example 2: Parentheses first
Does x = 4 satisfy 3(x − 9) = −x − 12? The left side is 3 × (−5) = −15. The right side is −4 − 12 = −16. The sides are different, so no.
#example Example 3: Find the number
You can also solve the equation: 15x − 8 = 11x + 44. Subtract 11x: 4x − 8 = 44. Add 8: 4x = 52. Divide by 4: **x = 13**.
#example Example 4: An equation with x²
Which of the numbers 5, −5 and −9 satisfies x² − 4x = 45? Test them.
- x = 5: 25 − 20 = 5. No.
- x = −5: 25 + 20 = 45. Yes! The square of a negative number is positive, and −4 × (−5) = 20.
- x = −9: 81 + 36 = 117. No.
#example Example 5: The solution is known, a number is missing
x = −4 is the solution of 7x + k = 2x − 30. Which number is k?
1. Put −4 in for x on both sides: −28 + k = −8 − 30.
2. So −28 + k = −38. Add 28: k = −10.
#example Example 6: Two equations help each other
x = 5 satisfies 6x + k = 2x + 31 and also mx + k = −24. Which number is m? You cannot start with the second equation, because two numbers are missing there.
1. First equation: 30 + k = 10 + 31, so 30 + k = 41 and k = 11.
2. Second equation: 5m + 11 = −24. Subtract 11: 5m = −35.
3. Divide by 5: m = −7.
#watch Watch out
Use parentheses for a negative number. For x = −5, x² is (−5)² = 25, not −25.
#check Check yourself
Find the value of each side on its own. Write both numbers down, and only then compare them.
#sum Remember
- Put the number in for every x.
- Both sides equal: it is a solution. Both sides different: it is not.
- If the solution is known, put it in. Then you can find another missing number.`,
  vbs: `
# The letter on both sides
In 3x + 4 = x + 14, there is an x on each side. Think of two rows of tiles with the same value. You may take the same away from both rows, and they still have the same value.
1. Take one x away from both rows: 2x + 4 = 14.
2. Take 4 away from both rows: 2x = 10.
3. Divide by 2: x = 5.
#example Example 1: Take away the smaller number of x
4x − 45 = 19x + 180
1. Subtract 4x on both sides: −45 = 15x + 180.
2. Subtract 180: −225 = 15x.
3. Divide by 15: −15 = x. You may turn it around: **x = −15**.
#example Example 2: A term with a minus sign
−8x + 20 = 5x − 149. To make −8x disappear, add 8x on both sides: 20 = 13x − 149. Add 149: 169 = 13x. So x = 13.
#example Example 3: First tidy up each side
9x + 14 − 2x = 20x − 5x − 90
1. Combine like terms: 7x + 14 = 15x − 90.
2. Subtract 7x: 14 = 8x − 90. Add 90: 104 = 8x.
3. Divide by 8: x = 13.
#example Example 4: The question asks for the value
For which value are 8x − 50 and 3x + 40 equal?
1. 8x − 50 = 3x + 40, so 5x = 90 and x = 18.
2. Put 18 in: 144 − 50 = 94. The other one: 54 + 40 = 94. Both have the value **94**.
#example Example 5: An equation hides in a shape
In a rectangle, two opposite sides are 6x − 11 and 2x + 21 units long. Another side is x + 5 units long. What is the perimeter?
1. Opposite sides of a rectangle are equal: 6x − 11 = 2x + 21.
2. 4x = 32, so x = 8.
3. The sides are 48 − 11 = 37 and 8 + 5 = 13 units long.
4. The perimeter is 2 × (37 + 13) = 100 units.
#watch Watch out
Do the same on both sides. To undo − 45, add 45. To undo + 180, subtract 180.
#check Check yourself
Put your number into both sides of the first line. They must have the same value.
#sum Remember
- Combine like terms on each side.
- Bring the terms with x to one side, and the numbers to the other side.
- Divide at the end.`,
  vbf: `
# Make the fractions disappear
Equations with fractions look hard, but there is a trick. Multiply **every term** on both sides by a number that all denominators divide. Then only whole numbers are left.
#example Example 1: One denominator
3/4 x + 11 = 1/4 x + 30
1. Multiply every term by 4: 3x + 44 = x + 120.
2. Subtract x: 2x + 44 = 120. Subtract 44: 2x = 76.
3. Divide by 2: **x = 38**.
#example Example 2: Two denominators
2/3 x − 5 = 1/4 x + 20. The least common multiple of 3 and 4 is 12.
1. 12 × 2/3 = 8 and 12 × 1/4 = 3. Multiply the numbers, too: 8x − 60 = 3x + 240.
2. Subtract 3x: 5x − 60 = 240. Add 60: 5x = 300.
3. x = 60.
#example Example 3: Keep the fractions
Sometimes it is fast to keep them: 5/6 x + 9 = 1/3 x − 6. Subtract 1/3 x, and that is 2/6 x. So 3/6 x + 9 = −6, and 1/2 x = −15. Multiply by 2: x = −30.
#example Example 4: The best number to multiply by
The denominators are 6, 8 and 12. Which is the smallest number that clears them all? The multiples of 12 are 12, 24, 36… 12 is not a multiple of 8, but 24 is. Use 24.
#example Example 5: The solution is a fraction
3/5 x + 1/2 = 1/10 x + 9/4. Multiply by 20: 12x + 10 = 2x + 45. So 10x = 35, and x = 35/10 = 7/2.
#example Example 6: A puzzle about a number
You add 8 to 1/2 of a number. The result is 4 less than 4/5 of the number. What is 5/8 of the number?
1. Write it down: 1/2 x + 8 = 4/5 x − 4.
2. Add 4 and subtract 1/2 x: 12 = 3/10 x.
3. Divide by 3/10: x = 12 × 10/3 = 40.
4. Now answer the question: 5/8 of 40 is 25.
#watch Watch out
Multiply the numbers without x, too. In Example 1, 11 becomes 44. That is the most common mistake.
#check Check yourself
Put 40 into Example 6: 20 + 8 = 28 and 32 − 4 = 28. Both are equal.
#sum Remember
- Find a common multiple of all denominators.
- Multiply every term on both sides by it.
- Then solve the equation with whole numbers.`,
  vbw: `
# When are two amounts equal?
Two tanks, two plans, two savings jars: each one has an amount at the start and a change. Write one expression for each of them: start plus change times the time. Then set them equal.
#example Example 1: Both amounts grow
{Tank A holds 40 liters, and 18 liters flow in every minute. Tank B holds 310 liters, and 3 liters flow in every minute. When do they hold the same?
1. 40 + 18t = 310 + 3t.
2. Subtract 3t: 40 + 15t = 310. Subtract 40: 15t = 270.
3. t = 18, so after 18 minutes.|Tank A holds 25 gallons, and 9 gallons flow in every minute. Tank B holds 145 gallons, and 1 gallon flows in every minute. When do they hold the same?
1. 25 + 9t = 145 + t.
2. Subtract t: 25 + 8t = 145. Subtract 25: 8t = 120.
3. t = 15, so after 15 minutes.}
#example Example 2: One falls, one grows
Ana has $350 and spends $15 a week. Sam has $50 and saves $10 a week.
1. Spending gets a minus sign: 350 − 15w = 50 + 10w.
2. Add 15w: 350 = 50 + 25w. So 300 = 25w, and w = 12 weeks.
#example Example 3: The question asks for the amount
Gym A costs $60 to join and $22 a month. Gym B costs $150 to join and $7 a month. What do both cost when they are equal?
1. 60 + 22m = 150 + 7m, so 15m = 90 and m = 6.
2. Put 6 in: 60 + 132 = 192. Both cost **$192**.
#example Example 4: Ages
Sam is 5 times as old as Lea. In 18 years, Sam will be twice as old as Lea. Both get older!
1. Lea is a years old and Sam 5a. In 18 years: a + 18 and 5a + 18.
2. Sam's age is twice Lea's: 5a + 18 = 2(a + 18) = 2a + 36.
3. 3a = 18, so Lea is 6 and Sam is 30.
#example Example 5: Twice as much
{Tank A holds 500 liters, and 10 liters flow out every minute. Tank B holds 320 liters, and 14 liters flow in every minute. When does tank B hold twice as much as tank A?
1. Tank A: 500 − 10t. Tank B: 320 + 14t.
2. Tank B is twice tank A: 320 + 14t = 2(500 − 10t).
3. Multiply out: 320 + 14t = 1,000 − 20t. Add 20t: 34t = 680.
4. t = 20. Check: tank A holds 300 liters, and tank B holds 600 liters.|Tank A holds 150 gallons, and 3 gallons flow out every minute. Tank B holds 100 gallons, and 4 gallons flow in every minute. When does tank B hold twice as much as tank A?
1. Tank A: 150 − 3t. Tank B: 100 + 4t.
2. Tank B is twice tank A: 100 + 4t = 2(150 − 3t).
3. Multiply out: 100 + 4t = 300 − 6t. Add 6t: 10t = 200.
4. t = 20. Check: tank A holds 90 gallons, and tank B holds 180 gallons.}
#watch Watch out
“Twice as much as A” means: multiply A by 2 to get B. Multiply the whole amount, the start and the change.
#check Check yourself
Find both amounts for your time. Do they fit the story?
#sum Remember
- Start plus change times the time. An amount that falls has a minus sign.
- Set the two expressions equal.
- Read the question again: the time or the amount?`,
  eds: `
# Open the parentheses
6(x − 4) means 6 times the whole expression x − 4. So the 6 multiplies **every term** inside: 6x − 24. After this step, you can solve the equation as usual.
#example Example 1: Parentheses on one side
6(x − 4) = 2x + 44
1. Multiply out: 6x − 24 = 2x + 44.
2. Subtract 2x: 4x − 24 = 44. Add 24: 4x = 68.
3. Divide by 4: **x = 17**.
#example Example 2: Parentheses on both sides
5(x + 6) = 3(x − 2)
1. Multiply out both sides: 5x + 30 = 3x − 6.
2. Subtract 3x: 2x + 30 = −6. Subtract 30: 2x = −36.
3. x = −18.
#example Example 3: A negative number in front
−4(x − 7) = 2x − 50. Be careful with the signs: −4 × x = −4x and −4 × (−7) = 28.
1. −4x + 28 = 2x − 50.
2. Add 4x: 28 = 6x − 50. Add 50: 78 = 6x.
3. x = 13.
#example Example 4: A number before the parentheses
30 − 2(x − 5) = 3x − 35. Here −2 multiplies the parentheses. Do not subtract 2 from 30 first!
1. 30 − 2x + 10 = 3x − 35, so 40 − 2x = 3x − 35.
2. Add 2x and 35: 75 = 5x, so x = 15.
#example Example 5: Find the mistake
Line 1: −3(x − 8) = x − 20
Line 2: −3x − 24 = x − 20
What is wrong? −3 × (−8) is 24, not −24. Line 2 must be −3x + 24 = x − 20. Then 44 = 4x, and x = 11.
#example Example 6: Two shapes
Each side of a square is x + 5 units long. Each side of a triangle is 2x − 10 units long. Both shapes have the same perimeter. How many units is it?
1. A square has 4 equal sides, and this triangle has 3: 4(x + 5) = 3(2x − 10).
2. Multiply out: 4x + 20 = 6x − 30. So 50 = 2x, and x = 25.
3. A side of the square is 30 units long. The perimeter is 4 × 30 = 120 units.
#watch Watch out
6(x − 4) is not 6x − 4. The second term must be multiplied, too.
#check Check yourself
In Example 6, the triangle must give the same: its sides are 50 − 10 = 40 units long, and 3 × 40 = 120.
#sum Remember
- Multiply every term inside by the number in front.
- Negative times negative is positive.
- Then combine like terms and solve.`,
  mse: `
# Four steps for every long equation
Long equations need a good order. These four steps always work:
1. Multiply out the parentheses.
2. Combine like terms on each side.
3. Bring the terms with x to one side and the numbers to the other side.
4. Divide by the number in front of x.
#example Example 1: Parentheses and one more term
4(x − 3) + 2x = 90. Multiply out: 4x − 12 + 2x = 90. Combine: 6x − 12 = 90. Add 12: 6x = 102. Divide by 6: **x = 17**.
#example Example 2: Terms with x on both sides
7(x + 2) − 12x = −8x + 53
1. 7x + 14 − 12x = −8x + 53.
2. 7x − 12x = −5x, so −5x + 14 = −8x + 53.
3. Add 8x: 3x + 14 = 53. Subtract 14: 3x = 39.
4. x = 13.
#example Example 3: Decimals
1.5(x − 4) = 0.3x + 12. Multiply out: 1.5x − 6 = 0.3x + 12. Subtract 0.3x: 1.2x − 6 = 12. Add 6: 1.2x = 18. Divide by 1.2: x = 15.
#example Example 4: Two parentheses
5(2x + 3) − 3(x − 6) = 2x − 42
1. 10x + 15 − 3x + 18 = 2x − 42. Look at the last number: −3 × (−6) = 18.
2. 7x + 33 = 2x − 42.
3. 5x = −75.
4. x = −15.
#example Example 5: The value of another expression
What is 3x − 20 for the x of Example 4? Put −15 in: 3 × (−15) − 20 = −45 − 20 = **−65**.
#example Example 6: The same solution
2(x + 5) − 6x = −34 and 4(x + k) − x = 1 have the same solution. Which number is k?
1. Solve the equation with one letter first: −4x + 10 = −34, so −4x = −44 and x = 11.
2. Simplify the other one: 4x + 4k − x = 1, so 3x + 4k = 1.
3. Put 11 in: 33 + 4k = 1. So 4k = −32 and k = −8.
#watch Watch out
A term keeps the sign in front of it. 7x − 12x is −5x, not 5x and not −19x.
#check Check yourself
Put your number into the first line, where the parentheses still stand. Then you also find mistakes of step 1.
#sum Remember
- Multiply out, combine, separate, divide.
- One step in each line keeps your work clear.
- With two letters, start with the equation that has only one.`,
  msf: `
# A fraction in front of the parentheses
1/3(x + 12) is one third of x + 12. You have two good ways: multiply each term by the fraction, or clear the fraction first.
#example Example 1: Multiply each term
1/3(x + 12) = 2x − 21
1. 1/3 of x is 1/3 x, and 1/3 of 12 is 4: 1/3 x + 4 = 2x − 21.
2. Multiply every term by 3: x + 12 = 6x − 63.
3. Add 63 and subtract x: 75 = 5x, so **x = 15**.
#example Example 2: Clear the fractions first
1/4(x + 7) = 1/6(x − 3). Multiply both sides by 12. The parentheses stay as they are!
1. 12 × 1/4 = 3 and 12 × 1/6 = 2: 3(x + 7) = 2(x − 3).
2. Multiply out: 3x + 21 = 2x − 6.
3. Subtract 2x and 21: x = −27.
#example Example 3: One more term with x
2/5(x − 30) − x = 6
1. Multiply out: 2/5 x − 12 − x = 6.
2. x is 5/5 x, so 2/5 x − 5/5 x = −3/5 x: −3/5 x − 12 = 6.
3. Add 12: −3/5 x = 18. Multiply by 5 and divide by −3: x = −30.
#example Example 4: Two fractions, two parentheses
3/4(x + 8) − 1/2(x − 8) = 16
1. 3/4 x + 6 − 1/2 x + 4 = 16. The sign changes: −1/2 × (−8) = 4.
2. 1/4 x + 10 = 16, so 1/4 x = 6.
3. Multiply by 4: x = 24.
#example Example 5: From words to an equation
For which number x is 1/2(x − 6) exactly 5 less than 2/3(x − 9)?
1. The first one is less. Add 5 to it, and both are equal: 1/2(x − 6) + 5 = 2/3(x − 9).
2. Multiply out: 1/2 x − 3 + 5 = 2/3 x − 6, so 1/2 x + 2 = 2/3 x − 6.
3. Add 6 and subtract 1/2 x: 8 = 1/6 x. Multiply by 6: x = 48.
#watch Watch out
To clear fractions, multiply the factor **or** the parentheses, not both. 12 × 1/4(x + 7) is 3(x + 7).
#check Check yourself
For x = 48 in Example 5, 1/2 × 42 = 21 and 2/3 × 39 = 26. And 21 is 5 less than 26.
#sum Remember
- The fraction multiplies every term inside.
- Multiply every term on both sides to clear fractions.
- “5 less than” means: add 5 to the smaller one.`,
  emx: `
# Look first, then start
Now all kinds of equations are mixed. Before you calculate, look: Are there like terms? Parentheses? Fractions? Decimals? Then choose the shortest way.
#example Example 1: The number stands on the left
65 = 3x − 8x − 10. Combine: 65 = −5x − 10. Add 10: 75 = −5x. Divide by −5: x = −15. It does not matter on which side x stands.
#example Example 2: Decimals
0.42x − 9 = 0.27x + 12
1. Subtract 0.27x: 0.15x − 9 = 12. Add 9: 0.15x = 21.
2. Divide by 0.15: **x = 140**. Dividing by a number less than 1 gives a greater number.
#example Example 3: Divide first
6(x − 4) = 90. You can multiply out. But it is faster to divide both sides by 6: x − 4 = 15, so x = 19.
#example Example 4: A fraction and parentheses
3/4(x − 8) = 1/2 x + 5
1. Multiply out: 3/4 x − 6 = 1/2 x + 5.
2. Multiply by 4: 3x − 24 = 2x + 20.
3. Subtract 2x and add 24: x = 44.
#example Example 5: Compare solutions
Which equation has the greater solution: 5x + 7 = 2x − 32 or 3(x − 1) = 2x + 11?
- The first one: 3x = −39, so x = −13.
- The second one: 3x − 3 = 2x + 11, so x = 14. This is the greater solution.
Do not guess from the numbers in the equations. Solve both.
#example Example 6: Two letters, two equations
Number a is the solution of 0.3a + 5 = 0.1a − 9. Number b is the solution of 1/2(b + 10) = 3/4 b − 1. What is a − b?
1. 0.2a + 5 = −9, so 0.2a = −14 and a = −70.
2. 1/2 b + 5 = 3/4 b − 1. So 6 = 1/4 b, and b = 24.
3. a − b = −70 − 24 = −94.
#watch Watch out
0.2a = −14 does not mean a = −7. Divide by 0.2: −14 ÷ 0.2 = −70.
#check Check yourself
Put the number in: 0.3 × (−70) + 5 = −16 and 0.1 × (−70) − 9 = −16. Right!
#sum Remember
- Like terms: combine. Parentheses: multiply out or divide. Fractions and decimals: multiply every term.
- The order stays the same: simplify, separate, divide.
- When you need two solutions, find each one alone.`,
  mcs: `
# Every line comes from the line before
A complete solution shows every step. If one piece is missing, you can find it: look at the line **before** and the line **after** the gap.
#example Example 1: What was done?
Line 1: 3(x − 6) − 10x = 2x − 99
Line 2: 3x − 18 − 10x = 2x − 99
Line 3: −7x − 18 = 2x − 99
Line 4: −18 = 9x − 99
Line 5: 81 = 9x
Line 6: x = 9
- To line 2: the parentheses are multiplied out.
- To line 3: like terms are combined, 3x − 10x = −7x.
- To line 4: 7x is added on both sides.
- To line 5: 99 is added on both sides.
- To line 6: both sides are divided by 9.
#example Example 2: A missing number
Line 1: 4(x + 11) = x − 10
Line 2: 4x + ? = x − 10
The step is multiplying out. 4 × 11 = 44, so the missing number is **44**.
#example Example 3: A missing line
Line 3: 5x − 60 = −2x + 45
Line 4: ?
Line 5: 7x = 105
In line 5, the x is only on the left side, and there are 7x. So 2x was added first: line 4 is 7x − 60 = 45. Then 60 was added: 7x = 105. It fits.
#example Example 4: Test a line
All lines of a right solution have the same solution. Example 1 ends with x = 9. Test line 3: −63 − 18 = −81 and 18 − 99 = −81. Line 3 is right. In this way you can find the line with a mistake.
#example Example 5: Use somebody's mistake
In 6(x + ?) = 2x + 64, one number is missing. Mia multiplies only the x by 6, not the missing number, and gets x = 14. All other steps are right. What is the right solution?
1. Mia solves 6x + ? = 2x + 64. Put 14 in: 84 + ? = 28 + 64 = 92. So the missing number is 8.
2. Now do it right: 6(x + 8) = 2x + 64, so 6x + 48 = 2x + 64.
3. 4x = 16, so x = 4.
#watch Watch out
Do not copy a number from the line above without a check. Ask first which step was done.
#check Check yourself
Put the last line's number into the line that you completed. Both sides must be equal.
#sum Remember
- Name the step: multiply out, combine, add or subtract on both sides, divide.
- Use the line before and the line after.
- All lines have the same solution.`,
  nos: `
# One solution, none, or every number
Most equations have exactly one solution. But sometimes the terms with x cancel. Then look at what is left: is it true or false?
#example Example 1: Exactly one solution
9x + 14 = 4x + 14. Subtract 4x: 5x + 14 = 14. Subtract 14: 5x = 0, so x = 0. There is **one** solution, the number 0. Zero is a number like all others!
#example Example 2: No solution
6(2x − 5) = 12x + 30
1. Multiply out: 12x − 30 = 12x + 30.
2. Subtract 12x: −30 = 30. That is never true.
So no number satisfies the equation.
#example Example 3: Infinitely many solutions
3(4x + 7) − 2x = 10x + 21
1. Multiply out and combine: 12x + 21 − 2x = 10x + 21.
2. Subtract 10x: 21 = 21. That is always true.
So every number is a solution. Test it with x = 1 and x = 100.
#example Example 4: See it without solving
Simplify both sides and compare them.
- 8x + 3 and 5x + 3: different numbers of x, so exactly one solution.
- 8x + 3 and 8x + 17: the same number of x, but other numbers: no solution.
- 8x + 3 and 3 + 8x: both sides are the same: infinitely many solutions.
#example Example 5: Change one number
5(3x + 4) = 15x + 20 is true for every x. What happens if you change one number?
- 20 becomes 24: 15x + 20 = 15x + 24. No solution.
- 4 becomes 6: 15x + 30 = 15x + 20. No solution.
- 15 becomes 13: 15x + 20 = 13x + 20. The terms with x do not cancel: exactly one solution.
- 3 becomes 2: 10x + 20 = 15x + 20. Exactly one solution.
So ask: does the number of x change, or only the number without x?
#watch Watch out
x = 0 is a solution. 21 = 21 is not “x = 21”. When the letter is gone, no single number is left.
#check Check yourself
Try two numbers, such as 0 and 1. If both satisfy the equation, every number does. An equation like these never has exactly two solutions.
#sum Remember
- x = a number: exactly one solution.
- A false line such as −30 = 30: no solution.
- A true line such as 21 = 21: infinitely many solutions.`,
  cns: `
# Build an equation on purpose
You know when an equation has no solution or infinitely many. Now find the number that makes it so. Write both sides in the form “number times x, plus a number” and compare.
- **No solution:** the same number of x, but different numbers without x.
- **Infinitely many solutions:** both are the same.
#example Example 1: No solution
kx + 9 = 17x − 4. The numbers of x must be equal, so **k = 17**. What is left is 9 = −4, and that is never true.
#example Example 2: Infinitely many solutions
7(3x − 5) = 21x + k. Multiply out the left side: 21x − 35. Both sides are the same for k = −35.
#example Example 3: The unknown number is a factor
k(4x + 3) − 6x = 38x + 33
1. The left side is 4kx + 3k − 6x. So there are 4k − 6 of x.
2. This must be 38: 4k − 6 = 38, so 4k = 44 and k = 11.
3. Now compare the numbers without x: 3 × 11 = 33, and on the right there is 33, too. So every x is a solution. With 30 on the right side, there would be no solution.
#example Example 4: One more term
−5x + 8 + kx = 9x + 1. The left side has −5 + k of x. So −5 + k = 9, and k = 14.
#example Example 5: Two missing numbers
−3x + b = a(x − 12) is true for every x. The numbers of x give a = −3. Then multiply out: −3(x − 12) = −3x + 36. So b = 36.
#example Example 6: Two missing numbers and a sum
a(6x − 5) + 4x = 70x + b is true for every x. What is a + b?
1. Count the x: 6a + 4 = 70, so 6a = 66 and a = 11.
2. The number without x: b = 11 × (−5) = −55.
3. a + b = 11 − 55 = **−44**.
#watch Watch out
First the numbers of x, then the numbers without x. In Example 6, a is not 70: the 4x on the left counts, too.
#check Check yourself
Write the equation with your numbers and simplify both sides. Do you see what you wanted?
#sum Remember
- Multiply out and combine like terms first.
- Equal numbers of x: the terms with x cancel.
- The numbers without x decide: none or infinitely many.`,
  cpr: `
# Different forms, one question
Which one is faster? Which one is cheaper? Two proportional relationships can come as a table, a graph, an equation or a sentence. To compare them, find the **unit rate** of each: the amount of y for 1 of x.
#example Example 1: A table and an equation
Table A has the column x = 3, y = 39. Relationship B is y = 12x.
1. In the table: 39 ÷ 3 = 13. Another column gives the same: 65 ÷ 5 = 13.
2. In the equation, the unit rate stands in front of x: 12.
3. A is greater, by 1.
#example Example 2: A graph
The line goes through (4, 60). Read the numbers at the axes: 60 ÷ 4 = 15. So its unit rate is 15.
#example Example 3: Two speeds
{Ana cycles 57 kilometers in 3 hours. Sam's distance is d = 17h. Ana: 57 ÷ 3 = 19. Ana is faster, by 2 kilometers an hour.|Ana cycles 39 miles in 3 hours. Sam's distance is d = 11h. Ana: 39 ÷ 3 = 13. Ana is faster, by 2 miles an hour.}
#example Example 4: The difference grows
For x = 30, how far apart are the relationships of Example 1? For 1 of x, the difference is 1. For 30 of x, it is 30. You can also find both values: 390 and 360.
#example Example 5: Two pumps
{Pump A moves 252 liters in 9 minutes. Pump B moves y liters in x minutes, with y = 25x. Pump A moves 252 ÷ 9 = 28 a minute. That is 3 more each minute, and in 40 minutes 120 liters more.|Pump A moves 108 gallons in 9 minutes. Pump B moves y gallons in x minutes, with y = 10x. Pump A moves 108 ÷ 9 = 12 a minute. That is 2 more each minute, and in 40 minutes 80 gallons more.}
#example Example 6: Who arrives first, and by how much?
{Ana cycles 54 kilometers in 3 hours. Sam's distance is d = 15h. Both ride 45 kilometers. How many minutes earlier does Ana arrive?
1. Ana rides 54 ÷ 3 = 18 kilometers an hour. Time is distance divided by speed: 45/18 of an hour. That is 2 1/2 hours, or 150 minutes.
2. Sam needs 45/15 of an hour. That is 3 hours, or 180 minutes.
3. Ana arrives **30** minutes earlier.|Ana cycles 30 miles in 2 hours. Sam's distance is d = 10h. Both ride 25 miles. How many minutes earlier does Ana arrive?
1. Ana rides 30 ÷ 2 = 15 miles an hour. Time is distance divided by speed: 25/15 of an hour. That is 1 2/3 hours, or 100 minutes.
2. Sam needs 25/10 of an hour. That is 2 1/2 hours, or 150 minutes.
3. Ana arrives **50** minutes earlier.}
#watch Watch out
Do not compare 39 with 12. The 39 belongs to x = 3, not to x = 1. Compare only unit rates.
#check Check yourself
Multiply the unit rate by x. Do you get the y of the table or of the sentence?
#sum Remember
- Table, graph or sentence: divide y by x.
- Equation y = mx: the unit rate is m.
- An hour has 60 minutes, not 100.`,
  uni: `
# The amount for one
A unit rate is the amount for **one**: one hour, one piece, one person. If you know it, you can find the amount for any number.
#example Example 1: From minutes to an hour
A bakery bakes 414 rolls in 9 minutes. In one minute: 414 ÷ 9 = 46. An hour has 60 minutes: 46 × 60 = **2,760** rolls an hour.
#example Example 2: Fractions
{Sam walks 21/4 kilometers in 3/4 of an hour. Divide: 21/4 ÷ 3/4 = 21/4 × 4/3 = 7. That is 7 kilometers per hour, a fast walk.|Sam walks 28/9 miles in 7/9 of an hour. Divide: 28/9 ÷ 7/9 = 28/9 × 9/7 = 4. That is 4 miles per hour, a fast walk.}
#example Example 3: The time for one piece
A printer prints 90 pages in 12 minutes. How many seconds does one page take? 12 minutes are 720 seconds, and 720 ÷ 90 = 8 seconds. Here the time is divided by the number of pages.
#example Example 4: Which pack is cheaper?
6 buns cost $4.50, and 10 buns cost $7.20. One bun costs $4.50 ÷ 6 = $0.75 or $7.20 ÷ 10 = $0.72. The pack of 10 has the lower unit price.
#example Example 5: Change the units of a speed
{A train goes 25 meters per second. In one hour there are 3,600 seconds: 25 × 3,600 = 90,000 meters. That is 90 kilometers per hour.|A car goes 44 feet per second. In one hour there are 3,600 seconds: 44 × 3,600 = 158,400 feet. One mile is 5,280 feet, and 158,400 ÷ 5,280 = 30. That is 30 miles per hour.}
#example Example 6: Two machines together
One machine makes 95 bottles in 5 minutes, another one 168 in 8 minutes. Each minute they make 19 and 21, together 40. In 13 minutes that is 40 × 13 = 520 bottles.
#example Example 7: A short time and a long time
{Mia cycles 90 meters in 18 seconds. How many kilometers does Mia ride in 25 minutes at this speed?
1. In one second: 90 ÷ 18 = 5 meters.
2. 25 minutes are 25 × 60 = 1,500 seconds.
3. 5 × 1,500 = 7,500 meters, and that is 7.5 kilometers.|Mia cycles 220 feet in 15 seconds. How many miles does Mia ride in 24 minutes at this speed?
1. 24 minutes are 24 × 60 = 1,440 seconds. That is 96 times 15 seconds.
2. 96 × 220 = 21,120 feet.
3. 21,120 ÷ 5,280 = 4 miles.}
#watch Watch out
One minute has 60 seconds, not 100. Change the units first, then divide.
#check Check yourself
Ask if the size makes sense. In an hour, a machine makes more than in a minute. {A kilometer is longer than a meter|A mile is longer than a foot}, so the number gets smaller.
#sum Remember
- “Per” means: divide to get the amount for one.
- Which number comes first? “Rolls per minute” is rolls divided by minutes.
- Use the same units for all numbers before you calculate.`,
  cop: `
# The number that never changes
If y is proportional to x, the quotient y ÷ x is always the same. This number is the **constant of proportionality**, k. So y = kx. You can read k from a table, a graph or two points.
#example Example 1: From a table
One column has x = 6 and y = 45. Divide y by x: k = 45 ÷ 6 = 15/2. Every column gives the same number. For x = 10, y = 75, and 75/10 is 15/2, too.
#example Example 2: A negative constant
For x = 4, y = −52. So k = −52 ÷ 4 = −13. When one of the numbers is negative, k is negative. When both are negative, k is positive: −91 ÷ (−26) = 7/2.
#example Example 3: From a graph
Choose a point of the line whose numbers you can read well, here (3, −2). Then k = −2 ÷ 3 = −2/3. The line goes down, so k must be negative.
#example Example 4: Find another value
y is proportional to x, and y = 27 for x = 12. What is y for x = −40?
1. k = 27/12 = 9/4.
2. y = 9/4 × (−40) = **−90**.
#example Example 5: Compare two constants
One line goes through (4, 44), another one through (7, 56). The constants are 11 and 8. The first one is greater by 3. Do not compare 44 with 56: they belong to different x.
#example Example 6: Only the changes are known
y is proportional to x. Each time x grows by 10, y falls by 35. What is y for x = −12?
1. A proportional line goes through (0, 0). When x goes from 0 to 10, y goes from 0 to −35. So k = −35 ÷ 10 = −7/2.
2. y = −7/2 × (−12) = 42.
#watch Watch out
Always divide y by x, not x by y. And do not add: if x grows by 1, y does not grow by 1, but by k.
#check Check yourself
Multiply x by your k. Do you get y in every column?
#sum Remember
- k = y ÷ x for every point, but not for (0, 0).
- Different signs: k is negative.
- To find a new y, multiply x by k.`,
  igp: `
# Every point tells a story
On the graph of a proportional relationship, each point stands for two amounts that belong together. Read the first number across and the second one up. The names at the axes tell what they mean.
#example Example 1: What does a point mean?
The graph shows pages and minutes. The point (3, 42) means: 42 pages in 3 minutes. It does not mean 42 pages in 1 minute.
#example Example 2: Two special points
- (0, 0): in 0 minutes, there are 0 pages.
- (1, 14): in 1 minute, there are 14 pages. This point shows the **unit rate**.
#example Example 3: Find the unit rate from another point
Use any point that you can read well: 42 ÷ 3 = 14 pages per minute. Look at the numbers at the axes. One space up is not always 1.
#example Example 4: Past the end of the picture
The line goes on, and the unit rate stays the same.
- How many pages in 50 minutes? 14 × 50 = 700.
- How many minutes for 840 pages? 840 ÷ 14 = 60.
#example Example 5: Compare two lines
Line A goes through (3, 42), line B through (5, 55). Line A has 14 pages per minute, and line B has 55 ÷ 5 = 11. So line A is ahead by 3 pages per minute. The steeper line has the greater unit rate.
#example Example 6: When is A far ahead?
For how many minutes is line A exactly 156 pages ahead of line B?
1. Both start at (0, 0). Each minute, line A gains 14 − 11 = 3 pages on line B.
2. How many times does 3 fit into 156? 156 ÷ 3 = **52**.
3. Check: after 52 minutes, line A has 728 pages and line B has 572. The difference is 156.
#watch Watch out
The first number of a point is always read across. (3, 42) and (42, 3) are different points.
#check Check yourself
Take a second point of the line and find the unit rate again. It must be the same.
#sum Remember
- A point (x, y) means: y for x.
- The unit rate is y ÷ x. It stands at x = 1.
- For a larger x, multiply. For a larger y, divide.`,
  sgp: `
# How steep is a line?
The **slope** is a number for the steepness of a line. Go from one point of the line to another one. The way to the right is the run, and the way up or down is the rise.
Slope = rise ÷ run
#example Example 1: A line that goes up
The line goes from (0, 0) to (5, 2). The run is 5 and the rise is 2. The slope is 2/5. If you take another point, you get the same number.
#example Example 2: A line that goes down
The line goes from (0, 0) to (4, −3). It goes down, so the rise is −3. The slope is −3/4. From left to right: up is positive, down is negative.
#example Example 3: Only the numbers
When x grows by 14, y grows by 35. The slope is 35/14 = 5/2. The rise is always on top.
#example Example 4: Triangles under the same line
Under a line, draw a right triangle with the rise 24 and the run 64. The slope is 24/64 = 3/8. A smaller triangle under the same line has the rise 15. How long is its run?
1. The slope is the same: 15 over the run is 3/8.
2. 15 is 5 times 3, so the run is 5 times 8: **40**.
#example Example 5: A point with a fraction
The line goes through (0, 0) and (3/4, 12). Slope: 12 ÷ 3/4 = 12 × 4/3 = 16. That is a very steep line.
#example Example 6: The rise and the run together
A line has the slope 5/8. In a right triangle under it, the rise and the run add up to 117 units. How long is the rise?
1. The rise has 5 equal parts, and the run has 8 such parts. Together there are 13 parts.
2. One part is 117 ÷ 13 = 9 units long.
3. The rise is 5 × 9 = 45 units long, and the run 8 × 9 = 72.
#watch Watch out
The run over the rise is not the slope. In Example 1, the slope is 2/5, not 5/2. A line that is not steep has a slope near 0.
#check Check yourself
Does the line go up? Then the slope must be positive. Is it steeper than the line through (0, 0) and (1, 1)? Then the slope is greater than 1.
#sum Remember
- Slope = rise ÷ run.
- Up: positive. Down: negative.
- All triangles under one line have the same slope.`,
  gps: `
# A line through (0, 0)
The graph of a proportional relationship is always a straight line through (0, 0). So one more point is enough to draw it. Its slope is the constant k in y = kx.
#example Example 1: From two numbers to the graph
y is proportional to x, and y = 39 for x = 52. The slope is 39/52 = 3/4. You do not need a point so far away. From (0, 0), go 4 to the right and 3 up. Draw the line through both points.
#example Example 2: Is it the right graph?
Ask two questions:
- Does the line go through (0, 0)? If not, it is not proportional.
- Is the slope right, with its sign?
A line through (0, 1) and (4, 4) has the slope 3/4, too. But it misses (0, 0), so it is not proportional.
#example Example 3: A story
12 tickets cost $42. In a graph, x is the number of tickets and y the cost. The line goes through (0, 0) and (12, 42), so the slope is 42/12 = 7/2. That is the price of one ticket: $3.50.
#example Example 4: Which point is on the same line?
The line goes through (0, 0) and (15, 40). The slope is 40/15 = 8/3.
- (−6, −16): −16 ÷ (−6) = 8/3. This point is on the line.
- (−6, 16): the slope would be −8/3. Not on the line.
- (16, 41): 1 more for both numbers does not work. 41/16 is not 8/3.
#example Example 5: Two unknown numbers
The graph goes through (20, 28). The points (a, 49) and (−15, b) are on it, too. What is a + b?
1. The slope is 28/20 = 7/5.
2. y is given for a: 49 = 7/5 a, so a = 49 × 5/7 = 35.
3. x is given for b: b = 7/5 × (−15) = −21.
4. a + b = 35 − 21 = **14**.
#watch Watch out
To find y, multiply x by the slope. To find x, divide y by the slope. Look which one is missing.
#check Check yourself
Divide y by x for each of your points. You must always get the slope.
#sum Remember
- Proportional means: a straight line through (0, 0).
- One more point gives the slope: y ÷ x.
- Points on the same line have the same quotient.`,
  s2p: `
# The slope from two points
For two points of a line, you do not need a picture. The rise is the difference of the y-coordinates. The run is the difference of the x-coordinates.
Slope = (second y − first y) ÷ (second x − first x)
#example Example 1: Two positive points
(14, 9) and (20, 33). The rise is 33 − 9 = 24, and the run is 20 − 14 = 6. The slope is 24 ÷ 6 = 4.
#example Example 2: Negative numbers
(−5, 12) and (7, −8). The rise is −8 − 12 = −20. The run is 7 − (−5) = 12: subtracting −5 is adding 5. The slope is −20/12 = −5/3.
#example Example 3: The order
You may start with the other point. But then start with it for both: 12 − (−8) = 20 and −5 − 7 = −12. The slope is 20/(−12) = −5/3, the same as before.
#example Example 4: Flat and vertical lines
- (−3, 8) and (11, 8): the rise is 0. The line is horizontal, and its slope is 0.
- (8, −3) and (8, 11): the run is 0. The line is vertical. You cannot divide by 0, so the slope is undefined.
#example Example 5: Fractions
(1/2, −3) and (3/4, 4). The rise is 4 − (−3) = 7. The run is 3/4 − 1/2 = 1/4. The slope is 7 ÷ 1/4 = 7 × 4 = **28**.
#example Example 6: The steepest side
A triangle has the corners A (−10, −2), B (10, 3) and C (13, −12). What is the slope of its steepest side?
1. AB: the rise is 5, the run is 20. The slope is 1/4.
2. BC: the rise is −15, the run is 3. The slope is −5.
3. CA: the rise is 10 from C to A, and the run is −23. The slope is −10/23.
4. For the steepness, compare without the signs: 5 is the greatest. So the slope of the steepest side is −5. Keep its sign in the answer!
#watch Watch out
Do not mix the coordinates: y minus y, x minus x. And use the same order on top and below.
#check Check yourself
Imagine the two points. Does the line go up from left to right? Then the slope is positive.
#sum Remember
- Rise: difference of y. Run: difference of x. Same order.
- If the rise is 0, the slope is 0. If the run is 0, the slope is undefined.
- Steeper means: greater without the sign.`,
  mcc: `
# The slope leads to the missing number
If you know the slope and one point, you can go to every other point of the line. The slope tells how y changes when x changes.
- rise = slope × run
- run = rise ÷ slope
#example Example 1: A missing y
The points (5, 30) and (9, y) have the slope 7.
1. The run is 9 − 5 = 4.
2. The rise is 7 × 4 = 28.
3. y = 30 + 28 = **58**.
#example Example 2: A missing x
The points (−12, 14) and (x, −22) have the slope −4.
1. The rise is −22 − 14 = −36.
2. The run is −36 ÷ (−4) = 9.
3. x = −12 + 9 = −3.
#example Example 3: A slope with a fraction
(−10, 25) and (−2, y), slope −7/2. The run is 8, and the rise is −7/2 × 8 = −28. So y = 25 − 28 = −3.
#example Example 4: Three points
A line goes through (2, 50), (6, 38) and (11, y). First find the slope from the two known points: −12 ÷ 4 = −3. From 6 to 11, the run is 5, and the rise is −15. So y = 38 − 15 = 23.
#example Example 5: The same letter twice
The line through (4, k) and (10, 7k) has the slope 13. The rise is 7k − k = 6k, and the run is 6. So 6k = 13 × 6 = 78, and k = 13.
#example Example 6: Where does it cross the x-axis?
A line goes through (−14, 12) with the slope −2/3. For which x does it cross the x-axis?
1. Every point on the x-axis has y = 0. So you look for (x, 0).
2. The rise is 0 − 12 = −12.
3. The run is −12 ÷ (−2/3) = −12 × (−3/2) = 18.
4. x = −14 + 18 = 4.
#watch Watch out
The rise is not the missing y. It is the change: add it to the y that you know. The same is true for the run and x.
#check Check yourself
Find the slope again with your two points. Do you get the given slope?
#sum Remember
- Missing y: run first, then multiply by the slope.
- Missing x: rise first, then divide by the slope.
- On the x-axis, y is 0. On the y-axis, x is 0.`,
  weg: `
# From the picture to the equation
Every line through (0, 0) has an equation y = mx. Only one number is missing: the slope m. Read it from one good point.
#example Example 1: Read the numbers at the axes
The line goes through (4, 70). So m = 70 ÷ 4 = 35/2, and the equation is y = 35/2 x. Counting spaces would be wrong here, because one space up is not 1.
#example Example 2: A line that goes down
The line goes through (5, −2). m = −2 ÷ 5 = −2/5, so y = −2/5 x.
#example Example 3: Letters of a story
b counts the boxes, c the cans. The line goes through (3, 54). That is 54 ÷ 3 = 18 cans per box. The equation is c = 18b. Check it: for b = 3, c is 54.
#example Example 4: Two lines in one picture
Look at the name first. Then choose a point on this line, not on the other one.
#example Example 5: A part of the slope
A line has the slope −4/5. Another line through (0, 0) has 1/4 of this slope: 1/4 × (−4/5) = −1/5. So its equation is y = −1/5 x. It is less steep, and it goes down, too.
#example Example 6: A line that is not in the picture
Line A is y = 2/3 x. Line B goes through (0, 0), too. For x = 15, it is 35 units above line A. What is the equation of line B?
1. For x = 15, line A is at 2/3 × 15 = 10. So line B is at 10 + 35 = 45.
2. Line B goes through (0, 0) and (15, 45). Its slope is 45 ÷ 15 = 3.
3. The equation is y = 3x. It is not y = 2/3 x + 35, because line B goes through (0, 0).
#watch Watch out
m is y ÷ x, not x ÷ y. The point (4, 70) does not give 4/70.
#check Check yourself
Put the x of a point into your equation. Do you get its y? Then try a second point.
#sum Remember
- Through (0, 0): y = mx.
- m = y ÷ x for any other point of the line.
- Down from left to right: m is negative.`,
  gpe: `
# From the equation to the picture
y = mx is a line through (0, 0) with the slope m. Two points are enough to draw it: start at (0, 0), then take one step with the slope.
#example Example 1: A fraction
y = 3/5 x. The slope 3/5 means: 5 to the right, 3 up. From (0, 0) you come to (5, 3). Draw the line through both points.
#example Example 2: A whole number, negative
y = −4x. Write −4 as −4/1: 1 to the right, 4 down. The next point is (1, −4).
#example Example 3: Is the point on the line?
Is (−56, 49) on the graph of y = −7/8 x? Put x in: −7/8 × (−56) = 49. Yes. And (56, 49)? For x = 56, y is −49. No.
#example Example 4: The equation is not ready yet
6y = −9x. Divide both sides by 6: y = −9/6 x = −3/2 x. So go 2 to the right and 3 down.
#example Example 5: Compare without drawing
How does y = −5x look next to y = 7/2 x? It goes down, because −5 is negative. It is steeper, because 5 is greater than 7/2. For the steepness, the sign does not count.
#example Example 6: The sum of the coordinates
On the graph of y = 5/3 x, one point has coordinates that add up to 72. Which point is it?
1. Each step goes 3 to the right and 5 up. So each step adds 3 + 5 = 8 to the sum.
2. 72 ÷ 8 = 9 steps.
3. x = 9 × 3 = 27 and y = 9 × 5 = 45. The point is **(27, 45)**.
#watch Watch out
The denominator goes to the right, and the numerator goes up or down. y = 3/5 x does not go 3 to the right and 5 up.
#check Check yourself
Put the x of your second point into the equation. In Example 6: 5/3 × 27 = 45, and 27 + 45 = 72.
#sum Remember
- Start at (0, 0).
- Right by the denominator, up or down by the numerator.
- If y does not stand alone, divide first.`,
  wet: `
# From the table to the equation
In a table of a proportional relationship, y ÷ x is the same in every column. This number is m in y = mx.
#example Example 1: Decimals
For x = 4, 10 and 14, y is 50, 125 and 175. 50 ÷ 4 = 12.5, and 125 ÷ 10 = 12.5, too. So y = 12.5x.
#example Example 2: Fractions as factor
For x = 12, y = 45. 45/12 = 15/4. So y = 15/4 x. Check the next column: 15/4 × 20 = 75.
#example Example 3: Negative numbers
For x = −5, y = 45, and for x = 4, y = −36. 45 ÷ (−5) = −9 and −36 ÷ 4 = −9. So y = −9x.
#example Example 4: Fractions in the table
For x = 1/4, y = 1/10. Divide: 1/10 ÷ 1/4 = 1/10 × 4/1 = 2/5. So y = 2/5 x.
#example Example 5: The other way
Which equation gives x from y? For x = 13, y = 52. Now divide x by y: 13/52 = 1/4. So x = 1/4 y. The factor is the reciprocal: y = 4x goes one way, x = 1/4 y goes back.
#example Example 6: Two relationships in a row
The table shows y = 15 for x = 3 and y = 40 for x = 8. For another relationship, z = 7/2 y. Which equation gives z from x?
1. From x to y: 15 ÷ 3 = 5, so y = 5x.
2. From y to z: multiply by 7/2.
3. Put 5x in for y: z = 7/2 × 5x = **35/2** x.
First times 5, then times 7/2: together that is times 35/2.
#watch Watch out
Do not look at the difference. 15 − 3 = 12, but 40 − 8 = 32. Only the quotient stays the same.
#check Check yourself
Test your equation with a column that you did not use.
#sum Remember
- m = y ÷ x, the same in every column.
- From y back to x: divide x by y.
- Two factors in a row are multiplied, not added.`,
  wsp: `
# One equation answers everything
Prices, speeds and recipes are often proportional. Find the unit rate m once. Then y = mx answers all questions: multiply to find y, divide to find x.
#example Example 1: Find y
{7 kilograms of cherries cost $91. What do 18 kilograms cost? One kilogram costs 91 ÷ 7 = 13 dollars, so y = 13x. For x = 18: 13 × 18 = **$234**.|7 pounds of cherries cost $42. What do 18 pounds cost? One pound costs 42 ÷ 7 = 6 dollars, so y = 6x. For x = 18: 6 × 18 = **$108**.}
#example Example 2: Find x
{A train goes 640 kilometers in 4 hours. How long does it need for 2,400 kilometers? The speed is 160, so 160x = 2,400. Divide: x = 15 hours.|A train goes 270 miles in 3 hours. How long does it need for 1,350 miles? The speed is 90, so 90x = 1,350. Divide: x = 15 hours.}
#example Example 3: A mix
{10 liters of juice belong to 25 liters of water.|10 quarts of juice belong to 25 quarts of water.} How much juice belongs to 60 of water? For 1 of water there is 10/25 = 2/5 of juice. 2/5 × 60 = 24.
#example Example 4: Something is there at the start
{A pipe fills 145 liters into a pool in 5 minutes. There are 30 liters in the pool at the start. When does it hold 610 liters?
1. The unit rate is 145 ÷ 5 = 29.
2. 29x + 30 = 610, so 29x = 580.
3. x = 20 minutes.|A pipe fills 35 gallons into a pool in 5 minutes. There are 10 gallons in the pool at the start. When does it hold 150 gallons?
1. The unit rate is 35 ÷ 5 = 7.
2. 7x + 10 = 150, so 7x = 140.
3. x = 20 minutes.}
#example Example 5: Toward each other
{Ana rides 63 kilometers in 3 hours and Sam 38 kilometers in 2 hours. They start 260 kilometers apart and ride toward each other. Their speeds are 21 and 19, together 40. They meet after 260 ÷ 40 = 6.5 hours.|Ana rides 39 miles in 3 hours and Sam 24 miles in 2 hours. They start 175 miles apart and ride toward each other. Their speeds are 13 and 12, together 25. They meet after 175 ÷ 25 = 7 hours.}
#example Example 6: Equal amounts of two kinds
{5 kilograms of grapes cost $40, and 4 kilograms of pears cost $20. A basket has equal weights of both and costs $143. How many kilograms of fruit are in it?
1. One kilogram of grapes costs $8, and one of pears $5. One of each costs $13.
2. 143 ÷ 13 = 11. So there are 11 kilograms of each kind.
3. Together that is 22 kilograms.|5 pounds of grapes cost $15, and 4 pounds of pears cost $8. A basket has equal weights of both and costs $55. How many pounds of fruit are in it?
1. One pound of grapes costs $3, and one of pears $2. One of each costs $5.
2. 55 ÷ 5 = 11. So there are 11 pounds of each kind.
3. Together that is 22 pounds.}
#watch Watch out
The first amount belongs to several units, not to one. Divide first!
#check Check yourself
Put your answer back into the story. Does the total come out?
#sum Remember
- Unit rate first: amount ÷ number.
- y = mx: multiply for y, divide for x.
- An amount at the start is subtracted before you divide.`,
  isy: `
# Two numbers tell the story
Many stories fit y = mx + b. Something is there at the start, and then it changes by the same amount again and again.
- b, the **y-intercept**: the value for x = 0, at the start.
- m, the **slope**: the change for each 1 of x.
#example Example 1: Read an equation
{V = −18m + 720 is the amount in a tank in liters after m minutes. At the start, there are 720 liters. Every minute, 18 liters flow out: the minus sign says that it gets less. After 10 minutes: 720 − 180 = 540 liters.|V = −6m + 240 is the amount in a tank in gallons after m minutes. At the start, there are 240 gallons. Every minute, 6 gallons flow out: the minus sign says that it gets less. After 10 minutes: 240 − 60 = 180 gallons.}
#example Example 2: From a story to the graph
{A tree is 140 centimeters high and grows 35 centimeters a year. The slope is 35, and the y-intercept is 140.|A tree is 55 inches high and grows 14 inches a year. The slope is 14, and the y-intercept is 55.} The line starts at the y-axis and goes up.
#example Example 3: Read a graph
The picture shows a savings jar. For 0 weeks, the line is at 30: at the start, there are $30. After 2 weeks, it is at 50. The change is 20 in 2 weeks, so $10 each week. The slope is 10.
#example Example 4: What changes in the line?
- The jar starts with more money: only the y-intercept grows.
- More is added every week: only the slope grows, and the line gets steeper.
#example Example 5: Back to the start
After 3 weeks, there are $118 in a jar, and after 9 weeks $250. What was there at the start?
1. In 6 weeks, it changes by 132. That is 132 ÷ 6 = 22 each week.
2. Go back 3 weeks: 118 − 66 = 52. At the start, there were **$52**.
#example Example 6: The slope changes on the way
{A tank holds 640 liters. For 20 minutes, 12 liters flow out every minute. Then it is 25 liters every minute. After how many minutes in all is it empty?
1. In the first 20 minutes: 20 × 12 = 240 liters. So 400 liters are left.
2. Now 400 ÷ 25 = 16 more minutes.
3. In all: 20 + 16 = 36 minutes.|A tank holds 200 gallons. For 20 minutes, 4 gallons flow out every minute. Then it is 8 gallons every minute. After how many minutes in all is it empty?
1. In the first 20 minutes: 20 × 4 = 80 gallons. So 120 gallons are left.
2. Now 120 ÷ 8 = 15 more minutes.
3. In all: 20 + 15 = 35 minutes.}
#watch Watch out
The number with the letter is the change. The number that stands alone is the start. Do not switch them.
#check Check yourself
Put 0 in for the letter. Only the start is left.
#sum Remember
- Slope: each hour, each week, each minute.
- y-intercept: at the start.
- An amount that gets less has a negative slope.`,
  wls: `
# Write your own equation
For a story with a start and a steady change, the equation is always **y = change × x + start**. Look for these two numbers. Sometimes you must calculate them first.
#example Example 1: Both numbers are given
A savings jar holds $65, and $12 is added every week. A = 12w + 65. If $12 is taken out every week, it is A = −12w + 65.
#example Example 2: A later value is given
{The amount in a tank falls by 17 liters every minute. After 10 minutes, it is 330 liters.
1. The slope is −17.
2. Go back to the start: there were 10 × 17 = 170 liters more, so 500 liters.
3. V = −17m + 500.|The amount in a tank falls by 6 gallons every minute. After 10 minutes, it is 90 gallons.
1. The slope is −6.
2. Go back to the start: there were 10 × 6 = 60 gallons more, so 150 gallons.
3. V = −6m + 150.}
#example Example 3: Two values are given
{A candle is 23 centimeters long after 4 hours and 5 centimeters long after 10 hours.
1. In 6 hours, it changes by −18, so by −3 each hour.
2. At the start: 23 + 4 × 3 = 35 centimeters.
3. L = −3h + 35.|A candle is 14 inches long after 4 hours and 8 inches long after 10 hours.
1. In 6 hours, it changes by −6, so by −1 each hour.
2. At the start: 14 + 4 × 1 = 18 inches.
3. L = −h + 18.}
#example Example 4: When is it so far?
A jar holds $90, and $35 is added every week. When is it $860? Write 35w + 90 = 860. So 35w = 770, and w = **22** weeks.
#example Example 5: Two equations
{For taxi A, 5 kilometers cost $21 and 11 kilometers cost $39. Taxi B costs $22 at the start and $2 for each kilometer. Taxi A's price grows steadily. For how many kilometers do both cost the same?
1. Taxi A: 6 kilometers more cost $18 more. That is $3 for each kilometer.
2. Its start: 21 − 5 × 3 = 6. So taxi A costs 3x + 6.
3. Taxi B costs 2x + 22. Set them equal: 3x + 6 = 2x + 22.
4. x = 16 kilometers. Both cost $54.|For taxi A, 5 miles cost $23 and 11 miles cost $47. Taxi B costs $19 at the start and $3 for each mile. Taxi A's price grows steadily. For how many miles do both cost the same?
1. Taxi A: 6 miles more cost $24 more. That is $4 for each mile.
2. Its start: 23 − 5 × 4 = 3. So taxi A costs 4x + 3.
3. Taxi B costs 3x + 19. Set them equal: 4x + 3 = 3x + 19.
4. x = 16 miles. Both cost $67.}
#watch Watch out
A value after some weeks is not the start. Divide the change by the number of weeks, then go back to 0.
#check Check yourself
Put the given x into your equation. You must get the given y.
#sum Remember
- Slope = change of y ÷ change of x.
- Start = value − slope × time.
- Two stories are equal: set the two equations equal.`,
  gsi: `
# Draw a line in two steps
y = mx + b is ready to draw. Begin with b, move with m.
1. Mark the point (0, b) on the y-axis.
2. Use the slope: right by the denominator, up or down by the numerator. Mark the second point and draw the line.
#example Example 1: A fraction as slope
y = 3/4 x − 2. Start at (0, −2). The slope 3/4 means 4 to the right, 3 up. You come to (4, 1).
#example Example 2: A negative whole number
y = −3x + 2. Start at (0, 2). −3 is −3/1: go 1 to the right, 3 down. You come to (1, −1).
#example Example 3: Solve for y first
5x + 2y = 6
1. Subtract 5x: 2y = −5x + 6.
2. Divide every term by 2: y = −5/2 x + 3.
3. Start at (0, 3), and go 2 to the right, 5 down.
#example Example 4: Is the point on the line?
Is (−3, 41) on y = −7x + 20? Put −3 in: −7 × (−3) + 20 = 21 + 20 = 41. Yes.
#example Example 5: Where does the line cross the axes?
Take 3x + 8y = 48.
- On the x-axis, y is 0: 3x = 48, so x = 16. The point is (16, 0).
- On the y-axis, x is 0: 8y = 48, so y = 6. The point is (0, 6).
These two points are enough to draw the line.
#example Example 6: A triangle with the axes
The line of Example 5 makes a right triangle with the two axes. What is its area?
1. The sides on the axes go from (0, 0) to (16, 0) and to (0, 6). They are 16 and 6 units long.
2. The area of a right triangle is half the product: 1/2 × 16 × 6 = 48 square units.
If a line crosses an axis at a negative number, the side still has a positive length.
#watch Watch out
b is the start on the y-axis, not on the x-axis. And b keeps its sign: for y = 3/4 x − 2, start at −2.
#check Check yourself
Put the x of your second point into the equation. For x = 4 in Example 1: 3 − 2 = 1. It fits.
#sum Remember
- First b, then m.
- y must stand alone: solve for y if needed.
- x-axis: y = 0. y-axis: x = 0.`,
  wlg: `
# Read the line, write the equation
Now go the other way: you see the line and look for y = mx + b. Read b first, then find m.
#example Example 1: A line that goes up
The line crosses the y-axis at −1, so b = −1. From (0, −1), go to (3, 1): 3 to the right, 2 up. So m = 2/3. The equation is y = 2/3 x − 1.
#example Example 2: A line that goes down
The line crosses the y-axis at 2. From (0, 2), go to (4, −1): 4 to the right, 3 down. So m = −3/4, and y = −3/4 x + 2.
#example Example 3: Large numbers at the axes
The line of a story starts at (0, 40) and goes through (3, 100). The start is 40. In 3 weeks, it changes by 60, so by 20 each week. With the letters of the story: d = 20w + 40.
#example Example 4: Move a line
The line y = −3/4 x + 2 is moved and now goes through (0, 18). Its slope stays the same. Only b changes: y = −3/4 x + 18.
#example Example 5: A point far outside the picture
The line y = 1/2 x − 2 goes on. For which x is y = 15? You cannot read it in the picture, but the equation knows it.
1. Put 15 in for y: 15 = 1/2 x − 2.
2. Add 2: 17 = 1/2 x.
3. Multiply by 2: **x = 34**.
So the steps are: read b and m, write the equation, put y in, solve for x.
#watch Watch out
Do not switch the two numbers. b stands alone, and m stands in front of x. In Example 1, y = −x + 2/3 would be a different line.
#check Check yourself
Choose a third point of the line in the picture. Put its x into your equation. Do you get its y?
#sum Remember
- b: where the line crosses the y-axis.
- m: rise over run between two points that you can read well.
- With the equation, you can find every point of the line.`,
  sfg: `
# Find the slope in the picture
Choose two points where the line goes exactly through the corners of the grid. Go from the left point to the right one. Slope = rise ÷ run.
#example Example 1: Up or down
From (−1, −2) to (2, 3): the run is 3 and the rise is 5. The slope is 5/3. If the line goes down from left to right, the rise is negative, and so is the slope.
#example Example 2: Horizontal and vertical lines
- A horizontal line has the rise 0. Its slope is 0.
- A vertical line has the run 0. You cannot divide by 0: its slope is undefined.
#example Example 3: Different numbers at the axes
The line goes through (0, 20) and (4, 50). Do not count the spaces. Use the numbers: the rise is 50 − 20 = 30, the run is 4. The slope is 30/4 = 15/2.
#example Example 4: Steeper lines and parallel lines
Line A has the slope −3, line B the slope 5/2. Line A is steeper, because 3 is greater than 5/2. The sign only tells up or down. Parallel lines have the same slope.
#example Example 5: How much does y change?
The slope is −3/4, and x grows by 60. Then y changes by −3/4 × 60 = **−45**.
#example Example 6: Two lines, far outside the picture
Line A crosses the y-axis at −1 and has the slope 2. Line B crosses it at 2 and has the slope −1/2. For x = 18, how many units is line A above line B?
1. Line A starts at −1 and changes by 2 × 18 = 36. It is at 35.
2. Line B starts at 2 and changes by −1/2 × 18 = −9. It is at −7.
3. The distance is 35 − (−7) = 42 units.
Both the slopes and the starts count.
#watch Watch out
The slope is not the run over the rise. And the y-intercept is not the slope.
#check Check yourself
Take two other points of the line. The slope must be the same.
#sum Remember
- Two good points, left to right.
- Rise on top, run below.
- Up: positive. Down: negative. A flat line: 0. For a vertical line, the slope is undefined.`,
  glu: `
# One point and the slope are enough
A line is fixed if you know one point and its slope. Mark the point. Then take a step with the slope and mark the next point. Draw the line.
#example Example 1: Draw it
The line goes through (−2, 3) and has the slope −3/2. From (−2, 3), go 2 to the right and 3 down. You come to (0, 0). Again: (2, −3).
#example Example 2: The next point without a picture
Start at (10, 4), slope 7/3. Go 3 to the right and 7 up: (13, 11).
#example Example 3: To the left
The slope is −2/5. What happens if you go 15 to the left? The run is −15, and the rise is −2/5 × (−15) = 6. So go 6 up. To the left, a falling line goes up.
#example Example 4: Where does it cross the y-axis?
The line goes through (−6, 5) with the slope 7/2.
1. On the y-axis, x is 0. From −6 to 0, the run is 6.
2. The rise is 7/2 × 6 = 21.
3. The y-intercept is 5 + 21 = **26**.
#example Example 5: Special slopes
Slope 0: the line is horizontal, and y is the same everywhere. Undefined slope: the line is vertical, and x is the same everywhere. Both can go through the same point.
#example Example 6: Two lines through one point
Two lines go through (12, 7). Their slopes are 3/4 and −5/3. How many units apart do they cross the y-axis?
1. From 12 back to 0, the run is −12.
2. First line: 3/4 × (−12) = −9, so it crosses at 7 − 9 = −2.
3. Second line: −5/3 × (−12) = 20, so it crosses at 7 + 20 = 27.
4. They are 27 − (−2) = 29 units apart.
#watch Watch out
Start at the given point, not at (0, 0). The slope tells the way, not the next point.
#check Check yourself
Find the slope from your two points. Is it the given one?
#sum Remember
- Mark the point, then use the slope.
- Right by the denominator, up or down by the numerator.
- To the left, the signs turn around.`,
  sft: `
# The slope in a table
Points of a line can stand in a table. The slope is the change of y for each 1 of x. Choose two columns, and compare the **changes**, not the values.
#example Example 1: y grows
x is 3, 5 and 9. y is 20, 32 and 56. From x = 3 to x = 5, x grows by 2 and y by 12. The slope is 12 ÷ 2 = 6. Check the next step: x grows by 4, y by 24, and 24 ÷ 4 = 6.
#example Example 2: y falls
x is 0, 4 and 10. y is 30, 16 and −5. From x = 0 to x = 4, y changes by −14. The slope is −14/4 = −7/2.
#example Example 3: Steps of different size
In Example 1, y does not grow by the same number each time: first 12, then 24. That is right, because the steps of x are different, too: first 2, then 4. Always divide by the step of x.
#example Example 4: A missing value
What is y for x = 15 in Example 1? From 9 to 15, x grows by 6. So y grows by 6 × 6 = 36, and y = 56 + 36 = **92**.
#example Example 5: One number is wrong
x is 0, 2, 3, 7 and 9. y is 4, 14, 21, 39 and 49. All points but one are on one line. Which y is wrong, and what must it be?
1. Find the slope of each step: 10 ÷ 2 = 5, 7 ÷ 1 = 7, 18 ÷ 4 = 4.5, 10 ÷ 2 = 5.
2. Two steps have the slope 5. The two steps next to x = 3 do not. So y for x = 3 is wrong.
3. From x = 2 to x = 3, y must change by 5: 14 + 5 = 19. The right number is 19, not 21.
4. Check the other side: from 3 to 7, y changes by 4 × 5 = 20, and 19 + 20 = 39. It fits.
#watch Watch out
Do not divide y by x. This works only if the line goes through (0, 0). In Example 1, 20 ÷ 3 is not the slope.
#check Check yourself
Find the slope with two other columns. It must be the same.
#sum Remember
- Slope = change of y ÷ change of x.
- Use the same order for x and y.
- Steps of different size are fine. The quotient stays the same.`,
}, {
  vbs: { "The letter on both sides": { kind: "xbar", rows: [row(3, 4), row(1, 14)] } as CountPic },
  cpr: { "Example 1: A table and an equation": tab([3, 5, 8], [39, 65, 104]), "Example 2: A graph": pg([{ p: lat(1, 1, 1, 15) }], 1, 15) },
  cop: { "Example 1: From a table": tab([2, 6, 10], [15, 45, 75]), "Example 3: From a graph": seg([-3, 2], [0, 0], [3, -2]) },
  igp: { "Example 1: What does a point mean?": pg([{ p: lat(1, 1, 1, 14) }], 1, 14, { xl: "minutes", yl: "pages" }) },
  sgp: { "Example 1: A line that goes up": seg([0, 0], [5, 2]), "Example 2: A line that goes down": seg([0, 0], [4, -3]) },
  gps: { "Example 1: From two numbers to the graph": seg([0, 0], [4, 3]) },
  s2p: { "Example 1: Two positive points": tab([14, 20], [9, 33]) },
  weg: { "Example 1: Read the numbers at the axes": pg([{ p: lat(2, 1, 1, 35) }], 1, 35), "Example 2: A line that goes down": seg([0, 0], [5, -2]), "Example 4: Two lines in one picture": q4([{ p: [[0, 0], [1, 3]], n: "A" }, { p: [[0, 0], [5, 2]], n: "B" }]) },
  gpe: { "Example 1: A fraction": seg([0, 0], [5, 3]) },
  wet: { "Example 1: Decimals": tab([4, 10, 14], [50, 125, 175]), "Example 3: Negative numbers": tab([-5, -2, 4], [45, 18, -36]) },
  isy: { "Example 3: Read a graph": pg([{ p: lat(1, 1, 1, 10, 3) }], 1, 10, { xl: "weeks", yl: "dollars" }) },
  gsi: { "Example 1: A fraction as slope": seg([0, -2], [4, 1]), "Example 2: A negative whole number": seg([0, 2], [1, -1]) },
  wlg: { "Example 1: A line that goes up": seg([0, -1], [3, 1]), "Example 2: A line that goes down": seg([0, 2], [4, -1]) },
  sfg: { "Example 1: Up or down": seg([-1, -2], [2, 3]), "Example 6: Two lines, far outside the picture": q4([{ p: [[0, -1], [1, 1]], n: "A" }, { p: [[0, 2], [2, 1]], n: "B" }]) },
  glu: { "Example 1: Draw it": seg([-2, 3], [0, 0], [2, -3]) },
  sft: { "Example 1: y grows": tab([3, 5, 9], [20, 32, 56]), "Example 5: One number is wrong": tab([0, 2, 3, 7, 9], [4, 14, 21, 39, 49]) },
});
