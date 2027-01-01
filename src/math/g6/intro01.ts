// Grade 6 Topic 1: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";

export const INTRO1 = intros({
  as: `
# Line up the points
A digit is worth what its place says. In 3.52 the 5 means five tenths, and in 0.145 the 4 means four hundredths. You can only add or subtract digits of the same place: tenths with tenths, hundredths with hundredths.
So write the numbers under each other with the decimal points in one line. If one number has fewer places, write zeros at its end. They do not change its value: 7.2 is the same as 7.200.
#example Example 1: Add
What is 12.7 + 3.485?
1. Give both numbers three places: 12.700 and 3.485.
2. Add as with whole numbers, from right to left.
3. Put the point under the other points: **16.185**.
#example Example 2: Subtract from a short number
What is 15 − 0.0008? Write 15 as 15.0000. Now there are four places to regroup, and the answer is **14.9992**.
Never just bring down the last digits of the number you take away. They must be subtracted from zeros.
#example Example 3: More than one step
In 20 − (4.5 − 1.25) the parentheses come first: 4.5 − 1.25 = 3.25. Then 20 − 3.25 = **16.75**.
Without parentheses, work from left to right.
#example Example 4: Go back to the start
A missing number is found with the opposite operation. If a number minus 2.4 is 6.15, the number is 6.15 + 2.4 = **8.55**.
This also repairs mistakes. Someone should add 2.4 to a number, but takes it away and gets 6.15. First go back to the number: 8.55. Then do what was asked: 8.55 + 2.4 = **10.95**. So 2.4 was added two times in all.
#watch Watch out
If you line up the last digits instead of the points, you add tenths to hundredths. Then the answer is far too great or too small.
#check Check yourself
Round both numbers and estimate. 12.7 + 3.485 must be close to 13 + 3, so 16.185 is possible and 4.755 is not.
#sum Remember
- Points under points, zeros at the end.
- Parentheses first, then from left to right.
- The opposite operation takes you back.`,
  md: `
# Multiply first, place the point later
Multiply decimals as if they were whole numbers. Then count the decimal places of both factors together. The product has just as many.
Why does this work? 0.3 is 3 tenths and 0.07 is 7 hundredths. Tenths of hundredths are thousandths, so the product is 21 thousandths: 0.021. One place and two places make three places.
#example Example 1: Write zeros in front
What is 0.0011 × 0.11?
1. Without points: 11 × 11 = 121.
2. Places: 4 and 2, together 6.
3. 121 has only three digits, so write zeros in front: **0.000121**.
#example Example 2: The same product in another form
Make one factor 10 times as great and the other one 10 times as small. The product stays the same: 1.1 × 0.013 = 11 × 0.0013. Both are **0.0143**.
#example Example 3: A power
The exponent tells how many equal factors there are: 1.1³ = 1.1 × 1.1 × 1.1 = **1.331**. It does not mean 3 times 1.1.
#example Example 4: A factor changes
In 11 × 0.9 the factor 11 is changed to 13. By how much does the product grow?
You do not need both products. There are 2 more times 0.9: 2 × 0.9 = **1.8**. The change of the factor is multiplied by the other factor.
#watch Watch out
A factor less than 1 makes a number smaller. So a product can be less than one factor, or even less than both of them: 0.5 of a half is only a quarter.
#check Check yourself
Estimate with easy numbers. 2.9 × 4.1 is about 3 × 4, so the product must be near 12, not near 1.2 or 120.
#sum Remember
- Multiply without the points, then count the places of both factors.
- Too few digits? Zeros in front.
- Parentheses and powers come first.`,
  aw: `
# Plan the steps
A story about money or lengths often hides two or three steps. Before you calculate, say in your own words what is asked. Then look for these signs:
- equal parts again and again: multiply,
- amounts put together: add,
- what is left, the change, a difference: subtract.
#example Example 1: Change
Mia buys 3 caps at $11.50 each and a scarf for $9. Mia pays with two bills of $50, so with $100.
1. The caps: 3 × $11.50 = $34.50.
2. Everything: $34.50 + $9 = $43.50.
3. The change: $100 − $43.50 = **$56.50**.
#example Example 2: Something grows or melts
A candle is {30|12} {centimeters|inches} tall and loses {1.1|0.3} {centimeters|inches} an hour. After {11|13} hours it has lost {12.1|3.9} {centimeters|inches}, and **{17.9|8.1}** {centimeters|inches} are left.
#example Example 3: Extra pay
A job pays $20 an hour, and 1.5 times as much after the 5th hour. An hour of extra time pays $30. So 7 hours pay 5 times $20 and 2 times $30: **$160**.
#example Example 4: Around and inside
For a floor or a garden, multiply length and width. To take out a pond, subtract its area. For a fence, add all four sides instead.
A yard is {12|20} {meters|yards} long and {7.5|11.5} {meters|yards} wide. The fence costs $5 a {meter|yard}. A gate of {2|3} {meters|yards} costs $70 and needs no fence.
1. All the way around: 2 × ({12|20} + {7.5|11.5}) = {39|63} {meters|yards}.
2. Without the gate: {37|60} {meters|yards}.
3. Fence and gate: {37|60} × $5 + $70 = **{$255|$370}**.
#watch Watch out
Do not stop after the first steps. Is the question about the cost or about the change? About the whole distance or the last day?
#check Check yourself
Round every number and go through the story again. The estimate must be close to your answer.
#sum Remember
- Write down what every step gives.
- Areas are products, a way around is a sum.
- Read the question once more at the end.`,
  gr: `
# One whole is 100 small squares
On a decimal grid one big square is 1 whole. It has 10 columns and 10 rows. One column is one tenth, one row is one tenth, and one small square is one hundredth.
To show a product, go to the right for the first factor and down for the second one. The rectangle in between is the product.
#example Example 1: 1.1 × 1.1
The rectangle is 11 columns wide and 11 rows tall. That is 11 × 11 = 121 small squares, and 121 hundredths are **1.21**.
#example Example 2: The four parts
Look at the colors of the same rectangle.
- Blue: the whole square, 1 × 1.
- Orange: the column beside it, 0.1 wide and 1 tall.
- Yellow: the row below it, 1 wide and 0.1 tall.
- Green: the corner, 0.1 wide and 0.1 tall, one hundredth.
Together: 1 + 0.1 + 0.1 + 0.01.
#example Example 3: From squares back to a side
A rectangle covers 253 small squares and is 1.1 wide. 1.1 means 11 columns. 253 squares in 11 columns make 23 rows, so it is **2.3** tall.
#example Example 4: The rectangle grows
The same rectangle is made 0.3 taller. That is 3 more rows, and each row has 11 small squares: 33 more. Now it covers 253 + 33 = **286** small squares.
#watch Watch out
The corner is tenths by tenths. 0.3 by 0.4 is 12 small squares, and that is 0.12, not 1.2. And do not forget the parts beside and below the whole squares.
#check Check yourself
Count the whole squares first. A rectangle of 1.1 by 1.1 is a little more than 1 whole, so 1.21 is possible and 12.1 is not.
#sum Remember
- Columns times rows gives the small squares.
- 100 small squares make 1 whole.
- Four parts make the product.`,
  pt: `
# Use a product you know
If you know a product of whole numbers, you know many products of decimals, too. The digits stay the same. Only the decimal point moves.
Every factor that is made 10 times as small makes the product 10 times as small. So count the decimal places of both factors together: the product has just as many.
#example Example 1: Place the point
You know that 111 × 11 = 1,221. Find 1.11 × 0.11.
The factors have 2 and 2 places, 4 in all: **0.1221**.
#example Example 2: A missing factor
111 × 11 = 1,221, and 11.1 times a number is 12.21. The product has two places and 11.1 has one. So the other factor has one place: **1.1**.
#example Example 3: Zeros at the end
0.5 times 0.12 has three places: 0.060. The zero at the end is usually dropped: 0.06. Now only two places are written, but the third one was counted. So look at the whole-number product: does it end in 0?
#example Example 4: How far off?
Someone writes 0.01221 for 11.1 × 1.1. The right product is 12.21. The point is three places off, and every place is a factor of 10: the right product is **1,000** times as great.
#example Example 5: Two products at once
Use 111 × 11 = 1,221 for 11.1 × 0.11 + 1.11 × 11. The first product has 3 places: 1.221. The second one has 2 places: 12.21. Together **13.431**.
#watch Watch out
Count the places in the factors, not the digits. 0.11 has two places, and 11.1 has only one.
#check Check yourself
An estimate finds the right place for the point. 1.11 × 0.11 is about a tenth of 1, so 0.1221 is right and 1.221 is not.
#sum Remember
- Same digits, another point.
- Add the places of the factors.
- One place is a factor of 10, two places a factor of 100.`,
  es: `
# Close enough
An estimate is a quick answer that is close to the exact one. Use it when "about" is enough, or to see if an exact answer can be right.
Round every number to the same place: to tens, to whole numbers, or to tenths. Look at the digit after that place. 5 or more rounds up, less than 5 rounds down. Then add or subtract the rounded numbers.
#example Example 1: To the nearest ten
11,004.9 + 10,995.2 is about 11,000 + 11,000 = **22,000**.
#example Example 2: Too great or too small?
In a sum it is easy: both numbers rounded up make the estimate too great, both rounded down make it too small.
In a difference, take care with the second number. 50.3 − 19.8 is about 50 − 20 = **30**. The first number was made smaller, and more was taken away. So 30 is less than the exact answer.
#example Example 3: How far off?
99.8 + 49.7 is estimated as 100 + 50. The first number was rounded up by 0.2 and the second one by 0.3. So the estimate is **0.5** too great.
#example Example 4: What was the number before?
A number with two decimal places is rounded to the whole number 100. What can it have been? The least one is 99.50, and the greatest one is 100.49. All numbers between them round to 100, too.
Two such numbers are rounded to 100 and 90. For the greatest possible difference, take the greatest first number and the least second number: 100.49 − 89.50 = **10.99**.
#watch Watch out
Look only at the digit right after the place. 3.449 rounds to 3, not to 4, even if the 9 is large.
#check Check yourself
Is your estimate easy to work out in your head? If not, round to a greater place.
#sum Remember
- Same place for all numbers.
- 5 or more up, less than 5 down.
- To make a difference great, take away little.`,
  dq: `
# Go on after the point
If a division leaves a remainder, you can go on. Write a decimal point and zeros after the dividend. The remainder is changed into tenths, then into hundredths, and so on.
A fraction is a division, too: 3/200 means 3 ÷ 200.
#example Example 1: A remainder becomes a decimal
What is 1,003 ÷ 200?
1. 200 goes into 1,003 five times, remainder 3.
2. 3 are 30 tenths: 0 each. 300 hundredths: 1 each, remainder 100.
3. 100 hundredths are 1,000 thousandths: 5 each.
So the quotient is **5.015**.
#example Example 2: The first number is smaller
3 ÷ 200 = **0.015**. Each of 200 people gets less than one cake if there are only 3 cakes. So the quotient must be less than 1.
#example Example 3: It never ends
1 ÷ 3 = 0.333… goes on forever. To round to hundredths, find three places. The third one is 3, so round down: **0.33**.
#example Example 4: A wrong way
Someone divides 1,003 by 200, gets 5, remainder 3, and writes 5.3. How far is that from the right quotient? 5.3 − 5.015 = **0.285**.
The remainder 3 does not mean 3 tenths. It means 3 things that must still be shared by 200.
#watch Watch out
The remainder is never just written after the point. Divide it by the divisor: remainder 9 and divisor 200 give 9 ÷ 200 = 0.045.
#check Check yourself
Multiply back: 5.015 × 200 = 1,003.
#sum Remember
- Write zeros and go on dividing.
- A fraction is numerator divided by denominator.
- For rounding, find one place more than you need.`,
  dd: `
# Make the divisor a whole number
Dividing by a whole number is easy. So change the question: multiply both numbers by 10, by 100 or by 1,000, until the divisor is whole. The quotient stays the same.
Why? 6 cakes for 2 people are as much for each as 60 cakes for 20 people.
#example Example 1: Move both points
What is 0.143 ÷ 0.11? Move both points two places to the right: 14.3 ÷ 11 = **1.3**.
#example Example 2: You need zeros
What is 11 ÷ 0.004? The divisor has three places. Move both points three places and write zeros: 11,000 ÷ 4 = **2,750**.
The answer is much greater than 11, because very many small parts of 0.004 fit into 11.
#example Example 3: Find the missing number
A number divided by 0.11 is 20. Multiply back: 20 × 0.11 = **2.2**.
#example Example 4: The same number, another divisor
A number divided by 0.11 is 20. What do you get if you divide the same number by 0.05?
1. Find the number first: 2.2, as above.
2. Divide it by the new divisor: 2.2 ÷ 0.05 = 220 ÷ 5 = **44**.
#watch Watch out
Move both points the same number of places. If you move only the point of the divisor, the quotient is 10, 100 or 1,000 times too small or too great.
#check Check yourself
Is the divisor less than 1? Then the quotient must be greater than the dividend. The smaller the divisor, the greater the quotient. Then multiply back: 1.3 × 0.11 = 0.143.
#sum Remember
- Both points, the same number of places.
- Parentheses first.
- For hundredths, find three places and round.`,
  dw: `
# Multiply or divide?
Look for the price or the amount for one.
- You know it for one and want many: multiply.
- You know it for many and want one: divide.
- How many small parts fit into a length? That is a division, too.
#example Example 1: The price for one
{1.1|1.3} {kilograms|pounds} of cheese cost {$22|$19.50}. One {kilogram|pound} costs {$22 ÷ 1.1 = **$20**|$19.50 ÷ 1.3 = **$15**}.
#example Example 2: First one, then many
A snail robot goes {3.3|4.2} {meters|yards} in 1.5 minutes. How far does it go in 11 minutes?
1. In one minute: {3.3|4.2} ÷ 1.5 = {2.2|2.8} {meters|yards}.
2. In 11 minutes: 11 × {2.2|2.8} = **{24.2|30.8}** {meters|yards}.
#example Example 3: Which bag is the best buy?
Do not look at the price of the bag alone. Work out the price of one {kilogram|pound} for every bag, and compare these.
#example Example 4: Two prices
In one store, {2.5|3.5} {kilograms|pounds} of beans cost {$11|$14}. In another store, {1.5|2.5} {kilograms|pounds} of the same beans cost {$7.50|$11.25}. How much cheaper are 11 {kilograms|pounds} at the first store's price?
1. First store: {$11 ÷ 2.5 = $4.40|$14 ÷ 3.5 = $4} for one {kilogram|pound}.
2. Second store: {$7.50 ÷ 1.5 = $5|$11.25 ÷ 2.5 = $4.50} for one {kilogram|pound}.
3. The difference for one is {$0.60|$0.50}, and for 11 it is {11 × $0.60 = **$6.60**|11 × $0.50 = **$5.50**}.
#example Example 5: An edge around a field
You know the area and one side. Divide to find the other side. Then add all four sides to get the way around.
#watch Watch out
A greater bag often costs more, but less for one {kilogram|pound}. And the area is not the way around.
#check Check yourself
Go back with the opposite operation: {1.1 × $20 = $22|1.3 × $15 = $19.50}.
#sum Remember
- Find one first.
- Then multiply by how many you need.
- Estimate to see if the answer makes sense.`,
  fm: `
# Divide out first
To multiply fractions, multiply the numerators and multiply the denominators. Often the work is easier if you divide out common factors first. A numerator and a denominator may be divided by the same number, even if they belong to different fractions.
You do not need a common denominator for a product. You need one only for a sum or a difference.
#example Example 1: Divide out
What is 17/19 × 38/51?
1. 17 and 51 share 17: write 1 and 3.
2. 19 and 38 share 19: write 1 and 2.
3. Multiply what is left: 1 × 2 = 2 and 1 × 3 = 3. The product is **2/3**.
#example Example 2: A power
(2/11)² means 2/11 × 2/11 = **4/121**. Both numbers are squared, the numerator and the denominator.
#example Example 3: Products come first
In 1/11 + 2/11 × 1/2 multiply first: 2/11 × 1/2 = 1/11. Then add: 1/11 + 1/11 = **2/11**.
#example Example 4: The missing fraction
2/11 times a fraction is 6/143. Look at the numerators: 2 times 3 is 6. Look at the denominators: 11 times 13 is 143. The fraction is **3/13**.
If the numbers do not fit at once, divide: 6/143 ÷ 2/11 is the same as 6/143 × 11/2.
#example Example 5: Two factors, one after the other
A fraction is multiplied by 2/11, and the result by 1/3. In the end there is 2/143. Put the two factors together first: 2/11 × 1/3 = 2/33. Now ask: which fraction times 2/33 is 2/143? It is 33/143, and that is **3/13**.
#watch Watch out
Divide out only between a numerator and a denominator, never between two numerators. And never across a plus or minus sign.
#check Check yourself
If both fractions are less than 1, the product is less than each of them.
#sum Remember
- Numerator times numerator, denominator times denominator.
- Common factors out first.
- Products before sums.`,
  mm: `
# Write each number as one fraction
A mixed number is a sum: 2 3/4 means 2 and 3/4. So first write it as one fraction. Multiply the whole number by the denominator and add the numerator: 2 × 4 + 3 = 11, so 2 3/4 is 11/4.
Then multiply as usual, and write the answer as a mixed number again.
#example Example 1: Two mixed numbers
What is 1 1/13 × 1 1/13? 14/13 × 14/13 = 196/169, and that is **1 27/169**.
#example Example 2: The square of a mixed number
A square has sides of 10 1/2 units. Its area is 10 1/2 times 10 1/2: 21/2 × 21/2 = 441/4, and that is **110 1/4** square units. Do not multiply by 2. The exponent 2 tells how many factors there are.
#example Example 3: What was forgotten?
Someone multiplies 11 1/2 by 20 1/3 and writes 220 1/6. That is only whole times whole and fraction times fraction. Two parts are missing:
- 11 × 1/3 = 3 2/3
- 1/2 × 20 = 10
Together **13 2/3** must be added.
#example Example 4: The sides grow
A square has sides of 10 1/2 units. Each side is made 1/2 unit longer. By how much does the area grow?
1. Before: 110 1/4 square units.
2. Now the sides are 11 units long: 11 × 11 = 121.
3. The difference: 121 − 110 1/4 = **10 3/4** square units.
#watch Watch out
The area does not grow by 1/2 times 1/2 only. Two long strips are added, too, and a small corner.
#check Check yourself
1 1/13 is a little more than 1. So its square is a little more than 1, too. For 2 3/4 times 5 1/3 the answer must lie between 2 × 5 and 3 × 6.
#sum Remember
- First one fraction each, then multiply.
- Every part of one number meets every part of the other.
- Parentheses first.`,
  fw: `
# A part of a part
The word "of" after a fraction means multiply. 3/11 of 1/13 of a cake is 3/11 × 1/13 = **3/143** of the cake.
If a part is gone, you can work with the part that is left at once. When 2/13 are gone, 11/13 are left.
#example Example 1: What is left
A barrel holds {14 1/2|19 1/2} {liters|gallons}, and 2/13 of it is used. 11/13 is left: {14 1/2|19 1/2} × 11/13 = **{12 7/26|16 1/2}** {liters|gallons}.
#example Example 2: Each hour, each {meter|yard}
A walker goes 3 1/3 {kilometers|miles} an hour. In 2 1/5 hours that is 10/3 × 11/5 = **7 1/3** {kilometers|miles}. A price for one square {meter|yard} works the same way: first find the area, then multiply by the price.
#example Example 3: An area with a hole
Multiply the two sides of the large rectangle. Multiply the sides of the piece that is cut out. Then subtract the second area from the first one.
#example Example 4: Two parts, one after the other
A tank holds {65|78} {liters|gallons}. On Monday 2/13 of the water is used, and on Tuesday 3/11 of the rest. How much is left?
1. After Monday 11/13 is left: {65 × 11/13 = 55|78 × 11/13 = 66}.
2. Tuesday takes 3/11 of these {55|66}, not of {65|78}. So 8/11 of them is left.
3. {55|66} × 8/11 = **{40|48}** {liters|gallons}.
#watch Watch out
"3/11 of the rest" is not 3/11 of the whole. Do not add the two fractions: they belong to different amounts.
#check Check yourself
Is the answer the part, or what is left? Put both together: they must make the whole again.
#sum Remember
- "Of" means multiply.
- Gone 2/13, left 11/13.
- Write mixed numbers as one fraction first.`,
  mo: `
# Columns and rows
Draw a square. It is 1 whole. Cut it into columns for the first fraction and into rows for the second one. Shade both. Where the two colors meet, the square turns green. The green part is the product.
- Blue and green columns: the first fraction.
- Yellow and green rows: the second fraction.
- White: in neither of them.
#example Example 1: 2/3 × 1/2
3 columns and 2 rows make 6 small parts. 2 columns and 1 row meet in 2 green parts. The product is 2 of 6 parts, and that is **1/3**.
#example Example 2: The other colors
In the picture, the blue part is 2 columns wide and the other row tall: 2/3 × 1/2 again. The white part is 1 column and 1 row: 1/3 × 1/2 = **1/6**.
#example Example 3: Count the small parts
A square is cut into 22 columns and 26 rows. 10/11 of the columns are blue, and 3/13 of the rows are yellow.
1. Blue columns: 10/11 of 22 is 20.
2. Yellow rows: 3/13 of 26 is 6.
3. Both colors: 20 × 6 = **120** small parts.
#example Example 4: Exactly one color
How many small parts of this square have only one color?
1. Only blue: 20 columns, and 20 rows without yellow: 20 × 20 = 400.
2. Only yellow: 6 rows, and 2 columns without blue: 6 × 2 = 12.
3. Together **412** small parts.
#watch Watch out
One small part is a part of one whole square. If a fraction is greater than 1, the picture goes on into the next square, but the denominator stays the same.
#check Check yourself
All colors together make the whole: green, only blue, only yellow and white.
#sum Remember
- Columns times rows gives all small parts.
- Green is the product.
- Simplify at the end.`,
  ep: `
# About how much?
Mixed numbers are hard to multiply in your head. Whole numbers are easy. So round each mixed number to the nearest whole number. A fraction part of one half or more rounds up, a smaller one rounds down.
#example Example 1: Nearest whole numbers
2 1/10 × 110 9/10 is about 2 × 111 = **222**.
#example Example 2: Close to one half
10/21 is almost one half. 10/21 × 200 3/10 is about half of 200: **100**.
#example Example 3: Too great or too small?
If both factors are rounded up, the estimate is too great. If both are rounded down, it is too small. If one goes up and the other goes down, you cannot tell at once.
#example Example 4: Between two products
2 1/10 is between 2 and 3. 110 9/10 is between 110 and 111. So the exact product lies between 2 × 110 = 220 and 3 × 111 = 333.
The two products are 333 − 220 = **113** apart. That is a wide gap, so the nearest whole numbers give a better estimate.
#example Example 5: Which one can it be?
Four answers are given, and only one of them fits an estimate. Estimate first. Then look for the number that is close to it. You do not have to work out the exact product.
#watch Watch out
Do not drop the fraction part of both numbers. 7 9/10 is almost 8, not 7.
#check Check yourself
Your estimate must lie between the two products from Example 4.
#sum Remember
- One half or more rounds up.
- Both up: too great. Both down: too small.
- Lower numbers together, upper numbers together: the exact product is in between.`,
  am: `
# Four parts of a rectangle
Draw a rectangle as wide as the first mixed number and as tall as the second one. Cut both sides into the whole number and the fraction. Now there are four parts:
- Blue: whole × whole.
- Orange: the first fraction × the other whole number.
- Yellow: the first whole number × the other fraction.
- Green: fraction × fraction.
The product is the sum of all four parts.
#example Example 1: Find the four parts
For 2 1/2 × 1 1/3 the parts are 2, 1/2, 2/3 and 1/6. Write them with the same denominator: 12/6, 3/6, 4/6 and 1/6. Together 20/6, and that is **3 1/3**.
#example Example 2: Count small parts
In the same picture, one big square has 2 columns and 3 rows, so 6 small parts. Each one is 1/6 of a whole. The rectangle is 5 columns wide and 4 rows tall: 20 parts of 1/6.
#example Example 3: One part is missing
An area model for 11 1/2 × 10 1/5 has the parts 110, 5 and 1/10. Which one is missing? Blue, orange and green are there. Yellow is 11 × 1/5 = **2 1/5**.
#example Example 4: From the parts back to the sides
The first number is 11 and a fraction. Blue is 110, orange is 5, and yellow is 2 1/5. How much is green?
1. Blue is 11 × the other whole number. 110 ÷ 11 = 10, so that number is 10.
2. Orange is the first fraction × 10. 5 ÷ 10 = 1/2.
3. Yellow is 11 × the other fraction. 2 1/5 ÷ 11 = 1/5.
4. Green is 1/2 × 1/5 = **1/10**.
#watch Watch out
A small part is a fraction of one big square, not of all the big squares together.
#check Check yourself
The product must be greater than the blue part alone, but not much.
#sum Remember
- Two sides, two pieces each: four parts.
- Every part is its width times its height.
- Add all four.`,
  wm: `
# How many fit?
A division by a fraction asks: how many times does it fit? Look at the picture. The line is 2 long, and every hop is 2/5. Count the hops: 5. So 2 ÷ 2/5 = **5**.
#example Example 1: Small parts and hops
How many hops of 2/11 make 2 wholes? 2 wholes are 22 parts of 1/11. Each hop takes 2 parts. 22 ÷ 2 = **11** hops.
#example Example 2: The last hop is too long
Hops of 4/5 go toward 2. That is 10 parts, and each hop takes 4. Two hops take 8 parts, and 2 parts are left. They are 2 of the 4 parts of a hop: 2/4, or one half. So 2 ÷ 4/5 is **2 1/2**.
As a length, the rest is 2/5 of a whole. As a part of a hop, it is one half.
#example Example 3: Share a fraction
4/5 of a square is shared by 3 friends. Cut it into 3 equal rows. The whole square now has 5 × 3 = 15 small parts, and one row has 4 of them. Each friend gets **4/15**.
#example Example 4: How far is it still?
Hops of 2/11 start at 0 and go toward 3. After 13 hops, how far is it still?
1. 13 hops of 2/11 are 26/11, or 2 4/11.
2. 3 − 2 4/11 = **7/11**.
#watch Watch out
"How many hops?" and "how far?" are two questions. Say whether you count hops or measure a length. If you count full shares of bread, the rest can be told in two ways: as a part of a loaf, or as a part of a share.
#check Check yourself
Small hops, many of them: if the hop is shorter than 1, the number of hops is greater than the length of the way.
#sum Remember
- Count hops, not small parts.
- Compare the rest with one hop.
- A fraction shared by a whole number gets smaller.`,
  wf: `
# Turn the divisor around
One hop of 1/4 fits into 1 whole 4 times. So dividing by 1/4 is the same as multiplying by 4. A hop of 3/4 is 3 times as long, so it fits only a third as often. Dividing by 3/4 is multiplying by 4/3.
The turned fraction is called the reciprocal. So: to divide, multiply by the reciprocal of the divisor.
#example Example 1: Whole number by fraction
100 ÷ 10/13 = 100 × 13/10 = **130**.
#example Example 2: Fraction by whole number
A whole number has the denominator 1, so 20 is 20/1, and its reciprocal is 1/20. 10/13 ÷ 20 = 10/13 × 1/20 = **1/26**.
#example Example 3: Two divisions
Work from left to right: 100 ÷ 10/13 ÷ 26 = 130 ÷ 26 = **5**.
#example Example 4: One step instead of two
A number is divided by 10/13, and the result is divided by 1/2. Which one number could you multiply by instead?
1. Dividing by 10/13 is multiplying by 13/10.
2. Dividing by 1/2 is multiplying by 2.
3. Together: 13/10 × 2 = **2 3/5**.
#example Example 5: Find the first number
A number divided by 10/13 is 26. Multiply back: 26 × 10/13 = **20**.
#watch Watch out
Turn around only the second number, the divisor. 10/13 ÷ 20 is not 13/10 times 20.
#check Check yourself
Is the divisor less than 1? Then the quotient is greater than the first number, because many small parts fit. Is the divisor greater than 1? Then the quotient is smaller.
#sum Remember
- Divide means: multiply by the reciprocal.
- Only the divisor is turned around.
- From left to right.`,
  rc: `
# Two numbers with the product 1
Two numbers are reciprocals of each other if their product is 1. Turn a fraction around, and you have its reciprocal: 11/13 × 13/11 = 1.
#example Example 1: Other kinds of numbers
First write the number as one fraction.
- The whole number 11 is 11/1. Its reciprocal is 1/11.
- 1.3 is 13/10. Its reciprocal is **10/13**.
- 2 3/11 is 25/11. Its reciprocal is **11/25**.
The number 0 has no reciprocal, because 0 times any number is 0, never 1.
#example Example 2: Greater and smaller
The greater a number, the smaller its reciprocal. 11 is greater than 10, so 1/11 is less than 1/10. A number less than 1 has a reciprocal greater than 1.
#example Example 3: First work out, then turn around
For the reciprocal of a sum or a product, find the result first. 2/11 + 3/11 = 5/11, so the reciprocal of this sum is 11/5, or **2 1/5**.
#example Example 4: Turn around, add, turn around again
Add the reciprocals of 11 and 2 1/5. What is the reciprocal of the sum?
1. The reciprocal of 11 is 1/11.
2. 2 1/5 is 11/5, and its reciprocal is 5/11.
3. The sum: 1/11 + 5/11 = 6/11.
4. Turned around: 11/6, or **1 5/6**.
#watch Watch out
You cannot turn around each number of a sum and then add. The reciprocal of 2/11 + 3/11 is not 11/2 + 11/3. And do not mix it up with the number you must add to get 1: for 10/13 that is 3/13, but the reciprocal is 13/10.
#check Check yourself
Multiply the number by its reciprocal. You must get 1.
#sum Remember
- One fraction first, then turn it around.
- Number × reciprocal = 1.
- Great number, small reciprocal.`,
  fo: `
# How often does one fit into the other?
9/11 ÷ 3/11 asks: how many times do 3 elevenths fit into 9 elevenths? 9 parts ÷ 3 parts = **3**. The parts have the same size, so you only divide how many there are.
#example Example 1: Parts of the same size
For 3/4 ÷ 1/8 look at the two strips. 3/4 is the same as 6/8. So 6 parts ÷ 1 part = **6**.
#example Example 2: It does not go in evenly
10/13 ÷ 3/13 is 10 parts ÷ 3 parts: **3 1/3**. Three hops fit, and 1 part is left. A hop has 3 parts, so the rest is 1/3 of a hop.
#example Example 3: Less than one time
2/11 ÷ 5/11 is 2 parts ÷ 5 parts: **2/5**. The first fraction is smaller than the second one. So only a part of the second one is covered.
#example Example 4: Other hops to the same point
2 1/2 hops of 4/11 lead from 0 to point A. How many hops of 1/11 lead to A?
1. Where is A? 2 1/2 × 4/11 = 10/11.
2. 10 parts ÷ 1 part = **10** hops.
You can also think in parts: one long hop has 4 parts, and 2 1/2 long hops have 10.
#watch Watch out
Never swap the two numbers. 2/11 ÷ 5/11 and 5/11 ÷ 2/11 are different questions: the first is less than 1, the second is greater than 1.
#check Check yourself
Compare first. Is the first fraction greater than the second one? Then the quotient is greater than 1.
#sum Remember
- Cut both into parts of the same size.
- Divide the numbers of parts.
- The rest is a part of a hop.`,
  mw: `
# Draw the story
A strip or a number line shows which division a story needs. There are two kinds of stories.
- How many pieces? You know the whole length and the length of one piece.
- How much is the whole? You know how much a part of it is.
#example Example 1: How many pieces?
A band of 2 2/11 {meters|yards} is cut into pieces of 4/11 {meter|yard}. 2 2/11 is 24 parts of 1/11, and each piece takes 4 parts: 24 ÷ 4 = **6** pieces.
#example Example 2: A rest
A band of 2 1/11 {meters|yards} is cut into the same pieces. That is 23 parts. 5 pieces take 20 parts, and 3 parts are left.
As a length, the rest is **3/11** {meter|yard}. As a part of a piece, it is 3 of 4 parts: 3/4. Read which one is asked.
#example Example 3: From a part to the whole
2/11 of a way is {4|6} {kilometers|miles} long. How long is the whole way? One eleventh is half of it, {2|3} {kilometers|miles}. The whole has 11 elevenths: **{22|33}** {kilometers|miles}.
That is the same as {4|6} ÷ 2/11. So the amount of the part is divided by the fraction.
#example Example 4: You know what is left
Mia has walked 8/11 of a trail, and 1 1/2 {kilometers|miles} are still left. How long is the trail?
1. The rest is 3/11 of the trail, because 11/11 − 8/11 = 3/11.
2. 1 1/2 ÷ 3/11 = 3/2 × 11/3 = **5 1/2** {kilometers|miles}.
#watch Watch out
The fraction and the amount must belong to the same piece. In Example 4 the 1 1/2 {kilometers|miles} belong to 3/11, not to 8/11.
#check Check yourself
Multiply back: 3/11 of 5 1/2 is 1 1/2.
#sum Remember
- How many pieces: length ÷ piece.
- The whole: amount of the part ÷ fraction.
- Write the division before you calculate.`,
  df: `
# Keep, change, turn
Dividing by a fraction is the same as multiplying by its reciprocal. So do three things:
1. Keep the first fraction.
2. Change ÷ to ×.
3. Turn the second fraction around.
Then divide out common factors and multiply.
#example Example 1: Fraction by fraction
11/13 ÷ 22/39 = 11/13 × 39/22. Divide out 11 and 13: what is left is 1 × 3 and 1 × 2. The answer is 3/2, or **1 1/2**.
#example Example 2: More than one operation
In 1/13 + 2/13 ÷ 2/3 divide first: 2/13 × 3/2 = 3/13. Then add: 1/13 + 3/13 = **4/13**.
#example Example 3: Find the first number
A number divided by 2/13 is 3 1/4. Multiply back: 3 1/4 × 2/13 = 13/4 × 2/13 = **1/2**.
#example Example 4: Repair a mistake
Someone should divide a number by 2/13, but multiplies by 2/13 and gets 1/26. What is the right quotient?
1. Go back to the number. It was multiplied, so divide: 1/26 ÷ 2/13 = 1/26 × 13/2 = 1/4.
2. Now do what was asked: 1/4 ÷ 2/13 = 1/4 × 13/2 = 13/8, or **1 5/8**.
#watch Watch out
Turn around only the second fraction. If you turn around the first one or both, you get another number. And do not subtract or multiply the fractions as they stand.
#check Check yourself
Compare the two fractions before you start. If the first one is greater, the quotient is greater than 1. If it is less, the quotient is less than 1.
#sum Remember
- Keep the first, turn the second.
- Parentheses, then × and ÷ from left to right, then + and −.
- Multiply back to check.`,
  ds: `
# What is divided by what?
A division cannot be turned around. So first say the story in short words.
- How many small amounts are in a large one? Divide the large amount by the small one.
- How much in one hour? Divide the amount by the time.
- A missing side? Divide the area by the side you know.
#example Example 1: In one hour
Ben paints 11/13 of a wall in 1/2 hour. In one hour: 11/13 ÷ 1/2 = 22/13 = **1 9/13** walls.
#example Example 2: How many small amounts?
A box has 10/11 {kilogram|pound} of pepper. Small bags hold 2/33 {kilogram|pound}. 10/11 ÷ 2/33 = 10/11 × 33/2 = **15** bags.
#example Example 3: First find the rest
1/5 of the pepper is used in the kitchen. Then 4/5 of it is left: 10/11 × 4/5 = 8/11 {kilogram|pound}. Only this rest is filled into bags: 8/11 ÷ 2/33 = **12** bags.
#example Example 4: Toward each other
Two groups of hikers start at the two ends of a trail of {7|9} {kilometers|miles} and go toward each other. One goes 1/2 {kilometer|mile} in 1/4 hour. The other one goes 1/2 {kilometer|mile} in {1/3|1/5} hour. After how many hours do they meet?
1. The first one in one hour: 1/2 ÷ 1/4 = 2 {kilometers|miles}.
2. The second one in one hour: {1/2 ÷ 1/3 = 1 1/2|1/2 ÷ 1/5 = 2 1/2} {kilometers|miles}.
3. Together they close {3 1/2|4 1/2} {kilometers|miles} in one hour.
4. {7 ÷ 3 1/2|9 ÷ 4 1/2} = **2** hours.
#watch Watch out
If a story says that 1/4 of the honey is sold, it means 1/4 of all the honey, not 1/4 {liter|gallon}. Find the rest by multiplying.
#check Check yourself
A small time means a great amount in one hour. If something takes less than one hour, the answer for one hour is greater than the amount you started with.
#sum Remember
- Say what is divided by what.
- Rest first, then divide.
- Simplest form at the end.`,
  dm: `
# One fraction each, then divide
Mixed numbers must be written as one fraction before you divide. Only then turn the divisor around.
#example Example 1: Whole number by mixed number
20 ÷ 1 7/13: write 1 7/13 as 20/13. Then 20 × 13/20 = **13**.
#example Example 2: Two mixed numbers
What is 11 1/2 ÷ 2 1/11?
1. 11 1/2 is 23/2, and 2 1/11 is 23/11.
2. 23/2 × 11/23: divide out 23. That leaves 11/2, or **5 1/2**.
#example Example 3: Parentheses first
(11 1/3 − 10 1/2) ÷ 1/6: in the parentheses 11 2/6 − 10 3/6 = 5/6. Then 5/6 ÷ 1/6 = **5**.
#example Example 4: A missing divisor
11 divided by a number is 5 1/2. Which number? The quotient and the divisor can change places: 11 ÷ 5 1/2 = **2**.
#example Example 5: Use the number again
11 1/2 divided by a number gives 5 3/4. What do you get if you multiply 11 1/2 by the same number?
1. The number: 11 1/2 ÷ 5 3/4 = 23/2 × 4/23 = 2.
2. The product: 11 1/2 × 2 = **23**.
#watch Watch out
Two mistakes are common. Some turn around only the fraction part: the reciprocal of 1 7/13 is not 1 13/7. Others divide the whole numbers and the fractions apart from each other. Both give a wrong answer.
#check Check yourself
Estimate with whole numbers: 11 1/2 ÷ 2 1/11 is about 12 ÷ 2 = 6, so 5 1/2 is possible. Then multiply back.
#sum Remember
- One fraction for each number.
- Turn around the whole divisor.
- To find a missing first number multiply, to find a missing divisor divide.`,
  dx: `
# Full pieces, rests and speeds
First write every mixed number as one fraction. Then ask what the quotient means in the story.
- How many full pieces? Take only the whole number of the quotient.
- How long is the rest? Multiply the full pieces by one piece and subtract.
- How fast? Divide the way by the time.
#example Example 1: Full pieces and the rest
A pipe of {23 1/11|25 1/11} {meters|yards} is cut into pieces of {11|12} {meters|yards}. The quotient is a little more than 2, so there are 2 full pieces. They take {22|24} {meters|yards}, and **1 1/11** {meters|yards} are left.
#example Example 2: The fraction in the quotient
A jug holds 1 1/2 {liters|quarts}, and there are 20 {liters|quarts} of tea. 20 ÷ 3/2 = 40/3 = 13 1/3. So 13 jugs are full, and another one is filled to one third. That is 1/3 of a jug, not 1/3 {liter|quart}.
#example Example 3: Time for one
A walker needs 22 1/2 minutes for 1 1/2 {kilometers|miles}. For one {kilometer|mile}: 22 1/2 ÷ 1 1/2 = 15 minutes. So 10 1/3 {kilometers|miles} take 15 × 10 1/3 = **155** minutes.
#example Example 4: There and back
Mia rides {16 1/2|13 3/4} {kilometers|miles} in 1 1/2 hours. On the way back Mia is {1 1/2|1 2/3} {kilometers|miles} per hour slower. How many hours does the way back take?
1. The speed: {16 1/2 ÷ 1 1/2 = 11|13 3/4 ÷ 1 1/2 = 9 1/6}.
2. Slower: {11 − 1 1/2 = 9 1/2|9 1/6 − 1 2/3 = 7 1/2}.
3. The time: {16 1/2 ÷ 9 1/2 = 33/2 × 2/19 = **1 14/19**|13 3/4 ÷ 7 1/2 = 55/4 × 2/15 = **1 5/6**} hours.
#watch Watch out
For full pieces never round up, even if 9/10 of a piece is left over.
#check Check yourself
A slower way back must take longer than the way there. Full pieces and the rest together must make the whole length.
#sum Remember
- Full pieces: only the whole number.
- Rest as a length: subtract.
- Speed is way ÷ time, and time is way ÷ speed.`,
  eq: `
# Easy numbers for a division
Round the dividend and the divisor to the nearest whole numbers. Then divide in your head.
#example Example 1: Nearest whole numbers
200 1/10 ÷ 99 9/10 is about 200 ÷ 100 = **2**.
#example Example 2: A divisor close to one half
11/21 is close to one half. 100 1/5 ÷ 11/21 is about 100 ÷ 1/2. Two halves are in every whole, so it is about **200**.
#example Example 3: Too great or too small?
Think about what each change does.
- A greater dividend makes the quotient greater.
- A greater divisor makes the quotient smaller, because you share by more.
In Example 1 the dividend went down and the divisor went up. Both make the quotient smaller. So 2 is less than the exact answer.
#example Example 4: Between which whole numbers?
How many times does 10 1/2 fit into 120? 11 × 10 1/2 = 115 1/2, and 12 × 10 1/2 = 126. So the quotient is between 11 and 12.
#example Example 5: How long does it take?
A robot packs 109 4/5 boxes in 10 1/6 hours. With the nearest whole numbers, about how many hours does it need for 143 boxes?
1. In one hour: 110 ÷ 10 = 11 boxes.
2. For 143 boxes: 143 ÷ 11 = **13** hours.
#watch Watch out
Dividing by a number close to one half is not the same as taking half. It makes the number twice as great.
#check Check yourself
Multiply the estimate by the rounded divisor. You should get back to the rounded dividend.
#sum Remember
- Round first, then divide.
- More shared by less: the quotient grows.
- Multiply back to find the whole numbers on both sides.`,
  rn: `
# Step by step, in one way of writing
Long stories mix whole numbers, decimals and fractions. Choose one way to write them all. Often decimals are easier: 1/2 is 0.5, 1/4 is 0.25, 3/4 is 0.75, and 1/5 is 0.2. But thirds and sevenths stay fractions.
#example Example 1: A part, then an amount
A tank holds {55.5|44.4} {liters|gallons}. 2/3 of it is used, and then {1.25|1.15} {liters|gallons} more.
1. 2/3 of {55.5|44.4} is {37|29.6}.
2. {55.5 − 37 − 1.25|44.4 − 29.6 − 1.15} = **{17.25|13.65}** {liters|gallons}.
#example Example 2: In and out
{11.5|13.5} {liters|gallons} flow in every minute and 1 1/2 {liters|gallons} flow out. So the tank gains {10|12} {liters|gallons} a minute. {210|276} {liters|gallons} take **{21|23}** minutes.
#example Example 3: Go backward
Ben gives 1/11 of his money away. Then he pays $12, and $188 is left. Start at the end: $188 + $12 = $200. That is 10/11 of the money. One eleventh is $20, so at the start it was **$220**.
#example Example 4: Two parts, then an amount
Mia uses 1/3 of the water in a can, then 1/2 of the rest, and then {1.5|2.5} {liters|quarts}. {3|4} {liters|quarts} are left. How much was in the can?
1. Before the last step: {3 + 1.5 = 4.5|4 + 2.5 = 6.5}.
2. That is half of the rest. So the rest was {9|13} {liters|quarts}.
3. The rest is 2/3 of the whole can: {9 ÷ 2/3 = **13.5**|13 ÷ 2/3 = **19.5**} {liters|quarts}.
#watch Watch out
"1/2 of the rest" is not 1/2 of the can. Going backward, undo the last step first, and use the opposite operation each time.
#check Check yourself
Go through the story forward with your answer. Do you end with the amount that is left?
#sum Remember
- One way of writing for all numbers.
- A short note for every step.
- The end is known? Go backward.`,
  mn: `
# Keep the money in order
Stories about money have many small steps. Write down what every step gives, always with its dollar sign.
- The cost of many is the cost of one times the number.
- Profit is the money that comes in minus all costs.
- A fee or a tax is added to the price.
#example Example 1: A tax
2 books cost $11 each, and the tax is 0.11 times the price. The price is $22, the tax is 0.11 × $22 = $2.42, and together it is **$24.42**.
#example Example 2: Profit
A stand buys 20 mugs for $2 each, sells 17 of them for $5 each and breaks 3.
1. Money in: 17 × $5 = $85.
2. Costs: 20 × $2 = $40. The broken mugs cost money, too.
3. Profit: $85 − $40 = **$45**.
#example Example 3: Free minutes
A plan costs $20 with 200 free minutes. Every minute after them costs $0.11. 230 minutes are 30 minutes too many: 30 × $0.11 = $3.30. So the price is **$23.30**.
#example Example 4: Which price is needed?
A shop buys 24 lamps for $10 each. 4 of them break. The shop wants a profit of $60. What must each of the other lamps cost?
1. Costs: 24 × $10 = $240.
2. The money that must come in: $240 + $60 = $300.
3. 20 lamps are left to sell: $300 ÷ 20 = **$15**.
#watch Watch out
Costs count for everything that was bought, also for what breaks or is given away. And something that is paid every day counts once for each day.
#check Check yourself
Round to whole dollars and go through the steps again. Money always has two places after the point, as in $2.50.
#sum Remember
- One line for every step.
- Profit: money in − costs.
- Only the extra minutes cost extra.`,
}, {
  gr: { "Example 2: The four parts": { kind: "fgrid", a: 11, n: 10, b: 11, m: 10, mode: "parts" } },
  mo: { "Example 1: 2/3 × 1/2": { kind: "fgrid", a: 2, n: 3, b: 1, m: 2, mode: "mix" } },
  am: { "Four parts of a rectangle": { kind: "fgrid", a: 5, n: 2, b: 4, m: 3, mode: "parts" } },
  wm: { "How many fit?": { kind: "fline", n: 5, to: 2, hops: 5, step: 2 } },
  fo: { "Example 1: Parts of the same size": { kind: "fbar", bars: [{ n: 4, k: 3 }, { n: 8, k: 1 }] } },
});
