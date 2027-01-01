// Grade 8 Topic 8: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). The
// solids here have other sizes than those of the questions, so that no answer stands here.
import type { CountPic } from "../../render/art-count";
import type { RSol } from "../../render/art-solid";
import { intros } from "./build";

const so = (s: RSol["s"], r: number, h: number | undefined, t: RSol["t"], more: Partial<RSol> = {}): CountPic => ({ kind: "rsol", s, r, ...(h !== undefined ? { h } : {}), t, ...more } as CountPic);

export const INTRO8 = intros({
  cy: `
# Two circles and a rectangle
Unroll a cylinder, and you get its net: two equal circles, the **bases**, and one rectangle, the **curved side**. The rectangle is as long as the circumference of the base, and as wide as the cylinder is high.
- Both bases: 2 × π × r².
- Curved side: 2 × π × r × h.
#example Example 1: The rectangle in the net
The radius is 1, and the height is 2, as in the picture. One side of the rectangle is 2, and the other one is the circumference: 2 × π × 1 = 2π.
#example Example 2: The whole surface
{A cylinder has a radius of 25 cm and a height of 30 cm.
1. Both bases: 2 × π × 25² = 1,250π.
2. Curved side: 2 × π × 25 × 30 = 1,500π.
3. Together: 2,750π cm². That is the exact answer.
4. With 3.14 for π: 2,750 × 3.14 = 8,635 cm².|A cylinder has a radius of 30 in. and a height of 20 in.
1. Both bases: 2 × π × 30² = 1,800π.
2. Curved side: 2 × π × 30 × 20 = 1,200π.
3. Together: 3,000π in.². That is the exact answer.
4. With 3.14 for π: 3,000 × 3.14 = 9,420 in.².}
#example Example 3: Only the curved side
{A label goes once around a can, but not over the top or the bottom. With r = 25 cm and h = 30 cm, it is 1,500π cm².|A label goes once around a can, but not over the top or the bottom. With r = 30 in. and h = 20 in., it is 1,200π in.².}
#example Example 4: No lid
{An open tank has only one base. With r = 25 cm and h = 30 cm: 625π + 1,500π = 2,125π cm².|An open tank has only one base. With r = 30 in. and h = 20 in.: 900π + 1,200π = 2,100π in.².}
#example Example 5: The diameter is given
{Divide it by 2 first. A diameter of 50 cm means a radius of 25 cm.|Divide it by 2 first. A diameter of 60 in. means a radius of 30 in.}
#example Example 6: Find the height
{The surface is 2,750π cm², and the radius is 25 cm. Take the two bases away: 2,750π − 1,250π = 1,500π. Divide by 2 × 25 = 50: the height is 30 cm.|The surface is 3,000π in.², and the radius is 30 in. Take the two bases away: 3,000π − 1,800π = 1,200π. Divide by 2 × 30 = 60: the height is 20 in.}
#example Example 7: From the curved side to the whole surface
{The curved side of a cylinder has an area of 1,100π cm². The cylinder is 22 cm high. How large is its whole surface?
1. 2 × π × r × 22 = 1,100π, so 44 × r = 1,100 and r = 25.
2. Both bases: 2 × π × 25² = 1,250π.
3. Together: 1,100π + 1,250π = 2,350π.
The whole surface is **2,350π cm²**.|The curved side of a cylinder has an area of 1,320π in.². The cylinder is 22 in. high. How large is its whole surface?
1. 2 × π × r × 22 = 1,320π, so 44 × r = 1,320 and r = 30.
2. Both bases: 2 × π × 30² = 1,800π.
3. Together: 1,320π + 1,800π = 3,120π.
The whole surface is **3,120π in.²**.}
#watch Watch out
Square the radius only for the bases. The curved side is a rectangle.
#check Check yourself
How many circles can you touch: two, one, or none?
#sum Remember
- Surface area of a cylinder: 2 × π × r² + 2 × π × r × h.
- Areas have square units.
- Diameter given? Halve it first.`,
  co: `
# A circle and a curved side
A cone has one base, a circle, and one curved side. The **slanted side** l runs from the edge of the base to the tip. The height h goes straight up from the center.
- Base: π × r².
- Curved side: π × r × l.
#example Example 1: Radius, height, slanted side
In the picture, they make a right triangle: 3² + 4² = 5². So r² + h² = l². The slanted side is always the longest of the three.
#example Example 2: The whole surface
{A cone has a radius of 20 cm and a slanted side of 50 cm. Base: π × 20² = 400π. Curved side: π × 20 × 50 = 1,000π. Together: 1,400π cm². With 3.14: 1,400 × 3.14 = 4,396 cm².|A cone has a radius of 30 in. and a slanted side of 70 in. Base: π × 30² = 900π. Curved side: π × 30 × 70 = 2,100π. Together: 3,000π in.². With 3.14: 3,000 × 3.14 = 9,420 in.².}
#example Example 3: No base
{A paper hat is open at the bottom. With a radius of 11 cm and a slanted side of 40 cm, it has only the curved side: π × 11 × 40 = 440π cm².|A paper hat is open at the bottom. With a radius of 9 in. and a slanted side of 30 in., it has only the curved side: π × 9 × 30 = 270π in.².}
#example Example 4: The height is given
{The radius is 11 cm, and the height is 60 cm. First find the slanted side: 11² + 60² = 121 + 3,600 = 3,721, and √3,721 = 61. Base 121π and curved side 671π make 792π cm².|The radius is 16 in., and the height is 63 in. First find the slanted side: 16² + 63² = 256 + 3,969 = 4,225, and √4,225 = 65. Base 256π and curved side 1,040π make 1,296π in.².}
#example Example 5: Back to the height
{The surface is 792π cm², and the radius is 11 cm. Take the base away: 792π − 121π = 671π. Divide by 11: the slanted side is 61. Then 61² − 11² = 3,600, so the height is 60 cm.|The surface is 1,296π in.², and the radius is 16 in. Take the base away: 1,296π − 256π = 1,040π. Divide by 16: the slanted side is 65. Then 65² − 16² = 3,969, so the height is 63 in.}
#example Example 6: A cone on a cylinder
Count only what you can see: the bottom of the cylinder, its curved side, and the curved side of the cone. The circle between the two parts is hidden.
#example Example 7: Start with the circumference
{The base of a cone has a circumference of 26π cm. The cone is 84 cm high. How large is its whole surface?
1. 2 × π × r = 26π, so r = 13.
2. 13² + 84² = 169 + 7,056 = 7,225, and √7,225 = 85. That is the slanted side.
3. Base: π × 13² = 169π. Curved side: π × 13 × 85 = 1,105π.
4. Together: 1,274π.
The surface is **1,274π cm²**.|The base of a cone has a circumference of 18π in. The cone is 40 in. high. How large is its whole surface?
1. 2 × π × r = 18π, so r = 9.
2. 9² + 40² = 81 + 1,600 = 1,681, and √1,681 = 41. That is the slanted side.
3. Base: π × 9² = 81π. Curved side: π × 9 × 41 = 369π.
4. Together: 450π.
The surface is **450π in.²**.}
#watch Watch out
Use l for the curved side, not h. If only h is given, find l first.
#check Check yourself
Is your slanted side longer than the radius, and longer than the height?
#sum Remember
- Surface area of a cone: π × r² + π × r × l.
- r² + h² = l².
- A hat or a paper cup has no base.`,
  sp: `
# Four circles
All points on a **sphere** have the same distance from its center: the radius r. Its surface is exactly as large as four circles with the same radius: 4 × π × r².
#example Example 1: From the radius
{A sphere has a radius of 25 cm. 4 × π × 25² = 2,500π cm². With 3.14: 2,500 × 3.14 = 7,850 cm².|A sphere has a radius of 30 in. 4 × π × 30² = 3,600π in.². With 3.14: 3,600 × 3.14 = 11,304 in.².}
#example Example 2: From the diameter
{The diameter is 50 cm. Halve it first: the radius is 25 cm.|The diameter is 60 in. Halve it first: the radius is 30 in.}
#example Example 3: From the largest circle
{Once around the sphere, it is 50π cm. 2 × π × r = 50π, so r is 25 cm.|Once around the sphere, it is 60π in. 2 × π × r = 60π, so r is 30 in.}
#example Example 4: Half a sphere
{In the picture, you see half a sphere. Its curved side is two circles: 2 × π × 25² = 1,250π. With the flat side, it is three circles: 1,875π cm².|In the picture, you see half a sphere. Its curved side is two circles: 2 × π × 30² = 1,800π. With the flat side, it is three circles: 2,700π in.².}
#example Example 5: Back to the radius
{The surface is 6,400π cm². Divide by 4: r² = 1,600. So r = 40 cm.|The surface is 8,100π in.². Divide by 4: r² = 2,025. So r = 45 in.}
#example Example 6: A longer radius
If the radius gets 6 times as long, the surface gets 6² = 36 times as large, because the radius is squared.
#example Example 7: A sphere and a cylinder
{A cylinder has a radius of 50 cm and a height of 14 cm. A sphere has the same surface area. How long is the radius of the sphere?
1. Bases of the cylinder: 2 × π × 50² = 5,000π. Curved side: 2 × π × 50 × 14 = 1,400π.
2. Together: 6,400π.
3. The sphere has 4 × π × r² = 6,400π, so r² = 1,600.
4. r = **40 cm**.|A cylinder has a radius of 25 in. and a height of 73 in. A sphere has the same surface area. How long is the radius of the sphere?
1. Bases of the cylinder: 2 × π × 25² = 1,250π. Curved side: 2 × π × 25 × 73 = 3,650π.
2. Together: 4,900π.
3. The sphere has 4 × π × r² = 4,900π, so r² = 1,225.
4. r = **35 in.**}
#watch Watch out
r² is r × r, not 2 × r. Square first, then multiply by 4.
#check Check yourself
Think of an orange. Its peel covers about four circles that are as large as its cut.
#sum Remember
- Surface area of a sphere: 4 × π × r².
- Half a sphere: two circles, and one more with its flat side.
- To find r: divide by 4, then take the square root.`,
  cv: `
# Base times height
The volume of a cylinder is found like the volume of a prism: area of the base times height. The base is a circle, so V = π × r² × h.
#example Example 1: In terms of π
{In the picture, the radius is 25 cm, and the height is 40 cm. 25² = 625, and 625 × 40 = 25,000. The volume is 25,000π cm³.|In the picture, the radius is 25 in., and the height is 40 in. 25² = 625, and 625 × 40 = 25,000. The volume is 25,000π in.³.}
#example Example 2: With 3.14
{25,000 × 3.14 = 78,500 cm³. Multiply by 3.14 at the very end, so there is less to calculate.|25,000 × 3.14 = 78,500 in.³. Multiply by 3.14 at the very end, so there is less to calculate.}
#example Example 3: Find the height
{The volume is 18,000π cm³, and the radius is 30 cm. The base is 900π. 18,000 ÷ 900 = 20, so the height is 20 cm.|The volume is 12,500π in.³, and the radius is 25 in. The base is 625π. 12,500 ÷ 625 = 20, so the height is 20 in.}
#example Example 4: A pipe
{The outer radius is 25 cm, the radius of the hole is 20 cm, and the pipe is 30 cm long. Whole cylinder: 18,750π. Hole: 12,000π. The material is 18,750π − 12,000π = 6,750π cm³.|The outer radius is 30 in., the radius of the hole is 20 in., and the pipe is 10 in. long. Whole cylinder: 9,000π. Hole: 4,000π. The material is 9,000π − 4,000π = 5,000π in.³.}
#example Example 5: Pour it into another glass
The volume stays the same. Divide it by the new base to find the new height. A wider glass makes the water lower.
#example Example 6: Longer sides
A radius 6 times as long makes the volume 6 × 6 = 36 times as large. A height 6 times as long makes it only 6 times as large.
#example Example 7: Stones in a tank
{A tank is a cylinder with a radius of 30 cm. The water stands 40 cm high. Four equal stones are put in, and then it stands 42 cm high. What is the volume of one stone?
1. The water rises by 42 − 40 = 2 cm.
2. The stones push up a cylinder of water: π × 30² × 2 = 1,800π.
3. That is for four stones: 1,800π ÷ 4 = 450π.
One stone has a volume of **450π cm³**.|A tank is a cylinder with a radius of 20 in. The water stands 15 in. high. Five equal stones are put in, and then it stands 18 in. high. What is the volume of one stone?
1. The water rises by 18 − 15 = 3 in.
2. The stones push up a cylinder of water: π × 20² × 3 = 1,200π.
3. That is for five stones: 1,200π ÷ 5 = 240π.
One stone has a volume of **240π in.³**.}
#watch Watch out
Square the radius before you multiply by the height. And do not use the diameter.
#check Check yourself
A volume has cubic units, an area has square units.
#sum Remember
- Volume of a cylinder: π × r² × h.
- Height = volume ÷ base.
- The radius counts twice, the height once.`,
  kv: `
# One third of the cylinder
Put a cone into a cylinder with the same base and the same height. The cone fills exactly **one third** of it. So the volume of a cone is 1/3 × π × r² × h.
#example Example 1: From the cylinder to the cone
{In the picture, the cylinder has a volume of 18,000π cm³. The cone in it has one third of this: 6,000π cm³. Around the cone, 12,000π cm³ are left.|In the picture, the cylinder has a volume of 18,000π in.³. The cone in it has one third of this: 6,000π in.³. Around the cone, 12,000π in.³ are left.}
#example Example 2: Radius and height
{The radius is 30 cm, and the height is 20 cm. 30² × 20 = 18,000, and 18,000 ÷ 3 = 6,000. So it is 6,000π cm³. With 3.14: 18,840 cm³.|The radius is 24 in., and the height is 25 in. 24² × 25 = 14,400, and 14,400 ÷ 3 = 4,800. So it is 4,800π in.³. With 3.14: 15,072 in.³.}
#example Example 3: The slanted side is given
{The radius is 11 cm, and the slanted side is 61 cm. 61² − 11² = 3,600, so the height is 60 cm. 11² × 60 ÷ 3 = 2,420. The volume is 2,420π cm³.|The radius is 16 in., and the slanted side is 65 in. 65² − 16² = 3,969, so the height is 63 in. 16² × 63 ÷ 3 = 5,376. The volume is 5,376π in.³.}
#example Example 4: Back to the radius
{The volume is 6,000π cm³, and the height is 20 cm. Three times the volume is 18,000π. 18,000 ÷ 20 = 900, and √900 = 30. So the radius is 30 cm.|The volume is 4,800π in.³, and the height is 25 in. Three times the volume is 14,400π. 14,400 ÷ 25 = 576, and √576 = 24. So the radius is 24 in.}
#example Example 5: How many cones fill a cylinder?
With the same base and the same height, it is three. If the cone has half of the radius, its base is only one fourth as large. Then you need 3 × 4 = 12 cones.
#example Example 6: A cone on a cylinder
Find both volumes, and add them. Only the cone gets the factor 1/3.
#example Example 7: From the curved side to the volume
{The curved side of a cone has an area of 1,105π cm², and the radius is 13 cm. What is the volume?
1. π × 13 × l = 1,105π, so the slanted side is 1,105 ÷ 13 = 85.
2. 85² − 13² = 7,225 − 169 = 7,056, and √7,056 = 84. That is the height.
3. 13² × 84 ÷ 3 = 4,732.
The volume is **4,732π cm³**.|The curved side of a cone has an area of 369π in.², and the radius is 9 in. What is the volume?
1. π × 9 × l = 369π, so the slanted side is 369 ÷ 9 = 41.
2. 41² − 9² = 1,681 − 81 = 1,600, and √1,600 = 40. That is the height.
3. 9² × 40 ÷ 3 = 1,080.
The volume is **1,080π in.³**.}
#watch Watch out
The volume needs the height, not the slanted side.
#check Check yourself
Your cone must be much smaller than the cylinder around it.
#sum Remember
- Volume of a cone: 1/3 × π × r² × h.
- Cylinder = 3 cones with the same base and height.
- Slanted side given? Find the height first.`,
  sv: `
# Four thirds of r cubed
The volume of a **sphere** is 4/3 × π × r³. Multiply the radius by itself three times first: r³ = r × r × r. Then multiply by 4, and divide by 3.
#example Example 1: In terms of π
{In the picture, the radius is 30 cm. 30³ = 27,000. 27,000 × 4 = 108,000, and 108,000 ÷ 3 = 36,000. So the volume is 36,000π cm³.|In the picture, the radius is 30 in. 30³ = 27,000. 27,000 × 4 = 108,000, and 108,000 ÷ 3 = 36,000. So the volume is 36,000π in.³.}
#example Example 2: With 3.14
{36,000 × 3.14 = 113,040 cm³.|36,000 × 3.14 = 113,040 in.³.}
#example Example 3: To the nearest tenth
{The radius is 20 cm. 4 × 3.14 × 8,000 = 100,480. 100,480 ÷ 3 is about 33,493.3 cm³.|The radius is 20 in. 4 × 3.14 × 8,000 = 100,480. 100,480 ÷ 3 is about 33,493.3 in.³.}
#example Example 4: Half a sphere
{Take half of it, or use the factor 2/3. With a radius of 30 cm, it is 18,000π cm³.|Take half of it, or use the factor 2/3. With a radius of 30 in., it is 18,000π in.³.}
#example Example 5: Back to the radius
{The volume is 36,000π cm³. Divide by 4, and multiply by 3: 36,000 ÷ 4 × 3 = 27,000. The number that gives 27,000 as a cube is 30. So r = 30 cm.|The volume is 18,432π in.³. Divide by 4, and multiply by 3: 18,432 ÷ 4 × 3 = 13,824. The number that gives 13,824 as a cube is 24. So r = 24 in.}
#example Example 6: Melt a large ball
A radius 10 times as long makes the volume 10 × 10 × 10 = 1,000 times as large. So one large ball makes 1,000 small ones.
#example Example 7: A hollow ball
{A hollow ball has an outer diameter of 50 cm. Its wall is 15 cm thick. How much material is it?
1. The outer radius is 50 ÷ 2 = 25 cm. The inner radius is 25 − 15 = 10 cm.
2. 25³ − 10³ = 15,625 − 1,000 = 14,625.
3. 14,625 × 4 = 58,500, and 58,500 ÷ 3 = 19,500.
It is **19,500π cm³**.|A hollow ball has an outer diameter of 44 in. Its wall is 12 in. thick. How much material is it?
1. The outer radius is 44 ÷ 2 = 22 in. The inner radius is 22 − 12 = 10 in.
2. 22³ − 10³ = 10,648 − 1,000 = 9,648.
3. 9,648 × 4 = 38,592, and 38,592 ÷ 3 = 12,864.
It is **12,864π in.³**.}
#watch Watch out
r³ is not 3 × r. And do not mix up the formulas: 4 × π × r² is the surface, 4/3 × π × r³ is the volume.
#check Check yourself
The sphere must be smaller than the cube around it, and larger than half of this cube.
#sum Remember
- Volume of a sphere: 4/3 × π × r³.
- Half a sphere: 2/3 × π × r³.
- The radius counts three times.`,
}, {
  cy: { "Example 1: The rectangle in the net": so("net", 1, 2, { r: "1", h: "2" }) },
  co: { "Example 1: Radius, height, slanted side": so("cone", 3, 4, { r: "3", h: "4", l: "5" }) },
  sp: { "Example 4: Half a sphere": so("hemi", 1, undefined, { r: "r" }) },
  cv: { "Example 1: In terms of π": so("cyl", 25, 40, { r: "25", h: "40" }) },
  kv: { "Example 1: From the cylinder to the cone": so("incyl", 3, 4, { r: "r", h: "h" }) },
  sv: { "Example 1: In terms of π": so("ball", 30, undefined, { r: "30" }) },
});
