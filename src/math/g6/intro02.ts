// Grade 6 Topic 2: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";

export const INTRO2 = intros({
  gi: `
# Numbers on both sides of 0
The integers are 0, the counting numbers 1, 2, 3 … and their opposites −1, −2, −3 … On a number line the positive integers are to the right of 0 and the negative ones to the left. On a vertical line positive is up and negative is down.
The marks of a line do not always stand for 1. So first find the step from one mark to the next.
#example Example 1: Find the step, then count
In the picture, 400 is two marks to the right of 0. So one mark is 400 ÷ 2 = 200. Point A is 3 marks to the left of 0. It is at **−600**.
#example Example 2: Between two marks
A point lies in the middle between −400 and −200. Half of the step 200 is 100. Go 100 from −400 toward 0: **−300**.
#example Example 3: Twice as far, on the other side
Point C is at −700. Point D is twice as far from 0, on the other side. 700 units from 0, two times, are 1,400 units. D is at **1,400**.
#example Example 4: A step that fits all numbers
You want to graph −400, 600 and 1,000, each one on a mark. The step must go into all of them without a rest. 200 goes into 400, 600 and 1,000. No greater number does. So 200 is the greatest step.
#example Example 5: Marks between two points
A is at −700 and B is at 1,100. Exactly 5 marks lie between them. Where is the second mark to the right of A?
1. From A to B it is 700 + 1,100 = 1,800 units.
2. 5 marks cut this way into 6 equal steps, not 5: 1,800 ÷ 6 = 300.
3. Two steps from −700: −700, −400, −100. The second mark is at **−100**.
#watch Watch out
Count the steps, not the marks. Between two points there is always one step more than marks in between.
#check Check yourself
Is your point on the right side of 0? Left or below means a minus sign.
#sum Remember
- Step first, then count from 0.
- Left and down: negative. Right and up: positive.
- A number line can go across or up.`,
  oi: `
# The same distance, the other side
Two integers are opposites if they are equally far from 0, on different sides. 300 and −300 are opposites. The opposite of 0 is 0.
A minus sign in front of a number means "the opposite of". So −300 is the opposite of 300, and −(−300) is the opposite of −300: **300**.
#example Example 1: A letter for a number
If n = −410, then −n is the opposite of −410. That is **410**. So −n does not have to be negative! If n is left of 0, then −n is right of 0.
#example Example 2: Many minus signs
What is −(−(−500))? Begin inside: −500. Its opposite is 500. The opposite of that is **−500**.
Each minus sign takes you to the other side of 0. An even number of signs brings you back to the positive side.
#example Example 3: Back to the start
An elevator goes down 300 steps of a tower. That is a change of −300. The opposite change, +300, brings it back.
#example Example 4: How far apart?
An integer is 500 less than its opposite. 0 lies in the middle between them, so each one is 250 from 0. The integer is the smaller one: **−250**.
#example Example 5: First move, then the opposite
An integer and its opposite are 600 units apart, and the integer is left of 0. What is the opposite of the integer that is 40 greater?
1. Half of 600 is 300. The integer is −300.
2. 40 greater means 40 to the right: −260.
3. The opposite of −260 is **260**.
#watch Watch out
"500 apart" does not mean that the numbers are 500 and −500. They share the distance: 250 on each side.
#check Check yourself
Fold the number line at 0. Opposites must lie on top of each other.
#sum Remember
- Opposites: same distance from 0, other side.
- A minus sign means "the opposite of".
- −n can be positive.`,
  ci: `
# Farther right is greater
On a number line the numbers become greater from left to right. So every positive integer is greater than every negative one. Of two negative integers, the one nearer to 0 is greater: −200 > −300.
Think of a cold day. −2 degrees is warmer than −30 degrees.
#example Example 1: Order integers
Order 210, −300, −220 and 0 from least to greatest. The farthest to the left comes first: −300, −220, 0, 210.
#example Example 2: Count the integers between
How many integers n fit −300 < n < 200? The ends do not count. So n goes from −299 to 199.
- Negative: 299 integers.
- Zero: 1 integer.
- Positive: 199 integers.
Together 299 + 1 + 199 = **499**.
#example Example 3: Digits of a negative number
A number between −300 and −290 is greater than −296. Nearer to 0 is greater, so −295, −294, … −291 fit. The ones digit is 1 to 5: for negative numbers it must be smaller, not greater.
#example Example 4: How many more?
An integer n fits −200 < n < 320. How many more positive than negative integers can n be?
1. Positive: from 1 to 319, that is 319 integers.
2. Negative: from −199 to −1, that is 199 integers.
3. 319 − 199 = **120**. Zero is in neither group.
#watch Watch out
300 is greater than 200, but −300 is less than −200. With a minus sign the order turns around.
#check Check yourself
Picture the number line. Is the number you call greater really farther to the right?
#sum Remember
- Right is greater, left is less.
- Negative numbers: near 0 is greater.
- "Between" leaves out both ends, and 0 counts as an integer.`,
  ui: `
# What does 0 stand for?
Integers tell how far something is from a zero point, and on which side. Zero can be sea level, the ground floor, no debt, or a goal. Above, more, won, later or after is positive. Below, less, lost, earlier or before is negative.
#example Example 1: Write it as an integer
- 300 steps down from the lobby: −300
- 250 dollars put into an account: 250
- 200 years before the town was built: −200
#example Example 2: A goal is the zero
A team wants to sell 300 tickets a day and writes this goal as 0. On Monday it sells 250. That is 50 below the goal: **−50**.
Go back the same way: a day with −70 had 300 − 70 = **230** tickets.
#example Example 3: Many changes
The books in a room change by −200, +350 and −300. Away: 500. New: 350. 150 more went away than came in, so there are **150 fewer** books.
#example Example 4: Two places, one zero
Compared with London, Town A has −9 hours and Town B has −7 hours. From −9 to −7 it is 2 steps to the right. So Town B is 2 hours ahead.
#example Example 5: Reach the goal in all
The goal of 300 tickets a day is 0. Three days show −40, +90 and −20. How many tickets must be sold on the fourth day, so that the four days together meet the goal exactly?
1. So far: 90 above and 60 below. That is 30 above the goal.
2. The fourth day must take this away: −30.
3. 300 − 30 = **270** tickets.
#watch Watch out
The integer is not the number of tickets. It is only the distance from the goal.
#check Check yourself
Say your answer as a sentence: "50 fewer than the goal." Does the sign fit the sentence?
#sum Remember
- First ask what 0 means.
- The sign gives the side, the number gives the distance.
- Add up each side on its own, then compare.`,
  rl: `
# Numbers between the integers
A rational number can be written as a fraction of two integers. 3/4, −3/4, 2 1/2 and −0.3 are rational numbers, and so is every integer. Each one has its place on the number line.
Look at how many parts each whole is cut into. 11 parts mean elevenths, 10 parts mean tenths.
#example Example 1: Left of 0
To graph −1 2/11, go 1 whole to the left, and then 2 small parts more to the left. It lies between −2 and −1, and it is nearer to −1.
#example Example 2: A fraction greater than 1
Between which integers is −25/11? 25/11 is 2 3/11. So −25/11 is a little left of −2, between −3 and −2.
#example Example 3: Walk over 0
Start at −4/11 and go 1 2/11 to the right. It is 4/11 to 0. You have walked 4/11, and 9/11 is still to go. You stop at **9/11**.
#example Example 4: Halfway
A is at −7/11 and B is at 3/11. They are 10 small parts apart. Go 5 parts from each: halfway is **−2/11**.
#example Example 5: Twice as far
A is at −8/11 and B is at 4/11. Point C lies between them and is twice as far from A as from B. Where is C?
1. From A to B it is 12/11.
2. Twice as far means 2 parts to A and 1 part to B: 3 equal parts of 4/11.
3. From B go one part back: 4/11 − 4/11 = **0**.
#watch Watch out
−2 3/11 is not between −2 and −1. The fraction part goes away from 0, to the left.
#check Check yourself
Read the distance from 0 first, without the sign. Then ask: left or right?
#sum Remember
- The parts of a whole give the denominator.
- Count away from 0.
- A way over 0 has two pieces.`,
  cr: `
# Write them in one way, then compare
To compare rational numbers, write all of them as decimals, or give all fractions the same denominator. Then place them on a number line in your mind. Left is less.
For negative numbers the order turns around: 0.7 is greater than 0.6, but −0.7 is less than −0.6.
#example Example 1: Two negative fractions
Compare −3/11 and −5/22. 3/11 is 6/22. 6/22 is farther from 0 than 5/22, so −3/11 < −5/22.
#example Example 2: Decimals, place by place
−0.301, −0.31, −0.3: give them equal length: −0.301, −0.310, −0.300. The least is −0.31, because it is farthest to the left.
More digits do not mean a greater number.
#example Example 3: Order a mixed list
Order −1 1/10, 0.15, −1.01 and 1/10. As decimals: −1.1, 0.15, −1.01, 0.1. From least to greatest: −1 1/10, −1.01, 1/10, 0.15.
#example Example 4: The greatest number that fits
The whole number x is as great as possible, and −x/22 > −5/11. Write −5/11 as −10/22. x must be less than 10, so x is **9**.
#example Example 5: How many fit between?
How many decimals with one place lie between −2 2/11 and −1 1/2?
1. 2 2/11 is about 2.18. The first one to the right of −2.18… is −2.1.
2. −1 1/2 is −1.5, and it does not count. The last one before it is −1.6.
3. −2.1, −2.0, −1.9, −1.8, −1.7, −1.6: that is **6**.
#watch Watch out
−2.0 is a number with one decimal place, too. Do not leave it out when you count.
#check Check yourself
Is your answer on the right side of the number line? For negative numbers, the one that looks greater is less.
#sum Remember
- One way of writing for all.
- Farther left is less.
- Equal length for decimals: write zeros.`,
  cw: `
# What does "less" mean in the story?
In stories, rational numbers tell heights, temperatures, times or money, compared with 0. First say what the least and the greatest number mean.
- Heights: the greatest number is the highest place, the least is the deepest.
- Temperatures: the least number is the coldest.
- Times compared with a record: the least number is the fastest.
- Money: a loss is negative. The greatest loss is farthest from 0.
#example Example 1: Who is deepest?
Three divers are at {−30.5, −30.09 and −30.4 meters|−62.5, −62.09 and −62.4 feet}. {−30.5|−62.5} is farthest to the left, so this diver is the deepest. The one at {−30.09|−62.09} is nearest to the surface.
#example Example 2: Warmer and colder
A box must be kept warmer than −30 1/2 degrees and colder than −29 degrees. −30.2 is right: it lies between the two numbers. −30.7 is too cold, and −28.5 is too warm.
#example Example 3: The fastest
Ana needs 0.35 seconds less than the record: −0.35. Ben needs 0.4 seconds more: +0.4. Ana is faster, because −0.35 is less than 0.4.
#example Example 4: From one place to the next
The surface of a lake is 0. Mia is at {−20.5|−40.5} {meters|feet}. Ben is {3 1/4|5 1/4} {meters|feet} higher than Mia, and Ana is {1.5|2.5} {meters|feet} lower than Ben. Where is Ana?
1. Write the fraction as a decimal: {3 1/4 is 3.25|5 1/4 is 5.25}.
2. Ben is higher, so nearer to the surface: {20.5 − 3.25 = 17.25|40.5 − 5.25 = 35.25}. Ben is at {−17.25|−35.25}.
3. Ana is deeper than Ben: {17.25 + 1.5 = 18.75|35.25 + 2.5 = 37.75}. Ana is at **{−18.75|−37.75}** {meters|feet}.
#watch Watch out
"The greatest loss" asks for the negative number farthest from 0. A gain is not a loss, even if it is a large number.
#check Check yourself
Put your answer into the story. Does it make sense that this diver is deeper, or this night colder?
#sum Remember
- Say first what less means here.
- Write all numbers in one way.
- Higher is toward plus, deeper is toward minus.`,
  cl: `
# Read the points, then compare
A number line does the comparing for you. Read each point, and then look: the point farther to the right has the greater number.
Look at the picture. Each whole has 11 parts. A is at −1 3/11, B at −6/11, and C at 9/11. So −1 3/11 < −6/11 < 9/11.
#example Example 1: Between two numbers
Which of the points lie between −1 and 1? B and C. A is left of −1.
#example Example 2: A decimal between two points
A point C lies between −1 3/11 and −1 1/11. Can it be at −1.2? As decimals the ends are about **−1.27** and **−1.09**. −1.2 is between them, so yes.
#example Example 3: Opposites turn the order around
Move each point to its opposite. A goes to 1 3/11, B to 6/11, and C to −9/11. Now A is farthest to the right. So the least number has the greatest opposite.
#example Example 4: The nearest two
Four points are at −2 1/11, −0.9, 1/2 and 1 9/11. Which two are closest to each other? Look at the points side by side and find each distance, in decimals.
1. From −2.09 to −0.9: about 1.19.
2. From −0.9 to 0.5: 0.9 + 0.5 = 1.4, because 0 lies between them.
3. From 0.5 to 1.82: about 1.32.
The first distance is the shortest. So −2 1/11 and −0.9 are the closest two.
#watch Watch out
On the two sides of 0, add the two distances to 0. On the same side, subtract them.
#check Check yourself
Point with your finger from left to right. The numbers you read must become greater.
#sum Remember
- Right is greater.
- Equal parts tell the denominator.
- Opposites turn the order around.`,
  cd: `
# Boxes inside boxes
Numbers belong to groups, and the groups lie inside each other like boxes.
- Whole numbers: 0, 1, 2, 3 …
- Integers: the whole numbers and their opposites −1, −2, −3 …
- Rational numbers: all numbers that can be written as a fraction of two integers.
Look at the diagram. Every whole number is an integer, too, and every integer is a rational number. So 11 has all three names.
#example Example 1: Simplify first
Where does 22/11 belong? 22/11 = 2, and 2 is a whole number. So it goes into the inner box, even if it is written as a fraction. −22/11 is −2: an integer, but not a whole number.
#example Example 2: Only rational
−0.9 is −9/10. It is not an integer, because it lies between −1 and 0. Its only name here is rational number.
#example Example 3: True or not?
"Every rational number is an integer" is not true: 1/2 is rational, but not an integer. One example is enough to show that a sentence with "every" is wrong.
#example Example 4: How many?
Look at −77, 33/11, −2.5, −300/10, 0 and 5/4. How many are integers, but not whole numbers?
1. Integers: −77, 33/11 = 3, −300/10 = −30 and 0.
2. Leave out the whole numbers 3 and 0.
3. **−77** and **−300/10** are left: 2 numbers.
#watch Watch out
Do not judge a number by how it looks. 33/11 looks like a part of something, but it is 3. And 0 is a whole number.
#check Check yourself
Ask three questions from the inside out: Is it 0 or a counting number? Is it the opposite of one? If not, it is only rational.
#sum Remember
- Simplify, then sort.
- The inner box belongs to all boxes around it.
- Negative integers are not whole numbers.`,
  ua: `
# How far from 0?
The absolute value of a number is its distance from 0 on the number line. A distance has no direction, so it is never negative. We write two bars: |−300| = 300 and |300| = 300.
Look at the picture. A and B are on different sides of 0, but equally far from it. They have the same absolute value.
#example Example 1: Two numbers
Which numbers have the absolute value 210? 210 is one of them. −210 is the other one. Only 0 has an absolute value that belongs to just one number: |0| = 0.
#example Example 2: Compare distances
−1 7/11 and 1 2/11: the first number is less, but its absolute value is greater, because −1 7/11 is farther from 0.
#example Example 3: The difference of two absolute values
A is at −500 and B is at 200. |−500| is 500 and |200| is 200. The absolute value of A is **300** greater. That is not how far A is from B: that distance is 700.
#example Example 4: Find the points
A and B are on different sides of 0, and they are 480 units apart. A is left of 0, and its absolute value is 3 times the absolute value of B. Where is A?
1. The distance has two pieces: from A to 0 and from 0 to B.
2. Together they are 3 + 1 = 4 equal parts: 480 ÷ 4 = 120.
3. B is 120 from 0, and A is 3 × 120 = 360 from 0, on the left: **−360**.
#watch Watch out
The absolute value of a negative number is its opposite. The absolute value of a positive number is the number itself. So do not always change the sign.
#check Check yourself
An absolute value can never be negative. If you get a minus sign, look again.
#sum Remember
- |x| is the distance of x from 0.
- Two numbers share each absolute value, except 0.
- Farther from 0 means a greater absolute value.`,
  av: `
# Work out the bars first
Two bars around a number ask for its distance from 0. Treat them like parentheses: first find the value inside the bars, and then go on.
#example Example 1: Signs inside and outside
- |−200| = 200: the distance is 200.
- −|200| = −200: the minus sign stands in front of the bars, so it stays.
- |−(−200)| = 200: inside is 200.
#example Example 2: Calculate
2 × |−110| − |−20|. The bars give 110 and 20. 2 × 110 = 220, and 220 − 20 = **200**.
#example Example 3: Decimals
|−20.5| + |−10.25| = 20.5 + 10.25 = **30.75**. Both bars make positive numbers, so the sum is greater than each of them.
#example Example 4: Find x
|x| + 20 = 220. What can x be? First find |x|: 220 − 20 = 200. The distance from 0 is 200. So x is **200 or −200**.
#example Example 5: The greatest distance
|a| + 50 = 250 and |b| − 10 = 90. How far apart can a and b be at most?
1. |a| = 200, and |b| = 100.
2. a is 200 or −200, and b is 100 or −100.
3. On different sides of 0 they are farthest apart: 200 + 100 = **300**. On the same side it is only 100.
#watch Watch out
|x| = 200 has two answers. And |−20| − |−110| is not the same as |−20 − 110|. Work out each pair of bars alone.
#check Check yourself
Put both values of x into the equation. Both must make it true.
#sum Remember
- Bars first, like parentheses.
- A minus sign in front of the bars stays.
- Every distance greater than 0 belongs to two numbers.`,
  aw: `
# Distances in stories
Heights below 0, debts and differences are written with a minus sign. If a story asks how far, how deep or how much, use the absolute value.
#example Example 1: One distance to 0
A shaft ends at {−310|−620} {meters|feet}. The way up to the top is |{−310|−620}| = {310|620} {meters|feet}.
#example Example 2: On different sides of 0
A bird is at {110|150} {meters|feet}, and a fish is at {−20|−30}. From the fish to 0 and from 0 to the bird: {20 + 110 = **130**|30 + 150 = **180**} {meters|feet}. On different sides, add the absolute values.
#example Example 3: On the same side
Two caves are at {−120|−310} and {−200|−450} {meters|feet}. Both are below 0. {200 − 120 = **80**|450 − 310 = **140**} {meters|feet} are between them. On the same side, subtract.
#example Example 4: The best one
Bags must have the same weight. Their differences are −30, +40 and −35 {grams|ounces}. Too much and too little are both wrong. The smallest absolute value is the best: −30.
#example Example 5: The whole way
A diver starts at 0, goes down to {−30|−60} {meters|feet}, up to {−10|−20}, and down to {−25|−45}. Then the diver comes back to 0. How many {meters|feet} is that in all?
1. 0 to {−30|−60}: {30|60}.
2. {−30|−60} to {−10|−20}: {20|40}.
3. {−10|−20} to {−25|−45}: {15|25}.
4. {−25|−45} to 0: {25|45}.
Together {30 + 20 + 15 + 25 = **90**|60 + 40 + 25 + 45 = **170**} {meters|feet}.
#watch Watch out
Example 5 tells places, not changes. Find the distance from each place to the next one. If a story tells changes, add their absolute values at once.
#check Check yourself
A distance is never negative, and the whole way is never shorter than one piece of it.
#sum Remember
- Different sides of 0: add.
- Same side: subtract.
- Largest debt: the negative number farthest from 0.`,
  ia: `
# Near 0 or far from 0
|x| is the distance of x from 0. So |x| < 200 means: x is nearer to 0 than 200. All these numbers lie between −200 and 200. And |x| > 200 means: x is farther from 0 than 200, on the left or on the right.
#example Example 1: Test a number
Does −210 fit |x| < 200? |−210| = 210, and that is not less than 200. No.
Does −210 fit |x| > 200? Yes, even if −210 itself is less than 200.
#example Example 2: Compare with bars
|−300| > |−250| is true, because −300 is farther from 0. But −300 < −250. The bars turn the order of negative numbers around.
#example Example 3: Order
Order |−220|, 30, −|40| and −50. Work out the bars first: 220, 30, −40, −50. From least to greatest: −50, −|40|, 30, |−220|.
#example Example 4: Count integers
How many integers make |x| < 200 true? From −199 to 199: 199 negative ones, 0, and 199 positive ones. That is **399**.
Between two distances, as in 200 < |x| < 203, x can be 201 or 202, and also −201 or −202.
#example Example 5: Two rules at once
How many integers x fit both |x| > 110 and −115 < x < 120?
1. From the second rule: x is from −114 to 119.
2. Left side, farther than 110 from 0: −114, −113, −112, −111. That is 4.
3. Right side: 111 to 119. That is 9.
4. Together **13**.
#watch Watch out
Do not forget the negative side, and do not forget 0 when it fits.
#check Check yourself
Test one number that fits and one that does not.
#sum Remember
- Less than: between the two ends.
- Greater than: outside, on both sides.
- Bars first, then compare.`,
  ob: `
# Two numbers for one place
A coordinate plane has two number lines that cross at 0. The horizontal one is the x-axis, and the vertical one is the y-axis. They cross at the origin, (0, 0).
Every place has an ordered pair. The first number says how far to go left or right, and the second one how far down or up.
#example Example 1: Read a place
In the picture, A is 4 spaces to the left and 2 up. If one space is 1, A is at (−4, 2). If one space is 100, it is at **(−400, 200)**. So look at the numbers on the axes first.
#example Example 2: Walk on the map
From A go 6 right and 3 down. The first number changes from −4 to 2, the second one from 2 to −1. You are at (2, −1): point B.
#example Example 3: Say the way
From B to A it is the opposite way: 6 left and 3 up.
#example Example 4: A new origin
A new map has its origin at B. Where is A on the new map? Go from B to A: 6 left and 3 up. So A is at (−6, 3) there. Each place gets new coordinates, but the ways between the places stay the same.
#example Example 5: Two maps of one town
On the old map, the farm is at (−200, 300). On the new map it is at (100, 400), and the lake is at (150, 100). Where is the lake on the old map?
1. From the farm to the lake on the new map: 50 right and 300 down.
2. The same way on the old map: −200 + 50 = −150, and 300 − 300 = 0.
3. The lake is at **(−150, 0)** on the old map.
#watch Watch out
The order counts. (−4, 2) and (2, −4) are two different places.
#check Check yourself
Left and down are negative. Does each sign fit the side you see?
#sum Remember
- Across first, then up or down.
- Read the scale of the axes.
- A way between two places is the same on every map.`,
  gp: `
# Across, then up or down
To graph an ordered pair, start at the origin. The x-coordinate comes first: go right for plus, left for minus. Then the y-coordinate: go up for plus, down for minus.
#example Example 1: Mind the scale
One space on the axes can be 1/4, 0.5 or 10. If one space is 1/4, then (−1 3/4, 1/2) is 7 spaces to the left and 2 up, because 1 3/4 is 7/4 and 1/2 is 2/4.
#example Example 2: Points on the axes
If you go 0 to the side, you stay on the y-axis: (0, −11) is on it. If you go 0 up, you stay on the x-axis: (11, 0) is there.
#example Example 3: Find the mistake
Ben wants to graph (−3, 1) and draws the point at (1, −3). The numbers are switched. Another usual mistake is to go to the wrong side, or to count one space too many.
#example Example 4: A pattern of steps
Look at the picture. From A to B it is 3 right and 1 up, and from B to C again. The next point is 3 right and 1 up from C.
#example Example 5: Jump ahead
Points A, B, C, D, E and F make such a pattern. A is at (−20, 11) and C is at (−14, 3). Where is F?
1. From A to C there are two steps: 6 right and 8 down.
2. One step is half of that: 3 right and 4 down.
3. From C to F there are three steps: 9 right and 12 down.
4. F is at **(−5, −9)**.
#watch Watch out
From A to F there are 5 steps, not 6. Count the jumps, not the letters.
#check Check yourself
Cover the pair and read the point again from the axes. Do you get the same two numbers?
#sum Remember
- x across, y up or down.
- The scale tells what one space is.
- A 0 keeps the point on an axis.`,
  rp: `
# A mirror on the plane
Reflect a point across an axis, and its image lies on the other side, equally far from the axis. Look at the picture: A is reflected across the y-axis.
- Across the x-axis: the point jumps up or down. Only y changes its sign.
- Across the y-axis: the point jumps left or right. Only x changes its sign.
#example Example 1: One reflection
(−50, 30) across the x-axis lands on (−50, −30). Across the y-axis it lands on (50, 30).
#example Example 2: Two reflections
Reflect (−50, 30) across the y-axis and the image across the x-axis: first (50, 30), then **(50, −30)**. Both signs have changed.
#example Example 3: How far is the image?
(−50, 30) is 30 from the x-axis. Its image is 30 behind it. So the two points are 60 units apart.
#example Example 4: Points that stay
A point on the mirror does not move. (0, 30) lies on the y-axis, so a reflection across the y-axis leaves it there.
#example Example 5: Go back to the start
A point is reflected across the x-axis. Then it moves 20 right and 5 up and stops at (35, −40). Where was it at first?
1. Undo the last move: 20 left and 5 down: (15, −45).
2. Undo the reflection: reflect once more across the x-axis: **(15, 45)**.
#watch Watch out
"Across the x-axis" changes y, not x. The axis is the mirror, and the point jumps over it.
#check Check yourself
Imagine that you fold the paper along the mirror. The point and its image must meet.
#sum Remember
- x-axis: y changes its sign.
- y-axis: x changes its sign.
- To undo a reflection, do it again.`,
  qu: `
# Four parts of the plane
The two axes cut the plane into four quadrants. They are counted with Roman numerals, from the upper right part, and then against the clock:
- Quadrant I: x positive, y positive.
- Quadrant II: x negative, y positive.
- Quadrant III: both negative.
- Quadrant IV: x positive, y negative.
Points on an axis are in no quadrant.
#example Example 1: Only the signs count
(−40.5, 11) is in Quadrant II: left and up. You do not have to graph it.
#example Example 2: Only one sign is known
No coordinate is 0, and y is negative. The point lies below the x-axis, in Quadrant III or IV.
#example Example 3: Letters
(a, b) is in Quadrant III. So a and b are both negative. Where is (−a, b)? −a is the opposite of a negative number, so it is positive. b is still negative. That is Quadrant IV.
#example Example 4: Move a point
(−40, −11) moves 50 right and 5 up. It comes to (10, −6), in Quadrant IV. It crossed the y-axis, but not the x-axis.
#example Example 5: From distances to a point
A point lies in Quadrant II. It is 11 units from the x-axis and 40 from the y-axis. It moves 55 right and 20 down. Where does it stop?
1. The distance from the y-axis is the way to the side: x = −40. The distance from the x-axis is the height: y = 11.
2. Move: −40 + 55 = 15, and 20 down from 11 is −9.
3. It stops at **(15, −9)**.
#watch Watch out
The distance from the x-axis belongs to y, not to x. That is the most common mistake here.
#check Check yourself
Say the signs aloud: "left, up". Then find the part of the plane.
#sum Remember
- I: + +, II: − +, III: − −, IV: + −.
- On an axis: no quadrant.
- Signs first, then numbers.`,
  dp: `
# The parts of the plane and their names
- The x-axis goes across. Every point on it has y = 0.
- The y-axis goes up and down. Every point on it has x = 0.
- The axes meet at the origin, (0, 0).
- An ordered pair (x, y) names one point.
#example Example 1: Distance from an axis
How far is (−30 1/2, 11) from the y-axis? Go to the side. The x-coordinate says how far: **30 1/2** units. From the x-axis it is 11 units, the height.
#example Example 2: Horizontal and vertical lines
All points on a horizontal line have the same height, so the same y. (−30, 11) and (45, 11) are on one horizontal line. All points on a vertical line have the same x.
#example Example 3: All points with one number
Graph every point with x = −11. y can be anything, so you get a vertical line, 11 units to the left of the y-axis. Every point with y = 20 makes a horizontal line above the x-axis.
#example Example 4: From distances to a point
A point in Quadrant III is 20 units from the x-axis and 30 from the y-axis. It is at (−30, −20).
#example Example 5: Where do two lines cross?
A vertical line goes through (30, −50), and a horizontal line goes through (−40, 20). They cross at a point P. Which point is the mirror image of P across the x-axis?
1. The vertical line gives x = 30.
2. The horizontal line gives y = 20. So P is (30, 20).
3. Across the x-axis, y changes its sign: **(30, −20)**.
#watch Watch out
A vertical line keeps x, not y. Think of a wall: you can go up and down, but not to the side.
#check Check yourself
Is the point above or below the x-axis? That is the sign of y.
#sum Remember
- Same y: horizontal line. Same x: vertical line.
- Distance from the x-axis: use y.
- Distance from the y-axis: use x.`,
  dm: `
# A plane as a map
On a map the grid lines are the streets, and one space stands for a real distance. So do two things: count the spaces, and multiply by the scale.
#example Example 1: Straight along a line
The school is at (−11, 2), and the park is at (4, 2). Both are on one horizontal line. From −11 to 0 it is 11 spaces, and from 0 to 4 it is 4 more: 15 spaces. If one space is {2|3} {kilometers|miles}, the way is {15 × 2 = **30**|15 × 3 = **45**} {kilometers|miles}.
#example Example 2: Around a corner
From (−11, 2) to (4, −3) there is no straight street. Go 15 spaces across and 5 down. That is 20 spaces. Every way without a detour has the same length.
#example Example 3: Go a known distance
{24|36} {kilometers|miles} at {2|3} {kilometers|miles} a space are 12 spaces. Count them along the grid line to find the place.
#example Example 4: Compare two ways
Find each way in spaces first, subtract, and multiply by the scale at the end. That is less work.
#example Example 5: How long does it take?
A courier rides along the grid lines from (−11, 2) to (4, −3) and on to (4, 7). One space is {2|3} {kilometers|miles}, and the courier needs {3|5} minutes for each {kilometer|mile}. How many minutes is that?
1. First part: 15 + 5 = 20 spaces. Second part: 3 + 7 = 10 spaces.
2. 30 spaces are {60|90} {kilometers|miles}.
3. {60 × 3 = **180**|90 × 5 = **450**} minutes.
#watch Watch out
Count the spaces between the lines, not the lines. And do not forget the scale.
#check Check yourself
Count once more from the other place. The way back has the same length.
#sum Remember
- Different sides of an axis: add. Same side: subtract.
- Spaces × scale = distance.
- Along streets: across plus up or down.`,
  dt: `
# The distance between two points
If two points have the same x or the same y, they lie on one grid line. Then only the other coordinate counts. Use its absolute values.
- On different sides of the axis: add the absolute values.
- On the same side: subtract them.
#example Example 1: Different sides
(7, −110) and (7, 95): x is the same. |−110| + |95| = 110 + 95 = **205** units.
#example Example 2: Same side
(−120, 4) and (−95, 4): both are left of the y-axis. |−120| − |−95| = 120 − 95 = **25** units.
#example Example 3: Decimals
(−10.5, 3) and (2.25, 3) are on different sides: 10.5 + 2.25 = **12.75** units.
#example Example 4: Find a coordinate
From (−30, 5) to (x, 5) it is 100 units to the right. 30 units bring you to the y-axis. 70 are left. So x = **70**.
#example Example 5: Around a corner
You go straight from (−60, −50) to (−60, 40), and then straight to the right to (x, 40). The whole way is 200 units. Find x.
1. First part: 50 + 40 = 90 units.
2. Second part: 200 − 90 = 110 units.
3. From −60 go 110 to the right: 60 to the axis and 50 more. x = **50**.
#watch Watch out
Do not add when both numbers are on the same side. And do not use the coordinate that stays the same.
#check Check yourself
Count from the smaller number to the greater one. Do you need as many steps as your answer says?
#sum Remember
- One coordinate is the same: compare the other one.
- Different sides add, same side subtract.
- Going over an axis has two pieces.`,
  di: `
# North is up
On a plane with north at the top, east is right, south is down, and west is left.
- East and west change the first number: east adds, west takes away.
- North and south change the second number: north adds, south takes away.
#example Example 1: One way
A ship sails 50 units south from (20, 15). It comes to (20, −35).
#example Example 2: Go back to the start
After 60 units west and 10 units north you are at (−20, 30). Where did you start? Go the opposite way: 60 east and 10 south. You started at **(40, 20)**.
#example Example 3: The way home
You go 50 east, 20 north and 80 west. East and west work against each other: 80 − 50 = 30. You are 30 west and 20 north of the start. The way home is **30 east, 20 south**.
#example Example 4: Turn left, turn right
Turn your body, or this page, with the robot.
- From north: right is east, left is west.
- From east: right is south, left is north.
- From south: right is west, left is east.
- From west: right is north, left is south.
#example Example 5: Three pieces
A robot at (−40, 10) faces north. It goes 50 forward, turns right, goes 60 forward, turns right again and goes 75 forward. Where does it stop?
1. North: (−40, 60).
2. Right of north is east: (20, 60).
3. Right of east is south: **(20, −15)**.
#watch Watch out
"Turn right" does not always mean east. It depends on where the robot looks.
#check Check yourself
Draw a small sketch with arrows. Does the last arrow end where you say?
#sum Remember
- East and north: plus. West and south: minus.
- The way back is the opposite way.
- After each turn, say the new direction first.`,
  gq: `
# A figure from its corners
Graph the corners in the given order, connect them, and join the last one with the first. Then look at the sides.
- Square: 4 equal sides and 4 right angles.
- Rectangle: 4 right angles, two different lengths.
- Rhombus: 4 equal sides, but no right angles.
- Parallelogram: 2 pairs of parallel sides, but no right angles.
- Trapezoid: only 1 pair of parallel sides.
#example Example 1: Parallel sides
Go from one corner to the next and write down the way. "5 right, 2 up" and "5 left, 2 down" are parallel and equally long. So these two sides belong to a parallelogram.
#example Example 2: Another corner of a rectangle
Two opposite corners are (−30, 15) and (25, −20), and the sides go along grid lines. Mix the coordinates: the other corners are **(−30, −20)** and **(25, 15)**.
#example Example 3: A square
A side goes from (−30, 20) to (−10, 20). It is 20 units long. The square lies below it, so go 20 down: (−30, 0) and (−10, 0).
#example Example 4: The fourth corner
ABCD is a parallelogram with A (−20, 10), B (15, 10) and C (25, −30). From B to C it is 10 right and 40 down. Go the same way from A: D is at **(−10, −30)**.
#example Example 5: The center
A rectangle has its center at (5, −10), and one corner is (−30, 15). Which corner is opposite to it?
1. From the corner to the center: 35 right and 25 down.
2. Go the same way once more: **(40, −35)**.
#watch Watch out
The corners are named in order around the figure. So D comes after C and is next to A.
#check Check yourself
Opposite sides of a parallelogram have the same way. Check both pairs.
#sum Remember
- Compare the ways from corner to corner.
- Rectangle along grid lines: mix the coordinates.
- The center is halfway between opposite corners.`,
  ap: `
# Sides from coordinates
A rectangle has its sides along the grid lines. So every side is a distance between two points with one equal coordinate. Find both sides first.
- Perimeter: all the way around, 2 × (length + width).
- Area: length × width, in square units.
#example Example 1: Four corners
The corners are (−30, −10), (20, −10), (20, 15) and (−30, 15). The sides are 30 + 20 = 50 and 10 + 15 = 25 units long.
Perimeter: 2 × (50 + 25) = **150** units. Area: 50 × 25 = **1,250** square units.
#example Example 2: Only two corners
Two opposite corners are enough. From −30 to 20 it is 50, and from −10 to 15 it is 25.
#example Example 3: Go backward
The top side goes from (−30, 20) to (20, 20). The area is 1,500 square units. The top is 50 units long, so the other side is 1,500 ÷ 50 = 30. 30 down from 20 is −10: the y-coordinate of the lower corners is **−10**.
#example Example 4: A price
A yard is {20 by 30|25 by 40} {meters|feet}. A floor costs {$11|$9} for each square {meter|foot}. The area counts: {20 × 30 = 600, and 600 × $11 = **$6,600**|25 × 40 = 1,000, and 1,000 × $9 = **$9,000**}. For a fence, the perimeter counts.
#example Example 5: One unit is more than one {meter|foot}
A plan has the opposite corners (−11, −5) and (9, 6). Each unit of the plan is {2|3} {meters|feet}. What is the real area?
1. On the plan: 20 by 11 units.
2. In real life: {20 × 2 = 40 and 11 × 2 = 22 meters|20 × 3 = 60 and 11 × 3 = 33 feet}.
3. {40 × 22 = **880** square meters|60 × 33 = **1,980** square feet}.
#watch Watch out
In Example 5 both sides must be made longer. Do not multiply the area of the plan only once.
#check Check yourself
Square units for an area, units of length for a way around. Which one does the question ask for?
#sum Remember
- Both sides first.
- Different sides of an axis: add.
- Scale: change the sides, and then multiply.`,
}, {
  gi: { "Example 1: Find the step, then count": { kind: "iline", lo: -1000, hi: 1000, st: 200, lab: 2, pts: [[-600, "A"]] } },
  cl: { "Read the points, then compare": { kind: "iline", lo: -22, hi: 22, st: 1, lab: 11, den: 11, pts: [[-14, "A"], [-6, "B"], [9, "C"]] } },
  cd: { "Boxes inside boxes": { kind: "nest", names: ["Rational numbers", "Integers", "Whole numbers"], items: [["−0.9", 0], ["−2", 1], ["11", 2]] } },
  ua: { "How far from 0?": { kind: "iline", lo: -5, hi: 5, st: 1, lab: 1, pts: [[-4, "A"], [4, "B"]] } },
  ob: { "Two numbers for one place": { kind: "quad4", x: 5, y: 3, pts: [[-4, 2, "A"], [2, -1, "B"]] } },
  gp: { "Example 4: A pattern of steps": { kind: "quad4", x: 5, y: 3, pts: [[-4, -1, "A"], [-1, 0, "B"], [2, 1, "C"]] } },
  rp: { "A mirror on the plane": { kind: "quad4", x: 5, y: 3, pts: [[3, 2, "A"], [-3, 2, "B"]] } },
  gq: { "Example 1: Parallel sides": { kind: "quad4", x: 5, y: 3, pts: [], loop: [[-4, -1], [1, 1], [4, 1], [-1, -1]] } },
});
