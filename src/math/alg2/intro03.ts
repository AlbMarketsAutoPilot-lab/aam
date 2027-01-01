// Algebra 2 Topic 3: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions. {metric|US} in the chapter with units.
import { intros } from "./build";
import { longT, pasT, synT } from "./poly03";
import { graph } from "./shared";

export const INTRO03 = intros({
  pv: `
# The words for polynomials
A **polynomial** is a sum of terms like 7x⁴, −20x or 50. Every exponent is a whole number, 0 or greater.
- The **degree** is the highest exponent.
- The **leading coefficient** is the number in front of the highest power.
- The **end behavior** says where the graph goes far on the left and far on the right.
- At a **turning point**, the graph changes from rising to falling, or from falling to rising.
#example Example 1: Name the parts
f(x) = 7x⁴ − 20x + 50 has three terms. Its degree is 4, and its leading coefficient is 7.
#example Example 2: The degree without multiplying out
f(x) = 50(x − 20)²(x + 30)⁵. The highest power comes from x² times x⁵. So add the exponents: the degree is 7. The number 50 in front changes nothing.
#example Example 3: The leading coefficient
f(x) = (20x − 1)(5x + 30)(x + 40). Multiply only the terms with x: 20x × 5x × x = 100x³. The leading coefficient is 100.
#example Example 4: See it
This graph has the degree 3 and a positive leading coefficient. It goes left down and right up, and it has two turning points.
#example Example 5: The ends
Only the term with the highest power decides, and it need not stand first. In f(x) = 20x³ − 30x⁶ + 50x, that is −30x⁶.
- An even exponent: both ends go the same way. An odd exponent: they go different ways.
- A negative number in front: the right end goes down.
Here both ends go down.
#example Example 6: Turning points
A polynomial of degree 20 has at most 19 turning points, one less than the degree. Now the other way: a graph turns 9 times. So its degree is at least 10. After an odd number of turns, both ends go the same way, so the degree is even: 10, 12, 14 and so on.
#example Example 7: A missing number
f(x) = (k² − 400)x⁴ + (k − 20)x³ + 50x² has the degree 3. What is k?
1. The term with x⁴ must go: k² = 400, so k is 20 or −20.
2. The term with x³ must stay. With k = 20, it would go, too.
3. So k = −20.
#watch Watch out
The first term is not always the leading term. Look for the highest exponent.
#check Check yourself
Does your answer for the ends fit both the exponent and the sign?
#sum Remember
- The degree of a product is the sum of the degrees.
- Degree n: at most n − 1 turning points.`,
  dr: `
# Which x, which heights?
The **domain** of every polynomial function is all real numbers: you can put in any x. The **range** holds all heights that the graph reaches. It depends on the degree.
- Odd degree: one end goes up, the other one down. Every height is reached, so the range is (−∞, ∞).
- Even degree: both ends go the same way. The range begins at the lowest point or ends at the highest point.
#example Example 1: An odd degree
f(x) = 20x³ − 50x + 30 has the degree 3. Domain and range are both (−∞, ∞).
#example Example 2: See it
Both ends go up, and the two lowest points have the height −3. So the range is [−3, ∞). The turning point in the middle does not count.
#example Example 3: From the turning points
The degree is 4, and the leading coefficient is negative. The turning points are (−20, 300), (10, −50) and (30, 120). Both ends go down, so the highest turning point counts: the range is (−∞, 300].
#example Example 4: Only a part of the graph
f(x) = 2x³ + 50 has the domain [0, 10]. The graph rises everywhere. So look at the two ends: f(0) = 50 and f(10) = 2,050. The range is [50, 2,050].
#example Example 5: A square in the rule
f(x) = (x² + 30)² + 100. x² is never negative, so x² + 30 is at least 30. The least value is 900 + 100 = 1,000, at x = 0.
But in g(x) = (x² − 30)² + 100, the square can be 0. There the least value is 100.
#example Example 6: A new function
f has the range [20, ∞), and g(x) = −5f(x) + 30. The end 20 becomes −100 + 30 = −70. The factor is negative, so the graph turns upside down. The range of g is (−∞, −70].
#example Example 7: Find the number
f(x) = x⁴ − 40x² + k has the range [−100, ∞). What is k?
1. Complete the square: f(x) = (x² − 20)² + k − 400.
2. The square can be 0, so the least value is k − 400.
3. k − 400 = −100, so k = 300.
#watch Watch out
A picture shows only a part of the graph. The ends go on.
#check Check yourself
Is every height in your range really reached by the graph?
#sum Remember
- Odd degree: the range is all real numbers.
- Even degree: find the lowest or the highest point.`,
  as: `
# Like terms only
**Like terms** have the same power of x, such as 20x³ and 40x³. To add polynomials, add the numbers in front of like terms. To subtract, change every sign of the second polynomial first. Then add.
(f + g)(x) means f(x) + g(x), and (f − g)(x) means f(x) − g(x).
#example Example 1: Add
f(x) = 20x³ + 30x − 50 and g(x) = 40x³ − 10x + 80. Then (f + g)(x) = 60x³ + 20x + 30.
#example Example 2: A missing term
f(x) = 20x³ + 70 and g(x) = 50x² + 10. f has no term with x², so count it as 0. The sum is 20x³ + 50x² + 80.
#example Example 3: Subtract
(50x² − 20x + 30) − (10x² − 60x + 90)
1. Change all signs of the second polynomial: −10x² + 60x − 90.
2. Add: 40x² + 40x − 60.
#example Example 4: Multiples
f(x) = 3x² + 20 and g(x) = 5x² − 40. What is 10f(x) − 2g(x)?
1. 10f(x) = 30x² + 200.
2. −2g(x) = −10x² + 80.
3. Together: 20x² + 280.
#example Example 5: Fractions
(1/4)x² and (1/2)x² are like terms, too. 1/4 and 2/4 make 3/4, so the sum is (3/4)x².
#example Example 6: The way back
You subtract 20x² + 30 from a polynomial and get 50x² − 10. Go back and add: the polynomial is 70x² + 20.
#example Example 7: Make a term go away
f(x) = 40x³ + 30x² + 20 and g(x) = 10x³ + 50x² − 60. The number k is chosen so that f(x) + k × g(x) has the degree 2.
1. The terms with x³ must add up to 0: 40 + 10k = 0, so k = −4.
2. −4g(x) = −40x³ − 200x² + 240.
3. Add f(x): −170x² + 260.
#watch Watch out
A minus sign in front of parentheses belongs to every term in them, not only to the first one.
#check Check yourself
Put x = 1 into the polynomials. Do the values fit your answer?
#sum Remember
- Add only terms with the same exponent. The exponents stay.
- To subtract, change every sign of the second polynomial.`,
  mp: `
# Every term times every term
To multiply two polynomials, multiply every term of the first one by every term of the second one. Then combine like terms. With three factors, multiply two of them first.
#example Example 1: Three factors
(x + 10)(x + 20)(x − 30)
1. Two factors: x² + 30x + 200.
2. Times x: x³ + 30x² + 200x. Times −30: −30x² − 900x − 6,000.
3. Together: x³ − 700x − 6,000.
#example Example 2: The cube of a sum
(x + 20)³ is (x + 20)(x + 20)(x + 20).
1. The square is x² + 40x + 400.
2. Times (x + 20): x³ + 60x² + 1,200x + 8,000.
The pattern is (a + b)³ = a³ + 3a²b + 3ab² + b³.
#example Example 3: Nine products
(x² + 20x + 30)(x² − 10x + 50) has three terms times three terms.
- x⁴ comes once.
- x³: −10 and 20 make 10.
- x²: 50, −200 and 30 make −120.
- x: 1,000 and −300 make 700.
- The last numbers give 1,500.
So the product is x⁴ + 10x³ − 120x² + 700x + 1,500.
#example Example 4: Only one coefficient
What is the number in front of x in (3x² + 20x − 50)(x² + 40x + 60)? Two products have x: 20x × 60 and −50 × 40x. That is 1,200 and −2,000, together −800.
#example Example 5: Use a pattern
(x + 20)²(x − 20)² is the square of (x + 20)(x − 20), which is x² − 400. Its square is x⁴ − 800x² + 160,000.
#example Example 6: Compare the coefficients
(x + 10)(x² + ax + b) = x³ + 30x² + 250x + 500 for every x.
1. The last numbers: 10b = 500, so b = 50.
2. In front of x²: a + 10 = 30, so a = 20.
#example Example 7: Two missing numbers
In (x² + ax + 20)(x² + bx + 30), the coefficient of x³ is −10, and the coefficient of x is −100. What is the coefficient of x²?
1. x³ gives a + b = −10.
2. x gives 30a + 20b = −100.
3. Together, a = 10 and b = −20.
4. x² gives 30 + 20 + ab = −150.
#watch Watch out
(x + 20)³ is not x³ + 8,000. The middle terms belong to it.
#check Check yourself
Put x = 1 into the factors and into your product. Both must give the same number.
#sum Remember
- Every term meets every term.
- Exponents are added, and numbers are multiplied.`,
  cu: `
# Two cubes
The sum and the difference of two cubes can always be factored:
- a³ + b³ = (a + b)(a² − ab + b²)
- a³ − b³ = (a − b)(a² + ab + b²)
The first factor has the same sign as the two cubes. The middle term of the second factor has the other sign. The last sign is always plus.
Good to know: 1, 8, 27, 64, 125, 216, 343, 512, 729 and 1,000 are cubes.
#example Example 1: A sum
x³ + 1,000 is x³ + 10³. So it is (x + 10)(x² − 10x + 100).
#example Example 2: A difference
x³ − 8,000 is x³ − 20³. So it is (x − 20)(x² + 20x + 400).
#example Example 3: A number in front
1,000x³ − 27 is (10x)³ − 3³. So a = 10x and b = 3: (10x − 3)(100x² + 30x + 9).
#example Example 4: Take out a factor first
50x⁴ + 50,000x has the common factor 50x. That gives 50x(x³ + 1,000). Now use the sum of cubes: 50x(x + 10)(x² − 10x + 100).
#example Example 5: Two letters
x³ + 8,000y³ is x³ + (20y)³. So it is (x + 20y)(x² − 20xy + 400y²).
#example Example 6: A sum in the cube
Factor (x + 10)³ − 8. Write u for x + 10.
1. u³ − 2³ = (u − 2)(u² + 2u + 4).
2. u − 2 is x + 8.
3. u² + 2u + 4 is x² + 20x + 100 + 2x + 20 + 4, which is x² + 22x + 124.
So the result is (x + 8)(x² + 22x + 124).
#example Example 7: Without a and b
For two numbers, a + b = 20 and ab = 30. What is a³ + b³?
1. (a + b)² = a² + 2ab + b². So a² − ab + b² is (a + b)² − 3ab.
2. That is 400 − 90 = 310.
3. a³ + b³ = 20 × 310 = 6,200.
#watch Watch out
The middle term of the second factor is ab, not 2ab. It is not a perfect square, and you cannot factor it again.
#check Check yourself
Multiply the two factors. All middle terms must go away.
#sum Remember
- Same sign, other sign, plus.
- Look for a common factor first.`,
  qp: `
# A quadratic in disguise
In x⁴ + 50x² + 600, the exponent 4 is twice the exponent 2. Write u for x². Then you have u² + 50u + 600, and you can factor it as usual. At the end, put x² back in. This works whenever one exponent is twice the other one.
#example Example 1: Find u
In 20x¹⁰ + 30x⁵ − 50, the exponent 10 is twice 5. So u = x⁵, and the expression is 20u² + 30u − 50.
#example Example 2: Two numbers
x⁴ + 50x² + 600: the numbers 20 and 30 have the product 600 and the sum 50. So it is (x² + 20)(x² + 30).
#example Example 3: A number in front
3x⁴ + 70x² + 200 is 3u² + 70u + 200, which is (3u + 10)(u + 20). So it is (3x² + 10)(x² + 20).
#example Example 4: Factor again
x⁴ − 10,000 is a difference of squares: (x² + 100)(x² − 100). The second factor is one, too. So it is (x² + 100)(x + 10)(x − 10).
#example Example 5: Cubes at the end
x⁶ − 1,030x³ + 30,000 with u = x³ is (u − 1,000)(u − 30).
- x³ − 1,000 is a difference of cubes: (x − 10)(x² + 10x + 100).
- x³ − 30 stays, because 30 is no cube of a whole number.
#example Example 6: Two letters
x⁴ − 70x²y² − 3,000y⁴. The numbers −100 and 30 have the product −3,000 and the sum −70. So it is (x² − 100y²)(x² + 30y²). The first factor gives (x + 10y)(x − 10y).
#example Example 7: Two cubes
Factor x⁶ − 7,000x³ − 8,000,000 completely.
1. With u = x³: (u + 1,000)(u − 8,000).
2. x³ + 1,000 = (x + 10)(x² − 10x + 100).
3. x³ − 8,000 = (x − 20)(x² + 20x + 400).
The result has all four factors.
#watch Watch out
A sum like x² + 100 cannot be factored with real numbers. But look at every difference once more.
#check Check yourself
Multiply the last numbers of all factors. Do you get the last number of the expression?
#sum Remember
- One exponent is twice the other one: write u.
- Put x back in, then look for squares and cubes.`,
  bt1: `
# Powers of a sum
The **Binomial Theorem** says what (a + b)ⁿ is without multiplying step by step.
- There are n + 1 terms.
- The exponent of a goes down from n to 0. The exponent of b goes up from 0 to n. Together they are always n.
- The coefficients begin with 1 and n. For the next one, multiply by the exponent of a and divide by the number of the term.
#example Example 1: The exponents
In (a + b)²⁰, one term has a¹³. The exponents add up to 20, so this term has b⁷.
#example Example 2: The next coefficient
(x + y)²⁰ begins with x²⁰ + 20x¹⁹y. The second term has the coefficient 20 and the exponent 19. So the third coefficient is 20 × 19 ÷ 2 = 190.
For small powers, this rule gives:
- exponent 3: 1, 3, 3, 1
- exponent 4: 1, 4, 6, 4, 1
- exponent 5: 1, 5, 10, 10, 5, 1
#example Example 3: Multiply out
(x + 10)⁴ has the coefficients 1, 4, 6, 4, 1. Multiply them by 1, 10, 100, 1,000 and 10,000: x⁴ + 40x³ + 600x² + 4,000x + 10,000.
#example Example 4: A minus sign
In (x − 10)⁴, b is −10. Its odd powers are negative: x⁴ − 40x³ + 600x² − 4,000x + 10,000.
#example Example 5: A power inside
(x² + 10)³: put x² in for a. The exponents of x are 6, 4, 2 and 0: x⁶ + 30x⁴ + 300x² + 1,000.
#example Example 6: Only one term
What is the coefficient of x² in (x + 10)⁵? With x², 10 has the exponent 3. The coefficients are 1, 5, 10, 10, so it is the fourth term: 10 × 1,000 = 10,000.
#example Example 7: Find k first
k is positive. In (x + k)³, the coefficient of x is 1,200. What is the number without x?
1. The term with x is 3k²x. So 3k² = 1,200, k² = 400 and k = 20.
2. The number without x is k³ = 8,000.
#watch Watch out
The power belongs to the whole second number: in (x + 10)⁴, the third term has 10², not 10.
#check Check yourself
Put x = 1 into the power and into your sum. Both must give the same number.
#sum Remember
- The exponents in each term add up to n.
- Coefficient times power of the second number: both belong to each term.`,
  ptr: `
# A triangle of numbers
Pascal's triangle begins with 1 at the top. Each row begins and ends with 1. Every other number is the sum of the two numbers above it.
We call a row by its beginning: the row 1, 4, 6, 4, 1 is the row that begins with 1, 4. It has five numbers, one more than its second number.
#example Example 1: See it
In the last row, 10 stands below 4 and 6. The next row would begin with 1, 6 and then 15, because 5 and 10 make 15.
#example Example 2: From row to row
A row begins with 1, 20, 190, 1,140. The next row begins with 1, then 21, 210 and 1,330. Each number is the sum of two neighbors.
#example Example 3: The sum of a row
The sums are 1, 2, 4, 8, 16 and so on. They double from row to row. So the row that begins with 1, 20 has the sum 2²⁰, which is 1,048,576.
#example Example 4: Left and right
Each row is the same from both sides. The row that begins with 1, 30 has 31 numbers. Its third number is 435. The third number from the right is 435, too. It has the place 29.
#example Example 5: Two rows down
Three neighbors are 190, 1,140 and 4,845. What stands two rows below 1,140?
1. The next row has 190 + 1,140 = 1,330 and 1,140 + 4,845 = 5,985.
2. Below them stands 1,330 + 5,985 = 7,315.
The middle number counts twice.
#example Example 6: Along a diagonal
The second numbers of the rows are 1, 2, 3, 4 and so on. Add them from 1 to 20. The sum is the third number of the next row, which begins with 1, 21: it is 210. Sums along a diagonal always stand one row lower and one place further.
#example Example 7: Find the row first
The third number of a row is 190. What is the sum of the row?
1. Third numbers are sums: 1, 3, 6, 10 and so on. Add 1, 2, 3 up to 19, and you get 190.
2. The third number of the row that begins with 1, 20 is the sum up to 19. So that is the row.
3. Its sum is 2²⁰.
#watch Watch out
A row that begins with 1, 20 has 21 numbers, not 20.
#check Check yourself
Is your row the same from the left and from the right?
#sum Remember
- Add the two numbers above.
- The row that begins with 1, n has the sum 2ⁿ.`,
  pb: `
# The triangle gives the coefficients
The rows of Pascal's triangle are the coefficients of the powers of a sum. For (a + b)ⁿ, take the row that begins with 1, n. So you need no calculation for the coefficients.
#example Example 1: Which row?
For (a + b)²⁰, you need the row that begins with 1, 20.
#example Example 2: Use the row
(x + 10)³ needs the row 1, 3, 3, 1. Multiply its numbers by 1, 10, 100 and 1,000: x³ + 30x² + 300x + 1,000. The last row in the picture is the one for the exponent 4.
#example Example 3: A minus sign
(x − 10)⁴ needs the row 1, 4, 6, 4, 1. The odd powers of −10 are negative: x⁴ − 40x³ + 600x² − 4,000x + 10,000.
#example Example 4: Two letters
(x + 10y)³: the second term is 10y, so its powers are 10y, 100y² and 1,000y³. The result is x³ + 30x²y + 300xy² + 1,000y³.
#example Example 5: A number in front of x
(20x + 1)³: the powers of 20x are 8,000x³, 400x² and 20x. With the row 1, 3, 3, 1, you get 8,000x³ + 1,200x² + 60x + 1.
#example Example 6: A cube in your head
21 = 20 + 1. So 21³ = 8,000 + 1,200 + 60 + 1 = 9,261. The row 1, 3, 3, 1 is already in these numbers.
For a number like 19, use 20 − 1. Then every second sign is minus.
#example Example 7: Two powers
What is (x + 20)³ − (x − 20)³?
1. (x + 20)³ = x³ + 60x² + 1,200x + 8,000.
2. (x − 20)³ = x³ − 60x² + 1,200x − 8,000.
3. Subtract. Equal terms go away, and the others come twice: 120x² + 16,000.
#watch Watch out
The row gives only the first part of each coefficient. The powers of both terms belong to it, too.
#check Check yourself
How many terms do you have? It must be one more than the exponent.
#sum Remember
- Exponent n: the row that begins with 1, n.
- Multiply each number of the row by the powers of both terms.`,
  bt2: `
# One number of the triangle
For big powers, you do not want to write the whole triangle. C(n, k) is the number that stands in front of aⁿ⁻ᵏbᵏ in (a + b)ⁿ. Read it as "n choose k": in how many ways can you choose k things out of n?
To find C(n, k), multiply k factors from n down. Then divide by the numbers from 1 to k.
#example Example 1: Work it out
C(20, 3) has three factors from 20 down: 20 × 19 × 18 = 6,840. Divide by 1 × 2 × 3 = 6: you get 1,140.
#example Example 2: Why choose?
(a + b)²⁰ is a product of 20 factors. For a¹⁷b³, you choose b in 3 of the 20 factors. So C(20, 3) stands in front.
#example Example 3: A short way
To choose 18 of 20 things is the same as to leave out 2. So C(20, 18) = C(20, 2) = 190.
#example Example 4: The number of a term
What is the third term of (x + 10)²⁰? The first term has k = 0, so the third one has k = 2: C(20, 2) × x¹⁸ × 10² = 19,000x¹⁸.
#example Example 5: A number in front of x
What is the coefficient of x² in (20x − 1)¹²?
1. 20x has the exponent 2, so −1 has the exponent 10.
2. C(12, 10) = C(12, 2) = 66.
3. 66 × 400 × 1 = 26,400.
#example Example 6: A power inside
What is the coefficient of x⁵⁴ in (x³ + 2)²⁰? x⁵⁴ is (x³)¹⁸. So 2 has the exponent 2: C(20, 2) × 4 = 760.
#example Example 7: The term without x
Multiply out (x³ + 10/x)⁴. Which term has no x?
1. One factor x³ is taken away by three factors 1/x.
2. So 10/x has the exponent 3, and x³ has the exponent 1.
3. The term is C(4, 3) × 10³ = 4 × 1,000 = 4,000.
#watch Watch out
The fifth term has k = 4, not k = 5, because the first term has k = 0.
#check Check yourself
Do the two exponents in your term add up to n?
#sum Remember
- C(n, k): k factors from n down, divided by 1 × 2 × … × k.
- C(n, k) and C(n, n − k) are equal.`,
  ldv: `
# Divide like numbers
Long division of polynomials works like long division of numbers. Repeat four steps:
1. Divide the leading terms.
2. Multiply the result by the whole divisor.
3. Subtract.
4. Bring the next term down.
Stop when the degree of what is left is less than the degree of the divisor. That is the **remainder**.
#example Example 1: See it
(2x² + 50x + 200) ÷ (x + 20)
1. 2x² ÷ x = 2x. Multiply: 2x² + 40x. Subtract: 10x is left. Bring 200 down.
2. 10x ÷ x = 10. Multiply: 10x + 200. Subtract: 0 is left.
The quotient is 2x + 10.
#example Example 2: A third step
(x³ + 30x² + 150x − 500) ÷ (x + 10) gives x², then 20x, then −50. So the quotient is x² + 20x − 50.
#example Example 3: With a remainder
(x² + 50x + 630) ÷ (x + 20) gives x + 30, and 30 is left. Write the remainder over the divisor: x + 30 + 30/(x + 20).
#example Example 4: Missing terms
(x³ − 1,000) ÷ (x − 10) has no terms with x² and x. Write x³ + 0x² + 0x − 1,000. The quotient is x² + 10x + 100.
#example Example 5: A divisor with x²
(x³ + 20x² + 50x + 300) ÷ (x² + 10)
1. x³ ÷ x² = x. What is left begins with 20x² + 40x.
2. 20x² ÷ x² = 20. Then 40x + 100 is left.
The degree 1 is less than 2, so stop. The remainder is 40x + 100.
#example Example 6: A number in front of x
(6x² + 70x + 200) ÷ (3x + 20): 6x² ÷ 3x = 2x. Then 30x is left, and 30x ÷ 3x = 10. The quotient is 2x + 10.
#example Example 7: Find the divisor
You divide x² + 70x + 1,230 by a polynomial. The quotient is x + 30, and the remainder is 30. What did you divide by?
1. Take the remainder away: x² + 70x + 1,200.
2. That is the divisor times (x + 30). So divide by (x + 30).
3. The divisor is x + 40.
#watch Watch out
You subtract the whole row. So both signs of the row change.
#check Check yourself
Multiply the quotient by the divisor and add the remainder. You must get the polynomial back.
#sum Remember
- Divide, multiply, subtract, bring down.
- Write missing terms with the number 0.`,
  sdv: `
# A short way to divide
**Synthetic division** is a short way to divide by (x − c). You write only the numbers:
1. Write c on the left and the coefficients in the first row.
2. Bring the first number down.
3. Multiply it by c, write the product in the next column and add.
4. Go on to the end.
The last row has the numbers of the quotient. Its last number is the remainder.
#example Example 1: See it
(2x³ − 50x² + 230x − 550) ÷ (x − 20). Bring 2 down. 2 × 20 = 40, and −50 + 40 = −10. Then −200 and 230 make 30. Then 600 and −550 make 50. The quotient is 2x² − 10x + 30, and the remainder is 50.
#example Example 2: The number on the left
(x + 30) is 0 at x = −30. So −30 stands on the left. For (x − 30), it is 30.
#example Example 3: Missing terms
5x⁴ − 100x + 20 has no terms with x³ and x². Write a 0 for each: 5, 0, 0, −100, 20.
#example Example 4: Read the last row
The last row is 3, 20, −40, 90. There are three numbers before the remainder, so the quotient begins with x²: 3x² + 20x − 40. The remainder is 90.
#example Example 5: Work it out
(x³ + 8,000) ÷ (x + 20): −20 on the left, and 1, 0, 0, 8,000 in the first row. The last row is 1, −20, 400, 0. So the quotient is x² − 20x + 400.
#example Example 6: The way back
The first row begins with 1, 50 and the last row with 1, 80. In the second column, 30 was added. That is 1 times the number on the left. So 30 stands on the left.
#example Example 7: A number in front of x
Divide (4x² + 18x − 10) ÷ (2x − 1).
1. (2x − 1) is 0 at x = 1/2. Write 1/2 on the left and 4, 18, −10 in the row.
2. The last row is 4, 20, 0. So dividing by (x − 1/2) gives 4x + 20.
3. (2x − 1) is twice (x − 1/2). So the quotient is only half as big: 2x + 10.
#watch Watch out
In synthetic division, you add in each column. In long division, you subtract.
#check Check yourself
Is the degree of your quotient one less than the degree of the polynomial?
#sum Remember
- (x − c): c on the left. (x + c): −c on the left.
- A missing term gets a 0.`,
  evs: `
# The remainder is a value
Divide f(x) by (x − c), and call the remainder r. Then f(x) = (x − c) × quotient + r. Put x = c in: the first part is 0, so f(c) = r.
This is the **remainder theorem**: the remainder of f(x) ÷ (x − c) is f(c). So synthetic division also finds values.
#example Example 1: See it
f(x) = x³ − 20x² + 30x + 50. What is f(20)? Write 20 on the left. The last row is 1, 0, 30, 650. So f(20) = 650.
#example Example 2: Read it
In a finished synthetic division, −30 stands on the left, and the last number is 400. So f(−30) = 400.
#example Example 3: Very high powers
What is the remainder of 30x¹⁰⁰ + 20x⁵¹ + 10, divided by (x + 1)? You need no division. Put x = −1 in: an even power of −1 is 1, and an odd one is −1. So the remainder is 30 − 20 + 10 = 20.
#example Example 4: Missing terms
f(x) = −x⁴ + 90x² + 500. What is f(−10)? The first row is −1, 0, 90, 0, 500. The last row is −1, 10, −10, 100, −500. So f(−10) = −500.
#example Example 5: Find a coefficient
Divide x³ + kx² − 500 by (x − 10). The remainder is 3,500. What is k?
1. f(10) = 1,000 + 100k − 500 = 3,500.
2. So 100k = 3,000, and k = 30.
#example Example 6: A fraction
f(x) = 8x³ + 20x² − 30x + 10. For f(1/2), write 1/2 on the left. The last row is 8, 24, −18, 1. So f(1/2) = 1.
#example Example 7: Two remainders
f(x) ÷ (x − 10) has the remainder 250, and f(x) ÷ (x − 30) has the remainder 650. What is the remainder of f(x) ÷ ((x − 10)(x − 30))?
1. The divisor has the degree 2. So the remainder is mx + b.
2. f(10) = 250 and f(30) = 650. So 10m + b = 250 and 30m + b = 650.
3. Subtract: 20m = 400, so m = 20 and b = 50.
The remainder is 20x + 50.
#watch Watch out
(x + 30) belongs to f(−30), not to f(30).
#check Check yourself
For small numbers, put x into the rule. Do you get the last number of the row?
#sum Remember
- The remainder of f(x) ÷ (x − c) is f(c).
- Only the last number of the last row is the value.`,
  mg: `
# Zeros, touching and crossing
A **zero** is an x with f(x) = 0. There the graph meets the x-axis. In factored form, you can read the zeros: the factor (x − c) belongs to the zero c.
- An odd exponent: the graph **crosses** the x-axis.
- An even exponent: the graph only **touches** the x-axis and turns back.
#example Example 1: Three zeros
A graph crosses the x-axis at −20, 10 and 30. So f(x) = a(x + 20)(x − 10)(x − 30). The sign of a comes from the ends.
#example Example 2: See it
This graph touches the x-axis at −2 and crosses it at 1. The right end goes up. It belongs to f(x) = (1/2)(x + 2)²(x − 1).
#example Example 3: Look at the exponents
f(x) = (x − 20)⁴(x + 30)³ touches the x-axis at x = 20 and crosses it at x = −30.
#example Example 4: The ends
f(x) = −50(x − 20)²(x + 10)² has the degree 4 and a negative number in front. So both ends go down. It touches the x-axis two times, and no point is above it.
#example Example 5: The number in front
A graph of degree 3 has the zeros −10, 20 and 30 and goes through (0, 12,000). At x = 0, the factors are 10, −20 and −30. Their product is 6,000. So 6,000a = 12,000, and a = 2.
#example Example 6: Above and below
A graph touches the x-axis at −10, crosses it at 20, and the right end goes up.
- f(x) > 0 on (20, ∞).
- f(x) < 0 on (−∞, −10) or (−10, 20). At x = −10, the height is 0, so this x is left out.
#example Example 7: A point far away
A graph of degree 3 touches the x-axis at 10, crosses it at −20 and goes through (0, 4,000). What is f(30)?
1. f(x) = a(x − 10)²(x + 20).
2. At x = 0: 100 × 20 × a = 4,000, so a = 2.
3. f(30) = 2 × 400 × 50 = 40,000.
#watch Watch out
The zero −20 belongs to the factor (x + 20). The signs are different.
#check Check yourself
Put each zero into your rule. Is the value 0?
#sum Remember
- Crosses: odd exponent. Touches: even exponent.
- The ends show the sign of the number in front.`,
  ft: `
# Factors and zeros
The remainder of f(x) ÷ (x − c) is f(c). If it is 0, nothing is left, and (x − c) is a factor. This is the **factor theorem**:
- If f(c) = 0, then (x − c) is a factor of f(x).
- If (x − c) is a factor of f(x), then f(c) = 0.
#example Example 1: Test a factor
f(x) = x² − 50x + 600. f(20) = 400 − 1,000 + 600 = 0. So (x − 20) is a factor.
#example Example 2: No factor
Is (x + 20) a factor of the same f(x)? It is 0 at x = −20. f(−20) = 400 + 1,000 + 600 = 2,000, not 0. So it is no factor.
#example Example 3: Find a coefficient
(x − 10) is a factor of x³ + kx² − 3,000. So the value at x = 10 is 0: 1,000 + 100k − 3,000 = 0. That gives k = 20.
#example Example 4: Sums of powers
(−10)⁵ = −100,000. So x⁵ + 100,000 is 0 at x = −10, and (x + 10) is a factor. This works for every odd exponent.
#example Example 5: The last factor
f has the degree 3 and the leading coefficient 2. (x − 10) and (x + 20) are factors, and f(0) = −12,000. At x = 0, each factor gives its last number: 2 × (−10) × 20 × n = −12,000. So n = 30, and the third factor is (x + 30).
#example Example 6: A factor of f(x) − 50
You know that f(20) = 50. Then f(x) − 50 is 0 at x = 20. So (x − 20) is a factor of f(x) − 50.
#example Example 7: A factor with x²
x² − 30x + 200 is a factor of x³ + ax² + bx − 6,000. What are a and b?
1. x² − 30x + 200 = (x − 10)(x − 20).
2. The last numbers: 200 × (−30) = −6,000. So the third factor is (x − 30).
3. Multiply: x³ − 60x² + 1,100x − 6,000.
So a = −60 and b = 1,100.
#watch Watch out
f(20) = 0 belongs to (x − 20), not to (x + 20).
#check Check yourself
Put the zero of your factor into f(x). Is the value 0?
#sum Remember
- f(c) = 0 and "(x − c) is a factor" say the same.
- To test (x + c), put x = −c in.`,
  gvr: `
# One zero opens the door
A cubic is hard to factor. But if you know one zero c, you can divide by (x − c). The remainder is 0, and the quotient is a quadratic. For a quadratic, you know many ways.
#example Example 1: See it
10 is a zero of f(x) = x³ − 60x² + 1,100x − 6,000. Divide by (x − 10): the last row is 1, −50, 600, 0. So the quotient is x² − 50x + 600, which is (x − 20)(x − 30). Then f(x) = (x − 10)(x − 20)(x − 30).
#example Example 2: The other zeros
In Example 1, the other two zeros are 20 and 30. Each factor is 0 at its zero.
#example Example 3: A number in front
10 is a zero of f(x) = 3x³ + 40x² − 500x − 2,000. The quotient is 3x² + 70x + 200. That is (3x + 10)(x + 20). So f(x) = (x − 10)(3x + 10)(x + 20).
#example Example 4: No more factors
After a division, x² + 20x + 500 is left. Its discriminant is 400 − 2,000, which is negative. So you cannot factor it, and it stays as it is.
#example Example 5: Two zeros of a quartic
10 and 20 are zeros of a function with the degree 4. Divide by (x − 10), then divide the quotient by (x − 20). Now x² + 70x + 1,200 is left: (x + 30)(x + 40). The other zeros are −30 and −40.
#example Example 6: Use the quadratic formula
x² − 20x + 50 is left. Its discriminant is 400 − 200 = 200, and √200 is 10√2. So the other zeros are 10 ± 5√2.
#example Example 7: Find k first
10 is a zero of f(x) = x³ + kx² − 1,000x + 8,000. What is the greater one of the other two zeros?
1. f(10) = 1,000 + 100k − 10,000 + 8,000 = 0. So k = 10.
2. Divide by (x − 10): x² + 20x − 800.
3. That is (x − 20)(x + 40). The zeros are 20 and −40, so the greater one is 20.
#watch Watch out
For the zero −10, divide by (x + 10). In synthetic division, −10 stands on the left.
#check Check yourself
Multiply the last numbers of all factors. Do you get the last number of f(x)?
#sum Remember
- Divide by x minus the zero.
- Then factor the quotient, or use the quadratic formula.`,
  zf: `
# Read the zeros
A product is 0 if one of its factors is 0. So look at each factor on its own.
The **multiplicity** of a zero says how often its factor comes. In (x + 50)², the zero −50 has the multiplicity 2. It is the exponent of the factor.
- Odd multiplicity: the graph crosses the x-axis.
- Even multiplicity: the graph only touches it.
#example Example 1: Zeros and multiplicities
f(x) = 30(x − 20)(x + 50)² has the zero 20 with the multiplicity 1 and the zero −50 with the multiplicity 2. The number 30 gives no zero.
#example Example 2: See it
This graph belongs to f(x) = (1/2)(x + 1)²(x − 2). It touches the x-axis at −1 and crosses it at 2.
#example Example 3: Zeros with i
x² + 400 = 0 gives x² = −400. There is no real solution, but there are two with i: x = ±20i.
#example Example 4: Zeros with a root
x² − 50 = 0 gives x² = 50, so x = ±5√2. These zeros are real.
#example Example 5: The quadratic formula
x² − 20x + 500 has the discriminant 400 − 2,000 = −1,600. So x = (20 ± 40i)/2 = 10 ± 20i.
#example Example 6: A hidden double zero
f(x) = (x² − 400)(x² + 10x − 600). Factor everything first:
1. x² − 400 = (x − 20)(x + 20).
2. x² + 10x − 600 = (x − 20)(x + 30).
The factor (x − 20) comes twice. So the zero 20 has the multiplicity 2.
#example Example 7: A new function
f(x) = (x − 20)(x + 40)² and g(x) = f(3x − 10). What are the zeros of g?
1. f is 0 when 20 or −40 is put in.
2. So 3x − 10 = 20 or 3x − 10 = −40.
3. That gives x = 10 or x = −10.
#watch Watch out
x² + 400 has no real zeros, but x² − 400 has two.
#check Check yourself
Add all multiplicities. Also count the zeros with i. Do you get the degree of f?
#sum Remember
- Set each factor to 0.
- The multiplicity is the exponent, after you have factored everything.`,
  so: `
# Solve by factoring
To solve an equation with x³ or x⁴, do three steps:
1. Bring everything to one side, so that 0 stands on the other side.
2. Factor.
3. Set each factor to 0.
#example Example 1: Take out x
x³ − 50x² + 600x = 0 is x(x − 20)(x − 30) = 0. The solutions are 0, 20 and 30. Never divide by x: you would lose the solution 0.
#example Example 2: Group
x³ + 30x² − 400x − 12,000 = 0
1. x²(x + 30) − 400(x + 30) = 0.
2. (x + 30)(x² − 400) = 0.
The solutions are −30, −20 and 20.
#example Example 3: Write u for x²
x⁴ − 500x² + 40,000 = 0 is (u − 100)(u − 400) = 0. So x² is 100 or 400. There are four solutions: ±10 and ±20.
#example Example 4: A problem
A wooden box has a square bottom with the side x. It is 30 {centimeters|inches} higher than x. Its volume in cubic {centimeters|inches} is 1,000 times the number x. How long is x?
1. x²(x + 30) = 1,000x, so x(x² + 30x − 1,000) = 0.
2. x(x − 20)(x + 50) = 0.
3. A length is positive, so x is 20 {centimeters|inches}.
#example Example 5: Solutions with i
x³ − 1,000 = 0 is (x − 10)(x² + 10x + 100) = 0. The second factor has the discriminant 100 − 400 = −300. So the solutions are 10 and −5 ± 5i√3.
#example Example 6: Two real ones, two with i
x⁴ + 300x² − 40,000 = 0 is (u − 100)(u + 400) = 0. x² = 100 gives ±10, and x² = −400 gives ±20i.
#example Example 7: A cube and a box
A cube has the side x. A box is 20 {centimeters|inches} high, x wide and x + 40 long. Both have the same volume. How do their surface areas differ?
1. x³ = 20x(x + 40), so x(x² − 20x − 800) = 0. That is x(x − 40)(x + 20) = 0, and x is 40.
2. The cube has 6 × 1,600 = 9,600 square {centimeters|inches}.
3. The box is 20 by 40 by 80. Its surface area is 2 × (800 + 1,600 + 3,200) = 11,200 square {centimeters|inches}.
4. The difference is 1,600 square {centimeters|inches}.
#watch Watch out
Not every solution of the equation fits a problem. A length is never 0 or negative.
#check Check yourself
Put your solutions into the first equation, before you factored it.
#sum Remember
- One side must be 0.
- An equation of degree n has at most n solutions.`,
  fp: `
# Which way to factor?
You know many ways to factor. This order helps:
1. Take out the greatest common factor.
2. Two terms: look for squares and cubes.
3. Three terms: find two numbers, or write u for x².
4. Four terms: group.
5. Look at every factor once more. Can you factor it again?
#example Example 1: Choose the way
- 50x³ + 20x: take out 10x.
- x³ + 8,000: two cubes.
- x³ + 50x² − 900x − 45,000: four terms, so group.
- x⁴ − 500x² + 40,000: write u for x².
#example Example 2: The common factor first
2x⁴ + 100x³ + 1,200x² = 2x²(x² + 50x + 600) = 2x²(x + 20)(x + 30).
#example Example 3: Group, then squares
x³ + 50x² − 900x − 45,000 = (x + 50)(x² − 900). The second factor is a difference of squares: (x + 50)(x + 30)(x − 30).
#example Example 4: Group, then cubes
x⁴ + 20x³ + 1,000x + 20,000 = x³(x + 20) + 1,000(x + 20) = (x + 20)(x³ + 1,000). With the sum of cubes: (x + 20)(x + 10)(x² − 10x + 100).
#example Example 5: Three steps
3x⁵ − 900x³ − 120,000x
1. Take out 3x: 3x(x⁴ − 300x² − 40,000).
2. With u = x²: 3x(x² − 400)(x² + 100).
3. Factor the difference of squares: 3x(x + 20)(x − 20)(x² + 100).
#example Example 6: Squares and cubes at once
x⁶ − 1,000,000 is a difference of squares and of cubes. Begin with the squares: (x³ + 1,000)(x³ − 1,000). Both are patterns for cubes, so there are four factors: (x + 10)(x² − 10x + 100)(x − 10)(x² + 10x + 100).
#example Example 7: Add and take away
x⁴ + 40,000 looks as if it could not be factored. But try this:
1. Add 400x² and take it away: x⁴ + 400x² + 40,000 − 400x².
2. The first three terms are (x² + 200)².
3. (x² + 200)² − (20x)² is a difference of squares: (x² + 20x + 200)(x² − 20x + 200).
#watch Watch out
"Completely" means that no factor can be factored again. Check the last step twice.
#check Check yourself
Put x = 1 into the polynomial and into your product. Both must give the same number.
#sum Remember
- First the common factor, always.
- A sum of squares like x² + 100 stays.`,
  qi: `
# Where is it positive?
To solve an inequality like x² − 50x + 600 > 0, find the zeros first. They cut the number line into parts. In each part, the sign stays the same.
If the parabola opens up, it is below the x-axis **between** the zeros and above it **outside**.
#example Example 1: Only a square
x² < 400. The square is 400 at −20 and 20. Between them, it is less: (−20, 20). For x² > 400, the solution is (−∞, −20) or (20, ∞).
#example Example 2: See it
The graph has the zeros −1 and 3. It is below the x-axis for x in (−1, 3) and above it for x in (−∞, −1) or (3, ∞).
#example Example 3: Terms on both sides
x² + 10x ≤ 40x + 1,000
1. Bring everything to one side: x² − 30x − 1,000 ≤ 0.
2. Factor: (x + 20)(x − 50) ≤ 0.
3. Between the zeros, it is negative. The zeros belong to the solution, because the sign is ≤: [−20, 50].
#example Example 4: Special cases
x² − 40x + 400 is (x − 20)². A square is never negative.
- (x − 20)² < 0 has no solution.
- (x − 20)² ≤ 0 has only the solution 20.
- (x − 20)² > 0 is true for all numbers except 20.
- (x − 20)² ≥ 0 is true for all real numbers.
#example Example 5: A negative number in front
−x² + 50x − 600 ≥ 0. The zeros are 20 and 30. This parabola opens down, so it is positive between the zeros: [20, 30].
#example Example 6: Zeros with a root
x² − 20x + 50 < 0. The quadratic formula gives 10 ± 5√2. So the solution is (10 − 5√2, 10 + 5√2).
#example Example 7: Two inequalities at once
How many integers solve both x² − 30x − 1,000 ≤ 0 and x² > 400? Integers are …, −2, −1, 0, 1, 2, …
1. The first one has the solution [−20, 50].
2. The second one needs x < −20 or x > 20.
3. Both are true for 21, 22 and so on up to 50. Those are 30 integers.
#watch Watch out
Do not just take the root on both sides. x² > 400 also has negative solutions.
#check Check yourself
Put one number from each part into the inequality.
#sum Remember
- Zeros first, then look at the parts.
- With < or >, the ends do not belong. With ≤ or ≥, they do.`,
  rr: `
# Where to look for zeros
How do you find the first zero of a cubic? The **rational root theorem** gives you a list. If all coefficients are whole numbers, every zero that is a whole number or a fraction has this form:
- The number above the line divides the last number of f(x).
- The number below the line divides the leading coefficient.
- It can be positive or negative.
#example Example 1: Write the list
f(x) = 2x³ + 30x² + 40x − 25. Above the line: 1, 5 or 25. Below the line: 1 or 2. So the list is ±1, ±5, ±25, ±1/2, ±5/2, ±25/2. Those are 12 numbers.
#example Example 2: Test the list
f(x) = x³ − 700x + 6,000. 10 divides 6,000, and f(10) = 1,000 − 7,000 + 6,000 = 0. So 10 is a zero.
#example Example 3: Go on
Divide f(x) from Example 2 by (x − 10): x² + 10x − 600 = (x − 20)(x + 30). So the zeros are −30, 10 and 20.
#example Example 4: A fraction
f(x) = 2x³ + 39x² + 80x − 50. Test 1/2 with synthetic division: the last row is 2, 40, 100, 0. So 1/2 is a zero, and (2x − 1) is a factor.
#example Example 5: Save time
If all coefficients are positive, no positive number can be a zero. So test only the negative ones. Begin with small numbers like 1, −1, 2 and −2.
#example Example 6: All three zeros
f(x) = 2x³ − 25x² − 200x + 2,500. f(10) = 0. Divide by (x − 10): 2x² − 5x − 250. That is (2x − 25)(x + 10). The zeros are −10, 10 and 25/2.
#example Example 7: Not on the list
What is the greatest zero of f(x) = x³ − 50x² + 750x − 3,500?
1. Test the list: f(10) = 0.
2. Divide by (x − 10): x² − 40x + 350.
3. The quadratic formula gives 20 ± 5√2. These zeros have a root, so they are not on the list.
4. The greatest zero is 20 + 5√2.
#watch Watch out
The list shows only what is possible. Most numbers on it are no zeros. You must test them.
#check Check yourself
Is the number above the line from the last number, and the number below it from the first one?
#sum Remember
- Last number above, first number below.
- After one zero, divide. Then solve the quadratic.`,
  fta: `
# How many zeros?
The **Fundamental Theorem of Algebra** says: a polynomial of degree n has exactly n zeros, if you count
- the real zeros and the zeros that are not real, and
- each zero with its multiplicity.
If all coefficients are real, the zeros that are not real come in pairs, like 30 + 20i and 30 − 20i.
#example Example 1: Look at the degree
f(x) = 50x³ − 30x²⁰ + 40 has the degree 20. So it has exactly 20 zeros.
#example Example 2: Count with multiplicity
f(x) = (x − 30)⁴(x² + 50). The zero 30 counts four times. x² + 50 gives two zeros with i. Together, that makes 6, the degree of f.
#example Example 3: See it
This function has the degree 3. Its graph crosses the x-axis only once, so there is one real zero. The other two zeros are not real.
#example Example 4: Pairs
A function with real coefficients has the degree 21. The zeros that are not real come in pairs, so their number is even. 21 is odd. So the number of real zeros is odd: 1, 3, 5 and so on up to 21. There is always at least one.
#example Example 5: Look at the factors
f(x) = (x³ − 1,000)(x² + 50). x³ − 1,000 has the real zero 10 and two zeros that are not real. x² + 50 has two more. So 4 zeros are not real.
#example Example 6: Find them all
10 is a zero of f(x) = x³ − 30x² + 400x − 2,000. Divide by (x − 10): x² − 20x + 200. Its discriminant is 400 − 800 = −400. So the other zeros are 10 ± 10i.
#example Example 7: A high degree
How many zeros of f(x) = x¹⁰ + 50x⁶ − 600x² are not real?
1. Take out x²: the zero 0 counts twice, and it is real.
2. With u = x⁴: u² + 50u − 600 = (u + 60)(u − 10).
3. x⁴ = 10 has four solutions. Two of them are real.
4. x⁴ = −60 has four solutions, and none of them is real.
So 6 zeros are not real.
#watch Watch out
The graph shows only the real zeros. If it touches the x-axis, that zero counts at least twice.
#check Check yourself
Add the real zeros and the others. Do you get the degree?
#sum Remember
- Degree n: exactly n zeros.
- Real coefficients: the zeros that are not real come in pairs.`,
  cjr: `
# Zeros that come in pairs
Two numbers that differ only in one sign are **conjugates**: 20 + √30 and 20 − √30, or 30 + 40i and 30 − 40i.
- If all coefficients are **rational**, that is whole numbers or fractions, zeros with a square root come in pairs.
- If all coefficients are real, zeros with i come in pairs.
#example Example 1: With a square root
A polynomial function with rational coefficients has the zero 20 + √30. Then 20 − √30 is a zero, too.
#example Example 2: With i
A polynomial function with real coefficients has the zero 30 − 40i. Then 30 + 40i is a zero, too. The real part 30 keeps its sign.
#example Example 3: The least degree
The zeros are 50, 20 + √3 and 10i. The number 50 has no partner. The other two have one each. So there are at least 5 zeros, and the least degree is 5.
#example Example 4: The factor of a pair
20 ± √30 has the sum 40 and the product 400 − 30 = 370. So the pair gives the factor x² − 40x + 370. In front of x stands the opposite of the sum.
#example Example 5: Find f(0)
f has the degree 3, real coefficients and the leading coefficient 3. Two zeros are 10 and 20 + 10i.
1. The third zero is 20 − 10i. The pair has the sum 40 and the product 400 + 100 = 500.
2. f(x) = 3(x − 10)(x² − 40x + 500).
3. f(0) = 3 × (−10) × 500 = −15,000.
#example Example 6: The third zero
f(x) = x³ − 50x² + 770x − 3,700 has the zero 20 + √30. The pair gives the factor x² − 40x + 370. Divide by it: x − 10 is left. So 10 is the third zero.
#example Example 7: A root and an i
f has rational coefficients, the degree 4 and the leading coefficient 2. Two zeros are 20 + √30 and 10 + 30i. What is the number without x?
1. The pair with the root has the product 370.
2. The pair with i has the product 100 + 900 = 1,000.
3. f(0) = 2 × 370 × 1,000 = 740,000.
#watch Watch out
The product of 20 ± √30 has a minus sign: 400 − 30. The product of 20 ± 10i has a plus sign: 400 + 100.
#check Check yourself
Does each zero with a root or with i have its partner?
#sum Remember
- Only the sign of the root or of the part with i changes.
- A pair gives a factor with x².`,
  wz: `
# From zeros to the rule
Each zero c gives a factor (x − c). So you can build the rule:
1. Write all factors. A zero with the multiplicity 2 gives its factor twice.
2. Write a number a in front. A given point or the leading coefficient tells you a.
3. Multiply out, if you need the **standard form**, with the highest power first.
#example Example 1: Three zeros
The zeros are 10, 20 and −30, and f(x) begins with x³. So f(x) = (x − 10)(x − 20)(x + 30) = x³ − 700x + 6,000.
#example Example 2: With multiplicity
The leading coefficient is 50. The zero 20 has the multiplicity 3, and the zero −30 has the multiplicity 1. So f(x) = 50(x − 20)³(x + 30).
#example Example 3: With a point
The zeros are 10, 20 and −30, and f(0) = 12,000. At x = 0, the factors give (−10) × (−20) × 30 = 6,000. So 6,000a = 12,000, and a = 2.
#example Example 4: Zeros with a root
The zeros are 20 and ±√50. The pair gives x² − 50. So f(x) = (x − 20)(x² − 50) = x³ − 20x² − 50x + 1,000. In the same way, ±20i gives x² + 400.
#example Example 5: Another value
The zeros are 10, 20 and 30, and f(0) = −3,000. What is f(40)?
1. At x = 0, the factors give −6,000. So a = 1/2.
2. At x = 40, they give 30 × 20 × 10 = 6,000.
3. f(40) is half of that: 3,000.
#example Example 6: A fraction
For the zero 3/20, use the factor (20x − 3). It is 0 at x = 3/20, and there is no fraction in the rule. With the zero 10, you get (20x − 3)(x − 10) = 20x² − 203x + 30.
#example Example 7: A zero with i
f has the degree 3 and real coefficients. Two zeros are 10 and 20 + 10i, and f(0) = −10,000. What is f(20)?
1. 20 − 10i is a zero, too. The pair gives x² − 40x + 500.
2. f(x) = a(x − 10)(x² − 40x + 500). At x = 0: −5,000a = −10,000, so a = 2.
3. f(20) = 2 × 10 × 100 = 2,000.
#watch Watch out
The zero −30 gives (x + 30), not (x − 30).
#check Check yourself
Put each zero into your rule. Is the value 0?
#sum Remember
- Zero c: factor (x − c).
- Do not forget the number in front.`,
  cct: `
# One zero gives you two
The **complex conjugate theorem** says: if f has real coefficients and a + bi is a zero, then a − bi is a zero, too. So one zero with i helps you twice:
1. Write down its conjugate.
2. The pair gives the factor x² − 2ax + a² + b². Its coefficients are real.
3. Divide f(x) by this factor.
#example Example 1: The partner
f has real coefficients and the zero −50 + 30i. Then −50 − 30i is a zero, too. Only the part with i changes its sign.
#example Example 2: The factor
The zero is 20 + 30i. The pair has the sum 40 and the product 400 + 900 = 1,300. So the factor is x² − 40x + 1,300.
#example Example 3: The real zero of a cubic
f(x) = x³ − 50x² + 1,700x − 13,000 has the zero 20 + 30i. Divide by x² − 40x + 1,300: x − 10 is left. So the real zero is 10.
#example Example 4: Only a part with i
f(x) = x³ − 30x² + 400x − 12,000 has the zero 20i. Then −20i is a zero, too, and the pair gives x² + 400. Divide by it: x − 30 is left. The third zero is 30.
#example Example 5: A quartic
f(x) = x⁴ − 90x³ + 3,100x² − 59,000x + 600,000 has the zero 10 + 20i.
1. 10 − 20i is a zero, too. The factor is x² − 20x + 500.
2. Divide by it: x² − 70x + 1,200 is left.
3. That is (x − 30)(x − 40). The other zeros are 30 and 40.
#example Example 6: Use the quadratic formula
f(x) = x⁴ − 20x³ + 950x² − 18,000x + 45,000 has the zero 30i. The pair gives x² + 900. Divide by it: x² − 20x + 50 is left. Its zeros are 10 ± 5√2.
#example Example 7: Two missing coefficients
10 + 20i is a zero of f(x) = x³ + ax² + bx − 15,000, and a and b are real. What is the real zero?
1. The pair gives the factor x² − 20x + 500.
2. The last factor is (x − c). The last numbers give −c × 500 = −15,000.
3. So c = 30. You do not need a and b.
#watch Watch out
The theorem needs real coefficients. Without them, the conjugate need not be a zero.
#check Check yourself
Does the last number of your factor have a plus sign? a² + b² is always positive.
#sum Remember
- a + bi and a − bi come together.
- Divide by the factor of the pair.`,
  eo: `
# Put −x in
What happens to f(x) when you put −x in for x?
- If f(−x) = f(x), the function is **even**. Its graph has a mirror: the y-axis.
- If f(−x) = −f(x), the function is **odd**. Turn its graph half a turn around (0, 0), and it fits on itself.
- Many functions are neither even nor odd.
For a polynomial, look at the exponents. A number without x belongs to the even exponents, because it is a number times x⁰.
#example Example 1: Look at the exponents
20x⁴ − 30x² + 50 has only even exponents, so it is even. 20x³ − 30x has only odd exponents, so it is odd.
#example Example 2: Neither
20x³ + 50 has an odd exponent and a number without x. So it is neither even nor odd.
#example Example 3: See it
The graph of f is the same left and right of the y-axis. So f is even. The graph of g fits on itself after half a turn around (0, 0). So g is odd.
#example Example 4: Use the symmetry
f(20) = 50.
- If f is even, f(−20) = 50, too.
- If f is odd, f(−20) = −50.
An odd polynomial function always goes through (0, 0).
#example Example 5: Products and sums
Count how often the sign changes when you put −x in. f is even, and g is odd.
- f(x)g(x): the sign changes once. The product is odd.
- g(x)g(x): it changes twice, so it stays. The product is even.
- f(x) + g(x): only one part changes its sign. In general, this is neither.
#example Example 6: Find k
f(x) = x(x + 20)(x − k) is odd. Without the first x, the product (x + 20)(x − k) must be even, so it has no term with x. Its zeros are −20 and k, and they must be opposite. So k = 20.
#example Example 7: An even part and an odd part
f is even, g is odd, and h(x) = f(x) + g(x). You know that h(20) = 90 and h(−20) = 30. What is f(20)?
1. h(20) = f(20) + g(20) = 90.
2. h(−20) = f(20) − g(20) = 30.
3. Add both: 2f(20) = 120, so f(20) = 60.
Subtract them, and you get g(20) = 30.
#watch Watch out
An even function is not a function with even numbers in front. Only the exponents count.
#check Check yourself
Put x = 1 and x = −1 in. Are the values equal or opposite?
#sum Remember
- Even: f(−x) = f(x). Odd: f(−x) = −f(x).
- A number without x counts as an even exponent.`,
}, {
  pv: { "Example 4: See it": graph([(x) => (x * (x * x - 4)) / 2], { pts: [] }) },
  dr: { "Example 2: See it": graph([(x) => (x * x - 4) ** 2 / 4 - 3], { pts: [[-2, -3], [0, 1], [2, -3]] }) },
  ptr: { "Example 1: See it": pasT(5) },
  pb: { "Example 2: Use the row": pasT(4) },
  ldv: { "Example 1: See it": longT([2, 50, 200], [1, 20], 2) },
  sdv: { "Example 1: See it": synT([2, -50, 230, -550], 20) },
  evs: { "Example 1: See it": synT([1, -20, 30, 50], 20) },
  mg: { "Example 2: See it": graph([(x) => ((x + 2) ** 2 * (x - 1)) / 2], { pts: [[-2, 0], [1, 0], [0, -2]] }) },
  gvr: { "Example 1: See it": synT([1, -60, 1100, -6000], 10) },
  zf: { "Example 2: See it": graph([(x) => ((x + 1) ** 2 * (x - 2)) / 2], { pts: [[-1, 0], [2, 0], [0, -1]] }) },
  qi: { "Example 2: See it": graph([(x) => (x - 1) ** 2 - 4], { pts: [[-1, 0], [3, 0]] }) },
  fta: { "Example 3: See it": graph([(x) => ((x + 2) * ((x - 1) ** 2 + 3)) / 4], { pts: [[-2, 0]] }) },
  eo: { "Example 3: See it": graph([(x) => x * x - 3, (x) => (x * (4 - x * x)) / 2], { n: ["f", "g"] }) },
});
