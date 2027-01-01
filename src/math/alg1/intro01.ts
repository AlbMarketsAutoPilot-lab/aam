// Algebra 1 Topic 1: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { btw, out, ray, spots, tiles } from "./pics";

export const INTRO1 = intros({
  sas: `
# What is in a set?
A **set** is a collection of things. They are called its **elements**, and they stand in braces: {2, 4, 6}. The order does not matter, and each element counts only once. The **empty set** { } has no elements.
B is a **subset** of A if every element of B is an element of A, too.
# Sets of numbers
Each set of numbers in this list is a subset of the next one:
- Natural numbers: 1, 2, 3, …
- Whole numbers: 0, 1, 2, 3, …
- Integers: …, −2, −1, 0, 1, 2, …
- Rational numbers: all fractions of two integers, so also 0.5 and −2/3.
- Real numbers: the rational and the irrational ones, such as √2 and π.
#example Example 1: Is it a subset?
A = {−60, 61, 75, 90}. Is {−60, 90} a subset of A? Check each element: −60 is in A, and 90 is in A. So it is a subset. {60, 90} is not, because 60 is not in A. One wrong element is enough.
#example Example 2: The smallest set of numbers
Which is the smallest set with −28/7 in it? First simplify: −28/7 = −4. That is negative, so it is not a whole number. But it is an integer. The smallest set is the integers.
#example Example 3: Every or some?
"Every integer is a rational number" is true: −4 = −4/1. "Every rational number is an integer" is false: 1/2 is a counterexample. But "some rational numbers are integers" is true. One example is enough for "some".
#example Example 4: Count all subsets
How many subsets does {70, 80, 90} have? For each element there are 2 choices: it is in the subset, or it is not. So the 2 comes once for each of the three elements: 2 × 2 × 2 = 8 subsets. The empty set and {70, 80, 90} itself are two of them.
#example Example 5: Subsets with two elements
How many subsets of {70, 80, 90} have exactly 2 elements? Each element makes a pair with 2 others: 3 × 2 = 6. But now every pair is counted twice, because {70, 80} and {80, 70} are the same set. So there are 6 ÷ 2 = 3 subsets.
#example Example 6: Sets by a rule
A is the set of all multiples of 50, and B is the set of all multiples of 100. Every multiple of 100 is a multiple of 50, too. So B is a subset of A. But 50 is in A and not in B, so A is not a subset of B.
#example Example 7: In, but not in
How many subsets of {60, 70, 80, 90} contain 60, but not 90?
1. For 60 there is no choice: it is in. For 90 there is no choice: it is out.
2. Only 70 and 80 are free. Each of them is in or not: 2 × 2 = 4 subsets.
3. Check by writing them down: {60}, {60, 70}, {60, 80} and {60, 70, 80}.
#watch Watch out
Do not forget the two special subsets: the empty set and the whole set itself are always subsets.
#check Check yourself
To show that a set is **not** a subset, find one element that is missing in the other set. To show that a sentence with "every" is false, find one counterexample.
#sum Remember
- Subset: every element must be in the other set.
- A set with n elements has 2ⁿ subsets: the factor 2 comes once for each element.`,
  pri: `
# Two kinds of real numbers
A **rational** number can be written as a fraction of two integers. An **irrational** number cannot: √2, √3 and π are examples. What happens when you add or multiply them?
# The rules
- Rational plus, minus or times rational is always rational.
- Rational plus or minus irrational is always irrational.
- A rational number that is not 0 times an irrational number is always irrational.
- Irrational with irrational can be either one: you must look at the numbers.
#example Example 1: Why is the sum irrational?
Suppose 5 + √2 were a rational number r. Then √2 would be r − 5, a difference of two rational numbers. So √2 would be rational. But it is not! So 5 + √2 must be irrational.
#example Example 2: Roots that cancel
(11 + √13) + (12 − √13) = 23. One root is added and the same root is subtracted. They cancel, and the sum is rational.
#example Example 3: A product of two roots
√11 × √11 = 11 is rational. √11 × √2 = √22 is irrational, because 22 is not a square number. Multiply the numbers under the roots, and then look for a square number.
#example Example 4: Factors in front of the roots
4√11 × 3√11: multiply the numbers in front, and then the roots. 4 × 3 = 12 and √11 × √11 = 11. The product is 12 × 11 = 132, a rational number.
#example Example 5: A counterexample
"The sum of two irrational numbers is always irrational." Is this true? No: √17 and −√17 are irrational, but their sum is 0. One counterexample is enough. It must use two irrational numbers, and the result must be rational.
#example Example 6: A root in a simpler form
√44 = √4 × √11 = 2√11, because 44 = 4 × 11 and 4 is a square number. In the same way √99 = √9 × √11 = 3√11. So √44 and √99 are both multiples of the same root.
#example Example 7: Which number makes it rational?
For which number k is 5√44 + k√11 a rational number?
1. Write the larger root in a simpler form: √44 = 2√11. So 5√44 is 5 × 2√11 = 10√11.
2. Now both terms have the same root: 10√11 + k√11.
3. A multiple of √11 is irrational, unless it is 0 times √11. So the terms must cancel: k = **−10**.
4. Check: 10√11 − 10√11 = 0, and 0 is rational.
#watch Watch out
0 is a rational number. So "rational times irrational" has one exception: 0 × √2 = 0.
#check Check yourself
Not sure about a rule? Try numbers that you know, such as √2 and −√2, or √2 and √8. Two different results show: it can be either one.
#sum Remember
- One irrational number in a sum with rational numbers makes the sum irrational.
- Two irrational numbers can cancel, or make a square number.`,
  cor: `
# Bring them to the same form
You want to compare a fraction, a mixed number and a decimal. Write them in the same form first: all as decimals, or all as fractions with a common denominator. Then compare.
#example Example 1: Fraction and decimal
Compare 5/16 and 0.31. Divide: 5 ÷ 16 = 0.3125. That is greater than 0.31, so 5/16 > 0.31.
#example Example 2: Two fractions
Compare 7/30 and 5/21. Multiply crosswise: 7 × 21 = 147 and 5 × 30 = 150. 147 is less than 150, so 7/30 < 5/21.
#example Example 3: Negative numbers
Compare −5/16 and −0.31. Of two negative numbers, the one farther from 0 is less. 5/16 is greater than 0.31, so −5/16 is farther from 0: −5/16 < −0.31. Without the minus signs, the sign points the other way.
#example Example 4: Digits that repeat
0.3̅ means 0.333…, and the 3 never ends. So 0.3̅ is greater than 0.33 and greater than 0.333. Write down a few digits more than the other number has, and then compare.
#example Example 5: A letter for many numbers
Let a be a number between −1 and 0. Which is less, a or a²? Try one number: for a = −0.1, a² is (−0.1) × (−0.1) = 0.01. That is positive, and a is negative. So a < a². Try a second number before you trust the result.
#example Example 6: How many fractions lie between?
For how many integers k does k/24 lie between −1/3 and 1/8? Write the ends with the denominator 24: −8/24 and 3/24. So k goes from −7 to 2. Count with the 0: 7 negative numbers, 0, 1 and 2. That makes 10 integers.
#example Example 7: Only in simplest form
How many of these fractions k/24 are already in simplest form?
1. k goes from −7 to 2.
2. k and 24 must have no common factor but 1. 24 = 2 × 2 × 2 × 3, so k must not be a multiple of 2 or 3.
3. −7, −5, −1 and 1 are left. 0/24 is just 0, so it does not count.
4. So there are **4 fractions**.
#watch Watch out
"Least" does not mean "closest to 0". −5 is less than −2, because it lies farther to the left on the number line.
#check Check yourself
Think of the number line. Every number is less than all numbers to the right of it. Negative numbers always stand to the left of positive ones.
#sum Remember
- Same form first, then compare.
- Two negative numbers: the one farther from 0 is less.
- In a chain a < b < c, every sign must be true.`,
  asr: `
# Add and subtract with signs
Subtracting a number is the same as adding its opposite. So you can write every subtraction as a sum. Then there are only two rules:
- Same signs: add the absolute values and keep the sign.
- Different signs: subtract the absolute values. The result has the sign of the number farther from 0.
#example Example 1: Decimals with different signs
−51.2 + 40.7: the signs are different. 51.2 − 40.7 = 10.5, and −51.2 is farther from 0. So the sum is −10.5.
#example Example 2: Subtract a negative number
40.25 − (−11.5) = 40.25 + 11.5 = 51.75. Two minus signs side by side become a plus.
#example Example 3: Fractions
−5/21 + 3/14: the common denominator is 42. −10/42 + 9/42 = −1/42. Add only the numerators. The denominator stays.
#example Example 4: Mixed numbers
−3 1/21 − 2 1/14: both numbers pull to the left. Add 3 1/21 + 2 1/14: the whole numbers give 5, and 2/42 + 3/42 = 5/42. So the result is −5 5/42.
#example Example 5: Fractions and decimals
−2 1/2 + 50.75 − (−1.5): write the fraction as a decimal: −2.5. Then −2.5 + 50.75 = 48.25, and 48.25 + 1.5 = 49.75.
#example Example 6: Find a missing number
−3/22 + ___ = 1/11. The missing number is 1/11 − (−3/22). That is 2/22 + 3/22 = 5/22. Check: −3/22 + 5/22 = 2/22 = 1/11.
#example Example 7: Three sums, three letters
x + y = 1/22, y + z = −5/22 and x + z = 15/22. What is x + y + z?
1. Add all three equations. On the left side, each letter is there twice: 2x + 2y + 2z.
2. On the right side: 1/22 − 5/22 + 15/22 = 11/22 = 1/2.
3. So two times x + y + z is 1/2. Divide by 2: x + y + z = **1/4**.
You do not even need x, y and z alone.
#watch Watch out
Never add the denominators: 1/2 + 1/3 is not 2/5. Half a pizza and a third of a pizza are more than 2/5 of a pizza!
#check Check yourself
Estimate first. −51.2 + 40.7 is about −50 + 40, so the result must be near −10.
#sum Remember
- Write a subtraction as adding the opposite.
- Fractions need a common denominator.
- Look at the sign of each number, and not only at the sign between them.`,
  mdr: `
# Multiply and divide with signs
First find the sign, and then the number.
- Same signs: the product or the quotient is positive.
- Different signs: it is negative.
- More than two factors: count the negative ones. An odd number of them gives a negative product, an even number a positive one.
#example Example 1: Multiply fractions
−5/13 × 26/35: the signs are different, so the product is negative. Simplify before you multiply: 5 and 35 by 5, 26 and 13 by 13. 1/1 × 2/7 is left. The product is −2/7.
#example Example 2: Divide fractions
−3/13 ÷ (−9/26): the signs are equal, so the quotient is positive. Multiply by the reciprocal: 3/13 × 26/9 = 78/117 = 2/3.
#example Example 3: Mixed numbers
−2 1/13 × 1/27: write the mixed number as a fraction first. 2 1/13 = 27/13. Then 27/13 × 1/27 = 1/13, so the product is −1/13.
#example Example 4: Three factors
−2/13 × (−1/2) × (−13): three negative factors, so the product is negative. 2/13 × 1/2 = 1/13, and 1/13 × 13 = 1. So the product is −1.
#example Example 5: Find a missing factor
−4/13 × ___ = 8/39. Undo the multiplication with a division: 8/39 ÷ (−4/13). Different signs: negative. 8/39 × 13/4 = 104/156 = 2/3. The missing number is −2/3.
#example Example 6: Letters
x = −2/13, y = 13 and z = −5. What is x × y − z? Multiply first: −2/13 × 13 = −2. Then −2 − (−5) = −2 + 5 = 3.
#example Example 7: Go back from the end
A number is multiplied by −2/13. Then the product is divided by 4/5. The result is −5/26. What was the number?
1. Start at the end. The last step was a division by 4/5. Undo it: −5/26 × 4/5 = −20/130 = −2/13.
2. The first step was a multiplication by −2/13. Undo it: −2/13 ÷ (−2/13) = 1.
3. The number was **1**. Check: 1 × (−2/13) = −2/13, and −2/13 ÷ 4/5 = −2/13 × 5/4 = −5/26.
#watch Watch out
For a division, turn around only the second number. And do not mix up the rules: two minus signs make a positive **product**, but the **sum** of two negative numbers is negative.
#check Check yourself
Multiply the quotient by the divisor. You must get the first number again.
#sum Remember
- Sign first, then the number.
- Dividing is multiplying by the reciprocal.
- Undo the last step first.`,
  sri: `
# Which numbers are rational?
A number is **rational** if you can write it as a fraction of two integers. These are rational:
- integers and fractions,
- decimals that end, such as 0.45,
- decimals that repeat, such as 0.1̅ = 0.111…,
- roots of square numbers, such as √4 = 2.
These are **irrational**: roots of numbers that are not square numbers, multiples of π (but not 0), and decimals that never end and never repeat.
#example Example 1: Roots
√400 = 20, because 20 × 20 = 400. So √400 is rational. 401 is not a square number, so √401 is irrational.
#example Example 2: Roots of fractions and decimals
√(4/441) = 2/21, because both 4 and 441 are square numbers. And √0.0001 = 0.01, because 0.01 × 0.01 = 0.0001. Both are rational.
#example Example 3: A pattern is not enough
0.505005000… has a pattern: one more 0 each time. But no group of digits repeats, so it is irrational. 0.505050… repeats the group 50, so it is rational.
#example Example 4: Simplify first
60/12 looks like a fraction, but 60 ÷ 12 = 5. It is an integer. Always work out fractions and roots before you sort.
#example Example 5: Sums of roots
√400 + √441: take each root first. 20 + 21 = 41, a rational number. It is not √841, for √841 is only 29.
#example Example 6: How many of them?
How many of the roots √1, √2, √3, …, √30 are irrational? The square numbers up to 30 are 1, 4, 9, 16 and 25. So 5 roots are rational, and 30 − 5 = 25 are irrational.
#example Example 7: Only multiples
Look at √10, √20, √30, …, √1,000. Under the roots are the multiples of 10. How many of these numbers are rational?
1. The number under the root must be a square number **and** a multiple of 10.
2. If the square of a whole number is a multiple of 10, the whole number itself is a multiple of 10: 10² = 100, 20² = 400, 30² = 900.
3. 40² = 1,600 is too large. So exactly **three** numbers of the list are rational.
#watch Watch out
√ does not always mean irrational. Look under the root first!
#check Check yourself
Can you write the number as a fraction of two integers? If you can, it is rational. 2.75 = 275/100, so it is rational.
#sum Remember
- Ends or repeats: rational.
- Root of a square number: rational.
- π and roots of other whole numbers: irrational.`,
  vos: `
# Undo what was done to x
To **solve** an equation means: find the number that makes it true. An equation is like a scale in balance. You may do the same on both sides, and it stays in balance.
# The plan
1. Multiply out the parentheses.
2. Combine like terms.
3. Undo the addition or subtraction.
4. Undo the multiplication or division.
#example Example 1: Like terms
30x − 11 − 18x = 25. Combine the terms with x: 12x − 11 = 25. Add 11: 12x = 36. Divide by 12: x = 3.
#example Example 2: Parentheses
−10(2x + 3) = −50. Multiply out, and take the minus sign to both terms: −20x − 30 = −50. Add 30: −20x = −20. Divide by −20: x = 1.
#example Example 3: Two pairs of parentheses
10(x + 2) − 12(x − 1) = 20. Multiply out: 10x + 20 − 12x + 12 = 20. Look at the last term: −12 × (−1) = 12. Combine: −2x + 32 = 20. Subtract 32: −2x = −12. Divide by −2: x = 6.
#example Example 4: Fractions
1/10 x + 1/15 x = 5. Multiply every term by 30, the common denominator: 3x + 2x = 150. So 5x = 150 and x = 30.
#example Example 5: A fraction bar
(12x − 9)/5 = 3. The bar works like parentheses. Multiply both sides by 5: 12x − 9 = 15. So 12x = 24 and x = 2.
#example Example 6: Not x is asked
If 12x + 1 = 49, what is 20x − 3? First solve: 12x = 48, so x = 4. Then put it in: 20 × 4 − 3 = 77.
#example Example 7: Two equations, one solution
11x − 5 = 50 and 12(x − k) + 2x = 46 have the same solution. Which number is k?
1. Solve the first equation: 11x = 55, so x = 5.
2. Put 5 into the second one: 12(5 − k) + 10 = 46.
3. Subtract 10: 12(5 − k) = 36. Divide by 12: 5 − k = 3.
4. So k = **2**. Check: 12 × 3 + 10 = 46.
#watch Watch out
A minus sign in front of parentheses changes the sign of **every** term inside: −(x − 4) is −x + 4.
#check Check yourself
Put your solution into the equation you started with. Both sides must have the same value.
#sum Remember
- Make each side simple first.
- Then undo: first + and −, then × and ÷.
- Whatever you do, do it on both sides.`,
  wp2: `
# From the story to the equation
Say first what x is, with its unit: "x is the number of hours". Then translate the story piece by piece.
- An amount that is paid **once** is just a number.
- An amount **for each** hour, week or ticket is multiplied by x.
- "Off", "less" and "spends" mean subtract.
- Shared equally means divide.
#example Example 1: One step
A boat costs $95 an hour. The bill is $475. 95x = 475, so x = 475 ÷ 95 = 5 hours.
#example Example 2: A fee and an hourly price
A plumber takes $65 for the trip and $95 for each hour. The bill is $255. The $65 are paid only once: 95x + 65 = 255. Subtract 65: 95x = 190. Divide by 95: x = 2 hours.
#example Example 3: A discount
Three concert tickets cost $210 after a code took $30 off the total. 3x − 30 = 210. Add 30: 3x = 240. Divide by 3: one ticket is $80 without the code.
#example Example 4: Sharing
Five friends share a cabin equally. Leo also pays $12 for a map, and that makes $72 for Leo. x ÷ 5 + 12 = 72. Subtract 12: x ÷ 5 = 60. Multiply by 5: the cabin costs $300.
#example Example 5: An amount that goes down
Nora has 900 coins in a game and spends 75 every day. When are 300 coins left? 900 − 75x = 300. Subtract 900: −75x = −600. Divide by −75: x = 8 days.
#example Example 6: Choose the equation
"A phone costs $700: $100 now and the rest in 20 equal payments of p dollars." The payments are 20p, and together with the $100 they make the price: 20p + 100 = 700.
#example Example 7: Go back from the end
Zoe has $60 and saves the same amount every week for 4 weeks. Half of all the money goes for a tent, and $45 of the rest for a lamp. Now $95 is left. How much does Zoe save a week?
1. Before the lamp: $95 + $45 = $140.
2. That is half of all the money. All of it was 2 × $140 = $280.
3. Without the $60 at the start: $280 − $60 = $220, saved in 4 weeks.
4. $220 ÷ 4 = **$55** a week.
With an equation: (60 + 4x)/2 − 45 = 95.
#watch Watch out
Do not multiply a fee that is paid only once. And look at the order: in Example 7, the lamp is paid after the half is gone.
#check Check yourself
Tell the story again with your result. 4 weeks with $55 are $220, and $60 more are $280. Half is $140, minus $45 is $95. It fits.
#sum Remember
- Say what x is.
- Once: a number. For each: times x.
- Answer the question of the story, with its unit.`,
  tsl: `
# Two steps back
In a two-step equation, two things happened to x. Undo them in the **opposite order**. It is like shoes and socks: you put the socks on first, but you take the shoes off first.
#example Example 1: First times, then plus
12x + 31 = 79. x was multiplied by 12, and then 31 was added. Undo the 31 first: 12x = 48. Then divide by 12: x = 4.
#example Example 2: First plus, then divided
(x + 31)/12 = 3. Here the addition came first. Undo the division first: x + 31 = 36. Then subtract 31: x = 5.
#example Example 3: The term with x comes second
50 − 12x = 86. Subtract 50 on both sides: −12x = 36. The minus sign belongs to 12x! Divide by −12: x = −3.
#example Example 4: The solution is a fraction
12x + 5 = 14. Subtract 5: 12x = 9. Divide by 12: x = 9/12 = 3/4. Check: 12 × 3/4 = 9, and 9 + 5 = 14.
#example Example 5: Fractions in the equation
1/12 x + 2/3 = 5/4. Multiply every term by 12: x + 8 = 15. So x = 7.
#example Example 6: Same solution?
Two equations are **equivalent** if they have the same solution. 12x + 1 = 25 and 11x − 4 = 18: the first gives 12x = 24 and x = 2, the second gives 11x = 22 and x = 2. They are equivalent.
#example Example 7: One solution from another
The solution of ax + 13 = 97 is 4 greater than the solution of 12y − 35 = 1. Which number is a?
1. Solve the second equation: 12y = 36, so y = 3.
2. "4 greater": x = 3 + 4 = 7.
3. Put 7 into the first equation: a × 7 + 13 = 97, so a × 7 = 84.
4. Divide by 7: a = **12**.
#watch Watch out
12x is a **product**. To undo it, divide by 12. Do not subtract 12.
#check Check yourself
Put the solution in, and do both steps forward: 12 × 4 = 48, and 48 + 31 = 79. It is right.
#sum Remember
- Undo the last step first.
- The sign in front of a term belongs to the term.
- Divide the whole side, not only one part of it.`,
  atl: `
# Tiles for an equation
A long blue tile stands for x, and a small yellow one for 1. Red tiles are their opposites: −x and −1. Two rows with the same value show an equation. You may put the same tiles into both rows, or take the same tiles out of both.
#example Example 1: Read the rows
On the left are two x tiles and one 1. On the right are five 1 tiles. So the rows show 2x + 1 = 5.
#example Example 2: Take away
Take one 1 out of each row: 2x = 4. Two x tiles are as long as four 1 tiles. So one x tile is as long as two of them: x = 2.
#example Example 3: Red tiles
Three x tiles and two red −1 tiles show 3x − 2. A red tile counts less than 0, so it is a "minus".
#example Example 4: Zero pairs
x and −x together are 0, and 1 and −1 together are 0, too. Such a **zero pair** may be taken away or put in. A row with four x tiles, one −x and three 1 tiles is the same as 3x + 3.
#example Example 5: Clear a tile
In 3x + 1 = −x + 9, there is a red x tile on the right. Put one blue x tile into both rows. On the right, it makes a zero pair: 4x + 1 = 9. Then take away a 1: 4x = 8, so x = 2.
#example Example 6: Equal groups
Three x tiles and six 1 tiles can be put into 3 equal groups: x + 2 in each. So 3x + 6 is the same as 3(x + 2).
#example Example 7: The value of a row
The rows show 4x − 1 = 2x + 5. What is the value of each row?
1. Take two x tiles out of both rows: 2x − 1 = 5.
2. Put a 1 into both rows: 2x = 6. So x = 3.
3. Now put 3 into a row: 4 × 3 − 1 = 11. The other row: 2 × 3 + 5 = 11.
Each row has the value **11**. Both must be equal, so you can check your work.
#watch Watch out
Whatever you do in one row, do it in the other one, too. And never mix the tiles: an x tile and a 1 tile do not make a pair.
#check Check yourself
Put your number in for every x tile. Then count both rows. They must have the same value.
#sum Remember
- Blue and yellow count plus, red counts minus.
- A zero pair is 0.
- Take away or add the same tiles on both sides.`,
  vb2: `
# x on both sides
Sometimes x stands on both sides of an equation. Then bring all terms with x to one side, and all numbers to the other side.
# The plan
1. Multiply out and combine like terms, each side alone.
2. Add or subtract a term with x on both sides, so that x is left on one side only.
3. Solve the two-step equation that is left.
#example Example 1: Subtract the smaller term
15x + 11 = 12x + 20. Subtract 12x on both sides: 3x + 11 = 20. Subtract 11: 3x = 9. So x = 3.
#example Example 2: A negative term
12x − 30 = −3x + 60. There is −3x on the right, so **add** 3x on both sides: 15x − 30 = 60. Add 30: 15x = 90. So x = 6.
#example Example 3: Parentheses on both sides
10(x − 2) = 7(x + 4). Multiply out: 10x − 20 = 7x + 28. Subtract 7x: 3x − 20 = 28. Add 20: 3x = 48. So x = 16.
#example Example 4: Combine first
20x − 6x + 1 = 11x + 2x + 9. Each side alone: 14x + 1 = 13x + 9. Subtract 13x: x + 1 = 9. So x = 8.
#example Example 5: Fractions
1/10 x + 2 = 1/15 x + 3. Multiply **every** term by 30: 3x + 60 = 2x + 90. Subtract 2x: x + 60 = 90. So x = 30.
#example Example 6: Find a missing number
11(x − k) = 10x + 10 has the solution x = 32. What is k? Put 32 in. The right side is 10 × 32 + 10 = 330. So 11(32 − k) = 330. Divide by 11: 32 − k = 30. So k = 2.
#example Example 7: Words that compare
For which number x is the value of 11(x − 3) exactly 13 greater than the value of 9(x + 2)?
1. The first value is the greater one. The second value and 13 more are equal to it: 11(x − 3) = 9(x + 2) + 13.
2. Multiply out: 11x − 33 = 9x + 18 + 13, so 11x − 33 = 9x + 31.
3. Subtract 9x and add 33: 2x = 64, so x = **32**.
4. Check: 11 × 29 = 319 and 9 × 34 = 306. And 319 − 306 = 13.
#watch Watch out
"13 greater" does not mean: add 13 to the greater side. Put the 13 on the side of the **lesser** value, so that both sides are equal.
#check Check yourself
Put your number into both sides of the first line, each side alone. They must have the same value.
#sum Remember
- Tidy each side first.
- Then bring x to one side, and the numbers to the other.
- Do every step on both sides.`,
  nos: `
# One solution, none, or all numbers
Not every equation with x has exactly one solution. Multiply out, and compare the two sides.
- The numbers in front of x are **different**: exactly one solution.
- They are equal, but the numbers without x are different: **no solution**.
- Everything is equal: **infinitely many solutions**. Every number x makes it true.
#example Example 1: Exactly one solution
20x + 5 = 11x + 5. The factors 20 and 11 are different. Subtract 11x and 5: 9x = 0, so x = 0. Zero is a solution like every other number!
#example Example 2: No solution
20(x + 1) = 20x + 7. Multiply out: 20x + 20 = 20x + 7. Subtract 20x: 20 = 7. That is never true, so no number solves the equation.
#example Example 3: Infinitely many solutions
20(x + 1) − 5 = 20x + 15. Multiply out and combine: 20x + 15 = 20x + 15. Both sides are the same. Every number is a solution.
#example Example 4: Combine before you compare
15x − 4 + 6x = 21x − 4. On the left, 15x + 6x = 21x. So the left side is 21x − 4, the same as the right side: infinitely many solutions.
#example Example 5: Letters for numbers
ax + 30 = 20x + 30, and a is not 20. The factors of x are different, so there is exactly one solution: x = 0.
#example Example 6: A square that cancels
x(x + 20) = x² + 18x + 40. Multiply out: x² + 20x = x² + 18x + 40. The x² is on both sides and cancels. 20x = 18x + 40 is left, so 2x = 40 and x = 20. There is exactly one solution.
#example Example 7: One letter in two places
k stands for a fixed number in kx + 200 = 20x + 10k. Which numbers x solve it?
1. Ask first: when are the factors of x equal? For k = 20.
2. For k = 20 the equation is 20x + 200 = 20x + 200. Every number x solves it.
3. For every other k the factors are different, so there is exactly one solution.
Now change one number: kx + 201 = 20x + 10k. For k = 20, 201 = 200 is left. That is never true, so then no number x solves it. For every other k there is still exactly one solution.
#watch Watch out
"0 = 0" does not mean that x is 0. It means that the equation is true for every x. And "x = 0" is **one** solution, not none.
#check Check yourself
Try two numbers, for example x = 0 and x = 1. If both make the equation true, every number does.
#sum Remember
- Different factors of x: one solution.
- Equal factors, different numbers: none.
- Both sides the same: infinitely many.`,
  vw3: `
# Two amounts that become equal
Many stories compare two amounts, and both depend on the same x: two prices, two ages, two perimeters. Write one expression for each amount. Then write = between them.
#example Example 1: Costs and sales
Lin makes candles. The tools cost $96, and each candle costs $4. Each one sells for $12. When are all costs covered? The sales are 12x, and the costs 4x + 96. 12x = 4x + 96, so 8x = 96 and x = 12 candles.
#example Example 2: Number words
"8 times the sum of a number and 3 is 44 more than 3 times the number." The sum comes first, so it needs parentheses: 8(n + 3) = 3n + 44. Multiply out: 8n + 24 = 3n + 44. So 5n = 20 and n = 4.
#example Example 3: Something changes hands
Ada has 5 times as many stickers as Ben. If Ada gives Ben 40, both have the same number. Ben has x: 5x − 40 = x + 40. **Both** sides change! 4x = 80, so x = 20. Ada has 100.
#example Example 4: The first ones are free
Club A costs $20 a visit. Club B costs $150 a year, the first 3 visits are free, and each one after that costs $15. The paid visits are x − 3: 20x = 150 + 15(x − 3). Multiply out: 20x = 105 + 15x. So 5x = 105 and x = 21 visits.
#example Example 5: Equal perimeters
A square has the side length 2x + 1, and an equilateral triangle the side length 3x. 4(2x + 1) = 3 × 3x gives 8x + 4 = 9x, so x = 4. The side of the square is 2 × 4 + 1 = 9. Read carefully what is asked: x or the side?
#example Example 6: Consecutive numbers
Three consecutive even integers are n, n + 2 and n + 4. Four times the first one is 70 more than the sum of the other two: 4n = (n + 2) + (n + 4) + 70. So 4n = 2n + 76, 2n = 76 and n = 38.
#example Example 7: Ages
Omar's uncle is 6 times as old as Omar today. In 32 years, the uncle will be only twice as old as Omar. How old is the uncle today?
1. Today: Omar is x, and the uncle is 6x.
2. In 32 years, **both** are 32 years older: x + 32 and 6x + 32.
3. Then the uncle is twice as old: 6x + 32 = 2(x + 32) = 2x + 64.
4. 4x = 32, so x = 8. The uncle is 6 × 8 = **48** years old.
#watch Watch out
x is not always the answer. In Example 7, x is Omar's age, but the question asks for the uncle's.
#check Check yourself
Test the story: in 32 years, Omar is 40 and the uncle is 80. That is twice as much.
#sum Remember
- One expression for each amount, and = between them.
- Ask: do both sides change?
- Read the question again at the end.`,
  emr: `
# One plan for every linear equation
All linear equations can be solved with the same plan. Leave out the steps that you do not need.
1. Clear fraction bars and decimals: multiply **every** term on both sides by the same number.
2. Multiply out the parentheses, and combine like terms.
3. Bring the terms with x to one side.
4. Bring the numbers to the other side.
5. Divide by the number in front of x.
#example Example 1: A fraction bar
(11x − 1)/8 = 4. Multiply by 8: 11x − 1 = 32. Add 1: 11x = 33. So x = 3.
#example Example 2: A minus sign in front
50 − 11(x + 2) = 6. Multiply out with the minus sign: 50 − 11x − 22 = 6. Combine: 28 − 11x = 6. So −11x = −22 and x = 2.
#example Example 3: Decimals
0.12x + 0.5 = 0.07x + 0.8. Multiply every term by 100: 12x + 50 = 7x + 80. So 5x = 30 and x = 6.
#example Example 4: A bar on one side only
(11x + 10)/3 = 3x + 6. Multiply **both** sides by 3, and the whole right side: 11x + 10 = 9x + 18. So 2x = 8 and x = 4.
#example Example 5: Is this step allowed?
From −11(x − 2) = 5x + 54 you get −11x + 22 = 5x + 54. Then you may add 11x on both sides: 22 = 16x + 54. All of these equations have the same solution, x = −2.
#example Example 6: Compare solutions
11x = 44, 12x + 1 = 25 and 13x − 3 = 10 have the solutions 4, 2 and 1. To find the greatest one, solve them all. The size of the numbers in an equation tells you nothing.
#example Example 7: Two fraction bars
(2x + 6)/10 − (x − 8)/6 = 3. Which number is x?
1. The common denominator is 30. Multiply every term by 30: 3(2x + 6) − 5(x − 8) = 90.
2. Multiply out: 6x + 18 − 5x + 40 = 90. Look: −5 × (−8) is +40.
3. Combine: x + 58 = 90. So x = **32**.
4. Check: 70 ÷ 10 = 7 and 24 ÷ 6 = 4, and 7 − 4 = 3.
#watch Watch out
A fraction bar works like parentheses. In "− (x − 8)/6", the minus sign belongs to x **and** to −8. So write the parentheses when you clear the bar.
#check Check yourself
Put the number into the first line, and not into a later one. A mistake in an early step shows only there.
#sum Remember
- First clear the bars, then the parentheses.
- Every term gets the same factor.
- A minus sign in front changes every sign.`,
  cno: `
# You choose the number of solutions
Now you make the equations yourself. Multiply out both sides, and look at two things: the factors of x, and the numbers without x.
- For **infinitely many** solutions, both must be equal.
- For **no** solution, the factors of x are equal, but the numbers are different.
- For **exactly one** solution, the factors of x must be different.
#example Example 1: Infinitely many solutions
13(x + 2) = 13x + k is true for every x. Multiply out: 13x + 26 = 13x + k. So k = 26.
#example Example 2: No solution
kx + 5 = 13(x + 2) has no solution. The right side is 13x + 26. The factors must be equal: k = 13. And 5 = 26 is never true, so it fits.
#example Example 3: Fill the parentheses
26x + 39 = 13(___) is true for every x. Divide each term by 13: 26x ÷ 13 = 2x and 39 ÷ 13 = 3. So 2x + 3 belongs in the parentheses. With 2x + 4 there would be no solution.
#example Example 4: Change one number
13(x + 2) = 13x + 26 is always true. If you change 26 to 27, there is no solution. If you change 13x to 14x, there is exactly one.
#example Example 5: k with parentheses
k(x + 3) = 13x + 39. For k = 13, the left side is 13x + 39, too. So for k = 13 every number is a solution.
#example Example 6: k and a number
(k + 4)x + 1 = 13x + 2 has one solution for every k except one. Without a solution, the factors are equal: k + 4 = 13. So the exception is k = 9.
#example Example 7: Two missing numbers
a(3x − 5) + 2x = 35x + b is true for every number x. What is a + b?
1. Multiply out: 3ax − 5a + 2x. On the left, the factor of x is 3a + 2.
2. It must be 35: 3a + 2 = 35, so 3a = 33 and a = 11.
3. The numbers without x must be equal, too: b = −5 × 11 = −55.
4. So a + b = 11 − 55 = **−44**.
#watch Watch out
Do not compare the number in the parentheses with the number on the other side before you multiply out.
#check Check yourself
Put your numbers in, and try x = 0 and x = 1. For "every x", both must work. For "no solution", none may work.
#sum Remember
- First multiply out, then compare.
- Same factor of x: none or infinitely many.
- Two missing numbers need two comparisons.`,
  csl: `
# Every line has a reason
Each line of a solution follows from the line before it. The reasons have names:
- **Distributive property:** multiply out parentheses, a(b + c) = ab + ac.
- **Addition, Subtraction, Multiplication, Division property of equality:** do the same on both sides.
- Combining like terms makes one side shorter, but changes nothing else.
#example Example 1: Name the step
From 12(x + 1) = 60 to 12x + 12 = 60: the parentheses are multiplied out. That is the distributive property.
#example Example 2: Name the next step
From 12x + 12 = 60 to 12x = 48: 12 is subtracted on both sides. That is the subtraction property of equality.
#example Example 3: A hidden number
Line 1 is 13x + 20 − 2x = 75, and line 2 is ?x + 20 = 75. Like terms were combined: 13 − 2 = 11. The hidden number is 11.
#example Example 4: A hidden line
Line 1 is 11(x − 2) = 7x + 10, and line 3 is 4x − 22 = 10. What was line 2? Multiply out: 11x − 22 = 7x + 10. Now line 3 fits: 7x was subtracted on both sides.
#example Example 5: Find the first mistake
Line 1: −11(x − 3) = 55. Line 2: −11x − 33 = 55. Line 3: −11x = 88. Line 4: x = −8. Lines 3 and 4 follow from the line before. But −11 × (−3) is +33, so the first mistake is in line 2.
#example Example 6: Clear the fractions
Line 1 is 1/10 x + 3 = 1/5 x, and line 2 is x + 30 = ?x. Every term was multiplied by 10: 10 × 1/5 = 2. The hidden number is 2.
#example Example 7: Only the first and the last line
Line 1: 11(x − ?) + 6 = 10x + 4. Last line: x = 20. Which number is hidden?
1. x = 20 is the solution, so it must make line 1 true. Put it in.
2. The right side: 10 × 20 + 4 = 204.
3. So 11(20 − ?) + 6 = 204. Subtract 6: 11(20 − ?) = 198.
4. Divide by 11: 198 ÷ 11 = 18. So 20 − ? = 18, and the hidden number is **2**.
#watch Watch out
A line can be false and still follow from the line before it. Always compare a line with the one right before it.
#check Check yourself
Put the last line's solution into every line. The first line where it does not fit shows you where a mistake was made.
#sum Remember
- What happened on both sides? That is the name of the property.
- All correct lines have the same solution.`,
  rme: `
# Solve for a letter
A formula such as A = lw can be solved for any of its letters. The other letters are just numbers that you do not know yet. Use the same steps as in an equation with numbers.
#example Example 1: A product
V = lwh, solve for w. w is multiplied by lh. Divide both sides by lh: w = V/(lh).
#example Example 2: A fraction in front
T = 1/5 ab, solve for a. First multiply by 5: 5T = ab. Then divide by b: a = 5T/b.
#example Example 3: Two steps
W = C + nr, solve for r. Undo the addition first: W − C = nr. Then divide the **whole** side by n: r = (W − C)/n.
#example Example 4: An equation with x and y
20x + 4y = 28, solve for y. Subtract 20x: 4y = −20x + 28. Divide every term by 4: y = −5x + 7.
#example Example 5: Parentheses
B = 5(c + d), solve for c. Divide by 5: B/5 = c + d. Subtract d: c = B/5 − d. You may also multiply out first. Then you get c = (B − 5d)/5, and that has the same value.
#example Example 6: The letter is there twice
ax + b = cx, solve for x. Bring both terms with x to one side: ax − cx = −b. Now **factor out** x: x(a − c) = −b. Divide by the parentheses: x = −b/(a − c), or x = b/(c − a).
#example Example 7: In the numerator and in the denominator
Solve y = (10x + 3)/(x − 11) for x.
1. Multiply both sides by x − 11: y(x − 11) = 10x + 3.
2. Multiply out: xy − 11y = 10x + 3.
3. Bring all terms with x to the left, and all others to the right: xy − 10x = 11y + 3.
4. Factor out x: x(y − 10) = 11y + 3.
5. Divide: x = (11y + 3)/(y − 10).
Test it with numbers: for x = 12, y is 123/1 = 123. And (11 × 123 + 3)/(123 − 10) = 1,356/113 = 12. It fits.
#watch Watch out
x may stand only on one side at the end. "x = (b + cx)/a" is not solved for x, because there is still an x on the right.
#check Check yourself
Choose easy numbers for the letters. Work out the formula, and then your new one. You must get back the number you started with.
#sum Remember
- Treat letters like numbers.
- Undo in the opposite order.
- x in two terms: bring them together, and factor out.`,
  rtw: `
# Distance = rate × time
The **rate** is the speed. With the same speed all the time, d = rt. From this you get t = d/r and r = d/t. In stories with two parts, write one expression for each part.
#example Example 1: Toward each other
Two drivers are {594 km|417 miles} apart and drive toward each other, at {95 and 103 km/h|67 and 72 mph}. The distances add up: {95t + 103t = 594|67t + 72t = 417}. So {198t = 594|139t = 417} and t = 3 hours.
#example Example 2: Catching up
A jogger runs at {12 km/h|6 mph}. A cyclist is {27 km|24 miles} behind and rides at {21 km/h|14 mph}. Both end at the same place: {21t = 12t + 27|14t = 6t + 24}. So {9t = 27|8t = 24} and t = 3 hours.
#example Example 3: A later start
A truck leaves at {65 km/h|45 mph}. Two hours later, a car follows at {91 km/h|63 mph}. If the car drives t hours, the truck drives t + 2 hours. {91t = 65(t + 2)|63t = 45(t + 2)}, so {26t = 130 and t = 5|18t = 90 and t = 5} hours.
#example Example 4: Two speeds on one trip
A trip of {500 km|345 miles} takes 6 hours: t hours at {100 km/h|65 mph}, and the rest at {50 km/h|35 mph}. The rest is 6 − t hours: {100t + 50(6 − t) = 500|65t + 35(6 − t) = 345}. So {50t + 300 = 500 and t = 4|30t + 210 = 345 and t = 4.5} hours.
#example Example 5: With and against the wind
A plane flies s {km/h|mph} without wind. The wind has {60 km/h|40 mph}. With it, the plane needs 4 hours, and back against it 5 hours. The way is the same: {4(s + 60) = 5(s − 60)|4(s + 40) = 5(s − 40)}. So {4s + 240 = 5s − 300 and s = 540|4s + 160 = 5s − 200 and s = 360}.
#example Example 6: Average speed
You drive {240 km|120 miles} at {120 km/h|60 mph} and back at {80 km/h|40 mph}. That takes 2 hours there and 3 hours back. The average speed is the whole distance divided by the whole time: {480 ÷ 5 = 96 km/h|240 ÷ 5 = 48 mph}. It is not the number in the middle, because you drive longer at the slower speed.
#example Example 7: At what time do they meet?
Two towns are {415 km|295 miles} apart. Ida leaves one town at 8:15 at {70 km/h|50 mph}. Max leaves the other town at 9:45 and comes toward Ida at {85 km/h|60 mph}.
1. From 8:15 to 9:45 are 1.5 hours. Ida drives alone: {70 × 1.5 = 105 km|50 × 1.5 = 75 miles}.
2. So {415 − 105 = 310 km|295 − 75 = 220 miles} are left.
3. From now on both drive: {70 + 85 = 155 km|50 + 60 = 110 miles} each hour.
4. {310 ÷ 155|220 ÷ 110} = 2 hours. 2 hours after 9:45, they meet at **11:45**.
#watch Watch out
Count the time from the right moment. In Example 7, the 2 hours start when both are on the road, and not when Ida leaves.
#check Check yourself
Work out both distances with your time. Do they give the whole distance, or the same place?
#sum Remember
- Toward each other: add the distances.
- Catching up: the distances are equal.
- A later start means less time.`,
  sms: `
# An inequality with more steps
An inequality such as 3x + 5 > 20 has many solutions, often a whole part of the number line. You solve it with the same steps as an equation. Only **one** thing is new: if you multiply or divide both sides by a **negative** number, turn the sign around.
# Why does the sign turn?
2 < 5 is true. Multiply both sides by −1: −2 and −5. On the number line, −2 is to the right of −5. So −2 > −5.
#example Example 1: x on both sides
11x − 7 > 2x + 20. Subtract 2x: 9x − 7 > 20. Add 7: 9x > 27. Divide by 9: x > 3. The sign stays.
#example Example 2: Divide by a negative number
2x + 9 ≤ 11x + 36. Subtract 11x: −9x + 9 ≤ 36. Subtract 9: −9x ≤ 27. Divide by −9, and turn the sign: x ≥ −3.
#example Example 3: Parentheses
10(x − 2) − 5 < −45. Multiply out: 10x − 20 − 5 < −45. Combine: 10x − 25 < −45. Add 25: 10x < −20. So x < −2. The −45 is negative, but you divide by +10. So the sign does not turn.
#example Example 4: Fractions
1/10 x + 1 ≥ 1/5 x + 4. Multiply every term by 10: x + 10 ≥ 2x + 40. Subtract 2x: −x + 10 ≥ 40. So −x ≥ 30 and x ≤ −30.
#example Example 5: The least or the greatest integer
What is the least integer with 20x > 110? Divide: x > 5.5. The least integer that fits is 6. For x > 5, it would be 6, too, because 5 itself does not fit.
#example Example 6: x cancels
10(x + 1) > 10x + 3. Multiply out: 10x + 10 > 10x + 3. Subtract 10x: 10 > 3. That is always true, so every number is a solution. With "10 < 3", no number would be a solution.
#example Example 7: How many do not fit?
How many positive integers x are **not** solutions of 12(x − 2) ≥ 10x + 30?
1. Multiply out: 12x − 24 ≥ 10x + 30.
2. Subtract 10x and add 24: 2x ≥ 54, so x ≥ 27.
3. 27 is a solution, because the sign is ≥. So the positive integers that do not fit are 1, 2, …, 26.
4. That makes **26** numbers.
#watch Watch out
Only multiplying or dividing by a negative number turns the sign. Subtracting a number does not.
#check Check yourself
Test two numbers in the first line: one that should fit, and one that should not.
#sum Remember
- The same steps as in an equation.
- Divide by a negative number: turn the sign.
- x cancels: every number, or none.`,
  gms: `
# From the steps to the graph
First solve the inequality until x stands alone on the left. Then draw the graph:
- The **circle** is at the number. It is open for < and >, because the number itself is no solution. It is closed for ≤ and ≥.
- The **arrow** points to the right for > and ≥, and to the left for < and ≤.
#example Example 1: Solve and draw
11x − 4 > 2x + 14. Subtract 2x and add 4: 9x > 18, so x > 2. The circle at 2 is open, and the arrow points to the right.
#example Example 2: The sign turns
5x + 1 ≥ 16x + 34. Subtract 16x and 1: −11x ≥ 33. Divide by −11, and turn the sign: x ≤ −3. The circle is closed, and the arrow points to the left.
#example Example 3: Read it from x
−4 < x is the same as x > −4. If x stands on the right, read the line from x. Then the sign and the arrow point the same way.
#example Example 4: From the graph back
Which inequality belongs to "open circle at −1, arrow to the right"? Solve each one, and compare: 13x + 20 > 7 gives 13x > −13, so x > −1. It fits. 13x + 20 ≥ 7 has a closed circle.
#example Example 5: Is the graph right?
For 14x < 10x − 20, a graph shows an open circle at −5 and an arrow to the right. Solve: 4x < −20, so x < −5. You divide by +4, so the sign does not turn. The arrow must point to the left.
#example Example 6: A missing number
A graph belongs to 12x + a ≤ 2x + 25, and its circle is at 2. At the circle, both sides are **equal**: 24 + a = 4 + 25. So a = 5.
#example Example 7: The factor of x is missing
The graph of kx + 20 > 3x + 65 has an open circle at −5 and an arrow to the left. Which number is k?
1. At the circle, both sides are equal. Put −5 in: the right side is −15 + 65 = 50.
2. So k × (−5) + 20 = 50, and k × (−5) = 30. That gives k = **−6**.
3. Does the arrow fit? Subtract 3x: −9x + 20 > 65, so −9x > 45 and x < −5. Yes: the sign turns, and the arrow points to the left.
#watch Watch out
Do not look at the sign in the first line to draw the arrow. Look at the last line, where x stands alone.
#check Check yourself
Choose a number under the arrow, and put it into the first line. It must make it true. 0 is often the easiest one.
#sum Remember
- < and >: open circle. ≤ and ≥: closed circle.
- At the circle, both sides are equal.`,
  wms: `
# Say it with an inequality
Some words call for an inequality:
- "At least 50" means 50 or more: ≥ 50.
- "At most 50" means 50 or less: ≤ 50.
- "More than", "over", "cheaper", "less than": > or <.
Say what x is, write the expression, and solve. Then read the question again: often only whole numbers make sense.
#example Example 1: Which offer is cheaper?
Park A costs $10 a year and $9 a visit. Park B costs $60 a year and $2 a visit. When is B cheaper? 60 + 2x < 10 + 9x, so 50 < 7x and x > 50/7. That is a little more than 7. So B is cheaper from 8 visits on.
#example Example 2: An average
Three test scores are 90, 84 and 91. What must the fourth be for an average of at least 90? (265 + x)/4 ≥ 90. Multiply by 4: 265 + x ≥ 360, so x ≥ 95.
#example Example 3: Money that must be left
Noah has $100, pays $30 for a ticket, and buys x snacks for $6 each. At least $20 must be left. 100 − 30 − 6x ≥ 20. The ticket is paid once, so it has no x.
#example Example 4: A profit
A club spends $90 on a stand and $3 on each cake. It sells each cake for $8 and wants a profit of at least $100. Sales minus costs: 8x − 3x − 90 ≥ 100. So 5x ≥ 190 and x ≥ 38 cakes.
#example Example 5: Included in the price
A garden party costs $300 for up to 40 guests, and $6 for each guest after that. How many guests can come for $450? The extra guests are x − 40: 300 + 6(x − 40) ≤ 450. So 6(x − 40) ≤ 150, x − 40 ≤ 25 and x ≤ 65.
#example Example 6: The sign turns
Ivy has 300 coins in a game and spends 40 a day. Max has 210 coins and spends 20 a day. When does Ivy have less than Max? 300 − 40x < 210 − 20x. Add 20x and subtract 300: −20x < −90. Divide by −20, and turn the sign: x > 4.5. So after 5 full days Ivy has less.
#example Example 7: Two shops, one budget
Shop A sells lamps at $21 each. Shop B takes $44 for delivery and $17 for each lamp. You have $380. How many more lamps do you get at shop B?
1. Shop A: 21x ≤ 380, so x ≤ 18.09…. That makes 18 lamps.
2. Shop B: 44 + 17x ≤ 380, so 17x ≤ 336 and x ≤ 19.76…. That makes 19 lamps, not 20.
3. 19 − 18 = **1 lamp** more.
Round down in each shop first, and subtract at the end.
#watch Watch out
"At least" sounds small, but it means ≥. And for whole things, do not round as usual: ask whether the next number still fits.
#check Check yourself
Test your number and its neighbor in the story. 19 lamps cost $44 + $323 = $367. 20 lamps cost $384: too much.
#sum Remember
- At least: ≥. At most: ≤.
- Paid once: no x.
- Whole things need a whole number.`,
  sts: `
# Two steps, and watch the sign
Undo what was done to x, the last step first. If you multiply or divide by a **negative** number, turn the sign around.
#example Example 1: Subtract, then divide
12x + 5 < 53. Subtract 5: 12x < 48. Divide by 12: x < 4.
#example Example 2: The sign turns
−12x + 5 < 53. Subtract 5: −12x < 48. Divide by −12, and turn the sign: x > −4.
#example Example 3: A fraction bar
(x − 4)/12 ≥ 2. The bar comes last, so undo it first. Multiply by 12: x − 4 ≥ 24. Add 4: x ≥ 28. You multiply by a positive number, so the sign stays.
#example Example 4: The solution is a fraction
12x − 1 ≤ 8. Add 1: 12x ≤ 9. Divide by 12: x ≤ 3/4. An inequality can have a fraction at its border.
#example Example 5: The factor is a fraction
−1/12 x + 3 > 5. Multiply every term by 12: −x + 36 > 60. Subtract 36: −x > 24. Multiply by −1, and turn the sign: x < −24.
#example Example 6: From the solutions back
12x + a ≥ 50 has the solutions x ≥ 3. Which number is a? At the border x = 3, both sides are equal: 36 + a = 50. So a = 14.
#example Example 7: Exactly so many solutions
Exactly 4 positive integers are solutions of −10x + a ≥ 7. What is the greatest integer a for which this is true?
1. The sign turns here, so the solutions are the numbers up to a border. The 4 positive integers are 1, 2, 3 and 4.
2. 4 must fit: −40 + a ≥ 7, so a ≥ 47.
3. 5 must **not** fit: −50 + a < 7, so a < 57.
4. So a goes from 47 to 56. The greatest one is **56**.
#watch Watch out
"−12x < 48" has a minus sign on the left side. Divide by −12, and not by 12. Then the sign turns.
#check Check yourself
Test one number from your solution in the first line. For x > −4 try x = 0: 0 + 5 < 53 is true.
#sum Remember
- Undo + and − first. They never turn the sign.
- Then × and ÷. A negative number turns the sign.
- At the border, both sides are equal.`,
  gts: `
# Circle and arrow
The graph of an inequality has a circle and an arrow. The circle is at the **border**, the number where both sides are equal. It is closed if this number is a solution (≤, ≥), and open if it is not (<, >). The arrow covers all the other solutions.
#example Example 1: Solve and draw
11x + 8 ≤ 30. Subtract 8: 11x ≤ 22. So x ≤ 2. Closed circle at 2, arrow to the left.
#example Example 2: The sign turns
−11x + 8 ≤ 30. Subtract 8: −11x ≤ 22. Divide by −11: x ≥ −2. Closed circle at −2, arrow to the right.
#example Example 3: A fraction at the border
12x − 7 > 11. Add 7: 12x > 18. So x > 3/2. On the number line, 3/2 is in the middle between 1 and 2.
#example Example 4: Which inequality fits?
The graph has an open circle at 4 and an arrow to the left: x < 4. −11x + 50 > 6 fits: −11x > −44, so x < 4. But 11x − 50 > −6 gives x > 4.
#example Example 5: What is wrong?
For −13x < 26, a graph shows an open circle at −2 and an arrow to the left. Divide by −13: x > −2. The circle is right, but the arrow must point to the right.
#example Example 6: A missing number
The graph of 11x + a < 40 has its circle at 3. At the circle, both sides are equal: 33 + a = 40. So a = 7.
#example Example 7: The right side changes
The graph of −8x + 11 ≥ c has its circle at 3. Now the right side gets 32 greater: −8x + 11 ≥ c + 32. Where is the circle now?
1. At the old circle, both sides are equal: c = −24 + 11 = −13.
2. The new right side is −13 + 32 = 19.
3. −8x + 11 = 19 gives −8x = 8, so x = −1. The circle is now at **−1**.
Shorter: 32 ÷ (−8) = −4, so the circle moves 4 to the left, from 3 to −1.
#watch Watch out
The circle does not move by 32. x is multiplied by −8, so a small step of x changes the left side a lot.
#check Check yourself
Put the number at the circle into the inequality. Both sides must have exactly the same value.
#sum Remember
- Border: both sides are equal.
- Open for < and >, closed for ≤ and ≥.
- Draw the arrow from the last line.`,
  wig: `
# Two inequalities in one graph
A **compound inequality** joins two inequalities.
- With **and**, both parts must be true. The graph is a line between two circles.
- With **or**, one true part is enough. The graph has two arrows that go outward.
#example Example 1: Between
Open circle at −2, closed circle at 3, and a line between them. x is greater than −2 **and** at most 3. Shorter: −2 < x ≤ 3.
#example Example 2: Outside
Closed circle at −2 with an arrow to the left, open circle at 3 with an arrow to the right. No number can be in both arrows, so it is **or**: x ≤ −2 or x > 3.
#example Example 3: Each circle has its own sign
An open circle means < or >. A closed one means ≤ or ≥. In Example 1, −2 is not in the graph, so it is −2 < x. But 3 is in the graph, so it is x ≤ 3.
#example Example 4: Two inequalities for one line
−2 < x ≤ 3 is short for: x > −2 and x ≤ 3. "x < −2 and x > 3" would be empty: no number is less than −2 and greater than 3 at the same time.
#example Example 5: Solve first
Which graph has 4 < 10x + 24 ≤ 54? Subtract 24 in all three parts: −20 < 10x ≤ 30. Divide by 10: −2 < x ≤ 3. It is the graph of Example 1.
#example Example 6: Solve both parts
x − 11 ≤ −13 or 10x > 30. The first part gives x ≤ −2, the second x > 3. It is the graph of Example 2.
#example Example 7: Two missing numbers
This graph goes from −2 to 3, with two closed circles. It is the graph of a ≤ −7x + 2 ≤ b. What is b?
1. Put the two ends into the middle part. For x = −2: −7 × (−2) + 2 = 16. For x = 3: −7 × 3 + 2 = −19.
2. The middle goes from −19 to 16. So a = −19 and b = **16**.
The factor −7 is negative. So the greatest value belongs to the **least** x.
#watch Watch out
Never write 3 < x < −2 for two arrows. That would mean: greater than 3 and less than −2.
#check Check yourself
Test three numbers: one to the left of both circles, one between them, one to the right. Each must give the same result in the graph and in the inequality.
#sum Remember
- Line between: and. Two arrows: or.
- Open: < or >. Closed: ≤ or ≥.
- Write the lesser number on the left.`,
  sci: `
# Three parts at once
In 3 < 2x + 1 ≤ 9 there are three parts. Do each step in **all three** parts, until x stands alone in the middle.
#example Example 1: One step
−30 ≤ x − 12 < −5. Add 12 in all three parts: −18 ≤ x < 7.
#example Example 2: Two steps
−19 < 11x + 3 ≤ 47. Subtract 3: −22 < 11x ≤ 44. Divide by 11: −2 < x ≤ 4.
#example Example 3: A negative factor
−23 ≤ −11x − 1 < 32. Add 1: −22 ≤ −11x < 33. Divide by −11, and turn **both** signs: 2 ≥ x > −3. Now write the lesser number on the left: −3 < x ≤ 2.
#example Example 4: Or
12x < −24 or x + 20 ≥ 21. Solve each part alone: x < −2 or x ≥ 1. One part is enough, so both stay.
#example Example 5: And with two inequalities
12x > −36 and 13x ≤ 26. Solve: x > −3 and x ≤ 2. Both must be true: −3 < x ≤ 2. But 12x > 36 and 13x ≤ 26 gives x > 3 and x ≤ 2. No number fits both.
#example Example 6: Count the integers
How many integers satisfy −3 < x ≤ 2? −2, −1, 0, 1 and 2: that makes 5. The open end does not count, but 0 does.
#example Example 7: x in all three parts
Solve 2x − 11 < 5x + 10 ≤ 3x + 12.
1. You cannot do all three parts at once, because x is everywhere. Split it into two inequalities.
2. Left: 2x − 11 < 5x + 10. Subtract 2x and 10: −21 < 3x, so x > −7.
3. Right: 5x + 10 ≤ 3x + 12. Subtract 3x and 10: 2x ≤ 2, so x ≤ 1.
4. Both must be true: −7 < x ≤ 1.
#watch Watch out
A chain with < always means **and**. Do not change only two of the three parts.
#check Check yourself
Put a number from the middle of your solution into the first line, and a number outside. The first must fit, and the second must not.
#sum Remember
- Same step in all three parts.
- A negative number turns both signs.
- And: what both have in common. Or: all numbers of both.`,
  gsc: `
# Solve, then draw
Solve the compound inequality first. Then mark the two numbers on the number line: open circles for < and >, closed ones for ≤ and ≥. For **and**, draw the line between them. For **or**, draw two arrows outward.
#example Example 1: Three parts
−27 ≤ 11x + 6 < 39. Subtract 6: −33 ≤ 11x < 33. Divide by 11: −3 ≤ x < 3. Closed circle at −3, open circle at 3, a line between them.
#example Example 2: Or
12x + 1 < −35 or 12x − 1 ≥ 23. Solve: 12x < −36, so x < −3. And 12x ≥ 24, so x ≥ 2. Open circle at −3 with an arrow to the left, closed circle at 2 with an arrow to the right.
#example Example 3: A negative factor
−20 < −12x + 4 ≤ 40. Subtract 4: −24 < −12x ≤ 36. Divide by −12, and turn both signs: 2 > x ≥ −3. So −3 ≤ x < 2. The closed circle is at −3.
#example Example 4: And
x + 20 > 17 and 13x < 26. Solve: x > −3 and x < 2. Both must be true. The graph is the part that both arrows cover: the line from −3 to 2.
#example Example 5: From the graph back
The graph has a closed circle at −3, an open one at 2, and a line between them. 7 ≤ x + 10 < 12 fits: subtract 10, and you get −3 ≤ x < 2.
#example Example 6: One arrow is enough
12x > 24 or 13x > 65. That is x > 2 or x > 5. Every number greater than 5 is greater than 2, too. So all solutions together are x > 2: one arrow.
#example Example 7: The numbers that do not fit
Which graph shows all numbers that are **not** solutions of 11x < −33 or 10x + 5 ≥ 25?
1. Solve: x < −3 or x ≥ 2. These are two arrows.
2. The other numbers lie between −3 and 2.
3. Look at each end. −3 is not a solution (<), so it belongs to our graph: closed circle. 2 is a solution (≥), so it does not belong to it: open circle.
4. The graph is −3 ≤ x < 2. All circles are the other way around.
#watch Watch out
Draw the circles from the last line, not from the first one. A negative factor changes which end is open.
#check Check yourself
Test a number between the circles in the first line. For "and" it must fit. For "or" with two outward arrows it must not.
#sum Remember
- Solve first, draw second.
- And: a line between. Or: two arrows.
- "Not a solution" turns everything around.`,
  gci: `
# Between or outside
−2 < x ≤ 3 says two things: x is greater than −2, **and** x is at most 3. Its graph is a line with two ends. "x < −2 **or** x > 3" gives two arrows, and the part between them stays empty.
#example Example 1: Draw the line
−6 ≤ x < −1: closed circle at −6, open circle at −1, and a line between them.
#example Example 2: Draw the arrows
x < −6 or x ≥ −1: open circle at −6 with an arrow to the left, closed circle at −1 with an arrow to the right.
#example Example 3: Read it from the right
−1 > x ≥ −6 looks strange. Read it from the lesser number: −6 ≤ x < −1. It is the same as in Example 1.
#example Example 4: Words
"x is at least −6 and less than −1": at least is ≥, so x ≥ −6, and x < −1. That is −6 ≤ x < −1. "x is at most −6 or more than −1": x ≤ −6 or x > −1.
#example Example 5: And
x > −6 and x ≤ −1. Draw both arrows in your mind. They go toward each other, and both cover the part between −6 and −1. So −6 < x ≤ −1.
#example Example 6: Count the integers
How many integers are in −6 ≤ x < −1? −6, −5, −4, −3 and −2: that makes 5. Or: −1 − (−6) = 5, because exactly one end belongs to it. With two closed ends it would be one more, and with two open ends one less.
#example Example 7: A graph and one more condition
A graph shows x < −1 or x ≥ 4. How many of its integers also satisfy −5 ≤ x < 7?
1. Write down all integers of the second condition: −5, −4, −3, −2, −1, 0, 1, 2, 3, 4, 5, 6.
2. Keep only the ones in the graph. Less than −1: −5, −4, −3 and −2. At least 4: 4, 5 and 6.
3. That makes 4 + 3 = **7 integers**.
−1 is not in the graph, because its circle is open.
#watch Watch out
"At most" means ≤, and "at least" means ≥. The circle is closed for both.
#check Check yourself
Look at each circle alone: does this number make the inequality true? Then the circle is closed.
#sum Remember
- Line between two circles: and.
- Two arrows outward: or.
- Count integers one by one, and look at the ends.`,
  sae: `
# Two numbers with one distance
The **absolute value** |x| is the distance between x and 0. |x − 3| is the distance between x and 3. A distance can never be negative.
So |x| = 5 has two solutions: 5 and −5. Both are 5 away from 0.
# The plan
1. Get the absolute value alone on one side.
2. Write two equations: the part in the bars is the number, or it is the opposite number.
3. Solve both.
#example Example 1: Get it alone
|x| + 20 = 33. Subtract 20: |x| = 13. So x = −13 or x = 13.
#example Example 2: A sum in the bars
|x + 20| = 3. That means x + 20 = 3 or x + 20 = −3. So x = −17 or x = −23. These two are **not** opposite numbers: their middle is −20.
#example Example 3: A factor in front
−6|x − 20| + 10 = −8. Subtract 10: −6|x − 20| = −18. Divide by −6: |x − 20| = 3. So x = 17 or x = 23.
#example Example 4: How many solutions?
|x + 1| + 20 = 20 leads to |x + 1| = 0. Only 0 has the distance 0, so there is one solution: x = −1. But |x + 1| + 20 = 12 leads to |x + 1| = −8. A distance is never negative, so there is no solution.
#example Example 5: A factor of x in the bars
|6x − 3| = 15. That means 6x − 3 = 15 or 6x − 3 = −15. So 6x = 18 and x = 3, or 6x = −12 and x = −2.
#example Example 6: From the solutions back
|x − 20| = a has the solutions 11 and 29. Their middle is 20, and both are 9 away from it. So a = 9.
#example Example 7: Bars on both sides
Solve |7x − 5| = |x + 13|.
1. Two numbers have the same absolute value if they are **equal** or **opposite**.
2. Equal: 7x − 5 = x + 13. So 6x = 18 and x = 3.
3. Opposite: 7x − 5 = −(x + 13) = −x − 13. So 8x = −8 and x = −1.
4. Check: for x = 3, both sides are 16. For x = −1, both sides are |−12| = 12 and |12| = 12.
#watch Watch out
Do not make two equations too early. First the absolute value must stand alone: no number may be added to it, and no factor may be in front.
#check Check yourself
Put both solutions into the first line. And look at the number on the other side: if it is negative, there is no solution.
#sum Remember
- Alone first, then two equations.
- A positive number: two solutions. 0: one. A negative number: none.
- |A| = |B|: equal or opposite.`,
  sai: `
# Near or far away
|x| is the distance between x and 0.
- |x| < 5: **less** than 5 away from 0. Then x lies between: −5 < x < 5.
- |x| > 5: **more** than 5 away from 0. Then x lies outside: x < −5 or x > 5.
It is the same when a longer expression stands in the bars.
#example Example 1: Between
|x| + 20 ≤ 45. Subtract 20: |x| ≤ 25. So −25 ≤ x ≤ 25.
#example Example 2: Outside
|x + 20| > 4. That means x + 20 < −4 or x + 20 > 4. So x < −24 or x > −16.
#example Example 3: Three parts
|x − 20| < 4. That means −4 < x − 20 < 4. Add 20 in all three parts: 16 < x < 24.
#example Example 4: A negative factor in front
−6|x − 20| + 1 > −23. Subtract 1: −6|x − 20| > −24. Divide by −6, and turn the sign: |x − 20| < 4. So 16 < x < 24.
#example Example 5: Words
"x is at most 30 away from 100." The distance between x and 100 is |x − 100|. So |x − 100| ≤ 30, and that is 70 ≤ x ≤ 130.
#example Example 6: No number, or every number
|x + 20| < −1: a distance is never negative, so no number fits. |x + 20| > −1: a distance is always greater than −1, so every number fits.
#example Example 7: Two conditions at once
How many integers x satisfy 2 < |x − 20| ≤ 6?
1. The distance between x and 20 must be greater than 2, and at most 6. For integers, that is 3, 4, 5 or 6.
2. To the right of 20: 23, 24, 25 and 26. That makes 4.
3. To the left of 20: 17, 16, 15 and 14. That makes 4, too.
4. Together there are 2 × 4 = **8 integers**.
#watch Watch out
For "greater than", never write one chain such as −4 > x > 4. Two separate parts need **or**.
#check Check yourself
Test the middle number. For |x − 20|, that is x = 20, with the distance 0. It must fit for < and must not fit for > a positive number.
#sum Remember
- Less: between, one chain.
- Greater: outside, two parts with "or".
- The middle of |x − a| is a.`,
  gae: `
# Two points on the number line
|x − 3| = 2 asks: which numbers are exactly 2 away from 3? Go 2 to the left and 2 to the right: 1 and 5. So the graph has just two points. The **middle** is 3, and the **distance** is 2.
#example Example 1: Around 0
|x| + 7 = 12. Subtract 7: |x| = 5. Points at −5 and 5.
#example Example 2: A sum in the bars
|x + 1| = 5. Read x + 1 as x − (−1). The middle is −1. Go 5 to both sides: points at −6 and 4.
#example Example 3: Get it alone first
−2|x − 1| + 13 = 3. Subtract 13: −2|x − 1| = −10. Divide by −2: |x − 1| = 5. Points at −4 and 6.
#example Example 4: From the graph to the equation
Points at −4 and 6. The middle is (−4 + 6) ÷ 2 = 1. The distance from the middle to each point is 5. So |x − 1| = 5.
#example Example 5: A factor of x
|3x − 3| = 15. That means 3x − 3 = 15 or 3x − 3 = −15. So 3x = 18 and x = 6, or 3x = −12 and x = −4. Points at −4 and 6 again.
#example Example 6: The missing number
Points at −6 and 4 belong to |x + 1| = a. The middle is −1, and the distance is 5. So a = 5. It is not 10: that is the distance between the two points.
#example Example 7: Two missing numbers
Points at −4 and 6 show all solutions of |5x + a| = b. What is a + b?
1. The middle of −4 and 6 is 1. There the part in the bars is 0: 5 × 1 + a = 0. So a = −5.
2. At a point, the absolute value is b. Put x = 6 in: 5 × 6 − 5 = 25. So b = 25.
3. Check with the other point: 5 × (−4) − 5 = −25, and its absolute value is 25, too.
4. a + b = −5 + 25 = **20**.
#watch Watch out
The sign in the bars is the opposite of the middle: |x + 1| has its middle at −1.
#check Check yourself
Are both points equally far from the middle? If not, one of them is wrong.
#sum Remember
- |x − m| = d: points at m − d and m + d.
- The middle makes the part in the bars 0.`,
  gai: `
# A line or two arrows
First find the middle and the two ends, as for an equation. Then look at the sign.
- < or ≤: the numbers **near** the middle. Draw a line between the ends.
- > or ≥: the numbers **far** from the middle. Draw two arrows outward.
Open circles for < and >, closed ones for ≤ and ≥.
#example Example 1: Around 0
10|x| < 30. Divide by 10: |x| < 3. Open circles at −3 and 3, and a line between them.
#example Example 2: Another middle
|x + 2| ≥ 3. The middle is −2, and the ends are −5 and 1. The sign is ≥: closed circles at −5 and 1, and two arrows outward.
#example Example 3: A factor in front
7|x − 1| + 2 ≤ 23. Subtract 2: 7|x − 1| ≤ 21. Divide by 7: |x − 1| ≤ 3. Closed circles at −2 and 4, and a line between them.
#example Example 4: The sign turns
−7|x − 1| > −21. Divide by −7, and turn the sign: |x − 1| < 3. So it is a line between, though the first line has the sign >.
#example Example 5: From the graph back
Open circles at −2 and 4, with two arrows outward. The middle is 1, and the distance is 3. So |x − 1| > 3.
#example Example 6: A factor of x
|6x − 6| ≤ 18. That means −18 ≤ 6x − 6 ≤ 18. Add 6: −12 ≤ 6x ≤ 24. Divide by 6: −2 ≤ x ≤ 4.
#example Example 7: A missing number
Closed circles at −2 and 4 and a line between them show all solutions of −9|x − 1| + a ≥ 11. Which number is a?
1. The middle is 1, and the distance from it to each circle is 3.
2. At a circle, both sides are equal. Put the distance in: −9 × 3 + a = 11.
3. So −27 + a = 11 and a = **38**.
4. Check with the middle: −9 × 0 + 38 = 38, and 38 ≥ 11 is true. So the numbers near the middle fit, as the graph shows.
#watch Watch out
Do not decide "line or arrows" from the first line if there is a negative factor in front of the bars. Get the absolute value alone first.
#check Check yourself
Test the middle number. If it is a solution, the graph is a line between. If not, it is two arrows.
#sum Remember
- Less: a line between. Greater: two arrows.
- The middle makes the bars 0.
- At a circle, both sides are equal.`,
}, {
  atl: { "Example 1: Read the rows": tiles([[2, 1], [0, 5]]), "Example 3: Red tiles": tiles([[3, -2]], ["3x − 2"]), "Example 7: The value of a row": tiles([[4, -1], [2, 5]]) },
  gms: { "Example 1: Solve and draw": ray(">", 2, -2, 6), "Example 2: The sign turns": ray("≤", -3, -7, 1), "Example 7: The factor of x is missing": ray("<", -5, -9, 0) },
  gts: { "Example 1: Solve and draw": ray("≤", 2, -3, 5), "Example 2: The sign turns": ray("≥", -2, -5, 3), "Example 7: The right side changes": ray("≤", 3, -2, 6) },
  wig: { "Example 1: Between": btw(-2, true, 3, false, -5, 6), "Example 2: Outside": out(-2, false, 3, true, -5, 6), "Example 7: Two missing numbers": btw(-2, false, 3, false, -5, 6) },
  sci: { "Example 7: x in all three parts": btw(-7, true, 1, false, -9, 3) },
  gsc: { "Example 1: Three parts": btw(-3, false, 3, true, -5, 5), "Example 2: Or": out(-3, true, 2, false, -5, 4), "Example 7: The numbers that do not fit": btw(-3, false, 2, true, -5, 4) },
  gci: { "Example 1: Draw the line": btw(-6, false, -1, true, -8, 1), "Example 2: Draw the arrows": out(-6, true, -1, false, -8, 1), "Example 7: A graph and one more condition": out(-1, true, 4, false, -4, 7) },
  sms: { "Example 1: x on both sides": ray(">", 3, -1, 7) },
  sai: { "Example 2: Outside": out(-24, true, -16, true, -25, -15), "Example 3: Three parts": btw(16, true, 24, true, 14, 26) },
  gae: { "Example 1: Around 0": spots(-5, 5, -6, 6), "Example 2: A sum in the bars": spots(-6, 4, -7, 5), "Example 7: Two missing numbers": spots(-4, 6, -6, 8) },
  gai: { "Example 1: Around 0": btw(-3, true, 3, true, -5, 5), "Example 2: Another middle": out(-5, false, 1, false, -7, 3), "Example 7: A missing number": btw(-2, false, 4, false, -4, 6) },
});
