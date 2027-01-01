// Grade 6 Topic 5: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";

const LN = (f: (x: number) => number, n: number): [number, number][] => Array.from({ length: n }, (_, x) => [x, f(x)]);
export const INTRO5 = intros({
  wr: `
# Which amount comes first?
A ratio compares two amounts. There are 2 red beads for every 7 white beads. You can write this in three ways:
- with the word to: 2 to 7
- with a colon: 2:7
- as a fraction: 2/7
The order matters. What is named first comes first. Red to white is 2:7, but white to red is 7:2.
#example Example 1: Read the order
A box holds 25 screws, 9 nails and 4 hooks. The ratio of nails to screws is **9:25**. The hooks are not asked.
#example Example 2: One part is missing
72 people watch a play. 40 of them are children, and the others are adults. What is the ratio of children to adults?
1. Find the adults: 72 − 40 = 32.
2. Write the ratio in the right order: 40:32.
3. Divide both numbers by 8: **5:4**. That is the simplest form.
#example Example 3: A fraction tells the ratio
3/20 of the cars in a lot are red. Think of 20 equal parts. 3 of them are red, so 20 − 3 = 17 are not. Red to other colors is **3:17**, not 3:20.
#example Example 4: Something changes
A shelf has 50 novels and 36 comics. 10 novels are lent out, and 12 comics are added. Now there are 50 − 10 = 40 novels and 36 + 12 = 48 comics. The ratio of novels to comics is 40:48, in simplest form **5:6**.
#example Example 5: Three kinds, two groups
Of 100 balloons, 45 are blue, 30 are green, and the others are white. What is the ratio of white balloons to balloons with a color?
White: 100 − 45 − 30 = 25. With a color: 45 + 30 = 75. So it is 25:75, in simplest form **1:3**.
#watch Watch out
Part to part is not the same as part to whole. In Example 5, white to all balloons is 25:100, and that is 1:4.
#check Check yourself
Read the question once more and point at each number: is this the thing that is named there?
#sum Remember
- The first word gets the first number.
- Find a missing part before you write the ratio.
- Simplest form: divide both numbers by their greatest common factor.`,
  td: `
# Every box is worth the same
A tape diagram shows a ratio with boxes. All boxes stand for the same number. So if you know one box, you know everything.
#example Example 1: One row is known
Red to blue is 2:3, and there are 250 red beads. The 2 red boxes are 250, so one box is 250 ÷ 2 = 125. The blue row has 3 boxes: 3 × 125 = **375**.
#example Example 2: The total is known
Red to blue is 2:3 again, and there are 1,000 beads in all. Now all 2 + 3 = 5 boxes are 1,000. One box is 1,000 ÷ 5 = **200**.
#example Example 3: The difference is known
Cats to dogs is 2:6, and there are 200 more dogs than cats. Only the extra boxes of the longer row are 200: 6 − 2 = 4 boxes. One box is 200 ÷ 4 = **50**.
#example Example 4: Three numbers
A mix has nuts, raisins and seeds in the ratio 3:2:1. How many bags of nuts are in 300 bags of mix? There are 3 + 2 + 1 = 6 parts. One part is 300 ÷ 6 = 50, so there are 3 × 50 = **150** bags of nuts.
#example Example 5: Two rows are known, the others are asked
Look at the picture. Red and blue are 350 together. How many more white ones than red ones are there?
1. Red and blue have 2 + 5 = 7 boxes. One box is 350 ÷ 7 = 50.
2. White has 4 boxes more than red: 6 − 2 = 4.
3. So there are 4 × 50 = **200** more.
#watch Watch out
Do not divide the total by one number of the ratio. Divide it by all parts together.
#check Check yourself
Write the number of one box into every box, and add. Do you get the number from the story?
#sum Remember
- Ask first: which boxes belong to the number I know?
- Divide by these boxes. That is one box.
- Multiply for the boxes you need.`,
  wm: `
# Match the boxes
A ratio can be shown by a tape diagram or by a table. In a tape diagram, count the boxes of each row, and look which row is named first.
#example Example 1: Read a diagram
The picture shows 6 boxes for lions and 9 boxes for tigers. Lions to tigers is 6:9. Divide both by 3: **2:3**.
#example Example 2: More boxes, same ratio
Does a diagram with 10 and 15 boxes fit the ratio 2:3? Yes, 2 × 5 = 10 and 3 × 5 = 15. The numbers need not be the same, but both must be multiplied by the same number.
#example Example 3: Part to whole
"5 of 12 beads are gold, and the rest are black." The whole is 12, so black has 12 − 5 = 7 boxes. The diagram has rows with 5 and 7 boxes, not with 5 and 12.
#example Example 4: Big numbers
There are 120 adults and 200 kids. Which diagram fits? Divide both by 40: 120 ÷ 40 = 3 and 200 ÷ 40 = 5. So the rows have **3** and **5** boxes, and each box stands for 40 people.
#example Example 5: A table
Does this table show 2:9? Look at every column: 20 and 90 are 2 × 10 and 9 × 10. 40 and 180 are 2 × 20 and 9 × 20. 60 and 270 are 2 × 30 and 9 × 30. Yes, all columns fit.
#example Example 6: The picture changes
Look at the lions and tigers again. Every box stands for 10 animals, and then 30 more lions come. 30 animals are 3 boxes. Now there are 6 + 3 = 9 boxes for lions and 9 for tigers. The new ratio is **1:1**.
#watch Watch out
Adding the same number to both rows changes the ratio. 2:3 and 3:4 are not equivalent.
#check Check yourself
Put your finger on the row that is named first. Is its number the first one in the ratio?
#sum Remember
- The order of the words is the order of the numbers.
- Both rows may be multiplied or divided by the same number.
- For "5 of 12", find the other part first.`,
  ie: `
# Same value, other numbers
Two ratios are equivalent if you get from one to the other by multiplying or dividing both numbers by the same number. 2:5 and 200:500 are equivalent: both numbers are multiplied by 100.
#example Example 1: Use the simplest form
Are 60:80 and 90:120 equivalent? It is hard to see, so write both in simplest form.
- 60:80, both divided by 20, is 3:4.
- 90:120, both divided by 30, is 3:4.
Yes, they are.
#example Example 2: Decimals
Which whole numbers are in the same ratio as 0.3 to 0.7? Multiply both by 100: 0.3 × 100 = 30 and 0.7 × 100 = 70. So it is **30 to 70**.
#example Example 3: Fractions
Write 1/2 to 2/7 with whole numbers. Multiply both by 14, because 2 and 7 go into 14. 14 × 1/2 = 7 and 14 × 2/7 = 4. So it is **7 to 4**.
#example Example 4: Three numbers
Is 10:20:50 in the same ratio as 6:12:30? Divide the first one by 10: 1:2:5. Divide the second one by 6: 1:2:5. Yes.
#example Example 5: Which number must be added?
How much must be added to the first number of 50:120, so that the ratio is equivalent to 3:4?
1. The second number stays 120. That is 4 × 30.
2. So the first number must be 3 × 30 = 90.
3. Now it is 50, so 90 − 50 = **40** must be added.
#watch Watch out
Adding the same number to both is wrong. 2:5 and 12:15 are not equivalent: 12:15 is 4:5.
#check Check yourself
Divide the numbers of each ratio. 3 ÷ 4 = 0.75 and 60 ÷ 80 = 0.75. Equivalent ratios give the same result.
#sum Remember
- Multiply or divide both numbers, never add.
- If you cannot see it, compare the simplest forms.
- Decimals and fractions become whole numbers when you multiply both.`,
  we: `
# Go through the simplest form
To write an equivalent ratio, multiply or divide both numbers by the same number. Often the simplest form is a good place to change direction: first divide, then multiply.
#example Example 1: A missing number
40:60 = ___:150. You cannot go from 60 to 150 with a whole number. So go through the simplest form: 40:60 is 2:3. Now 150 = 3 × 50, so the missing number is 2 × 50 = **100**.
#example Example 2: Simplest form of big numbers
Write 450 to 350 in simplest form. Both can be divided by 50: 450 ÷ 50 = 9 and 350 ÷ 50 = 7. So it is **9 to 7**.
#example Example 3: The sum is known
Two numbers are in the ratio 3 to 7, and their sum is 500. There are 3 + 7 = 10 parts. One part is 500 ÷ 10 = 50. The numbers are 3 × 50 = **150** and 7 × 50 = **350**.
#example Example 4: The difference is known
Two numbers are in the ratio 9 to 4. The first is 100 greater. 9 − 4 = 5 parts are 100, so one part is 100 ÷ 5 = 20. The numbers are 9 × 20 = **180** and 4 × 20 = **80**.
#example Example 5: The first number becomes 1
40:90 = 1:___. Divide both numbers by 40: 90 ÷ 40 = **2.25**.
#example Example 6: Two ratios in one question
Both x:90 and 200:y are equivalent to 2:3. What is x + y? 90 is 3 × 30, so x = 2 × 30 = 60. 200 is 2 × 100, so y = 3 × 100 = 300. Then x + y = 60 + 300 = **360**.
#watch Watch out
In Example 6, 90 is the second number, but 200 is the first one. Look at the place before you multiply.
#check Check yourself
Write your new ratio in simplest form. It must be the ratio you started with.
#sum Remember
- Divide to the simplest form, then multiply.
- A sum belongs to all parts, a difference only to the extra parts.
- Do the same to both numbers.`,
  rt: `
# Look for the simplest column
In a ratio table, all columns show the same ratio. So every column is the simplest form, multiplied by some number.
#example Example 1: Find the missing number
The table has a complete column: 20 and 50. That is 2:5 in simplest form. In the other column, 150 is 5 × 30. So the missing number is 2 × 30 = **60**.
#example Example 2: The total is known
Salt to flour is 1:9. In which column are there 1,000 in all? There are 1 + 9 = 10 parts, and one part is 1,000 ÷ 10 = 100. So it has 100 salt and **900** flour.
#example Example 3: Go through 1
4 bags weigh as much as 10 books. How many books are 7 bags? For 1 bag: 10 ÷ 4 = 2.5. For 7 bags: 7 × 2.5 = **17.5** books.
#example Example 4: One number is wrong
A table has the columns 20 and 30, 40 and 60, 100 and 130. The first two are 2:3. For 100 there must be 3 × 50 = **150**, not 130.
#example Example 5: The difference is known
Red to white is 3:8. In one column there are 200 more white ones than red ones. How many are both together?
1. The difference is 8 − 3 = 5 parts.
2. One part is 200 ÷ 5 = 40.
3. Both together are 3 + 8 = 11 parts: 11 × 40 = **440**.
#watch Watch out
Never add the same number in both rows. From 20 and 50 you do not get to 30 and 60: that would be 1:2.
#check Check yourself
Bring your new column to its simplest form. Is it the same as for the other columns?
#sum Remember
- Find a complete column and its simplest form.
- Ask: by which number is it multiplied here?
- For a total or a difference, count the parts first.`,
  ew: `
# Keep the ratio in the story
Recipes, mixes and equal groups keep their ratio. If you make twice as much, you need twice as much of everything.
#example Example 1: More or less of the same
A baker needs 60 eggs for 100 waffles. How many eggs are needed for 250 waffles? In simplest form, 3 eggs go with 5 waffles. 250 is 5 × 50, so it takes 3 × 50 = **150** eggs.
#example Example 2: The total is known
A zoo has 2 zebras for every 3 antelopes, 200 animals in all. One group has 2 + 3 = 5 animals. There are 200 ÷ 5 = 40 groups, so there are 3 × 40 = **120** antelopes.
#example Example 3: The same mix
Is a mix of 50 lime and 70 soda the same as 100 lime and 140 soda? Both are 5:7. Yes, it is only twice as much.
#example Example 4: Two things are needed
A gift bag has 2 pens and 5 stickers. There are 90 pens and 150 stickers. The pens are enough for 90 ÷ 2 = 45 bags, the stickers for 150 ÷ 5 = 30 bags. Only **30** bags can be made, because then the stickers are gone.
#example Example 5: What is left?
Every kit has 2 pens and 5 stickers. There are 100 pens, and all 200 stickers are used. How many pens are left?
1. Number of kits: 200 ÷ 5 = 40.
2. Pens that are used: 40 × 2 = 80.
3. Pens that are left: 100 − 80 = **20**.
#watch Watch out
If more of one thing is added, do not add the same number of the other thing. With 2:3, 20 more zebras need 30 more antelopes.
#check Check yourself
Divide the two numbers of your answer. Is it the same ratio as in the story?
#sum Remember
- Write the pair that belongs together, in simplest form.
- Multiply both numbers by the same number.
- If two things are needed, the one that is used up first decides.`,
  cr: `
# Make one number equal
Which mix is stronger? Which team is better? One number alone does not tell. Make the second numbers equal first, and then compare the first ones.
#example Example 1: Two mixes
Mix A has 3 spoons of syrup for 20 glasses of water. Mix B has 5 spoons for 30 glasses. Both fit into 60 glasses. Mix A: 3 × 3 = 9 spoons. Mix B: 5 × 2 = **10** spoons. Mix B is sweeter.
#example Example 2: Wins and losses
Team A has 30 wins and 20 losses. Team B has 42 wins and 30 losses. Divide: 30 ÷ 20 = 1.5 and 42 ÷ 30 = 1.4. Team A is better, although it has fewer wins.
#example Example 3: Three players
Goals to games: Mei 1:2, Sam 2:5, Lea 3:10. In 10 games that would be 5, 4 and 3 goals. From the smallest to the greatest ratio: Lea, Sam, Mei.
#example Example 4: Make them equal
Mix A has 10 spoons for 50 glasses. Mix B has 30 spoons for 100 glasses. How many spoons does mix A need to become like mix B? Mix B is 3:10. For 50 glasses that is 3 × 5 = 15 spoons, so 15 − 10 = **5** more.
#example Example 5: Pour two mixes together
Mix A with 10 spoons for 50 glasses and mix B with 30 spoons for 110 glasses are poured into one big bowl. What is the ratio of spoons to glasses now?
1. All spoons: 10 + 30 = 40.
2. All glasses: 50 + 110 = 160.
3. 40:160 in simplest form is **1:4**.
#watch Watch out
The greater number does not have to be the greater ratio. And two mixes can be the same, only in different amounts.
#check Check yourself
Divide the first number by the second one for both ratios. The greater result belongs to the greater ratio.
#sum Remember
- Find one amount that fits both ratios.
- Multiply both numbers of each ratio.
- When two mixes are put together, add each kind first.`,
  tg: `
# Every pair is a point
Equivalent ratios can stand in a table. Every column of the table is also a point of a graph: the first number goes across, the second one goes up.
#example Example 1: From the table to the graph
2 tickets cost $60, 4 cost $120, and 6 cost $180. The points are (2, 60), (4, 120) and (6, 180). All of them lie on one straight line, and it starts at (0, 0).
#example Example 2: Does a point fit?
Is (50, 1,500) on the same line? 2:60 is 1:30 in simplest form, and 50 × 30 = **1,500**. Yes.
#example Example 3: Read a line
Look at the picture. The line goes through (1, 20) and (3, 60). So there are **20** pens for each box.
#example Example 4: The line goes on
How many boxes belong to 500 pens? The picture is too small, but the ratio stays: 500 ÷ 20 = **25** boxes.
#example Example 5: Two lines
Line A goes through (2, 10), and line B goes through (2, 16). How far is B above A at 100? A: 100 is 2 × 50, so 10 × 50 = 500. B: 16 × 50 = 800. The difference is 800 − 500 = **300**.
#example Example 6: From the line to a price
Look at the line of Example 3 once more. One pen costs $3. What do the pens in 7 boxes cost? One box has 20 pens, so 7 boxes have 7 × 20 = 140 pens. They cost 140 × 3 = **420** dollars.
#watch Watch out
Look at the numbers on the axes. One space can stand for more than 1. In the picture, one space up stands for 10 pens.
#check Check yourself
Take one more point of the line and write it as a ratio. Is its simplest form the same?
#sum Remember
- Across first, then up.
- All points of one ratio lie on a line that starts at (0, 0).
- Beyond the picture, go on with the ratio.`,
  ur: `
# How much for one?
A rate compares two amounts with different units, such as {kilometers|miles} and hours. The unit rate tells the amount for 1. To find it, divide.
#example Example 1: For one hour
A train goes {450 kilometers|390 miles} in 6 hours. {450 ÷ 6 = **75**|390 ÷ 6 = **65**}. The unit rate is {75 kilometers|65 miles} per hour.
#example Example 2: The time is a decimal
A copier prints 275 pages in 2.5 minutes. 275 ÷ 2.5 = **110** pages per minute.
#example Example 3: Two unit rates
A machine fills 50 bottles in 20 seconds. Every rate can be turned around:
- bottles per second: 50 ÷ 20 = **2.5**
- seconds per bottle: 20 ÷ 50 = **0.4**
The unit after "per" is the one that becomes 1. So divide by its number.
#example Example 4: From minutes to an hour
A runner runs {3 kilometers|2 miles} in 15 minutes. How many {kilometers|miles} is that per hour? An hour has 60 minutes, and 60 ÷ 15 = 4. So it is {4 × 3 = **12**|4 × 2 = **8**}.
#example Example 5: Two parts of a trip
A boat goes {100 kilometers|80 miles} in 2 hours, and then {80 kilometers|60 miles} in 3 hours. What is the unit rate for the whole trip?
1. The whole way: {100 + 80 = 180 kilometers|80 + 60 = 140 miles}.
2. The whole time: 2 + 3 = 5 hours.
3. Divide: {180 ÷ 5 = **36** kilometers|140 ÷ 5 = **28** miles} per hour.
#watch Watch out
In Example 5, do not take the number in the middle of the two rates. The boat was slow for a longer time, and that counts more.
#check Check yourself
Multiply the unit rate by the time. You must get the amount from the story: {75 × 6 = 450|65 × 6 = 390}.
#sum Remember
- "Per hour" means for 1 hour.
- Divide by the number whose unit becomes 1.
- For a whole trip: the whole way divided by the whole time.`,
  rw: `
# First one, then many
The unit rate is the key to most rate problems. Find the amount for 1 hour or 1 minute first. Then multiply or divide.
#example Example 1: More time
A hiker walks {12 kilometers|9 miles} in 3 hours. How far is that in 10 hours of walking? {12 ÷ 3 = 4, and 10 × 4 = **40** kilometers|9 ÷ 3 = 3, and 10 × 3 = **30** miles}.
#example Example 2: How long?
A pump moves {600 liters|150 gallons} in 5 minutes. How long does it take for {3,000 liters|1,200 gallons}? {600 ÷ 5 = 120 per minute, and 3,000 ÷ 120 = **25**|150 ÷ 5 = 30 per minute, and 1,200 ÷ 30 = **40**} minutes.
#example Example 3: How much is still missing?
Mei earns $100 in 5 hours and wants to buy a tent for $260. $260 − $100 = $160 are missing. In one hour it is $100 ÷ 5 = $20. So it takes $160 ÷ $20 = **8** more hours.
#example Example 4: Together, or one after the other
Robot A packs 50 boxes per minute, and robot B packs 30.
- Together they pack 50 + 30 = 80 per minute. 400 boxes take 400 ÷ 80 = 5 minutes.
- If B starts first and has 100 boxes, A comes closer by 50 − 30 = 20 in every minute. 100 ÷ 20 = 5 minutes, and A has caught up.
#example Example 5: In and out
A tap gives {200 liters|80 gallons} in 10 minutes. Through a hole, {5 liters|2 gallons} flow out every minute. When are there {300 liters|120 gallons} in the tank, if it is empty at the start?
1. In: {200 ÷ 10 = 20|80 ÷ 10 = 8} per minute.
2. In and out: {20 − 5 = 15|8 − 2 = 6} more every minute.
3. {300 ÷ 15 = **20**|120 ÷ 6 = **20**} minutes.
#watch Watch out
Rates of helpers are added. A rate that works against the other one is subtracted.
#check Check yourself
Multiply your time by the rate. Do you get the amount that was asked?
#sum Remember
- Divide for one, multiply for many.
- If the time is asked, divide the total by the unit rate.
- Read whether the rates work together or against each other.`,
  cp: `
# Compare the same amount of time
Two rates are easy to compare if both are for 1 hour or 1 minute. So find both unit rates first.
#example Example 1: Who is faster?
Tao types 300 words in 5 minutes, and Ana types 200 words in 4 minutes. 300 ÷ 5 = 60 and 200 ÷ 4 = 50. Tao is faster, by **10** words per minute.
#example Example 2: A longer time
Pump A moves {300 liters|120 gallons} in 10 minutes, and pump B moves {100 liters|45 gallons} in 5 minutes. How much more does A move in 1 hour? Per minute it is {300 ÷ 10 = 30 and 100 ÷ 5 = 20. In 60 minutes that is 60 × 30 = 1,800 and 60 × 20 = 1,200. The difference is **600** liters|120 ÷ 10 = 12 and 45 ÷ 5 = 9. In 60 minutes that is 60 × 12 = 720 and 60 × 9 = 540. The difference is **180** gallons}.
#example Example 3: The same job
Printer A prints 50 pages per minute, printer B prints 40. Each has 1,000 pages to print. A needs 1,000 ÷ 50 = 20 minutes, B needs 1,000 ÷ 40 = 25. A is done **5** minutes earlier.
#example Example 4: Two ways to pay
Job A pays $25 per hour. Job B pays $40 once and $15 per hour. For 10 hours, A pays 10 × 25 = 250 dollars, and B pays 40 + 10 × 15 = 190 dollars. Here A pays $60 more. For only 4 hours, both pay $100.
#example Example 5: Is help worth it?
Pump A moves {60 liters|20 gallons} per minute, and pump B moves {40 liters|10 gallons}. A pool needs {6,000 liters|1,800 gallons}. How much time do you save with both pumps, compared with A alone?
1. A alone: {6,000 ÷ 60 = 100|1,800 ÷ 20 = 90} minutes.
2. Together: {60 + 40 = 100 per minute, so 6,000 ÷ 100 = 60|20 + 10 = 30 per minute, so 1,800 ÷ 30 = 60} minutes.
3. {100 − 60 = **40**|90 − 60 = **30**} minutes are saved.
#watch Watch out
A greater total does not have to be a greater rate. Look at the time, too.
#check Check yourself
Does the faster one need less time for the same job? If not, something is turned around.
#sum Remember
- Find both unit rates, and then compare.
- For a longer time, multiply both rates by it.
- For the same job, divide the job by each rate.`,
  up: `
# The price of one
The unit price tells what 1 thing or {1 kilogram|1 pound} costs. Divide the price by the number.
#example Example 1: One thing
A pack of 12 soap bars costs $15. $15 ÷ 12 = **$1.25** for one bar.
#example Example 2: By weight
{1.5 kilograms of cheese cost $22.50. $22.50 ÷ 1.5 = **$15** per kilogram|2.5 pounds of cheese cost $17.50. $17.50 ÷ 2.5 = **$7** per pound}.
#example Example 3: The better buy
One pack has 5 light bulbs for $11, another has 20 for $40. $11 ÷ 5 = $2.20 and $40 ÷ 20 = **$2**. Here the big pack is cheaper for each bulb. Calculate it every time, because sometimes the small pack wins.
#example Example 4: How much for this money?
{2 kilograms of nuts cost $25. How many kilograms do you get for $75? $25 ÷ 2 = $12.50, and $75 ÷ $12.50 = **6** kilograms|2 pounds of nuts cost $13. How many pounds do you get for $78? $13 ÷ 2 = $6.50, and $78 ÷ $6.50 = **12** pounds}.
#example Example 5: Two kinds
{4 kilograms of rice cost $10, and 2 kilograms of grapes cost $9. What do 3 kilograms of rice and 5 kilograms of grapes cost together?|4 pounds of rice cost $5, and 2 pounds of grapes cost $7. What do 6 pounds of rice and 3 pounds of grapes cost together?}
1. Rice: {$10 ÷ 4 = $2.50, and 3 × $2.50 = $7.50|$5 ÷ 4 = $1.25, and 6 × $1.25 = $7.50}.
2. Grapes: {$9 ÷ 2 = $4.50, and 5 × $4.50 = $22.50|$7 ÷ 2 = $3.50, and 3 × $3.50 = $10.50}.
3. Together: {$7.50 + $22.50 = **$30**|$7.50 + $10.50 = **$18**}.
#watch Watch out
Divide the price by the amount, not the amount by the price. 12 ÷ 15 would tell how many bars you get for $1.
#check Check yourself
Multiply the unit price by the amount. You must get the price of the pack.
#sum Remember
- Price divided by amount is the unit price.
- The lowest unit price is the better buy.
- To find how much you get, divide the money by the unit price.`,
  rr: `
# Ratio or rate, step by step
Some problems mix ratios and rates. Do not hurry: write down what each number means, and take one step after the other.
#example Example 1: A ratio splits a total
A team plays 250 games. Wins to losses are 3:2. There are 3 + 2 = 5 parts, and one part is 250 ÷ 5 = 50. So the team has 3 × 50 = **150** wins.
#example Example 2: A rate for more hours
A bakery makes 300 rolls in 2.5 hours. How many is that in 7 hours? 300 ÷ 2.5 = 120 per hour, and 7 × 120 = **840** rolls.
#example Example 3: Two ratios share one thing
Cats to dogs are 2:3. Dogs to birds are 5:4. Make the number of dogs equal in both: 15.
- Cats to dogs are 10:15.
- Dogs to birds are 15:12.
So cats to birds are 10:12, in simplest form **5:6**.
#example Example 4: One amount does not change
Ducks to geese are 3:2. Then 20 more ducks come, and now it is 4:1. The geese do not change, so they keep their 2 parts: 4:1 is 8:2. The ducks went from 3 to 8 parts. 20 ducks are 5 parts, so one part is 20 ÷ 5 = 4, and there are 2 × 4 = **8** geese.
#example Example 5: Three groups and a total
Cats to dogs are 2:3, and dogs to birds are 5:4. There are 370 animals. How many birds are there?
1. All three together: 10:15:12.
2. That is 10 + 15 + 12 = 37 parts. One part is 370 ÷ 37 = 10.
3. Birds: 12 × 10 = **120**.
#watch Watch out
A part of the first ratio is not the same as a part of the second one. Make the shared number equal before you compare.
#check Check yourself
Add your numbers. Do you get the total from the story?
#sum Remember
- For a total, add the parts.
- For a rate, find the amount for 1.
- What is in both ratios, or does not change, gets the same number of parts.`,
  sd: `
# Three amounts that belong together
Speed tells the distance for one hour. {60 kilometers|50 miles} per hour means: {60 kilometers|50 miles} in 1 hour, {120 kilometers|100 miles} in 2 hours.
- Distance = speed × time
- Speed = distance ÷ time
- Time = distance ÷ speed
#example Example 1: Distance
A train goes {200 kilometers|130 miles} per hour for 2.5 hours. {200 × 2.5 = **500** kilometers|130 × 2.5 = **325** miles}.
#example Example 2: Speed
A bus goes {315 kilometers|275 miles} in 5 hours. {315 ÷ 5 = **63** kilometers|275 ÷ 5 = **55** miles} per hour.
#example Example 3: Time in hours and minutes
A truck goes {80 kilometers|60 miles} per hour. How long does it need for {100 kilometers|75 miles}? {100 ÷ 80 = 1.25|75 ÷ 60 = 1.25} hours. The 0.25 is a part of 60 minutes: 0.25 × 60 = 15. So it needs **1 h 15 min**.
#example Example 4: Average speed
A car goes {90 kilometers at 45 kilometers|60 miles at 30 miles} per hour and the same way back at {90 kilometers|60 miles} per hour. The times are 2 hours and 1 hour. The whole way is {180 kilometers, so the average is 180 ÷ 3 = **60** kilometers|120 miles, so the average is 120 ÷ 3 = **40** miles} per hour. It is not the number in the middle.
#example Example 5: The rest of the way
A trip is {500 kilometers|400 miles} long and should take 6 hours. For the first 2 hours the car goes {70 kilometers|60 miles} per hour. How fast must it go then?
1. First part: {2 × 70 = 140 kilometers|2 × 60 = 120 miles}.
2. Left: {500 − 140 = 360 kilometers|400 − 120 = 280 miles} in 6 − 2 = 4 hours.
3. Speed: {360 ÷ 4 = **90** kilometers|280 ÷ 4 = **70** miles} per hour.
#watch Watch out
0.25 hours are not 25 minutes. An hour has 60 minutes, so they are 15 minutes.
#check Check yourself
Does the answer make sense? A bus does not go {400 kilometers|300 miles} in one hour.
#sum Remember
- Decide which of the three amounts is asked.
- Change minutes into a part of an hour.
- Average speed is the whole distance divided by the whole time.`,
  cc: `
# How many small ones in a big one?
{1 kilometer = 1,000 meters, 1 meter = 100 centimeters, 1 centimeter = 10 millimeters.
1 kilogram = 1,000 grams, and 1 liter = 1,000 milliliters.|1 yard = 3 feet, and 1 foot = 12 inches.
1 ton = 2,000 pounds, and 1 pound = 16 ounces.
1 gallon = 4 quarts, 1 quart = 2 pints = 4 cups, and 1 cup = 8 fluid ounces.}
To get the smaller unit, multiply: you need more of the small ones. To get the bigger unit, divide.
#example Example 1: To the smaller unit
{How many grams are 12.5 kilograms? 12.5 × 1,000 = **12,500** grams|How many ounces are 20 pounds? 20 × 16 = **320** ounces}.
#example Example 2: To the bigger unit
{How many meters are 1,250 centimeters? 1,250 ÷ 100 = **12.5** meters|How many feet are 300 inches? 300 ÷ 12 = **25** feet}.
#example Example 3: Two steps
{How many kilometers are 2,500,000 centimeters? 2,500,000 ÷ 100 = 25,000 meters, and 25,000 ÷ 1,000 = **25** kilometers|How many yards are 1,080 inches? 1,080 ÷ 12 = 90 feet, and 90 ÷ 3 = **30** yards}.
#example Example 4: A rate
{A tap gives 250 milliliters per minute. In an hour that is 60 × 250 = 15,000 milliliters, and 15,000 ÷ 1,000 = **15** liters per hour|A tap gives 2 cups per minute. In an hour that is 60 × 2 = 120 cups, and 120 ÷ 4 = **30** quarts per hour}.
#example Example 5: Both units of a rate change
A walkway moves {36 meters|100 feet} per minute. How many {centimeters|inches} is that per second?
1. Change the length: {36 × 100 = 3,600 centimeters|100 × 12 = 1,200 inches} per minute.
2. A minute has 60 seconds: {3,600 ÷ 60 = **60** centimeters|1,200 ÷ 60 = **20** inches} per second.
#watch Watch out
To compare amounts, change all of them into the same unit first. {900 millimeters are less than 1 meter|30 inches are less than 1 yard}, although {900|30} is more than 1.
#check Check yourself
A smaller unit gives a greater number. Did your number change in the right direction?
#sum Remember
- To the smaller unit: multiply. To the bigger unit: divide.
- Use one step after the other if units are between them.
- "Per hour" and "per second": change the time, too.`,
  cu: `
# Two equal ratios
A proportion says that two ratios are equal. You can use it to change units. The first ratio is the size of the units, and the second one has the amount you know and an x.
#example Example 1: Set it up
{How many milliliters are 30 liters? 1 liter is 1,000 milliliters: 1,000/1 = x/30. In both ratios, the milliliters are above and the liters below. x = 30 × 1,000 = **30,000**|How many ounces are 30 pounds? 1 pound is 16 ounces: 16/1 = x/30. In both ratios, the ounces are above and the pounds below. x = 30 × 16 = **480**}.
#example Example 2: The x is below
{100/1 = 2,500/x changes centimeters into meters. 2,500 is 25 times 100, so x = 25 × 1 = **25**|12/1 = 360/x changes inches into feet. 360 is 30 times 12, so x = 30 × 1 = **30**}.
#example Example 3: A table
{200 millimeters are 20 centimeters. How many centimeters are 350 millimeters? 200 ÷ 20 = 10 for one centimeter, and 350 ÷ 10 = **35**|60 inches are 5 feet. How many feet are 180 inches? 60 ÷ 5 = 12 for one foot, and 180 ÷ 12 = **15**}.
#example Example 4: Find the mistake
{Somebody changes 500 grams and writes 1,000/1 = x/500 (grams over kilograms). But 500 are grams, so they belong above: 1,000/1 = 500/x. Then x = **0.5**|Somebody changes 200 ounces and writes 16/1 = x/200 (ounces over pounds). But 200 are ounces, so they belong above: 16/1 = 200/x. Then x = **12.5**}.
#example Example 5: Both amounts change their unit
{20 grams of salt go into 250 milliliters of water. How many kilograms of salt go into 100 liters?
1. 100 liters are 100,000 milliliters.
2. 100,000 ÷ 250 = 400 times as much water.
3. 400 × 20 = 8,000 grams of salt, and that is **8** kilograms.|3 ounces of salt go into 2 quarts of water. How many pounds of salt go into 80 gallons?
1. 80 gallons are 80 × 4 = 320 quarts.
2. 320 ÷ 2 = 160 times as much water.
3. 160 × 3 = 480 ounces of salt, and that is 480 ÷ 16 = **30** pounds.}
#watch Watch out
The same unit must stand above in both ratios. If one is turned around, the answer is wrong.
#check Check yourself
Read each ratio aloud with its units. Do you say them in the same order both times?
#sum Remember
- First ratio: what you know about the units.
- Second ratio: the amount and x, in the same order.
- Find the number of times, and multiply.`,
  cd: `
# Plan, change, solve
Read the question first: which unit does it want? Then plan the steps. Often it is best to work in the small unit, and to change only at the end.
#example Example 1: A total in another unit
{Each of 25 cakes needs 300 grams of flour. 25 × 300 = 7,500 grams, and 7,500 ÷ 1,000 = **7.5** kilograms|Each of 30 cakes needs 8 ounces of butter. 30 × 8 = 240 ounces, and 240 ÷ 16 = **15** pounds}.
#example Example 2: What is left?
{A rope is 20 meters long. 6 pieces of 150 centimeters are cut off. 20 × 100 = 2,000 and 6 × 150 = 900. 2,000 − 900 = **1,100** centimeters are left|A rope is 25 feet long. 6 pieces of 20 inches are cut off. 25 × 12 = 300 and 6 × 20 = 120. 300 − 120 = **180** inches are left}.
#example Example 3: A price
{Cheese costs $16 per kilogram. What do 625 grams cost? 625 ÷ 1,000 = 0.625, and 0.625 × 16 = **10** dollars|Cheese costs $8 per pound. What do 20 ounces cost? 20 ÷ 16 = 1.25, and 1.25 × 8 = **10** dollars}.
#example Example 4: Time changes, too
{A faucet loses 125 milliliters every 3 hours. A day has 24 hours, so that is 8 times: 8 × 125 = 1,000 milliliters, or **1** liter, each day|A faucet loses 2 cups every 3 hours. A day has 24 hours, so that is 8 times: 8 × 2 = 16 cups, or **1** gallon, each day}.
#example Example 5: How many bottles?
{30 guests drink 2 glasses of 300 milliliters each. Juice comes in bottles of 1.25 liters. How many bottles must be bought?
1. 30 × 2 = 60 glasses, and 60 × 300 = 18,000 milliliters.
2. One bottle has 1,250 milliliters. 18,000 ÷ 1,250 = 14.4.
3. 14 bottles are not enough, so it takes **15**.|30 guests drink 2 glasses of 9 fluid ounces each. Juice comes in bottles of 1 quart. How many bottles must be bought?
1. 30 × 2 = 60 glasses, and 60 × 9 = 540 fluid ounces.
2. One quart has 4 cups, that is 32 fluid ounces. 540 ÷ 32 is between 16 and 17.
3. 16 bottles are not enough, so it takes **17**.}
#watch Watch out
Think about the end of the story. Bottles to buy are rounded up. Boxes that can be filled are rounded down.
#check Check yourself
Does the unit of your answer fit the question?
#sum Remember
- Write the unit beside every number.
- Work in one unit only.
- Change into the asked unit at the end.`,
  mu: `
# Sizes that belong together
{Metric units go by tens: 1 centimeter = 10 millimeters, 1 meter = 100 centimeters, 1 kilometer = 1,000 meters, 1 kilogram = 1,000 grams, 1 liter = 1,000 milliliters. So the digits stay, and only the decimal point moves.|1 foot = 12 inches, 1 yard = 3 feet, 1 pound = 16 ounces, 1 ton = 2,000 pounds, 1 gallon = 4 quarts, 1 quart = 4 cups, 1 cup = 8 fluid ounces. Here every pair has its own number, so think which one you need.}
#example Example 1: The same amount
{12.05 kilograms: 12.05 × 1,000 = **12,050** grams. The decimal point moves three places|12.5 pounds: 12.5 × 16 = **200** ounces. 12 pounds are 192 ounces, and half a pound is 8 ounces more}.
#example Example 2: Which unit is missing?
{12.5 meters = 1,250 ___. The number is 100 times as great, so the unit is 100 times as small: centimeters|15 feet = 180 ___. The number is 12 times as great, so the unit is 12 times as small: inches}.
#example Example 3: Add two amounts
{12.4 meters + 35 centimeters: 35 ÷ 100 = 0.35 meters, and 12.4 + 0.35 = **12.75** meters|12 pounds + 4 ounces: 4 ÷ 16 = 1/4 pound, so together it is **12 1/4** pounds}.
#example Example 4: Between two amounts
{Which amount is between 10.5 and 10.6 kilograms: 10,550 grams or 10,650 grams? 10.5 kilograms are 10,500 grams, and 10.6 kilograms are 10,600 grams. So it is **10,550** grams|Which amount is between 10 and 11 pounds: 168 ounces or 180 ounces? 10 pounds are 160 ounces, and 11 pounds are 176 ounces. So it is **168** ounces}.
#example Example 5: Three units in one story
{A board is 12 meters long. Mei cuts off one piece of 250 centimeters and one of 500 millimeters. How many centimeters are left?
1. 12 meters are 1,200 centimeters.
2. 500 millimeters are 50 centimeters.
3. 1,200 − 250 − 50 = **900** centimeters.|A rope is 12 yards long. Mei cuts off one piece of 11 feet and one of 20 inches. How many inches are left?
1. 12 yards are 36 feet, and that is 432 inches.
2. 11 feet are 132 inches.
3. 432 − 132 − 20 = **280** inches.}
#watch Watch out
{You cannot add 12.4 and 35 as they are. First both amounts need the same unit|You cannot add 12 and 4 as they are. First both amounts need the same unit}.
#check Check yourself
Think of the real thing. Can a {ruler be 30 meters|ruler be 12 feet} long? If not, the unit is wrong.
#sum Remember
- A smaller unit needs a greater number.
- Use the same unit before you add, subtract or compare.
- Write the size of the units down first.`,
  mp: `
# The same unit on top
When you change units with a proportion, the first ratio is the size of the units, and the second one has your amount. In both ratios, the same unit stands above.
#example Example 1: Fill in the missing number
{100/1 = 1,500/___ (centimeters over meters). 1,500 ÷ 100 = **15**|12/1 = 240/___ (inches over feet). 240 ÷ 12 = **20**}.
#example Example 2: Does this ratio fit?
{Grams to kilograms: is 20,000:20 right? 1 kilogram is 1,000 grams, and 20 × 1,000 = 20,000. Yes|Feet to yards: is 90:30 right? 1 yard is 3 feet, and 30 × 3 = 90. Yes}.
#example Example 3: The other way up
{A jug holds 12,500 milliliters. With liters above, the proportion is 1/1,000 = x/12,500, and x = **12.5**. Both ratios are turned around, so this is right, too|A bag weighs 400 ounces. With pounds above, the proportion is 1/16 = x/400, and x = **25**. Both ratios are turned around, so this is right, too}.
#example Example 4: A map
{On a map, 1 centimeter stands for 2,000 meters. Two towns are 25 kilometers apart. 25 kilometers are 25,000 meters, and 25,000 ÷ 2,000 = **12.5** centimeters on the map|On a map, 1 inch stands for 2 miles. Two towns are 25 miles apart. 25 ÷ 2 = **12.5** inches on the map}.
#example Example 5: From the map to a walk
{On a map, 1 centimeter stands for 400 meters. A path is 10 centimeters long there. Sam walks 5 kilometers per hour. How many minutes does it take?
1. The real path: 10 × 400 = 4,000 meters, that is 4 kilometers.
2. The time: 4 ÷ 5 = 0.8 hours.
3. In minutes: 0.8 × 60 = **48**.|On a map, 1 inch stands for 0.4 miles. A path is 5 inches long there. Sam walks 2.5 miles per hour. How many minutes does it take?
1. The real path: 5 × 0.4 = 2 miles.
2. The time: 2 ÷ 2.5 = 0.8 hours.
3. In minutes: 0.8 × 60 = **48**.}
#watch Watch out
If one ratio has the big unit above and the other one below, the proportion is not true.
#check Check yourself
Divide in both ratios. {1,500 ÷ 15 = 100, and 100 ÷ 1 = 100|240 ÷ 20 = 12, and 12 ÷ 1 = 12}. The same number means that the proportion is true.
#sum Remember
- Write the units beside the numbers.
- The same unit goes above both times.
- On a map, change the real length first if its unit does not fit.`,
  ms: `
# One unit for the whole story
Long problems are short problems in a row. Write down what you know with its unit, choose one unit, and change the others. Then go step by step.
#example Example 1: Take some out
{A bag has 20 kilograms of sand. Kai takes out 1,500 grams 6 times. 20 × 1,000 = 20,000 and 6 × 1,500 = 9,000. 20,000 − 9,000 = **11,000** grams are left|A bag has 20 pounds of sand. Kai takes out 24 ounces 6 times. 20 × 16 = 320 and 6 × 24 = 144. 320 − 144 = **176** ounces are left}.
#example Example 2: How many times?
{A lap is 800 meters. How many laps are 20 kilometers? 20 × 1,000 = 20,000 meters, and 20,000 ÷ 800 = **25** laps|A step of a robot is 9 inches. How many steps are 30 feet? 30 × 12 = 360 inches, and 360 ÷ 9 = **40** steps}.
#example Example 3: A price for a length
{Ribbon costs $2 per meter. 9 pieces of 50 centimeters are 450 centimeters, or 4.5 meters. 4.5 × 2 = **9** dollars|Ribbon costs $2 per yard. 9 pieces of 2 feet are 18 feet, or 6 yards. 6 × 2 = **12** dollars}.
#example Example 4: It grows
{A tree is 1.5 meters tall and grows 25 centimeters each year. In 10 years it grows 10 × 25 = 250 centimeters, or 2.5 meters. Then it is 1.5 + 2.5 = **4** meters tall|A tree is 5 feet tall and grows 9 inches each year. In 8 years it grows 8 × 9 = 72 inches, or 6 feet. Then it is 5 + 6 = **11** feet tall}.
#example Example 5: Once around
{A garden is 20 meters long and 10 meters wide. Lamps stand all around it, one every 150 centimeters. How many lamps are there?
1. All around: 20 + 10 + 20 + 10 = 60 meters.
2. In centimeters: 60 × 100 = 6,000.
3. 6,000 ÷ 150 = **40** lamps.|A garden is 20 yards long and 10 yards wide. Lamps stand all around it, one every 4 feet. How many lamps are there?
1. All around: 20 + 10 + 20 + 10 = 60 yards.
2. In feet: 60 × 3 = 180.
3. 180 ÷ 4 = **45** lamps.}
#watch Watch out
Going all around uses all four sides, not only the length and the width.
#check Check yourself
Cross out every unit that you have changed. At the end, only the unit of the answer may be left.
#sum Remember
- One unit for the whole story.
- One short step after the other, each with its unit.
- Look at the question again before you answer.`,
  bt: `
# From one system to the other
Inches, feet, miles, pounds and gallons are customary units. Centimeters, meters, kilometers, kilograms and liters are metric units. To change between them, you need one pair.
- 1 inch is 2.54 centimeters. This is exact.
- 1 meter is about 3.3 feet, and 1 mile is about 1.6 kilometers.
- 1 kilogram is about 2.2 pounds, and 1 gallon is about 3.8 liters.
#example Example 1: Multiply
About how many kilometers are 500 miles? Every mile is about 1.6 kilometers: 500 × 1.6 = **800** kilometers.
#example Example 2: Divide
About how many kilograms are 330 pounds? Every 2.2 pounds are 1 kilogram: 330 ÷ 2.2 = **150** kilograms.
#example Example 3: Which is more?
200 kilograms or 430 pounds? Change one of them: 200 × 2.2 = **440** pounds. So 200 kilograms are more.
#example Example 4: A price
Cloth costs $3 per foot. One meter has about 3.3 feet, so it costs about 3.3 × 3 = **9.90** dollars. A meter is longer, so it must cost more.
#example Example 5: A speed
A car goes 1,000 kilometers in 10 hours. 1,000 ÷ 1.6 = 625 miles, and 625 ÷ 10 = **62.5** miles per hour.
#example Example 6: Two stores
Store A sells tea for $10 per pound, and store B sells it for $25 per kilogram. Where is 1 kilogram cheaper, and by how much?
1. Store A, for a kilogram: 2.2 × 10 = 22 dollars.
2. Store B: 25 dollars.
3. A is cheaper by about 25 − 22 = **3** dollars.
#watch Watch out
A kilogram is heavier than a pound. So the number of pounds is greater than the number of kilograms. If it is the other way around, you divided instead of multiplying.
#check Check yourself
Round and estimate. 500 miles are a little more than 500 × 1.5 = 750 kilometers, so 800 makes sense.
#sum Remember
- Ask: which unit is smaller? It gets the greater number.
- Multiply by the pair, or divide by it.
- Most pairs are rounded, so say "about".`,
}, {
  td: { "Example 1: One row is known": { kind: "tdia", rows: [["Red", 2], ["Blue", 3]], vals: [250, "?"] }, "Example 3: The difference is known": { kind: "tdia", rows: [["Cats", 2], ["Dogs", 6]] }, "Example 5: Two rows are known, the others are asked": { kind: "tdia", rows: [["Red", 2], ["Blue", 5], ["White", 6]] } },
  wm: { "Example 1: Read a diagram": { kind: "tdia", rows: [["Lions", 6], ["Tigers", 9]] }, "Example 5: A table": { kind: "rtab", heads: ["Cars", "Vans"], rows: [[20, 40, 60], [90, 180, 270]] } },
  rt: { "Example 1: Find the missing number": { kind: "rtab", heads: ["Red", "White"], rows: [[20, "?"], [50, 150]] } },
  tg: { "Example 3: Read a line": { kind: "plane", x: 6, y: 6, sy: 10, xl: "Boxes", yl: "Pens", lns: [{ p: LN((x) => 20 * x, 4) }] } },
});
