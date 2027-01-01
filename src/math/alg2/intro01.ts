// Algebra 2 Topic 1: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions. {metric|US} in the three chapters with units.
import { half2 } from "../alg1/pics";
import { intros } from "./build";
import { graph, path } from "./shared";

const V = (a: number, h: number, k: number) => (x: number) => a * Math.abs(x - h) + k;

export const INTRO01 = intros({
  dr: `
# Two sets of numbers
The **domain** holds every x you may put in. The **range** holds every height that comes out. Both are written as **intervals**:
- [20, 50] means 20 ≤ x ≤ 50. A square bracket takes the end in.
- (20, 50) means 20 < x < 50. A parenthesis leaves the end out.
- [20, ∞) means x ≥ 20. ∞ is no number that you can reach, so it always gets a parenthesis.
- (−∞, ∞) means all numbers.
#example Example 1: From a sign to an interval
30 < x ≤ 70 is (30, 70]. x < 40 is (−∞, 40).
#example Example 2: From a graph
The left end is an open circle, the right end is closed. From left to right: the domain is (−4, 3]. From bottom to top: the range is (−3, 4].
#example Example 3: A lowest point
f(x) = |x − 25| + 60. The absolute value is never less than 0. So the range is [60, ∞), and the domain is (−∞, ∞).
#example Example 4: A story
A pool holds 900 buckets of water. It loses 30 buckets every minute until it is empty. That takes 30 minutes. Domain: [0, 30]. Range: [0, 900].
#example Example 5: One number is missing
f(x) = 50/(x − 20) + 70. You cannot divide by 0, so x is not 20. The fraction is never 0, so f(x) is not 70.
Domain: (−∞, 20) or (20, ∞). Range: (−∞, 70) or (70, ∞).
#example Example 6: A line with ends
f(x) = −10x + 100 on [20, 50). f(20) is −100, and f(50) would be −400. The line falls, so the order turns around: the range is (−400, −100].
#example Example 7: Two conditions at once
f(x) = √(x − 20) + 1/√(50 − x). Which x are possible?
1. The first root needs x ≥ 20.
2. The second root stands in a denominator. So 50 − x must be greater than 0, and x < 50.
3. Both together: [20, 50).
4. The whole numbers in it go from 20 to 49. Those are 30 numbers.
#watch Watch out
Heights belong to the range. The number beside x belongs to the domain.
#check Check yourself
Put in an end of your interval. Does the function work there?
#sum Remember
- Domain: left to right. Range: bottom to top.
- [ ] takes the end in, ( ) leaves it out.`,
  lu: `
# The same change, again and again
A unit interval has the length 1, for example from x = 40 to x = 41. A **linear function** changes by the same number over every unit interval. This number is the **slope**.
- It does not matter where the interval starts.
- An interval of length 5 changes the function 5 times as much.
#example Example 1: Read the slope
f(x) = 20x + 300. From x = 40 to x = 41, f grows by 20. From x = 70 to x = 71, it also grows by 20. The 300 plays no part.
#example Example 2: The next value
f is linear, f(40) = 500 and f(41) = 530. The change is 30. So f(42) = 560, and f(43) = 590.
#example Example 3: Is it linear?
100, 130, 160, 190: the change is always 30. That can be a linear function. 100, 200, 400, 800: the changes are 100, 200 and 400. That cannot be one.
#example Example 4: A jump of many steps
From x = 40 to x = 41, f falls by 20, and f(41) = 900. From 41 to 61, there are 20 steps. So f(61) = 900 − 400 = 500.
#example Example 5: With a letter
f(x) = 20x + 300. What is f(x + 4) − f(x)? x grows by 4, so f grows by 4 × 20 = 80. This is true for every x.
#example Example 6: A longer interval
On every interval of length 5, f grows by 150. So the slope is 150 ÷ 5 = 30.
#example Example 7: The value in the middle
f is linear. f(40) + f(60) = 1,000, and f(70) = 900. What is f(80)?
1. 50 is in the middle of 40 and 60. So f(50) is half of the sum: 500.
2. From 50 to 70, f grows by 400 in 20 steps. Each step is 20.
3. From 70 to 80, there are 10 steps: f(80) = 900 + 200 = 1,100.
#watch Watch out
Count the steps, not the numbers: from 41 to 61, there are 20 steps.
#check Check yourself
Do all your values have the same change for each step of 1?
#sum Remember
- Change = number of steps × slope.`,
  da: `
# Read a V
The graph of an **absolute value function** is a V. Its corner is the most important point.
- A V that opens up has its lowest point at the corner. The heights go from there up to ∞.
- A V that opens down has its highest point there.
- Without ends, the domain is always (−∞, ∞).
#example Example 1: A whole V
The corner is (1, −2), and the V opens up. Domain: (−∞, ∞). Range: [−2, ∞).
#example Example 2: Where does it rise?
Look at the same graph. To the left of x = 1, it falls: on (−∞, 1). To the right, it rises: on (1, ∞). These are x-values, not heights.
#example Example 3: A V with ends
This graph ends at (−2, 1) with a closed circle and at (4, −1) with an open one. The corner (1, −4) is the lowest point. So the domain is [−2, 4), and the range is [−4, 1].
#example Example 4: Above or below the x-axis
f(x) is **positive** where the graph is above the x-axis, and **negative** where it is below. The V in example 1 crosses the x-axis at x = −1 and x = 3. So f(x) < 0 on (−1, 3).
#example Example 5: How many solutions?
f(x) = c asks: where does the graph have the height c? For a V with the corner (30, 50) that opens up: c > 50 gives two solutions, c = 50 one, and c < 50 none.
#example Example 6: From both sets to the graph
A V has the domain [20, 60] and the range [100, 500]. So it starts at x = 20, ends at x = 60, and no point is lower than 100.
#example Example 7: Find the rule from the two sets
f(x) = a|x − 30| + k with a positive a has the domain [20, 50] and the range [100, 700]. What is f(40)?
1. The corner x = 30 is in the domain. So the least height is k = 100.
2. x = 50 is farther away from 30 than x = 20. So the height there is 700.
3. On 20 units, f grows by 600: a = 30.
4. f(40) = 30 × 10 + 100 = 400.
#watch Watch out
The end that is farther from the corner has the more extreme height.
#check Check yourself
Put your finger on the corner. Which heights are never reached?
#sum Remember
- Range: from the corner up or down.
- "Where" asks for x-values.`,
  sl: `
# One number for the whole line
The **slope** of a linear function is the change of f(x) divided by the change of x. It is the same between any two points.
#example Example 1: Two values
f(20) = 300 and f(50) = 900. The change of f(x) is 600, the change of x is 30. The slope is 600 ÷ 30 = 20.
#example Example 2: Look at the axes
On this graph, one space up means 10. From (0, −20) to (4, 20), the height changes by 40, and x changes by 4. The slope is 10, not 1.
#example Example 3: A rule for every x
f(x + 40) = f(x) + 800. So 40 steps to the right change f by 800. One step changes it by 20.
#example Example 4: Other forms
f(x) = (30x + 70)/50. The whole numerator is divided by 50, so the slope is 3/5.
20x + 50y = 700. Solve for y: 50y = −20x + 700, so the slope is −2/5.
#example Example 5: An unknown number
The slope is 10, f(20) = k and f(50) = 4k. From 20 to 50, f grows by 300. So 4k = k + 300, and k = 100.
#example Example 6: A new function
f has the slope 20. What is the slope of g(x) = 3f(x) − 15x + 80? When x grows by 1, 3f(x) grows by 60, and 15x takes 15 away. So the slope is 45. The 80 does not change it.
#example Example 7: A function inside itself
f is linear with a negative slope, and f(f(x)) = 100x + 180. What is f(30)?
1. Write f(x) = mx + b. Then f(f(x)) = m(mx + b) + b.
2. The slope is m × m = 100. It must be negative: m = −10.
3. The number without x is −10b + b = −9b = 180. So b = −20.
4. f(30) = −300 − 20 = −320.
#watch Watch out
Subtract in the same order above and below. And read the numbers on both axes.
#check Check yourself
Does the line rise? Then the slope is positive.
#sum Remember
- Slope = change of f(x) ÷ change of x.`,
  ar: `
# A rate between two points
A curve does not have one slope. But between two points, you can still ask: how much does f change **per unit** of x? This is the **average rate of change**:
- change of f(x) ÷ change of x.
- It is the slope of the straight line through the two points of the graph.
#example Example 1: A parabola
f(x) = x² on [0, 20]. f(0) = 0 and f(20) = 400. The rate is 400 ÷ 20 = 20.
#example Example 2: A trip
After 4 hours, a truck has gone {250 kilometers|150 miles}. After 9 hours, it has gone {700 kilometers|400 miles}. That is {450 kilometers|250 miles} in 5 hours: {90 kilometers|50 miles} per hour between these two times.
#example Example 3: A table
A plane is {900 meters|3,000 feet} high at second 20 and {600 meters|2,000 feet} high at second 70. The height changes by {−300 meters|−1,000 feet} in 50 seconds: {−6 meters|−20 feet} per second.
#example Example 4: From the graph
The line through (1, 1) and (3, 9) has the slope 4. So the average rate of x² on [1, 3] is 4.
#example Example 5: Which one is faster?
On [0, 10], x² has the rate 10, and 7x has the rate 7. But on [0, 5], x² has the rate 5. So it depends on the interval.
#example Example 6: Two speeds
A train goes 1 hour at {200 kilometers|120 miles} per hour and 4 hours at {300 kilometers|200 miles} per hour. That is {1,400 kilometers|920 miles} in 5 hours: {280 kilometers|184 miles} per hour. It is not the middle of the two speeds, because the times are different.
#example Example 7: Find the end of the interval
A rocket has the height h(t) = {−5t² + 200t meters|−16t² + 640t feet} after t seconds. From t = 0 to t = k, the average rate is {50 meters|160 feet} per second. What is k?
1. The change is {−5k² + 200k|−16k² + 640k}. Divide it by k: {−5k + 200|−16k + 640}.
2. {−5k + 200 = 50|−16k + 640 = 160}, so {5k = 150|16k = 480}.
3. k = 30.
If the interval starts at another time p, t² has the rate k + p, because k² − p² = (k − p)(k + p).
#watch Watch out
Two rates are not added, and their middle is only right for equal times.
#check Check yourself
Is your rate negative? Then the value must have become smaller.
#sum Remember
- Average rate = change of the value ÷ change of x.`,
  tr: `
# Move the whole graph
A **translation** moves every point of a graph in the same way. The form stays.
- f(x) + 30: 30 up. f(x) − 30: 30 down.
- f(x − 20): 20 to the right. f(x + 20): 20 to the left.
Inside the parentheses, it goes against the sign. Why? f(x − 20) must wait until x is 20 greater to give the same value.
#example Example 1: A point moves
(10, 40) is on the graph of f. On the graph of f(x − 20) + 30, it becomes (30, 70).
#example Example 2: Domain and range
f has the domain [0, 50] and the range [−10, 10]. For f(x − 20) + 30, the domain is [20, 70], and the range is [20, 40].
#example Example 3: Read the move
Here every point of f goes 3 to the right and 2 down. So g(x) = f(x − 3) − 2.
#example Example 4: Two moves
First 20 right and 40 up, then 50 left and 10 up. Together: 30 left and 50 up. So g(x) = f(x + 30) + 50.
#example Example 5: A line
f(x) = 2x + 100 moves 30 to the right: 2(x − 30) + 100 = 2x + 40. That is the same line as 60 lower. A line can get to the same place in two ways.
#example Example 6: Multiply out
f(x) = x² + 20x. g(x) = f(x − 30) = (x − 30)² + 20(x − 30) = x² − 60x + 900 + 20x − 600 = x² − 40x + 300.
#example Example 7: Go back
g(x) = f(x − 20) + 50, and g(x) = x² + 100. What is f(10)?
1. Inside f stands x − 20. It must be 10, so x = 30.
2. g(30) = 900 + 100 = 1,000.
3. So f(10) + 50 = 1,000, and f(10) = 950.
#watch Watch out
f(x − 20) moves to the **right**. And a move to the side changes the domain, not the range.
#check Check yourself
Take one point of f, and put its new x into g. Is the height right?
#sum Remember
- Inside: left and right, against the sign.
- Outside: up and down, with the sign.`,
  re2: `
# A mirror for graphs
A **reflection** turns a graph over a line.
- −f(x): every height changes its sign. The mirror is the **x-axis**.
- f(−x): every x changes its sign. The mirror is the **y-axis**.
- −f(−x): both change. The graph is turned over both axes.
#example Example 1: A point
(20, 50) is on the graph of f. On −f(x), it becomes (20, −50). On f(−x), it becomes (−20, 50). On −f(−x), it becomes (−20, −50).
#example Example 2: An interval
The range of f is [20, 70). On −f(x), 20 becomes −20, and 70 becomes −70. The smaller number comes first, and each end keeps its bracket: (−70, −20].
#example Example 3: See it
The dashed graph is −f(x). The points on the x-axis stay where they are.
#example Example 4: A polynomial
f(x) = x² + 30x − 40.
- −f(x) = −x² − 30x + 40. Every sign changes.
- f(−x) = x² − 30x − 40. Only the odd powers of x change their sign, because (−x)² = x².
#example Example 5: A reflection and a move
(30, 20) is on the graph of f. On −f(x) + 100, the height is −20 + 100 = 80.
#example Example 6: Nothing changes
x² + 50 has only an even power and a number. So f(−x) = f(x): the y-axis is a mirror of the graph. x³ + 40x has only odd powers. So f(−x) = −f(x): after both reflections, the graph is the same.
#example Example 7: Go back to the start
The graph of f moves 20 to the right and 30 up. Then it is reflected over both axes. A point ends at (−50, −70). Where did it start?
1. Undo the reflections first, because they came last: (50, 70).
2. Undo the move: 20 to the left and 30 down.
3. The start is (30, 40).
#watch Watch out
For −f(x), look at the minus sign: does it stand in front of f or at the x?
#check Check yourself
Put one x into the old and the new rule.
#sum Remember
- −f(x): up and down. f(−x): left and right.`,
  di: `
# Stretch and compress
A **dilation** makes a graph higher, flatter, wider or narrower.
- 20f(x): every height is multiplied by 20. This is a vertical stretch.
- f(20x): every x-value is divided by 20. This is a horizontal compression.
- f(x/20): every x-value is multiplied by 20.
Inside the parentheses, it goes the other way around. Why? 20x reaches the same number 20 times earlier.
#example Example 1: A point
(100, 30) is on the graph of f. On 20f(x), it becomes (100, 600). On f(20x), it becomes (5, 30).
#example Example 2: Domain and range
f has the domain [−40, 80] and the range [−10, 30]. For 10f(4x), the domain is [−10, 20], and the range is [−100, 300].
#example Example 3: See it
The dashed graph is f(2x). It has the same heights, but it is half as wide.
#example Example 4: A polynomial
f(x) = x² + 30x + 7.
- f(10x) = 100x² + 300x + 7. Each x becomes 10x, and the square gives 100.
- 10f(x) = 10x² + 300x + 70. Each term is multiplied by 10.
#example Example 5: The zeros
f is 0 at x = 60 and x = 90. Then 10f(3x) is 0 at x = 20 and x = 30. The 10 does not matter: 10 times 0 is 0.
#example Example 6: Find both numbers
The highest point of f is (60, 20). The highest point of a × f(bx) is (3, 140). The height is 7 times as great, so a = 7. The x-value is divided by 20, so b = 20.
#example Example 7: Two stretches, one graph
f(x) = 5x². For which positive k is f(kx) the same as 400f(x)? And what does this k do to p(x) = 3x³?
1. f(kx) = 5k²x², which is k² times f(x).
2. k² = 400, so k = 20.
3. p(kx) = 3k³x³, which is k³ times p(x).
4. 20³ = 8,000. So p(20x) is the same as 8,000p(x).
#watch Watch out
f(20x) is **narrower**, not wider.
#check Check yourself
Take one point, and put its new x into the new rule.
#sum Remember
- In front: heights times the number. Inside: x-values divided by it.`,
  av: `
# One V for all
Every absolute value function is a changed |x|: f(x) = a|x − h| + k.
- The corner is **(h, k)**.
- a tells how much the height changes for each unit of x. A negative a turns the V over.
#example Example 1: A number in front of x
|20x − 300| = |20(x − 15)| = 20|x − 15|. Take the number out of the bars first. Then you can read the corner.
#example Example 2: Find the corner
f(x) = |−10x + 200| − 50. The value between the bars is 0 at x = 20. So the corner is (20, −50).
#example Example 3: From the graph
The corner is (1, −2). From there, 3 to the right changes the height by 2. So a = 2/3, and f(x) = (2/3)|x − 1| − 2.
#example Example 4: Move and reflect
f(x) = 7|x − 20| + 30 is first reflected over the x-axis, then moved 40 up. The corner (20, 30) goes to (20, −30) and then to (20, 10). The new rule is −7|x − 20| + 10.
#example Example 5: Two zeros
f(x) = 10|x − 50| − 300. Where is it 0? |x − 50| = 30, so x = 20 or x = 80. The two points are 60 apart.
#example Example 6: Find a
f(x) = a|x − 20| + 30 goes through (50, 330). Then 30a + 30 = 330, so a = 10.
#example Example 7: Two points of the same height
The V f(x) = a|x − h| + k goes through (20, 500) and (60, 500). The corner has the height 100. What is f(45)?
1. Both points have the same height. So the corner is in the middle: h = 40.
2. From the corner to (60, 500), x changes by 20 and the height by 400. So a = 20.
3. 45 is 5 away from the corner: f(45) = 20 × 5 + 100 = 200.
#watch Watch out
In |20x − 300|, the corner is **not** at x = 300.
#check Check yourself
Put the x of your corner in. Is the value between the bars 0?
#sum Remember
- Take the number in front of x out of the bars.
- The corner is in the middle of two points of the same height.`,
  ru: `
# What happens to every point?
A **transformation rule** tells where each point (x, y) goes. (x, y) → (x + 20, −3y) means: 20 is added to x, and y is multiplied by −3.
- The first part changes x: left and right, width.
- The second part changes y: up and down, height.
#example Example 1: From a function to a rule
g(x) = f(x − 20) + 50 moves the graph 20 to the right and 50 up. So the rule is (x, y) → (x + 20, y + 50). In the rule, the sign is the real direction.
#example Example 2: Use a rule
(x, y) → (2x − 50, −y + 10). The point (30, 40) goes to (10, −30).
#example Example 3: From a rule to a function
(x, y) → (x/10, y − 20) makes the graph 10 times narrower and moves it 20 down. So g(x) = f(10x) − 20.
#example Example 4: Find the rule
(10, 20) goes to (40, 60), and (20, 50) goes to (50, 150). x grows by 30 both times. y is multiplied by 3 both times. So the rule is (x, y) → (x + 30, 3y). One point alone is not enough.
#example Example 5: Two rules, one after the other
First (x, y) → (x + 20, 2y), then (x, y) → (3x, y − 10). Put the first result into the second rule: 3(x + 20) = 3x + 60, and 2y − 10. Together: (x, y) → (3x + 60, 2y − 10).
#example Example 6: A range
The range of f is [10, 40). The rule changes y into −2y + 100. 10 becomes 80, and 40 becomes 20. So the new range is (20, 80].
#example Example 7: Undo a rule that is used twice
The rule (x, y) → (2x + 10, −y + 30) is used twice. A point ends at (110, 20). Where did it start?
1. Go back once: 2x + 10 = 110 gives x = 50. −y + 30 = 20 gives y = 10.
2. Go back again from (50, 10): 2x + 10 = 50 gives x = 20. −y + 30 = 10 gives y = 20.
3. The start is (20, 20).
#watch Watch out
f(x − 20) has a minus sign, but its rule has **x + 20**.
#check Check yourself
Put the point you found into the rule. Do you get the end?
#sum Remember
- First part for x, second part for y.
- To go back, undo the last step first.`,
  tf: `
# Many steps in one rule
g(x) = a × f(x − h) + k does three things: it stretches the heights by a (and reflects, if a is negative), moves h to the right, and then moves k up.
- The order counts for the heights: **first multiply, then add**.
#example Example 1: From steps to a rule
y = √x is stretched vertically by the factor 20, moved 30 to the right and then 50 down: y = 20√(x − 30) − 50.
#example Example 2: A value
f(10) = 40, and g(x) = −2f(x − 20) + 100. For x = 30, f gets 10. So g(30) = −2 × 40 + 100 = 20.
#example Example 3: The order
First stretched by the factor 3, then moved 20 up: 3f(x) + 20. First moved 20 up, then stretched by the factor 3: 3(f(x) + 20) = 3f(x) + 60. That is not the same.
#example Example 4: A graph
Follow the corner points one by one. Multiply the height first, then move. The dashed graph is −f(x − 1) + 1.
#example Example 5: The range
f has the range [−10, 20]. For −3f(x) + 50, −10 becomes 80, and 20 becomes −10. So the range is [−10, 80].
#example Example 6: Multiply out
f(x) = x² + 30x, and g(x) = 2f(x − 10) + 500.
f(x − 10) = x² − 20x + 100 + 30x − 300 = x² + 10x − 200. Two times this is 2x² + 20x − 400. Then add 500: g(x) = 2x² + 20x + 100.
#example Example 7: Compare two orders
One graph is first stretched by the factor 5 and then moved up by k. Another one is first moved up by k and then stretched by the factor 5. The second one is 80 higher. f(0) = 30. How high is the second graph at x = 0?
1. First: 5f(x) + k. Second: 5(f(x) + k) = 5f(x) + 5k.
2. The distance is 4k = 80. So k = 20.
3. The second one at x = 0: 5 × (30 + 20) = 250.
#watch Watch out
k is not multiplied in a × f(x) + k. Only a move **before** the stretch is multiplied.
#check Check yourself
Take one point, and do all steps with it. Is it on your graph?
#sum Remember
- Multiply first, then add.`,
  de: `
# From the rule to words
Sometimes you see both functions and must say what has happened. Look at four places: in front of f, at the end, in front of x, and at the number inside.
#example Example 1: A number in front of x and a move
f(10x − 200) = f(10(x − 20)). Take the 10 out first. Now you read: compress horizontally by the factor 1/10, then move 20 to the right. Not 200.
#example Example 2: Two parabolas
f(x) = (x − 20)² + 30 and g(x) = (x − 50)² + 10. The vertex goes from (20, 30) to (50, 10). So the graph moves 30 to the right and 20 down.
#example Example 3: Two graphs
g is f, turned over the x-axis and moved 1 up. To test it, follow one point through both steps.
#example Example 4: A fraction
g(x) = −(1/20)f(x) + 30. Three steps: compress vertically by the factor 1/20, reflect over the x-axis, move 30 up.
#example Example 5: Complete the square
f(x) = x² + 50 and g(x) = x² − 40x + 430. g(x) = (x − 20)² + 30. The vertex goes from (0, 50) to (20, 30): 20 to the right and 20 down.
#example Example 6: A minus sign and a move inside
g(x) = f(−x + 30). There are two ways to say it:
- first move 30 to the left, which gives f(x + 30), then reflect over the y-axis;
- first reflect, which gives f(−x), then move 30 to the **right**: f(−(x − 30)).
#example Example 7: From one changed function to another
g(x) = 2f(x) + 30, and h(x) = 10f(x) + 70. Which steps take g to h?
1. f(x) is multiplied by 2 in g and by 10 in h. So multiply g by 5.
2. 5g(x) = 10f(x) + 150. The 30 is multiplied, too.
3. To get 70 at the end, move the graph 80 down.
4. h(x) = 5g(x) − 80.
#watch Watch out
2x − 6 moves the graph by 3, not by 6.
#check Check yourself
Do your steps with one point of f. Is it on the graph of g?
#sum Remember
- Write the inside as a product first.
- Follow one point, for example the vertex or the corner.`,
  pw: `
# One function with several pieces
A **piecewise-defined function** has a rule for each part of its domain. To graph it, draw each rule, but only over its own part.
- At the border, ≤ and ≥ give a **closed** circle, < and > an **open** one.
- For each x, only one piece counts.
#example Example 1: Read the pieces
f(x) is x + 1 for x < −1, 2 for −1 ≤ x < 2, and −x + 5 for x ≥ 2. At x = −1, the first piece ends at (−1, 0) with an open circle. The second one starts at (−1, 2) with a closed circle.
#example Example 2: Find a value
f(x) is 10x for x < 20, and x + 500 for x ≥ 20. f(15) = 150, and f(20) = 520. For x = 20, only the second rule counts.
#example Example 3: From the graph to a rule
In the first graph, the last piece goes through (2, 3) and (4, 1). The slope is −1, and −x + 5 fits both points.
#example Example 4: Where is it constant?
The middle piece of the same graph is flat. So f is constant on (−1, 2).
#example Example 5: No jump
f(x) is ax + 10 for x < 20, and x² + 10 for x ≥ 20. Without a jump, both rules give the same height at x = 20: 20a + 10 = 410. So a = 20.
#example Example 6: Solve f(x) = 50
f(x) is x + 30 for x < 10, and 2x + 10 for x ≥ 10.
- x + 30 = 50 gives x = 20. But this piece needs x < 10. So it does not count.
- 2x + 10 = 50 gives x = 20, and 20 ≥ 10 is true.
#example Example 7: Two missing numbers
f(x) is x² + 100 for x < 10, ax + b for 10 ≤ x ≤ 30, and 5x + 450 for x > 30. The graph has no jump. What is f(25)?
1. At x = 10, the first rule gives 200.
2. At x = 30, the last rule gives 600.
3. The middle piece goes from 200 to 600 on 20 units. Its slope is 20.
4. From 10 to 25, there are 15 units: f(25) = 200 + 300 = 500.
#watch Watch out
After you solve an equation, test the condition of the piece.
#check Check yourself
Does a vertical line meet your graph only once everywhere?
#sum Remember
- Work out both ends of each piece first.`,
  at: `
# Steps of the same size
In an **arithmetic sequence**, every step adds the same number: the **common difference** d. a₁ is the first term, a₂ the second one, aₙ the nth one.
- From a₁ to aₙ, there are n − 1 steps: aₙ = a₁ + (n − 1)d.
- From one term to another, count the steps: the difference of their places.
#example Example 1: A term in the middle
a₁₁ = 200 and a₁₃ = 300. a₁₂ stands in the middle: half of 500 is 250.
#example Example 2: Start anywhere
d = 20 and a₅ = 300. From a₅ to a₅₅, there are 50 steps. So a₅₅ = 300 + 1,000 = 1,300.
#example Example 3: Find d and the start
a₄ = 200 and a₂₄ = 800. In 20 steps, the change is 600. So d = 30. Go back 3 steps: a₁ = 200 − 90 = 110.
#example Example 4: Fill the gap
100, ?, ?, ?, 500. There are 4 steps, not 3. Each one is 400 ÷ 4 = 100. So the missing numbers are 200, 300 and 400.
#example Example 5: The sum of two terms
a₆ + a₁₀ = 800. a₈ is in the middle of both, so a₈ = 400. This works for every pair with the same middle.
#example Example 6: Fractions
a₁ = 50 and a₃ = 65. d = 15/2. So a₂ = 115/2, and a₅ = 80.
#example Example 7: The first term past a limit
a₃ = 120 and a₇ = 160. Which term is the first one greater than 1,005?
1. d = 40 ÷ 4 = 10, and a₁ = 100.
2. aₙ = 100 + 10(n − 1) = 10n + 90.
3. 10n + 90 > 1,005, so n > 91.5.
4. The first one is a₉₂ = 1,010.
#watch Watch out
From a₅ to a₅₅, there are 50 steps, not 55.
#check Check yourself
Walk a few steps from your first term. Do you meet the terms you know?
#sum Remember
- Number of steps = difference of the places.`,
  af: `
# A formula for every term
An arithmetic sequence has two kinds of formulas.
- **Explicit**: aₙ = dn + c. You get every term at once. d is the common difference.
- **Recursive**: a₁ = … and aₙ = aₙ₋₁ + d. You get each term from the one before.
#example Example 1: From one term and d
d = 20 and a₁₅ = 340. 20n is 300 for n = 15. But 340 is needed, so add 40: aₙ = 20n + 40.
#example Example 2: Recursive
a₂ = 130 and a₅ = 220. In 3 steps, the change is 90, so d = 30. One step back: a₁ = 100. The formula is a₁ = 100, aₙ = aₙ₋₁ + 30.
#example Example 3: From two terms
a₁₀ = 500 and a₃₀ = 900. d = 400 ÷ 20 = 20. 20n is 200 for n = 10, so 300 is missing: aₙ = 20n + 300. Test: n = 30 gives 900.
#example Example 4: A story
A plumber gets an amount for the trip and the same amount for every hour. 2 hours cost $1,300, and 5 hours cost $2,500. In 3 hours, the price grows by $1,200: $400 per hour. 2 hours are $800, so the trip costs $500. aₙ = 400n + 500.
#example Example 5: A new sequence
aₙ = 20n + 30 and bₙ = 10aₙ − 50. Put the formula in: 200n + 300 − 50 = 200n + 250. The 30 is multiplied, too.
#example Example 6: Two conditions
a₁ + a₃ = 260 and a₁₀ = 210. With a₁ and d: 2a₁ + 2d = 260, and a₁ + 9d = 210. The first one gives a₁ + d = 130. Subtract: 8d = 80, so d = 10 and a₁ = 120. aₙ = 10n + 110.
#example Example 7: Take only some terms
aₙ = 10n + 60. Take the 3rd, 23rd, 43rd term, and so on. What is the formula bₙ?
1. b₁ = a₃ = 90, and b₂ = a₂₃ = 290.
2. Each step is 200: 20 steps of 10.
3. 200n is 200 for n = 1, but 90 is needed. So subtract 110.
4. bₙ = 200n − 110.
#watch Watch out
In aₙ = dn + c, c is **not** the first term. The first term is d + c.
#check Check yourself
Put n = 1 and one more n into your formula.
#sum Remember
- d stands in front of n. Then make one term fit.`,
  su: `
# Add a whole sequence
A **series** is the sum of a sequence. For an arithmetic series, pairs help: the first and the last term together are as much as the second and the last but one, and so on.
- Sum = number of terms × (first + last) ÷ 2.
#example Example 1: 1 to 100
50 pairs of 101 give 5,050. Or: 100 × (1 + 100) ÷ 2 = 5,050.
#example Example 2: The sign ∑
∑[k=1;4](100k) means: put k = 1, 2, 3 and 4 in, and add: 100 + 200 + 300 + 400 = 1,000. The number below ∑ is the first k, the number above it the last k.
#example Example 3: A long sum
∑[k=1;50](2k + 99). The first term is 101, the last one 199. 50 × 300 ÷ 2 = 7,500.
#example Example 4: Write it with ∑
110 + 120 + 130 + … + 500. The step is 10, so the terms are 10k + 100. 10k + 100 = 500 gives k = 40. So the sum is ∑[k=1;40](10k + 100).
#example Example 5: How many terms?
200 + 210 + … + 800. From 200 to 800, there are 600 ÷ 10 = 60 steps. So there are 61 terms. The sum is 61 × 1,000 ÷ 2 = 30,500.
#example Example 6: A later start
∑[k=51;100](k). There are 100 − 51 + 1 = 50 terms. 50 × 151 ÷ 2 = 3,775.
#example Example 7: Back from the sum
The first term is 100, the last one 500, and the sum is 12,300. What is the common difference?
1. The middle of the terms is half of 600: 300.
2. 12,300 ÷ 300 = 41 terms.
3. 41 terms have 40 steps.
4. The step is 400 ÷ 40 = 10.
#watch Watch out
Steps and terms are not the same: there is always **one more** term.
#check Check yourself
Is your sum near number of terms × middle term?
#sum Remember
- Number of terms × (first + last) ÷ 2.`,
  sg: `
# Where two graphs meet
To solve f(x) = g(x), look where the graphs of f and g cross. The **x-values** of these points are the solutions.
- f(x) < g(x): where f is below g. f(x) > g(x): where f is above g.
#example Example 1: A V and a line
The graphs cross at (−1, 0) and (3, 2). So the solutions are x = −1 and x = 3. The heights 0 and 2 are not the solutions.
#example Example 2: Below
In the same picture, the V is below the line between the two points. So f(x) < g(x) on (−1, 3).
#example Example 3: With algebra
30|x − 50| = 600. One side: x − 50 = 20, so x = 70. Other side: x − 50 = −20, so x = 30.
#example Example 4: A line with x on the other side
2|x − 30| = x + 30.
- Right arm: 2(x − 30) = x + 30 gives x = 90.
- Left arm: −2(x − 30) = x + 30 gives 30 = 3x, so x = 10.
Test both: 120 = 120 and 40 = 40.
#example Example 5: From a table
At x = 20, f(x) is 100 and g(x) is 150. At x = 21, f(x) is 180 and g(x) is 160. First f is less, then it is greater. If the graphs have no gaps, they cross between x = 20 and x = 21.
#example Example 6: Two prices
One printer costs $300 and $2 per book, another one $400 and $1 per book. 300 + 2n = 400 + n gives n = 100. With 100 books, both cost the same. From 101 books on, the second one is cheaper.
#example Example 7: Exactly one point
f(x) = 5|x − 20| + k and g(x) = 3x + 40. For which k do they have exactly one point in common?
1. The arms of the V have the slopes 5 and −5. Both are steeper than the line with the slope 3.
2. So the line meets both arms, or none, or only the corner.
3. At the corner x = 20, the line has the height 100. So k = 100.
#watch Watch out
"Solve" asks for x. A point has two numbers.
#check Check yourself
Put your x into both functions. Are the heights the same?
#sum Remember
- Crossing points: f(x) = g(x). Use both arms of the V.`,
  si: `
# Many conditions, one region
Each **inequality** with x and y belongs to half of the plane. In a system, all must be true: only where all halves lie on each other are the solutions.
1. Draw each border. ≤ and ≥ give a solid line, < and > a dashed one.
2. Find the side: y > … is above, y < … is below. x > 3 is to the right of the vertical line x = 3.
3. Take the part that all have in common. In our pictures, it is **green**.
#example Example 1: Two borders
y ≥ x − 1 and y < −x + 3. Green is above the solid line and below the dashed one.
#example Example 2: Three borders
Now x ≥ −2 is added. The region becomes a triangle.
#example Example 3: A corner
At a corner, two borders meet. y = 2x + 10 and y = −x + 70: 2x + 10 = −x + 70 gives x = 20, and y = 50. The corner is (20, 50). Test it in all the other inequalities, too.
#example Example 4: The highest point
y ≤ 2x + 10 and y ≤ −x + 70. To the left, the first border is the limit, to the right the second one. So the highest point is the corner (20, 50). y can be at most 50.
#example Example 5: A story with limits
A bakery can make at most 100 cakes. Small ones bring $10, big ones $30. It needs at least $1,800. 100 small ones bring $1,000. Each big one in place of a small one brings $20 more. $800 are missing, so it needs 40 big ones.
#example Example 6: The greatest value
Where is 30x + 20y the greatest in a region with the corners (0, 0), (40, 0), (40, 20) and (0, 60)? It is always at a corner. The values are 0, 1,200, 1,600 and 1,200. So the greatest value is 1,600.
#example Example 7: The area
x ≥ 0, y ≥ x + 10 and y ≤ −2x + 100. What is the area?
1. On x = 0, the borders have the heights 10 and 100. This side is 90 long.
2. The borders meet at x + 10 = −2x + 100: x = 30.
3. The third corner is 30 away from the side on x = 0.
4. The area is 90 × 30 ÷ 2 = 1,350.
#watch Watch out
A point must solve **all** inequalities, not only one or two.
#check Check yourself
Take a point in your region, and put it into every inequality.
#sum Remember
- Solid: ≤ and ≥. Dashed: < and >. Look for corners.`,
  va: `
# A V as a border
y ≥ a|x − h| + k is the region **above** a V, y ≤ a|x − h| + k the region below it. Together with a line, you get a system. Its solutions are in the part that both have in common.
#example Example 1: Above a V
y ≥ |x − 1| − 2. The corner is (1, −2), the V opens up, and the region is above it. The border is solid.
#example Example 2: A V and a line
y ≥ |x − 1| − 2 and y < 2. Green is above the V and below the dashed line.
#example Example 3: Test a point
Does (25, 60) solve y > 2|x − 20| + 30 and y < x + 40? The V has the height 2 × 5 + 30 = 40 at x = 25, and 60 is greater. The line has the height 65, and 60 is less. So it solves both.
#example Example 4: From the picture to the system
Read the corner first. Then see where the V opens, which side is green, and if the borders are dashed.
#example Example 5: The area
y ≥ 2|x − 50| + 10 and y ≤ 70. The corner has the height 10, so the triangle is 60 high. 2|x − 50| = 60 gives x = 20 and x = 80, so it is 60 wide. The area is 60 × 60 ÷ 2 = 1,800.
#example Example 6: How far does the region go?
y ≥ 3|x − 20| and y ≤ x + 20. The right arm meets the line where 3(x − 20) = x + 20: x = 40. The left arm: −3(x − 20) = x + 20 gives x = 10. So x goes from 10 to 40.
#example Example 7: Count the points
x and y are whole numbers. How many points solve y ≥ 10|x − 30| + 20 and y ≤ 50?
1. At x = 30, y goes from 20 to 50: 31 points.
2. At x = 31 and x = 29, y goes from 30 to 50: 21 points each.
3. 2 away from the corner, y goes from 40 to 50: 11 points each.
4. 3 away, only y = 50 is left: 1 point each.
5. Together: 31 + 2 × 33 = 97.
#watch Watch out
With < or >, the points **on** the border do not count.
#check Check yourself
Put the corner and one more point of your region into both inequalities.
#sum Remember
- Corner, direction, side, kind of the border.`,
  sa: `
# Choose the way that fits
A **system** of two equations can be solved by **graphing**, **substitution** or **elimination**. Look at the equations before you start.
- A letter stands alone: substitution.
- Equal or opposite numbers in front of a letter: add or subtract.
- Fractions, decimals or parentheses: clean up first.
#example Example 1: Remove the fractions
x/20 + y/30 = 10. Multiply everything by 60: 3x + 2y = 600. The right side is multiplied, too.
#example Example 2: Remove the parentheses
5(x − 10) + y = 200 becomes 5x + y = 250.
#example Example 3: Remove the decimals
0.25x + 0.5y = 40. Multiply by 100: 25x + 50y = 4,000. Divide by 25: x + 2y = 160.
#example Example 4: A shortcut
20x + 30y = 800 and 30x + 20y = 700. What is x + y? Add the equations: 50x + 50y = 1,500. So x + y = 30. You do not need x and y alone.
#example Example 5: Unknown numbers
ax + by = 110 and bx + ay = 130 have the solution (50, 10). Put it in: 50a + 10b = 110 and 50b + 10a = 130. That gives a = 7/4 and b = 9/4.
#example Example 6: None or infinitely many
20x + 30y = 50 and 40x + 60y = c. The left side of the second one is 2 times the first one.
- c = 100: the same line, infinitely many solutions.
- Any other c: two parallel lines, no solution.
#example Example 7: A letter in front of x and y
kx + 50y = 70 and 18x + ky = 42. For which k is there no solution?
1. The numbers of x and y need the same ratio: k × k = 50 × 18 = 900.
2. So k = 30 or k = −30.
3. k = 30: 30x + 50y = 70 and 18x + 30y = 42. The first one is 5/3 times the second one, also on the right side. So there are infinitely many solutions.
4. k = −30: the left sides fit, but the right sides do not. So there is no solution for k = −30.
#watch Watch out
What you do to an equation, do to **both sides** and every term.
#check Check yourself
Put x and y into both equations as they were at the start.
#sum Remember
- Clean up, choose a way, solve, test.`,
  s3: `
# Three letters, three equations
A solution of such a system is a **triple** (x, y, z) that makes all three equations true. With **substitution**, you go step by step: three letters become two, two become one.
1. Solve one equation for one letter.
2. Put it into the **two** others. Now there are two equations with two letters.
3. Solve them, and go back.
#example Example 1: Like stairs
z = 20, y + z = 50 and x + y + z = 90. Start at the top: y = 30, and then x = 40.
#example Example 2: Everything with x
y = x + 10, z = 2x and x + y + z = 210. Put both in: 4x + 10 = 210. So x = 50, y = 60 and z = 100.
#example Example 3: Put a whole side in
z = x − 20 and 30x + y − 10z = 500. Use parentheses: 30x + y − 10(x − 20) = 500. That is 20x + y + 200 = 500, so 20x + y = 300. Look at the signs.
#example Example 4: Test a triple
Is (10, 20, 30) a solution of x + y + z = 60, 2x + y = 40 and y + z = 40? The third one gives 50, not 40. So it is not. All three must be true.
#example Example 5: Solve for a letter first
x + 2y − z = 100. Alone: z = x + 2y − 100. Choose a letter with 1 or −1 in front of it, then there are no fractions.
#example Example 6: Pairs
x + y = 70, y + z = 90 and x + z = 80. Add all three: 2x + 2y + 2z = 240. So x + y + z = 120. Then z = 120 − 70 = 50, x = 30 and y = 40.
#example Example 7: No order at all
x = 90 − 2y − z, y = 2x − z and z = 2x − 30. What is x + y + z?
1. Put z into the second one: y = 2x − 2x + 30. So y = 30.
2. Put z into the first one: x = 90 − 2y − 2x + 30, so 3x + 2y = 120.
3. With y = 30: 3x = 60, so x = 20.
4. Then z = 40 − 30 = 10. Together, x + y + z = 60.
#watch Watch out
Put the letter into **both** other equations, and never back into the one it came from.
#check Check yourself
Put the triple into all three equations.
#sum Remember
- 3 letters → 2 letters → 1 letter, and back.`,
  e3: `
# Let a letter disappear
With **elimination**, you add or subtract two equations so that one letter disappears.
1. Choose a letter.
2. Remove it from two equations.
3. Remove the **same** letter from another pair.
4. Solve the two new equations, and go back.
#example Example 1: Add
x + y + 20z = 90 and 30x − y + 10z = 70. Add: 31x + 30z = 160. y disappears.
#example Example 2: Multiply first
x + 10y − z = 30 and 20x + y + 7z = 90. To remove z, multiply the first one by 7: 7x + 70y − 7z = 210. Now add: 27x + 71y = 300.
#example Example 3: An easy system
x + y + z = 60, x − y + z = 20 and x + y − z = 0. The first minus the second: 2y = 40, so y = 20. The first minus the third: 2z = 60, so z = 30. Then x = 10.
#example Example 4: Test a triple
(10, 20, 30) must make all three equations true. One wrong equation is enough to say no.
#example Example 5: No solution
x + y + z = 20 and 2x + 2y + 2z = 50. Two times the first one gives 40, not 50. So there is **no** solution.
#example Example 6: Infinitely many
If the third equation is the sum of the first two, it says nothing new. Then there are only two equations for three letters, and **infinitely many** solutions.
#example Example 7: A parabola through three points
f(x) = ax² + bx + c goes through (0, 50), (10, 250) and (20, 650). What is f(30)?
1. (0, 50) gives c = 50.
2. (10, 250) gives 100a + 10b + 50 = 250, so 100a + 10b = 200.
3. (20, 650) gives 400a + 20b = 600.
4. Two times the second line is 200a + 20b = 400. Subtract: 200a = 200, so a = 1 and b = 10.
5. f(30) = 900 + 300 + 50 = 1,250.
#watch Watch out
Remove the **same** letter both times. And multiply the right side, too.
#check Check yourself
Put the triple into all three equations.
#sum Remember
- Same letter, two pairs, two new equations.`,
  w2: `
# From a story to equations
1. Name the unknown things with letters.
2. Each fact gives one equation. Two unknowns need two facts, three need three.
3. Solve with the way that fits, and read the question again.
#example Example 1: Two prices
10 cups and 20 plates cost $700. 10 cups and 30 plates cost $900. Subtract: 10 plates cost $200, so a plate costs $20. Then 10 cups cost $300, and a cup costs $30.
#example Example 2: With and against
A plane flies {1,800 kilometers|1,000 miles} in 2 hours with the wind. Against the wind, it needs {3 hours for 2,100 kilometers|3 hours for 1,200 miles}. With: p + w = {900|500}. Against: p − w = {700|400}. Add: 2p = {1,600|900}, so the plane flies {800 kilometers|450 miles} per hour, and the wind {100 kilometers|50 miles} per hour.
#example Example 3: Three kinds of tickets
200 tickets are sold. There are 3 times as many child tickets as senior tickets. With s senior tickets, there are 3s child tickets and 200 − 4s adult tickets. Now one more fact, such as the money, is enough.
#example Example 4: Angles
In a triangle, B is 2 times A, and C is 20° more than A. A + 2A + A + 20° = 180°, so 4A = 160°. A = 40°, B = 80°, C = 60°.
#example Example 5: A mixture
You mix a drink with 10% juice and one with 60% juice, and get {100 liters|100 gallons} with 30%.
- x + y = 100
- 10x + 60y = 3,000
Put x = 100 − y in: 50y = 2,000. So y = 40 and x = 60.
#example Example 6: Three shoppers
Each one buys other numbers of three things. That gives three equations. Remove one letter twice, as in the lesson before.
#example Example 7: A hidden fact
The mean weight of three dogs is {20 kilograms|50 pounds}. A and B weigh {45 kilograms|110 pounds} together. C weighs {3 kilograms|10 pounds} less than A. How much does B weigh?
1. All three weigh {60 kilograms|150 pounds}. That is what the mean tells.
2. C = {60 − 45 = 15|150 − 110 = 40}.
3. A = {18|50}.
4. B = {27 kilograms|60 pounds}.
#watch Watch out
"C weighs 10 more than A" means C = A + 10, not A = C + 10.
#check Check yourself
Put your numbers into the **story**, not only into the equations.
#sum Remember
- As many facts as unknowns. A mean gives a sum.`,
  is: `
# Test a point
A point (x, y) is a **solution** of a system when it makes **every** inequality true. Put x and y in, and compare.
#example Example 1: One after the other
Is (20, 50) a solution of y > 2x and y ≤ x + 30? 50 > 40 is true. 50 ≤ 50 is true, too, because ≤ takes the border in. So it is.
#example Example 2: One is not enough
Is (20, 50) a solution of y > 2x and y < x + 30? 50 < 50 is false. So it is not, even though the first one is true.
#example Example 3: With an absolute value
y ≥ 3|x − 30| + 10 and the point (20, 45). |20 − 30| = 10, so the right side is 40. 45 ≥ 40 is true.
#example Example 4: Limits in a story
At most 60 people fit on a boat, and at least 20 are children. 30 adults and 25 children: 55 people, 25 children. Both are true. 45 adults and 20 children: 65 people. That is too many.
#example Example 5: How many values?
For which whole numbers k does (20, k) solve y > x + 30 and y ≤ 3x + 10? k > 50 and k ≤ 70. These are the numbers from 51 to 70: 20 numbers.
#example Example 6: A point with one letter
(k, 5k) solves y < 2x + 200. So 5k < 2k + 200, and 3k < 200. The greatest whole number is k = 66.
#example Example 7: All k
For which k does (k, 70) solve y ≥ 2|x − 50| + 30 and y > x + 15?
1. The first one: 70 ≥ 2|k − 50| + 30, so |k − 50| ≤ 20. That is [30, 70].
2. The second one: 70 > k + 15, so k < 55.
3. Both together: [30, 55).
4. 55 is left out, because the sign is >.
#watch Watch out
The first number of a point is x, the second one is y.
#check Check yourself
Is every inequality true? One false one is enough to say no.
#sum Remember
- Put in, compare, and look at < and ≤.`,
  mx: `
# Only the numbers
An **augmented matrix** is a system without its letters. Each equation is a row, each letter has its column, and the right sides stand behind the bar.
20x + 30y = 800 and 10x − 50y = 700 become
⟦20, 30 | 800; 10, −50 | 700⟧
Three **row steps** do not change the solution:
- switch two rows;
- multiply or divide a row by a number that is not 0;
- add a multiple of one row to another one.
#example Example 1: Order and zeros
50y + x = 90 and 30x = 20y. First put them in order: x + 50y = 90 and 30x − 20y = 0. If a letter is missing, its number is 0.
#example Example 2: The goal
⟦1, 0 | 40; 0, 1 | 70⟧
The first row says x = 40, the second one y = 70.
#example Example 3: A row step
⟦1, 20 | 30; 50, 10 | 90⟧
R₂ − 50R₁ means: row 2 minus 50 times row 1. The new row 2 is 0, −990 | −1,410. Row 1 stays.
#example Example 4: Make a 0
Row 1 starts with 1, and row 2 with 80. So R₂ − 80R₁ makes the first number of row 2 a 0. If row 2 starts with −80, use R₂ + 80R₁.
#example Example 5: Stairs
⟦1, 10, 20 | 900; 0, 1, 30 | 950; 0, 0, 1 | 30⟧
Start at the bottom: z = 30. Then y + 900 = 950, so y = 50. Then x + 500 + 600 = 900, so x = −200.
#example Example 6: Special rows
0, 0 | 0 says nothing new: there are infinitely many solutions. 0, 0 | 50 says that 0 is 50: there is no solution.
#example Example 7: Find the mistake
Start: ⟦1, 20 | 90; 10, 250 | 1,000⟧
Step 1, R₂ − 10R₁: ⟦1, 20 | 90; 0, 50 | 100⟧
Step 2, R₂ ÷ 50: ⟦1, 20 | 90; 0, 1 | 2⟧
Step 3, R₁ − 20R₂: ⟦1, 0 | 70; 0, 1 | 2⟧
1. Step 1: 250 − 200 = 50 and 1,000 − 900 = 100. Right.
2. Step 2: 100 ÷ 50 = 2. Right.
3. Step 3: 90 − 40 = 50, not 70. So step 3 is wrong, and x = 50.
#watch Watch out
A row step changes **every** number of the row, also the one behind the bar.
#check Check yourself
Put the solution into the first matrix, row by row.
#sum Remember
- Make 0s below, then 1s, then 0s above.`,
  mw: `
# From the story to the matrix
1. Say what x, y and z are.
2. Write one equation for each fact.
3. Write the numbers as rows. A letter that is not there gives a 0.
4. Do the row steps, and answer the question of the story.
#example Example 1: Number and weight
300 bags weigh {2,500 kilograms|9,000 pounds} together. Small ones weigh {5 kilograms|20 pounds}, big ones {10 kilograms|40 pounds}. The first row counts the bags, the second one weighs them:
⟦1, 1 | 300; {5|20}, {10|40} | {2,500|9,000}⟧
#example Example 2: Read the end
x, y and z are the lengths of three ropes in {meters|feet}.
⟦1, 0, 0 | 50; 0, 1, 0 | 60; 0, 0, 1 | 90⟧
The third rope is {90 meters|90 feet} long. All three together are {200 meters|200 feet} long.
#example Example 3: A sentence becomes a row
"There are 50 more big boxes than small ones." That is y = x + 50, so −x + y = 50. With a third letter that is missing, the row is −1, 1, 0 | 50.
#example Example 4: Two unknowns
⟦1, 1 | 300; 1, 3 | 500⟧
R₂ − R₁ gives the row 0, 2 | 200. So y = 100 and x = 200.
#example Example 5: Three rows like stairs
⟦1, 1, 1 | 300; 0, 1, 2 | 350; 0, 0, 1 | 150⟧
z = 150, then y = 50, then x = 100.
#example Example 6: Say what it means
x = 200 is not yet an answer. If x is the number of small bags, the answer is: there are 200 small bags.
#example Example 7: One step further
x, y and z are the weights of a red, a blue and a green stone in {kilograms|pounds}.
⟦1, 1, 1 | 90; 0, 1, 1 | 70; 0, 0, 10 | 400⟧
How much do 10 red stones and 2 green stones weigh together?
1. Row 3: 10z = 400, so z = 40.
2. Row 2: y = 30.
3. Row 1: x = 20.
4. 10 red ones weigh 200, 2 green ones 80. Together: {280 kilograms|280 pounds}.
#watch Watch out
Keep the order of the columns the same in **every** row.
#check Check yourself
Put your answer into the story. Do all numbers fit?
#sum Remember
- Facts become rows, things become columns.`,
}, {
  dr: { "Example 2: From a graph": graph([path([[-4, -3], [3, 4]])], { opn: [[-4, -3]], pts: [[3, 4]] }) },
  da: { "Example 1: A whole V": graph([V(1, 1, -2)], { pts: [[1, -2]] }), "Example 3: A V with ends": graph([path([[-2, 1], [1, -4], [4, -1]])], { pts: [[-2, 1]], opn: [[4, -1]] }) },
  sl: { "Example 2: Look at the axes": graph([(x) => 10 * x - 20], { y: [-50, 50], sy: 10, pts: [[0, -20], [4, 20]] }) },
  ar: { "Example 4: From the graph": graph([(x) => x * x, (x) => 4 * x - 3], { x: [-4, 6], y: [-1, 10], pts: [[1, 1], [3, 9]] }) },
  tr: { "Example 3: Read the move": graph([path([[-4, 1], [-2, 4], [1, 2]]), path([[-1, -1], [1, 2], [4, 0]])], { pts: [[-4, 1], [-2, 4], [1, 2]], n: ["f", "g"] }) },
  re2: { "Example 3: See it": graph([path([[-4, 0], [-1, 4], [3, 0], [4, -2]]), path([[-4, 0], [-1, -4], [3, 0], [4, 2]])], { pts: [[-4, 0], [-1, 4], [3, 0]], n: ["f", "g"] }) },
  di: { "Example 3: See it": graph([path([[-4, 0], [-2, 4], [4, -2]]), path([[-2, 0], [-1, 4], [2, -2]])], { pts: [[-4, 0], [-2, 4], [4, -2]], n: ["f", "g"] }) },
  av: { "Example 3: From the graph": graph([V(2 / 3, 1, -2)], { pts: [[1, -2], [4, 0]] }) },
  tf: { "Example 4: A graph": graph([path([[-3, -2], [0, 3], [3, 1]]), path([[-2, 3], [1, -2], [4, 0]])], { pts: [[-3, -2], [0, 3], [3, 1]], n: ["f", "g"] }) },
  de: { "Example 3: Two graphs": graph([path([[-4, 3], [-1, -3], [3, 2]]), path([[-4, -2], [-1, 4], [3, -1]])], { pts: [[-4, 3], [-1, -3], [3, 2]], n: ["f", "g"] }) },
  pw: { "Example 1: Read the pieces": { ...graph([(x) => (x <= -1 ? x + 1 : NaN), (x) => (x >= -1 && x <= 2 ? 2 : NaN), (x) => (x >= 2 ? -x + 5 : NaN)], { opn: [[-1, 0], [2, 2]], pts: [[-1, 2], [2, 3]] }), one: true } as ReturnType<typeof graph> },
  sg: { "Example 1: A V and a line": graph([V(1, 0, -1), (x) => x / 2 + 0.5], { pts: [[-1, 0], [3, 2]] }) },
  si: { "Example 1: Two borders": half2([{ p: [[0, -1], [1, 0]], s: 1 }, { p: [[0, 3], [1, 2]], s: -1, d: 1 }], 5, 5), "Example 2: Three borders": half2([{ p: [[0, -1], [1, 0]], s: 1 }, { p: [[0, 3], [1, 2]], s: -1, d: 1 }, { p: [[-2, 0], [-2, 1]], s: 1 }], 5, 5) },
  va: { "Example 1: Above a V": half2([{ p: [[1, -2], [2, -1]], s: 1, v: [1, -2, 1] }], 5, 5), "Example 2: A V and a line": half2([{ p: [[1, -2], [2, -1]], s: 1, v: [1, -2, 1] }, { p: [[0, 2], [1, 2]], s: -1, d: 1 }], 5, 5) },
});
