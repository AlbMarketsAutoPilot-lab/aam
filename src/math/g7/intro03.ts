// Grade 7 Topic 3: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";

export const INTRO3 = intros({
  pn: `
# A percent of a number
"Percent" means: out of 100. So 35% is 35/100, or 0.35. To find a percent of a number, write the percent as a decimal and **multiply**.
#example Example 1: More than 100%
130.5% of 2,200: the decimal point moves two places to the left, so 130.5% is 1.305. 1.305 × 2,200 = **2,871**. The result is greater than 2,200, because the percent is greater than 100%.
#example Example 2: A percent with a fraction
5 1/4% of 2,400: first write the percent as a decimal number: 5.25%. That is 0.0525. 0.0525 × 2,400 = **126**.
#example Example 3: Less than 1%
3/4% of 10,000: 1% of 10,000 is 100. 3/4 of 100 is **75**. Or multiply: 3/4% is 0.75%, or 0.0075, and 0.0075 × 10,000 = 75.
Do not read 3/4% as 75%. It is less than 1%.
#example Example 4: Compare two results
Which is greater: 90% of 50 or 15% of 700? 90% of 50 is 45, and 15% of 700 is 105. A small percent of a great number can be more than a great percent of a small one.
#example Example 5: How much more?
How much more is 120% of 650 than 8% of 1,500? 1.2 × 650 = 780, and 0.08 × 1,500 = 120. The difference is 780 − 120 = 660.
#example Example 6: A percent of a percent
Which number is 0.4% of 350% of 6,000?
1. Start at the end: 350% of 6,000 is 3.5 × 6,000 = 21,000.
2. Now take 0.4% of this result: 0.004 × 21,000 = **84**.
The order does not matter, because both steps multiply. But the two percents must not be added.
#watch Watch out
0.4% is 0.004, not 0.4 and not 0.04. The point always moves two places.
#check Check yourself
Find 10% or 1% of the number in your head. Does your result have the right size?
#sum Remember
- Percent to decimal: move the point two places to the left.
- "Of" means: multiply.
- More than 100% gives more than the number, and less than 1% gives very little.`,
  pw: `
# 100% of what?
In a story with percents, ask at every step: what is 100% here? It can be all people, or only a part of them.
#example Example 1: The rest
A hall has 8,000 seats, and 93.5% are taken. So 100% − 93.5% = 6.5% are free. 0.065 × 8,000 = **520** seats.
#example Example 2: How many more?
A team had 6,000 fans last year. This year the number is 117% of that. The fans from last year are 100%, so 17% are new: 0.17 × 6,000 = **1,020** more.
#example Example 3: A percent of the others
70% of 7,000 fans come by train, and 90% of the others by car. 30% of 7,000 are 2,100 others. 10% of them do not come by car: 210 fans.
#example Example 4: A goal
A club wants to collect $50,000. In May it gets 20% of this, and in June 110% of the May amount. May: $10,000. June: 1.1 × $10,000 = $11,000. Still missing: $50,000 − $21,000 = **$29,000**.
#example Example 5: Two groups of different sizes
90% of 50 adults and 30% of 150 children swim. Do not take the middle, 60%. Find the amounts: 45 and 45. Together that is 90 of 200 people, or **45%**. To get 50% of all 200, 10 more people would be needed.
#example Example 6: No total is given
85% of the members of a club are adults. 20% of the adults and 60% of the children play chess. What percent of all members play chess?
1. Take 100 members. Then there are 85 adults and 15 children.
2. Adults who play: 20% of 85 is 17. Children who play: 60% of 15 is 9.
3. 17 + 9 = 26 of 100 members, so **26%**.
#watch Watch out
"40% of the others" is not 40% of all. Find the number of the others first.
#check Check yourself
All parts together must give the whole again. In a mix of two groups, the percent lies between both percents.
#sum Remember
- At every step, name the amount that is 100%.
- The rest is 100% minus the percent.
- Two groups: add the amounts, not the percents.
- Without a total, take 100.`,
  sm: `
# Boxes of the same size
A strip model shows a percent with equal boxes. The row that you compare with is **100%**. If it has 4 boxes, one box is 100% ÷ 4 = 25%.
#example Example 1: Percent increase
Before: 9 boxes. Now: 12 boxes. One box is 1/9 of 100%. There are 3 boxes more, and 3/9 is 1/3. That is **33 1/3% more**.
#example Example 2: The way back has another percent
From 12 boxes back to 9 boxes, 12 boxes are 100%. 3 of 12 boxes are 1/4, so it is 25% less. The number of boxes is the same, but 100% is another row.
#example Example 3: The word after "than"
Ana has 8 boxes, and Sam has 3 boxes. What percent less does Sam have than Ana? Ana's row comes after "than", so 8 boxes are 100%. One box is 12.5%, and 5 boxes are **62.5%** less.
#example Example 4: An amount for some boxes
5 boxes of a strip with 9 boxes are $1,000. One box is $1,000 ÷ 5 = $200. The other 4 boxes are $800, and the whole strip is $1,800.
#example Example 5: The change is known
Before: 7 boxes. Now: 3 boxes. There are 1,200 fewer now. The change is 4 boxes, so one box is 300. Before there were 7 × 300 = **2,100**, and now there are 900.
#example Example 6: Draw the boxes yourself
Mei has 30% more stickers than Kai. Together they have 1,150 stickers. How many does Mei have?
1. Kai comes after "than", so Kai's row is 100%. Draw 10 boxes of 10% for Kai.
2. Mei has 30% more, so Mei's row has 13 boxes.
3. Together there are 23 boxes. One box is 1,150 ÷ 23 = 50.
4. Mei has 13 × 50 = **650** stickers.
#watch Watch out
30% more than Kai is not 30% of all stickers. First find out which row is 100%.
#check Check yourself
Write your amounts below all boxes. Is every box worth the same?
#sum Remember
- The row after "than", or the row before the change, is 100%.
- One box = amount ÷ number of its boxes.
- Up and back down have different percents.`,
  se: `
# Part, percent, whole
Every percent sentence says: **part = percent × whole**. You can write it as an equation or as a proportion.
"x is 45% of 2,000" is x = 0.45 × 2,000, or x/2,000 = 45/100.
#example Example 1: The whole is missing
28% of x is 1,050. So 0.28x = 1,050, and x = 1,050 ÷ 0.28 = **3,750**.
#example Example 2: The percent is missing
x% of 1,600 is 1,960. 1,960 ÷ 1,600 = 1.225, so x = **122.5**. It is more than 100, because the part is greater than the whole.
#example Example 3: With a proportion
1,710/x = 95/100. The cross products are 95x = 171,000, so x = **1,800**. The whole stands below, just like the 100.
#example Example 4: From one percent to another
35% of x is 1,400. How much is 105% of x? 105% is 3 times 35%, so it is 3 × 1,400 = 4,200. If no such step is easy, find 5% or x first.
#example Example 5: A percent on both sides
65% of x is as much as 130% of 900. Work out the side without x: 1.3 × 900 = 1,170. Then 0.65x = 1,170, and x = 1,170 ÷ 0.65 = 1,800.
#example Example 6: Two sentences, one after the other
45% of x is 1,080, and x is 150% of y. Which number is y?
1. The first sentence gives x: 1,080 ÷ 0.45 = 2,400.
2. Put it into the second sentence: 2,400 = 1.5 × y.
3. y = 2,400 ÷ 1.5 = **1,600**.
#watch Watch out
Do not multiply when the whole is missing. 28% of 1,050 would be much less than 1,050, but the whole must be greater here.
#check Check yourself
Put your number into the sentence and work it out forward. Does it come out true?
#sum Remember
- Part missing: multiply.
- Whole missing: divide the part by the decimal.
- Percent missing: divide the part by the whole, times 100.
- The number after "of" is the whole.`,
  bc: `
# Which coupon saves more?
"20% off" and "$15 off" are two different kinds of numbers. Change the percent into dollars **for your price**, and then compare.
#example Example 1: Percent against dollars
A bike costs $900. Coupon A, 15% off, saves $135. Coupon B, $120 off, saves $120. **Coupon A is better by $15.**
#example Example 2: When are both equal?
For which price is 12% off the same as $96 off? 0.12 × p = $96, so p = $96 ÷ 0.12 = **$800**. For a higher price, the percent is better. For a lower price, the dollars are better.
#example Example 3: "Pay only" and fractions
A sofa costs $1,000. "Pay only 70%" means 30% off: $300. "1/4 off" means 25% off: $250. Change every offer into what you save, and then compare.
#example Example 4: Only one thing is cheaper
Three chairs cost $200 each. Coupon A: the third chair is 60% off. That saves $120. Coupon B: 25% off all three. That saves 25% of $600, and that is $150. B is better by $30.
#example Example 5: Two steps, and a limit
30% off and then 10% off the lower price of $1,000: first $700, then $630. That saves $370, not $400. And "30% off, but never more than $50" saves only $50 here.
#example Example 6: Does the order matter?
For a table that costs $600 you may use two coupons: 15% off and $40 off. How much less do you pay if the $40 coupon comes last?
1. Percent first: 85% of $600 is $510. Then $510 − $40 = $470.
2. Dollars first: $600 − $40 = $560. Then 85% of $560 is $476.
3. The difference is $476 − $470 = **$6**.
Why? If the dollars come first, the percent is taken from a price that is $40 lower. 15% of $40 is $6.
#watch Watch out
Two percents one after the other cannot be added. The second one is taken from the lower price.
#check Check yourself
Subtract both savings from the price. The better coupon must leave the lower price.
#sum Remember
- Change every offer into dollars for the price in the question.
- High prices are good for the percent.
- Look for words such as "only one", "then" and "never more than".`,
  ep: `
# About how much?
Often you do not need the exact number. Change the percent into an **easy percent** nearby, and the number into a round number. Good helpers are 100%, 50%, 25%, 20%, 10% and 1%.
#example Example 1: A percent of a number
9.9% of 81,234 is about 10% of 81,200. That is about **8,120**.
#example Example 2: More than 100%, and only 1%
- 148% of 1,990 is about 150% of 2,000: 2,000 and a half of it, so about 3,000.
- 2.04% of 14,950 is about 2% of 15,000: twice 150, so about 300.
#example Example 3: About what percent?
1,480 of 6,020: that is about 1,500 of 6,000, or 1/4. So it is about 25%.
#example Example 4: About what number?
19.7% of a number is 1,990. 20% is one fifth, so the number is about 5 × 2,000 = 10,000.
#example Example 5: Compare without exact work
Is 31% of 3,050 greater than 900? 30% of 3,000 is 900. Both numbers are a little greater than that, so yes. Is 48% of 1,980 greater than 1,000? Both numbers are a little smaller than in 50% of 2,000, so no.
#example Example 6: From one part to another part
39.6% of a number is 7,980. About how much is 74.5% of the same number?
1. Round: 40% of the number is about 8,000.
2. Then 10% is about 2,000, and the number is about 20,000.
3. 74.5% is about 75%, or 3/4. 3/4 of 20,000 is about **15,000**.
#watch Watch out
Round only a little. 74.5% is near 75%, but not near 100%.
#check Check yourself
Ask: is the percent less than 50%? Then the result must be less than half of the number.
#sum Remember
- Use an easy percent and a round number.
- 10%: one tenth. 1%: one hundredth. 25%: one fourth.
- In two steps, round in each step.
- Both numbers rounded down means: the exact result is a little greater.`,
  ew: `
# From a story to an equation
In every percent story there are a part, a percent and a whole: **part = percent × whole**. Put a letter for the number that is missing.
#example Example 1: The whole is missing
1,404 fans in a hall, or 39% of all, are teens. 1,404 = 0.39n, so n = 1,404 ÷ 0.39 = **3,600** fans.
#example Example 2: The percent is missing
A player hits 1,083 of 1,900 throws. d = 1,083 ÷ 1,900 = 0.57, and that is **57%**.
#example Example 3: Dollars
A company spends 1.5% of its income on paper. That is $615. 0.015n = $615, so n = $615 ÷ 0.015 = **$41,000**.
#example Example 4: The percent of the last group
In a zoo, 48% of the animals are birds and 22% are fish. The other 1,500 are mammals. 100% − 48% − 22% = 30%. So 0.3n = 1,500, and n = 5,000 animals. The birds are 48% of 5,000: **2,400**.
#example Example 5: More than 100%
This year 6,210 guests come. That is 115% of last year's number. n = 6,210 ÷ 1.15 = 5,400. So there are 6,210 − 5,400 = **810** more than last year.
#example Example 6: A percent of the rest
28% of the students of a big school walk. 25% of the others come by bike, and the last 2,160 take the bus. How many students are there?
1. The others are 100% − 28% = 72% of all.
2. 25% of them come by bike, so 75% of them take the bus. 0.75 × 72% = 54% of all.
3. 0.54n = 2,160, so n = 2,160 ÷ 0.54 = **4,000** students.
#watch Watch out
In Example 6, 28% and 25% cannot be added. The 25% belong to the others only.
#check Check yourself
Put your number into the story and go through it once more. Do you get the numbers that are given?
#sum Remember
- The whole stands after the word "of".
- Whole missing: divide the part by the decimal.
- If only the rest is known, find its percent first.`,
  ti: `
# A tip in your head
In a restaurant you can estimate the tip. Round the bill to an easy number, and begin with **10%**: move the decimal point one place to the left.
- 5% is half of 10%.
- 15% is 10% and 5%.
- 20% is twice 10%.
- 25% is one fourth of the bill.
#example Example 1: 15%
A party costs $1,590.40. That is about $1,600. 10% is $160 and 5% is $80. A 15% tip is about **$240**.
#example Example 2: The total
A dinner costs $498.20, and the tip is 21%. 21% of $498.20 is about 20% of $500, and that is $100. The total is about $600.
#example Example 3: About what percent?
A tip of $59 for a bill of $402.50: 10% would be about $40, and 5% about $20. Together that is $60, so the tip is about 15%.
#example Example 4: Which bill?
A tip of $70 is about 20% of the bill. 20% is one fifth, so the bill is about 5 × $70 = **$350**.
#example Example 5: Share it
8 friends share a bill of $398.70 and add a 20% tip. $400 and $80 are $480. Each one pays about $480 ÷ 8 = $60.
#example Example 6: Back to the bill
5 friends share a bill with a 25% tip. Each one pays $75. How much was the bill without the tip?
1. All together pay 5 × $75 = $375.
2. This is the bill, 100%, and the tip, 25%. So $375 is 125% of the bill.
3. 25% is $375 ÷ 5 = $75, because 125% is 5 times 25%.
4. The bill was 4 × $75 = **$300**. Check: 25% of $300 is $75, and $300 + $75 = $375.
#watch Watch out
Do not take 25% off the total. The tip was a percent of the bill, and the bill is smaller than the total.
#check Check yourself
A 20% tip is twice the 10% that you can see at once. Does your tip have this size?
#sum Remember
- Round first, and start with 10%.
- Total = bill + tip.
- The total with a 20% tip is 120% of the bill.`,
  tt: `
# Percents and money
- **Sales tax** is a percent of the price. It is added.
- A **commission** is a percent of a sale. The seller earns it.
#example Example 1: A commission
A house is sold for $620,000, and the commission is 3.25%. 0.0325 × $620,000 = **$20,150**.
#example Example 2: A total with tax
A boat costs $5,000 without tax, and the sales tax is 7.75%. The tax is 0.0775 × $5,000 = $387.50. The total is **$5,387.50**.
#example Example 3: Find the rate
An agent sells a farm for $800,000 and gets $44,000. 44,000 ÷ 800,000 = 0.055, so the commission is **5.5%**.
#example Example 4: Back to the price
With a 5% tax, a piano costs $1,260. The price is 100%, and the total is 105% of it. So the price is $1,260 ÷ 1.05 = **$1,200**. Do not take 5% off $1,260: the tax was a percent of the price.
#example Example 5: Only above a limit
Zoe earns $700 a week plus 8% of the sales above $4,000. This week Zoe earns $1,100. The commission is $1,100 − $700 = $400. $400 ÷ 0.08 = $5,000 is the part above the limit. So the sales are $4,000 + $5,000 = **$9,000**.
#example Example 6: Two kinds of pay
Seller A gets $540 a week plus 2% of all sales. Seller B gets no fixed pay, but 8% of all sales. For which sales do both earn the same?
1. For every dollar of sales, B gets 8% and A gets 2%. So B gets 6% more.
2. These 6% must make up for the $540: 0.06 × s = $540.
3. s = $540 ÷ 0.06 = **$9,000**. Check: A gets $540 + $180 = $720, and B gets 0.08 × $9,000 = $720.
#watch Watch out
"Above $4,000" means that the first $4,000 bring no commission at all.
#check Check yourself
Work forward with your result: price, tax, total. Do you get the number of the story?
#sum Remember
- Total = price + tax.
- From the total back to the price: divide by 1 plus the tax rate as a decimal.
- Rate = commission ÷ sale.`,
  pc: `
# Up or down, by what percent?
The **percent of change** compares the change with the number at the **start**.
percent of change = change ÷ number at the start
A greater number at the end means an increase, and a smaller one means a decrease.
#example Example 1: An increase
From 1,600 to 1,964: the change is 364. 364 ÷ 1,600 = 0.2275. It is a **22.75% increase**.
#example Example 2: A decrease
From 2,500 to 1,100: the change is 1,400. 1,400 ÷ 2,500 = 0.56. It is a **56% decrease**.
#example Example 3: Change a number in one step
2,400 plus 35%: this is 135% of 2,400, so multiply by 1.35 and get 3,240. 2,400 minus 35%: 65% are left, so multiply by 0.65 and get 1,560. These numbers, **1.35** and **0.65**, are called factors.
#example Example 4: Which change is the greatest?
From 1,000 to 300 is a change of 700, and 700 ÷ 1,000 = 0.7, or 70%. From 5,000 to 4,000 is a change of 1,000, but 1,000 ÷ 5,000 = 0.2, or 20%. A greater change can be a smaller percent.
#example Example 5: Two changes
A number falls by 10% and then by 70%. Multiply the factors: 0.9 × 0.3 = 0.27. So 27% are left, and it is a 73% decrease. It is not 80%, because the 70% are taken from a smaller number.
#example Example 6: One of two changes is missing
A number rises by 60%. Then it falls, and now it is 4% less than at the start. By what percent did it fall?
1. After the first change, the factor is 1.6. At the end, it is 0.96.
2. 1.6 × f = 0.96, so the second factor is f = 0.96 ÷ 1.6 = 0.6.
3. 60% are left, so it fell by 100% − 60% = **40%**.
#watch Watch out
60% up and then 64% down is not "4% less". The second percent is taken from a greater number.
#check Check yourself
Start with 100 and go through the changes. That shows the percent at once.
#sum Remember
- Divide the change by the number at the start.
- Increase: 1 + percent. Decrease: 1 − percent.
- Two changes: multiply the two factors.`,
  cw: `
# What was it at the start?
In a story, look for the number at the **start**: it is 100%. Words such as "ago", "last month" or "before" show it. Then: percent = change ÷ start.
#example Example 1: A town grows
Ten years ago a town had 20,000 people. Now it has 23,650. The change is 3,650. 3,650 ÷ 20,000 = 0.1825, so it grew by **18.25%**.
#example Example 2: The new number
A park had 2,000 guests in May and 86% more in June. 186% of 2,000 is 1.86 × 2,000 = **3,720** guests.
#example Example 3: Who changed more?
Ana's time for a run falls from 300 to 285 seconds, and Tao's from 250 to 235. Both are 15 seconds faster. But 15 ÷ 300 is 5%, and 15 ÷ 250 is 6%. Tao's time falls by the greater percent.
#example Example 4: The price now and the change
A piano costs $920 now, after the price went up by $120. Before, it was $920 − $120 = $800. $120 ÷ $800 = 0.15, so it is an increase of 15%. Dividing by $920 would be wrong.
#example Example 5: An area
The length of a garden grows by 50%, and the width shrinks by 30%. For the area, multiply the factors: 1.5 × 0.7 = 1.05. The area grows by 5%.
#example Example 6: The second change is missing
A town had 12,000 people. In the first year the number grew by 15%. In the second year it fell to 11,592. By what percent did it fall in the second year?
1. After the first year: 1.15 × 12,000 = 13,800.
2. This is the start of the second year. The change is 13,800 − 11,592 = 2,208.
3. 2,208 ÷ 13,800 = 0.16, so it fell by **16%**.
#watch Watch out
For the second year, 12,000 is not 100% any more. 100% is always the number right before the change.
#check Check yourself
Take your percent of the start and add it or take it away. Do you get the number at the end?
#sum Remember
- The start is 100%.
- The price before = price now minus the increase, or plus the decrease.
- After each change there is a new 100%.`,
  pe: `
# How good is a guess?
Nobody measures perfectly. The **error** is the difference between the guess and the real value. The **percent error** compares it with the real value:
percent error = error ÷ real value
#example Example 1: A guess that is too high
The guess is 833 {meters|yards}, and the real length is 800. The error is 33. 33 ÷ 800 = 0.04125, so the percent error is **4.125%**.
#example Example 2: A scale
{A bag really weighs 40 kilograms, and the scale shows 39.4. The error is 0.6. 0.6 ÷ 40 = 0.015, so it is **1.5%**|A bag really weighs 50 pounds, and the scale shows 49.1. The error is 0.9. 0.9 ÷ 50 = 0.018, so it is **1.8%**}. It does not matter that the scale shows too little.
#example Example 3: Small things, great percents
2 {centimeters|inches} too much on a book of 10 is an error of 20%. 2 {centimeters|inches} too much on a table of 200 is only 1%.
#example Example 4: What can the scale show?
{The percent error is at most 4%, and a box weighs 200 kilograms. 4% of 200 is 8. So the scale can show any weight from 192 to 208 kilograms|The percent error is at most 4%, and a box weighs 300 pounds. 4% of 300 is 12. So the scale can show any weight from 288 to 312 pounds}.
#example Example 5: An area
The side of a square is 100 {centimeters|inches}, but Lea measures 90. The real area is 10,000, and the wrong one is 8,100. The error is 1,900, and that is 19%. The error of the side is only 10%.
#example Example 6: Two guesses for one thing
{Mei guesses that a tower is 387 meters high. That is 14% too low. Sam guesses 477 meters. What is Sam's percent error?
1. Mei's guess is 86% of the real height: 387 ÷ 0.86 = 450 meters.
2. Sam's error is 477 − 450 = 27 meters.
3. 27 ÷ 450 = 0.06, so Sam's percent error is **6%**|Mei guesses that a tower is 473 feet high. That is 14% too low. Sam guesses 583 feet. What is Sam's percent error?
1. Mei's guess is 86% of the real height: 473 ÷ 0.86 = 550 feet.
2. Sam's error is 583 − 550 = 33 feet.
3. 33 ÷ 550 = 0.06, so Sam's percent error is **6%**}.
#watch Watch out
Never divide by the guess. The real value is 100%.
#check Check yourself
Take the percent of the real value. You must get the error back.
#sum Remember
- Error: the difference, always positive.
- Percent error = error ÷ real value.
- A guess that is 14% too low is 86% of the real value.`,
  po: `
# How many were there before?
You know the number **after** a change and look for the number before. The number before is 100%.
- After an increase of 28%, the new number is 128% of it.
- After a decrease of 28%, the new number is 72% of it.
Write this percent as a decimal and **divide**.
#example Example 1: After an increase
After an increase of 28%, there are 8,960 birds. 8,960 ÷ 1.28 = **7,000** birds before.
#example Example 2: After a decrease
A store sold 35% of its pens and has 2,600 left. 65% are left. 2,600 ÷ 0.65 = **4,000** pens before.
#example Example 3: The equation
The number of bikes fell by 15% to 5,100. So 85% of the old number n is 5,100: 0.85n = 5,100, and n = 6,000.
#example Example 4: Only the change is known
The number of trees fell by 30%. That was 1,500 trees fewer. 1,500 are 30%, so before there were 1,500 ÷ 0.3 = 5,000. Now there are 5,000 − 1,500 = 3,500.
#example Example 5: Two changes, one step at a time
A club grew by 25% in the first year and lost 20% in the second. Now it has 4,000 members. Go back from the end: 4,000 ÷ 0.8 = 5,000, and 5,000 ÷ 1.25 = 4,000. So it is as large as at the start.
#example Example 6: Only the difference is known
An app gained 40% new users in May and lost 15% of all its users in June. Now it has 950 more users than at the start. How many were there at the start?
1. Multiply the factors: 1.4 × 0.85 = 1.19. So now there are 119% of the first number.
2. The 950 users more are 19%.
3. 950 ÷ 0.19 = **5,000** users at the start.
#watch Watch out
Do not take 28% away from 8,960. The 28% were a percent of the old number, not of the new one.
#check Check yourself
Start with your number and make the change. You must get the number of the story.
#sum Remember
- Before = after ÷ (1 + percent), or after ÷ (1 − percent).
- If only the change is known, divide it by its percent.
- Two changes: multiply the factors, or go back one step at a time.`,
  ms: `
# From the cost to the price
A store buys a thing for its **cost**. It adds a **markup**, a percent of the cost, and gets the selling price. In a sale, a **markdown** is taken off: a percent of the price.
#example Example 1: Up, and then down
The cost is $700, and the markup is 60%: 1.6 × $700 = $1,120. On sale at 15% off: 0.85 × $1,120 = **$952**.
#example Example 2: Find the markup
A shop pays $500 for a sofa and sells it for $910. It adds $410. $410 ÷ $500 = 0.82, so the markup is **82%**. Always divide by the cost.
#example Example 3: The profit in percent
Markup 90%, then 20% off. The factors are 1.9 and 0.8. 1.9 × 0.8 = 1.52. The store gets 152% of the cost, so the profit is **52%** of the cost.
#example Example 4: Plan the sale
A store pays $600 for a piano. In a sale at 25% off, it still wants to get 30% more than it paid. So the sale price must be 1.3 × $600 = $780. This is 75% of the regular price: $780 ÷ 0.75 = **$1,040**.
#example Example 5: Less than the cost?
Markup 25%, then 30% off: 1.25 × 0.7 = 0.875. Now the store gets only 87.5% of the cost. It loses 12.5%.
#example Example 6: Some at full price, some on sale
A store buys 100 jackets for $40 each and marks them up by 70%. It sells 80 of them at this price, and the last 20 at half price. How great is the profit in all?
1. The cost of all: 100 × $40 = $4,000.
2. The price: 1.7 × $40 = $68. 80 × $68 = $5,440.
3. Half price is $34, and 20 × $34 = $680.
4. The store gets $5,440 + $680 = $6,120. The profit is $6,120 − $4,000 = **$2,120**.
#watch Watch out
A markup of 60% and then a markdown of 60% does not lead back to the cost. The markdown is a percent of a greater number.
#check Check yourself
Profit = what the store gets minus what it paid, for all things together.
#sum Remember
- Price = cost × (1 + markup).
- Sale price = price × (1 − markdown).
- Profit in percent: compare with the cost.`,
  fp: `
# Which percent is it?
To find a percent, you need two amounts: the part and the amount it is compared with. Tax, tip and markup are compared with the price **before** they were added. A discount is compared with the **full price**.
#example Example 1: The tax rate
A sofa costs $800, or $826 with tax. The tax is $26. 26 ÷ 800 = 0.0325, so it is **3.25%**.
#example Example 2: The discount
A piano for $1,500 is on sale for $1,080. You save $420. $420 ÷ $1,500 = 0.28, so it is **28% off**.
#example Example 3: A tip
A dinner costs $250, and with the tip it is $295. The tip is $45. 45 ÷ 250 = 0.18, so it is an 18% tip.
#example Example 4: A group price
One ticket costs $90. A group pays $720 for 10 tickets. Without a discount they would cost $900. They save $180, and 180 ÷ 900 = 0.2, so it is 20%.
#example Example 5: One discount for two
45% off, and then another 20% off the sale price. You pay 0.55 × 0.8 = 0.44, or 44%. So it is the same as **56% off**, not 65%.
#example Example 6: The second discount is missing
A sofa for $1,200 is 35% off. With a coupon, another percent is taken off the sale price. Now you pay $702. What percent does the coupon take off?
1. The sale price: 0.65 × $1,200 = $780.
2. The coupon saves $780 − $702 = $78.
3. Compare it with the sale price: 78 ÷ 780 = 0.1, so the coupon takes **10%** off.
In the same way you find a tax rate after a sale: compare the tax with the sale price.
#watch Watch out
$45 is not 45%. Dollars become a percent only when you divide by the right price.
#check Check yourself
Take your percent of the price and work forward. The dollars of the story must come out.
#sum Remember
- Subtract first, then divide by the price before the change.
- Two discounts: multiply what you still pay.
- After a sale, the sale price is the new 100%.`,
  pt: `
# Find the percent, then use it
Percent × price gives an amount in dollars. Then read the question again. Does it ask for the **amount**, or for what is **left** or **paid in the end**?
#example Example 1: The tax
The tax on a boat for $9,300 is 5.25%. 0.0525 × $9,300 = **$488.25**.
#example Example 2: Tax for two things
You buy a bag for $151.50 and a game for $48.50. The tax is 7%. Add first: $200. 7% of $200 is **$14**. That is quicker than two taxes.
#example Example 3: Percents of the same amount
Zoe earns $3,000. 18% goes to taxes and 4% to savings. Both are percents of $3,000, so you may add them: 22%. 78% are left: 0.78 × $3,000 = **$2,340**.
#example Example 4: A discount and shipping
An order costs $600. You get 15% off, and then $12 is added for shipping. 0.85 × $600 = $510, and $510 + $12 = **$522**. The $12 get no discount.
#example Example 5: Discount first or tax first?
$600, 20% off, 5% tax. Discount first: $480, and then $504. Tax first: $630, and then $504. Both ways multiply by 0.8 and by 1.05, so the total is the same. And if the first $100 of a price are free of tax, take the percent only of the rest.
#example Example 6: How much money is left?
Ben has $1,000 and buys a sofa that costs $950. It is 20% off, and then 7.5% sales tax is added. How much money is left?
1. The sale price: 0.8 × $950 = $760.
2. The tax: 0.075 × $760 = $57. The total is $817.
3. Left: $1,000 − $817 = **$183**.
#watch Watch out
20% off and 7.5% tax is not 12.5% off. The tax is taken from the sale price, not from the full price.
#check Check yourself
After a discount you pay less than before, and with tax a little more again. Does your total fit?
#sum Remember
- Percents of the same amount may be added.
- Percents of different amounts may not.
- Discounts are taken off, and tax and shipping are added.`,
  sp: `
# What did it cost at first?
The **original price** is 100%. After 28% off you pay 72% of it. So divide the sale price by 0.72.
#example Example 1: Back to the original price
After 28% off, a sofa costs $864. $864 ÷ 0.72 = **$1,200**.
#example Example 2: Only the saving is known
A discount of 35% takes $350 off the price of a piano. $350 ÷ 0.35 = $1,000. You pay $1,000 − $350 = **$650**.
#example Example 3: Two things together
A tent and a boat are both 20% off and cost $960 together. Before, they cost $960 ÷ 0.8 = $1,200 together. The tent was $300, so the boat was $900.
#example Example 4: One thing is cheaper
You buy 3 equal chairs, and the third one is half price. You pay $250. That is the price of 2.5 chairs. So one chair costs $250 ÷ 2.5 = **$100**.
#example Example 5: A tax after the sale
A bike is 30% off. With 5% tax you pay $735. Go back twice: $735 ÷ 1.05 = $700 is the sale price, and $700 ÷ 0.7 = $1,000 is the original price.
#example Example 6: A percent and then dollars
A sofa is 15% off. At the register, another $24 is taken off. Lea pays $741. What was the original price?
1. Undo the last step first: $741 + $24 = $765. That is the sale price.
2. It is 85% of the original price: $765 ÷ 0.85 = **$900**.
Check it forward: 85% of $900 is $765, and $765 − $24 = $741.
#watch Watch out
Do not add 28% to the sale price. 28% of $864 is less than 28% of $1,200, so you would get too little.
#check Check yourself
Start with your original price and go through the sale. You must get the price that was paid.
#sum Remember
- Original price = sale price ÷ (1 − discount).
- Saving known: divide it by the discount.
- With more steps, go back from the end, one step at a time.`,
  si: `
# Money for lending money
Who lends money gets **interest**. Who borrows money pays interest. With **simple interest**, it is a percent of the first amount, and it is the same every year.
interest = amount × rate × time in years
#example Example 1: Many years
$9,700 at 4.3% for 12 years. One year gives 0.043 × $9,700 = $417.10. 12 years give 12 × $417.10 = **$5,005.20**.
#example Example 2: The whole account
$8,000 at 3.5% for 9 years: the interest is 9 × $280 = $2,520. The account holds the first amount, too: **$10,520**.
#example Example 3: Months
Months are a part of a year. 9 months are 9/12 = 0.75 years. $8,000 at 6% for 9 months: one year gives $480, and 0.75 × $480 = **$360**.
#example Example 4: Find the rate
$8,000 earns $1,800 in 9 years. One year gives $200. $200 ÷ $8,000 = 0.025, so the rate is **2.5%**.
#example Example 5: Back to the first amount
After 9 years at 4%, an account holds $10,880. The interest is 9 × 4% = 36% of the first amount. So $10,880 is 136% of it: $10,880 ÷ 1.36 = **$8,000**.
#example Example 6: Two accounts together
Mei puts $7,000 into an account with 2% simple interest per year, and $6,500 into another one with 4%. After how many years is the interest of both accounts $3,600 in all?
1. One year: 0.02 × $7,000 = $140, and 0.04 × $6,500 = $260.
2. Both together give $400 per year.
3. $3,600 ÷ $400 = **9** years.
#watch Watch out
Do not add the two rates. 2% and 4% are taken from two different amounts.
To compare two loans, work out the interest for the whole time of each one. A low rate for many years can cost more than a high rate for a few years.
#check Check yourself
Work out the interest for one year first. Most questions about simple interest become easy then.
#sum Remember
- Interest = amount × rate × time.
- Months: divide by 12.
- In the account there are the first amount and the interest.
- Rate for all years = rate per year × years.`,
});
