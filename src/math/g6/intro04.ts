// Grade 6 Topic 4: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import { intros } from "./build";

const LN = (f: (x: number) => number, n: number): [number, number][] => Array.from({ length: n }, (_, x) => [x, f(x)]);
export const INTRO4 = intros({
  is: `
# What does a letter tell?
An equation says that two sides are equal: n + 700 = 950. The letter stands for a number that we look for. A number that makes the equation true is a solution.
To find out whether a number is a solution, put it in place of the letter and work out that side. Then compare the two sides.
#example Example 1: A solution
Is n = 250 a solution of n + 700 = 950? Put it in: 250 + 700 = **950**. Both sides are 950. Yes.
#example Example 2: No solution
Is x = 60 a solution of 30x = 1,500? 30x means 30 times x. 30 × 60 = **1,800**, but the right side is 1,500. No. The solution is 50.
#example Example 3: Decimals
Is y = 20.25 a solution of y − 0.5 = 19.75? 20.25 − 0.5 = **19.75**. Yes.
#example Example 4: Fractions
Is m = 20 a solution of m ÷ 4/5 = 16? Dividing by 4/5 is multiplying by 5/4. 20 × 5/4 = **25**. The right side is 16. No.
#example Example 5: Many equations, one number
Of how many of these equations is x = 200 a solution: 5x = 1,000, x − 90 = 110, x/40 = 50, x + 300 = 600?
1. 5 × 200 = 1,000. Yes.
2. 200 − 90 = 110. Yes.
3. 200 ÷ 40 = 5, not 50. No.
4. 200 + 300 = 500, not 600. No.
So it is a solution of two of them.
#watch Watch out
"Almost equal" is not equal. If the sides differ by 1, the number is not a solution.
#check Check yourself
Write down both sides after you have put the number in. Only if they are the same number, the answer is yes.
#sum Remember
- A solution makes both sides equal.
- 30x means 30 × x, and x/40 means x ÷ 40.
- Work out the side with the letter, and then compare.`,
  wh: `
# Try the numbers
You have an equation and some numbers. Which one is the solution? Put them in, one after the other, until both sides are equal. A little thinking saves work.
#example Example 1: Think of the size
Which number makes k − 400 = 650 true: 250, 1,050 or 1,150? k must be greater than 650, because something is taken away from it. 1,050 − 400 = 650. So it is **1,050**.
#example Example 2: Look at the last digit
Which number makes 9w = 783 true: 84, 87 or 89? 9 × 7 ends in 3, so 87 is a good try. 9 × 87 = 783. Yes, it is **87**.
#example Example 3: A decimal
c + 2.5 = 20.05. Try 17.55: 17.55 + 2.5 = 20.05. That is right. 17.8 + 2.5 = 20.3 is not.
#example Example 4: A fraction
y ÷ 1/20 = 40. Dividing by 1/20 makes a number 20 times as great. So y is small: 2 ÷ 1/20 = **40**, and y = 2.
#example Example 5: The same solution
One number is a solution of x + 350 = 750 and of x/20 = k. What is k?
1. Which number plus 350 is 750? 400 + 350 = 750, so x = 400.
2. Put 400 into the other equation: 400 ÷ 20 = **20**. So k = 20.
#watch Watch out
Do not put the number on the wrong side. In 432 = 9w you multiply w by 9, and the result must be 432.
#check Check yourself
Is the number that you try too great or too small? Then you know in which direction to go on.
#sum Remember
- Put a number in, work out the side, compare.
- Think first: must the letter be greater or less than the numbers you see?
- One number can be a solution of several equations.`,
  ee: `
# With or without an equal sign
An expression is a number or a calculation, with or without letters: 50n + 70, or 400 − 90. It has no equal sign. You can evaluate it, but it does not say that something is true.
An equation says that two expressions are equal. It always has an equal sign: 50n + 70 = 320.
#example Example 1: Which is which?
x/80 is an expression. x/80 = 5 is an equation. 900 = k + 45 is an equation, too. It does not matter on which side the letter stands.
#example Example 2: Words without "is"
"60 less than a number n" names a number, but says nothing about it. It is the expression **n − 60**. Mind the order: you start with n.
#example Example 3: Words with "is"
"60 less than a number n is 500" says that two things are equal. "Is" stands for the equal sign: **n − 60 = 500**.
#example Example 4: A letter proves nothing
50 × 4 + 70 has no letter and no equal sign: an expression. 50 × 4 = 200 has no letter either, but it is an equation.
#example Example 5: Two sides with words
"70 less than 50 times a number n is the same as 90 more than n." Write it with signs.
1. Left: 50 times n is 50n. 70 less than that is 50n − 70.
2. "Is the same as" is the equal sign.
3. Right: 90 more than n is n + 90. So: **50n − 70 = n + 90**.
#watch Watch out
"70 less than 50 times n" is not 70 − 50n. The number after "less than" comes first.
#check Check yourself
Look for the equal sign, and for nothing else. Letters and long calculations do not decide.
#sum Remember
- Expression: no equal sign.
- Equation: two sides with an equal sign between them.
- "Is", "equals" and "is the same as" stand for =.`,
  pe: `
# A balance that stays level
An equation is like a balance. Both sides weigh the same. In the picture x and 3 small boxes are as heavy as 8 small boxes. Take 3 small boxes from both sides, and the balance stays level: x is as heavy as 5 boxes.
The same change on both sides keeps an equation true. This gives four properties of equality: for addition, subtraction, multiplication and division.
#example Example 1: Name the property
From n − 700 = 50 follows n − 700 + 700 = 50 + 700. The same number is added on both sides: the **addition property of equality**.
#example Example 2: It works also without solving
w/30 = 40 is true. Then w/30 + 11 = 40 + 11 is true, too. That is **51**. It does not help to find w, but it is not wrong.
#example Example 3: Something is broken
n + 300 = 500. Kai subtracts 300 on the left and 30 on the right. The two sides were changed by different numbers, so the balance is broken.
#example Example 4: Two letters
a = b + 20. Multiply both sides by 30: 30a = 30(b + 20) = **30b + 600**. The whole right side is multiplied, not only the b.
#example Example 5: Two changes
p = q + 40. What is 20p + 15?
1. Both sides times 20: 20p = 20q + 800.
2. Both sides plus 15: 20p + 15 = **20q + 815**.
#watch Watch out
Doing the same does not mean doing it to every number. You change each side as a whole.
#check Check yourself
Put in easy numbers. With q = 1, p is 41: 20 × 41 + 15 = 835 and 20 + 815 = 835.
#sum Remember
- Do the same on both sides.
- The name of the property is the name of the step.
- Multiply a whole side: every term of it.`,
  as: `
# Undo what was done
In x + 700 = 950 the number 700 was added to x. To get x alone, undo it: subtract 700. Do that on both sides, and the equation stays true. Adding and subtracting undo each other. They are inverse operations.
#example Example 1: Undo adding
x + 700 = 950. Subtract 700 from both sides: 950 − 700 = **250**. So x = 250.
#example Example 2: Undo subtracting
y − 600 = 150. Add 600 to both sides: 150 + 600 = **750**. So y = 750.
#example Example 3: The letter on the right
1,000 = 720 + k. Nothing changes: 1,000 − 720 = **280**. So k = 280.
#example Example 4: Two numbers
m − 250 − 130 = 620. Taking away 250 and 130 is the same as taking away 380. So m = 620 + 380 = **1,000**.
#example Example 5: Two equations
x − 450 = 150, and x + y = 900. What is y?
1. First find x: 150 + 450 = 600.
2. Put it into the second equation: 600 + y = 900.
3. y = 900 − 600 = **300**.
#watch Watch out
Look at the sign next to the number, not at the word "solve". If 600 is subtracted, you add it. Subtracting it again takes you farther away.
#check Check yourself
Put your solution into the equation. 750 − 600 = 150. It fits.
#sum Remember
- Undo + with −, and − with +.
- Do it on both sides.
- Put the solution in to check it.`,
  aw: `
# From the story to the equation
In a story one number is not known. Give it a letter. Then write what happens as an equation, in the order of the story. Solve it at the end.
#example Example 1: Something is taken away
Mei spends $750 on a computer and has $400 left. How much money m was there before? The story says m − 750 = 400. Add 750: 400 + 750 = **1,150**.
#example Example 2: Something is missing
A theater has 900 seats, and 640 are taken. How many are free? n + 640 = 900. Subtract 640: 900 − 640 = **260**.
#example Example 3: More than the other
A hall has 850 seats. That is 350 more than a club has. The club has p seats: p + 350 = 850. So p = 850 − 350 = **500**. "More" does not mean that you add: the hall is the greater one, not the club.
#example Example 4: Two changes
600 tickets are left after 250 were sold in the morning and 450 in the afternoon. 250 + 450 = 700 were sold. t − 700 = 600, so t = **1,300**.
#example Example 5: Two people
Lea gives 120 cards away and has 480 left. Tao has 150 cards fewer than Lea had before. How many cards does Tao have?
1. Before: n − 120 = 480, so n = 600.
2. Tao has 150 fewer: 600 − 150 = **450**.
#watch Watch out
Read who has more. "750 more than" can lead to a subtraction.
#check Check yourself
Tell the story again with your answer in it. Is every sentence true?
#sum Remember
- A letter for the number you look for.
- Write the equation in the order of the story.
- Undo + with −, and − with +.`,
  ad: `
# Two bars of the same length
A diagram shows an equation without words. The upper bar is the whole. The lower bar has the same length and is cut into its parts. So the parts together are the whole.
In the picture the whole is 900. One part is 350, the other one is n. That is n + 350 = 900, and n = 900 − 350 = **550**.
#example Example 1: The whole is missing
The upper bar is p, and the parts are 450 and 600. If you take 450 away, 600 is left: p − 450 = 600. So p = 600 + 450 = **1,050**.
#example Example 2: A story as a diagram
A choir has 800 singers. 530 of them are adults, and c are children. The whole is 800. The parts are 530 and c. c = 800 − 530 = **270**.
#example Example 3: Compare two amounts
Team A has 700 points, 80 fewer than team B. The bar of team B is the longer one. It is as long as 700 and 80 together: **780**.
#example Example 4: A part with a hint
The upper bar is w. The lower parts are 650 and n, and n is 200 less than 650. How long is w?
1. n = 650 − 200 = 450.
2. The parts together: 650 + 450 = **1,100**. So w = 1,100.
#watch Watch out
The longest bar is always the whole. Do not write the letter at the top only because it is a letter.
#check Check yourself
Put your number into the diagram. Are both bars equally long now?
#sum Remember
- Upper bar: the whole. Lower bar: the parts.
- Part missing: subtract. Whole missing: add.
- Ask of a story: what is the whole?`,
  ms: `
# Undo a product or a quotient
In 20n = 900 the letter is multiplied by 20. To get n alone, divide both sides by 20. In n/20 = 900 it is divided by 20. Then multiply both sides by 20. Multiplying and dividing undo each other.
#example Example 1: Undo multiplying
20n = 900. Divide: 900 ÷ 20 = **45**. So n = 45.
#example Example 2: Undo dividing
p/30 = 25. Multiply: 25 × 30 = **750**. So p = 750.
#example Example 3: The letter on the right
1,200 = 40k. Nothing changes: 1,200 ÷ 40 = **30**.
#example Example 4: Go on from the solution
25x = 1,000. What is x + 60? First 1,000 ÷ 25 = 40, so x = 40. Then 40 + 60 = **100**.
#example Example 5: Two equations
x/20 = 45, and 30y = x. What is y?
1. First find x: 45 × 20 = 900.
2. Put it into the second equation: 30y = 900.
3. y = 900 ÷ 30 = **30**.
#watch Watch out
20n = 900 has a times sign that you do not see. Do not subtract 20. Subtracting undoes only adding.
#check Check yourself
Put your solution in: 20 × 45 = 900. It fits.
#sum Remember
- 20n means 20 × n, and n/20 means n ÷ 20.
- Undo × with ÷, and ÷ with ×.
- Do it on both sides.`,
  md: `
# Equal parts in a bar
The upper bar is the whole. The lower bar is cut into equal parts. In the picture 5 equal parts with n in each are 600 together. That is 5n = 600, and n = 600 ÷ 5 = **120**.
#example Example 1: The whole is missing
The lower bar has 4 parts with 150 in each, and the upper bar is w. One part is the whole divided by 4: w/4 = 150. So w = 150 × 4 = **600**.
#example Example 2: A story
Six friends share the price of a tent. Each one pays $75. The whole price p is the upper bar. There are 6 parts with 75 in each: p/6 = 75, and p = 75 × 6 = **450**.
#example Example 3: Which number goes where?
8 tables seat 400 guests. 400 is the whole, so it stands at the top. Each of the 8 parts is one table, t. 8t = 400, and t = **50**.
#example Example 4: Cut the same bar again
A bar has 9 parts with 80 in each. A second bar is equally long and has 6 equal parts. How great is one part of the second bar?
1. The whole: 9 × 80 = 720.
2. 6p = 720, so p = 720 ÷ 6 = **120**.
Fewer parts are greater parts.
#watch Watch out
The number of parts does not stand in the diagram. Count the boxes of the lower bar.
#check Check yourself
Add all the parts of the lower bar. Do you get the number at the top?
#sum Remember
- Whole = number of parts × one part.
- One part missing: divide. Whole missing: multiply.
- Count the boxes.`,
  mw: `
# Equal groups in a story
Many stories tell of equal groups: buses with the same number of students, rows with the same number of seats. Number of groups × size of a group = all together. One of the three is missing, and it gets a letter.
#example Example 1: The size of a group
20 rows have 900 seats in all. How many seats are in a row? 20r = 900, so r = 900 ÷ 20 = **45**.
#example Example 2: Everything together
Beads are shared equally among 25 bracelets. Each one gets 40. How many beads b were there? b/25 = 40, so b = 40 × 25 = **1,000**.
#example Example 3: Times as many
600 people run a marathon. That is 20 times as many as on the children's run. 20c = 600, so c = **30**. The smaller group has the letter.
#example Example 4: Groups of groups
Pens are in boxes of 20, and 10 boxes are in a crate. 7 crates are full. One crate holds 20 × 10 = 200 pens, so there are 7 × 200 = **1,400**.
#example Example 5: Some groups leave
20 equal tables seat 800 guests. 6 tables with all their guests leave. How many guests stay?
1. One table: 20t = 800, so t = 40.
2. 20 − 6 = 14 tables stay.
3. 14 × 40 = **560** guests.
#watch Watch out
"20 times as many" does not always mean that you multiply by 20. Ask which group is the greater one.
#check Check yourself
Is your answer possible? A row with 18,000 seats is not.
#sum Remember
- Groups × size = all together.
- Size or number missing: divide. All together missing: multiply.
- Name the letter before you begin.`,
  al: `
# Which step undoes it?
Now all four kinds come together. First ask: what happens to the letter? Then do the opposite on both sides.
- n + 500 = 800: subtract 500.
- n − 500 = 800: add 500.
- 50n = 800: divide by 50.
- n/50 = 800: multiply by 50.
#example Example 1: Four equations, four solutions
In the same order the solutions are 300, **1,300**, 16 and **40,000**. The numbers look alike, but the steps are different.
#example Example 2: The same solution
Which equation has the same solution as x + 600 = 900? Its solution is 300. 20x = 6,000 has it, too, because 20 × 300 = 6,000.
#example Example 3: Two letters
x − 250 = 750, and y/10 = 30. What is x + y? x = 1,000 and y = 300. Together that is **1,300**.
#example Example 4: The wrong button
Ana wants to divide a number by 20. By mistake Ana multiplies it by 20 and gets 8,000. What is the right result?
1. Find the number: 20n = 8,000, so n = 400.
2. Now do what was wanted: 400 ÷ 20 = **20**.
#watch Watch out
Do not subtract a number that stands next to a letter without a sign. 50n is a product.
#check Check yourself
Put the solution in. This check never takes long, and it always works.
#sum Remember
- Ask first what is done to the letter.
- Undo it with the inverse operation.
- Do the same on both sides.`,
  wp: `
# One story, one equation
Every one-step equation can tell a story. The sign tells what happens:
- n + 400 = 900: something is added.
- n − 400 = 900: something is taken away.
- 40n = 900: equal groups are put together.
- n/40 = 90: something is shared equally.
#example Example 1: From the story to the equation
Kai has n dollars, earns $400, and then has $900. Something is added: **n + 400 = 900**.
#example Example 2: From the equation to the story
Which story fits b/25 = 40? "b balls are shared equally by 25 teams, and each team gets 40." The whole has the letter. In 25b = 40 the story would be another one.
#example Example 3: What does the letter mean?
"500 people run a marathon, 20 times as many as on the children's run." The equation is 20x = 500. x is the number of people on the **children's run**. It is what the question asks for.
#example Example 4: Two steps in the story
Lea buys 5 boxes of 30 candles and some single candles. There are 190 candles in all. Which equation has the number of single candles, s, as its solution?
1. The boxes hold 5 × 30 = 150 candles.
2. The single ones are added: **s + 150 = 190**.
#watch Watch out
The same numbers can be in two different stories. Do not look only at the numbers. Look at what happens.
#check Check yourself
Read the equation aloud as a sentence. Does it tell the same as the story?
#sum Remember
- Added: +. Taken away: −. Equal groups: ×. Shared: ÷.
- The letter is the number that is asked for.
- Work out first what is known already.`,
  da: `
# The same steps, other numbers
Decimals and fractions change nothing: undo + with −, and − with +. Only the calculation needs more care.
#example Example 1: Decimals
x + 30.5 = 52.75. Subtract 30.5. Line up the points and write 30.50: 52.75 − 30.5 = **22.25**.
#example Example 2: Undo subtracting
y − 20.8 = 9.45. Add 20.8: 9.45 + 20.8 = **30.25**.
#example Example 3: Fractions
m + 10 1/2 = 20 3/10. Use tenths: 10 1/2 = 10 5/10. 3/10 is too small, so write 20 3/10 as 19 13/10. Then 19 13/10 − 10 5/10 = 9 8/10 = **9 4/5**.
#example Example 4: Another equation with the same solution
k + 20.5 = 30.75 has the solution 10.25. So has k − 0.25 = 10, because 10.25 − 0.25 = 10.
#example Example 5: A fraction and a decimal
x + 10.4 = 31.15, and y − x = 2 1/4. What is y, as a decimal?
1. x = 31.15 − 10.4 = 20.75.
2. 2 1/4 = 2.25.
3. y = 20.75 + 2.25 = **23**.
#watch Watch out
Do not line up the last digits. 52.75 − 30.5 is not 49.7.
#check Check yourself
Estimate: 53 − 31 = 22. The answer 22.25 is close to it.
#sum Remember
- Undo + with −, and − with +.
- Decimals: line up the points.
- Fractions: common denominator, and regroup when you need to.`,
  dm: `
# Undo with decimals and fractions
In 0.5x = 20 the letter is multiplied by 0.5. Divide both sides by 0.5. In x ÷ 0.5 = 20 it is divided by 0.5. Multiply both sides by 0.5.
#example Example 1: Divide by a decimal
0.5x = 20. Move both points: 20 ÷ 0.5 = 200 ÷ 5 = **40**.
#example Example 2: Undo dividing
n ÷ 2.5 = 40. Multiply: 40 × 2.5 = **100**.
#example Example 3: A fraction in front
4/25 w = 8. Divide by 4/25. That is the same as multiplying by the reciprocal: 8 × 25/4 = **50**.
You can think it this way, too: 4 of 25 parts are 8, so one part is 2, and 25 parts are 50.
#example Example 4: Divided by a fraction
y ÷ 3/20 = 60. Multiply by 3/20: 60 × 3/20 = **9**.
#example Example 5: Two equations
4/5 x = 60, and y ÷ 0.2 = x. What is y?
1. x = 60 × 5/4 = 75.
2. Now y ÷ 0.2 = 75.
3. Multiply by 0.2: 75 × 0.2 = **15**.
#watch Watch out
Dividing by a number less than 1 makes the result greater. So x is greater than 20 in 0.5x = 20.
#check Check yourself
Put the solution in: 4/25 of 50 is 8. It fits.
#sum Remember
- Undo × with ÷, and ÷ with ×.
- Dividing by a fraction: multiply by its reciprocal.
- Think first: must the letter be greater or less?`,
  dw: `
# Real amounts are not always whole
Lengths, weights and amounts of water are often decimals or fractions. The equations are the same as before.
#example Example 1: A piece is cut off
A board is {12.5 meters|12.5 feet} long. After a piece is cut off, {10.8 meters|10.8 feet} are left. The piece p: p + 10.8 = 12.5, so p = 12.5 − 10.8 = **1.7** {meters|feet}.
#example Example 2: Equal parts
Kai rides the same way on 8 days, {100.8 kilometers|100.8 miles} in all. 8d = 100.8, so d = 100.8 ÷ 8 = **12.6** {kilometers|miles}.
#example Example 3: Fill bowls
A pot fills 50 bowls with {0.25 liter|0.25 quart} of soup each. s ÷ 0.25 = 50, so s = 50 × 0.25 = **12.5** {liters|quarts}.
#example Example 4: A part of the whole
A tank is {3/10|7/10} full, and there are {45 liters|70 gallons} in it. How much does the full tank hold? {3/10 t = 45, so t = 45 × 10/3 = **150** liters|7/10 t = 70, so t = 70 × 10/7 = **100** gallons}.
#example Example 5: How long until it is full?
Water runs into this tank, {7 liters|2 gallons} every minute. After how many minutes is it full?
1. Missing: {150 − 45 = 105 liters|100 − 70 = 30 gallons}.
2. {7m = 105, so m = **15**|2m = 30, so m = **15**}.
#watch Watch out
{3/10|7/10} of the whole is {45|70}, not the whole itself. The full tank must hold more.
#check Check yourself
Is the size possible? Nobody rides {900 kilometers|900 miles} on a bike in one day.
#sum Remember
- A letter for the unknown amount.
- Write the equation, undo the step, and check.
- A fraction of something: multiply by the reciprocal to find all of it.`,
  si: `
# Not one number, but many
An inequality compares two sides with <, >, ≤ or ≥. Most inequalities have many solutions. x > 200 is true for 201, for 200.5, for 1,000 and for endlessly many others.
- < less than, > greater than
- ≤ less than or equal to, ≥ greater than or equal to
#example Example 1: The number itself
Is 200 a solution of x > 200? No, 200 is not greater than 200. Is it a solution of x ≥ 200? **Yes**, the sign allows "equal".
#example Example 2: Words
"At least 300" means 300 or more: **n ≥ 300**. "At most 300" means 300 or less: **n ≤ 300**. "Under 300" is n < 300.
#example Example 3: Below 0
Is −30 a solution of k < −20? On the number line −30 is to the left of −20, so it is less. Yes. But −10 is not.
#example Example 4: First calculate
Is 450 a solution of p + 500 ≤ 950? 450 + 500 = 950. That is equal, and ≤ allows it. Yes.
#example Example 5: Two inequalities together
How many integers are solutions of both n > −50 and n ≤ 30?
1. Below 0 they begin with −49: that makes 49 integers.
2. 0 is one more.
3. Above 0 they go up to 30, and 30 counts: 30 integers.
4. 49 + 1 + 30 = **80**.
#watch Watch out
The sign opens toward the greater side. "x is at least 300" does not mean "less".
#check Check yourself
Test the number at the border by itself. Does it belong or not?
#sum Remember
- An inequality can have endlessly many solutions.
- ≤ and ≥ include the number itself.
- At least: ≥. At most: ≤.`,
  gi: `
# A picture of all solutions
You cannot write down all solutions of x ≥ −2, but you can draw them. Put a circle at −2. Draw a thick arrow over all the numbers that fit. In the picture the circle is closed, because −2 is a solution, and the arrow goes to the right.
- Closed circle: ≤ or ≥. The number belongs to the solutions.
- Open circle: < or >. The number is left out.
#example Example 1: Greater
x > 50: an open circle at 50, and the arrow goes **to the right**, because greater numbers are on the right.
#example Example 2: Less
y ≤ −30: a closed circle at −30, and the arrow goes **to the left**.
#example Example 3: The letter on the right side
−40 > n says: −40 is greater than n. So n is less than −40: n < −40. An open circle at −40, arrow to the left. Turn such an inequality around first.
#example Example 4: Between the marks
w < 20.5: the circle stands halfway between 20 and 21. It is open, and the arrow goes to the left. 20.4 is covered, 20.5 is not.
#example Example 5: The opposites
Take all solutions of x ≥ −40 and write down their opposites. Which inequality do the opposites fit?
1. −40 becomes 40. It is still the border, and it still belongs to them.
2. Greater numbers such as −10 and 100 become 10 and −100. These are less than 40.
3. So the opposites fit **n ≤ 40**.
#watch Watch out
The arrow never ends. It covers also the numbers outside the picture.
#check Check yourself
Pick one number under the arrow and put it in. Is the inequality true?
#sum Remember
- Closed: with the number. Open: without it.
- Greater: right. Less: left.
- Letter on the right side: turn it around first.`,
  wi: `
# From the picture to the sign
Read a graph in two steps. First the circle: where is it, and is it open or closed? Then the arrow: does it go to the right or to the left?
The picture shows an open circle at −1 and an arrow to the left. So it is n < −1.
#example Example 1: Choose the sign
Closed circle at 60, arrow to the right: the numbers are greater, and 60 belongs to them. **n ≥ 60**.
#example Example 2: In words
Open circle at 45, arrow to the right: "n is **more than 45**." Closed circle: "n is at least 45", or "no less than 45".
#example Example 3: Between whole numbers
The line is cut into quarters. The circle is one mark to the left of 30. That is 29 3/4, or 29.75. With an open circle and the arrow to the left: **x < 29.75**.
#example Example 4: Turned around
n ≥ 60 can also be written as 60 ≤ n. The sign still opens toward n. Both say the same.
#example Example 5: Two ends
A thick line goes from an open circle at −20 to a closed circle at 15. How many integers does it cover?
1. −20 is left out. Below 0 there are −19 to −1: 19 integers.
2. 0 is covered, too.
3. 1 to 15 with 15: 15 integers.
4. 19 + 1 + 15 = **35**.
#watch Watch out
The arrow looks like a sign: an arrow to the left looks like <, and to the right like >. That works only if the letter stands on the left side.
#check Check yourself
Take one number under the arrow and one that is not covered. Your inequality must be true for the first and false for the second.
#sum Remember
- Open: < or >. Closed: ≤ or ≥.
- Right: greater. Left: less.
- The number at the circle stands in the inequality.`,
  iw: `
# Limits in real life
"At most 40 people", "no more than $60", "at least 15 years": many rules name a limit, not one number. An inequality says the same in signs.
- at most, no more than, up to: ≤
- at least, no less than: ≥
- less than, below, fewer than: <
- more than, over, above: >
#example Example 1: Write it
A bridge may carry no more than 60 people: **p ≤ 60**. 60 people are allowed, 61 are not.
#example Example 2: Cold
A freezer must stay below −15 degrees: **t < −15**. −18 degrees is fine. −10 degrees is too warm.
#example Example 3: What is still needed
Ana needs at least 90 points and has 52. x more points are needed: x + 52 ≥ 90. 90 − 52 = 38, so **x ≥ 38**.
#example Example 4: Two limits
A club takes more than 20 and at most 60 members. Possible are 21 to 60. Count them: 60 − 20 = **40**.
#example Example 5: How many at most?
Kai has $95 and must keep at least $20. One ride costs $12. How many rides are possible at most?
1. Kai may spend 95 − 20 = 75 dollars.
2. 12r ≤ 75. 6 × 12 = 72 fits, 7 × 12 = 84 does not.
3. At most **6** rides.
#watch Watch out
"At least" sounds like "less", but it means ≥: this number or more.
#check Check yourself
Try the limit itself. Does the story allow it?
#sum Remember
- At most: ≤. At least: ≥.
- Below and above: without the number itself.
- People and rides are whole numbers.`,
  dv: `
# One quantity follows the other
Two quantities often belong together. You work longer, so you earn more. The time is chosen first. The money follows from it.
The quantity that is chosen or that simply goes on is the independent variable. The quantity that follows from it is the dependent variable. It depends on the other one.
#example Example 1: Tickets
Every ticket costs $35. The number of tickets decides the price. Tickets: independent. Price: **dependent**.
#example Example 2: In an equation
m = 45h: m is the money for h hours. You put in h and work out m. So h is independent, and **m depends on h**. The letter that stands alone is the dependent one.
#example Example 3: The question decides
A bike rides at a steady speed. "How far does it get in 2 hours?" The time is chosen: it is independent. "How long does it take to the lake?" Now the distance is given, and the time follows from it.
#example Example 4: Without numbers
The height of a candle depends on how long it has burned. The time does not depend on the candle.
#example Example 5: A chain of three
Tao earns m = 45h dollars in h hours and saves s = m/9 dollars of it. What depends on what?
1. m is worked out from h, so m depends on h.
2. s is worked out from m, so s depends on m.
3. The chain is **h, then m, then s**.
#watch Watch out
"Independent" does not mean "more important" or "greater". It only comes first.
#check Check yourself
Say it in a sentence: "... depends on ...". Does it make sense, or is it the other way around?
#sum Remember
- Independent: chosen first. Dependent: follows from it.
- In m = 45h the letter m depends on h.
- Ask which one decides the other one.`,
  dt: `
# Where to find them
In a table with two rows the independent variable usually stands in the upper row, and the dependent one below it. In a graph the independent variable goes across, on the horizontal axis. The dependent one goes up, on the vertical axis.
The names tell you which is which: ask what depends on what.
#example Example 1: Read a table
Look at the table. Tickets are chosen, and the cost follows. For 5 tickets the dependent variable is **175**.
#example Example 2: From a table to points
Each column is a point: first the independent, then the dependent number. So the points are (2, 70), (3, 105) and (5, 175).
#example Example 3: How much does it change?
From 2 tickets to 3 tickets the cost grows by 35. So for 4 tickets more it grows by 4 × 35 = **140**.
#example Example 4: Read a graph
The point (6, 210) is on the graph. Across stands 6: the tickets. Up stands 210: the cost.
#example Example 5: Go back
In the same table: for which number of tickets is the cost $700?
1. One ticket costs 70 ÷ 2 = 35 dollars.
2. 35t = 700.
3. t = 700 ÷ 35 = **20**.
#watch Watch out
Do not mix up the two numbers of a point. (5, 175) is not (175, 5).
#check Check yourself
Which number did somebody choose, and which one was worked out? The chosen one goes across.
#sum Remember
- Independent: across, and first in the pair.
- Dependent: up, and second in the pair.
- Change for 1 more × number of steps = change in all.`,
  ct: `
# One rule for the whole table
An equation with two letters, such as y = 30x + 50, is a rule. Put a number in for x, and you get the y that belongs to it. Each pair makes one column of a table.
#example Example 1: Put x in
y = 30x + 50. For x = 4: 30 × 4 + 50 = **170**. For x = 10: 30 × 10 + 50 = 350.
#example Example 2: A quotient
b = a/20. For a = 600: 600 ÷ 20 = **30**.
#example Example 3: Go back
t = s + 45. For which s is t = 100? Now s + 45 = 100, so s = 100 − 45 = **55**.
#example Example 4: Find the mistake
p = 20n. In a table stand the pairs 3 and 60, 5 and 100, 7 and 150. Test each one: 20 × 7 = 140. So **150** is wrong.
#example Example 5: A number in the rule is missing
The table belongs to y = 15x + k. It has the pair 4 and 85. Which y belongs to x = 10?
1. Use the pair: 15 × 4 = 60, and 60 + k = 85. So k = 25.
2. Now the rule is complete: y = 15x + 25.
3. For x = 10: 15 × 10 + 25 = **175**.
#watch Watch out
A table can jump: 2, 3, 7. Do not simply go on counting in the lower row. Use the rule for every column.
#check Check yourself
Test your number with the rule once more. Both sides must be equal.
#sum Remember
- Put x in and work out y.
- Is y given, then solve the equation for x.
- The rule is the same for every column.`,
  et: `
# Find the rule
A table shows pairs, and you look for the equation that fits all of them. Compare the upper number with the lower one in the same column. What happens to it?
#example Example 1: Always the same difference
1 → 51, 4 → 54, 9 → 59. The lower number is always 50 greater: **y = x + 50**.
#example Example 2: Always the same factor
2 → 50, 3 → 75, 10 → 250. 50 is 25 times 2, and 75 is 25 times 3: **y = 25x**.
#example Example 3: One pair is not enough
From 2 → 50 alone it could be y = x + 48, too. The second pair decides: 3 + 48 = 51, but the table says 75.
#example Example 4: Two steps
1 → 50, 2 → 70, 3 → 90. When x grows by 1, y grows by 20. So 20x is in the rule. For x = 1 that is only 20, and 30 is missing: **y = 20x + 30**. Test it: 20 × 3 + 30 = 90.
#example Example 5: Use the rule backward
The same table goes on. For which x is y = 630?
1. The rule is y = 20x + 30.
2. 630 − 30 = 600.
3. 600 ÷ 20 = **30**. So x = 30.
#watch Watch out
If the upper numbers jump by 3, divide the change below by 3, too. The factor is the change for one step.
#check Check yourself
Test your equation with every column, not only with the first one.
#sum Remember
- Same difference: y = x + … or y = x − …
- Same factor: y = …x
- Otherwise: change for 1 step first, then what is missing.`,
  fv: `
# An equation that knows every case
A formula such as c = 40d + 90 gives the cost c of a trip of d {kilometers|miles} with a big crane truck. Put in what you know and find the other letter.
#example Example 1: d is known
For {30|20} {kilometers|miles}: {40 × 30 + 90 = **1,290**|40 × 20 + 90 = **890**} dollars.
#example Example 2: c is known
A trip costs {$890|$1,290}. How long is it? {890 − 90 = 800, and 800 ÷ 40 = **20** kilometers|1,290 − 90 = 1,200, and 1,200 ÷ 40 = **30** miles}. First undo the 90, and then the 40.
#example Example 3: How much more?
A trip that is {5 kilometers|3 miles} longer costs {5 × 40 = **200**|3 × 40 = **120**} dollars more. The 90 dollars are paid only once, so they do not change.
#example Example 4: Compare
Truck A costs 40d + 90 dollars, and truck B costs 45d dollars. For a trip of 10 {kilometers|miles} A costs 490 and B costs 450. B is cheaper by 40 dollars.
#example Example 5: When are they equal?
Tank A holds w = {600 − 20m liters|700 − 30m gallons} after m minutes, because water runs out. Tank B holds w = {100 + 30m liters|100 + 20m gallons}, because water runs in. When do both hold equally much?
1. At the start they differ by {600 − 100 = 500|700 − 100 = 600}.
2. Every minute the difference shrinks by {20 + 30|30 + 20} = 50.
3. {500 ÷ 50 = **10**|600 ÷ 50 = **12**} minutes.
#watch Watch out
Look at which letter is known. Do not put a cost in for d.
#check Check yourself
Put your answer into the equation. Are both sides equal?
#sum Remember
- Put in the known letter.
- Then calculate, or solve the equation.
- The number with the letter tells the change for 1 more.`,
  w2: `
# Write the rule yourself
A story tells how two quantities belong together. Write the dependent one alone on the left. On the right write how to work it out from the other one.
#example Example 1: One step
Every ticket costs $35. t tickets cost c dollars: **c = 35t**.
#example Example 2: Less than before
Every lamp costs $15 less today. Old price p, new price n: **n = p − 15**. If you wrote p = n − 15, the old price would be the lower one.
#example Example 3: Once and for each
A club takes $60 once and $25 for each visit. v visits cost **c = 25v + 60**.
#example Example 4: Something gets less
A roll has 500 stickers, and 15 are used every day. After d days s are left: **s = 500 − 15d**.
#example Example 5: Two prices and a coupon
A team orders n caps. Each cap costs $16, and the name on it costs $4 more. There is a coupon of $50 for the whole order. Write the cost c.
1. One cap with a name: 16 + 4 = 20 dollars.
2. n caps: 20n dollars.
3. The coupon is taken off once: **c = 20n − 50**.
#watch Watch out
"5 more than 3 times x" is 3x + 5. But "3 times the sum of x and 5" is 3(x + 5).
#check Check yourself
Put in a small number, such as 2. Tell the story with it and work out the equation. Do you get the same?
#sum Remember
- The dependent variable stands alone.
- For each: times the letter. Once: + or − at the end.
- Test the equation with one number.`,
  rv: `
# First one, then many
If equal things belong together, first find out what one of them has. Then you can write an equation for every number of them.
#example Example 1: One unit
20 equal tickets cost $700. One costs 700 ÷ 20 = 35 dollars. So **c = 35t**, and 50 tickets cost 35 × 50 = **1,750** dollars.
#example Example 2: A start amount
Kai has $120 and saves $40 every week: s = 40w + 120. After 10 weeks it is 40 × 10 + 120 = **520**.
#example Example 3: How does it change?
When w grows by 5, s grows by 5 × 40 = **200**. The 120 dollars do not count here. They are there from the beginning.
#example Example 4: Going down
A book has 900 pages, and Lea reads 45 a day: p = 900 − 45d. When are 450 left? 900 − 450 = 450 are read, and 450 ÷ 45 = **10** days.
#example Example 5: Equal boxes and some single ones
6 equal boxes and 20 single nails are 500 nails together. How many nails are 15 such boxes and 20 single nails?
1. The boxes alone: 500 − 20 = 480.
2. One box: 480 ÷ 6 = 80.
3. 15 boxes: 15 × 80 = 1,200. With the single ones: **1,220**.
#watch Watch out
Take away what is there only once before you divide. 500 ÷ 6 is not the number in a box.
#check Check yourself
Does your equation give the numbers of the story back?
#sum Remember
- Divide to find one. Multiply to find many.
- Start amount: + at the end.
- It grows or falls by the same number for each step.`,
  eg: `
# From the line to the equation
Every point of a graph is a pair: first x, then y. Write some points into a table. Then look for the rule, as you do with every table.
In the picture the line goes through (0, 20), (1, 50) and (2, 80). For each step to the right it goes up by 30. At x = 0 it is at 20. So the equation is **y = 30x + 20**.
#example Example 1: Through (0, 0)
A line goes through (0, 0), (1, 45) and (2, 90). y is always 45 times x: **y = 45x**.
#example Example 2: Mind the steps of the axis
One space up can stand for 10, 20 or 50. Count by these steps. Three spaces up with 50 in each are **150**.
#example Example 3: Use only clear points
Take points where the line meets a corner of the grid. Between the corners you can only guess.
#example Example 4: The line goes on
What is y for x = 20 on the line in the picture? 30 × 20 + 20 = **620**.
#example Example 5: Go back
For which x is y = 1,220 on the same line?
1. Put it into the equation: 30x + 20 = 1,220.
2. 1,220 − 20 = 1,200.
3. 1,200 ÷ 30 = **40**. So x = 40.
#watch Watch out
Do not take the number at x = 0 for the change. The line starts at 20, but it grows by 30.
#check Check yourself
Put a second point into your equation. Does it fit, too?
#sum Remember
- Read points, write a table, find the rule.
- Change for 1 step: the number with x.
- Value at x = 0: the number that is added.`,
  tg: `
# From the equation to the line
To draw y = 20x + 30, make a small table. Choose easy numbers for x, such as 0, 1 and 2, and work out y. Each column is a point. All the points lie on one line.
#example Example 1: Three points
x = 0: y = 30. x = 1: y = 20 + 30 = 50. x = 2: y = 40 + 30 = 70. The points are (0, 30), (1, 50) and (2, 70).
#example Example 2: Is a point on the line?
Is (5, 130) on the graph of y = 20x + 30? 20 × 5 + 30 = **130**. Yes. Is (6, 140) on it? 20 × 6 + 30 = 150. No.
#example Example 3: Where it meets the y-axis
On the y-axis x is 0. So y is the number that is added: **(0, 30)**.
#example Example 4: The x is missing
The point (?, 630) is on the graph. 630 − 30 = 600, and 600 ÷ 20 = **30**. So it is (30, 630).
#example Example 5: Two graphs meet
The graphs of y = 50x and y = 30x + 80 have one point in common. Which one?
1. At x = 0 the second one is 80 ahead.
2. For each step the first one goes up 50 and the second one 30. So the first one gets 20 nearer.
3. 80 ÷ 20 = 4, so x = 4. y = 50 × 4 = 200: the point **(4, 200)**.
4. Test it: 30 × 4 + 80 = 200.
#watch Watch out
x goes first and across. (1, 50) is not (50, 1).
#check Check yourself
Are your points on one straight line? If one is not, work it out again.
#sum Remember
- Small table, points, line.
- A point is on the line if its numbers make the equation true.
- On the y-axis x is 0.`,
  gr: `
# A story on two axes
Put the independent variable across and the dependent one up. Write the names on the axes. Then choose how much one space stands for, so that everything fits. In the picture one space up is 50.
#example Example 1: Start at 0
Every bus ticket costs $50. 0 tickets cost nothing, so the line starts at (0, 0). Then come (1, 50), (2, 100) and (3, 150).
#example Example 2: Start higher
Tao has 40 shells and finds 30 more every day. The line starts at **(0, 40)**. After 1 day it is at (1, 70), and after 2 days at (2, 100).
#example Example 3: How much is one space?
The greatest value is 420, and there are 6 spaces. 420 ÷ 6 = 70. So a space must stand for at least **70**. With 50 only 300 would fit.
#example Example 4: Find a mistake
A game costs $60 to join and $25 for each round. Somebody starts the line at (0, 25). That is wrong: before the first round it is $60 already.
#example Example 5: How far does the paper go?
For this game the vertical axis has 8 spaces, and each one stands for $50. Up to how many rounds fit?
1. The axis goes up to 8 × 50 = 400 dollars.
2. 400 − 60 = 340 dollars are for rounds.
3. 340 ÷ 25 is between 13 and 14. So **13** rounds fit.
#watch Watch out
The spaces of an axis must all stand for the same number. 10, 20, 50 is not allowed.
#check Check yourself
Read one point of your graph as a sentence. Does it fit the story?
#sum Remember
- Independent: across. Dependent: up.
- What is there at the start is the height at 0.
- Choose the spaces so that the greatest value fits.`,
  ig: `
# Which line is it?
Several lines look alike. You do not have to read all the points. Test two of them.
#example Example 1: The start
y = 30x + 40 must go through (0, 40), because 30 × 0 + 40 = 40. Every line that starts somewhere else is out.
#example Example 2: The next step
For x = 1 it is 30 + 40 = 70. So the line goes through **(1, 70)**. Now only one line is left.
#example Example 3: Look at the axes
Two graphs can look the same and have different numbers on the axes. A line through the corners of the grid is y = x only if both axes count by the same steps.
#example Example 4: From two points to the equation
A line goes through (2, 90) and (5, 180). Is it y = 30x + 30? 30 × 2 + 30 = 90 and 30 × 5 + 30 = 180. Both fit. One point would not be enough.
#example Example 5: Another point of the line
The same line goes through (2, 90) and (5, 180). What is y for x = 20?
1. From x = 2 to x = 5 there are 3 steps, and y grows by 90. That is 30 for each step.
2. From x = 5 to x = 20 there are 15 steps: 15 × 30 = 450.
3. 180 + 450 = **630**.
#watch Watch out
Do not divide y by x if the line does not start at (0, 0). 90 ÷ 2 = 45 is not the change for one step here.
#check Check yourself
Put both points into your equation. Both must fit.
#sum Remember
- x = 0 shows where the line starts.
- x = 1 shows how it goes on.
- Two points are enough for a line.`,
  gw: `
# Read a graph like a story
A graph of a trip shows the time across and the distance up. Each point is a moment: (3, 150) means that after 3 hours the distance is {150 kilometers|150 miles}.
Look at the picture. It shows a train. First look at the steps of the axis: one space up is {50 kilometers|50 miles}.
#example Example 1: Read a value
How far has the train gone after 4 hours? Go up from 4 to the line, and then to the left: **200** {kilometers|miles}.
#example Example 2: Read it backward
When has it gone {250 kilometers|250 miles}? Go from 250 to the line and then down: after 5 hours.
#example Example 3: Each hour
At 1 hour the line is at 50. So the train goes {50 kilometers|50 miles} every hour.
#example Example 4: A line that does not start at 0
A tank holds {200 liters|200 gallons} at the start and {260 liters|250 gallons} after 1 minute. Every minute {60 liters|50 gallons} run in, not {260|250}. Subtract the start.
#example Example 5: Two lines
Bus A goes {60 kilometers|60 miles} in an hour, and bus B goes {40 kilometers|40 miles}. They start together on a trip of {240 kilometers|360 miles}. How much later does B arrive?
1. A needs {240 ÷ 60 = 4|360 ÷ 60 = 6} hours.
2. B needs {240 ÷ 40 = 6|360 ÷ 40 = 9} hours.
3. B arrives {6 − 4 = **2**|9 − 6 = **3**} hours later.
#watch Watch out
The steeper line is the faster one, not the longer one.
#check Check yourself
Say your answer as a sentence with its unit: hours or {kilometers|miles}?
#sum Remember
- Across: time. Up: amount.
- Read the steps of both axes first.
- Change for 1 hour: the speed.`,
}, {
  pe: { "A balance that stays level": { kind: "bal", left: ["x", "1", "1", "1"], right: Array(8).fill("1") } },
  ad: { "Two bars of the same length": { kind: "ebar", top: "900", parts: ["350", "n"], cut: 0.39 } },
  md: { "Equal parts in a bar": { kind: "ebar", top: "600", parts: Array(5).fill("n") } },
  gi: { "A picture of all solutions": { kind: "ray", lo: -5, hi: 3, at: -2, open: false, dir: 1 } },
  wi: { "From the picture to the sign": { kind: "ray", lo: -5, hi: 3, at: -1, open: true, dir: -1 } },
  dt: { "Example 1: Read a table": { kind: "rtab", heads: ["Tickets", "Cost ($)"], rows: [[2, 3, 5], [70, 105, 175]], xy: true } },
  eg: { "From the line to the equation": { kind: "plane", x: 5, y: 8, sy: 10, lns: [{ p: LN((x) => 30 * x + 20, 3) }] } },
  tg: { "Example 1: Three points": { kind: "plane", x: 5, y: 7, sy: 10, lns: [{ p: LN((x) => 20 * x + 30, 3) }] } },
  gr: { "A story on two axes": { kind: "plane", x: 6, y: 6, sy: 50, lns: [{ p: LN((x) => 50 * x, 7) }], xl: "t", yl: "c" } },
  gw: { "Read a graph like a story": { kind: "plane", x: 6, y: 6, sy: 50, lns: [{ p: LN((x) => 50 * x, 7) }], xl: "h", yl: "d" } },
});
