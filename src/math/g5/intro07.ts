// Grade 5 Topic 7: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import type { FBar } from "../../render/art-frac";
import { lesson } from "../intro";

const bars = (...b: FBar[]): CountPic => ({ kind: "fbar", bars: b });

/** 7.11.2, each version with its own numbers */
const stories = (x: { dist: string; len: string; a: string; b: string; ab: string; sum: string; c: string; d: string; C: string; D: string; C2: string; cd: string; T: string; m: string; less: string; m2: string; m12: string; rest: string }) => lesson(`
# What happens in the story?
The numbers of a story do not tell you what to do. The actions do. So read slowly and make a little movie in your head.
- Two amounts come together: add.
- Something is cut off, used, eaten or given away: subtract.
- You compare: who has more, and how much more? Subtract.
- Something is gone, and you want to know how much there was at the start: put it back, add.
Be careful with single words. "Left" often means subtract, but "3 are left, how many were there at the start?" needs an addition.
#example Example 1: Put together
A path goes ${x.a} ${x.dist} through a park and ${x.b} ${x.dist} along a river. How long is it?
1. The two parts come together: ${x.a} + ${x.b}.
2. Rename with the least common denominator: ${x.ab}.
3. The path is **${x.sum}** ${x.dist} long.
#example Example 2: The fraction is too small
A rope of ${x.c} ${x.len} loses a piece of ${x.d} ${x.len}. How much is left?
1. Something is cut off: ${x.c} − ${x.d}.
2. Rename: ${x.C} − ${x.D}. The first fraction is too small.
3. Take one whole and rename it: ${x.C2} − ${x.D} = **${x.cd}** ${x.len}.
#example Example 3: One number must be found first
A bike tour is ${x.T} ${x.dist} long. In the morning the group rides ${x.m} ${x.dist}. In the afternoon it rides ${x.less} ${x.dist} less than in the morning. How far is it still to go?
1. What do I need? Both parts. The afternoon is not told, so find it: ${x.m} − ${x.less} = ${x.m2}.
2. Both parts together: ${x.m} + ${x.m2} = ${x.m12}.
3. Take them away from the whole tour: ${x.T} − ${x.m12} = **${x.rest}** ${x.dist}.
A small drawing helps: a long line for the tour, and marks for morning, afternoon and rest.
#watch Watch out
- "${x.less} less" is not "only ${x.less}". Subtract it from the other part.
- Do not stop after the first step. Read the question again and see if you have answered it.
- All the numbers must have the same unit before you add or subtract.
#check Check yourself
Estimate with whole numbers. In example 1 the answer must be close to the sum of the two rounded numbers. And an answer that is left over must be less than the amount at the start.
#sum Remember
- Together and at the start: add.
- Left, longer, heavier, farther: subtract.
- Is a number missing in the plan? Find it first.`);

/** 7.12.2, recipes, each version with its own numbers */
const kitchen = (x: { d: string; w: string; a: string; b: string; ab: string; sum: string; n: string; h: string; nh: string; miss: string; G: string; p: string; q: string; pq: string; left: string; L: string; one: string; two: string; cap: string; fit: string }) => lesson(`
# Fractions live in the kitchen
Cooks use fractions every day: half a packet, a quarter of a spoon, one and a half jars. If you can add and subtract fractions, you can change a recipe, see if you have enough, and keep the pot from running over.
# Four questions of a cook
- How much is it all together? Add all the parts.
- How much is still missing? Take what is there away from what you need.
- How much is left? Take what you use away from what you had.
- How much more fits in? Take what is in the pot away from what it holds.
#example Example 1: All together
A granola has ${x.a} ${x.d} of oats and ${x.b} ${x.d} of fruit. How much is that?
${x.ab}, so the two make **${x.sum}** ${x.d}.
#example Example 2: Still missing
A soup needs ${x.n} ${x.w} of water. There are only ${x.h} ${x.w} in the pot. How much is missing?
${x.nh}, so **${x.miss}** ${x.w === "liters" ? "of a liter is" : `${x.w} are`} missing.
#example Example 3: What is left
A cook has ${x.G} ${x.d} of rice and uses ${x.p} ${x.d} and ${x.q} ${x.d}. How much is left?
You can take the two parts away one after the other, or add them first. Here adding is easy: ${x.p} + ${x.q} = ${x.pq}. Then ${x.G} − ${x.pq} = **${x.left}** ${x.d}.
#example Example 4: The recipe two times
For many guests a cook makes a drink two times. Each time it is ${x.L} ${x.w} of juice and ${x.one} ${x.w} of water. The big jug holds ${x.cap} ${x.w}. How much more fits into the jug after that?
1. One time: ${x.L} + ${x.one} = ${x.two}.
2. Two times: add this number to itself.
3. Take it away from ${x.cap}: **${x.fit}** ${x.w} more fit.
#watch Watch out
- "Two times" means everything two times, not only the first thing.
- Flour and water are different things, but the same unit can be added.
- Do not mix up "how much is missing" and "how much is there".
#check Check yourself
Think of the real kitchen. Can the rest be more than you had? Can the missing part be more than the whole recipe? If so, look again.
#sum Remember
- Ask which of the four questions it is.
- Use the least common denominator and give the answer in simplest form.
- Keep the unit in your answer.`);

/** 7.12.3, several steps, each version with its own numbers */
const steps = (x: { dist: string; len: string; vol: string; mass: string; P: string; s1: string; s2: string; s12: string; s3: string; n1: string; n2: string; M: string; both: string; now: string; out: string; inn: string; go: string; start: string; T: string; f: string; mo: string; se: string; fs: string; th: string }) => lesson(`
# First a plan, then the numbers
In a long problem nobody tells you the steps. Good problem solvers do not start to calculate at once. They ask three questions:
1. What do I know?
2. What is asked?
3. What is missing in between?
The answer to the third question is your first step.
#example Example 1: The third side
The fence around a garden in the shape of a triangle is ${x.P} ${x.len} long. Two sides are ${x.s1} and ${x.s2} ${x.len} long. How long is the third side?
I know the whole and two parts, and one part is asked. The two sides are ${x.s1} + ${x.s2} = ${x.s12} ${x.len}. So the third side is ${x.P} − ${x.s12} = **${x.s3}** ${x.len}.
#example Example 2: More than another
Pia carries ${x.n1} ${x.mass} of apples. Jon carries ${x.n2} ${x.mass} more than Pia. How much do they carry together?
Jon's number is missing in between. Find it first: ${x.n1} + ${x.n2} = ${x.M}. Then together: ${x.n1} + ${x.M} = **${x.both}** ${x.mass}.
#example Example 3: Go back to the start
Someone takes ${x.out} ${x.vol} of water out of a barrel. Then ${x.inn} ${x.vol} are poured in. Now there are ${x.now} ${x.vol}. How many were there at the start?
Play the story backward, like a film. What was poured in goes out again: ${x.now} − ${x.inn} = ${x.go}. What was taken out comes back: ${x.go} + ${x.out} = **${x.start}** ${x.vol}.
#example Example 4: Two hidden steps
Three boxes weigh ${x.T} ${x.mass} together. The first weighs ${x.f} ${x.mass}. The second weighs ${x.mo} ${x.mass} more than the first. How much does the third box weigh?
1. The second box: ${x.f} + ${x.mo} = ${x.se}.
2. The first two boxes: ${x.f} + ${x.se} = ${x.fs}.
3. The third box: ${x.T} − ${x.fs} = **${x.th}** ${x.mass}.
#watch Watch out
- "${x.n2} more than Pia" is not what Jon carries. It is only the difference.
- When you go backward, every action turns around: poured in becomes taken out.
- Use one common denominator for all the steps. It saves work and mistakes.
#check Check yourself
Put your answer into the story and play it from the beginning. Do all the numbers fit?
#sum Remember
- Ask what is missing in between. That is the first step.
- Parts of a whole: take the known parts away.
- The start is asked: go backward and turn every action around.`);

export const INTRO7 = {
  // ---- 7.1.1 ----
  es: lesson(`
# Three friends: 0, 1/2 and 1
Some fractions are hard to imagine. What is 11/23 of a cake? But you can see at once that it is almost 1/2, because half of 23 is 11 and a half. The numbers 0, 1/2 and 1 are called benchmarks. They are like signposts: every fraction stands close to one of them.
# How to find the closest benchmark
Compare the numerator with the denominator.
- The numerator is very small next to the denominator, as in 2/23: the fraction is close to 0.
- The numerator is about half of the denominator, as in 11/23: close to 1/2.
- The numerator is almost as great as the denominator, as in 22/23: close to 1.
#example Example 1: Estimate a sum
About how much is 22/23 + 13/25?
1. 22/23 is close to 1.
2. Half of 25 is 12 and a half, so 13/25 is close to 1/2.
3. 1 + 1/2 is 1 1/2. The sum is about 1 1/2.
#example Example 2: Estimate a difference
About how much is 24/25 − 2/23? The first number is close to 1, the second one is close to 0. So the difference is about 1.
#example Example 3: Find a mistake without calculating
A friend says that 13/23 + 14/25 is 27/48. Can that be right?
Both fractions are more than 1/2. Two numbers above 1/2 make more than 1. But 27/48 is less than 1, so it must be wrong. The friend added the numerators and the denominators.
#example Example 4: The estimate is known
You want a sum of about 1 1/2. One fraction is 21/22. What kind of fraction must the other one be?
21/22 is close to 1. So 1/2 is missing, and the other fraction must be close to 1/2, like 12/25.
#watch Watch out
- Big numbers do not make a big fraction. 2/23 is small, although 23 is a big number.
- Do not look only at the numerator. 11 of 23 is about half, but 11 of 12 is almost everything.
#check Check yourself
Draw a line from 0 to 1 in your head and mark 1/2. Where would each fraction stand?
#sum Remember
- Small numerator: close to 0. Half of the denominator: close to 1/2. Almost the denominator: close to 1.
- Round each fraction first, then add or subtract the benchmarks.
- Use the estimate to find mistakes.`),

  // ---- 7.2.1 ----
  eq: lesson(`
# The same amount, other names
Cut a pizza into 4 equal pieces and take 3. Now cut every piece into two. There are 8 pieces, and you have 6 of them. Did you get more pizza? No! 3/4 and 6/8 are two names for the same amount. They are called equivalent fractions.
# The rule
Multiply the numerator and the denominator by the same number. Or divide both by the same number. The value stays the same.
Why? If you multiply 3/4 by 2 at the top and at the bottom, you multiply by 2/2, and that is 1. Times 1 changes nothing.
#example Example 1: A numerator is missing
5/16 = ___/80
1. Compare the denominators: 16 × 5 = 80.
2. So multiply the numerator by 5, too: 5 × 5 = 25.
3. 5/16 is the same as 25/80.
#example Example 2: Simplest form
Write 65/80 in simplest form.
Divide both numbers by the same number, as long as it works. Both can be divided by 5: 65 ÷ 5 = 13 and 80 ÷ 5 = 16. No number greater than 1 divides both 13 and 16. So **13/16** is the simplest form.
#example Example 3: A stop on the way
10/32 = ___/48
32 times what is 48? No whole number works. So make a stop at the simplest form: 10/32 = 5/16. From there it is easy: 16 × 3 = 48, so the numerator is 5 × 3. The missing number is 15.
#example Example 4: Only the sum is known
A fraction is equal to 5/16. Its numerator and its denominator are 105 together. Which fraction is it?
1. In 5/16 itself, 5 + 16 = 21.
2. How many times does 21 fit into 105? 105 ÷ 21 = 5.
3. So multiply both numbers by 5: 25/80. Check it: 25 + 80 = 105.
#watch Watch out
- Adding the same number at the top and at the bottom changes the fraction. 1/2 is not the same as 2/3.
- What you do at the bottom, you must do at the top.
#check Check yourself
Bring both fractions to their simplest form. If they look the same, they are equal.
#sum Remember
- Multiply or divide the top and the bottom by the same number.
- Simplest form: nothing but 1 divides both numbers.
- If no whole number leads from one to the other, go through the simplest form.`),

  // ---- 7.2.2 ----
  lc: lesson(`
# Why do we need a common denominator?
You cannot add 3 apples and 2 cents and say "5". You need the same kind of thing. With fractions the denominator names the kind: thirds, fourths, tenths. Before you can add or compare fractions, give them the same denominator.
# Common and least common
A common denominator of two fractions is a number that both denominators divide. For 1/20 and 1/35 there are many: 140, 280, 420 and so on. The least of them is the **140**. We call it the least common denominator, or LCD. Small numbers are easier to work with.
#example Example 1: Find the LCD
What is the LCD of 3/20 and 4/35?
1. Count by the greater denominator: 35, 70, 105, 140.
2. Stop at the first number that 20 divides. 35, 70 and 105 do not work, but 140 is 20 × 7.
3. The LCD is 140.
Multiplying the two denominators always gives a common denominator, here 700. But often it is not the least one.
#example Example 2: Write both fractions with the LCD
1. 140 is 7 times 20, so multiply 3/20 by 7 at the top and the bottom: 21/140.
2. 140 is 4 times 35, so multiply 4/35 by 4 at the top and the bottom: 16/140.
Now both fractions have the same kind of parts. And you see at once that 3/20 is greater than 4/35.
#example Example 3: Three fractions
What is the LCD of 1/14, 1/21 and 1/6? Count by the greatest denominator: 21, 42. 14 divides 42, and so does 6. The LCD is **42**.
#example Example 4: How much greater is the new numerator?
In example 2 the new numerators are 21 and 16. Their difference is 5. You can find it only after you have renamed both fractions. The old numerators 3 and 4 do not help.
#watch Watch out
- Change the numerator, too. 3/20 is not 3/140.
- The greatest common factor is another number. It divides both denominators and is small. The LCD is at least as great as the greatest denominator.
#check Check yourself
Divide the LCD by each denominator. There must be no remainder.
#sum Remember
- Count by the greatest denominator until the others divide the number.
- Multiply top and bottom by the same number.
- The product of the denominators works, but may not be the least.`),

  // ---- 7.3.1 ----
  ma: lesson(`
# Parts must have the same size
In the picture the first strip shows 1/2 and the second one 1/5. How much is that together? You cannot count "2 parts", because one part is much bigger than the other.
The third strip helps. It is cut into 10 equal parts. 1/2 is the same as 5 of these parts, and 1/5 is the same as 2 of them. Now you can count: 7 parts of 10.
#example Example 1: Read a strip
A strip is cut into 10 equal parts. 5 are blue and 2 are orange.
1. Blue: 5/10. In simplest form that is 1/2.
2. Orange: 2/10, and that is 1/5.
3. Together: 1/2 + 1/5 = 5/10 + 2/10 = **7/10**.
#example Example 2: More than one strip
What is 4/5 + 1/2?
1. In tenths: 8/10 and 5/10. That makes 13 parts.
2. One strip has only 10 parts. So one strip is full, and 3 parts are on the next strip.
3. The sum is **1 3/10**.
#example Example 3: How much is missing?
A strip with 10 parts has 5 blue parts and 2 orange ones. How much more must be colored so that 9/10 of the strip is colored?
1. There are 5 + 2 = 7 colored parts.
2. 9/10 means 9 parts. So 9 − 7 = 2 parts are missing.
3. 2 of 10 parts are 2/10, and in simplest form that is 1/5.
If the goal is written in simplest form, like 4/5, change it into the parts of your strip first: 8/10.
#watch Watch out
- Do not add the denominators. 1/2 + 1/5 is not 2/7. Look at the strips: 2/7 is even less than 1/2!
- Count all the parts of the strip, the white ones, too. They tell you the denominator.
#check Check yourself
The sum must be greater than each of the two fractions. Is it?
#sum Remember
- Cut the strips into parts of the same size.
- Then count the parts. The denominator stays.
- At the end, write the fraction in simplest form.`, { "Parts must have the same size": bars({ n: 2, k: 1 }, { n: 5, k: 0, k2: 1 }, { n: 10, k: 5, k2: 2 }) }),

  // ---- 7.3.2 ----
  af: lesson(`
# From the picture to the numbers
With strips you saw that parts must have the same size before you add them. Now you do the same thing without a picture. It always goes in four steps.
1. Find the least common denominator.
2. Rename both fractions.
3. Add the numerators. The denominator stays.
4. Write the answer in simplest form. If it is greater than 1, write a mixed number.
#example Example 1: One denominator is enough
What is 2/13 + 5/26?
26 is a multiple of 13, so 26 is the LCD. Only the first fraction must be renamed: 2/13 = 4/26. Then 4/26 + 5/26 = **9/26**.
#example Example 2: Both change
What is 3/4 + 5/14?
1. Count by 14: 14, 28. 4 divides 28. The LCD is 28.
2. 3/4 = 21/28 and 5/14 = 10/28.
3. 21/28 + 10/28 = 31/28.
4. 28/28 is one whole, and 3/28 is left: **1 3/28**.
#example Example 3: A sum in a story
A ride takes 3/4 of an hour and a walk takes 1/14 of an hour. Together: 21/28 + 2/28 = 23/28 of an hour. That is less than one hour, and it makes sense.
#example Example 4: Compare first
Add the greatest and the least of these three fractions: 3/4, 5/14 and 9/28.
1. To compare them, use the same denominator for all three: 21/28, 10/28 and 9/28.
2. The greatest is 21/28, the least is 9/28.
3. 21/28 + 9/28 = 30/28. That is 1 2/28, and in simplest form **1 1/14**.
#watch Watch out
- Adding the denominators is the most common mistake. 2/13 + 5/26 is not 7/39.
- Renaming only the denominator is wrong, too. The numerator grows with it.
#check Check yourself
Use the benchmarks 0, 1/2 and 1. 3/4 and 5/14 are about 1 and about 1/2, so the sum is a little more or less than 1 1/2. Is your answer in this area?
#sum Remember
- LCD, rename, add the numerators, simplest form.
- The denominator tells the size of the parts. It is never added.`),

  // ---- 7.4.1 ----
  sm: lesson(`
# Take away parts of the same size
Look at the picture. The strip is cut into 10 equal parts, and 8 of them are shaded. That is 8/10, or 4/5. Then 5 parts are crossed out: 5/10, or 1/2. How much is left? 3 parts of 10.
So 4/5 − 1/2 = 3/10. You could only see it because all the parts have the same size.
#example Example 1: How much more?
One strip shows 7/10, another one 2/5. How much more is shaded on the first strip?
1. Cut the second strip into tenths, too: 2/5 = 4/10.
2. Compare the parts: 7 − 4 = 3 parts more.
3. The difference is **3/10**.
#example Example 2: More than one strip
What is 1 3/10 − 1/2?
Draw one full strip and 3 parts of the next one. You must take 5 parts away. Cross out the 3 parts on the second strip and then 2 more on the full one. 8 parts are left: 8/10, and that is **4/5**.
#example Example 3: Make both strips equal
The first strip has 9 shaded parts of 10 and the second one has 3. How much must go from the first to the second, so that both have the same?
1. The first has 9 − 3 = 6 parts more.
2. If all 6 went to the second strip, it would have too many! Only half of the 6 may go: 3 parts.
3. Now both have 6 parts. 3 parts are **3/10** of a strip.
Try it with coins on the table. When you give one coin away, the difference gets smaller by two.
#watch Watch out
- The crossed-out parts belong to the first number. They were there before.
- Count all the parts of one strip to find the denominator, also when there are two strips.
#check Check yourself
Put the parts that were taken away back. You must get the number from the start: 3/10 + 5/10 = 8/10.
#sum Remember
- Cut both strips into the same kind of parts.
- Cross out, then count what is left.
- Write it in simplest form.`, { "Take away parts of the same size": bars({ n: 10, k: 8, x: 5 }) }),

  // ---- 7.4.2 ----
  sf: lesson(`
# The same four steps
Subtracting fractions works like adding them:
1. Find the least common denominator.
2. Rename both fractions.
3. Subtract the numerators. The denominator stays.
4. Write the answer in simplest form.
#example Example 1: Rename one fraction
What is 11/13 − 9/26?
26 is a multiple of 13. 11/13 = 22/26, and 22/26 − 9/26 = 13/26. 13 is half of 26, so the answer is 1/2. Always look at the end if you can make the fraction simpler!
#example Example 2: Rename both
What is 9/14 − 1/4?
1. The LCD of 14 and 4 is 28.
2. 9/14 = 18/28 and 1/4 = 7/28.
3. 18/28 − 7/28 = **11/28**.
#example Example 3: How far from one half?
How far is 9/14 from 1/2? Write 1/2 as 7/14. Then 9/14 − 7/14 = 2/14, and that is **1/7**.
#example Example 4: A story with a hidden number
A bottle is 27/28 full. Ana drinks 1/4 of the bottle. Ben drinks 1/14 of the bottle less than Ana. How full is the bottle then?
1. Ben's part is not told. Find it first: 1/4 − 1/14 = 7/28 − 2/28 = 5/28.
2. Take Ana's part away: 27/28 − 7/28 = 20/28.
3. Take Ben's part away: 20/28 − 5/28 = 15/28.
#watch Watch out
- Never subtract the denominators. 9/14 − 1/4 is not 8/10. That would be more than you had at the start!
- Put the greater fraction first. If you are not sure which one is greater, rename both and compare.
#check Check yourself
Add the answer to the number you took away. 11/28 + 7/28 = 18/28, and that is 9/14 again.
#sum Remember
- LCD, rename, subtract the numerators, simplest form.
- The answer must be smaller than the first fraction.
- "Less than" in a story: find that number first.`),

  // ---- 7.5.1 ----
  as: lesson(`
# Addition and subtraction belong together
One picture, four sentences. If 3/14 and 1/4 make 13/28, then you know all of these:
- 3/14 + 1/4 = 13/28
- 1/4 + 3/14 = 13/28
- 13/28 − 3/14 = 1/4
- 13/28 − 1/4 = 3/14
The greatest number is the whole, and the other two are its parts. This helps when a number is missing.
# Which number is missing?
- A part is missing, as in 3/14 + ___ = 13/28: subtract the known part from the whole.
- The whole is missing, as in ___ − 1/4 = 3/14: add the two parts.
- The part that was taken away is missing, as in 13/28 − ___ = 3/14: subtract what is left from the whole.
#example Example 1: A missing part
5/14 + ___ = 3/4
1. The whole is 3/4. Subtract: 3/4 − 5/14.
2. 21/28 − 10/28 = **11/28**.
#example Example 2: The rest
5/14 of a wall is green, and 1/4 of it is red. The rest is white. How much is white?
1. Together: 10/28 + 7/28 = 17/28.
2. The whole wall is 28/28. So 28/28 − 17/28 = 11/28 is white.
#example Example 3: Which signs?
3/4 ☐ 1/2 ☐ 1/4 = 1/2
Try it with an estimate. The result is less than 3/4, so more is taken away than is added. 3/4 − 1/2 + 1/4 = 1/4 + 1/4, and that is 1/2. So − and + fit, in this order.
#example Example 4: Go back step by step
I think of a fraction. I add 1/4 to it and then subtract 3/14. I get 9/28. What was my fraction?
Go backward and do the opposite each time.
1. The last step was "subtract 3/14", so add it: 9/28 + 6/28 = 15/28.
2. Before that came "add 1/4", so subtract it: 15/28 − 7/28 = 8/28. In simplest form that is **2/7**.
#watch Watch out
- A − sign does not always mean that you have to subtract. Ask if the whole or a part is missing.
- Work with one common denominator for all the numbers.
#check Check yourself
Put your number into the blank and work out the sentence. Is it true?
#sum Remember
- Part missing: subtract. Whole missing: add.
- Going backward turns + into − and − into +.`),

  // ---- 7.5.2 ----
  t3: lesson(`
# Three or more at once
With three fractions you could add two first and then the third one. But it is faster to find one denominator for all of them and to add all the numerators in one go.
#example Example 1: One denominator for all
What is 1/4 + 3/14 + 2/7?
1. Count by the greatest denominator: 14, 28. Both 4 and 7 divide 28. The LCD is 28.
2. 7/28, 6/28 and 8/28.
3. 7 + 6 + 8 = 21. The sum is 21/28, and that is **3/4**.
# Look before you add
In an addition the order does not matter. So look for fractions that fit together.
#example Example 2: Make a whole
What is 3/14 + 2/13 + 11/14 + 1/2?
3/14 and 11/14 make 14/14, and that is 1. So only 2/13 + 1/2 is left: 4/26 + 13/26 = 17/26. The sum is **1 17/26**.
#example Example 3: The last fraction is missing
1/4 + 3/14 + ___ = 1
1. What is there already? 7/28 + 6/28 = 13/28.
2. What is missing to 28/28? It is **15/28**.
#example Example 4: Two rows with the same sum
Row 1 has the numbers 1/4, 3/14 and 2/7. Row 2 has 1/28, 1/2 and ___. Both rows have the same sum. What number is missing?
1. Work out the row that you know completely: 21/28, as in example 1.
2. Row 2 has 1/28 + 14/28 = 15/28 so far.
3. 21/28 − 15/28 = 6/28. The missing number is 3/14.
#watch Watch out
- All the fractions must be renamed, not only the first two.
- Do not forget the last one. Cross out every number that you have used.
- The LCD of three numbers can be greater than the LCD of two of them.
#check Check yourself
Estimate with 0, 1/2 and 1. Three fractions close to 1/4 make about 3/4. That fits example 1.
#sum Remember
- One common denominator for all the fractions.
- Change the order if two of them make a whole.
- Sum known, one part missing: subtract the parts you know.`),

  // ---- 7.5.3 ----
  a3: lesson(`
# Plus and minus in one line
When + and − stand in one line, go from left to right, like reading. Rename all the fractions first. Then it is as easy as with whole numbers.
#example Example 1: From left to right
What is 3/4 − 5/14 + 1/7?
1. The LCD is 28: 21/28 − 10/28 + 4/28.
2. 21 − 10 = 11, then 11 + 4 = 15.
3. The value is **15/28**.
If you add 10 and 4 first, you take too much away. The + belongs to the 1/7 only.
# Parentheses come first
Parentheses say: do me first! They can change the value.
#example Example 2: Take away a sum
What is 27/28 − (1/4 + 1/14)?
1. In the parentheses: 7/28 + 2/28 = 9/28.
2. 27/28 − 9/28 = 18/28, and that is **9/14**.
You would get the same if you took away 1/4 and then 1/14. Everything in the parentheses is taken away.
#example Example 3: Take away a difference
What is 27/28 − (1/4 − 1/14)?
1. In the parentheses: 7/28 − 2/28 = 5/28.
2. 27/28 − 5/28 = 22/28, and that is **11/14**.
Compare it with example 2. Now less is taken away, so more is left.
#example Example 4: The wrong sign
Tim should add 1/14 to a number, but he subtracts it by mistake and gets 3/4. What is the right answer?
1. Undo the mistake: the number is 3/4 + 1/14.
2. Now do what Tim should do: add 1/14 once more.
3. So the right answer is 3/4 + 1/14 + 1/14 = 21/28 + 2/28 + 2/28 = **25/28**.
One step would only repair the mistake. The second step is the real task.
#watch Watch out
- Left to right, unless there are parentheses.
- In ___ − 1/4 − 1/14 = 3/7 both numbers were taken away. To find the start, add both back.
#check Check yourself
Was more added or more taken away? Then the value must be greater or smaller than the first fraction.
#sum Remember
- One common denominator for the whole line.
- Parentheses first, then from left to right.
- To undo a step, do the opposite.`),

  // ---- 7.5.4 ----
  w3: lesson(`
# Many parts in one story
Now the stories have three or four fractions. Two questions help you to find the way:
- Are these parts of one whole, like a fence, a garden or a book? Then all the parts together can be 1 at most. The rest is 1 minus the parts.
- Or are they amounts, like hours or pizzas? Then the sum can be much more than 1.
#example Example 1: Amounts
Zoe swims for 3/4 hour, rests for 1/14 hour and walks home for 5/28 hour. How long is that?
1. The LCD is 28: 21/28, 2/28 and 5/28.
2. 21 + 2 + 5 = 28, so it is 28/28. That is exactly 1 hour.
#example Example 2: The rest of a whole
5/14 of a garden is grass, 1/4 is flowers and 1/7 is a pond. The rest is a path. What fraction is the path?
1. The parts: 10/28 + 7/28 + 4/28 = 21/28.
2. The whole garden is 28/28. The path is 7/28, and that is 1/4.
#example Example 3: Reach a goal
A group wants to walk 2 hours. So far it was 3/4 hour and 5/14 hour. How much is still missing?
1. So far: 21/28 + 10/28 = 31/28, and that is 1 3/28 hours.
2. 2 − 1 3/28 = **25/28** of an hour.
#example Example 4: As much as both together
Leo reads 1/14 of a book on Monday and 1/4 on Tuesday. On Wednesday he reads as much as on Monday and Tuesday together. What fraction of the book is left?
1. Monday and Tuesday: 2/28 + 7/28 = 9/28.
2. Wednesday is the same again: 9/28.
3. All three days: 18/28. So 10/28 is left, and that is **5/14**.
#watch Watch out
- "What fraction is left?" does not ask for the sum. Take the sum away from 1.
- "1/4 hour" and "1/4 of the book" are different things. You can only add what belongs together.
#check Check yourself
Put all the parts and your answer together. Do they make the whole or the goal?
#sum Remember
- Parts of one whole: together 1 at most.
- Rest = 1 − all the parts.
- A part that is not told must be found first.`),

  // ---- 7.6.1 ----
  em: lesson(`
# About how much?
You have 9 11/13 rolls of ribbon and use 3 1/12 rolls. Is there enough for another 6 rolls? For such a question you do not need an exact answer. Round the numbers and think: about 10 minus about 3 is about 7. Yes, it is enough.
# Round a mixed number
Look at the fraction only.
- Less than 1/2: the whole number stays. 3 1/12 is close to 3.
- More than 1/2: go up to the next whole number. 9 11/13 is close to 10.
If you want to be more exact, round to the nearest half: 4 6/13 is close to 4 1/2.
#example Example 1: A sum
About how much is 9 11/13 + 4 2/17? 9 11/13 is close to 10 and 4 2/17 is close to 4. The sum is about 14.
#example Example 2: Between two whole numbers
Between which two whole numbers is 5 11/13 + 2 8/9?
1. The whole numbers make 5 + 2 = 7.
2. Both fractions are almost 1. Together they make more than 1, but less than 2.
3. So the sum is between 8 and 9.
#example Example 3: More or less than the estimate?
In example 2 you could round to 6 + 3 = 9. Both numbers were rounded up. So the estimate is too great, and the exact sum is less than 9. If both numbers are rounded down, the exact sum is more than the estimate.
#example Example 4: Several numbers
Mia has 15 1/14 rolls of ribbon. She uses 2 12/13, 4 1/15 and 1 17/18 rolls. About how much is left?
1. Round: 15, 3, 4 and 2.
2. She uses about 3 + 4 + 2 = 9 rolls.
3. 15 − 9 = 6. About 6 rolls are left.
#watch Watch out
- Do not just cut off the fraction. 9 11/13 is almost 10, not 9.
- Round each number before you calculate, not the answer at the end.
#check Check yourself
An exact answer must be close to your estimate. If it is 4 or 5 away, there is a mistake.
#sum Remember
- Fraction less than 1/2: round down. More than 1/2: round up.
- Then add or subtract the whole numbers.
- Rounded up: the estimate is too great. Rounded down: it is too small.`),

  // ---- 7.7.1 ----
  ml: lesson(`
# Wholes with wholes, parts with parts
A mixed number has two pieces: whole strips and some parts. To add two mixed numbers, put the whole strips together and the parts together.
The picture shows 1 2/7 in blue and 1 4/7 in orange. There are 2 whole strips and 2 + 4 = 6 parts. The sum is 2 6/7.
#example Example 1: Simplest form
What is 4 5/22 + 3 7/22?
1. Wholes: 4 + 3 = 7.
2. Parts: 5/22 + 7/22 = 12/22.
3. Simplest form: 12/22 = 6/11. The sum is **7 6/11**.
#example Example 2: The parts make a new whole
What is 4 15/22 + 3 9/22?
1. Wholes: 7.
2. Parts: 15/22 + 9/22 = 24/22. That is more than one strip!
3. 22 parts make a whole strip, and 2 parts are left: 1 2/22.
4. 7 and 1 2/22 are 8 2/22, in simplest form **8 1/11**.
It is like money: 130 cents are 1 dollar and 30 cents.
#example Example 3: Numbers that grow
Look at these numbers: 2 3/22, 3 8/22, 4 13/22. They grow by the same amount each time. What comes next?
1. First find the amount. From 2 3/22 to 3 8/22 it is 1 whole and 5 parts: 1 5/22.
2. Check it with the next step: 3 8/22 + 1 5/22 = 4 13/22. Yes!
3. So the next number is 4 13/22 + 1 5/22 = 5 18/22, or **5 9/11**.
#watch Watch out
- The denominator stays. 5/22 + 7/22 is not 12/44.
- Never leave a fraction greater than 1 in the answer. 7 24/22 is not finished.
- Do not forget the new whole when you write the answer.
#check Check yourself
Estimate: 4 15/22 is between 4 and 5, and 3 9/22 is between 3 and 4. So the sum must be between 7 and 9.
#sum Remember
- Add the wholes, add the parts.
- If the parts are more than 1, make a new whole.
- Simplest form at the end.`, { "Wholes with wholes, parts with parts": bars({ n: 7, k: 7 }, { n: 7, k: 2 }, { n: 7, k: 0, k2: 7 }, { n: 7, k: 0, k2: 4 }) }),

  // ---- 7.8.1 ----
  xa: lesson(`
# Two skills become one
You can already do two things: give fractions a common denominator, and add mixed numbers with the same denominator. Put them together, and you can add all mixed numbers.
1. Rename the fractions with the LCD. The whole numbers do not change.
2. Add the wholes and the fractions.
3. If the fraction is greater than 1, make a new whole.
4. Write it in simplest form.
#example Example 1: No new whole
What is 6 3/14 + 2 1/4?
1. The LCD is 28: 6 6/28 + 2 7/28.
2. 6 + 2 = 8 and 6/28 + 7/28 = 13/28.
3. The sum is **8 13/28**.
#example Example 2: A new whole
What is 6 9/14 + 2 3/4?
1. 6 18/28 + 2 21/28.
2. The wholes make 8, and the fractions make 39/28.
3. 39/28 is 28/28 and 11/28, so it is 1 11/28. Together: **9 11/28**.
#example Example 3: Go back to the start
A number minus 2 1/4 is 3 5/14. What is the number? Something was taken away, so put it back: 3 10/28 + 2 7/28 = **5 17/28**.
#example Example 4: Around a rectangle
A rectangle is 3 1/14 units long and 1 1/4 units wide. What is its perimeter?
1. A rectangle has two long sides and two short ones. First add one of each: 3 2/28 + 1 7/28 = 4 9/28.
2. The perimeter is this amount two times: 4 9/28 + 4 9/28 = 8 18/28, or **8 9/14** units.
#watch Watch out
- Only the fraction is renamed. 6 3/14 is 6 6/28, not 12 6/28.
- The new whole goes to the whole numbers. Write it down at once.
#check Check yourself
Round both numbers. 6 9/14 is about 7 and 2 3/4 is about 3, so the sum is about 10. The answer 9 11/28 is close.
#sum Remember
- First the same kind of parts, then add.
- Fraction greater than 1: one more whole.
- "Taken away" and the start is asked: add.`),

  // ---- 7.9.1 ----
  ls: lesson(`
# Take away wholes and parts
The picture shows 2 3/7. Then 1 5/7 is taken away. But there are only 3 single parts, and you need 5! So open a full strip. A full strip is 7 parts, and now you have 10 parts. Take away 5 of them, and 5 are left.
# Rename one whole
On paper you do the same: one whole becomes 7/7.
2 3/7 is 1 whole and 7/7 and 3/7, so it is 1 10/7. Now subtracting is easy: 1 10/7 − 1 5/7 = 5/7.
#example Example 1: No renaming
What is 9 15/22 − 4 9/22?
Parts: 15 − 9 = 6. Wholes: 9 − 4 = 5. The answer is 5 6/22, in simplest form **5 3/11**.
#example Example 2: With renaming
What is 9 5/22 − 4 9/22?
1. 5 parts are fewer than 9 parts. Open one whole: 9 5/22 = 8 27/22.
2. Parts: 27 − 9 = 18. Wholes: 8 − 4 = 4.
3. The answer is 4 18/22, or **4 9/11**.
#example Example 3: From a whole number
What is 6 − 2 9/22? A whole number has no parts at all, so open one whole: 5 22/22 − 2 9/22 = **3 13/22**.
#example Example 4: Two numbers, one sum
Two numbers make 9 5/22 together. One of them is 2 9/22. How much greater is the other one?
1. First find the other number: 9 5/22 − 2 9/22 = 8 27/22 − 2 9/22 = 6 18/22.
2. Now compare: 6 18/22 − 2 9/22 = 4 9/22.
#watch Watch out
- Do not turn the fractions around. 5/22 − 9/22 does not work, and 9/22 − 5/22 is another question.
- When you open a whole, the whole number gets smaller by 1.
- One whole is 22/22, not 10/22. Only in our number system is a trade always 10.
#check Check yourself
Add: 4 18/22 + 4 9/22 = 8 27/22, and that is 9 5/22 again.
#sum Remember
- Enough parts? Subtract parts and wholes.
- Too few parts? Open one whole first.
- Simplest form at the end.`, { "Take away wholes and parts": bars({ n: 7, k: 7 }, { n: 7, k: 7 }, { n: 7, k: 3 }) }),

  // ---- 7.10.1 ----
  xs: lesson(`
# Three steps in the right order
Now the denominators are different, and sometimes the first fraction is too small. Do one thing after the other:
1. Rename the fractions with the LCD.
2. Look: is the first fraction great enough? If not, open one whole.
3. Subtract the parts and the wholes. Write the answer in simplest form.
#example Example 1: Great enough
What is 7 9/14 − 3 1/4?
7 18/28 − 3 7/28: 18 parts are enough. The answer is **4 11/28**.
#example Example 2: Too small
What is 7 3/14 − 3 3/4?
1. Rename: 7 6/28 − 3 21/28.
2. 6 parts are fewer than 21. Open one whole: 7 6/28 = 6 34/28.
3. 34 − 21 = 13 and 6 − 3 = 3. The answer is **3 13/28**.
#example Example 3: What was taken away?
7 3/14 minus a number is 2 1/4. What is the number? If you know the whole and what is left, subtract: 7 6/28 − 2 7/28 = 6 34/28 − 2 7/28 = **4 27/28**.
#example Example 4: First find the secret number
Nora thinks of a number. She adds 1 3/4 and gets 7 3/14. What does she get when she subtracts 2 1/14 from her number?
1. Her number: 7 3/14 − 1 3/4 = 6 34/28 − 1 21/28 = 5 13/28.
2. Now subtract: 5 13/28 − 2 2/28 = **3 11/28**.
#watch Watch out
- Rename first, then decide if you must open a whole. You cannot see it before.
- The two typical mistakes are turning the fractions around and forgetting that a whole was used. Both give a wrong whole number or a wrong fraction.
#check Check yourself
Estimate: 7 3/14 is about 7 and 3 3/4 is about 4, so the answer is about 3. Or add: 3 13/28 + 3 21/28 must be 7 6/28.
#sum Remember
- Rename, look, open a whole if you need to, subtract.
- After opening, the whole number is 1 less.
- Check with addition.`),

  // ---- 7.11.1 ----
  y: lesson(`
# Which way around?
When you add, parts can become a whole. When you subtract, a whole can become parts. These are the two sides of the same trade. In this chapter you need both, sometimes in one line.
- Adding: 11 31/28 is not finished. Make a whole: 12 3/28.
- Subtracting: 12 3/28 may have too few parts. Open a whole: 11 31/28.
#example Example 1: Three numbers
What is 9 3/14 − 2 3/4 + 1 1/2?
1. Rename all: 9 6/28 − 2 21/28 + 1 14/28.
2. Go from left to right. 8 34/28 − 2 21/28 = 6 13/28.
3. 6 13/28 + 1 14/28 = **7 27/28**.
#example Example 2: Parentheses
What is 12 1/2 − (3 3/14 + 2 1/4)?
1. Parentheses first: 3 6/28 + 2 7/28 = 5 13/28.
2. 12 14/28 − 5 13/28 = **7 1/28**.
#example Example 3: Which signs?
8 1/4 ☐ 2 1/2 ☐ 1 3/4 = 7 1/2
Estimate with whole numbers: 8, then 2 or 3, then 2, and the result is 7 or 8. So the two changes almost cancel. 8 1/4 − 2 1/2 = 5 3/4, and 5 3/4 + 1 3/4 = 7 1/2. It fits: − and +.
#example Example 4: The same distance on both sides
On a number line, 11 3/4 is as far above 9 3/14 as another number is below it. What is the other number?
1. Draw the line. 9 3/14 is in the middle.
2. The distance up: 11 21/28 − 9 6/28 = 2 15/28.
3. Go the same distance down: 9 6/28 − 2 15/28 = 8 34/28 − 2 15/28 = **6 19/28**.
#watch Watch out
- Do not add from the right. In a − b + c the c is added, not taken away.
- Write every step. One number that is copied wrong spoils everything.
#check Check yourself
Estimate first, on paper: a small "about 8" in the corner. At the end, compare.
#sum Remember
- One LCD for the whole line.
- Parentheses first, then left to right.
- Too many parts: make a whole. Too few parts: open a whole.`),

  // ---- 7.11.2 ----
  w: stories({ dist: "kilometers", len: "meters", a: "4 9/14", b: "2 3/4", ab: "4 18/28 + 2 21/28 = 6 39/28", sum: "7 11/28", c: "9 3/14", d: "3 1/4", C: "9 6/28", D: "3 7/28", C2: "8 34/28", cd: "5 27/28", T: "24", m: "9 3/4", less: "1 1/2", m2: "8 1/4", m12: "18", rest: "6" }),

  // ---- 7.11.3 ----
  c: lesson(`
# A sentence with a hole
"5 and something make 9." You know at once that it is 4. With mixed numbers the holes are harder to see, but the thinking is the same. When the numbers look difficult, put easy whole numbers in their places and see what you would do.
# Three kinds of holes
- A part is missing: 2 1/4 + ___ = 7 3/14. Subtract: whole minus part.
- The start is missing: ___ − 2 1/4 = 4 3/14. Add: put back what was taken away.
- The part that was taken away is missing: 7 3/14 − ___ = 2 1/4. Subtract: start minus rest.
#example Example 1: The start
___ − 2 3/4 = 4 9/14
Add back: 4 18/28 + 2 21/28 = 6 39/28 = **7 11/28**.
#example Example 2: The part that was taken away
7 3/14 − ___ = 2 1/4
7 6/28 − 2 7/28 = 6 34/28 − 2 7/28 = **4 27/28**.
#example Example 3: Both sides of the equals sign
___ + 1 1/4 = 3 1/2 + 2 3/14
The sign = is like a scale with two pans: both sides weigh the same.
1. Work out the side that you know: 3 14/28 + 2 6/28 = 5 20/28.
2. Now it is an easy hole: ___ + 1 7/28 = 5 20/28. Subtract: **4 13/28**.
#example Example 4: Two letters
A − 2 1/4 = 3 1/14, and A − B = 1 1/2. What is B?
1. The first sentence has only one letter, so start there: A = 3 2/28 + 2 7/28 = 5 9/28.
2. Put it into the second one: 5 9/28 − B = 1 14/28.
3. B is the part that was taken away: 5 9/28 − 1 14/28 = 4 37/28 − 1 14/28 = **3 23/28**.
#watch Watch out
- A + in the sentence does not mean "add now". Ask what is missing: a part or the whole?
- With numbers on both sides, do not put the sum of one side into the hole. The hole is only a part of its side.
#check Check yourself
Write your number into the hole and work out both sides. They must be equal.
#sum Remember
- Part missing: subtract. Start missing: add.
- Try it with easy whole numbers if you are not sure.
- Two sides or two letters: begin where only one thing is unknown.`),

  // ---- 7.12.1 ----
  m: lesson(`
# Turn a story into an equation
An equation is a story in the language of numbers. The thing you do not know gets a letter, for example n. Then you write down what happens, in the same order as in the story. You do not need to know the answer yet!
#example Example 1: Something at the start
Ivy has some clay. She uses 2 1/4 packs. Now 1 3/14 packs are left. How much did she have?
- At the start there are n packs.
- She uses 2 1/4: n − 2 1/4.
- 1 3/14 are left: n − 2 1/4 = 1 3/14.
Now solve it. Put back what was used: n = 1 6/28 + 2 7/28 = **3 13/28**.
#example Example 2: More than another
Max fills 2 1/4 baskets. Eva fills n more, and she has 4 3/14. Max's number and n more make Eva's number: 2 1/4 + n = 4 3/14.
#example Example 3: Two things are used
There are 9 boxes. 2 1/4 and 1 3/14 boxes are used, and n boxes are left. Everything that is used goes into parentheses: 9 − (2 1/4 + 1 3/14) = n.
#example Example 4: Three days
A group needs 8 hours for a stage set. On Friday it works 2 1/4 hours. On Saturday it works 1/14 hour longer than on Friday. How many hours are left for Sunday?
1. Saturday is not told: 2 7/28 + 2/28 = 2 9/28.
2. Both days: 2 7/28 + 2 9/28 = 4 16/28.
3. 8 − 4 16/28 = 3 12/28, in simplest form **3 3/7** hours.
# A picture helps
Draw a bar for the whole and cut it into parts. Write the known numbers into the parts and n into the part that is missing. Then you see if you must add or subtract.
#watch Watch out
- Do not write the numbers in any order you like. 2 1/4 − n and n − 2 1/4 tell two different stories.
- "Longer" makes a number greater, "less" and "shorter" make it smaller.
#check Check yourself
Read your equation aloud as a story. Is it the same story?
#sum Remember
- n stands for what you do not know.
- Write down what happens, in the order of the story.
- Find numbers that are not told before you go on.`),

  // ---- 7.12.2 ----
  r: kitchen({ d: "kilograms", w: "liters", a: "1 1/4", b: "1 3/10", ab: "1 5/20 + 1 6/20 = 2 11/20", sum: "2 11/20", n: "2 1/10", h: "1 3/4", nh: "2 2/20 − 1 15/20 = 1 22/20 − 1 15/20 = 7/20", miss: "7/20", G: "5", p: "1 2/5", q: "1 1/10", pq: "2 1/2", left: "2 1/2", L: "1 3/4", one: "1 1/10", two: "2 17/20", cap: "7", fit: "1 3/10" }),

  // ---- 7.12.3 ----
  s: steps({ dist: "kilometers", len: "meters", vol: "liters", mass: "kilograms", P: "18", s1: "6 1/4", s2: "5 3/8", s12: "11 5/8", s3: "6 3/8", n1: "5 1/3", n2: "1 1/4", M: "6 7/12", both: "11 11/12", now: "7 1/2", out: "3 3/8", inn: "1 1/4", go: "6 1/4", start: "9 5/8", T: "20", f: "5 1/3", mo: "1 1/4", se: "6 7/12", fs: "11 11/12", th: "8 1/12" }),
};
/** 7.11.2, 7.12.2 and 7.12.3, US units */
export const INTRO7_US = {
  w: stories({ dist: "miles", len: "yards", a: "3 11/14", b: "1 3/4", ab: "3 22/28 + 1 21/28 = 4 43/28", sum: "5 15/28", c: "8 1/14", d: "2 1/4", C: "8 2/28", D: "2 7/28", C2: "7 30/28", cd: "5 23/28", T: "15", m: "6 3/4", less: "2 1/2", m2: "4 1/4", m12: "11", rest: "4" }),
  r: kitchen({ d: "cups", w: "cups", a: "2 1/4", b: "1 1/6", ab: "2 3/12 + 1 2/12 = 3 5/12", sum: "3 5/12", n: "3 1/8", h: "1 1/2", nh: "3 1/8 − 1 4/8 = 2 9/8 − 1 4/8 = 1 5/8", miss: "1 5/8", G: "6", p: "1 2/3", q: "2 1/6", pq: "3 5/6", left: "2 1/6", L: "3 1/2", one: "1 1/3", two: "4 5/6", cap: "12", fit: "2 1/3" }),
  s: steps({ dist: "miles", len: "yards", vol: "gallons", mass: "pounds", P: "21", s1: "7 1/4", s2: "6 5/8", s12: "13 7/8", s3: "7 1/8", n1: "8 1/3", n2: "2 1/4", M: "10 7/12", both: "18 11/12", now: "9 1/2", out: "4 5/8", inn: "2 1/4", go: "7 1/4", start: "11 7/8", T: "30", f: "8 1/3", mo: "2 1/4", se: "10 7/12", fs: "18 11/12", th: "11 1/12" }),
};
