// Grade 6 Topic 8: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";

export const INTRO8 = intros({
  sq: `
# Do the answers vary?
A statistical question is a question that you answer by collecting data, and you expect that the data vary. To vary means: the answers are not all the same.
#example Example 1: Many trees or one tree
"How tall are the trees in this forest?" You measure many trees, and you get many different heights. This is a statistical question. "How tall is the tree next to my window?" has just one answer. It is not statistical.
#example Example 2: Make it statistical
"How many books did I read this summer?" is a question about one person. Change it: "How many books did the students in my class read this summer?" Now you ask many, and the answers vary.
#example Example 3: From the answers to the question
Somebody wrote down 2, 0, 1, 4, 1, 2. Which question fits? "How many brothers do the students have?" gives such small, different numbers. "How old are the teachers?" gives much greater numbers.
#example Example 4: A trap
"How many students are there in our school?" The answer is a great number, but it is only one number. You look it up once. So it is not statistical.
#example Example 5: A whole list of questions
Mia has three questions. A: How long do cats sleep in a day? B: How many legs does a cat have? C: How heavy are the cats in our street?
1. A: every cat is different, so the answers vary.
2. B: one fact is enough.
3. C: you must weigh many cats, and the answers vary.
So two of them are statistical: **A and C**.
#watch Watch out
The word "many" in a question does not make it statistical. Ask yourself: do I need many answers, or only one?
#check Check yourself
Think of five answers to the question. Could they be different? Then it is a statistical question.
#sum Remember
- Statistical: you collect data, and they vary.
- Not statistical: one fact is the answer.
- A question about one person becomes statistical if you ask about a whole group.`,
  dp: `
# Every dot counts
In a dot plot, each dot stands for one thing that was counted: one bag, one nest, one match. The number under the dot is its value.
- To find how many things there are, count the dots.
- To find how much one thing has, read the number under it.
#example Example 1: Read the picture
The picture shows apples in bags. There are 2 + 4 + 3 + 1 = 10 dots, so there are 10 bags. Above 13 there are 4 dots: 4 bags have 13 apples each.
#example Example 2: Words that matter
- "More than 13" begins at 14: 3 + 1 = 4 bags.
- "At least 13" takes 13, too: 4 + 3 + 1 = 8 bags.
- "Fewer than 13" ends at 12: 2 bags.
- "At most 13" takes 13, too: 2 + 4 = 6 bags.
#example Example 3: A percent
8 of the 10 bags have at least 13 apples. 8 ÷ 10 = 0.8, and that is 80%.
#example Example 4: A ratio
2 bags are under 13, and 4 are over 13. The ratio is 2:4, and that is the same as 1:2.
#example Example 5: How many apples?
How many apples are there in all the bags with more than 13 apples?
1. 3 bags have 14 apples: 3 × 14 = 42.
2. 1 bag has 15 apples.
3. Together: 42 + 15 = **57** apples.
#watch Watch out
"How many bags" asks for dots. "How many apples" asks for the numbers under the dots. If 4 dots stand above 13, that is 4 bags, but 4 × 13 = 52 apples.
#check Check yourself
Point at every dot once and count. Does your total agree with the sum of the columns?
#sum Remember
- One dot is one thing that was counted.
- The line shows its value.
- "At least" and "at most" take the number itself, too.`,
  cd: `
# From a list to dots
To make a dot plot, go three steps.
1. Find the least and the greatest number.
2. Draw a number line that starts a little before and ends a little after them, with equal steps.
3. Put one dot above its number for each number in the list.
#example Example 1: Dot by dot
The list is 31, 33, 31, 32, 31, 34. The line goes from 31 to 34. Above 31 there are 3 dots, and above 32, 33 and 34 there is 1 dot each. The picture shows it.
#example Example 2: Which line?
The data go from 202 to 247. A line from 200 to 250 is good. A line from 0 to 250 wastes most of the space, and a line from 210 to 250 has no place for 202.
#example Example 3: Check it
Count the numbers in the list, and count the dots. Both must be 6 in Example 1. If one is missing, compare number by number.
#example Example 4: A plot from clues
A plot has 60 dots above 1, 2 and 3. Half of them stand above 1: that is 30. 10 stand above 2. The rest, 60 − 30 − 10 = **20**, stand above 3.
#example Example 5: The sum helps
10 numbers are 4, 5 or 6, and together they are 53. 2 of them are 4. How many are 5, and how many are 6?
1. The two fours are 8. The other 8 numbers are 53 − 8 = 45 together.
2. If all 8 were 5, they would be 8 × 5 = 40 together. But 5 are missing.
3. Each 6 gives 1 more than a 5. So there are **5** sixes and 3 fives.
#watch Watch out
A number without dots stays on the line. If you leave it out, the steps are not equal, and a gap disappears.
#check Check yourself
Cross out each number in the list when you draw its dot. At the end, nothing may be left.
#sum Remember
- One number in the list, one dot.
- Equal steps on the line.
- As many dots as numbers.`,
  mm: `
# Four numbers for a list
- The mean is the fair share: add all the numbers, and divide by how many there are.
- The median is the middle number when the data stand in order.
- The mode is the number that comes most often.
- The range is the greatest number minus the least.
#example Example 1: All four
The list is 2, 9, 4, 2, 3. The sum is 2 + 9 + 4 + 2 + 3 = 20, and 20 ÷ 5 = **4** is the mean. In order it is 2, 2, 3, 4, 9. So the median is **3**, the mode is **2**, and the range is 9 − 2 = **7**.
#example Example 2: Two numbers in the middle
The list is 3, 5, 6, 90. Two numbers stand in the middle. Take the number halfway between them: (5 + 6) ÷ 2 = **5.5**.
#example Example 3: From a table
The picture shows how many pencils 20 students have. Multiply first: 5 × 1 + 10 × 2 + 5 × 3 = 40. Then divide by the number of students: 40 ÷ 20 = **2**.
#example Example 4: Two groups
{10 ropes have a mean of 3 meters, and 30 other ropes have a mean of 5 meters. What is the mean of all ropes?
1. The first group: 10 × 3 = 30 meters in all.
2. The second group: 30 × 5 = 150 meters in all.
3. All 40 ropes: 180 ÷ 40 = **4.5** meters.|10 ropes have a mean of 2 yards, and 30 other ropes have a mean of 4 yards. What is the mean of all ropes?
1. The first group: 10 × 2 = 20 yards in all.
2. The second group: 30 × 4 = 120 yards in all.
3. All 40 ropes: 140 ÷ 40 = **3.5** yards.}
The mean is nearer to the larger group.
#watch Watch out
For the median, you must put the numbers in order first. The number in the middle of an unsorted list means nothing.
#check Check yourself
Mean and median always lie between the least and the greatest number. Do yours?
#sum Remember
- Mean: sum divided by count.
- Median: the middle in order.
- Mode: most often. Range: greatest minus least.`,
  ch: `
# What moves with the data?
One number in a list changes. Which measures change, too?
- The mean uses every number. So it nearly always changes.
- The median looks only at the middle.
- The range looks only at the two ends.
#example Example 1: Every number grows
A list has the mean 80. Every number gets 5 greater. Then the mean gets 5 greater, too: 80 + 5 = **85**. If every number is doubled, the mean is doubled: 2 × 80 = **160**.
#example Example 2: One number leaves
5 numbers have a mean of 100. The number 60 is taken out. The old sum is 5 × 100 = 500. The new sum is 500 − 60 = 440. Now there are 4 numbers: 440 ÷ 4 = **110**.
#example Example 3: One number comes
3 numbers have a mean of 70, and 90 is added. 3 × 70 + 90 = 300, and 300 ÷ 4 = **75**.
#example Example 4: The median stays
In 5, 6, 7, 8, 9, the 9 becomes 99. The middle number is still 7. But the sum grows by 90, so the mean grows by 90 ÷ 5 = **18**.
#example Example 5: A wrong number
The mean of 10 numbers is 62. Then somebody sees a mistake: one number is 91, not 19. What is the right mean?
1. The right number is 91 − 19 = 72 greater.
2. So the sum is 72 greater.
3. 10 numbers share it: 72 ÷ 10 = 7.2.
4. The right mean is 62 + 7.2 = **69.2**.
#watch Watch out
When a number is added or taken out, the count changes, too. Divide by the new count.
#check Check yourself
Is the new number greater than the old mean? Then the mean must go up. Is it less? Then the mean must go down.
#sum Remember
- Mean: work with the sum.
- Median: put the new list in order.
- Range: look at the two ends.`,
  mn: `
# Work backward
You know a measure, and a number of the list is missing. Start with the measure and go back.
- Mean × count = sum of all numbers.
- Least number + range = greatest number.
- With two middle numbers: their sum is 2 × median.
#example Example 1: The mean is known
The list is 50, 70, 90, ? and the mean is 65. The sum must be 4 × 65 = 260. The known numbers are 50 + 70 + 90 = 210. Missing: 260 − 210 = **50**.
#example Example 2: The range is known
The least number is 12, and the range is 80. The greatest number is 12 + 80 = **92**.
#example Example 3: The median is known
In order: 1, 5, ?, 90, and the median is 9. The two middle numbers are 2 × 9 = 18 together. Missing: 18 − 5 = **13**.
#example Example 4: One more rope
{4 ropes have a mean of 10 meters. With one more rope, the mean is 12 meters. Before: 4 × 10 = 40. After: 5 × 12 = 60. The new rope has 60 − 40 = **20** meters|4 ropes have a mean of 10 yards. With one more rope, the mean is 13 yards. Before: 4 × 10 = 40. After: 5 × 13 = 65. The new rope has 65 − 40 = **25** yards}.
#example Example 5: Two equal new ones
{6 parcels have a mean of 5 kilograms. Two more parcels have the same weight. Now the mean is 7 kilograms.
1. Before: 6 × 5 = 30 kilograms.
2. After: 8 × 7 = 56 kilograms.
3. Both new parcels: 56 − 30 = 26, so each one weighs 26 ÷ 2 = **13** kilograms.|6 parcels have a mean of 10 pounds. Two more parcels have the same weight. Now the mean is 15 pounds.
1. Before: 6 × 10 = 60 pounds.
2. After: 8 × 15 = 120 pounds.
3. Both new parcels: 120 − 60 = 60, so each one weighs 60 ÷ 2 = **30** pounds.}
#watch Watch out
The new number is not the new mean. One number must lift the mean of all the others, so it is much greater.
#check Check yourself
Put your number into the list and find the measure again. Is it right?
#sum Remember
- Go from the mean to the sum.
- Compare the sum before and after.
- Check with the full list.`,
  cq: `
# Cut the data into quarters
Quartiles cut ordered data into four parts with the same count of numbers.
1. Put the data in order and find the median.
2. The first quartile is the middle of the lower half.
3. The third quartile is the middle of the upper half.
#example Example 1: An odd count
In order: 1, 2, 5, 70, 80, 90, 95. The median is **70**. It belongs to neither half. The lower half is 1, 2, 5, and its middle is **2**. The upper half is 80, 90, 95, and its middle is **90**.
#example Example 2: An even count
In order: 1, 3, 5, 9, 61, 65, 67, 71. The halves have 4 numbers each. First quartile: (3 + 5) ÷ 2 = **4**. Third quartile: (65 + 67) ÷ 2 = **66**.
#example Example 3: From a dot plot
Write one number for each dot, from left to right. Then the list is already in order, and you can find the quartiles as before.
#example Example 4: A missing number
In order: 1, 5, ?, 62, 70, 74, 80, 85. The first quartile is 8. It lies halfway between 5 and the missing number. 2 × 8 = 16, and 16 − 5 = **11**.
#example Example 5: Two numbers are missing
In order: 2, 6, ?, 70, 75, 81, ?, 99. The first quartile is 7, and the third quartile is 83. How far apart are the two missing numbers?
1. First one: 2 × 7 = 14, and 14 − 6 = 8.
2. Second one: 2 × 83 = 166, and 166 − 81 = 85.
3. The difference: 85 − 8 = **77**.
#watch Watch out
The first quartile is not one quarter of the greatest number. It is a place in the ordered list.
#check Check yourself
Count the numbers below the first quartile and above the third quartile. Both counts must be the same.
#sum Remember
- Order first.
- With an odd count, leave the median out of both halves.
- Quartiles are the middles of the two halves.`,
  bp: `
# Five numbers in a picture
A box plot shows five numbers: the least number, the first quartile, the median, the third quartile, and the greatest number.
- The box goes from the first to the third quartile.
- The red line in it is the median.
- The thin lines go to the least and the greatest number.
#example Example 1: Read the five numbers
In the picture, the least number is 62, the first quartile 66, the median 70, the third quartile 78, and the greatest number 82.
#example Example 2: Four quarters
Each of the four parts has about one quarter of the data, 25%. So about half of the data lie in the box. About 75% are greater than the first quartile.
#example Example 3: Long and short parts
A long part does not have more data than a short one. In a long part, the numbers only lie farther apart.
#example Example 4: How many?
{A box plot is about 200 ropes. About how many are longer than the third quartile? That is one part: 200 ÷ 4 = **50** ropes|A box plot is about 400 ropes. About how many are longer than the third quartile? That is one part: 400 ÷ 4 = **100** ropes}.
#example Example 5: From one part to another
{About 70 fish are longer than the third quartile. About how many are shorter?
1. Longer than the third quartile is one part: 70 fish.
2. Shorter than the third quartile are three parts.
3. 3 × 70 = **210** fish.|About 90 fish are longer than the third quartile. About how many are shorter?
1. Longer than the third quartile is one part: 90 fish.
2. Shorter than the third quartile are three parts.
3. 3 × 90 = **270** fish.}
#watch Watch out
A box plot does not show the mean, and it does not show how many things were measured.
#check Check yourself
To compare two box plots, look at the red lines first, and then at the lengths of the boxes.
#sum Remember
- Five numbers, four parts.
- Every part has about 25% of the data.
- Range: from end to end.`,
  ft: `
# Groups and their frequencies
A frequency table can put numbers into groups of the same size. The frequency tells how many numbers are in a group.
#example Example 1: Read the table
The picture is about tickets that students sold. 2 students sold 0 to 9 tickets, 5 sold 10 to 19, and 3 sold 20 to 29. In all there are 2 + 5 + 3 = 10 students.
#example Example 2: At least
10 or more tickets: take the second and the third group. 5 + 3 = 8 students. That is 8 of 10, or 80%.
#example Example 3: Where is the median?
For 10 numbers, the median lies between numbers 5 and 6. The first group has 2 numbers, and with the second group there are 7. So the median is in the group 10–19.
#example Example 4: What you cannot know
You do not see single numbers. How many students sold exactly 15 tickets? The table does not tell. And the range? The least number can be 0 to 9, the greatest 20 to 29. So the range is at most 29 − 0 = **29** and at least 20 − 9 = **11**.
#example Example 5: The greatest mean
How great can the mean be at most? Then every student has the greatest number of the group.
1. 2 × 9 = 18, 5 × 19 = 95, and 3 × 29 = 87.
2. Together: 18 + 95 + 87 = 200.
3. 200 ÷ 10 = **20** tickets.
For the least mean, take the least number of each group.
#watch Watch out
The frequency is not the number of tickets. It is the number of students.
#check Check yourself
Add all frequencies once. Is it the number of all things that were counted?
#sum Remember
- Add frequencies to find how many.
- A group hides its single numbers.
- "At most" and "at least" help when you do not know them.`,
  cf: `
# Make your own table
First choose groups of the same size, so that every number has a place. The groups may not overlap: after 200–299 comes 300–399, not 299–399.
#example Example 1: Count into groups
The data are 205, 312, 240, 399, 300, 288. To 200–299 belong 205, 240 and 288: the frequency is 3. To 300–399 belong 312, 399 and 300: the frequency is 3, too.
#example Example 2: The next groups
The groups are 0–49, 50–99 and so on. Each one has 50 numbers. The sixth group starts with 5 × 50 = **250** and ends with **299**.
#example Example 3: How many groups?
The data go from 130 to 420, and the first group is 100–199. Then come 200–299, 300–399 and 400–499. That makes **4** groups.
#example Example 4: Percents
In a table with 50 numbers, one group has 11. 11 ÷ 50 = 0.22, and that is **22%**.
#example Example 5: From a percent to a number
A table has three groups. 20% of the numbers belong to the first one, 70% to the second one, and 5 numbers to the last one. How many numbers belong to the second group?
1. The last group has 100% − 20% − 70% = 10%.
2. 10% are 5 numbers, so all are 10 × 5 = 50.
3. The second group: 70% of 50 is 0.7 × 50 = **35**.
#watch Watch out
Numbers at the edge cause most mistakes. 300 belongs to 300–399, and 299 belongs to 200–299.
#check Check yourself
Add the frequencies. You must get the count of the numbers in the list. The percents must give 100%.
#sum Remember
- Equal groups without gaps and without overlaps.
- Every number belongs to exactly one group.
- Percent = frequency ÷ count of all.`,
  ih: `
# Bars without gaps
A histogram is a picture of a frequency table with groups. Each bar stands for a group, and its height is the frequency. The bars touch, because the groups follow each other on a number line.
#example Example 1: Read the bars
The picture is about points in games. The bars are 2, 6, 8 and 4 high. So there are 2 + 6 + 8 + 4 = 20 games. 20 points or more: 8 + 4 = 12 games.
#example Example 2: A percent
12 of the 20 games have 20 points or more. 12 ÷ 20 = 0.6, and that is 60%.
#example Example 3: The group with the median
For 20 numbers, the median lies between numbers 10 and 11. The first two bars have 2 + 6 = 8, and the first three have 16. So it is in the third bar.
#example Example 4: At least and at most
How many games have 15 points or more? Nobody knows, because 15 lies inside a bar. At least 8 + 4 = 12, and at most 6 + 8 + 4 = 18.
#example Example 5: One group is taken away
{A histogram shows 50 ropes. 10 of them are shorter than 10 meters, and 24 measure 30 meters or more. The ropes under 10 meters are thrown away. What percent of the other ropes measure 30 meters or more?
1. 50 − 10 = 40 ropes are left.
2. The 24 long ropes are still there.
3. 24 ÷ 40 = 0.6, and that is **60%**.|A histogram shows 30 ropes. 5 of them are shorter than 10 yards, and 21 measure 20 yards or more. The ropes under 10 yards are thrown away. What percent of the other ropes measure 20 yards or more?
1. 30 − 5 = 25 ropes are left.
2. The 21 long ropes are still there.
3. 21 ÷ 25 = 0.84, and that is **84%**.}
#watch Watch out
If things are taken away, the whole gets smaller. Divide by the new whole.
#check Check yourself
Read the scale on the left: how much is one step?
#sum Remember
- Height of the bar = frequency.
- Single numbers are hidden.
- Add bars, and then compare with the whole.`,
  cg: `
# Draw the bars
To make a histogram, start with groups of the same size and their frequencies.
1. Write the groups under the line.
2. Choose steps for the scale on the left, so that the highest bar fits.
3. Draw each bar as high as its frequency. The bars touch.
#example Example 1: From a list
The data are 105, 118, 121, 124, 109, 126, 135. Groups: 100–109 has 2, 110–119 has 1, 120–129 has 3, and 130–139 has 1. The picture shows the bars.
#example Example 2: Which steps?
The greatest frequency is 380, and there is room for 8 steps. Steps of 10 reach only 80. Steps of 50 reach 8 × 50 = 400, just enough. Steps of 100 reach 800, and then all bars are very low.
#example Example 3: A missing bar
80 numbers, and the other bars have 25, 30 and 15. 25 + 30 + 15 = 70, so the missing bar has a height of 80 − 70 = **10**.
#example Example 4: Wider groups
If you put two neighbors together, add their heights. Bars of 11, 14, 20 and 3 become 11 + 14 = **25** and 20 + 3 = **23**.
#example Example 5: Squares on paper
On grid paper, the highest bar is 10 squares high. It stands for 30 games. The other bars are 8 and 5 squares high. How many games are there in all?
1. One square stands for 30 ÷ 10 = 3 games.
2. All bars together are 10 + 8 + 5 = 23 squares.
3. 23 × 3 = **69** games.
#watch Watch out
A group without numbers has a bar with the height 0. Leave its place empty, but do not leave it out.
#check Check yourself
Add all heights. You must get the count of the numbers in your list.
#sum Remember
- Equal groups, bars that touch.
- Scale: the highest bar must fit.
- The sum of all bars is the count of the data.`,
  ma: `
# How far from the mean?
The mean absolute deviation tells how much data vary. It is the mean distance from the mean.
1. Find the mean.
2. Find the distance of each number from the mean.
3. Find the mean of these distances.
#example Example 1: Step by step
The list is 70, 80, 90, 100, 110. The mean is 450 ÷ 5 = 90. The distances are 20, 10, 0, 10 and 20. Together that is 60, and 60 ÷ 5 = **12**.
#example Example 2: One number
{The mean of some ropes is 50.5 meters. One rope has 62 meters. Its distance from the mean is 62 − 50.5 = **11.5** meters|The mean of some ropes is 60.5 yards. One rope has 75 yards. Its distance from the mean is 75 − 60.5 = **14.5** yards}.
#example Example 3: Compare two lists
49, 50, 51 and 20, 50, 80 have the same mean, 50. The distances in the first list are small: 1, 0, 1. In the second list they are 30, 0, 30. So the second list varies much more.
#example Example 4: From a dot plot
In the picture, the dots stand for 1, 2, 2, 7. The mean is 12 ÷ 4 = 3. The distances are 2, 1, 1 and 4, and 8 ÷ 4 = 2.
#example Example 5: One number is missing
{Four plants have a mean of 60 centimeters. Three of them measure 50, 55 and 65 centimeters.
1. All together: 4 × 60 = 240. The fourth plant: 240 − 50 − 55 − 65 = 70.
2. The distances from 60: 10, 5, 5 and 10.
3. The mean absolute deviation: 30 ÷ 4 = **7.5** centimeters.|Four plants have a mean of 20 inches. Three of them measure 14, 18 and 22 inches.
1. All together: 4 × 20 = 80. The fourth plant: 80 − 14 − 18 − 22 = 26.
2. The distances from 20: 6, 2, 2 and 6.
3. The mean absolute deviation: 16 ÷ 4 = **4** inches.}
#watch Watch out
A distance is never negative. And do not forget numbers that are equal to the mean: their distance is 0, but they count when you divide.
#check Check yourself
The distances of the numbers below the mean and of the numbers above it have the same sum.
#sum Remember
- Mean, distances, mean of the distances.
- Small: the data lie close together.
- Great: the data are spread out.`,
  iq: `
# The middle half
The interquartile range tells how far the middle half of the data spreads.
Interquartile range = third quartile − first quartile
#example Example 1: From a list
In order: 1, 2, 6, 50, 70, 88, 99. The lower half is 1, 2, 6, and its middle is 2. The upper half is 70, 88, 99, and its middle is 88. 88 − 2 = **86**.
#example Example 2: From a box plot
It is the length of the box. In the picture, the box goes from 64 to 76. The interquartile range is 76 − 64 = 12. The range goes from end to end: 84 − 60 = 24.
#example Example 3: Why not the range?
In 1, 20, 21, 22, 23, 24, 99, two numbers lie far away. The range is 98. But the interquartile range is 24 − 20 = **4**. It shows that most numbers lie close together.
#example Example 4: Parts of a box plot
The range is 90. The box is 35 long, and the left line is 15 long. Then the right line is 90 − 35 − 15 = **40** long.
#example Example 5: Find a missing number
In order: 10, 14, ?, 60, 70, 80, 90, 95. The interquartile range is 68. Which number is missing?
1. Third quartile: (80 + 90) ÷ 2 = 85.
2. First quartile: 85 − 68 = 17.
3. It lies halfway between 14 and the missing number: 2 × 17 = 34, and 34 − 14 = **20**.
#watch Watch out
Put the numbers in order first. And with an odd count, the median belongs to neither half.
#check Check yourself
The interquartile range is never greater than the range. If it is, look for a mistake.
#sum Remember
- Third quartile minus first quartile.
- In a box plot: the length of the box.
- Half of the data lie in this part.`,
  ic: `
# What do the measures tell?
Mean and median are measures of center. They tell what is typical. Range, interquartile range and mean absolute deviation are measures of variation. They tell how much the data vary.
#example Example 1: Two groups
{Fish in lake A have a mean of 90 centimeters and a mean absolute deviation of 2. Fish in lake B have a mean of 70 centimeters and a mean absolute deviation of 20|Fish in lake A have a mean of 90 inches and a mean absolute deviation of 2. Fish in lake B have a mean of 70 inches and a mean absolute deviation of 20}. The fish in A are typically longer. The lengths in B vary more.
#example Example 2: The mean gives the sum
{10 parcels have a mean of 1.5 kilograms. Together they weigh 10 × 1.5 = **15** kilograms|10 parcels have a mean of 2.5 pounds. Together they weigh 10 × 2.5 = **25** pounds}. From the median you cannot find the sum.
#example Example 3: Who plays evenly?
Two players have the same mean. One has a mean absolute deviation of 1, the other one of 15. The first player has nearly the same points in every game. The points of the other one go up and down.
#example Example 4: Box plots
In the picture, B has the greater median, so its numbers are typically greater. The box of A is longer, so A varies more.
#example Example 5: All measures together
{Five plants: the shortest has 20 centimeters, the range is 50, the median is 41, and the mean is 44 centimeters. How long are the other two plants together?
1. The longest: 20 + 50 = 70.
2. All five: 5 × 44 = 220.
3. The other two: 220 − 20 − 41 − 70 = **89** centimeters.|Five plants: the shortest has 10 inches, the range is 30, the median is 22, and the mean is 24 inches. How long are the other two plants together?
1. The longest: 10 + 30 = 40.
2. All five: 5 × 24 = 120.
3. The other two: 120 − 10 − 22 − 40 = **48** inches.}
#watch Watch out
A greater mean does not mean that the data vary more. Center and variation are two different things.
#check Check yourself
Say it in your own words: what is typical, and how much do the data vary?
#sum Remember
- Center: mean, median.
- Variation: range, interquartile range, mean absolute deviation.
- Mean × count = sum.`,
  cs: `
# Which measure fits?
Look at the data first.
- They lie evenly around their middle: use the mean and the mean absolute deviation.
- One number lies far away: use the median and the interquartile range.
- You want to know what comes most often: use the mode.
#example Example 1: No number is far away
The data are 70, 72, 73, 75, 76. They lie close together. The mean is 366 ÷ 5 = **73.2**, and that describes them well.
#example Example 2: One number is far away
In the picture, one dot stands far away on the right. It pulls the mean to it. The median stays in the middle of the others.
#example Example 3: The most popular lunch
A cafeteria has lunch 1, 2 and 3. It wants to know which one is chosen most often. A mean of 1.8 tells nothing here. The mode does.
#example Example 4: A question about half
"Were at least half of the runners slower than I?" The median answers it, because half of the data lie on each side.
#example Example 5: How far is the mean off?
Five people earn $16, $17, $20, $23 and $124 an hour. How much greater is the mean than the typical pay?
1. The $124 is far away, so the typical pay is the median: $20.
2. The mean: 16 + 17 + 20 + 23 + 124 = 200, and 200 ÷ 5 = 40. So it is $40.
3. 40 − 20 = **20**. The mean is $20 too great.
#watch Watch out
A mean can be a number that fits nobody. Nobody in Example 5 earns about $40.
#check Check yourself
Cover the number that is farthest away. Does the mean change a lot? Then use the median.
#sum Remember
- Even data: mean and mean absolute deviation.
- A number far away: median and interquartile range.
- Most often: mode.`,
  ou: `
# Far away from the rest
An outlier is a number that lies far away from the other numbers. It can be much greater or much less.
#example Example 1: See it
In the picture, most dots stand from 61 to 64. One dot stands above 70, and there is a wide gap before it. So 70 is the outlier.
#example Example 2: Not every end is an outlier
In 51, 53, 55, 58, 60, the 60 is the greatest number. But it is close to its neighbor. This list has no outlier.
#example Example 3: With and without it
{Four ropes measure 2, 3, 4 and 91 meters. The mean is 100 ÷ 4 = **25** meters, and no rope is about that long. Without the outlier it is 9 ÷ 3 = **3** meters|Four ropes measure 3, 4, 5 and 88 yards. The mean is 100 ÷ 4 = **25** yards, and no rope is about that long. Without the outlier it is 12 ÷ 3 = **4** yards}.
#example Example 4: A rule
Many people use this rule: a number is an outlier if it is farther from the box than 1.5 times the interquartile range. With the quartiles 100 and 120, the interquartile range is 20, and 1.5 × 20 = 30. Outliers are less than 100 − 30 = **70** or greater than 120 + 30 = **150**.
#example Example 5: From the list to the limit
{In order, seven fish measure 50, 52, 53, 55, 58, 60 and 61 centimeters.
1. The lower half is 50, 52, 53: first quartile 52. The upper half is 58, 60, 61: third quartile 60.
2. The interquartile range is 60 − 52 = 8, and 1.5 × 8 = 12.
3. Up to 60 + 12 = **72** centimeters, a fish is not an outlier.|In order, seven fish measure 20, 22, 23, 24, 25, 26 and 29 inches.
1. The lower half is 20, 22, 23: first quartile 22. The upper half is 25, 26, 29: third quartile 26.
2. The interquartile range is 26 − 22 = 4, and 1.5 × 4 = 6.
3. Up to 26 + 6 = **32** inches, a fish is not an outlier.}
#watch Watch out
An outlier is not always a mistake. First ask why it is so different, and only then take it out.
#check Check yourself
Put the numbers in order. Between which neighbors is the widest gap?
#sum Remember
- Far away from all the others.
- It pulls the mean, but hardly the median.
- Rule: 1.5 times the interquartile range from the box.`,
  dd: `
# Center, spread, and shape
A distribution tells how data are spread. Look at the shape first.
- Symmetric: the left side looks like the right side.
- Skewed right: a long tail goes to the right.
- Skewed left: a long tail goes to the left.
#example Example 1: Name the shape
In the picture, most dots stand on the left, and only a few go far to the right. The long tail decides the name: skewed right.
#example Example 2: Peak, gap, cluster
The peak is the highest column. A gap is a part without dots. A cluster is a group of dots that stand close together, with gaps around it.
#example Example 3: Mean and median
In a symmetric distribution, mean and median are equal. A long tail on the right pulls the mean up, above the median. A long tail on the left pulls it down.
#example Example 4: Describe it
Name the center, the spread and the shape: "The median is 60, the range is 15, and the distribution is symmetric."
#example Example 5: Half of it is enough
A dot plot is symmetric, and the middle is at 90. There are 10 dots above 90, 6 above 89, 3 above 88, and 1 above 87. What percent of the dots stand above 92 or 93?
1. The right side looks like the left side: 6 above 91, 3 above 92, 1 above 93.
2. All dots: 10 + 2 × 6 + 2 × 3 + 2 × 1 = 30.
3. 3 + 1 = 4 dots stand above 92 or 93. 4 ÷ 30 is about 0.13, and that is about **13%**.
#watch Watch out
"Skewed right" does not mean that most dots stand on the right. It means that the long tail goes there.
#check Check yourself
Fold the picture in the middle in your head. Do both sides fit on each other? Then it is symmetric.
#sum Remember
- Center, spread, shape.
- The tail gives the name.
- The mean follows the tail.`,
}, {
  dp: { "Example 1: Read the picture": { kind: "dplot", from: 12, xs: [2, 4, 3, 1], t: "Apples in a bag" } },
  cd: { "Example 1: Dot by dot": { kind: "dplot", from: 31, xs: [3, 1, 1, 1] } },
  mm: { "Example 3: From a table": { kind: "freq", head: ["Pencils", "Students"], rows: [["1", 5], ["2", 10], ["3", 5]] } },
  bp: { "Example 1: Read the five numbers": { kind: "bplot", from: 60, st: 2, boxes: [[62, 66, 70, 78, 82]] } },
  ft: { "Example 1: Read the table": { kind: "freq", head: ["Tickets", "Students"], rows: [["0–9", 2], ["10–19", 5], ["20–29", 3]] } },
  ih: { "Example 1: Read the bars": { kind: "hist", from: 0, w: 10, vals: [2, 6, 8, 4], by: 2, t: "Points in a game" } },
  cg: { "Example 1: From a list": { kind: "hist", from: 100, w: 10, vals: [2, 1, 3, 1], by: 1 } },
  ma: { "Example 4: From a dot plot": { kind: "dplot", from: 1, xs: [1, 2, 0, 0, 0, 0, 1] } },
  iq: { "Example 2: From a box plot": { kind: "bplot", from: 60, st: 2, boxes: [[60, 64, 70, 76, 84]] } },
  ic: { "Example 4: Box plots": { kind: "bplot", from: 60, st: 2, boxes: [[60, 64, 68, 76, 80], [70, 74, 76, 78, 82]], names: ["A", "B"] } },
  cs: { "Example 2: One number is far away": { kind: "dplot", from: 1, xs: [2, 3, 2, 1, 0, 0, 0, 0, 0, 1] } },
  ou: { "Example 1: See it": { kind: "dplot", from: 61, xs: [2, 3, 3, 1, 0, 0, 0, 0, 0, 1] } },
  dd: { "Example 1: Name the shape": { kind: "dplot", from: 50, xs: [5, 4, 2, 1, 1, 1] } },
});
