// Grade 7 Topic 7: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";

const wheel = (...s: string[]): CountPic => ({ kind: "spin", s: s.map((x) => [...x]) }) as CountPic;

export const INTRO7 = intros({
  up: `
# How likely is it?
**Probability** tells how likely something is. It is a number from 0 to 1, written as a fraction, a decimal or a percent.
- 0: impossible
- near 0: unlikely
- 1/2: as likely as not
- near 1: likely
- 1, or 100%: certain
#example Example 1: Words and numbers
Rain with a probability of 0.97 is likely. Snow with 0.01 is unlikely. A number less than 7 on a number cube has the probability 1: it is certain.
#example Example 2: Good ones and all
13 of 65 lamps are red. Divide the red ones by all: 13/65 = 1/5. So the probability of red is **1/5**.
#example Example 3: It happens, or it does not
These two probabilities add to 1. If red has 1/5, then "not red" has 1 − 1/5 = **4/5**. If a train is late with 3%, it is on time with 100% − 3% = 97%.
#example Example 4: Compare
Which is the most likely: 3/5, 0.58 or 55%? Write them all as percents: 60%, 58%, 55%. So 3/5 is.
#example Example 5: What can it not be?
1.2, 105% and −0.1 are no probabilities. Nothing is more than certain, and nothing is less than impossible.
#example Example 6: Change the bag
A bag has 20 red and 24 blue marbles. You add red marbles until the probability of red is 3/5. How many do you add?
1. The blue marbles stay the same. Then they are 1 − 3/5 = 2/5 of all.
2. 2/5 are 24 marbles, so 1/5 is 12 marbles, and all are 5 × 12 = 60.
3. Red: 60 − 24 = 36. So you add 36 − 20 = **16** red marbles.
#watch Watch out
Do not add 3/5 of the marbles. With every new marble, the number of all marbles changes, too.
#check Check yourself
Put your numbers in: 36 of 60 is 36/60 = 3/5. It fits.
#sum Remember
- Probability: good ones ÷ all.
- From 0 (impossible) to 1 (certain).
- "Not": subtract from 1.
- To compare, use the same form for all.`,
  se: `
# Count what fits
If all **outcomes** are equally likely, the probability of an event is
outcomes that fit ÷ all outcomes.
#example Example 1: Pens in a box
A box has 34 pens, and 14 of them are black. The probability of black is 14/34 = **7/17**. Another color: 20/34 = 10/17.
#example Example 2: Numbers on cards
Cards show the numbers from 1 to 60. Which ones are multiples of 11? 11, 22, 33, 44 and 55: 5 cards. 5/60 = **1/12**.
#example Example 3: Letters
In the word MISSISSIPPI, there are 11 letters, and 4 of them are S. The probability of an S is 4/11. Count a letter each time it comes.
#example Example 4: What is missing?
All results together have the probability 1. Red 35% and green 1/4, and the rest is blue: 1/4 is 25%, so blue has 100% − 35% − 25% = 40%.
#example Example 5: From the probability to a number
A bag has 60 red marbles, and the rest are blue. Blue has the probability 2/7. Then red has 5/7, and that is 60. 1/7 is 12, so there are 24 blue marbles.
#example Example 6: Two probabilities and a number
In a bag of red, green and blue marbles, red has the probability 1/4, and green has 2/5. There are 21 blue marbles. How many red marbles are there?
1. Red and green: 1/4 + 2/5 = 5/20 + 8/20 = 13/20.
2. Blue: 1 − 13/20 = 7/20. That is 21 marbles.
3. 1/20 is 3 marbles, so there are 60 in all.
4. Red: 1/4 of 60 is **15**.
#watch Watch out
Divide by **all** outcomes, not by the ones that do not fit. 14 black and 20 other pens: 14/34, not 14/20.
#check Check yourself
Add all the probabilities. The sum must be 1.
#sum Remember
- Fits ÷ all, in simplest form.
- "Not": 1 minus the probability.
- All results together: 1.
- If a probability and a number are known, find one equal part first.`,
  pt: `
# What do you expect?
With a probability, you can predict what happens in many tries:
**probability × number of tries**.
It is what you expect. What really happens is often a little more or less.
#example Example 1: Wins
The probability to win is 2/13. In 13,000 games, you expect 13,000 ÷ 13 × 2 = **2,000** wins.
#example Example 2: A number cube
Two of the six faces are greater than 4: the 5 and the 6. In 900 rolls, you expect 900 ÷ 6 × 2 = **300** of them.
#example Example 3: How many more?
In a bag, 11 of 30 marbles are green, and 8 of 30 are red. In 1,500 tries, you expect 1,500 ÷ 30 = 50 times as many: 550 green and 400 red ones. That is 150 more green ones.
#example Example 4: Back to the tries
Yellow has the probability 3/8. You want yellow about 300 times. 3/8 of the tries are 300, so 1/8 is 100, and you need **800** tries.
#example Example 5: Prizes
1 of every 25 tickets wins $20. 1,500 tickets are sold. You expect 1,500 ÷ 25 = 60 winners, and 60 × $20 = **$1,200** for prizes.
#example Example 6: How high can the prize be?
At a fair, a game costs $3, and the probability to win is 1/5. 500 people play. The school wants to keep $700. How much can each winner get?
1. The players pay 500 × $3 = $1,500.
2. $1,500 − $700 = $800 are left for the winners.
3. You expect 500 ÷ 5 = 100 winners. $800 ÷ 100 = **$8** for each one.
#watch Watch out
"Expect" does not mean "for sure". It can be 97 or 104 winners. Then the school keeps a little more or less.
#check Check yourself
What you expect is never more than the number of tries.
#sum Remember
- Expected number: probability × tries.
- Number of tries: find one equal part first.
- A game keeps what the players pay minus what the winners get.`,
  ep: `
# Think or try
- **Theoretical** probability comes from thinking: how many of the equally likely outcomes fit?
- **Experimental** probability comes from trying: how often did it happen, divided by all tries?
#example Example 1: From tries
A cap falls 3,000 times, and 21 times it lands on its edge. 21 ÷ 3,000 = 0.007. The experimental probability is **0.7%**.
#example Example 2: From a table
Red came 90 times, blue 120 times and green 90 times. That is 300 in all. Blue: 120/300 = 2/5.
#example Example 3: Compare the two
A spinner has 3 equal parts, and one is red. In 300 spins, red came 115 times. Theory: 1/3 = 100/300. Experiment: 115/300. The difference is 15/300 = **1/20**.
#example Example 4: Two days together
On one day, 30 of 200 buses are late, and on the next day, 90 of 300. Together: 120 of 500, and that is 24%. Do not add 15% and 30%, and do not take the mean: the second day has more buses.
#example Example 5: No memory
A coin showed heads 6 times in a row. What comes next? Heads or tails, each with 1/2. The coin does not know what came before. But in 20,000 flips, the part of heads comes close to 1/2.
#example Example 6: Only the new tries
After 150 shots, Ben's experimental probability to score is 40%. After 100 more shots, it is 50% for all shots together. How many of the 100 shots did Ben score?
1. First: 40% of 150 is 60 goals.
2. All shots: 150 + 100 = 250, and 50% of 250 is 125 goals.
3. The new ones: 125 − 60 = **65** goals.
#watch Watch out
Add the counts first, and never the percents.
#check Check yourself
The result for both parts together lies between the two single results.
#sum Remember
- Theoretical: think. Experimental: try.
- Experimental: how often it happened ÷ all tries.
- With many tries, the two come close to each other.
- A coin has no memory.`,
  px: `
# Learn from what happened
Sometimes you cannot find a probability by thinking: how many seeds grow, or how many trains are late? Then use what happened before.
1. Experimental probability: how often it happened ÷ all tries
2. Multiply it by the number of the next tries.
#example Example 1: Trains
11 of 70 trains are late. Of 70,000 trains, you expect 11/70 × 70,000 = **11,000** late ones.
#example Example 2: The other ones
In a test, 9 of 450 bulbs are broken. That is 2%. Of 20,000 bulbs, about 400 are broken. So 20,000 − 400 = **19,600** work.
#example Example 3: Back to the tries
21 of 100 throws go in. How many throws do you need for 210 hits? 210 is 10 times 21, so you need 1,000 throws.
#example Example 4: Experiment and theory
A spinner has 8 equal parts, and one is red. In 400 spins, red came 60 times. Predict 2,000 spins:
- Theory: 2,000 ÷ 8 = 250
- Experiment: 5 times 60 is 300
The two predictions are 50 apart.
#example Example 5: Money
Of 100 guests, 35 take a large pizza for $16, and 65 a small one for $11. For 100 guests, that is $560 + $715 = $1,275. For 300 guests, expect 3 times as much: $3,825.
#example Example 6: How many packs?
In a test, 45 of 60 seeds grow. A gardener needs 700 plants. The seeds come in packs of 30. How many packs should the gardener buy?
1. 45/60 = 3/4 of the seeds grow.
2. 3/4 of the seeds must be 700. So the gardener needs 700 ÷ 3 × 4 seeds. That is a little more than 933.
3. 31 packs have 930 seeds: a little too few. So buy **32** packs.
#watch Watch out
A prediction is an estimate. It is better if it comes from many tries.
#check Check yourself
32 packs have 960 seeds. 3/4 of 960 is 720 plants. That is enough.
#sum Remember
- Use the experimental probability to predict.
- "Does not happen": subtract.
- Back to the tries: find one equal part first.
- Packs: round up.`,
  cd: `
# All results, and how likely they are
A **probability model** lists all possible results with their probabilities. Together, they make 1, or 100%.
#example Example 1: Equally likely
A spinner with 9 equal parts: each part has the probability 1/9. Together: 9 × 1/9 = 1.
#example Example 2: From data
A table shows 23 cats, 40 dogs and 37 birds, 100 animals in all. The probability of a cat is 23/100. Of 30,000 pets, about **6,900** are cats.
#example Example 3: What is missing?
Red 28%, blue 33%, green ?. The sum must be 100%: 100% − 28% − 33% = **39%**.
#example Example 4: Two groups
45 of 150 grade 7 students walk, and 60 of 120 grade 8 students. For a grade 7 student, the probability is 45/150 = 3/10. Divide by the total of **this** group, not by all 270 students.
#example Example 5: Does the model fit?
A number cube is rolled 1,200 times. You expect each number about 200 times. The 6 comes 395 times. That is far too often. The cube is probably not fair.
#example Example 6: Times as likely
On a spinner, red is twice as likely as blue, and blue is 4 times as likely as green. About how many of 1,300 spins land on red?
1. Green is 1 part. Blue is 4 parts, and red is 2 × 4 = 8 parts.
2. 1 + 4 + 8 = 13 parts.
3. 1,300 ÷ 13 = 100 spins for one part. Red: 8 × 100 = **800** spins.
#watch Watch out
Small differences are normal. 190 or 212 sixes in 1,200 rolls do not mean that a cube is not fair.
#check Check yourself
Add all the probabilities of your model. Is the sum 1?
#sum Remember
- A model: all results and their probabilities.
- The sum is 1, or 100%.
- From data: divide each number by the total.
- If many results are far from the model, the model is probably wrong.`,
  ss: `
# Everything that can happen
- The **sample space** is the list of all possible outcomes, each one once.
- An **event** is a part of it: the outcomes that fit.
#example Example 1: A list
A number cube has the sample space 1, 2, 3, 4, 5, 6. The event "greater than 4" has the outcomes 5 and 6.
#example Example 2: Count from one number to another
From 105 to 190: 190 − 105 + 1 = **86** whole numbers. Both ends count, so add 1.
#example Example 3: Even or odd numbers
Even numbers from 110 to 150: they come in steps of 2. 150 − 110 = 40, and 40 ÷ 2 = 20 steps. That makes 20 + 1 = **21** numbers.
#example Example 4: Multiples
Multiples of 8 from 100 to 150: 104, 112, 120, 128, 136 and 144. That is 6 outcomes.
#example Example 5: Equally likely?
A bag has 5 red marbles and 1 blue one. The color has two outcomes, red and blue, but they are not equally likely. If you look at each marble, there are 6 equally likely outcomes.
#example Example 6: One or the other, or both
A whole number from 100 to 160 is picked. The event is "a multiple of 7 or of 10". How many outcomes does it have?
1. Multiples of 7: 105, 112, 119, 126, 133, 140, 147, 154. That is 8.
2. Multiples of 10: 100, 110, 120, 130, 140, 150, 160. That is 7.
3. 140 is in both lists. Count it only once: 8 + 7 − 1 = **14**.
#watch Watch out
If a number fits two rules, do not count it twice.
#check Check yourself
Test your way with a short list. From 3 to 5 there are 5 − 3 + 1 = 3 numbers: 3, 4, 5. Right.
#sum Remember
- Sample space: all outcomes, each one once.
- Event: the outcomes that fit.
- From a to b: subtract and add 1.
- "Or": what fits both counts once.`,
  no: `
# Multiply the outcomes
A **compound event** has two or more parts, such as a coin and then a number cube. Every outcome of the first part goes with every outcome of the second part. So **multiply**.
#example Example 1: Kites
13 colors, 2 sizes and 5 shapes make 13 × 2 × 5 = **130** different kites.
#example Example 2: A coin and a cube
The coin has 2 outcomes, and the cube has 6: 2 × 6 = 12 outcomes, from H1 to T6.
#example Example 3: The same again
A coin is flipped 10 times. Each flip has 2 outcomes: 2 multiplied 10 times by itself is 2¹⁰ = **1,024**.
#example Example 4: Nobody twice
20 people choose a captain and then a helper. For the captain there are 20 ways. Then only 19 people are left: 20 × 19 = **380** ways.
#example Example 5: A part is missing
There are 180 different cakes: 12 kinds, 3 sizes and some colors. 12 × 3 = 36, and 180 ÷ 36 = 5 colors.
#example Example 6: A rule for the first digit
A code has 3 different digits from 1 to 9. How many codes start with an even digit?
1. First digit: 2, 4, 6 or 8. That is 4 ways.
2. Second digit: 8 of the 9 digits are left.
3. Third digit: 7 are left.
4. 4 × 8 × 7 = **224** codes.
Begin with the place that has the rule.
#watch Watch out
Do not add the outcomes. 13 colors and 2 sizes make 26 kites, not 15.
#check Check yourself
Draw a small tree with 2 and 3 branches. Count the ends: 2 × 3 = 6.
#sum Remember
- Every one goes with every other one: multiply.
- The same event again: multiply the same number again.
- Nobody twice: one less each time.
- A part is missing: divide.`,
  sc: `
# List them in order
Each outcome of a compound event has a part from each event. H4 means heads and a 4. To find **all** of them, go in order.
#example Example 1: A list
A, B or C, and then 7, 8 or 9: A7, A8, A9, B7, B8, B9, C7, C8, C9. That is 3 × 3 = 9 outcomes.
#example Example 2: A table of sums
Two spinners show 10, 20, 30 and 10, 20, 30. The sums are 20, 30, 40, and 30, 40, 50, and 40, 50, 60. The sum 40 stands in **3** cells. So it has 3 outcomes.
#example Example 3: Red and blue
Two cubes are rolled. A red 2 with a blue 5 is not the same as a red 5 with a blue 2. These are two outcomes with the sum 7.
#example Example 4: Which event has more?
For two cubes, the sum 7 has 6 outcomes: 1 and 6, 2 and 5, 3 and 4, and each one also the other way around. The sum 12 has only one. So 7 is more likely.
#example Example 5: The order does not matter
2 of 20 players are picked for a team. 20 × 19 = 380 counts each pair twice: Ana and Ben, and Ben and Ana. So there are 380 ÷ 2 = **190** pairs.
#example Example 6: Two of the same kind
In a room there are 15 students and 13 teachers. Two of these people are picked. How many pairs have two students or two teachers?
1. Two students: 15 × 14 ÷ 2 = 105 pairs.
2. Two teachers: 13 × 12 ÷ 2 = 78 pairs.
3. Together: 105 + 78 = **183** pairs.
#watch Watch out
Ask each time: does the order matter? President and helper: yes. A team of two: no.
#check Check yourself
Test your way with 3 people: A, B, C. There are 3 pairs, and 3 × 2 ÷ 2 = 3. Right.
#sum Remember
- Go in order: take the first part, and put every second part with it.
- In a table, each cell is one outcome.
- If the order does not matter, divide by 2.`,
  pc: `
# Two things happen
For a compound event, you can count: outcomes that fit ÷ all outcomes. Or you can **multiply** the probabilities, if the first event does not change the second one.
#example Example 1: Twice
The probability to win is 3/11. Winning twice: 3/11 × 3/11 = **9/121**.
#example Example 2: This and that
A coin shows heads, and a card from 1 to 20 shows a multiple of 7. 7 and 14 fit, so it is 2/20 = 1/10. Together: 1/2 × 1/10 = **1/20**.
#example Example 3: Count in a table
Two number cubes have 36 outcomes. The sum 7 comes 6 times. 6/36 = 1/6.
#example Example 4: Two ways
A bag has 1 red and 9 blue marbles. You take one, put it back, and take one again. One of each color can come in two ways:
- red, then blue: 1/10 × 9/10 = 9/100
- blue, then red: 9/10 × 1/10 = 9/100
Together: 18/100 = **9/50**.
#example Example 5: At least once
The probability to win is 1/10. You play twice. Not at all: 9/10 × 9/10 = 81/100. So at least one win: 1 − 81/100 = **19/100**.
#example Example 6: Two different bags
Bag A has 3 red and 8 blue marbles. Bag B has 1 red and 9 blue ones. You take one marble from each bag. What is the probability of two different colors?
1. Red from A, blue from B: 3/11 × 9/10 = 27/110.
2. Blue from A, red from B: 8/11 × 1/10 = 8/110.
3. Add the two ways: 35/110 = **7/22**.
#watch Watch out
"And then": multiply. "This way or that way": add.
#check Check yourself
Same colors: 3/11 × 1/10 + 8/11 × 9/10 = 75/110. With the 35/110 for different colors, that makes 110/110 = 1. It fits.
#sum Remember
- Both happen: multiply.
- Two ways: add them.
- At least once: 1 minus "not at all".
- The probability of two things together is smaller than each one alone.`,
  sm: `
# Copy it with something simple
A **simulation** copies a real situation with a coin, a cube, a spinner, cards or random digits.
1. The probability must be the same.
2. The number of tries must fit, too.
3. Repeat it many times, and count.
#example Example 1: What fits?
- 1/2: a coin
- 1/3 or 1/6: a number cube
- 1/10, 30% or 0.9: the digits from 0 to 9
#example Example 2: Digits
A bird sings on 90% of all mornings. The digits 0 to 8 mean that it sings, and 9 means that it does not. **9 of 10** digits fit. Do not forget the 0.
#example Example 3: Five games
A team wins half of its games. For 5 games, flip a coin 5 times. That is **one** repeat. Then do it again, 100 times or more.
#example Example 4: Read the results
In 200 repeats, the team won at least 4 games 38 times. So the probability is about 38/200, and that is 19%.
#example Example 5: Cards
A bus is late on 9 of 45 days. That is 1/5. Take the cards 1 to 5, and the 1 means "late". You can also take 1 to 20, and 1 to 4 mean "late".
#example Example 6: From the digits to a prediction
A player hits 80% of all free throws. In a simulation, the lowest digits mean a hit, beginning with 0. Each group stands for 2 free throws: 47, 90, 13, 88, 05, 29, 61, 70, 98, 34. In about how many of 300 games does the player hit both?
1. 80% are 8 of 10 digits: 0 to 7 mean a hit. 8 and 9 mean a miss.
2. Both digits must fit: 47, 13, 05, 61, 70 and 34. That is 6 of 10 groups, 60%.
3. 60% of 300 games is **180** games.
#watch Watch out
0 is a digit, too. From 0 to 7 there are 8 digits, not 7.
#check Check yourself
Count the outcomes that mean "yes", and divide by all. Is it the same probability as in the story?
#sum Remember
- The same probability, and the right number of tries.
- One repeat copies the whole situation once.
- Result: how often it came ÷ all repeats.
- More repeats give a better estimate.`,
}, {
  ep: { "Example 2: From a table": { kind: "freq", head: ["Color", "Spins"], rows: [["Red", 90], ["Blue", 120], ["Green", 90]] } as CountPic, "Example 3: Compare the two": wheel("RBG") },
  cd: { "Example 2: From data": { kind: "freq", head: ["Pet", "Number"], rows: [["Cat", 23], ["Dog", 40], ["Bird", 37]] } as CountPic },
  sc: { "Example 1: A list": { kind: "otree", a: ["A", "B", "C"], b: ["7", "8", "9"], outs: true } as CountPic, "Example 2: A table of sums": { kind: "ogrid", op: "+", a: [10, 20, 30], b: [10, 20, 30] } as CountPic },
});
