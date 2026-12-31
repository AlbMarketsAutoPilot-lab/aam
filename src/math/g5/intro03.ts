// Grade 5 Topic 3: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

/** an area model of 36 × 74 and the like: the tops, the sides and the parts (null is a question mark) */
const area = (top: number[], left: number[], show: (number | null)[], more: object = {}): CountPic => ({ kind: "amodel", top, side: left[0] + left[1], left, show, wide: true, ...more });

export const INTRO3 = {
  // ---- 3.1.1 ----
  pt: lesson(`
# Small facts, big products
Do you know 4 × 9? Then you also know 40 × 900, and even 400 × 90,000. You need no long work for them. You need one basic fact and a good eye for zeros. This is useful whenever numbers get big: seats in stadiums, people in cities, stars in the sky.
# Watch the pattern grow
- 4 × 9 = 36
- 4 × 90 = 360
- 4 × 900 = 3,600
- 40 × 900 = 36,000
Look at one step at a time. 90 is 10 times as great as 9, so the product is 10 times as great, too. A number that is 10 times as great gets one more zero at its end. So every zero at the end of a factor puts one more zero at the end of the product.
# The method
1. Cover the end zeros and find the basic fact.
2. Count the end zeros of both factors together.
3. Write the basic product, and then all those zeros.
#example Example 1: Zeros in both factors
What is 80 × 7,000?
1. The basic fact: 8 × 7 = 56.
2. The zeros: one in 80 and three in 7,000. That is four.
3. 56 and four zeros: **560,000**.
#example Example 2: The fact has a zero of its own
What is 50 × 600?
1. The basic fact: 5 × 6 = 30. It ends in a zero already. That zero belongs to 30.
2. The factors have one zero and two zeros. That is three.
3. 30 and three more zeros: **30,000**. The product ends with four zeros: three from the factors and one from the fact.
#example Example 3: Powers of ten
What is (3 × 10²) × (7 × 10³)?
1. 10² is 100 and 10³ is 1,000. The exponent tells the number of zeros.
2. The basic fact: 3 × 7 = 21.
3. Two zeros and three zeros are five zeros: 21 × 10⁵ = **2,100,000**.
So the same number can be written in two ways: 300 × 7,000 or 21 × 10⁵.
#example Example 4: Two products are equal
What number makes this true? 20 × 9,000 = 60 × ___
1. Find the side you know: 20 × 9,000 = 180,000.
2. Now 60 times something is 180,000. The basic fact is 6 × 3 = 18.
3. 180,000 has four zeros after 18. The 60 gives one of them, so the other factor needs three: **3,000**.
4. Check: 60 × 3,000 = 180,000.
#watch Watch out
- 5 × 6 = 30, 4 × 5 = 20, 5 × 8 = 40: such facts bring a zero of their own. Do not lose it, and do not count it as a zero of a factor.
- More zeros can beat a greater fact. 20 × 3,000 is 60,000, but 90 × 90 is only 8,100.
#check Check yourself
Count again: the zeros of the factors, plus the zero of the fact if it has one. The product must end with exactly that many zeros. For a missing factor, put your number into the blank and multiply.
#sum Remember
- Basic fact first, then the zeros of both factors.
- One factor 10 times as great: the product is 10 times as great, too.
- A zero of the basic fact stays, in addition to the others.`),

  // ---- 3.1.2 ----
  ez: lesson(`
# Zeros at the end make it easy
23 × 400 looks like hard work. It is not! 400 is 4 hundreds. So 23 × 400 is 23 × 4 hundreds, and that is 92 hundreds. You multiply small numbers, and the zeros only tell how big the pieces are.
# The method
1. Leave out the zeros at the end of both factors.
2. Multiply what is left.
3. Write all the zeros you left out at the end of the product.
#example Example 1: One factor ends in zeros
What is 23 × 400?
1. Leave out two zeros: 23 × 4 = 92.
2. Write the two zeros again: **9,200**.
Leaving out two zeros made the product 100 times as small. Multiplying 92 by 100 repairs it.
#example Example 2: Both factors end in zeros
What is 70 × 1,800?
1. Leave out one zero and two zeros: 7 × 18 = 126.
2. Write three zeros: **126,000**.
#example Example 3: Numbers that are friends
Some numbers make 100 or 1,000 together. Keep these in your head:
- 25 × 4 = 100
- 50 × 2 = 100
- 125 × 8 = 1,000
Now look at 25 × 17 × 40. Multiplication lets you change the order, so take the friends first.
1. 25 × 40 = 1,000
2. 17 × 1,000 = **17,000**
It works backward, too. If 25 × ___ × 40 = 17,000, find 25 × 40 = 1,000 first. Then ask: what times 1,000 is 17,000?
#example Example 4: Move a zero
30 × 500 and 300 × 50 are the same: 15,000. One factor became 10 times as great and the other 10 times as small. The two changes cancel each other. So a zero may move from one factor to the other.
#example Example 5: How much greater?
How much greater is 60 × 2,500 than 60 × 2,100?
1. Both products count groups in the same way: 60 times. Only the other factor changes.
2. It is 400 greater, because 2,500 − 2,100 = 400.
3. 60 times 400 more is 60 × 400 = **24,000**.
#watch Watch out
- 25 × 4 = 100 has zeros of its own. For 250 × 40, leave out two zeros, find 100, and write two more: 10,000. That is four zeros.
- Only zeros at the end may be left out. The zero in 305 stands between digits and must stay.
#check Check yourself
To check a product, ask two questions. Is the small multiplication right? Is the number of zeros right? In 40 × 1,200 = 4,800 the fact 4 × 12 = 48 is right, but 40 and 1,200 have three zeros, so it must be 48,000.
#sum Remember
- Leave out the end zeros, multiply, write them all again.
- Look for friends: 25 and 4, 50 and 2, 125 and 8.
- A zero can move from one factor to the other, and the product stays.`),

  // ---- 3.1.3 ----
  ew: lesson(`
# Big stories, small facts
Stories about factories, farms and stadiums have big numbers. Often these numbers end in zeros. Then the multiplication is easy, and you can keep your mind on the story: what is happening, and what is asked?
# Equal groups
Many of these stories have equal groups: boxes with the same number of cups, rows with the same number of seats. Then
the number of groups × the number in each group = the number in all.
Before you multiply, say it in words: "There are 30 boxes, and in each one there are 800 cups."
#example Example 1: One multiplication
A shop gets 30 boxes. Each box holds 800 cups. How many cups is that in all?
1. 30 groups of 800: multiply.
2. 3 × 8 = 24, and the factors have three zeros.
3. 30 × 800 = **24,000** cups.
Money works in the same way. 50 games at $300 each cost 50 × 300 = 15,000 dollars.
#example Example 2: Three numbers
A bakery fills 200 trays a day. Each tray holds 30 cookies. How many cookies is that in 40 days?
1. One day first: 200 × 30 = 6,000 cookies.
2. Then 40 days: 6,000 × 40 = **240,000** cookies.
#example Example 3: The groups are known, and the total, too
A stadium has 32,000 seats in 40 rows. Every row has the same number of seats. How many seats are in each row?
1. Here the total is known. A factor is missing: 40 × ___ = 32,000.
2. 4 × 8 = 32. 32,000 has three zeros, and 40 gives one of them.
3. So two zeros are left: **800** seats.
#example Example 4: How many are still missing?
A machine fills 60 bags every hour. Each bag holds 70 nuts. A market orders 50,000 nuts. How many nuts are still missing after 5 hours?
1. One hour: 60 × 70 = 4,200 nuts.
2. Five hours: 4,200 × 5 = 21,000 nuts.
3. Still missing: 50,000 − 21,000 = **29,000** nuts.
The question did not name the steps. A good way to find them is to ask, "What must I know first?" To know what is missing, you must know what is ready. To know that, you must know one hour.
#watch Watch out
- Do not add groups and things: 30 boxes and 800 cups are not 830 of anything.
- "How many more" compares two totals. Find both totals, then subtract.
- With three numbers, no one may be forgotten. One day is not the answer for 40 days.
#check Check yourself
Put your answer into the story. Is it much more than what is in one group? For a missing factor, multiply back. And count the zeros once more.
#sum Remember
- Equal groups: multiply.
- Total known, groups known: find the missing factor.
- In a longer story, ask what you must know first.`),

  // ---- 3.2.1 ----
  es: lesson(`
# Nearly right is often enough
Sometimes nobody needs the exact product. "About 24,000 people" is a fine answer for a newspaper. And even when you need the exact product, an estimate made before tells you whether it can be right. So estimating is a tool you use all your life.
# Round to the greatest place
The greatest place is the place of the first digit. In 362 it is the hundreds, in 7,129 the thousands, in 58 the tens. Look at the digit after it: 5 or more means up, 4 or less means down.
- 362 becomes 400, because 6 is 5 or more.
- 7,129 becomes 7,000, because 1 is 4 or less.
- 58 becomes 60.
Now only one digit in each number is not zero, and you can multiply in your head.
#example Example 1: Estimate a product
Estimate 362 × 58.
1. 362 is about 400, and 58 is about 60.
2. 400 × 60 = **24,000**.
#example Example 2: Between which numbers?
Rounding both factors down gives a product that is too small. Rounding both up gives one that is too great. The exact product is between them.
1. Down: 300 × 50 = 15,000.
2. Up: 400 × 60 = 24,000.
3. So 362 × 58 is between 15,000 and 24,000.
# More or less than the exact product?
In example 1 both factors became greater. So the estimate is more than the exact product. When both factors become smaller, the estimate is less. For 713 × 42, for example, 700 × 40 is less than the exact product.
#example Example 3: Compatible numbers
Compatible numbers are numbers that fit together well. For 247 × 39 you can round to 200 × 40. But 250 is much closer to 247, and 250 × 40 is easy, because 25 × 4 = 100.
247 × 39 is about 250 × 40 = **10,000**.
Good compatible numbers are 125, 150, 175 and so on, always 25 farther, together with tens.
#example Example 4: Work backward
Someone rounds both factors of 487 × ___ to their greatest place and gets 15,000. Which number can the blank be: 24, 33 or 38?
1. 487 rounds to 500.
2. 500 × 30 = 15,000, so the blank must round to 30.
3. 24 rounds to 20, and 38 rounds to 40. Only **33** rounds to 30.
#watch Watch out
- Round 362 to 400, not to 360. The greatest place is the hundreds.
- Do not forget zeros: 400 × 60 has three of them.
- An estimate is not a mistake when it differs from the exact product. It only must be near.
#check Check yourself
Is each rounded number the nearest one? 362 is 38 away from 400 but 62 away from 300, so 400 is right. Then count the zeros of the product.
#sum Remember
- Round each factor to its greatest place, then multiply.
- Both up: more than the exact product. Both down: less.
- Compatible numbers may be closer, and they are easy, too.`),

  // ---- 3.2.2 ----
  ep: lesson(`
# The little word "about"
"About how many?" and "about how much?" are an invitation: you may round! A story with ugly numbers turns into a story with nice numbers. The plan stays the same as with exact numbers. Only the calculation gets easy.
# The method
1. Read the story and find out what must be done: multiply, add, subtract.
2. Round each number to its greatest place.
3. Do the plan with the rounded numbers.
#example Example 1: About how many?
A garden has 612 rows of 38 plants. About how many plants is that?
1. Equal groups: multiply.
2. 612 is about 600, and 38 is about 40.
3. 600 × 40 = **24,000** plants.
#example Example 2: Is it enough?
A ferry makes 31 trips and takes 88 people on each trip. 1,900 people are waiting. Is there room for everyone?
1. About 30 × 90 = 2,700 people can ride.
2. 2,700 is much more than 1,900. Yes, there is room.
When the estimate is very close to the number you need, it cannot decide. Then you must work exactly.
#example Example 3: About how many boxes?
A school needs about 28,000 sheets of paper. One pack holds 412 sheets. About how many packs is that?
1. 412 is about 400.
2. Now ask: 400 × ___ = 28,000. The fact is 4 × 7 = 28.
3. 28,000 has three zeros, and 400 gives two. So one zero is left: **70** packs.
#example Example 4: Two costs, then what is left
A club has $20,000. It buys 28 tents at $319 each and 42 lamps at $98 each. About how much money is left?
1. Tents: about 30 × 300 = 9,000 dollars.
2. Lamps: about 40 × 100 = 4,000 dollars.
3. Together: 9,000 + 4,000 = 13,000 dollars.
4. Left: 20,000 − 13,000 = **7,000** dollars.
# Too much or too little?
Look at which way you rounded. In a story with 287 boxes of 48 pens you may take 300 × 50. Both numbers were rounded up, so the exact number is less than 15,000. If you want to be sure that your money is enough, round prices up. Then the real cost is not greater than your estimate.
#watch Watch out
- Round first, then calculate. Do not work out the exact product and round it at the end. That is more work and no estimate.
- 98 rounds to 100 even though it has only two digits: 9 tens and 8 ones are nearly 10 tens.
- In a story with two purchases, both cost money. Do not forget the second one.
#check Check yourself
Say your answer in a sentence: "About 24,000 plants are in the garden." Does that sound possible? Then look at the zeros again. Most mistakes in estimates are lost or extra zeros.
#sum Remember
- Same plan, rounded numbers.
- Both numbers rounded up: the estimate is more than the exact number. Both rounded down: less.
- An estimate near the limit cannot decide.`),

  // ---- 3.3.1 ----
  m1: lesson(`
# One method for every number
You can multiply big numbers by a one-digit number with one method that always works: the standard algorithm. An algorithm is a list of steps that you do in the same way every time. It uses what you know: 47,286 is 6 ones, 8 tens, 2 hundreds, 7 thousands and 4 ten thousands. You multiply each of them, starting with the ones.
# What regrouping means
6 ones times 3 are 18 ones. But only one digit fits in the ones place. 18 ones are 1 ten and 8 ones. So write the 8 and carry the 1 ten to the tens. This is regrouping: 10 of one place become 1 of the next place to the left.
#example Example 1: Step by step
What is 47,286 × 3?
1. Ones: 6 × 3 = 18. Write 8, regroup 1.
2. Tens: 8 × 3 = 24, and 1 more is 25. Write 5, regroup 2.
3. Hundreds: 2 × 3 = 6, and 2 more is 8. Write 8.
4. Thousands: 7 × 3 = 21. Write 1, regroup 2.
5. Ten thousands: 4 × 3 = 12, and 2 more is 14. Write 14.
The product is **141,858**.
In every place there are two actions: first multiply, then add what was regrouped. Never in the other order.
#example Example 2: A zero in the middle
What is 30,615 × 4?
1. Ones: 5 × 4 = 20. Write 0, regroup 2.
2. Tens: 1 × 4 = 4, and 2 more is 6. Write 6.
3. Hundreds: 6 × 4 = 24. Write 4, regroup 2.
4. Thousands: 0 × 4 = 0, and 2 more is 2. Write 2.
5. Ten thousands: 3 × 4 = 12. Write 12.
The product is **122,460**. The zero place is not skipped. It takes the regrouped 2.
# Change the factors
6 is 2 × 3. So a number times 6 is the same as twice the number, times 3: 21,413 × 6 = 42,826 × 3. When one factor becomes half, the other must become twice as great.
#example Example 3: A secret number
A secret number times 6 is 74,058. The same number times 7 is 86,401. What is the secret number times 2?
1. 7 groups are one group more than 6 groups. So the difference is one group: 86,401 − 74,058 = 12,343. That is the secret number!
2. Now multiply: 12,343 × 2 = **24,686**.
# A missing digit
If a digit of the factor is missing, work from the ones. You know which digit the product shows in every place, so try digits until the place fits. Do not forget the regrouped part.
#watch Watch out
- Forgetting the regrouped digit makes the product too small.
- Adding the regrouped digit before you multiply makes it too great. In example 1, 8 + 1 = 9 and 9 × 3 = 27 would be wrong.
#check Check yourself
Estimate. 47,286 is about 50,000, and 50,000 × 3 = 150,000. Our 141,858 is near it. Then look at the ones digit: 6 × 3 ends in 8, and so does the product.
#sum Remember
- Start with the ones and go to the left.
- Multiply, then add the regrouped digit.
- A zero in a factor still holds its place.`),

  // ---- 3.3.2 ----
  w1: lesson(`
# First the story, then the numbers
In these stories one number is big and the other has one digit. You already have a safe method for the multiplication. So the most important work comes before it: find out what the story tells and what it asks.
# Two kinds of multiplication stories
- **Equal groups:** 4 buses with the same number of riders, 6 crates with the same number of apples.
- **Times as many:** a big school has 3 times as many students as a small one.
Both kinds are multiplication. But in the second kind there are two amounts, a small one and a great one. Always ask which one the question wants.
#example Example 1: Equal groups
A ship makes 4 trips. It takes 1,375 people on each trip. How many people is that?
4 × 1,375 = **5,500** people.
#example Example 2: Times as many, and how many more
A village has 2,145 people. A town has 8 times as many. How many more people live in the town?
1. The town: 2,145 × 8 = 17,160 people.
2. How many more? Compare the two: 17,160 − 2,145 = **15,015** people.
You can also think like this: the town is 8 groups and the village is 1 group. The town has 7 groups more, and 7 × 2,145 is 15,015, too.
#example Example 3: Something is taken away
A farm fills 6 crates with 2,418 nuts each and sells 3,500 nuts. How many nuts are left?
1. All nuts: 6 × 2,418 = 14,508.
2. Sold nuts are gone, so subtract: 14,508 − 3,500 = **11,008** nuts.
#example Example 4: One amount leads to the next
In March a website has 1,234 readers. In April it has 5 times as many. In May it has 250 more readers than in April. How many readers does it have in the three months in all?
1. March: 1,234.
2. April: 1,234 × 5 = 6,170.
3. May: 6,170 + 250 = 6,420.
4. In all: 1,234 + 6,170 + 6,420 = **13,824** readers.
"250 more than in April" tells you where to add: to April, not to March. A short list like this one keeps everything in order.
#watch Watch out
- "8 times as many" is not "8 more". 2,145 + 8 would be only 2,153.
- Multiply before you subtract, when the story has several crates. The 3,500 nuts are sold from all of them, not from each one.
- In a story with two prices or two kinds of packs, find each product alone. Then add or compare.
#check Check yourself
Round and go through the story again. In example 3 that is 6 × 2,000 = 12,000, and minus 3,500 it is about 8,500. We rounded down a lot, so 11,008 is fine. An answer like 1,100 or 110,000 could not be right.
#sum Remember
- Equal groups and "times as many": multiply.
- "How many more": subtract at the end.
- Write a short list when one amount leads to the next.`),

  // ---- 3.4.1 ----
  am: lesson(`
# Multiplication as a picture
A rectangle with 36 rows and 74 squares in each row has 36 × 74 squares. Counting them would take hours. But you can cut the rectangle into four parts with easy numbers. That is an area model. It shows why multiplying two-digit numbers works, and later you will meet the same four parts in the standard algorithm.
# Build it
1. Split the factor at the top into tens and ones: 74 is 70 and 4.
2. Split the factor at the side in the same way: 36 is 30 and 6.
3. Each part is its side number times its top number.
4. Add the four parts.
#example Example 1: Four easy parts
What is 36 × 74?
- 30 × 70 = 2,100
- 30 × 4 = 120
- 6 × 70 = 420
- 6 × 4 = 24
2,100 + 120 + 420 + 24 = **2,664**
#example Example 2: Hidden numbers
Here a top number, a side number and a part are hidden. You can find them all.
1. The top: 40 times something is 2,000. 40 × 50 = 2,000, so the top is 50.
2. The side: something times 50 is 150. 3 × 50 = 150, so the side is 3.
3. The hidden part: 3 × 2 = 6.
4. All parts: 2,000 + 80 + 150 + 6 = **2,236**. The model shows 43 × 52.
A part divided by its side gives its top, and a part divided by its top gives its side. Begin where two of the three numbers are known.
#example Example 3: The product is known
A model of 36 × 74 shows the parts 2,100 and 420, and the product is 2,664. How great are the two other parts together?
1. Take away what you have: 2,664 − 2,100 − 420 = 144.
2. The two other parts are the ones column. Its side is all of 36. 36 times something is 144, and that is 4.
#example Example 4: How much greater?
How much greater is 36 × 74 than 36 × 70? Look at the first model. 36 × 70 is the left column. What comes on top of it is the right column: 120 + 24 = 144. So it is 144 greater. That is 36 × 4, four more squares in each of the 36 rows.
#watch Watch out
- 30 × 70 is 3 tens times 7 tens. That is 21 hundreds, not 210. Two zeros!
- Do not multiply only tens by tens and ones by ones. Then two of the four parts are missing.
- The parts of the top row belong to the tens of the side.
#check Check yourself
The part with the tens is always the biggest. The sum must be a bit more than it. Estimate, too: 40 × 70 = 2,800 is near 2,664.
#sum Remember
- Split both factors into tens and ones.
- Four parts: side times top. Then add them all.
- A hidden number can be found by dividing.`, {
    "Example 1: Four easy parts": area([70, 4], [30, 6], [2100, 120, 420, 24]),
    "Example 2: Hidden numbers": area([50, 2], [40, 3], [2000, 80, 150, null], { askTop: 0, askLeft: 1 }),
  }),

  // ---- 3.4.2 ----
  pp: lesson(`
# The model without the picture
The four parts of an area model have a name: partial products. "Partial" means "of a part". You can write them down without drawing anything. That is quicker, and it works in your head for smaller numbers.
# Four partial products
Each place of one factor meets each place of the other:
1. tens times tens
2. tens times ones
3. ones times tens
4. ones times ones
#example Example 1: Find them and add
What is 63 × 28?
1. 60 × 20 = 1,200
2. 60 × 8 = 480
3. 3 × 20 = 60
4. 3 × 8 = 24
5. 1,200 + 480 + 60 + 24 = **1,764**
# The reason: the Distributive Property
63 groups of 28 can be made of 60 groups and 3 groups: 63 × 28 = 60 × 28 + 3 × 28. Nothing is lost and nothing is added. You may split the other factor instead: 63 × 28 = 63 × 20 + 63 × 8. You may even go over it and come back: 63 × 28 = 63 × 30 − 63 × 2. All of these give 1,764.
# Join products again
It works backward, too. 63 × 28 + 63 × 2 is 28 groups and 2 more groups of 63. That is 30 groups: 63 × 30 = **1,890**. When both products have the same factor, add the other factors first.
#example Example 2: One is wrong
A child writes for 45 × 31: 1,200, 40, 15 and 5. Which one is wrong?
1. 40 × 30 = 1,200. Right.
2. 40 × 1 = 40. Right.
3. 5 × 30 = 150. The child wrote 15. This one is wrong: a zero was lost.
4. 5 × 1 = 5. Right.
#example Example 3: Be a detective
A two-digit number is multiplied by 34. Three of the four partial products are 1,500, 200 and 180. What is the whole product?
1. 34 is 30 and 4. Tens times 30 is 1,500, and 50 × 30 = 1,500. So the number has 5 tens.
2. Does it fit? 50 × 4 = 200. Yes.
3. Ones times 30 is 180, and 6 × 30 = 180. So the number is 56.
4. The fourth one: 6 × 4 = 24.
5. 1,500 + 200 + 180 + 24 = **1,904**
#watch Watch out
- 60 × 20 + 3 × 8 is not 63 × 28. Tens times ones and ones times tens are missing.
- In 63 × 20 + 63 × 8 the 63 stands in both parts. 63 × 20 + 8 would add only 8, not 8 groups.
- Tens times tens are hundreds: 60 × 20 has two zeros.
#check Check yourself
Count: are there four partial products? Then work it out in another way. With 63 × 30 = 1,890 and 1,890 − 126 = 1,764 you see that example 1 is right.
#sum Remember
- Each place times each place: four partial products.
- Split one factor, and the other one stays in every part.
- Same factor in two products: join the groups.`),

  // ---- 3.4.3 ----
  m2: lesson(`
# From four products to two rows
Four partial products are safe but long to write. The standard algorithm puts them together in two rows: one row for the ones and one row for the tens. It is the method people have used for hundreds of years, because it is short and always works.
# The two rows
For 86 × 47, split only the second factor: 47 is 40 and 7.
- The ones row is 86 × 7.
- The tens row is 86 × 40.
- Add the two rows.
#example Example 1: Step by step
What is 86 × 47?
1. Ones row: 6 × 7 = 42. Write 2, regroup 4. 8 × 7 = 56, and 4 more is 60. The row is 602.
2. Tens row: write a 0 in the ones place first, because you now multiply by 4 tens. 6 × 4 = 24. Write 4, regroup 2. 8 × 4 = 32, and 2 more is 34. The row is 3,440.
3. Add: 602 + 3,440 = **4,042**.
# Why the 0?
86 × 4 is 344. But the 4 in 47 is not 4. It is 40, ten times as much. So the row must be ten times as great, too: 3,440. The 0 pushes every digit into its right place.
# One group more, ten groups more
86 × 47 means 47 groups of 86. So 86 × 48 is one group more: 4,042 + 86. And 86 × 57 is ten groups more: 4,042 + 860 = 4,902. You need no new long work. Only ask how many groups come or go.
#example Example 2: Digits in the wrong order
Someone wants to find 32 × 15 but writes 32 × 51. How much too great is the product?
1. The wrong product: 32 × 51 = 1,632.
2. The right one: 32 × 15 = 480.
3. The difference: 1,632 − 480 = **1,152**.
There is a shorter way. 51 is 36 more than 15. So there are 36 groups of 32 too many, and 32 × 36 = 1,152.
#example Example 3: Missing digits
□3 × 2□ = 1,161. Which digits are missing?
1. The product ends in 1. 3 times which digit ends in 1? 3 × 7 = 21. So the second box is 7.
2. Now □3 × 27 = 1,161. Try 43: 43 × 27 = 1,161. It fits.
#watch Watch out
- A tens row without its 0 makes the product much too small. 602 + 344 would be only 946.
- One row alone is not the product. 86 × 7 forgets 40 of the 47 groups.
- Regrouped digits belong to their own row. Cross them out before you start the next row.
#check Check yourself
Estimate: 86 × 47 is about 90 × 50 = 4,500, and 4,042 is near it. The number 946 is not. The last digit helps, too: 6 × 7 ends in 2, and so does 4,042.
#sum Remember
- Ones row, tens row with its 0, then add.
- The 0 is there because you multiply by tens.
- One more group changes the product by the whole other factor.`),

  // ---- 3.5.1 ----
  m3: lesson(`
# One more digit, the same two rows
What changes when the first factor has three digits? Nearly nothing! The second factor still has tens and ones, so there are still two rows. Each row is only one step longer.
# The plan
1. Multiply the three-digit number by the ones digit.
2. Write a 0, and multiply the three-digit number by the tens digit.
3. Add the rows.
#example Example 1: Step by step
What is 638 × 47?
1. Ones row, 638 × 7: 8 × 7 = 56, write 6, regroup 5. 3 × 7 = 21, and 5 more is 26, write 6, regroup 2. 6 × 7 = 42, and 2 more is 44. The row is 4,466.
2. Tens row, 638 × 40: write 0. 8 × 4 = 32, write 2, regroup 3. 3 × 4 = 12, and 3 more is 15, write 5, regroup 1. 6 × 4 = 24, and 1 more is 25. The row is 25,520.
3. Add: 4,466 + 25,520 = **29,986**.
If the short number is written first, as in 47 × 638, turn it around. The product stays the same, and the work is easier with the longer number on top.
#example Example 2: Read the rows backward
312 is multiplied by a two-digit number. The ones row is 1,248, and the tens row is 6,240. What is the two-digit number?
1. 312 times which digit is 1,248? Try: 312 × 4 = 1,248. The ones digit is 4.
2. 312 times how many tens is 6,240? 312 × 20 = 6,240. There are 2 tens.
3. The number is **24**.
#example Example 3: Make the numbers first
Use the digits 1, 6 and 0 for the greatest three-digit number and the digits 1 and 3 for the smallest two-digit number. Multiply them.
1. The greatest number has its greatest digit in front: 610.
2. The smallest number has its smallest digit in front: 13.
3. 610 × 3 = 1,830 and 610 × 10 = 6,100. Together: **7,930**.
# Groups again
638 × 48 has one group of 638 more than 638 × 47. So 638 × 47 = 638 × 48 − 638. The missing number is the whole 638, not 1.
#watch Watch out
- Every place can regroup. Write the regrouped digit small above the next place, so that you do not forget it.
- Do not forget the 0 of the tens row.
- When a box hides a digit, start with the ones. The ones digit of the product tells a lot.
#check Check yourself
Round both factors: 600 × 50 = 30,000, and 29,986 is close. A product with four or six digits could not be right here.
#sum Remember
- Two rows, because the second factor has two digits.
- In each row: multiply, then add the regrouped digit.
- The rows tell the digits of the second factor.`),

  // ---- 3.6.1 ----
  wz: lesson(`
# A zero is not nothing
0 is the number of nothing, but in 704 it has an important job. It holds the tens place, so that the 7 stands for 700. Without it, 704 would be 74, and that is a very different number! So when you multiply, a zero is a digit like all the others.
# Zero in the middle
0 times any number is 0. But a regrouped digit from the place before may be waiting. Add it to the 0.
#example Example 1: Step by step
What is 704 × 38?
1. Ones row, 704 × 8: 4 × 8 = 32, write 2, regroup 3. 0 × 8 = 0, and 3 more is 3, write 3. 7 × 8 = 56. The row is 5,632.
2. Tens row, 704 × 30: write 0. 4 × 3 = 12, write 2, regroup 1. 0 × 3 = 0, and 1 more is 1, write 1. 7 × 3 = 21. The row is 21,120.
3. Add: 5,632 + 21,120 = **26,752**.
# Zero at the end
A zero at the end of the second factor makes the work shorter. The ones row would be all zeros, so you do not write it.
#example Example 2: Only one row
What is 605 × 70?
1. 605 × 7 = 4,235
2. 70 is ten times 7, so write one zero more: **42,350**.
#example Example 3: Four digits
What is 3,090 × 21?
1. Ones row: 3,090 × 1 = 3,090.
2. Tens row: 3,090 × 20 = 61,800.
3. Add: 3,090 + 61,800 = **64,890**.
# The place of the zero matters
2,008, 2,080 and 2,800 have the same digits. But their zeros stand in different places, so the 8 is worth 8, 80 or 800. That changes every product.
#example Example 4: How much greater?
How much greater is 2,080 × 15 than 2,008 × 15?
1. 2,080 × 15 = 31,200
2. 2,008 × 15 = 30,120
3. 31,200 − 30,120 = **1,080**
Or shorter: 2,080 is 72 more than 2,008, and 72 × 15 = 1,080.
#watch Watch out
- Skipping the zero in the middle: 74 × 38 is only 2,812. That is far from 26,752.
- Writing 0 and forgetting the regrouped digit. In example 1 the 3 would be lost.
- There are two different zeros in the tens row: the first one shows that you multiply by tens. The other one may come from the product itself.
- When you compare products, the greater number does not always win. The other factor counts, too: 2,008 × 90 is more than 2,800 × 60.
#check Check yourself
Estimate: 700 × 40 = 28,000 is near 26,752. Then count the digits of the factor again. Did every one of them get its own step, the zero too? To check a missing factor, multiply it back.
#sum Remember
- A zero inside a number keeps the other digits in their places.
- 0 times a digit is 0, plus the regrouped digit.
- A zero at the end: multiply without it, then write it.`),

  // ---- 3.7.1 ----
  ms: lesson(`
# Know every step
When you ride a bike, you do not think about each move. The standard algorithm becomes like that, too. But first you must know what each step does and why. Then you can fill in a missing number, and you can find a mistake, your own or somebody else's.
# Three steps
1. The ones row: the first factor times the ones digit.
2. The tens row: the first factor times the tens. It ends in 0.
3. The product: both rows together.
#example Example 1: The whole work
What is 2,946 × 37?
1. Ones row: 2,946 × 7 = 20,622.
2. Tens row: 2,946 × 30 = 88,380.
3. Product: 20,622 + 88,380 = **109,002**.
# Inside a row
Look at the first small step of the ones row: 6 × 7 = 42. That is 4 tens and 2 ones. Write the 2 in the ones place. Regroup the 4: it goes to the tens and is added after the next multiplication. 4 × 7 = 28, and 4 more is 32. Write 2, regroup 3. And so on to the left.
# Which multiplication makes which row?
In 37 the 3 stands for 30. So the tens row is 2,946 × 30 and not 2,946 × 3. And a row always takes the whole first factor, not only one digit of it.
#example Example 2: Find the factor
A number is multiplied by 24. The ones row is 4,936, and the tens row is 24,680. What is the number?
1. The ones row is the number times 4: ___ × 4 = 4,936. The number is 1,234, because 1,234 × 4 = 4,936.
2. Check with the tens row: 1,234 × 20 = 24,680. It fits. The number is **1,234**.
#example Example 3: From the product back
1,523 is multiplied by a two-digit number. The ones row is 9,138, and the product is 54,828. What is the two-digit number?
1. The tens row is what is left: 54,828 − 9,138 = 45,690.
2. The ones digit: 1,523 × 6 = 9,138, so it is 6.
3. The tens: 1,523 × 30 = 45,690, so there are 3 tens.
4. The number is **36**.
#example Example 4: Where is the mistake?
Someone works out 4,123 × 32. Ones row: 8,246. Tens row: 12,369. Product: 20,615.
1. Ones row: 4,123 × 2 = 8,246. Right.
2. Tens row: 4,123 × 30 = 123,690. Here is the mistake: the zero is missing.
3. The adding was right, but with a wrong row the product is wrong, too. The right product is 131,936.
Always look for the first mistake. What comes after it cannot be right any more.
#watch Watch out
- A tens row that does not end in 0 is wrong, always.
- When you add the rows, regroup there, too. A lost thousand is a common mistake.
#check Check yourself
The tens row is usually greater than the ones row. Look at both, and compare the sum with an estimate: 3,000 × 40 = 120,000 is near 109,002.
#sum Remember
- Ones row, tens row, sum.
- The tens row is the whole number times 10, 20, 30 and so on.
- To find a mistake, check each step in its order.`),

  // ---- 3.7.2 ----
  mb: lesson(`
# Ready for any two-digit factor
Now you know all the steps. In this chapter you use them for bigger numbers, and you learn when a clever way is shorter than the long one. Good calculators look at the numbers first and only then begin.
#example Example 1: The standard way
What is 3,804 × 26?
1. Ones row: 3,804 × 6 = 22,824.
2. Tens row: 3,804 × 20 = 76,080.
3. Add: 22,824 + 76,080 = **98,904**.
#example Example 2: Compensation
What is 3,804 × 29? 29 is nearly 30, and 30 is easy.
1. 3,804 × 30 = 114,120. That is one group too many.
2. Take one group away: 114,120 − 3,804 = **110,316**.
For 28 you would take away two groups of 3,804, which is 7,608. Not 2! What you take away are groups, not ones.
#example Example 3: Join the groups
What is 1,250 × 43 + 1,250 × 56?
1. Both products have the factor 1,250. 43 groups and 56 groups are 99 groups.
2. 100 groups would be 125,000.
3. One group less: 125,000 − 1,250 = **123,750**.
Two long multiplications became one short subtraction. It works in the same way when there are 101 groups: then add one group.
#example Example 4: Half and twice
What number makes this true? 1,640 × 18 = 820 × ___
1. 820 is half of 1,640.
2. So the other factor must be twice as great: 2 × 18 = **36**.
3. Check: 1,640 × 18 = 29,520 and 820 × 36 = 29,520.
Think of cookies on plates. If each plate holds half as many, you need twice as many plates.
# Compare products
Which is greater, 5,120 × 38 or 6,870 × 24? Estimate first: 5,000 × 40 = 200,000 and 7,000 × 20 = 140,000. The first one is clearly greater. When two estimates are close, work both products out.
#watch Watch out
- In compensation, ask, "Did I take too many groups or too few?" Too many: subtract. Too few: add.
- Half and half does not work. If both factors become smaller, the product gets smaller, too.
- Do not forget the zero of the tens row.
#check Check yourself
If a digit of the product is hidden, do not guess: work the product out and read the digit. A missing factor is checked by multiplying back. And an estimate should always be near: 4,000 × 30 = 120,000 for example 1 is a little too much, because both numbers were rounded up.
#sum Remember
- Look first, then choose your way.
- Near a ten or a hundred: take whole groups away, or add them.
- One factor half, the other twice: the product stays.`),

  // ---- 3.8.1 ----
  wm: lesson(`
# Real life has no easy numbers
Buses, tickets, boxes: real stories have numbers like 186 and 47. The numbers are harder now, but stories still work in the same way. Make a plan first, and then do each multiplication with care.
# A plan in four steps
1. What do I know? What is asked?
2. What must I find first?
3. Do the calculations one after another, and write what each result means.
4. Does the answer fit the story?
#example Example 1: One step
186 buses carry 47 riders each. How many riders is that?
1. Equal groups: 186 × 47.
2. 186 × 7 = 1,302 and 186 × 40 = 7,440.
3. 1,302 + 7,440 = **8,742** riders.
#example Example 2: Money left
A club has $30,000 and buys 24 tablets at $615 each. How much money is left?
1. The cost: 24 × 615 = 14,760 dollars.
2. What is left: 30,000 − 14,760 = **15,240** dollars.
#example Example 3: Times as many
A small lake has 1,315 fish. A big lake has 24 times as many. How many more fish are in the big lake?
1. The big lake: 1,315 × 24 = 31,560 fish.
2. More than the small one: 31,560 − 1,315 = **30,245** fish.
Without the second step you only know how many fish are in the big lake.
#example Example 4: Two products, then one more step
A zoo sells 214 family tickets at $52 each and 368 single tickets at $17 each. Feeding the animals costs $9,000 that week. How much of the ticket money is left?
1. Family tickets: 214 × 52 = 11,128 dollars.
2. Single tickets: 368 × 17 = 6,256 dollars.
3. Together: 11,128 + 6,256 = 17,384 dollars.
4. After the food: 17,384 − 9,000 = **8,384** dollars.
See how each line says what its number means. Then you never mix them up.
# Three factors
12 halls with 25 shelves each, and 140 books on each shelf: first 12 × 25 = 300 shelves, then 300 × 140 = 42,000 books. You may choose the order. Begin with the two numbers that are easiest together.
#watch Watch out
- Two kinds of things with two prices need two products. (214 + 368) × 52 would sell every ticket for the family price.
- "In all" does not always mean add. For equal groups you multiply.
- Do not stop too early. Read the question again before you give the answer.
#check Check yourself
Estimate the whole story: 200 × 50 = 10,000 and 400 × 20 = 8,000 make 18,000. Minus 9,000 that is 9,000. Our 8,384 is near it.
#sum Remember
- Ask what you must know first.
- Write what each result means.
- Estimate, and read the question once more at the end.`),

  // ---- 3.9.1 ----
  ra: lesson(`
# Can that be right?
A calculator shows 3,336 for 417 × 62. Would you believe it? You do not have to work it out again to have doubts. An estimate takes a few seconds and tells you: this cannot be right. "Reasonable" means that an answer makes sense. This check is one of the most useful habits in math.
# The method
1. Round each factor to its greatest place.
2. Multiply the rounded numbers.
3. Compare: is the answer close to the estimate or far from it?
#example Example 1: A good answer
A shop has 417 boxes with 62 cups each. Someone says that is 25,854 cups. Is it reasonable?
1. 417 is about 400, and 62 is about 60.
2. 400 × 60 = **24,000** cups.
3. 25,854 is close to 24,000. Yes, it is reasonable.
#example Example 2: Far away
Somebody else says 3,336 cups. That is much less than 24,000. It is not reasonable, and something went wrong.
# Find out what went wrong
Mistakes leave tracks. Try the usual ones for 417 × 62:
- The zero of the tens row is lost: 834 + 2,502 = 3,336.
- Only the ones row was found: 417 × 2 = 834.
- The numbers were added: 417 + 62 = 479.
- One zero too many: 258,540.
So the 3,336 in example 2 came from a tens row without its zero. Each mistake gives its own wrong number. Work a suspect out and compare it with the answer you have.
#example Example 3: Be the detective
A hall has 236 rows of 41 chairs. Someone's answer is 1,180 chairs. What went wrong?
1. The estimate: 200 × 40 = 8,000. The answer 1,180 is far too small.
2. Only the ones row? 236 × 1 = 236. No.
3. Added? 236 + 41 = 277. No.
4. Tens row without its zero? 236 + 944 = 1,180. Yes! The tens row must be 9,440.
5. The right product is 236 + 9,440 = **9,676** chairs.
#example Example 4: Two people, two answers
6,184 × 39: one person says 241,176, and another says 24,117. The estimate is 6,000 × 40 = 240,000. The first answer is reasonable, and the second is about 10 times too small. It can also happen that nobody has a reasonable answer.
#watch Watch out
- Reasonable does not mean exactly right. 25,853 is close to 24,000, too, but it is wrong by 1. An estimate finds big mistakes, not small ones.
- Count the zeros of the estimate well. With a wrong estimate, a good answer looks bad.
#check Check yourself
Make the estimate before the exact work, not after it. Then you cannot be tempted to make it fit.
#sum Remember
- Close to the estimate: reasonable. Far from it: look for the mistake.
- The usual suspects: a lost zero, a missing row, adding, one zero too many.
- Reasonable is not yet exact.`),

  // ---- 3.9.2 ----
  rm: lesson(`
# Longer stories, the same check
A story with two or three steps gives more chances for a mistake: a wrong product, a forgotten step, plus instead of minus. That is why a check is even more useful here. The rule is simple: make the same plan twice, once with exact numbers and once with rounded ones.
#example Example 1: Two products in all
A shop gets 48 boxes of 315 pens and 23 boxes of 287 pens. Someone says that is 21,721 pens in all. Is it reasonable?
1. The plan: two products, then add.
2. Rounded: 50 × 300 + 20 × 300.
3. 15,000 + 6,000 = **21,000** pens. The answer is close, so it is reasonable.
If someone says 15,120, that is only the first kind of boxes. It is far too small.
#example Example 2: Money left
A school has $40,000 and buys 37 printers at $812 each. How much is left: 9,956 dollars or 30,044 dollars?
1. The cost is about 40 × 800 = 32,000 dollars.
2. Left: about 40,000 − 32,000 = **8,000** dollars.
3. So 9,956 is reasonable. The 30,044 is what the printers cost, not what is left.
#example Example 3: Three factors
19 trucks with 42 crates each, and 105 melons in each crate: round every factor. 20 × 40 × 100 = **80,000** melons. An answer like 83,790 is close to it. An answer like 8,379 has lost a zero.
#example Example 4: Is there enough?
A camp needs 9,000 cups. It has 31 packs of 180 cups and 12 packs of 95 cups. Is that enough?
1. First kind: about 30 × 200 = 6,000 cups.
2. Second kind: about 10 × 100 = 1,000 cups.
3. Together about 7,000 cups. No, that is fewer than 9,000.
#example Example 5: What is left on the farm?
A farm has 25,000 pears. It fills 58 crates with 210 pears each and 390 bags with 21 pears each. Which number of pears left is reasonable: 4,630 or 20,370?
1. Crates: about 60 × 200 = 12,000. Bags: about 400 × 20 = 8,000.
2. Packed: about 20,000. Left: about 25,000 − 20,000 = 5,000.
3. So **4,630** is reasonable. The 20,370 is what was packed.
The wrong answer is often a right number for another question!
#watch Watch out
- Use the same plan. If the story takes something away, the estimate must take it away, too.
- Do not put different kinds together first. 48 boxes and 23 boxes are 71 boxes, but they do not hold the same number of pens.
- Close is not exact. An estimate cannot tell whether the last digits are right.
#check Check yourself
Say what each option would mean: one kind only, the cost, everything packed, or what is left. Often you can throw out two options before you calculate anything.
#sum Remember
- Same plan, rounded numbers, every step.
- Close to the estimate is reasonable. Far too great or far too small is not.
- Ask which question a wrong number would answer.`),
};
