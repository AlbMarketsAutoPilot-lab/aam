// Grade 8 Topic 6: the introductions (src/math/intro.ts says how they are written; "{a|b}" is the Metric and the US text). Every
// number in **bold** and every calculation in signs is kept out of the chapter's own questions.
import type { CountPic } from "../../render/art-count";
import { intros } from "./build";
import type { XY } from "./pics";

/** a figure and its image */
const fig = (F: XY[], H?: XY[], n = "ABC", X = 5, Y = 4): CountPic => ({ kind: "quad4", x: X, y: Y, pts: [], figs: [{ p: F, n: [...n] }, ...(H ? [{ p: H, n: [...n].map((c) => `${c}′`), c: 1 }] : [])] } as CountPic);
type Lab = [number, number, number, string];
const angs = (p: XY[], seg: [number, number, string?][], labs: Lab[], o: object = {}): CountPic => ({ kind: "angs", p, seg, labs, ...o } as CountPic);
/** two parallel lines and a line across, with texts for the angles 1 to 8 */
const across = (t: string[]): CountPic => angs([[0, 2], [6, 2], [0, 0], [6, 0], [3.75, 2], [2.25, 0], [4.5, 3], [1.5, -1]], [[0, 1], [2, 3], [7, 6]], ([[4, 6, 0], [4, 1, 6], [4, 0, 5], [4, 5, 1], [5, 4, 2], [5, 3, 4], [5, 2, 7], [5, 7, 3]] as const).flatMap(([v, a, c], i): Lab[] => (t[i] ? [[v, a, c, t[i]]] : [])), { par: [0, 1] });
const TR: XY[] = [[0, 0], [6, 0], [2, 3.2]], T3: [number, number][] = [[0, 1], [1, 2], [2, 0]];

export const INTRO6 = intros({
  tg: `
# Slide a figure
A **translation** slides a figure. It does not turn, flip or change its size. Every corner goes the same way: so many units left or right, and so many up or down.
#example Example 1: Move every corner
In the picture, ABC goes 4 units right and 2 units up. A(−4, −1) goes to A′(0, 1). B and C go exactly the same way. The image is written A′B′C′: you say "A prime".
#example Example 2: x and y
- Right: x gets greater. Left: x gets smaller.
- Up: y gets greater. Down: y gets smaller.
From (−4, −1), 4 right and 2 up means: −4 + 4 = 0 and −1 + 2 = 1.
#example Example 3: Count from the corner
Count the spaces between the points, not the lines that you touch. Put your finger on the corner. The first step ends on the next line of the grid.
#example Example 4: Go back
An image was made by 4 right and 2 up. Where was the corner before? Go 4 left and 2 down. The way back uses the opposite directions.
#example Example 5: Find a wrong corner
Check the move of each corner. If three corners went 4 right and 2 up, but one went 4 right and 1 up, this one is drawn wrong.
#example Example 6: The shape stays
Lay the image on the figure: they fit exactly. All sides and all angles stay as they are.
#example Example 7: One corner lands on another one
Slide the blue triangle so that A lands exactly where C was. A is (−4, −1), and C is (−3, 1). Where does B land?
1. From A to C it is 1 right and 2 up.
2. Every corner goes this way.
3. B(−2, −1) goes to (−2 + 1, −1 + 2), and that is **(−1, 1)**.
#watch Watch out
Do not mix up the numbers: "4 right, 2 up" is not "2 right, 4 up".
#check Check yourself
Look at two corners. Did both go the same way?
#sum Remember
- Every corner moves in the same way.
- Left and right change x, up and down change y.
- The way back has the opposite directions.`,
  tc: `
# Translate without a picture
You do not need a graph for a translation. You can calculate the new coordinates.
#example Example 1: Left, right, up, down
P(20, −15) is translated 30 units left and 18 units up. x: 20 − 30 = −10. y: −15 + 18 = 3. So P′ is (−10, 3).
#example Example 2: Use a rule
The rule (x, y) → (x − 14, y + 25) says: subtract 14 from x, and add 25 to y. (20, −30) goes to (6, −5).
#example Example 3: Go back
P′(16, −21) is the image after 30 left and 18 up. Go back: 30 right and 18 down. 16 + 30 = 46 and −21 − 18 = −39. So P was (46, −39).
#example Example 4: Find the translation
A(13, 15) goes to A′(−20, 40). x changes by −33, and y by 25. So it is 33 left and 25 up. Every other point goes the same way: B(50, 50) goes to (17, 75).
#example Example 5: Missing coordinates
(a, −14) goes 15 right and 20 up to (−30, b). For a, go back: −30 − 15 = −45. For b, go forward: −14 + 20 = 6.
#example Example 6: In a story
A drone on a map grid flies "13 left, 16 down". On the grid, that is a translation. The drone is one point.
#example Example 7: The same translation again and again
A translation takes A(2, 9) to A′(7, 6). P(−20, 50) makes this translation 6 times in a row. Where does it end?
1. From A to A′: x changes by 5, and y by −3.
2. Six times: x changes by 30, and y by −18.
3. −20 + 30 = 10 and 50 − 18 = 32.
It ends at **(10, 32)**.
#watch Watch out
Left means minus for x, also if x is already negative: −10 − 14 = −24.
#check Check yourself
Think of the place: after a move to the left, x must be smaller.
#sum Remember
- x first, then y.
- Add or subtract the units.
- For the point before the move, go back.`,
  tw: `
# Write the move as a rule
A rule tells what happens to every point (x, y). For a translation, the rule adds one number to x and another one to y.
#example Example 1: From words to a rule
14 units right and 15 units down: (x, y) → (x + 14, y − 15).
#example Example 2: From a rule to words
(x, y) → (x − 16, y + 13): x gets smaller, so it goes 16 units left. y gets greater, so it goes 13 units up.
#example Example 3: From a point and its image
(20, 30) goes to (5, 45). x: 5 − 20 = −15. y: 45 − 30 = 15. The rule is (x, y) → (x − 15, y + 15). Always take "image minus point".
#example Example 4: From a graph
In the picture, A(−4, 2) goes to A′(1, −1): 5 right and 3 down. The rule is (x, y) → (x + 5, y − 3). Check it with a second corner.
#example Example 5: Only one direction
17 units up: (x, y) → (x, y + 17). x stays as it is.
#example Example 6: Undo a rule
(x, y) → (x + 14, y − 15) is undone by (x, y) → (x − 14, y + 15). Change both signs.
#example Example 7: A number is missing
The rule (x, y) → (x + a, y − 20) takes P(5, 70) to a point of the line y = 2x + 4. What is a?
1. The y of the image is 70 − 20 = 50.
2. The image is on the line: 50 = 2x + 4. So 2x = 46 and x = 23.
3. The x of the image is 5 + a. So 5 + a = 23 and **a = 18**.
#watch Watch out
x − 16 does not go to the right only because the number 16 is positive. The sign in the rule tells the direction.
#check Check yourself
Put the first point into your rule. Do you get the image?
#sum Remember
- x + … is right, x − … is left.
- y + … is up, y − … is down.
- To undo a rule, change both signs.`,
  mg: `
# A mirror image
A **reflection** flips a figure over a line, the mirror line. Every corner and its image have the same distance from this line, on its two sides.
#example Example 1: Across the y-axis
In the picture, A(−4, 1) is 4 units to the left of the y-axis. Its image is 4 units to the right: A′(4, 1). Left and right change, so x changes its sign.
#example Example 2: Across the x-axis
(−4, 1) is 1 unit above the x-axis. Its image is 1 unit below: (−4, −1). Up and down change, so y changes its sign.
#example Example 3: A corner on the mirror line
(0, 3) lies on the y-axis. When you reflect it across the y-axis, it stays where it is.
#example Example 4: The letters run around the other way
ABC runs around in one direction. In the mirror image, A′B′C′ runs around in the other direction. That is how you know a reflection.
#example Example 5: Which axis was it?
A(−4, 1) goes to (−4, −1). Only y has changed its sign. So it was the x-axis. Then every other corner changes the sign of its y, too.
#example Example 6: Fold the paper
Fold along the mirror line. The figure and its image must lie exactly on top of each other.
#example Example 7: A triangle from two reflections
P(−6, 7) is reflected across the x-axis to P′ and across the y-axis to P″. What is the area of the triangle P P′ P″?
1. P′ is (−6, −7), and P″ is (6, 7).
2. From P to P′ it is 14 units down. From P to P″ it is 12 units to the right.
3. These two sides make a right angle.
4. The area is 14 × 12 ÷ 2 = **84 square units**.
#watch Watch out
"Across the x-axis" changes y, not x. Think of the picture: the x-axis is like the surface of a lake.
#check Check yourself
Is the image on the other side of the mirror line, and just as far away?
#sum Remember
- Across the x-axis: y changes its sign.
- Across the y-axis: x changes its sign.
- The size and the shape stay the same.`,
  mc: `
# Reflect with coordinates
For a reflection across an axis, one coordinate keeps its sign, and the other one changes it.
- Across the x-axis: (x, y) → (x, −y).
- Across the y-axis: (x, y) → (−x, y).
#example Example 1: Across the x-axis
(15, −22) goes to (15, 22). The opposite of −22 is 22.
#example Example 2: Across the y-axis
(15, −22) goes to (−15, −22). y stays −22.
#example Example 3: Go back
The image across the y-axis is (−31, 40). Where was the point? Reflect once more across the same axis: (31, 40). A reflection is its own way back.
#example Example 4: Which axis was it?
(18, 25) goes to (−18, 25). x has changed its sign, so it was the y-axis. Then (−40, 7) goes to (40, 7).
#example Example 5: Between the grid lines
(−13, 2.5) across the x-axis is (−13, −2.5). It works for all numbers.
#example Example 6: A missing number
(a, 16) goes across the x-axis to (−21, b). x stays, so a = −21. y changes its sign, so b = −16.
#example Example 7: The distance to the image
P(k + 5, 30) lies to the left of the y-axis. It is reflected across the y-axis, and then P and its image are 42 units apart. What is k?
1. The y-axis is in the middle. So P is 42 ÷ 2 = 21 units away from it.
2. P lies to the left, so its x is −21.
3. k + 5 = −21, so **k = −26**.
#watch Watch out
The coordinates do not change places: (15, −22) never becomes (−22, 15) when you reflect it across an axis.
#check Check yourself
Exactly one sign must be different.
#sum Remember
- x-axis: the sign of y changes.
- y-axis: the sign of x changes.
- Point and image have the same distance from the axis.`,
  rg: `
# Turn a figure
A **rotation** turns a figure about a point, the center. Here, the center is mostly the origin (0, 0). You must know how far it turns, and in which direction.
- **Clockwise**: like the hands of a clock.
- **Counterclockwise**: the other way.
#example Example 1: A quarter turn
In the picture, ABC makes a turn of 90° counterclockwise. A(4, 1) goes to A′(−1, 4). The distance from the center stays the same.
#example Example 2: What happens to the numbers?
For a quarter turn, x and y change places, and one sign changes. Counterclockwise, (4, 1) goes to (−1, 4). Clockwise, it goes to (1, −4).
#example Example 3: A half turn
For 180°, both signs change: (4, 1) goes to (−4, −1). The direction does not matter.
#example Example 4: 270°
Three quarter turns counterclockwise end like one quarter turn clockwise. Together, they are a full turn of 360°.
#example Example 5: Turn the paper
Not sure? Mark the point, and turn the sheet by 90°. Read where the point is now.
#example Example 6: Go back
To undo 90° clockwise, turn 90° counterclockwise.
#example Example 7: Another center
Turn the triangle A(1, 1), B(6, 3), C(2, 5) by 90° counterclockwise about its corner A. Where does B go?
1. A is the center, so it stays.
2. From A to B it is 5 right and 2 up.
3. Turn this way: 5 right becomes 5 up, and 2 up becomes 2 left.
4. From A, go 2 left and 5 up: (1 − 2, 1 + 5) = **(−1, 6)**.
#watch Watch out
Changing places without a new sign is no rotation. (4, 1) to (1, 4) is a reflection.
#check Check yourself
Is the image as far from the center as the point was? Did it turn in the right direction?
#sum Remember
- Quarter turn: x and y change places, and one sign changes.
- Half turn: both signs change.
- The center stays in its place.`,
  rc: `
# Turn with coordinates
For rotations about the origin, there are three rules:
- 90° counterclockwise: (x, y) → (−y, x).
- 90° clockwise: (x, y) → (y, −x).
- 180°: (x, y) → (−x, −y).
#example Example 1: 90° counterclockwise
(20, 13) goes to (−13, 20). The y comes first, with the opposite sign.
#example Example 2: 90° clockwise
(20, 13) goes to (13, −20). The y comes first, and then the opposite of x.
#example Example 3: With negative numbers
(−16, 21) clockwise: y = 21 comes first. The opposite of −16 is 16. So the image is (21, 16).
#example Example 4: 180°
(−16, 21) goes to (16, −21). Both signs change, but the places stay.
#example Example 5: Many turns
Seven quarter turns are 630°. A full turn is 360°, and 630 − 360 = 270. So it is the same as three quarter turns, or one quarter turn in the other direction.
#example Example 6: Which turn was it?
(20, 13) goes to (13, −20). The numbers have changed places, so it is a quarter turn. The point went from the upper right to the lower right. That is clockwise.
#example Example 7: The image lies on a line
P(k, 15) is rotated 90° clockwise about the origin. Its image lies on the line y = 2x + 13. What is k?
1. (k, 15) goes to (15, −k).
2. This point is on the line: −k = 2 × 15 + 13 = 43.
3. So **k = −43**.
#watch Watch out
−x does not always mean a negative number. For x = −16, −x is 16.
#check Check yourself
Make a small sketch. In which corner of the plane is the point before, and in which one after the turn?
#sum Remember
- 90°: change places, and change one sign.
- 180°: change both signs.
- Four quarter turns bring every point back.`,
  id: `
# Which move is it?
There are four kinds of moves. Look at what stays and what changes.
#example Example 1: Translation
The figure slides. It does not turn, and all corners go the same way. An elevator does this.
#example Example 2: Reflection
The image is a mirror image. The letters A, B, C run around the other way. In the picture, you see one: the mirror line stands in the middle.
#example Example 3: Rotation
The figure turns about a point. The letters run around in the same direction as before. A door does this, or the hand of a clock.
#example Example 4: Dilation
The size changes, but the shape stays. All sides get 2 times, 3 times or 1/2 times as long. Zooming in on a screen does this.
#example Example 5: Use coordinates
(13, 20), (15, 20), (13, 27) go to (20, −13), (20, −15), (27, −13). x and y have changed places, and one sign is new: that is a rotation.
#example Example 6: Use the rule
- x + 14, y − 15: numbers are added, a translation.
- −x, y: one sign changes, a reflection.
- 5x, 5y: both are multiplied, a dilation.
#example Example 7: Find the mirror line, too
A(11, 2), B(16, 2), C(11, 9) go to A′(25, 2), B′(20, 2), C′(25, 9). What happened?
1. y stays for all corners. x changes, but not by the same number: 14 for A, and only 4 for B. So it is no translation.
2. A was to the left of B, but A′ is to the right of B′: a mirror image.
3. The mirror line is in the middle between 11 and 25. That is 18. Between 16 and 20, it is 18, too.
It is a **reflection across the line x = 18**.
#watch Watch out
A figure can look turned, and still be a mirror image. Follow the letters with your finger.
#check Check yourself
Ask: Same size? Same direction of the letters? Did it only slide?
#sum Remember
- Slide: translation. Flip: reflection. Turn: rotation.
- These three keep the size.
- Only a dilation changes the size.`,
  rw: `
# Rules for flips and turns
Every flip or turn has a short rule. You only need to know where the signs go.
#example Example 1: Reflections
- Across the x-axis: (x, −y).
- Across the y-axis: (−x, y).
- Across the line y = x: (y, x). Here x and y change places, and no sign changes.
#example Example 2: Rotations about the origin
- 90° counterclockwise: (−y, x).
- 90° clockwise: (y, −x).
- 180°: (−x, −y).
#example Example 3: Find the rule from one point
(20, 13) goes to (−13, 20). The places have changed, and the 13 has a new sign. So the rule is (−y, x). Test one more point to be sure.
#example Example 4: From a graph
In the picture, A(4, 1) goes to A′(1, 4), and B(4, 3) goes to (3, 4). The numbers only change places: the rule is (y, x).
#example Example 5: Undo a rule
(−y, x) is a quarter turn counterclockwise. The way back is clockwise: (y, −x). A reflection is undone by the same rule.
#example Example 6: A good test point
Take a point with two different numbers, such as (20, 13). With (20, 20), you cannot see if the places have changed.
#example Example 7: Use a rule many times
The rule (x, y) → (−y, x) is used 13 times in a row on (20, −31). Where does it end?
1. It is a quarter turn. After 4 times, the point is back.
2. 13 = 3 × 4 + 1. So 12 times change nothing, and only one time is left.
3. (20, −31) goes to **(31, 20)**.
#watch Watch out
(−y, x) and (y, −x) look alike, but they turn in opposite directions.
#check Check yourself
Put in a point, and make a small sketch. Is it a flip or a turn?
#sum Remember
- One sign changes, same places: reflection across an axis.
- Places and one sign change: quarter turn.
- Only the places change: reflection across y = x.`,
  de: `
# Say exactly what happened
"It is a reflection" is not enough. Say across which line. For a translation, say how far and in which direction. For a rotation, say how far, in which direction and about which point.
#example Example 1: A translation
A(−13, 20) goes to (4, 5). 4 − (−13) = 17 and 5 − 20 = −15. So it is 17 units right and 15 units down.
#example Example 2: Across an axis
(−13, 20) goes to (13, 20), and (15, 2) goes to (−15, 2). Only x changes its sign: reflection across the y-axis.
#example Example 3: Another mirror line
In the picture, A has x = −4 and A′ has x = 2. The middle is (−4 + 2) ÷ 2 = −1. So the mirror line is x = −1.
#example Example 4: A rotation
(−13, 20) goes to (−20, −13). The places change, and one sign is new: rotation of 90° counterclockwise about the origin.
#example Example 5: Two translations
First 14 right and 20 up, then 30 left and 5 up. Together: 14 − 30 = −16 and 20 + 5 = 25. One translation does the same: 16 left and 25 up.
#example Example 6: Two flips make a turn
Reflect (13, 20) across the x-axis: (13, −20). Then across the y-axis: (−13, −20). Both signs are new. So both flips together are a rotation of 180°.
#example Example 7: Two parallel mirrors
A figure is reflected across the line x = 13, and its image across the line x = 30. Which one move does the same?
1. Test it with a point, such as (10, 0). It is 3 to the left of 13. So its image is 3 to the right: (16, 0).
2. 16 is 14 to the left of 30. So the next image is 14 to the right: (44, 0).
3. From 10 to 44, it is 34 to the right: two times the distance of the lines, 2 × 17.
It is a translation of **34 units right**.
#watch Watch out
Test your answer with two points. With only one point, many moves can fit.
#check Check yourself
Could a friend draw the image only from your words?
#sum Remember
- Translation: how far, which way.
- Reflection: which line.
- Rotation: degrees, direction, center.`,
  ch: `
# Two moves, one after the other
Often one move is not enough to take a figure to its image. Then you need a chain of two moves. The order is important!
#example Example 1: Follow one corner
Reflect (13, 20) across the y-axis, then move it 15 up. First: (−13, 20). Then: (−13, 35).
#example Example 2: Find the second move
In the picture, ABC is first reflected across the x-axis. A(−4, 1) goes to (−4, −1). The end is A′(0, −2). From (−4, −1) to (0, −2), it is 4 right and 1 down. That is the second move.
#example Example 3: The order matters
Take (13, 20). "Move 15 right, then reflect across the y-axis" gives (28, 20), and then (−28, 20). "Reflect across the y-axis, then move 15 right" gives (−13, 20), and then (2, 20). These are different points!
#example Example 4: Undo two moves
You put on your socks and then your shoes. To undo this, take off the shoes first. So: undo the last move first. "Reflect, then move 15 up" is undone by "move 15 down, then reflect".
#example Example 5: The other order, with the same result
"Reflect across the y-axis, then move 15 right" does the same as "move 15 left, then reflect across the y-axis". The reflection turns left into right.
#example Example 6: Test two answers
Not sure which two moves fit? Take one corner, and go through both moves. If it does not end at its image, the answer is wrong.
#example Example 7: Find a move, then use it
A figure is reflected across the x-axis and then translated. A(13, 20) ends at (30, 5). Where does B(−11, 40) end?
1. A goes across the x-axis to (13, −20).
2. From there to (30, 5), it is 17 right and 25 up. That is the translation.
3. B goes to (−11, −40), and then to (6, −15). So B ends at **(6, −15)**.
#watch Watch out
For the second move, start at the first image, and not at the figure.
#check Check yourself
Test your two moves with a second corner.
#sum Remember
- Do the moves in the given order.
- To undo, start with the last move.
- Follow one corner through both moves.`,
  sg: `
# Draw after two moves
Now you find the image after two moves in a row. Work corner by corner: first move, then second move.
#example Example 1: A flip and a slide
In the picture, A(−3, 1) is reflected across the y-axis: (3, 1). Then it moves 3 down: (3, −2). That is A′.
#example Example 2: A turn and a slide
Rotate (13, 20) by 180°: (−13, −20). Then move it 16 left: (−29, −20).
#example Example 3: Slide first, then turn
Move (13, 20) by 16 left: (−3, 20). Then rotate it by 180°: (3, −20). This is not the point of Example 2.
#example Example 4: Go back
The moves were "rotate 90° clockwise, then move 14 up", and the image is (15, 2). Go back: 14 down gives (15, −12). Then rotate 90° counterclockwise: (12, 15).
#example Example 5: Find the wrong corner
Calculate every corner and compare. Three of them fit, and one does not. Most mistakes are one unit too much or too little in the second move.
#example Example 6: Write down the middle step
Make a small table: figure, first image, second image. So you never mix up the order.
#example Example 7: The same two moves once more
P(20, 13) is rotated 90° counterclockwise about the origin and then moved 15 units right. Then both moves are done once more. Where does P end?
1. Turn: (−13, 20). Move: (2, 20).
2. Once more, turn: (−20, 2). Move: (−5, 2).
It ends at **(−5, 2)**.
#watch Watch out
In the second move, use the numbers of the first image. Do not go back to the first figure.
#check Check yourself
Is the image as large as the figure? Flips, turns and slides never change the size.
#sum Remember
- One corner at a time, one move at a time.
- Keep the order.
- To go back, undo the last move first.`,
  co: `
# Exactly the same size and shape
Two figures are **congruent** if one fits exactly on the other one. You may slide, flip or turn it. These three moves never change a length or an angle.
#example Example 1: Turned, but congruent
In the picture, the second triangle is turned. But its sides have the same lengths. So both triangles are congruent.
#example Example 2: Same shape, other size
A photo and a smaller copy of it have the same shape, but they are not congruent.
#example Example 3: The order of the letters
"ABC is congruent to RST" tells what matches: A and R, B and S, C and T. So AC is as long as RT, and angle B is as large as angle S.
#example Example 4: Which rule keeps the size?
(x + 15, y), (−x, y) and (y, −x) keep every length. (15x, y) does not: it stretches the figure.
#example Example 5: Right triangles in the plane
A(20, 10), B(35, 10), C(35, 50): the legs are 15 and 40 units long. Another right triangle with legs of 40 and 15 units is congruent to it.
#example Example 6: With x
ABC is congruent to RST. AB = 4x + 7 and RS = 51. They match, so 4x + 7 = 51. Then 4x = 44 and x = 11.
#example Example 7: Use the perimeter
ABC is congruent to RST. AB = 31, ST = 2x + 5, RT = x + 12, and the perimeter of ABC is 102. How long is BC?
1. RS is as long as AB: 31.
2. So RST has the sides 31, 2x + 5 and x + 12. Their sum is 3x + 48.
3. 3x + 48 = 102, so 3x = 54 and x = 18.
4. BC is as long as ST: 2 × 18 + 5 = **41**.
#watch Watch out
It does not matter how a figure lies. Only its size and its shape count.
#check Check yourself
Write both names under each other: ABC and RST. Letters under each other match.
#sum Remember
- Congruent: same size and same shape.
- Slides, flips and turns keep figures congruent.
- The order of the letters shows what matches.`,
  dg: `
# Make a figure larger or smaller
A **dilation** changes the size of a figure, but not its shape. It has a center and a **scale factor**. Here the center is mostly the origin.
#example Example 1: Two times as large
In the picture, the scale factor is 2. A(1, 1) goes to A′(2, 2). Each corner is now 2 times as far from the origin.
#example Example 2: Multiply both numbers
With the scale factor 2, B(2, 0) goes to (4, 0), and C(1, 2) goes to (2, 4). Multiply x, and multiply y.
#example Example 3: A factor less than 1
With 1/2, (4, −6) goes to (2, −3). The figure gets smaller and comes closer to the origin.
#example Example 4: A factor such as 3/2
(4, −6): 3/2 × 4 = 6 and 3/2 × (−6) = −9. So the image is (6, −9).
#example Example 5: Find the factor first
A(3, −1) goes to (9, −3). 9 ÷ 3 = 3, so the scale factor is 3. Use the same factor for all the other corners.
#example Example 6: What stays?
All angles stay. Every side gets longer by the same factor. Lines through the origin stay in their place.
#example Example 7: Another center
Dilate the triangle A(1, 2), B(4, 3), C(2, 6) by the scale factor 5 from its corner A. Where does B go?
1. A is the center, so it stays.
2. From A to B it is 3 right and 1 up.
3. Five times as far: 15 right and 5 up.
4. From A, that is (1 + 15, 2 + 5) = **(16, 7)**.
#watch Watch out
A dilation multiplies. If you add 2 to all numbers, the figure only slides.
#check Check yourself
Draw a line from the center through a corner. Its image must lie on this line.
#sum Remember
- Multiply both coordinates by the scale factor.
- Greater than 1: larger. Less than 1: smaller.
- The center stays in its place.`,
  dc: `
# Dilate with coordinates
With the center at the origin, a dilation multiplies both coordinates by the scale factor k: (x, y) → (kx, ky).
#example Example 1: A whole number
(15, −20) with the scale factor 6: 6 × 15 = 90 and 6 × (−20) = −120. The image is (90, −120).
#example Example 2: A fraction
(15, −20) with the scale factor 2/5: 15 ÷ 5 × 2 = 6 and −20 ÷ 5 × 2 = −8. The image is (6, −8).
#example Example 3: Go back
(90, −120) is the image with the factor 6. Divide by 6: (15, −20).
#example Example 4: Go back with a fraction
(6, −8) is the image with the factor 2/5. Divide by 2/5, or multiply by 5/2: (15, −20).
#example Example 5: Find the factor
(14, 21) goes to (98, 147). 98 ÷ 14 = 7 and 147 ÷ 21 = 7. So the scale factor is 7. Then (−20, 15) goes to (−140, 105).
#example Example 6: Missing numbers
(a, 30) goes to (40, b) with the factor 1/10. For a, go back: 40 × 10 = 400. For b, go forward: 30 ÷ 10 = 3.
#example Example 7: The image lies on a line
P(3, 20) is dilated from the origin by the scale factor k. Its image lies on the line y = 5x + 80. What is k?
1. The image is (3k, 20k).
2. It is on the line: 20k = 5 × 3k + 80, so 20k = 15k + 80.
3. 5k = 80, so **k = 16**.
#watch Watch out
Multiply both numbers. If you multiply only x, the figure is stretched and gets another shape.
#check Check yourself
Divide the image by the point, for x and for y. You must get the same factor twice.
#sum Remember
- (x, y) goes to (kx, ky).
- Going back means dividing by k.
- Factor = image divided by point.`,
  df: `
# Find the scale factor
The **scale factor** tells how many times as long the image is: image divided by figure.
#example Example 1: Two lengths
{A side of 14 centimeters becomes 49 centimeters long. 49 ÷ 14 = 7/2. The scale factor is 7/2, or 3.5.|A side of 12 inches becomes 54 inches long. 54 ÷ 12 = 9/2. The scale factor is 9/2, or 4.5.}
#example Example 2: It gets smaller
{A side of 49 centimeters becomes 14 centimeters long. 14 ÷ 49 = 2/7. A factor less than 1 makes the figure smaller.|A side of 54 inches becomes 12 inches long. 12 ÷ 54 = 2/9. A factor less than 1 makes the figure smaller.}
#example Example 3: From coordinates
(13, −26) goes to (39, −78). 39 ÷ 13 = 3, and −78 ÷ (−26) = 3, too.
#example Example 4: From perimeters
{A rectangle of 13 by 17 meters has a perimeter of 60 meters. Its image has 420 meters. 420 ÷ 60 = 7. All lengths grow with the same factor, and so does the perimeter.|A rectangle of 11 by 19 feet has a perimeter of 60 feet. Its image has 540 feet. 540 ÷ 60 = 9. All lengths grow with the same factor, and so does the perimeter.}
#example Example 5: The distance from the center
{O is the center, OA is 11 centimeters, and A′ is 66 centimeters farther out. So OA′ is 11 + 66 = 77 centimeters. 77 ÷ 11 = 7. Measure from the center, not from A.|O is the center, OA is 11 inches, and A′ is 55 inches farther out. So OA′ is 11 + 55 = 66 inches. 66 ÷ 11 = 6. Measure from the center, not from A.}
#example Example 6: Two dilations
First by 7, then by 1/2: together 7 × 1/2 = 7/2.
#example Example 7: From areas
{A rectangle is 7 centimeters long and 4 centimeters wide. Its dilated image has an area of 1,372 square centimeters. What is the scale factor?
1. The area of the figure is 7 × 4 = 28 square centimeters.
2. 1,372 ÷ 28 = 49. The area is 49 times as large.
3. Length and width both grow with the factor. So the factor times itself is 49.
4. The scale factor is **7**.|A rectangle is 9 inches long and 3 inches wide. Its dilated image has an area of 2,187 square inches. What is the scale factor?
1. The area of the figure is 9 × 3 = 27 square inches.
2. 2,187 ÷ 27 = 81. The area is 81 times as large.
3. Length and width both grow with the factor. So the factor times itself is 81.
4. The scale factor is **9**.}
#watch Watch out
Do not subtract. A scale factor is a quotient, not a difference.
#check Check yourself
Multiply the first length by your factor. Do you get the second one?
#sum Remember
- Scale factor = image ÷ figure.
- Perimeters grow with the same factor.
- Areas grow with the factor two times.`,
  dw: `
# Rules for dilations
A dilation from the origin has the rule (x, y) → (kx, ky). The same number k stands before x and before y.
#example Example 1: From the factor to the rule
The scale factor 7 gives (x, y) → (7x, 7y). The scale factor 2/7 gives (x, y) → (2/7 x, 2/7 y).
#example Example 2: From a point to the rule
(14, −21) goes to (2, −3). 2 ÷ 14 = 1/7 and −3 ÷ (−21) = 1/7. So the rule is (1/7 x, 1/7 y).
#example Example 3: From a graph
In the picture, A(2, 1) goes to A′(4, 2), and B(0, 2) goes to (0, 4). Both numbers are doubled. So k = 2.
#example Example 4: These are no dilations
- (7x, y): only one direction is stretched.
- (x + 7, y + 7): that is a translation.
- (7x, 6y): two different factors change the shape.
#example Example 5: Two dilations in a row
First (7x, 7y), then (2/7 x, 2/7 y). Multiply the factors: 7 × 2/7 = 2. One rule does the same: (2x, 2y).
#example Example 6: Undo it
(7x, 7y) is undone by (1/7 x, 1/7 y), because 7 × 1/7 = 1.
#example Example 7: The point that stays
The rule (x, y) → (7x − 30, 7y + 42) dilates and then slides. Which point stays exactly in its place?
1. Its x must not change: x = 7x − 30. So 6x = 30 and x = 5.
2. Its y must not change: y = 7y + 42. So −6y = 42 and y = −7.
3. Test it: 7 × 5 − 30 = 5 and 7 × (−7) + 42 = −7.
The point **(5, −7)** stays. It is the center of this dilation.
#watch Watch out
Write the factor before both letters, also if it is a fraction.
#check Check yourself
Put a point into the rule. Is the image k times as far from the origin?
#sum Remember
- (kx, ky): the same k for both.
- k greater than 1: larger. k less than 1: smaller.
- Two in a row: multiply the factors.`,
  dk: `
# Larger or smaller?
A dilation with a scale factor greater than 1 is an **enlargement**. With a scale factor between 0 and 1, it is a **reduction**.
#example Example 1: Look at the factor
7/5 is greater than 1, because 7 is greater than 5: an enlargement. 5/7 is less than 1: a reduction.
#example Example 2: From two lengths
{A side of 21 centimeters becomes 49 centimeters long. 49 ÷ 21 = 7/3: an enlargement with the factor 7/3.|A side of 18 inches becomes 63 inches long. 63 ÷ 18 = 7/2: an enlargement with the factor 7/2.}
#example Example 3: Percents on a copier
130% means 130/100 = 13/10: larger. 70% means 7/10: smaller. 100% keeps the size.
#example Example 4: A line on a copy
{You copy at 70%. A line of 30 centimeters gets 0.7 × 30 = 21 centimeters long.|You copy at 70%. A line of 20 inches gets 0.7 × 20 = 14 inches long.}
#example Example 5: Two in a row
First 7/5, then 1/2. Together: 7/5 × 1/2 = 7/10. That is less than 1, so the whole change is a reduction.
#example Example 6: Is it a dilation at all?
(7x, 7y) is one. (7x, 8y) and (x + 7, y + 7) are not.
#example Example 7: The setting of a copier
{A line of 50 centimeters is copied at 70%, and the copy is copied at 120%. The third copy shall show the line 63 centimeters long. Which percent must the third setting be?
1. First copy: 0.7 × 50 = 35 centimeters.
2. Second copy: 1.2 × 35 = 42 centimeters.
3. From 42 to 63: 63 ÷ 42 = 1.5.
4. The setting is **150%**.|A line of 20 inches is copied at 70%, and the copy is copied at 150%. The third copy shall show the line 27.3 inches long. Which percent must the third setting be?
1. First copy: 0.7 × 20 = 14 inches.
2. Second copy: 1.5 × 14 = 21 inches.
3. From 21 to 27.3: 27.3 ÷ 21 = 1.3.
4. The setting is **130%**.}
#watch Watch out
70% and then 130% do not bring back the first size: 0.7 × 1.3 = 0.91.
#check Check yourself
Is the image larger than the figure? Then the factor must be greater than 1.
#sum Remember
- Greater than 1: enlargement.
- Less than 1: reduction.
- Two in a row: multiply the factors.`,
  sj: `
# The same shape
Two figures are **similar** if they have the same shape. The size may be different. You get a similar figure with a dilation, and you may also slide, flip or turn it.
#example Example 1: Two rectangles
Is a rectangle of 13 by 20 similar to one of 39 by 60? 39 ÷ 13 = 3 and 60 ÷ 20 = 3. Both sides have the same factor: yes.
#example Example 2: Adding is not enough
13 by 20 and 23 by 30: both sides are 10 longer. But 23 ÷ 13 is not 30 ÷ 20. So they are not similar.
#example Example 3: Triangles
In the picture, every side of the second triangle is 2 times as long, and the angles are equal. So the triangles are similar.
#example Example 4: Which moves?
"Dilate by 2, then move 5 right" gives a similar figure of another size. "Turn, then move" gives a congruent figure. Congruent figures are similar, too, with the factor 1.
#example Example 5: Not all rectangles are similar
All of them have four right angles. But a long, thin one has another shape than a square. All squares are similar to each other.
#example Example 6: Look at the angles
Similar figures have equal angles. If one triangle has an angle of 100° and the other one has none, they are not similar.
#example Example 7: Find the sides from the perimeter
A rectangle is 13 by 20. A similar one has a perimeter of 462. What are its sides?
1. The perimeter of the first one is 2 × (13 + 20) = 66.
2. Perimeters grow with the same factor: 462 ÷ 66 = 7.
3. 7 × 13 = 91 and 7 × 20 = 140.
It is **91 by 140**.
#watch Watch out
A different size does not mean "not similar". Only the shape counts.
#check Check yourself
Divide the matching sides. Is the quotient the same every time?
#sum Remember
- Similar: same shape, equal angles.
- All sides have the same scale factor.
- Compare quotients, not differences.`,
  sf: `
# Calculate with similar figures
In similar figures, all matching lengths have the same scale factor. If you know it, you can find every missing length.
#example Example 1: Find the factor, then multiply
{Two triangles are similar. Matching sides are 14 and 35 centimeters long. The factor is 35 ÷ 14 = 2.5. A side of 18 centimeters becomes 2.5 × 18 = 45 centimeters long.|Two triangles are similar. Matching sides are 14 and 49 inches long. The factor is 49 ÷ 14 = 3.5. A side of 18 inches becomes 3.5 × 18 = 63 inches long.}
#example Example 2: A photo
{A photo is 13 centimeters wide and 18 centimeters high. A poster of it is 65 centimeters wide. 65 ÷ 13 = 5, so it is 5 × 18 = 90 centimeters high.|A photo is 11 inches wide and 14 inches high. A poster of it is 55 inches wide. 55 ÷ 11 = 5, so it is 5 × 14 = 70 inches high.}
#example Example 3: The letters show what matches
ABCD is similar to RSTU. Then BC matches ST, and CD matches TU.
#example Example 4: Perimeters
{Matching sides are 13 and 52 meters long, so the factor is 4. A perimeter of 80 meters becomes 4 × 80 = 320 meters.|Matching sides are 13 and 65 feet long, so the factor is 5. A perimeter of 80 feet becomes 5 × 80 = 400 feet.}
#example Example 5: With x
The factor is 3. A side of 17 matches the side 4x − 9. So 4x − 9 = 51, 4x = 60 and x = 15.
#example Example 6: The other way
If the factor from the small to the large figure is 5/2, the way back is 2/5.
#example Example 7: Use the difference
{Two similar triangles have perimeters of 91 and 156 centimeters. The longest side of the larger one is 30 centimeters longer than the longest side of the smaller one. How long is the longest side of the smaller one?
1. 156 ÷ 91 = 12/7. So the two sides are like 7 parts and 12 parts.
2. The difference is 5 parts, and that is 30 centimeters. One part is 6 centimeters.
3. The smaller side: 7 × 6 = **42 centimeters**.|Two similar triangles have perimeters of 77 and 132 inches. The longest side of the larger one is 25 inches longer than the longest side of the smaller one. How long is the longest side of the smaller one?
1. 132 ÷ 77 = 12/7. So the two sides are like 7 parts and 12 parts.
2. The difference is 5 parts, and that is 25 inches. One part is 5 inches.
3. The smaller side: 7 × 5 = **35 inches**.}
#watch Watch out
Never add the same number to all sides. That changes the shape.
#check Check yourself
Going to the larger figure, your answer must be greater than the side you started with.
#sum Remember
- Factor = new length ÷ matching old length.
- Use the same factor for all sides and for the perimeter.
- Match the sides by the letters.`,
  ap: `
# Eight angles
A line that crosses two parallel lines makes eight angles. Pairs of them have names. You see the numbers in the picture.
#example Example 1: Corresponding angles
They have the same place at both crossings, such as upper left: 1 and 5, 2 and 6, 3 and 7, 4 and 8. At parallel lines, they are equal.
#example Example 2: Alternate interior angles
They lie between the parallel lines, on opposite sides of the line across: 3 and 6, or 4 and 5. They are equal.
#example Example 3: Alternate exterior angles
They lie outside the parallel lines, on opposite sides: 1 and 8, or 2 and 7. They are equal, too.
#example Example 4: Same-side interior angles
They lie between the lines, on the same side: 3 and 5, or 4 and 6. They are not equal: together they make a straight angle.
#example Example 5: At one crossing
Vertical angles lie opposite each other, such as 1 and 4. They are equal. Adjacent angles lie next to each other, such as 1 and 2. Together they make a straight line.
#example Example 6: Read the names
"Interior" means between the lines. "Exterior" means outside. "Alternate" means on different sides of the line across.
#example Example 7: Go from angle to angle
Look at the picture. Start at angle 2. Go to its vertical angle, then to the alternate interior angle of that one, and then to the corresponding angle. Where do you end?
1. The vertical angle of 2 is 3.
2. The alternate interior angle of 3 is 6.
3. The corresponding angle of 6 is 2.
You are back at **angle 2**.
#watch Watch out
In other pictures, the numbers can stand in another order. Look at the places, not at the numbers.
#check Check yourself
Ask two questions: Between the lines or outside? Same side or opposite sides?
#sum Remember
- Corresponding, alternate interior, alternate exterior, vertical: equal.
- Same-side interior and adjacent: together a straight angle.`,
  am: `
# Only two sizes
A line across two parallel lines makes eight angles, but they have only two sizes. Four of them have one size, and four have the other one. One of each size makes 180°.
#example Example 1: Equal or not?
In the picture, one angle is 41°. The corresponding angle, the vertical angle and the alternate angle are 41°, too.
#example Example 2: The other size
The angle next to 41° is 180° − 41° = 139°. All the larger angles are 139°.
#example Example 3: Same-side interior angles
One of them is 41°. The other one is 139°, because together they make 180°.
#example Example 4: A triangle between the lines
The top corner of a triangle lies on one line, and the other side on the parallel line. Two angles at the top are 41° and 99°. The third one is 180 − 41 − 99 = 40 degrees. The alternate interior angle below is 40°, too.
#example Example 5: Are the lines parallel?
It also works backward. If two corresponding angles are both 41°, the lines are parallel. If one is 41° and the other one 42°, they are not.
#example Example 6: An obtuse or an acute angle?
Look at the picture. If the angle you look for is acute, and the given one is obtuse, they cannot be equal. Subtract from 180°.
#example Example 7: The sum of three angles
Three of the eight angles make 221° together. Two of them are equal, and the third one has the other size. How large is each of the two equal angles?
1. One angle of each size makes 180°.
2. So take 180° away: 221 − 180 = 41.
3. What is left is the other one of the two equal angles: **41°**.
#watch Watch out
90° has nothing to do with it, if no right angle is there. Subtract from 180°, not from 90°.
#check Check yourself
Does the size of your angle fit the picture?
#sum Remember
- Acute angles: all equal. Obtuse angles: all equal.
- One acute and one obtuse angle: 180°.
- Equal corresponding angles: the lines are parallel.`,
  ax: `
# Angles with x
Sometimes the angles at parallel lines are written with x. First decide: are the two angles equal, or do they make 180° together?
#example Example 1: Equal
In the picture, two corresponding angles are 7x + 2 and 8x − 5 degrees. They are equal: 7x + 2 = 8x − 5. So x = 7. Each angle is 7 × 7 + 2 = 51 degrees.
#example Example 2: Together 180°
Two same-side interior angles are 7x + 13 and 9x + 7 degrees. 7x + 13 + 9x + 7 = 180. So 16x + 20 = 180, 16x = 160 and x = 10.
#example Example 3: The equation only
Alternate interior angles of 7x + 1 and 8x − 9 degrees: the equation is 7x + 1 = 8x − 9.
#example Example 4: What is asked?
If the question is "How large is the angle?", x is not the answer. Put x into the expression.
#example Example 5: Parallel or not?
For which x are the lines parallel? The corresponding angles must be equal. So write the same equation, and solve it.
#example Example 6: Minus signs
7x + 30 + 8x − 15 = 180. Add the x-terms: 15x. Add the numbers: 30 − 15 = 15. So 15x + 15 = 180 and x = 11.
#example Example 7: Two letters
Alternate interior angles are (7x − 9)° and (5x + 7)°. The adjacent angle of the first one is (3y + 10)°. What is y?
1. Alternate interior angles are equal: 7x − 9 = 5x + 7. So 2x = 16 and x = 8.
2. The first angle is 7 × 8 − 9 = 47 degrees.
3. The adjacent angle is 180 − 47 = 133 degrees.
4. 3y + 10 = 133, so 3y = 123 and **y = 41**.
#watch Watch out
Do not set two angles equal only because both have an x. Look at their places first.
#check Check yourself
Put x into both expressions. Are they equal, or do they make 180°?
#sum Remember
- Equal pairs: one expression = the other one.
- Same-side interior or adjacent: the sum is 180.
- Answer the question: x, or the angle?`,
  tm: `
# Three angles, 180°
The three angles of every triangle make **180°** together. So if you know two of them, you can find the third one.
#example Example 1: Two angles are known
In the picture, the angles are 58° and 39°. 58 + 39 = 97, and 180 − 97 = 83. The third angle is 83°.
#example Example 2: A right triangle
One angle is 90°. The other two make 90° together. If one is 28.5°, the other one is 90 − 28.5 = 61.5 degrees.
#example Example 3: Two equal sides
If two sides are equal, the two angles at the third side are equal. The top angle is 100°. So 180 − 100 = 80 is left for two equal angles: 40° each.
#example Example 4: The other way around
One of the two equal angles is 27°. Then the top angle is 180 − 27 − 27 = 126 degrees.
#example Example 5: Two triangles side by side
A line cuts a triangle into two. At the point where it meets the side, the two angles make 180°. Each of the two smaller triangles also has 180° of its own.
#example Example 6: Two triangles at a crossing
Where two lines cross, the vertical angles are equal. Find this angle in the first triangle, and use it in the second one.
#example Example 7: Half of an angle
In triangle ABC, the sides AB and AC are equal, and angle A is 52°. A line from B cuts angle B into two halves and meets AC at D. How large is angle BDC?
1. Angles B and C are equal: (180 − 52) ÷ 2 = 64 degrees each.
2. Half of angle B is 32°.
3. In triangle BDC, the angles are 32° at B and 64° at C. 180 − 32 − 64 = 84.
So angle BDC is **84°**.
#watch Watch out
The equal angles lie opposite the equal sides. They are not at the corner where the equal sides meet.
#check Check yourself
Add all three angles. Is the sum 180?
#sum Remember
- All three angles: 180°.
- Equal sides: equal angles at the third side.
- In larger pictures, go from one triangle to the next.`,
  ts: `
# Why is it always 180°?
Draw a triangle. Then draw a line through its top corner, parallel to the bottom side. Now you can see why the three angles make 180°.
#example Example 1: The proof
At the top, there are three angles in a row: 1, 2 and 3. They make a straight line, 180°. Angle 1 equals the angle at the bottom left, as they are alternate interior angles. Angle 3 equals the one at the bottom right. So the three angles of the triangle make 180°, too.
#example Example 2: Can it be a triangle?
51°, 61° and 68°: 51 + 61 + 68 = 180. Yes. 51°, 61° and 78° make 190°. No.
#example Example 3: Angles with x
The angles are 2x, 3x + 10 and 5x − 30 degrees. Together: 10x − 20 = 180. So 10x = 200 and x = 20. The angles are 40°, 70° and 70°.
#example Example 4: A ratio
The angles have the ratio 1:3:6. That makes 10 parts. 180 ÷ 10 = 18. So the angles are 18°, 54° and 108°.
#example Example 5: From words
Angle B is twice angle A, and angle C is 20° greater than angle A. x + 2x + x + 20 = 180. So 4x = 160 and x = 40. The angles are 40°, 80° and 60°.
#example Example 6: Which angle is asked?
"The greatest angle" is not always the one with the most x. Calculate all three, and then compare.
#example Example 7: Two sums
In triangle ABC, angles A and B make 131° together, and angles B and C make 97°. How large is angle B?
1. All three make 180°. So angle C is 180 − 131 = 49 degrees.
2. Angle B is 97 − 49 = 48 degrees.
3. Another way: 131 + 97 = 228 counts B twice. 228 − 180 = 48.
Angle B is **48°**.
#watch Watch out
A large triangle does not have a larger sum than a small one. It is 180° for all of them.
#check Check yourself
Find all three angles, and add them.
#sum Remember
- The sum is 180° for every triangle.
- With x: add all three expressions.
- With a ratio: add the parts, then divide 180.`,
  te: `
# The angle outside
Make one side of a triangle longer. The angle between this line and the next side is an **exterior angle**. It lies next to an angle of the triangle.
#example Example 1: Add the two far angles
In the picture, the two far angles are 47° and 61°. The exterior angle is 47 + 61 = 108 degrees.
#example Example 2: Why is that so?
The third angle inside is 180 − 47 − 61 = 72 degrees. The exterior angle stands next to it, so it is 180 − 72 = 108 degrees. Both ways give the same.
#example Example 3: Find an angle inside
The exterior angle is 127°, and one of the far angles is 38°. The other one is 127 − 38 = 89 degrees.
#example Example 4: With x
The exterior angle is 7x + 5, and the far angles are 3x + 20 and 45 degrees. 7x + 5 = 3x + 20 + 45. So 4x = 60 and x = 15.
#example Example 5: Two equal sides
The exterior angle at the top is 94°. The two far angles are equal: 94 ÷ 2 = 47 degrees each.
#example Example 6: Two exterior angles
They are 125° and 131°. Inside, the angles are 180 − 125 = 55 and 180 − 131 = 49 degrees. The third one is 180 − 55 − 49 = 76 degrees.
#example Example 7: Two steps
In triangle ABC, the exterior angle at C is 115°. Angle A is 4 times as large as angle B. How large is the exterior angle at A?
1. Angles A and B make 115° together.
2. That is 4 parts and 1 part: 115 ÷ 5 = 23. So B is 23°, and A is 92°.
3. The exterior angle at A is 180 − 92 = **88** degrees.
#watch Watch out
Do not add the angle that touches the exterior angle. Those two make 180°.
#check Check yourself
The exterior angle must be greater than each of the two far angles.
#sum Remember
- Exterior angle = sum of the two far angles.
- Exterior angle + the angle next to it = 180°.
- To find a far angle, subtract.`,
  aa: `
# Two angles are enough
Two triangles are similar if two angles of one are equal to two angles of the other one. You do not need the sides.
#example Example 1: Why two are enough
One triangle has angles of 37° and 64°. The other one has 37° and 64°, too. Both third angles are 180 − 37 − 64 = 79 degrees. So all three angles are equal.
#example Example 2: Find the third angle first
Triangle 1 has 37° and 64°. Triangle 2 has 64° and 79°. The third angle of triangle 1 is 79°. So they are similar, also if it does not look so at first.
#example Example 3: One is not enough
Both triangles have an angle of 37°. That says nothing about the other angles.
#example Example 4: A line parallel to one side
In the picture, DE is parallel to BC. Angle A belongs to both triangles. The angles at D and B are corresponding angles, so they are equal. ADE is similar to ABC.
#example Example 5: Two lines that cross
Between parallel lines, two lines cross at O. The angles at O are vertical angles. The others are alternate interior angles. So the two triangles are similar.
#example Example 6: The right order
Write the letters so that equal angles stand at the same place. If A = R, B = T and C = S, then ABC is similar to RTS.
#example Example 7: With x
ABC is similar to RST, in this order. Angle A is (4x + 3)°, angle R is (6x − 15)°, and angle B is 76°. How large is angle T?
1. A and R match: 4x + 3 = 6x − 15. So 2x = 18 and x = 9.
2. Angle A is 4 × 9 + 3 = 39 degrees.
3. Angle C is 180 − 39 − 76 = 65 degrees.
4. T matches C: **65°**.
#watch Watch out
"Similar" does not mean "congruent". The sides can have very different lengths.
#check Check yourself
Write all three angles of each triangle in order. Are they the same?
#sum Remember
- Two equal pairs of angles: similar.
- Look for shared, vertical, corresponding and alternate angles.
- The order of the letters shows what matches.`,
  sl: `
# Lengths in similar triangles
In similar triangles, matching sides have the same scale factor. Find it with two matching sides that you know. Then multiply.
#example Example 1: A line parallel to one side
{In the picture, AD is 14 and DB is 21 centimeters long. So AB is 14 + 21 = 35 centimeters. The factor from ADE to ABC is 35 ÷ 14 = 2.5. If DE is 16 centimeters long, BC is 2.5 × 16 = 40 centimeters.|In the picture, AD is 12 and DB is 30 inches long. So AB is 12 + 30 = 42 inches. The factor from ADE to ABC is 42 ÷ 12 = 3.5. If DE is 14 inches long, BC is 3.5 × 14 = 49 inches.}
#example Example 2: Use the whole side
AD and DB are only parts. The sides of the large triangle are AB and AC.
#example Example 3: Shadows
{At the same time of day, the sun makes similar triangles. A pole of 1.5 meters has a shadow of 2 meters. A tower has a shadow of 46 meters. 46 ÷ 2 = 23, so it is 23 × 1.5 = 34.5 meters high.|At the same time of day, the sun makes similar triangles. A pole of 5 feet has a shadow of 7 feet. A tower has a shadow of 119 feet. 119 ÷ 7 = 17, so it is 17 × 5 = 85 feet high.}
#example Example 4: Two lines that cross
Between two parallel lines AB and CD, the lines AC and BD cross at O. OA matches OC, and OB matches OD. AB matches CD.
#example Example 5: Angles
KLM is similar to RST. K = 51° and S = 70°. Then L = 70° and M = 180° − 51° − 70° = 59°.
#example Example 6: Find a part
{DE is 13, BC is 39, and AD is 11 centimeters long. The factor is 3, so AB is 33 centimeters. DB is 33 − 11 = 22 centimeters.|DE is 13, BC is 52, and AD is 11 inches long. The factor is 4, so AB is 44 inches. DB is 44 − 11 = 33 inches.}
#example Example 7: A lamp and a shadow
{Lena is 1.6 meters tall and stands 7 meters from a street lamp. In the light of the lamp, Lena has a shadow of 2 meters. How high is the lamp?
1. Small triangle: Lena and her shadow. Large triangle: the lamp and the whole way to the end of the shadow.
2. The whole way is 7 + 2 = 9 meters.
3. The factor is 9 ÷ 2 = 4.5.
4. The lamp is 4.5 × 1.6 = **7.2 meters** high.|Lena is 5.2 feet tall and stands 14 feet from a street lamp. In the light of the lamp, Lena has a shadow of 5 feet. How high is the lamp?
1. Small triangle: Lena and her shadow. Large triangle: the lamp and the whole way to the end of the shadow.
2. The whole way is 14 + 5 = 19 feet.
3. The factor is 19 ÷ 5 = 3.8.
4. The lamp is 3.8 × 5.2 = **19.76 feet** high.}
#watch Watch out
Do not divide AD by DB. DB is no side of a triangle that is similar.
#check Check yourself
Is the side of the larger triangle really longer?
#sum Remember
- Match the sides, divide, multiply.
- Use whole sides, not parts.
- Sun and lamps make similar triangles.`,
}, {
  tg: { "Example 1: Move every corner": fig([[-4, -1], [-2, -1], [-3, 1]], [[0, 1], [2, 1], [1, 3]]) },
  tw: { "Example 4: From a graph": fig([[-4, 2], [-2, 1], [-2, 4]], [[1, -1], [3, -2], [3, 1]]) },
  mg: { "Example 1: Across the y-axis": fig([[-4, 1], [-1, 1], [-2, 3]], [[4, 1], [1, 1], [2, 3]]) },
  rg: { "Example 1: A quarter turn": fig([[4, 1], [2, 1], [4, 3]], [[-1, 4], [-1, 2], [-3, 4]]) },
  id: { "Example 2: Reflection": fig([[-4, 0], [-1, 1], [-2, 3]], [[4, 0], [1, 1], [2, 3]]) },
  rw: { "Example 4: From a graph": fig([[4, 1], [4, 3], [2, 1]], [[1, 4], [3, 4], [1, 2]]) },
  de: { "Example 3: Another mirror line": fig([[-4, 1], [-2, 0], [-3, 3]], [[2, 1], [0, 0], [1, 3]]) },
  ch: { "Example 2: Find the second move": fig([[-4, 1], [-1, 1], [-2, 3]], [[0, -2], [3, -2], [2, -4]]) },
  sg: { "Example 1: A flip and a slide": fig([[-3, 1], [-1, 1], [-2, 4]], [[3, -2], [1, -2], [2, 1]]) },
  co: { "Example 1: Turned, but congruent": fig([[-4, 0], [-1, 0], [-4, 2]], [[3, -3], [3, 0], [1, -3]]) },
  dg: { "Example 1: Two times as large": fig([[1, 1], [2, 0], [1, 2]], [[2, 2], [4, 0], [2, 4]]) },
  dw: { "Example 3: From a graph": fig([[2, 1], [0, 2], [-1, -1]], [[4, 2], [0, 4], [-2, -2]]) },
  sj: { "Example 3: Triangles": fig([[-4, 1], [-2, 1], [-4, 2]], [[0, 0], [4, 0], [0, 2]]) },
  ap: { "Example 1: Corresponding angles": across(["1", "2", "3", "4", "5", "6", "7", "8"]) },
  am: { "Example 1: Equal or not?": across(["", "41°", "", "", "", "41°", "", ""]) },
  ax: { "Example 1: Equal": across(["", "7x + 2", "", "", "", "8x − 5", "", ""]) },
  tm: { "Example 1: Two angles are known": angs(TR, T3, [[0, 1, 2, "58°"], [1, 2, 0, "39°"], [2, 0, 1, "?"]]) },
  ts: { "Example 1: The proof": angs([[0, 0], [6, 0], [2, 3], [-1, 3], [6.5, 3]], [[3, 4], [0, 1], [1, 2], [2, 0]], [[2, 3, 0, "1"], [2, 0, 1, "2"], [2, 1, 4, "3"]], { par: [0, 1] }) },
  te: { "Example 1: Add the two far angles": angs([[0, 0], [4, 0], [1.7, 2.6], [6.5, 0]], [[0, 3], [1, 2], [2, 0]], [[0, 1, 2, "47°"], [2, 0, 1, "61°"], [1, 3, 2, "?"]]) },
  aa: { "Example 4: A line parallel to one side": angs([[2, 4], [0, 0], [6, 0], [1, 2], [4, 2]], [[0, 1], [0, 2], [1, 2], [3, 4]], [], { n: ["A", "B", "C", "D", "E"], par: [2, 3] }) },
  sl: { "Example 1: A line parallel to one side": angs([[2, 4], [0, 0], [6, 0], [1.2, 2.4], [3.6, 2.4]], [[0, 1], [0, 2], [1, 2], [3, 4]], [], { n: ["A", "B", "C", "D", "E"], par: [2, 3] }) },
});
