// Grade 7 Topic 8: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";

const circ = (s: string, q: number[], t: string[], by?: "r" | "d"): CountPic => ({ kind: "circ", s, q, t, ...(by ? { by } : {}) }) as CountPic;
const rays = (dirs: number[], labs: [number, number, string][], rt?: number[]): CountPic => ({ kind: "rays", dirs, labs, ...(rt ? { rt } : {}) }) as CountPic;
const slice = (s: string, cut: string): CountPic => ({ kind: "slice", s, cut }) as CountPic;

export const INTRO8 = intros({
  sd: `
# Small drawing, large thing
A **scale drawing** shows a real thing smaller or larger. All lengths change by the same factor. The scale tells you what one unit of the drawing stands for.
- From the drawing to the real thing: **multiply** by the scale.
- From the real thing to the drawing: **divide** by the scale.
#example Example 1: From the drawing
{Scale: 1 centimeter = 20 meters. A street is 7.5 centimeters long in the drawing. 7.5 × 20 = **150** meters.|Scale: 1 inch = 20 feet. A street is 9.5 inches long in the drawing. 9.5 × 20 = **190** feet.}
#example Example 2: To the drawing
{A real bridge is 150 meters long. Scale: 1 centimeter = 30 meters. 150 ÷ 30 = **5** centimeters.|A real bridge is 180 feet long. Scale: 1 inch = 30 feet. 180 ÷ 30 = **6** inches.}
#example Example 3: Several units on a map
{9 centimeters on a map show 72 kilometers. So 1 centimeter shows 72 ÷ 9 = 8 kilometers, and 20 centimeters show 160 kilometers.|9 inches on a map show 63 miles. So 1 inch shows 63 ÷ 9 = 7 miles, and 20 inches show 140 miles.}
#example Example 4: A new scale
{A hall is 30 centimeters long in a plan with 1 centimeter = 1.5 meters. The real hall is 45 meters long. In a plan with 1 centimeter = 9 meters, it is 45 ÷ 9 = 5 centimeters long.|A hall is 30 inches long in a plan with 1 inch = 3 feet. The real hall is 90 feet long. In a plan with 1 inch = 9 feet, it is 90 ÷ 9 = 10 inches long.}
#example Example 5: Areas
{A yard is 10 by 8 centimeters in a drawing with 1 centimeter = 6 meters. The real sides are 60 and 48 meters. The real area is 60 × 48 = 2,880 square meters.|A yard is 10 by 7 inches in a drawing with 1 inch = 6 feet. The real sides are 60 and 42 feet. The real area is 60 × 42 = 2,520 square feet.}
#example Example 6: What does the floor cost?
{In a plan with the scale 1 centimeter = 2 meters, a hall is 9 by 8 centimeters. A new floor costs $25 per square meter. How much does it cost for the hall?
1. The real sides: 9 × 2 = 18 meters and 8 × 2 = 16 meters.
2. The real area: 18 × 16 = 288 square meters.
3. The price: 288 × $25 = **$7,200**.|In a plan with the scale 1 inch = 6 feet, a hall is 9 by 8 inches. A new floor costs $5 per square foot. How much does it cost for the hall?
1. The real sides: 9 × 6 = 54 feet and 8 × 6 = 48 feet.
2. The real area: 54 × 48 = 2,592 square feet.
3. The price: 2,592 × $5 = **$12,960**.}
#watch Watch out
For an area, change **both** sides first. If you multiply the small area by the scale only once, the result is too small.
#check Check yourself
Is your result possible? A wall is a few {meters|feet} long, not a few hundred.
#sum Remember
- Drawing → real: multiply. Real → drawing: divide.
- If several units are given, find out what 1 unit stands for.
- New scale: go through the real length.
- Area: change both sides, and then multiply.`,
  sf: `
# One factor for all lengths
The **scale factor** says how many times as long the copy is:
length in the copy ÷ the same length in the first figure.
- greater than 1: the copy is larger
- less than 1: the copy is smaller
#example Example 1: Find the factor
{A picture is 50 centimeters wide, and a large copy is 350 centimeters wide. 350 ÷ 50 = **7**.|A picture is 50 inches wide, and a large copy is 450 inches wide. 450 ÷ 50 = **9**.}
#example Example 2: Use the factor
{A side of 200 centimeters is scaled by 3/10. 200 × 3/10 = **60** centimeters.|A side of 300 inches is scaled by 3/10. 300 × 3/10 = **90** inches.}
#example Example 3: The same unit first
{A model ship is 50 centimeters long, and the real one is 100 meters long. 100 meters are 10,000 centimeters. 10,000 ÷ 50 = 200. So the factor from the real ship to the model is **1/200**.|A model ship is 30 inches long, and the real one is 250 feet long. 250 feet are 3,000 inches. 3,000 ÷ 30 = 100. So the factor from the real ship to the model is **1/100**.}
#example Example 4: Areas
Length and width both change. So the area is multiplied by the factor **twice**. A side of 900 becomes 90: the factor is 0.1, and the area changes by 0.1 × 0.1 = **0.01**.
#example Example 5: Two copies
A picture is scaled by 3, and then the copy is scaled by 1.2. Together, that is the factor 3 × 1.2 = 3.6. To go back, divide by 3.6.
#example Example 6: From the perimeter to the area
{A picture is 30 centimeters wide and 20 centimeters high. A copy has a perimeter of 350 centimeters. What is the area of the copy?
1. The perimeter of the picture: 2 × (30 + 20) = 100 centimeters.
2. The perimeter is a length, too. The scale factor is 350 ÷ 100 = 3.5.
3. The copy: 30 × 3.5 = 105 centimeters wide and 20 × 3.5 = 70 centimeters high.
4. 105 × 70 = **7,350** square centimeters.|A picture is 30 inches wide and 20 inches high. A copy has a perimeter of 250 inches. What is the area of the copy?
1. The perimeter of the picture: 2 × (30 + 20) = 100 inches.
2. The perimeter is a length, too. The scale factor is 250 ÷ 100 = 2.5.
3. The copy: 30 × 2.5 = 75 inches wide and 20 × 2.5 = 50 inches high.
4. 75 × 50 = **3,750** square inches.}
#watch Watch out
Nothing is added. If one side grows from 10 to 20, a side of 30 becomes 60, and not 40.
#check Check yourself
Divide two other sides that belong together. You must get the same factor.
#sum Remember
- Factor: copy ÷ first figure.
- All lengths: times the factor once. Areas: twice.
- The same unit before you divide.
- Two copies: multiply the factors.`,
  dq: `
# Conditions for a figure
Conditions tell you what a figure must have: equal sides, parallel sides, right angles, or given lengths.
- Some conditions fit only **one** figure.
- Some leave a choice, and you can draw **many**.
- Some do not go together at all: **none**.
#example Example 1: The names
- Parallelogram: two pairs of parallel sides
- Rectangle: a parallelogram with 4 right angles
- Rhombus: a parallelogram with 4 equal sides
- Square: both at once
- Trapezoid: one pair of parallel sides
#example Example 2: Angles of a parallelogram
Opposite angles are equal, and two angles next to each other make 180°. One angle has 20°. Then the angles are 20°, **160°**, 20° and 160°.
#example Example 3: Can four sides close?
The longest side must be shorter than the other three together. Sides of 50, 60, 70 and 200 units: 50 + 60 + 70 = 180, and that is less than 200. **No quadrilateral** fits.
#example Example 4: Exactly three right angles?
The four angles make 360°. Three right angles make 270°, so 90° are left. Then the fourth angle is a right angle, too. Exactly three are not possible.
#example Example 5: The fourth corner
A(20, 10), B(50, 10), C(60, 30). From B to A, you go 30 to the left. From C, go 30 to the left, too: D is (30, 30).
#example Example 6: Two conditions for the angles
In a parallelogram, one angle is 80° greater than the angle next to it. How large is the greater angle?
1. Two angles next to each other make 180°.
2. Without the 80°, both are equal: 180° − 80° = 100°, and 100° ÷ 2 = 50°.
3. The greater one is 50° + 80° = **130°**.
And if one angle is 8 times as large as the other one? Then there are 9 equal parts: 180° ÷ 9 = 20°, and 8 × 20° = **160°**.
#watch Watch out
A square is also a rectangle and a rhombus. If a condition says "not 4 equal sides", the square does not fit.
#check Check yourself
Draw a quick sketch, and test each condition on it.
#sum Remember
- All four angles of a quadrilateral: 360°.
- Parallelogram: opposite angles are equal, and angles next to each other make 180°.
- Four sides close only if the longest one is shorter than the other three together.`,
  ti: `
# Three sides, one triangle
Three lengths make a triangle only if the two shorter ones together are **longer** than the longest one.
#example Example 1: Test it
- 50, 60, 100: 50 + 60 = 110, and that is more than 100. It works.
- 50, 60, 110: 50 + 60 = 110. The sides lie flat. No triangle.
- 50, 60, 130: too short. No triangle.
#example Example 2: The third side
Two sides are 100 and 60 units long. The third side is greater than 100 − 60 = **40** and less than 100 + 60 = **160**. You can write: 40 < x < 160.
#example Example 3: Whole numbers
The greatest whole number for the third side is then 159, and the least is 41. From 41 to 159, there are 159 − 41 + 1 = **119** lengths.
#example Example 4: Two equal sides
An isosceles triangle has sides of 50 and 120 units. 50, 50, 120? 50 + 50 = 100 is too short. So it is 120, 120, 50, and the perimeter is 290 units.
#example Example 5: How many triangles?
- Three possible sides: exactly one triangle.
- Three angles that make 180°: many triangles. They have the same form, but not the same size.
- Two sides only: many triangles.
#example Example 6: The greatest and the least perimeter
Two sides of a triangle are 80 and 50 units long. The third side is a whole number of units. How much greater is the greatest possible perimeter than the least possible one?
1. The third side is more than 80 − 50 = 30 and less than 80 + 50 = 130.
2. The greatest one is 129, and the least one is 31.
3. The other two sides stay the same. So the perimeters are 129 − 31 = **98** units apart.
#watch Watch out
"Greater than 30" does not take in the 30. With 30, the three sides lie flat on each other.
#check Check yourself
Always add the two **shorter** sides, and compare with the longest one.
#sum Remember
- The two shorter sides together: longer than the longest side.
- Third side: between the difference and the sum.
- The three angles of a triangle make 180°.`,
  ia: `
# Pairs of angles
- **Complementary**: together 90°, a right angle
- **Supplementary**: together 180°, a straight line
- **Adjacent**: they share a side and the vertex
- **Vertical**: opposite each other where two lines cross. They are always equal.
#example Example 1: Measures
Angles of 5° and 85° are complementary. Angles of 5° and 175° are **supplementary**. They need not lie next to each other. Only the measures count.
#example Example 2: Two lines
Two lines cross. Going around, the angles are 1, 2, 3 and 4. Angles 1 and 3 are vertical, and so are 2 and 4. Angles 1 and 2 are adjacent and supplementary.
#example Example 3: Three letters
In angle PQR, the letter in the middle is the vertex. So the angle is at Q, and its sides go to P and to R.
#example Example 4: The small square
A small square marks a right angle. The two angles that share it make 90° together: they are adjacent and complementary.
#example Example 5: True or not?
- "Two obtuse angles can be supplementary." Not true: each one is more than 90°, so together they are more than 180°.
- "Vertical angles can be 90° each." True: then the two lines are perpendicular.
#example Example 6: A chain of angles
Angles A and B are vertical. Angles B and C are supplementary. Angles C and D are complementary. Angle A measures 172°. How large is angle D?
1. Vertical angles are equal: B = 172°.
2. Supplementary: C = 180° − 172° = 8°.
3. Complementary: D = 90° − 8° = **82°**.
#watch Watch out
Do not mix up the two words. Complementary: 90°. Supplementary: 180°. In the alphabet, C comes before S, and 90 comes before 180.
#check Check yourself
Add the two measures. Do you get 90° or 180°?
#sum Remember
- Complementary 90°, supplementary 180°.
- Vertical angles are equal.
- Adjacent angles share a side and the vertex.
- The middle letter is the vertex.`,
  ma: `
# One angle leads to the next
If you know one angle, ask how the next one belongs to it.
- Vertical: the same measure
- On a straight line: together 180°
- In a right angle: together 90°
#example Example 1: Two lines cross
One angle has 6°. The angle next to it has 180° − 6° = **174°**. The one opposite has 6°.
#example Example 2: Three on a line
The picture shows it: 50° + 60° + 70° = 180°. If you know only two of them, 15° and 20°, the third one has 180° − 15° − 20° = **145°**.
#example Example 3: Two steps
A right angle and two lines: next to the angle you look for, there is one of 4°, and it is vertical to a known one. So go first to the vertical angle (4°), and then to the right angle: 90° − 4° = **86°**.
#example Example 4: A ratio
Two complementary angles have the ratio 1:17. That is 18 parts. 90° ÷ 18 = 5°. So they have 5° and **85°**.
#example Example 5: Three lines
Three lines cross at one point. Every angle has an equal one on the other side. The three angles on one side of a line make 180°.
#example Example 6: A ratio with three parts
Three angles make a straight line. Their measures are in the ratio 3 to 5 to 10. How much larger is the largest angle than the smallest one?
1. 3 + 5 + 10 = 18 parts.
2. One part is 180° ÷ 18 = 10°.
3. The largest has 10 parts and the smallest 3 parts. That is 7 parts more: 7 × 10° = **70°**.
#watch Watch out
Two angles that look equal need not be equal. Use only what the picture says: lines, right angles, and measures.
#check Check yourself
Add all the angles around the point. They must make 360°.
#sum Remember
- Vertical angles are equal.
- Straight line: 180°. Right angle: 90°. All around: 360°.
- Ratio: add the parts, divide, multiply.
- Sometimes a step in between is needed.`,
  ea: `
# Angles with x
Expressions with x can stand for measures of angles. The **picture** tells you the equation.
- Vertical: the two expressions are equal.
- On a straight line: their sum is 180.
- In a right angle: their sum is 90.
#example Example 1: Vertical angles
2x° and 170°: 2x = 170, so **x = 85**.
#example Example 2: On a straight line
(3x + 40)° and (x + 20)°: 3x + 40 + x + 20 = 180. So 4x + 60 = 180, and 4x = 120. That gives x = **30**.
#example Example 3: In a right angle
(x + 15)° and (2x + 30)°: 3x + 45 = 90, so 3x = 45, and x = 15.
#example Example 4: x or the angle?
In Example 2, x is 30. But the angles have 3 × 30 + 40 = **130** and 30 + 20 = 50 degrees. Read the question again: what does it ask for?
#example Example 5: Complement and supplement
The supplement of an angle x is 180 − x, and its complement is 90 − x. "The supplement is 5 times the complement": 180 − x = 5(90 − x). So 180 − x = 450 − 5x, and 4x = 270. That gives x = 67.5.
#example Example 6: The angle next to them
Two lines cross. Two vertical angles have the measures (6x + 20)° and (2x + 60)°. How large is the angle next to them?
1. Vertical angles are equal: 6x + 20 = 2x + 60.
2. Subtract 2x and 20: 4x = 40, so x = 10.
3. The vertical angles have 6 × 10 + 20 = 80 degrees.
4. The angle next to them: 180° − 80° = **100°**.
#watch Watch out
Do not stop at x. Mostly the question asks for an angle, and not for x.
#check Check yourself
Put x into **both** expressions. Vertical angles must come out equal: 2 × 10 + 60 = 80. It fits.
#sum Remember
- Vertical: equal. Straight line: sum 180. Right angle: sum 90.
- Like terms first, then solve for x.
- Put x in to get the angle.`,
  pa: `
# The parts of a circle
All points of a circle have the same distance from its **center**.
- **Radius**: from the center to the circle
- **Diameter**: through the center, from side to side
- **Chord**: joins two points on the circle
- **Circumference**: the distance around
- **Arc**: a part of the circle
#example Example 1: Twice and half
A radius of 150 units belongs to a diameter of 2 × 150 = **300** units. A diameter of 90 units belongs to a radius of 90 ÷ 2 = **45** units.
#example Example 2: The longest chord
A diameter is a chord, too: the longest one. No chord is longer than 300 units in the circle of Example 1.
#example Example 3: All radii are equal
O is the center, and P and Q are points on the circle. OP is 65 units long. Then OQ is 65 units long, too. If PQ is 70 units long, triangle OPQ has the perimeter 65 + 65 + 70 = **200** units.
#example Example 4: Circles in a row
12 equal coins lie in a row without gaps. The row is 360 units long. Each diameter is 360 ÷ 12 = 30 units, and each radius is 15 units.
#example Example 5: On a grid
The center is (20, 20), and (20, 50) is on the circle. The radius is 30 units. So (50, 20), (20, −10) and (−10, 20) are on the circle, too.
#example Example 6: Circles in a rectangle
5 equal circles lie in a row and fit exactly into a rectangle. The rectangle has a perimeter of 600 units. What is the radius of a circle?
1. The rectangle is 5 diameters long and 1 diameter wide.
2. Its perimeter: 5 + 1 + 5 + 1 = 12 diameters.
3. One diameter: 600 ÷ 12 = 50 units.
4. The radius: 50 ÷ 2 = **25** units.
#watch Watch out
Read carefully: does the question give the radius or the diameter?
#check Check yourself
Go back with your number: a radius of 25 gives a diameter of 50, and the rectangle is 250 by 50 units. 2 × (250 + 50) = 600. It fits.
#sum Remember
- Diameter = 2 × radius.
- All radii of a circle are equal.
- A chord has both ends on the circle. The diameter is the longest one.`,
  ci: `
# Around the circle
The **circumference** is the distance around a circle. It is always the same number of times as long as the diameter: **π** times, about 3.14 or 22/7.
Circumference = π × diameter
#example Example 1: From the diameter
{A diameter of 1,000 meters: 3.14 × 1,000 = **3,140** meters, or exactly 1,000π meters.|A diameter of 2,000 feet: 3.14 × 2,000 = **6,280** feet, or exactly 2,000π feet.}
#example Example 2: From the radius
{A radius of 150 meters: double it first. 3.14 × 300 = **942** meters.|A radius of 250 feet: double it first. 3.14 × 500 = **1,570** feet.}
#example Example 3: Back to the diameter
{It is 628 meters around a lake. 628 ÷ 3.14 = **200** meters is the diameter.|It is 942 feet around a pond. 942 ÷ 3.14 = **300** feet is the diameter.}
#example Example 4: A wheel
{In one turn, a wheel rolls its circumference. Diameter 0.9 meters: 3.14 × 0.9 = 2.826 meters. In 1,000 turns, it rolls 2,826 meters.|In one turn, a wheel rolls its circumference. Diameter 4 feet: 3.14 × 4 = 12.56 feet. In 1,000 turns, it rolls 12,560 feet.}
#example Example 5: A half circle
{Diameter 100 centimeters: half of the way around is 314 ÷ 2 = 157 centimeters. All around, the straight side counts, too: 157 + 100 = **257** centimeters.|Diameter 200 inches: half of the way around is 628 ÷ 2 = 314 inches. All around, the straight side counts, too: 314 + 200 = **514** inches.}
#example Example 6: How far in some minutes?
{A wheel has a diameter of 0.5 meters. It turns 5 times every second. How many meters does it roll in 10 minutes?
1. One turn: 3.14 × 0.5 = 1.57 meters.
2. One second: 5 × 1.57 = 7.85 meters.
3. 10 minutes are 600 seconds: 600 × 7.85 = **4,710** meters.|A wheel has a diameter of 2 feet. It turns 5 times every second. How many feet does it roll in 10 minutes?
1. One turn: 3.14 × 2 = 6.28 feet.
2. One second: 5 × 6.28 = 31.4 feet.
3. 10 minutes are 600 seconds: 600 × 31.4 = **18,840** feet.}
#watch Watch out
Use the diameter. If you multiply π only by the radius, you get half of the circle.
#check Check yourself
The circumference is a little more than 3 times the diameter.
#sum Remember
- Circumference = π × diameter.
- From the radius: double it first.
- Back: divide by π.
- With the sign π, the answer is exact.`,
  ar: `
# Inside the circle
The **area** of a circle:
π × radius × radius
#example Example 1: From the radius
{Radius 100 meters: 3.14 × 100 × 100 = **31,400** square meters.|Radius 200 feet: 3.14 × 200 × 200 = **125,600** square feet.}
#example Example 2: From the diameter
{Diameter 120 centimeters: take half first, 60. 3.14 × 60 × 60 = **11,304** square centimeters.|Diameter 140 inches: take half first, 70. 3.14 × 70 × 70 = **15,386** square inches.}
#example Example 3: Exact, with π
{Radius 50 meters: 50 × 50 = 2,500. So the area is exactly **2,500π** square meters.|Radius 30 feet: 30 × 30 = 900. So the area is exactly **900π** square feet.}
#example Example 4: Back to the radius
{The area is 7,850 square meters. 7,850 ÷ 3.14 = 2,500. Which number times itself is 2,500? It is 50. So the radius is 50 meters.|The area is 11,304 square feet. 11,304 ÷ 3.14 = 3,600. Which number times itself is 3,600? It is 60. So the radius is 60 feet.}
#example Example 5: A ring
{The outer radius is 100 meters, and the inner one is 90 meters. 31,400 − 25,434 = **5,966** square meters.|The outer radius is 100 feet, and the inner one is 80 feet. 31,400 − 20,096 = **11,304** square feet.}
#example Example 6: Four circles from a square
{From a square sheet of metal with sides of 80 centimeters, four equal circles are cut out, as large as possible. How many square centimeters of metal are left?
1. Two circles fit next to each other. So each diameter is 80 ÷ 2 = 40 centimeters, and the radius is 20 centimeters.
2. One circle: 3.14 × 20 × 20 = 1,256 square centimeters. Four: 5,024 square centimeters.
3. The square: 80 × 80 = 6,400 square centimeters.
4. 6,400 − 5,024 = **1,376** square centimeters.|From a square sheet of metal with sides of 160 inches, four equal circles are cut out, as large as possible. How many square inches of metal are left?
1. Two circles fit next to each other. So each diameter is 160 ÷ 2 = 80 inches, and the radius is 40 inches.
2. One circle: 3.14 × 40 × 40 = 5,024 square inches. Four: 20,096 square inches.
3. The square: 160 × 160 = 25,600 square inches.
4. 25,600 − 20,096 = **5,504** square inches.}
#watch Watch out
Only the **radius** is multiplied by itself, not π. And never use the diameter in place of the radius: the result is 4 times too large.
#check Check yourself
The circle covers a little more than three quarters of the square around it.
#sum Remember
- Area = π × radius × radius, in square units.
- Diameter given: take half first.
- Ring: outer circle minus inner circle.
- Back: divide by π, and look for the number times itself.`,
  cw: `
# Around it, or all over it?
First decide what the story asks for.
- A fence, a ribbon, one turn of a wheel: **circumference**, π × diameter
- Grass, paint, cloth, all that is lit: **area**, π × radius × radius
#example Example 1: A fence
{A round field is 200 meters wide. A fence around it has 3.14 × 200 = **628** meters.|A round field is 300 feet wide. A fence around it has 3.14 × 300 = **942** feet.}
#example Example 2: Grass
{The same field: the radius is 100 meters. 3.14 × 100 × 100 = **31,400** square meters of grass.|A round field has a radius of 100 feet. 3.14 × 100 × 100 = **31,400** square feet of grass.}
#example Example 3: With a price
{Stone costs $60 per square meter. A round floor has a radius of 30 meters: 3.14 × 30 × 30 = 2,826 square meters. 2,826 × $60 = **$169,560**.|Stone costs $4 per square foot. A round floor has a radius of 30 feet: 3.14 × 30 × 30 = 2,826 square feet. 2,826 × $4 = **$11,304**.}
#example Example 4: A path around a pond
{The pond has a radius of 30 meters, and the path is 10 meters wide. The outer radius is 40 meters. 5,024 − 2,826 = **2,198** square meters.|The pond has a radius of 50 feet, and the path is 10 feet wide. The outer radius is 60 feet. 11,304 − 7,850 = **3,454** square feet.}
#example Example 5: A larger radius
If the radius is 10 times as long, the circumference is 10 times as long, too. But the area is 10 × 10 = **100** times as large.
#example Example 6: A fence around the path
{A round pond has a diameter of 60 meters. Around it runs a path, 5 meters wide. A fence stands along the outer edge of the path. It costs $10 per meter. How much does the fence cost?
1. The path is on both sides: 60 + 5 + 5 = 70 meters is the outer diameter.
2. The fence: 3.14 × 70 = 219.8 meters.
3. 219.8 × $10 = **$2,198**.|A round pond has a diameter of 80 feet. Around it runs a path, 10 feet wide. A fence stands along the outer edge of the path. It costs $5 per foot. How much does the fence cost?
1. The path is on both sides: 80 + 10 + 10 = 100 feet is the outer diameter.
2. The fence: 3.14 × 100 = 314 feet.
3. 314 × $5 = **$1,570**.}
#watch Watch out
A path makes the radius longer once, but the diameter twice: it is on both sides.
#check Check yourself
Look at the units. A length has {meters|feet}, and an area has square {meters|feet}.
#sum Remember
- Around: circumference. All over: area.
- Ring: outer circle minus inner circle.
- Radius times a factor: the area grows by this factor twice.`,
  ac: `
# From the way around to the area
If you know only the circumference, go through the **radius**.
1. Divide the circumference by π: the diameter.
2. Take half: the radius.
3. π × radius × radius: the area.
#example Example 1: With π
{The circumference is 200π meters. The diameter is 200 meters, the radius 100 meters, and the area **10,000π** square meters.|The circumference is 120π feet. The diameter is 120 feet, the radius 60 feet, and the area **3,600π** square feet.}
#example Example 2: With 3.14
{The circumference is 314 meters. 314 ÷ 3.14 = 100, so the radius is 50 meters. 3.14 × 50 × 50 = **7,850** square meters.|The circumference is 628 feet. 628 ÷ 3.14 = 200, so the radius is 100 feet. 3.14 × 100 × 100 = **31,400** square feet.}
#example Example 3: Back to the circumference
{The area is 2,500π square meters. 50 × 50 = 2,500, so the radius is 50 meters. The circumference is **100π** meters.|The area is 1,600π square feet. 40 × 40 = 1,600, so the radius is 40 feet. The circumference is **80π** feet.}
#example Example 4: Between two circles
{A round path: the inner edge is 314 meters long, and the outer edge 376.8 meters. The radii are 50 and 60 meters. 11,304 − 7,850 = **3,454** square meters.|A round path: the inner edge is 376.8 feet long, and the outer edge 439.6 feet. The radii are 60 and 70 feet. 15,386 − 11,304 = **4,082** square feet.}
#example Example 5: Twice as long around
If the circumference is twice as long, the radius is twice as long, too. Then the area is 2 × 2 = 4 times as large.
#example Example 6: How many bags of grass seed?
{A fence of 219.8 meters stands around a round lawn. One bag of grass seed is enough for 400 square meters. How many bags are needed?
1. The diameter: 219.8 ÷ 3.14 = 70 meters. The radius: 35 meters.
2. The area: 3.14 × 35 × 35 = 3,846.5 square meters.
3. 3,846.5 ÷ 400 is between 9 and 10. So **10** bags are needed.|A fence of 345.4 feet stands around a round lawn. One bag of grass seed is enough for 1,000 square feet. How many bags are needed?
1. The diameter: 345.4 ÷ 3.14 = 110 feet. The radius: 55 feet.
2. The area: 3.14 × 55 × 55 = 9,498.5 square feet.
3. 9,498.5 ÷ 1,000 is between 9 and 10. So **10** bags are needed.}
#watch Watch out
Do not multiply the circumference by itself. The area needs the radius.
#check Check yourself
Go back from your radius: double it, and multiply by π. You must get the circumference again.
#sum Remember
- Circumference ÷ π = diameter. Half of it = radius.
- Then π × radius × radius.
- From the area back: ÷ π, the number times itself, double it, × π.`,
  sh: `
# Parts of a circle
Find the **whole circle** first. Then take the part.
- Half circle: divide by 2.
- Quarter circle: divide by 4.
#example Example 1: A half circle
{Radius 100 meters: the whole circle has 31,400 square meters. The half: **15,700** square meters.|Radius 60 feet: the whole circle has 11,304 square feet. The half: **5,652** square feet.}
#example Example 2: A quarter circle
{Radius 60 centimeters: 3.14 × 60 × 60 = 11,304. A quarter of it is **2,826** square centimeters.|Radius 80 inches: 3.14 × 80 × 80 = 20,096. A quarter of it is **5,024** square inches.}
#example Example 3: Which line is it?
The straight side of a half circle is the **diameter**. The two straight sides of a quarter circle are radii.
#example Example 4: Two parts together
{A window is a rectangle, 200 by 150 centimeters, with a half circle on the side of 200 centimeters. The radius is 100 centimeters. 30,000 + 15,700 = **45,700** square centimeters.|A window is a rectangle, 120 by 100 inches, with a half circle on the side of 120 inches. The radius is 60 inches. 12,000 + 5,652 = **17,652** square inches.}
#example Example 5: Cut out
{A quarter circle with a radius of 60 centimeters is cut out of a square with sides of 60 centimeters: 3,600 − 2,826 = **774** square centimeters are left.|A quarter circle with a radius of 80 inches is cut out of a square with sides of 80 inches: 6,400 − 5,024 = **1,376** square inches are left.}
#example Example 6: The field inside a track
{A track has two straight parts of 150 meters and a half circle at each end. One lap is 614 meters. What is the area inside the track?
1. The two half circles make one circle. Its circumference: 614 − 300 = 314 meters.
2. The diameter: 314 ÷ 3.14 = 100 meters. The radius: 50 meters.
3. The rectangle: 150 × 100 = 15,000 square meters. The circle: 3.14 × 50 × 50 = 7,850 square meters.
4. Together: **22,850** square meters.|A track has two straight parts of 400 feet and a half circle at each end. One lap is 1,428 feet. What is the area inside the track?
1. The two half circles make one circle. Its circumference: 1,428 − 800 = 628 feet.
2. The diameter: 628 ÷ 3.14 = 200 feet. The radius: 100 feet.
3. The rectangle: 400 × 200 = 80,000 square feet. The circle: 3.14 × 100 × 100 = 31,400 square feet.
4. Together: **111,400** square feet.}
#watch Watch out
If the picture shows the straight side of a half circle, take half of it for the radius.
#check Check yourself
A quarter circle covers a little more than three quarters of the square with the same side.
#sum Remember
- Whole circle first, and then divide by 2 or 4.
- Several parts: add. Cut out: subtract.
- Back: find the whole circle first.`,
  cs: `
# Look at the cut
If you cut a solid with one straight cut, you see a flat shape: the **cross section**.
#example Example 1: Parallel to the base
- Prism or cylinder: the base again, in the same size
- Pyramid or cone: the base again, but **smaller**
#example Example 2: Straight down through the tip
A pyramid or a cone shows a triangle. A cylinder cut straight down through the middle shows a rectangle.
#example Example 3: A sphere
Every cut through a sphere is a circle. The cut through the center is the largest one.
#example Example 4: How many sides can it have?
A cut has one side for each flat face it goes through. A cube has 6 faces. So its cuts have 3, 4, 5 or 6 sides, and never 7.
#example Example 5: How large is the cut?
The sides of a pyramid's base are 1,800 units long. Halfway up, the cut has sides of half the length: **900** units. What counts is the distance from the **tip**.
#example Example 6: The area of the cut
A square pyramid is 100 units high, and the sides of its base are 70 units long. It is cut parallel to the base, 40 units above the base. What is the area of the cross section?
1. From the tip to the cut: 100 − 40 = 60 units.
2. 60/100 = 3/5 of the height. So each side of the cut is 3/5 of 70: 42 units.
3. The cut is a square: 42 × 42 = **1,764** square units.
#watch Watch out
40 units above the base is not 40 units from the tip. Always count from the tip.
#check Check yourself
Near the base, the cut is almost as large as the base. Near the tip, it is very small.
#sum Remember
- Prism, cylinder: all cuts parallel to the base are equal.
- Pyramid, cone: they get smaller toward the tip.
- Sphere: always a circle.
- Each flat face gives the cut one side.`,
  cf: `
# Cut it into parts you know
Look for rectangles, triangles and half circles. Find each area, and **add** them. If a part is cut out, **subtract** it.
Triangle: base × height ÷ 2
#example Example 1: A house front
{A rectangle is 100 by 70 meters, and a triangle on top is 40 meters high. 7,000 + 2,000 = **9,000** square meters.|A rectangle is 100 by 60 feet, and a triangle on top is 50 feet high. 6,000 + 2,500 = **8,500** square feet.}
#example Example 2: A missing length
{The whole front is 120 meters high, and the rectangle 90 meters. So the triangle is 120 − 90 = **30** meters high.|The whole front is 150 feet high, and the rectangle 110 feet. So the triangle is 150 − 110 = **40** feet high.}
#example Example 3: Cut out
{A square with sides of 60 centimeters. A triangle with a base of 60 and a height of 30 centimeters is cut out: 3,600 − 900 = **2,700** square centimeters.|A square with sides of 80 inches. A triangle with a base of 80 and a height of 30 inches is cut out: 6,400 − 1,200 = **5,200** square inches.}
#example Example 4: With a half circle
{A triangle with a half circle on its side of 40 meters: the radius is 20 meters, and the half circle has 1,256 ÷ 2 = 628 square meters. If the triangle has 900 square meters, together they have **1,528** square meters.|A triangle with a half circle on its side of 80 feet: the radius is 40 feet, and the half circle has 5,024 ÷ 2 = 2,512 square feet. If the triangle has 1,600 square feet, together they have **4,112** square feet.}
#example Example 5: With a price
{A floor has 250 square meters, and one square meter costs $32. 250 × $32 = **$8,000**. First the whole area, and then the price.|A floor has 950 square feet, and one square foot costs $6. 950 × $6 = **$5,700**. First the whole area, and then the price.}
#example Example 6: A wall to paint
{The front of a house is 20 meters wide and 13 meters high to the top. The side walls are 7 meters high, and on them stands a triangle. The door is 3 by 2 meters and is not painted. How many square meters are painted?
1. The rectangle: 20 × 7 = 140 square meters.
2. The triangle is 13 − 7 = 6 meters high: 20 × 6 ÷ 2 = 60 square meters.
3. The door: 3 × 2 = 6 square meters.
4. 140 + 60 − 6 = **194** square meters.|The front of a house is 60 feet wide and 36 feet high to the top. The side walls are 22 feet high, and on them stands a triangle. The door is 9 by 5 feet and is not painted. How many square feet are painted?
1. The rectangle: 60 × 22 = 1,320 square feet.
2. The triangle is 36 − 22 = 14 feet high: 60 × 14 ÷ 2 = 420 square feet.
3. The door: 9 × 5 = 45 square feet.
4. 1,320 + 420 − 45 = **1,695** square feet.}
#watch Watch out
The height of the triangle is not the height of the whole house. Subtract the rectangle first.
#check Check yourself
Draw a large rectangle around the figure. Your area must be smaller than that.
#sum Remember
- Add the parts, and subtract what is cut out.
- Triangle: half of base × height.
- Find missing lengths by adding or subtracting.
- Price: the area first.`,
  sp: `
# All faces together
The **surface area** is the area of all faces of a solid.
- Prism: 2 × base + perimeter of the base × height
- Pyramid: 1 × base + all triangles
#example Example 1: A prism
{The base has 900 square centimeters and a perimeter of 200 centimeters. The height is 100 centimeters. 2 × 900 = 1,800, and 200 × 100 = 20,000. Together: **21,800** square centimeters.|The base has 700 square inches and a perimeter of 110 inches. The height is 100 inches. 2 × 700 = 1,400, and 110 × 100 = 11,000. Together: **12,400** square inches.}
#example Example 2: Why the perimeter?
Unfold the side faces. They make one long rectangle: as long as the perimeter of the base, and as high as the prism.
#example Example 3: A pyramid
{The base is a square with sides of 60 meters. Each triangle is 50 meters high: 60 × 50 ÷ 2 = 1,500. 3,600 + 4 × 1,500 = **9,600** square meters.|The base is a square with sides of 80 feet. Each triangle is 50 feet high: 80 × 50 ÷ 2 = 2,000. 6,400 + 4 × 2,000 = **14,400** square feet.}
#example Example 4: Back to the height
{The surface area is 5,000 square centimeters, the base has 1,000 square centimeters and a perimeter of 150 centimeters. Without the two bases, 3,000 are left. 3,000 ÷ 150 = **20** centimeters.|The surface area is 6,000 square inches, the base has 1,500 square inches and a perimeter of 200 inches. Without the two bases, 3,000 are left. 3,000 ÷ 200 = **15** inches.}
#example Example 5: A hole
A hole straight through a block takes away two pieces outside: one in front and one behind. But it adds the walls inside. So the surface area mostly gets larger.
#example Example 6: Cubes in a row
{7 wooden cubes with edges of 10 centimeters are glued together in a row. Then the whole row is painted. How many square centimeters are painted?
1. One face has 10 × 10 = 100 square centimeters.
2. Each cube shows 4 faces: in front, behind, above and below. 7 × 4 = 28 faces.
3. At the two ends, there are 2 more faces: 30 in all.
4. 30 × 100 = **3,000** square centimeters.|9 wooden cubes with edges of 10 inches are glued together in a row. Then the whole row is painted. How many square inches are painted?
1. One face has 10 × 10 = 100 square inches.
2. Each cube shows 4 faces: in front, behind, above and below. 9 × 4 = 36 faces.
3. At the two ends, there are 2 more faces: 38 in all.
4. 38 × 100 = **3,800** square inches.}
#watch Watch out
Where two cubes are glued, two faces are hidden. Do not count all 6 faces of each cube.
#check Check yourself
Count the faces first, and then work out the areas.
#sum Remember
- Prism: two bases, and perimeter × height.
- Pyramid: one base and its triangles.
- Glued faces do not count.
- The answer has square units.`,
  vp: `
# Base times height
The **volume** of a prism is the area of its base times its height. The base is one of the two equal faces. If the prism lies on its side, its height is its length.
#example Example 1: A prism
{The base has 200 square centimeters, and the height is 45 centimeters. 200 × 45 = **9,000** cubic centimeters.|The base has 300 square inches, and the height is 45 inches. 300 × 45 = **13,500** cubic inches.}
#example Example 2: A triangle as base
{The triangle has a base of 60 and a height of 50 centimeters: 60 × 50 ÷ 2 = 1,500 square centimeters. The prism is 90 centimeters long: **135,000** cubic centimeters.|The triangle has a base of 40 and a height of 50 inches: 40 × 50 ÷ 2 = 1,000 square inches. The prism is 90 inches long: **90,000** cubic inches.}
#example Example 3: A cube
{Edges of 30 meters: 30 × 30 × 30 = **27,000** cubic meters. Back: which number, three times as a factor, gives 27,000? It is 30.|Edges of 40 feet: 40 × 40 × 40 = **64,000** cubic feet. Back: which number, three times as a factor, gives 64,000? It is 40.}
#example Example 4: Back to the height
{The volume is 8,000 cubic meters, and the base has 160 square meters. 8,000 ÷ 160 = **50** meters.|The volume is 9,000 cubic feet, and the base has 150 square feet. 9,000 ÷ 150 = **60** feet.}
#example Example 5: Two parts
{A barn is 50 meters long. Its front is a rectangle with 200 square meters and a triangle with 60 square meters. 260 × 50 = **13,000** cubic meters.|A barn is 60 feet long. Its front is a rectangle with 700 square feet and a triangle with 200 square feet. 900 × 60 = **54,000** cubic feet.}
#example Example 6: From the surface of a cube
{The surface area of a cube is 5,400 square centimeters. A prism has the same volume, and its base has 450 square centimeters. How many centimeters high is the prism?
1. The cube has 6 equal faces: 5,400 ÷ 6 = 900 square centimeters.
2. 30 × 30 = 900, so an edge is 30 centimeters long.
3. The volume: 30 × 30 × 30 = 27,000 cubic centimeters.
4. The height of the prism: 27,000 ÷ 450 = **60** centimeters.|The surface area of a cube is 5,400 square inches. A prism has the same volume, and its base has 540 square inches. How many inches high is the prism?
1. The cube has 6 equal faces: 5,400 ÷ 6 = 900 square inches.
2. 30 × 30 = 900, so an edge is 30 inches long.
3. The volume: 30 × 30 × 30 = 27,000 cubic inches.
4. The height of the prism: 27,000 ÷ 540 = **50** inches.}
#watch Watch out
For a triangle as base, do not forget to take half.
#check Check yourself
The answer has cubic units. If you multiply only two lengths, it is an area.
#sum Remember
- Volume of a prism = base × height.
- Height = volume ÷ base. Base = volume ÷ height.
- Cube: edge × edge × edge.`,
  va: `
# Any base
Every prism has the volume **base × height**, even if the base has a strange shape. So find the area of the base first.
#example Example 1: A trapezoid
{The parallel sides are 50 and 70 centimeters, and they are 20 centimeters apart. (50 + 70) × 20 ÷ 2 = 1,200 square centimeters. The prism is 100 centimeters long: **120,000** cubic centimeters.|The parallel sides are 40 and 60 inches, and they are 20 inches apart. (40 + 60) × 20 ÷ 2 = 1,000 square inches. The prism is 90 inches long: **90,000** cubic inches.}
#example Example 2: A regular polygon
{6 equal triangles with 50 square centimeters each make a base of 300 square centimeters. Height 90 centimeters: 300 × 90 = **27,000** cubic centimeters.|6 equal triangles with 70 square inches each make a base of 420 square inches. Height 50 inches: 420 × 50 = **21,000** cubic inches.}
#example Example 3: With a hole
{A base of 50 by 40 centimeters has a hole of 30 by 20 centimeters. 2,000 − 600 = 1,400 square centimeters. Height 60 centimeters: **84,000** cubic centimeters.|A base of 50 by 30 inches has a hole of 40 by 20 inches. 1,500 − 800 = 700 square inches. Height 60 inches: **42,000** cubic inches.}
#example Example 4: Too many numbers
A picture may show lengths that you do not need, such as the slanted sides of a triangle. For the area, take the base and the height that stands on it at a right angle.
#example Example 5: Back to the base
{A triangular prism has 20,000 cubic centimeters and is 50 centimeters long. Its triangle has 20,000 ÷ 50 = 400 square centimeters. The height is 20 centimeters, so the base is 400 × 2 ÷ 20 = **40** centimeters.|A triangular prism has 27,000 cubic inches and is 60 inches long. Its triangle has 27,000 ÷ 60 = 450 square inches. The height is 20 inches, so the base is 450 × 2 ÷ 20 = **45** inches.}
#example Example 6: Concrete stairs
{Stairs of concrete have 6 equal steps. Each step is 15 centimeters high and 30 centimeters deep, and the stairs are 200 centimeters wide. How many cubic centimeters of concrete are in them?
1. Look at the stairs from the side. The first step is 1 block high, the next one 2 blocks, and so on, up to 6.
2. 1 + 2 + 3 + 4 + 5 + 6 = 21 blocks.
3. From the side, one block has 15 × 30 = 450 square centimeters. Together: 21 × 450 = 9,450 square centimeters.
4. Times the width: 9,450 × 200 = **1,890,000** cubic centimeters.|Stairs of concrete have 6 equal steps. Each step is 6 inches high and 10 inches deep, and the stairs are 90 inches wide. How many cubic inches of concrete are in them?
1. Look at the stairs from the side. The first step is 1 block high, the next one 2 blocks, and so on, up to 6.
2. 1 + 2 + 3 + 4 + 5 + 6 = 21 blocks.
3. From the side, one block has 6 × 10 = 60 square inches. Together: 21 × 60 = 1,260 square inches.
4. Times the width: 1,260 × 90 = **113,400** cubic inches.}
#watch Watch out
The stairs are solid: there is concrete also under the upper steps.
#check Check yourself
The base must be the face that is the same from one end to the other end.
#sum Remember
- Find the area of the base, and multiply by the height.
- Trapezoid: the sum of the parallel sides × height ÷ 2.
- Polygon: count the equal triangles.
- Hole: subtract it from the base.`,
  vb: `
# Boxes in stories
Volume of a box: length × width × height. In a story, ask first **which height** counts.
#example Example 1: Not full
{A tank is 200 by 100 centimeters at the bottom and 90 centimeters high. The water ends 20 centimeters below the top: it is 70 centimeters high. 200 × 100 × 70 = **1,400,000** cubic centimeters.|A tank is 100 by 60 inches at the bottom and 70 inches high. The water ends 20 inches below the top: it is 50 inches high. 100 × 60 × 50 = **300,000** cubic inches.}
#example Example 2: Something sinks
{A stone sinks in a tank of 200 by 100 centimeters, and the water rises by 19 centimeters. The new layer is as large as the stone: 200 × 100 × 19 = **380,000** cubic centimeters.|A stone sinks in a tank of 100 by 60 inches, and the water rises by 12 inches. The new layer is as large as the stone: 100 × 60 × 12 = **72,000** cubic inches.}
#example Example 3: Pour it over
{36,000 cubic centimeters of water are poured into a box with a bottom of 60 by 50 centimeters. 36,000 ÷ 3,000 = **12** centimeters high.|54,000 cubic inches of water are poured into a box with a bottom of 60 by 50 inches. 54,000 ÷ 3,000 = **18** inches high.}
#example Example 4: A flow
{One liter is 1,000 cubic centimeters. A tank of 400,000 cubic centimeters holds 400 liters. With 20 liters per minute, it is full after **20** minutes.|One gallon is 231 cubic inches. A tank of 92,400 cubic inches holds 400 gallons. With 20 gallons per minute, it is full after **20** minutes.}
#example Example 5: Whole cubes
{How many cubes with edges of 7 centimeters fit into a box of 30 by 22 by 15 centimeters? 4 along the length, 3 along the width, 2 high: 4 × 3 × 2 = **24**. The rest at the edges stays empty.|How many cubes with edges of 7 inches fit into a box of 37 by 22 by 15 inches? 5 along the length, 3 along the width, 2 high: 5 × 3 × 2 = **30**. The rest at the edges stays empty.}
#example Example 6: Several equal stones
{An aquarium is 100 centimeters long and 45 centimeters wide. The water is 30 centimeters deep. 10 equal stones sink to the bottom, and now the water is 34 centimeters deep. What is the volume of one stone?
1. The water rises by 34 − 30 = 4 centimeters.
2. All the stones: 100 × 45 × 4 = 18,000 cubic centimeters.
3. One stone: 18,000 ÷ 10 = **1,800** cubic centimeters.|An aquarium is 70 inches long and 20 inches wide. The water is 30 inches deep. 10 equal stones sink to the bottom, and now the water is 31.5 inches deep. What is the volume of one stone?
1. The water rises by 31.5 − 30 = 1.5 inches.
2. All the stones: 70 × 20 × 1.5 = 2,100 cubic inches.
3. One stone: 2,100 ÷ 10 = **210** cubic inches.}
#watch Watch out
For whole cubes, do not divide the volumes. A cube cannot be cut to fill the rest.
#check Check yourself
Put your height back into length × width × height. You must get the volume again.
#sum Remember
- The layer that rises has the volume of the thing that sinks.
- Water that is poured over keeps its volume.
- Flow: the amount ÷ the amount per minute.
- Whole cubes: look at each edge on its own.`,
}, {
  ia: { "Example 2: Two lines": rays([0, 50, 180, 230], [[0, 1, "1"], [1, 2, "2"], [2, 3, "3"], [3, 0, "4"]]) },
  ma: { "Example 2: Three on a line": rays([0, 50, 110, 180], [[0, 1, "50°"], [1, 2, "60°"], [2, 3, "70°"]]) },
  ea: { "Example 2: On a straight line": rays([0, 130, 180], [[0, 1, "(3x + 40)°"], [1, 2, "(x + 20)°"]]) },
  ci: { "Example 5: A half circle": circ("half", [50], ["d"], "d") },
  ar: { "Example 1: From the radius": circ("full", [100], ["r"], "r") },
  sh: { "Example 3: Which line is it?": circ("quarter", [60], ["r"]) },
  cs: { "Example 1: Parallel to the base": slice("pyr4", "flat"), "Example 2: Straight down through the tip": slice("cone", "up") },
});
