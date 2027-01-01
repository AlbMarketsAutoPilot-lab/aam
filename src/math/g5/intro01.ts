// Grade 5 Topic 1: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

const line = (a: number, b: number, more: object = {}): CountPic => ({ kind: "dline", th: true, a, b, by: 1, ...more });
const grid = (ks: number[], labs?: string[], n: 10 | 100 = 100): CountPic => ({ kind: "dgrid", n, ks, ...(labs ? { labs } : {}) });

export const INTRO1 = {
  // ---- 1.1.1 ----
  ev: lesson(`
# What is a power of ten?
Some numbers are so big that their zeros are hard to count. How many zeros are in 10000000000? It is easy to lose your place. A power of ten is a short way to write such a number.
Look at 10⁴. The big number, 10, is the base. The small raised number, 4, is the exponent. The exponent tells how many tens are multiplied:
10⁴ = 10 × 10 × 10 × 10
"Evaluate" means: find the number it stands for.
# Why the zeros grow
Build 10⁴ one ten at a time:
1. Start with one ten: 10. It has one zero, so 10¹ is just 10.
2. Multiply by 10: 100. Now there are two zeros.
3. Multiply by 10 again: 1,000. Three zeros.
4. Multiply by 10 once more: 10,000. Four zeros.
Every ten puts one more zero at the end. So the exponent also tells the number of zeros.
#example Example 1: Write 10⁴ in standard form
1. Read the exponent: **4**.
2. Write a 1.
3. Write 4 zeros after it: 10000.
4. Put in the comma, counting three digits from the right.
10⁴ = **10,000**. We say "**ten thousand**".
# Say it in words
The zeros help you find the name. Three zeros make a thousand, six zeros a million and nine zeros a billion. One more zero makes it ten of them, and two more make it a hundred of them.
So 10¹⁰ has nine zeros and one more: ten billion.
#example Example 2: Add 10⁴ + 10²
1. Find each number first: 10⁴ = 10,000 and 10² = **100**.
2. Then add: 10,000 + 100 = **10,100**.
Do not add the exponents. That would give 10⁶, a million, which is far too much.
#example Example 3: Two steps in a story
A factory makes 10⁶ buttons a day for 10⁴ days. Then it sells 10⁴ of them. How many are left?
1. Multiply to find how many it made. The zeros join: 6 zeros and 4 zeros make 10 zeros. That is 10¹⁰ = 10,000,000,000.
2. "Sells" means take away, so write 10⁴ as a number, too: 10,000.
3. Subtract: 10,000,000,000 − 10,000 = **9,999,990,000**.
#watch Watch out
- 10⁴ is not 10 × 4. That is only 40, but four tens multiplied make 10,000.
- Count only the zeros, not the 1. The number 10,000 has five digits but four zeros.
- Zeros join only when you multiply. When you add or subtract, write out the numbers first.
#check Check yourself
Cover the 1 and count the zeros. Is the count the same as the exponent? Then your number is right.
#sum Remember
- The exponent tells how many tens are multiplied.
- It is also the number of zeros after the 1.
- To add or subtract powers of ten, write each number first.`),

  // ---- 1.1.2 ----
  wp: lesson(`
# From a long number to a short one
Scientists, builders and banks use numbers with many zeros. Writing them out takes time, and one lost zero makes the number ten times too small. With an exponent, one hundred billion is only four digits long: 10¹¹.
In this chapter you go from the long number to the short one.
# Where the exponent comes from
A power of ten is made only of tens multiplied together. Each ten gives one zero:
- 10 × 10 is 100: two tens, two zeros.
- 10 × 10 × 10 is 1,000: three tens, three zeros.
So there are two ways to find the exponent. Count the tens that are multiplied, or count the zeros of the number. Both give the same count.
#example Example 1: Write 100,000,000,000 as a power of ten
1. The base is always 10. Write it down.
2. Count the zeros in groups of three: 000, 000, 000 is nine zeros, and the 100 in front has two more.
3. Nine and two make 11. That is the exponent.
100,000,000,000 = **10¹¹**
#example Example 2: Start from words
How do you write ten billion as a power of ten?
1. Write the number: 10,000,000,000.
2. Count its zeros: 10.
Ten billion is **10¹⁰**.
#example Example 3: Multiply numbers that end in zeros
What is 1,000,000 × 100,000 as a power of ten?
1. Count the zeros of each number: 6 and 5.
2. Why can we join them? The first number is six tens multiplied, and the second is five more tens. Together 6 + 5 = 11 tens are multiplied.
3. The answer is 10¹¹.
It works for three numbers, too. A city has 1,000 streets with 1,000 lamps on each street, and each lamp uses 100,000 tiny lights. First the lamps: 3 and 3 zeros make 6 zeros. Then the tiny lights: 6 and 5 zeros make 11 zeros, 10¹¹ lights.
# Different ways, same power
10 × 10,000,000,000 has 1 + 10 zeros, and 1,000 × 100,000,000 has 3 + 8 zeros. Both are 10¹¹. Many products can name the same power of ten.
#watch Watch out
- Count the tens, not the × signs. In 10 × 10 × 10 there are only two signs, but three tens.
- When you multiply, add the counts of zeros. Never multiply them.
- 10 + 10,000,000,000 is not 10¹¹. When you add, the zeros do not join.
- The base stays 10. 11¹⁰ is a very different number.
#check Check yourself
Write your power of ten as a 1 with zeros. Do you get the number you started with?
#sum Remember
- Count the zeros, or count the tens: the count is the exponent.
- Words first become a number, then a power.
- Multiplying joins the zeros, so add their counts.`),

  // ---- 1.1.3 ----
  mt: lesson(`
# Why this is useful
One pack has 34 stickers. How many stickers are in 1,000 packs? You could add 34 a thousand times, but there is a much faster way. You only need to know what a power of ten does to a number.
A power of ten is made of tens multiplied together. The exponent, the small raised number, tells how many tens, and also how many zeros: 10³ = 10 × 10 × 10 = 1,000 has three zeros.
# What really happens to the digits
Multiply 34 by 10. The 4 ones become 4 tens, and the 3 tens become 3 hundreds. Each digit moves one place to the left and is worth ten times as much. The ones place is now empty, so we write a 0 there: 340.
Multiply by 10 again, and each digit moves once more: 3,400.
That is why we can "write zeros". Each zero shows that the digits moved one more place to the left.
#example Example 1: 34 × 10³
1. Read the exponent: 3. So there are three zeros.
2. Write 34.
3. Write three zeros after it: 34000.
4. Put in the comma: **34,000**.
34 × 10³ = 34 × 1,000 = 34,000.
#example Example 2: A number that already ends in 0
What is 340 × 100?
1. 100 has two zeros.
2. Keep the 0 that 340 already has. It is part of the number.
3. Write two more zeros: **34,000**.
Do you see it? 340 × 100 and 34 × 1,000 are equal. One zero only changed its place.
#example Example 3: Find the missing number
34 × ___ = 3,400,000. Which power of ten is missing?
1. Find the 34 at the start: 34|00000.
2. Count the zeros written after it: 5.
3. The missing number is **10⁵**.
And ___ × 10³ = 340,000? Take away three zeros, one for each ten: 340,000 becomes **340**. Its own zero stays.
#example Example 4: Two steps in a story
A shop has 10³ boxes with 34 pens in each. It sells 10¹ of the boxes, that is 10 boxes. How many pens are left?
1. All the pens: 34 × 1,000 = 34,000.
2. The pens it sold are in boxes, too: 34 × 10 = 340.
3. Subtract: 34,000 − 340 = **33,660**.
In step 2, do not take away 10 pens. The shop sold 10 boxes.
# Which product is greater?
A bigger exponent does not always win, and neither does a bigger first number. 5 × 10³ is 5,000, but 340 × 10² is 34,000. Write out both numbers, then compare.
#watch Watch out
- 10³ is not 10 × 3. It is 1,000, not 30.
- Do not add the power of ten. 34 + 1,000 is only 1,034.
- Do not count the zero that a number already has.
#check Check yourself
Count the zeros you wrote after the first number. There must be as many as the exponent says.
#sum Remember
- Each ten moves every digit one place to the left.
- The exponent tells how many zeros to write.
- Zeros that are already there stay.`),

  // ---- 1.1.4 ----
  up: lesson(`
# The power of ten family
Write the powers of ten in a row: 10¹, 10², 10³, 10⁴ and so on. They are like the steps of a staircase. Each step up is 10 times as much as the step before. Each step down is the number divided by 10.
When you know this, you can work with huge numbers without writing a single zero.
# One step up, one step down
The exponent counts the tens that are multiplied.
- Multiplying by 10 puts one more ten in. The exponent grows by 1: 10 × 10¹¹ = 10¹².
- Dividing by 10 takes one ten out. The exponent gets 1 smaller: 10¹² ÷ 10 = 10¹¹.
The base stays 10 all the time.
#example Example 1: How many times as great?
10¹⁴ is how many times as great as 10⁹?
1. Count the steps from 9 up to 14: 14 − 9 = 5.
2. Each step is times 10, so five steps are 10 × 10 × 10 × 10 × 10.
3. That is 10⁵ = 100,000.
10¹⁴ is **100,000 times** as great as 10⁹. It is not 5 times as great: 5 is only the number of steps.
#example Example 2: How many groups?
A company prints 10¹² tickets in rolls of 10⁷. How many rolls is that?
1. "How many groups" means divide: 10¹² ÷ 10⁷.
2. Take seven tens away from twelve tens: 12 − 7 = 5 tens are left.
3. 10⁵ = **100,000** rolls.
#example Example 3: A missing power
10⁶ × ___ = 10¹⁶
1. There are 6 tens now, and 16 are needed.
2. 16 − 6 = 10 more tens are missing.
3. The missing power is **10¹⁰**.
#example Example 4: Think about the time
A printer makes 10⁴ stickers in 10 minutes. How long does it need for 10⁹ stickers?
1. How many times as many stickers? 9 − 4 = 5 steps, so 100,000 times as many.
2. It needs 100,000 times as long, too.
3. The first stickers took 10 minutes, not 1. So multiply: 100,000 × 10 = **1,000,000** minutes.
The number of times is not yet the answer. Always go back to the time at the start.
#watch Watch out
- "Times as great" and "more than" are different. 10³ is 10 times as great as 10², but it is 900 more.
- To compare, subtract the exponents. Do not divide them.
- Never change the base. 10 × 10¹¹ is not 100¹¹.
#check Check yourself
Try your idea with small numbers. 1,000 is 10 times 100, and the exponents 3 and 2 are one step apart. Does your rule work here, too?
#sum Remember
- One step up is times 10, one step down is divided by 10.
- The difference of the exponents counts the steps.
- As many steps, as many zeros in "how many times".`),

  // ---- 1.2.1 ----
  se: lesson(`
# One number, many ways to write it
The number 40,500,600,000 looks long, but it is built from only three digits that are not 0: a 4, a 5 and a 6. The zeros keep the other places. Expanded form takes the number apart and shows what each digit is worth.
Standard form is the usual way, with digits and commas.
# Three kinds of expanded form
In 40,500,600,000 the 4 is worth 40,000,000,000, the 5 is worth 500,000,000 and the 6 is worth 600,000. You can write this in three ways:
- With values: 40,000,000,000 + 500,000,000 + 600,000
- With digits and place values: 4 × 10,000,000,000 + 5 × 100,000,000 + 6 × 100,000
- With exponents: 4 × 10¹⁰ + 5 × 10⁸ + 6 × 10⁵
They all say the same. The exponent is the number of zeros of the place value.
#example Example 1: Take a number apart
Write 70,030,000,800 in expanded form.
1. Start at the left. The 7 has ten digits after it, so it is worth 7 with ten zeros: 70,000,000,000.
2. The 3 has seven digits after it: 30,000,000.
3. The 8 has two digits after it: 800.
4. Skip the zeros. They are worth nothing, so they get no part of their own.
70,030,000,800 = 70,000,000,000 + 30,000,000 + 800
With exponents: 7 × 10¹⁰ + 3 × 10⁷ + 8 × 10²
#example Example 2: Put a number together
Write 2 × 10¹⁰ + 9 × 10⁶ + 4 × 10³ in standard form.
1. The biggest exponent is 10, so the number has 11 digits. Write 2 and ten empty places.
2. The 9 needs six digits after it, and the 4 needs three.
3. Fill every empty place with 0.
The number is **20,009,004,000**.
#example Example 3: A missing number with a twist
60,250,000,000 = 6 × 10¹⁰ + ___ × 10⁷
1. What is still missing? Take away the part you have: 60,250,000,000 − 60,000,000,000 = 250,000,000.
2. How many groups of 10⁷ are in 250,000,000? Take away seven zeros: 25.
3. The missing number is **25**.
Usually one digit stands in front of each place value, but a bigger number can stand there, too. Then it reaches into the places on its left: 25 × 10⁷ is the same as 2 × 10⁸ + 5 × 10⁷.
#watch Watch out
- Do not write the digits side by side. 7, 3 and 8 make only 738. The zeros hold the empty places.
- Count the digits after a digit, not the digit itself, to find its zeros.
- 10⁷ is not 70. It is a 1 with seven zeros.
#check Check yourself
Add the parts again, one under the other, with the ones lined up. You must get the number you started with.
#sum Remember
- Each digit that is not 0 gives one part: the digit times its place value.
- The exponent is the number of zeros of the place value.
- In standard form, every empty place gets a 0.`),

  // ---- 1.2.2 ----
  pv: lesson(`
# Why the place matters
In 7,000 and in 70 you see the same digit, a 7. But one is worth much more than the other. A digit alone does not tell you its value. Its place does.
Big numbers are easy to read when you know their groups. Each group has three places: ones, tens and hundreds.
# The groups
From the right, the groups are:
- ones, tens, hundreds
- thousands, ten thousands, hundred thousands
- millions, ten millions, hundred millions
- billions, ten billions, hundred billions
The commas show where a new group begins.
#example Example 1: Place and value
What is the 3 worth in 63,000,000,000?
1. Go from the right and name each group: ones, thousands, millions, billions.
2. The 63 stands in the billions group. The 3 is its last digit, so it is in the billions place.
3. The value is the digit times the place: 3 × 1,000,000,000 = **3,000,000,000**.
# Each place is 10 times the next
Move one place to the left, and a digit is worth 10 times as much. Two places are 10 × 10 = 100 times, and three places are 1,000 times.
#example Example 2: Compare the same digit
How many times the value of the 6 in 6,000 is the value of the 6 in 60,000,000,000?
1. The first 6 is worth 6,000 and the other one 60,000,000,000.
2. Count the places between them: 7.
3. Seven places are seven times "times 10": **10,000,000 times**.
#example Example 3: Too many for one place
A number has 3 ten billions and 14 billions. What is the number?
1. A place can hold only 9. But 10 billions make 1 ten billion.
2. So 14 billions are 1 ten billion and 4 billions.
3. Together: 4 ten billions and 4 billions, **44,000,000,000**.
You can also add the values: 30,000,000,000 + 14,000,000,000.
#example Example 4: How many fit?
How many ten thousands are in 25,000,000,000? Divide by 10,000: take four zeros away. That leaves **2,500,000**.
#example Example 5: How much more?
How much more is the first 5 worth than the second 5 in 50,000,500,000?
1. The first 5 is worth 50,000,000,000.
2. The second 5 is worth 500,000.
3. "How much more" asks for the difference: 50,000,000,000 − 500,000 = **49,999,500,000**.
"How many times" would be a different question. There you count the places.
#watch Watch out
- Hundred thousands and hundred millions sound alike. Look at the group first.
- The value is not the digit. The 3 in 63 billion is worth three billion, not 3.
- Do not just write 14 into one place. Regroup.
#check Check yourself
Write the value with all its zeros under the number, lined up on the right. The digit must stand right under itself.
#sum Remember
- Group first, then the place inside the group.
- Value = digit times place.
- Ten of one place make one of the next place to the left.`),

  // ---- 1.2.3 ----
  nw: lesson(`
# Big numbers have a pattern
The name of a number like 23,040,005,600 looks hard, but you only have to read numbers up to 999. The commas cut the number into groups of three digits, and each group has a family name: billion, million, thousand. The last group has no family name.
#example Example 1: From digits to words
Read 23,040,005,600.
1. Cut at the commas: 23 | 040 | 005 | 600.
2. Read each group and add its family name.
3. 23 billion, 40 million, 5 thousand, 600.
In words: **twenty-three billion, forty million, five thousand, six hundred**.
Step 3 mixes digits and words. That is the short word form, and newspapers often use it.
# Zeros are quiet
A group of only zeros is not read at all: 8,000,000,020 is eight billion, twenty. Zeros at the start of a group are not read, either: 040 is just forty.
In whole numbers we never say "and". You will need "and" later, for the decimal point.
#example Example 2: From words to digits
Write fifty-one billion, seven million, eighty.
1. Listen for the family names: 51 billion, 7 million, no thousand, 80.
2. Every group after the first one needs three digits. Write zeros in front: 007 and 080.
3. The thousands are not named, so their group is 000.
The number is **51,007,000,080**.
#example Example 3: Compare words and digits
Which is greater: two billion, five hundred million or 2,050,000,000?
1. Write the words in digits: 2,500,000,000.
2. Count the digits. Both have ten.
3. Compare from the left: 2 and 2 are equal, then 5 is greater than 0.
Two billion, five hundred million is greater.
#example Example 4: Words, a change, and words again
A company had nineteen billion, nine hundred seventy million, four dollars. It earned 60 million dollars more. How much is that in words?
1. In digits: 19,970,000,004.
2. Add 60 million: 970 million and 60 million are 1,030 million. That is 1 billion and 30 million.
3. So the billions grow to 20: 20,030,000,004.
In words: **twenty billion, thirty million, four**.
Always change the digits, not the words. Then you see when a group goes past 999 and gives 1 to the next group.
#watch Watch out
- 51,7,80 is not a number. Fill each group up to three digits.
- 5 thousand is 005 in its group, not 500 or 050.
- A number that starts with a bigger digit is not always greater. First count the digits.
#check Check yourself
Read your number aloud, group by group. Do you hear the same words?
#sum Remember
- Read three digits, say the family name, go on.
- Groups of only zeros are quiet in words, but in digits they need 000.
- No "and" in whole numbers.`),

  // ---- 1.3.1 ----
  fd: lesson(`
# Two ways to write a part
A sprinter wins by a few thousandths of a second. You can write such a small part as a fraction or as a decimal. They are two names for the same number, and you can change one into the other.
Cut one whole into 10 equal parts, and each part is a tenth. Cut each tenth into 10 parts again, and you have hundredths. Cut once more, and you have 1,000 tiny parts: thousandths.
# The places tell the bottom number
- One place after the point: tenths, bottom number 10.
- Two places: hundredths, bottom number 100.
- Three places: thousandths, bottom number 1,000.
#example Example 1: From a fraction to a decimal
Write 19/1,000 as a decimal.
1. Thousandths need three places after the point.
2. 19 has only two digits, so put a 0 in front: 019.
3. 19/1,000 = **0.019**
With a whole number it is just as easy: 6 19/1,000 is **6.019**. The 6 stays before the point.
#example Example 2: From a decimal to a fraction
Write 0.507 as a fraction.
1. Count the places after the point: three. The bottom number is 1,000.
2. The digits after the point are the top number: 507.
0.507 = **507/1,000**
# Other bottom numbers
What if the bottom number is 4 or 8? Then give the fraction a new name with 10, 100 or 1,000 at the bottom. Multiply the top and the bottom by the same number. The parts get smaller, but there are more of them, so the amount stays the same.
#example Example 3: Rename first
Write 1/8 as a decimal.
1. Which number times 8 gives 10, 100 or 1,000? 8 × 125 = 1,000.
2. Multiply the top by 125, too: 1/8 = 125/1,000.
3. Now write it as a decimal: **0.125**.
In the same way 1/4 = 25/100 = **0.25**.
#example Example 4: Batting averages
A batting average is hits divided by times at bat, written in thousandths. A player got 7 hits in the first 25 times at bat and 9 hits in the next 25. What is the average for all of them?
1. Put everything together first: 7 + 9 = 16 hits in 25 + 25 = 50 times at bat.
2. Rename 16/50. 50 × 20 = 1,000, so the top is 16 × 20 = 320.
3. 320/1,000 = **0.320**
Players say "three twenty". The 0 at the end shows that the average is in thousandths.
#watch Watch out
- 19/1,000 is not 0.19. That would be 19 hundredths.
- 1/4 is not 1.4. The bar does not turn into a point.
- What you do to the bottom, do to the top as well.
#check Check yourself
Read your decimal aloud with its last place: 0.019 is "nineteen thousandths". Do you hear the fraction?
#sum Remember
- Thousandths have three places after the point.
- Fill empty places with zeros.
- For other bottom numbers, rename the fraction to 10, 100 or 1,000 first.`),

  // ---- 1.3.2 ----
  rp: lesson(`
# Neighbors in the place-value house
Think of ten dimes. Together they are worth one dollar. And ten pennies are worth one dime. Our numbers work the same way: ten of one place make one of the next.
This also works after the decimal point:
- 1 whole is 10 tenths.
- 1 tenth is 10 hundredths.
- 1 hundredth is 10 thousandths.
# Left is 10 times, right is 1/10
Each place is worth 10 times as much as the place to its right. And it is worth 1/10 of the place to its left. One tenth of something is what you get when you divide it by 10.
So the digits move:
- 10 times a number: each digit moves one place to the left.
- 1/10 of a number: each digit moves one place to the right.
The point never moves. The digits do.
#example Example 1: Move the digits
What is 10 times 0.025? The 2 hundredths become 2 tenths, and the 5 thousandths become 5 hundredths: **0.25**.
What is 1/10 of 0.25? Now everything moves back to the right: **0.025**.
Two places are 100 times or 1/100, and three places are 1,000 times or 1/1,000.
#example Example 2: The same digit in two numbers
How many times the value of the 8 in 2.018 is the value of the 8 in 28.15?
1. In 28.15 the 8 is worth 8 ones. In 2.018 it is worth 8 thousandths.
2. From thousandths to ones there are three places.
3. 10 × 10 × 10 = 1,000, so it is 1,000 times the value.
The other way around, the 8 in 2.018 is worth 1/1,000 of the 8 in 28.15.
#example Example 3: Count the small parts
How many thousandths are in 1.25?
1. Write three places: 1.250.
2. Read all the digits as one number: **1,250** thousandths.
Why does it work? 1 whole is 1,000 thousandths, 2 tenths are 200 and 5 hundredths are 50.
#example Example 4: Work backward
1/10 of a number is 0.012. What is 100 times the number?
1. First find the number. It is 10 times as much as its tenth: 10 times 0.012 is 0.12.
2. Now take 100 times the number: move each digit two places to the left. 0.12 becomes **12**.
Read slowly. The number you see is not the number the question asks about.
#watch Watch out
- "10 times" is not "10 more". 10 more than 0.25 is 10.25.
- 1/10 of a number makes it smaller, not 1 tenth less.
- When you go to the right, you may need a new 0 after the point.
#check Check yourself
Go back. If 10 times your answer gives the first number again, then your 1/10 was right.
#sum Remember
- One place to the left: 10 times as much.
- One place to the right: 1/10 as much.
- Count the places between two digits; each one is a "times 10".`),

  // ---- 1.3.3 ----
  di: lesson(`
# See a decimal
A decimal like 4.513 is easier to understand when you can see it. In this chapter you read decimals from number lines, from squares and from a place-value chart.
# The number line under a magnifying glass
Between 4.51 and 4.52 there seems to be nothing. But look closer: there is room for 10 equal steps. Each step is one thousandth, 0.001.
#example Example 1: Read a point
Which decimal is at the red dot?
1. Read the label before the dot: 4.51. With three places it is 4.510.
2. Count the small steps from there to the dot: 3.
3. Three steps are 3 thousandths: **4.513**.
You can also count back from 4.52. The dot is 7 steps before it, and 4.520 less 7 thousandths is 4.513 again.
# Before a tall tick
The tall ticks show tenths. If a point is 4 steps before 2.7, count back from 2.700: 2.699, 2.698, 2.697, 2.696.
#example Example 2: Distance and middle
Look at A and B. How far apart are they, and which number is halfway between them?
1. A is at 0.632 and B is at 0.638.
2. Count the steps between them: 6. They are 0.006 apart.
3. Half of 6 is 3. Go 3 steps from A: the middle is **0.635**.
#example Example 3: One jump more
Look at A and B in Example 2 again. B is halfway between A and a point C. Where is C?
1. "Halfway" means that A to B is as far as B to C.
2. A to B is 6 steps, so go 6 more steps from B.
3. 0.638 and 6 thousandths are **0.644**.
#example Example 4: A square as one whole
The square is one whole, cut into 100 small squares. Each small square is one hundredth. Now think of each small square cut into 10 thin strips: each strip is one thousandth.
12 small squares are shaded. That is 12 hundredths, or **120** thousandths.
#example Example 5: A place-value chart
A chart gives every digit its place. Read it from the top and put the point after the ones: 3 tens, 0 ones, 8 tenths, 0 hundredths and 4 thousandths are **30.804**. Write every 0, or the other digits slide into the wrong places.
#watch Watch out
- One small step is a thousandth, not a hundredth. 3 steps after 4.51 is 4.513, not 4.54.
- Start at the label next to the point, not at the far one.
#check Check yourself
Your number must lie between the two labels around the point. Write the labels with three places and compare.
#sum Remember
- Between two hundredths there are 10 steps of 0.001.
- Label first, then count the steps.
- One small square of the hundred is 10 thousandths.`, {
    "Example 1: Read a point": line(4510, 4520, { dot: 4513 }),
    "Example 2: Distance and middle": line(630, 640, { pts: [[632, "A"], [638, "B"]] }),
    "Example 4: A square as one whole": grid([12]),
    "Example 5: A place-value chart": { kind: "table", comma: true, head: ["Place", "Digit"], rows: [["tens", 3], ["ones", 0], ["tenths", 8], ["hundredths", 0], ["thousandths", 4]] },
  }),

  // ---- 1.3.4 ----
  md: lesson(`
# One picture, many names
A picture can show a fraction and a decimal at the same time. The big square is always one whole. Its shaded part is the number.
#example Example 1: Name the shaded part
How much of the square is shaded?
1. The square is cut into 100 equal small squares, so each one is a hundredth.
2. Count the full columns first. Each has 10 small squares: 10, 20. Then count the rest: 4 more. That is 24.
3. 24 hundredths is **0.24** or **24/100**.
There is one more name. Each hundredth is 10 thousandths, so 24 hundredths are 240 thousandths: **240/1,000**.
# Simplest form
A fraction is in simplest form when no number greater than 1 divides both the top and the bottom. Divide both by the same number until nothing more fits: 24/100 = 12/50 = **6/25**.
#example Example 2: Show a fraction
How do you shade 3/25 of the square?
1. The square has 100 parts, so rename the fraction with 100 at the bottom.
2. 25 × 4 = 100, so multiply the top by 4 as well: 3 × 4 = 12.
3. Shade 12 small squares: 3/25 = 12/100.
Some squares are cut into 10 strips. For them rename to tenths: 1/2 = 5/10, so shade 5 strips.
#example Example 3: Between two fractions
Is there a number between 1/20 and 1/10?
1. Rename both to hundredths: 5/100 and 10/100.
2. 6, 7, 8 or 9 small squares are more than 5 and fewer than 10. All of them fit.
5 or 10 small squares do not fit: they are equal to one of the two fractions, not between them.
#example Example 4: How much is still missing?
A square has 24 of its 100 small squares shaded. What fraction of the square must still be shaded to show 1/2? Write it in simplest form.
1. Rename the goal: 1/2 = 50/100.
2. 24 are shaded, so 50 − 24 = 26 are missing.
3. 26/100 = **13/50**.
The missing part is not the whole white part. The white part has 76 small squares, but the goal is only 50.
#watch Watch out
- 24 small squares are not 24/1,000. A thousandth is only 1/10 of a hundredth.
- 3/25 does not mean 3 small squares, and not 25, either. Rename first.
- Read carefully: is the shaded part asked for, or the white part?
#check Check yourself
The shaded part and the white part together must make 100 small squares.
#sum Remember
- Small squares are hundredths; each is 10 thousandths.
- To shade a fraction, rename it with 100 (or 10) at the bottom.
- For simplest form, divide the top and the bottom by the same number.`, {
    "Example 1: Name the shaded part": grid([24]),
    "Example 2: Show a fraction": grid([12]),
  }),

  // ---- 1.3.5 ----
  dw: lesson(`
# Why words need care
A coach calls out a time: "Twelve and five hundredths." If you write 12.5, the time is wrong by almost half a second. When you know how decimals are named, that will not happen to you.
# Three parts of a name
1. Read the whole number before the point.
2. Say "and" for the point.
3. Read the digits after the point like a whole number, then name the place of the last digit.
#example Example 1: From digits to words
Read 506.072.
1. Before the point: five hundred six.
2. The point: and.
3. After the point the digits are 072. That is seventy-two, and the last digit, 2, is in the thousandths place.
The name is **five hundred six and seventy-two thousandths**.
We do not say "five hundred and six". The word "and" is kept for the point.
#example Example 2: From words to digits
Write forty and nine thousandths.
1. "Forty" stands before the point.
2. "Thousandths" is the last place, so there are three places after the point.
3. Nine has only one digit. Put it in the last place and fill the others with zeros: 009.
The number is **40.009**.
The last word is the key: tenths have one place, hundredths two and thousandths three.
#example Example 3: With "and" or without it
- "Seven hundred and forty thousandths" has a whole number: 700.040, or **700.04**.
- "Seven hundred forty thousandths" has no "and". All of it is after the point: 0.740, or **0.74**.
One small word, a huge difference! How much greater is the first number? Subtract with the points lined up: 700.040 − 0.740 = **699.3**.
#example Example 4: A wrong name
Someone reads 3.06 as "three and six tenths". What went wrong? The 6 is in the hundredths place, so it is three and six hundredths. "Three and six tenths" is 3.6. The wrong name is 0.54 greater, because 3.60 − 3.06 = **0.54**.
#watch Watch out
- Do not forget the zeros in front. Seventy-two thousandths is 0.072, not 0.72.
- Listen for the ending. "Hundreds" are before the point, "hundredths" are after it.
#check Check yourself
Count the places after the point in your number. Do they fit the last word?
#sum Remember
- "And" is the point.
- The last word tells how many places come after the point.
- Empty places in front get zeros.`),

  // ---- 1.4.1 ----
  xd: lesson(`
# Take a decimal apart
In a decimal, every digit has its own value, also after the point. Expanded form shows all these values as a sum. It is like opening a watch to see its parts.
#example Example 1: Write the values
Write 608.059 in expanded form.
1. 6 is in the hundreds place: 600.
2. 0 tens: nothing to write.
3. 8 ones: 8.
4. 0 tenths: nothing to write.
5. 5 hundredths: 0.05. And 9 thousandths: 0.009.
**608.059** = 600 + 8 + 0.05 + 0.009
# With fractions
Each place after the point is also a fraction: a tenth is 1/10, a hundredth is 1/100 and a thousandth is 1/1,000. So we can write each digit times its place:
608.059 = 6 × 100 + 8 × 1 + 5 × (1/100) + 9 × (1/1,000)
#example Example 2: Put it together again
Write 800 + 0.7 + 0.002 in standard form.
1. Make a place for each digit: hundreds, tens, ones, point, tenths, hundredths, thousandths.
2. 8 goes to the hundreds, 7 to the tenths, 2 to the thousandths.
3. Fill the empty places with 0.
The number is **800.702**.
#example Example 3: Mixed order
Write 0.004 + 90 + 0.3 in standard form. The parts are not in order, so do not just write the digits as they come. Look for the greatest value first: 90, then 0.3, then 0.004. The number is **90.304**.
#example Example 4: More than 9 in one place
What is 2 ones, 23 tenths and 5 hundredths?
1. A place can hold only 9. But 10 tenths make 1 whole.
2. 23 tenths are 2 wholes and 3 tenths, 2.3.
3. Add: 2 + 2.3 + 0.05 = **4.35**.
#example Example 5: Find the missing number
4.35 = 4 × 1 + 1 × (1/10) + ___ × (1/100)
1. Add the parts you have: 4 and 0.1 make 4.1.
2. What is missing up to 4.35? 0.25.
3. 0.25 is 25 hundredths, so the missing number is **25**.
The number shows 3 tenths, but only 1 tenth is written. The other 2 tenths must be in the last part, as 20 hundredths. Then come the 5 hundredths.
#watch Watch out
- A 0 has no part in expanded form, but it must be in the number. Without its zeros, 608.059 would be 68.59.
- Tens and tenths, hundreds and hundredths sound alike. The "th" means after the point.
- Never squeeze two digits into one place. Regroup.
#check Check yourself
Write the parts under each other with the points lined up, and add. You must get your number.
#sum Remember
- Expanded form is the sum of the values of all digits that are not 0.
- After the point, the places are 1/10, 1/100 and 1/1,000.
- Ten of one place make one of the place to its left.`),

  // ---- 1.4.2 ----
  eq: lesson(`
# Different names, same number
One dollar is also 10 dimes or 100 pennies. The name changes, the money does not. Decimals can have many names, too. We call them equivalent, which means equal in value.
# Zeros at the end
Look at 12.4. It has 4 tenths. Cut each tenth into 10 parts, and you have 40 hundredths. That is the same amount, so 12.4 = 12.40. Cut again: 12.400.
You may write zeros after the last digit behind the point, or take them away. The number stays the same.
#example Example 1: Count in smaller parts
How many tenths, hundredths and thousandths are in 12.4?
1. One whole is 10 tenths, so 12 wholes are 120 tenths. With the other 4 there are **124** tenths.
2. Each tenth is 10 hundredths: **1,240** hundredths.
3. Each hundredth is 10 thousandths: **12,400** thousandths.
A quick way: write the number with one, two or three places after the point, then read all the digits as one whole number.
#example Example 2: From parts to a decimal
Which decimal is 3,050 thousandths?
1. The last digit stands in the thousandths place, so three digits are after the point: 3.050.
2. The zero at the end can go: 3.050 = **3.05**.
#example Example 3: A fraction with the same value
Which fraction is equal to 0.460?
1. Three places are thousandths: 460/1,000.
2. Take away the zero at the end: 0.46 is 46/100.
Both are right: 460/1,000 = 46/100. With wholes it looks like this: 12.4 = 12 4/10 = 12 40/100.
#example Example 4: Different parts together
How many hundredths are 2 tenths, 31 hundredths and 60 thousandths together?
1. You cannot add them as they are. They are parts of different sizes, like dimes and pennies.
2. Give them all the same name. 2 tenths are 20 hundredths, and 60 thousandths are 6 hundredths.
3. Now add: 20 + 31 + 6 = **57** hundredths.
#watch Watch out
- A zero at the end changes nothing, but a zero inside does. 12.04 is much less than 12.4, because the 4 is now only 4 hundredths.
- More digits do not make a number greater. 12.400 is not more than 12.4.
- 124 tenths and 124 hundredths are different: 12.4 and 1.24.
#check Check yourself
Write both numbers with three places after the point. If all the digits are the same, the numbers are equal.
#sum Remember
- Zeros at the end of a decimal do not change it.
- One tenth is 10 hundredths, and one hundredth is 10 thousandths.
- Before you add or compare parts, give them the same name.`),

  // ---- 1.4.3 ----
  pd: lesson(`
# Every digit has an address
In 830.592 there are six digits, and each one lives in its own place. If you know the place, you know the value.
Look at the ones place as if it were a mirror. On its left are tens and hundreds. On its right are tenths and hundredths. The names are almost the same, but the ones with "th" are the small ones after the point.
#example Example 1: Find the place and the value
Look at 830.592.
1. The point stands after the ones. So 0 is in the ones place, 3 in the tens place and 8 in the hundreds place.
2. After the point: 5 tenths, 9 hundredths, 2 thousandths.
3. The value is the digit times its place. The 9 is worth 0.09, the 8 is worth 800.
There is no place called "oneths". Right after the point come the tenths.
#example Example 2: Build a number
A number has 7 hundreds, 4 ones and 6 thousandths, and 0 in every other place.
1. Draw a line for each place: _ _ _ . _ _ _
2. Write the 7, the 4 and the 6 in their places.
3. Fill the other places with 0: **704.006**.
#example Example 3: A little more, a little less
What is 0.01 more than 6.395?
1. 0.01 is one hundredth, so look at the hundredths place: there is a 9.
2. 9 and 1 are 10, but a place can hold only 9. Ten hundredths make one tenth.
3. The hundredths become 0 and the tenths grow from 3 to 4: **6.405**.
And 0.01 less than 6.405? You cannot take 1 from 0 hundredths. Open one tenth: it gives 10 hundredths. Take one away, and 9 are left: 6.395 again.
#example Example 4: A number riddle
The tens digit is 5. The ones digit is 2 more than the tens digit. The tenths digit is 4 less than the ones digit. There are 0 hundredths, and the thousandths digit is 1 more than the tens digit. What is the number?
1. Tens: 5.
2. Ones: 2 more than 5 is 7.
3. Tenths: 4 less than 7 is 3.
4. Hundredths: 0. Thousandths: 1 more than 5 is 6.
5. Put them in order: **57.306**.
Take one clue at a time, and write each digit down before you read the next clue.
#watch Watch out
- Tens and tenths are not the same: 3 tens are 30, but 3 tenths are 0.3.
- Do not leave out a 0. It keeps the other digits in their places.
- 9 and 1 more never gives "10" in one place. Regroup to the left.
#check Check yourself
Say the name of every place while you point at the digits: hundreds, tens, ones, point, tenths, hundredths, thousandths.
#sum Remember
- The "th" places are after the point.
- Value = digit times place.
- Ten in one place become one in the place to the left.`),

  // ---- 1.5.1 ----
  cl: lesson(`
# A line that sorts numbers
On a number line, every number has its own spot. The numbers grow to the right. So you never have to wonder which one is greater: the one farther right is greater, the one farther left is less.
# The small steps
Zoom in between 3.6 and 3.61. There are 10 equal steps, and each is one thousandth. The labels are 3.600 and 3.610 when you write them with three places. That makes the numbers in between easy: 3.601, 3.602, 3.603 and so on.
#example Example 1: Compare two points
Which is greater, A or B?
1. A is 2 steps after 3.6: 3.602.
2. B is 7 steps after 3.6: 3.607.
3. B is farther right, so it is greater: 3.602 < 3.607.
The sign < or > opens to the greater number.
#example Example 2: Which number is closest?
Which is closest to 8: 8.02, 7.995 or 8.009?
1. Closest means the smallest distance. It can be on either side.
2. 8.02 is 20 thousandths away. 8.009 is 9 thousandths away. 7.995 is 5 thousandths before 8.
3. The smallest distance is 5 thousandths, so **7.995** is closest.
#example Example 3: Halfway
Which number is halfway between 3.6 and 3.61?
1. Find the distance: 10 thousandths.
2. Take half of it: 5 thousandths.
3. Go that far from the smaller number: **3.605**.
#example Example 4: Halfway, and halfway again
Point P is halfway between 3.6 and 3.608. Point Q is halfway between P and 3.62. Where is Q?
1. First P: the distance is 8 thousandths, half is 4, so P is 3.604.
2. Now use P: from 3.604 to 3.620 there are 16 thousandths. Half is 8.
3. Q is 3.604 and 8 thousandths: **3.612**.
Mark the points on the line as you find them. The second step needs the answer of the first one.
# Times on a line
Runners' times can be put on a number line, too. The least time is farthest left. Write all the times with three places first: 24.5 is 24.500, so it is farther right than 24.056.
#watch Watch out
- Each small step is a thousandth, not a hundredth: 2 steps after 3.6 is 3.602, not 3.62.
- More digits do not mean farther right. 3.607 is left of 3.61.
- For "closest", look on both sides.
#check Check yourself
For halfway, count the steps to both ends. They must be equal.
#sum Remember
- Farther right is greater.
- Give all the numbers three places before you compare.
- Halfway: distance, half of it, add it to the smaller number.`, {
    "Example 1: Compare two points": line(3600, 3610, { pts: [[3602, "A"], [3607, "B"]] }),
    "Example 4: Halfway, and halfway again": line(3600, 3620, { labs: [3600, 3610, 3620], pts: [[3604, "P"], [3612, "Q"]] }),
  }),

  // ---- 1.5.2 ----
  cd: lesson(`
# The trap of the long decimal
Which is greater, 61.3 or 61.298? Many people say 61.298, because 298 is more than 3. But that is wrong! The digits after the point are not a whole number. The 3 means 3 tenths, and 298 means 298 thousandths, which is a little less than 3 tenths.
# Compare place by place
Write the numbers under each other with the points lined up. Start at the left, with the greatest place. The first place where the digits differ decides. After that, nothing else matters.
#example Example 1: 61.3 and 61.298
1. Tens and ones: 61 and 61 are equal. Go on.
2. Tenths: 3 and 2. Here they differ, and 3 is more.
3. So **61.3 > 61.298**.
If you like, fill up with zeros: 61.300 and 61.298. Now both are thousandths, and 300 is more than 298.
#example Example 2: Other names
Compare 0.63, 6/10 and sixty-one hundredths.
1. Write all of them as decimals: 0.63, 0.6 and 0.61.
2. Fill up with zeros: 0.63, 0.60, 0.61.
3. The greatest is 0.63 and the least is 6/10.
#example Example 3: The very next number
What is the least number with three decimal places that is greater than 61.29?
1. Write 61.29 with three places: 61.290.
2. The smallest step is one thousandth.
3. One step more is **61.291**.
And the greatest one that is less than 61.29? One step back: **61.289**.
#example Example 4: Which digits fit?
How many digits from 0 to 9 can go in the box so that 8.□5 is greater than 8.62 and less than 8.9?
1. Try 6: 8.65 is greater than 8.62. It fits. But 5 gives 8.55, which is too small.
2. Go on: 7 gives 8.75 and 8 gives 8.85. Both fit.
3. 9 gives 8.95, greater than 8.9. Too big.
4. The digits 6, 7 and 8 fit. That makes three digits.
Test the digits at both ends with care. That is where mistakes hide.
#watch Watch out
- Longer is not greater. Look at the places, not at how many digits there are.
- A 0 inside makes a difference: 8.05 is less than 8.5. A 0 at the end does not: 8.5 = 8.50.
- When a question asks which one is NOT true, three of the four are true. Check each one.
#check Check yourself
Think of money. 61.30 dollars and 61.29 dollars: which would you rather have?
#sum Remember
- Line up the points and compare from the left.
- The first different digit decides.
- Write fractions and words as decimals first.`),

  // ---- 1.5.3 ----
  od: lesson(`
# Put numbers in line
Sorting is something people do every day: race times, prices, sizes. To put decimals in order, you compare them again and again. With a good plan it is quick.
Least to greatest means: start with the smallest. Greatest to least means: start with the biggest. Read this part of the question twice.
#example Example 1: A plan that always works
Order 0.97, 0.079, 0.907 and 0.097 from least to greatest.
1. Write all of them with three places, one under the other: 0.970, 0.079, 0.907, 0.097.
2. Look at the tenths: 9, 0, 9, 0. The two numbers with 0 tenths come first.
3. Between 0.079 and 0.097 the hundredths decide: 7 is less than 9.
4. Between 0.907 and 0.970 the hundredths decide, too: 0 is less than 7.
The order is **0.079, 0.097, 0.907, 0.97**.
#example Example 2: Fractions in the list
Order 0.08, 3/40 and 0.1 from least to greatest.
1. Rename the fraction: 40 × 25 = 1,000 and 3 × 25 = 75, so 3/40 = 75/1,000 = 0.075.
2. Now all are decimals: 0.080, 0.075, 0.100.
3. The order is 3/40, 0.08, 0.1.
In your answer write the numbers the way they were given.
#example Example 3: A number that fits between
Which number can go in the blank? 5.18, 5.19, ___, 5.2
1. It must be greater than 5.19 and less than 5.2.
2. With three places: between 5.190 and 5.200.
3. 5.191, 5.194 or 5.199 fit. 5.2 does not, because it is equal, and 5.119 is too small.
For a box, as in 5.1□, try the digits one after the other and compare each time.
#example Example 4: The one in the middle
Which number is in the middle when 0.11, 1/8, 0.109, 3/20 and 0.2 are in order?
1. Write decimals: 0.110, 0.125, 0.109, 0.150, 0.200.
2. Order them: 0.109, 0.110, 0.125, 0.150, 0.200.
3. Five numbers have two on each side of the middle. The third one is 0.125, that is **1/8**.
# Races
In a race the least time wins. First place has the least time, second place the next one, and so on.
#watch Watch out
- Do not order by the number of digits. 0.907 is longer than 0.97, but it is less.
- Do not read the part after the point as a whole number: 0.5 is more than 0.45, although 45 is more than 5.
- Did you mix up the direction? Check the first number of your list.
#check Check yourself
Read your list from left to right and compare each number with the next one. Every single step must go the same way.
#sum Remember
- Write all numbers with the same number of places.
- Compare from the left, place by place.
- Fractions become decimals first.`),

  // ---- 1.5.4 ----
  cg: lesson(`
# Compare what you see
Two squares, both the same size, both cut into 100 small squares. The one with more shaded squares shows the greater number. With this picture in your head, decimals are easy to compare.
Each big square is one whole. Each small square is one hundredth, 0.01. And because a hundredth is 10 thousandths, each small square is also 0.010.
#example Example 1: Which is greater?
1. A has 1 full column of 10. That is 10 hundredths: 0.10, or 0.1.
2. B has 9 small squares: 0.09.
3. A has more shaded, so 0.1 > 0.09.
Do you see why 0.09 is less, although 9 is more than 1? Nine small squares do not fill one column.
# Numbers between two models
Is there a number between 0.09 and 0.1? The models differ by just one small square. But cut that small square into 10 thin strips. Each strip is a thousandth. So 0.091, 0.092 and so on up to 0.099 lie between them.
#example Example 2: How much more?
How many thousandths more does a model with 10 shaded squares show than one with 7?
1. Subtract the small squares: 10 − 7 = 3 hundredths.
2. Each hundredth is 10 thousandths: 3 hundredths are **30** thousandths.
#example Example 3: Closest model
Which model is closest to 0.104: one with 9, 10 or 12 shaded squares?
1. In thousandths the models show 90, 100 and 120.
2. 104 is 14 away from 90, 4 away from 100 and 16 away from 120.
3. The model with 10 shaded squares is closest.
#example Example 4: Make them equal
Model A has 10 shaded squares and model B has 4. Some shaded squares move from A to B until both show the same number. Which decimal does each model show then?
1. Together there are 10 + 4 = 14 shaded squares. Moving them does not change this.
2. Share them equally: 7 for each model.
3. Each model shows 7 hundredths: **0.07**.
Only 3 squares moved, not all 6 that A had more. If A gave 6 away, B would have more than A.
#watch Watch out
- Count the shaded squares, not the white ones.
- Hundredths or thousandths? 3 small squares are 3 hundredths, but 30 thousandths.
- 0.104 is not 104 small squares. It is 10 small squares and a little bit more.
#check Check yourself
Count full columns by tens, then the single squares. Count once more from the other side.
#sum Remember
- More shaded is greater.
- One small square is 0.01, the same as 10 thousandths.
- Between two hundredths there are still nine numbers with thousandths.`, { "Example 1: Which is greater?": grid([10, 9], ["A", "B"]) }),

  // ---- 1.6.1 ----
  rd: lesson(`
# What rounding is for
A clock shows 70.351 seconds after a race. Usually nobody needs it so exactly: "about 70.4" is easier to say and to remember. Rounding gives you a simple number close to the exact one.
The question is always: which one is nearest?
#example Example 1: Think of the number line
Round 70.351 to the nearest tenth.
1. Which tenths are around it? 70.3 and 70.4.
2. The middle between them is 70.35.
3. 70.351 is a tiny bit past the middle, so it is nearer to 70.4.
70.351 rounds to **70.4**.
# The quick rule
You do not need to draw a line every time:
1. Find the place you round to.
2. Look at the digit just to its right.
3. If it is 5 or more, add 1 to the place. If it is less than 5, keep the place.
4. Leave out all the digits after the place.
Only that one digit decides. The digits after it do not matter.
#example Example 2: The same number, other places
- 70.351 to the nearest whole number: the tenths digit is 3, less than 5. It rounds to 70.
- 70.351 to the nearest hundredth: the thousandths digit is 1, less than 5. It rounds to **70.35**.
#example Example 3: When there is a 9
Round 70.96 to the nearest tenth.
1. The tenths digit is 9. The digit to its right is 6, so add 1.
2. 9 tenths and 1 more are 10 tenths, which is 1 whole.
3. 70 becomes 71, and there are 0 tenths left: **71.0**.
Write the 0. It shows that you rounded to tenths.
#example Example 4: Which numbers round to 70.4?
Think of numbers with three decimal places.
- The least is 70.350. Its hundredths digit is 5, so it still rounds up.
- The greatest is **70.449**. One thousandth more is 70.450, and that rounds to 70.5.
#example Example 5: Two clues
A number with three decimal places rounds to 70.4 when rounded to the nearest tenth, and to 70.35 when rounded to the nearest hundredth. What is the least it can be?
1. First clue: it is from 70.350 to 70.449.
2. Second clue: it is from 70.345 to 70.354.
3. It must fit both. Only 70.350 to 70.354 are in both groups.
4. The least is **70.350**, and the greatest would be 70.354.
#watch Watch out
- Do not round in steps. 70.449 to tenths is 70.4. If you first make it 70.45 and then 70.5, you are wrong.
- Rounding down does not make the digit smaller. It stays as it is.
- Do not keep digits after the place: 70.351 to tenths is not 70.401.
#check Check yourself
How far is your answer from the number? For tenths it can be at most 0.05 away.
#sum Remember
- Look one digit to the right: 5 or more goes up, less than 5 stays.
- When a 9 goes up, regroup.
- Use every clue the question gives.`, { "Example 1: Think of the number line": { kind: "dline", th: true, a: 70300, b: 70400, by: 10, labs: [70300, 70350, 70400], dot: 70351 } }),

  // ---- 1.6.2 ----
  rw: lesson(`
# Decimals in real life
At a swim meet, in a gym or in a shop, decimals decide who wins and what you pay. The math is the same as before: compare, order, round. The new part is reading the story well.
# Is more better?
Before you compare, ask what winning means:
- In a race, the least time wins. Fast means a small number.
- In gymnastics, the highest score wins.
- A higher batting average is better.
So "fastest" asks for the least number, and "highest score" for the greatest.
#example Example 1: Who wins?
Gymnasts score 9.9, 9.89 and 9.899. Which score wins?
1. Write three places: 9.900, 9.890, 9.899.
2. The highest is 9.900, that is 9.9.
The shortest number wins here. Do not let the extra digits trick you. If you need the two best, take the next one as well: 9.899.
#example Example 2: Second in a list
Batting averages are 0.351, 0.35 and 0.36. Which is the second-highest? In order from the top: 0.360, 0.351, 0.350. The second is 0.351.
#example Example 3: About how much?
A lamp costs $12.35 and a bulb costs $11.80. Round each price to the nearest dollar. About how much do they cost together?
1. $12.35 is nearer to $12, because 3 tenths is less than 5.
2. $11.80 is nearer to $12, because 8 tenths is more than 5.
3. Add the rounded prices: $12 + $12 = **$24**.
Round first, then add. The exact total, $24.15, is not what the question asks for.
#example Example 4: What was the exact time?
A clock shows 69.8 seconds, rounded to the nearest tenth. The exact time can be anything from 69.75 up to 69.85. The time 69.75 still fits, but 69.85 rounds to 69.9.
#example Example 5: Two clues in one story
Jo ran 69.72 seconds and Max ran 69.79 seconds. Ben was slower than Jo but faster than Max. Rounded to the nearest tenth, his time is 69.8 seconds. Which could it be: 69.74, 69.77 or 69.81?
1. Slower means a greater number, faster means a smaller one. So Ben's time is between 69.72 and 69.79. That leaves 69.74 and 69.77.
2. To round to 69.8 it must be at least 69.75.
3. Only **69.77** fits both clues.
Check each clue on its own and cross out what does not fit.
#watch Watch out
- "Slower" sounds like less, but it means more time.
- 9.89 is not more than 9.9. Compare place by place.
- Answer what is asked: the name, the time or the amount.
#check Check yourself
Put your answer back into the story and read it again. Is every sentence true?
#sum Remember
- Decide first: does the least or the greatest number win?
- Write all the numbers with the same number of places.
- For an estimate, round first and add then.`),

  // ---- 1.7.1 ----
  sq: lesson(`
# Numbers that follow a rule
A pattern is a list of numbers where every step follows the same rule. When you find the rule, you can say what comes next, and even what comes much later.
#example Example 1: Find the rule
What is the rule? 0.001, 0.009, 0.017, 0.025
1. Do the numbers grow or get smaller? They grow, so something is added.
2. Subtract the first number from the second: 0.009 − 0.001 = 0.008.
3. Test it on the other steps: 0.009 + 0.008 = 0.017, and 0.017 + 0.008 = 0.025. It works.
The rule is **Add 0.008**.
Always test more than one step. One step alone can trick you.
#example Example 2: What comes next?
9.4, 9.7, 10, ___
1. Each number is 0.3 more than the one before.
2. 10 + 0.3 = **10.3**.
Look at the step from 9.7 to 10. 7 tenths and 3 tenths are 10 tenths, and that is 1 whole. It is not 9.10!
If the numbers get smaller, find the step in the same way and subtract it.
# Keep the points lined up
Add tenths to tenths and hundredths to hundredths. 9.98 + 0.008 is 9.988. Write 9.980 to see it better.
#example Example 3: Jump far ahead
A pattern starts at 0.5 and adds 0.06 each time. What is the 9th number?
1. The 1st number has no step yet. The 2nd has one step, the 3rd has two.
2. So the 9th number has 8 steps, one less than 9.
3. 8 steps of 0.06 are 0.48.
4. 0.5 + 0.48 = **0.98**.
In stories, read closely. "In 8 years" means 8 raises. But "in week 9" means 8 steps, because week 1 is the start.
#example Example 4: A gap of two steps
In a pattern the same number is added each time. The 2nd number is 3.1 and the 4th number is 3.5. What is the 5th number?
1. From the 2nd to the 4th number there are two steps, not one.
2. Both steps together add 3.5 − 3.1 = 0.4.
3. So one step adds half of it: 0.2.
4. The 5th number is one step after the 4th: 3.5 + 0.2 = **3.7**.
#watch Watch out
- The 9th number has 8 steps, not 9.
- 0.06 is not 0.6. Look at the place before you add.
- 10 tenths make a whole: after 9.7 and 0.3 more comes 10.
#check Check yourself
Write the whole pattern with your answer in it. Is every step the same?
#sum Remember
- Find the step by subtracting, then test it.
- Count the steps, not the numbers.
- Line up the points when you add or subtract.`),
};
