// Grade 8 Topic 1: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";
import { rep as r } from "./shared";

const line = (lo: number, hi: number, pts: [number, string][], den = 1): CountPic => ({ kind: "iline", lo: lo * den, hi: hi * den, st: 1, lab: den === 1 ? 1 : 5, ...(den > 1 ? { den } : {}), pts: pts.map(([v, t]) => [v * den, t]) }) as CountPic;

export const INTRO1 = intros({
  rdf: `
# A decimal that never ends can still be a fraction
In ${r("0.", "36")}, the line over 36 says: these two digits repeat forever, 0.363636… Every decimal that repeats is a fraction. There is a trick to find it: make the endless part cancel.
#example Example 1: Two digits repeat
Write x = ${r("0.", "36")} as a fraction.
1. Two digits repeat, so multiply by 100: 100x = ${r("36.", "36")}.
2. Subtract x = ${r("0.", "36")}. The endless parts are equal, so they cancel: 99x = 36.
3. Divide by 99 and simplify: x = 36/99 = **4/11**.
#example Example 2: One digit or three digits
- One digit repeats: 10x − x = 9x. So ${r("0.", "7")} = 7/9.
- Three digits repeat: 1,000x − x = 999x. So ${r("0.", "185")} = 185/999 = **5/27**.
#example Example 3: With a whole number
x = ${r("8.", "45")}. Then 100x = ${r("845.", "45")}, and 100x − x = 845 − 8. So **99x = 837**. Take away the 8 as well!
#example Example 4: Some digits do not repeat
In x = ${r("0.9", "4")} only the 4 repeats. Move the point twice, until the same digits stand after it:
1. 100x = ${r("94.", "4")} and 10x = ${r("9.", "4")}.
2. 100x − 10x = 94 − 9, so 90x = 85.
3. x = 85/90 = **17/18**.
#example Example 5: From a fraction to a decimal
Divide 10 by 27: 0.370370… After three digits the same remainder comes back, so 370 repeats: 10/27 = ${r("0.", "370")}.
#example Example 6: Calculate with repeating decimals
What is ${r("0.", "5")} ÷ ${r("0.", "15")}? Change both decimals to fractions first. You cannot divide decimals that never end.
1. ${r("0.", "5")} = 5/9 and ${r("0.", "15")} = 15/99 = 5/33.
2. 5/9 ÷ 5/33 = 5/9 × 33/5 = 33/9.
3. That is 11/3, or **3 2/3**.
#watch Watch out
${r("0.", "36")} is not 36/100. The decimal 0.36 ends, but ${r("0.", "36")} does not. Repeating digits give 9, 99 or 999 in the denominator.
#check Check yourself
Divide the numerator by the denominator. Do you get the decimal back? 4 ÷ 11 = 0.3636…
#sum Remember
- Multiply by 10, 100 or 1,000 until the same digits stand after the point.
- Subtract. The endless part cancels.
- Divide and simplify.`,
  fdm: `
# Two ways to write one number
A fraction is a division: 3/8 means 3 ÷ 8. So every fraction or mixed number is also a decimal. Either the decimal ends, or some digits repeat.
#example Example 1: A decimal that ends
Write 21.4375 as a mixed number.
1. The part after the point has four places: 4,375/10,000.
2. Simplify: divide both numbers by 625. You get 7/16.
3. So 21.4375 = **21 7/16**.
#example Example 2: A mixed number
20 9/16: keep the 20 and divide 9 by 16. 9 ÷ 16 = 0.5625, so 20 9/16 = **20.5625**.
#example Example 3: Some digits repeat
Write −197/22 as a decimal. 197 ÷ 22 = 8 with the remainder 21. Go on with the 21: 21 ÷ 22 = 0.9545454… Only 54 repeats. So −197/22 = −${r("8.9", "54")}. The minus sign stays.
#example Example 4: From a repeating decimal
${r("9.", "27")}: for the two repeating digits, take 99. 27/99 = 3/11, so it is **9 3/11**. As one fraction: 9 × 11 + 3 = 102, so 102/11.
#example Example 5: Subtract
How much greater is 0.95 than ${r("0.", "6")}? As fractions: 19/20 − 2/3. The common denominator is 60: 57/60 − 40/60 = **17/60**.
#example Example 6: A digit far away
Which digit is the 50th one after the point of 5/37 = ${r("0.", "135")}? The group has 3 digits. 50 ÷ 3 = 16 with the remainder 2. So it is the second digit of the group, the 3.
#example Example 7: What is the whole?
Lin reads ${r("0.2", "7")} of a book in May and 0.5 of it in June. Then 64 pages are left. How many pages does the book have?
1. ${r("0.2", "7")} = 5/18 and 0.5 = 1/2.
2. Together: 5/18 + 9/18 = 14/18 = 7/9 of the book.
3. So 2/9 of the book is left, and that is 64 pages.
4. 64 ÷ 2/9 = 64 × 9/2 = **288** pages.
#watch Watch out
The denominator is not the decimal part: 1/16 is not 0.16. Divide 1 by 16: it is 0.0625.
#check Check yourself
Estimate. 9/16 is a little more than one half, so its decimal must be a little more than 0.5.
#sum Remember
- Fraction → decimal: divide the numerator by the denominator.
- A decimal that ends → put it over 10, 100, 1,000 … and simplify.
- Repeating digits → put them over 9, 99, 999.
- To calculate exactly, use fractions.`,
  rir: `
# Two kinds of numbers
A number is **rational** if it can be written as a fraction of two integers. All other real numbers are **irrational**. Real numbers are all the numbers on the number line, and each of them is one or the other.
- Rational: whole numbers, integers, fractions, decimals that end, decimals that repeat.
- Irrational: decimals that never end and never repeat.
#example Example 1: Easy to see
−17 = −17/1, 0.123 = 123/1,000 and ${r("0.", "54")} = 6/11. All three are fractions, so all three are **rational**.
#example Example 2: The number π
π = 3.14159265… never ends and never repeats. So π is **irrational**. 22/7 and 3.14 are only near π. They are rational, but they are not equal to π.
#example Example 3: Roots
√400 = 20 is rational, because 400 is a square number. √401 is irrational, because 401 is not a square number: no fraction times itself is 401.
#example Example 4: A pattern is not enough
0.050050005… has a pattern: one zero more each time. But no group of digits repeats, so it is irrational. In ${r("0.", "50")}, the group 50 repeats, so it is rational.
#example Example 5: Calculate first
- √17 × √17 = 17: rational.
- √17 − √17 = 0: rational.
- 20π ÷ π = 20: rational.
- √17 + 20: irrational. A rational number added to an irrational one cannot make it rational.
- 20 × √17: irrational, too.
#example Example 6: Two roots with letters
x = √68 and y = √17. Which results are rational?
1. Look for a square number inside: 68 = 4 × 17, so x = √4 × √17 = 2√17.
2. x + y = 2√17 + √17 = 3√17: irrational.
3. x − y = √17: irrational.
4. x × y = 2 × √17 × √17 = 34: rational.
5. x ÷ y = 2: rational.
#watch Watch out
"It never ends" is not enough. ${r("0.", "3")} never ends either, but it is 1/3. An irrational number never ends **and** never repeats. And not every root is irrational: √400 is 20.
#check Check yourself
Can you write the number as a fraction? Then it is rational.
#sum Remember
- Fractions, decimals that end, decimals that repeat: rational.
- π and roots of numbers that are not square numbers: irrational.
- With two irrational numbers, work out the result before you decide.`,
  rsr: `
# Is there a square number under the root?
The square root of a whole number is either a whole number or irrational. There is nothing in between. So you only need to know the square numbers.
#example Example 1: Whole numbers
- 32 × 32 = 1,024, so √1,024 = **32** is rational.
- √1,030 is irrational: 32² = 1,024 and 33² = 1,089, and 1,030 lies between them.
#example Example 2: Zeros
√90,000 = 300, because 300 × 300 = 90,000. But √9,000 is irrational: 9,000 is 10 times 900, and 10 is not a square number. Zeros must come in pairs.
#example Example 3: Decimals
Write the decimal as a fraction. 10.24 = 1,024/100, and both numbers are square numbers. So √10.24 = 32/10 = 3.2. But 102.4 = 1,024/10, and 10 is not a square number. So √102.4 is irrational.
#example Example 4: Count them
How many of the roots √300, √301, …, √500 are rational? Look for square numbers: 18² = 324, 19² = 361, 20² = 400, 21² = 441, 22² = 484. There are five. The next one, 23² = 529, is too great.
#example Example 5: A product under the root
Neither 32 nor 50 is a square number. But 32 × 50 = 1,600, and that is 40². So √(32 × 50) is rational. Always work out the product first.
#example Example 6: The least factor
When is √(112n) a whole number? 112 = 16 × 7 = 4² × 7. The 16 is a square number, but the 7 has no partner. So the least n is 7: 112 × 7 = 784 = 28².
#example Example 7: Count all n
n is a whole number from 1 to 1,000. For how many of these n is √(11n) rational?
1. 11n must be a square number. So n must bring the second factor 11, and the rest must be a square number: n = 11 × 1, 11 × 4, 11 × 9, and so on.
2. The greatest one: 1,000 ÷ 11 is about 90.9. The greatest square number up to 90.9 is 81 = 9².
3. So n can be 11 times 1², 2², 3², …, 9². That makes nine numbers.
#watch Watch out
A number with many zeros, or an even number, does not have to be a square number. Test it: between which two square numbers does it lie?
#check Check yourself
Multiply your root by itself. Do you get exactly the number under the root?
#sum Remember
- Square number under the root → rational. No square number → irrational.
- Fractions: numerator and denominator must both be square numbers, in simplest form.
- Products: work them out first, or look for pairs of equal factors.`,
  esr: `
# Between which two numbers is the root?
√230 is irrational, so you cannot write it exactly as a decimal. But you can find out about how large it is. Look for the square numbers on both sides.
#example Example 1: Two whole numbers in a row
Where is √1,000?
1. 31² = 961 and 32² = 1,024.
2. 1,000 lies between 961 and 1,024.
3. So √1,000 is between **31 and 32**.
#example Example 2: The nearest whole number
1,000 is 39 more than 961, but only 24 less than 1,024. It is nearer to 1,024, so √1,000 is about **32**.
#example Example 3: The nearest tenth
Round √1,000 to the nearest tenth. Try: 31.6² = 998.56 and 31.7² = 1,004.89. 1,000 is nearer to 998.56, so √1,000 is about **31.6**.
#example Example 4: Half steps
Which root lies between 30.5 and 31? Square both: 30.5² = 930.25 and 31² = 961. So √950 fits, but √925 and √970 do not.
#example Example 5: A factor in front
20√3 means 20 × √3. Bring the 20 under the root: 20√3 = √400 × √3 = √1,200. 34² = 1,156 and 35² = 1,225, so 20√3 is between 34 and 35.
#example Example 6: The largest square
You have 1,000 square tiles and lay the largest square possible. √1,000 is between 31 and 32, so 31 tiles are in a row. That takes 961 tiles, and 39 are left over.
#example Example 7: Two roots together
Between which two whole numbers in a row is √200 + √300?
1. √200 is about 14.1, because 14.1² = 198.81.
2. √300 is about 17.3, because 17.3² = 299.29.
3. 14.1 + 17.3 = 31.4. So the sum is between 31 and 32.
Adding under the root is wrong: √500 is only about 22.4.
#watch Watch out
The root is not half of the number. √1,000 is about 32, not 500.
#check Check yourself
Square your estimate. Is the result near the number under the root?
#sum Remember
- Find the square numbers below and above.
- The nearer square number tells the nearest whole number.
- For tenths, square decimals such as 31.6.
- With two roots, estimate each one first.`,
  inl: `
# Every root has its place
Irrational numbers have exact places on the number line, just like whole numbers. To find the place of a root, compare squares.
#example Example 1: Between whole numbers
Where is √150? 12² = 144 and 13² = 169. So √150 is between 12 and 13. 150 is much nearer to 144, so the point is near 12.
# The point for √150
It stands a little to the right of 12.
#example Example 2: From the point to the number
A point is between 13 and 14. Then its square is between 169 and 196. So it can show √180, but not √200.
#example Example 3: With tenths
Where exactly is √150? 12.2² = 148.84 and 12.3² = 151.29. So it is between 12.2 and 12.3, about in the middle.
#example Example 4: Negative roots
−√150 is the opposite of √150. It lies just as far on the other side of 0, between −13 and −12. It is nearer to −12.
#example Example 5: Add or subtract
Where is √150 − 10? Take 10 away from both ends: 12 − 10 = 2 and 13 − 10 = 3. So it is between 2 and 3. For 20 − √150, the order turns around: 20 − 13 = 7 and 20 − 12 = 8. It is between 7 and 8.
#example Example 6: How many roots are between two points?
P is at 11.3, and Q is at 12.1. How many whole numbers have their square root between P and Q?
1. Square both: 11.3² = 127.69 and 12.1² = 146.41.
2. The whole numbers between them go from 128 to 146.
3. Count them: 146 − 128 + 1 = 19. So there are **19** numbers.
#watch Watch out
Do not look for √150 near 75. A root is the number whose square is 150, not half of 150.
#check Check yourself
Square the whole numbers on both sides of your point. Does the number under the root lie between the two squares?
#sum Remember
- A root lies between the two whole numbers whose squares are around it.
- For a better place, try tenths.
- The minus sign in front takes the point to the other side of 0.`,
  cmpr: `
# Write them all as decimals
Roots, fractions, repeating decimals and π look very different. To compare them, write each one as a decimal with two or three places.
#example Example 1: A root and a fraction
Which is greater, √137 or 11 3/4? 11.7² = 136.89, so √137 is about 11.70. And 11 3/4 = 11.75. So **√137 < 11 3/4**.
#example Example 2: Square both
Is 11.5 less than √130? Instead of finding the root, square the decimal: 11.5² = 132.25. That is more than 130, so **11.5 > √130**. This works for positive numbers.
#example Example 3: Repeating decimals
Compare ${r("11.", "3")}, 11.3 and ${r("11.", "30")}. Write out the digits: 11.333…, 11.300… and 11.3030… So 11.3 < ${r("11.", "30")} < ${r("11.", "3")}.
#example Example 4: Negative numbers
√130 is about 11.40, so −√130 is about −11.40. Compare it with −11.2. Of two negative numbers, the one farther from 0 is less. So −√130 < −11.2.
#example Example 5: Work out the value first
Order 5√5, π + 8 and √140. 5√5 = √125 is about 11.18. π + 8 is about 11.14. √140 is about 11.83. So the order is π + 8, 5√5, √140.
#example Example 6: A number between two roots
Which decimal is between √130 and √140? Its square must be between 130 and 140. 11.6² = 134.56, so 11.6 fits. 12.1² = 146.41 is too great.
#example Example 7: Count the integers
How many integers are between −√150 and 4√11?
1. −√150 is between −13 and −12. So the first integer is −12.
2. 4√11 = √16 × √11 = √176, and 13² = 169, 14² = 196. So the last integer is 13.
3. From −12 to −1 there are 12 integers, then comes 0, then 13 more: 12 + 1 + 13 = **26**.
#watch Watch out
Round only at the end. √11 is about 3.3, and 4 × 3.3 is about 13. If you round √11 to 3 first, you get only 12.
#check Check yourself
Put the numbers on a number line in your mind. Do they stand in the order that you found?
#sum Remember
- Decimals make numbers of different kinds easy to compare.
- For positive numbers, the greater square belongs to the greater number.
- For negative numbers, farther from 0 means less.`,
  sqr: `
# Which number times itself?
The square root of a number is the positive number whose square it is. √1,024 asks: which number times itself is 1,024?
#example Example 1: Large square numbers
What is √1,849?
1. 40² = 1,600 and 50² = 2,500, so the root is between 40 and 50.
2. The last digit is 9. Only 3 × 3 = 9 and 7 × 7 = 49 end in 9. So try 43 and 47.
3. 1,849 is nearer to 1,600: 43 × 43 = 1,849. So √1,849 = **43**.
#example Example 2: Zeros
√250,000 = 500, because 500 × 500 = 250,000. Two zeros under the root give one zero in the root.
#example Example 3: Fractions
Take the root of the numerator and of the denominator: √(1,849/2,500) = **43/50**.
#example Example 4: Decimals
√0.1849 = **0.43**. The square has four decimal places, twice as many as the root.
#example Example 5: A sum under the root
A root sign works like parentheses. √(324 + 1,600) = √1,924, and that is not 18 + 40. First add, then take the root. Another one: √(1,600 + 900) = √2,500 = 50, not 40 + 30.
#example Example 6: Several roots
√400 + √2,500 × √1,600 = 20 + 50 × 40 = 20 + 2,000 = 2,020. Find each root, then multiply before you add.
#example Example 7: From a square to a rectangle
A square has an area of 1,600 square units. A rectangle has the same perimeter and is 25 units wide. How large is its area?
1. The side of the square is √1,600 = 40 units.
2. Its perimeter is 4 × 40 = 160 units.
3. Length and width of the rectangle make half of that, 80 units. So the length is 80 − 25 = 55 units.
4. The area is 25 × 55 = **1,375** square units.
#watch Watch out
The square root is not half of the number. And √(a + b) is not √a + √b.
#check Check yourself
Multiply your result by itself. Do you get the number under the root?
#sum Remember
- Think of square numbers: 11² = 121, 12² = 144, 13² = 169, 15² = 225, 20² = 400, 25² = 625.
- Fraction: two roots. Decimal: half as many places.
- First work under the root, then take the root.`,
  cbr: `
# Three equal factors
The cube root of a number is the number that you use as a factor **three times** to get it. ∛3,375 = 15, because 15 × 15 × 15 = 3,375. The name comes from the cube: its volume is edge × edge × edge.
#example Example 1: Find a cube root
What is ∛4,096? 10³ = 1,000 and 20³ = 8,000, so it is between 10 and 20. The last digit is 6, and only 6 × 6 × 6 = 216 ends in 6. Try 16: 16 × 16 = 256 and 256 × 16 = 4,096. So ∛4,096 = **16**.
#example Example 2: Zeros
∛27,000,000 = **300**. Three zeros under the root give one zero in the cube root.
#example Example 3: Fractions
∛(3,375/4,096) = **15/16**. Take the cube root of the numerator and of the denominator.
#example Example 4: Decimals
∛0.003375 = **0.15**. The cube has six decimal places, three times as many as the root.
#example Example 5: A product
Neither 75 nor 45 is a perfect cube. But 75 × 45 = 3,375, and that is 15³. So ∛(75 × 45) = 15.
#example Example 6: Both kinds of roots
√4,096 + ∛4,096 = 64 + 16 = 80. The little 3 makes the difference: two equal factors or three.
#example Example 7: A cube grows
A cube has a volume of 2,744 cubic units. The edges of a second cube are 6 units longer. What is its volume?
1. First edge: ∛2,744 = 14 units.
2. Second edge: 14 + 6 = 20 units.
3. Second volume: 20³ = **8,000** cubic units.
Just adding 6 to the volume would be wrong: the edges grow, not the volume.
#watch Watch out
A cube root is not a third of the number. And 15² = 225 has only two factors; the cube needs one more.
#check Check yourself
Use your result as a factor three times. Do you get the number under the root?
#sum Remember
- Know these cubes: 2³ = 8, 3³ = 27, 4³ = 64, 5³ = 125, 6³ = 216, 7³ = 343, 8³ = 512, 9³ = 729, 10³ = 1,000.
- Three zeros → one zero. Three times as many decimal places in the cube.
- From one cube to another, always go through the edge.`,
  rsq: `
# One undoes the other
Squaring and taking the square root are opposites, like adding and subtracting. Start with 21, square it: 441. Take the root: 21 again.
#example Example 1: The root of a number that is no square number
√211 is irrational. But its square is easy: √211 × √211 = 211, and (√211)² = **211**. That is what the root sign means.
#example Example 2: Two ways to say the same
"√1,764 = 42" and "42² = 1,764" say the same thing.
#example Example 3: A square
A square has an area of 211 square units. Its side is √211 units. If the side is √307 units, the area is 307 square units.
#example Example 4: A negative number
√((−70)²): first square, (−70)² = 4,900. Then take the root: √4,900 = 70. The root sign always means the positive root, so the result is 70, not −70.
#example Example 5: Find x
√x + 12 = 62.
1. Get √x alone: √x = 62 − 12 = 50.
2. Square: x = 50² = **2,500**.
#example Example 6: A factor under the root
√n = 50. What is √(49n)? The 49 stands under the root, too. So √(49n) = √49 × √n = 7 × 50 = **350**.
#example Example 7: Put it together
√x − 8 = 12. What is the value of √(81x) + √(100x)?
1. √x = 12 + 8 = 20.
2. √(81x) = 9√x = 180 and √(100x) = 10√x = 200.
3. 180 + 200 = **380**.
You do not need x itself: √x is enough.
#watch Watch out
In √(49n), take the root of 49, too. 49 × 50 would be far too much.
#check Check yourself
Put your x into the first equation. √2,500 + 12 = 50 + 12 = 62. It fits.
#sum Remember
- (√n)² = n for every n that is not negative.
- √(a × b) = √a × √b.
- To find x from √x, square. But first get √x alone.`,
  esq: `
# Get x² alone, then take the root
Which numbers have the square 1,600? 40 × 40 = 1,600, but also (−40) × (−40) = 1,600. So x² = 1,600 has **two** solutions.
#example Example 1: A square number
x² = 1,600: **x = 40 or x = −40**.
#example Example 2: No square number
x² = 411: 411 is not a square number, so leave the root: **x = √411 or x = −√411**. Do not round.
#example Example 3: A fraction
x² = 49/400: take the root of both numbers. **x = 7/20 or x = −7/20**.
#example Example 4: How many solutions?
First get x² alone. Then look at the other side.
- x² + 50 = 90 becomes x² = 40. A positive number: two solutions.
- x² + 50 = 50 becomes x² = 0. Only 0 fits: one solution.
- x² + 50 = 20 becomes x² = −30. No square is negative: no real solution.
#example Example 5: More steps
9x² − 100 = 14,300.
1. Add 100: 9x² = 14,400.
2. Divide by 9: x² = 1,600.
3. Take the root: x = 40 or x = −40.
#example Example 6: Parentheses with a square
(x − 15)² = 900. The parentheses can be 30 or −30, because both have the square 900.
- x − 15 = 30 gives x = 45.
- x − 15 = −30 gives x = −15.
So the solutions are **x = 45 or x = −15**.
#example Example 7: Use both solutions
7(x + 20)² + 50 = 750 has two solutions. What is their product?
1. Subtract 50: 7(x + 20)² = 700.
2. Divide by 7: (x + 20)² = 100.
3. The parentheses are 10 or −10. So x = −10 or x = −30.
4. The product: −10 × (−30) = **300**.
#watch Watch out
Do not forget the negative root. And do not divide by 2: a square is not a double.
#check Check yourself
Put both solutions into the equation. (−15 − 15)² = (−30)² = 900. It fits.
#sum Remember
- Undo + and −, then × and ÷, then the square.
- A positive number has two square roots, 0 has one, a negative number has none.
- With parentheses, solve two short equations.`,
  ecu: `
# One solution only
Which number has the cube 3,375? 15 × 15 × 15 = 3,375. What about −15? (−15)³ = −3,375, because three negative factors give a negative product. So x³ = 3,375 has only **one** solution.
#example Example 1: A perfect cube
x³ = 3,375: **x = 15**.
#example Example 2: No perfect cube
x³ = 411: leave the cube root: **x = ∛411**.
#example Example 3: A fraction
x³ = 343/8,000: take the cube root of both numbers. x = **7/20**.
#example Example 4: First get x³ alone
6x³ + 500 = 48,500.
1. Subtract 500: 6x³ = 48,000.
2. Divide by 6: x³ = 8,000.
3. Take the cube root: x = 20.
#example Example 5: Edge, face, surface
A cube has a volume of 8,000 cubic units. How large are all its faces together?
1. The edge is ∛8,000 = 20 units.
2. One face is 20 × 20 = 400 square units.
3. All 6 faces are 6 × 400 = **2,400** square units.
#example Example 6: A cube of parentheses
3(x − 5)³ − 100 = 23,900. Which number is x?
1. Add 100: 3(x − 5)³ = 24,000.
2. Divide by 3: (x − 5)³ = 8,000.
3. Take the cube root: x − 5 = 20.
4. Add 5: x = **25**.
#watch Watch out
Divide by the number in front before you take the cube root. And the value of the parentheses is not x yet.
#check Check yourself
Put your solution into the first equation: 3 × 20³ − 100 = 24,000 − 100 = 23,900. It fits.
#sum Remember
- Undo + and −, then × and ÷, then the cube.
- A cube has the same sign as its base, so there is one solution.
- The edge of a cube is the cube root of its volume.`,
  pns: `
# Two roots, one root sign
Every positive number has two square roots. The square roots of 1,600 are **40 and −40**, because both have the square 1,600. But the sign √ means only the positive one.
- √1,600 = 40
- −√1,600 = −40
- √(−1,600) is not a real number: no number times itself is negative.
#example Example 1: Where is the minus sign?
−√2,500: first take the root, 50. Then put the minus sign in front: **−50**. In √(−2,500), the minus sign stands under the root, and there is no such real number.
#example Example 2: Fractions and decimals
−√(49/400) = −7/20, and −√12.25 = −3.5, because 3.5 × 3.5 = 12.25.
#example Example 3: Square first
√((−30)²) = √900 = 30. Under the root stands 900, a positive number. So this root is a real number.
#example Example 4: Back to the number
One square root of a number is −35. Which number is it? (−35)² = **1,225**. The other root is 35.
#example Example 5: Several roots
−√400 + √900 × √2,500 = −20 + 30 × 50 = −20 + 1,500 = 1,480. Find each root, then multiply before you add.
#example Example 6: How far apart?
The square roots of 1,600 are 40 and −40. From −40 to 40 it is 80 units on the number line, twice the positive root.
#example Example 7: Choose the right roots
x² = 900 and y² = 1,600. What is the greatest possible value of x − y?
1. x can be 30 or −30, and y can be 40 or −40.
2. x − y is greatest if x is as great as possible and y is as small as possible.
3. 30 − (−40) = 30 + 40 = **70**.
The least possible value is −30 − 40 = −70.
#watch Watch out
"The square roots of 1,600" are two numbers. "√1,600" is one number, 40.
#check Check yourself
Square your result. And look again: is the minus sign in front of the root or under it?
#sum Remember
- √ means the positive root, −√ the negative one.
- A square root of a negative number is not a real number.
- "Which number has this square?" has two answers.`,
  pnc: `
# The sign goes through
(−15)³ = (−15) × (−15) × (−15) = −3,375. Three negative factors give a negative product. So the cube root of a negative number is a real number, and it is negative: ∛(−3,375) = **−15**.
#example Example 1: Zeros and signs
∛(−8,000) = −20. Without the minus sign, ∛8,000 = 20.
#example Example 2: A minus sign in front
- −∛8,000 = **−20**
- −∛(−8,000) = −(−20) = **20**: two minus signs make the number positive.
#example Example 3: Fractions
∛(−3,375/8,000) = **−3/4**, because −15/20 = −3/4. Take the cube root of both numbers and keep the sign.
#example Example 4: Decimals
∛(−0.003375) = **−0.15**. The cube has three times as many decimal places as its root.
#example Example 5: Two roots
∛(−8,000) + √900 = −20 + 30 = 10. Find each root first. Then use the rules for negative numbers.
#example Example 6: From the root to the number
∛x = −20. Then x = (−20)³ = **−8,000**.
#example Example 7: An expression under the root
∛(6x + 8) = −10. Which number is x?
1. Undo the cube root: 6x + 8 = (−10)³ = −1,000.
2. Subtract 8: 6x = −1,008.
3. Divide by 6: x = **−168**.
#watch Watch out
√(−900) is not a real number, but ∛(−8,000) is. Two equal factors never make a negative product; three equal factors can.
#check Check yourself
Use your result as a factor three times, and count the minus signs: three of them leave a minus.
#sum Remember
- The cube root has the same sign as the number under it.
- A minus sign in front of the root changes the sign of the result.
- To undo a cube root, use the number as a factor three times.`,
  mpo: `
# Count the factors
20³ means 20 × 20 × 20. In a product of powers with the same base, just count all the factors.
#example Example 1: Two powers
20³ × 20⁴ = (20 × 20 × 20) × (20 × 20 × 20 × 20). That makes 3 + 4 = 7 factors: **20⁷**.
The rule: **keep the base, and add the exponents.**
#example Example 2: A negative base
(−20)⁵ × (−20)³ = **(−20)⁸**. The base stays −20.
#example Example 3: A number without an exponent
20³ × 20 × 20⁶: 20 alone is 20¹. So the exponent is 3 + 1 + 6 = 10, and the product is **20¹⁰**.
#example Example 4: A missing exponent
20ⁿ × 20ⁿ × 20⁵ = 20³¹. Write only the exponents: 2n + 5 = 31. So 2n = 26 and n = 13.
#example Example 5: The bases are different
- Look for a common base: 400 = 20². So 400³ × 20⁵ = 20⁶ × 20⁵ = **20¹¹**.
- Equal exponents: 20⁷ × 3⁷ = (20 × 3)⁷ = **60⁷**. There are 7 pairs of 20 and 3.
#example Example 6: A sum is different
20⁴ + 20⁴ is 2 × 20⁴, not 20⁸. But 2⁴⁰ + 2⁴⁰ = 2 × 2⁴⁰ = **2⁴¹**: here the 2 in front is one more factor of the base.
#example Example 7: Three bases
Find n: 2ⁿ × 64³ × 128 = 2⁴⁰.
1. Write all numbers as powers of 2: 64 = 2⁶ and 128 = 2⁷.
2. 64³ means three times 2⁶: 6 + 6 + 6 = 18 factors, so 2¹⁸.
3. The exponents: n + 18 + 7 = 40.
4. So n = 40 − 25 = **15**.
#watch Watch out
Do not multiply the bases: 20³ × 20⁴ is not 400⁷. And do not multiply the exponents: it is not 20¹².
#check Check yourself
Try the rule with small numbers: 2² × 2³ = 4 × 8 = 32, and 2⁵ = 32. It fits.
#sum Remember
- Same base in a product: add the exponents.
- A number without an exponent has the exponent 1.
- Different bases: look for a common base, or for equal exponents.
- The rule is for products, not for sums.`,
  dpo: `
# Equal factors cancel
20⁵ ÷ 20³ is the fraction (20 × 20 × 20 × 20 × 20)/(20 × 20 × 20). Three factors cancel above and below. Two are left: **20²**.
The rule: **keep the base, and subtract the exponents.**
#example Example 1: Larger exponents
20¹⁹ ÷ 20³ = **20¹⁶**, because 19 − 3 = 16. A fraction bar means the same as ÷.
#example Example 2: A negative base
(−20)¹⁴/(−20)⁵ = **(−20)⁹**. The base stays −20.
#example Example 3: A product first
(20⁷ × 20⁸) ÷ 20⁴: first add, 7 + 8 = 15. Then subtract, 15 − 4 = 11. So it is **20¹¹**.
#example Example 4: A missing exponent
20ⁿ ÷ 20⁶ = 20¹⁵: n − 6 = 15, so n = 21. But in 20¹⁸ ÷ 20ⁿ = 20⁷, n is subtracted: 18 − n = 7, so n = 11.
#example Example 5: A common base
400⁸ ÷ 20³: 400 = 20², so 400⁸ has 2 × 8 = 16 factors 20. 16 − 3 = 13, so it is **20¹³**.
#example Example 6: How many fit?
A disk has 2⁴³ bytes, and one film needs 2³³ bytes. How many films fit? Divide: 2⁴³ ÷ 2³³ = 2¹⁰, and that is 1,024 films.
#example Example 7: Both sides need the same base
Find n: 64⁵ ÷ 2ⁿ = 128².
1. Write both sides as powers of 2: 64 = 2⁶, so 64⁵ = 2³⁰. 128 = 2⁷, so 128² = 2¹⁴.
2. Now it says 2³⁰ ÷ 2ⁿ = 2¹⁴.
3. 30 − n = 14, so n = **16**.
#watch Watch out
Do not divide the exponents: 20¹² ÷ 20³ is 20⁹, not 20⁴. And the base does not become 1.
#check Check yourself
Multiply back: 20¹⁶ × 20³ = 20¹⁹. It fits.
#sum Remember
- Same base in a quotient: subtract the exponents.
- First write different bases with one common base.
- "How many fit?" means divide.`,
  por: `
# A power of a power
(20³)⁴ means: use 20³ as a factor four times. 20³ × 20³ × 20³ × 20³ has 3 + 3 + 3 + 3 = 12 factors 20. So (20³)⁴ = **20¹²**.
The rule: **keep the base, and multiply the exponents.**
#example Example 1: A negative base
((−20)³)⁵ = **(−20)¹⁵**, because 3 × 5 = 15.
#example Example 2: With one more factor
(20³)⁵ × 20⁴: first multiply, 3 × 5 = 15. Then add, 15 + 4 = 19. So it is **20¹⁹**.
#example Example 3: A missing exponent
(20ⁿ)³ = 20³³: 3n = 33, so n = 11. And (20²)ⁿ × 20⁵ = 20³¹: 2n + 5 = 31, so 2n = 26 and n = 13.
#example Example 4: Another base
Write (400³)⁵ as a power of 20. 400 = 20², so multiply all three exponents: 2 × 3 × 5 = 30. It is **20³⁰**.
#example Example 5: A product in parentheses
(20³ × 11)⁵: every factor gets the outer exponent. That makes **20¹⁵ × 11⁵**. The bases 20 and 11 stay apart.
#example Example 6: Two bases and a missing exponent
Find n: (64ⁿ)² × 128³ = 2⁶⁹.
1. 64 = 2⁶, so (64ⁿ)² has the exponent 6 × n × 2 = 12n.
2. 128 = 2⁷, so 128³ = 2²¹.
3. The exponents: 12n + 21 = 69.
4. 12n = 48, so n = **4**.
#watch Watch out
Two rules are easy to mix up:
- 20³ × 20⁴: a product, so add. It is 20⁷.
- (20³)⁴: a power of a power, so multiply. It is 20¹².
#check Check yourself
Try small numbers: (2²)³ = 4³ = 64, and 2⁶ = 64. It fits.
#sum Remember
- Power of a power: multiply the exponents.
- In a product in parentheses, every factor gets the exponent.
- Write numbers such as 8, 9, 16 or 25 as powers first.`,
  une: `
# Below the exponent 0
Go down step by step. Each value is the one before divided by 20.
- 20³ = 8,000
- 20² = 400
- 20¹ = 20
- 20⁰ = 1
What comes next? 1 ÷ 20 = 1/20, so 20⁻¹ = **1/20**. Then 20⁻² = 1/400. The values get smaller and smaller, but they never become negative.
#example Example 1: What it means
20⁻³ = 1/20³ = **1/8,000**. A negative exponent means: 1 divided by the power with the positive exponent.
#example Example 2: Back again
1/20⁵ = 20⁻⁵. And 1/20⁻⁵ = **20⁵**: 1 divided by a small fraction is a large number.
#example Example 3: A fraction as the base
(3/20)⁻² = (20/3)² = 400/9. The fraction is turned around, and the exponent becomes positive.
#example Example 4: Which is the least?
20⁻², 30⁻¹ and 2⁻⁸: write them as fractions. 1/400, 1/30 and 1/256. If the numerator is 1, the greatest denominator makes the least fraction. So 20⁻² is the least.
#example Example 5: One fraction, several bases
1/1,296 can be written as 36⁻², because 36² = 1,296. It is also 6⁻⁴, because 6⁴ = 1,296.
#example Example 6: Which exponent?
(3/20)ⁿ = 8,000/27. Which integer is n?
1. 8,000 = 20³ and 27 = 3³.
2. So the right side is (20/3)³.
3. The base 3/20 is turned around. So the exponent is negative: n = −3.
Another one: (1/20)ⁿ = 160,000. 160,000 = 20⁴, so n = −4.
#watch Watch out
20⁻³ is not −8,000 and not −60. The minus sign in the exponent says "reciprocal", not "negative".
#check Check yourself
Multiply the power by its partner: 20⁻³ × 20³ must be 1. 1/8,000 × 8,000 = 1.
#sum Remember
- a⁻ⁿ = 1/aⁿ: one divided by the power.
- A fraction with a negative exponent is turned around.
- A negative exponent makes a number small, not negative.`,
  evn: `
# Reciprocal first
Three cases need a close look:
- **Exponent 0:** every number except 0 has the value 1. 777⁰ = 1.
- **Negative exponent:** take the reciprocal. 20⁻² = 1/400.
- **Negative base:** count the factors. An even number of them gives a positive result, an odd number a negative one.
#example Example 1: Where does the minus sign belong?
(−777)⁰ = 1, but −777⁰ = **−1**. Without parentheses, the minus sign is not part of the base.
#example Example 2: A negative base
(−20)⁻² = 1/(−20)² = **1/400**: two negative factors. (−20)⁻³ = 1/(−20)³ = **−1/8,000**: three negative factors.
#example Example 3: A fraction
(3/20)⁻³ = (20/3)³ = **8,000/27**. Numerator and denominator both get the exponent.
#example Example 4: Times and divided by
- 6,000 × 20⁻² = 6,000 × 1/400 = **15**. It is the same as dividing by 400.
- 15 ÷ 20⁻² = 15 ÷ 1/400 = 15 × 400 = **6,000**.
#example Example 5: A sum
20⁰ + 20⁻¹ = 1 + 1/20 = 1 1/20. Find each value first. There is no rule for exponents in a sum.
#example Example 6: Everything together
What is the value of (1/20)⁻² + (−10)⁻³ × 777⁰?
1. (1/20)⁻² = 20² = 400.
2. (−10)⁻³ = 1/(−10)³ = −1/1,000.
3. 777⁰ = 1, so the product is −1/1,000.
4. 400 − 1/1,000 = **399 999/1,000**.
#watch Watch out
An exponent counts factors. 20⁻² is not 20 × (−2), and the exponent 0 does not make the value 0.
#check Check yourself
Is the value positive or negative? Look only at the base and at the minus signs in front, never at the sign of the exponent.
#sum Remember
- a⁰ = 1 if a is not 0.
- Negative exponent: reciprocal.
- Negative base: even exponent → positive, odd exponent → negative.`,
  evp: `
# Simplify first, then calculate
20¹⁷ × 20⁻¹⁵ looks terrible. But with the rules, it is short: 17 + (−15) = 2, so the value is 20² = **400**. Long powers become short ones.
#example Example 1: The three rules
- Product: add the exponents.
- Quotient: subtract the exponents.
- Power of a power: multiply the exponents.
They also hold for negative exponents.
#example Example 2: A quotient
20¹¹ ÷ 20¹⁴: 11 − 14 = −3. 20⁻³ = 1/20³ = **1/8,000**.
#example Example 3: Three powers
(20⁻⁶ × 20¹¹) ÷ 20³: −6 + 11 − 3 = 2. The value is 400.
#example Example 4: A power of a power
(20⁻³)² × 20⁵: −3 × 2 = −6, and −6 + 5 = −1. The value is 20⁻¹ = **1/20**.
#example Example 5: Different bases
- A common base: 400³ × 20⁻⁸ = 20⁶ × 20⁻⁸ = 20⁻² = **1/400**.
- Equal exponents: (4¹² × 5¹²) ÷ 20¹⁰ = 20¹² ÷ 20¹⁰ = 20² = 400.
#example Example 6: All rules in one expression
What is the value of (20⁹ × 20⁻⁴)² ÷ (20³)⁴?
1. In the parentheses: 9 + (−4) = 5.
2. The outer exponent: 5 × 2 = 10.
3. The divisor: 3 × 4 = 12.
4. Subtract: 10 − 12 = −2. So the value is 20⁻² = 1/400.
#watch Watch out
Subtracting a negative exponent means adding: 20⁴ ÷ 20⁻² = 20⁴ × 20² = 20⁶. And evaluate only at the end, or you need numbers with more than ten digits.
#check Check yourself
Is the last exponent positive? Then the value is a whole number. Is it negative? Then the value is a fraction less than 1.
#sum Remember
- First use the rules for the exponents.
- Then evaluate one short power.
- A negative exponent gives a fraction, never a negative number here.`,
  eq1: `
# Same value, different look
Two expressions are **equivalent** if they have the same value. 20² × 20³ and 20⁹ ÷ 20⁴ look different, but both are 20⁵. To compare expressions, bring each one to a single power.
#example Example 1: A product
20¹³ × 20⁻⁴: 13 + (−4) = 9. So it is equivalent to **20⁹**.
#example Example 2: A quotient
20⁵ ÷ 20¹²: 5 − 12 = −7. So it is 20⁻⁷, and that is **1/20⁷**.
#example Example 3: Test each one
Which of these is equal to 20¹²?
- 20⁶ + 20⁶ = 2 × 20⁶: no, in a sum the exponents are not added.
- 20²⁴ ÷ 20²: no, 24 − 2 = 22.
- (20⁴)³: **yes**, 4 × 3 = 12.
#example Example 4: Two different bases
20⁻⁵ × 11³: only the power with the negative exponent moves to the denominator. So it is **11³/20⁵**. The bases stay apart.
#example Example 5: A hidden common base
400⁻³ × 20² = 20⁻⁶ × 20² = 20⁻⁴ = **1/20⁴**.
#example Example 6: A missing exponent
Find n: 64⁻² × 2ⁿ = 1/32.
1. Write all numbers as powers of 2: 64 = 2⁶, so 64⁻² = 2⁻¹². And 32 = 2⁵, so 1/32 = 2⁻⁵.
2. The exponents: −12 + n = −5.
3. Add 12: n = **7**.
The number n can also be negative. In 64⁻¹ × 2ⁿ = 2⁻⁹, n is −3.
#watch Watch out
20⁻⁷ is not −20⁷. A negative exponent moves the power to the denominator, but the value stays positive.
#check Check yourself
Try the same steps with a small base, such as 2. Do both expressions have the same value?
#sum Remember
- Bring every expression to one power.
- A negative exponent → the denominator.
- Powers of different bases stay apart, unless one base is a power of the other.
- There is no rule for sums of powers.`,
  eq2: `
# Letters follow the same rules
A letter stands for a number. So the rules for powers hold for letters, too. Only 0 is not allowed for a letter in a denominator.
#example Example 1: A product
w⁴ × w⁻¹³: 4 + (−13) = −9. So it is w⁻⁹, or **1/w⁹**.
#example Example 2: A power of a power
(w⁻⁶)⁴: −6 × 4 = −24. So it is **1/w²⁴**.
#example Example 3: A number and a letter
(7w³)²: the 7 and the w³ both get the exponent 2. 7² = 49 and (w³)² = w⁶. So it is **49w⁶**, not 14w⁶ and not 7w⁶.
#example Example 4: Two letters
(w³z⁻⁴)⁵ = w¹⁵z⁻²⁰ = **w¹⁵/z²⁰**. Look at each letter alone. The letter with the negative exponent goes to the denominator.
#example Example 5: Divide
(56w⁹z²) ÷ (7w⁴z⁸):
1. The numbers: 56 ÷ 7 = 8.
2. The letter w: 9 − 4 = 5.
3. The letter z: 2 − 8 = −6.
So it is **8w⁵/z⁶**.
#example Example 6: First a power, then a quotient
Which expression is equivalent to (4w⁻³z⁵)³ ÷ (8w⁻⁵z⁴)?
1. The power: 4³ = 64, −3 × 3 = −9 and 5 × 3 = 15. That makes 64w⁻⁹z¹⁵.
2. The numbers: 64 ÷ 8 = 8.
3. The letter w: −9 − (−5) = −9 + 5 = −4.
4. The letter z: 15 − 4 = 11.
5. So it is 8w⁻⁴z¹¹ = **8z¹¹/w⁴**.
#watch Watch out
Divide the numbers, but subtract the exponents. 56 ÷ 7 is 8, not 49. And subtracting a negative exponent means adding.
#check Check yourself
Put in an easy number, such as 2 for w and 1 for z. Do both expressions have the same value?
#sum Remember
- Numbers: multiply or divide.
- Equal letters: add, subtract or multiply the exponents.
- The outer exponent belongs to every factor, also to the number.
- Negative exponent → the other side of the fraction bar.`,
  est: `
# One digit and a power of 10
Nobody can imagine 92,300,000,000,000. But "about 9 × 10¹³" is easy to read and easy to compare. Round to the first digit that is not 0, and use a power of 10.
#example Example 1: A large number
92,300,000,000,000: after the first digit, 9, come 13 places. So it is about **9 × 10¹³**.
#example Example 2: A small number
0.0000000000088: the first digit that is not 0 stands in place 12 after the point. Round 8.8 to 9: it is about **9 × 10⁻¹²**.
#example Example 3: How many times as great?
How many times as great as 2 × 10⁻⁶ is 8 × 10⁷? Divide the digits and subtract the exponents: 8 ÷ 2 = 4, and 7 − (−6) = 13. So it is 4 × 10¹³ times as great.
#example Example 4: Compare two real numbers
A large city has 8,130,000 people, and a village has 395. 8 × 10⁶ ÷ (4 × 10²) = 2 × 10⁴. So about 20,000 times as many people live in the city.
#example Example 5: A product
Estimate 78,900,000 × 0.0000102. That is about 8 × 10⁷ × 1 × 10⁻⁵ = 8 × 10². The exponents are added: 7 + (−5) = 2.
#example Example 6: The digits make more than 10
6 × 10⁸ × 7 × 10⁵ = 42 × 10¹³. 42 is more than 10, so write 4.2 × 10¹⁴.
#example Example 7: Two steps
A post office has to sort 41,500,000 letters. 19 machines each sort 9,800 letters an hour. About how many hours does it take?
1. Round: 4 × 10⁷ letters, 2 × 10¹ machines, 1 × 10⁴ letters an hour.
2. All machines together: (2 × 10¹) × (1 × 10⁴) = 2 × 10⁵ letters an hour.
3. Divide: (4 × 10⁷) ÷ (2 × 10⁵) = **2 × 10²**. So it takes about 200 hours.
#watch Watch out
Count the places after the first digit, not the zeros. 92,300,000 has only 5 zeros, but 7 places after the 9.
#check Check yourself
Write your estimate as a normal number. Does it have as many places as the exact number?
#sum Remember
- Large numbers: the exponent counts the places after the first digit.
- Numbers less than 1: the exponent is negative.
- Product: multiply the digits, add the exponents. Quotient: divide the digits, subtract the exponents.`,
  csn: `
# A first factor from 1 to 10
In **scientific notation**, a number is a product of two factors. The first factor is at least 1 and less than 10. The second one is a power of 10.
#example Example 1: A large number
Write 73,500,000,000,000 in scientific notation.
1. Move the decimal point behind the first digit: 7.35.
2. Count the places that it moves: 13 places.
3. The number is large, so the exponent is positive: **7.35 × 10¹³**.
#example Example 2: A small number
Write 0.00000000000735. Move the point behind the 7: it moves 12 places. The number is less than 1, so the exponent is negative: **7.35 × 10⁻¹²**.
#example Example 3: Back to standard form
- 6.02 × 10¹¹: move the point 11 places to the right: **602,000,000,000**.
- 6.02 × 10⁻¹⁰: move it 10 places to the left: **0.000000000602**.
#example Example 4: Is it in scientific notation?
- 73.5 × 10¹²: no, 73.5 is not less than 10.
- 0.735 × 10¹⁴: no, 0.735 is less than 1.
- 7.35 × 20¹³: no, the second factor must be a power of 10.
- 7.35 × 10¹³: **yes**.
#example Example 5: Repair it
0.0735 × 10¹⁵: 0.0735 = 7.35 × 10⁻². So the exponent is −2 + 15 = 13, and the number is 7.35 × 10¹³. The first factor gets greater, so the exponent gets smaller.
#example Example 6: Any other first factor
7.35 × 10¹³ = 7,350 × 10ⁿ. Which integer is n?
1. From 7.35 to 7,350, the point moves 3 places to the right. The first factor is now 1,000 times as great.
2. The number must stay the same. So the power of 10 must be 1,000 times as small.
3. n = 13 − 3 = **10**.
#watch Watch out
Count places, not zeros. And do not write 7.35¹³: the exponent belongs to the 10.
#check Check yourself
Large number → positive exponent. Number less than 1 → negative exponent. Does yours fit?
#sum Remember
- First factor: at least 1 and less than 10.
- The exponent tells how many places the point moves.
- First factor greater → exponent smaller, and the other way around.`,
  cal: `
# E means "times 10 to the power of"
A display has only about ten places. For very large or very small numbers, a calculator changes to scientific notation. It leaves out the 10 and writes **E** in front of the exponent.
# A display
It shows 7.35E14. That means 7.35 × 10¹⁴.
#example Example 1: Read it
- 7.35E14 means **7.35 × 10¹⁴**, or 735,000,000,000,000.
- 7.35E−11 means **7.35 × 10⁻¹¹**, or 0.0000000000735.
#example Example 2: Write it
How does a calculator show 64,300,000,000,000? In scientific notation it is 6.43 × 10¹³. So the display shows **6.43E13**.
#example Example 3: A product with many zeros
You type 60,000,000 × 7,000,000. Multiply 6 by 7: 42. The zeros: 7 + 6 = 13. So it is 42 × 10¹³ = 4.2 × 10¹⁴, and the display shows **4.2E14**.
#example Example 4: Times a power of 10
The display shows 7.35E−11, and you multiply by 1,000. 1,000 = 10³, so only the exponent changes: −11 + 3 = −8. It shows 7.35E−8. If you divide by 1,000, subtract 3.
#example Example 5: The key x²
The display shows 1.3E−12. The key x² multiplies the number by itself. What does the display show then?
1. The first factors: 1.3 × 1.3 = 1.69.
2. The exponents: −12 + (−12) = −24.
3. It shows **1.69E−24**.
If the new first factor is 10 or more, repair it: 6E13 becomes 36 × 10²⁶ = 3.6 × 10²⁷, so 3.6E27.
#watch Watch out
7.35E14 is not 7.35¹⁴. The exponent belongs to the 10 that you do not see. And E−11 makes the number small, not negative.
#check Check yourself
Is the number after E positive? Then the number is large. Is it negative? Then it is less than 1.
#sum Remember
- E stands for × 10 to the power of the number behind it.
- A minus sign after E: a number less than 1.
- Times or divided by a power of 10: only the exponent changes.`,
  cms: `
# First the exponent, then the factor
Which is greater, 9.9 × 10¹³ or 1.2 × 10¹⁴? Look at the powers of 10 first. 10¹⁴ is ten times 10¹³. So 1.2 × 10¹⁴ is greater, although 9.9 looks greater.
#example Example 1: Different exponents
9.9 × 10¹³ < 1.2 × 10¹⁴, because 13 is less than 14. The first factors do not matter.
#example Example 2: Equal exponents
5.4 × 10¹³ and 5.9 × 10¹³: now compare the first factors. 5.4 is less than 5.9, so 5.4 × 10¹³ is less.
#example Example 3: Negative exponents
7 × 10⁻¹² and 2 × 10⁻¹¹: −12 is less than −11. So 7 × 10⁻¹² < 2 × 10⁻¹¹. Of negative exponents, the one nearer to 0 belongs to the greater number.
#example Example 4: Standard form
Is 0.0000000000083 greater than 7 × 10⁻¹²? Write it in scientific notation: 8.3 × 10⁻¹². The exponents are equal, and 8.3 is greater than 7. So **yes**.
#example Example 5: First factors that are too great or too small
Compare 850 × 10¹¹ and 0.93 × 10¹⁴. Change both:
- 850 × 10¹¹ = 8.5 × 10¹³
- 0.93 × 10¹⁴ = 9.3 × 10¹³
So 0.93 × 10¹⁴ is greater.
#example Example 6: Four numbers
Which number is the second least: 470 × 10¹⁰, 0.39 × 10¹³, 52,000,000,000,000 or 6.1 × 10¹³?
1. Change them all: 4.7 × 10¹², 3.9 × 10¹², 5.2 × 10¹³, 6.1 × 10¹³.
2. The exponent 12 comes first: 3.9 × 10¹², then 4.7 × 10¹².
3. So the second least number is **470 × 10¹⁰**.
#watch Watch out
Never compare first factors while the exponents are different. And check first if the number really is in scientific notation.
#check Check yourself
Write two of the numbers in standard form, one under the other. Which one has more places?
#sum Remember
- Change everything to scientific notation.
- Greater exponent → greater number.
- Equal exponents → compare the first factors.`,
  ads: `
# The same power of 10 first
3 meters + 5 meters = 8 meters, because the units are equal. It is the same with powers of 10: 3 × 10¹⁵ + 5 × 10¹⁵ = 8 × 10¹⁵. Add the first factors. The power of 10 stays.
#example Example 1: Equal powers
(6.4 × 10¹⁵) − (2.3 × 10¹⁵): 6.4 − 2.3 = 4.1. The difference is **4.1 × 10¹⁵**.
#example Example 2: The sum is more than 10
(8.7 × 10¹⁵) + (4.6 × 10¹⁵): 8.7 + 4.6 = 13.3. 13.3 × 10¹⁵ is not in scientific notation yet. It is **1.33 × 10¹⁶**.
#example Example 3: Different powers
(9.1 × 10¹⁵) + (5 × 10¹⁴):
1. Write the smaller number with the power 10¹⁵. The exponent goes up by 1, so the first factor gets ten times as small: 5 × 10¹⁴ = 0.5 × 10¹⁵.
2. Add: 9.1 + 0.5 = 9.6.
3. The sum is **9.6 × 10¹⁵**.
#example Example 4: Two steps apart
(6.2 × 10¹⁶) − (4.5 × 10¹⁴): 4.5 × 10¹⁴ = 0.045 × 10¹⁶. Then 6.2 − 0.045 = 6.155. The difference is **6.155 × 10¹⁶**.
#example Example 5: A missing number
(7.5 × 10¹⁴) + ? = 1.6 × 10¹⁵. Write 1.6 × 10¹⁵ as 16 × 10¹⁴. Then 16 − 7.5 = 8.5, so the missing number is **8.5 × 10¹⁴**.
#example Example 6: Both sides have work
(3.6 × 10¹⁴) + ? = (2.1 × 10¹⁵) + (4.8 × 10¹⁴). Which number is missing?
1. Write all with 10¹⁴: 2.1 × 10¹⁵ = 21 × 10¹⁴.
2. The right side: 21 + 4.8 = 25.8.
3. Subtract the known number: 25.8 − 3.6 = 22.2.
4. 22.2 × 10¹⁴ = **2.22 × 10¹⁵**.
#watch Watch out
Do not add the exponents. That belongs to a product. In a sum, the power of 10 stays like a unit.
#check Check yourself
The sum must be a little more than the greater number. 9.6 × 10¹⁵ is a little more than 9.1 × 10¹⁵. It fits.
#sum Remember
- Equal powers of 10 first.
- Then add or subtract the first factors.
- At the end, the first factor must be at least 1 and less than 10.`,
  mus: `
# Factors with factors, powers with powers
In a product, the order does not matter. So (3 × 10¹¹) × (2 × 10¹⁴) is the same as (3 × 2) × (10¹¹ × 10¹⁴) = 6 × 10²⁵. Multiply the first factors, and add the exponents.
#example Example 1: Short and easy
(1.3 × 10¹²) × (4 × 10¹¹): 1.3 × 4 = 5.2 and 12 + 11 = 23. The product is **5.2 × 10²³**.
#example Example 2: A negative exponent
(1.3 × 10⁻¹⁴) × (4 × 10¹¹): −14 + 11 = −3. The product is 5.2 × 10⁻³.
#example Example 3: The first factor is too great
(8 × 10¹²) × (7 × 10¹¹): 8 × 7 = 56 and 12 + 11 = 23. 56 × 10²³ is not in scientific notation. Move the point one place, and the exponent goes up by 1: **5.6 × 10²⁴**.
#example Example 4: A power
(3 × 10¹¹)⁴: both factors get the exponent 4. 3⁴ = 81 and 11 × 4 = 44. 81 × 10⁴⁴ = **8.1 × 10⁴⁵**.
#example Example 5: A missing factor
(4 × 10¹²) × ? = 3.4 × 10²⁵. Divide: 3.4 × 10²⁵ = 34 × 10²⁴, and 34 ÷ 4 = 8.5. 24 − 12 = 12. So the factor is **8.5 × 10¹²**.
#example Example 6: First a power, then a product
What is (5 × 10¹¹)² × (3 × 10⁻¹²)?
1. The power: 5² = 25 and 11 × 2 = 22. That makes 25 × 10²².
2. The product: 25 × 3 = 75 and 22 + (−12) = 10.
3. 75 × 10¹⁰ = **7.5 × 10¹¹**.
#watch Watch out
10¹¹ × 10¹⁴ is 10²⁵, not 10¹⁵⁴: add the exponents. But in (10¹¹)⁴, a power of a power, multiply them.
#check Check yourself
Is the first factor at least 1 and less than 10? If not, move the point and change the exponent.
#sum Remember
- Multiply the first factors, add the exponents.
- 10 or more? Move the point one place left, exponent + 1.
- A power of a product: both factors get the exponent.`,
  dis: `
# Divide, then subtract the exponents
(6 × 10²⁵) ÷ (2 × 10¹¹): divide the first factors, 6 ÷ 2 = 3. Divide the powers of 10, 25 − 11 = 14. The quotient is **3 × 10¹⁴**.
#example Example 1: A negative exponent
(6 × 10¹¹) ÷ (2 × 10⁻¹⁴): 11 − (−14) = 11 + 14 = 25. The quotient is **3 × 10²⁵**. Dividing by a very small number gives a very large one.
#example Example 2: The first factor is too small
(2.1 × 10²⁵) ÷ (7 × 10¹¹): 2.1 ÷ 7 = 0.3 and 25 − 11 = 14. 0.3 × 10¹⁴ is not in scientific notation. Move the point one place to the right, and the exponent goes down by 1: **3 × 10¹³**.
#example Example 3: A fraction bar
(9.6 × 10¹⁴)/(1.2 × 10⁻¹¹) means the same as ÷. 9.6 ÷ 1.2 = 8 and 14 − (−11) = 25. So it is **8 × 10²⁵**.
#example Example 4: Standard form
20,400,000,000,000 ÷ 0.0000000006: change both first. (2.04 × 10¹³) ÷ (6 × 10⁻¹⁰): 2.04 ÷ 6 = 0.34 and 13 − (−10) = 23. 0.34 × 10²³ = **3.4 × 10²²**.
#example Example 5: A missing divisor
(7.8 × 10¹¹) ÷ ? = 1.3 × 10⁻¹². Divide by the quotient: 7.8 ÷ 1.3 = 6 and 11 − (−12) = 23. The divisor is **6 × 10²³**.
#example Example 6: A product first
The product of 4 × 10¹² and 9 × 10⁻²³ is divided by 8 × 10¹¹. What is the result?
1. The product: 4 × 9 = 36 and 12 + (−23) = −11. That makes 36 × 10⁻¹¹.
2. Divide: 36 ÷ 8 = 4.5 and −11 − 11 = −22.
3. The result is **4.5 × 10⁻²²**.
#watch Watch out
Subtracting a negative exponent means adding. −11 − 11 is −22, but −11 − (−11) is 0.
#check Check yourself
Multiply back: (3 × 10¹³) × (7 × 10¹¹) = 21 × 10²⁴ = 2.1 × 10²⁵. It fits.
#sum Remember
- Divide the first factors, subtract the exponents.
- Less than 1? Move the point one place right, exponent − 1.
- A missing divisor: divide by the quotient.`,
  wsn: `
# Choose the operation first
Space, atoms, oceans: stories with very large and very small numbers. They work like all other stories. First decide what to do, then calculate.
- Together, in all: **add**.
- How much more, how much farther: **subtract**.
- An amount for each one, and a count: **multiply**.
- How many fit, how long at this speed: **divide**.
#example Example 1: Add
{One ocean holds 6.6 × 10²⁰ liters of water, another one 2.6 × 10²⁰ liters. Together: 6.6 + 2.6 = 9.2, so they hold 9.2 × 10²⁰ liters.|One ocean holds 1.7 × 10²⁰ gallons of water, another one 7 × 10¹⁹ gallons. 7 × 10¹⁹ is 0.7 × 10²⁰. Together: 1.7 + 0.7 = 2.4, so they hold 2.4 × 10²⁰ gallons.}
#example Example 2: Subtract
{One star is 9.5 × 10¹⁴ kilometers away, another one 8 × 10¹³ kilometers. Write both with 10¹⁴: 9.5 − 0.8 = 8.7. So the first one is 8.7 × 10¹⁴ kilometers farther away.|One star is 7.5 × 10¹⁴ miles away, another one 6 × 10¹³ miles. Write both with 10¹⁴: 7.5 − 0.6 = 6.9. So the first one is 6.9 × 10¹⁴ miles farther away.}
#example Example 3: Multiply
{Light travels about 9.5 × 10¹² kilometers in one year. In 20 years it travels 9.5 × 20 = 190 times 10¹² kilometers. That is 1.9 × 10¹⁴ kilometers.|Light travels about 5.9 × 10¹² miles in one year. In 20 years it travels 5.9 × 20 = 118 times 10¹² miles. That is 1.18 × 10¹⁴ miles.}
#example Example 4: Divide
{A pile of sand weighs 9 × 10⁶ grams, and one grain weighs about 6 × 10⁻⁴ grams. 9 ÷ 6 = 1.5 and 6 − (−4) = 10. So there are about 1.5 × 10¹⁰ grains.|A pile of sand weighs 3.6 × 10⁵ ounces, and one grain weighs about 2.4 × 10⁻⁵ ounces. 3.6 ÷ 2.4 = 1.5 and 5 − (−5) = 10. So there are about 1.5 × 10¹⁰ grains.}
#example Example 5: Two steps
{A signal goes 2.25 × 10¹⁰ kilometers to a probe and the same way back. It goes 300,000 kilometers in one second: a 3 and five zeros. The whole way is 4.5 × 10¹⁰ kilometers. 4.5 ÷ 3 = 1.5 and 10 − 5 = 5. So it takes 1.5 × 10⁵ seconds.|A signal goes 1.6 × 10¹⁰ miles to a probe and the same way back. It goes about 200,000 miles in one second: a 2 and five zeros. The whole way is 3.2 × 10¹⁰ miles. 3.2 ÷ 2 = 1.6 and 10 − 5 = 5. So it takes 1.6 × 10⁵ seconds.}
#example Example 6: A larger unit
{In a region, 1.4 × 10⁸ people each throw away about 2 kilograms of trash a day. A ton is 1,000 kilograms. How many tons is that in 100 days?
1. One day: 1.4 × 10⁸ × 2 = 2.8 × 10⁸ kilograms.
2. 100 days: 2.8 × 10¹⁰ kilograms.
3. Divide by 1,000 = 10³: **2.8 × 10⁷** tons.|In a region, 1.4 × 10⁸ people each throw away about 4 pounds of trash a day. A ton is 2,000 pounds. How many tons is that in 100 days?
1. One day: 1.4 × 10⁸ × 4 = 5.6 × 10⁸ pounds.
2. 100 days: 5.6 × 10¹⁰ pounds.
3. Divide by 2,000, a 2 and three zeros: 5.6 ÷ 2 = 2.8 and 10 − 3 = 7. That is **2.8 × 10⁷** tons.}
#watch Watch out
For a sum or a difference, the powers of 10 must be equal first. For a product or a quotient, they can be different.
#check Check yourself
Think about the size. Tons are large, so there are fewer tons than {kilograms|pounds}. Grains are tiny, so there are very many.
#sum Remember
- Read the story, and choose the operation.
- Sums: same power of 10. Products: add the exponents. Quotients: subtract them.
- Give the answer with a first factor of at least 1 and less than 10.`,
}, {
  inl: { "The point for √150": line(10, 15, [[Math.sqrt(150), "√150"]]) },
  cal: { "A display": { kind: "calc", t: "7.35E14" } as CountPic },
});
