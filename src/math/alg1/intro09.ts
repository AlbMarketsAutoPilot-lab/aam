// Algebra 1 Topic 9: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { curves, tab, tiles2 } from "./pics";

export const INTRO9 = intros({
  fst: `
# Look for the right y
A table of a quadratic function can show the solutions of an equation.
1. What does y stand for? Compare the equation with the rule of the table.
2. Which value must y have?
3. Look for this y. The x-values above it are the solutions.
#example Example 1: y must be 0
The table is for y = x² − 2x − 8. Solve x² − 2x − 8 = 0. y is 0 at x = −2 and at x = 4.
#example Example 2: y must be another number
With the same table, solve x² − 2x − 8 = −5. y is −5 at x = −1 and at x = 3.
#example Example 3: The equation looks different
With the same table, solve x² − 2x − 3 = 0. The left side is 5 more than y. So it is 0 where y is −5: x = −1 and x = 3.
#example Example 4: Two or one or none
The vertex in the table is (1, −9). y = −9 stands there only once. And y = −20 never comes.
#example Example 5: Multiply or divide first
With the same table, solve 10x² − 20x − 80 = 0. Divide both sides by 10. Then it is Example 1.
#example Example 6: Use the symmetry
f(20) = f(26), and one solution of f(x) = 0 is 11. The axis is x = 23. 11 is 12 to the left, so the other solution is 35.
#example Example 7: One solution is not in the table
This table is for y = x² − 20x + 80. What is the other solution of x² − 20x + 75 = 0?
1. The left side is 5 less than y. So y must be 5.
2. In the table, y is 5 at x = 5.
3. 9 and 11 have the same y, −19. So the axis is x = 10.
4. 5 is 5 to the left of the axis. So the other solution is 10 + 5 = 15.
#watch Watch out
The solution is an **x**, not the value of y.
#check Check yourself
Put your solution into the equation.
#sum Remember
- Find the right y, then read x.`,
  ast: `
# Where the sign changes
Not every solution is an integer. But you can close in on it:
1. Find two x-values where y has **different signs**. Between them, y is 0.
2. Go on with tenths between these two.
3. Take the x whose y is closest to 0.
#example Example 1: Between two integers
y = x² − 200. At x = 14, y is −4. At x = 15, y is 25. So a solution lies between 14 and 15.
#example Example 2: Tenths
14.1² = 198.81 and 14.2² = 201.64. So it lies between 14.1 and 14.2.
#example Example 3: Which one is closer?
198.81 is 1.19 from 200, and 201.64 is 1.64 from it. So 14.1 is closer.
#example Example 4: Another number than 0
Solve x² + 10x = 500. At x = 17, the left side is 459. At x = 18, it is 504. So a solution lies between 17 and 18, close to 18.
#example Example 5: The other solution
The axis is x = 20, and one solution is about 33.4. It is 13.4 to the right. So the other one is about 20 − 13.4 = 6.6.
#example Example 6: A table
Make a table with few steps: first whole numbers, then tenths. You need only the two values around the right one.
#example Example 7: From words to tenths
Two positive numbers have the product 400, and one is 10 greater than the other. What is the greater one, to the nearest tenth?
1. The smaller number is x. Then x(x + 10) = 400.
2. x = 15 gives 375, and x = 16 gives 416.
3. x = 15.6 gives 399.36, and x = 15.7 gives 403.49. So 15.6 is closer.
4. The greater number is about 25.6.
#watch Watch out
Equal signs at both ends do not show a solution. Look for a change of the sign.
#check Check yourself
Put the tenth before and the tenth after your answer in, too.
#sum Remember
- Change of the sign, then tenths, then the closest value.`,
  sqf: `
# Zero on one side, factors on the other
To solve a quadratic equation by factoring:
1. Bring everything to one side, so that the other side is 0.
2. Factor.
3. A product is 0 only if one factor is 0. Set each factor equal to 0.
#example Example 1: Product and sum
x² − 50x + 600 = 0. That is (x − 20)(x − 30) = 0. So x = 20 or x = 30.
#example Example 2: Bring it to one side
x² = 10x + 600. So x² − 10x − 600 = 0, and (x − 30)(x + 20) = 0. The solutions are −20 and 30.
#example Example 3: x in both terms
10x² = 130x. So 10x² − 130x = 0, and 10x(x − 13) = 0. The solutions are 0 and 13. Do not divide by x: you would lose 0.
#example Example 4: A number in front of x²
10x² + 37x + 7 = 0. That is (5x + 1)(2x + 7) = 0. The solutions are −1/5 and −7/2.
#example Example 5: A product equal to a number
(x + 1)(x + 11) = 200. Multiply out first: x² + 12x + 11 = 200, so x² + 12x − 189 = 0. That is (x + 21)(x − 9) = 0. The solutions are −21 and 9.
#example Example 6: Three solutions
x³ − 50x² + 600x = 0. Take out x: x(x − 20)(x − 30) = 0. The solutions are 0, 20 and 30.
#example Example 7: A number is missing
One solution of 2x² + kx − 120 = 0 is x = 12. What is the other one?
1. Put 12 in: 288 + 12k − 120 = 0. So 12k = −168, and k = −14.
2. 2x² − 14x − 120 = 2(x² − 7x − 60).
3. x² − 7x − 60 = (x − 12)(x + 5).
4. The other solution is −5.
#watch Watch out
The factor x − 20 gives the solution **+20**.
#check Check yourself
Put each solution into the first equation.
#sum Remember
- One side 0, then factor, then each factor 0.`,
  zpp: `
# One factor must be 0
**Zero product property**: if a product is 0, at least one of its factors is 0.
So you can take the equation apart: each factor gives a small equation.
#example Example 1: Two factors
(x − 20)(x + 30) = 0. So x − 20 = 0 or x + 30 = 0. The solutions are 20 and −30.
#example Example 2: A number in front
40(x − 20)(x + 30) = 0 has the same solutions. 40 is never 0.
#example Example 3: x as a factor
40x(x − 20) = 0. Now x itself can be 0. The solutions are 0 and 20.
#example Example 4: Numbers in front of x
(10x − 7)(5x + 11) = 0. 10x = 7 gives 7/10, and 5x = −11 gives −11/5.
#example Example 5: Count the solutions
(x − 20)²(x + 30) = 0 has two different solutions, 20 and −30. The square gives no new one.
#example Example 6: The same factor on both sides
x(x − 20) = 50(x − 20). Bring it to one side: (x − 50)(x − 20) = 0. The solutions are 50 and 20.
#example Example 7: A product of solutions
The two solutions of (7x − 77)(2x + k) = 0 have the product −220. What is k?
1. The first factor is 0 at x = 11.
2. The other solution is −220 ÷ 11 = −20.
3. There the second factor is 0: 2 × (−20) + k = 0.
4. So k = 40.
#watch Watch out
This works only with **0**. (x − 20)(x + 30) = 7 does not mean that a factor is 7.
#check Check yourself
Put in each solution. Is one factor 0?
#sum Remember
- Product 0: one factor 0.`,
  wqz: `
# From zeros to factors
If p is a zero, then **x − p** is a factor. So a quadratic function with the zeros p and q is
f(x) = a(x − p)(x − q).
#example Example 1: Two zeros
The zeros 20 and −30 give f(x) = (x − 20)(x + 30). Multiplied out: x² + 10x − 600.
#example Example 2: Many functions
7(x − 20)(x + 30) has the same zeros. The number in front changes the heights, not the zeros.
#example Example 3: A fraction
The zeros 7/10 and −11. From x = 7/10 comes 10x − 7. So f(x) = (10x − 7)(x + 11).
#example Example 4: Find the number in front
The zeros are 10 and 20, and f(0) = 1,000. At x = 0, the factors are −10 and −20, with the product 200. 1,000 ÷ 200 = 5. So f(x) = 5(x − 10)(x − 20).
#example Example 5: From a graph
The zeros are −1 and 3, and the vertex has the height −4. At x = 1, the factors are 2 and −2. So a × (−4) = −4, and a = 1. The function is (x + 1)(x − 3).
#example Example 6: Zeros with a root
The zeros are 20 ± √7. Then (x − 20)² = 7. Multiplied out: x² − 40x + 393 = 0.
#example Example 7: Another value
A quadratic function f has the zeros −10 and 11, and f(13) = 92. What is f(21)?
1. f(x) = a(x + 10)(x − 11).
2. At x = 13, the factors are 23 and 2. So 46a = 92, and a = 2.
3. At x = 21, the factors are 31 and 10.
4. f(21) = 2 × 31 × 10 = 620.
#watch Watch out
The zero −30 gives the factor x **+** 30.
#check Check yourself
Put the zeros in. Is the value 0?
#sum Remember
- Zero p: factor x − p. Another point gives a.`,
  srv: `
# Pairs come out of the root
For positive letters:
- √(x²) = x, because x × x = x².
- An even exponent is halved: √(x¹⁰) = x⁵.
- An odd exponent leaves one letter under the root: √(x⁵) = x² × √x.
Do the same with the number: take the greatest square factor out. What is left stays under the root. The letters are positive here, so that the root of x² is x and not −x.
#example Example 1: Even exponents
√(144x¹⁰) = 12x⁵.
#example Example 2: An odd exponent
√(x¹¹) = √(x¹⁰ × x) = x⁵ × √x.
#example Example 3: Number and letter
√(300x³): 300 = 100 × 3 and x³ = x² × x. So it is 10x√(3x).
#example Example 4: Two letters
√(700a²b³) = 10ab√(7b).
#example Example 5: A fraction
√(300x⁵/(121y²)) = 10x² × √(3x)/(11y). Take the root above and below.
#example Example 6: Like roots
√(300x) + √(1,200x) = 10√(3x) + 20√(3x) = 30√(3x).
#example Example 7: Back under the root
√(kx^(m)) = 11x⁷ × √(13x). What is k + m?
1. 11 is the root of 121. So k = 121 × 13 = 1,573.
2. x⁷ is the root of x¹⁴. With the x under the root, that is x¹⁵. So m = 15.
3. k + m = 1,573 + 15 = 1,588.
#watch Watch out
Halve the exponent. Do not take the root of it: √(x¹⁶) is x⁸, not x⁴.
#check Check yourself
Square your result. Do you get what stood under the root?
#sum Remember
- Pairs come out. What has no partner stays.`,
  mrs: `
# One root for the product
√a × √b = √(a × b). So multiply the numbers under the roots, and then simplify.
Numbers in front are multiplied on their own. At the end, look at the root once more: is there a square number that divides it? Then take it out.
#example Example 1: Two roots
√20 × √30 = √600 = 10√6.
#example Example 2: Numbers in front
7√20 × 2√30 = 14 × √600 = 14 × 10√6 = 140√6.
#example Example 3: With letters
√(20x) × √(30x³) = √(600x⁴) = 10x² × √6, for positive x.
#example Example 4: A sum
√10 × (√30 + 7) = √300 + 7√10 = 10√3 + 7√10.
#example Example 5: Four products
(20 + √3)(10 + √3) = 200 + 20√3 + 10√3 + 3 = 203 + 30√3.
#example Example 6: Sum times difference
(20 + √3)(20 − √3) = 400 − 3 = 397. The roots are gone.
#example Example 7: What stands under the root?
(20 + 7√k)(20 − 7√k) = 253. What is k?
1. The middle products cancel. The square of 20 is 400.
2. The square of 7√k is 49k.
3. So 400 − 49k = 253, and 49k = 147.
4. k = 3. Check: 400 − 49 × 3 = 253.
#watch Watch out
√20 + √30 is **not** √50. Only products go under one root.
#check Check yourself
√16 × √25 = 4 × 5 = 20, and √400 = 20.
#sum Remember
- Multiply under the root, then take the square out.`,
  ssr: `
# Take out the square factor
Square numbers are 4, 9, 16, 25, 36, 49, 64, 81, 100 and so on.
To simplify a root:
1. Find the **greatest square number** that divides the number.
2. Write the number as square × rest.
3. The root of the square comes out. The rest stays under the root.
If you do not see the greatest square at once, take a smaller one, and go on with the rest.
#example Example 1: A simple one
√700 = √(100 × 7) = 10√7.
#example Example 2: Step by step
√1,800: 1,800 = 900 × 2. So it is 30√2. Or in steps: 10√18 = 10 × 3√2.
#example Example 3: A number in front
7√300 = 7 × 10√3 = 70√3.
#example Example 4: A fraction
√(700/81) = 10√7/9.
#example Example 5: Back under the root
20√3 = √(400 × 3) = √1,200.
#example Example 6: Compare
Which is greater, 20√3 or 11√10? Compare the squares: 1,200 and 1,210. So 11√10 is a little greater.
#example Example 7: One root for a sum
√300 + √1,452 = √n. What is n?
1. √300 = 10√3.
2. 1,452 = 484 × 3, so √1,452 = 22√3.
3. Together: 32√3.
4. Back under the root: 32² × 3 = 1,024 × 3 = 3,072. So n = 3,072.
#watch Watch out
Half of 700 is not its root. And √300 + √1,452 is not √1,752.
#check Check yourself
Is there still a square number that divides the rest?
#sum Remember
- √(square × rest) = root × √rest.`,
  sqrt1: `
# Undo everything around the square
If x stands only in a square, you do not need to factor:
1. Get the square alone.
2. Take the square root on both sides. There are **two** roots, + and −.
3. Get x alone.
This works for 5x² = 80, and also for a square of a whole binomial, such as (x + 30)². It does not work if there is another term with x.
#example Example 1: A square number
x² = 400. So x = 20 or x = −20.
#example Example 2: No square number
x² = 700. So x = ±10√7.
#example Example 3: Get x² alone first
3x² − 75 = 1,125. So 3x² = 1,200 and x² = 400. The solutions are −20 and 20.
#example Example 4: A square of a sum
(x + 30)² = 400. So x + 30 is 20 or −20. The solutions are −10 and −50.
#example Example 5: With a root
(x − 30)² = 700. So x = 30 ± 10√7.
#example Example 6: No solution
x² + 50 = 7 gives x² = −43. No real number has a negative square.
#example Example 7: The distance of the solutions
The two solutions of 7(x − 30)² + k = 0 are 20 apart. What is k?
1. Both solutions are equally far from 30. So each one is 10 from it: 20 and 40.
2. So (x − 30)² = 10² = 100.
3. 7 × 100 + k = 0.
4. k = −700.
#watch Watch out
Do not forget the **negative** root.
#check Check yourself
Put both solutions in.
#sum Remember
- Square alone, two roots, x alone.`,
  wvf: `
# Build a perfect square
You want to write x² + bx + c as (x + h)² + k.
1. Half of b is h.
2. (x + h)² gives h² too much. So subtract it: k = c − h².
This is called **completing the square**.
#example Example 1: Step by step
x² + 60x + 1,000. Half of 60 is 30, and 30² = 900. So it is (x + 30)² + 100.
#example Example 2: A minus sign
x² − 60x + 1,000 = (x − 30)² + 100. The square is the same.
#example Example 3: A negative k
x² + 40x + 50 = (x + 20)² − 350, because 50 − 400 = −350.
#example Example 4: An odd number
x² + 11x. Half of 11 is 11/2, and its square is 121/4. So it is (x + 11/2)² − 121/4.
#example Example 5: A number in front
10x² + 200x + 1,007. Take 10 out of the first two terms: 10(x² + 20x) + 1,007. The square adds 10 × 100 = 1,000. So it is 10(x + 10)² + 7.
#example Example 6: A negative number in front
−10x² + 200x = −10(x² − 20x) = −10(x − 10)² + 1,000.
#example Example 7: The least value is known
The least value of f(x) = x² + bx + 200 is 31, and b is positive. What is b?
1. The least value is 200 minus the square of half of b.
2. 200 − (half of b)² = 31. So the square is 169.
3. Half of b is 13, because b is positive.
4. b = 26. Check: (x + 13)² + 31 = x² + 26x + 200.
#watch Watch out
With a number a in front, the square adds **a × h²**, not only h².
#check Check yourself
Multiply your form out again.
#sum Remember
- Half of b, square it, subtract it.`,
  scs: `
# Make a square on the left
You can solve every quadratic equation by completing the square:
1. Bring the number without x to the right.
2. Add the square of half of b on **both** sides.
3. Write the left side as a square.
4. Take the square root: + and −.
#example Example 1: Integers
x² + 40x = 500. Add 400: (x + 20)² = 900. So x + 20 = ±30, and x = 10 or x = −50.
#example Example 2: A root
x² − 40x = 300. Add 400: (x − 20)² = 700. So x = 20 ± 10√7.
#example Example 3: Bring it over first
x² + 60x + 200 = 0. So x² + 60x = −200. Add 900: (x + 30)² = 700. So x = −30 ± 10√7.
#example Example 4: Divide first
10x² + 200x = 700. Divide by 10: x² + 20x = 70. Add 100: (x + 10)² = 170. So x = −10 ± √170.
#example Example 5: An odd number
x² + 11x = 3. Add 121/4: (x + 11/2)² = 133/4. So x = (−11 ± √133)/2.
#example Example 6: No solution
x² + 40x = −500. Add 400: (x + 20)² = −100. No real number has this square.
#example Example 7: From the solutions back
The solutions of x² + bx + c = 0 are 20 ± √7. What is b + c?
1. x − 20 = ±√7. So (x − 20)² = 7.
2. Multiply out: x² − 40x + 400 = 7.
3. Bring 7 to the left: x² − 40x + 393 = 0.
4. b + c = −40 + 393 = 353.
#watch Watch out
What you add on the left must be added on the right, too.
#check Check yourself
The middle of the two solutions is −b/2.
#sum Remember
- Half, square, add on both sides, root.`,
  cts: `
# The missing corner
x² + bx is almost a square. Think of tiles: put half of the x-tiles on each of two sides of the x²-tile. In the corner, small squares are missing. How many? **(b/2)²**.
#example Example 1: With tiles
Here are 1 large square and 6 long tiles. Put 3 on each side. The corner needs 3 × 3 = 9 small squares. So x² + 6x + 9 = (x + 3)².
#example Example 2: Without tiles
x² + 40x: half of 40 is 20, and 20² = 400. So add 400.
#example Example 3: A minus sign
x² − 40x: also add 400. x² − 40x + 400 = (x − 20)².
#example Example 4: Some are there already
x² + 40x + 150 needs 400 − 150 = 250 more.
#example Example 5: An odd number
x² + 11x: half is 11/2, and its square is 121/4.
#example Example 6: Which b?
x² + bx + 625 is a perfect square. Half of b has the square 625, so it is 25 or −25. Then b is 50 or −50.
#example Example 7: Two facts
x² + bx + c is the square of a binomial. b is positive, and c is 360 greater than b. What is b?
1. Call half of b n. Then b = 2n and c = n².
2. So n² − 2n = 360, and n² − 2n − 360 = 0.
3. That is (n − 20)(n + 18) = 0. n is positive, so n = 20.
4. b = 40. Check: c = 400, and 400 − 40 = 360.
#watch Watch out
First **half**, then **square**. 40² ÷ 2 is another number.
#check Check yourself
Write it as (x + half)², and multiply out.
#sum Remember
- Add (b/2)².`,
  sqq: `
# A formula for every equation
For ax² + bx + c = 0, the **quadratic formula** gives the solutions:
**x = (−b ± √(b² − 4ac))/(2a)**
1. Bring the equation to the form ax² + bx + c = 0.
2. Read a, b and c with their signs.
3. Work out b² − 4ac first.
4. Put everything in, and simplify.
#example Example 1: Integers
x² − 50x + 600 = 0. Here b² − 4ac = 2,500 − 2,400 = 100. So x = (50 ± 10)/2. The solutions are 20 and 30.
#example Example 2: Fractions
10x² + 37x + 7 = 0. Here 1,369 − 280 = 1,089, and its root is 33. So x = (−37 ± 33)/20. The solutions are −1/5 and −7/2.
#example Example 3: A root stays
x² + 11x + 5 = 0. Here 121 − 20 = 101. So x = (−11 ± √101)/2.
#example Example 4: Simplify the root
x² + 20x − 200 = 0. Here 400 + 800 = 1,200, and √1,200 = 20√3. So x = (−20 ± 20√3)/2 = −10 ± 10√3.
#example Example 5: Standard form first
7x² = 11x + 2. So 7x² − 11x − 2 = 0, with a = 7, b = −11 and c = −2.
#example Example 6: A negative c
In Example 5, b² − 4ac = 121 − 4 × 7 × (−2) = 121 + 56 = 177. Minus times minus is plus.
#example Example 7: Find c
The solutions of 10x² + 21x + c = 0 are (−21 ± √201)/20. What is c?
1. Under the root stands b² − 4ac = 441 − 40c.
2. It is 201. So 441 − 40c = 201.
3. 40c = 240, and c = 6.
#watch Watch out
The **whole** numerator is divided by 2a, also −b.
#check Check yourself
Your two solutions must have the sum −b/a.
#sum Remember
- Standard form, a, b, c, then the formula.`,
  dsc: `
# The number under the root
In the quadratic formula, b² − 4ac stands under the root. It is the **discriminant**. It tells how many solutions there are:
- Positive: two real solutions. If it is a square number (and a, b, c are integers), they are rational. If not, they are irrational.
- 0: exactly one real solution.
- Negative: no real solution.
#example Example 1: Two rational solutions
x² − 50x + 600 = 0: 2,500 − 2,400 = 100. That is a square number.
#example Example 2: Two irrational solutions
x² + 11x + 5 = 0: 121 − 20 = 101. That is not a square number.
#example Example 3: One solution
x² + 40x + 400 = 0: 1,600 − 1,600 = 0. The solution is −20.
#example Example 4: No solution
x² + 10x + 200 = 0: 100 − 800 = −700.
#example Example 5: On the graph
This parabola touches the x-axis in one point. So its discriminant is 0. A parabola that does not reach the x-axis has a negative one.
#example Example 6: Find the border
For which k does x² + 40x + k = 0 have no real solution? 1,600 − 4k is negative for k > 400.
#example Example 7: k in two places
k is positive, and kx² + 60x + (k + 11) = 0 has exactly one real solution. What is k?
1. The discriminant is 0: 3,600 − 4k(k + 11) = 0.
2. Divide by 4: k(k + 11) = 900.
3. k² + 11k − 900 = 0. That is (k − 25)(k + 36) = 0.
4. k is positive, so k = 25. Check: 25 × 36 = 900.
#watch Watch out
If c is negative, −4ac becomes positive (for a positive a).
#check Check yourself
Compare with a graph: how often does the parabola meet the x-axis?
#sum Remember
- Positive: 2. Zero: 1. Negative: 0.`,
  qwp: `
# Write, solve, and look back
1. Choose a letter for what you look for.
2. Write an equation from the story.
3. Bring it to the form "... = 0", and solve it.
4. Look back: which solution fits the story? A length or a time is not negative.
#example Example 1: Two numbers
One number is 10 greater than another one. Their product is 1,200. x(x + 10) = 1,200, so x² + 10x − 1,200 = 0. That is (x − 30)(x + 40) = 0. The positive numbers are 30 and 40.
#example Example 2: A room
A hall is {7 meters|20 feet} longer than wide. Its area is {170 square meters|4,800 square feet}. {x(x + 7) = 170 gives x = 10 and x = −17|x(x + 20) = 4,800 gives x = 60 and x = −80}. So it is {10 meters|60 feet} wide.
#example Example 3: A ball lands
The height is {−5t² + 20t + 105 meters|−16t² + 64t + 336 feet}. Divide by {−5|−16}: t² − 4t − 21 = 0. The solutions are 7 and −3. It lands after 7 seconds.
#example Example 4: A price
A shop sells 300 caps at $10 each. Each dollar more means 20 fewer caps. When does it take in $3,120? (10 + x)(300 − 20x) = 3,120 gives x² − 5x + 6 = 0. So the price rises by $2 or by $3.
#example Example 5: A frame
A picture of {10 by 20 cm|10 by 20 in.} gets a frame of the width x. The whole area is {336 square centimeters|336 square inches}. (10 + 2x)(20 + 2x) = 336 gives x = 2 and x = −17. So the frame is {2 cm|2 in.} wide.
#example Example 6: A right triangle
One leg is {10 cm|10 in.} longer than the other, and the hypotenuse is {50 cm|50 in.}. x² + (x + 10)² = 2,500 gives x = 30 and x = −40. The legs are {30 cm and 40 cm|30 in. and 40 in.}.
#example Example 7: Perimeter and area
A fence of {64 meters|280 feet} goes once around a rectangular field. Its area is {231 square meters|4,500 square feet}. How long is the longer side?
1. One long and one short side are half of the fence: {32 meters|140 feet}.
2. With one side x, the other one is {32 − x|140 − x}.
3. {x(32 − x) = 231, so x² − 32x + 231 = 0|x(140 − x) = 4,500, so x² − 140x + 4,500 = 0}.
4. {(x − 21)(x − 11) = 0. The longer side is 21 meters|(x − 90)(x − 50) = 0. The longer side is 90 feet}.
#watch Watch out
Read the question again at the end. Does it ask for x, or for something else?
#check Check yourself
Test your answer in the story, not only in the equation.
#sum Remember
- Letter, equation, solution, look back.`,
  slg: `
# Points on both graphs
A system can have a **line** and a **parabola**. Its solutions are the points that lie on **both** graphs.
There can be two such points, one, or none.
#example Example 1: Two points
The parabola y = x² − 4 and the line y = x − 2 meet at (−1, −3) and (2, 0).
#example Example 2: Test a point
Put (2, 0) in: 2² − 4 = 0 and 2 − 2 = 0. It fits both.
#example Example 3: One point
This line only touches the parabola. So the system has one solution, (1, −2).
#example Example 4: No point
The line y = −50 lies below the vertex of y = x² − 4. So there is no common point.
#example Example 5: Which equation is it?
At the points where y = x² − 4 and y = x − 2 meet, both sides are equal: x² − 4 = x − 2. The x-values −1 and 2 are its solutions.
#example Example 6: The line through two points
Two points of a parabola are (20, 70) and (30, 170). The line through them has the slope 100 ÷ 10 = 10. So y = 10x − 130.
#example Example 7: Outside the picture
A parabola has the vertex (20, 30) and goes through (21, 31). The line y = 430 meets it at two points. How far apart are they?
1. 1 to the side changes the height by 1. So y = (x − 20)² + 30.
2. (x − 20)² + 30 = 430, so (x − 20)² = 400.
3. x is 20 to the left or 20 to the right of the axis: x = 0 or x = 40.
4. The points are 40 apart.
#watch Watch out
A solution is a **pair** of numbers, x and y.
#check Check yourself
Put the point into both equations.
#sum Remember
- Common points are the solutions: two, one or none.`,
  sls: `
# Both are equal to y
For y = parabola and y = line, do not draw. Calculate:
1. Both sides are equal to y. So set them equal.
2. Bring everything to one side, and solve for x.
3. Put each x into the **line** to find its y.
#example Example 1: Two solutions
y = x² and y = 10x + 200. x² − 10x − 200 = 0 is (x − 20)(x + 10) = 0. So x = 20 or x = −10. The line gives the points (20, 400) and (−10, 100).
#example Example 2: The line first
If the line is 2y − 20x = 60, solve it for y first: y = 10x + 30.
#example Example 3: How many solutions?
x² + 7x + 30 = 2x + 4 gives x² + 5x + 26 = 0. The discriminant is 25 − 104 = −79. So there is no solution.
#example Example 4: One solution
x² = 20x − 100 gives (x − 10)² = 0. So the line touches the parabola at (10, 100).
#example Example 5: With a root
x² = 10 gives x = ±√10. The line y = 10 is horizontal. So both points have the height 10.
#example Example 6: The line touches
For which k does y = 20x + k touch y = x²? x² − 20x − k = 0 needs the discriminant 0: 400 + 4k = 0. So k = −100.
#example Example 7: One point is known
The parabola y = x² − 13x + c and the line y = 4x + 7 meet at x = 2. At which other x do they meet?
1. At x = 2, the line has the height 15.
2. 4 − 26 + c = 15, so c = 37.
3. Set both equal: x² − 13x + 37 = 4x + 7, so x² − 17x + 30 = 0.
4. (x − 2)(x − 15) = 0. The other one is x = 15.
#watch Watch out
Each x has its own y. Do not switch them.
#check Check yourself
Test one point in the equation of the parabola.
#sum Remember
- Set equal, solve for x, put x into the line.`,
}, {
  fst: { "Example 1: y must be 0": tab([-2, -1, 0, 1, 2, 3, 4], [0, -5, -8, -9, -8, -5, 0]), "Example 7: One solution is not in the table": tab([5, 6, 7, 8, 9, 10, 11], [5, -4, -11, -16, -19, -20, -19]) },
  ast: { "Example 2: Tenths": tab(["14", "14.1", "14.2", "14.3"], ["196", "198.81", "201.64", "204.49"], ["x", "x²"]) },
  wqz: { "Example 5: From a graph": curves([(x) => (x + 1) * (x - 3)], [-3, 5], [-5, 5], { pts: [[-1, 0], [3, 0], [1, -4]] }) },
  cts: { "Example 1: With tiles": tiles2([[1, 6, 0]]) },
  dsc: { "Example 5: On the graph": curves([(x) => (x - 1) ** 2], [-3, 5], [-3, 7], { pts: [[1, 0]] }) },
  slg: { "Example 1: Two points": curves([(x) => x * x - 4, (x) => x - 2], [-4, 4], [-6, 4], { pts: [[-1, -3], [2, 0]] }), "Example 3: One point": curves([(x) => x * x - 3, (x) => 2 * x - 4], [-4, 4], [-6, 4], { pts: [[1, -2]] }) },
});
