// Grade 5 Topic 5: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

/** an area model for a division: the divisor at the side, the quotient's parts on top, the dividend's parts inside */
const model = (top: number[], side: number, more: object = {}): CountPic => ({ kind: "amodel", top, side, show: top.map((t) => t * side), wide: true, ...more });

export const INTRO5 = {
  // ---- 5.1.1 ----
  pa: lesson(`
# One fact, many quotients
You know that 96 ÷ 8 = 12. Did you know that this one fact also tells you 9,600 ÷ 80 and even 960,000 ÷ 80? In division, zeros follow a pattern. When you see the pattern, you can divide very big numbers in your head.
Three words help us to talk about it. In 96 ÷ 8 = 12 the 96 is the dividend: it is shared. The 8 is the divisor: it tells how many groups there are. The 12 is the quotient: it is what each group gets.
# When the dividend grows
Think of coins in a treasure chest, shared by 8 pirates.
- 96 ÷ 8 = 12
- 960 ÷ 8 = 120
- 9,600 ÷ 8 = 1,200
The chest has 10 times as many coins each time, and there are still 8 pirates. So each pirate gets 10 times as many.
# When the divisor grows
Now the chest stays the same, but more pirates come.
- 9,600 ÷ 8 = 1,200
- 9,600 ÷ 80 = 120
With 10 times as many pirates, each share is divided by 10. A greater divisor makes a smaller quotient. This is the part that surprises many people.
# When both grow
10 times as many coins and 10 times as many pirates: every share stays the same.
- 96 ÷ 8 = 12
- 960 ÷ 80 = 12
#example Example 1: Use a basic fact
What is 96,000 ÷ 80?
1. The basic fact: 96 ÷ 8 = 12.
2. Divide both numbers by 10. The quotient stays the same: 96,000 ÷ 80 = 9,600 ÷ 8.
3. 96 hundreds ÷ 8 = 12 hundreds, so the quotient is **1,200**.
#example Example 2: A power of ten
What is (88 × 10³) ÷ 80?
1. 10³ is 1,000, so 88 × 10³ = 88,000.
2. 88,000 ÷ 80 = 8,800 ÷ 8 = **1,100**.
#example Example 3: A missing dividend
What number goes in the blank? ___ ÷ 80 = 120
Multiplication undoes division. Multiply the quotient by the divisor: 120 × 80 = **9,600**. If the divisor is missing, as in 9,600 ÷ ___ = 120, ask: 120 times what number is 9,600?
#example Example 4: Two changes at once
A division has the quotient 120. Then the dividend becomes 1,000 times as great and the divisor becomes 10 times as great. What is the new quotient?
You do not need to know the two numbers! Follow the quotient, one change at a time.
1. The dividend is 1,000 times as great, so the quotient is, too: 120 × 1,000 = 120,000.
2. The divisor is 10 times as great, so the quotient is divided by 10: 120,000 ÷ 10 = **12,000**.
What if the divisor is divided by 10? Then there are fewer groups, and the quotient becomes 10 times as great.
#watch Watch out
- A greater dividend makes a greater quotient. A greater divisor makes a smaller one. Do not mix them up.
- 10³ is 10 × 10 × 10, not 10 × 3.
#check Check yourself
Multiply back. If 96,000 ÷ 80 is 1,200, then 1,200 × 80 must be 96,000. It is.
#sum Remember
- Dividend 10 times as great: quotient 10 times as great.
- Divisor 10 times as great: quotient divided by 10.
- Both 10 times as great: the quotient stays the same.`),

  // ---- 5.1.2 ----
  ze: lesson(`
# Make the numbers smaller first
8,400 ÷ 70 looks big. But there is a trick, and it is a fair one: divide both numbers by 10. Then you have 840 ÷ 7, and the quotient is still the same.
# Why is that allowed?
8,400 ÷ 70 asks: how many groups of 70 are in 8,400? Now put everything into tens. 70 is 7 tens, and 8,400 is 840 tens. How many groups of 7 tens are in 840 tens? It is the same question, only the numbers are smaller.
So you may take one zero from the end of each number. You must take it from both!
#example Example 1: Take one zero from each
What is 8,400 ÷ 70?
1. Take one zero from each number: 840 ÷ 7.
2. The basic fact: 84 ÷ 7 = 12.
3. 840 is 84 tens, so 840 ÷ 7 is 12 tens: **120**.
#example Example 2: The fact brings its own zero
What is 60,000 ÷ 50?
1. Take one zero from each: 6,000 ÷ 5.
2. The basic fact: 60 ÷ 5 = 12. It uses one zero of the 6,000.
3. Two zeros are still there: 12 hundreds, **1,200**.
Here you have to be careful. The zero in the fact 60 ÷ 5 = 12 is used up. The others are not.
#example Example 3: A divisor without a zero
What is 9,600 ÷ 16?
1. Look for a fact with 16. You know that 16 × 6 = 96.
2. 9,600 is 96 hundreds, so the quotient is 6 hundreds.
3. Check: 16 × 600 = 9,600.
#example Example 4: Two quotients in one equation
What number makes this true? 8,400 ÷ 70 + ___ ÷ 40 = 230
1. Find what you can: 8,400 ÷ 70 = 120.
2. So the second quotient must bring 230 − 120 = 110.
3. Now the blank: some number divided by 40 is 110. Multiply back: 110 × 40 = **4,400**.
When a problem has several parts, start with the part that has no blank.
#example Example 5: How many zeros at the end?
How many zeros does 600,000 ÷ 50 end with?
1. Take one zero from each: 60,000 ÷ 5.
2. 60 ÷ 5 = 12, and 60,000 has three more zeros after 60.
3. The quotient is 12,000. It ends with three zeros.
#watch Watch out
- Do not take a zero from only one number. 840 ÷ 70 is 12, and 8,400 ÷ 7 is 1,200. Only 840 ÷ 7 is as great as 8,400 ÷ 70.
- To find how much greater one quotient is than another, you need both quotients. Then subtract.
#check Check yourself
Multiply the quotient by the divisor. You must get the dividend, with all its zeros: 120 × 70 = 8,400.
#sum Remember
- Take the same number of zeros from both numbers.
- A zero of the basic fact is used up.
- Multiply to check.`),

  // ---- 5.1.3 ----
  zw: lesson(`
# What is happening in the story?
Big round numbers are everywhere: seats in a theater, flyers in boxes, pages from a printer. The division is often easy. The important work is to find out what to divide, and by what.
# Two kinds of sharing
Both of these stories are divisions.
- You know the number of groups: 2,400 chairs stand in 20 equal rows. How many chairs are in each row?
- You know how many are in each group: 2,400 chairs are stacked in stacks of 20. How many stacks are there?
In both stories the total is divided: 2,400 ÷ 20 = 120. But the 120 means something different: chairs in the first story, stacks in the second one. So always say your answer with its word.
#example Example 1: Times as many
A big school library has 8,800 books. That is 80 times as many books as a classroom has. How many books does the classroom have?
1. The classroom has fewer books. If you multiply the smaller number by 80, you get 8,800.
2. Go back with division: 8,800 ÷ 80 = 880 ÷ 8 = **110** books.
"80 times as many" does not mean "80 more". So do not subtract.
#example Example 2: Put together first
A shop gets 3,000 red balloons and 1,800 blue balloons. It packs all of them in bags of 40. How many bags does it fill?
1. All of them: 3,000 + 1,800 = 4,800 balloons.
2. 4,800 ÷ 40 = 480 ÷ 4 = **120** bags.
#example Example 3: One minute first
A machine folds 6,600 letters in 60 minutes, the same number each minute. How many letters does it fold in 2 minutes?
1. One minute: 6,600 ÷ 60 = 110 letters.
2. Two minutes: 110 × 2 = **220** letters.
#example Example 4: Groups inside groups
A factory makes 96,000 candles. It puts 40 candles in each box and 20 boxes on each cart. How many carts does it fill?
1. What do you need to know first? The number of boxes: 96,000 ÷ 40 = 2,400 boxes.
2. Now the boxes go on carts: 2,400 ÷ 20 = **120** carts.
There is a second way. One cart holds 20 × 40 = 800 candles, and 96,000 ÷ 800 = 120. Both ways lead to the same answer. That is a very good check.
#watch Watch out
- In a story with two steps, the first result is not the answer yet. 2,400 is the number of boxes, not the number of carts.
- "How many more" compares two results. Find both of them, then subtract.
#check Check yourself
Go through the story backward. 120 carts with 20 boxes each are 2,400 boxes. 2,400 boxes with 40 candles each are 96,000 candles. Yes!
#sum Remember
- Total ÷ groups = how many in each group. Total ÷ how many in each group = groups.
- Ask yourself, "What do I need to know first?"
- Say the answer with its word: boxes, books or minutes.`),

  // ---- 5.2.1 ----
  es: lesson(`
# Close is good enough
How much is 6,543 ÷ 62? Before you start to work with paper and pencil, it helps to know about how great the answer is. Then a mistake with a zero cannot fool you.
# Compatible numbers
Numbers that are easy to divide are called compatible numbers. They come from a basic fact. For 6,543 ÷ 62 they are 6,600 and 60, because 66 ÷ 6 = 11.
1. Round the divisor to the nearest ten: 62 is close to 60.
2. Find a number close to the dividend that you can easily divide by 60. 6,600 is very close to 6,543.
3. Divide: 6,600 ÷ 60 = **110**. So 6,543 ÷ 62 is about 110.
Why not just round 6,543 to 6,500? Because 65 ÷ 6 is no basic fact. Compatible numbers do not have to be the nearest round numbers. They have to be close and easy.
#example Example 1: How many digits?
How many digits does the quotient 1,357 ÷ 24 have before the remainder?
1. Try 10 groups: 24 × 10 = 240. That fits in 1,357.
2. Try 100 groups: 24 × 100 = 2,400. That is too much.
3. So the quotient is at least 10 and less than 100. It has two digits.
#example Example 2: Between which tens?
Go on with 1,357 ÷ 24.
1. 24 × 50 = 1,200, which fits.
2. 24 × 60 = 1,440, which is too much.
3. The quotient is between 50 and 60.
#example Example 3: Is the exact quotient more or less?
Someone estimates 6,543 ÷ 62 with 6,600 ÷ 60 = 110. Is the exact quotient more or less than 110?
1. The dividend was made greater: really there is less to share.
2. The divisor was made smaller: really there are more groups.
3. Less to share and more groups: both make the quotient smaller. So the exact quotient is less than 110.
#example Example 4: Use an estimate to find a mistake
A student writes 6,572 ÷ 62 = 16. Can that be right? The estimate is about 110, so 16 is far too small. The student lost a 0: the quotient is 106.
#example Example 5: The dividend is missing
Rounding the divisor and using a basic fact, the estimate for ___ ÷ 58 is 110. Which number can go in the blank: 5,430 or 6,570?
1. 58 is close to 60.
2. Go back with multiplication: 60 × 110 = 6,600. The dividend must be close to 6,600.
3. 6,570 is close to it. 5,430 is not: it would give an estimate of about 90.
#watch Watch out
- One zero more or less makes the estimate 10 times too great or too small. Multiply back to be sure.
- An estimate is not the exact answer. Write "about".
#check Check yourself
Multiply your estimate by the rounded divisor. Is the product close to the dividend? 110 × 60 = 6,600 is close to 6,543. Good.
#sum Remember
- Round the divisor, then look for a basic fact close to the dividend.
- Multiply the divisor by 10 and by 100 to find the number of digits.
- An answer that is far from the estimate is wrong.`),

  // ---- 5.2.2 ----
  ew: lesson(`
# "About" is a signal
When a question says "about how many", nobody wants the exact number. You may choose easy numbers that are close. You need less time, and you can do it in your head, at the store or on a trip.
# Three questions before you start
1. What is divided? This is the total.
2. By what? By the number of groups, or by how many are in each group.
3. Which compatible numbers are close to these two?
#example Example 1: One estimate
A shelter gets 4,362 cans of cat food. It uses 39 cans each day. About how many days will the cans last?
1. The total is 4,362. In each group there are 39.
2. 39 is close to 40. 4,400 is close to 4,362, and 44 ÷ 4 = 11.
3. 4,400 ÷ 40 = 110. The cans last about **110** days.
#example Example 2: Do something first
A farm has 5,130 eggs. It sells 1,527 of them and packs the rest in cartons of 32. About how many cartons does it need?
1. First find out what is left: 5,130 − 1,527 = 3,603 eggs.
2. 32 is close to 30, and 3,603 is close to 3,600. 3,600 ÷ 30 = **120** cartons.
In the same way, add first when two amounts are packed together.
#example Example 3: Is it enough?
A club has 2,376 stickers for 21 albums. Each album needs 90 stickers. Are there enough?
1. 2,376 ÷ 21 is about 2,400 ÷ 20 = 120 stickers for each album.
2. Each album needs only 90. 120 is more than 90, so there are enough.
#example Example 4: Two estimates in a row
A copy machine prints 5,512 pages in 48 minutes, about the same number each minute. About how many minutes does it need for 2,200 pages?
1. What must you know first? How many pages it prints in one minute.
2. 48 is close to 50, and 5,512 is close to 5,500. 5,500 ÷ 50 = 110 pages each minute.
3. How many groups of 110 are in 2,200? 2,200 ÷ 110 = 20. It needs about 20 minutes.
Look at what is asked: minutes, not pages. The first quotient is pages for each minute. The second one is minutes.
#watch Watch out
- "About how many more" asks for a difference. Estimate both quotients, then subtract the estimates.
- Do not stop at the first result when the story goes on.
#check Check yourself
Put your estimate into the story. 110 days with 40 cans each day are 4,400 cans. That is close to 4,362, so the estimate is sensible.
#sum Remember
- "About" means: use close numbers that are easy to divide.
- Find the total and the groups first.
- To see if there is enough, compare what each one gets with what each one needs.`),

  // ---- 5.3.1 ----
  md: lesson(`
# Division is a missing side
You know the area model from multiplication: the sides are the factors, and the area is the product. In a division you know the area and one side. You are looking for the other side!
- The divisor is at the side.
- The dividend is the whole area inside.
- The quotient is on top.
# Build it in parts
Let us find 228 ÷ 19. How long must the top be?
1. Start with an easy part: 10 groups of 19 are 190. That fits in 228.
2. What is left? 228 − 190 = 38.
3. 38 is 2 groups of 19.
4. The top is 10 and 2, so 228 ÷ 19 = **12**.
#example Example 1: Read a finished model
Look at the picture. Which division does it show?
1. The side is 21, so the divisor is 21.
2. The parts inside make the dividend: 2,100 + 210 + 63 = 2,373.
3. The parts on top make the quotient: 100 + 10 + 3 = 113.
4. The model shows 2,373 ÷ 21 = **113**.
#example Example 2: Find a missing number
Every part inside is the number above it times the side.
- Missing inside? Multiply. Above it is 10, at the side is 21: 10 × 21 = 210.
- Missing on top? Divide. Inside is 63, at the side is 21: 63 ÷ 21 = 3.
- Missing at the side? Divide, too. Inside is 210, on top is 10: 210 ÷ 10 = 21.
#example Example 3: Two numbers are missing
The top of a model has 20 and 5. The side is missing. Inside, the part under the 20 is 1,020, and the part under the 5 is missing, too. What is the dividend?
1. Start where you know two numbers of one part: 20 on top and 1,020 inside. The side is 1,020 ÷ 20 = 51.
2. Now the other part: 5 × 51 = 255.
3. The dividend is everything inside: 1,020 + 255 = **1,275**.
#example Example 4: Something is left over
235 is divided by 19. The model has 10 and 2 on top. Its parts are 190 and 38.
1. The parts use 190 + 38 = 228.
2. 235 − 228 = 7 is left. It is less than 19, so no more group fits.
3. 235 ÷ 19 = **12 R 7**.
#watch Watch out
- Split the dividend, never the divisor. 228 ÷ 19 is (190 ÷ 19) + (38 ÷ 19). It is not 228 ÷ 10 and 228 ÷ 9.
- One number on top is not yet the quotient. Add all of them.
#check Check yourself
Add the parts inside. Together with what is left over, they must make the dividend.
#sum Remember
- Side: divisor. Inside: dividend. Top: quotient.
- Inside = top × side, for every part.
- Start with the part where you know two numbers.`, { "Example 1: Read a finished model": model([100, 10, 3], 21), "Example 3: Two numbers are missing": model([20, 5], 51, { askSide: true, show: [1020, null] }) }),

  // ---- 5.4.1 ----
  pq: lesson(`
# Take away what is easy
A big division can feel like a mountain. Partial quotients let you climb it in steps that you choose yourself. You take away groups of the divisor, as many as you like at a time. You write down how many groups you took. At the end you add them.
"Partial" means "a part of". Each step gives a part of the quotient.
#example Example 1: Step by step
What is 1,824 ÷ 16?
1. 100 groups of 16 are 1,600. 1,824 − 1,600 = 224 is left.
2. 10 groups of 16 are 160. 224 − 160 = 64 is left.
3. 4 groups of 16 are 64. 64 − 64 = 0. Nothing is left.
4. Add the groups: 100 + 10 + 4 = **114**.
Someone else may take 50 groups, 50 groups, 14 groups. The quotient is the same, because it only counts how many groups there are in all. There is no single right way!
# Make fewer steps
The greater your first step, the faster you are done. Look for the greatest multiple of 10 that still fits. For 1,357 ÷ 24:
- 24 × 50 = 1,200 fits.
- 24 × 60 = 1,440 is too much.
So the best first partial quotient is 50.
#example Example 2: With a remainder
What is 1,357 ÷ 24?
1. 50 groups are 1,200. 1,357 − 1,200 = 157 is left.
2. 6 groups are 144. 157 − 144 = 13 is left.
3. 13 is less than 24, so you stop. 1,357 ÷ 24 = **56 R 13**.
#example Example 3: Stopped too early
A student divides 1,357 by 24, takes 50 groups and 4 groups and stops with 61 left.
61 is not less than 24. More groups fit! 2 groups of 24 are 48, and 61 − 48 = 13. So the student must add 2 groups: 54 + 2 = 56, and 13 is left.
#example Example 4: Go back to the dividend
A number is divided by 31. The partial quotients are 100, 10 and 2, and 6 is left. What is the number?
1. All the groups: 100 + 10 + 2 = 112.
2. 112 groups of 31 are 112 × 31 = 3,472.
3. The 6 that is left belongs to the number, too: 3,472 + 6 = **3,478**.
#watch Watch out
- Subtract the product, not the number of groups. For 50 groups of 24, take away 1,200, not 50.
- Do not forget any partial quotient when you add.
- Stop only when less than one group is left.
#check Check yourself
Multiply the quotient by the divisor and add the remainder. 56 × 24 = 1,344, and 1,344 + 13 = 1,357. That is the dividend, so it is right.
#sum Remember
- Take away groups, write down how many, go on with what is left.
- The quotient is the sum of all partial quotients.
- The remainder is always less than the divisor.`),

  // ---- 5.5.1 ----
  d3: lesson(`
# Share the tens, then the ones
Partial quotients let you take any steps you like. The standard way always takes the greatest step, place by place. It is short, and it works for every number.
#example Example 1: Trade the tens that are left
What is 779 ÷ 41?
1. 779 has 77 tens. Share them among 41 groups: 1 ten for each group. That uses 41 tens, and 77 − 41 = 36 tens are left.
2. 36 tens cannot be shared as tens any more. Trade them for ones: 360 ones, and the 9 ones make 369.
3. 369 ones among 41 groups: 9 ones for each, because 41 × 9 = 369. Nothing is left.
4. Each group gets 1 ten and 9 ones: 779 ÷ 41 = **19**.
# How do you find each digit?
Use an estimate. For 369 ÷ 41 think of 360 ÷ 40 = 9. Then multiply to see if it fits.
#example Example 2: With a remainder
What is 847 ÷ 65?
1. 84 tens: 1 ten for each group, and 84 − 65 = 19 tens are left.
2. 19 tens and 7 ones are 197 ones. 65 × 3 = 195.
3. 197 − 195 = 2 is left. 847 ÷ 65 = **13 R 2**.
#example Example 3: Fewer than ten groups
What is 97 ÷ 36?
9 tens are not enough for 36 groups, so think of ones at once. 36 × 2 = 72 fits, and 36 × 3 = 108 is too much. 97 − 72 = 25, so 97 ÷ 36 = **2 R 25**.
# Check with one line
Divisor × quotient + remainder = dividend. For example 2: 65 × 13 + 2 = 847. This line also finds a missing dividend. If a number divided by 65 is 13 R 2, the number is 847.
#example Example 4: The greatest number with this remainder
What is the greatest three-digit number that has the remainder 5 when it is divided by 83?
1. The greatest three-digit number is 999. Divide it: 83 × 12 = 996, so 999 ÷ 83 = 12 R 3.
2. With 12 groups and the remainder 5 the number would be 996 + 5 = 1,001. That has four digits. Too great!
3. Take one group less: 83 × 11 = 913, and 913 + 5 = **918**.
For the smallest three-digit number, start at 100 and look for the first number that fits.
#watch Watch out
- A remainder that is as great as the divisor or greater means that one more group fits.
- Do not switch the two numbers: in 13 R 2 the 13 is the quotient, and the 2 is left over.
- To get the dividend back, add the remainder. Do not multiply by it, and do not subtract it.
#check Check yourself
Use the line above every time. It takes a few seconds and finds almost every mistake.
#sum Remember
- Share the tens, trade what is left for ones, share the ones.
- The remainder must be less than the divisor.
- Divisor × quotient + remainder = dividend.`),

  // ---- 5.5.2 ----
  w3: lesson(`
# The same division, three answers
125 children want to ride in vans. Each van has 11 seats. The division is 125 ÷ 11 = 11 R 4. But what is the answer? It depends on the question!
- How many vans are full? 11 vans. This is the quotient.
- How many vans are needed for all the children? 4 children are still waiting, and they need a van, too. So one more: 12 vans.
- How many children sit in the last van? 4 children. This is the remainder.
- How many seats are empty in the last van? 11 − 4 = 7 seats.
So do two things. Divide, and then read the question again.
#example Example 1: What does the remainder do?
A baker has 850 muffins and puts 24 in each box.
1. 24 × 35 = 840, and 850 − 840 = 10. So 850 ÷ 24 = **35 R 10**.
2. How many full boxes? 35 boxes.
3. How many muffins are left over? 10 muffins.
4. How many more muffins fill the last box? 24 − 10 = 14 muffins.
#example Example 2: Times as many
A tall building has 583 windows. That is 53 times as many as a small house has. How many windows does the house have?
1. The house has fewer windows. 53 times its windows are 583.
2. 583 ÷ 53 = **11** windows.
#example Example 3: Multiply first
A kindergarten gets 3 bags of 176 blocks and puts them all in tubs of 48. How many tubs does it fill?
1. All the blocks: 3 × 176 = 528.
2. 528 ÷ 48 = **11** tubs.
#example Example 4: What do the vans cost?
A sports club takes 210 players to a game. Each van holds 16 players and costs $90 for the day. How much do the vans cost in all?
1. The question asks about money. First you need the number of vans.
2. 210 ÷ 16 = 13 R 2. 13 vans are full, and 2 players are left. They need a van, too, so 14 vans.
3. 14 × 90 = 1,260. The vans cost **$1,260**.
The small step from 13 to 14 is easy to forget. Two players would have to stay at home!
#watch Watch out
- One more group is not always right. If the baker sells only full boxes, the 10 muffins do not make a box.
- "How many more fill the last box" is not the remainder. It is what is missing to a full box.
#check Check yourself
Put your answer into the story. Would everyone have a seat? 13 vans have 13 × 16 = 208 seats, which is not enough for 210. 14 vans have 224 seats. Good.
#sum Remember
- Divide, then read the question once more.
- Everyone needs a place: one more than the quotient.
- What is left over: the remainder. What is missing: divisor − remainder.`),

  // ---- 5.6.1 ----
  d4: lesson(`
# Greater numbers, same steps
A four-digit dividend needs no new method. You share place by place, as before. There is only one question more at the beginning: where does the quotient start?
# Where does the first digit go?
Look at 9,744 ÷ 87.
1. Can 9 thousands be shared among 87 groups? No, there are not enough.
2. Can 97 hundreds be shared? Yes! So the first digit is in the hundreds place, and the quotient has three digits.
Now look at 5,744 ÷ 87. 57 hundreds are not enough, but 574 tens are. The first digit is in the tens place, and the quotient has two digits.
#example Example 1: Three digits
What is 9,744 ÷ 87?
1. 97 hundreds: 1 hundred for each group. 97 − 87 = 10 hundreds are left.
2. 10 hundreds are 100 tens, and 4 more make 104 tens: 1 ten for each. 104 − 87 = 17 tens are left.
3. 17 tens are 170 ones, and 4 more make 174 ones. 87 × 2 = 174, so 2 for each, and nothing is left.
4. 9,744 ÷ 87 = **112**.
#example Example 2: A place gets nothing
What is 9,270 ÷ 89?
1. 92 hundreds: 1 hundred for each, and 3 hundreds are left.
2. 3 hundreds and 7 tens are 37 tens. That is not enough for 89 groups. Write a 0 in the tens place!
3. 37 tens are 370 ones. 89 × 4 = 356, and 370 − 356 = 14 is left.
4. 9,270 ÷ 89 = **104 R 14**.
Without the 0 the quotient would be 14. That is far too small: 14 × 89 is only 1,246.
#example Example 3: The divisor is missing
9,215 divided by a two-digit number is 97. What is the divisor?
Divisor × quotient is the dividend, so divide by the quotient: 9,215 ÷ 97 = **95**.
#example Example 4: The same number, another divisor
A number divided by 91 is 107 R 9. What is the same number divided by 86?
1. You cannot divide a number that you do not know. So find it first: 91 × 107 = 9,737, and 9,737 + 9 = 9,746.
2. Now divide it by 86. 86 × 113 = 9,718, and 9,746 − 9,718 = 28.
3. The quotient is **113 R 28**.
A smaller divisor gives a greater quotient, so 113 is sensible.
#watch Watch out
- As soon as the quotient has started, every place gets a digit. If a place gets nothing, write a 0.
- Check after each step: is what is left less than the divisor?
#check Check yourself
Estimate first: 9,744 ÷ 87 is close to 9,900 ÷ 90 = 110. Then multiply back: 87 × 112 = 9,744.
#sum Remember
- Find the first place that can be shared. There the quotient starts.
- Share, multiply, subtract, trade. Then the next place.
- No group gets anything? Write a 0.`),

  // ---- 5.6.2 ----
  aj: lesson(`
# A first try may be wrong
When you divide by a two-digit number, you cannot know every digit at once. You round, you try, and you look. Sometimes the first try is one too great or one too small. That is not a mistake. It is part of the method! What counts is that you notice it and repair it.
# How do you find a first try?
For 178 ÷ 19 round the divisor: 19 is close to 20. How many groups of 20 are in 178? 8 groups, because 20 × 8 = 160 fits and 20 × 9 = 180 does not. So try 8.
#example Example 1: The try is too small
8 × 19 = 152, and 178 − 152 = 26 is left. 26 is more than 19! One more group fits. So take 9: 9 × 19 = 171, and 178 − 171 = 7 is left. 178 ÷ 19 = **9 R 7**.
#example Example 2: The try is too big
What is 170 ÷ 22?
1. 22 is close to 20, and 20 × 8 = 160 fits in 170. Try 8.
2. 8 × 22 = 176. That is more than 170. 8 is too big.
3. Go down to 7: 7 × 22 = 154, and 170 − 154 = 16. 16 is less than 22, so 170 ÷ 22 = **7 R 16**.
# The two tests
1. Is the product more than the dividend? Then the try is too big. Go down.
2. Is what is left as great as the divisor or greater? Then the try is too small. Go up.
If both answers are no, the try is right.
#example Example 3: Repair without starting again
Someone writes 1,935 ÷ 18 = 105 R 45. 45 is too great for a remainder.
1. How many groups of 18 are in 45? 2 groups are 36, and 45 − 36 = 9.
2. Add these 2 groups to the quotient: **107 R 9**.
#example Example 4: Too much by how much?
You divide by 21, and your product is 25 too much. What is the right remainder?
1. Take one group away: you go down by 21. The product is still 25 − 21 = 4 too much.
2. Take one more group away. Now you are 21 − 4 = 17 under the dividend. So 17 is left: that is the remainder.
You did not even need the dividend!
#example Example 5: The divisor is hidden
You divide a number by a secret two-digit divisor. 9 groups of it leave 8, and 10 groups are 13 too much. What is the number?
1. Picture a number line. 9 groups end 8 before the number, and 10 groups end 13 after it. From one end to the other is exactly one group: 8 + 13 = 21. The divisor is 21.
2. 9 groups are 9 × 21 = 189. With the 8 that is left: 189 + 8 = **197**.
#watch Watch out
- What is left over may be just as great as the divisor. Then one more group fits exactly.
- Too much means down. A lot left means up. Say it to yourself.
#check Check yourself
At the end, both tests must say no: the product is not more than the dividend, and the remainder is less than the divisor.
#sum Remember
- Round, try, multiply, compare.
- Product too great: go down. Too much left: go up.
- One group more or less changes what is left by one divisor.`),

  // ---- 5.7.1 ----
  cs: lesson(`
# Three numbers, one family
In 1,224 ÷ 12 = 102 three numbers belong together. If one of them is hidden, the other two can find it. You only need to know how multiplication and division undo each other.
- The dividend is missing: multiply. ___ ÷ 12 = 102, so 102 × 12 = 1,224.
- The divisor is missing: divide by the quotient. 1,224 ÷ ___ = 102, so 1,224 ÷ 102 = 12.
- The quotient is missing: divide by the divisor. That is the usual division.
A small example helps when you are not sure. In 6 ÷ 2 = 3 cover one number and ask yourself how you would find it.
#example Example 1: With a remainder
What number goes in the blank? 1,000 ÷ ___ = 90 R 10
1. The 10 is left over, so it was not shared. Take it away first: 1,000 − 10 = 990.
2. Now 990 ÷ ___ = 90, so the divisor is 990 ÷ 90 = **11**.
The same idea works in a multiplication. For 11 × ___ + 10 = 1,000 take the 10 away, and then divide by 11.
#example Example 2: Two operations on one side
What number goes in the blank? 1,313 ÷ 13 = 90 + ___
1. Find the side you know: 1,313 ÷ 13 = 101.
2. The other side must be 101, too. 90 and how much are 101? It is **11**.
#example Example 3: A blank on the other side
What number goes in the blank? 1,111 ÷ 11 = ___ ÷ 15
1. The side you know: 1,111 ÷ 11 = 101.
2. Now ___ ÷ 15 = 101. Multiply: 101 × 15 = **1,515**.
Do not copy the 1,111. The divisor is greater on the right side, so the dividend must be greater, too.
#example Example 4: A product on one side
What number goes in the blank? 1,320 ÷ ___ = 11 × 10
The right side is 110. So 1,320 ÷ ___ = 110, and the divisor is 1,320 ÷ 110 = **12**.
#example Example 5: Letters for numbers
A ÷ 36 = 35, and A ÷ 14 = B. What is B?
1. The letter A stands for the same number in both equations.
2. The first equation has only one letter, so start there: A = 35 × 36 = 1,260.
3. Now the second one: B = 1,260 ÷ 14 = **90**.
#watch Watch out
- The equal sign does not say "here comes the answer". It says that both sides have the same value.
- To find a missing divisor you divide. 990 × 90 would be far too great.
#check Check yourself
Put your number into the blank and work out both sides. If they are equal, you are right. This check always works.
#sum Remember
- Missing dividend: multiply. Missing divisor: divide by the quotient.
- Take a remainder away first.
- First find the side without a blank.`),

  // ---- 5.7.2 ----
  cn: lesson(`
# Now you choose the numbers
Most of the time you get two numbers and look for the quotient. Here it is the other way around: you know the quotient and look for the numbers. There are many pairs for every quotient. For the quotient 11 you can take 220 and 20, or 330 and 30, or 1,012 and 92.
# Build a pair
Take any divisor you like and multiply it by the quotient. That gives the dividend. For the quotient 11 and the divisor 92: 92 × 11 = 1,012. So 1,012 ÷ 92 = **11**.
#example Example 1: Which pair is right?
Which two numbers have a quotient of 11: 836 and 76, or 846 and 76?
1. Do not divide. Multiply! 76 × 11 = 836.
2. So 836 and 76 are right.
The last digit helps you to be quick: 6 × 1 = 6, so the dividend must end in 6. Here both numbers do, and you have to work it out. But a number that ends in another digit would be out at once.
#example Example 2: With a remainder
Which number divided by 59 gives 11 R 8?
1. 59 × 11 = 649.
2. Add the remainder: 649 + 8 = **657**.
#example Example 3: Between two numbers
Is the quotient 6,280 ÷ 56 between 110 and 120?
1. 56 × 110 = 6,160. That is less than 6,280.
2. 56 × 120 = 6,720. That is more than 6,280.
3. So yes, the quotient is between them.
You did not have to find the exact quotient.
#example Example 4: Which quotient is greater?
4,800 ÷ 80 or 3,600 ÷ 30? The first dividend is greater. But look at the divisors, too. 4,800 ÷ 80 is 60, and 3,600 ÷ 30 is 120. The smaller dividend has the greater quotient, because it is shared among fewer groups.
#example Example 5: The divisor must fit
4,000 ÷ ___ is between 100 and 110. Which number can go in the blank: 32, 38 or 44?
1. Try 32: 32 × 110 = 3,520. That is less than 4,000, so the quotient is more than 110. The divisor is too small.
2. Try 44: 44 × 100 = 4,400. That is more than 4,000, so the quotient is less than 100. The divisor is too big.
3. Try 38: 38 × 100 = 3,800 fits, and 38 × 110 = 4,180 is too much. So the quotient is between 100 and 110.
Remember what happened: the smaller divisor made the quotient too great.
#watch Watch out
- A greater dividend does not always give a greater quotient. Look at both numbers.
- Is the quotient too great? Then you need a greater divisor, not a smaller one.
#check Check yourself
Multiply the divisor by the quotient, and add the remainder if there is one. You must get the dividend.
#sum Remember
- Divisor × quotient = dividend. This finds and checks every pair.
- Multiply the divisor by both ends to see if a quotient lies between them.
- The last digit helps you to leave out wrong pairs.`),

  // ---- 5.8.1 ----
  w4: lesson(`
# Be a detective
In a longer story there is more than one number, and not every number is important. A detective does not start to calculate at once. A detective asks questions.
1. What do I want to know?
2. What do I know already?
3. What do I have to find out first?
4. Which numbers do not matter?
Then make a plan, calculate, and look back. If your plan does not work, that is no problem. Try another one!
#example Example 1: A number you do not need
A stadium has 7,412 seats in 68 equal rows and 9 gates. How many seats are in each row?
1. You want to know the seats in one row.
2. You need the seats and the rows. The gates do not change anything.
3. 7,412 ÷ 68 = **109** seats.
#example Example 2: Everyone needs a place
3,205 visitors take a boat trip. Each boat holds 31 visitors. How many boats are needed for all of them?
1. 31 × 103 = 3,193, and 3,205 − 3,193 = 12. So 103 boats are full, and 12 visitors are left.
2. They need a boat, too: **104** boats.
#example Example 3: Something is paid first
A museum has $4,000. It pays $340 for paint and spends the rest on frames at $30 each. How many frames does it buy?
1. The paint is paid first: 4,000 − 340 = 3,660. That is the money for the frames.
2. 3,660 ÷ 30 = **122** frames.
#example Example 4: Two kinds of things
A gym buys 15 mats at $64 each and some balls at $22 each. It pays $3,380 in all. How many balls does it buy?
1. You want to know the number of balls. For that you need the money that was spent on balls.
2. For that you need the money for the mats: 15 × 64 = 960.
3. Now go forward again. For the balls: 3,380 − 960 = 2,420.
4. 2,420 ÷ 22 = **110** balls.
Look how the plan was made: from the question backward to what is known. Then you calculate forward.
#watch Watch out
- Do not divide the total at once when a part of it belongs to something else.
- A result in the middle is not the answer. $2,420 is money, but the question asks for balls.
- The remainder can be the answer, or it can mean one more. Read the question again.
#check Check yourself
Tell the story again with your answer in it. 110 balls at $22 are $2,420, and the mats are $960. Together that is $3,380. It fits!
#sum Remember
- Ask what you want to know, and go back from there.
- Leave out numbers that do not matter.
- Check by telling the story with your answer.`),

  // ---- 5.8.2 ----
  mc: lesson(`
# Think in equal parts
"The oak tree is 11 times as old as the little tree." You do not know any age yet, but you can draw a picture. The little tree is one part. The oak tree is 11 parts of the same size. With this picture even long problems become easy.
# What the picture tells you
In the picture the greater number has 11 equal parts, and the smaller one has 1 part.
- One part is the smaller number.
- Both together are 11 + 1 = 12 parts.
- The difference is 11 − 1 = 10 parts.
Now you only need to find out what you know: the greater number, both together, or the difference.
#example Example 1: You know the greater number
A big hall has 1,221 seats. That is 11 times as many as a small hall has. How many seats do both halls have together?
1. 11 parts are 1,221, so one part is 1,221 ÷ 11 = 111. That is the small hall.
2. Together: 1,221 + 111 = **1,332** seats.
For "how many more" you would subtract at the end: 1,221 − 111 = **1,110** seats.
#example Example 2: You know the total
Two shelves have 1,356 books together. The long shelf has 11 times as many as the short one. How many books are on the short shelf?
1. The total is 11 parts and 1 part. That is 12 parts.
2. One part is 1,356 ÷ 12 = **113** books.
#example Example 3: You know the difference
A jar of rice has 11 times as many grains as a spoon. The jar has 1,120 more grains than the spoon. How many grains are on the spoon?
1. The jar has 11 parts, the spoon has 1. The jar has 10 parts more.
2. 10 parts are 1,120, so one part is 1,120 ÷ 10 = **112** grains.
#example Example 4: Three amounts
Three children pick 2,280 berries together. Nina picks 11 times as many as Paul. Rosa picks 8 times as many as Paul. How many more berries does Nina pick than Rosa?
1. Paul has the fewest berries, so he is one part. Nina has 11 parts, and Rosa has 8 parts.
2. All together: 11 + 8 + 1 = 20 parts. One part is 2,280 ÷ 20 = 114 berries.
3. Nina has 11 − 8 = 3 parts more than Rosa: 3 × 114 = **342** berries.
Do not forget Paul! He is one part, too.
#watch Watch out
- "11 times as many" is not "11 more". It means 11 equal parts.
- Do not divide the total by 11. The smaller number belongs to the total, too.
#check Check yourself
Find all the amounts and put them into the story. In example 2: 11 × 113 = 1,243, and 1,243 + 113 = 1,356. That is the total. It fits.
#sum Remember
- Draw the smaller number as one part.
- Total: one part more than the number of times. Difference: one part less.
- Find one part first. Then everything else is easy.`, { "What the picture tells you": { kind: "cstrip", rows: [{ name: "greater", segs: [{ v: "", n: 11 }] }, { name: "smaller", segs: [{ v: "", n: 1 }] }] } as CountPic }),
};
