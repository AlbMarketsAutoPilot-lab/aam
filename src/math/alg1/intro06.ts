// Algebra 1 Topic 6: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { curves, tab } from "./pics";

const e = (a: number, b: number, k = 0, h = 0) => (x: number) => a * b ** (x - h) + k;

export const INTRO6 = intros({
  cre: `
# A fraction as an exponent is a root
The number **under** the line tells which root: x^(1/2) is √x, and x^(1/3) is ∛x.
The number **above** the line is an ordinary power: x^(2/3) is ∛(x²).
You can take the root first and then the power. That keeps the numbers small.
#example Example 1: Only a root
900^(1/2) is √900 = 30. And 1,024^(1/10) is the 10th root of 1,024. That is 2, because 2¹⁰ = 1,024.
#example Example 2: Root and power
1,024^(3/10): the 10th root is 2, and 2³ = 8.
#example Example 3: A minus sign
A minus sign means 1 divided by the power. 10,000^(−3/4): the 4th root of 10,000 is 10, and 10³ = 1,000. So the value is 1/1,000.
#example Example 4: From a root to an exponent
The 9th root of x² is x^(2/9). The number of the root goes under the line.
#example Example 5: What stands under the root?
√(11x) is (11x)^(1/2), with parentheses: the root covers both. But 11√x is 11x^(1/2).
#example Example 6: A root of a root
√(⁵√x): the inner root is x^(1/5), and the outer one halves the exponent: x^(1/10). So it is the 10th root of x.
#example Example 7: From one power to another one
n is a positive number, and n^(3/2) = 1,728. What is n^(1/2)? And what is n^(5/2)?
1. n^(3/2) is the square root of n, raised to the power 3.
2. 1,728 = 12³, so the square root of n is 12. That is n^(1/2).
3. n itself is 144.
4. n^(5/2) is 12⁵ = 248,832.
#watch Watch out
900^(1/2) is not half of 900. The exponent asks for a root.
#check Check yourself
Go back: 30 × 30 must be 900.
#sum Remember
- Under the line: the root. Above the line: the power.
- Minus: 1 divided by the power.`,
  seqn: `
# Make the bases equal
If two powers with the same base are equal, their exponents are equal, too. So:
1. Divide by a number in front of the power, if there is one.
2. Write both sides with the **same base**.
3. Solve the equation of the two exponents.
#example Example 1: A power that you know
10^(x) = 100,000. 100,000 = 10⁵, so x = 5.
#example Example 2: A number in front
7 × 10^(x) = 7,000. Divide by 7 first: 10^(x) = 1,000, so x = 3.
#example Example 3: Equal bases
11^(5x − 40) = 11^(3x). The bases are equal, so 5x − 40 = 3x. Then 2x = 40 and x = 20.
#example Example 4: Different bases
100^(x + 30) = 1,000^(x). With the base 10: 2(x + 30) = 3x. So 2x + 60 = 3x, and x = 60. Multiply the **whole** exponent, also the 30.
#example Example 5: The answer is a fraction
1,000^(x) = 10. With the base 10, 3x = 1. So x = 1/3.
#example Example 6: A fraction as the base
(1/10)^(x) = 1,000. 1/10 is 10⁻¹. So −x = 3, and x = −3.
#example Example 7: A product of powers
Solve 100^(x − 7) = 10,000 × 10^(x). What is x?
1. Everything is a power of 10: 100 = 10², and 10,000 = 10⁴.
2. Left side: 2(x − 7) = 2x − 14.
3. Right side: for a product, add the exponents: 4 + x.
4. 2x − 14 = 4 + x, so x = 18. Check: 100¹¹ = 10²² and 10⁴ × 10¹⁸ = 10²².
#watch Watch out
10^(x) = 1,000 does not mean x = 100. Do not divide by the base.
#check Check yourself
Put your x into both sides, and compare the exponents.
#sum Remember
- Same base, then equal exponents.
- The whole exponent is multiplied when you change the base.`,
  mrx: `
# Multiply powers: add the exponents
If the bases are equal, keep the base and **add** the exponents. This is true for fractions, too.
- Find a common denominator first.
- Multiply the numbers in front as usual.
- Write roots as powers: √x is x^(1/2).
#example Example 1: The same denominator
x^(2/11) × x^(5/11) = x^(7/11).
#example Example 2: Different denominators
x^(1/20) × x^(7/10). In twentieths: 1/20 + 14/20 = 15/20, and that is 3/4. So the result is x^(3/4).
#example Example 3: Numbers in front
10a^(1/9) × 7a^(4/9) = 70a^(5/9). Multiply 10 by 7, but add the exponents.
#example Example 4: Two letters
a^(1/8)b × a^(3/8)b² = a^(1/2)b³. Each letter has its own sum, and b alone has the exponent 1.
#example Example 5: The sum gives a root that you know
1,000^(1/9) × 1,000^(5/9) = 1,000^(6/9) = 1,000^(2/3). The cube root of 1,000 is 10, and 10² = 100.
#example Example 6: A missing exponent
x^(1/10) × x^(k) = x^(7/10). Then 1/10 + k = 7/10, so k = 6/10 = 3/5.
#example Example 7: The same factor twice
√x × x^(k) × x^(k) = x⁷. What is k?
1. √x is x^(1/2).
2. Add all exponents: 1/2 + k + k = 7.
3. 2k = 7 − 1/2 = 13/2.
4. Divide by 2: k = 13/4. Check: 1/2 + 26/4 = 28/4 = 7.
#watch Watch out
Do not add the numbers under the line. 1/20 + 7/10 is not 8/30.
#check Check yourself
Put 1 in for the letter to test the number in front.
#sum Remember
- Same base: add the exponents.
- Roots become powers first.`,
  drx: `
# Divide powers: subtract the exponents
If the bases are equal, keep the base and **subtract** the second exponent from the first one. The result can be negative. Then the power belongs under the line.
#example Example 1: The same denominator
x^(9/11) ÷ x^(2/11) = x^(7/11).
#example Example 2: Different denominators
x^(3/4) ÷ x^(1/20). In twentieths: 15/20 − 1/20 = 14/20 = 7/10. So the result is x^(7/10).
#example Example 3: Numbers in front
50x^(9/10) ÷ (2x^(3/10)) = 25x^(6/10) = 25x^(3/5). Divide 50 by 2, and subtract the exponents.
#example Example 4: A negative result
a^(1/9) ÷ a^(5/9) = a^(−4/9), and that is 1/a^(4/9).
#example Example 5: The difference gives a root that you know
1,000^(8/9) ÷ 1,000^(2/9) = 1,000^(6/9) = 1,000^(2/3). That is 10² = 100.
#example Example 6: A missing exponent
x^(k) ÷ x^(3/20) = x^(1/2). So k − 3/20 = 1/2, and k = 10/20 + 3/20 = 13/20. If the second exponent is missing, subtract the result from the first one.
#example Example 7: The result is another number
1,000^(k) ÷ 1,000^(1/7) = 100. What is k?
1. Subtract the exponents: 1,000^(k − 1/7) = 100.
2. Use the base 10: 1,000 = 10³ and 100 = 10². So 1,000^(2/3) = 100.
3. The exponents are equal: k − 1/7 = 2/3.
4. k = 2/3 + 1/7 = 14/21 + 3/21 = 17/21.
#watch Watch out
Do not divide the exponents, and do not turn the order around.
#check Check yourself
Multiply your result by the second power. Do you get the first one?
#sum Remember
- Same base: first exponent minus second exponent.`,
  prx: `
# A power of a power: multiply
In (x^(2/5))³, the power x^(2/5) stands there three times. So its exponent is **multiplied** by 3: x^(6/5).
In a product or a quotient, the outer exponent belongs to **every** part: the number, each letter, and what stands under the line.
#example Example 1: A whole number outside
(x^(3/11))⁷ = x^(21/11).
#example Example 2: Two fractions
(a^(4/9))^(3/8): 4/9 × 3/8 = 12/72 = 1/6. So it is a^(1/6).
#example Example 3: A minus sign
(a^(−5/9))^(3/10) = a^(−15/90) = a^(−1/6).
#example Example 4: A number in the parentheses
(1,024x¹⁷⁰)^(3/10): the 10th root of 1,024 is 2, and 2³ = 8. For x: 170 × 3/10 = 51. The result is 8x⁵¹.
#example Example 5: A quotient
(a²⁰/10,000)^(3/4): a²⁰ becomes a¹⁵. 10,000 becomes 10³ = 1,000. The result is a¹⁵/1,000.
#example Example 6: A missing exponent
(x^(k))^(7/9) = x^(14/9). So k × 7/9 = 14/9, and k = 2.
#example Example 7: Two missing numbers
k is positive, and (kx^(m))^(2/3) = 121x²⁰. What is k + m?
1. The outer exponent belongs to k and to x^(m).
2. For x: m × 2/3 = 20, so m = 30.
3. For the number: k^(2/3) = 121 = 11². So the cube root of k is 11, and k = 11³ = 1,331.
4. k + m = 1,331 + 30 = 1,361.
#watch Watch out
Add exponents for a product of two powers. Multiply them for a power of a power.
#check Check yourself
Did every part get the outer exponent, also the number?
#sum Remember
- (x^(a))^(b): multiply a by b.
- Numbers: take the root, then the power.`,
  sim: `
# Use the laws one after the other
1. Outer exponents first: **multiply**. Do not forget the number in the parentheses.
2. Then **add** the exponents where equal bases are multiplied.
3. **Subtract** them where they are divided.
4. A negative exponent at the end means 1 divided by the power.
#example Example 1: Add and subtract
x^(3/11) × x^(6/11) ÷ x^(2/11): 3 + 6 − 2 = 7, so the result is x^(7/11).
#example Example 2: Multiply first
(x^(1/9))⁴ × x^(3/9) = x^(4/9) × x^(3/9) = x^(7/9).
#example Example 3: A number in the parentheses
(100x)^(1/2) × x^(1/10) = 10x^(1/2) × x^(1/10). 5/10 + 1/10 = 6/10, so the result is 10x^(3/5).
#example Example 4: Only positive exponents
a^(1/10) × a^(−7/10) = a^(−6/10) = 1/a^(3/5). The result is not negative. It is 1 divided by a power.
#example Example 5: Two letters
(x^(3/10)y^(1/20))¹⁰ ÷ x = x³y^(1/2) ÷ x = x²y^(1/2). Only x is divided.
#example Example 6: A negative outer exponent
(1,000n⁻¹⁵)^(−2/3): for n, −15 × (−2/3) = 10. For 1,000: 1,000^(2/3) = 100, and the minus sign puts it under the line. The result is n¹⁰/100.
#example Example 7: Find the outer exponent
(x^(2/9))^(k) × x^(1/3) = x^(7/3). What is k?
1. Multiply for the power of a power: 2/9 × k.
2. Add for the product: 2/9 × k + 1/3 = 7/3.
3. So 2/9 × k = 6/3 = 2.
4. k = 2 ÷ 2/9 = 9. Check: 18/9 + 1/3 = 2 1/3 = 7/3.
#watch Watch out
An exponent after the parentheses does not belong to what stands in front of them.
#check Check yourself
Put 1 in for every letter. Only the numbers are left, and they must fit.
#sum Remember
- Power of a power: multiply. Product: add. Quotient: subtract.`,
  gex: `
# The shape of a × b^(x)
- For x = 0, every power is 1. So the graph of f(x) = a × b^(x) crosses the y-axis at **a**.
- Each step to the right multiplies the height by **b**. Each step to the left divides it by b.
- If a is positive: for b greater than 1, the graph rises. For b between 0 and 1, it falls.
It comes very close to the x-axis, but it never touches it.
#example Example 1: Draw a graph
This is f(x) = 1.5 × 2^(x). The heights at x = 0, 1, 2 are 1.5, 3, 6.
#example Example 2: A large base
f(x) = 7 × 10^(x) goes through (0, 7) and (1, 70). For x = −2, the exponent means 1/100. So the height is 7/100.
#example Example 3: A falling graph
f(x) = 90 × (1/3)^(x). The heights are 90, 30, 10 for x = 0, 1, 2. The base is less than 1, so the graph falls.
#example Example 4: Below the x-axis
f(x) = −20 × 10^(x). The height at x = 0 is −20, and at x = 1 it is −200. All values are negative, and the graph falls.
#example Example 5: Is the point on the graph?
Is (3, 500) on f(x) = 4 × 5^(x)? 4 × 125 = 500. Yes.
#example Example 6: Domain and range
You can put in every x. But 7 × 10^(x) is always positive. So the domain is all real numbers, and the range is y > 0.
#example Example 7: Two points, and then to the left
The graph of f(x) = a × b^(x) with b > 0 goes through (0, 700) and (2, 7). What is f(−1)?
1. In two steps, the height is divided by 100.
2. Two equal factors make 1/100, so b = 1/10. One step to the right divides by 10.
3. One step to the left multiplies by 10.
4. f(−1) = 700 × 10 = 7,000.
#watch Watch out
4 × 5^(x) is not 20^(x). The exponent belongs to the base only.
#check Check yourself
Test your graph with x = 0 and x = 1.
#sum Remember
- a: the height at x = 0. b: the factor for each step.`,
  wlt: `
# Add or multiply?
Look at a table in which x grows by 1 each time:
- The values grow by the **same number**: the function is linear, f(x) = mx + b.
- The values are multiplied by the **same factor**: the function is exponential, f(x) = a × b^(x).
In both cases, the value at x = 0 tells the start.
#example Example 1: Linear
x = 0, 1, 2, 3 and f(x) = 70, 81, 92, 103. Each step adds 11. So f(x) = 11x + 70.
#example Example 2: Exponential
x = 0, 1, 2, 3 and f(x) = 7, 70, 700, 7,000. Each step multiplies by 10. So f(x) = 7 × 10^(x).
#example Example 3: The values get smaller
f(x) = 900, 90, 9 for x = 0, 1, 2. Each step multiplies by 1/10. So f(x) = 900 × (1/10)^(x).
#example Example 4: x = 0 is missing
f(2) = 400 and f(3) = 4,000. The factor is 10. Go back two steps: f(1) = 40 and f(0) = 4. So f(x) = 4 × 10^(x).
#example Example 5: x grows by 2
f(0) = 6 and f(2) = 600. Two steps multiply by 100 = 10². So one step multiplies by 10: f(x) = 6 × 10^(x).
#example Example 6: Two values are enough
f(1) = 30 and f(3) = 1,470 with b > 0. 1,470 ÷ 30 = 49 = 7². So b = 7, and a = 30 ÷ 7 = 30/7.
#example Example 7: Unequal steps in the table
f is exponential. Which number is missing in this table?
1. From x = 1 to x = 3, the value is multiplied by 80 ÷ 20 = 4 = 2². So one step multiplies by 2.
2. From x = 3 to x = 8, there are 5 steps.
3. 5 steps multiply by 2⁵ = 32.
4. f(8) = 80 × 32 = 2,560.
#watch Watch out
Look at the x-values, too. They do not always grow by 1.
#check Check yourself
Put two x-values of the table into your rule.
#sum Remember
- Same difference: linear. Same quotient: exponential.`,
  mat: `
# Two things to read
To match a graph with a rule f(x) = a × b^(x), read two points:
1. The height at x = 0. That is **a**.
2. The height at x = 1. Divide it by a. That is **b**.
Then look at the direction: rising means b > 1, and falling means b between 0 and 1.
#example Example 1: Read a and b
This graph goes through (0, 30) and (1, 60). So a = 30 and b = 2: f(x) = 30 × 2^(x).
#example Example 2: A falling graph
This graph goes through (0, 80) and (1, 40). 40 ÷ 80 = 1/2. So f(x) = 80 × (1/2)^(x).
#example Example 3: No number in front
A graph goes through (0, 1) and (1, 10). Then a = 1, and the rule is f(x) = 10^(x).
#example Example 4: Below the x-axis
A graph goes through (0, −2) and (1, −14). a is negative, and −14 ÷ (−2) = 7. So f(x) = −2 × 7^(x).
#example Example 5: Two curves
Curve A goes through (0, 20) and curve B through (0, 50). Which one is f(x) = 50 × 3^(x)? At x = 0, the height must be 50. So it is curve B.
#example Example 6: Other points
Marked are (1, 70) and (2, 490). The factor is 490 ÷ 70 = 7. Go back one step: 70 ÷ 7 = 10. So f(x) = 10 × 7^(x).
#example Example 7: Calculate with the graph
Look at the graph in Example 1 again. What is f(7) − f(5)?
1. f(x) = 30 × 2^(x).
2. f(7) = 30 × 128 = 3,840.
3. f(5) = 30 × 32 = 960.
4. The difference is 3,840 − 960 = 2,880. That is not f(2), which is only 120.
#watch Watch out
A curve that falls can still be above the x-axis. Falling does not mean negative.
#check Check yourself
Test your rule with a third point of the graph.
#sum Remember
- x = 0 gives a, and x = 1 gives a × b.`,
  cle: `
# Adding loses against multiplying
A linear function **adds** the same number in each step. An exponential function **multiplies** by the same number.
Even if the exponential one starts far below, it gets greater some day, if its factor is greater than 1.
#example Example 1: Step by step
f(x) = 700x and g(x) = 10^(x). For x = 1, 2, 3, f is 700, 1,400, 2,100, and g is 10, 100, 1,000. For x = 4, g is 10,000. Now g is greater.
#example Example 2: What does a step do?
f(x) = 7x + 90: each step adds 7. g(x) = 90 × 7^(x): each step multiplies by 7. Both start with 90.
#example Example 3: How much greater?
f(x) = 700x and g(x) = 10^(x). At x = 3: 2,100 − 1,000 = 1,100.
#example Example 4: Average rate of change
For g(x) = 10^(x), from x = 1 to x = 2: 100 − 10 = 90. From x = 2 to x = 3: 900. The rate itself is multiplied by 10. For a line, it always stays the same.
#example Example 5: Continue a table
f is linear with f(0) = 11 and f(1) = 31. g is exponential with g(0) = 11 and g(1) = 33. f(4) = 11 + 80 = 91, and g(4) = 11 × 81 = 891.
#example Example 6: Two plans
Plan A pays $500 each week. Plan B pays $5 in week 1 and 3 times as much in each week after it. Week 5: B pays 5 × 81 = 405. Week 6: 1,215. So B pays more from week 6 on.
#example Example 7: They meet two times
f is linear, and g is exponential. f(0) = g(0) = 11 and f(2) = g(2) = 539. How much greater is g(3) than f(3)?
1. f grows by 539 − 11 = 528 in two steps, so by 264 in one step. f(3) = 539 + 264 = 803.
2. g: 539 ÷ 11 = 49 = 7². So the factor is 7. g(3) = 539 × 7 = 3,773.
3. 3,773 − 803 = 2,970.
#watch Watch out
Test whole numbers one after the other. Do not guess the place where g gets greater.
#check Check yourself
Write both values for the step before, too.
#sum Remember
- Line: the rate stays. Exponential: the rate grows by the same factor.`,
  ile: `
# Difference or quotient?
If x grows by 1 each time:
1. Subtract neighbors. All differences are equal: **linear**.
2. Divide neighbors. All quotients are equal: **exponential**.
3. Neither of them: it is another kind of function.
Always test **all** steps, not only the first one.
#example Example 1: Linear
70, 110, 150, 190: each step adds 40.
#example Example 2: Exponential
7, 70, 700, 7,000: each step multiplies by 10.
#example Example 3: Both start in the same way
20, 40, 60, 80 and 20, 40, 80, 160. The first step is the same. Only the next steps show that the first one is linear and the second one exponential.
#example Example 4: Neither
1, 8, 27, 64. Differences: 7, 19, 37. Quotients: 8, then less than 4. So it is neither of the two.
#example Example 5: The steps of x are not equal
x = 0, 1, 3 and f(x) = 50, 70, 110. From 1 to 3, the value grows by 40 in **two** steps, so by 20 in one. It is linear with the rate 20.
#example Example 6: Look at a graph
A straight line is linear. A curve can be exponential, if each height divided by the one before it gives the same number: 90, 30, 10 gives 1/3 each time.
#example Example 7: One table, two functions
The table says f(0) = 11, f(1) = k and f(2) = 1,331. k is positive. What is the difference of k for a linear and for an exponential function?
1. Linear: k is in the middle. (11 + 1,331) ÷ 2 = 671.
2. Exponential: 1,331 ÷ 11 = 121 = 11². So each step multiplies by 11, and k = 121.
3. The difference is 671 − 121 = 550.
#watch Watch out
"Times 2" and "plus 7" can both fit the step from 7 to 14. One step proves nothing.
#check Check yourself
Continue the table with your rule. Do all numbers fit?
#sum Remember
- Equal differences: linear. Equal quotients: exponential.`,
  wew: `
# Write the rule from a story
For f(t) = a × b^(t), look for two things:
- The **start**: a.
- The **factor** for each step of time: b. "Doubles" is 2, "triples" is 3, "falls to a third" is 1/3.
#example Example 1: Each hour
There are 700 cells, and their number becomes 10 times as large every hour: f(t) = 700 × 10^(t).
#example Example 2: It gets smaller
1,100 users, and each month their number falls to a quarter: f(t) = 1,100 × (1/4)^(t).
#example Example 3: A step takes longer
700 cells, and their number doubles every 20 minutes. In t minutes, there are t/20 steps: f(t) = 700 × 2^(t/20). Test it with t = 20: the exponent is 1.
#example Example 4: Find the factor
A page has 30 visitors, and 2 days later 3,000. The factor is the same each day. 3,000 ÷ 30 = 100 = 10². So f(t) = 30 × 10^(t).
#example Example 5: Go back to the start
After 3 days, there are 7,000 ants, and their number became 10 times as large each day. At the start, there were 7,000 ÷ 1,000 = 7. So f(t) = 7 × 10^(t).
#example Example 6: Read a rule
f(t) = 900 × (1/2)^(t/5) with t in years. It starts with 900, and it is halved every 5 years.
#example Example 7: Two groups
Group A starts with 11 bees and doubles every 20 days. Group B starts with 88 bees and doubles every 50 days. When are they equal?
1. A: 11 × 2^(t/20). B: 88 × 2^(t/50).
2. 88 = 11 × 2³. So the exponents must fit: t/20 = 3 + t/50.
3. Multiply by 100: 5t = 300 + 2t, so 3t = 300 and t = 100.
4. Check: after 100 days, A has 11 × 2⁵ = 352, and B has 88 × 2² = 352.
#watch Watch out
"Every 20 minutes" means t **divided** by 20, not t times 20.
#check Check yourself
Put in t = 0 and the time of one step.
#sum Remember
- Start × factor^(number of steps).`,
  gdw: `
# A percent in each step
- **Growth** by 7% in each step: multiply by 1.07.
- **Decay** by 7% in each step: 93% are left, so multiply by 0.93.
The percent is taken from the **new** number each time.
A **half-life** is the time in which half of something goes away.
#example Example 1: Growth
9,000 fans, and 10% more each year. After 1 year: 9,900. After 2 years: 9,900 × 1.1 = 10,890. That is more than 9,000 + 2 × 900.
#example Example 2: Decay
A van is worth $20,000 and loses 20% each year. 20,000 × 0.8 = 16,000, and 16,000 × 0.8 = 12,800. After 2 years, it is worth $12,800.
#example Example 3: The function
9,000 fans with 7% growth: f(t) = 9,000 × 1.07^(t). With 7% decay: f(t) = 9,000 × 0.93^(t).
#example Example 4: Half-life
{960 grams|96 ounces} of a substance have a half-life of 11 days. After 33 days, 3 half-lives have passed: {960 ÷ 8 = 120 grams|96 ÷ 8 = 12 ounces}.
#example Example 5: How long?
How long does it take from {960 to 60 grams|96 to 6 ounces}? {960 ÷ 60|96 ÷ 6} = 16 = 2⁴. So 4 half-lives: 44 days.
#example Example 6: Back to the start
Now there are 10,890 fans, after two years with 10% growth each. 1.1 × 1.1 = 1.21, and 10,890 ÷ 1.21 = 9,000.
#example Example 7: What is gone first?
Half of a substance breaks down every 7 days. After 42 days, {11 grams|3 ounces} are left. How much broke down in the first 14 days?
1. 42 ÷ 7 = 6 half-lives.
2. Go back by doubling: {11 × 2⁶ = 704 grams|3 × 2⁶ = 192 ounces} at the start.
3. After 14 days, a quarter is left: {176 grams|48 ounces}.
4. So {704 − 176 = 528 grams|192 − 48 = 144 ounces} broke down.
#watch Watch out
Two times 50% is not 100%. After two half-lives, a quarter is still there.
#check Check yourself
Is the factor greater than 1 for growth, and less than 1 for decay?
#sum Remember
- New = old × (1 + percent) or old × (1 − percent).`,
  cin: `
# Interest earns interest
With **compound interest**, the interest stays in the account and earns interest, too. So the amount is multiplied by the same factor each year.
amount = start × (1 + rate)^(years)
If interest is added twice a year, each half year brings half of the rate, and there are two steps in each year.
#example Example 1: Two years
$7,000 at 10%: after 1 year $7,700, and after 2 years 7,700 × 1.1 = 8,470 dollars.
#example Example 2: The expression
$7,000 at 9% for 11 years: 7,000 × 1.09¹¹. The 11 is an exponent, not a factor.
#example Example 3: Simple interest is less
Simple interest always takes the rate of the start: $7,000 at 10% for 2 years gives 7,000 + 1,400 = 8,400 dollars. Compound interest gives $70 more.
#example Example 4: Twice a year
$7,000 at 20%, compounded twice a year. Each half year brings 10%. After 1 year: 7,000 × 1.1 × 1.1 = 8,470 dollars. With one step of 20%, it is only $8,400.
#example Example 5: More steps
$7,000 at 12%, compounded 4 times a year, for 5 years: 7,000(1 + 0.12/4)²⁰. There are 4 × 5 = 20 steps.
#example Example 6: The true percent
A debt grows by 7% every half year. 1.07 × 1.07 = 1.1449. So in one year, it grows by 14.49%, not by 14%.
#example Example 7: Find the start
After 1 year, an account holds $7,490, and after 2 years $8,014.30. How much was saved at the start?
1. The second year brings 8,014.30 − 7,490 = 524.30 dollars.
2. 524.30 ÷ 7,490 = 0.07. So the rate is 7%.
3. The first year has the same rate. So the start times 1.07 is 7,490.
4. 7,490 ÷ 1.07 = 7,000 dollars.
#watch Watch out
Going back is not "minus 7%". Divide by 1.07.
#check Check yourself
Go forward again from your start.
#sum Remember
- One year: × (1 + rate).
- n steps in a year: rate ÷ n, and n times as many steps.`,
  egd: `
# Read the factor
In f(t) = a × b^(t), the factor b tells the change in each step:
- b is greater than 1: **growth**. The percent is b − 1.
- b is less than 1: **decay**. The percent is 1 − b.
#example Example 1: Growth
f(t) = 90 × 1.07^(t). 1.07 − 1 = 0.07, so it grows by 7% in each step.
#example Example 2: Decay
f(t) = 90 × 0.93^(t). 1 − 0.93 = 0.07, so it falls by 7% in each step. 93% are left.
#example Example 3: More than double
f(t) = 90 × 2.5^(t). 2.5 − 1 = 1.5, so it grows by 150% in each step.
#example Example 4: A fraction
f(t) = 90 × (10/11)^(t). 1 − 10/11 = 1/11. It loses 1/11 of its value in each step.
#example Example 5: From two values
f(0) = 700 and f(2) = 847. 847 ÷ 700 = 1.21 = 1.1 × 1.1. So each step grows by 10%, not by 10.5%.
#example Example 6: Another step of time
A value is 90 × 1.331^(t) after t years. 1.331 = 1.1³. So every 4 months, it grows by 10%.
#example Example 7: Up and then down
A price first rises by 70% and then falls by 30%. By how many percent is it greater than at the start?
1. The factors are 1.7 and 0.7.
2. Together: 1.7 × 0.7 = 1.19.
3. 1.19 is 119% of the start. So it is 19% greater.
4. The answer is not 70 − 30 = 40, because the 30% are taken from the higher price.
#watch Watch out
0.07 as a factor is not a decay of 7%. It means that only 7% are left.
#check Check yourself
Take 100 as the start, and make one step.
#sum Remember
- Percent of change: the difference between the factor and 1.`,
  dle: `
# Four kinds of change
The same **number** each time:
- It goes up: linear growth.
- It goes down: linear decay.
The same **percent** or factor each time:
- It goes up: exponential growth.
- It goes down: exponential decay.
#example Example 1: The same number
A fan buys 11 cards each week. The collection grows by the same number. That is linear growth.
#example Example 2: The same percent
A town loses 7% of its people each year. That is exponential decay.
#example Example 3: Words that tell it
"$70 more each week" is linear. "70% more each week" is exponential. "Three times as many" is exponential, too.
#example Example 4: Look at the values
900, 810, 729: the differences are −90 and −81, so it is not linear. The quotients are both 0.9. It is exponential decay, 10% in each step.
#example Example 5: Look at the rule
f(t) = 900 − 7t is linear decay. f(t) = 900 × 0.7^(t) is exponential decay. In the second one, t is an **exponent**.
#example Example 6: Look at the graph
A straight line is linear. An exponential graph is a curve: growth gets steeper and steeper, and decay gets flatter and flatter.
#example Example 7: Compare the two kinds
City A has 70,000 trees and loses 10% each year. City B has 50,000 trees and gains 1,100 each year. How many more trees does A have after 2 years?
1. A: 70,000 × 0.9 × 0.9 = 56,700.
2. B: 50,000 + 2 × 1,100 = 52,200.
3. 56,700 − 52,200 = 4,500.
4. For A, the loss was 7,000 in the first year and 6,300 in the second one.
#watch Watch out
"Loses 10% each year" is not the same number each year. The number gets smaller.
#check Check yourself
Write the values of three steps. Are the differences or the quotients equal?
#sum Remember
- Same number: linear. Same percent: exponential.`,
  wlw: `
# Choose the right rule
- The same **number** each time: f(t) = start + change × t.
- The same **percent** each time: f(t) = start × factor^(t).
If the values get smaller, subtract the change, or take a factor less than 1.
#example Example 1: Linear
A school has 900 students and gains 11 each year: f(t) = 900 + 11t.
#example Example 2: Exponential
A school has 900 students and gains 11% each year: f(t) = 900 × 1.11^(t).
#example Example 3: Smaller each year
900 students, and 11% fewer each year: f(t) = 900 × 0.89^(t). 89% are left each time.
#example Example 4: Find the change
A team has 70 fans, and a year later 91. If it gains the same number each year: 70 + 21t. If it gains the same percent: 91 ÷ 70 = 1.3, so 70 × 1.3^(t).
#example Example 5: A part is lost
Each year, 3/11 of the last number go away. Then 8/11 are left: f(t) = start × (8/11)^(t).
#example Example 6: Two parts together
Shop A: 7,000 + 90t customers. Shop B: 2,000 × 1.07^(t). Both together: 7,000 + 90t + 2,000 × 1.07^(t). Do not mix the two rules.
#example Example 7: The same first year
Two bands both have 7,000 fans, and one year later both have 9,100. Band A gains the same number each year, and band B the same percent. How many more fans does B have after 2 years?
1. A gains 2,100 each year: 7,000 + 4,200 = 11,200.
2. B: 9,100 ÷ 7,000 = 1.3. So B has 9,100 × 1.3 = 11,830.
3. 11,830 − 11,200 = 630.
4. That is 30% of 2,100: B also gains on what it gained in the first year.
#watch Watch out
Do not write 0.11 as the factor for "11% fewer". That would leave only 11%.
#check Check yourself
Put in t = 0 and t = 1.
#sum Remember
- Number: + or −. Percent: × a factor.`,
  iag: `
# Plus or times?
- **Arithmetic** sequence: each term is the one before it **plus** the same number, the difference.
- **Geometric** sequence: each term is the one before it **times** the same number, the ratio.
To find the ratio, divide a term by the one before it.
#example Example 1: Geometric
7, 70, 700, 7,000, … 70 ÷ 7 = 10, and 700 ÷ 70 = 10. The ratio is 10.
#example Example 2: Arithmetic
7, 70, 133, 196, … Each step adds 63. The difference is 63.
#example Example 3: A ratio less than 1
800, 400, 200, 100, … 400 ÷ 800 = 1/2. The terms get smaller, and the ratio is 1/2.
#example Example 4: A negative ratio
11, −22, 44, −88, … −22 ÷ 11 = −2. The signs take turns.
#example Example 5: Neither
1, 2, 6, 24, … First times 2, then times 3, then times 4. There is no fixed ratio and no fixed difference.
#example Example 6: Always the same number
70, 70, 70, … is both: the difference is 0, and the ratio is 1.
#example Example 7: Only the changes are known
k, k + 90, k + 990 are the first three terms of a geometric sequence. What is k?
1. The first step adds 90. The second one adds 990 − 90 = 900.
2. Each term is multiplied by the ratio. So each **change** is multiplied by it, too: 900 ÷ 90 = 10.
3. The second term is 10k, so 10k = k + 90. Then 9k = 90, and k = 10.
4. Check: 10, 100, 1,000.
#watch Watch out
Test at least two steps. From 7 to 70, "plus 63" and "times 10" both fit.
#check Check yourself
Write the next term with your rule.
#sum Remember
- Differences equal: arithmetic. Quotients equal: geometric.`,
  wvg: `
# A formula with n
The **explicit formula** of a geometric sequence is aₙ = a₁ × r^(n − 1).
a₁ is the first term, and r is the ratio. From the first term to the nth one, there are n − 1 steps. So the exponent is n − 1.
#example Example 1: Write the formula
7, 70, 700, … a₁ = 7 and r = 10. So aₙ = 7 × 10^(n − 1).
#example Example 2: Test it
For n = 3: 7 × 10² = 700. That is the third term.
#example Example 3: A fraction
900, 90, 9, … r = 1/10. So aₙ = 900 × (1/10)^(n − 1).
#example Example 4: A negative ratio
11, −110, 1,100, … r = −10. So aₙ = 11 × (−10)^(n − 1). Use parentheses.
#example Example 5: Two terms in the middle
a₃ = 1,100 and a₅ = 110,000, and all terms are positive. Two steps multiply by 100, so r = 10. Two steps back: a₁ = 11.
#example Example 6: Another exponent
aₙ = 70 × 10^(n − 2) is the same as 7 × 10^(n − 1). One factor 10 moves from the number in front to the power.
#example Example 7: When is a limit passed?
A geometric sequence has a₂ = 77 and a₃ = 847. What is the least n for which aₙ is greater than 100,000?
1. The ratio is 847 ÷ 77 = 11. So a₁ = 7.
2. aₙ = 7 × 11^(n − 1).
3. a₅ = 7 × 14,641 = 102,487. And a₄ = 7 × 1,331 = 9,317.
4. So n = 5 is the first place past the limit.
#watch Watch out
7 × 10^(n − 1) is not 70^(n − 1).
#check Check yourself
Put in n = 1 and n = 2.
#sum Remember
- aₙ = first term × ratio^(n − 1).`,
  rcg: `
# From one term to the next
A **recursive formula** has two parts:
1. The first term, a₁.
2. The rule that makes the next term: aₙ = r × aₙ₋₁. Here aₙ₋₁ is the term **before** aₙ.
#example Example 1: Write it
7, 70, 700, … is a₁ = 7, aₙ = 10 × aₙ₋₁.
#example Example 2: Read it
a₁ = 11, aₙ = 20 × aₙ₋₁. The second term is 220, and the third one is 4,400.
#example Example 3: Smaller terms
900, 90, 9, … is a₁ = 900, aₙ = 1/10 × aₙ₋₁.
#example Example 4: A negative ratio
11, −110, 1,100, … is a₁ = 11, aₙ = −10 × aₙ₋₁.
#example Example 5: A story
On day 1, 70 people read a page. Each day, 10 times as many read it as on the day before: a₁ = 70, aₙ = 10 × aₙ₋₁.
#example Example 6: The first term is missing
a₃ = 1,100 and the ratio is 10. Go back two steps: 110, then 11. So a₁ = 11.
#example Example 7: Times and plus in one rule
aₙ = k × aₙ₋₁ − 50, with a₁ = 20 and a₂ = 90. What is a₄?
1. Put in the first two terms: 20k − 50 = 90. So 20k = 140 and k = 7.
2. a₃ = 7 × 90 − 50 = 580.
3. a₄ = 7 × 580 − 50 = 4,010.
4. This sequence is neither arithmetic nor geometric, but the rule still gives every term.
#watch Watch out
A recursive formula without a₁ is not complete.
#check Check yourself
Write the first three terms with your formula.
#sum Remember
- a₁ first, then the rule with aₙ₋₁.`,
  cer: `
# Two formulas, one sequence
Both formulas hold the same two numbers: the first term and the ratio.
- Recursive: a₁ = 7, aₙ = 10 × aₙ₋₁.
- Explicit: aₙ = 7 × 10^(n − 1).
The recursive one goes step by step. The explicit one jumps to any place.
#example Example 1: To the explicit formula
a₁ = 11, aₙ = 20 × aₙ₋₁. The first term is 11, and the ratio is 20: aₙ = 11 × 20^(n − 1).
#example Example 2: To the recursive formula
aₙ = 900 × (1/10)^(n − 1). So a₁ = 900, aₙ = 1/10 × aₙ₋₁.
#example Example 3: The exponent is not n − 1
aₙ = 7 × 10^(n + 1). For n = 1, the exponent is 2, so a₁ = 700. The ratio is still 10: a₁ = 700, aₙ = 10 × aₙ₋₁.
#example Example 4: Without a number in front
a₁ = 1, aₙ = 11 × aₙ₋₁ is aₙ = 11^(n − 1).
#example Example 5: A far term
a₁ = 7, aₙ = −10 × aₙ₋₁. What is a₆? aₙ = 7 × (−10)^(n − 1), so a₆ = 7 × (−100,000) = −700,000.
#example Example 6: A term in the middle is known
a₃ = 7,000 and aₙ = 10 × aₙ₋₁. Two steps back, a₁ = 70. So aₙ = 70 × 10^(n − 1).
#example Example 7: Where are they equal?
One sequence has a₁ = 100,000 and aₙ = 10 × aₙ₋₁. Another one is bₙ = 10 × 100^(n − 1). For which n are aₙ and bₙ equal?
1. Write the first one explicitly: aₙ = 100,000 × 10^(n − 1).
2. Use powers of 10. With m for n − 1, the exponents are 5 + m and 1 + 2m.
3. 5 + m = 1 + 2m, so m = 4.
4. n = m + 1 = 5. Check: both terms are 10⁹.
#watch Watch out
The number in front is a₁ only if the exponent is n − 1.
#check Check yourself
Write the first two terms from both formulas.
#sum Remember
- First term and ratio: take them from one formula, and put them into the other one.`,
  gsq: `
# Use the ratio
From one term to the next, multiply by the ratio. To go back, divide by it.
From a₁ to aₙ, there are n − 1 steps: aₙ = a₁ × r^(n − 1).
#example Example 1: The next term
11, −110, 1,100, … The ratio is −10. The next term is −11,000.
#example Example 2: A far term
The first term is 7, and each term is 10 times the one before it. a₆ = 7 × 10⁵ = 700,000.
#example Example 3: Missing terms
7, ?, ?, 7,000. There are 3 steps, and 7,000 ÷ 7 = 1,000 = 10³. So the ratio is 10. The missing terms are 70 and 700.
#example Example 4: Which place?
Which term of 11, 110, 1,100, … is 11,000,000? 11,000,000 ÷ 11 = 1,000,000 = 10⁶. 6 steps after the first term is the 7th place.
#example Example 5: Go back
a₂ = 700 and a₃ = 140. The ratio is 140 ÷ 700 = 1/5. So a₁ = 700 ÷ 1/5 = 3,500.
#example Example 6: A story
A contest starts with 6,400 players. After each round, only a quarter of them stay. After 3 rounds: 6,400 ÷ 4³ = 6,400 ÷ 64 = 100 players.
#example Example 7: A sum is known
The ratio of a geometric sequence is 10, and the sum of its first three terms is 777. What is a₅?
1. The first three terms are a₁, 10a₁ and 100a₁.
2. Their sum is 111a₁ = 777. So a₁ = 7.
3. a₅ = 7 × 10⁴ = 70,000.
4. Check the sum: 7 + 70 + 700 = 777.
#watch Watch out
Count the **steps**, not the terms. From a₁ to a₅, there are 4 steps.
#check Check yourself
Write all terms from the first one to yours.
#sum Remember
- Forward: times the ratio. Back: divided by the ratio.`,
  ma2: `
# Move the curve
Start with the graph of b^(x). It goes through (0, 1) and comes close to the x-axis.
- **+ k at the end** moves it up or down. The level it comes close to is then y = k.
- **x − h in the exponent** moves it to the right by h. x + h moves it to the left.
- A **number in front** stretches it. A minus sign turns it over.
#example Example 1: Down
This is f(x) = 2^(x) − 1. It comes close to the level y = −1. At x = 0, the height is 1 − 1 = 0.
#example Example 2: To the right
g(x) = 2^(x − 20). The height is 1 at x = 20, because the exponent is 0 there. So the graph moves 20 to the right.
#example Example 3: Up, and the range
h(x) = 10^(x) + 70. A power is always positive. So all values are greater than 70: the range is y > 70.
#example Example 4: Turned over
f(x) = −10^(x) + 70. Now the power is subtracted. All values are less than 70: y < 70.
#example Example 5: Falling
f(x) = (1/10)^(x) − 20. The base is less than 1, so the graph falls. It comes close to y = −20 on the **right**.
#example Example 6: Read all numbers
A graph comes close to y = 30 on the left. At x = 7, it is 1 above this level, and at x = 8, it is 10 above it. So f(x) = 10^(x − 7) + 30.
#example Example 7: Measure from the level
The graph of f(x) = a × b^(x) + k comes close to y = −20 on the left. It goes through (0, −13) and (1, 50). What is f(2)?
1. The level gives k = −20.
2. At x = 0, the graph is 7 above the level. So a = 7.
3. At x = 1, it is 70 above it. So b = 10.
4. f(2) = 7 × 100 − 20 = 680.
#watch Watch out
Divide the heights above the **level**, not the heights above the x-axis.
#check Check yourself
Put x = 0 into your rule.
#sum Remember
- End: up or down, and the level. Exponent: left or right.`,
}, {
  gex: { "Example 1: Draw a graph": curves([e(1.5, 2)], [-3, 3], [0, 8], { pts: [[0, 1.5], [1, 3], [2, 6]] }) },
  wlt: { "Example 7: Unequal steps in the table": tab(["1", "3", "8"], ["20", "80", "?"], ["x", "f(x)"]) },
  mat: { "Example 1: Read a and b": curves([e(30, 2)], [-3, 3], [0, 240], { sy: 30, pts: [[0, 30], [1, 60]] }), "Example 2: A falling graph": curves([e(80, 0.5)], [-1, 5], [0, 160], { sy: 20, pts: [[0, 80], [1, 40]] }) },
  ma2: { "Example 1: Down": curves([e(1, 2, -1)], [-4, 3], [-2, 6], { pts: [[0, 0], [1, 1]] }) },
});
