// Grade 8 Topic 4: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";
import type { XY } from "./pics";

/** dots by their numbers; `l`: a line through two points */
const sc = (pts: XY[], nx: number, sx: number, ny: number, sy: number, xl: string, yl: string, l?: [XY, XY]): CountPic => ({ kind: "scat", nx, ny, sx, sy, pts, xl, yl, ...(l ? { lns: [{ p: l }] } : {}) });
const tway = (cols: string[], rows: string[], v: (string | number)[][]): CountPic => ({ kind: "tway", cols, rows, v: v.map((l) => l.map(String)) });
const UP: XY[] = [[10, 14], [20, 22], [25, 21], [35, 33], [40, 32], [50, 43], [60, 47], [65, 56]];

export const INTRO4 = intros({
  scp: `
# Two numbers, one dot
Sometimes you know two numbers about each person or thing: the age of a car and its price, or the hours of practice and the goals. A **scatter plot** shows such data. Each pair of numbers is one dot.
#example Example 1: Which data fit?
- The size and the price of 50 rugs: two numbers for each rug. A scatter plot fits.
- The colors of 50 rugs: a color is no number. It does not fit.
- The prices of 50 rugs: only one number for each rug. It does not fit.
#example Example 2: From the table to the dot
A player practices 45 hours and scores 30 goals. Hours go across, goals go up. Go 45 to the right, then 30 up, and draw the dot. You may write it as (45, 30).
#example Example 3: The order matters
(45, 30) and (30, 45) are two different dots. The first number always goes across.
#example Example 4: Choose the steps
The data go from 120 to 2,900, and the axis starts at 0 with 6 spaces. How much should one space stand for?
- 400: then the axis ends at 2,400. That is too short.
- 500: then it ends at 3,000. All data fit, and they use most of the axis.
- 1,000: then it ends at 6,000, and half of the axis stays empty.
So 500 is the best choice.
#example Example 5: An axis that does not start at 0
An axis starts at 700, and each space stands for 50. A dot is 6 spaces from the start. It shows 700 + 300 = 1,000.
#example Example 6: Find the steps from two dots
Two dots show (120, 300) and (180, 500). On paper, the second one is 4 spaces to the right of the first one and 5 spaces above it. A third dot is 3 spaces to the right of the second one and 2 spaces below it. Which data does it show?
1. Across: 180 − 120 = 60 for 4 spaces. So one space is 15.
2. Up: 500 − 300 = 200 for 5 spaces. So one space is 40.
3. Third dot: 180 + 3 × 15 = 225 across, and 500 − 2 × 40 = 420 up. It shows **(225, 420)**.
#watch Watch out
Do not join the dots with lines. Each dot is a person or a thing of its own.
#check Check yourself
Count: are there as many dots as columns in the table?
#sum Remember
- Each dot needs two numbers that belong together.
- First number across, second number up.
- Choose steps so that all data fit and use most of the axis.`,
  dsc: `
# What do the dots tell you?
Do not look at one dot only. Look at all of them together, from left to right. If there is a pattern, the two things have an **association**.
#example Example 1: Positive
In the picture, the dots rise from left to right. More hours go with more pages. This is a **positive** association.
#example Example 2: Negative
The dots fall from left to right: older phones go with lower prices. This is a **negative** association.
#example Example 3: No association
The dots are everywhere, without any direction: the number of letters in a name and the points in a test. One does not help to predict the other.
#example Example 4: First up, then down
The height of a ball over the time rises at first and falls later. There is a pattern, but no single direction.
#example Example 5: Gaps and groups
Sometimes there is an empty part between the dots: a **gap**. If no dot stands between 30 and 45 hours, the gap goes from 30 to 45. Dots that stand close together are a group, or a cluster.
#example Example 6: Count the dots
"Over 30 hours and over 25 pages" is one corner of the plot. Draw an upright line at 30 and a level line at 25. Count only the dots to the right of the first line and above the second one. In the picture, that is five dots.
#example Example 7: A percent of some of the dots
In the picture, which percent of the dots with fewer than 30 hours show more than 20 pages?
1. First take only the dots with fewer than 30 hours. These are 3 dots: (10, 14), (20, 22) and (25, 21). They are the whole.
2. Two of them are above 20 pages.
3. 2 of 3 are 2/3, or about **67%**.
#watch Watch out
An association does not say that one thing causes the other. It only says that they go together.
#check Check yourself
Say a sentence: "More … mostly goes with more …" or "with less …". Does it fit the dots?
#sum Remember
- Rise: positive. Fall: negative. No direction: no association.
- A gap is a part without dots.
- For a percent, first find out what the whole is.`,
  out: `
# A dot that does not fit
Most dots follow a pattern. But sometimes one dot lies far away from all the others. It is called an **outlier**.
#example Example 1: Find it in a picture
Think of a line through the middle of the dots. In the picture, seven dots lie close to it. The dot at (60, 10) lies far below. It is the outlier.
#example Example 2: Find it in numbers
(20, 110), (30, 160), (40, 205), (50, 120), (60, 310). The second numbers rise by about 50 for 10 more across. For 50, you expect about 260. But 120 is far from that. So (50, 120) is the outlier.
#example Example 3: What does it mean?
Larger dogs mostly eat more. An outlier far to the right and low down is a large dog that eats little. Across you read the size, and up the food.
#example Example 4: No outlier
Not every plot has one. If all dots are close to the pattern, the number of outliers is 0. A dot at the edge of the pattern is not an outlier.
#example Example 5: With a line
The dots lie close to y = 12x + 30. Is (20, 265) an outlier? For x = 20, the line gives 240 + 30 = 270. 265 is close. So it is none. But (20, 150) is one.
#example Example 6: Why does it happen?
Somebody can make a mistake when writing down a number. Or something special happened. Do not simply forget an outlier. Ask why it is there!
#example Example 7: What changes without it?
Take the pairs of Example 2. Leave the outlier out. What is the mean of the other second numbers?
1. The outlier is (50, 120).
2. The others have 110, 160, 205 and 310.
3. Add them: 110 + 160 + 205 + 310 = 785. Divide by 4: 785 ÷ 4 = **196.25**.
#watch Watch out
The highest dot is not always the outlier. It can be a good part of the pattern.
#check Check yourself
Cover the dot with your finger. Do all the others now make a clear pattern?
#sum Remember
- An outlier is far from the pattern.
- Read its two numbers to see what is special.
- There can be none, one, or more than one.`,
  asc: `
# Like a line, or not?
If the dots lie close to a straight line, the association is **linear**. If they follow a curve, it is **nonlinear**. If there is no pattern, there is no association.
#example Example 1: Positive and negative
A line that rises: linear and positive. A line that falls: linear and negative. In the picture, the dots fall close to a line.
#example Example 2: Strong and weak
If the dots lie very close to the line, the association is **strong**. If they are spread widely around it, but you still see the direction, it is **weak**.
#example Example 3: In numbers
(20, 300), (30, 280), (40, 262), (50, 241). The second numbers change by −20, −18 and −21. These steps are almost equal. So it is linear and negative.
#example Example 4: A curve in numbers
(20, 300), (30, 200), (40, 150), (50, 140). The changes are −100, −50 and −10. They always get smaller. So it is nonlinear.
#example Example 5: Going together is not causing
On days with many sunglasses, many people also buy cold drinks. Do sunglasses make people thirsty? No! A third thing is behind both: the sunny weather.
#example Example 6: Think about it first
More snow and more sleds: positive. A higher price and the number of buyers: negative. The size of your shoes and your favorite number: no association.
#example Example 7: Three things in a row
The more it snows, the slower the traffic. The slower the traffic, the longer the way to school. Both associations are strong. What do you expect for snow and the time for the way to school?
1. Think of a day with much snow. The speed of the traffic is low: the first association is negative.
2. A low speed goes with a long time: the second one is negative, too.
3. So much snow goes with a long time: that is a **positive association**.
#watch Watch out
Strong does not mean positive. Dots that fall very close to a line have a strong negative association.
#check Check yourself
Ask three questions: Is there a pattern? Is it like a line? Which way does it go?
#sum Remember
- Linear: close to a line. Nonlinear: along a curve.
- Strong: close. Weak: spread.
- An association alone is no proof of a cause.`,
  lbf: `
# One line for all the dots
Real data hardly ever lie exactly on a line. But if the pattern is linear, you can draw a line that shows it well: the **line of best fit**.
#example Example 1: Through the middle
The line follows the direction of the dots, and about as many dots lie above it as below it. You see such a line in the picture.
#example Example 2: Lines that do not fit
- Too high: nearly all dots lie below the line.
- Too low: nearly all dots lie above it.
- Too steep or too flat: it does not follow the direction of the dots.
#example Example 3: What is not needed
The line need not go through (0, 0). It need not go through any dot. And it need not join the first and the last one.
#example Example 4: Find the equation
The dots start near 200 at the left edge and rise by about 15 for each 1 across. So y = 15x + 200 fits well. y = −15x + 200 falls, and y = 2x + 200 is much too flat.
#example Example 5: Test with numbers
Which line fits (10, 347), (20, 502) and (30, 646) better, y = 15x + 200 or y = 20x + 150? The first one gives 350, 500 and 650: all are close. The second one gives 350, 550 and 750. So the first one fits better.
#example Example 6: Above or below
The line gives 350 for x = 10, and the dot is at 347. So the dot is 3 below the line. For x = 20, the dot at 502 is 2 above the line.
#example Example 7: How good is the line?
The line is y = 15x + 200. The dots are (10, 347), (20, 502) and (30, 646). How far are they from the line, on average?
1. The line gives 350, 500 and 650.
2. The distances are 3, 2 and 4. A distance is never negative, above or below.
3. Their mean is (3 + 2 + 4) ÷ 3 = **3**. So the line fits well.
#watch Watch out
An outlier must not pull the line far away from all the other dots.
#check Check yourself
Count the dots above and below the line. Are they about equal?
#sum Remember
- The line of best fit shows the pattern.
- About half of the dots lie above it.
- The smaller the distances, the better the fit.`,
  ilw: `
# What do the two numbers mean?
A line of best fit has an equation y = mx + b. In a story with real data, both numbers can be said in words.
- The **slope** m: about how much y changes for each 1 more of x.
- The **y-intercept** b: about how much y is for x = 0.
#example Example 1: A line that rises
y = 32x + 410 gives the visitors of a museum for x posters in town. Each poster adds about 32 visitors. Without any poster, there are about 410. You see the line in the picture.
#example Example 2: A line that falls
y = −45x + 1,300 gives the price of a laptop in dollars after x months. Each month takes away about 45 dollars. A new one costs about $1,300.
#example Example 3: Many steps
The price of Example 2: what happens in 12 months? 12 × 45 = 540. It gets about $540 cheaper. You do not need the 1,300.
#example Example 4: From two heights of the line
{A line for the height of a bean plant starts at 12 centimeters, and after 10 weeks it is at 72. The change is 60 in 10 weeks: about 6 centimeters each week.|A line for the height of a bean plant starts at 5 inches, and after 10 weeks it is at 35. The change is 30 in 10 weeks: about 3 inches each week.}
#example Example 5: Where it makes no sense
In Example 2, x = 36 gives −45 × 36 + 1,300 = −320 dollars. A price below 0 makes no sense! The line is only good near its data.
#example Example 6: A second line from words
For a second museum, the start is 90 visitors lower, but each poster adds 8 visitors more than in Example 1. What does its line give for 25 posters?
1. The start: 410 − 90 = 320.
2. The slope: 32 + 8 = 40.
3. For 25 posters: 40 × 25 + 320 = 1,000 + 320 = **1,320 visitors**.
#watch Watch out
These numbers are not exact. So say "about". And the slope belongs to 1 more of x, not to 1 more of y.
#check Check yourself
Put 0 into the equation: you get the y-intercept. Put in 1: y changes by the slope.
#sum Remember
- Slope: the change for each hour, week or dollar.
- y-intercept: the value at 0.
- Far from the data, a line can give nonsense.`,
  prd: `
# Look ahead with the line
With a line of best fit, you can **predict**: you find a value that nobody has measured. Use the line, not the dots.
#example Example 1: Read y
The picture shows the points in a game after some hours of practice. What does the line predict for 6 hours? Go up from 6 to the line, then across: 48 points.
#example Example 2: Read x
For how many hours does it predict 72 points? Go across from 72 to the line, then down: 10 hours.
#example Example 3: Use the equation
y = 32x + 410 gives the visitors for x posters. For 15 posters: 32 × 15 + 410 = 480 + 410 = 890 visitors.
#example Example 4: Solve for x
For how many posters does it predict 1,210 visitors? 32x + 410 = 1,210, so 32x = 800 and x = 25.
#example Example 5: How far is it from the truth?
For 15 posters, 905 visitors really come. The line says 890. The prediction misses by 905 − 890 = 15 visitors.
#example Example 6: A safe prediction
The data go from 5 to 40 posters. A prediction for 30 posters is quite safe. A prediction for 300 posters is not: nobody knows if the pattern goes on.
#example Example 7: Past the edge, and compared
{A line for the height of a plant starts at 12 centimeters and adds 6 each week. After 16 weeks, the real plant is 101 centimeters high. By how much does the prediction miss it?
1. Go on with the line: 12 + 16 × 6 = 12 + 96 = 108 centimeters.
2. Compare: 108 − 101 = **7 centimeters**.|A line for the height of a plant starts at 5 inches and adds 3 each week. After 16 weeks, the real plant is 46 inches high. By how much does the prediction miss it?
1. Go on with the line: 5 + 16 × 3 = 5 + 48 = 53 inches.
2. Compare: 53 − 46 = **7 inches**.}
#watch Watch out
Twice as many weeks do not give twice the height, because the line does not start at 0.
#check Check yourself
Does your prediction fit the picture? For more weeks, a rising line must give more.
#sum Remember
- From x up to the line, then across to y.
- With the equation: put in x, or solve for x.
- Predictions between the data are the safest.`,
  wlb: `
# The equation of the line
To find the equation of a line of best fit, take two points **of the line**, not two dots. Then do the same as for every line: slope first, then y-intercept.
#example Example 1: The line starts at the axis
The line in the picture starts at 30 and goes through (40, 50). The change is 20 for 40 across: 20 ÷ 40 = 1/2. So y = 1/2 x + 30.
#example Example 2: Two points without x = 0
A line goes through (20, 310) and (50, 700). The change is 390 for 30 across: 390 ÷ 30 = 13. Go back to 0: 310 − 13 × 20 = 310 − 260 = 50. So y = 13x + 50.
#example Example 3: A line that falls
A line goes through (20, 640) and (60, 200). The change is −440 for 40: the slope is −11. Go back to 0: 640 + 220 = 860. So y = −11x + 860.
#example Example 4: An axis that does not start at 0
Sometimes the axis starts at 50 or at 1,990. Then the left edge of the plot is not x = 0! The height there is not b. Find the slope first, and go back to 0.
#example Example 5: Other letters
25 days give 900 visitors, and 45 days give 1,600. The change is 700 for 20 days, so 35 a day. 900 − 875 = 25. With v for the visitors and d for the days: v = 35d + 25.
#example Example 6: From two points to a prediction
A line of best fit goes through (20, 640) and (60, 200). What does it predict for x = 45?
1. The slope: −440 ÷ 40 = −11.
2. From 20 to 45, there are 25 steps: 25 × (−11) = −275.
3. 640 − 275 = 365.
4. Or with the equation of Example 3: −11 × 45 + 860 = −495 + 860 = **365**.
#watch Watch out
Divide the change of y by the change of x. Do not use the change of y alone as the slope.
#check Check yourself
Put both points into your equation. Both must fit.
#sum Remember
- Take points of the line, not of the dots.
- Slope: change of y divided by change of x.
- b: go back to x = 0.`,
  twf: `
# Two questions at once
Ask 400 people two questions: Do you live in a town? Do you have a garden? A **two-way table** shows both answers together. One question makes the rows, the other one makes the columns.
#example Example 1: Read a number
In the picture, 130 stands in the row "Town" and in the column "Garden". So 130 people live in a town and have a garden.
#example Example 2: The totals
Each row adds up to its total: 130 + 120 = 250 people in towns. Each column does, too: 130 + 110 = 240 people with a garden. In the corner, you see all 400 people.
#example Example 3: Find a missing number
Cover the 110. The column "Garden" has 240 in all: 240 − 130 = 110. Or use the row: 150 − 40 = 110. Both ways must give the same.
#example Example 4: One or the other, or both
How many people live in a town or have a garden, or both? 250 + 240 = 490 counts the 130 twice. So take them away once: 490 − 130 = 360.
#example Example 5: Make the table from a text
Of 300 books, 180 are novels, and the others are comics. 90 of the novels are old. In all, 140 books are old. How many comics are new? There are 300 − 180 = 120 comics. 140 − 90 = 50 of them are old. So 120 − 50 = 70 are new.
#example Example 6: A total in words
A survey asks 360 people. There are twice as many adults as children. 150 of the adults own a bike. In all, 130 people own no bike. How many of the children own a bike?
1. Adults and children are 3 equal parts: 360 ÷ 3 = 120. So there are 240 adults and 120 children.
2. 240 − 150 = 90 adults own no bike.
3. 130 − 90 = 40 children own no bike.
4. 120 − 40 = **80 children** own a bike.
#watch Watch out
Do not mix a part with a total. "130 of the 250 people in towns" means that 120 are left for the other column.
#check Check yourself
Add all rows, then add all columns. Both must give the number in the corner.
#sum Remember
- Each number belongs to one row and one column.
- A missing number: total minus the other part.
- In words: make the table first.`,
  rfq: `
# Percent of what?
In a two-way table, the numbers of people can be very different in each row. To compare fairly, use percents. They are called **relative frequencies**.
#example Example 1: Percent of all
In the picture, 140 of 1,000 people are children who like tea. 140 ÷ 1,000 = 14%. So 14% of all people are children who like tea.
#example Example 2: Percent of a row
Now look only at the children. There are 350. 140 ÷ 350 = 40%. So 40% of the children like tea. The same 140 people, but another whole!
#example Example 3: Percent of a column
Of the 660 people who like tea, 140 are children. 140 ÷ 660 is about 21%. Here the whole is the column "Tea".
#example Example 4: From the percent to the number
14% of 1,000 people: 0.14 × 1,000 = 140. Of 2,500 people, it is 0.14 × 2,500 = 350.
#example Example 5: The four parts
If all four numbers are percents of all, they add up to 100%. With 14%, 21% and 52%, the last one is 100% − 87% = 13%.
#example Example 6: Is there an association?
Compare the percents of the rows. 40% of the children like tea, but 520 ÷ 650 = 80% of the adults. These shares are far apart. So there is an association between age and tea. If both were about equal, there would be none.
#example Example 7: Put the percents together
In a town, 35% of the people are children. 40% of the children and 80% of the adults like tea. Which percent of all people like tea?
1. 65% are adults.
2. Children who like tea: 40% of 35% is 0.4 × 35% = 14%.
3. Adults who like tea: 80% of 65% is 0.8 × 65% = 52%.
4. Together: 14% + 52% = **66%**. It is not the middle of 40% and 80%, because there are more adults.
#watch Watch out
Read carefully: "of the children" and "of all people" have different wholes.
#check Check yourself
Say the whole aloud before you divide. Is it a row, a column, or everybody?
#sum Remember
- Percent of a row: divide by the row total.
- Percent of all: divide by the number in the corner.
- Compare the percents of the rows to see an association.`,
}, {
  dsc: { "Example 1: Positive": sc(UP, 7, 10, 6, 10, "hours", "pages") },
  out: { "Example 1: Find it in a picture": sc([[10, 13], [20, 21], [25, 26], [35, 31], [45, 42], [50, 44], [65, 55], [60, 10]], 7, 10, 6, 10, "size", "food") },
  asc: { "Example 1: Positive and negative": sc([[10, 53], [15, 46], [25, 42], [30, 35], [40, 31], [50, 20], [55, 19], [65, 9]], 7, 10, 6, 10, "age", "price") },
  lbf: { "Example 1: Through the middle": sc(UP, 7, 10, 6, 10, "hours", "pages", [[0, 7], [70, 56]]) },
  ilw: { "Example 1: A line that rises": sc([[2, 500], [4, 510], [7, 660], [9, 670], [12, 820], [14, 830], [17, 980], [19, 990]], 10, 2, 6, 200, "posters", "visitors", [[0, 410], [20, 1050]]) },
  prd: { "Example 1: Read y": sc([[1, 21], [2, 20], [3, 35], [5, 38], [7, 58], [8, 56], [9, 70]], 10, 1, 7, 12, "hours", "points", [[0, 12], [10, 72]]) },
  wlb: { "Example 1: The line starts at the axis": sc([[10, 38], [20, 36], [30, 49], [45, 48], [50, 59], [60, 56], [65, 65]], 7, 10, 7, 10, "minutes", "points", [[0, 30], [40, 50]]) },
  twf: { "Example 1: Read a number": tway(["Garden", "No garden", "Total"], ["Town", "Village", "Total"], [[130, 120, 250], [110, 40, 150], [240, 160, 400]]) },
  rfq: { "Example 1: Percent of all": tway(["Tea", "No tea", "Total"], ["Children", "Adults", "Total"], [[140, 210, 350], [520, 130, 650], [660, 340, "1,000"]]) },
});
