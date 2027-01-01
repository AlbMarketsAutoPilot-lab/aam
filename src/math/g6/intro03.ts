// Grade 6 Topic 3: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";

const X3 = (n: number, k: number) => [...Array(n).fill("x"), ...Array(k).fill("1")] as string[];
export const INTRO3 = intros({
  ex: `
# A short way to write equal factors
Writing 15 × 15 × 15 × 15 × 15 × 15 takes long. A power says the same in two numbers: 15⁶. The base 15 is the factor. The exponent 6 tells how many times it is there. We say "15 to the sixth power".
A square has the exponent 2, and a cube has the exponent 3.
#example Example 1: Mixed-up factors
Write 15 × 30 × 15 × 30 × 15 with exponents. Put equal factors together: 15 is there 3 times, 30 is there 2 times. That is **15³ × 30²**.
#example Example 2: Letters and a number
In 40 × z × y × z × z the factor z is there 3 times. y and 40 are there once, so they need no exponent. The short form is **40yz³**. Between a number and letters no sign is written.
#example Example 3: Fractions and decimals
2/15 × 2/15 × 2/15 = (2/15)³. The parentheses show that the whole fraction is repeated. Without them only the 2 would be. In the same way, 0.15 × 0.15 is written (0.15)².
#example Example 4: Choices
A code has 3 symbols with 40 choices each and then 2 colors with 30 choices each. Every choice multiplies the number of ways: **40³ × 30²**.
#example Example 5: Different bases, one power
Write 100³ × 1,000² as one power of 10. What is the exponent?
1. 100 = 10 × 10, so 100 holds the factor 10 two times. 100³ holds it 2 × 3 = 6 times.
2. 1,000 holds it three times, so 1,000² holds it 3 × 2 = 6 times.
3. Together there are 12 factors: **10¹²**.
#watch Watch out
15³ is not 15 × 3. The exponent counts factors. It is not a factor itself.
#check Check yourself
Write your power out again as a long product. Is every factor there as often as before?
#sum Remember
- Base: the factor. Exponent: how many times it is there.
- Count each kind of factor apart.
- A fraction or a decimal as the base stands in parentheses.`,
  ev: `
# Multiply step by step
To evaluate a power means to find its value. Write the base as often as the exponent says and multiply from left to right: 30³ = 30 × 30 × 30. First 30 × 30 = 900, then 900 × 30 = **27,000**.
Two special cases: 1 to any power is 1, and a number to the first power is the number itself.
#example Example 1: A mixed number
What is (3 1/11)²? Change it to a fraction first: 3 1/11 = 34/11. Then 34/11 × 34/11 = 1,156/121, and that is **9 67/121**. Squaring 3 and 1/11 apart would give 9 1/121, and that is wrong.
#example Example 2: A decimal
What is (0.03)³? Multiply without the point: 3 × 3 × 3 = 27. Each factor has 2 decimal places, so the product has 6: **0.000027**.
#example Example 3: Bases less than 1
(0.1)² = 0.01 and (0.1)³ = 0.001. Each new factor makes the power smaller, because you take only a part of the number before.
#example Example 4: One factor more or less
50³ = 125,000. Then 50⁴ has one more factor 50: 125,000 × 50 = **6,250,000**. And 50² has one factor less: 125,000 ÷ 50 = 2,500.
#example Example 5: Growing day by day
On day 1, 10 people hear a joke. Each of them tells it to 10 new people on day 2, and so on. How many people have heard it after 4 days?
1. Every day there are 10 times as many new people: 10, 100, 1,000 and 10,000.
2. All of them have heard it, so add the days: 10 + 100 + 1,000 + 10,000 = **11,110**.
#watch Watch out
30³ is not 30 × 3 = 90. And look at what is asked: the last day, or all days together?
#check Check yourself
Count the factors you have multiplied. There must be as many as the exponent says.
#sum Remember
- Multiply the base by itself, step by step.
- Mixed numbers become fractions first.
- One more factor: multiply by the base once more.`,
  tp: `
# The exponent counts the places
10⁷ is a 1 with 7 zeros: 10,000,000. When you multiply by 10⁷, every digit moves 7 places to the left. It looks as if the decimal point moves 7 places to the right.
#example Example 1: Multiply
What is 0.00312 × 10⁷? Move the point 7 places to the right. After 5 places there are no more digits, so write two zeros: **31,200**.
#example Example 2: Find the exponent
0.0009 × 10ⁿ = 90,000. The digit 9 moves from the ten-thousandths to the ten-thousands. Count the places of the point: **8**. So n is 8.
#example Example 3: Find the number at the start
A number times 10⁶ is 51.5. Go back: divide by 1,000,000. The point moves 6 places to the left: **0.0000515**.
#example Example 4: Add two products
What is 9.9 × 10³ + 9.9 × 10⁷? The powers are different, so work out each product first: 9,900 and 99,000,000. Then 9,900 + 99,000,000 = **99,009,900**.
#example Example 5: One part is missing
0.05 × 10⁶ + n × 10² = 50,910. What is n?
1. The first product is 50,000.
2. 50,910 − 50,000 = 910 is left for n × 10².
3. 910 ÷ 100 = **9.1**, so n = 9.1.
#watch Watch out
10⁷ does not put seven zeros behind a decimal. 0.5 × 10⁷ is 5,000,000, with six zeros, because the first step only brings the 5 in front of the point.
#check Check yourself
Multiplying by 10, 100, 1,000 … makes a number greater. Dividing makes it smaller. Does your answer fit?
#sum Remember
- The exponent of 10 tells the number of places.
- Multiply: point to the right. Divide: point to the left.
- Work out each product before you add or subtract.`,
  mb: `
# Two questions about a power
In nᵏ = 400 with a known exponent the base is missing. In 20ⁿ = 400 the exponent is missing. Both times you try and check.
#example Example 1: Find the exponent
20ⁿ = 160,000. Multiply by 20 again and again: 20, 400, 8,000, 160,000. There are **4** factors, so n = 4.
#example Example 2: Find the base
n³ = 0.000125. First think of whole numbers: 5 × 5 × 5 = 125. The product has 6 decimal places, so each factor has 2: **0.05**.
#example Example 3: Undo first
n² + 900 = 4,500. Before you look for the base, take away what was added: 4,500 − 900 = 3,600. 60 × 60 = 3,600, so n = **60**.
n² × 100 = 90,000 works the same way: 90,000 ÷ 100 = 900, and n = 30.
#example Example 4: Two bases
1,000² × 10ⁿ = 10¹¹. Write 1,000 as 10³. Then 1,000² holds 6 factors 10, and 5 more make 11. So n = 5.
#example Example 5: Two letters
a² = 400 and 10ᵇ = 10,000. How much is aᵇ?
1. 20 × 20 = 400, so a = 20.
2. 10 × 10 × 10 × 10 = 10,000, so b = 4.
3. aᵇ = 20⁴ = 20 × 20 × 20 × 20 = **160,000**.
#watch Watch out
n² = 400 does not mean n = 200. Half of a number is not the number that gives it as a square.
#check Check yourself
Put your number back into the equation and work it out.
#sum Remember
- Missing exponent: count the factors.
- Missing base: try numbers; for a decimal, first think of whole numbers.
- Undo adding and multiplying first.`,
  pf: `
# Break it down to primes
A prime number has exactly two factors: 1 and itself. 2, 3, 5, 7, 11, 13, 17 and 19 are the first ones. Every other whole number greater than 1 is a product of primes, and there is only one such product: its prime factorization.
#example Example 1: A factor tree
Write 1,001 as a product of primes. Begin with any two factors: 1,001 = 7 × 143. 7 is prime. 143 = 11 × 13, and both are prime. So 1,001 = **7 × 11 × 13**. In the tree each number is the product of the two below it.
#example Example 2: Go back to the number
Which number is 2 × 5 × 7 × 11 × 13? Multiply step by step: 2 × 5 = 10, 10 × 7 = 70, 70 × 11 = 770, 770 × 13 = **10,010**.
#example Example 3: A missing prime
7 × 11 × p = 1,771. Multiply what you know: 7 × 11 = 77. Then 1,771 ÷ 77 = **23**.
#example Example 4: Is it a factor?
N = 2 × 2 × 5 × 11 × 13. 22 is a factor of N, because 22 = 2 × 11 and both primes are there. 121 is not: 121 = 11 × 11 needs the 11 twice.
#example Example 5: Change one prime
Take the greatest prime factor of 1,870 and put the next greater prime number in its place. What is the new product?
1. 1,870 = 2 × 5 × 11 × 17.
2. The next prime after 17 is 19.
3. 2 × 5 × 11 = 110, and 110 × 19 = **2,090**.
#watch Watch out
9, 15, 21 and 39 look like primes, but they are not: 39 = 3 × 13. And 1 is not a prime number.
#check Check yourself
Multiply your primes. Do you get the number you started with?
#sum Remember
- Go on until every factor is prime.
- The same prime can be there several times.
- A factor of N needs all its primes inside N, often enough.`,
  gc: `
# What both numbers share
A common factor goes into two numbers without a remainder. The greatest one is the greatest common factor, the GCF.
#example Example 1: Lists
The factors of 68 are 1, 2, 4, 17, 34 and 68. The factors of 102 are 1, 2, 3, 6, 17, 34, 51 and 102. Both lists have 1, 2, 17 and 34. So the GCF is **34**.
#example Example 2: Prime factorizations
A = 2 × 2 × 5 × 17 and B = 2 × 5 × 5 × 17. Take each prime as often as both numbers have it: 2 once, 5 once, 17 once. 2 × 5 × 17 = **170**.
#example Example 3: Three numbers
What is the GCF of 102, 170 and 255? 17 goes into all three: 102 = 17 × 6, 170 = 17 × 10 and 255 = 17 × 15. 6, 10 and 15 have no common factor but 1. So it is **17**.
#example Example 4: Look back from the GCF
Two numbers have the GCF 50 and the sum 250. The numbers are multiples of 50, and 250 = 50 × 5. 5 can be 1 + 4 or 2 + 3. So the pair is 50 and 200, or 100 and 150.
#example Example 5: All common factors
How many common factors do 136 and 204 have? You do not need two long lists.
1. The GCF is 68: 136 = 68 × 2 and 204 = 68 × 3.
2. Every common factor is a factor of the GCF.
3. The factors of 68 are 1, 2, 4, 17, 34 and 68. So there are six.
#watch Watch out
A common factor is not always the greatest. After dividing, look once more: is there still something to share?
#check Check yourself
Divide both numbers by your GCF. The results may have no common factor but 1.
#sum Remember
- GCF: the greatest number that goes into both.
- With primes: take what both numbers have.
- The GCF is never greater than the lesser number.`,
  lc: `
# The first multiple that both have
The multiples of 30 are 30, 60, 90, 120, 150 … The multiples of 50 are 50, 100, 150 … The first number in both lists is their least common multiple, the LCM: **150**.
#example Example 1: Multiples of the greater number
What is the LCM of 75 and 100? Go through the multiples of 100: 75 does not go into 100 or 200, but 300 = 75 × 4. The LCM is **300**.
#example Example 2: Prime factorizations
A = 2 × 2 × 17 and B = 2 × 3 × 17. Take each prime as often as it is in the number that has more of it: 2 twice, 3 once, 17 once. 2 × 2 × 3 × 17 = **204**.
#example Example 3: Three numbers
What is the LCM of 20, 30 and 50? First take two: the LCM of 20 and 30 is 60. Then the LCM of 60 and 50 is **300**.
#example Example 4: GCF and LCM together
Two numbers have the GCF 17 and the LCM 102. One number is 34. 102 is 34 × 3. So 3 is what the other number has and 34 has not. 3 × 17 = **51**.
#example Example 5: Later common multiples
What is the least number greater than 1,000 that both 75 and 100 go into?
1. The LCM is 300. All common multiples are multiples of it.
2. 300, 600 and 900 are too small.
3. The next one is **1,200**.
#watch Watch out
The product of two numbers is always a common multiple, but often not the least one: 75 × 100 = 7,500.
#check Check yourself
Divide your LCM by each number. There must be no remainder. Is there a smaller number that works, too?
#sum Remember
- LCM: the least number that both go into.
- With primes: take the greater number of each prime.
- Every common multiple is a multiple of the LCM.`,
  pe: `
# Primes with exponents
In 11 × 11 × 11 × 13 × 13 the 11 is there three times and the 13 two times. With exponents that is 11³ × 13². The primes stand in order, from the least to the greatest.
#example Example 1: Write it
1,100 = 2 × 2 × 5 × 5 × 11, so 1,100 = **2² × 5² × 11**. 11 is there once and needs no exponent.
#example Example 2: Find an exponent
2ⁿ × 11 × 13 = 9,152. Work out the known part: 11 × 13 = 143. Then 9,152 ÷ 143 = 64, and 64 = 2⁶. So n = 6.
#example Example 3: GCF and LCM
A = 2³ × 11² and B = 2⁵ × 11 × 13. For the GCF take the primes that both have, with the lesser exponent: **2³ × 11**. For the LCM take every prime, with the greater exponent: **2⁵ × 11² × 13**.
#example Example 4: Square numbers
A square number is a number times itself, so each prime comes in pairs. In its prime factorization every exponent is even: 2⁴ × 11² = 44 × 44.
To take the square apart, halve each exponent: 2² × 11 = 44.
#example Example 5: Make a square
Multiply 1,694 by the least number that makes it a square number. This square is n². What is n?
1. 1,694 = 2 × 7 × 11². 2 and 7 stand alone.
2. Multiply by 2 × 7 = 14: now it is 2² × 7² × 11².
3. Halve the exponents: n = 2 × 7 × 11 = **154**.
#watch Watch out
2⁵ is 2 × 2 × 2 × 2 × 2 = 32, and not 2 × 5.
#check Check yourself
Work out the powers and multiply. Do you get the number you started with?
#sum Remember
- The exponent counts how many times a prime is there.
- GCF: lesser exponents. LCM: greater exponents.
- Square number: every exponent is even.`,
  gw: `
# Share, or meet again?
Some word problems need the GCF and some need the LCM. First ask yourself what happens.
Things are cut or shared into equal parts, as many or as large as possible: the GCF. Something is repeated until two things come together again: the LCM.
#example Example 1: Equal groups
There are 102 red and 170 blue beads for as many equal bracelets as possible. The GCF of 102 and 170 is 34, so there are **34** bracelets. Each one gets 102 ÷ 34 = 3 red and 170 ÷ 34 = 5 blue beads.
#example Example 2: Together again
On a trail there is a sign every {150 meters|200 yards} and a bench every {250 meters|300 yards}. Both are at the start. The LCM of {150 and 250|200 and 300} is {**750**|**600**}. So after {750 meters|600 yards} there is a sign and a bench again.
#example Example 3: Packs of different sizes
Cards come in packs of 30, and envelopes in packs of 50. You want equally many of both. The LCM is 150. So you need 150 ÷ 30 = **5** packs of cards and 150 ÷ 50 = 3 packs of envelopes.
#example Example 4: A time of day
Two boats leave together at 9:00 a.m. One leaves every 40 minutes, the other every 50 minutes. The LCM is 200 minutes, and that is 3 hours and 20 minutes. They leave together again at **12:20 p.m.**
#example Example 5: Pieces and cuts
Two ropes are {170 centimeters and 255 centimeters|102 inches and 170 inches} long. Both are cut into equal pieces, as long as possible, with nothing left over. One cut takes 10 seconds. How long does it take?
1. The GCF is {85|34}. So the pieces are {85 centimeters|34 inches} long.
2. That makes {170 ÷ 85 = 2 and 255 ÷ 85 = 3|102 ÷ 34 = 3 and 170 ÷ 34 = 5} pieces.
3. Each rope needs one cut less than it has pieces: {1 + 2 = 3|2 + 4 = 6} cuts.
4. {3 × 10 = **30**|6 × 10 = **60**} seconds.
#watch Watch out
The GCF or the LCM is often not the answer yet. Read again: are bags, pieces, packs or a time asked for?
#check Check yourself
The GCF is never greater than the numbers, and the LCM is never less. Which one fits the story?
#sum Remember
- Share or cut into the greatest equal parts: GCF.
- Repeat until both meet: LCM.
- Answer the question that is asked.`,
  fn: `
# Take out a common factor
200 + 700 is 100 × 2 + 100 × 7. Both numbers hold the factor 100. The distributive property lets you write it once: 200 + 700 = **100(2 + 7)**. Between 100 and the parentheses there is a times sign that is not written.
#example Example 1: The GCF in front
Write 220 + 330 as a product with the GCF in front. The GCF is 110. Divide both numbers by it: 220 ÷ 110 = 2 and 330 ÷ 110 = 3. So it is **110(2 + 3)**.
#example Example 2: Subtraction
It works with a minus sign, too: 500 − 300 = **100(5 − 3)**.
#example Example 3: What is in front?
___(5 + 6) = 250 + 300. Divide: 250 ÷ 5 = 50 and 300 ÷ 6 = **50**. Both divisions must give the same number.
#example Example 4: Three numbers
220 + 440 + 550 = **110(2 + 4 + 5)**. The common factor must go into all three.
#example Example 5: Equal bags
Ana puts 220 white and 330 black stones into as many equal bags as possible. Then Ana gives away 10 bags. How many stones are left?
1. 220 + 330 = 110(2 + 3): 110 bags with 2 + 3 = 5 stones each.
2. 110 − 10 = 100 bags are left.
3. 100 × 5 = **500** stones.
#watch Watch out
10(22 + 33) is equal to 220 + 330, too, but 10 is not the greatest common factor: 22 and 33 still share the factor 11.
#check Check yourself
Multiply the number in front by each number in the parentheses. Do you get the first sum back?
#sum Remember
- Find the GCF and write it in front.
- Divide every number by it; the results stand in the parentheses.
- Inside, nothing may be left to share.`,
  wp: `
# One order for everybody
An expression must have only one value, whoever works it out. So there is an order:
1. what is in parentheses,
2. powers,
3. multiply and divide, from left to right,
4. add and subtract, from left to right.
#example Example 1: A power and a product
Find 1,000 − 3 × 10². First 10² = 100, then 3 × 100 = 300, then 1,000 − 300 = **700**.
#example Example 2: Parentheses first
Find 1,000 − (3 + 7)². First 3 + 7 = 10, then 10² = 100, then 1,000 − 100 = **900**.
#example Example 3: Where the exponent belongs
(2 × 10)² is 20² = 400. But 2 × 10² is 2 × 100 = 200. Without parentheses the exponent belongs only to the 10.
#example Example 4: A missing number
(n + 11)² − 100 = 300. Go back from the end: 300 + 100 = 400, and 400 = 20². So n + 11 = 20, and n = 9.
#example Example 5: The greatest number that fits
n is a whole number, and 10 + 2 × (n + 30)² is less than 3,000. What is the greatest n?
1. 2 × (n + 30)² is less than 2,990, so (n + 30)² is less than 1,495.
2. 38² = 1,444 fits, but 39² = 1,521 is too much.
3. n + 30 = 38, so n = 8.
#watch Watch out
Do not simply work from left to right. In 10 + 2 × 50 the product comes first: **110**, not 600.
#check Check yourself
Write each step in a line of its own. Then you can see which step came first.
#sum Remember
- Parentheses, powers, × and ÷, + and −.
- The exponent belongs to what stands right before it.
- To find a missing number, go back from the end.`,
  br: `
# Parentheses inside brackets
Sometimes one pair of parentheses stands inside another one. To see which belong together, the outer pair is written as brackets: [ ]. Brackets mean the same as parentheses. Begin with the inner pair and work from the inside out.
#example Example 1: From the inside out
Find 1,000 − [300 − (50 + 150)]. First 50 + 150 = 200, then 300 − 200 = 100, then 1,000 − 100 = **900**.
#example Example 2: A power inside
Find 3 × [(40 − 30)² + 200]. First 40 − 30 = 10, then 10² = 100, then 100 + 200 = 300, then 3 × 300 = **900**.
#example Example 3: Inside the brackets the same order counts
[20 + (30 − 10) × 4] ÷ 10: first 30 − 10 = 20, then 20 × 4 = 80, then 20 + 80 = 100, then 100 ÷ 10 = 10. In the brackets the product comes before the sum.
#example Example 4: A missing number
5 × [n − (20 + 30)] = 500. Divide by 5: the brackets are worth 100. n − 50 = 100, so n = **150**.
#example Example 5: Undo three layers
10 × [600 − (n + 15)²] + 1 = 2,001. What is n?
1. Take away 1: 10 × [ … ] = 2,000. So the brackets are worth 200.
2. 600 − 400 = 200, so (n + 15)² is 400.
3. 400 = 20², so n + 15 = 20 and n = 5.
#watch Watch out
Do not drop the brackets too early. 1,000 − [300 − 200] is 900, but 1,000 − 300 − 200 is only 500.
#check Check yourself
Put your number in and work from the inside out once more.
#sum Remember
- Inner parentheses first, then the brackets.
- Inside each pair: powers, × and ÷, + and −.
- For a missing number, open the layers from the outside.`,
  dp: `
# Small marks, big change
Parentheses say: do this first. Put them in another place, and the same numbers give another value.
#example Example 1: One row of numbers, three values
Look at 10 + 20 × 3².
Without parentheses: 3² = 9, 20 × 9 = 180, 10 + 180 = **190**.
(10 + 20) × 3² is 30 × 9 = **270**.
(10 + 20 × 3)² is 70² = **4,900**.
#example Example 2: Parentheses that change nothing
10 + (20 × 3²) is 190 again. The product comes before the sum anyway. So you can leave these parentheses out.
#example Example 3: Where must they stand?
Put parentheses into 20 × 30 − 5² so that the value is 100. Try: (20 × 30 − 5)² is very great. 20 × (30 − 5)² is great, too. 20 × (30 − 5²) is 20 × 5 = 100. That is the right one.
#example Example 4: The greatest value
Put one pair of parentheses into 50 × 2 + 10² so that the value is as great as possible. Try each place:
1. (50 × 2 + 10)² is 110² = **12,100**.
2. 50 × (2 + 10)² is 50 × 144 = **7,200**.
3. 50 × (2 + 10²) is 50 × 102 = **5,100**.
The first one is the greatest.
#watch Watch out
An exponent behind the parentheses belongs to everything inside. An exponent inside belongs only to its own number.
#check Check yourself
Have you tried every place? With three numbers there are only a few.
#sum Remember
- Parentheses change what comes first.
- Around a product they often change nothing.
- To compare, work out each version.`,
  nw: `
# From a story to an expression
An expression can tell a whole story in one line. Ask: what happens first? What is repeated? What happens only once?
#example Example 1: The same for each person
30 children pay $50 each for a trip and $20 each for lunch. The group gets $100 back. One child pays 50 + 20 dollars. That is there 30 times: **30 × (50 + 20) − 100**.
#example Example 2: Share at the end
4 bags with 100 nuts each and 60 single nuts are shared by 5 people. Add everything first and then divide: **(4 × 100 + 60) ÷ 5**. Without parentheses only the 60 would be shared.
#example Example 3: Squares
A wall has 50 rows of 50 tiles. A window covers 20 rows of 20 tiles. The tiles that you can see: **50² − 20²**.
#example Example 4: Doubling
30 bacteria double every hour. After 7 hours there are 30 × 2⁷. The 2 is there once for each hour.
#example Example 5: Two speeds of work
Mei wants to fold 1,000 paper stars. The plan is 40 a day for 10 days and then 60 a day until all are done. How many days does Mei need in all?
1. In the first 10 days Mei folds 10 × 40 stars.
2. 1,000 − 10 × 40 are left. At 60 a day that takes (1,000 − 10 × 40) ÷ 60 days.
3. Add the first days: **10 + (1,000 − 10 × 40) ÷ 60**.
#watch Watch out
A price that is paid once must not be multiplied. Keep it outside the parentheses.
#check Check yourself
Read your expression like a story, step by step, in the order of operations. Is it the same story?
#sum Remember
- "Each" means multiply; "shared equally" means divide.
- What belongs together first stands in parentheses.
- Growing by a factor again and again is a power.`,
  st: `
# One line for each step
In a long expression it is easy to lose something. So do one step, and copy all the rest into a new line. Every line has the same value.
#example Example 1: Four lines
500 − 3 × (4 + 6)²
500 − 3 × 10²
500 − 3 × 100
500 − 300
**200**
First the parentheses, then the power, then the product, then the difference.
#example Example 2: What is the next line?
90 + 10² ÷ 5 is next 90 + 100 ÷ 5. The power comes first. The 90 and the 5 stay as they are. After that comes 90 + 20.
#example Example 3: The last step
In 30² + 2 × (60 − 10) the steps are 50, 900 and 100. So the last step is **900 + 100**. The last step is the one with only two numbers left.
#example Example 4: Brackets
20 + [(30 − 20)² − 40] ÷ 3: after one step 20 + [10² − 40] ÷ 3, after two steps 20 + [100 − 40] ÷ 3, after three steps **20 + 60 ÷ 3**.
#example Example 5: Go back
1,000 − 5 × (n + 3)² is worked out one step at a time. The last step is 1,000 − 500. What is n?
1. 500 is 5 × (n + 3)², so (n + 3)² = 100.
2. 100 = 10², so n + 3 = 10.
3. n = 7.
#watch Watch out
Do not write only the result of a step. 4 + 6 = 10 is right, but the next line must hold the 500, the 3 and the exponent, too.
#check Check yourself
Compare two lines: only one thing may be different.
#sum Remember
- One step, one line.
- Copy everything that is not used yet.
- All lines have the same value.`,
  nd: `
# The same order, with a point
Decimals change nothing in the order of operations: parentheses, powers, × and ÷, + and −. You only have to place the decimal point carefully.
#example Example 1: A product first
Find 60.5 − 0.3 × 15. First 0.3 × 15 = 4.5, then 60.5 − 4.5 = **56**.
#example Example 2: Divide by a decimal
Find (20.5 − 0.5) ÷ 0.08. First 20.5 − 0.5 = 20. Then move both points two places: 20 ÷ 0.08 = 2,000 ÷ 8 = **250**.
#example Example 3: A power
Find 30 − (0.2)². (0.2)² = 0.04, with two decimal places. 30 − 0.04 = **29.96**. Line up the points and write 30 as 30.00.
#example Example 4: Brackets
Find [50.5 − (20.2 + 10.3)] × 0.5. First 20.2 + 10.3 = 30.5, then 50.5 − 30.5 = 20, then 20 × 0.5 = 10.
#example Example 5: A missing decimal
0.5 × n + (0.4)² = 30.16. What is n?
1. (0.4)² = 0.16.
2. Take it away: 30.16 − 0.16 = 30. So 0.5 × n = 30.
3. 30 ÷ 0.5 = **60**.
#watch Watch out
(0.2)² is 0.04 and not 0.4. Multiply 2 × 2, and then count the places of both factors.
#check Check yourself
Estimate with whole numbers. 60.5 − 0.3 × 15 must be a little less than 60.
#sum Remember
- The order of operations is the same for decimals.
- × : count the decimal places. ÷ : first make the divisor a whole number.
- + and −: line up the points.`,
  nf: `
# The same order, with fractions
Fractions follow the order of operations, too. In each step use the rule that you know: a common denominator for + and −, numerators and denominators for ×, and the reciprocal for ÷.
#example Example 1: A product first
Find 10 1/2 + 1/2 × 3/10. First 1/2 × 3/10 = 3/20. Then 10 10/20 + 3/20 = **10 13/20**.
#example Example 2: Parentheses first
Find 20 × (3/10 − 1/20). First 6/20 − 1/20 = 5/20 = 1/4. Then 20 × 1/4 = 5.
#example Example 3: A power
Find (1/10)² × 50 + 20. (1/10)² = 1/100. Then 1/100 × 50 = 1/2, and 1/2 + 20 = **20 1/2**.
#example Example 4: Divide by a fraction
Find (7/10 + 1/2) ÷ 1/20. First 7/10 + 5/10 = 12/10 = 6/5. Then 6/5 × 20 = **24**. Dividing by 1/20 is the same as multiplying by 20.
#example Example 5: A missing number
n ÷ 2/5 + (1/2)² = 20 1/4. What is n?
1. (1/2)² = 1/4.
2. 20 1/4 − 1/4 = 20. So n ÷ 2/5 = 20.
3. Undo the division: 20 × 2/5 = **8**.
#watch Watch out
Change mixed numbers to fractions before you multiply or divide. 2 1/2 × 2 1/2 is not 4 1/4. It is 5/2 × 5/2 = 6 1/4.
#check Check yourself
Write the answer in simplest form. Then estimate: is it about as great as you expect?
#sum Remember
- The order of operations is the same for fractions.
- + and −: common denominator. × : straight across. ÷ : times the reciprocal.
- Simplify as early as you can.`,
  er: `
# Find the wrong step
To find a mistake, work out the expression yourself, step by step, and compare. Four mistakes happen again and again.
#example Example 1: Added first
20 + 5 × 10² = 2,500 is wrong. Somebody added 20 + 5 first. Right: 10² = 100, 5 × 100 = 500, 20 + 500 = **520**.
#example Example 2: Multiplied before the power
20 + 5 × 10² = 2,520 is wrong, too. Here 5 × 10 was squared. But the exponent belongs only to the 10.
#example Example 3: Each number squared
(30 + 10)² is 40² = **1,600**. It is not 30² + 10², because that is only 1,000. Add first, then square.
#example Example 4: Parentheses forgotten
90 − 2 × (10 + 20) = 90 is wrong. Somebody worked out 90 − 2 × 10 + 20. Right: 90 − 2 × 30 = **30**.
#example Example 5: Two different mistakes
Kai and Lea work out 10 + 30 × (1 + 9)². Kai adds 10 + 30 first. Lea squares 1 and 9 each. How far apart are their results?
1. Kai: 40 × 10² = **4,000**.
2. Lea: 10 + 30 × (1 + 81) = 10 + 30 × 82 = **2,470**.
3. 4,000 − 2,470 = **1,530**.
The right value is 3,010, so both are wrong.
#watch Watch out
A wrong line makes all lines after it wrong. So look for the first line that does not fit.
#check Check yourself
Which step comes first? Say it aloud before you calculate.
#sum Remember
- Parentheses, powers, × and ÷, + and −.
- The exponent belongs to what stands right before it.
- Square a sum as a whole, not each part.`,
  vw: `
# Words become signs
A variable is a letter that stands for a number. An expression with a variable says what to do with this number.
- sum, more than, increased by: +
- difference, less than, decreased by: −
- product, times, twice: ×, written as 50n
- quotient, divided by, one of 50 equal parts: ÷
#example Example 1: Mind the order
"60 less than n" is **n − 60**, because you start with n. "60 decreased by n" is 60 − n.
#example Example 2: Two steps
"70 more than 50 times n" is **50n + 70**.
#example Example 3: Sum first
"50 times the sum of n and 70" is **50(n + 70)**. The word "sum" comes right after "times", so the sum is done first and needs parentheses.
#example Example 4: Squares
"The square of the sum of a and b" is (a + b)². "The sum of the squares of a and b" is a² + b². Ask what is squared.
#example Example 5: Ages
Sam is n years old. Ana is 12 times as old as Sam was 1 year ago. How old will Ana be in 20 years?
1. 1 year ago Sam was n − 1 years old.
2. Ana is 12 times that: 12(n − 1).
3. In 20 years Ana will be **12(n − 1) + 20**.
#watch Watch out
"Less than" turns the order around: "8 less than n" begins with n.
#check Check yourself
Put in a number for the letter, for example 100. Do the words and the expression give the same?
#sum Remember
- 50n means 50 times n.
- "Less than" and "subtracted from" turn the order around.
- A sum or a difference that comes first stands in parentheses.`,
  vp: `
# Letters in a story
If a number in a story is not known yet, a letter can stand for it. Then the expression works for every number.
#example Example 1: Once and for each
A park costs $60 to enter and $35 for each game. For g games that is **60 + 35g** dollars. The 60 stands alone, because it is paid once. 35 belongs to g.
#example Example 2: Share, then change
50 children share n grapes equally. Then Kai, one of them, eats 20 grapes. Kai has **n ÷ 50 − 20** left.
#example Example 3: The first ones are cheaper
The first 20 rides cost $40 together, and each ride after that costs $30. Someone takes r rides, more than 20. r − 20 rides cost $30 each: **40 + 30(r − 20)**.
#example Example 4: Two groups
A hall has n seats. 20 of them cost $30, and all the others cost $50. The others are n − 20 seats. The price of all is **50(n − 20) + 600**, because 20 × 30 = 600.
#example Example 5: What is left at the end?
Ana buys n boxes of 100 balloons for $30 a box. 15 balloons are broken. Ana sells each of the others for $2. How many dollars more does Ana get than pay?
1. There are 100n balloons, and Ana can sell 100n − 15 of them.
2. For them Ana gets 2(100n − 15) dollars.
3. Ana pays 30n dollars. So it is **2(100n − 15) − 30n**.
#watch Watch out
60 + 35g is not 95g. The 60 dollars are not paid for each game.
#check Check yourself
Put in an easy number, such as g = 10, and think the story through. Does the expression fit?
#sum Remember
- "For each" belongs to the letter; "once" stands alone.
- "Every one after the first 20" means r − 20.
- Parentheses keep together what is multiplied together.`,
  tc: `
# The parts of an expression
In 50x + 1/3 y + 90 three parts are added. Each part is a term: 50x, 1/3 y and 90.
The number in front of a letter is its coefficient. It tells how many times the letter is taken. A term without a letter is a constant: it never changes.
#example Example 1: Name the parts
In 70m + 40 + 60n the coefficient of m is **70**, the coefficient of n is 60, and the constant is 40.
#example Example 2: The coefficient you cannot see
In w + 80 no number stands in front of w. But w means 1 × w. So its coefficient is 1, not 0.
#example Example 3: A letter over a number
x/30 means x divided by 30. That is the same as 1/30 of x. So the coefficient is **1/30**. And 7x/30 has the coefficient 7/30.
#example Example 4: The last step gives the name
Look at 60(a + 90). Inside the parentheses there is a sum. But the last step is a multiplication. So the whole expression is a product of 60 and a sum. It has only one term.
#example Example 5: All the coefficients
What is the sum of the coefficients in a + b/20 + 90 + 9c/20?
1. a has the coefficient 1, b/20 has 1/20, and 9c/20 has 9/20.
2. 90 is the constant. It is not a coefficient.
3. 1 + 1/20 + 9/20 = 1 10/20 = **1 1/2**.
#watch Watch out
Do not read x/30 as "the coefficient is 30". Dividing by 30 is taking one thirtieth.
#check Check yourself
Cover the letter. The number that is left in the term is its coefficient.
#sum Remember
- Terms are the parts that are added or subtracted.
- x means 1x, and x/30 means 1/30 x.
- A constant has no letter.`,
  ve: `
# Put the number in
To evaluate an expression means to find its value for given numbers. Write the number in place of its letter, with the × that was not written before. Then follow the order of operations.
#example Example 1: One letter
Find 20x + 300 for x = 50. Put it in: 20 × 50 + 300. First 20 × 50 = 1,000, then 1,000 + 300 = **1,300**.
#example Example 2: Two letters
Find ab − 10b for a = 40 and b = 30. ab means 40 × 30 = 1,200, and 10b means 10 × 30 = 300. 1,200 − 300 = **900**.
#example Example 3: A power
Find 2y² + 50 for y = 20. The exponent belongs only to y: 20² = 400. Then 2 × 400 = 800, and 800 + 50 = **850**.
#example Example 4: Parentheses
Find (p + q)² ÷ 10 for p = 35 and q = 15. First 35 + 15 = 50, then 50² = 2,500, then 2,500 ÷ 10 = **250**.
#example Example 5: A hidden number
In 10x + k the letter k stands for one fixed number. For x = 20 the value is 275. What is the value for x = 50?
1. 10 × 20 = 200, and 275 − 200 = 75. So k = 75.
2. For x = 50 it is 10 × 50 + 75 = 500 + 75 = **575**.
#watch Watch out
20x with x = 50 is 20 × 50, not 2,050. Side by side means times.
#check Check yourself
Is every letter gone? Then do the steps in order: parentheses, powers, × and ÷, + and −.
#sum Remember
- Letters side by side are multiplied.
- In 2y² only y is squared.
- The same letter always stands for the same number.`,
  vd: `
# Letters for decimals and fractions
A letter can stand for a decimal, a fraction or a mixed number, too. Put the number in and follow the order of operations.
#example Example 1: A decimal
Find 200 − 30x for x = 1.1. 30 × 1.1 = 33, and 200 − 33 = **167**.
#example Example 2: A mixed number
Find 20y − 7 for y = 1 3/10. Change it: 1 3/10 = 13/10. Then 20 × 13/10 = 26, and 26 − 7 = **19**.
#example Example 3: Square a fraction
Find 50a² for a = 3/10. First square the fraction: 3/10 × 3/10 = 9/100. Then 50 × 9/100 = **4 1/2**.
Put a fraction into parentheses before you square it: (3/10)².
#example Example 4: Divide by a fraction
Find c ÷ d + 30 for c = 7/10 and d = 1/20. 7/10 ÷ 1/20 = 7/10 × 20 = 14, and 14 + 30 = **44**.
#example Example 5: A hidden number
In kx + 0.5 the letter k stands for one fixed number. For x = 0.2 the value is 20.5. What is the value for x = 1.5?
1. Take away 0.5: k × 0.2 = 20.
2. 20 ÷ 0.2 = 100, so k = 100.
3. For x = 1.5 it is 100 × 1.5 + 0.5 = 150 + 0.5 = **150.5**.
#watch Watch out
20 × 1 3/10 is not 20 3/10. Multiply the whole mixed number.
#check Check yourself
Estimate with a whole number near it. For x = 1.1 use 1: 200 − 30 = 170. That is close to 167.
#sum Remember
- Put in the number, then follow the order.
- Mixed numbers become fractions first.
- Square the whole fraction, top and bottom.`,
  vs: `
# A formula for a story
A formula is an expression that fits every case of a story. Put in the number you need, and the formula does the work.
#example Example 1: A price
Renting a boat costs 50 + 30h dollars for h hours. For 20 hours that is 50 + 30 × 20 = 50 + 600 = **650** dollars.
#example Example 2: All the way around
A rectangle is a {meters|feet} long and b {meters|feet} wide. It is 2(a + b) {meters|feet} around. For a = {20.5|30.5} and b = {10.5|9.5} that is {2 × (20.5 + 10.5) = 2 × 31 = **62**|2 × (30.5 + 9.5) = 2 × 40 = **80**} {meters|feet}.
#example Example 3: A cube
The six faces of a cube with the edge s have the area 6s² together. For s = {20 centimeters|30 inches}: {6 × 20² = 6 × 400 = **2,400** square centimeters|6 × 30² = 6 × 900 = **5,400** square inches}. Square first, then multiply.
#example Example 4: Two prices
Gym A costs 60 + 20n dollars for n months, and gym B costs 30n dollars. For 10 months A costs 60 + 20 × 10 = 260, and B costs 30 × 10 = 300. A is {cheaper|cheaper} by **40** dollars.
#example Example 5: A ball in the air
A ball is {1 + 30t − 5t² meters|3 + 96t − 16t² feet} high after t seconds. How much higher is it after 3 seconds than after 1 second?
1. After 3 seconds: {1 + 90 − 45 = 46|3 + 288 − 144 = 147} {meters|feet}.
2. After 1 second: {1 + 30 − 5 = 26|3 + 96 − 16 = 83} {meters|feet}.
3. The difference is {46 − 26 = **20** meters|147 − 83 = **64** feet}.
#watch Watch out
In {5t²|16t²} only t is squared. For t = 3 that is {5 × 9|16 × 9}, not {15²|48²}.
#check Check yourself
Read the question again: one value, or the difference of two values? And in which unit?
#sum Remember
- Put the number in for its letter.
- Then follow the order of operations.
- To compare, work out both values first.`,
  dm: `
# Multiply every part
100(x + 7) means 100 groups of x + 7. In all there are 100 times x and 100 times 7: 100(x + 7) = **100x + 700**. This is the distributive property. The two expressions are equivalent: they have the same value for every x.
#example Example 1: With a minus sign
50(3n − 4) = **150n − 200**. 50 × 3n = 150n and 50 × 4 = 200. The minus sign stays.
#example Example 2: The number behind
(2a + 9b) × 30 = **60a + 270b**. It does not matter on which side the number stands.
#example Example 3: Three terms and a decimal
0.1(50x + 20y + 30) = **5x + 2y + 3**. Every term gets the factor 0.1.
#example Example 4: A letter in front
4x(y + 50) = **4xy + 200x**. 4x times y is 4xy, and 4x times 50 is 200x.
#example Example 5: What belongs in front?
n(3x + 20) + 9 is equal to 90x + e for every x. Which number is e?
1. Compare the terms with x: n × 3x = 90x, so n = 30.
2. Multiply the other term, too: 30 × 20 = 600.
3. Add the 9: 600 + 9 = **609**. So e = 609.
#watch Watch out
100(x + 7) is not 100x + 7. The 100 belongs to both terms in the parentheses.
#check Check yourself
Put in x = 1 on both sides. 100(1 + 7) = 800 and 100 + 700 = 800. Both are equal.
#sum Remember
- Multiply each term in the parentheses.
- Keep the plus or the minus sign.
- Number times number, letter times letter.`,
  fv: `
# The way back
100x + 700 has two terms. Both hold the factor 100. Write it in front, once: **100(x + 7)**. This is called factoring. It is the distributive property backward.
#example Example 1: The greatest common factor
Factor 150n + 200. The GCF of 150 and 200 is 50. 150n ÷ 50 = 3n and 200 ÷ 50 = 4. So it is **50(3n + 4)**.
#example Example 2: Two letters
60a − 270b has the GCF 30: **30(2a − 9b)**. The letters are different, so only a number can go in front.
#example Example 3: Three terms
200x + 300y + 500 = **100(2x + 3y + 5)**. The factor must go into all three terms.
#example Example 4: A letter in front
In 40xy + 300x both terms hold 20 and x. Write 20x in front: 40xy ÷ 20x = 2y and 300x ÷ 20x = 15. So it is **20x(2y + 15)**.
#example Example 5: A rectangle
A rectangle has the area 150n + 200 square units. Its width is the GCF of 150 and 200. What is its perimeter?
1. The GCF is 50, so the width is 50.
2. 150n + 200 = 50(3n + 4), so the length is 3n + 4.
3. Width and length together are 3n + 54. Twice that is **6n + 108**.
#watch Watch out
10(15n + 20) is equal to 150n + 200, too. But 15 and 20 still share a 5. So 10 is not the greatest common factor.
#check Check yourself
Multiply the factor back into the parentheses. Do you get the first expression?
#sum Remember
- Find the GCF and write it in front.
- Divide each term by it.
- A letter goes in front only if every term has it.`,
  pp: `
# Rules that always hold
Some rules are true for every number. So they are true for letters, too.
- Commutative: a + b = b + a, and ab = ba. The order changes.
- Associative: (a + b) + c = a + (b + c), and the same for ×. The groups change.
- Identity: a + 0 = a and a × 1 = a. Nothing changes.
- Distributive: a(b + c) = ab + ac.
#example Example 1: Which property?
100 + (50 + x) = (100 + 50) + x. The order is the same, only the parentheses move: the **associative property of addition**.
#example Example 2: Order or group?
x + 50 = 50 + x is commutative: the terms change their places. Look at the order first. If it is the same, look at the parentheses.
#example Example 3: Make it short
50 × (4x) = (50 × 4) × x = **200x**. And 60 + (x + 90) = **x + 150**.
#example Example 4: Two rules together
30(x + 0) + 5 + 25: x + 0 is x, and 5 + 25 is 30. So it is **30x + 30**.
#example Example 5: Save work
Find 50 × (a × 20) + 400a + 600a for a = 73. Do not put in 73 at once.
1. 50 × 20 = 1,000, so the first term is 1,000a.
2. 400a + 600a = 1,000a.
3. Together that is 2,000a, and 2,000 × 73 = **146,000**.
#watch Watch out
Subtraction and division have no such rules: 100 − 50 is not 50 − 100.
#check Check yourself
What has changed: the order, the parentheses, or nothing at all?
#sum Remember
- Commutative: order. Associative: groups. Identity: adding 0 or multiplying by 1.
- Distributive: multiply each term.
- The properties can make long expressions short.`,
  am: `
# The distributive property as a picture
A rectangle is cut into two parts. The side on the left is the same for both. The lengths are above. The area of each part is side times length. All parts together are the whole area.
The picture shows 30(4x + 7): the parts are 30 × 4x = 120x and 30 × 7 = **210**. So the whole area is **120x + 210**.
#example Example 1: The sides are missing
The parts have the areas 200n and 300. The side is 100. Then the lengths are 200n ÷ 100 = 2n and 300 ÷ 100 = 3. The model shows **100(2n + 3)**.
#example Example 2: Three parts
The side is 20, and the lengths are 5a, 6b and 15. The areas are 100a, 120b and 300: **100a + 120b + 300**.
#example Example 3: A letter at the side
The side is x, and the lengths are 30x and 40. x × 30x = 30x², because x is there twice as a factor. x × 40 = 40x. The area is **30x² + 40x**.
#example Example 4: A piece is missing
A rectangle is 20 units wide and 6x + 30 units long. A square with sides of 10 units is cut out of it. How great is the area that is left?
1. The whole rectangle: 20(6x + 30) = 120x + 600.
2. The square: 10 × 10 = 100.
3. Left: 120x + 600 − 100 = **120x + 500**.
#watch Watch out
120x and 210 cannot be put together to 330x. One area depends on x, the other one does not.
#check Check yourself
Is each part really side times length? Multiply once more, part by part.
#sum Remember
- Area of a part = side × length above it.
- Whole area = sum of the parts.
- To find a length, divide the area by the side.`,
  af: `
# From the area back to the sides
Now the areas of the parts are known, and the sides are asked for. All parts have the same side on the left. So the side must be a common factor of all the areas.
In the picture the areas are 60x and 210. Their GCF is **30**. So the side can be 30, and the lengths are 60x ÷ 30 = 2x and 210 ÷ 30 = 7. The whole area is **30(2x + 7)**.
#example Example 1: The side is known
The side is 50, and a part has the area 450c. Its length is 450c ÷ 50 = **9c**, because 50 × 9c = 450c.
#example Example 2: Two letters
The areas are 200a and 300b. The GCF is 100. The lengths are 2a and 3b: **100(2a + 3b)**.
#example Example 3: A letter in both parts
The areas are 60mn and 210m. Both have the letter m, so the side can be 30m. The lengths are 2n and 7: **30m(2n + 7)**.
#example Example 4: How long is the upper side?
The areas are 100x, 150y and 250. The side is the greatest whole number that fits, and the lengths have whole numbers, too. How long is the whole upper side for x = 20 and y = 30?
1. The GCF of 100, 150 and 250 is 50.
2. The lengths are 2x, 3y and 5.
3. Put the numbers in: 40 + 90 + 5 = **135**.
#watch Watch out
A common factor of two parts is not enough. It must go into every part of the rectangle.
#check Check yourself
Multiply the side by each length. You must get the areas in the picture.
#sum Remember
- The side is a common factor of all areas.
- Length = area ÷ side.
- Side times the sum of the lengths is the whole area.`,
  lt: `
# Put equal things together
30 apples and 20 apples are 50 apples. In the same way 30x + 20x = **50x**. Terms with the same letter and the same exponent are like terms. Add or subtract their coefficients; the letter stays.
#example Example 1: A term without a number
60n − n = **59n**. n means 1n, so 60 − 1 = 59.
#example Example 2: Two letters and a number
50a + 90b + 30a − 40b + 100: a goes with a, and b goes with b. 50a + 30a = 80a and 90b − 40b = 50b. The result is **80a + 50b + 100**. More is not possible.
#example Example 3: Squares
20x² + 30x + 40x² + 10x = **60x² + 40x**. x² and x are not like terms, just as square tiles and sticks are different things.
#example Example 4: Parentheses first
20(x + 3) + 50x = 20x + 60 + 50x = **70x + 60**. Multiply first, and then combine.
#example Example 5: The third side
A triangle has the perimeter 100x + 90. Two of its sides are 30x + 50 and 45x + 20. How long is the third side?
1. Add the two sides: 30x + 45x = 75x and 50 + 20 = 70. That is 75x + 70.
2. Subtract from the perimeter, term by term: 100x − 75x = 25x and 90 − 70 = 20.
3. The third side is **25x + 20**.
#watch Watch out
30x + 20 is not 50x. A term with x and a number are not like terms.
#check Check yourself
Put in x = 1 before and after. 30 + 20 must be equal to your coefficient.
#sum Remember
- Like terms: same letters with the same exponents.
- Combine the numbers; keep the letters.
- x means 1x.`,
  e1: `
# Equal for every number
Two expressions are equivalent if they have the same value for every number that the letter can be. You can show it with the properties: write both in the shortest way and compare.
#example Example 1: Count
n + n + n + n + 90 is the same as **4n + 90**, because n is added 4 times. It is not n⁴: that would be n × n × n × n.
#example Example 2: Multiply out
Are 50(y + 3) and 50y + 3 equivalent? 50(y + 3) is 50y + 150. So they are not. The 50 must multiply the 3, too.
#example Example 3: One number is not enough
20x + 40 and 60x are both 60 for x = 1. Does that prove anything? Try x = 2: 80 and 120. One different result is enough to say **no**.
#example Example 4: Multiply, then add
20(3p + 4) + 50 = 60p + 80 + 50 = **60p + 130**.
#example Example 5: Which number makes them equivalent?
10(6x + 8) + 40 and 30(2x + ___) are equivalent. What is missing?
1. The first one is 60x + 80 + 40 = 60x + 120.
2. In the second one 30 × 2x = 60x is right already.
3. 30 times the missing number must be 120: 120 ÷ 30 = **4**.
#watch Watch out
The same value for one number does not make two expressions equivalent. They must be equal for all numbers.
#check Check yourself
Put in two different numbers, for example 1 and 10. Are both sides equal both times?
#sum Remember
- Equivalent: equal for every value of the letter.
- Multiply out and combine, then compare.
- One number with different values shows: not equivalent.`,
  e2: `
# Simplify both, then compare
Expressions can look very different and still be equivalent. So simplify each one: multiply out the parentheses, combine the like terms, and write the terms in the same order.
#example Example 1: A pair
30w + 50w and 80w are equivalent. 30w + 50 and 80w are not: 50 is not a like term.
#example Example 2: Two pairs of parentheses
20(p + 4) + 30(p + 2) = 20p + 80 + 30p + 60 = **50p + 140**.
#example Example 3: Who is right?
Kai writes 89n + 40 for 30(3n + 40) − n, and Lea writes 89n + 1,200. Multiply out: 90n + 1,200 − n = **89n + 1,200**. So Lea is right.
#example Example 4: A factor in front
40c + 60d is equivalent to 20(2c + 3d), and to 20(3d + 2c), and to 10(4c + 6d). The order of the terms does not matter.
#example Example 5: Two missing numbers
50(2x + a) + bx and 130x + 200 are equivalent. What is a + b?
1. Multiply out: 100x + 50a + bx.
2. Compare the numbers without x: 50a = 200, so a = 4.
3. Compare the terms with x: 100 + b = 130, so b = 30.
4. a + b = 4 + 30 = **34**.
#watch Watch out
In 90n − n only one n is taken away: 89n. It is not 90.
#check Check yourself
Try both expressions with the same number, and then with another one.
#sum Remember
- Multiply out, combine, compare.
- x-terms with x-terms, numbers with numbers.
- Order does not matter in a sum.`,
  es: `
# Boxes in a strip
A strip model shows an expression as boxes side by side. A box with x is x units long, and a box with 1 is 1 unit long. The length of the strip is the sum of its boxes. The strip in the picture has 2 boxes with x and 3 boxes with 1: **2x + 3**.
#example Example 1: The order does not matter
Move the boxes around. The strip stays equally long. So two strips are equivalent if both have the same number of boxes with x and the same number of boxes with 1.
#example Example 2: Several equal strips
30 strips like the one in the picture are put end to end. That is 30(2x + 3). There are 30 × 2 = 60 boxes with x and 30 × 3 = 90 boxes with 1: **60x + 90**.
#example Example 3: A box with a greater number
One strip is x, x, 40. Another one is x, x, 25 and a box with a question mark. The strips are equally long for every x. Both have 2 boxes with x, so 40 − 25 = **15** is missing.
#example Example 4: Cut a strip
20 equal strips together are 100x + 180 long. From one of them, one box with x and two boxes with 1 are cut off. How long is this strip now?
1. One strip: 100x ÷ 20 = 5x and 180 ÷ 20 = 9. That is 5x + 9.
2. Cut off x + 2: 5x − x = 4x and 9 − 2 = 7.
3. The strip is now **4x + 7** long.
#watch Watch out
A box with x and a box with 1 are not the same. 2x + 3 is not 5x.
#check Check yourself
Count twice: first only the boxes with x, and then only the numbers.
#sum Remember
- Length of a strip: all boxes together.
- Equal strips: number of strips times one strip.
- Same boxes, any order: equivalent.`,
}, {
  pf: { "Example 1: A factor tree": { kind: "tree", nodes: [["1,001", 150, 0], ["7", 90, 1], ["143", 210, 1], ["11", 160, 2], ["13", 260, 2]], links: [[0, 1], [0, 2], [2, 3], [2, 4]] } },
  am: { "The distributive property as a picture": { kind: "amod", side: "30", tops: ["4x", "7"], parts: ["120x", "210"] } },
  af: { "From the area back to the sides": { kind: "amod", side: "30", tops: ["2x", "7"], parts: ["60x", "210"] } },
  es: { "Boxes in a strip": { kind: "xbar", rows: [X3(2, 3)] } },
});
