// Grade 7 Topic 4: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions.
import { intros } from "./build";

export const INTRO4 = intros({
  ev: `
# A number for the letter
An **expression** such as 4x − 9 has no value yet. It gets one when you know x. Write the number in place of the letter, and work it out. A letter right after a number means "times": 4x is 4 × x.
#example Example 1: A negative number
60x − 45 for x = −20. Put −20 in parentheses: 60 × (−20) − 45 = −1,200 − 45 = **−1,245**.
#example Example 2: The letter comes second
50 − 30n for n = 4. Multiply first: 30 × 4 = 120. Then 50 − 120 = **−70**. Do not start with 50 − 30.
#example Example 3: Decimals and fractions
- −5.5a + 1.5 for a = −4: −5.5 × (−4) = 22, and 22 + 1.5 = **23.5**.
- −2/3 y + 1 1/3 for y = 20: −2/3 × 20 = −13 1/3, and −13 1/3 + 1 1/3 = **−12**.
#example Example 4: With parentheses
−20(m + 5) + 45 for m = −13. First the parentheses: −13 + 5 = −8. Then −20 × (−8) = 160, and 160 + 45 = **205**.
#example Example 5: The value is known
The value of −15y + 20 is 95. Which number is y? Go back step by step: −15y is 95 − 20 = 75. So y = 75 ÷ (−15) = −5.
#example Example 6: One number of the expression is covered
For x = −4, the expression 25x + c has the value 30. What is its value for x = 6?
1. For x = −4, 25x is −100. So −100 + c = 30, and c = 130.
2. For x = 6: 25 × 6 + 130 = 150 + 130 = **280**.
There is a shorter way: x grows by 10, so the value grows by 25 × 10 = 250. And 30 + 250 = 280.
#watch Watch out
A minus sign before a negative number: −15 × (−4) is 60, not −60. Put negative numbers in parentheses, and no sign gets lost.
#check Check yourself
Is the number before the letter negative? Then a greater x gives a smaller value.
#sum Remember
- Write the number for the letter, in parentheses if it is negative.
- Parentheses first, then multiply, then add or subtract.
- If the value is known, go back with the opposite steps.`,
  tv: `
# Two letters, two numbers
An expression can have two letters, such as 3a − 5b. Each letter has its own number. Write every number in place of its letter. Two letters side by side are multiplied: 4xy means 4 × x × y.
#example Example 1: Products first
30a − 25b for a = −40 and b = −16. The products are 30 × (−40) = −1,200 and 25 × (−16) = −400. Then −1,200 − (−400) = −1,200 + 400 = **−800**.
#example Example 2: Decimals
1.5x − 4.5y − 20 for x = 4 and y = −12. 1.5 × 4 = 6, and 4.5 × (−12) = −54. So 6 + 54 − 20 = **40**.
#example Example 3: Fractions
3/4 s + 2/5 t for s = −80 and t = 25. 3/4 × (−80) = −60, and 2/5 × 25 = 10. The value is **−50**.
#example Example 4: Parentheses
15(p − q) + 20q for p = 2 and q = −13. First 2 − (−13) = 15. Then 15 × 15 = 225, and 20 × (−13) = −260. The value is 225 − 260 = **−35**.
#example Example 5: Two letters side by side
20mn − 10m for m = −3 and n = 12. 20 × (−3) × 12 = −720, and 10 × (−3) = −30. −720 − (−30) = **−690**.
#example Example 6: Find the second letter first
For y = −15, the value of 12x − 20y is 348. What is the value of xy − x?
1. Put in y: 20 × (−15) = −300, so 12x + 300 = 348.
2. Then 12x = 48, and x = 4.
3. Now xy − x = 4 × (−15) − 4 = −60 − 4 = **−64**.
#watch Watch out
"Minus a negative product" becomes plus. Write one line more, and you will not lose the sign.
#check Check yourself
Count the negative factors in every product. Two make it positive, and one makes it negative.
#sum Remember
- Put the right number in the place of each letter.
- Products first, with their signs, then add or subtract from left to right.
- If one letter is missing but the value is known, find this letter first.`,
  wv: `
# From words to an expression
Look for what repeats. "Each", "every" and "per month" mean: this amount is **multiplied** by the letter. What counts only once is added or subtracted.
#example Example 1: Once, and per month
A pool costs $95 once and $88.40 per month. m months cost **88.40m + 95** dollars.
#example Example 2: The money gets less
A card holds $200. Each trip costs $12.50. After t trips, 200 − 12.50t dollars are left.
#example Example 3: A percent more or less
A school had s students. Now it has 75% more. That is 100% and 75%, so 1.75s. If it had 75% fewer, only 25% would be left: 0.25s. The 75% are a part of s, so s − 75 would be wrong.
#example Example 4: Two prices and a coupon
Adults pay $24 and children $12.50. a adults and c children with a $20 coupon pay 24a + 12.50c − 20 dollars.
#example Example 5: One number depends on another
Mei reads p pages on Monday. On Tuesday Mei reads 30 pages more than 6 times as many: 6p + 30. On both days together that is p + 6p + 30 = **7p + 30**.
#example Example 6: First a percent, then fewer, then a price
A theater had g guests on Friday. On Saturday there were 65% more guests, but 40 of them came free. All the others paid $30. Which expression is the money from Saturday?
1. All guests on Saturday: 1.65g.
2. Guests who paid: 1.65g − 40.
3. Each of them paid $30, so all of it is multiplied: **30(1.65g − 40)**.
Without the parentheses, only 1.65g would be multiplied.
#watch Watch out
"40 fewer than g" is g − 40, not 40 − g. What you take away stands after the minus sign.
#check Check yourself
Put in an easy number, such as 100 for g. Go through the story with it, and then through your expression. Both must give the same.
#sum Remember
- What repeats is multiplied, and what comes once is added.
- p% more: the factor is greater than 1. p% less: it is smaller than 1.
- If a whole sum is multiplied, it needs parentheses.`,
  id: `
# Always the same value
Two expressions are **equivalent** if they have the same value for **every** number. You can change an expression without changing its value:
- Change the order. Each sign stays with its term: 30x − 50 = −50 + 30x.
- Multiply every term in the parentheses by the factor in front (distributive property).
#example Example 1: A negative factor
−30(x − 50): −30 times x is −30x, and −30 times −50 is 1,500. So it is **−30x + 1,500**.
#example Example 2: A decimal factor
0.2(150n + 35): 0.2 × 150 = 30, and 0.2 × 35 = 7. So it is 30n + 7.
#example Example 3: Divide a sum
(21k − 80) ÷ 10: divide every term. 21/10 k − 8 is the same as 2 1/10 k − 8.
#example Example 4: One value is not enough
For x = 2, both 5x + 20 and 25x − 20 have the value 30. Are they equivalent? Try x = 0: 20 and −20. They are not. One number that does not fit is enough to say no. But one number that fits is not enough to say yes.
#example Example 5: A missing number
−15(4x + ___) is the same as −60x − 300. Which number is missing? −15 times this number is −300, so it is −300 ÷ (−15) = 20.
#example Example 6: Two letters are missing
−20(3x + a) + 50 and bx − 130 have the same value for every x. What is a + b?
1. The terms with x must be equal: −20 × 3 = −60, so b = −60.
2. The numbers must be equal, too: −20a + 50 = −130. So −20a = −180, and a = 9.
3. a + b = 9 + (−60) = **−51**.
#watch Watch out
The factor multiplies **every** term, not only the first one. And a negative factor changes all the signs.
#check Check yourself
Put 0 and 1 in place of the letter. Do both expressions give the same?
#sum Remember
- Equivalent: the same value for every number.
- To show it, use the properties.
- To show that it is not so, one number is enough.`,
  pr: `
# Rules that always work
- **Commutative property**: the order can change. 30 + n = n + 30, and 30 × n = n × 30.
- **Associative property**: the parentheses can move. (n + 30) + 40 = n + (30 + 40), and (n × 30) × 40 = n × (30 × 40).
- **Distributive property**: 30(n + 40) = 30n + 1,200.
These rules also work with negative numbers, decimals and letters.
#example Example 1: Which rule is it?
(−35 × n) × 2 = −35 × (n × 2): the order is the same, and only the parentheses have moved. So it is the associative property of multiplication.
#example Example 2: A rule for every step
−40 + (x + 40) = −40 + (40 + x): the order has changed (commutative). = (−40 + 40) + x: the parentheses have moved (associative). = 0 + x = x.
#example Example 3: Put good partners together
(−0.5 × 780) × 200: first −0.5 × 200 = −100. Then −100 × 780 = **−78,000**.
#example Example 4: A sum
−65.3 + 120 + (−34.7): first −65.3 + (−34.7) = −100. Then −100 + 120 = **20**.
#example Example 5: It does not work for − and ÷
n − 30 is not 30 − n, and n ÷ 30 is not 30 ÷ n. But you can add the opposite: n − 30 = n + (−30) = −30 + n.
And with a letter: −5/6 × (k × 120) = (−5/6 × 120) × k = −100k.
#example Example 6: The distributive property backward
What is −46 × 83 + (−46) × 17 + 900?
1. Both products have the factor −46. So write it once: −46 × (83 + 17).
2. 83 + 17 = 100, and −46 × 100 = −4,600.
3. −4,600 + 900 = **−3,700**.
No long multiplication was needed.
#watch Watch out
The commutative property changes the order. The associative property changes only the parentheses. Look closely at what has moved.
#check Check yourself
Look for partners before you calculate: opposites, sums of 10 or 100, products such as 4 × 25.
#sum Remember
- Order: commutative. Parentheses: associative. Factor times a sum: distributive.
- The rules work for + and ×, not for − and ÷.
- The distributive property also works backward.`,
  tl: `
# Tiles for letters and numbers
A blue tile stands for x, and a yellow tile stands for 1. Red tiles are their opposites: −x and −1.
A tile and its opposite make 0. Such a **zero pair** can be taken away, and the value stays the same.
#example Example 1: Read the tiles
12 tiles with x and 15 tiles with −1 show the expression **12x − 15**.
#example Example 2: Take away zero pairs
10 tiles with x, 12 with −1 and 1 with 1: the 1 and one of the −1 make a zero pair. 11 tiles with −1 stay. So it is **10x − 11**.
#example Example 3: Both kinds
13 tiles with −x, 2 with x, 14 with 1 and 1 with −1. Two pairs of x and −x go away, and one pair of 1 and −1. 11 tiles with −x and 13 with 1 are left: **−11x + 13**. That is 24 tiles.
#example Example 4: Add two groups
A is −9x + 2, and B is −4x + 11. Put all tiles together: **−13x + 13**.
#example Example 5: What is missing?
You have 3x + 12 and want −10x + 1. From 3x to −10x you need 13 tiles with −x. From 12 to 1 you need 11 tiles with −1. So add −13x − 11.
#example Example 6: How much is x?
6 tiles with x, 1 with −x, 2 with 1 and 15 with −1 have the value 27 in all. Which number is x?
1. Take away the zero pairs. 5 tiles with x and 13 tiles with −1 are left: 5x − 13.
2. 5x − 13 = 27, so 5x = 27 + 13 = 40.
3. x = 40 ÷ 5 = **8**.
#watch Watch out
An x tile and a −1 tile never make a zero pair. Only opposites do: x and −x, 1 and −1.
#check Check yourself
Count all tiles before and after. Each zero pair takes away two tiles, so the number gets smaller by an even number.
#sum Remember
- Blue x and yellow 1, red −x and −1.
- Zero pairs go away.
- Count the tiles with x first, then the small ones.`,
  sp: `
# Numbers to numbers
To **simplify** an expression means: write it as short as possible, with the same value. Numbers go to numbers, and a letter keeps its factor.
#example Example 1: A sum
−70 + (15x + 120): there is only a plus sign before the parentheses, so leave them out. −70 + 120 = 50. So it is **15x + 50**.
#example Example 2: A product
−15 × 8n: multiply the numbers. −15 × 8 = −120, so it is **−120n**. And −5/6 × 90y = **−75y**.
#example Example 3: Decimals
(4.5k − 12.5) − 9.5: −12.5 − 9.5 = −22. So it is 4.5k − 22. The 4.5k stays alone, because it has a letter.
#example Example 4: Divide every term
(150m − 90) ÷ (−10): 150m ÷ (−10) = −15m, and −90 ÷ (−10) = 9. So it is −15m + 9.
#example Example 5: Multiply first
−30 + 5 × (−9x) − 12: first 5 × (−9x) = −45x. Then −30 − 12 = −42. So it is **−45x − 42**. Do not start with −30 + 5.
#example Example 6: Go back from the simplest form
(ax + b) ÷ (−10) + 25 has the simplest form 13x + 18. What is a + b?
1. The term with x: a ÷ (−10) = 13, so a = −130.
2. The numbers: b ÷ (−10) + 25 = 18. So b ÷ (−10) = −7, and b = 70.
3. a + b = −130 + 70 = **−60**.
#watch Watch out
30x + 50 cannot be made shorter. It is not 80x. A term with a letter and a number alone never go together.
#check Check yourself
Put 1 in place of the letter, before and after. Both values must be equal.
#sum Remember
- Numbers alone go together.
- In a product, multiply the numbers and keep the letter.
- In a division, divide every term.
- Multiply and divide before you add.`,
  ct: `
# Like goes with like
**Like terms** have the same letter: 5x and −8x. Add the numbers in front of the letter, the **coefficients**, and keep the letter. Numbers without a letter are like terms, too.
#example Example 1: A letter and numbers
30x − 24 − 75x + 60: 30 − 75 = −45, and −24 + 60 = 36. So it is **−45x + 36**.
#example Example 2: A letter alone
−25t + 31 + t: t is the same as 1t. −25 + 1 = −24, so it is −24t + 31.
#example Example 3: Two letters
−32p + 15q − 18p − 25q: −32 − 18 = −50, and 15 − 25 = −10. So it is **−50p − 10q**. These two terms stay apart.
#example Example 4: Decimals and fractions
- 7.5n − 20 − 9.5n + 4.5: it is −2n − 15.5.
- 1/3 m + 20 + 1/2 m: 1/3 + 1/2 = 5/6, so it is 5/6 m + 20.
#example Example 5: A missing coefficient, and a value
- 40y + 3 + ___y = 15y + 3: 40 and the missing number make 15. So it is −25.
- What is −12.5x + 30 + 2.5x for x = 6? Simplify first: −10x + 30. Then −60 + 30 = **−30**.
#example Example 6: The value is known
−16k + 45 + 28k − 90 has the value 15. Which number is k?
1. Simplify first: −16 + 28 = 12, and 45 − 90 = −45. So it is 12k − 45.
2. 12k − 45 = 15, so 12k = 15 + 45 = 60.
3. k = 60 ÷ 12 = **5**.
#watch Watch out
The sign in front of a term belongs to it. In 30x − 24 − 75x, the last term is −75x.
#check Check yourself
Put 1 in place of every letter, before and after. Do you get the same value?
#sum Remember
- Add the coefficients, and keep the letter.
- x means 1x, and −x means −1x.
- Different letters stay apart.
- Simplify first, and then put in numbers.`,
  am: `
# A model with signs
In an **area model**, the factor stands at the side, and the terms of the sum stand on top. Every part is **side × top**. All parts together are the product.
#example Example 1: A negative side
Side −20, tops 6x and −35. The parts are −20 × 6x = −120x and −20 × (−35) = 700. The whole is **−120x + 700**.
#example Example 2: A fraction at the side
Side 3/5, tops 50m and −15. The parts are 30m and −9. So 3/5(50m − 15) = 30m − 9.
#example Example 3: Three tops
Side −15, tops 2a, −4b and 20. The parts are −30a, 60b and −300. The whole is **−30a + 60b − 300**.
#example Example 4: Find the mistake
Side −15, tops 10y and −6, and the parts are −150y and −90. The second part is wrong: −15 × (−6) is 90, because equal signs give plus.
#example Example 5: From the model to the product
Side −25, tops 4k and 30: this model stands for −25(4k + 30). The side goes before the parentheses, and the tops go inside.
#example Example 6: How much is x?
Side −12, tops 5x and −20. All parts together have the value −60. Which number is x?
1. The parts are −60x and 240. So −60x + 240 = −60.
2. −60x = −60 − 240 = −300.
3. x = −300 ÷ (−60) = **5**.
Check: 5 × 5 − 20 = 5, and −12 × 5 = −60.
#watch Watch out
Equal signs give plus, and different signs give minus. Look at the side and at the top for each part.
#check Check yourself
Count: there must be as many parts as tops. No top may be forgotten.
#sum Remember
- Part = side × top.
- Add all parts to get the whole.
- A negative side changes the sign of every term.`,
  dp: `
# Everyone gets the factor
To **expand** a product such as 5(x + 8), multiply every term in the parentheses by the factor. This is the distributive property.
#example Example 1: A negative factor
−15(20x − 8): −15 × 20x = −300x, and −15 × (−8) = 120. So it is **−300x + 120**.
#example Example 2: The factor stands behind
(25 − 12n) × (−10): −250 + 120n. It is the same as −10(25 − 12n).
#example Example 3: Only a minus sign
−(30a − 45b + 21): a minus sign alone means times −1. So all signs change: **−30a + 45b − 21**.
#example Example 4: Fractions and decimals
- 2/5(60m − 35) = 24m − 14
- −0.6(50p + 70q) = −30p − 42q
#example Example 5: Find the factor
___(8t − 15) = −160t + 300. Divide a term of the result by the matching term in the parentheses: −160 ÷ 8 = −20. Check it with the other term: −20 × (−15) = 300. So the factor is −20.
#example Example 6: Expand, and then simplify
−15(4x − 6) + 25x − 50
1. Expand: −15 × 4x = −60x, and −15 × (−6) = 90. So it is −60x + 90 + 25x − 50.
2. Put like terms together: −60 + 25 = −35, and 90 − 50 = 40.
3. The simplest form is **−35x + 40**.
The factor −15 belongs only to the parentheses, not to 25x and not to 50.
#watch Watch out
The most frequent mistake is to multiply only the first term. In −15(4x − 6), the −6 gets the factor, too, and its sign changes.
#check Check yourself
Put 1 in place of x. −15(4 − 6) + 25 − 50 = 30 + 25 − 50 = 5, and −35 + 40 = 5. Both are equal.
#sum Remember
- Multiply every term in the parentheses.
- A negative factor changes every sign.
- A minus sign alone means: times −1.
- Expand first, and then put like terms together.`,
  af: `
# From the parts to the product
Now the parts of an area model are known, and you look for the side and the tops. To write a sum as a product is called **factoring**.
- Top = part ÷ side
- Side = part ÷ top
#example Example 1: The tops are missing
Parts −150x and 390, side −30. −150x ÷ (−30) = 5x, and 390 ÷ (−30) = −13. So the product is **−30(5x − 13)**.
#example Example 2: The side is missing
The top is 7n, and its part is −140n. The side is −140 ÷ 7 = −20.
#example Example 3: Side and tops are missing
Parts 210k and −90. Take the greatest number that goes into both as the side: 30. The tops are 7k and −3, and the product is **30(7k − 3)**.
#example Example 4: A decimal or a fraction at the side
Parts 10.5p and 4.5, side 1.5: the tops are 7p and 3, so it is 1.5(7p + 3). With a fraction, multiply by its reciprocal: 12y ÷ 3/4 = 16y.
#example Example 5: Three parts
Parts 75a, −50b and 25, side 25: the tops are 3a, −2b and 1. Do not forget the 1. It is 25(3a − 2b + 1).
#example Example 6: The value of the tops
The parts are 156x and −260. The side is their greatest common factor. All parts together have the value 364. What value do the two tops have together?
1. The greatest common factor of 156 and 260 is 52. So the side is 52.
2. The whole is side × both tops together. So 364 = 52 × tops.
3. 364 ÷ 52 = **7**. The tops are 3x and −5, and together they have the value 7.
You do not even need x.
#watch Watch out
If you take a smaller common factor than the greatest one, the product is right, but there is still a common factor in the tops.
#check Check yourself
Multiply the side by each top. You must get all the parts back, with their signs.
#sum Remember
- Divide each part by the side.
- Use the greatest common factor as the side.
- A negative side changes the sign of every top.`,
  fl: `
# Pull out a factor
To **factor** an expression means to write a sum as a product. It is the distributive property backward.
1. Find the greatest common factor of all terms.
2. Divide every term by it.
3. Write the results in parentheses.
#example Example 1: Three terms
130x − 390y + 260: the greatest common factor is 130. So it is **130(x − 3y + 2)**.
#example Example 2: Take out a negative number
−330x + 150 with the factor −30: −330x ÷ (−30) = 11x, and 150 ÷ (−30) = −5. So it is **−30(11x − 5)**. Every sign has changed.
#example Example 3: Take out a fraction
−3 3/4 n + 2 1/2 with the factor −5/4. Dividing by a fraction is multiplying by its reciprocal: 15/4 × 4/5 = 3, and 5/2 × 4/5 = 2. So it is −5/4(3n − 2).
#example Example 4: Completely?
160p + 240q = 8(20p + 30q). This is true, but 20 and 30 still have the common factor 10. Factored completely, it is **80(2p + 3q)**.
#example Example 5: The factors of a sum
160p + 240q = 80(2p + 3q) has two factors: 80 and 2p + 3q. So 2p + 3q is a factor of the sum, too.
#example Example 6: Use a value that you know
The value of 3x − 8y is 12. What is the value of −60x + 160y + 400?
1. You do not know x and y. But −60x + 160y = −20(3x − 8y).
2. 3x − 8y is 12, so −20 × 12 = −240.
3. −240 + 400 = **160**.
#watch Watch out
If you take out a whole term, a 1 is left, not a 0: 25x + 25 = 25(x + 1).
#check Check yourself
Multiply again. Every term of the sum must come back, with its sign.
#sum Remember
- Take out the greatest common factor.
- With a negative factor, all signs in the parentheses change.
- Factored completely: the terms in the parentheses share only 1.`,
  gf: `
# The greatest one they share
The **greatest common factor** is the greatest number that goes into all the numbers.
#example Example 1: With primes
588 and 504: 588 = 2 × 2 × 3 × 7 × 7, and 504 = 2 × 2 × 2 × 3 × 3 × 7. They share 2 × 2 × 3 × 7 = **84**.
#example Example 2: Step by step
300 and 480: both can be divided by 10, and that gives 30 and 48. Both of these can be divided by 6: 5 and 8. They share nothing more. So it is 10 × 6 = **60**.
#example Example 3: Three numbers
250, 300 and 450: 50 goes into all three, and then 5, 6 and 9 are left. They share only 1, so it is **50**.
#example Example 4: Terms with letters
390xy and 520x: the numbers share 130. Both terms have x, but only one has y. So it is **130x**.
For 200a²b and 300ab³, take each letter as often as it is in the term that has it least: 100ab.
#example Example 5: Which number can it be?
The greatest common factor of 250 and n is 50. Can n be 500? No: 250 goes into 500, so they share 250. Can n be 350? 250 = 50 × 5 and 350 = 50 × 7. Yes.
#example Example 6: Boxes to sell
A baker packs 280 cookies and 350 candies. Every box gets the same, nothing is left, and there are as many boxes as possible. Each box sells for $4.50. How much money is that in all?
1. The number of boxes must go into 280 and 350. The greatest common factor is 70, so there are 70 boxes.
2. 70 × $4.50 = **$315**.
In each box there are 280 ÷ 70 = 4 cookies and 350 ÷ 70 = 5 candies.
#watch Watch out
The greatest common factor is never greater than the smallest of the numbers.
#check Check yourself
Divide all numbers by it. Do the results still share a number greater than 1? Then go on.
#sum Remember
- Use primes, or divide by common factors step by step.
- Letters: only those that are in every term.
- "As many equal groups as possible" asks for the greatest common factor.`,
  sf: `
# Does it go in?
A **factor** of a term goes into it without a remainder. Check two things:
- Does the number go into the number?
- Is each letter in the term, and often enough?
#example Example 1: Factors of a term
100x has the factors 4, 25x and 50. 200 is not a factor, because it is greater than 100. 25x² is not one either, because 100x has only one x.
#example Example 2: Two letters
90xy has the factors 45, 6x, 30y and xy. 7y is not a factor, because 7 does not go into 90.
#example Example 3: Common factors
140m and 210mn: 10, 35 and 70m go into both. 14n goes into 210mn, but not into 140m, because there is no n.
#example Example 4: Factors of a sum
A number is a factor of a sum if it goes into every term. 15x + 300 has the factors 3, 5 and 15. And because 15x + 300 = 15(x + 20), the sum **x + 20** is a factor, too.
#example Example 5: Only one of two sums
Which number goes into 140x + 84, but not into 150x + 90? 4 goes into 140 and 84, but not into 150. So it is 4. The number 2 goes into both sums.
#example Example 6: How many factors?
Which whole numbers are factors of 220x + 330? How many are there?
1. Such a number must go into 220 and into 330. So it must go into their greatest common factor, 110.
2. Find all factors of 110 in pairs: 1 and 110, 2 and 55, 5 and 22, 10 and 11.
3. These are **8** numbers.
#watch Watch out
1 is a factor of everything, and every number is a factor of itself. Do not forget these two when you count.
#check Check yourself
Divide every term by the factor. If you get a fraction or a letter below the line, it is not a factor.
#sum Remember
- Number into number, letter into letter.
- A factor of a sum must go into every term.
- The sum in the parentheses is a factor, too.
- All common factors are factors of the greatest one.`,
  ad: `
# Add whole expressions
To add two expressions, leave out the parentheses, if there is a **plus** sign in front of them. No sign changes. Then put like terms together.
#example Example 1: A letter and numbers
(40x − 90) + (−65x + 30): 40 − 65 = −25, and −90 + 30 = −60. The sum is **−25x − 60**.
#example Example 2: Two letters
(−32m + 15n) + (17m − 40n): −32 + 17 = −15, and 15 − 40 = −25. The sum is **−15m − 25n**.
#example Example 3: Decimals
(9.5y − 20) + (−12y + 7.5): it is −2.5y − 12.5.
#example Example 4: Fractions
(1/3 p − 20) + (1/4 p + 35): 1/3 + 1/4 = 4/12 + 3/12 = 7/12. The sum is 7/12 p + 15.
#example Example 5: What must be added?
What must you add to −20k + 15 to get 5k − 10? Ask for each kind of term: from −20 to 5, it is 25 more. From 15 to −10, it is 25 less. So it is **25k − 25**.
#example Example 6: The third side of a triangle
The perimeter of a triangle is 50x + 14. Two sides are 20x − 9 and 13x + 30. How long is the third side for x = 2?
1. Add the two sides: (20x − 9) + (13x + 30) = 33x + 21.
2. What is missing to 50x + 14? From 33x to 50x, it is 17x. From 21 to 14, it is −7. So the third side is 17x − 7.
3. For x = 2: 17 × 2 − 7 = **27**.
Or work with numbers: for x = 2, the perimeter is 114, and the two sides are 31 and 56. 114 − 31 − 56 = 27.
#watch Watch out
The sign in front of a term goes with it. In (40x − 90), the second term is −90.
#check Check yourself
Put 1 in place of the letters in both expressions, and add the values. Your sum must have the same value.
#sum Remember
- Plus before the parentheses: just leave them out.
- Add like terms only.
- Perimeter: add all sides.
- A missing expression: find each kind of term on its own.`,
  sb: `
# Change all the signs
To subtract an expression, add its **opposite**. The minus sign in front of the parentheses changes the sign of **every** term inside.
#example Example 1: A letter and numbers
(50x + 20) − (80x − 35) = 50x + 20 − 80x + 35 = **−30x + 55**.
#example Example 2: Two letters
(30a − 15b) − (−25a + 40b) = 30a − 15b + 25a − 40b = **55a − 55b**.
#example Example 3: How many more?
After t minutes, Ana has 50t − 20 points and Ben has 35t − 45. Ana's lead is (50t − 20) − (35t − 45) = 50t − 20 − 35t + 45 = 15t + 25. Write Ben's points in parentheses, so that the −45 changes its sign, too.
#example Example 4: A factor in front
10(4n − 3) − 15(2n − 5): multiply first, and take the minus sign with the 15. 40n − 30 − 30n + 75 = 10n + 45.
#example Example 5: The missing expression
(20y + 5) − (___) = 45y − 10. Which expression is subtracted? It is the first one minus the result: 20y + 5 − 45y + 10 = −25y + 15.
#example Example 6: Parentheses in parentheses
A = 20x − 15, B = −30x + 12, and C = 25x − 40. Which expression is A − (B − C)?
1. First the parentheses: B − C = −30x + 12 − 25x + 40 = −55x + 52.
2. Then A − (B − C) = 20x − 15 + 55x − 52.
3. Like terms together: **75x − 67**.
There is another way: A − (B − C) is the same as A − B + C. C is subtracted twice, and so it is added.
#watch Watch out
(50x + 20) − (80x − 35) is not 50x + 20 − 80x − 35. The second sign changes, too.
#check Check yourself
Put 1 in place of x: 70 − 45 = 25, and −30 + 55 = 25. Both are equal.
#sum Remember
- Minus before the parentheses: change every sign inside.
- Then put like terms together.
- "How many more": the first expression minus the second one, in parentheses.`,
  ew: `
# Two ways to say it
The same amount can be written in different ways, and every way tells something else.
#example Example 1: Price and tax
A price p with 8% tax is p + 0.08p. That is 1p + 0.08p = **1.08p**. The first way shows the tax. The second way shows that you can multiply only once.
#example Example 2: A sale
A price p with 45% off is p − 0.45p = 0.55p. So you pay 55%. And if somebody shows you 1.45p, the price is 45% **more** than before.
#example Example 3: Many people
20 friends each buy a ticket for t dollars and a snack for $4. 20(t + 4) adds first for each one. 20t + 80 adds all tickets and all snacks. Both are right.
#example Example 4: A perimeter
A picture is w wide and 7w − 15 high. The distance around it is 2w + 2(7w − 15) = 2w + 14w − 30 = **16w − 30**.
#example Example 5: Is this right?
A club buys n shirts for $25 each, pays $5 for each print, and gets $60 off in all. Mei writes 30(n − 60). Ben writes 25n + 5(n − 12). Expand both: 30n − 1,800, and 25n + 5n − 60 = 30n − 60. Ben is right, because the $60 come off only once.
#example Example 6: Three changes
A store pays c dollars for a sofa and adds 90%. In a sale, it takes 30% off this price. Then a 10% tax is added. By what percent is the last price greater than c?
1. The factors are 1.9 and 0.7 and 1.1.
2. 1.9 × 0.7 = 1.33, and 1.33 × 1.1 = 1.463. So the last price is 1.463c.
3. 1.463 is 1 + 0.463. So it is **46.3%** greater.
The percents cannot just be added, because each one is taken from another price.
#watch Watch out
g + 0.04 is not g plus 4%. The 4% are a part of g: 0.04g.
#check Check yourself
Put 100 in place of the price, and go through the story step by step.
#sum Remember
- p% more: multiply by 1 plus the percent. p% less: multiply by 1 minus the percent.
- Expand both expressions to see if they are the same.
- Several percents one after the other: multiply the factors.`,
});
