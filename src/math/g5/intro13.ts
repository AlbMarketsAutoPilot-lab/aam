// Grade 5 Topic 13: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import { lesson } from "../intro";

export const INTRO13 = {
  "13.1.1": lesson(`
# Which step comes first?
Look at 13 + 2 × 11. Is it 15 × 11, or 13 + 22? Everyone must get the same value. So there are rules for the order:
1. Work inside parentheses ( ). If there are brackets [ ] around them, do the inside ones first, then the brackets.
2. Multiply and divide, from left to right.
3. Add and subtract, from left to right.
So 13 + 2 × 11 = 13 + 22 = **35**.
#example Example 1: Left to right, for equal partners
× and ÷ are equal partners. The one on the left goes first: 66 ÷ 11 × 13 = 6 × 13 = **78**.
+ and − are equal partners, too: 90 − 44 + 11 = 46 + 11 = **57**. It is not 90 − 55.
#example Example 2: With parentheses
(13 + 22) ÷ 7 × 11: first 13 + 22 = 35. Then 35 ÷ 7 = 5. Then 5 × 11 = **55**.
#example Example 3: With brackets
2 × [70 − (13 + 22)]: first 13 + 22 = 35. Then 70 − 35 = 35. Then 2 × 35 = **70**.
#example Example 4: A blank
___ × (4 + 9) = 143. The group is 13. Which number times 13 is 143? It is 143 ÷ 13 = **11**.
#example Example 5: Blanks with an equal sign in the middle
14 + 6 × 11 = 100 − ___ × 2. What is missing?
1. Work out the side that has no blank: 14 + 66 = 80.
2. So 100 − ___ × 2 must be 80, too. The part after the minus sign is 100 − 80 = 20.
3. ___ × 2 = 20. The blank is **10**.
Check: 100 − 10 × 2 = 100 − 20 = 80. Both sides are 80.
The equal sign does not mean "now comes the answer". It means: both sides have the same value.
#watch Watch out
Do not simply go from left to right. In 13 + 2 × 11 the left step would give 15 × 11 = 165, and that is much too great.
#check Check yourself
Write one line for each step, and copy everything that you have not used yet. So nothing gets lost.
#sum Remember
- Parentheses first, then brackets.
- Then × and ÷, from left to right.
- Then + and −, from left to right.`),
  "13.1.2": lesson(`
# Find the mistake
Everybody makes mistakes. Good thinkers know how to find them. These happen most often:
- Adding or subtracting before multiplying or dividing.
- Skipping the parentheses.
- Multiplying before dividing, when the ÷ is on the left.
- Adding before subtracting, when the − is on the left.
#example Example 1: Too early
Ben writes 14 + 11 × 3 = 75. He added first: 25 × 3. Right is 14 + 33 = **47**.
#example Example 2: Not from left to right
Eva writes 88 − 22 + 11 = 55. She added 22 and 11 first. But the − is on the left: 66 + 11 = **77**.
#example Example 3: Line by line
Each line must have the same value as the line before it.
- (31 − 9) ÷ 11 + 13 × 2
- Line 1: 22 ÷ 11 + 13 × 2
- Line 2: 2 + 13 × 2
- Line 3: 15 × 2
- Line 4: 30
Line 3 has the first mistake: 13 × 2 comes first, and 2 + 26 = **28**. Line 4 is worked out right, but it follows from a wrong line.
#example Example 4: Back from a wrong answer
Ben works out 11 + ___ × 4, but he only goes from left to right. He gets 100. What is the right value?
1. Ben's last step was × 4. Before it he had 100 ÷ 4 = 25.
2. His first step was 11 + ___ = 25. So the blank is 14.
3. Now do it in the right order: 14 × 4 = 56, and 11 + 56 = **67**.
A wrong answer can tell you a lot, if you know how the mistake was made.
#example Example 5: When is left to right fine?
In 13 × 2 + 11 the × is on the left anyway. So going from left to right gives the right value, 37.
#watch Watch out
Two people with different answers cannot both be right. But both can be wrong!
#check Check yourself
Do not only look at the last number. Work the expression out yourself, and then compare it line by line.
#sum Remember
- Look for the first wrong line.
- An expression has only one value.
- Say what the mistake was, not only that there is one.`),
  "13.1.3": lesson(`
# Same numbers, other groups
Parentheses show which numbers belong together and what comes first. Move them, and the value can change:
- 11 × 4 + 13 = 57
- 11 × (4 + 13) = **187**
#example Example 1: Parentheses that change nothing
(11 × 4) + 13 is 57, too. The multiplication comes first anyway. So these parentheses are not needed.
#example Example 2: Make it true
88 ÷ 4 + 7 × 2 = 16. Where do the parentheses go? Try one place after the other:
- 88 ÷ (4 + 7) × 2 = 8 × 2 = 16. That is it!
- (88 ÷ 4 + 7) × 2 = 29 × 2 = 58. No.
#example Example 3: Multiply a group
11 × (20 + 4) is 11 × 24. It is the same as 11 × 20 + 11 × 4 = 220 + 44 = **264**. The 11 multiplies every number in the group. 11 × 20 + 4 would be only 224.
#example Example 4: The greatest value
Put one pair of parentheses into 14 + 2 × 11 + 5. How great can the value get?
Ask: what does a big number do? It should be multiplied. Try the places:
- (14 + 2) × 11 + 5 = 16 × 11 + 5 = **181**
- 14 + 2 × (11 + 5) = 14 + 32 = 46
- (14 + 2 × 11) + 5 = 41: that changes nothing.
The greatest value is the first one. The 11 multiplies the whole sum 14 + 2.
For the least value, think the other way: take away as much as you can, or divide by a big group.
#watch Watch out
With a − before the parentheses, everything inside is taken away: 50 − (13 + 11) = 26, but 50 − 13 + 11 = 48.
#check Check yourself
Write down the value next to each place. Then you can compare them without guessing.
#sum Remember
- Parentheses come first.
- Around a step that comes first anyway, they change nothing.
- To find the best place, try all of them in order.`),
  "13.2.1": lesson(`
# Words and signs
An expression has numbers and signs, but no equal sign. These words belong to the signs:
- +: sum, plus, more than, increased by, together
- −: difference, minus, less than, decreased by, take away
- ×: product, times, double, groups of
- ÷: quotient, divided by, split into equal parts, half of
#example Example 1: The order of the numbers
"The difference of 70 and 13" is 70 − 13. But "13 less than 70" is also 70 − 13. The words "less than" turn the numbers around.
"Subtract 13 from 70" turns them around, too.
For + and × the order does not matter. For − and ÷ it does!
#example Example 2: A part OF a number
"1/3 of 66" means 1/3 × 66. It is the same as 66 ÷ 3 = **22**.
"One tenth of 14" is 14 ÷ 10 = **1.4**.
#example Example 3: A story
A rope of 91 feet is cut into 7 equal pieces. How long is one piece? Equal parts: 91 ÷ 7.
Ben has 91 stamps, 7 more than Eva. How many does Eva have? The word "more" is there, but Eva has fewer: 91 − 7.
#example Example 4: One number leads to the next one
Number A is one tenth of 64. Number B is 2.7 more than number A. What is number B?
1. Number A: 64 ÷ 10 = 6.4.
2. Number B: 6.4 + 2.7 = **9.1**.
You need number A first, even if the question does not ask for it. Write each one down with its name.
#watch Watch out
Do not look for one word only. Read the whole sentence and ask: who has more, and what is split?
#check Check yourself
Say your expression in words again. Is it the same as in the question?
#sum Remember
- "Less than" and "subtract from" turn the numbers around.
- A fraction OF a number means multiply.
- In a story, think about what happens, not only about the words.`),
  "13.2.2": lesson(`
# Two steps in one line
Words can hide two operations. Ask: which one comes first?
"The sum of 13 and 22, times 4": first the sum, then times 4. Adding must come first, so it needs parentheses: (13 + 22) × 4 = **140**.
#example Example 1: No parentheses needed
"70 minus the product of 11 and 3": first the product. Multiplying comes first anyway: 70 − 11 × 3 = **37**.
#example Example 2: Listen for the group
"The sum of", "the difference of", "the product of" always name two numbers that belong together. Draw a ring around them in your mind: 6 times (the difference of 31 and 9) is 6 × (31 − 9).
#example Example 3: Two ways to write it
6 × (31 − 9) means: 6 groups of 31 − 9. You can also write 6 × 31 − 6 × 9. Both are 132.
#example Example 4: Words for an expression
(44 + 22) ÷ 6 can be read: "add 44 and 22, then divide by 6", or "the sum of 44 and 22, divided by 6".
#example Example 5: Go back
5 times the sum of 13 and a number is 120. What is the number?
1. The last step was "times 5". Undo it: 120 ÷ 5 = 24. That is the sum.
2. 13 + a number = 24. Undo it: 24 − 13 = **11**.
3. Check: 13 + 11 = 24, and 5 × 24 = 120.
To go back, start with the last step and always do the opposite: ÷ for ×, − for +.
#watch Watch out
"Add 9 to 13, then multiply by 4" is not 13 + 9 × 4. There the multiplication would come first.
#check Check yourself
Which step would you do first in your expression? It must be the step that the words name first.
#sum Remember
- Adding or subtracting comes first? Use parentheses.
- "The sum of" and "the difference of" name one group.
- To go back, undo the last step first.`),
  "13.2.3": lesson(`
# From a story to an expression
An expression can tell a whole story in one line. Do not work it out yet. Only write down what happens.
- Equal groups: ×
- Sharing or packing: ÷
- Putting together: +
- Taking away: −
A van brings 14 boxes with 33 apples each. 27 apples are bad. Good apples: 14 × 33 − 27.
#example Example 1: When do you need parentheses?
A shop has 41 red and 25 blue pens. They go into cups of 6. First all the pens, then the cups: (41 + 25) ÷ 6.
Without parentheses, only the 25 blue pens would be divided.
#example Example 2: Less for each
A cap costs $23. Today every cap is $4 cheaper. Ben buys 13 caps: 13 × (23 − 4). In 13 × 23 − 4, only one cap would be cheaper.
#example Example 3: Two right ways
6 boxes have 13 big and 21 small shells each. You can write 6 × (13 + 21), or 6 × 13 + 6 × 21. Both give all the shells.
#example Example 4: Two groups that belong together
20 adults and 14 children go on a trip. For each person the train costs $13 and the museum $7. A club pays $90 of it. What do the others pay?
1. All the people: 20 + 14.
2. The cost for one person: 13 + 7.
3. Each person has the whole cost. So multiply the two groups: (20 + 14) × (13 + 7).
4. The $90 are taken off once, at the end: (20 + 14) × (13 + 7) − 90.
If the 90 stood inside the parentheses, every person would get $90.
#watch Watch out
A number that happens only once must not stand in a group that is multiplied.
#check Check yourself
Point to each part of your expression. Can you say what it counts: people, dollars, boxes?
#sum Remember
- What do I need first? Put it in parentheses if it adds or subtracts.
- "For each" usually means ×.
- Once or every time? Look at it closely.`),
  "13.3.1": lesson(`
# Compare without calculating
Look at these two: 4 × (713 + 58) and 713 + 58. You do not have to work them out. The same group 713 + 58 is in both. The first one has 4 of these groups. So it is 4 times as large.
- 4 × the group: 4 times as large
- the group ÷ 4: 1/4 as large
- the group + 4: only 4 more
- the group − 4: only 4 less
#example Example 1: How many groups more?
13 × (713 + 58) has 13 groups, and 11 × (713 + 58) has 11 groups. The first one is greater by 2 groups: 2 × (713 + 58).
#example Example 2: Only the end is different
7 × (713 + 58) + 30 and 7 × (713 + 58) + 12 have the same product. So the first one is greater by 30 − 12 = **18**.
And with 7 × (713 + 58) − 12? Then one is 30 above the product, and the other one is 12 below it. They are 30 + 12 = **42** apart.
#example Example 3: In words
Eva has 713 + 58 points. Ben has 2 × (713 + 58) − 15 points. So Ben has 15 points less than twice as many as Eva.
#example Example 4: The group from the difference
The same number is in both blanks: 9 × (___ + 14) and 7 × (___ + 14). The first one is 68 greater. What is the number?
1. How many groups more? 9 − 7 = 2.
2. Two groups are 68, so one group is 68 ÷ 2 = 34.
3. The group is ___ + 14. So the blank is 34 − 14 = **20**.
Check: 9 × 34 = 306 and 7 × 34 = 238. The difference is 68.
#watch Watch out
4 × 713 + 58 is not 4 times as large as 713 + 58. Only 713 is multiplied there.
#check Check yourself
Put a small group, such as 2 + 3, in the place of the big one. Is your answer still right?
#sum Remember
- Find the group that is the same.
- × means times as large, + means more.
- Compare the numbers of groups.`),
  "13.4.1": lesson(`
# Plan before you calculate
A long story needs a plan. Read the question at the end first. Then go back: what do you need for it?
A hall has 13 rows of 24 chairs. 42 chairs are free. Each guest pays $5. How much money is that?
1. All the chairs: 13 × 24 = 312.
2. The guests: 312 − 42 = 270.
3. The money: 270 × 5 = **1,350** dollars.
#example Example 1: Write down what each number means
Do not write only 312. Write "312 chairs". So you will not mix up chairs, guests, and dollars.
#example Example 2: Something is left over
A baker has 200 eggs and needs 13 for each cake. 200 ÷ 13 is 15, and 5 eggs are left. So 15 cakes can be made, and not 16.
For buses it is the other way: the people who are left need one more bus.
#example Example 3: Save and buy
Ben has $31 and saves $14 every week. He wants a bike for $185. 185 − 31 = 154 dollars are missing. 154 ÷ 14 = **11** weeks.
#example Example 4: Go back from the change
Eva buys 4 lamps for $21 each and 11 candles. She pays with $120 and gets $3 back. What does one candle cost?
1. What did she spend? 120 − 3 = 117 dollars.
2. The lamps: 4 × 21 = 84 dollars.
3. All the candles: 117 − 84 = 33 dollars.
4. One candle: 33 ÷ 11 = **3** dollars.
Check it forward: 84 + 33 = 117, and 120 − 117 = 3.
#watch Watch out
Do not stop too early. The number after one step is often not the answer.
#check Check yourself
Put your answer into the story and read it again from the beginning. Does everything fit?
#sum Remember
- Read the question first.
- One step, one number, one word for it.
- To find a price, take away everything else that was paid.`),
  "13.4.2": lesson(`
# One expression for the whole story
All the steps of a story can stand in one expression.
13 children and 9 adults pay $14 each for a boat trip. They get $20 back. (13 + 9) × 14 − 20 tells all of it. Its value is 22 × 14 − 20 = 308 − 20 = **288**.
#example Example 1: What does each part tell?
- 13 + 9: all the people
- (13 + 9) × 14: the dollars that all of them pay
- − 20: what they get back
#example Example 2: Is the expression right?
Somebody writes 13 + 9 × 14 − 20. There the adults pay, and the children do not. Without parentheses it is another story.
#example Example 3: One thing changes
Now each person pays $3 more. Which number changes? Only the 14. The new expression is (13 + 9) × (14 + 3) − 20.
It is not (13 + 9) × 14 + 3 − 20. There only one person would pay more.
#example Example 4: Two things change
(40 + 26) ÷ 6 is the number of cars for 40 children and 26 adults, with 6 people in each car. Now 22 more people come, and 2 more people fit into each car. How many cars are needed?
1. The people: 40 + 26 + 22 = 88.
2. In each car: 6 + 2 = 8.
3. The new expression: (40 + 26 + 22) ÷ (6 + 2) = **11** cars.
Both groups need parentheses, because adding must come before dividing.
Before, it was 66 ÷ 6 = 11 cars, too. More people came, but more fit into each car.
#watch Watch out
Find the number that changes, and change it at its own place. Do not hang a new number on the end.
#check Check yourself
Read the new expression aloud, part by part. Does it tell the new story?
#sum Remember
- Each part of the expression has a meaning.
- Put in parentheses what must be added or subtracted first.
- When the story changes, change the right number.`),
  "13.4.3": lesson(`
# Choose the operation
Big numbers look hard. But first you only need to know which operation fits. Put small numbers into the story: then you see it.
#example Example 1: More or fewer?
On Sunday 61,400 people came to a fair. That was 8,700 fewer than on Saturday. Who has more? Saturday has. So add: 61,400 + 8,700 = **70,100**.
The word "fewer" does not always mean subtract!
#example Example 2: Times as many
A town has 4,290 trees. That is 13 times as many as the school has. The school has fewer: 4,290 ÷ 13 = **330**.
#example Example 3: Something is left over
1,400 balls go into boxes of 33. 1,400 ÷ 33 is 42, and 14 balls are left.
- How many boxes are full? 42.
- How many boxes are needed for all the balls? 43.
- How many balls are left over? 14.
The same division gives three answers. The question decides.
#example Example 4: A number you do not need
A school that is 90 years old buys 14 tables for $215 each. 14 × 215 = **3,010** dollars. The 90 years do not matter.
#example Example 5: Four steps
A ship has 11 decks with 140 beds each. 290 beds are empty. All the guests go to dinner at tables for 12. How many tables are needed?
1. All the beds: 11 × 140 = 1,540.
2. The guests: 1,540 − 290 = 1,250.
3. 1,250 ÷ 12 is 104, and 2 guests are left.
4. These 2 need a table, too. So **105** tables are needed.
#watch Watch out
Do not round down when people or things would be left behind.
#check Check yourself
Estimate with round numbers: 1,200 ÷ 12 = 100. So 105 can be right, and 15 or 1,050 cannot.
#sum Remember
- Who has more? Then choose + or −.
- Left over: leave it out, or take one more? Read the question.
- Estimate at the end.`),
};
