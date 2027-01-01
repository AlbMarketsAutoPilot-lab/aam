// Grade 5 Topic 11: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";
import { cm } from "./shared";
import { build } from "./vol11";

const mul = (...a: number[]) => a.reduce((x, y) => x * y, 1);
/** a × b × c = product, the product in bold (`B`) or not (`P`) */
const P = (...a: number[]) => `${a.map(cm).join(" × ")} = ${cm(mul(...a))}`, B = (...a: number[]) => `${a.map(cm).join(" × ")} = **${cm(mul(...a))}**`;
const box = (l: number, w: number, h: number, u: string): CountPic => ({ kind: "prism", cols: [[l, h]], w, u });
type U = { s: string; w: string; c: string; q: string; S: string; W: string; C: string };
const M: U = { s: "cm", w: "centimeter", c: "cubic centimeters", q: "square centimeters", S: "m", W: "meter", C: "cubic meters" }, A: U = { s: "in.", w: "inch", c: "cubic inches", q: "square inches", S: "ft", W: "foot", C: "cubic feet" };

/** 11.2.2, each version with its own numbers */
const formula = (u: U, [l, w, h]: number[], [b, H]: number[], e: number, [e2, l2, w2]: number[], [k, v, a1, a2]: number[]) => lesson(`
# Length × width × height
You do not need to see the cubes. The length and the width tell you how many cubes lie in one layer. The height tells you how many layers there are.
Volume = length × width × height.
This prism: ${B(l, w, h)} ${u.c}.
#example Example 1: Start with the base
The area of the base is length × width. So you can also say: volume = area of the base × height.
A prism has a base of ${b} ${u.q} and is ${H} ${u.s} tall: ${B(b, H)} ${u.c}.
#example Example 2: A cube
All the edges of a cube are equal. The edge is ${e} ${u.s}: ${B(e, e, e)} ${u.c}.
#example Example 3: Find an edge
The volume is ${cm(v)} ${u.c}. The prism is ${a1} ${u.s} long and ${a2} ${u.s} wide. How tall is it?
1. The base: ${P(a1, a2)}.
2. How many layers? ${cm(v)} ÷ ${a1 * a2} = **${k}**. It is ${k} ${u.s} tall.
#example Example 4: Two solids with the same volume
A cube has edges of ${e2} ${u.s}. A prism has the same volume. It is ${l2} ${u.s} long and ${w2} ${u.s} wide. How tall is it?
1. Volume of the cube: ${P(e2, e2, e2)}.
2. Base of the prism: ${P(l2, w2)}.
3. Height: ${cm(e2 ** 3)} ÷ ${l2 * w2} = **${e2 ** 3 / (l2 * w2)}** ${u.s}.
Do not try to keep the sum of the edges. Only the volume must stay the same.
#watch Watch out
- Lengths have ${u.w === "inch" ? "inches" : "centimeters"}, areas have ${u.q}, and volumes have ${u.c}.
- ${e} × 3 is not the volume of a cube. Use the edge three times as a factor: ${e} × ${e} × ${e}.
#check Check yourself
Put your answer back into length × width × height. Do you get the volume again?
#sum Remember
- Volume = length × width × height.
- Volume = area of the base × height.
- Missing edge = volume ÷ (the other two edges multiplied).`, { "Length × width × height": box(l, w, h, u.s) });

/** 11.3.1, each version with its own numbers */
const parts = (u: U, [a, ha, b, hb, w]: number[], [L, c]: number[], [hl, hw, H, x, y]: number[]) => lesson(`
# Cut it into prisms
This figure is not a prism, but it is made of two prisms. The dashed line shows them.
1. Left part: ${P(a, w, ha)} ${u.c}.
2. Right part: ${P(b, w, hb)} ${u.c}.
3. Add: ${cm(a * w * ha)} + ${cm(b * w * hb)} = **${cm(a * w * ha + b * w * hb)}** ${u.c}.
Each part has its own length and its own height. The width is the same for both.
#example Example 1: A label for the whole length
Sometimes a label gives the length of the whole figure: ${L} ${u.s}. One part is ${c} ${u.s} long. Then the other part is ${L} − ${c} = ${L - c} ${u.s} long. Find this number first.
#example Example 2: Work backward
You know the whole volume and one part. Subtract to get the other part. Then divide it by its length and its width to get its height.
#example Example 3: A hole
A block is ${hl} ${u.s} long, ${hw} ${u.s} wide and ${H} ${u.s} tall. A hole of ${x} ${u.s} by ${y} ${u.s} goes from the top to the bottom.
Block: ${P(hl, hw, H)}. Hole: ${P(x, y, H)}. What is left: ${cm(hl * hw * H)} − ${cm(x * y * H)} = **${cm(hl * hw * H - x * y * H)}** ${u.c}.
#example Example 4: Fill the gap
Look at the figure above again. How much is missing to make it a full prism that is ${Math.max(ha, hb)} ${u.s} tall everywhere?
1. The gap is above the low part. It is ${ha < hb ? a : b} ${u.s} long and ${w} ${u.s} wide.
2. Its height is ${Math.max(ha, hb)} − ${Math.min(ha, hb)} = ${Math.abs(ha - hb)} ${u.s}.
3. Volume of the gap: ${B(ha < hb ? a : b, w, Math.abs(ha - hb))} ${u.c}.
#watch Watch out
Do not use the greatest height for the whole figure. The low part would be too tall.
#check Check yourself
The volume of the figure must be less than the full prism around it, and greater than each of its parts.
#sum Remember
- Cut the figure into prisms that do not overlap.
- Find length, width and height of every part.
- Add the parts. Take holes away.`, { "Cut it into prisms": { kind: "prism", cols: [[a, ha], [b, hb]], w, u: u.s, parts: true } });

/** 11.4.1, each version with its own numbers */
const fill = (u: U, [l, w, h]: number[], [f, H]: number[], [V, a, b]: number[], [tl, tw, th, d]: number[]) => lesson(`
# What fills it?
The space in a room, a tank or a box is its volume. Use the lengths on the inside.
A chest is ${l} ${u.s} long, ${w} ${u.s} wide and ${h} ${u.s} tall on the inside. Its space is ${B(l, w, h)} ${u.c}.
#example Example 1: The floor is known
A hall has a floor of ${f.toLocaleString("en-US")} square ${u.W === "foot" ? "feet" : "meters"} and is ${H} ${u.S} tall. The area of the floor is already length × width. So multiply once more: ${B(f, H)} ${u.C} of air.
#example Example 2: A missing length
A cellar has ${cm(V)} ${u.C} of space. It is ${a} ${u.S} long and ${b} ${u.S} wide. ${P(a, b)} and ${cm(V)} ÷ ${a * b} = **${V / (a * b)}**. It is ${V / (a * b)} ${u.S} tall.
#example Example 3: Water in a tank
A tank is not always full. The water has the length and the width of the tank, but it has its own depth.
A tank is ${tl} ${u.s} long and ${tw} ${u.s} wide. The water is 10 ${u.s} deep: ${B(tl, tw, 10)} ${u.c} of water.
#example Example 4: Water below the top
Another tank is ${tl} ${u.s} long, ${tw} ${u.s} wide and ${th} ${u.s} tall. The water stops ${d} ${u.s} below the top. How much water is that?
1. Depth of the water: ${th} − ${d} = ${th - d} ${u.s}.
2. Volume: ${B(tl, tw, th - d)} ${u.c}.
Be careful: ${d} ${u.s} is the height of the air above the water, not the depth.
#example Example 5: The same volume, other edges
2 × 6 × 11, 3 × 4 × 11 and 1 × 12 × 11 are all 132. Boxes with different edges can have the same volume. To test a box, multiply its edges.
#watch Watch out
Read which number is an area and which one is a length. An area has the word "square".
#check Check yourself
The water cannot be more than the full tank. Work out the full tank, too, and compare.
#sum Remember
- Space inside = length × width × height.
- Floor known: area × height.
- Water: use its depth, not the height of the tank.`, { "What fills it?": box(l, w, h, u.s) });

/** 11.4.2, each version with its own numbers */
const more = (u: U, [n, a, b, c]: number[], [L, W, H, k]: number[], [pl, pw, pd, r]: number[], [sl, sw, rise]: number[], [tl, tw, th, d, m]: number[]) => lesson(`
# One step at a time
In long stories the first step is often a volume. Then see what the story does with it.
- Several equal boxes: multiply.
- Something is taken out, or is there already: subtract.
- The same amount again and again: divide.
- A price for each cubic ${u.W}: multiply.
#example Example 1: Equal boxes
${n} boxes are ${a} ${u.s} by ${b} ${u.s} by ${c} ${u.s} each. One box: ${P(a, b, c)}. All of them: ${B(n, a * b * c)} ${u.c}.
#example Example 2: Pack small boxes
A crate is ${L} ${u.s} by ${W} ${u.s} by ${H} ${u.s}. Cubes with edges of ${k} ${u.s} fill it.
Along the edges fit ${L} ÷ ${k} = ${L / k}, ${W} ÷ ${k} = ${W / k} and ${H} ÷ ${k} = ${H / k} cubes. Multiply: ${B(L / k, W / k, H / k)} cubes.
#example Example 3: How long does it take?
A pool is ${pl} ${u.S} long, ${pw} ${u.S} wide and ${pd} ${u.S} deep. A pump brings ${r} ${u.C} each hour.
The pool: ${P(pl, pw, pd)}. Time: ${cm(pl * pw * pd)} ÷ ${r} = **${pl * pw * pd / r}** hours.
#example Example 4: A stone under water
A stone lies in a tank, and the water rises by ${rise} ${u.s}. The stone pushes the water up. So it is as great as the new layer of water. The tank is ${sl} ${u.s} by ${sw} ${u.s}: ${B(sl, sw, rise)} ${u.c}.
#example Example 5: It is not empty at the start
A tank is ${tl} ${u.s} long, ${tw} ${u.s} wide and ${th} ${u.s} tall. The water is ${d} ${u.s} deep already. Every minute ${cm(m)} ${u.c} of water come in. When is it full?
1. Empty part: ${th} − ${d} = ${th - d} ${u.s} tall.
2. Its volume: ${P(tl, tw, th - d)}.
3. Time: ${cm(tl * tw * (th - d))} ÷ ${cm(m)} = **${tl * tw * (th - d) / m}** minutes.
#watch Watch out
Do not divide the volume of a crate by the volume of a small box if the small boxes do not fit along the edges.
#check Check yourself
Write a word next to every number: volume, minutes, boxes, dollars. Is the last word the one in the question?
#sum Remember
- First the volume, then the story.
- Water that is there already needs no more time.
- Estimate at the end: can this be true?`);

/** 11.5.1, each version with its own numbers */
const comp = (u: U, [a1, b1, c1]: number[], [a2, b2, c2]: number[], [l, w, h, L, W]: number[], [x, y, z, k]: number[]) => lesson(`
# Which one holds more?
A tall box does not always hold more, and a long box does not either. Work out both volumes.
- Box A is ${a1} ${u.s} by ${b1} ${u.s} by ${c1} ${u.s}: ${P(a1, b1, c1)} ${u.c}.
- Box B is ${a2} ${u.s} by ${b2} ${u.s} by ${c2} ${u.s}: ${P(a2, b2, c2)} ${u.c}.
Box ${a1 * b1 * c1 > a2 * b2 * c2 ? "A" : "B"} holds more: **${cm(Math.abs(a1 * b1 * c1 - a2 * b2 * c2))}** ${u.c} more.
#example Example 1: The same volume
A box is ${l} ${u.s} by ${w} ${u.s} by ${h} ${u.s}. Another one has the same volume and is ${L} ${u.s} by ${W} ${u.s} at the bottom. How tall is it?
${P(l, w, h)}. The other base is ${P(L, W)}. ${cm(l * w * h)} ÷ ${L * W} = **${l * w * h / (L * W)}** ${u.s}.
#example Example 2: How many times as great?
If one edge gets twice as long, the volume is 2 times as great. If two edges do, it is 2 × 2 = 4 times as great. If all three do, it is 2 × 2 × 2 = 8 times as great.
#example Example 3: Long and low, or short and tall?
A box gets twice as long, but only half as wide. Then the area of its base does not change. So only the height decides.
#example Example 4: Use this trick
Box A is ${x} ${u.s} long, ${y} ${u.s} wide and ${z} ${u.s} tall. Box B is twice as long, half as wide and ${k} ${u.s} taller. How much more does box B hold?
1. The base is the same: ${P(x, y)}.
2. Box B has ${k} ${u.s} more height: ${P(x * y, k).replace(/= ([\d,]+)$/, "= **$1**")} ${u.c} more.
You can check it with both full volumes.
#example Example 5: Two conditions
A box must hold enough, and it must fit on the shelf. Test the height first: that is quick. Then work out the volume only for the boxes that fit.
#watch Watch out
Do not compare the sums of the edges. 1 × 1 × 10 and 4 × 4 × 4 have almost the same sum, 12. But one volume is 10, and the other one is 64.
#check Check yourself
Write down both volumes before you answer.
#sum Remember
- Compare volumes, not edges.
- Same volume, other base: divide by the new base.
- Twice, 3 times …: multiply these numbers, do not add them.`);

const stairs = [[3, 2, 1, 1], [3, 2, 1, 1]], tall = [[4, 4, 4, 4, 4], [4, 4, 4, 4, 4]];
export const INTRO11 = {
  pc: lesson(`
# Fill the space with cubes
Volume is the space that a solid takes up. A cube with edges of 1 unit is a **unit cube**. Its volume is 1 cubic unit.
Fill a prism with unit cubes, without gaps. The number of cubes is its volume.
Some cubes are hidden. So do not count them one by one. Count by layers:
1. One layer of this prism has 5 × 2 = 10 cubes.
2. There are 4 layers.
3. The volume is 10 × 4 = **40** cubic units.
#example Example 1: Any direction works
You can also cut the same prism into slices from the front to the back. A front slice has 5 × 4 = 20 cubes, and there are 2 slices: 2 × 20 = 40. The volume is the same.
#example Example 2: Only a part is built
The bottom layer has 7 × 6 = 42 cubes, and one column is 8 cubes tall. That is enough to know the full prism: 42 × 8 = **336** cubic units.
How many cubes are missing? 42 cubes and 7 more in the column are there: 49. So 336 − 49 = 287 are missing.
#example Example 3: Use the same cubes again
You have 40 cubes and want layers of 8 cubes. 40 ÷ 8 = 5 layers. The prism looks different, but its volume is still 40 cubic units.
#example Example 4: The layers change
A prism has 7 layers with 25 cubes each. You take 3 cubes out of every layer, and then you put 1 full layer of 25 cubes on top. What is the volume now?
1. One layer has 25 − 3 = 22 cubes now. 7 layers have 7 × 22 = 154 cubes.
2. The new layer has all its 25 cubes: 154 + 25 = **179** cubic units.
#watch Watch out
Do not count the squares on the outside. They tell you about the faces, not about the space inside. A cube at a corner shows 3 squares, but it is only 1 cube.
#check Check yourself
Count in layers, and then again in slices. Is it the same number?
#sum Remember
- Volume = number of unit cubes.
- Cubes in one layer × number of layers.
- Hidden cubes count, too.`, { "Fill the space with cubes": build(tall).pic }),
  ir: lesson(`
# Count layer by layer
Some figures are not prisms. They look like stairs or towers. Their volume is still the number of unit cubes.
There are no gaps under the cubes. So below every cube you see there are more cubes, down to the ground.
Count these stairs from the bottom:
1. Bottom layer: 8 cubes.
2. Second layer: 4 cubes.
3. Third layer: 2 cubes.
Together: 8 + 4 + 2 = **14** cubic units.
#example Example 1: Count by columns
You can also look at the columns from above. Each row of the stairs has columns with 3, 2, 1 and 1 cubes: 7 cubes. There are 2 rows: 2 × 7 = 14. The same number again!
#example Example 2: Fill it up
How many more cubes make a full prism, 4 long, 2 wide and 3 tall? The full prism has 4 × 2 × 3 = 24 cubes. 24 − 14 = **10** cubes are missing.
#example Example 3: Take something out
A block is 10 cubes long, 6 wide and 8 tall. A tunnel 2 wide and 3 tall goes through the whole length.
Block: 10 × 6 × 8 = 480. Tunnel: 10 × 2 × 3 = 60. What is left: 480 − 60 = **420** cubic units.
#example Example 4: One more cube on every column
Put 1 more cube on top of every column of the stairs. What is the new volume?
1. How many columns are there? As many as there are cubes in the bottom layer: 8.
2. Each column gets 1 cube: 14 + 8 = **22** cubic units.
The stairs keep their form. They are only 1 cube taller everywhere.
#watch Watch out
Do not count only the cubes you can see. A tall column in the back hides nothing, but it stands on cubes that you must count.
#check Check yourself
The volume must be less than the full prism around the figure.
#sum Remember
- Go layer by layer, from the bottom to the top.
- Every column has one cube in the bottom layer.
- Missing cubes = full prism − figure.`, { "Count layer by layer": build(stairs).pic }),
  ex: lesson(`
# Write the volume as an expression
This prism is 5 cubes long, 2 wide and 4 tall. Its volume is 5 × 2 × 4.
Parentheses show how you count:
- (5 × 2) × 4: 4 layers with 5 × 2 cubes each.
- (5 × 4) × 2: 2 front slices with 5 × 4 cubes each.
- (2 × 4) × 5: 5 side slices with 2 × 4 cubes each.
All three have the value **40**. You may change the order and the groups of the factors.
#example Example 1: Which one is wrong?
(5 + 2) × 4 is wrong. A layer has 5 × 2 cubes, not 5 + 2. Two edges of a layer are multiplied.
#example Example 2: A missing factor
A prism of 462 cubes has the volume 7 × ___ × 6. Multiply what you know: 7 × 6 = 42. Then divide: 462 ÷ 42 = **11**.
#example Example 3: The prism grows
The prism above gets 3 cubes longer. Now its length is 5 + 3, and the other edges stay: (5 + 3) × 2 × 4 = 64.
#example Example 4: The prism gets smaller on two sides
A prism is 10 cubes long, 4 wide and 9 tall. The right slice and the top layer are taken away. Which expression gives what is left?
- Without the right slice the length is 10 − 1.
- Without the top layer the height is 9 − 1.
- The width is still 4.
So it is (10 − 1) × 4 × (9 − 1) = **288**.
Someone writes 10 × 4 × 9 − 4 × 9 − 10 × 4 = 284. What is wrong? The cubes at the top right edge belong to the slice AND to the layer. This expression takes them away two times.
#watch Watch out
In 5 + 3 × 2 × 4 the multiplication comes first. Without parentheses this is not the longer prism.
#check Check yourself
Work out the value of the expression and compare it with the number of cubes, layer by layer.
#sum Remember
- Volume = length × width × height, in any order.
- Parentheses show one layer or one slice.
- If an edge changes, change only this factor.`, { "Write the volume as an expression": build(tall).pic }),
  pr: formula(M, [17, 6, 9], [84, 13], 11, [12, 16, 9], [14, 1386, 11, 9]),
  wc: lesson(`
# Rows, layers, cubes
Many things are packed like cubes: in rows and in layers.
A crate has 6 rows of 13 oranges in each layer, and there are 5 layers.
1. One layer: 6 × 13 = 78 oranges.
2. All the layers: 78 × 5 = **390** oranges.
#example Example 1: How many layers?
You build a solid prism of 504 cubes. Each layer is 9 cubes long and 7 wide. 9 × 7 = 63, and 504 ÷ 63 = **8** layers.
#example Example 2: Some cubes are left over
You have 200 cubes. A layer takes 63 cubes. 200 ÷ 63 is 3, and 200 − 3 × 63 = 11 are left over. So you get 3 full layers, and 11 cubes stay in the box.
#example Example 3: Some layers are used
The crate had 5 layers of 78 oranges. 2 full layers and 20 more oranges are sold.
1. 5 − 2 = 3 layers stay: 3 × 78 = 234.
2. Take away the other 20: 234 − 20 = **214** oranges.
#example Example 4: Build two prisms
You have 500 cubes. First you build a solid prism 8 long, 5 wide and 7 tall. With all the other cubes you build a second prism. Its base is 11 long and 4 wide. How tall does it get?
1. First prism: 8 × 5 × 7 = 280 cubes.
2. Left over: 500 − 280 = 220 cubes.
3. One layer of the second prism: 11 × 4 = 44 cubes.
4. Height: 220 ÷ 44 = **5** cubes.
#watch Watch out
"2 layers are used" does not mean "2 oranges are used". Multiply by the oranges in one layer.
#check Check yourself
Go back from the answer: layers × cubes in one layer, plus what is left over. Do you get all the cubes?
#sum Remember
- First find one layer: rows × things in a row.
- All things = one layer × number of layers.
- Layers = all things ÷ one layer.`),
  cf: parts(M, [10, 4, 6, 13, 8], [22, 9], [14, 11, 5, 6, 2]),
  w1: fill(M, [46, 27, 30], [95, 7], [756, 14, 6], [110, 45, 48, 13]),
  wm: more(M, [13, 14, 11, 10], [66, 44, 33, 11], [26, 9, 2, 18], [44, 32, 6], [70, 45, 38, 16, 4950]),
  cv: comp(M, [26, 7, 11], [14, 13, 12], [18, 14, 11, 22, 9], [26, 14, 9, 4]),
};
export const INTRO11_US = {
  pr: formula(A, [18, 7, 11], [76, 14], 13, [12, 18, 8], [16, 1584, 11, 9]),
  cf: parts(A, [11, 3, 5, 14, 9], [24, 11], [13, 12, 6, 5, 3]),
  w1: fill(A, [32, 16, 19], [1250, 11], [1638, 21, 13], [31, 16, 19, 4]),
  wm: more(A, [14, 13, 9, 7], [26, 39, 52, 13], [36, 14, 5, 210], [22, 13, 3], [32, 14, 19, 8, 448]),
  cv: comp(A, [17, 7, 9], [11, 13, 8], [16, 9, 11, 12, 11], [18, 14, 7, 3]),
};
