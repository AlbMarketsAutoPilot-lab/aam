// Algebra 1 Topic 11: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions.
import { intros } from "./build";
import { bxp, dplt, hst, tway } from "./pics";

export const INTRO11 = intros({
  idh: `
# Three pictures of the same data
- A **dot plot** shows every value. You can work out everything from it.
- A **histogram** shows only how many values are in each group.
- A **box plot** shows five numbers: the least value, the first quartile, the median, the third quartile, and the greatest value. Each of its four parts holds about a quarter of the values.
#example Example 1: Read a dot plot
There are 7 dots. The dot in the middle is the 4th one, and it is above 102. So the median is 102. The quartiles are 101 and 104, so they are 3 apart.
#example Example 2: The mean from a dot plot
The same dots: 100, 101, 102, 102, 103, 104, 109. The sum is 721, and 721 ÷ 7 = 103. So the mean is 1 greater than the median.
#example Example 3: Find the group of the median
A histogram has the bars 10, 30, 40, and 21. There are 101 values, so the median is number 51. The first two bars hold 40 values. So the median is in the third group.
#example Example 4: From groups to a box plot
The groups 100–199, 200–299, and 300–399 hold 2, 2, and 7 values. The median of 11 values is number 6. So in the box plot, the median must be from 300 to 399.
#example Example 5: Estimate the mean
The middles of two groups are 150 and 250. The groups hold 30 and 10 values. The sum is about 30 × 150 + 10 × 250 = 7,000. And 7,000 ÷ 40 = 175.
#example Example 6: Lists of different lengths
In list A with 400 values, 90 is the third quartile. So 25% are greater: 100 values. In list B with 600 values, 90 is the median. So 50% are greater: 300 values. Together: 400 values.
#example Example 7: A hidden bar
Groups with the middles 105, 115, and 125 hold 10, 12, and a hidden number of values. The estimated mean is 117. How high is the hidden bar?
1. The first two bars hold 22 values. Their sum is 10 × 105 + 12 × 115 = 2,430.
2. With the mean 117, they should have 22 × 117 = 2,574. So they are 144 too low.
3. Each value of the last group is 125 − 117 = 8 above the mean.
4. So the hidden bar is 144 ÷ 8 = 18 high.
#watch Watch out
A long part of a box plot does not hold more values. It is only more spread out.
#check Check yourself
Did you count values, or groups? The median is a value in the middle of all values.
#sum Remember
- Count to the middle, bar by bar.
- For an estimate, take the middle of each group as often as its bar is high.`,
  chs: `
# Groups that fit together
The groups of a histogram are **equally wide**, and they do not overlap. A value at a border belongs to the group that starts there.
The height of a bar is the number of values in the group, or their percent of all values.
#example Example 1: Count a group
Values: 100, 104, 109, 110, 118. The group 100–109 holds 3 values. The 110 belongs to the next group.
#example Example 2: A percent
A group holds 7 of 200 values. 7 ÷ 200 = 3.5%. So the bar is 3.5% high.
#example Example 3: How many bars?
The data go from 100 to 350, and the groups are 100 wide. The groups are 100–199, 200–299, and 300–399. That makes 3 bars.
#example Example 4: Running totals
There are 20 values under 100, 70 under 200, and 75 under 300. The bars are 20, then 70 − 20 = 50, then 75 − 70 = 5.
#example Example 5: Join groups
Bars of 20, 30, 15, and 25 have groups 50 wide. With groups 100 wide, join two neighbors: 20 + 30 = 50 and 15 + 25 = 40.
#example Example 6: A hidden bar
The hidden bar holds 30% of all values. The other bars hold 140 values. That is 70%, so 10% are 20 values. There are 200 values, and the bar is 60 high.
#example Example 7: New values come in
A bar has the height 15%, and there are 200 values. Then 50 more values come in, and 45 of them are in this group. How high is the bar now?
1. Before, the group had 15% of 200. That is 30 values.
2. Now it has 30 + 45 = 75 values.
3. All together, there are 200 + 50 = 250 values.
4. 75 ÷ 250 = 30%.
#watch Watch out
Never add percents of different wholes. Go back to the numbers of values first.
#check Check yourself
Add all bars. Do you get the number of all values, or 100%?
#sum Remember
- Equal groups, no gaps, no overlap.
- A bar is a running total minus the one before.`,
  cdp: `
# One dot for each value
In a **dot plot**, each value is one dot above its number. Equal values form a stack. So a dot plot is the list in order.
The mean times the number of dots is the **sum** of all values. This helps to find a missing dot.
#example Example 1: Read the stacks
The dots stand for 101, 102, 102, 102, and 105. The mode is 102, because its stack is the highest. The range is 4.
#example Example 2: The median
There are 5 dots. The middle one is the 3rd from the left. It is above 102.
#example Example 3: The plot moves
Add 200 to each value. The whole plot moves 200 to the right. The mode is 302, and the range is still 4.
#example Example 4: Multiply and add
Each value is multiplied by 10, and then 7 is added. The mode becomes 10 × 102 + 7 = 1,027.
#example Example 5: A missing dot
Four dots have the sum 420. With one more dot, the mean is 110. The new sum is 5 × 110 = 550. So the new dot is above 550 − 420 = 130.
#example Example 6: Balance
The mean is 150. Three dots are 20 below it each, so they miss 60. Dots above 180 are 30 above the mean. So 2 of them make up for it.
#example Example 7: Two dots above the same number
Six dots have the mean 120. You add two dots above the same number, and then the mean is exactly 1 less. Where are they?
1. The old sum is 6 × 120 = 720.
2. The new mean is 119, and there are 8 dots. So the new sum is 8 × 119 = 952.
3. The two dots bring 952 − 720 = 232.
4. So each one is above 232 ÷ 2 = 116.
#watch Watch out
A dot at the new mean is not enough. The old dots still pull the mean to their side.
#check Check yourself
Work out the new mean with your dot. Does it fit?
#sum Remember
- One value, one dot.
- Mean × number of dots = sum.`,
  out: `
# The value far away
An **outlier** is a value far away from the others. A common rule:
1. Find the quartiles and the interquartile range, IQR.
2. Work out 1.5 × IQR.
3. Values farther than this from the box are outliers.
#example Example 1: See it
Values: 101, 102, 104, 105, 190. The 190 is far away. With it, the range is 89. Without it, the range is 4.
#example Example 2: The upper limit
The quartiles are 200 and 300. The IQR is 100, and 1.5 × 100 = 150. Values above 300 + 150 = 450 are outliers.
#example Example 3: The lower limit
With the same quartiles: 200 − 150 = 50. Values below 50 are outliers.
#example Example 4: The mean without the outlier
Five values have a mean of 300, so the sum is 1,500. Without the outlier 700, the sum is 800. The new mean is 800 ÷ 4 = 200.
#example Example 5: Mean and median
Values: 110, 120, 130, 140, 600. The mean is 220, and the median is 130. Without the 600, the mean is 125, and so is the median. The mean fell by 95, the median only by 5.
#example Example 6: Find the outlier
Six values have the mean 200. Without the outlier, the mean is 150. The sums are 6 × 200 = 1,200 and 5 × 150 = 750. So the outlier is 1,200 − 750 = 450.
#example Example 7: Where do outliers start?
In order: 100, 110, 114, 120, 123, 126, 130, x. What is the least whole number x that is an outlier?
1. There are 8 values, so each half has 4.
2. Lower half: 100, 110, 114, 120. The first quartile is 112.
3. Upper half: 123, 126, 130, x. The third quartile is 128, whatever x is.
4. The IQR is 16, and 1.5 × 16 = 24. The limit is 128 + 24 = 152.
5. x must be greater than 152. So x = 153.
#watch Watch out
A value exactly at the limit is not an outlier. It must be farther away.
#check Check yourself
Did you start at the end of the box, not at the median?
#sum Remember
- Limits: first quartile − 1.5 × IQR, third quartile + 1.5 × IQR.
- An outlier pulls the mean, not the median.`,
  ccv: `
# Which measures can you trust?
- **Mean** and **standard deviation** belong together. They use every value. They are good for symmetric data.
- **Median** and **interquartile range** belong together. They look at the middle. They are good when there are outliers or a long tail.
#example Example 1: Symmetric data
The bars are 2, 6, 9, 6, and 2 high. Both sides are alike, and nothing is far away. Use the mean and the standard deviation.
#example Example 2: A long tail
The bars are 9, 7, 3, 1, and 1 high. The tail on the right pulls the mean. Use the median and the interquartile range.
#example Example 3: One wrong number
Snow depths, in {centimeters|inches}: {110, 120, 130|10, 12, 14}. The last one is typed as {1,300|140}. The median is still {120|12}. But the mean goes from {120 to 510|12 to 54}.
#example Example 4: Mean and median tell the shape
The mean of the weights is {640 kilograms|840 pounds}, and the median is {410 kilograms|610 pounds}. A few great values pull the mean up. So the data are skewed right, and the median is the better center.
#example Example 5: Compare two groups
Group A has an outlier, and group B is symmetric. Use the same measures for both: the median and the interquartile range.
#example Example 6: Who chooses what?
Bike rides, in {kilometers|miles}: {100, 100, 110, 120, 220|101, 101, 111, 121, 226}. The mode is {100|101}, the median is {110|111}, and the mean is {130|132}. Someone who wants a great typical value takes the mean.
#example Example 7: How far apart are they?
Heights of trees, in {meters: 14, 90, 12, 13, 11|feet: 44, 180, 42, 43, 41}. Mean or median: which fits better? By how much is the other one greater?
1. The {90|180} is an outlier. So the median fits better.
2. In order: {11, 12, 13, 14, 90|41, 42, 43, 44, 180}. The median is {13|43}.
3. The sum is {140|350}, and {140 ÷ 5 = 28|350 ÷ 5 = 70}. That is the mean.
4. {28 − 13 = 15|70 − 43 = 27}. The mean is {15 meters|27 feet} greater.
#watch Watch out
Put the values in order before you look for the median.
#check Check yourself
Is one value far away? Then do not trust the mean.
#sum Remember
- Symmetric: mean and standard deviation.
- Outliers or a tail: median and interquartile range.`,
  mmr: `
# Work with the sum
- **Mean**: the sum divided by the number of values.
- **Median**: the middle of the list in order.
- **Mode**: the value that comes most often.
- **Range**: the greatest value minus the least one.
The most useful fact is: mean × number of values = **sum**.
#example Example 1: All four
Values: 100, 100, 130, 150, 220. The sum is 700, and 700 ÷ 5 = 140. The median is 130, the mode is 100, and the range is 120.
#example Example 2: Negative values
Values: −200, −50, 10, 40. The sum is −200, so the mean is −200 ÷ 4 = −50. The median is −20, the middle of −50 and 10.
#example Example 3: A mean with x
The values are x + 100, x + 200, and x + 600. The sum is 3x + 900. So the mean is x + 300.
#example Example 4: Every value changes
Each value is multiplied by 20, and then 7 is added. A median of 30 becomes 20 × 30 + 7 = 607. A range of 30 becomes 20 × 30 = 600: the 7 does not change a distance.
#example Example 5: Find x
The mean of x, 3x, and 300 is 500. The sum is 1,500. So 4x = 1,200, and x = 300.
#example Example 6: More tests
After 10 tests, the mean is 100 points. Each new test brings 160 points. When is the mean 120? The old tests miss 10 × 20 = 200 points. Each new one has 40 more than 120. 200 ÷ 40 = 5, so it takes 5 more tests.
#example Example 7: As great as possible
Five whole numbers are all at least 1. Their mean is 100, and their median is 60. What is the greatest number that can be among them?
1. The sum is 5 × 100 = 500.
2. Make the others as small as possible. The two numbers below the median can be 1 and 1.
3. The median is 60. One more number above it must be at least 60, too.
4. Together, they are 1 + 1 + 60 + 60 = 122.
5. So the greatest number is 500 − 122 = 378.
#watch Watch out
With an even number of values, the median is the middle of the two values in the middle.
#check Check yourself
Put your numbers in the list. Do the mean and the median fit?
#sum Remember
- Mean × number of values = sum.
- A number added to each value does not change the range.`,
  qiq: `
# The middle of each half
1. Put the values in order. The **median** cuts the list into two halves. With an odd number of values, leave the median out.
2. The **first quartile** is the middle of the lower half. The **third quartile** is the middle of the upper half.
3. The **interquartile range**, IQR, is the third quartile minus the first one.
#example Example 1: An odd number of values
Values: 100, 120, 130, 170, 180, 200, 210. The median is 170. The halves have 3 values each. The quartiles are 120 and 200, so the IQR is 80.
#example Example 2: An even number of values
Values: 100, 120, 140, 150, 160, 190, 210, 300. Each half has 4 values. The quartiles are 130 and 200. The IQR is 70.
#example Example 3: Negative quartiles
The quartiles are −120 and 340. 340 − (−120) = 460. That is the IQR.
#example Example 4: A table of counts
100 comes 3 times, 200 comes 5 times, and 300 comes 3 times. There are 11 values, so each half has 5. The middle of a half is number 3 from its end. The quartiles are 100 and 300, and the IQR is 200.
#example Example 5: Every value changes
The quartiles are 100 and 180. Each value is multiplied by 10, and then 7 is added. The new quartiles are 1,007 and 1,807. The IQR is 800, 10 times the old one.
#example Example 6: A missing value
In order: 100, x, 150, 170, 200, 220. The first quartile is the middle of the lower half, so it is x. The third one is 200. If the IQR is 90, x = 200 − 90 = 110.
#example Example 7: The halves move apart
A list of 20 different numbers has the quartiles 100 and 170. Each number of the lower half gets 12 less, and each number of the upper half gets 15 greater. Then all numbers are multiplied by 10. What is the new IQR?
1. The first quartile becomes 100 − 12 = 88.
2. The third quartile becomes 170 + 15 = 185.
3. Their distance is 185 − 88 = 97.
4. Times 10: the new IQR is 970.
#watch Watch out
If the same number is added to **all** values, the IQR stays the same. Here the halves moved by different numbers.
#check Check yourself
Do both halves have the same number of values?
#sum Remember
- IQR = third quartile − first quartile.
- A factor changes the IQR. Adding the same number to all values does not.`,
  mdv: `
# How far from the mean?
The **mean absolute deviation**, MAD, tells how far the values are from their mean on average.
1. Find the mean.
2. Find the distance of each value from it, always without a sign.
3. Add the distances, and divide by the number of values.
#example Example 1: Three values
Values: 100, 200, 600. The mean is 300. The distances are 200, 100, and 300. 600 ÷ 3 = 200, so the MAD is 200.
#example Example 2: Negative values
Values: −100, −40, 20. The mean is −40. The distances are 60, 0, and 60. 120 ÷ 3 = 40.
#example Example 3: Within one MAD
The mean is 500, and the MAD is 30. One MAD goes from 470 to 530. The value 525 is inside, but 540 is not.
#example Example 4: Every value changes
The MAD is 25. Each value is multiplied by 10, and then 9 is added. The new MAD is 10 × 25 = 250. The 9 does not change any distance.
#example Example 5: Values that come often
100 comes 3 times, and 140 comes once. The mean is 440 ÷ 4 = 110. The distances have the sum 3 × 10 + 30 = 60. The MAD is 60 ÷ 4 = 15.
#example Example 6: The signs cancel
Subtract the mean from each value. All results together make 0. If they are 50, −20, and x, then x = −30. The distances are 50, 20, and 30.
#example Example 7: Two values join
8 values have the mean 200 and the MAD 12. Then the values 170 and 230 join them. What is the new MAD?
1. 170 and 230 are both 30 away from 200. So the mean stays 200.
2. The old distances have the sum 8 × 12 = 96.
3. Two distances of 30 come in: 96 + 60 = 156.
4. Now there are 10 values. 156 ÷ 10 = 15.6.
#watch Watch out
A value equal to the mean has the distance 0. It still counts as a value.
#check Check yourself
Add the differences with their signs. Do you get 0?
#sum Remember
- MAD = sum of the distances ÷ number of values.
- It is never negative.`,
  shp: `
# Look for the long tail
- **Symmetric**: both sides are alike. Mean and median are about equal.
- **Skewed right**: the long tail is on the right. It pulls the mean up, so the mean is greater than the median.
- **Skewed left**: the long tail is on the left. The mean is less than the median.
#example Example 1: A tail on the right
The high bars are on the left, and the tail goes to the right. So the histogram is skewed right. The tail gives the name.
#example Example 2: Symmetric
Both sides of the histogram are alike. The mean and the median are both in the middle bar.
#example Example 3: A box plot
The median is at the left end of the box, and the right whisker is long. So the data are skewed right, and the mean is probably greater than the median.
#example Example 4: Think about the data
In a town, most families have 1 or 2 pets, and a few have 20 or more. Most values are small, a few are great: skewed right.
#example Example 5: Two peaks
A histogram of ages at a school concert has two peaks: one for the children, one for the parents. Two groups are mixed.
#example Example 6: Half of the data
Symmetric data have the mean 600. 2% of the values are greater than 900. So 50% − 2% = 48% lie between 600 and 900. And 2% are less than 300.
#example Example 7: Two different tails
Data are symmetric with the mean 500. 32% of the values are greater than 530, and 3% are greater than 590. What percent lie between 410 and 530?
1. 410 is 90 below the mean. 590 is 90 above it.
2. The data are symmetric. So 3% are less than 410.
3. 32% are greater than 530.
4. Both tails together are 3% + 32% = 35%. So 65% lie between 410 and 530.
#watch Watch out
"Skewed right" does not mean that the high bars are on the right. The **tail** is there.
#check Check yourself
Which side is longer? That side gives the name.
#sum Remember
- The tail gives the name, and it pulls the mean.
- In symmetric data, equal distances from the mean cut off equal parts.`,
  sdp: `
# Squares, mean, root
The **standard deviation** tells how far the values typically are from their mean. For a whole population:
1. Find the mean.
2. Square the distance of each value from it.
3. Find the mean of the squares.
4. Take the square root.
#example Example 1: Four values
Values: 200, 200, 600, 600. The mean is 400. Each distance is 200, and each square is 40,000. The mean of the squares is 40,000, and its root is 200.
#example Example 2: Compare two lists
List A: 100, 101, 102. List B: 70, 101, 132. Both have the mean 101. The values of B are farther away, so B has the greater standard deviation.
#example Example 3: From the sum of the squares
20 snow depths, in {centimeters|inches}, are a population. The squares of the distances have the sum {8,000|4,500}. {8,000 ÷ 20 = 400, and √400 = 20|4,500 ÷ 20 = 225, and √225 = 15}. So the standard deviation is {20 centimeters|15 inches}.
#example Example 4: Every value changes
The standard deviation is {30 kilograms|40 pounds}. Each weight is multiplied by 10, and then 5 is added. The new one is {10 × 30 = 300|10 × 40 = 400}. The 5 does not change any distance.
#example Example 5: Steps from the mean
The mean length of some rides is {200 kilometers|130 miles}, and the standard deviation is {20 kilometers|14 miles}. A ride 2 standard deviations above the mean is {200 + 2 × 20 = 240|130 + 2 × 14 = 158} {kilometers|miles} long.
#example Example 6: New values at the mean
3 values have the standard deviation 20. The squares have the sum 3 × 400 = 1,200. Then 9 values join, all equal to the mean. 1,200 ÷ 12 = 100, and √100 = 10. So it is only 10 now.
#example Example 7: A missing value first
Heights of trees, in {meters: 24, 18, 18|feet: 119, 113, 113}, and x. These 4 values are the whole population, and their mean is {25|120}. What is the standard deviation?
1. The sum is {4 × 25 = 100|4 × 120 = 480}. So x = {100 − 60 = 40|480 − 345 = 135}.
2. The distances are 1, 7, 7, and 15.
3. The squares are 1, 49, 49, and 225. Their sum is 324.
4. 324 ÷ 4 = 81, and √81 = 9. So the standard deviation is {9 meters|9 feet}.
#watch Watch out
Square the distances first, then add. And do not forget the root at the end.
#check Check yourself
Is your result between 0 and the greatest distance? It must be.
#sum Remember
- Mean, distances, squares, mean of the squares, root.
- Values close together: a small standard deviation.`,
  twt: `
# A part of what?
A two-way table sorts by two questions at once. A **relative frequency** is a part of a whole. So ask first: a part of what?
- **Joint**: one cell divided by the total of all.
- **Marginal**: a total at the edge divided by the total of all.
- **Conditional**: a cell divided by the total of its row or its column.
#example Example 1: Joint
700 of the 2,000 people are teens, and 140 of these teens ski. 140 ÷ 2,000 = 7%. So 7% of all people are teens who ski.
#example Example 2: Marginal
All teens together: 700 ÷ 2,000 = 35%.
#example Example 3: Conditional
Look only at the row of the teens: 140 ÷ 700 = 20%. So 20% of the teens ski.
#example Example 4: Make a table from percents
Of 1,000 letters, 30% are big. 10% of the big ones and 40% of the small ones are late. There are 300 big and 700 small letters. Late are 30 big ones and 280 small ones.
#example Example 5: No association
Both rows have the same shares. In the first row stand 100 and 300, in the second row 250 and x. The second number is always 3 times the first one. So x = 750.
#example Example 6: From percents of all
In a table, 50% of all are in one row, and 7% of all are in one of its cells. 7 ÷ 50 = 14%. So 14% of this row are in the cell.
#example Example 7: Back to one group
Of 2,000 dogs, 30% are puppies, and the rest are older dogs. All together, 24% like water. Of the puppies, 10% like water. What percent of the older dogs like water?
1. There are 600 puppies and 1,400 older dogs.
2. 24% of 2,000 is 480. So 480 dogs like water.
3. 10% of 600 is 60. So 60 of them are puppies.
4. 480 − 60 = 420 are older dogs.
5. 420 ÷ 1,400 = 30%.
#watch Watch out
Do not take the mean of two percents when the groups are not equally large.
#check Check yourself
Which total stands under your fraction: all, a row, or a column?
#sum Remember
- "Of the teens" means: divide by the total of the teens.
- Equal shares in both rows: no association.`,
}, {
  idh: { "Example 1: Read a dot plot": dplt(100, [1, 1, 2, 1, 1, 0, 0, 0, 0, 1]), "Example 5: Estimate the mean": hst(100, 100, [30, 10], 5) },
  chs: { "Example 1: Count a group": hst(100, 10, [3, 2], 1), "Example 4: Running totals": hst(0, 100, [20, 50, 5], 10) },
  cdp: { "Example 1: Read the stacks": dplt(100, [0, 1, 3, 0, 0, 1, 0]) },
  out: { "Example 2: The upper limit": bxp(100, 50, [150, 200, 250, 300, 400]) },
  ccv: { "Example 1: Symmetric data": hst(0, 10, [2, 6, 9, 6, 2], 2), "Example 2: A long tail": hst(0, 10, [9, 7, 3, 1, 1], 2) },
  qiq: { "Example 1: An odd number of values": bxp(90, 20, [100, 120, 170, 200, 210]) },
  shp: { "Example 1: A tail on the right": hst(0, 10, [9, 8, 4, 2, 1, 1], 2), "Example 2: Symmetric": hst(0, 10, [1, 5, 9, 5, 1], 2), "Example 3: A box plot": bxp(100, 50, [150, 200, 220, 300, 450]) },
  twt: { "Example 1: Joint": tway(["Skis", "Does not"], ["Teen", "Adult"], [140, 560, 260, 1040]) },
});
