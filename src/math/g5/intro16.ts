// Grade 5 Topic 16: the introductions (src/math/intro.ts says how they are written). Every number or word in **bold** and every
// calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { lesson } from "../intro";

type Pt = [number, number];
const shapes = (...l: Pt[][]): CountPic => ({ kind: "geoMany", items: l.map((pts, c) => ({ pts, c, ticks: true, rt: true })), letters: true, grid: true } as CountPic);
const grid = (pts: [number, number, string][], loop: Pt[]): CountPic => ({ kind: "plane", x: 10, y: 6, pts, loop } as CountPic);
const SQ: Pt[] = [[0, 0], [3, 0], [3, 3], [0, 3]], RE: Pt[] = [[0, 0], [4, 0], [4, 2], [0, 2]], RH: Pt[] = [[2, 0], [4, 1], [2, 2], [0, 1]], PG: Pt[] = [[0, 0], [3, 0], [4, 2], [1, 2]], TR: Pt[] = [[0, 0], [4, 0], [3, 2], [1, 2]];

/** 16.1.2: u = the unit, n = lengths as text */
type N = { u: string; eq: string; eqP: string; a: string; b: string; two: string; P: string; hide: string; wP: string; wd: string; w2: string; w3: string; wc: string; we: string };
const sides = (n: N) => lesson(`
# Compare the sides
A triangle has a name for its sides.
- Scalene: no two sides are equal.
- Isosceles: at least two sides are equal.
- Equilateral: all three sides are equal.
An equilateral triangle is isosceles, too, because it has at least two equal sides.
#example Example 1: Lengths can hide
${n.hide} Write all the lengths in the same way, and in one unit, before you compare.
#example Example 2: All three are equal
An equilateral triangle has sides of ${n.eq} ${n.u}. All the way around it is 3 × ${n.eq} = **${n.eqP}** ${n.u}. Go back: ${n.eqP} ÷ 3 = ${n.eq}.
#example Example 3: Two are equal
An isosceles triangle has two sides of ${n.a} ${n.u} and one of ${n.b} ${n.u}. The perimeter is ${n.a} + ${n.a} + ${n.b} = ${n.P} ${n.u}.
Go back: take the third side away, ${n.P} − ${n.b} = ${n.two}. Then share it between two equal sides: ${n.two} ÷ 2 = ${n.a}.
#example Example 4: On a grid
Side AB goes 1 right and 3 up. Side AC goes 3 right and 1 up. The same two numbers, so the two sides are equally long.
#example Example 5: How much longer?
The perimeter is ${n.wP} ${n.u}. Each of the two equal sides is ${n.wd} ${n.u} longer than the third side. How long is the third side?
1. Cut off the longer parts. There are two of them: 2 × ${n.wd} = ${n.w2}.
2. What is left: ${n.wP} − ${n.w2} = ${n.w3}. Now all three sides are equal.
3. The third side: ${n.w3} ÷ 3 = **${n.wc}** ${n.u}.
4. Each equal side: ${n.wc} + ${n.wd} = **${n.we}** ${n.u}.
#watch Watch out
Two sides are longer, not only one. So take the longer part away twice.
#check Check yourself
Add all three sides at the end. Is the sum the perimeter of the question?
#sum Remember
- Equal sides: none, at least two, or three.
- Same unit, same way of writing.
- The perimeter is the sum of all three sides.`, { "Compare the sides": { kind: "geoMany", items: [{ pts: [[0, 0], [4, 0], [1, 3]], c: 0, ticks: true }, { pts: [[0, 0], [2, 0], [1, 3]], c: 1, ticks: true }], letters: true } as CountPic });

export const INTRO16 = {
  aa: lesson(`
# The three angles make 180°
Name a triangle by its largest angle.
- Acute: all three angles are smaller than 90°.
- Right: one angle is exactly 90°.
- Obtuse: one angle is larger than 90°.
All three angles together are always 180°.
#example Example 1: The third angle
Two angles are 100° and 13°. Together: 113°. The third one is 180 − 113 = **67** degrees. The largest angle is 100°, so the triangle is obtuse.
#example Example 2: Do not stop at two angles
Two angles are 11° and 13°. Both are small. Is the triangle acute? No! The third one is 180 − 24 = **156** degrees. It is obtuse.
#example Example 3: Equal parts
The second angle is 2 times the first, and the third is 3 times the first. 1 + 2 + 3 = 6 equal parts make 180°. One part is 180 ÷ 6 = 30°. The angles are 30°, 60°, and 90°: a right triangle.
#example Example 4: A right angle on the grid
From A, one side goes 3 right and 1 up. The other side goes 1 left and 3 up. The same two numbers trade places, and one of them turns around. That makes a square corner.
#example Example 5: How much larger?
One angle is 13°. One of the other two is 11° larger than the other one. How large are they?
1. Together they have 180 − 13 = 167 degrees.
2. Take the 11 away: 167 − 11 = 156. Now both are equal.
3. 156 ÷ 2 = **78** degrees: that is the smaller one.
4. 78 + 11 = **89** degrees: that is the larger one.
#watch Watch out
Half of 167 is not one of the angles. They are not equal.
#check Check yourself
Add all three angles: 13 + 78 + 89 = 180. That is right.
#sum Remember
- The three angles make 180°.
- The largest angle gives the name.
- Take the difference away first, and then share.`, { "The three angles make 180°": { kind: "geoMany", items: [{ pts: [[0, 0], [4, 0], [1, 3]], c: 0, rt: true }, { pts: [[0, 0], [4, 0], [0, 3]], c: 1, rt: true }, { pts: [[1, 0], [3, 0], [0, 2]], c: 2, rt: true }], letters: true } as CountPic }),
  ss: sides({ u: "centimeters", eq: "20.3", eqP: "60.9", a: "20.2", b: "13.4", two: "40.4", P: "53.8", hide: "1.3 and 1.30 are the same length. So are 1.3 m and 130 cm.", wP: "70.3", wd: "13.1", w2: "26.2", w3: "44.1", wc: "14.7", we: "27.8" }),
  ct: lesson(`
# Two names at once
Every triangle has a name for its angles: acute, right, or obtuse. And it has a name for its sides: scalene or isosceles. If all three sides are equal, we say equilateral.
Equal angles and equal sides go together: across from two equal sides there are two equal angles.
#example Example 1: From the angles
Two angles are 11° and 11°. The third one is 180 − 22 = **158** degrees. One angle is larger than 90°, and two are equal: obtuse and isosceles.
#example Example 2: From the sides
All three sides are equal. Then all three angles are equal: 180 ÷ 3 = 60 degrees. So an equilateral triangle is always acute.
#example Example 3: What can the others be?
One angle of an isosceles triangle is 100°. The others must be equal, because 100 + 100 is too much. 180 − 100 = 80, and 80 ÷ 2 = 40. They are 40° and 40°.
If one angle is 50°, there are two ways: 50°, 50°, 80° or 50°, 65°, 65°.
#example Example 4: Equal parts
The third angle is 18 times as large as each of the two equal angles. How large is it?
1. Count the parts: 1 + 1 + 18 = 20 equal parts.
2. One part: 180 ÷ 20 = 9 degrees. That is each of the equal angles.
3. The third angle: 18 × 9 = **162** degrees.
And if the third angle is 6° larger than each equal angle? Take the 6 away: 180 − 6 = 174. Now there are 3 equal angles: 174 ÷ 3 = 58. So the third one is 64°.
#example Example 5: On the grid
Count right and up for each side. Equal sides have the same two numbers.
#watch Watch out
"Isosceles" tells about the sides. "Acute" tells about the angles. One name cannot take the place of the other.
#check Check yourself
Do your three angles add up to 180°? Are two of them equal, if the triangle is isosceles?
#sum Remember
- One name for the angles, one for the sides.
- Equal sides and equal angles go together.
- Two equal angles count twice.`, { "Two names at once": grid([[2, 1, "A"], [6, 1, "B"], [4, 5, "C"]], [[2, 1], [6, 1], [4, 5]]) }),
  nq: lesson(`
# From quadrilateral to square
A quadrilateral has 4 sides. Some have special names:
- Trapezoid: exactly 1 pair of parallel sides.
- Parallelogram: 2 pairs of parallel sides.
- Rectangle: a parallelogram with 4 right angles.
- Rhombus: a parallelogram with 4 equal sides.
- Square: 4 right angles and 4 equal sides.
The best name is the one that says the most.
#example Example 1: Four angles make 360°
Three angles are 100°, 100°, and 35°. Together: 235°. The fourth one is 360 − 235 = **125** degrees.
#example Example 2: What a parallelogram always has
Opposite sides are equal. Opposite angles are equal. Two angles next to each other make 180°.
If one angle is 35°, the one across from it is 35°, too. The one next to it is 180 − 35 = **145** degrees.
#example Example 3: The perimeter
A rectangle has the sides 20.4 and 30.3. All the way around: 2 × 20.4 + 2 × 30.3 = **101.4**. Go back: half of it is 50.7, and 50.7 − 20.4 = 30.3.
#example Example 4: Two angles that are not equal
In a parallelogram, angle B is 7° larger than the angle A next to it. How large are they?
1. Together they make 180°. The question does not say that. You must know it.
2. 180 − 7 = 173. Share it: 173 ÷ 2 = 86.5.
3. Angle A is **86.5** degrees, and angle B is **93.5** degrees.
And if B is 17 times as large as A? Then there are 18 equal parts: 180 ÷ 18 = 10. A is 10°, and B is 170°.
#watch Watch out
Two angles next to each other make 180°, not 90° and not 360°.
#check Check yourself
Add all four angles of your shape. Together they must make 360°.
#sum Remember
- First count the parallel sides, then look at the angles and the sides.
- Opposite: equal. Next to each other: 180° together.
- All four angles: 360°.`, { "From quadrilateral to square": shapes(TR, PG, RE, RH, SQ) }),
  cq: lesson(`
# Test one rule at a time
To sort quadrilaterals, ask three questions. Answer them one after the other:
1. How many pairs of parallel sides?
2. Are there 4 right angles?
3. Are there 4 equal sides?
A shape belongs to a group when it follows the rule. It does not matter what else it has.
#example Example 1: Squares count, too
"Find every rectangle." A rectangle needs 4 right angles. A square has 4 right angles. So every square belongs to the rectangles.
#example Example 2: Two rings
Ring 1: 4 right angles. Ring 2: 4 equal sides. A rhombus is only in Ring 2. A square is in both rings. A trapezoid is outside both of them.
#example Example 3: Angles
75°, 105°, 75°, 105°: opposite angles are equal, and two angles next to each other make 180°. So this can be a parallelogram.
#example Example 4: What is missing?
A parallelogram has one right angle. Then all its angles are right, and it is a rectangle. To be a square, it needs 4 equal sides, too.
#example Example 5: A rule with "but not"
Which shapes of the picture have 4 equal sides, but not 4 right angles?
1. First the part before "but": 4 equal sides. These are D and E.
2. Now leave out the ones with 4 right angles. E is a square. So it goes out.
3. Only D is left.
Do it in two steps, and use a pencil. In "one or the other, but not both", the shapes that have both go out.
#watch Watch out
A shape can lie on its corner and be a square. Turn your head, or count the units on the grid.
#check Check yourself
Test your rule with every shape: the ones that you took and the ones that you left.
#sum Remember
- One question after the other.
- "But not" takes shapes away.
- A square follows the rule for rectangles and the rule for rhombuses.`, { "Test one rule at a time": shapes(TR, PG, RE, RH, SQ) }),
  an: lesson(`
# One shape, many names
Start at the top and go down. Write every name that fits.
- A trapezoid: quadrilateral, trapezoid. That is all.
- A parallelogram: quadrilateral, parallelogram.
- A rectangle: quadrilateral, parallelogram, rectangle.
- A rhombus: quadrilateral, parallelogram, rhombus.
- A square: quadrilateral, parallelogram, rectangle, rhombus, square.
#example Example 1: Why does a square have so many names?
It has 2 pairs of parallel sides, so it is a parallelogram. It has 4 right angles, so it is a rectangle. It has 4 equal sides, so it is a rhombus.
#example Example 2: Names that two shapes share
A rectangle and a rhombus that are not squares: both are quadrilaterals and parallelograms. They share nothing more.
#example Example 3: How many are rectangles?
In a box there are 31 squares, 40 other rectangles, and 50 trapezoids. The squares count: 31 + 40 = **71** rectangles.
#example Example 4: Count all the names
Ben has 13 squares and 20 trapezoids. He writes every name on each shape. How many names does he write?
1. A square has 5 names: 13 × 5 = 65.
2. A trapezoid has 2 names: 20 × 2 = 40.
3. Together: 65 + 40 = **105** names.
So first ask how many names one shape of each kind has. Then multiply.
#watch Watch out
A trapezoid has exactly 1 pair of parallel sides. So it is never a parallelogram, and a parallelogram is never a trapezoid.
#check Check yourself
Did you write "quadrilateral"? Every shape with 4 sides has this name. It is easy to forget.
#sum Remember
- Go down from the top, and write every name on your way.
- A square has all the names but one.
- The names above fit all the shapes below.`, { "One shape, many names": shapes(TR, PG, RE, RH, SQ) }),
  ps: lesson(`
# Same lean, never meet
Parallel sides lean in the same way. They never meet, no matter how long you draw them. On a grid, write down the way of each side.
In the picture, AB goes 4 right and 2 up. From D to C it is 2 right and 1 up. Twice 2 right, 1 up is 4 right, 2 up. So AB and DC are parallel, and AB is twice as long.
#example Example 1: The small step
"20 right, 10 down" and "60 right, 30 down" repeat the same small step: 2 right, 1 down. So they are parallel.
#example Example 2: The way back
From B to C it is 10 right and 20 up. From C to B it is the opposite: 10 left and 20 down. The line is the same.
#example Example 3: Opposite sides
In a parallelogram, both pairs of opposite sides are parallel. In a trapezoid, exactly one pair is.
#example Example 4: Three times as long
A is at (20, 10), and B is at (22, 11). CD goes the same way, but it is 5 times as long. C is at (11, 20). Where is D?
1. From A to B: 2 right, 1 up.
2. 5 times this way: 10 right, 5 up.
3. Start at C: 11 + 10 = 21, and 20 + 5 = 25. D is at (21, 25).
#example Example 5: Come back home
AB goes 10 right. BC goes 20 up. CD goes 13 left and 5 down. Now you are 3 left and 15 up from A. So the last side, DA, goes 3 right and 15 down.
All four ways together bring you back to the start.
#watch Watch out
"2 right, 3 up" and "3 right, 2 up" are not parallel. The numbers are the same, but the lean is not.
#check Check yourself
Put a ruler along one side, and slide it to the other one. Does it fit?
#sum Remember
- Parallel: the same small step.
- Longer: multiply both numbers of the way.
- Around a shape, you always come back.`, { "Same lean, never meet": grid([[2, 1, "A"], [6, 3, "B"], [5, 5, "C"], [3, 4, "D"]], [[2, 1], [6, 3], [5, 5], [3, 4]]) }),
  dq: lesson(`
# Copy the way
How can you finish a parallelogram when three corners are there? Use the parallel sides: the way from A to D is the same as the way from B to C.
In the picture, from B to C it is 1 right and 3 up. Do the same from A (2, 1). You come to D (3, 4).
#example Example 1: The corners go around
ABCD means: A, B, C, D, one after the other, all around the shape. So D is next to C and next to A. It is across from B.
#example Example 2: Rectangle, rhombus, and square
They are parallelograms, too. So the same way works for all of them.
#example Example 3: Which name?
Join (20, 20), (30, 20), (30, 30), and (20, 30). Each side is 10 units long, and the corners are square. It is a square.
#example Example 4: What can not be drawn?
A rectangle with an angle of 80°: no, because all 4 angles must be 90°. A trapezoid with sides that are all equal: no, because then it has 2 pairs of parallel sides.
#example Example 5: Find the corner and move the shape
A (20, 20), B (30, 21), and C (34, 30) are three corners of a parallelogram. The whole shape moves 11 right and 10 down. Where is D now?
1. From B to C: 4 right and 9 up.
2. The same from A: 20 + 4 = 24, and 20 + 9 = 29. So D is at (24, 29).
3. Move D: 24 + 11 = 35, and 29 − 10 = 19. Now D is at (35, 19).
You can also move A, B, and C first, and then find D. You come to the same point.
#watch Watch out
Do not go from C the way from B to C. Start at A.
#check Check yourself
Is the way from A to B the same as the way from D to C? Then your corner is right.
#sum Remember
- From A to D is the same as from B to C.
- The letters go around the shape.
- When a shape moves, every corner moves in the same way.`, { "Copy the way": grid([[2, 1, "A"], [7, 2, "B"], [8, 5, "C"], [3, 4, "D"]], [[2, 1], [7, 2], [8, 5], [3, 4]]) }),
  rl: lesson(`
# A tree of shapes
Quadrilaterals split into kinds, and the kinds split again. Think of a family tree:
- At the top: quadrilaterals.
- Below: trapezoids and parallelograms.
- Below the parallelograms: rectangles and rhombuses.
- At the bottom: squares. They are rectangles and rhombuses at the same time.
What is true for a shape is true for all the kinds below it.
#example Example 1: Always, sometimes, never
- A square is always a rhombus.
- A rhombus is sometimes a square.
- A trapezoid is never a parallelogram.
#example Example 2: Down, not up
In a rhombus, the lines between opposite corners make right angles. This is true for squares, too, because every square is a rhombus. It does not have to be true for rectangles.
#example Example 3: Prove that a sentence is wrong
"Every parallelogram has right angles." One shape is enough to show that this is wrong: a parallelogram with an angle of 50°.
#example Example 4: Do not count twice
There are 90 rectangles and 80 rhombuses. 50 of them are squares, and they are in both groups. 90 + 80 = 170 counts the squares twice. So there are 170 − 50 = **120** shapes.
#example Example 5: Go back from all the shapes
There are 120 shapes. Each one is a rectangle or a rhombus. 90 are rectangles, and 50 are squares. How many are rhombuses?
1. Not rectangles: 120 − 90 = 30. These are rhombuses, but not squares.
2. The squares are rhombuses, too: 30 + 50 = **80**.
Many people stop at 30. But every square is a rhombus!
#watch Watch out
"All squares are rectangles" is true. "All rectangles are squares" is not. The order of the words matters.
#check Check yourself
Draw two rings that overlap. Write the squares in the middle, and add all the parts.
#sum Remember
- Every shape is a kind of the shapes above it.
- One shape that does not fit proves that "every" is wrong.
- Squares belong to both groups: do not count them twice.`, { "A tree of shapes": { kind: "tree", nodes: [["Quadrilateral", 150, 0], ["Trapezoid", 64, 1], ["Parallelogram", 236, 1], ["Rectangle", 176, 2], ["Rhombus", 300, 2], ["Square", 236, 3]], links: [[0, 1], [0, 2], [2, 3], [2, 4], [3, 5], [4, 5]] } as unknown as CountPic }),
  ra: lesson(`
# Say it and prove it
"I think so" is not a proof. An argument needs a reason that is always enough. To prove a name, show what the name needs:
- Parallelogram: 2 pairs of parallel sides.
- Rectangle: 4 right angles.
- Rhombus: 4 equal sides.
- Square: 4 right angles and 4 equal sides.
#example Example 1: Is this enough?
"It has 4 equal sides, so it is a square." No: a rhombus has 4 equal sides, too. Something is missing: the right angles.
#example Example 2: Only when
When is a rhombus a rectangle? Only with 4 right angles. Then it is a square.
#example Example 3: One right angle does it
A parallelogram has one right angle. The one next to it is 180 − 90 = 90 degrees. So all of them are right, and it is a rectangle.
#example Example 4: Not one and not the other
There are 90 parallelograms. 50 are rectangles, 30 are rhombuses, and 20 are both. Rectangles or rhombuses: 50 + 30 − 20 = 60. So 90 − 60 = **30** are neither.
#example Example 5: Prove it first, then work it out
A rhombus has one right angle and a perimeter of 80 units. What is its area?
1. A rhombus is a parallelogram. One right angle makes all 4 angles right.
2. 4 equal sides and 4 right angles: it is a square.
3. One side: 80 ÷ 4 = 20 units.
4. The area: 20 × 20 = **400** square units.
Without the proof you would not know that you may multiply the two sides. In a rhombus without right angles, this is not the area!
#watch Watch out
One example can show that "every" is wrong. But one example cannot prove that "every" is right.
#check Check yourself
Try to find a shape that has your reason, but not your name. If there is none, your argument is good.
#sum Remember
- Say the name, and say what it needs.
- To prove that something is wrong, show one shape.
- First prove what it is, and then work it out.`, { "Say it and prove it": shapes(PG, RE, RH, SQ) }),
};
export const INTRO16_US = {
  ss: sides({ u: "inches", eq: "20 1/4", eqP: "60 3/4", a: "20 1/2", b: "13 1/4", two: "41", P: "54 1/4", hide: "1 1/2 and 1 2/4 are the same length. So are 1 1/2 ft and 18 in.", wP: "71 1/4", wd: "13 1/2", w2: "27", w3: "44 1/4", wc: "14 3/4", we: "28 1/4" }),
};
