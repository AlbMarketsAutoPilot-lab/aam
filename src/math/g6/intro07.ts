// Grade 6 Topic 7: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions. The pictures have lengths without a
// unit, because both versions show them.
import type { AFig, Dim } from "../../render/art-area";
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";

type XY = [number, number];
const L = (a: XY, b: XY, t: string, at: Dim["at"], dash = false): Dim => ({ a, b, t, at, ...(dash ? { dash: true as const } : {}) });
const fig = (polys: AFig["polys"], dims: Dim[], more: Partial<AFig> = {}): CountPic => ({ kind: "afig", polys, dims, ...more });
export const INTRO7 = intros({
  ua: `
# Cut, move, and it is a rectangle
A parallelogram looks slanted, but it hides a rectangle. Cut off the triangle on one side and move it to the other side. Now you have a rectangle with the same base and the same height.
Area of a parallelogram = base × height
#example Example 1: Base and height
In the picture, the base is 10 and the height is 6. The area is 10 × 6 = **60** square units. The height is the dashed line. It makes a right angle with the base.
#example Example 2: The slanted side is not the height
The slanted side of this parallelogram is a little longer than 6. You do not need it. If you multiply the base and the slanted side, you get too much.
#example Example 3: Push it to the side
Four sticks make a rectangle, 10 by 8. Push the top stick to the side. The sticks keep their lengths, so the perimeter stays the same. But the frame gets lower, so the area gets smaller.
#example Example 4: Slide the top side
If the top side slides to the right, and the height stays the same, the area stays the same, too. Only the slanted sides get longer.
#example Example 5: Two changes
The area is 100. The base gets 3 times as long, and the height is only half of the old one. 100 × 3 = 300, and 300 ÷ 2 = **150**.
#example Example 6: How much is lost?
A frame of 4 sticks is a rectangle, 50 long and 30 high. It leans until it is only 20 high. By how much does the area get smaller?
1. Before: 50 × 30 = 1,500.
2. After: 50 × 20 = 1,000. The base is still 50.
3. The difference is 1,500 − 1,000 = **500** square units.
#watch Watch out
The height is the shortest way from the base to the opposite side. It can stand inside or outside.
#check Check yourself
Look for the right angle. Only two lengths with a right angle between them may be multiplied.
#sum Remember
- Area = base × height.
- Every side can be the base, but each one has its own height.
- The same base and the same height give the same area.`,
  ap: `
# Base times height
To find the area of a parallelogram, multiply a side by the height that belongs to it. If the area is known, divide to find the missing length.
#example Example 1: Decimals
{A parallelogram has a base of 12.5 meters and a height of 8 meters. 12.5 × 8 = **100** square meters|A parallelogram has a base of 7.5 feet and a height of 4 feet. 7.5 × 4 = **30** square feet}.
#example Example 2: Mixed numbers
{The base is 2 1/2 centimeters, and the height is 1 1/3 centimeters. 5/2 × 4/3 = 20/6, and that is **3 1/3** square centimeters|The base is 3 1/2 inches, and the height is 2 2/3 inches. 7/2 × 8/3 = 56/6, and that is **9 1/3** square inches}.
#example Example 3: Two bases, one area
In the picture, one side is 10 and its height is 6. So the area is 10 × 6 = 60. The other side is 8. Its height must give the same area: 60 ÷ 8 = **7.5**.
#example Example 4: A rhombus
All four sides of a rhombus are equal. {The perimeter is 100 meters, so one side is 100 ÷ 4 = 25 meters. The area is 500 square meters, so the height is 500 ÷ 25 = **20** meters|The perimeter is 200 feet, so one side is 200 ÷ 4 = 50 feet. The area is 2,000 square feet, so the height is 2,000 ÷ 50 = **40** feet}.
#example Example 5: The same area in another shape
{A rhombus has a perimeter of 80 meters and a height of 15 meters. A rectangle has the same area, and it is 25 meters long. How wide is it?
1. One side of the rhombus: 80 ÷ 4 = 20 meters.
2. The area: 20 × 15 = 300 square meters.
3. The width: 300 ÷ 25 = **12** meters.|A rhombus has a perimeter of 120 feet and a height of 20 feet. A rectangle has the same area, and it is 40 feet long. How wide is it?
1. One side of the rhombus: 120 ÷ 4 = 30 feet.
2. The area: 30 × 20 = 600 square feet.
3. The width: 600 ÷ 40 = **15** feet.}
#watch Watch out
A picture often shows three lengths, but you need only two. Take a side and the height with a right angle to it.
#check Check yourself
The height is never longer than the slanted side beside it. If yours is, look again.
#sum Remember
- Area = base × height.
- Missing height = area ÷ base.
- Side of a rhombus = perimeter ÷ 4.`,
  ut: `
# Half of a parallelogram
Cut a parallelogram along its diagonal. You get two equal triangles. So a triangle is half of a parallelogram with the same base and the same height.
Area of a triangle = base × height ÷ 2
#example Example 1: Base and height
In the picture, the base is 12 and the height is 5. 12 × 5 = 60, and half of it is **30** square units.
#example Example 2: The height stands outside
Sometimes the top of a triangle is not above its base. Then the height stands beside the triangle. The rule is the same. With the base 10 and the height 30, the area is 10 × 30 ÷ 2 = **150**.
#example Example 3: The same height
Two triangles stand side by side and have the same tip. Their bases are 3 and 5, and together they have an area of 200. They have the same height, so the area is shared like the bases. 3 + 5 = 8 parts, and one part is 200 ÷ 8 = 25. The areas are 3 × 25 = **75** and 5 × 25 = **125**.
#example Example 4: Cut a triangle into equal parts
Divide the base of a triangle into 4 equal pieces, and draw lines to the tip. All 4 small triangles have the same base and the same height. So they have the same area, although they look different.
#example Example 5: From a small part to the whole
A diagonal cuts a parallelogram into two triangles. One of them is cut into 4 parts with equal bases. One small part has an area of 25. How large is the parallelogram?
1. The triangle has 4 such parts: 4 × 25 = 100.
2. The parallelogram is twice as large: 2 × 100 = **200**.
#watch Watch out
Do not forget to divide by 2. Base times height is the area of the parallelogram.
#check Check yourself
Draw the rectangle around the triangle. The triangle must be half of it, or less if the tip stands outside.
#sum Remember
- Area = base × height ÷ 2.
- The height makes a right angle with the base.
- Same base and same height: same area.`,
  at: `
# Multiply, then take half
The area of a triangle is base × height ÷ 2. If the area is known, go backward: first double it, then divide.
#example Example 1: Find the area
{The base is 20 centimeters, and the height is 12.5 centimeters. 20 × 12.5 = 250, and 250 ÷ 2 = **125** square centimeters|The base is 30 inches, and the height is 8.5 inches. 30 × 8.5 = 255, and 255 ÷ 2 = **127.5** square inches}.
#example Example 2: Find the height
{A triangle has an area of 300 square meters and a base of 40 meters. Base times height is twice the area: 600. 600 ÷ 40 = **15** meters|A triangle has an area of 200 square feet and a base of 16 feet. Base times height is twice the area: 400. 400 ÷ 16 = **25** feet}.
#example Example 3: Mixed numbers
{2 1/2 centimeters by 3 1/3 centimeters: 5/2 × 10/3 = 50/6, and half of it is 50/12, or **4 1/6** square centimeters|1 1/2 inches by 3 2/3 inches: 3/2 × 11/3 = 33/6, and half of it is 33/12, or **2 3/4** square inches}.
#example Example 4: A right triangle
In the picture, the sides 6 and 8 make a right angle, so the area is 6 × 8 ÷ 2 = 24. The long side is 10. Now take it as the base: its height is 2 × 24 ÷ 10 = **4.8**.
#example Example 5: The height grows
{A triangle has an area of 100 square meters and a base of 20 meters. Another triangle has the same base, but it is 3 meters higher. What is its area?
1. The first height: 2 × 100 ÷ 20 = 10 meters.
2. The second height: 10 + 3 = 13 meters.
3. Its area: 20 × 13 ÷ 2 = **130** square meters.|A triangle has an area of 150 square feet and a base of 30 feet. Another triangle has the same base, but it is 4 feet higher. What is its area?
1. The first height: 2 × 150 ÷ 30 = 10 feet.
2. The second height: 10 + 4 = 14 feet.
3. Its area: 30 × 14 ÷ 2 = **210** square feet.}
#watch Watch out
When you look for a missing length, double the area first. Without this step, your answer is only half of the right one.
#check Check yourself
Put your length back into the rule. Do you get the area from the text?
#sum Remember
- Area = base × height ÷ 2.
- Missing length = 2 × area ÷ the other length.
- In a right triangle, the two short sides are base and height.`,
  wq: `
# Gardens, sails and tiles
In stories, first find out which figure it is. Then choose the rule.
- Parallelogram: base × height
- Triangle: base × height ÷ 2
After that, the area is used for a price, for cans of paint or for tiles.
#example Example 1: A price
{A sail is a triangle with a base of 4 meters and a height of 9 meters. 4 × 9 ÷ 2 = 18 square meters. Cloth costs $10 per square meter, so it is 18 × 10 = **180** dollars|A sail is a triangle with a base of 12 feet and a height of 20 feet. 12 × 20 ÷ 2 = 120 square feet. Cloth costs $2 per square foot, so it is 120 × 2 = **240** dollars}.
#example Example 2: Whole bags only
{A field is a parallelogram, 30 by 25 meters. 30 × 25 = 750 square meters. One bag of seed is enough for 100 square meters. 7 bags are not enough, so it takes **8** bags|A field is a parallelogram, 50 by 45 feet. 50 × 45 = 2,250 square feet. One bag of seed is enough for 500 square feet. 4 bags are not enough, so it takes **5** bags}.
#example Example 3: Cut without waste
{A sheet of 60 by 20 centimeters is cut into right triangles with short sides of 10 and 5 centimeters|A sheet of 60 by 20 inches is cut into right triangles with short sides of 10 and 5 inches}. 60 ÷ 10 = 6 and 20 ÷ 5 = 4. So there are 6 × 4 = 24 small rectangles, and each makes 2 triangles: 2 × 24 = **48**.
#example Example 4: Backward
{Grass for a triangular garden costs $500, at $5 per square meter. So the area is 500 ÷ 5 = 100 square meters. One side is 25 meters, and its height is 2 × 100 ÷ 25 = **8** meters|Grass for a triangular garden costs $600, at $2 per square foot. So the area is 600 ÷ 2 = 300 square feet. One side is 30 feet, and its height is 2 × 300 ÷ 30 = **20** feet}.
#example Example 5: Cans and money
{A wall is a parallelogram with a base of 20 meters and a height of 6 meters. One can of paint covers 50 square meters and costs $30.
1. Area: 20 × 6 = 120 square meters.
2. 2 cans cover only 100 square meters, so it takes 3 cans.
3. Price: 3 × 30 = **90** dollars.|A wall is a parallelogram with a base of 50 feet and a height of 20 feet. One can of paint covers 400 square feet and costs $30.
1. Area: 50 × 20 = 1,000 square feet.
2. 2 cans cover only 800 square feet, so it takes 3 cans.
3. Price: 3 × 30 = **90** dollars.}
#watch Watch out
You cannot buy a part of a can. Round up first, and then find the price.
#check Check yourself
Make a small drawing and write the lengths on it. Does your rule use the two lengths with the right angle?
#sum Remember
- Which figure? Which rule?
- Area first, then the price or the number of things.
- Things that you buy are whole.`,
  uz: `
# Two parallel sides
A trapezoid has two parallel sides with different lengths. The distance between them is the height. There are many ways to see its area.
Area = (one parallel side + the other one) × height ÷ 2
#example Example 1: Two equal trapezoids
Put two equal trapezoids together, one of them turned around. You get a parallelogram. In the picture its base is 10 + 6 = 16, and its height is 5. 16 × 5 = 80. One trapezoid is half of it: **40** square units.
#example Example 2: Two triangles
A diagonal cuts a trapezoid into two triangles. Both have the same height. With the parallel sides 30 and 20 and the height 10: 30 × 10 ÷ 2 = 150 and 20 × 10 ÷ 2 = 100. Together: 150 + 100 = **250**.
#example Example 3: The side in the middle
A rectangle with the same height and the same area is as long as the number in the middle of both sides. For 30 and 20, that is (30 + 20) ÷ 2 = **25**. And 25 × 10 = 250.
#example Example 4: One side grows
One parallel side gets 4 longer, and the height is 50. Then the area grows by a triangle with the base 4 and the height 50: 4 × 50 ÷ 2 = **100**.
#example Example 5: From one triangle to the whole
A diagonal cuts a trapezoid into two triangles. The blue one has an area of 120 and the parallel side 20. The other parallel side is 30. How large is the trapezoid?
1. The height: 2 × 120 ÷ 20 = 12.
2. The other triangle has the same height: 30 × 12 ÷ 2 = 180.
3. Both together: 120 + 180 = **300**.
#watch Watch out
Do not use the slanted sides. Only the parallel sides and the height count.
#check Check yourself
The area must lie between two rectangles: one with the short side and one with the long side.
#sum Remember
- Add the parallel sides, multiply by the height, divide by 2.
- Cut a figure into parts if you forget the rule.
- Both triangles of a trapezoid have the same height.`,
  tz: `
# Add, multiply, take half
Area of a trapezoid = (sum of the parallel sides) × height ÷ 2
If the area is known, double it first. Then divide.
#example Example 1: Find the area
{The parallel sides are 12.5 and 7.5 centimeters, and the height is 30 centimeters. 12.5 + 7.5 = 20, and 20 × 30 ÷ 2 = **300** square centimeters|The parallel sides are 15.5 and 24.5 inches, and the height is 20 inches. 15.5 + 24.5 = 40, and 40 × 20 ÷ 2 = **400** square inches}.
#example Example 2: Find the height
In the picture, the parallel sides are 14 and 6, and the area is 70. Double it: 140. The parallel sides together are 14 + 6 = 20. So the height is 140 ÷ 20 = **7**.
#example Example 3: Find a side
{The area is 1,000 square meters, the height is 20 meters, and one parallel side is 30 meters. 2 × 1,000 ÷ 20 = 100 meters are both sides together. 100 − 30 = **70** meters|The area is 2,000 square feet, the height is 40 feet, and one parallel side is 45 feet. 2 × 2,000 ÷ 40 = 100 feet are both sides together. 100 − 45 = **55** feet}.
#example Example 4: The perimeter is known
{A trapezoid has a perimeter of 100 meters. Its slanted sides are 15 meters each, and it is 12 meters high. The parallel sides together are 100 − 30 = 70 meters. The area is 70 × 12 ÷ 2 = **420** square meters|A trapezoid has a perimeter of 150 feet. Its slanted sides are 25 feet each, and it is 24 feet high. The parallel sides together are 150 − 50 = 100 feet. The area is 100 × 24 ÷ 2 = **1,200** square feet}.
#example Example 5: One side is longer by a known length
{A trapezoid has an area of 600 square meters and a height of 20 meters. One parallel side is 10 meters longer than the other one.
1. Both sides together: 2 × 600 ÷ 20 = 60 meters.
2. Take the 10 extra meters away: 60 − 10 = 50. Now both sides are equal: 50 ÷ 2 = 25 meters.
3. The longer side: 25 + 10 = **35** meters.|A trapezoid has an area of 900 square feet and a height of 30 feet. One parallel side is 20 feet longer than the other one.
1. Both sides together: 2 × 900 ÷ 30 = 60 feet.
2. Take the 20 extra feet away: 60 − 20 = 40. Now both sides are equal: 40 ÷ 2 = 20 feet.
3. The longer side: 20 + 20 = **40** feet.}
#watch Watch out
Add the parallel sides before you multiply. 14 + 6 × 7 is not the same as (14 + 6) × 7.
#check Check yourself
Put all lengths back into the rule. Do you get the area?
#sum Remember
- Area = sum of the parallel sides × height ÷ 2.
- Backward: first times 2, then divide.
- The slanted sides belong only to the perimeter.`,
  ca: `
# Put together from simple figures
A house, an arrow or a kite is not one simple figure. But you can cut it into rectangles and triangles. Find the area of every part, and add.
#example Example 1: A house
In the picture, the rectangle is 20 by 10: 20 × 10 = 200. The triangle on top has the base 20 and the height 6: 20 × 6 ÷ 2 = 60. Together: 200 + 60 = **260**.
#example Example 2: The whole height is given
{A wall is 30 meters wide. It is 20 meters high at the tip, but only 12 meters at the sides. The triangle is 20 − 12 = 8 meters high. 30 × 12 = 360 and 30 × 8 ÷ 2 = 120. Together: 360 + 120 = **480** square meters|A wall is 40 feet wide. It is 30 feet high at the tip, but only 20 feet at the sides. The triangle is 30 − 20 = 10 feet high. 40 × 20 = 800 and 40 × 10 ÷ 2 = 200. Together: 800 + 200 = **1,000** square feet}.
#example Example 3: A kite
The short diagonal cuts a kite into two triangles with the same base. {With the base 30 centimeters and the heights 20 and 50 centimeters, the area is 30 × 70 ÷ 2 = **1,050** square centimeters|With the base 20 inches and the heights 15 and 45 inches, the area is 20 × 60 ÷ 2 = **600** square inches}.
#example Example 4: A missing height
{The whole figure has 500 square meters. The rectangle is 20 by 20 meters, that is 400. So the triangle has 100 square meters. Its base is 20 meters, and its height is 2 × 100 ÷ 20 = **10** meters|The whole figure has 1,100 square feet. The rectangle is 30 by 30 feet, that is 900. So the triangle has 200 square feet. Its base is 25 feet, and its height is 2 × 200 ÷ 25 = **16** feet}.
#example Example 5: How high is it at the tip?
{A wall is a rectangle with a triangle on top. Both are 20 meters wide. The rectangle has 300 square meters, and the triangle has 50.
1. The rectangle is 300 ÷ 20 = 15 meters high.
2. The triangle is 2 × 50 ÷ 20 = 5 meters high.
3. The tip is at 15 + 5 = **20** meters.|A wall is a rectangle with a triangle on top. Both are 50 feet wide. The rectangle has 1,000 square feet, and the triangle has 250.
1. The rectangle is 1,000 ÷ 50 = 20 feet high.
2. The triangle is 2 × 250 ÷ 50 = 10 feet high.
3. The tip is at 20 + 10 = **30** feet.}
#watch Watch out
Do not use the height of the whole figure for the triangle. First subtract the height of the rectangle.
#check Check yourself
Draw the cuts into the figure. Is every part counted once?
#sum Remember
- Cut the figure into parts that you know.
- Find lengths that are not written: add or subtract.
- Add the areas.`,
  cb: `
# Take away what is missing
Sometimes it is easier to start with a large rectangle and to subtract the parts that are not there.
Area that is left = whole area − parts that are cut out
#example Example 1: A triangle is cut out
In the picture, the rectangle is 20 by 12: 20 × 12 = 240. The white triangle has the base 20 and the height 5: 20 × 5 ÷ 2 = 50. Blue: 240 − 50 = **190**.
#example Example 2: Four corners
{A square has sides of 20 centimeters. At each corner a right triangle with short sides of 6 centimeters is cut off. One corner is 6 × 6 ÷ 2 = 18, and four are 72. 20 × 20 − 72 = 400 − 72 = **328** square centimeters|A square has sides of 30 inches. At each corner a right triangle with short sides of 10 inches is cut off. One corner is 10 × 10 ÷ 2 = 50, and four are 200. 30 × 30 − 200 = 900 − 200 = **700** square inches}.
#example Example 3: A frame
{A frame is 50 by 40 centimeters outside and 5 centimeters wide. Inside it is 50 − 10 = 40 by 40 − 10 = 30. 50 × 40 = 2,000 and 40 × 30 = 1,200. The frame has 2,000 − 1,200 = **800** square centimeters|A frame is 30 by 20 inches outside and 2 inches wide. Inside it is 30 − 4 = 26 by 20 − 4 = 16. 30 × 20 = 600 and 26 × 16 = 416. The frame has 600 − 416 = **184** square inches}.
#example Example 4: A missing height
{A rectangle has 1,000 square meters. After a triangle is cut out, 900 are left. So the triangle has 100. Its base is 20 meters, and its height is 2 × 100 ÷ 20 = **10** meters|A rectangle has 2,000 square feet. After a triangle is cut out, 1,700 are left. So the triangle has 300. Its base is 30 feet, and its height is 2 × 300 ÷ 30 = **20** feet}.
#example Example 5: Which percent is left?
{From a sheet of 50 by 20 centimeters, 4 right triangles with short sides of 10 and 5 centimeters are cut off.
1. The sheet: 50 × 20 = 1,000.
2. One triangle: 10 × 5 ÷ 2 = 25. All four: 4 × 25 = 100.
3. Left: 1,000 − 100 = 900. 900 ÷ 1,000 = 0.9, and that is **90%**.|From a sheet of 25 by 20 inches, 5 right triangles with short sides of 5 and 4 inches are cut off.
1. The sheet: 25 × 20 = 500.
2. One triangle: 5 × 4 ÷ 2 = 10. All five: 5 × 10 = 50.
3. Left: 500 − 50 = 450. 450 ÷ 500 = 0.9, and that is **90%**.}
#watch Watch out
A frame has two sides, left and right. So subtract its width two times.
#check Check yourself
The area that is left must be smaller than the whole. Is it?
#sum Remember
- Whole minus missing parts.
- Count how many equal parts are cut out.
- For a percent, divide by the whole area.`,
  cp: `
# Corners with numbers
On the coordinate plane, the corners tell you all lengths. Points with the same y-coordinate lie on a horizontal line. The distance is the difference of the x-coordinates.
#example Example 1: A triangle
Look at the picture. One side goes from (−3, −2) to (5, −2). It is 3 + 5 = 8 units long. The tip is at (1, 4), so the height is 2 + 4 = 6. The area is 8 × 6 ÷ 2 = **24** square units.
#example Example 2: A parallelogram
The corners are (−20, 0), (10, 0), (15, 10) and (−15, 10). The base is 20 + 10 = 30, and the height is 10. The area is 30 × 10 = **300**.
#example Example 3: A kite
The diagonals of a kite are 20 and 15 units long and make a right angle. The kite is half of the rectangle around it: 20 × 15 ÷ 2 = **150**.
#example Example 4: No side on a grid line
Draw a rectangle around the triangle, and subtract the corners that are empty. If the rectangle is 10 × 10 = 100 and the three corners have the areas 20, 25 and 15, they are 60 together. So the triangle is 100 − 60 = **40**.
#example Example 5: A missing coordinate
Two corners are (0, 1) and (10, 1). The third one is higher, and the area is 100. The height is 2 × 100 ÷ 10 = 20. So its y-coordinate is 1 + 20 = **21**.
#example Example 6: A trapezoid
The corners are (−10, −5), (20, −5), (15, 15) and (−5, 15).
1. The lower side: 10 + 20 = 30. The upper side: 5 + 15 = 20.
2. The height: 5 + 15 = 20.
3. The area: (30 + 20) × 20 ÷ 2 = **500**.
#watch Watch out
From −3 to 5 it is 8 units, not 2. The two numbers lie on different sides of 0, so add the distances from 0.
#check Check yourself
Make a small drawing with the points. Does your height go straight up, and not along a slanted side?
#sum Remember
- Same y: the side is horizontal. Same x: it is vertical.
- Different signs: add. Same signs: subtract.
- Then use the rule of the figure.`,
  wc: `
# Long stories about areas
A pond with a path, a wall with windows, a floor with corners: make a drawing first. Then decide which parts are added and which ones are subtracted.
#example Example 1: A wall with windows
{A wall is a rectangle, 20 by 10 meters, with a triangle 5 meters high on top. Windows take 30 square meters. 20 × 10 = 200 and 20 × 5 ÷ 2 = 50. 200 + 50 − 30 = **220** square meters to paint|A wall is a rectangle, 40 by 20 feet, with a triangle 10 feet high on top. Windows take 100 square feet. 40 × 20 = 800 and 40 × 10 ÷ 2 = 200. 800 + 200 − 100 = **900** square feet to paint}.
#example Example 2: A strip all around
{A pond is 30 by 20 meters, and a path 5 meters wide goes all around it. With the path it is 40 by 30 meters: 1,200. The pond has 600. The path has 1,200 − 600 = **600** square meters|A pond is 50 by 30 feet, and a path 5 feet wide goes all around it. With the path it is 60 by 40 feet: 2,400. The pond has 1,500. The path has 2,400 − 1,500 = **900** square feet}.
#example Example 3: A floor in two parts
Look at the picture. Cut the floor into two rectangles. Left: 10 × 20 = 200. Right: the length is 30 − 10 = 20, so 20 × 12 = 240. Together: 200 + 240 = **440**. If one square {meter costs $10|foot costs $10}, the floor costs $4,400.
#example Example 4: Many equal things
{One flag has 300 square centimeters, and 50 are cut out. For 20 flags: 20 × 250 = **5,000** square centimeters|One flag has 200 square inches, and 50 are cut out. For 20 flags: 20 × 150 = **3,000** square inches}.
#example Example 5: How many tiles?
{A pool is 10 by 5 meters. A path 1 meter wide goes all around it. It is covered with square tiles with sides of 20 centimeters.
1. With the path: 12 × 7 = 84. The path has 84 − 50 = 34 square meters.
2. Tiles along 1 meter: 100 ÷ 20 = 5. For 1 square meter: 5 × 5 = 25 tiles.
3. In all: 34 × 25 = **850** tiles.|A pool is 30 by 20 feet. A path 2 feet wide goes all around it. It is covered with square tiles with sides of 4 inches.
1. With the path: 34 × 24 = 816. The path has 816 − 600 = 216 square feet.
2. Tiles along 1 foot: 12 ÷ 4 = 3. For 1 square foot: 3 × 3 = 9 tiles.
3. In all: 216 × 9 = **1,944** tiles.}
#watch Watch out
A path goes along both sides. So each length gets longer by two widths of the path.
#check Check yourself
Go back to the story. Did you use the door, the pond or the lake in the right way: plus or minus?
#sum Remember
- Draw it and write all lengths.
- Add what belongs to it, subtract what does not.
- Find the price or the number of things at the end.`,
  ne: `
# Unfold it
A net is a solid that is unfolded flat. Every face of the solid is in the net exactly once. If you fold the net, you get the solid again.
#example Example 1: Name the solid
The picture shows a net with 1 square and 4 triangles. The triangles meet in one tip, so it is a square pyramid.
- Two equal bases and rectangles between them: a prism.
- One base and triangles around it: a pyramid.
#example Example 2: How many faces?
A prism whose base has 20 sides has 2 bases and 20 rectangles. Its net has 20 + 2 = **22** faces. A pyramid on the same base has 20 triangles and 1 base: **21** faces.
#example Example 3: Nets of a cube
A cube has 6 equal squares. But not every shape of 6 squares is a net. A row of 4 squares goes once around the cube. One square above the row and one below it close the top and the bottom.
#example Example 4: Opposite faces
In a row of squares, the faces that are 2 places apart are opposite each other. In the row A, B, C, D, face A is opposite C, and face B is opposite D.
#example Example 5: The volume from a net
A net has two rectangles of 10 by 4, and the box is 5 high. The volume is 10 × 4 × 5 = **200** cubic units.
#example Example 6: All edges of a box
A net has 2 rectangles of 20 by 10, 2 rectangles of 20 by 15 and 2 rectangles of 10 by 15. How long are all edges of the box together?
1. The box is 20 long, 10 wide and 15 high.
2. A box has 4 edges of each of these lengths.
3. 20 + 10 + 15 = 45, and 4 × 45 = **180** units.
#watch Watch out
Two squares of a net can land on the same place. Then another side of the cube stays open, and it is not a net.
#check Check yourself
Count the faces of the net. Does the solid have the same number?
#sum Remember
- Every face comes exactly once.
- Prism: 2 bases and rectangles. Pyramid: 1 base and triangles.
- Fold in your head, one face after the other.`,
  vf: `
# Faces, edges, vertices
Faces are the flat sides of a solid. Edges are the lines where two faces meet. Vertices are the corners.
#example Example 1: A prism
The picture shows a prism. Its base has 6 sides.
- Vertices: 6 at the top and 6 at the bottom, 2 × 6 = 12.
- Edges: 6 at the top, 6 at the bottom and 6 between them, 3 × 6 = 18.
- Faces: 6 rectangles and 2 bases, 6 + 2 = 8.
#example Example 2: A pyramid
A pyramid on a base with 40 sides has 40 corners and a tip: 40 + 1 = **41** vertices. It has 40 triangles and 1 base: 41 faces. It has 40 edges at the base and 40 that go up: 2 × 40 = **80** edges.
#example Example 3: Go backward
A prism has 150 edges. 3 × n = 150, so its base has 150 ÷ 3 = **50** sides.
#example Example 4: A rule for all
For every solid with flat faces like these, faces + vertices = edges + 2. A solid has 60 vertices and 90 edges. 90 + 2 = 92, so it has 92 − 60 = **32** faces.
#example Example 5: Cut off a corner
If you cut a small corner off a prism, a new triangle appears. So there is 1 face more. The old corner is gone, but 3 new ones appear.
#example Example 6: Two solids with the same base
A prism and a pyramid have equal bases. Together they have 100 edges. How many vertices do they have together?
1. The prism has 3 edges for each side of the base, the pyramid has 2. That is 5 together.
2. The base has 100 ÷ 5 = 20 sides.
3. Vertices: 2 × 20 = 40 and 20 + 1 = 21. Together: 40 + 21 = **61**.
#watch Watch out
Count the hidden edges and corners, too. In the picture, they are dashed.
#check Check yourself
Use the rule: faces + vertices must be 2 more than the edges. For the prism in Example 1: 8 + 12 = 18 + 2.
#sum Remember
- Prism with n sides at the base: n + 2 faces, 3n edges, 2n vertices.
- Pyramid: n + 1 faces, 2n edges, n + 1 vertices.
- Faces + vertices = edges + 2.`,
  wf: `
# Solid riddles
Somebody describes a solid, and you find its name. Ask these questions:
- Is there something round? Then it is a sphere, a cylinder or a cone.
- Are there two equal, parallel bases? Then it is a prism.
- Is there one base, and triangles that meet in a tip? Then it is a pyramid.
#example Example 1: Round solids
"I have two equal circles and a curved side." That is a cylinder. "I have one circle and a tip." That is a cone. "I am round everywhere." That is a sphere.
#example Example 2: The base gives the name
"I have 2 pentagons and 5 rectangles." It is a prism, and the base has 5 sides: a pentagonal prism.
- 3 sides: triangular. 5: pentagonal. 6: hexagonal.
- 7: heptagonal. 8: octagonal. 10: decagonal.
#example Example 3: Numbers help
"I have 200 edges and 101 vertices." For a pyramid on a base with n sides there are 2n edges and n + 1 vertices. 2 × 100 = 200 and 100 + 1 = 101. So it is a pyramid.
#example Example 4: How many more?
"I am a prism with 50 more edges than faces." There are 3n edges and n + 2 faces. Try n = 26: 3 × 26 = 78 and 26 + 2 = 28. The difference is 78 − 28 = **50**. So the base has 26 sides.
#example Example 5: Two solids in one riddle
"I am a prism. I have as many faces as a pyramid on a base with 50 sides." Which base do I have?
1. The pyramid has 50 + 1 = 51 faces.
2. A prism has 2 faces more than its base has sides.
3. 51 − 2 = 49, so my base has **49** sides.
#watch Watch out
A cube is a prism, too: its bases are squares. And a pyramid can have a triangle as its base. Then all 4 faces are triangles.
#check Check yourself
Count all faces, edges and vertices of your solid. Does every sentence of the riddle fit?
#sum Remember
- Prism: two bases. Pyramid: one base and a tip.
- The base gives the first name.
- Prism: n + 2 faces, 3n edges, 2n vertices. Pyramid: n + 1, 2n, n + 1.`,
  sc: `
# All six faces
The surface area is the area of all faces together. A box has three pairs of equal faces: bottom and top, front and back, left and right.
#example Example 1: A box
In the picture, the box is 10 long, 5 wide and 6 high. The faces are 10 × 5 = 50, 10 × 6 = 60 and 5 × 6 = 30. Each one comes twice: 2 × (50 + 60 + 30) = **280**.
#example Example 2: A cube
{A cube has edges of 20 centimeters. One face is 20 × 20 = 400, and there are 6: 6 × 400 = **2,400** square centimeters|A cube has edges of 30 inches. One face is 30 × 30 = 900, and there are 6: 6 × 900 = **5,400** square inches}.
#example Example 3: A box without a top
{It is 50 by 40 centimeters at the bottom and 10 centimeters high. Bottom: 2,000. Sides: 2 × 50 × 10 = 1,000 and 2 × 40 × 10 = 800. Together: 2,000 + 1,000 + 800 = **3,800** square centimeters|It is 20 by 10 inches at the bottom and 8 inches high. Bottom: 200. Sides: 2 × 20 × 8 = 320 and 2 × 10 × 8 = 160. Together: 200 + 320 + 160 = **680** square inches}.
#example Example 4: Edges twice as long
Each face gets 2 times as long and 2 times as wide. So its area is 2 × 2 = 4 times as large. If the surface was 250, it is now 4 × 250 = **1,000**.
#example Example 5: Cubes in a row
3 cubes are glued in a row. Outside you see 4 long sides with 3 squares and 2 ends: 4 × 3 + 2 = 14 squares. Where the cubes touch, no surface is left.
#example Example 6: Paint a room
{A room is 6 meters long, 5 meters wide and 3 meters high. The ceiling and the four walls are painted. One can covers 20 square meters.
1. Ceiling: 6 × 5 = 30.
2. Walls: 2 × 6 × 3 = 36 and 2 × 5 × 3 = 30.
3. Together: 30 + 36 + 30 = 96. 4 cans cover only 80, so it takes **5** cans.|A room is 20 feet long, 15 feet wide and 10 feet high. The ceiling and the four walls are painted. One can covers 300 square feet.
1. Ceiling: 20 × 15 = 300.
2. Walls: 2 × 20 × 10 = 400 and 2 × 15 × 10 = 300.
3. Together: 300 + 400 + 300 = 1,000. 3 cans cover only 900, so it takes **4** cans.}
#watch Watch out
Read which faces are missing. A box without a top has 5 faces, and a room is not painted on the floor.
#check Check yourself
Count your faces: a whole box has 6.
#sum Remember
- Three different faces, each one twice.
- Cube: 6 times one face.
- No top or no floor: leave that face out.`,
  st: `
# Two triangles and three rectangles
A triangular prism has 5 faces: two equal triangles and three rectangles. Each rectangle has one side of the triangle and the length of the prism.
Surface area = both triangles + perimeter of the triangle × length
#example Example 1: A right triangle as base
In the picture, the triangle has the sides 6, 8 and 10, and the prism is 20 long. Both triangles: 2 × 6 × 8 ÷ 2 = 48. The rectangles: (6 + 8 + 10) × 20 = 480. Together: 48 + 480 = **528**.
#example Example 2: Two equal sides
{The triangle has a base of 10 centimeters, two sides of 13 centimeters and a height of 12 centimeters. The prism is 50 centimeters long. 2 × 10 × 12 ÷ 2 = 120 and (10 + 13 + 13) × 50 = 1,800. Together: 120 + 1,800 = **1,920** square centimeters|The triangle has a base of 16 inches, two sides of 10 inches and a height of 6 inches. The prism is 50 inches long. 2 × 16 × 6 ÷ 2 = 96 and (16 + 10 + 10) × 50 = 1,800. Together: 96 + 1,800 = **1,896** square inches}.
#example Example 3: A tent without a floor
{The front is a triangle, 3 meters wide and 2 meters high. The roof sides are 2.5 by 4 meters. 2 × 3 × 2 ÷ 2 = 6 and 2 × 2.5 × 4 = 20. 6 + 20 = **26** square meters of cloth|The front is a triangle, 8 feet wide and 3 feet high. The roof sides are 5 by 10 feet. 2 × 8 × 3 ÷ 2 = 24 and 2 × 5 × 10 = 100. 24 + 100 = **124** square feet of cloth}.
#example Example 4: The length is missing
The surface is 1,000. Both triangles together are 100, so the rectangles are 900. The perimeter of the triangle is 45. The length is 900 ÷ 45 = **20**.
#example Example 5: A box cut in two
A box is cut along the diagonal of its front. You get two equal triangular prisms. How much less surface does one of them have than the box? The front is 3 by 4, its diagonal is 5, and the box is 100 long.
1. The box: 2 × (3 × 4 + 3 × 100 + 4 × 100) = 1,424.
2. One prism: 3 × 4 + (3 + 4 + 5) × 100 = 1,212.
3. The difference: 1,424 − 1,212 = **212**.
#watch Watch out
One prism is not half of the surface of the box, because the cut makes a new face.
#check Check yourself
Count: 2 triangles, 3 rectangles. Did you leave out the floor only if the text says so?
#sum Remember
- 5 faces: 2 triangles and 3 rectangles.
- Both triangles together are base × height.
- All rectangles together: perimeter × length.`,
  py: `
# One square and four triangles
A square pyramid has 5 faces: the square at the bottom and 4 equal triangles. For the triangles you need their own height. It runs on the slanted face, from the edge of the base to the tip.
#example Example 1: The whole surface
In the picture, the base edge is 10 and the height of each triangle is 12. The square: 10 × 10 = 100. One triangle: 10 × 12 ÷ 2 = 60, and four are 240. Together: 100 + 240 = **340**.
#example Example 2: Only the triangles
{A roof is a pyramid on a square with sides of 20 meters. Each triangle is 15 meters high. 4 × 20 × 15 ÷ 2 = **600** square meters|A roof is a pyramid on a square with sides of 30 feet. Each triangle is 20 feet high. 4 × 30 × 20 ÷ 2 = **1,200** square feet}. The bottom is not a part of the roof.
#example Example 3: The height is missing
{The surface is 1,500 square centimeters, and the base edge is 30 centimeters. The square has 900, so the triangles have 600. One has 150, and its height is 2 × 150 ÷ 30 = **10** centimeters|The surface is 2,000 square inches, and the base edge is 20 inches. The square has 400, so the triangles have 1,600. One has 400, and its height is 2 × 400 ÷ 20 = **40** inches}.
#example Example 4: A cube with a pyramid on top
The cube shows only 5 squares, because the pyramid covers its top. The pyramid shows only its 4 triangles. With the edge 20 and triangles 25 high: 5 × 400 = 2,000 and 4 × 20 × 25 ÷ 2 = 1,000. Together: 2,000 + 1,000 = **3,000**.
#example Example 5: Two pyramids, base to base
{Two equal square pyramids are glued together at their squares. Each one had a surface of 800 square centimeters, and the base edge is 10 centimeters. What is the surface of the new solid?|Two equal square pyramids are glued together at their squares. Each one had a surface of 800 square inches, and the base edge is 10 inches. What is the surface of the new solid?}
1. One square: 10 × 10 = 100.
2. The triangles of one pyramid: 800 − 100 = 700.
3. Both squares are hidden now, so it is 2 × 700 = **1,400**.
#watch Watch out
The height of the triangle is not the height of the pyramid. The pyramid is lower, because its height goes straight up inside.
#check Check yourself
Which faces can you touch from outside? Count only these.
#sum Remember
- Surface = square + 4 triangles.
- One triangle: base edge × its height ÷ 2.
- Faces that are glued together do not count.`,
  vr: `
# Edges that are not whole
The volume of a box is length × width × height, also when the edges are fractions. And you can fill a box with small cubes that have an edge of 1/2, 1/3 or 1/4.
#example Example 1: Multiply three edges
{A box is 1 1/2 meters long, 3 meters wide and 2 2/3 meters high. 3/2 × 3 × 8/3 = **12** cubic meters|A box is 2 1/2 feet long, 2 feet wide and 1 1/5 feet high. 5/2 × 2 × 6/5 = **6** cubic feet}.
#example Example 2: Small cubes
Cubes with an edge of 1/2: along 1 whole there are 2, so 2 × 2 × 2 = 8 of them make one unit cube. With an edge of 1/3, it takes 3 × 3 × 3 = **27**. With 1/4, it takes 4 × 4 × 4 = **64**.
#example Example 3: How many fit in?
{A box is 5 by 2 1/2 by 2 centimeters. Cubes with an edge of 1/2 centimeter go into it|A box is 5 by 2 1/2 by 2 inches. Cubes with an edge of 1/2 inch go into it}. Along the edges there are 10, 5 and 4 cubes: 10 × 5 × 4 = **200**.
#example Example 4: From cubes to the volume
1,000 cubes with an edge of 1/2 fill a box. 8 of them make one unit cube: 1,000 ÷ 8 = **125** cubic units.
#example Example 5: A small model
Every edge is only half as long. Then the volume is 1/2 × 1/2 × 1/2 = 1/8 of the old one, not one half.
#example Example 6: Other cubes for the same box
200 cubes with an edge of 1/2 fill a box. How many cubes with an edge of 1/4 fill the same box?
1. Along one edge of the large cube there are 2 small ones, because 1/2 ÷ 1/4 = 2.
2. So 2 × 2 × 2 = 8 small cubes fill one large cube.
3. 200 × 8 = **1,600** small cubes.
#watch Watch out
Half the edge does not mean twice as many cubes. It is 8 times as many.
#check Check yourself
Change mixed numbers into fractions before you multiply. Then estimate: is the result near the product of the rounded numbers?
#sum Remember
- Volume = length × width × height.
- Cubes with the edge 1/2: 8 make a unit cube.
- Edges change in three directions, so multiply three times.`,
  vw: `
# Tanks, pits and boxes
Volume tells how much space is in a thing. In a story, find the three lengths first. Then look what else happens: a part is full, something has a price, or something is packed.
#example Example 1: Only partly full
{A tank is 2 1/2 meters long, 2 meters wide and 1 meter high. 5/2 × 2 × 1 = 5 cubic meters. It is 3/5 full: 3/5 × 5 = **3** cubic meters of water|A tank is 4 1/2 feet long, 2 feet wide and 2 feet high. 9/2 × 2 × 2 = 18 cubic feet. It is 2/3 full: 2/3 × 18 = **12** cubic feet of water}.
#example Example 2: How high does the water stand?
{The bottom of an aquarium is 50 by 20 centimeters. 15,000 cubic centimeters of water are in it. 50 × 20 = 1,000, and 15,000 ÷ 1,000 = **15** centimeters|The bottom of an aquarium is 20 by 10 inches. 2,500 cubic inches of water are in it. 20 × 10 = 200, and 2,500 ÷ 200 = **12.5** inches}.
#example Example 3: Pack small boxes
Divide along each edge. A carton is 10 by 6 by 4, and the small boxes are 2 1/2 by 1 1/2 by 1/2. 10 ÷ 2 1/2 = 4, 6 ÷ 1 1/2 = 4 and 4 ÷ 1/2 = 8. So 4 × 4 × 8 = **128** fit in.
#example Example 4: Thick walls
A box without a lid is 20 long, 10 wide and 8 high outside. Its walls and its bottom are 1/2 thick. Inside it is 20 − 1 = 19 long, 10 − 1 = 9 wide and 8 − 1/2 = 7 1/2 high.
#example Example 5: A stone in the water
{The bottom of a tank is 40 by 25 centimeters. The water stands 12 1/2 centimeters high. Mei puts a stone into it, and now it stands 15 centimeters high. What is the volume of the stone?
1. The water rises by 15 − 12 1/2 = 2 1/2 centimeters.
2. The bottom has 40 × 25 = 1,000 square centimeters.
3. The stone: 1,000 × 2 1/2 = **2,500** cubic centimeters.|The bottom of a tank is 20 by 15 inches. The water stands 7 1/2 inches high. Mei puts a stone into it, and now it stands 9 inches high. What is the volume of the stone?
1. The water rises by 9 − 7 1/2 = 1 1/2 inches.
2. The bottom has 20 × 15 = 300 square inches.
3. The stone: 300 × 1 1/2 = **450** cubic inches.}
#watch Watch out
Thick walls: left and right both take space, so subtract two times. But without a lid, only the bottom takes from the height.
#check Check yourself
Does the unit fit? A volume is in cubic units, a height is not.
#sum Remember
- Volume = bottom × height.
- Height = volume ÷ bottom.
- Things that are bought or driven away are rounded up.`,
  vc: `
# Three edges, one volume
Volume = length × width × height. With decimals it works the same way. And if the volume is known, divide to get a missing edge.
#example Example 1: Decimals
{2.5 × 4 × 6.5 = 10 × 6.5 = **65** cubic meters|1.5 × 8 × 2.5 = 12 × 2.5 = **30** cubic feet}. Multiply first what gives an easy number.
#example Example 2: A missing edge
In the picture, the volume is 360. 10 × 8 = 80, and 360 ÷ 80 = **4.5**. That is the height.
#example Example 3: From the surface to the volume of a cube
{A cube has a surface of 2,400 square centimeters. One face has 2,400 ÷ 6 = 400, and 20 × 20 = 400. So the edge is 20, and the volume is 20 × 20 × 20 = **8,000** cubic centimeters|A cube has a surface of 600 square inches. One face has 600 ÷ 6 = 100, and 10 × 10 = 100. So the edge is 10, and the volume is 10 × 10 × 10 = **1,000** cubic inches}.
#example Example 4: Changes in percent
A box of 200 cubic units gets 10% longer and 50% lower. Longer: 200 × 1.1 = 220. Lower: 220 × 0.5 = **110**.
#example Example 5: Two faces are known
{A box is 20 meters long. Its top has 200 square meters, and its front has 300. The width is 200 ÷ 20 = 10, and the height is 300 ÷ 20 = 15. The volume is 20 × 10 × 15 = **3,000** cubic meters|A box is 25 feet long. Its top has 250 square feet, and its front has 200. The width is 250 ÷ 25 = 10, and the height is 200 ÷ 25 = 8. The volume is 25 × 10 × 8 = **2,000** cubic feet}.
#example Example 6: Pour the water
{A box of 50 by 20 by 10 centimeters is full of water. It is poured into an empty tank with a bottom of 40 by 50 centimeters. How high does the water stand?
1. The water: 50 × 20 × 10 = 10,000 cubic centimeters.
2. The bottom of the tank: 40 × 50 = 2,000.
3. 10,000 ÷ 2,000 = **5** centimeters.|A box of 20 by 10 by 12 inches is full of water. It is poured into an empty tank with a bottom of 30 by 20 inches. How high does the water stand?
1. The water: 20 × 10 × 12 = 2,400 cubic inches.
2. The bottom of the tank: 30 × 20 = 600.
3. 2,400 ÷ 600 = **4** inches.}
#watch Watch out
Surface is measured in square units, volume in cubic units. Do not mix them.
#check Check yourself
Multiply your three edges once more. Do you get the volume?
#sum Remember
- Volume = length × width × height.
- Missing edge = volume ÷ the product of the other two.
- Water keeps its volume when it is poured.`,
}, {
  ua: { "Example 1: Base and height": fig([[[[0, 0], [10, 0], [13, 6], [3, 6]], 0]], [L([0, 0], [10, 0], "10", "s"), L([3, 6], [3, 0], "6", "e", true)], { rt: [[[3, 0], [10, 0], [3, 6]]] }) },
  ap: { "Example 3: Two bases, one area": fig([[[[0, 0], [10, 0], [15.29, 6], [5.29, 6]], 0]], [L([0, 0], [10, 0], "10", "s"), L([10, 6], [10, 0], "6", "e", true), L([0, 0], [5.29, 6], "8", "w")], { rt: [[[10, 6], [5.29, 6], [10, 0]]] }) },
  ut: { "Example 1: Base and height": fig([[[[0, 0], [12, 0], [4, 5]], 0]], [L([0, 0], [12, 0], "12", "s"), L([4, 5], [4, 0], "5", "e", true)], { rt: [[[4, 0], [12, 0], [4, 5]]] }) },
  at: { "Example 4: A right triangle": fig([[[[0, 0], [8, 0], [0, 6]], 0]], [L([0, 0], [8, 0], "8", "s"), L([0, 0], [0, 6], "6", "w"), L([0, 6], [8, 0], "10", "n")], { rt: [[[0, 0], [8, 0], [0, 6]]] }) },
  uz: { "Example 1: Two equal trapezoids": fig([[[[0, 0], [10, 0], [8, 5], [2, 5]], 0], [[[10, 0], [16, 0], [18, 5], [8, 5]], 1]], [L([0, 0], [10, 0], "10", "s"), L([10, 0], [16, 0], "6", "s"), L([2, 5], [2, 0], "5", "e", true)]), "Example 5: From one triangle to the whole": fig([[[[0, 0], [20, 0], [5, 12]], 0], [[[20, 0], [35, 12], [5, 12]], 1]], [L([0, 0], [20, 0], "20", "s"), L([5, 12], [35, 12], "30", "n")]) },
  tz: { "Example 2: Find the height": fig([[[[0, 0], [14, 0], [9, 7], [3, 7]], 0]], [L([0, 0], [14, 0], "14", "s"), L([3, 7], [9, 7], "6", "n"), L([3, 7], [3, 0], "?", "e", true)], { rt: [[[3, 0], [14, 0], [3, 7]]] }) },
  ca: { "Example 1: A house": fig([[[[0, 0], [20, 0], [20, 10], [0, 10]], 0], [[[0, 10], [20, 10], [10, 16]], 1]], [L([0, 0], [20, 0], "20", "s"), L([0, 0], [0, 10], "10", "w"), L([10, 16], [10, 10], "6", "e", true)]) },
  cb: { "Example 1: A triangle is cut out": fig([[[[0, 0], [20, 0], [20, 12], [0, 12]], 0], [[[0, 12], [20, 12], [10, 7]], 2]], [L([0, 0], [20, 0], "20", "s"), L([0, 0], [0, 12], "12", "w"), L([10, 12], [10, 7], "5", "e", true)]) },
  cp: { "Example 1: A triangle": { kind: "quad4", x: 6, y: 5, pts: [], loop: [[-3, -2], [5, -2], [1, 4]] } },
  wc: { "Example 3: A floor in two parts": fig([[[[0, 0], [30, 0], [30, 12], [10, 12], [10, 20], [0, 20]], 0]], [L([0, 0], [30, 0], "30", "s"), L([0, 0], [0, 20], "20", "w"), L([0, 20], [10, 20], "10", "n"), L([30, 0], [30, 12], "12", "e")], { cuts: [[[10, 0], [10, 12]]] }) },
  ne: { "Example 1: Name the solid": fig([[[[0, 0], [6, 0], [6, 6], [0, 6]], 1], [[[0, 0], [6, 0], [3, -7]], 0], [[[6, 0], [6, 6], [13, 3]], 0], [[[0, 6], [6, 6], [3, 13]], 0], [[[0, 0], [0, 6], [-7, 3]], 0]], [], { net: true }) },
  vf: { "Example 1: A prism": { kind: "solid6", s: "prism", n: 6 } },
  sc: { "Example 1: A box": { kind: "prism", cols: [[10, 6]], w: 5, u: "" } },
  st: { "Example 1: A right triangle as base": { kind: "solid6", s: "wedge", b: 8, h: 6, k: 0, L: 20, lab: { b: "8", h: "6", r: "10", L: "20" } } },
  py: { "Example 1: The whole surface": { kind: "solid6", s: "spyr", b: 10, h: 12, k: 0, L: 0, lab: { b: "10", h: "12" } } },
  vc: { "Example 2: A missing edge": { kind: "prism", cols: [[10, 4.5]], w: 8, u: "", ask: "h" } },
});
