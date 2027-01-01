// Grade 7 Topic 2: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";

export const INTRO2 = intros({
  ur: `
# How much for 1?
A **rate** compares two amounts of different kinds, such as {kilometers and hours or liters and minutes|miles and hours or gallons and minutes}. A **unit rate** tells how much belongs to 1: to 1 hour, 1 minute or 1 second. To find it, divide.
#example Example 1: The amount for 1 minute
A machine packs 903 bags in 7 minutes. 903 ÷ 7 = 129. The unit rate is **129 bags per minute**.
#example Example 2: Hours and minutes
{A car goes 387 kilometers in 4 hours 30 minutes. 30 minutes are half an hour, so the time is 4.5 hours. 387 ÷ 4.5 = **86** kilometers per hour|A car goes 261 miles in 4 hours 30 minutes. 30 minutes are half an hour, so the time is 4.5 hours. 261 ÷ 4.5 = **58** miles per hour}.
Minutes are parts of 60: 15 minutes are 15/60 = 0.25 hours, and 45 minutes are 0.75 hours.
#example Example 3: Two unit rates
{A pump moves 400 liters in 500 seconds. 400 ÷ 500 = 0.8 liters per second, and 500 ÷ 400 = 1.25 seconds per liter|A pump moves 400 gallons in 500 seconds. 400 ÷ 500 = 0.8 gallons per second, and 500 ÷ 400 = 1.25 seconds per gallon}. Every rate can be read in both directions.
#example Example 4: Read a gauge twice
{At 8:00 a water gauge shows 1,200 liters, and at 8:20 it shows 1,950. In 20 minutes 1,950 − 1,200 = 750 liters have gone through. 750 ÷ 20 = **37.5** liters per minute|At 8:00 a water gauge shows 1,200 gallons, and at 8:20 it shows 1,950. In 20 minutes 1,950 − 1,200 = 750 gallons have gone through. 750 ÷ 20 = **37.5** gallons per minute}.
#example Example 5: Less time for each one
A machine fills 20 boxes in 4 minutes. That is 5 boxes per minute, or 60 ÷ 5 = 12 seconds per box. After a repair it needs 2 seconds less, so 10 seconds per box. Now it fills 60 ÷ 10 = 6 boxes per minute.
#example Example 6: One starts later
{Tap A fills 200 liters in 10 minutes. It runs alone for 3 minutes. Then tap B, with 240 liters in 8 minutes, is opened, too. After how many minutes in all are there 1,060 liters?
1. The unit rates: A fills 20 and B fills 30 liters per minute. Together that is 50.
2. In the first 3 minutes, A fills 3 × 20 = 60 liters. So 1,060 − 60 = 1,000 liters are left.
3. Both together need 1,000 ÷ 50 = 20 minutes. In all that is 3 + 20 = **23** minutes|Tap A fills 100 gallons in 10 minutes. It runs alone for 3 minutes. Then tap B, with 120 gallons in 8 minutes, is opened, too. After how many minutes in all are there 530 gallons?
1. The unit rates: A fills 10 and B fills 15 gallons per minute. Together that is 25.
2. In the first 3 minutes, A fills 3 × 10 = 30 gallons. So 530 − 30 = 500 gallons are left.
3. Both together need 500 ÷ 25 = 20 minutes. In all that is 3 + 20 = **23** minutes}.
#watch Watch out
4 hours 30 minutes are 4.5 hours, not 4.3 hours. An hour has 60 minutes, not 100.
#check Check yourself
Multiply back: the unit rate times the time must give the whole amount.
#sum Remember
- Unit rate = amount ÷ time.
- "Per hour" and "hours per" are different directions.
- Two rates at the same time: add them, or subtract them if one takes away.`,
  up: `
# What does one cost?
The **unit price** is the price of one piece or of 1 {kilogram|pound}. Divide the total price by the amount. With unit prices you can compare offers of different sizes.
#example Example 1: Price for one
9 mugs cost $207. $207 ÷ 9 = $23. The unit price is **$23 per mug**.
#example Example 2: The amount is a decimal
{5.5 kilograms of rice cost $12.10. $12.10 ÷ 5.5 = $121 ÷ 55 = **$2.20** per kilogram|5.5 pounds of rice cost $7.15. $7.15 ÷ 5.5 = $71.50 ÷ 55 = **$1.30** per pound}.
#example Example 3: A part of 1 {kilogram|pound}
{500 grams of tea cost $13.50. 1,000 grams are twice as much, so 1 kilogram costs 2 × $13.50 = **$27**. For 350 grams at $9.10, divide first: $9.10 ÷ 350 = $0.026 for 1 gram, and 1,000 times as much is $26|8 ounces of tea cost $6.75. 16 ounces are twice as much, so 1 pound costs 2 × $6.75 = **$13.50**. For 3 ounces at $2.40, divide first: $2.40 ÷ 3 = $0.80 for 1 ounce, and 16 × $0.80 = $12.80}.
#example Example 4: Which bag is cheaper?
{Bag A has 1 1/2 kilograms for $13.20, and bag B has 2 1/2 kilograms for $21. A costs $13.20 ÷ 1.5 = $8.80 per kilogram, and B costs $21 ÷ 2.5 = $8.40. B is cheaper, although it costs more in all|Bag A has 1 1/2 pounds for $7.20, and bag B has 2 1/2 pounds for $11. A costs $7.20 ÷ 1.5 = $4.80 per pound, and B costs $11 ÷ 2.5 = $4.40. B is cheaper, although it costs more in all}.
#example Example 5: Free pieces
You take 12 mugs home and pay only 10 of them, at $3.60 each. You pay 10 × $3.60 = $36 for 12 mugs. So one mug really costs $36 ÷ 12 = **$3**.
#example Example 6: The price of a mix
{A shop mixes 4 kilograms of peanuts at $6.50 per kilogram with 6 kilograms of raisins at $4 per kilogram. What does 1 kilogram of the mix cost?
1. The peanuts cost 4 × $6.50 = $26, and the raisins cost 6 × $4 = $24.
2. Together that is $50 for 4 + 6 = 10 kilograms.
3. $50 ÷ 10 = **$5** per kilogram|A shop mixes 4 pounds of peanuts at $3.50 per pound with 6 pounds of raisins at $2.50 per pound. What does 1 pound of the mix cost?
1. The peanuts cost 4 × $3.50 = $14, and the raisins cost 6 × $2.50 = $15.
2. Together that is $29 for 4 + 6 = 10 pounds.
3. $29 ÷ 10 = **$2.90** per pound}.
The price is nearer to the price of the raisins, because there are more raisins.
#watch Watch out
For a mix, do not just take the middle of both prices. That works only if both weights are equal.
#check Check yourself
A unit price of a mix must lie between the two prices.
#sum Remember
- Unit price = total price ÷ amount.
- Compare unit prices, not totals.
- With free pieces, divide by all the pieces you take home.`,
  cr: `
# The same 1 for both
Who is faster? Which car needs less fuel? You can only compare two rates if both belong to the same 1: 1 hour, 1 minute or 1 {liter|gallon}. So find both unit rates first.
#example Example 1: Two printers
Printer A makes 410 pages in 5 minutes, and printer B makes 602 pages in 7 minutes. A: 410 ÷ 5 = 82. B: 602 ÷ 7 = 86 pages per minute. So B is faster, by 4 pages per minute.
#example Example 2: Mind the direction
Machine A makes 21 lids per minute. Machine B needs 2.5 seconds for each lid. These are different kinds of rates. Change B: 60 ÷ 2.5 = **24** lids per minute. So B is faster, by 3 per minute.
#example Example 3: People and land
{North Town has 9,000 people on 18 square kilometers, and South Town has 9,600 people on 24 square kilometers. 9,000 ÷ 18 = 500, and 9,600 ÷ 24 = 400 people per square kilometer|North Town has 9,000 people on 18 square miles, and South Town has 9,600 people on 24 square miles. 9,000 ÷ 18 = 500, and 9,600 ÷ 24 = 400 people per square mile}. North Town is more crowded, although it has fewer people.
#example Example 4: When do two plans cost the same?
Plan A costs $0.50 per page. Plan B costs $20 once and then $0.30 per page. With each page, A costs $0.50 − $0.30 = $0.20 more. The $20 are reached after $20 ÷ $0.20 = **100** pages. For more pages, B is cheaper.
#example Example 5: How far behind?
{Two friends start together. One walks 6 kilometers in 60 minutes, the other needs 80 minutes for them. When the first one has walked 12 kilometers, 120 minutes have gone by. The second one walks 6 ÷ 80 × 120 = 9 kilometers in this time. So the second one is 12 − 9 = 3 kilometers behind|Two friends start together. One runs 6 miles in 60 minutes, the other needs 80 minutes for them. When the first one has run 12 miles, 120 minutes have gone by. The second one runs 6 ÷ 80 × 120 = 9 miles in this time. So the second one is 12 − 9 = 3 miles behind}.
#example Example 6: Catching up
{Ben is 7 kilometers ahead of Zoe. Ben rides 9 kilometers in 30 minutes, and Zoe rides 8 kilometers in 15 minutes, both in the same direction. After how many minutes does Zoe catch up?
1. Ben rides 18 kilometers per hour, and Zoe rides 32.
2. Every hour, Zoe comes 32 − 18 = 14 kilometers nearer.
3. For 7 kilometers, that takes 7 ÷ 14 = 1/2 hour. These are 30 minutes|Ben is 5 miles ahead of Zoe. Ben rides 5 miles in 30 minutes, and Zoe rides 5 miles in 15 minutes, both in the same direction. After how many minutes does Zoe catch up?
1. Ben rides 10 miles per hour, and Zoe rides 20.
2. Every hour, Zoe comes 20 − 10 = 10 miles nearer.
3. For 5 miles, that takes 5 ÷ 10 = 1/2 hour. These are 30 minutes}.
#watch Watch out
More seconds for one piece means slower, not faster.
#check Check yourself
Ask for both: how much in exactly 1 hour, or exactly 1 minute?
#sum Remember
- Find both unit rates, with the same 1.
- "How much more per hour" is the difference of the unit rates.
- A head start ÷ the difference of the speeds gives the time to catch up.`,
  er: `
# Ratios that are equal
Mix 2 cans of blue and 3 cans of yellow paint, and you get a green. With 4 cans of blue and 6 cans of yellow you get the same green. The ratios 2:3 and 4:6 are **equivalent**. You get equivalent ratios by multiplying both numbers by the same number.
#example Example 1: Think in parts
Cats and dogs are in the ratio 13:17, and there are 390 cats. One part is 390 ÷ 13 = 30. So there are 17 × 30 = **510 dogs**.
#example Example 2: The whole is known
{Red and white paint are mixed 11:9. There are 50 liters in all|Red and white paint are mixed 11:9. There are 50 gallons in all}. The whole has 11 + 9 = 20 parts. One part is 50 ÷ 20 = 2.5, and the red paint is 11 × 2.5 = **27.5** {liters|gallons}.
#example Example 3: The difference is known
Two friends save money in the ratio 12:7. One has $65 more than the other. The $65 are 12 − 7 = 5 parts, so one part is $13. They have 12 × $13 = **$156** and 7 × $13 = **$91**.
#example Example 4: Two ratios in a chain
The ratio of pens to books is 9:2, and the ratio of books to bags is 5:3. There are 450 pens. Go step by step: 450 ÷ 9 × 2 = 100 books, and then 100 ÷ 5 × 3 = 60 bags.
#example Example 5: Add more of one thing
{A drink has 20 liters of juice and 25 liters of water. The ratio should be 1:2. For 20 liters of juice, 40 liters of water are needed. So 40 − 25 = 15 liters of water are missing|A drink has 20 gallons of juice and 25 gallons of water. The ratio should be 1:2. For 20 gallons of juice, 40 gallons of water are needed. So 40 − 25 = 15 gallons of water are missing}.
#example Example 6: First the amounts, then the new ratio
Red and blue beads are in the ratio 3:8, and there are 220 beads in all. How many red beads must be added so that the ratio is 7:8?
1. The whole has 3 + 8 = 11 parts, and one part is 220 ÷ 11 = 20. So there are 60 red and 160 blue beads.
2. The blue beads stay: 160. For the ratio 7:8, one part is 160 ÷ 8 = 20, and 7 × 20 = 140 red beads are needed.
3. 140 − 60 = **80** red beads must be added.
#watch Watch out
Adding the same number to both parts changes the ratio: 2:3 is not the same as 4:5.
#check Check yourself
Write your amounts as a ratio, and simplify. You must get the ratio of the question.
#sum Remember
- Divide the amount you know by its parts: that is one part.
- A total belongs to all parts together. A difference belongs to the difference of the parts.
- If only one thing is added, the other one stays as it is.`,
  uf: `
# Unit rates with fractions
"Per hour" still means: divide by the hours. This also works when the time or the amount is a fraction. To divide by a fraction, multiply by its reciprocal.
#example Example 1: Laps per hour
A drone flies 10/11 of a lap in 1/22 hour. 10/11 ÷ 1/22 = 10/11 × 22 = 20. It flies **20 laps per hour**.
#example Example 2: Which number comes first?
{A machine digs 2 1/2 meters in 3/10 hour.
- Meters per hour: 2 1/2 ÷ 3/10 = 5/2 × 10/3 = **8 1/3**.
- Hours per meter: 3/10 ÷ 2 1/2 = 3/10 × 2/5 = **3/25**.|A machine digs 2 1/2 yards in 3/10 hour.
- Yards per hour: 2 1/2 ÷ 3/10 = 5/2 × 10/3 = **8 1/3**.
- Hours per yard: 3/10 ÷ 2 1/2 = 3/10 × 2/5 = **3/25**.}
What stands after "per" is the number that you divide by.
#example Example 3: The whole wall
{3 1/3 liters of paint are enough for 2/9 of a wall. For the whole wall: 3 1/3 ÷ 2/9 = 10/3 × 9/2 = **15** liters|3 1/3 gallons of paint are enough for 2/9 of a wall. For the whole wall: 3 1/3 ÷ 2/9 = 10/3 × 9/2 = **15** gallons}.
#example Example 4: Minutes first
{A bike goes 3 1/2 kilometers in 12 minutes. 12 minutes are 12/60 = 1/5 hour. 3 1/2 ÷ 1/5 = 7/2 × 5 = **17 1/2** kilometers per hour|A bike goes 2 1/2 miles in 12 minutes. 12 minutes are 12/60 = 1/5 hour. 2 1/2 ÷ 1/5 = 5/2 × 5 = **12 1/2** miles per hour}.
#example Example 5: Two speeds
{One runner goes 3 3/4 kilometers in 1/4 hour, and another goes 3 3/4 kilometers in 3/10 hour. The speeds are 15/4 × 4 = 15 and 15/4 × 10/3 = 12 1/2 kilometers per hour. The difference is 15 − 12 1/2 = 2 1/2|One runner goes 2 1/4 miles in 1/4 hour, and another goes 2 1/4 miles in 3/10 hour. The speeds are 9/4 × 4 = 9 and 9/4 × 10/3 = 7 1/2 miles per hour. The difference is 9 − 7 1/2 = 1 1/2}.
#example Example 6: Fill the rest
A pump fills 2/9 of a pool in 1/3 hour. The pool is already 1/5 full. How many minutes does the pump need for the rest?
1. In one hour: 2/9 ÷ 1/3 = 2/9 × 3 = 2/3 of the pool.
2. The rest is 1 − 1/5 = 4/5 of the pool.
3. The time is 4/5 ÷ 2/3 = 4/5 × 3/2 = 6/5 hours.
4. 6/5 × 60 = **72** minutes.
#watch Watch out
Turn only the second number around, the one you divide by. And write mixed numbers as one fraction first.
#check Check yourself
Less than an hour for the trip? Then the distance for a whole hour must be greater.
#sum Remember
- "A per B" means A ÷ B.
- Dividing by a fraction: multiply by the reciprocal.
- Minutes become a part of an hour: divide by 60.`,
  dp: `
# Two equal ratios
A **proportion** is an equation that says: two ratios are equal. 2/3 = 10/15 is a proportion. But 2:3 and 9:15 are not equal, so these two ratios do not form a proportion.
There are two ways to test it.
#example Example 1: Simplest form
Do 95/114 and 125/150 form a proportion? 95/114: divide both numbers by 19 and get 5/6. 125/150: divide both by 25 and get 5/6, too. Yes, they form a proportion.
#example Example 2: Cross products
Do 34/51 and 38/57 form a proportion? Multiply across the equal sign: 34 × 57 = 1,938, and 51 × 38 = 1,938. The **cross products** are equal, so they do.
Why does it work? If a/b = c/d, multiply both sides by b and by d. Then a × d = b × c is left.
#example Example 3: Ratios with decimals
Is 7.5:20 equal to 1.5:4? Multiply both numbers of 1.5:4 by 5: 7.5:20. Yes.
#example Example 4: Ratios with fractions
Write 2 1/6 : 1 1/2 with whole numbers. Multiply both numbers by the common denominator 6: 2 1/6 × 6 = 13, and 1 1/2 × 6 = 9. So it is **13:9**.
#example Example 5: Build a proportion from four numbers
6, 15, 40 and 100: multiply the least and the greatest number: 6 × 100 = 600. Multiply the other two: 15 × 40 = 600. Both are equal, so 6/15 = 40/100 is true.
#example Example 6: The same number is added
The same number is added to both parts of 5:14. Now the ratio forms a proportion with 7:10. Which number was added?
1. The difference of the two parts stays the same: 14 − 5 = 9.
2. In 7:10 the difference is 3. So multiply both parts by 9 ÷ 3 = 3: 21:30.
3. 21 − 5 = 16, and 30 − 14 = 16. So **16** was added.
#watch Watch out
Adding is not multiplying. 5:14 and 21:30 have the same difference, but they are not equal ratios.
#check Check yourself
Use the second way, too: if the simplest forms are equal, the cross products must be equal.
#sum Remember
- A proportion says that two ratios are equal.
- Test it with the simplest forms or with the cross products.
- Multiply both parts by the same number, and the ratio stays. Add the same number, and it changes.`,
  sp: `
# Find the missing number
In a proportion, one number can be unknown. The cross products help you to find it, because they must be equal.
#example Example 1: x on top
x/340 = 45/51. Multiply across the equal sign: 51x = 340 × 45 = 15,300. Then divide by 51: x = **300**.
#example Example 2: x below
65/x = 26/150. The cross products are 26x = 65 × 150 = 9,750. So x = 9,750 ÷ 26 = **375**.
#example Example 3: Simplify first
49/70 = x/130. In simplest form, 49/70 is 7/10. Then x is 130 ÷ 10 × 7 = **91**. Small numbers save work.
#example Example 4: Decimals and fractions
- 2.5/x = 7/14: the right side is 1/2. So x is twice as much as 2.5, and that is 5.
- The ratio of x to 4/5 is equal to the ratio 5 : 16. The cross products are x × 16 and 4/5 × 5, and the second one is 4. So x = 4 ÷ 16 = **1/4**.
#example Example 5: More than x in one place
(x + 15)/40 = 63/56. Call the whole place x + 15 one number. 63/56 = 9/8, and 9/8 of 40 is 45. So x + 15 = 45, and x = 30.
#example Example 6: Two proportions in a chain
9/x = 15/200, and x/y = 40/27. Which number is y?
1. Find x first: 15x = 9 × 200 = 1,800, so x = 120.
2. Put it into the second proportion: 120/y = 40/27.
3. 120 is 3 times 40. So y is 3 times 27: **81**.
#watch Watch out
Multiply across the equal sign: the top of one side with the bottom of the other side. Do not multiply the two numbers on top.
#check Check yourself
Put your number in. Then simplify both sides: they must be equal.
#sum Remember
- Cross products are equal in every proportion.
- Divide by the number beside x.
- If x + 15 stands in one place, find the whole place first, then x.`,
  sw: `
# Write a proportion for a story
Many stories say that two amounts grow together in the same ratio: maps, recipes, shadows, prices. Then you can write a proportion.
#example Example 1: The same order on both sides
17 chairs cost $663. What do 23 chairs cost? Put the chairs on top and the dollars below, on both sides: 17/663 = 23/x. Then 17x = 663 × 23 = 15,249, and x = **897**. They cost $897.
#example Example 2: A map
{3 centimeters on a map stand for 42 kilometers. How long is a road that is 11 centimeters on the map? 3/42 = 11/x, so x = 42 × 11 ÷ 3 = **154** kilometers|3 inches on a map stand for 42 miles. How long is a road that is 11 inches on the map? 3/42 = 11/x, so x = 42 × 11 ÷ 3 = **154** miles}.
#example Example 3: Shadows
{At the same time, heights and shadows have the same ratio. A child is 1.5 meters high and has a shadow of 2 meters. A house has a shadow of 18 meters. 1.5/2 = x/18, so x = **13.5** meters|At the same time, heights and shadows have the same ratio. A child is 4.5 feet high and has a shadow of 6 feet. A house has a shadow of 42 feet. 4.5/6 = x/42, so x = **31.5** feet}.
#example Example 4: A small test for many
A test finds 3 broken toys among 150. How many broken ones are there among 5,000, at the same rate? 3/150 = x/5,000, so x = **100**.
#example Example 5: One step more
{A recipe for 4 people needs 0.7 kilograms of pasta. Ana cooks for 10 people and has 2 kilograms. 4/0.7 = 10/x, so x = 1.75 kilograms. But the question may ask what is left: 2 − 1.75 = **0.25** kilograms|A recipe for 4 people needs 1.5 pounds of pasta. Ana cooks for 10 people and has 4 pounds. 4/1.5 = 10/x, so x = 3.75 pounds. But the question may ask what is left: 4 − 3.75 = **0.25** pounds}.
#example Example 6: An area on a map
{On a map, 2 centimeters stand for 7 kilometers. A forest is a rectangle, 6 centimeters long and 4 centimeters wide on the map. How large is the forest?
1. The length: 6 is 3 × 2, so it is 3 × 7 = 21 kilometers.
2. The width: 4 is 2 × 2, so it is 2 × 7 = 14 kilometers.
3. The area: 21 × 14 = **294** square kilometers|On a map, 2 inches stand for 7 miles. A forest is a rectangle, 6 inches long and 4 inches wide on the map. How large is the forest?
1. The length: 6 is 3 × 2, so it is 3 × 7 = 21 miles.
2. The width: 4 is 2 × 2, so it is 2 × 7 = 14 miles.
3. The area: 21 × 14 = **294** square miles}.
First change both lengths, and then multiply.
#watch Watch out
If chairs stand on top on one side, chairs must stand on top on the other side, too.
#check Check yourself
Is the answer sensible? More chairs must cost more, and a longer shadow belongs to a higher thing.
#sum Remember
- Decide what the ratios compare, and keep the order.
- Put x where the unknown number belongs.
- Read the question again at the end: x may be only one step on the way.`,
  dw: `
# Is the ratio the same?
Two drinks taste the same if their ratios are equal. Two offers are equally good if their unit prices are equal. So find the value for **one**, and compare.
#example Example 1: Seats in rows
In one hall, 3 rows have 69 seats. In another hall, 7 rows have 161 seats. 69 ÷ 3 = 23, and 161 ÷ 7 = 23. It is always 23 seats per row, so the ratios form a proportion.
#example Example 2: Does it taste the same?
{Drink A has 9 liters of water for 20 spoons of syrup, and drink B has 14 liters for 35 spoons. 9 ÷ 20 = 0.45, and 14 ÷ 35 = 0.4 liters per spoon|Drink A has 9 cups of water for 20 spoons of syrup, and drink B has 14 cups for 35 spoons. 9 ÷ 20 = 0.45, and 14 ÷ 35 = 0.4 cups per spoon}. The values are not equal, so the drinks do not taste the same.
#example Example 3: The same speed?
{A train goes 275 kilometers in 2.5 hours, and another goes 550 kilometers in 5 hours. 275 ÷ 2.5 = 110, and 550 ÷ 5 = 110. Both go **110** kilometers per hour|A train goes 175 miles in 2.5 hours, and another goes 350 miles in 5 hours. 175 ÷ 2.5 = 70, and 350 ÷ 5 = 70. Both go **70** miles per hour}.
#example Example 4: Make a picture smaller
{A flag is 90 centimeters long and 60 centimeters wide. Its length is cut by 30 centimeters. That is 1/3 of the length. So 1/3 of the width must be cut, too: 20 centimeters. The new flag is 60 by 40, and 60/40 = 90/60|A flag is 90 inches long and 60 inches wide. Its length is cut by 30 inches. That is 1/3 of the length. So 1/3 of the width must be cut, too: 20 inches. The new flag is 60 by 40, and 60/40 = 90/60}.
#example Example 5: Three amounts
{A mix has 10 liters of blue, 4 liters of white and 6 liters of red|A mix has 10 gallons of blue, 4 gallons of white and 6 gallons of red}. In which mix is the color the same? 25 blue, 10 white and 15 red fit: each number is 2.5 times as great. 20 blue, 14 white and 16 red do not fit: 10 was added each time.
#example Example 6: Get the same color
{Zoe mixes 10 liters of blue paint with 4 liters of white paint. Ben has mixed 35 liters of blue with 6 liters of white. How much white must Ben add to get the same color?
1. Zoe takes 10 ÷ 4 = 2.5 liters of blue for 1 liter of white.
2. For 35 liters of blue, Ben needs 35 ÷ 2.5 = 14 liters of white.
3. 6 are there already, so 14 − 6 = **8** liters are missing|Zoe mixes 10 gallons of blue paint with 4 gallons of white paint. Ben has mixed 35 gallons of blue with 6 gallons of white. How much white must Ben add to get the same color?
1. Zoe takes 10 ÷ 4 = 2.5 gallons of blue for 1 gallon of white.
2. For 35 gallons of blue, Ben needs 35 ÷ 2.5 = 14 gallons of white.
3. 6 are there already, so 14 − 6 = **8** gallons are missing}.
#watch Watch out
The same difference does not mean the same ratio. 10 and 4 have the difference 6, and so have 8 and 2, but the colors are not the same.
#check Check yourself
Multiply back: value for one × number = amount, for every pair.
#sum Remember
- Find the value for one in each pair, and compare.
- All amounts must be multiplied by the same number.
- Adding the same number to all amounts changes the ratio.`,
  pe: `
# Always the same number times x
If one ticket costs $12, then x tickets cost y = 12x dollars. y is always 12 times x. We say: y is **proportional** to x. The number 12 is the **constant of proportionality**, and its letter is k.
The equation always has the form y = kx.
#example Example 1: Which equations have this form?
- y = 0.45x: yes, k = 0.45.
- y = x/20: yes, because x/20 is 1/20 of x. So k = 1/20.
- y = 12x + 5: no. Something is added.
- y = 12/x: no. Here 12 is divided by x.
#example Example 2: Look at x = 0
In a proportional relationship, x = 0 gives y = 0. With y = 12x + 5, x = 0 gives 5. So it is not proportional.
#example Example 3: Rewrite it
21y = 42x. Divide both sides by 21: y = 2x. So y is proportional to x, and k = 2. And y − 20x = 0 is the same as y = 20x.
#example Example 4: k as a fraction
40y = 15x. Divide both sides by 40: y = 15/40 x = 3/8 x. So k = **3/8**. The number beside y goes below.
#example Example 5: A missing number
For which b is y = 20(x + 3) − b proportional? Take away the parentheses: y = 20x + 60 − b. Nothing may be left beside 20x, so b = **60**.
#example Example 6: x on both sides
45y − 20x = 70x. What is the constant of proportionality?
1. Add 20x to both sides: 45y = 90x.
2. Divide both sides by 45: y = 2x. So k = 2.
In the same way, 50y − 20x = 15x gives 50y = 35x, and k = 35/50 = **7/10**.
#watch Watch out
In 40y = 15x, k is not 40/15. Divide by the number that stands beside y.
#check Check yourself
Test two numbers: x = 1 and x = 2. In a proportional relationship, the second y is twice the first one.
#sum Remember
- Proportional means y = kx, and nothing is added or subtracted.
- x = 0 gives y = 0.
- Some equations must be rewritten before you see it.`,
  pt: `
# Test a table
In a table of a proportional relationship, every y is the same number of times its x. So y ÷ x is the same in every column.
#example Example 1: Divide in every column
x is 30, 50 and 80, and y is 510, 850 and 1,360. 510 ÷ 30 = 17, 850 ÷ 50 = 17, and 1,360 ÷ 80 = 17. So y is proportional to x, and k = 17.
#example Example 2: One column is enough to say no
x is 30, 50 and 80, and y is 510, 850 and 1,400. The last column gives 1,400 ÷ 80 = 17.5. So y is not proportional to x.
#example Example 3: Adding is not multiplying
x is 30, 50 and 80, and y is 45, 65 and 95. Every y is 15 more than its x. But 45 ÷ 30 = 1.5 and 65 ÷ 50 = 1.3. So this is not proportional.
#example Example 4: Fill a gap
In a proportional table, x = 40 belongs to y = 260. So k = 260 ÷ 40 = 6.5.
- For x = 70, y = 70 × 6.5 = **455**.
- For y = 585, x = 585 ÷ 6.5 = **90**.
#example Example 5: The same number too much
x is 20, 30 and 40, and y is 67, 97 and 127. From column to column x grows by 10 and y grows by 30. So y grows 3 times as fast as x. But 20 × 3 = 60, and y is 67. Every y is 7 too great. Take 7 away from each y, and the table is proportional.
#example Example 6: Only the change is known
In a proportional table, x grows from 30 to 50. At the same time y grows by 130. What is y when x is 90?
1. x grows by 50 − 30 = 20, and y by 130.
2. So for 1 more of x, there are 130 ÷ 20 = 6.5 more of y. In a proportional table, this is k.
3. For x = 90: 90 × 6.5 = **585**.
#watch Watch out
Divide in the same order in every column: always y ÷ x, never once x ÷ y.
#check Check yourself
If one x is twice another x, its y must be twice the other y, too.
#sum Remember
- Proportional: y ÷ x is the same in all columns.
- One different quotient is enough to say no.
- Missing y: multiply x by k. Missing x: divide y by k.`,
  ck: `
# The number k
In y = kx, the **constant of proportionality** k tells how much y belongs to 1 of x. Take any column of a table and divide: k = y ÷ x.
#example Example 1: Whole numbers
x = 40 belongs to y = 6,800. k = 6,800 ÷ 40 = **170**.
#example Example 2: A fraction
x = 24 belongs to y = 21. 21 ÷ 24 does not come out as a whole number. Write it as a fraction in simplest form: 21/24 = **7/8**. So y is 7/8 of x.
#example Example 3: Both numbers are fractions
x = 2/15 belongs to y = 4/5. k = 4/5 ÷ 2/15 = 4/5 × 15/2 = 6.
#example Example 4: In a story, k is a unit rate
A reader reads 75 pages in 2.5 hours. Hours are x, and pages are y. k = 75 ÷ 2.5 = 30. That means **30** pages per hour.
#example Example 5: Turn it around
If y = 7/8 x, then x is 8/7 of y. The other constant is the reciprocal: x = 8/7 y. So x ÷ y is another number than y ÷ x.
#example Example 6: Two steps, one constant
y is proportional to x, and z is proportional to y. When x is 20, y is 50. When y is 20, z is 70. What is k in z = kx?
1. From x to y: 50 ÷ 20 = 2.5. So y is 2.5 times x.
2. From y to z: 70 ÷ 20 = 3.5. So z is 3.5 times y.
3. Together: z is 3.5 × 2.5 = **8.75** times x.
#watch Watch out
k is y ÷ x, not x ÷ y. Look for the amount that depends on the other one: it is y.
#check Check yourself
Multiply x by your k in another column. You must get the y of this column.
#sum Remember
- k = y ÷ x, and it is the same in every column.
- k can be a whole number, a decimal or a fraction.
- From y back to x, the constant is the reciprocal of k.`,
  we: `
# From a table to an equation
If a table is proportional, one short equation says everything that is in it: y = kx.
1. Find k = y ÷ x from one column.
2. Check k with another column.
3. Write the equation.
#example Example 1: With other letters
h = 30 hours of work cost d = 1,890 dollars, and 50 hours cost 3,150 dollars. 1,890 ÷ 30 = 63, and 3,150 ÷ 50 = 63. The dollars depend on the hours, so the equation is **d = 63h**.
#example Example 2: Decimals
x = 20 belongs to y = 31, and x = 50 belongs to y = 77.5. k = 31 ÷ 20 = 1.55, and the equation is **y = 1.55x**.
#example Example 3: Fractions
x = 27 belongs to y = 12. k = 12/27 = 4/9. The equation is y = 4/9 x.
#example Example 4: From the equation to a table
y = 15.5x. For x = 20, 30 and 40, y is 310, 465 and 620.
#example Example 5: Use the equation
With y = 15.5x you can find every other pair. For which x is y = 775? 15.5x = 775, so x = 775 ÷ 15.5 = **50**.
#example Example 6: y is so much more than x
y is proportional to x, and x = 20 belongs to y = 70. For which x is y exactly 100 greater than x?
1. k = 70 ÷ 20 = 3.5, so y = 3.5x.
2. y − x is 3.5x − x = 2.5x. So y is always 2.5x greater than x.
3. 2.5x = 100, so x = **40**. Check: y = 3.5 × 40 = 140, and 140 − 40 = 100.
#watch Watch out
"h is the number of hours, and d is the number of dollars": test the equation with one pair before you say that it is right. h = 63d would mean that 1 dollar pays 63 hours.
#check Check yourself
Put two columns of the table into your equation. Both must be true.
#sum Remember
- Find k from one column, and check it with another one.
- The amount that depends on the other one stands alone.
- From x to y: multiply by k. From y to x: divide by k.`,
  ig: `
# See it on a graph
The graph of a proportional relationship is a **straight line through the point (0, 0)**. Two things must be true:
- All points lie on one straight line.
- The line goes through (0, 0), because 0 of x gives 0 of y.
#example Example 1: Proportional
The points (30, 990) and (40, 1,320) are on a straight line with (0, 0). 990 ÷ 30 = 33, and 1,320 ÷ 40 = 33. All quotients y ÷ x are equal. It is proportional.
#example Example 2: The line starts higher
A gym costs $5 to join, and then $3 for each visit. The graph is a straight line, but it starts at (0, 5). So the price is not proportional to the number of visits.
#example Example 3: A curve
The area of a square with sides of 1, 2 and 3 is 1, 4 and 9. The graph goes through (0, 0), but it bends up. 4 ÷ 2 = 2, and 9 ÷ 3 = 3. It is not proportional.
#example Example 4: Another point on the line
A proportional graph goes through (30, 465). Which point belongs to x = 50? 465 ÷ 30 = 15.5, and 50 × 15.5 = 775. So it is **(50, 775)**.
#example Example 5: Move the line down
A line goes through (0, 40), and it rises by 15 for each step of 1. Move every point down by 40. Now the line starts at (0, 0), and the relationship is proportional.
#example Example 6: The start is not shown
A straight line goes through (20, 130) and (50, 280). How much less must every y be so that y is proportional to x?
1. From the first point to the second, x grows by 30 and y by 150. So y grows by 150 ÷ 30 = 5 for each 1 of x.
2. Go back from x = 20 to x = 0: y gets 20 × 5 = 100 less.
3. At x = 0, y is 130 − 100 = **30**. So every y must be 30 less.
#watch Watch out
"It goes up" is not enough. And "it is a straight line" is not enough. Look at (0, 0), too.
#check Check yourself
Take two points and divide y by x in each. Equal quotients mean: proportional.
#sum Remember
- Proportional graph: a straight line through (0, 0).
- A line that starts higher or lower is not proportional.
- A curve is not proportional.`,
  bg: `
# Draw the points, then look
A table can become a picture. Every column gives one point (x, y): go x across and y up.
1. Plot all the points.
2. Put a ruler on them. Do they lie on one straight line?
3. Does the line go through (0, 0)?
If both answers are yes, y is proportional to x.
#example Example 1: It misses (0, 0)
Plot (30, 100), (40, 130) and (50, 160). They are on a straight line: for every 10 across, y grows by 30. Go back with the same steps: (20, 70), (10, 40), (0, 10). The line meets the y-axis at 10. So it is not proportional.
#example Example 2: It is proportional
Plot (30, 75), (40, 100) and (50, 125). For every 10 across, y grows by 25. Go back: (20, 50), (10, 25), (0, 0). It is proportional, and y ÷ x is always 2.5.
#example Example 3: One point is off the line
(20, 50), (40, 100), (60, 160): the first two quotients are 2.5, but 160 ÷ 60 is more than 2.6. So the last point lies above the line. The points are not proportional.
#example Example 4: Find a missing number
(30, 105) and (50, b) are on one straight line with (0, 0). 105 ÷ 30 = 3.5, and b = 50 × 3.5 = **175**.
#example Example 5: The step back to the start
A straight line goes through (30, 200), (60, 350) and (90, 500). From 30 to 60 y grows by 150. So from 0 to 30 it grows by 150, too. At x = 0, y is 200 − 150 = 50.
#example Example 6: Two missing numbers
(20, 90), (50, b) and (c, 360) lie on one straight line with (0, 0). What is b + c?
1. 90 ÷ 20 = 4.5, so y is always 4.5 times x.
2. b = 50 × 4.5 = 225.
3. c = 360 ÷ 4.5 = 80.
4. b + c = 225 + 80 = **305**.
#watch Watch out
The first number of a point always goes across. (20, 90) and (90, 20) are two different points.
#check Check yourself
Look at the line from (0, 0) to the last point. Every other point must lie on it, not above it and not below it.
#sum Remember
- Plot (x, y): x across, y up.
- A straight line through (0, 0) means proportional.
- To see where a line starts, go back in equal steps until x is 0.`,
  eg: `
# Read k from a line
A straight line through (0, 0) has the equation y = kx. You need only one point to find k.
1. Look for a point where the line meets the grid exactly.
2. Read x and y on the axes.
3. Divide: k = y ÷ x.
#example Example 1: One point is enough
The line goes through (0, 0) and (30, 1,110). 1,110 ÷ 30 = 37, so the equation is **y = 37x**.
#example Example 2: Do not only count spaces
A line goes 2 spaces across and 3 spaces up. One space across is 10, and one space up is 50. So the point is (20, 150), and k = 150 ÷ 20 = **7.5**. Counting spaces would give 1.5, and that is wrong here.
#example Example 3: k is a fraction
The line goes through (45, 20). k = 20/45 = 4/9. The equation is y = 4/9 x. The line is not very steep: y is always less than x.
#example Example 4: Letters of a story
Across are t minutes, and up are p pages. The line goes through (20, 700). 700 ÷ 20 = 35, so **p = 35t**.
#example Example 5: Steeper means a greater k
y = 2.8x is steeper than y = 1.9x. If a line must have a constant that is 3 greater than 1.9, it is y = 4.9x.
#example Example 6: How far apart are two lines?
Line A goes through (0, 0) and (20, 90). Line B goes through (0, 0) and (30, 75). How much higher is line A than line B at x = 50?
1. A: 90 ÷ 20 = 4.5, so y = 4.5x.
2. B: 75 ÷ 30 = 2.5, so y = 2.5x.
3. At x = 50, A is at 225, and B is at 125.
4. 225 − 125 = **100**. You can also take 50 × (4.5 − 2.5).
#watch Watch out
k is y ÷ x. If you divide x by y, you get the constant of the other direction.
#check Check yourself
Take a second point of the line. Your equation must fit it, too.
#sum Remember
- Choose a point on a crossing of the grid.
- Read the numbers on the axes, then divide y by x.
- The steeper line has the greater k.`,
  in: `
# What a point tells
Every point of a graph tells a small story. The first number belongs to the axis that goes across, and the second number to the axis that goes up.
#example Example 1: Read a point
{The graph of a train ride has the hours across and the kilometers up. The point (3, 330) means: after 3 hours, the train has gone 330 kilometers|The graph of a train ride has the hours across and the miles up. The point (3, 210) means: after 3 hours, the train has gone 210 miles}.
#example Example 2: Two special points
- (0, 0) is the start: no time, no way.
- (1, k) shows the unit rate: how much belongs to 1. {For the train it is (1, 110), so **110** kilometers per hour|For the train it is (1, 70), so **70** miles per hour}.
#example Example 3: The point (1, k) is not easy to see
A graph of words typed goes through (30, 2,190). 2,190 ÷ 30 = 73. So the point (1, 73) is on the line, too: **73 words per minute**.
#example Example 4: Two lines
{Line A goes through (4, 190), and line B goes through (4, 150). A is steeper. 190 ÷ 4 = 47.5, and 150 ÷ 4 = 37.5. So A shows 10 kilometers per hour more|Line A goes through (4, 130), and line B goes through (4, 90). A is steeper. 130 ÷ 4 = 32.5, and 90 ÷ 4 = 22.5. So A shows 10 miles per hour more}.
#example Example 5: Go past the picture
{The line ends at (6, 510). When is it 1,700 kilometers? One hour: 510 ÷ 6 = 85. 1,700 ÷ 85 = **20** hours|The line ends at (6, 330). When is it 1,100 miles? One hour: 330 ÷ 6 = 55. 1,100 ÷ 55 = **20** hours}.
#example Example 6: How long is the whole trip?
{The graph of a boat trip goes through (4, 90), with the hours across and the kilometers up. After 6 hours, 45 kilometers are left. How many hours does the whole trip take?
1. One hour: 90 ÷ 4 = 22.5 kilometers.
2. The rest: 45 ÷ 22.5 = 2 hours.
3. The whole trip: 6 + 2 = 8 hours|The graph of a boat trip goes through (4, 50), with the hours across and the miles up. After 6 hours, 25 miles are left. How many hours does the whole trip take?
1. One hour: 50 ÷ 4 = 12.5 miles.
2. The rest: 25 ÷ 12.5 = 2 hours.
3. The whole trip: 6 + 2 = 8 hours}.
#watch Watch out
Do not switch the numbers of a point: {(3, 330) is not 3 kilometers in 330 hours|(3, 210) is not 3 miles in 210 hours}.
#check Check yourself
Say the sentence aloud, with both units. Does it make sense?
#sum Remember
- First number: across. Second number: up.
- (0, 0) is the start, and (1, k) is the unit rate.
- The steeper line has the greater unit rate.`,
  gw: `
# From a story to a graph
One sentence is enough to draw the whole line of a proportional relationship.
1. Decide what goes across (x) and what goes up (y).
2. The line starts at (0, 0), because nothing in means nothing out.
3. Plot the pair of the story, and draw the line through both points.
#example Example 1: Tickets
30 tickets cost $870. The line goes through (0, 0) and (30, 870). Above 1 it is at 870 ÷ 30 = 29. So one ticket costs **$29**.
#example Example 2: More points
{A fountain uses 25 liters in 2 minutes. The line goes through (2, 25), and also through (4, 50), (6, 75) and (1, 12.5)|A fountain uses 15 gallons in 2 minutes. The line goes through (2, 15), and also through (4, 30), (6, 45) and (1, 7.5)}.
#example Example 3: Which mistake is it?
- The line starts at 5 on the y-axis: it must start at (0, 0).
- The line lies below the point of the story: it must be steeper.
- The line lies above the point: it must be less steep.
#example Example 4: Which line is the steepest?
{Pump A moves 90 liters in 4 minutes, and pump B moves 130 liters in 5 minutes. 90 ÷ 4 = 22.5, and 130 ÷ 5 = 26. B is steeper|Pump A moves 50 gallons in 4 minutes, and pump B moves 75 gallons in 5 minutes. 50 ÷ 4 = 12.5, and 75 ÷ 5 = 15. B is steeper}. Compare the unit rates, not the amounts.
#example Example 5: How high must the axis be?
{A graph shows 30 minutes of a tap that fills 9 liters in 4 minutes. 9 ÷ 4 = 2.25, and 30 × 2.25 = **67.5**. So the other axis must reach 67.5 liters|A graph shows 30 minutes of a tap that fills 5 gallons in 4 minutes. 5 ÷ 4 = 1.25, and 30 × 1.25 = **37.5**. So the other axis must reach 37.5 gallons}.
#example Example 6: Count the spaces
{A tap fills 21 liters in 6 minutes. On the graph, one space across is 5 minutes, and one space up is 7 liters. The line goes 8 spaces across. How many spaces up does it go?
1. 8 spaces across are 8 × 5 = 40 minutes.
2. In one minute: 21 ÷ 6 = 3.5 liters. In 40 minutes: 40 × 3.5 = 140 liters.
3. 140 ÷ 7 = **20** spaces up|A tap fills 9 gallons in 6 minutes. On the graph, one space across is 5 minutes, and one space up is 3 gallons. The line goes 8 spaces across. How many spaces up does it go?
1. 8 spaces across are 8 × 5 = 40 minutes.
2. In one minute: 9 ÷ 6 = 1.5 gallons. In 40 minutes: 40 × 1.5 = 60 gallons.
3. 60 ÷ 3 = **20** spaces up}.
#watch Watch out
One space does not always stand for 1. Read the numbers on both axes.
#check Check yourself
The height above 1 must be the unit rate of the story.
#sum Remember
- The line starts at (0, 0) and goes through the pair of the story.
- A greater unit rate makes a steeper line.
- y = unit rate × x, for every point.`,
  ws: `
# Write it, then solve it
With an equation y = kx you can answer every question about a proportional relationship.
1. Say what each letter stands for.
2. Find k from the pair you know: k = y ÷ x.
3. Put in the number you know, and solve.
#example Example 1: Pages and minutes
A press prints 1,850 pages in 50 minutes. Let x be the minutes and y the pages. k = 1,850 ÷ 50 = 37, so y = 37x. For 3,330 pages: 37x = 3,330, and x = **90** minutes.
#example Example 2: A price
{20 kilograms of potatoes cost $31. c = kn, and k = 31 ÷ 20 = 1.55. So c = 1.55n, where n is the number of kilograms. 50 kilograms cost 50 × $1.55 = **$77.50**|20 pounds of potatoes cost $17. c = kn, and k = 17 ÷ 20 = 0.85. So c = 0.85n, where n is the number of pounds. 50 pounds cost 50 × $0.85 = **$42.50**}.
#example Example 3: Fractions
{An elevator goes 6 2/3 meters in 1/6 minute. k = 6 2/3 ÷ 1/6 = 20/3 × 6 = **40**. So y = 40x, and it goes 40 meters in 1 minute|An elevator goes 6 2/3 yards in 1/6 minute. k = 6 2/3 ÷ 1/6 = 20/3 × 6 = **40**. So y = 40x, and it goes 40 yards in 1 minute}.
#example Example 4: The same money for something else
{Cherries cost c = 7.50n dollars for n kilograms, and grapes cost c = 5n dollars. 10 kilograms of cherries cost $75. For $75 you get 75 ÷ 5 = **15** kilograms of grapes|Cherries cost c = 4.50n dollars for n pounds, and grapes cost c = 3n dollars. 10 pounds of cherries cost $45. For $45 you get 45 ÷ 3 = **15** pounds of grapes}.
#example Example 5: What is gone?
{A tank holds 900 liters. It loses 50 liters in 4 minutes. When are 650 liters left? Work with the amount that is gone: 900 − 650 = 250 liters. k = 50 ÷ 4 = 12.5, and 250 ÷ 12.5 = **20** minutes|A tank holds 900 gallons. It loses 50 gallons in 4 minutes. When are 650 gallons left? Work with the amount that is gone: 900 − 650 = 250 gallons. k = 50 ÷ 4 = 12.5, and 250 ÷ 12.5 = **20** minutes}.
#example Example 6: Change from a bill
{6 kilograms of pears cost $19.50. Ana buys some pears, pays with a $100 bill and gets $35 back. How many kilograms does Ana buy?
1. The unit price: $19.50 ÷ 6 = $3.25. So c = 3.25n.
2. Ana pays $100 − $35 = $65.
3. 3.25n = 65, so n = **20** kilograms|6 pounds of pears cost $13.50. Ana buys some pears, pays with a $100 bill and gets $55 back. How many pounds does Ana buy?
1. The unit price: $13.50 ÷ 6 = $2.25. So c = 2.25n.
2. Ana pays $100 − $55 = $45.
3. 2.25n = 45, so n = **20** pounds}.
#watch Watch out
Do not use the amount that is left in y = kx when the equation is about the amount that is gone.
#check Check yourself
Put your answer into the equation, and then read the story with it once more.
#sum Remember
- k = y ÷ x from a pair you know.
- To find y, multiply by k. To find x, divide by k.
- Read the question again: what is asked, and in which unit?`,
});
