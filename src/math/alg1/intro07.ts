// Algebra 1 Topic 7: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { model, rect, tiles2 } from "./pics";

export const INTRO7 = intros({
  pvo: `
# Terms, degree and standard form
A **polynomial** is a sum of terms. In each term, the exponents of the letters are 0, 1, 2, 3 and so on.
- The **degree** of a term is the sum of the exponents of its letters.
- The **degree** of the polynomial is the highest degree of its terms.
- **Standard form**: the highest exponent comes first.
Names by degree: 1 linear, 2 quadratic, 3 cubic. Names by number of terms: monomial (1), binomial (2), trinomial (3).
#example Example 1: Degree and name
40x³ − 50x has the degree 3 and two terms. It is a cubic binomial.
#example Example 2: Standard form
20 − 70x² + 30x becomes −70x² + 30x + 20. Each sign moves together with the term behind it.
#example Example 3: Is it a polynomial?
60x² + 11 is one. 60/x + 11 and √x + 11 are not, because the letter stands under a line or under a root. 6^(x) is not one either.
#example Example 4: The numbers can be anything
0.25x² − √7 is a polynomial. Only the **letters** must have exponents 0, 1, 2 and so on.
#example Example 5: Combine first
25x⁴ + 30x − 25x⁴ + 1. The terms with x⁴ add up to 0. What is left is 30x + 1, a linear binomial.
#example Example 6: Two letters
In 30a⁴b⁷, the degree is 4 + 7 = 11. In 30a⁴b⁷ − 90a¹⁰, the degrees are 11 and 10. So the polynomial has the degree 11.
#example Example 7: The letter is in two exponents
For which k does 20a^(k)b⁹ + 30a²b^(k + 11) have the degree 30?
1. The first term has the degree k + 9.
2. The second one has the degree 2 + k + 11 = k + 13.
3. k + 13 is greater, whatever k is. So k + 13 = 30.
4. k = 17. Check: the degrees are 26 and 30.
#watch Watch out
The first term is not always the one with the highest exponent.
#check Check yourself
Write the degree of each term below it. Take the greatest number.
#sum Remember
- Degree: highest sum of exponents in one term.
- Name: degree and number of terms.`,
  asp: `
# Combine like terms
**Like terms** have the same letters with the same exponents. Only such terms can be added: 30x² + 41x² = 71x². But 30x² + 41x stays as it is.
- To add polynomials, combine the like terms.
- To subtract, change **every** sign in the second parentheses, and then combine.
#example Example 1: Add
(30x² + 20x − 15) + (11x² − 50x + 40) = 41x² − 30x + 25.
#example Example 2: Subtract
(30x² + 20x − 15) − (11x² − 50x + 40) = 30x² + 20x − 15 − 11x² + 50x − 40 = 19x² + 70x − 55.
#example Example 3: A term is missing
(20x³ + 70) − (30x² − 15x + 25). Nothing is like 30x². So the result is 20x³ − 30x² + 15x + 45.
#example Example 4: Two letters
(25a² + 31ab) + (16ab − 12b²) = 25a² + 47ab − 12b². ab and ba are the same.
#example Example 5: What was subtracted?
From 50x² + 30x you subtract a polynomial and get 20x² + 41x. It was (50x² + 30x) − (20x² + 41x) = 30x² − 11x.
#example Example 6: Money
A café takes in 40x² + 95x dollars and pays 15x² + 30x + 800. Left are 25x² + 65x − 800 dollars. The 800 is taken away, too.
#example Example 7: The sum and the difference are known
The sum of two polynomials is 50x² − 14x + 30. The first one minus the second one is 20x² + 40x − 72. Which polynomial is the first one?
1. Add the two: (first + second) + (first − second) is two times the first one.
2. 50x² + 20x² = 70x², −14x + 40x = 26x and 30 − 72 = −42.
3. Divide every term by 2: the first one is 35x² + 13x − 21.
4. The second one is the sum minus the first one: 15x² − 27x + 51.
#watch Watch out
A minus sign in front of parentheses belongs to **all** terms in them.
#check Check yourself
Put in x = 1. The sum of the numbers must fit, too.
#sum Remember
- Same letters, same exponents: combine.
- Subtract: turn every sign around.`,
  ast: `
# Tiles for x², x and 1
**Algebra tiles** show a polynomial:
- A large square is x².
- A long tile is x.
- A small square is 1.
Red tiles are negative. A tile and a red tile of the same size make 0. They are a **zero pair**, and you can remove them.
#example Example 1: Read the tiles
This row has 2 large squares, 3 red long tiles and 4 small squares. It shows 2x² − 3x + 4.
#example Example 2: Zero pairs
6 long tiles and 2 red long tiles: remove 2 zero pairs, and 4 long tiles are left. So 6x − 2x = 4x.
#example Example 3: Add
Put both rows together, and remove the zero pairs. Here 2x² + x − 3 and −x² + 2x + 1 give x² + 3x − 2.
#example Example 4: Subtract
To subtract a row, turn every tile of it over. Each tile becomes red, and each red tile becomes positive. Then add.
#example Example 5: How many zero pairs?
5 small squares and 3 red small squares have 3 zero pairs. The smaller number counts.
#example Example 6: What was added?
One row shows 3x² − 10, and the sum is 5x² + 20. The sum minus the row is 2x² + 30.
#example Example 7: Two times one row
The first row shows 11x² − 20x + 3, and the second one 15x² + 10x − 30. Take the first row two times, and subtract the second one.
1. Two times the first row: 22x² − 40x + 6.
2. Turn the second row over: −15x² − 10x + 30.
3. Put them together: 22 − 15 = 7, −40 − 10 = −50 and 6 + 30 = 36.
4. The result is 7x² − 50x + 36.
#watch Watch out
Only tiles of the **same size** make a zero pair.
#check Check yourself
Count each size on its own: large, long, small.
#sum Remember
- Add: put together. Subtract: turn over, then put together.`,
  per: `
# Once around
The **perimeter** is the sum of all sides. If the sides are polynomials, add them and combine like terms.
For a rectangle, it is 2 × (length + width).
#example Example 1: A rectangle
Length 30x + 7, width 10x − 2. One length and one width are 40x + 5. The perimeter is 2(40x + 5) = 80x + 10.
#example Example 2: A triangle
The sides are 20x, 30x + 11 and 15x − 4. The perimeter is 65x + 7.
#example Example 3: A side is missing
The perimeter of a triangle is 90x + 50. Two sides are 20x + 10 and 30x + 15. Together they are 50x + 25. So the third side is 40x + 25.
#example Example 4: A fence with a gate
A field is {(50x + 20) by (30x + 10) meters|(60x + 30) by (40x + 20) feet}. The way around is {160x + 60|200x + 100}. A gate of {4 meters|12 feet} needs no fence: {160x + 56 meters|200x + 88 feet}.
#example Example 5: A corner is missing
If a corner is cut out of a rectangle, and all angles are right angles, the perimeter stays the same. The two new sides are as long as the missing parts.
#example Example 6: Find x
A {pool|yard} is {(20x + 1) by (10x + 4) meters|(30x + 2) by (10x + 3) feet}, and its perimeter is {190 meters|250 feet}. {60x + 10 = 190, so x = 3|80x + 10 = 250, so x = 3}.
#example Example 7: Two shapes with the same perimeter
A rectangle is {(31x + 12) meters|(27x + 40) feet} long and {(19x − 42) meters|(13x − 10) feet} wide. A square has the same perimeter. How long is its side?
1. Length plus width: {50x − 30|40x + 30}.
2. The perimeter: {100x − 60|80x + 60}.
3. A square has four equal sides. Divide every term by 4: {25x − 15 meters|20x + 15 feet}.
4. That is half of length plus width.
#watch Watch out
Adding x and x gives 2x, not x². Only a product gives x².
#check Check yourself
Put in x = 10, and calculate both perimeters with numbers.
#sum Remember
- Add all sides, also the ones without a label.`,
  mam: `
# Every part is side times side
An **area model** shows a product. The two factors are the sides of a rectangle. Write one term above each column and one on the left of each row. Each part is the product of its two sides. The whole area is the sum of all parts.
#example Example 1: One row
20x × (30x + 7): the parts are 600x² and 140x. So the product is 600x² + 140x.
#example Example 2: Two rows
This model shows (10x + 7)(x + 20). The parts are 10x², 7x, 200x and 140. Together: 10x² + 207x + 140.
#example Example 3: Negative terms
In (x − 30)(x + 50), write −30 on a side. The parts are x², 50x, −30x and −1,500. Together: x² + 20x − 1,500.
#example Example 4: Six parts
(x + 20)(x² + 10x + 30): x³, 10x², 30x in the first row, and 20x², 200x, 600 in the second one. Together: x³ + 30x² + 230x + 600.
#example Example 5: A side is missing
A part is 150x², and one side is 10x. Divide: the other side is 15x.
#example Example 6: Find both factors
The parts are 20x² and 50x in the first row, and 60x and 150 in the second one. The first row has 10x in common: 10x(2x + 5). The second one has 30: 30(2x + 5). So the product is (10x + 30)(2x + 5).
#example Example 7: One part is missing
A model has 30x² and 90x in the first row, and 55x and k in the second one. What is k?
1. In the first row, the second part is 90x. Divide it by the first part: 90 ÷ 30 = 3.
2. In each row, the same two lengths stand above. So this quotient is the same in the second row.
3. k ÷ 55 = 3, so k = 165.
4. Check: (30x + 55)(x + 3) has the parts 30x², 90x, 55x and 165.
#watch Watch out
Multiply the letters, too: x times x is x², and x times a number keeps one x.
#check Check yourself
Put in x = 1, and compare: 17 × 21 = 357 and 10 + 207 + 140 = 357.
#sum Remember
- One part for each pair of terms. Add all parts.`,
  mpo: `
# Each term times each term
To multiply two polynomials, multiply **each** term of the first one by **each** term of the second one. Then combine like terms.
- Multiply the numbers in front.
- Add the exponents of equal letters.
#example Example 1: A monomial in front
20x²(30x³ − 7x) = 600x⁵ − 140x³.
#example Example 2: Two letters
10a²b × (15ab³ + 2a) = 150a³b⁴ + 20a³b.
#example Example 3: Binomial times trinomial
(x + 20)(x² + 30x − 5). The products: x³, 30x², −5x, 20x², 600x, −100. Together: x³ + 50x² + 595x − 100.
#example Example 4: Only one coefficient
Which coefficient has x² in (30x − 20)(x² + 11x + 1)? Two products give x²: 30x × 11x = 330x² and −20 × x² = −20x². Together: 310.
#example Example 5: Three factors
(x + 10)(x − 10)(x + 20). First (x + 10)(x − 10) = x² − 100. Then times (x + 20): x³ + 20x² − 100x − 2,000.
#example Example 6: Subtract a product
30x(x + 1) − (x + 10)(x + 20) = 30x² + 30x − (x² + 30x + 200) = 29x² − 200. The minus sign belongs to the whole product.
#example Example 7: One coefficient leads to another one
In (x² + kx + 20)(11x + 10), the coefficient of x is 370. What is the coefficient of x²?
1. The terms with x are kx × 10 and 20 × 11x. So 10k + 220 = 370.
2. Then 10k = 150 and k = 15.
3. The terms with x² are x² × 10 and 15x × 11x = 165x².
4. The coefficient of x² is 10 + 165 = 175.
#watch Watch out
The number of products is the number of terms times the number of terms: 2 × 3 = 6.
#check Check yourself
Put in x = 1 on both sides.
#sum Remember
- Each with each, then combine.`,
  mbt: `
# A rectangle of tiles
Put the tiles of one factor on top and the tiles of the other one on the left. Then fill the rectangle:
- x meets x: a large square, x².
- x meets 1: a long tile, x.
- 1 meets 1: a small square.
Two positive tiles, or two red ones, meet at a positive tile. A positive and a red one meet at a red tile.
#example Example 1: Read the sides
This rectangle has the sides x + 2 on top and x + 3 on the left.
#example Example 2: Count inside
In Example 1, there are 1 large square, 2 + 3 = 5 long tiles and 2 × 3 = 6 small squares: x² + 5x + 6.
#example Example 3: More x-tiles
(3x + 1)(x + 2): 3 large squares. Long tiles: 3 × 2 = 6 and 1 more, so 7. Small ones: 2. Together: 3x² + 7x + 2.
#example Example 4: Red tiles
(x − 2)(x + 4): the long tiles are 4 positive and 2 red ones. The small squares are 8 red ones. So x² + 2x − 8.
#example Example 5: Two red sides
(x − 3)(x − 5): all long tiles are red: −8x. The small squares are positive again: 15. So x² − 8x + 15.
#example Example 6: An empty rectangle
On top is 2x + 5, on the left x + 1. How many long tiles belong inside? 2 × 1 + 5 × 1 = 7.
#example Example 7: How many tiles?
You build a rectangle for (11x − 2)(x + 10). How many long tiles do you need inside, in both colors together?
1. The 11 x-tiles meet the 10 small ones: 110 long tiles.
2. The 2 red small ones meet 1 x-tile: 2 red long tiles.
3. Together: 112 long tiles. The rectangle needs all of them.
4. Only after removing the zero pairs, 108x is left in the polynomial.
#watch Watch out
The tiles at the sides do not belong to the area.
#check Check yourself
The number of all tiles inside is (tiles on top) × (tiles on the left).
#sum Remember
- Sides outside, product inside.`,
  mbi: `
# Four products
(a + b)(c + d) has four products:
1. First × first
2. Outer × outer
3. Inner × inner
4. Last × last
Often the two middle ones are like terms. Then add them.
#example Example 1: Plus and plus
(x + 20)(x + 30) = x² + 30x + 20x + 600 = x² + 50x + 600.
#example Example 2: Plus and minus
(x + 20)(x − 30) = x² − 30x + 20x − 600 = x² − 10x − 600.
#example Example 3: Minus and minus
(x − 20)(x − 30) = x² − 50x + 600. The last term is positive again.
#example Example 4: Numbers in front
(10x + 3)(20x − 1) = 200x² − 10x + 60x − 3 = 200x² + 50x − 3.
#example Example 5: Two letters
(10x + y)(x − 20y) = 10x² − 200xy + xy − 20y² = 10x² − 199xy − 20y².
#example Example 6: Solve an equation
(x + 10)(x + 20) = x² + 260. The left side is x² + 30x + 200. So 30x + 200 = 260, and x = 2.
#example Example 7: Two missing numbers
For every x, (11x + k)(x + 12) = 11x² + mx − 120. What is m?
1. The last terms: k × 12 = −120, so k = −10.
2. The outer terms: 11x × 12 = 132x.
3. The inner terms: −10 × x = −10x.
4. So m = 132 − 10 = 122.
#watch Watch out
(x + 20)(x + 30) is not x² + 600. The two middle products are missing there.
#check Check yourself
Put in x = 1: 21 × 31 = 651, and 1 + 50 + 600 = 651.
#sum Remember
- First, outer, inner, last. Then combine.`,
  msp: `
# Squares and differences
Three products come back again and again:
- (a + b)² = a² + 2ab + b²
- (a − b)² = a² − 2ab + b²
- (a + b)(a − b) = a² − b²
#example Example 1: The square of a sum
(x + 20)² = x² + 40x + 400. The middle term is **twice** the product: 2 × 20x.
#example Example 2: The square of a difference
(10x − 1)² = 100x² − 20x + 1. Only the middle term is negative.
#example Example 3: Sum times difference
(20x + 1)(20x − 1) = 400x² − 1. The two middle products cancel.
#example Example 4: Two letters
(x² + 20y)² = x⁴ + 40x²y + 400y².
#example Example 5: Fast with numbers
201² = (200 + 1)² = 40,000 + 400 + 1 = 40,401. And 201 × 199 = 200² − 1 = 39,999.
#example Example 6: Find the missing number
(x + k)² = x² + 50x + 625. The middle term is 2kx, so 2k = 50 and k = 25. Check: 25² = 625.
#example Example 7: Two letters, two facts
x² − y² = 640 and x + y = 32. What is x?
1. x² − y² = (x + y)(x − y).
2. So 32 × (x − y) = 640, and x − y = 20.
3. Add the two equations: 2x = 32 + 20 = 52.
4. x = 26, and y = 6. Check: 676 − 36 = 640.
#watch Watch out
(x + 20)² is not x² + 400. Do not forget the middle term.
#check Check yourself
Write the square as a product of two parentheses, and multiply.
#sum Remember
- Square, twice the product, square.
- Sum times difference: square minus square.`,
  mar: `
# Multiply the sides
The area of a rectangle is length × width. If the sides are binomials, the area is a polynomial.
- Something is cut out: subtract its area.
- A border goes all around: **both** ends of each side get longer.
#example Example 1: A rectangle
{(20x + 3) by (x + 10) meters|(30x + 2) by (x + 20) feet}: the area is {20x² + 203x + 30 square meters|30x² + 602x + 40 square feet}.
#example Example 2: A square
A square with the side x + {25|35} has the area x² + {50x + 625|70x + 1,225}.
#example Example 3: A hole
A wall is {(x + 20) by (x + 5) meters|(x + 30) by (x + 10) feet}. A window of {2 by 3 meters|4 by 5 feet} is cut out. Left: {x² + 25x + 100 − 6 = x² + 25x + 94|x² + 40x + 300 − 20 = x² + 40x + 280}.
#example Example 4: A border
A picture of {30 by 40 cm|20 by 30 in.} has a frame that is x {cm|in.} wide. With the frame, it is {(30 + 2x) by (40 + 2x)|(20 + 2x) by (30 + 2x)}. The area of both together is {4x² + 140x + 1,200|4x² + 100x + 600}.
#example Example 5: Only the frame
Take the picture away: the frame has {4x² + 140x square centimeters|4x² + 100x square inches}.
#example Example 6: A corner is missing
A floor of (10x + 7)(x + 20) has a missing corner of 5 by 6. Its area is 10x² + 207x + 140 − 30 = 10x² + 207x + 110.
#example Example 7: A square gets a new shape
One side of a square field gets {30 meters longer, and the other one 20 meters|60 feet longer, and the other one 40 feet} shorter. The area stays the same. How long was a side?
1. The old area is x². The new one is {(x + 30)(x − 20)|(x + 60)(x − 40)}.
2. Multiply: {x² + 10x − 600|x² + 20x − 2,400}.
3. Both are equal, so x² cancels: {10x − 600 = 0|20x − 2,400 = 0}.
4. x = {60 meters. Check: 90 × 40 = 3,600 = 60²|120 feet. Check: 180 × 80 = 14,400 = 120²}.
#watch Watch out
A frame makes each side longer by **2x**, not by x.
#check Check yourself
Put a number in for x, and calculate the area with numbers.
#sum Remember
- Area: length × width, then add or subtract parts.`,
  gcm: `
# Largest number, lowest exponents
The **greatest common factor** (GCF) of monomials has two parts:
1. The greatest number that divides all numbers in front.
2. Each letter that is in **every** term, with its **lowest** exponent.
#example Example 1: Two monomials
30x⁴ and 45x²: the number is 15, and the lowest exponent is 2. The GCF is 15x².
#example Example 2: Two letters
60a³b and 84ab⁵: the number is 12. The lowest exponents are 1 and 1. The GCF is 12ab.
#example Example 3: A letter is missing
50x²y and 75x³: y is not in the second one. So the GCF is 25x².
#example Example 4: Three monomials
40n³, 60n² and 100n⁵: the number is 20, and the GCF is 20n².
#example Example 5: No common letter
22a² and 33b: only the numbers have a common factor. The GCF is 11.
#example Example 6: A common side
Two rectangles have the areas 90x³ and 105x². Their common side is the GCF, 15x². The other sides are 6x and 7.
#example Example 7: Find the missing number
The GCF of 240x² and kx⁵ is 20x². k is a whole number from 110 to 150. What is k?
1. 20 must divide k. So k is 120 or 140.
2. 240 and 120: the greatest common factor is 120. That is too large.
3. 240 = 20 × 12 and 140 = 20 × 7. 12 and 7 have nothing in common, so the greatest common factor is 20.
4. So k = 140. The lowest exponent, 2, fits, too.
#watch Watch out
Do not take the highest exponent. x⁴ does not divide x².
#check Check yourself
Divide each monomial by your GCF. The results must have nothing in common.
#sum Remember
- Numbers: greatest common factor. Letters: lowest exponent.`,
  fom: `
# The GCF goes in front
To **factor out** the GCF:
1. Find the GCF of all terms.
2. Write it in front of parentheses.
3. Divide **every** term by it, and write the results in the parentheses.
#example Example 1: Two terms
30x³ + 45x² = 15x²(2x + 3).
#example Example 2: Three terms
60x⁴ − 100x³ + 20x² = 20x²(3x² − 5x + 1). The last term divided by itself is 1, not 0.
#example Example 3: Two letters
26a²b − 39ab³ = 13ab(2a − 3b²).
#example Example 4: A minus sign in front
−22x² + 33x = −11x(2x − 3). Every sign in the parentheses turns around.
#example Example 5: Find a side
A rectangle has the area 50x³ + 110x² and the width 10x. Its length is 5x² + 11x.
#example Example 6: Is it finished?
24x² + 36x = 6x(4x + 6). The parentheses still have the factor 2. So 6x is not the greatest one. Finished: 12x(2x + 3).
#example Example 7: Find k and m
For every x, 132x⁴ − 77x³ + kx² = 11x²(mx² − 7x + 13). What is k + m?
1. The first terms: 11 × m = 132, so m = 12.
2. The last terms: k = 11 × 13 = 143.
3. The middle terms fit: 11 × (−7) = −77.
4. k + m = 143 + 12 = 155.
#watch Watch out
Do not lose a term. Three terms outside give three terms in the parentheses.
#check Check yourself
Multiply back. You must get the first polynomial again.
#sum Remember
- GCF × (what is left of each term).`,
  fq1: `
# Product and sum
(x + p)(x + q) = x² + (p + q)x + pq. So to factor x² + bx + c, find two numbers with
- the **product** c and
- the **sum** b.
#example Example 1: Both positive
x² + 50x + 600: 20 × 30 = 600 and 20 + 30 = 50. So it is (x + 20)(x + 30).
#example Example 2: Both negative
x² − 50x + 600: −20 and −30. Their product is positive, and their sum is −50. So it is (x − 20)(x − 30).
#example Example 3: Different signs
x² + 10x − 600: 30 and −20. The product is negative, so the signs are different. The larger one is positive, because the sum is positive. So it is (x + 30)(x − 20).
#example Example 4: Make a list
x² − 21x − 100: pairs with the product −100 are 1 and −100, 2 and −50, 4 and −25, 5 and −20. The sum −21 belongs to 4 and −25. So (x + 4)(x − 25).
#example Example 5: Two letters
x² + 21xy + 20y² = (x + 20y)(x + y). The numbers are 20 and 1.
#example Example 6: It does not always work
x² + 10x + 20: the pairs of 20 have the sums 21, 12 and 9. None of them is 10. So it cannot be factored with whole numbers.
#example Example 7: One factor is known
(x − 25) is a factor of x² + kx − 400. What is k?
1. The other factor is (x + q).
2. The product of the two numbers is −400: −25 × q = −400. So q = 16.
3. k is their sum: −25 + 16 = −9.
4. Check: (x − 25)(x + 16) = x² − 9x − 400.
#watch Watch out
Look at the sign of the last term first. Plus: equal signs. Minus: different signs.
#check Check yourself
Multiply back, and compare the middle term.
#sum Remember
- Product = last number, sum = middle number.`,
  fqa: `
# Split the middle term
For ax² + bx + c with a number in front of x²:
1. Find two numbers with the product a × c and the sum b.
2. Split the middle term with them.
3. Factor the first two terms and the last two terms. The same parentheses stay.
#example Example 1: Step by step
10x² + 37x + 7. Product 70, sum 37: 2 and 35. So 10x² + 2x + 35x + 7 = 2x(5x + 1) + 7(5x + 1) = (2x + 7)(5x + 1).
#example Example 2: Different signs
10x² + 9x − 7. Product −70, sum 9: 14 and −5. So 10x² + 14x − 5x − 7 = 2x(5x + 7) − 1(5x + 7) = (2x − 1)(5x + 7).
#example Example 3: Both negative
15x² − 34x + 15. Product 225, sum −34: −9 and −25. So 3x(5x − 3) − 5(5x − 3) = (3x − 5)(5x − 3).
#example Example 4: Take a factor out first
20x² + 74x + 14 = 2(10x² + 37x + 7) = 2(2x + 7)(5x + 1). Smaller numbers are easier.
#example Example 5: A minus sign in front
−10x² − 37x − 7 = −(10x² + 37x + 7) = −(2x + 7)(5x + 1).
#example Example 6: Two letters
10x² + 37xy + 7y² = (2x + 7y)(5x + y).
#example Example 7: One factor is known
(10x − 7) is a factor of 70x² + kx − 77. What is k?
1. The other factor starts with 70x² ÷ 10x = 7x.
2. It ends with −77 ÷ (−7) = 11. So it is (7x + 11).
3. The middle products: 10x × 11 = 110x and −7 × 7x = −49x.
4. k = 110 − 49 = 61.
#watch Watch out
The first and the last term can fit, and the middle one can still be wrong. Always test the middle term.
#check Check yourself
Multiply back with the four products.
#sum Remember
- Product a × c, sum b. Then split and group.`,
  fgr: `
# Two groups, one common factor
With four terms, try **grouping**:
1. Make two groups of two terms.
2. Factor the GCF out of each group.
3. If both parentheses are equal, take them out as a common factor.
#example Example 1: Parentheses in common
x(x + 20) + 30(x + 20) = (x + 30)(x + 20). Both parts have the factor x + 20.
#example Example 2: Four terms
x³ + 20x² + 3x + 60 = x²(x + 20) + 3(x + 20) = (x² + 3)(x + 20).
#example Example 3: A minus sign
x³ + 10x² − 7x − 70 = x²(x + 10) − 7(x + 10) = (x² − 7)(x + 10). Take −7 out, so that the parentheses are equal.
#example Example 4: A number in front
20x³ + 30x² + 22x + 33 = 10x²(2x + 3) + 11(2x + 3) = (10x² + 11)(2x + 3).
#example Example 5: Two letters
ab + 20a + 11b + 220 = a(b + 20) + 11(b + 20) = (a + 11)(b + 20).
#example Example 6: A common factor first
10x⁴ + 200x³ + 30x² + 600x = 10x(x³ + 20x² + 3x + 60) = 10x(x² + 3)(x + 20).
#example Example 7: Make grouping possible
12x³ + 5x² + 132x + k can be factored by grouping. Which number is k?
1. The first group is x²(12x + 5).
2. The second group must have the same parentheses. 132x is 11 times 12x.
3. So k is 11 times 5: k = 55.
4. The product is (x² + 11)(12x + 5).
#watch Watch out
If the two parentheses differ only in their signs, take a negative number out of the second group.
#check Check yourself
Multiply back. You must get four terms again.
#sum Remember
- Group, take out, take out again.`,
  fqt: `
# From tiles to sides
Now go the other way: you have the tiles, and you look for the **sides** of the rectangle. The sides are the two factors.
1. Put the large squares in a corner.
2. Put the small squares into a rectangle at the opposite corner.
3. Fill the two other parts with the long tiles. All of them must fit.
#example Example 1: Read the sides
This rectangle is x + 4 long and x + 2 high. So the tiles show x² + 6x + 8 = (x + 4)(x + 2).
#example Example 2: Find the sides
x² + 7x + 12. The 12 small squares can be 1 by 12, 2 by 6 or 3 by 4. The sums are 13, 8 and 7. With 7 long tiles, only 3 by 4 works: (x + 3)(x + 4).
#example Example 3: Two large squares
2x² + 7x + 3 has the sides 2x + 1 and x + 3. The long tiles: 2 × 3 = 6 and 1 more.
#example Example 4: Red tiles
x² − 5x + 6: the long tiles are red, and the small ones are not. So both sides have red small tiles: (x − 2)(x − 3).
#example Example 5: Make a full square
x² + 10x with some small squares. Put 5 long tiles on each side. The corner needs 5 × 5 = 25 small squares: (x + 5)².
#example Example 6: No rectangle
x² + 3x + 4. 1 by 4 needs 5 long tiles, and 2 by 2 needs 4. With 3 long tiles, no rectangle is possible.
#example Example 7: Once around
5 large squares, 27 long tiles and 10 small squares make one rectangle. Which polynomial is its perimeter?
1. The tiles show 5x² + 27x + 10.
2. Product 50, sum 27: 2 and 25. So the sides are 5x + 2 and x + 5.
3. Length plus width: 6x + 7.
4. The perimeter is 12x + 14.
#watch Watch out
The number of small squares is the **product** of the two numbers at the sides, not their sum.
#check Check yourself
Count the long tiles of both parts. Did you use all of them?
#sum Remember
- Sides of the rectangle = factors.`,
  fsp: `
# Look for squares
Some polynomials have a special form:
- Square minus square: a² − b² = (a + b)(a − b).
- Perfect square: a² + 2ab + b² = (a + b)² and a² − 2ab + b² = (a − b)².
So first look: are the first and the last term squares?
#example Example 1: Square minus square
400x² − 1 = (20x + 1)(20x − 1). 400x² is the square of 20x.
#example Example 2: A perfect square
x² + 40x + 400. The ends are the squares of x and 20, and the middle term is 2 × 20x = 40x. So it is (x + 20)².
#example Example 3: With a minus sign
100x² − 60x + 9 = (10x − 3)². The middle term tells the sign.
#example Example 4: Test the middle term
x² + 50x + 400. The ends are squares, but 2 × 20x is 40x, not 50x. It is not a perfect square. It is (x + 10)(x + 40).
#example Example 5: Two times
x⁴ − 10,000 = (x² + 100)(x² − 100) = (x² + 100)(x + 10)(x − 10). Go on until nothing is left to factor.
#example Example 6: Plus between the squares
x² + 400 cannot be factored with whole numbers. Only a **difference** of squares can.
#example Example 7: The number in front is missing
kx² − 340x + 289 is the square of a binomial. Which number is k?
1. The last term is 289 = 17².
2. The middle term is twice the product. Half of 340 is 170.
3. 170 ÷ 17 = 10. So the first term is the square of 10x.
4. k = 100. The binomial is 10x − 17.
#watch Watch out
Do not forget the "twice" in the middle term.
#check Check yourself
Multiply back: square, twice the product, square.
#sum Remember
- Two terms with minus: sum times difference.
- Three terms with squares at the ends: test the middle.`,
  fpo: `
# Step by step to the end
"Factor completely" means: go on until nothing can be factored any more.
1. Take out the **GCF**.
2. Count the terms. Two: difference of squares? Three: product and sum? Four: grouping?
3. Look at each factor again.
#example Example 1: GCF, then squares
20x³ − 2,000x = 20x(x² − 100) = 20x(x + 10)(x − 10).
#example Example 2: GCF, then product and sum
10x² + 500x + 6,000 = 10(x² + 50x + 600) = 10(x + 20)(x + 30).
#example Example 3: x² as one letter
x⁴ + 50x² + 600. Think of x² as one letter: (x² + 20)(x² + 30).
#example Example 4: Four terms
x³ + 20x² − 100x − 2,000 = (x² − 100)(x + 20) = (x + 10)(x − 10)(x + 20).
#example Example 5: A perfect square inside
10x³ − 400x² + 4,000x = 10x(x² − 40x + 400) = 10x(x − 20)².
#example Example 6: A missing side
A box has the volume 10x³ + 500x² + 6,000x. It is 10x high and x + 20 wide. Divide by 10x: x² + 50x + 600. So the length is x + 30.
#example Example 7: Compare the factors
20x⁴ − 100x³ − 3,000x² is the same as 20x²(x + m)(x + n), and m is greater than n. What is m − n?
1. Take 20x² out: x² − 5x − 150.
2. The product is −150, and the sum is −5: 10 and −15.
3. m is the greater one: m = 10 and n = −15.
4. m − n = 10 − (−15) = 25.
#watch Watch out
A GCF that you forget is the most frequent mistake. Look for it first.
#check Check yourself
Multiply everything back, or put in x = 1.
#sum Remember
- GCF, then count the terms, then look again.`,
}, {
  ast: { "Example 1: Read the tiles": tiles2([[2, -3, 4]]), "Example 3: Add": tiles2([[2, 1, -3], [-1, 2, 1]]) },
  mam: { "Example 2: Two rows": model(["10x", "7"], ["x", "20"], [["10x²", "7x"], ["200x", "140"]]) },
  mbt: { "Example 1: Read the sides": rect([1, 2], [1, 3]), "Example 4: Red tiles": rect([1, -2], [1, 4]) },
  fqt: { "Example 1: Read the sides": rect([1, 4], [1, 2]) },
});
