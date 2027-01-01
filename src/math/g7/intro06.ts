// Grade 7 Topic 6: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";

const bp = (from: number, st: number, ...boxes: number[][]): CountPic => ({ kind: "bplot", from, st, boxes, ...(boxes.length > 1 ? { names: ["A", "B"] } : {}) }) as CountPic;
const two = (from: number, xs: number[], b: number[]): CountPic => ({ kind: "dplot", from, xs, two: b }) as CountPic;

export const INTRO6 = intros({
  pp: `
# All, or only a part
- The **population** is the whole group that you want to know about. It can be people, but also books, trees or bulbs.
- A **sample** is the part of it that you really ask, count or test.
#example Example 1: Name them
A reporter asks 450 of the 90,000 people of a city how they get to work. The population is all 90,000 people of the city. The sample is the 450 people who are asked.
#example Example 2: Why only a part?
- To ask 90,000 people takes too long.
- To test how long a bulb burns, you must burn it until it goes out. Then nobody can use it. So only a few bulbs are tested.
- The 4 people at your table? You can ask them all. No sample is needed.
#example Example 3: What percent is it?
450 ÷ 90,000 = 0.005. The sample is **0.5%** of the population.
#example Example 4: Back to the population
600 people are 3% of a town. 1% is 200 people, so the town has 100 × 200 = **20,000** people.
#example Example 5: What is sure?
In a sample of 300 of 6,000 people, 90 have a bike. It is sure that **at least** 90 of all have one. It is not sure how many it really are: 20 times as many, 1,800, is only a good estimate.
#example Example 6: The same percent somewhere else
In a city with 15,000 people, 300 are asked. In another city with 24,000 people, the sample must be the same percent. How many people must be asked there?
1. 300 ÷ 15,000 = 0.02, so the sample is 2% of the population.
2. 2% of 24,000 is 0.02 × 24,000 = **480** people.
You can also see it so: one of 50 people is asked. 24,000 ÷ 50 = 480.
#watch Watch out
The people who are not asked also belong to the population.
#check Check yourself
A sample is never greater than its population. So its percent is less than 100%.
#sum Remember
- Population: all. Sample: the part that is studied.
- Percent: sample ÷ population.
- What you see in a sample is an estimate for the population.`,
  rb: `
# A small picture of all
A sample is **representative** if it looks like the population, only smaller: each group has the same part in it.
The best way to get one is **chance**. In a random sample, everyone has the same chance to be picked, by a computer or from a box with all names.
#example Example 1: Random or not?
How many hours do the students of a school sleep?
- Pick 110 of all the students by chance: a random sample.
- Ask 110 students who come late in the morning: **biased**. They may have slept longer than the others.
#example Example 2: Where is the mistake?
A radio station says: "Call us and tell us if you like our music." Only people who listen to this station will call. All the others are left out.
#example Example 3: A larger sample does not help
If 5,000 people call the radio station, and not 500, it is still biased. What counts is **who** is asked.
#example Example 4: The same part
900 of 1,500 people are adults. 900 ÷ 1,500 = 0.6, and that is 60%. A representative sample of 250 people has 0.6 × 250 = **150** adults.
#example Example 5: To which side?
You want to know how tall the people of a town are on average, and you ask a basketball club. The estimate will probably be too **high**.
#example Example 6: Three groups
A club has 30% adults, 25% teenagers, and the others are children. In a representative sample, there are 60 adults. How many children are in this sample?
1. 60 adults are 30% of the sample. So 10% are 20 people, and the sample has 200 people.
2. Children: 100% − 30% − 25% = 45%.
3. 45% of 200 is 0.45 × 200 = **90** children.
#watch Watch out
"Random" does not mean "anyone I see". If you ask people at one place, all the others have no chance.
#check Check yourself
Ask for each plan: who has no chance to get into this sample? If it is nobody, the sample is random.
#sum Remember
- Random: everyone has the same chance.
- Biased: some have a better chance than others.
- Representative: each group has the same percent in the sample as in the population.`,
  es: `
# From the sample to all
A random sample is like the population, only smaller. So the parts are about the same. This gives an **estimate** for the population.
#example Example 1: How many times larger?
18 of 200 people in a sample have a boat. The state has 500,000 people.
1. 500,000 ÷ 200 = 2,500. The population is 2,500 times the sample.
2. 2,500 × 18 = **45,000** people.
#example Example 2: With a percent
In a sample, 35% of the people have a dog. The city has 20,000 people. 0.35 × 20,000 = 7,000 people. And how many do **not** have one? That is 65%: 0.65 × 20,000 = 13,000.
#example Example 3: With a mean
In 4 boxes, there are 12, 15, 10 and 11 bad apples. That is 48 ÷ 4 = 12 for a box. In 300 boxes, there are about 300 × 12 = **3,600**.
#example Example 4: From a table
In a sample of 90 people, 42 like summer best and 15 like winter best. There are 4,500 people in all, 50 times as many. About how many more like summer? 42 − 15 = 27, and 50 × 27 = 1,350.
#example Example 5: How many must be ordered?
In a sample of 100 bulbs, 4 do not work. So about 96% are good. A hotel needs 4,800 good bulbs: 4,800 ÷ 0.96 = **5,000** bulbs.
#example Example 6: What will all of them spend?
In a random sample of 90 visitors, 36 buy a map. One map costs $3. About how much money do all 4,500 visitors spend on maps?
1. 4,500 ÷ 90 = 50. All visitors are 50 times the sample.
2. 50 × 36 = 1,800 visitors buy a map.
3. 1,800 × $3 = **$5,400**.
#watch Watch out
Do not add the difference. From 200 to 500,000 people, you multiply by 2,500. You do not add 499,800.
#check Check yourself
Compare the parts: 18 of 200 is 9%, and 45,000 of 500,000 is 9%, too.
#sum Remember
- Population ÷ sample tells how many times as large it is.
- Multiply the number in the sample by it.
- Or take the same percent of all.
- The result is about right, but never sure.`,
  cg: `
# Find the numbers first
A chart shows the data. Read the numbers in it, and then work with them.
- Bars: read the height at the scale.
- Dot plot: every dot is one number.
- Frequency table: the second row tells **how often** each number comes.
#example Example 1: The mean of the bars
The four bars show 100, 120, 150 and 190 visitors. The sum is 560. 560 ÷ 4 = **140** visitors on average.
#example Example 2: Median and range
In order, the two middle bars are 120 and 150. The median is halfway between them: 135. The range is 190 − 100 = 90.
#example Example 3: A frequency table
0 pets in 5 families, 1 pet in 10 families, 2 pets in 10 families. The number of pets is 5 × 0 + 10 × 1 + 10 × 2 = 30. There are 25 families, so the mean is 30 ÷ 25 = 1.2 pets.
#example Example 4: Mode
In this table, two numbers come 10 times. If one number comes most often, it is the mode. In a dot plot, it has the highest column.
#example Example 5: A missing bar
The mean of 4 bars is 130. Three of them are 100, 140 and 150. All four together: 4 × 130 = 520. The three: 390. So the missing bar is **130**.
#example Example 6: One more day
The bars of Example 1 show four days. With a fifth day, the mean is 10 higher than before. How many visitors come on the fifth day?
1. The mean of four days is 140. So the new mean is 150.
2. Five days together: 5 × 150 = 750.
3. The four days have 560. So the fifth day has 750 − 560 = **190** visitors.
#watch Watch out
In a frequency table, divide by the number of all things, not by the number of rows.
#check Check yourself
The mean lies between the least and the greatest number. If your mean is outside, look for a mistake.
#sum Remember
- Mean: the sum divided by how many there are.
- Median: the middle one in order.
- Mode: the one that comes most often.
- Range: the greatest minus the least.`,
  bx: `
# Four parts of a sample
A box plot shows five numbers: the least number, the first quartile, the median, the third quartile, and the greatest number. They cut the sample into **four parts**. Each part has about one quarter of the data, 25%.
#example Example 1: Read the plot
In the picture, the least number is 204, the first quartile 210, the median 216, the third quartile 226, and the greatest number 236. The box goes from 210 to 226.
#example Example 2: The box
The box is the middle half. Its length is the **interquartile range**: 226 − 210 = **16**. The range goes from end to end: 236 − 204 = 32.
#example Example 3: From the sample to all
If the sample is random, the same is true for the population. {Of 8,000 ropes, about how many measure over 226 meters? That is one part of four: 8,000 ÷ 4 = **2,000** ropes.|Of 10,000 ropes, about how many measure over 226 yards? That is one part of four: 10,000 ÷ 4 = **2,500** ropes.}
#example Example 4: What you cannot read
A box plot does not show how many numbers there are, and it does not show the mean.
#example Example 5: One number changes
The greatest number was wrong. It is 240, not 236. The box and the median stay as they are. Only the range changes: 240 − 204 = 36.
#example Example 6: From the box to the population
{There are 45 ropes of the sample in the box. The population is 100 times as large as the sample. About how many of all the ropes measure under 210 meters?
1. The box is half of the sample. So the sample has 2 × 45 = 90 ropes.
2. The population has 100 × 90 = 9,000 ropes.
3. Under 210 meters is one part of four: 9,000 ÷ 4 = **2,250** ropes.|There are 55 ropes of the sample in the box. The population is 100 times as large as the sample. About how many of all the ropes measure under 210 yards?
1. The box is half of the sample. So the sample has 2 × 55 = 110 ropes.
2. The population has 100 × 110 = 11,000 ropes.
3. Under 210 yards is one part of four: 11,000 ÷ 4 = **2,750** ropes.}
#watch Watch out
A long part does not have more data. Its numbers only lie farther apart.
#check Check yourself
Left and right of the median, there is always the same number of data: one half each.
#sum Remember
- Each of the four parts has about 25%.
- The box has about 50%.
- Interquartile range: the third quartile minus the first quartile.
- A random sample tells about the population.`,
  mi: `
# Two samples are not the same
Chance picks others each time. So two random samples of the same population almost never give the same result. Take **several** samples, and use them all.
#example Example 1: The mean of the results
Three random samples of 4,000 people each have 2,100, 2,300 and 2,500 yes answers. The mean is 6,900 ÷ 3 = **2,300**. So about 2,300 of 4,000 say yes, and that is 57.5%.
#example Example 2: How far apart?
Two samples of 100 of the 7,000 people of a town: 31 and 35 of them have a boat. The population is 70 times the sample. 70 × 31 = 2,170, and 70 × 35 = 2,450. The two estimates are 2,450 − 2,170 = **280** apart.
#example Example 3: Can you trust them?
- Results 51%, 52%, 50%, 51%: close together. You can trust them.
- Results 31%, 65%, 48%, 20%: far apart. Take larger samples.
#example Example 4: Samples of different sizes
30 of 100 people in one sample have a cat, and 150 of 300 in a second one. Put them together: 180 of 400 people, and that is 45%. Do not take the mean of 30% and 50%: the second sample is larger, so it counts more.
#example Example 5: Random comes first
Ten samples of 500 people who send in a letter are all biased in the same way. One random sample is better than all of them.
#example Example 6: A missing result
Three random samples of 100 of the 6,000 people of a town are taken. In the first two, 23 and 31 people have a garden. All three samples together give the estimate 1,600 people. How many people in the third sample have a garden?
1. The three samples have 300 people. 6,000 ÷ 300 = 20, so the population is 20 times as large.
2. 1,600 ÷ 20 = 80 people in the three samples have a garden.
3. 80 − 23 − 31 = **26** people in the third one.
#watch Watch out
For the best estimate, never pick the sample you like best. Use them all.
#check Check yourself
The best estimate lies between the least and the greatest single estimate.
#sum Remember
- Samples of the same size: take the mean of the results.
- Samples of different sizes: put them together into one.
- Large random samples vary less than small ones.`,
  ps: `
# Count what you cannot count
How many fish live in a lake? Nobody can count them all. But there is a trick.
1. Catch some, mark them, and let them go.
2. Wait until they have mixed with the others.
3. Catch some again, and count the marks.
The part with a mark is about the same in the second catch and in the whole lake.
#example Example 1: How many fish?
150 fish are marked. Later, 5 of 200 have a mark. That is one of 40. So there are about 40 × 150 = **6,000** fish.
#example Example 2: As a proportion
all ÷ marked is the same in the lake and in the catch: x/150 = 200/5. 200 ÷ 5 = 40, so x = 150 × 40 = 6,000.
#example Example 3: Beans in a jar
Mix 200 red beans into a jar of white beans. A cup of 150 beans then has 10 red ones, one of 15. So the jar has about 15 × 200 = 3,000 beans. 200 of them are red, so 2,800 are white.
#example Example 4: Several catches
120 turtles have a mark. In three catches of 100 turtles each, 4, 7 and 9 have a mark. Put them together: 20 of 300, one of 15. So there are about 15 × 120 = **1,800** turtles.
#example Example 5: When does it go wrong?
If some marks fall off, you find too few marks. Then it looks as if there were more animals, and the estimate is too high.
#example Example 6: Marked in two weeks
A ranger marks 110 fish in the first week and 90 more in the second week. Later, 5 of 150 fish have a mark. About how many fish in the lake have **no** mark?
1. In all, 110 + 90 = 200 fish are marked.
2. 150 ÷ 5 = 30, so one of 30 fish has a mark. There are about 30 × 200 = 6,000 fish.
3. Without a mark: 6,000 − 200 = **5,800** fish.
#watch Watch out
Do not add the two catches. 150 + 200 fish are only the ones that were caught, not all in the lake.
#check Check yourself
Put your number in: 150 of 6,000 is 2.5%, and 5 of 200 is 2.5%, too.
#sum Remember
- all in the lake ÷ marked = all in the catch ÷ marked in the catch
- Put several catches together.
- It works only if the marks stay on, and if all have the same chance to be caught.`,
  cb: `
# Two samples side by side
Two box plots over the same number line help you to compare two populations.
1. The **center**: which median is greater?
2. The **spread**: which box is longer?
#example Example 1: Medians and boxes
A has the median 216, and B has the median 232. So the numbers of B are usually greater. The box of A goes from 210 to 220, and the box of B from 224 to 240. The interquartile ranges are 10 and **16**. So A varies less.
#example Example 2: Usually, not always
{The plots overlap a little: some fish of A measure more than some fish of B. So say: "Fish of B **usually** measure more." Do not say "all".|The plots overlap a little: some ropes of A measure more than some ropes of B. So say: "Ropes of B **usually** measure more." Do not say "all".}
#example Example 3: Percents
The third quartile of A is 220, and B starts at 218. About 75% of A is less than 220. And all of B is greater than the median of A.
#example Example 4: How clear is the difference?
Divide the difference of the medians by the interquartile range. Medians 260 and 440, and both boxes are 120 long: 440 − 260 = 180, and 180 ÷ 120 = 1.5. The medians are 1.5 interquartile ranges apart. If it is 2 or more, the two groups are clearly different.
#example Example 5: The same center
Medians 300 and 300, interquartile ranges 15 and 60: usually, both groups have about the same numbers. But in the second one, they vary much more.
#example Example 6: A third group
A group C has a median that is 2.5 interquartile ranges of A greater than the median of A. In the picture, how much greater is the median of C than the median of B?
1. The interquartile range of A is 10. 2.5 × 10 = 25.
2. The median of C is 216 + 25 = 241.
3. The median of B is 232. 241 − 232 = **9**.
#watch Watch out
The longer box does not mean greater numbers. It means that the numbers vary more.
#check Check yourself
Look at the red lines for the center, and at the lengths of the boxes for the spread. These are two different questions.
#sum Remember
- Center: compare the medians.
- Spread: compare the interquartile ranges.
- Difference of the medians ÷ interquartile range tells how clear the difference is.`,
  cd: `
# Two dot plots over the same numbers
Each dot is one number. Compare where the dots stand, and how far they spread.
#example Example 1: Center and spread
{Two kinds of corn plants are measured in centimeters.|Two kinds of sunflowers are measured in inches.} A has the numbers 101, 102, 102, 103 and 107. B has the numbers 105, 107, 108, 110 and 110. The medians are 102 and 108. So the numbers of B are usually greater. The ranges are 107 − 101 = 6 and 110 − 105 = 5.
#example Example 2: The means
A: the sum is 515, and 515 ÷ 5 = 103. B: the sum is 540, and 540 ÷ 5 = 108. The means are **5** apart.
#example Example 3: The overlap
How many dots of B are greater than all dots of A? The greatest number of A is 107. In B, 108, 110 and 110 are greater: 3 dots. 107 itself is in both.
#example Example 4: The mean absolute deviation
**MAD** is the mean distance of the numbers from their mean. For A, the mean is 103. The distances are 2, 1, 1, 0 and 4. Their sum is 8, and 8 ÷ 5 = 1.6.
#example Example 5: How many MADs apart?
The means are 130 and 154, and both MADs are 15. 154 − 130 = 24, and 24 ÷ 15 = 1.6. The means are 1.6 MADs apart. The more MADs, the clearer the difference.
#example Example 6: Everything from the picture
In the picture, how many MADs of B are the means of A and B apart?
1. The means are 103 and 108, so they are 5 apart.
2. The distances in B from 108 are 3, 1, 0, 2 and 2. Their sum is 8.
3. The MAD of B is 8 ÷ 5 = 1.6.
4. 5 ÷ 1.6 = **3.125**. The means are a little more than 3 MADs apart.
#watch Watch out
Two samples can have the same mean and a very different spread. Look at both.
#check Check yourself
Count the dots first. Two dots over one number count twice in the sum.
#sum Remember
- Farther to the right: usually greater numbers.
- Wider: the numbers vary more.
- MAD: the mean distance from the mean.
- Difference of the means ÷ MAD tells how clear the difference is.`,
}, {
  cg: { "Example 1: The mean of the bars": { kind: "bars", labels: ["Mon", "Tue", "Wed", "Thu"], vals: [100, 120, 150, 190], max: 200, by: 50 } as CountPic, "Example 3: A frequency table": { kind: "freq", head: ["Pets", "Families"], rows: [["0", 5], ["1", 10], ["2", 10]] } as CountPic },
  bx: { "Example 1: Read the plot": bp(200, 2, [204, 210, 216, 226, 236]) },
  cb: { "Example 1: Medians and boxes": bp(204, 2, [206, 210, 216, 220, 228], [218, 224, 232, 240, 244]) },
  cd: { "Example 1: Center and spread": two(101, [1, 2, 1, 0, 0, 0, 1, 0, 0, 0], [0, 0, 0, 0, 1, 0, 1, 1, 0, 2]) },
});
