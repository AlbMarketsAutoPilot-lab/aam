// Grade 6 Topic 6: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions.
import { intros } from "./build";

export const INTRO6 = intros({
  ip: `
# One whole is 100%
Percent means "out of 100". The whole thing is always 100%. So first find out which part is the whole, and how much of it one small part is worth.
#example Example 1: Equal parts
The rectangle is cut into 20 equal parts. One part is 100% ÷ 20 = 5%. 6 parts are blue: 6 × 5% = **30%**. The white part is 100% − 30% = **70%**.
#example Example 2: Boxes of a tape diagram
Look at the animals. There are 3 + 7 = 10 boxes in all, so one box is 100% ÷ 10 = 10%. Cats have 3 boxes: **30%** of the animals.
#example Example 3: More than one whole
If one big square is 100%, then a full square and 25 of 100 small squares are 100% + 25% = **125%**. Percents can be greater than 100%.
#example Example 4: From a part to the whole
6 parts of a strip are 25%. How many parts are 100%? 100% is 4 times as much as 25%. So it is 4 × 6 = **24** parts.
#example Example 5: The whole changes
A park has 4 boxes of oaks, 12 boxes of pines and 9 boxes of elms in a diagram. Then all the elms are cut down. What percent of the trees are oaks now?
1. The elms are gone, so there are only 4 + 12 = 16 boxes left. They are the new 100%.
2. Oaks are 4 of these 16 boxes, and that is 1/4.
3. 1/4 of 100% is **25%**.
Before, oaks were 4 of 25 boxes, and that was only 16%.
#watch Watch out
The number of blue parts is not the percent. 6 blue parts of 20 are 30%, not 6%.
#check Check yourself
Add the percents of all parts. You must get 100%.
#sum Remember
- The whole is 100%.
- Divide 100% by the number of parts to get one part.
- If the whole changes, all percents change.`,
  bm: `
# Percents you know by heart
Some percents are easy parts of a whole:
- 50% is 1/2, 25% is 1/4, and 75% is 3/4.
- 20% is 1/5, and 10% is 1/10.
- 33 1/3% is 1/3, and 66 2/3% is 2/3.
A strip shows them as equal parts.
#example Example 1: Find the part
The strip is 500 and has 5 parts. One part is 500 ÷ 5 = 100. The blue part is 60%, and that is 3 parts: 3 × 100 = **300**.
#example Example 2: Find the whole
25% of a strip is 150. The whole strip has 4 such parts: 4 × 150 = **600**.
#example Example 3: Blue and white
66 2/3% of a strip is blue, and the blue part is 240. That is 2 of 3 parts, so one part is 240 ÷ 2 = **120**. The white part is 1 part, so it is 120, too.
#example Example 4: The difference
75% is blue. The blue part has 200 more than the white part. 3 parts − 1 part = 2 parts. So one part is 200 ÷ 2 = 100, and the strip is 4 × 100 = **400**.
#example Example 5: A percent of the white part
Look at the picture. The blue part is 200. Then 50% of the white part is colored red. How much is red?
1. 2 blue parts are 200, so one part is 200 ÷ 2 = 100.
2. The white part has 3 parts: 3 × 100 = 300.
3. 50% of 300 is half of it: **150**.
#watch Watch out
In Example 5, 50% means 50% of the white part, not of the whole strip. Always ask: percent of what?
#check Check yourself
Write the value of one part into every part, and add. You must get the whole.
#sum Remember
- Find one part first.
- Count how many parts belong to the number you know.
- Ask what the 100% is.`,
  fg: `
# A grid with 100 squares
Percent means out of 100. So a grid with 100 small squares shows percents at once: every small square is 1%.
#example Example 1: A fraction with another denominator
3/50 of a grid is blue. Multiply both numbers by 2: 3/50 = 6/100, and that is **6%**.
#example Example 2: More than 1 whole
The picture shows 1 7/10. One full grid is 100%, and 7/10 is 70/100, or 70%. Together it is 100% + 70% = **170%**.
#example Example 3: Back to a fraction
15 of 100 squares are blue. 15/100: divide both numbers by 5. That is **3/20**.
#example Example 4: Parts of a square
What percent is 3/8? 100 squares are divided into 8 equal parts: 100 ÷ 8 = 12.5. Then 3 × 12.5 = 37.5. So 3/8 = **37.5%**.
#example Example 5: It does not come out even
What percent is 2/3? 100 ÷ 3 = 33 1/3, and 2 × 33 1/3 = 66 2/3. So 2/3 = **66 2/3%**.
#example Example 6: A grid with fewer squares
A grid has only 20 small squares. 15% are blue, and 2/5 are red. How many are white?
1. 2/5 is 40%. Blue and red are 15% + 40% = 55%.
2. White is 100% − 55% = 45%.
3. One square is 100% ÷ 20 = 5%. So 45% are 45 ÷ 5 = **9** squares.
#watch Watch out
Only in a grid with 100 squares is one square 1%. In a grid with 20 squares, it is 5%.
#check Check yourself
Is the blue part less or more than half? Then the percent must be less or more than 50%.
#sum Remember
- Change the fraction into hundredths if you can.
- If not, divide 100 by the denominator, and multiply by the numerator.
- One whole is 100%.`,
  cv: `
# Three ways to write one number
A percent, a decimal and a fraction can name the same number: 25% = 0.25 = 1/4. Percent means out of 100.
#example Example 1: Percent and decimal
80.3% means 80.3 out of 100: 80.3 ÷ 100 = **0.803**. The decimal point moves two places to the left. From a decimal to a percent, it moves two places to the right: 0.007 is **0.7%**.
#example Example 2: Percent to fraction
4% = 4/100. Divide both numbers by 4: **1/25**.
#example Example 3: Fraction to percent
What percent is 7/8? 7 ÷ 8 = 0.875, and that is **87.5%**.
#example Example 4: A fraction inside a percent
What fraction is 66 2/3%? It is 200/3 out of 100. 200/3 ÷ 100 = 200/300 = **2/3**.
#example Example 5: Put them in order
Order 3/5, 0.58 and 59.5%. Write all as percents: 60%, 58% and 59.5%. From least to greatest: 0.58, 59.5%, 3/5.
#example Example 6: In the middle
Which percent is exactly in the middle between 1/5 and 0.9?
1. Write both as percents: 1/5 = 20% and 0.9 = 90%.
2. Add them: 20% + 90% = 110%.
3. Take half of it: 110% ÷ 2 = **55%**.
#watch Watch out
0.5 is not 5%. It is 50%. And 0.5% is much less: 0.005.
#check Check yourself
Compare with 1/2, 0.5 and 50%. Is your number on the same side of it in all three ways?
#sum Remember
- Percent to decimal: divide by 100.
- Decimal to percent: multiply by 100.
- Fraction to percent: divide the top by the bottom first.`,
  cw: `
# Percents in stories
In a story, a part can be given as a fraction, a decimal, a percent or a ratio. Choose one way and change all the others.
#example Example 1: A part of a group
13 of 20 players are new. 13 ÷ 20 = **0.65**, and that is 65%.
#example Example 2: The rest
30% of a class come by bus. Which fraction does not? 100% − 30% = 70%, and 70/100 = **7/10**.
#example Example 3: From a ratio
In a choir, the ratio of girls to boys is 3:2. There are 3 + 2 = 5 parts. Girls are 3 of 5 parts: 3 ÷ 5 = 0.6, or **60%**. Do not use 3/2.
#example Example 4: A percent of a part
1/2 of the students play a sport, and 30% of these play soccer. That is 0.3 × 0.5 = 0.15, or **15%** of all students.
#example Example 5: Everything together is 100%
A club spends 1/5 on food, 0.35 on trips, and the rest on music. 1/5 is 20% and 0.35 is 35%. Music gets 100% − 20% − 35% = 45%, or **9/20**.
#example Example 6: Two groups with their own percents
4/5 of the visitors of a zoo are children. 50% of the children and 10% of the adults buy ice cream. What percent of all visitors buy ice cream?
1. Children: 4/5 = 0.8, and 0.5 × 0.8 = 0.4. That is 40% of all.
2. Adults: 1 − 0.8 = 0.2, and 0.1 × 0.2 = 0.02. That is 2% of all.
3. Together: 40% + 2% = **42%**.
#watch Watch out
Do not add 50% and 10%. They are percents of two different groups.
#check Check yourself
Think of 100 visitors: 80 children and 20 adults. 40 children and 2 adults buy ice cream. That is 42 of 100.
#sum Remember
- Write all parts in the same way.
- All parts together are 100%.
- "% of" a part means: multiply.`,
  ov: `
# More than everything
100% is the whole. 200% is twice the whole, and 250% is two and a half times the whole. So numbers greater than 1 are percents greater than 100%.
#example Example 1: Percent and decimal
1,000% ÷ 100 is 10. And 120.5% is **1.205**. The decimal point moves two places to the left, as always.
#example Example 2: Mixed number to percent
7 1/2: the 7 is 700%, and 1/2 is 50%. Together it is **750%**.
#example Example 3: Percent to mixed number
925% is 900% and 25%. 900% is 9, and 25% is 1/4. So it is **9 1/4**.
#example Example 4: Less than 1%
1/1,000 = 0.001, and that is **0.1%**. A percent can also be very small: 1/2% means half of 1%.
#example Example 5: How many percent of the first number?
A video had 200 views on Monday and 1,500 on Tuesday. 1,500 ÷ 200 = 7.5. So Tuesday has **750%** of Monday's views.
#example Example 6: Goes up by, goes up to
A number goes up by 300%. The old number is 100%, so the new one is 100% + 300% = 400%. That is 4 times the old number.
#example Example 7: One percent after the other
On Tuesday a store has 200% of Monday's visitors. On Wednesday it has 150% of Tuesday's visitors. What percent of Monday's visitors is that?
200% is 2 and 150% is 1.5. 1.5 × 2 = 3, so Wednesday has **300%** of Monday's visitors.
#watch Watch out
Do not add 200% and 150%. The 150% belong to Tuesday's visitors, not to Monday's.
#check Check yourself
Start with 100 on Monday: 200 on Tuesday, and then 150% of 200 is 300.
#sum Remember
- 100% is 1, 200% is 2, and 1% is 0.01.
- "Goes up by 50%" gives 150% of the old number.
- For a percent of a percent, multiply.`,
  es: `
# Close and easy
Often you do not need the exact number. To estimate a percent, use a percent that is easy and close, and a number that is easy to divide.
#example Example 1: Two friendly numbers
About how much is 26% of 805? 26% is close to 25%, or 1/4, and 805 is close to 800. 1/4 of 800 is **200**.
#example Example 2: Choose the way
How do you estimate 34% of 902? 34% is close to 33 1/3%, or 1/3, and 902 is close to 900. 1/3 of 900 is **300**.
#example Example 3: A tip
A dinner costs $58.90, and the tip is 20%. $58.90 is about $60, and 20% is 1/5. 1/5 of $60 is **$12**.
#example Example 4: Too high or too low?
For 48% of 395 you take 50% of 400 = 200. Both numbers were rounded up, so the estimate is too high. If both are rounded down, it is too low.
#example Example 5: Two estimates
21% of 498 and 49% of 1,990 together: about 20% of 500 is 100, and about 50% of 2,000 is 1,000. Together it is about **1,100**.
#example Example 6: What is left?
A theater has 1,980 seats. 24% are taken by children, and 51% by adults. About how many seats are free?
1. Taken: about 25% + 50% = 75%.
2. Free: about 100% − 75% = 25%, or 1/4.
3. 1/4 of 2,000 is **500** seats.
#watch Watch out
Do not round too far. 26% is close to 25%, but not to 50%.
#check Check yourself
Find 10% in your head: move the decimal point one place to the left. 10% of 805 is 80.5, so 26% must be more than twice that.
#sum Remember
- Take a friendly percent: 10%, 20%, 25%, 33 1/3%, 50%, 75%.
- Round the number so that you can divide easily.
- Think about which way you rounded.`,
  pn: `
# The word "of" means times
To find a percent of a number, write the percent as a decimal and multiply.
#example Example 1: Under 100%
Find 7% of 900. 7% is 0.07. 0.07 × 900 = **63**.
#example Example 2: With 10%
Find 30% of 700. 10% of 700 is 70. 30% is 3 times as much: 3 × 70 = **210**. This is a good way to calculate in your head.
#example Example 3: Over 100%
Find 125% of 800. 100% is 800, and 25% is 1/4 of it: 200. Together: 800 + 200 = **1,000**.
#example Example 4: Turn it around
4% of 25 is the same as 25% of 4, and that is **1**. Both mean 4 × 25 ÷ 100. Use the order that is easier.
#example Example 5: One after the other
Find 50% of 10% of 900. Start at the end: 10% of 900 is 90, and 50% of 90 is **45**.
#example Example 6: First it grows
800 is increased by 5%. What is 25% of the result?
1. 5% of 800 = 0.05 × 800 = 40.
2. The new number: 800 + 40 = 840.
3. 25% of 840 is 1/4 of it: 840 ÷ 4 = **210**.
#watch Watch out
7% is 0.07, not 0.7. 0.7 would be 70%.
#check Check yourself
Is the percent less than 100%? Then the result is less than the number. Is it about half? Then the percent is about 50%.
#sum Remember
- Divide the percent by 100, and multiply by the number.
- "Increased by 5%" means: add 5% of the number.
- With two percents, the second one belongs to the new number.`,
  wp: `
# How many percent is that?
To find what percent one number is of another, divide the part by the whole. Then write the result as a percent.
#example Example 1: Divide
What percent of 500 is 35? 35 ÷ 500 = 0.07, and that is **7%**.
#example Example 2: Simplify first
What percent of 600 is 450? 450/600 = 3/4, and that is **75%**.
#example Example 3: More than the whole
What percent of 50 is 170? 170 ÷ 50 = 3.4, and that is **340%**. The first number is greater, so it must be more than 100%.
#example Example 4: The same unit first
A movie of 2 hours has run for 30 minutes. 2 hours are 120 minutes. 30 ÷ 120 = 0.25, so it is **25%**.
#example Example 5: Who is better?
Mei scores with 18 of 20 shots, and Sam with 20 of 25. 18 ÷ 20 = 0.9, or 90%. 20 ÷ 25 = 0.8, or 80%. Mei is better, although Sam has more goals.
#example Example 6: Two tests together
Ana has 15 of 20 questions right in the first test, and 66 of 80 in the second one. What percent of all questions is that?
1. All right answers: 15 + 66 = 81.
2. All questions: 20 + 80 = 100.
3. 81 ÷ 100 = 0.81, and that is **81%**.
#watch Watch out
In Example 6, do not take the number in the middle of 75% and 82.5%. The second test has more questions, so it counts more.
#check Check yourself
Turn it around: 7% of 500 is 0.07 × 500 = 35. That fits Example 1.
#sum Remember
- Part divided by whole.
- The number after "of" is the whole.
- Use the same unit for both numbers.`,
  pw: `
# What is the whole, what is the part?
In a percent story, look for three things: the whole, the percent and the part. Two of them are known.
#example Example 1: Find the part
A stadium has 2,000 seats, and 15% are red. 15% of 2,000 = 0.15 × 2,000 = **300** red seats.
#example Example 2: Find the rest
A printer has 800 sheets and uses 35% of them. The rest is 100% − 35% = 65%. 0.65 × 800 = **520** sheets are left.
#example Example 3: Find the percent
Of 200 toys, 90 are cars, 64 are boats, and the others are planes. Planes: 200 − 90 − 64 = 46. And 46 ÷ 200 = 0.23, or **23%**.
#example Example 4: Two percents, one whole
2,000 people run in a race. 25% are teens, 30% are children, and the others are adults. 100% − 25% − 30% = 45% are adults: 0.45 × 2,000 = **900**.
#example Example 5: A percent of the part
2,000 seeds are planted, and 80% of them grow. 10% of these have flowers. 0.8 × 2,000 = 1,600 plants, and 0.1 × 1,600 = **160** have flowers.
#example Example 6: The rest of the rest
2,000 people visit a park. 60% are adults, and the others are children. 75% of the children take the train. How many children do not take it?
1. Children: 100% − 60% = 40%, and 0.4 × 2,000 = 800.
2. Not on the train: 100% − 75% = 25%.
3. 0.25 × 800 = **200** children.
#watch Watch out
In Example 6, the 75% belong to the children, not to all visitors.
#check Check yourself
Add all the groups. Do you get the whole from the story?
#sum Remember
- Write down what 100% is in every step.
- The rest is 100% minus the percent.
- For a percent of a part, calculate the part first.`,
  fd: `
# Small steps in the percent
A percent can have a decimal or a fraction in it, such as 2.5% or 12 1/2%. The way is the same: change it into a decimal or a fraction, and multiply.
#example Example 1: A decimal
Find 2.5% of 800. 2.5% is 0.025. 0.025 × 800 = **20**.
#example Example 2: Thirds
Find 66 2/3% of 900. That is the same as 2/3. One part is 900 ÷ 3 = 300, and 2 × 300 = **600**.
#example Example 3: Other friendly fractions
- 12 1/2% is 1/8, and 37 1/2% is 3/8.
- 16 2/3% is 1/6, and 8 1/3% is 1/12.
So 37 1/2% of 800 is 3 × 100 = 300, because one part is 800 ÷ 8 = 100.
#example Example 4: Less than 1%
Find 1/4% of 8,000. 1% of 8,000 is 80, and 1/4 of 80 is **20**.
#example Example 5: Interest
Tao puts $2,000 into a savings account. Each year the bank pays 1.5% of it as interest. 0.015 × 2,000 = **30** dollars.
#example Example 6: Two accounts
Ana has $4,000 in an account with 2.5% interest, and Kai has $3,000 in one with 3%. Who gets more interest in one year, and how much more?
1. Ana: 0.025 × 4,000 = 100 dollars.
2. Kai: 0.03 × 3,000 = 90 dollars.
3. Ana gets 100 − 90 = **10** dollars more, although Kai's percent is higher.
#watch Watch out
1/4% is not 1/4. It is a quarter of 1%, and that is 0.0025.
#check Check yourself
Find 1% first: divide by 100. 2.5% must be two and a half times as much.
#sum Remember
- 2.5% = 0.025: two places to the left.
- With thirds, sixths and eighths, use the fraction.
- For less than 1%, start with 1%.`,
  tx: `
# Something is added
In stores and restaurants, percents are often added to a price:
- Sales tax goes to the state.
- A tip is for the person who serves you.
- A mark-up is what a store adds to the price that it paid itself.
A commission is a percent of the sales that a seller earns.
#example Example 1: Tax
A tent costs $200, and the sales tax is 7%. 0.07 × 200 = 14 dollars of tax. In all: 200 + 14 = **214** dollars.
#example Example 2: Mark-up
A store buys a bike for $300 and marks it up by 40%. 0.4 × 300 = 120. The price in the store is 300 + 120 = **420** dollars.
#example Example 3: Which percent?
A coat costs $80 without tax and $84 with tax. The tax is 84 − 80 = 4 dollars. 4 ÷ 80 = 0.05, and that is **5%**.
#example Example 4: Tax and tip
Food costs $60. There is 5% tax and a 20% tip, both on the food only. 0.05 × 60 = 3 and 0.2 × 60 = 12. In all: 60 + 3 + 12 = **75** dollars.
#example Example 5: Commission
Kai earns $300 a week and 4% of all sales. For sales of $5,000, that is 300 + 0.04 × 5,000 = 300 + 200 = **500** dollars.
#example Example 6: Many things, one price
A store buys 20 lamps for $600 in all. The mark-up is 50%. For how much is one lamp sold?
1. One lamp costs the store 600 ÷ 20 = 30 dollars.
2. The mark-up is 0.5 × 30 = 15 dollars.
3. The price is 30 + 15 = **45** dollars.
#watch Watch out
Divide the tax by the price without tax. That price is the 100%.
#check Check yourself
Is the last price greater than the first one? It must be, because something is added.
#sum Remember
- Find the percent of the price, and then add.
- To find the percent, divide what was added by the first price.
- Tax and tip on the food only: both use the same 100%.`,
  sp: `
# Something is taken off
In a sale, a store takes a percent off the regular price. This is the discount. What is left is the sale price.
#example Example 1: Discount and sale price
A tent costs $200 and is 15% off. You save 0.15 × 200 = 30 dollars. You pay 200 − 30 = **170** dollars.
#example Example 2: In one step
If 15% is taken off, you pay 100% − 15% = 85%. 0.85 × 200 = 170 dollars. That is the same.
#example Example 3: Which percent?
A lamp goes down from $50 to $41. The discount is 50 − 41 = 9 dollars. 9 ÷ 50 = 0.18, and that is **18%**.
#example Example 4: Which store is cheaper?
Store A sells a speaker for $100 and takes 30% off. Store B sells it for $80 and takes 10% off. A: 0.7 × 100 = 70 dollars. B: 0.9 × 80 = 72 dollars. Store A is cheaper, by **$2**.
#example Example 5: Two discounts
A bike costs $400 and is 50% off. A coupon takes another 10% off the sale price. The sale price is $200. 10% of 200 is 20, so you pay 200 − 20 = **180** dollars.
#example Example 6: The whole bill
Mei buys 3 games for $30 each. Today everything is 20% off. Mei pays with a $100 bill. How much money does Mei get back?
1. Regular price: 3 × 30 = 90 dollars.
2. You pay 80% of it: 0.8 × 90 = 72 dollars.
3. Money back: 100 − 72 = **28** dollars.
#watch Watch out
50% off and then 10% off is not 60% off. The 10% are taken from the lower price.
#check Check yourself
The sale price and the discount together must be the regular price.
#sum Remember
- You pay 100% minus the discount.
- For the percent, divide by the regular price.
- The second discount belongs to the sale price.`,
  tp: `
# The whole is missing
Sometimes you know a part and its percent, and the whole is asked. Then go back: divide.
#example Example 1: Go through an easy percent
18 is 30% of what number? 10% is 18 ÷ 3 = 6. 100% is 10 times as much: 10 × 6 = **60**.
#example Example 2: Divide by the decimal
27 is 4.5% of what number? The whole times 0.045 is 27. So the whole is 27 ÷ 0.045 = **600**.
#example Example 3: More than 100%
250% of a number is 1,000. The number times 2.5 is 1,000, so it is 1,000 ÷ 2.5 = **400**. It is less than 1,000, because 1,000 is more than 100%.
#example Example 4: A fraction
200 is 66 2/3% of what number? That is 2 of 3 parts. One part is 200 ÷ 2 = 100, and 3 × 100 = **300**.
#example Example 5: The rest is known
After 75% of the tickets are sold, 250 tickets are left. The rest is 100% − 75% = 25%. 250 is 1/4, so there were 4 × 250 = **1,000** tickets.
#example Example 6: Another percent of the same number
60% of a number is 300. What is 90% of the same number?
1. 10% is 300 ÷ 6 = 50.
2. 90% is 9 times as much: 9 × 50 = **450**.
You can also find the number first: 300 ÷ 0.6 = 500, and 0.9 × 500 = 450.
#watch Watch out
Do not take 30% of 18. You have the part already, and the whole must be greater than 18.
#check Check yourself
Put the whole back in: 30% of 60 = 0.3 × 60 = 18. It fits.
#sum Remember
- Part divided by percent is the whole.
- Less than 100%: the whole is greater than the part.
- If something is left, find its percent first.`,
  sm: `
# The strip shows the way
A strip model helps when a percent story is long. Every part of the strip has the same value. Ask: which parts belong to the number I know?
#example Example 1: The part is known
Look at the picture. 400 players train today, and that is 80%. 4 blue parts are 400, so one part is 400 ÷ 4 = 100. The club has 5 × 100 = **500** players.
#example Example 2: The rest is known
75% of a book is read, and 100 pages are left. The white part is 1 of 4 parts. So the book has 4 × 100 = **400** pages.
#example Example 3: Two strips
This year is 150% of last year. 150% is 3/2, so last year has 2 boxes and this year has 3. If this year is 600, one box is 600 ÷ 3 = 200, and last year was 2 × 200 = **400**.
#example Example 4: How much is missing?
Sam has $200, and that is 40% of the goal. How much is missing to 70%? 40% are 4 parts of 10, so one part is 200 ÷ 4 = 50 dollars. 7 − 4 = 3 parts are missing: 3 × 50 = **150** dollars.
#example Example 5: Only the difference is known
This year is 140% of last year, and there are 100 members more. How many members are there this year?
1. 140% is 7/5. Last year has 5 boxes, and this year has 7.
2. The difference is 7 − 5 = 2 boxes, and that is 100. One box is 100 ÷ 2 = 50.
3. This year: 7 × 50 = **350** members.
#watch Watch out
A number can belong to the blue part, to the white part or to the difference. Read carefully before you divide.
#check Check yourself
Write the value of one part into the strip and count again. Does it fit the story?
#sum Remember
- All parts of a strip are equal.
- Divide the known number by its parts.
- 150% means 3 boxes for every 2 boxes.`,
  op: `
# Back to the first price
You know the sale price and the discount. What did it cost before? The regular price is the 100%. The sale price is only a part of it.
#example Example 1: The sale price is known
A tent is 20% off and costs $320 now. That is 100% − 20% = 80% of the regular price. 320 ÷ 0.8 = **400** dollars.
#example Example 2: The discount is known
A rug is 30% off, and you save $150. $150 is 30% of the regular price. 150 ÷ 0.3 = **500** dollars.
#example Example 3: A coupon, too
A desk is 25% off. With a coupon, Lea gets $10 more off and pays $290. Before the coupon it was 290 + 10 = 300 dollars. That is 75%: 300 ÷ 0.75 = **400** dollars.
#example Example 4: Two discounts
A coat was 50% off, and then another 10% was taken off. Now it costs $180. Go backward: 180 ÷ 0.9 = 200, and 200 ÷ 0.5 = **400** dollars.
#example Example 5: The mistake
A game is 50% off and costs $10. 50% of $10 is $5, but the regular price is not 10 + 5 = 15 dollars. It is **$20**. The 50% belong to the regular price.
#example Example 6: A discount and a tax
A bike is 40% off. With 10% sales tax on the sale price, Tao pays $330. What was the regular price?
1. Without the tax: $330 is 110% of the sale price. 330 ÷ 1.1 = 300 dollars.
2. $300 is 100% − 40% = 60% of the regular price.
3. 300 ÷ 0.6 = **500** dollars.
#watch Watch out
Never add the percent to the sale price. Divide instead.
#check Check yourself
Go forward once more: 20% off $400 is $80, and 400 − 80 = 320. It fits Example 1.
#sum Remember
- The regular price is 100%.
- Sale price divided by the percent that is left.
- If two things happened, undo the last one first.`,
}, {
  ip: { "Example 1: Equal parts": { kind: "fgrid", a: 3, n: 4, b: 2, m: 5 }, "Example 2: Boxes of a tape diagram": { kind: "tdia", rows: [["Cats", 3], ["Dogs", 7]] }, "Example 5: The whole changes": { kind: "tdia", rows: [["Oaks", 4], ["Pines", 12], ["Elms", 9]] } },
  bm: { "Example 1: Find the part": { kind: "pstrip", n: 5, k: 3, pct: "60%", part: "?", whole: 500 }, "Example 5: A percent of the white part": { kind: "pstrip", n: 5, k: 2, pct: "40%" } },
  fg: { "Example 2: More than 1 whole": { kind: "dgrid", n: 100, ks: [100, 70] } },
  sm: { "Example 1: The part is known": { kind: "pstrip", n: 5, k: 4, pct: "80%", part: 400, whole: "?" }, "Example 5: Only the difference is known": { kind: "tdia", rows: [["Last year", 5], ["This year", 7]] } },
});
