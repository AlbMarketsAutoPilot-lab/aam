// Algebra 2 Topic 5: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions. {metric|US} in the chapters with units.
import { intros } from "./build";
import { graph } from "./shared";
import { tab2, two } from "./rad05";

export const INTRO05 = intros({
  ri: `
# Going back from a power
You know that √900 = 30, because 30² = 900. A root goes back from a power. But there are more powers than squares:
- The cube root of 27,000 is 30, because 30³ = 27,000.
- The fourth root of 810,000 is 30, because 30 × 30 × 30 × 30 = 810,000.
The small number in the corner of the root sign is the **index**. It says how many equal factors you look for. A root without a small number is a square root.
#example Example 1: A fourth root
⁴√160,000
1. Look for a number that gives 160,000 as four equal factors.
2. 20² = 400, and 400 × 400 = 160,000. So 20 is right.
3. ⁴√160,000 = 20.
#example Example 2: A negative number under the root
∛(−8,000) = −20, because three negative factors give a negative number. Every number has a cube root. This is true for every odd index.
#example Example 3: When there is no real root
⁴√(−160,000) is not a real number. Four equal factors never give a negative number: two and two of them make positive numbers. This is true for every even index.
#example Example 4: Two questions that are not the same
- Which real numbers solve x⁴ = 160,000? Both 20 and −20, because the fourth power of each one is positive.
- What is the value of ⁴√160,000? Only 20. The root sign with an even index always means the root that is not negative.
#example Example 5: The place of the minus sign
In −⁴√160,000, the minus sign stands in front of the root. First take the root, and then change the sign: the value is −20. Nothing negative stands under the root, so all is fine.
#example Example 6: A root that is not whole
Where does ∛30,000 lie? 31³ = 29,791 and 32³ = 32,768. So it lies between 31 and 32.
#example Example 7: Two steps
∛n = −30. What is √(n² ÷ 900)?
1. Go back to n: n = (−30)³ = −27,000.
2. Square it: n² = 729,000,000. It is positive.
3. Divide: 729,000,000 ÷ 900 = 810,000.
4. Take the root: √810,000 = 900.
#watch Watch out
A root is not a division. The fourth root of 160,000 is not 160,000 ÷ 4.
#check Check yourself
Multiply your answer by itself as often as the index says. Do you get the number under the root?
#sum Remember
- The index says how many equal factors you look for.
- Odd index: every number has one real root, and it has the sign of the number.
- Even index: a negative number has no real root.`,
  rq: `
# Roots of fractions and decimals
To multiply fractions, you multiply above and below the line. So a power of a fraction works on both numbers: (20/30)³ = 8,000/27,000. A root goes the same way back:
- Take the root of the numerator.
- Take the root of the denominator.
#example Example 1: A cube root of a fraction
∛(8,000/29,791)
1. Above the line: 20³ = 8,000, so the root is 20.
2. Below the line: 31³ = 29,791, so the root is 31.
3. The value is 20/31.
#example Example 2: A decimal
∛0.027 looks hard. Write the decimal as a fraction with a power of 10: 27/1,000. Both are cubes, and you get 3/10, or three tenths. Three decimal places under a cube root become one decimal place.
#example Example 3: A mixed number
First write one fraction: 1 61/900 is 961/900. Its square root is 31/30.
Never take the root of the whole number and of the fraction alone.
#example Example 4: First simplify
√(1,800/5,000)
1. Alone, 1,800 and 5,000 are not squares.
2. Divide both by 200: 9/25.
3. Now both are squares, and the root is 3/5.
#example Example 5: A fraction can grow
The square root of a number between 0 and 1 is greater than the number itself: √(1/900) = 1/30, and 1/30 is greater than 1/900. That is no mistake.
#example Example 6: A negative fraction
With an odd index, a negative fraction is fine: ∛(−1/27,000) = −1/30. With an even index, it has no real root.
#example Example 7: Find n, then go on
∛(n/8,000) = 9/20. What is ∛(27,000/n)?
1. The root of the numerator is 9, so n = 9³.
2. That is 729.
3. Now the second root: ∛27,000 = 30, and the cube root of n is 9. The value is 30/9 = 10/3.
#watch Watch out
Do not forget the denominator. The root belongs to both numbers.
#check Check yourself
Take the power of your fraction: numerator and denominator alone. Is it the number under the root?
#sum Remember
- Root of a fraction: root above the line, root below the line.
- Write decimals and mixed numbers as one fraction first.
- If the numbers are not powers, try to simplify.`,
  rx: `
# A fraction as an exponent
What could 900^(1/2) mean? Use the rule for a power of a power: multiply the exponents.
The square of 900^(1/2) is 900 to the power of 1. So 900^(1/2) is the number whose square is 900. That is 30, the square root!
- The **denominator** of the exponent is the index of the root.
- The **numerator** of the exponent is a power.
#example Example 1: One above the line
27,000^(1/3) is the cube root of 27,000. So it is 30.
#example Example 2: Root and power
8,000^(2/3)
1. The 3 below the line is a cube root: ∛8,000 = 20.
2. The 2 above the line is a square: 20² = 400.
You may also square first, but 64,000,000 is a very big number. Take the root first.
#example Example 3: A negative exponent
900^(−3/2)
1. The minus sign means 1 divided by the power.
2. 900^(3/2) = 30³ = 27,000.
3. So the value is 1/27,000. It is small, but not negative.
#example Example 4: A fraction as the base
(400/961)^(3/2)
1. Take the square root above and below the line: 20/31.
2. Take the cube: 8,000/29,791.
With a negative exponent, turn the fraction upside down first.
#example Example 5: A decimal exponent
Write it as a fraction: 1.5 is 3/2, and 0.25 is 1/4. So 900^(1.5) is the same as in Example 3, without the minus sign: 27,000.
#example Example 6: A negative base
(−27,000)^(2/3): the cube root is −30, and its square is 900. Without the parentheses, the minus sign stays in front: −27,000^(2/3) is −900.
#example Example 7: Find the base first
a is positive, and a^(3/2) = 27,000. What is a^(−1/2)?
1. The square root of a has the cube 27,000. So it is 30.
2. a = 30² = 900.
3. a^(1/2) is 30, and the minus sign gives 1/30.
#watch Watch out
900^(1/2) is not half of 900. An exponent is never a factor.
#check Check yourself
Is the exponent greater than 1, and the base, too? Then the value must be greater than the base.
#sum Remember
- x^(m/n): the nth root of x, and then the power m.
- The index stands below the line, and the power above it.
- A minus sign in the exponent means 1 divided by the power.`,
  mr: `
# One root from two
Two square roots can become one: √20 × √45 = √900 = 30. Put the numbers together under one root. This **product rule** works for every index, but both roots must have the same one.
You can also use it backward. Look for a factor that is a power, and take it out: √1,800 = √(900 × 2) = 30√2.
An expression is in **simplest form** when no such factor is left under the root.
#example Example 1: Two cube roots
∛400 × ∛20
1. Same index, so multiply: ∛8,000.
2. 20³ = 8,000. So the value is 20.
#example Example 2: Take a cube out
∛54,000
1. Look for a cube: 54,000 = 27,000 × 2.
2. ∛27,000 = 30, so you get 30∛2.
#example Example 3: Numbers in front
20√6 × 30√10
1. Multiply the numbers in front: 600.
2. Multiply under the roots: √60 = √(4 × 15) = 2√15.
3. Put them together: 1,200√15.
#example Example 4: Two terms in parentheses
√20 × (√45 + √5) gives √900 + √100. That is 30 + 10 = 40. Each term gets its own product.
#example Example 5: Two pairs of parentheses
(√31 + 20)(√31 − 20)
1. Every term times every term: 31 − 20√31 + 20√31 − 400.
2. The terms in the middle cancel. You get −369.
#example Example 6: A square
(√30 + 20)² has three terms: 30 + 40√30 + 400 = 430 + 40√30. Do not forget the one in the middle.
#example Example 7: Two different indices
√21 × ∛20 as one root
1. Write the roots as powers: 21^(1/2) and 20^(1/3).
2. Give the exponents the same denominator: 3/6 and 2/6.
3. So you have ⁶√(21³) and ⁶√(20²).
4. Multiply: 9,261 × 400 = 3,704,400. The answer is ⁶√3,704,400.
#watch Watch out
√21 × ∛20 is not √420 and not ∛420. Without the same index, you cannot multiply the numbers.
#check Check yourself
Is there still a square under a square root, or a cube under a cube root? Then go on.
#sum Remember
- Same index: multiply under the root.
- Numbers in front multiply numbers in front.
- Take out every factor that is a power.`,
  qr: `
# No root below the line
The **quotient rule** works like the product rule: √1,800 ÷ √2 = √900 = 30. You can divide under one root when the index is the same.
Often a root stays below the line, as in 30/√31. In simplest form, there is no root in the denominator and no fraction under a root.
#example Example 1: Divide first
√5,400 ÷ √6
1. One root: √(5,400 ÷ 6) = √900.
2. The value is 30.
#example Example 2: Make the denominator whole
30/√31
1. Multiply above and below the line by √31. That is the same as times 1.
2. Below the line, you get 31, a whole number.
3. The answer is (30√31)/31.
#example Example 3: Simplify at the end
60/√20
1. √20 = 2√5, so you have 30/√5.
2. Multiply by √5 above and below: (30√5)/5.
3. Divide: 6√5.
#example Example 4: A fraction under the root
√(961/20)
1. Above the line, √961 = 31. Below the line, √20 = 2√5.
2. Multiply by √5: (31√5)/10.
#example Example 5: A cube root below the line
30/∛20
1. You need a cube below the line. 20 = 2 × 2 × 5. What is missing? One more 2, and two more 5s: 50.
2. Multiply by ∛50 above and below: ∛(20 × 50) = ∛1,000 = 10.
3. You get (30∛50)/10 = 3∛50.
It is not enough to multiply by ∛20. Three equal factors make a cube, not two.
#example Example 6: Roots above and below
∛54,000 ÷ ∛2 = ∛27,000 = 30. Divide first when it works out.
#example Example 7: Find the number under the root
n is a whole number, and 60/∛n = 2∛900. What is n?
1. Divide by 2: 30/∛n = ∛900.
2. So ∛n × ∛900 = 30.
3. 30 is ∛27,000. So n = 27,000 ÷ 900 = 30.
#watch Watch out
When you multiply the denominator, multiply the numerator by the same number, too.
#check Check yourself
Is there a root below the line, or a fraction under a root? Then you are not done.
#sum Remember
- Same index: divide under one root.
- Square root below the line: multiply by the same root.
- Cube root below the line: fill up to a cube.`,
  ar: `
# Roots are like letters
You know that 30x + 20x = 50x. It is the same with roots: 30√2 + 20√2 = 50√2. You count how many √2 you have.
**Like radicals** have the same index and the same number under the root. Only these can be added or subtracted.
#example Example 1: Only the numbers in front change
40∛5 − 70∛5 = −30∛5. The root itself stays as it is.
#example Example 2: First simplify
√1,800 + √5,000
1. At first, they look different. But √1,800 = 30√2.
2. √5,000 = √(2,500 × 2) = 50√2.
3. Now they are alike: 80√2.
#example Example 3: A whole number in between
20√3 + 30 − 50√3 = 30 − 30√3. The number without a root stays alone.
#example Example 4: Cube roots
∛54,000 + ∛16,000
1. ∛54,000 = 30∛2.
2. 16,000 = 8,000 × 2, so the second root is 20∛2.
3. Together: 50∛2.
#example Example 5: Numbers in front and a root to simplify
20√45 − 30√20
1. √45 = 3√5, so the first term is 60√5.
2. √20 = 2√5, so the second term is 60√5, too.
3. 60√5 − 60√5 = 0.
#example Example 6: A fraction
30/√5 + 20√5: the first term is (30√5)/5 = 6√5. Together, you get 26√5.
#example Example 7: A perimeter
A rectangle has the area 1,800, and one side has the length √2,700. What is its perimeter?
1. √2,700 = 30√3.
2. The other side is 1,800/(30√3) = 60/√3 = 20√3.
3. One long and one short side: 50√3.
4. All four sides: 100√3.
#watch Watch out
√900 + √1,600 is 30 + 40 = 70. But √2,500 is 50. So you may never add the numbers under the roots.
#check Check yourself
Simplify each root first. Maybe two roots that look different are alike.
#sum Remember
- Add and subtract only like radicals.
- Simplify first, then add the numbers in front.
- The number under the root never changes when you add.`,
  cj: `
# The same numbers with another sign
30 + √20 and 30 − √20 are **conjugates**: the same two terms, but with the other sign in the middle.
Multiply them, and the terms with the root cancel: (30 + √20)(30 − √20) = 900 − 20 = 880. No root is left! That is how you get a root with a second term out of a denominator.
#example Example 1: The product of conjugates
(50 − √30)(50 + √30)
1. First square minus second square: 2,500 − 30.
2. The value is 2,470.
#example Example 2: A denominator with two terms
440/(30 + √20)
1. Multiply above and below the line by 30 − √20.
2. Below the line: 900 − 20 = 880.
3. Above the line: 440(30 − √20).
4. Simplify 440/880 to 1/2, and √20 to 2√5: (30 − 2√5)/2 = 15 − √5.
#example Example 3: Two roots below the line
30/(√50 − √20)
1. The conjugate is √50 + √20. Below the line: 50 − 20 = 30.
2. The 30 cancels. The answer is √50 + √20 = 5√2 + 2√5.
#example Example 4: A root above the line, too
√31/(√31 − 5)
1. Multiply by √31 + 5. Below the line: 31 − 25 = 6.
2. Above the line: √31(√31 + 5) = 31 + 5√31.
3. The answer is (31 + 5√31)/6.
#example Example 5: Two terms above and below
(20 + √30)/(20 − √30)
1. Above the line you get (20 + √30)² = 400 + 40√30 + 30 = 430 + 40√30.
2. Below the line: 400 − 30 = 370.
3. Divide all by 10: (43 + 4√30)/37.
#example Example 6: A negative denominator
20/(5 − √30): below the line, 25 − 30 = −5. So you get −4(5 + √30) = −20 − 4√30.
#example Example 7: A long sum
1/(√400 + √401) + 1/(√401 + √402) + … + 1/(√440 + √441)
1. Use the conjugate for each fraction. Each denominator becomes 1, as in 401 − 400.
2. The fractions become √401 − √400, then √402 − √401, and so on.
3. In the sum, nearly everything cancels. Only √441 − √400 is left.
4. That is 21 − 20 = 1.
#watch Watch out
For 30 + √20, do not multiply by √20 alone. Then a root stays below the line.
#check Check yourself
Is the denominator a whole number without a root? Did you divide every term above the line?
#sum Remember
- Conjugates differ only in the sign in the middle.
- Their product is the first square minus the second square.
- Multiply above and below the line by the conjugate.`,
  vr: `
# Roots with letters
A root with letters works like a root with numbers. Look for groups of equal factors:
- √(x²⁰) = x¹⁰, because x¹⁰ × x¹⁰ = x²⁰.
- ∛(x³⁰) = x¹⁰, because three times 10 is 30.
So you divide the exponent by the index. If there is a **remainder**, it stays under the root.
#example Example 1: An exponent with a remainder
∛(x³²), x is positive
1. 32 ÷ 3 is 10, and 2 is left over.
2. So x¹⁰ comes out, and x² stays: x¹⁰∛(x²).
#example Example 2: Number and letters
√(1,800x²¹y³⁰), x and y are positive
1. √1,800 = 30√2.
2. √(x²¹) = x¹⁰√x, and √(y³⁰) = y¹⁵.
3. Together: 30x¹⁰y¹⁵√(2x).
#example Example 3: When x can be negative
Is √(x²) always x? Put in −30: √900 = 30, not −30. So √(x²) = |x|, the **absolute value** of x.
You need the bars when the index is even and an odd exponent comes out. With a cube root, you never need them: ∛(x³) = x for every x.
#example Example 4: Bars or no bars
For every real number x:
- √(x²²) is |x¹¹|. An odd exponent comes out, so the bars stay.
- √(x²⁴) is x¹². That is never negative, so you need no bars.
#example Example 5: Multiply first
√(20x¹¹) × √(45x¹⁵), x is positive
1. One root: √(900x²⁶).
2. Take the root of each part: 30x¹³.
#example Example 6: Exponents with fractions
Write a root as a power: √(x²¹) is x^(21/2). Then use the rules for exponents. To multiply powers of x, add the exponents. For a power of a power, multiply them.
#example Example 7: The index is missing
x and y are positive, and (x³²y^(b))^(1/n) = x³y⁴(x⁵y³)^(1/n). What is b?
1. Three groups of n factors x come out, and 5 are left: 3n + 5 = 32. So n = 9.
2. For y, four groups of 9 come out, and 3 are left: b = 39.
#watch Watch out
√(x³⁶) is x¹⁸, not x⁶. Divide the exponent by the index. Do not take its root.
#check Check yourself
Is every exponent under the root less than the index? If not, something can still come out.
#sum Remember
- Divide each exponent by the index. The remainder stays inside.
- Even index, odd exponent outside, and x can be negative: write bars.`,
  dr: `
# What can go in, and what comes out
The **domain** is the set of all x that you can put in. The **range** is the set of all values that come out. For a radical function, look at the index first:
- Even index, like a square root: the number under the root cannot be negative.
- Odd index, like a cube root: every number is fine.
#example Example 1: The domain of a square root
f(x) = √(x − 30)
1. Under the root: x − 30 ≥ 0.
2. So x ≥ 30, and the domain is [30, ∞).
#example Example 2: A minus sign in front of x
f(x) = √(40 − 2x)
1. 40 − 2x ≥ 0 gives −2x ≥ −40.
2. Divide by −2, and the sign turns: x ≤ 20. The domain is (−∞, 20].
#example Example 3: The range
f(x) = √(x − 30) + 50
The root is never negative. Its least value is 0. So the least value of f is 50, and the range is [50, ∞).
With a minus sign in front of the root, 50 is the greatest value: the range is (−∞, 50].
#example Example 4: See it
The graph starts at its end point, (−3, −2). To the right, it goes on without end. So the domain is [−3, ∞), and the range is [−2, ∞).
#example Example 5: A cube root
f(x) = 20∛(x + 30) − 40 takes every x, and every value comes out. The domain and the range are both (−∞, ∞). The numbers only move the graph.
#example Example 6: A real situation
The time for a fall is t = √(h/5). The height h cannot be negative. So here, the problem itself gives the domain, too.
#example Example 7: A quadratic expression under the root
f(x) = √(−x² + 20x + 800) + 50
1. Factor: −(x + 20)(x − 40) is not negative from −20 to 40. That is the domain.
2. In the middle, at x = 10, the number under the root is greatest: −100 + 200 + 800 = 900.
3. So the root goes from 0 to 30, and the range goes from 50 to 80.
#watch Watch out
The domain is about x, and the range is about the values. The number after the root changes only the range.
#check Check yourself
Put the end of your domain into the root. Do you get 0?
#sum Remember
- Even index: the number under the root must be at least 0.
- Odd index: every real number.
- The sign in front of the root says if the values go up or down from the end point.`,
  se: `
# Take the root back
A **radical equation** has x under a root. To get x out, use the opposite step: a power on both sides.
1. Leave the root alone on one side.
2. Square both sides. For a cube root, take the cube.
3. Solve, and check every solution.
#example Example 1: One root
√(x + 50) = 30
1. Square: x + 50 = 900.
2. x = 850. Check: √900 = 30.
#example Example 2: First leave the root alone
2√(x − 40) + 20 = 80
1. Subtract 20 and divide by 2: √(x − 40) = 30.
2. Square: x − 40 = 900, so x = 940.
#example Example 3: A solution that does not count
√(x + 30) = x
1. Square: x + 30 = x², so x² − x − 30 = 0.
2. Factor: (x − 6)(x + 5) = 0. So x is 6 or −5.
3. Check 6: √36 = 6 is right. Check −5: √25 is 5, not −5.
Only 6 is a solution. The other one is an **extraneous solution**. Squaring made it, because 5 and −5 have the same square.
#example Example 4: No solution
√(x − 20) = −30 has no solution. You see it at once: a square root is never negative.
#example Example 5: Roots on both sides
√(3x − 40) = √(x + 60): square both sides, and you get 3x − 40 = x + 60. So x = 50. Check that no number under a root is negative.
#example Example 6: How far can you see?
From a height of h {meters|feet}, you see about d = {√(13h) kilometers|√(1.5h) miles} far. How high must you stand to see {130 kilometers|30 miles} far?
1. {√(13h) = 130|√(1.5h) = 30}
2. Square: {13h = 16,900|1.5h = 900}.
3. h = {1,300 meters|600 feet}.
#example Example 7: Two roots and a number
√(x + 41) − √(x − 20) = 1. Here you square two times.
1. Leave one root alone: √(x + 41) = 1 + √(x − 20).
2. Square. The right side has three terms: x + 41 = 1 + 2√(x − 20) + x − 20.
3. Simplify: 60 = 2√(x − 20), so √(x − 20) = 30.
4. Square again: x − 20 = 900, so x = 920. Check: √961 − √900 = 31 − 30 = 1.
#watch Watch out
Square the whole side, not each term alone.
#check Check yourself
Put every solution into the first equation, not into the squared one.
#sum Remember
- Root alone, then the power on both sides, then solve.
- With an even index, always check: squaring can make false solutions.`,
  ep: `
# Exponents that go back
In x^(2/3) = 900, x has a fraction as its exponent. Take both sides to the power with the **reciprocal**: 2/3 times 3/2 is 1, so x stands alone.
You can also go step by step: the 2 above the line is a square, and the 3 below the line is a cube root. Take both back.
#example Example 1: An odd number above the line
x^(3/2) = 27,000
1. Take the cube root: x^(1/2) = 30.
2. Square: x = 900.
There is only one solution, because a number has only one cube root.
#example Example 2: An even number above the line
x^(2/3) = 900
1. The cube root of x has the square 900. So it is 30 or −30.
2. Take the cube: x is 27,000 or −27,000.
There are two solutions. Do not forget the negative one!
#example Example 3: No solution
x^(2/3) = −900 has no real solution. A square is never negative.
#example Example 4: First leave the power alone
5x^(3/2) − 1,000 = 39,000
1. Add 1,000: 5x^(3/2) = 40,000.
2. Divide by 5: x^(3/2) = 8,000.
3. The cube root is 20, and its square is 400. So x = 400.
#example Example 5: More than x in the parentheses
(x − 50)^(2/3) = 400
1. The cube root of x − 50 is 20 or −20.
2. So x − 50 is 8,000 or −8,000.
3. x is 8,050 or −7,950.
#example Example 6: A negative exponent
x^(−1/2) = 1/30. Turn both sides upside down: x^(1/2) = 30. So x = 900.
#example Example 7: A quadratic equation inside
x^(2/3) − 50x^(1/3) + 600 = 0
1. x^(2/3) is the square of x^(1/3). Write u for x^(1/3): u² − 50u + 600 = 0.
2. Factor: (u − 20)(u − 30) = 0. So u is 20 or 30.
3. Go back to x, with the cube of u: x is 8,000 or 27,000.
#watch Watch out
Do not multiply both sides by 3/2. An exponent is taken back with a power.
#check Check yourself
Look at the number above the line. Is it even? Then look for a second solution.
#sum Remember
- Use the reciprocal exponent on both sides.
- Even number above the line: two solutions, one or none.
- Odd number above the line: exactly one, when the root exists.`,
  fo: `
# Calculate with functions
You can add, subtract, multiply and divide numbers. You can do the same with functions:
- (f + g)(x) means f(x) + g(x), and (f − g)(x) means f(x) − g(x).
- (f · g)(x) means f(x) times g(x).
- (f/g)(x) means f(x) divided by g(x). Here g(x) cannot be 0.
The domain is the part where both functions work.
#example Example 1: Add and subtract
f(x) = 30√x + 20x and g(x) = 50√x − 40x
1. f + g: 80√x − 20x. Put together equal terms only.
2. f − g: −20√x + 60x. The minus sign belongs to both terms of g.
#example Example 2: A value of a quotient
f(x) = x² + 50 and g(x) = x − 40. What is (f/g)(50)?
1. f(50) = 2,550 and g(50) = 10.
2. 2,550 ÷ 10 = 255.
#example Example 3: Simplify a quotient
f(x) = x² − 900 and g(x) = x − 30
1. Factor f(x): (x − 30)(x + 30).
2. Cancel: (f/g)(x) = x + 30.
3. But g(30) is 0. So you must write x ≠ 30, also after you cancel.
#example Example 4: Multiply with roots
f(x) = √x + 20 and g(x) = √x − 50
1. √x times √x is x.
2. In the middle: −50√x + 20√x = −30√x.
3. At the end: 20 × (−50) = −1,000. So you get x − 30√x − 1,000.
#example Example 5: The domain of a quotient
f(x) = √(x − 20) and g(x) = x − 50
1. The root needs x ≥ 20.
2. The denominator is 0 at x = 50, so leave it out.
3. The domain is [20, 50) or (50, ∞).
If the root stands in the denominator, its zero is left out, too.
#example Example 6: A problem
x weeks after its opening, a museum has g(x) = 20x + 500 guests, and each one pays p(x) = x + 30 dollars. The income is the product. After 20 weeks: 900 × 50 = 45,000 dollars.
#example Example 7: Two zeros below the line
f(x) = √(x + 20) and g(x) = x² − 20x − 1,500
1. The root needs x ≥ −20.
2. g(x) = (x − 50)(x + 30) is 0 at 50 and at −30.
3. Leave 50 out. −30 is less than −20, so it is not in the domain, anyway.
4. The domain is [−20, 50) or (50, ∞).
#watch Watch out
Find the excluded values before you cancel. They stay excluded.
#check Check yourself
Put one number into f and g, and work with the two values. Does your new function give the same?
#sum Remember
- Work with the whole functions, in parentheses.
- For f/g, leave out every x with g(x) = 0.`,
  c1: `
# One function inside of another
Think of two machines in a row. x goes into the machine g, and g(x) comes out. Then g(x) goes into the machine f. The result is f(g(x)), a **composition**. Sometimes you see it as (f ∘ g)(x).
To find its equation, put the whole expression g(x) in for x in f. Always use parentheses.
#example Example 1: The linear function outside
f(x) = 20x + 50 and g(x) = x² − 30
1. Put g(x) in for x: 20(x² − 30) + 50.
2. Multiply out: 20x² − 600 + 50.
3. f(g(x)) = 20x² − 550.
#example Example 2: The quadratic function outside
f(x) = x² + 50 and g(x) = x − 30
1. Put g(x) in for x: (x − 30)² + 50.
2. The square has three terms: x² − 60x + 900 + 50.
3. f(g(x)) = x² − 60x + 950.
#example Example 3: The order matters
With the same two functions, g(f(x)) is (x² + 50) − 30 = x² + 20. That is another function. Begin with the function inside of the parentheses, close to x.
#example Example 4: x stands there two times
f(x) = x² − 20x + 30 and g(x) = 10x + 50
1. Put g(x) in for both x: (10x + 50)² − 20(10x + 50) + 30.
2. Multiply out: 100x² + 1,000x + 2,500 − 200x − 1,000 + 30.
3. f(g(x)) = 100x² + 800x + 1,530.
#example Example 5: Take a function apart
h(x) = (x − 40)² + 70 is a composition. Inside, there is g(x) = x − 40. Write x for the parentheses, and you get the outer function: f(x) = x² + 70.
#example Example 6: A shop
At a price of p dollars, a shop's income is I(p) = 100p − p² dollars. After x price cuts, the price is 50 − 10x dollars. Put this in for p: 100(50 − 10x) − (50 − 10x)² = 2,500 − 100x². So price cuts make the income smaller here.
#example Example 7: Find the outer function
g(x) = x + 20 and f(g(x)) = x² + 70x + 1,100. What is f(x)?
1. x² must come from (x + 20)², and that is x² + 40x + 400.
2. What is left? 30x + 700.
3. 30x must come from 30(x + 20), and that is 30x + 600. Now 100 is left.
4. So f(x) = x² + 30x + 100.
#watch Watch out
f(g(x)) is not f(x) times g(x).
#check Check yourself
Put x = 1 into g, and the result into f. Does your equation give the same value?
#sum Remember
- Put the whole inner function in for every x of the outer function.
- Use parentheses, and then multiply out.
- f(g(x)) and g(f(x)) are usually different.`,
  c2: `
# Two straight lines in a row
What happens when both functions are linear? Then f(g(x)) is linear, too. Its slope is the **product** of the two slopes.
#example Example 1: Find f(g(x))
f(x) = 20x + 30 and g(x) = 40x − 50
1. Put g(x) in for x: 20(40x − 50) + 30.
2. Multiply out: 800x − 1,000 + 30.
3. f(g(x)) = 800x − 970.
#example Example 2: The other order
g(f(x)) is 40(20x + 30) − 50 = 800x + 1,150. The slope is the same, but the last number is not.
#example Example 3: A function into itself
f(x) = 20x + 30. What is f(f(x))?
1. Put f(x) in for x: 20(20x + 30) + 30.
2. f(f(x)) = 400x + 630.
That is not 2 times f(x), and not the square of f(x).
#example Example 4: Fractions
f(x) = 60x − 90 and g(x) = (1/30)x + 20. Then g(f(x)) is (1/30)(60x − 90) + 20 = 2x + 17.
#example Example 5: Two discounts
A bike costs x dollars. You have a coupon for $80 off, and there is a sale with 15% off.
- Coupon first: 0.85(x − 80) = 0.85x − 68.
- Sale first: 0.85x − 80.
The order makes a difference of 12 dollars! When the sale comes first, the coupon keeps its full value.
#example Example 6: Three functions
For f(g(h(x))), begin with h, then use g, and then f. With h(x) = x + 20, g(x) = 30x and f(x) = x − 50, you get x + 20, then 30x + 600, and then 30x + 550.
#example Example 7: Find a function from the composition
f is linear with a positive slope, and f(f(x)) = 900x + 620. What is f(x)?
1. Write f(x) = ax + b. Then f(f(x)) = a(ax + b) + b.
2. The slope is a² = 900, so a = 30.
3. The last number is 30b + b = 620, so 31b = 620 and b = 20.
4. f(x) = 30x + 20.
In the same way, you can find g when you know f and f(g(x)): put g(x) in for x, and solve for g(x).
#watch Watch out
The number in front multiplies every term in the parentheses, also the last one.
#check Check yourself
Put x = 0 into the inner function, and then go on. Do you get the last number of your equation?
#sum Remember
- f(g(x)) of two linear functions is linear.
- Begin inside, and work from there to the outside.
- The order changes the result.`,
  c3: `
# Two steps to a number
For a value like f(g(30)), you do not need the equation of the composition. Work from the **inside** to the outside:
1. Find g(30).
2. Put this number into f.
#example Example 1: With equations
f(x) = 20x − 50 and g(x) = 3x + 40. What is f(g(30))?
1. g(30) = 130.
2. f(130) = 2,550.
#example Example 2: The other order
g(f(30)) begins with f: f(30) = 550. Then g(550) = 1,690. It is not the same number.
#example Example 3: With a table
The table shows f and g. What is f(g(20))?
1. Look up g(20) in the last row: it is 40.
2. Now go to the column with x = 40, and read f there: 15.
The value of g becomes the new x.
#example Example 4: With graphs
Find g at the height first. What is f(g(1)) in this picture?
1. At x = 1, the line g has the height 3.
2. Now go to x = 3. There, the line f has the height 2. So f(g(1)) is 2.
#example Example 5: Three steps
f(g(f(x))) begins with f, then comes g, and then f again. Write each value down before you go on.
#example Example 6: Which x do you need?
f(x) = 20x − 50 and g(x) = 3x + 40. For which x is f(g(x)) = 1,950?
1. Go back from the outside: 20 times g(x) is 2,000, so g(x) = 100.
2. 3x + 40 = 100 gives x = 20.
#example Example 7: A missing number
f(x) = ax + 30, g(x) = x + 40, and f(g(10)) = 1,030. What is f(g(20))?
1. g(10) = 50. So 50a + 30 = 1,030, and a = 20.
2. Now g(20) = 60.
3. f(60) = 1,230.
#watch Watch out
Do not work out f(30) and g(30) and multiply them. The second function never sees the first number, only the result of the first step.
#check Check yourself
Which function stands next to the number? It must come first.
#sum Remember
- Begin inside, and use the result as the new x.
- In a table, go to the new column.
- In a graph, go to the new x.`,
  c4: `
# A square in the chain
Now one of the two functions is quadratic. The way is the same: from the **inside** to the outside. But take care with squares and signs.
#example Example 1: The quadratic function outside
f(x) = 2x² − 50 and g(x) = 3x − 10. What is f(g(20))?
1. g(20) = 50.
2. Square first: 50² = 2,500. Then multiply: 5,000.
3. f(50) = 4,950.
#example Example 2: The quadratic function inside
With the same functions, g(f(20)) begins with f: f(20) = 750. Then g(750) = 2,240.
#example Example 3: A negative number in between
If g(x) is −30, its square is 900, not −900. Use parentheses for negative numbers.
#example Example 4: With graphs
The curve is f, and the line is g. What is g(f(3))?
1. At x = 3, the curve has the height 1.
2. At x = 1, the line has the height −1. So the value is −1.
#example Example 5: A circle that grows
Oil makes a circle on water. After t seconds, its radius is r(t) = 20t {centimeters|inches}, and its area is A(r) = πr². What is the area after 5 seconds?
1. The radius is 100 {centimeters|inches}.
2. The area is 10,000π square {centimeters|inches}.
In general, A(r(t)) is 400πt². Square the 20, too!
#example Example 6: Go back
f(x) = x² + 100 and g(x) = x − 40. For which x is f(g(x)) = 1,000?
1. The square of g(x) must be 900. So g(x) is 30 or −30.
2. x − 40 = 30 gives 70, and x − 40 = −30 gives 10.
There are two solutions. In a problem with time or length, often only the positive one makes sense.
#example Example 7: When is the order not important?
f(x) = x² − 50 and g(x) = x + 20. For which x is f(g(x)) = g(f(x))?
1. f(g(x)) = x² + 40x + 350.
2. g(f(x)) = x² − 30.
3. Put them equal: 40x + 350 = −30, so x is −380/40 = −9.5.
For all other x, the order matters.
#watch Watch out
In 2x², the exponent belongs only to x. First square, then multiply by 2.
#check Check yourself
Did you square the whole value of the inner function, also its sign?
#sum Remember
- Begin inside, and use the result as the new x.
- Square before you multiply.
- Going back from a square gives two possible numbers.`,
  ii: `
# Back to the beginning
Put on your socks and then your shoes. To go back, you take off the shoes first and then the socks: opposite steps, in the opposite order. An **inverse function** does this with numbers.
f and g are inverse functions when each one takes back the other one:
- f(g(x)) = x for every x in the domain of g,
- g(f(x)) = x for every x in the domain of f.
#example Example 1: Test two functions
f(x) = 20x + 60 and g(x) = (1/20)x − 3
1. f(g(x)) = 20((1/20)x − 3) + 60. That is x − 60 + 60 = x.
2. g(f(x)) = (1/20)(20x + 60) − 3. That is x + 3 − 3 = x.
Both give x, so they are inverse functions.
#example Example 2: Nearly right is not right
f(x) = 20x + 60 and g(x) = (1/20)x − 60. Here f(g(x)) is x − 1,200 + 60, and that is x − 1,140. So they are not inverse functions: the steps stand in the wrong order.
#example Example 3: In words
f multiplies by 20, adds 50, and takes the cube. The inverse function takes the cube root, subtracts 50, and divides by 20.
#example Example 4: Cubes and roots
f(x) = (x − 20)³ + 30 and g(x) = ∛(x − 30) + 20 are inverse functions. Look at the steps: f subtracts 20, takes the cube and adds 30. g subtracts 30, takes the cube root and adds 20.
#example Example 5: Fractions
f(x) = 50/(x − 20) + 30. To go back, subtract 30. Then 50/(x − 20) is left. Divide 50 by it, and add 20. So g(x) = 50/(x − 30) + 20.
#example Example 6: Not for every x
f(x) = x² and g(x) = √x. Is g(f(x)) always x? For x = −30, f gives 900, and g gives 30, not −30. So g takes f back only for x ≥ 0.
#example Example 7: Its own inverse
For which a is f(x) = (ax + 50)/(20x − 30) its own inverse function?
1. Switch x and y: x(20y − 30) = ay + 50.
2. Collect the terms with y: y(20x − a) = 30x + 50.
3. So y = (30x + 50)/(20x − a). This is f(x) again when a = 30.
#watch Watch out
An inverse function is not 1 divided by f(x), and it is not f(x) with other signs.
#check Check yourself
Try one number: put it into f, and the result into g. Do you get the first number back?
#sum Remember
- Inverse functions: f(g(x)) = x and g(f(x)) = x.
- Opposite steps, in the opposite order.`,
  ig: `
# Read a graph the other way
f takes x to a height. The inverse function f⁻¹ goes back: it takes the height to x. So you need no new graph. Read the graph of f the other way:
- For f(a), begin on the x-axis at a, and read the height.
- For f⁻¹(a), look for the height a, and read the x-value.
#example Example 1: Two different questions
The point (20, 50) lies on the graph of f. Then f(20) = 50, and f⁻¹(50) = 20. The two numbers change places.
#example Example 2: See it
The picture shows f and g. What is f⁻¹(3)?
1. Look for the height 3 on the graph of f.
2. This point is (2, 3). So f⁻¹(3) is 2.
#example Example 3: One function after the other
In the same picture, what is g(f⁻¹(3))?
1. Begin inside: f⁻¹(3) is 2.
2. Now read g at x = 2: the height is 0. So the value is 0.
#example Example 4: The inverse at the end
What is f⁻¹(g(−2))?
1. Begin with g: at x = −2, its height is 1.
2. Look for the height 1 on the graph of f. It is there at x = 0. So the value is 0, too.
#example Example 5: Calculate with the values
For f⁻¹(50) + f⁻¹(70), read both x-values, and then add them. Do not add 50 and 70 first.
#example Example 6: An equation
f⁻¹(x) + 30 = 80. What is x?
1. f⁻¹(x) = 50.
2. So x is the height at 50: x = f(50). Read it in the graph.
With f⁻¹(20x − 30) = 50, the whole expression 20x − 30 is f(50). Then solve for x.
#example Example 7: Two graphs, backward
In the picture, for which x is f⁻¹(g(x)) = −3?
1. Then g(x) must be f(−3). The graph of f has the height −2 there.
2. Where does g have the height −2? At x = 4. So x is 4.
#watch Watch out
The small ⁻¹ is not an exponent. f⁻¹(3) is not 1 divided by f(3).
#check Check yourself
Say your answer the other way: does f take your answer to the number in the parentheses?
#sum Remember
- f(a): begin at x = a, and read the height.
- f⁻¹(a): begin at the height a, and read x.
- Begin inside when two functions stand together.`,
  fi: `
# Switch x and y
An inverse function changes input and output. So its equation comes from a simple idea:
1. Write y for f(x).
2. Switch x and y.
3. Solve for y. This is f⁻¹(x).
For a **relation**, a set of pairs, you only switch the two numbers of each pair.
#example Example 1: A set of pairs
The inverse of {(20, 50), (30, 70), (40, 50)} is {(50, 20), (70, 30), (50, 40)}. Is it a function? No: 50 has two partners, 20 and 40.
#example Example 2: A cubic function
f(x) = (x − 20)³ + 50
1. Switch: x = (y − 20)³ + 50.
2. Subtract 50, and take the cube root: ∛(x − 50) = y − 20.
3. f⁻¹(x) = ∛(x − 50) + 20.
#example Example 3: A number in front
f(x) = 20x³ − 70. Switch x and y, and add 70: x + 70 = 20y³. Divide by 20 before you take the cube root: f⁻¹(x) = ∛((x + 70)/20).
#example Example 4: A square root function
f(x) = √(x − 30) + 20
1. Switch: x = √(y − 30) + 20, so x − 20 = √(y − 30).
2. Square: f⁻¹(x) = (x − 20)² + 30.
3. f has only values from 20 up. So the inverse has the domain x ≥ 20. Without this, you would have a whole parabola.
#example Example 5: A quadratic function with a part of its domain
f(x) = (x − 50)² + 20 for x ≤ 50
1. Switch: x − 20 = (y − 50)².
2. y − 50 is the positive or the negative root. y must be at most 50, so take the negative one.
3. f⁻¹(x) = 50 − √(x − 20).
#example Example 6: A rational function
f(x) = (20x + 30)/(x − 50)
1. Switch: x(y − 50) = 20y + 30.
2. Collect the terms with y: xy − 20y = 50x + 30.
3. Factor y out, and divide: f⁻¹(x) = (50x + 30)/(x − 20).
#example Example 7: Complete the square first
f(x) = x² − 40x + 450 for x ≥ 20
1. Here x stands two times. Complete the square: (x − 20)² + 50.
2. Switch: x − 50 = (y − 20)².
3. y is at least 20, so take the positive root: f⁻¹(x) = 20 + √(x − 50).
#watch Watch out
The last step of f is taken back first. In Example 2, that is the 50, not the 20.
#check Check yourself
Put one number into f, and the result into your inverse. Do you get the first number back?
#sum Remember
- Switch x and y, and then solve for y.
- The range of f becomes the domain of the inverse.
- For a square, the domain of f says which root counts.`,
  gi: `
# A mirror for graphs
For the inverse function, each point changes its two numbers: (20, 50) becomes (50, 20). In the picture, this is a reflection over the line y = x, the diagonal through the corner of the axes.
#example Example 1: See it
The picture shows f and its inverse g. The point (−1, 3) of f becomes (3, −1) on g. Fold the paper along the line y = x, and the two graphs lie on each other.
#example Example 2: Domain and range change places
A graph goes from the point (20, 30) up to the point (70, 90).
- f has the domain [20, 70] and the range [30, 90].
- f⁻¹ has the domain [30, 90] and the range [20, 70].
#example Example 3: Is the inverse a function?
Use the **horizontal line test**. If a horizontal line meets the graph two times, one height belongs to two x-values. Then the inverse is not a function.
- A parabola fails the test, and so does a graph like a V.
- A line with a slope, a cube root and y = x³ pass it.
#example Example 4: Take only a part
A parabola has the vertex (30, 20). Take only the part with x ≥ 30, or only the part with x ≤ 30. Each part alone passes the test. A part with points on both sides of the vertex does not.
#example Example 5: From the inverse back to f
The graph of f⁻¹ starts at (20, 50) and goes up like a square root: f⁻¹(x) = √(x − 20) + 50. Then f is half of a parabola with the vertex (50, 20): f(x) = (x − 50)² + 20 for x ≥ 50.
#example Example 6: Graphs that do not change
Some functions are their own inverse. Their graph is its own mirror image over y = x. For example, y = 50 − x: switch x and y, and x = 50 − y is the same line. The same happens with y = 50/x.
#example Example 7: Where do they meet?
f(x) = √(10x + 2,000). Where do the graphs of f and f⁻¹ meet?
1. f rises, so the two graphs can meet only on the mirror line. There, f(x) = x.
2. Square: 10x + 2,000 = x², so x² − 10x − 2,000 = 0.
3. Factor: (x − 50)(x + 40) = 0. A root is never negative, so only 50 counts.
4. They meet at the point (50, 50).
#watch Watch out
The mirror is not an axis. A reflection over the y-axis changes only a sign, not the places of the numbers.
#check Check yourself
Take one point of f, and switch its numbers. Does this point lie on your graph?
#sum Remember
- f⁻¹ is the reflection of f over the line y = x.
- Domain and range change places.
- The inverse is a function when f passes the horizontal line test.`,
  it: `
# Read a table backward
In a table, f takes the number in the first row to the number below it. The inverse function goes **up**:
- For f(a), look for a in the row of x, and read down.
- For f⁻¹(a), look for a in the row of f(x), and read the x above it.
#example Example 1: One step
Look at the table. What is f⁻¹(40)?
1. Look for 40 in the row of f(x).
2. Above it stands x = 20. So f⁻¹(40) is 20.
#example Example 2: The inverse first
What is g(f⁻¹(40))?
1. Begin inside: f⁻¹(40) is 20.
2. Read g at x = 20: it is 30.
#example Example 3: The inverse second
What is f⁻¹(g(30))?
1. g(30) is 20.
2. Look for 20 in the row of f(x). Above it stands x = 40. So the value is 40.
#example Example 4: Two inverse functions
What is f⁻¹(g⁻¹(40))?
1. Look for 40 in the row of g(x): above it stands 10.
2. Look for 10 in the row of f(x): above it stands 30. So the value is 30.
#example Example 5: A new function
h(x) = f(x) + 70. What is h⁻¹(110)?
1. h(x) must be 110. So f(x) must be 40.
2. The table gives x = 20.
First take back the steps of h, and then use the table.
#example Example 6: An equation
f⁻¹(x) = g(10). What is x?
1. g(10) is 40, so f⁻¹(x) = 40.
2. This means that f takes 40 to x. So x is f(40), and that is 20.
#example Example 7: The inverse of a composition
h(x) = f(g(x)). What is h⁻¹(10)?
1. f must give 10. That happens at 30, so g(x) must be 30.
2. g gives 30 at x = 20. So h⁻¹(10) is 20.
f was the last step of h, so you take it back first.
#watch Watch out
Do not mix up the rows. For f⁻¹, you never look for the number in the row of x.
#check Check yourself
Go forward with your answer. Do you come back to the number in the question?
#sum Remember
- f(a): read down. f⁻¹(a): read up.
- Begin inside when two functions stand together.
- For h(x) = f(g(x)), take back f first, and then g.`,
}, {
  dr: { "Example 4: See it": graph([(x) => (x >= -3 - 1e-9 ? Math.sqrt(Math.max(0, x + 3)) - 2 : NaN)], { pts: [[-3, -2], [-2, -1], [1, 0]] }) },
  c3: { "Example 3: With a table": tab2([10, 20, 30, 40], [35, 25, 20, 15], [20, 40, 10, 30]), "Example 4: With graphs": two((x) => x - 1, (x) => 4 - x, [[-2, -3], [3, 2]], [[1, 3], [4, 0]]) },
  c4: { "Example 4: With graphs": two((x) => (x - 2) ** 2, (x) => x - 2, [[1, 1], [2, 0], [3, 1]], [[-2, -4], [1, -1]]) },
  ig: { "Example 2: See it": two((x) => x + 1, (x) => (x <= 2 ? -x / 4 + 0.5 : 2 - x), [[-3, -2], [0, 1], [2, 3]], [[-2, 1], [2, 0], [4, -2]]) },
  gi: { "Example 1: See it": two((x) => 2 - x ** 3, (x) => Math.cbrt(2 - x), [[-1, 3], [0, 2], [1, 1]], [[3, -1], [2, 0]]) },
  it: { "Example 1: One step": tab2([10, 20, 30, 40], [30, 40, 10, 20], [40, 30, 20, 10]) },
});
