// Grade 8 Topic 7: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). The
// triangles here are thinner or larger than those of the questions, so that no answer stands here.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";

type XY = [number, number];
const ang = (p: XY[], seg: [number, number, string?][], rt: [number, number, number][], n?: string[]): CountPic => ({ kind: "angs", p, seg, rt, ...(n ? { n } : {}) } as CountPic);
/** the squares on the sides of a right triangle, with their areas */
const squares = (a: number, b: number, t: [string, string, string]): CountPic => ({
  kind: "afig", tall: true, polys: [[[[0, 0], [a, 0], [0, b]], 2], [[[0, 0], [a, 0], [a, -a], [0, -a]], 0], [[[0, 0], [0, b], [-b, b], [-b, 0]], 0], [[[a, 0], [a + b, a], [b, a + b], [0, b]], 1]],
  rt: [[[0, 0], [a, 0], [0, b]]], txt: [[a / 2, -a / 2, t[0]], [-b / 2, b / 2, t[1]], [(a + b) / 2, (a + b) / 2, t[2]]],
} as CountPic);

export const INTRO7 = intros({
  hy: `
# Squares on the sides
In a right triangle, the two sides at the right angle are the **legs**. The side opposite the right angle is the **hypotenuse**. It is always the longest side.
Draw a square on each side. The two smaller squares together are exactly as large as the largest one. That is the **Pythagorean theorem**: a² + b² = c².
#example Example 1: Areas of the squares
In the picture, the two smaller squares have the areas 110 and 150. The square on the hypotenuse has 110 + 150 = 260.
#example Example 2: Find the hypotenuse
The legs are 9 and 40.
1. Square both: 9² = 81 and 40² = 1,600.
2. Add: 81 + 1,600 = 1,681.
3. Take the square root: √1,681 = 41.
The hypotenuse is 41.
#example Example 3: Why is it true?
Put four equal right triangles with the legs a and b into the corners of a large square with the side a + b. A tilted square is left in the middle, and its side is c. Now push the four triangles together in another way: two smaller squares are left, a² and b². The four triangles did not change, so c² = a² + b².
#example Example 4: The exact length
The legs are 20 and 30. 400 + 900 = 1,300. This is not a square number. So the exact length is √1,300. To the nearest tenth, it is 36.1.
#example Example 5: Two triangles in a row
The hypotenuse of the first triangle can be a leg of the second one. Legs 9 and 40 give 41. Then 41 and 840 are the legs of the next triangle: 1,681 + 705,600 = 707,281, and the root of this is 841.
#example Example 6: Find the mistake
"9 + 40 = 49, so c² = 49²." This adds first, and then squares. But the theorem says: square each leg first, then add.
#example Example 7: Use the area
A right triangle has an area of 2,730 square units. One leg is 60. How long is the hypotenuse?
1. The area is leg × leg ÷ 2. So both legs multiplied make 2 × 2,730 = 5,460.
2. The other leg is 5,460 ÷ 60 = 91.
3. 60² + 91² = 3,600 + 8,281 = 11,881.
4. √11,881 = 109.
The hypotenuse is **109**.
#watch Watch out
Do not add the legs. The straight way is always shorter than the way around the corner.
#check Check yourself
The hypotenuse must be longer than each leg, and shorter than both legs together.
#sum Remember
- a² + b² = c², and c is the hypotenuse.
- Square, add, take the square root.
- No square number? Then the root is the exact length.`,
  le: `
# Subtract to find a leg
The theorem a² + b² = c² also finds a missing leg. Turn it around: b² = c² − a². Take the square of the leg you know away from the square of the hypotenuse.
#example Example 1: Find the leg
In the picture, the hypotenuse is 61, and one leg is 11.
1. 61² = 3,721 and 11² = 121.
2. Subtract: 3,721 − 121 = 3,600.
3. √3,600 = 60.
The missing leg is 60.
#example Example 2: With areas
The square on the hypotenuse has an area of 260, and one smaller square has 110. The other one has 260 − 110 = 150.
#example Example 3: The exact length
The hypotenuse is 30, and one leg is 20. 900 − 400 = 500. So the other leg is exactly √500. To the nearest tenth, it is 22.4.
#example Example 4: The right equation
The hypotenuse is 85, and the legs are 13 and x. Then x² + 13² = 85², or x² = 85² − 13². The longest side always stands alone.
#example Example 5: The height of a triangle with two equal sides
The equal sides are 61, and the base is 22. The height cuts the base in half: 11. Now you have a right triangle with the hypotenuse 61 and the leg 11. So the height is 60.
#example Example 6: A hypotenuse with a root
The hypotenuse is √1,300, and one leg is 20. The square of √1,300 is 1,300. 1,300 − 400 = 900, and √900 = 30.
#example Example 7: The area of a triangle with two equal sides
The equal sides are 109, and the base is 120. What is the area?
1. The height cuts the base into two parts of 60.
2. 109² − 60² = 11,881 − 3,600 = 8,281, and √8,281 = 91. That is the height.
3. The area is base × height ÷ 2: 120 × 91 ÷ 2 = 5,460.
The area is **5,460** square units.
#watch Watch out
Add for the hypotenuse, subtract for a leg. If your leg is longer than the hypotenuse, you have added.
#check Check yourself
Put your leg into a² + b² = c². Does it fit?
#sum Remember
- Leg² = hypotenuse² − other leg².
- Two equal sides: the height halves the base.
- The square of √n is n.`,
  ei: `
# Which side is missing?
Before you calculate, ask: is the missing side a leg or the hypotenuse? Look for the right angle. The side opposite it is the hypotenuse.
#example Example 1: A triangle with letters
In triangle ABC, the angle at B is 90°. AB = 9 and BC = 40. AC does not touch B, so it is the hypotenuse. 81 + 1,600 = 1,681, so AC = 41.
#example Example 2: The same triangle, another question
AC = 41 and AB = 9 are known. BC touches the right angle, so it is a leg. 1,681 − 81 = 1,600, so BC = 40.
#example Example 3: Two possible lengths
A right triangle has sides of 20 and 30. The third side can be the hypotenuse: √1,300. But 30 can also be the hypotenuse. Then the third side is √500.
#example Example 4: A height in a triangle
In the picture, AD is a height. It makes two right triangles. AB = 68 and AD = 60, so BD = 32. AC = 109 and AD = 60, so DC = 91. BC is 32 + 91 = 123.
#example Example 5: From one side to the other
AB and BD are known, and you look for AC. First find AD in the left triangle. Then use AD and DC in the right one.
#example Example 6: A ratio
The legs are 9x and 40x. 81x² + 1,600x² = 1,681x². So the hypotenuse is 41x. If it is 164, x is 4, and the legs are 36 and 160.
#example Example 7: Start with the area
AD is a height of triangle ABC, and D lies on BC. AD = 60, AB = 61, and the area is 3,060. How long is AC?
1. The area is BC × AD ÷ 2. So BC = 2 × 3,060 ÷ 60 = 102.
2. In the left triangle: 61² − 60² = 3,721 − 3,600 = 121, so BD = 11.
3. DC = 102 − 11 = 91.
4. In the right triangle: 60² + 91² = 3,600 + 8,281 = 11,881, and √11,881 = 109.
AC is **109**.
#watch Watch out
The hypotenuse is not always drawn as the slanted side, or as the lowest one. Only the right angle tells you.
#check Check yourself
The hypotenuse must be the longest of the three sides.
#sum Remember
- Opposite the right angle: hypotenuse, add the squares.
- At the right angle: leg, subtract the squares.
- Two triangles: first find the side they share.`,
  co: `
# The theorem backward
Every right triangle has a² + b² = c². It also works the other way, and this is called the **converse**: if a² + b² = c², the triangle has a right angle. It lies opposite the longest side.
#example Example 1: Yes
The sides are 9, 40 and 41. The longest one is 41. 9² + 40² = 81 + 1,600 = 1,681, and 41² = 1,681. It is a right triangle.
#example Example 2: No
The sides are 10, 40 and 41. 100 + 1,600 = 1,700, but 41² = 1,681. It has no right angle.
#example Example 3: Where is the right angle?
In triangle ABC, AB = 41, BC = 9 and AC = 40. The longest side is AB. Opposite it is C. So the right angle is at C.
#example Example 4: Sides with roots
The sides are √20, √30 and √50. Their squares are 20, 30 and 50. 20 + 30 = 50, so it is a right triangle.
#example Example 5: Is the corner square?
{You build a shelf. From one corner, the sides are 90 and 400 centimeters long. For a right angle, the diagonal must be 410 centimeters. If it is shorter, the angle is less than 90°. If it is longer, the angle is greater than 90°.|You build a shelf. From one corner, the sides are 18 and 80 inches long. For a right angle, the diagonal must be 82 inches. If it is shorter, the angle is less than 90°. If it is longer, the angle is greater than 90°.}
#example Example 6: Two triangles
First find the side that both triangles share. Then test the second triangle with the squares of its three sides.
#example Example 7: Find the area from three sides
{The sides of a triangle are 11, 60 and 61 centimeters. How large is its area?
1. Is there a right angle? 11² + 60² = 121 + 3,600 = 3,721, and 61² = 3,721. Yes!
2. So 11 and 60 are the legs. One is the base, and the other one is the height.
3. 11 × 60 ÷ 2 = 330.
The area is **330** square centimeters.|The sides of a triangle are 16, 63 and 65 inches. How large is its area?
1. Is there a right angle? 16² + 63² = 256 + 3,969 = 4,225, and 65² = 4,225. Yes!
2. So 16 and 63 are the legs. One is the base, and the other one is the height.
3. 16 × 63 ÷ 2 = 504.
The area is **504** square inches.}
#watch Watch out
Do not compare the sides themselves. 9 + 40 is greater than 41 in every case. Compare the squares.
#check Check yourself
Did you take the longest side alone? Its square must be equal to the sum of the other two.
#sum Remember
- a² + b² = c²: right triangle.
- The right angle is opposite the longest side.
- No equality: no right angle.`,
  wo: `
# Draw the right triangle
Many stories hide a right triangle: a wall and the ground, north and east, the sides of a rectangle. Make a small drawing, mark the right angle, and write the numbers at the sides.
#example Example 1: A diagonal
{A sports field is 91 meters long and 60 meters wide. 91² + 60² = 8,281 + 3,600 = 11,881. The diagonal is √11,881 = 109 meters long.|A sports field is 99 yards long and 20 yards wide. 99² + 20² = 9,801 + 400 = 10,201. The diagonal is √10,201 = 101 yards long.}
#example Example 2: A ladder
{A ladder of 6.1 meters stands 1.1 meters from a wall. The ladder is the hypotenuse. 6.1² − 1.1² = 37.21 − 1.21 = 36, so it reaches 6 meters high.|A ladder of 41 feet stands 9 feet from a wall. The ladder is the hypotenuse. 41² − 9² = 1,681 − 81 = 1,600, so it reaches 40 feet high.}
#example Example 3: A shortcut
{Along two sides of a park, it is 91 + 60 = 151 meters. Straight across, it is 109 meters. You save 151 − 109 = 42 meters.|Along two sides of a park, it is 99 + 20 = 119 yards. Straight across, it is 101 yards. You save 119 − 101 = 18 yards.}
#example Example 4: Two poles
{Two poles are 5 and 16 meters high, and they stand 60 meters apart. One leg is 16 − 5 = 11, and the other one is 60. The rope from top to top is 61 meters long.|Two poles are 12 and 21 feet high, and they stand 40 feet apart. One leg is 21 − 12 = 9, and the other one is 40. The rope from top to top is 41 feet long.}
#example Example 5: Through a box
In a box, use the theorem twice. First find the diagonal of the bottom. Then this diagonal and the height are the legs of the next triangle.
#example Example 6: Nearest tenth
{A square has sides of 200 centimeters. 40,000 + 40,000 = 80,000. The diagonal is √80,000, about 282.8 centimeters.|A square has sides of 200 inches. 40,000 + 40,000 = 80,000. The diagonal is √80,000, about 282.8 inches.}
#example Example 7: How high is the box?
{The bottom of a box is 33 by 56 centimeters. A stick of 97 centimeters just fits in, from a bottom corner to the opposite top corner. How high is the box?
1. Diagonal of the bottom: 33² + 56² = 1,089 + 3,136 = 4,225, and √4,225 = 65.
2. Now the stick is the hypotenuse, and 65 is a leg.
3. 97² − 65² = 9,409 − 4,225 = 5,184, and √5,184 = 72.
The box is **72 centimeters** high.|The bottom of a box is 24 by 32 inches. A stick of 85 inches just fits in, from a bottom corner to the opposite top corner. How high is the box?
1. Diagonal of the bottom: 24² + 32² = 576 + 1,024 = 1,600, and √1,600 = 40.
2. Now the stick is the hypotenuse, and 40 is a leg.
3. 85² − 40² = 7,225 − 1,600 = 5,625, and √5,625 = 75.
The box is **75 inches** high.}
#watch Watch out
Ladder, rope, and diagonal are the hypotenuse. Do not use them as a leg.
#check Check yourself
Does your answer fit the story? The straight way is always the shortest.
#sum Remember
- Draw, mark the right angle, write the numbers.
- Hypotenuse: add. Leg: subtract.
- In a box: two triangles.`,
  di: `
# A triangle on the grid
Two points on the coordinate plane are the ends of a hypotenuse. The legs run along the grid lines. One leg is the difference of the x-coordinates, and the other one is the difference of the y-coordinates.
#example Example 1: Find the legs
From (−20, 15) to (20, 24): across, it is 20 − (−20) = 40. Up, it is 24 − 15 = 9.
#example Example 2: Find the distance
40² + 9² = 1,600 + 81 = 1,681. √1,681 = 41. So the points are 41 units apart.
#example Example 3: One space is more than 1
In the picture, one space is 10 units. Count the spaces, and use the numbers on the axes: A is at (10, 10), and B is at (30, 30). Both legs are 20 units.
#example Example 4: Exact, or to the nearest tenth
Those legs give 400 + 400 = 800. The exact distance is √800. That is about 28.3.
#example Example 5: A map
{One unit on a map is 7 kilometers. Two towns are 41 units apart. That is 41 × 7 = 287 kilometers.|One unit on a map is 7 miles. Two towns are 41 units apart. That is 41 × 7 = 287 miles.}
#example Example 6: A missing coordinate
(5, 2) and (x, 62) are 61 units apart. One leg is 60. 61² − 60² = 3,721 − 3,600 = 121, so the other leg is 11. x is 5 + 11 = 16 or 5 − 11 = −6.
#example Example 7: A way with a turn
{On a map grid, one unit is 3 kilometers. A ship sails straight from A(−20, 15) to B(20, 24), and then straight to C(31, 84). How far does it sail?
1. From A to B: the legs are 40 and 9. 1,600 + 81 = 1,681, so it is 41 units.
2. From B to C: the legs are 11 and 60. 121 + 3,600 = 3,721, so it is 61 units.
3. Together, it is 41 + 61 = 102 units.
4. 102 × 3 = 306.
It sails **306 kilometers**.|On a map grid, one unit is 2 miles. A ship sails straight from A(−20, 15) to B(20, 24), and then straight to C(31, 84). How far does it sail?
1. From A to B: the legs are 40 and 9. 1,600 + 81 = 1,681, so it is 41 units.
2. From B to C: the legs are 11 and 60. 121 + 3,600 = 3,721, so it is 61 units.
3. Together, it is 41 + 61 = 102 units.
4. 102 × 2 = 204.
It sails **204 miles**.}
#watch Watch out
Compare x with x, and y with y. From −20 to 20, it is 40 units, not 0.
#check Check yourself
The distance is longer than each leg, and shorter than both legs together.
#sum Remember
- Subtract the coordinates to find the legs.
- Square, add, take the square root.
- Look at the scale of the axes, or of the map.`,
  pe: `
# All sides, then add
The **perimeter** is the sum of all sides. So you must know every side. If one is missing, look for a right triangle that has it.
#example Example 1: A right triangle
The legs are 9 and 40. The hypotenuse is 41. The perimeter is 9 + 40 + 41 = 90.
#example Example 2: A leg is missing
The hypotenuse is 61, and one leg is 11. The other leg is 60. The perimeter is 11 + 60 + 61 = 132.
#example Example 3: Two equal sides
In the picture, the base is 120, and the height is 91. Half of the base is 60. So each slanted side is √(60² + 91²) = √11,881 = 109. The perimeter is 120 + 109 + 109 = 338. The height is not a side.
#example Example 4: A rectangle with its diagonal
{A rectangle is 60 meters long, and its diagonal is 61 meters. The width is 11 meters. The perimeter is 2 × (60 + 11) = 142 meters.|A rectangle is 40 yards long, and its diagonal is 41 yards. The width is 9 yards. The perimeter is 2 × (40 + 9) = 98 yards.}
#example Example 5: Corners with coordinates
A(−30, 0), B(10, 0), C(21, 60), D(−19, 60): AB and DC are 40 units. The slanted sides have the legs 11 and 60, so they are 61 units. 2 × (40 + 61) = 202 units.
#example Example 6: A price for each part
{A fence around a right triangle with the legs 9 and 40 meters is 90 meters long. At $7 for each meter, it costs 90 × 7 = 630 dollars.|A fence around a right triangle with the legs 9 and 40 feet is 90 feet long. At $7 for each foot, it costs 90 × 7 = 630 dollars.}
#example Example 7: A rhombus, backward
{A rhombus has a perimeter of 244 centimeters. One diagonal is 22 centimeters long. How long is the other one?
1. All four sides are equal: 244 ÷ 4 = 61.
2. The diagonals cut each other in half at right angles. Half of 22 is 11.
3. 61² − 11² = 3,721 − 121 = 3,600, and √3,600 = 60. That is half of the other diagonal.
4. 2 × 60 = 120.
It is **120 centimeters** long.|A rhombus has a perimeter of 260 inches. One diagonal is 32 inches long. How long is the other one?
1. All four sides are equal: 260 ÷ 4 = 65.
2. The diagonals cut each other in half at right angles. Half of 32 is 16.
3. 65² − 16² = 4,225 − 256 = 3,969, and √3,969 = 63. That is half of the other diagonal.
4. 2 × 63 = 126.
It is **126 inches** long.}
#watch Watch out
Heights and diagonals inside the figure do not count. Walk around the edge with your finger.
#check Check yourself
Count the sides of the figure. Did you add just as many numbers?
#sum Remember
- Find all sides first, then add.
- Slanted side: look for its right triangle.
- Perimeter is a length, not an area.`,
}, {
  hy: { "Example 1: Areas of the squares": squares(Math.sqrt(110), Math.sqrt(150), ["110", "150", "260"]) },
  le: { "Example 1: Find the leg": ang([[0, 0], [60, 0], [0, 11]], [[0, 1, "?"], [0, 2, "11"], [1, 2, "61"]], [[0, 1, 2]]) },
  ei: { "Example 4: A height in a triangle": ang([[0, 60], [-32, 0], [91, 0], [0, 0]], [[0, 1, "68"], [0, 2, "109"], [1, 2], [3, 0, "60"]], [[3, 0, 2]], ["A", "B", "C", "D"]) },
  co: { "Example 1: Yes": ang([[0, 0], [40, 0], [0, 9]], [[0, 1, "40"], [0, 2, "9"], [1, 2, "41"]], [[0, 1, 2]]) },
  di: { "Example 3: One space is more than 1": { kind: "quad4", x: 5, y: 4, pts: [], figs: [{ p: [[1, 1], [3, 3]], n: ["A", "B"] }], sc: 10 } as CountPic },
  pe: { "Example 3: Two equal sides": ang([[0, 91], [-60, 0], [60, 0], [0, 0]], [[0, 1, "?"], [0, 2, "?"], [1, 2, "120"], [0, 3, "91"]], [[3, 0, 2]]) },
});
