// Algebra 2 Topic 7: the introductions (src/math/intro.ts says how they are written). Every number in **bold** and every calculation
// in signs is kept out of the chapter's own questions. {metric|US} in the chapters with units.
import { intros } from "./build";
import { tP } from "./t07b";
import { PI, pT, tri, uc, W, wp, wv } from "./trig07";

const p = (x: ReturnType<typeof tri>) => x.pic!;
export const INTRO07 = intros({
  r1: `
# Three ratios in a right triangle
Take a right triangle and one of its two acute angles. Call this angle θ. That is a Greek letter, and you say "theta". Seen from θ, every side has a name:
- The **hypotenuse** is the longest side. It is opposite the right angle.
- The **opposite leg** does not touch θ.
- The **adjacent leg** is the leg beside θ. Adjacent means next to something.
All right triangles with the same angle θ have the same shape. They are similar. So the quotient of two sides depends only on θ, and not on the size of the triangle. These quotients have names:
- sine: sin θ = opposite leg / hypotenuse
- cosine: cos θ = adjacent leg / hypotenuse
- tangent: tan θ = opposite leg / adjacent leg
#example Example 1: See it
In this triangle, the leg opposite θ is 9, the leg beside θ is 40, and the hypotenuse is 41. So sin θ = 9/41, cos θ = 40/41, and tan θ = 9/40.
#example Example 2: The other acute angle
Now start from the angle at the top. The legs change places: 40 is opposite, and 9 is adjacent. So its sine is 40/41, and its tangent is 40/9.
#example Example 3: A side is missing
The legs are 11 and 60. What is the sine of the angle opposite 11?
1. Use the Pythagorean Theorem: 11² + 60² = 3,721, and its square root is 61.
2. The sine is 11/61.
#example Example 4: A larger triangle
The sides are 90, 400 and 410. All are 10 times as long as in Example 1. So the sine is 90/410, and in simplest form that is 9/41 again.
#example Example 5: From one ratio to another one
cos θ = 11/61. Draw a triangle with the adjacent leg 11 and the hypotenuse 61. The opposite leg is 60. So tan θ = 60/11.
#example Example 6: Find a side
tan θ = 9/40, and the hypotenuse is 820. In the small triangle, the hypotenuse is 41. Here it is 20 times as long. So the opposite leg is 180.
#example Example 7: The other angle, with a root
A and B are the two acute angles, and sin A = 8/9. What is tan B?
1. The leg opposite A is 8, and the hypotenuse is 9.
2. The other leg is √(81 − 64), and that is √17. This leg is opposite B.
3. So tan B = √17/8.
#watch Watch out
"Opposite" and "adjacent" depend on the angle. Put your finger on θ first. The leg that you do not touch is the opposite one.
#check Check yourself
Sine and cosine of an acute angle are always less than 1, because the hypotenuse is the longest side. The tangent can be any positive number.
#sum Remember
- Sine: opposite over hypotenuse.
- Cosine: adjacent over hypotenuse.
- Tangent: opposite over adjacent.`,
  sd: `
# Find a side with an angle and one side
In a right triangle, one side and one acute angle are enough to find the other sides. A calculator knows the sine, the cosine and the tangent of every angle. In this lesson, the values are given, rounded to two decimal places.
1. Mark the angle. Which side do you know, and which one do you look for?
2. Choose the ratio with exactly these two sides.
3. Write the equation, and solve it for x.
The ratios again: the sine is opposite over hypotenuse, the cosine is adjacent over hypotenuse, and the tangent is opposite over adjacent.
#example Example 1: See it
The hypotenuse is 50 long, and x is opposite the angle of 30°. These two sides belong to the sine: sin 30° = x/50. The sine of 30° is 0.5, so x is 25.
#example Example 2: The side beside the angle
The hypotenuse is {200 m|300 ft}, and the angle is 10°. cos 10° ≈ 0.98. The side beside the angle is {200 times 0.98, or 196 m|300 times 0.98, or 294 ft}.
#example Example 3: Without the hypotenuse
The leg beside an angle of 10° is {300 m|200 ft} long. tan 10° ≈ 0.18. So the opposite leg is {300 times 0.18, or 54 m|200 times 0.18, or 36 ft}.
#example Example 4: x is the hypotenuse
The leg opposite an angle of 10° is {34 m|51 ft} long. sin 10° ≈ 0.17.
1. Write the equation: {sin 10° = 34/x|sin 10° = 51/x}.
2. Now x stands below the line. So divide: {34 by 0.17 is 200. x is 200 m|51 by 0.17 is 300. x is 300 ft} long.
#example Example 5: A story
A ramp goes up at 10°. It is {150 m|250 ft} long. Its length is the hypotenuse, and its height is opposite the angle. So the height is {150 times 0.17, or 25.5 m|250 times 0.17, or 42.5 ft}.
#example Example 6: Looking down
From the top of a cliff, you see a ship 10° below the horizontal line. From the ship, the angle up to you is 10°, too. The height of the cliff is opposite this angle, and the distance of the ship is beside it. That is the tangent.
#example Example 7: Two triangles
A cross stands on top of a hill. From a point on flat ground, {1,000 m|3,000 ft} from the middle of the hill, the angle up to the top of the hill is 10°, and the angle up to the top of the cross is 11°. tan 10° ≈ 0.18 and tan 11° ≈ 0.19. How tall is the cross?
1. Height of the hill: {180 m|540 ft}.
2. Height of the top of the cross: {190 m|570 ft}.
3. The difference is the cross alone: {10 m|30 ft}.
#watch Watch out
If the unknown side stands below the line, you must divide by the ratio. The hypotenuse must always be the longest side.
#check Check yourself
Is your answer possible? A leg is shorter than the hypotenuse.
#sum Remember
- Choose the ratio by the two sides in the question.
- x above the line: multiply. x below the line: divide.
- Heights in two triangles: find both, then subtract.`,
  sp: `
# Two triangles with exact values
For most angles, the sine is a long decimal. But two right triangles have sides that you can write exactly, with roots.
Cut a square along its diagonal. You get a triangle with the angles 45°, 45° and 90°. If each leg is 1, the hypotenuse is √2, by the Pythagorean Theorem.
Cut a triangle with three equal sides of length 2 in the middle. You get a triangle with the angles 30°, 60° and 90°. The short leg is 1, the hypotenuse is 2, and the long leg is √(4 − 1), or √3.
- **45-45-90:** leg, leg, leg times √2.
- **30-60-90:** short leg, short leg times √3, short leg times 2.
The short leg is always opposite 30°, and the long leg is opposite 60°.
#example Example 1: See it
This is a 30-60-90 triangle. The short leg is 1, the long leg is √3, and the hypotenuse is 2.
#example Example 2: From a leg
The legs of a 45-45-90 triangle are 100. The hypotenuse is 100√2.
#example Example 3: From the hypotenuse of a 30-60-90 triangle
The hypotenuse is 200. Half of it is the short leg, 100. So the long leg is 100√3.
#example Example 4: From the hypotenuse of a 45-45-90 triangle
The hypotenuse is 100. A leg is 100 divided by √2. Multiply above and below the line by √2: 100√2/2, and that is 50√2.
#example Example 5: From the long leg
The long leg of a 30-60-90 triangle is 100. The short leg is 100 divided by √3, or 100√3/3. The hypotenuse is twice as long: 200√3/3.
#example Example 6: Exact values
The two triangles also give the exact values of the ratios:
- sin 30° = 1/2, cos 30° = √3/2, tan 30° = √3/3
- sin 45° = √2/2, cos 45° = √2/2, tan 45° = 1
- sin 60° = √3/2, cos 60° = 1/2, tan 60° = √3
#example Example 7: Two triangles side by side
A triangle has 30° on the left and 45° on the right. Its left side is 400 long. How long is the right side?
1. Draw the height. Now there are two right triangles.
2. On the left, the height is opposite 30°. So it is half of 400, and that is 200.
3. On the right, the height is a leg of a 45-45-90 triangle. So the right side is 200√2.
#watch Watch out
√2 belongs to 45°, and √3 belongs to 30° and 60°. Do not mix them.
#check Check yourself
√2 is about 1.4, and √3 is about 1.7. Is the hypotenuse the longest side?
#sum Remember
- 45-45-90: 1, 1, √2.
- 30-60-90: 1, √3, 2.
- To divide by a root, multiply above and below the line by this root.`,
  rc: `
# Three more ratios
A right triangle has three sides, so there are six ways to divide one side by another one. You know three of them. The other three are their reciprocals. They are turned over:
- cosecant: csc θ = hypotenuse / opposite leg, and that is 1/sin θ
- secant: sec θ = hypotenuse / adjacent leg, and that is 1/cos θ
- cotangent: cot θ = adjacent leg / opposite leg, and that is 1/tan θ
#example Example 1: See it
The leg opposite θ is 9, the leg beside θ is 40, and the hypotenuse is 41. So csc θ = 41/9, sec θ = 41/40, and cot θ = 40/9.
#example Example 2: Turn it over
cos θ = 11/61. So sec θ = 61/11.
#example Example 3: A side is missing
The hypotenuse is 61, and the leg opposite θ is 60. What is cot θ?
1. The other leg is the square root of 3,721 − 3,600, and that is 11.
2. cot θ is adjacent over opposite: 11/60.
#example Example 4: Exact values
cos 30° = √3/2. Turn it over: 2/√3. Multiply above and below the line by √3, and you get sec 30° = 2√3/3.
In the same way, csc 45° = √2, sec 60° = 2, and cot 30° = √3.
#example Example 5: From one ratio to another one
csc θ = 61/60. The hypotenuse is 61, and the opposite leg is 60. The adjacent leg is 11. So sec θ = 61/11.
#example Example 6: Which one is greater than 1?
The hypotenuse is the longest side. So the secant and the cosecant of an acute angle are always greater than 1.
#example Example 7: A sum of two ratios
sec θ = 41/9, and θ is an acute angle. What is csc θ + cot θ?
1. The hypotenuse is 41, and the adjacent leg is 9. So the opposite leg is 40.
2. csc θ = 41/40, and cot θ = 9/40.
3. Together that is 50/40, or 5/4.
#watch Watch out
The names do not go together as you may think. The **co**secant belongs to the sine, and the secant belongs to the **co**sine. In each pair, exactly one name begins with "co".
#check Check yourself
Multiply a ratio by its reciprocal. The product must be 1.
#sum Remember
- csc θ = 1/sin θ
- sec θ = 1/cos θ
- cot θ = 1/tan θ`,
  cv: `
# A second way to measure angles
A full turn has 360°. People chose this number long ago. But there is a more natural way: compare the arc of the angle with the radius of its circle.
An angle has **1 radian** if its arc is exactly as long as the radius. The whole circle is 2π times as long as the radius. So a full turn has 2π radians, and half a turn has π radians:
180° = π radians
- From degrees to radians: divide by 180 and multiply by π. Simplify the fraction.
- From radians to degrees: put 180° in the place of π.
#example Example 1: See it
This angle has 1 radian. Its arc is as long as the radius. It is a little more than 57°.
#example Example 2: Degrees to radians
10° is 10π/180, and that is π/18. 170° is 170π/180, or 17π/18.
#example Example 3: Radians to degrees
11π/18: put in 180° for π. 180° divided by 18 is 10°, and 11 times 10° is 110°.
#example Example 4: Angles to know by heart
- 30° = π/6, 45° = π/4, 60° = π/3, 90° = π/2
- 180° = π, 270° = 3π/2, 360° = 2π
#example Example 5: Parts of a turn, and negative angles
A full turn is 2π. So 1/18 of a turn is 2π/18, or π/9. An angle with a minus sign turns clockwise: −10° is −π/18.
#example Example 6: Radians without π
An angle of 1.2 radians is a real angle, too. π is about 3.14, so half of π is about 1.57. The axes cut the plane into four quadrants. Going counterclockwise from the positive x-axis, they are called Quadrant I, II, III and IV.
- Quadrant I: from 0 to 1.57
- Quadrant II: from 1.57 to 3.14
- Quadrant III: from 3.14 to 4.71
- Quadrant IV: from 4.71 to 6.28
So 1.2 radians end in Quadrant I.
#example Example 7: A triangle
In a triangle, angle A has 2π/9 radians. Angle B is 60° greater than angle C. How large is angle B in radians?
1. 2π/9 is 40°. So B and C are 140° together.
2. Without the 60°, 80° are left for two equal angles. So C is 40°, and B is 100°.
3. 100° is 5π/9.
#watch Watch out
A half turn is π, and a full turn is 2π. Do not write 180° for 2π.
#check Check yourself
Compare with the angles that you know. 50° must be a little less than π/3.
#sum Remember
- 180° is π radians.
- To compare angles, write all of them in the same unit.
- An angle with the sign ° is in degrees. Without it, it is in radians.`,
  arc: `
# Arc length with radians
One radian cuts off an arc as long as the radius. Two radians cut off an arc of two radii, and so on. So with radians, the length of an arc is very easy:
arc = radius × angle
In letters, s = rθ. The angle must be in radians.
#example Example 1: See it
The radius is 50, and the angle is 2π/5. The arc is 50 times 2π/5, and that is 20π.
#example Example 2: A number without π
The radius is {70 cm|60 in.}, and the angle is 1.1 radians. The arc is {77 cm|66 in.} long.
#example Example 3: Find the radius
An angle of π/9 cuts off an arc of {10π cm|6π in.}. Divide the arc by the angle: {10π divided by π/9 is 90. So the radius is 90 cm|6π divided by π/9 is 54. So the radius is 54 in.}.
#example Example 4: Find the angle
On a circle with a radius of {100 cm|50 in.}, an arc is {20π cm|10π in.} long. The angle is arc divided by radius: π/5. In degrees, that is 36°.
#example Example 5: An angle in degrees
The angle is 20°, and the radius is {90 cm|45 in.}. First change to radians: 20° is π/9. So the arc is {10π cm|5π in.} long.
#example Example 6: A clock
A minute hand turns through a full turn, 2π, in 60 minutes. In 12 minutes, that is a fifth of it: 2π/5. If the hand is {50 cm|25 in.} long, its tip moves {20π cm|10π in.}.
#example Example 7: All around a slice
A slice of a circle has a radius of {45 cm|18 in.} and an angle of 20°. How long is the line all around it?
1. 20° is π/9. The arc is {5π cm|2π in.}.
2. There are also two straight edges, each as long as the radius: {90 cm|36 in.}.
3. All around, it is {90 + 5π cm|36 + 2π in.}. You cannot make this shorter, because π is not a whole number.
#watch Watch out
Never put degrees into arc = radius × angle. Change them to radians first.
#check Check yourself
The whole circle is 2π times the radius. Your arc must be shorter than that.
#sum Remember
- Arc: radius times angle.
- Radius: arc divided by angle.
- Angle in radians: arc divided by radius.`,
  cot: `
# Different angles, the same end
Put an angle on the coordinate plane: its corner is at (0, 0), and it starts at the positive x-axis. A positive angle turns counterclockwise. A negative angle turns clockwise.
An angle can have more than a full turn. After a full turn, you are at the same place again. So different angles can end at the same place. They are called **coterminal**. "Terminal" means at the end.
Coterminal angles differ by full turns: by 360°, 720° and so on, or by 2π, 4π and so on.
#example Example 1: See it
An angle of 410° makes a full turn and then 50° more. So it is coterminal with 50°.
#example Example 2: A large angle
Which angle between 0° and 360° is coterminal with 1,084°? Subtract 360° until the angle is small enough: 724°, 364°, 4°. It is 4°.
#example Example 3: A negative angle
−356°: add a full turn. It is coterminal with 4°.
#example Example 4: With radians
15π/7: a full turn is 2π, or 14π/7. Take it away, and π/7 is left.
#example Example 5: A negative partner
Which negative angle is coterminal with 3π/7? Subtract 14π/7: −11π/7.
#example Example 6: Is it coterminal?
Are 17° and 557° coterminal? The difference is 540°. That is one and a half turns, and not a whole number of full turns. So they are not. They end on opposite sides.
#example Example 7: Count them
How many angles between −4π and 3π are coterminal with 7°?
1. In degrees, the interval goes from −720° to 540°.
2. Go down from 7°: −353° and −713° are inside. −1,073° is too far.
3. Go up from 7°: 367° is inside. 727° is too far.
4. So there are 4 angles: −713°, −353°, 7° and 367°.
#watch Watch out
Half a turn is not enough. 180° more brings you to the opposite side. And −40° is not coterminal with 40°, because it turns the other way.
#check Check yourself
Subtract the two angles. Is the difference a whole number of full turns?
#sum Remember
- Add or subtract 360° or 2π, as often as you like.
- With radians, write 2π with the same denominator first.
- To mix degrees and radians, change one of them.`,
  rf: `
# The nearest way to the x-axis
The x-axis and the y-axis cut the plane into four quadrants. Going counterclockwise, an angle ends in
- Quadrant I, between 0° and 90°,
- Quadrant II, between 90° and 180°,
- Quadrant III, between 180° and 270°,
- Quadrant IV, between 270° and 360°.
The **reference angle** is the acute angle between the end of an angle and the x-axis. It is never negative, and never greater than 90°. In the next chapters, it helps you to find exact values for large angles.
For an angle between 0° and 360°:
- In Quadrant I, it is the angle itself.
- In Quadrant II, subtract the angle from 180°.
- In Quadrant III, subtract 180° from the angle.
- In Quadrant IV, subtract the angle from 360°.
#example Example 1: See it
168° ends in Quadrant II. From there to the x-axis, 12° are missing. So the reference angle is 12°.
#example Example 2: Quadrant III
187° goes 7° past the x-axis. The reference angle is 7°.
#example Example 3: Quadrant IV
353°: 7° are missing to a full turn. The reference angle is 7° again.
#example Example 4: With radians
13π/7 ends in Quadrant IV, because a full turn is 14π/7. The reference angle is π/7.
#example Example 5: Large and negative angles
First find the coterminal angle between 0° and 360°. 893° minus two full turns is 173°. Its reference angle is 7°.
#example Example 6: Go back to the angle
An angle in Quadrant III has the reference angle π/7. So it is π and π/7 more: 8π/7.
#example Example 7: A riddle
An angle between 0° and 360° ends in Quadrant II. It is 44 times as large as its reference angle. What is the angle?
1. Call the reference angle a. In Quadrant II, the angle is 180° − a.
2. So 180° − a = 44a, and 180° = 45a.
3. a is 4°, and the angle is 176°.
#watch Watch out
Always measure to the x-axis, never to the y-axis. So 100° has the reference angle 80°, and not 10°.
#check Check yourself
Is your reference angle acute? If not, you measured to the wrong side.
#sum Remember
- First make the angle lie between 0° and 360°.
- Find the quadrant.
- Then measure the shortest way to the x-axis.`,
  un: `
# Sine and cosine for every angle
In a right triangle, an angle must be less than 90°. But the unit circle gives every angle a sine and a cosine. The **unit circle** has its center at (0, 0) and the radius 1.
Let an angle θ end on this circle, at the point (x, y). In Quadrant I, you can draw a right triangle there. Its hypotenuse is 1, its adjacent leg is x, and its opposite leg is y. So:
- cos θ = x
- sin θ = y
- tan θ = y/x
We use the same rule for all other angles. So sine and cosine can also be negative or 0. In Quadrant II, x is negative. In Quadrant III, x and y are negative. In Quadrant IV, y is negative.
#example Example 1: See it
θ ends at the point (−9/41, 40/41). So cos θ = −9/41, sin θ = 40/41, and tan θ = −40/9.
#example Example 2: The axes
90° ends at (0, 1). So sin 90° = 1, and cos 90° = 0. And tan 90°? You cannot divide by 0. So it has no value.
The other ends on the axes are (1, 0) for 0, (−1, 0) for π, and (0, −1) for 3π/2.
#example Example 3: The special angles
For 60°, the triangle with the sides 1/2, √3/2 and 1 gives the point (1/2, √3/2). For 45°, it is (√2/2, √2/2), and for 30° it is (√3/2, 1/2).
#example Example 4: In another quadrant
120° ends in Quadrant II. Its point is the mirror image of the one for 60°: (−1/2, √3/2).
#example Example 5: Signs
sin θ is negative and tan θ is positive. So y is negative, and x must be negative, too. θ ends in Quadrant III.
#example Example 6: One coordinate is missing
Every point of the unit circle fits x² + y² = 1, because the radius is 1. Let x = 11/61 in Quadrant IV. Then y² = 1 − 121/3721, and that is 3600/3721. So y is 60/61 or −60/61. In Quadrant IV, it is −60/61.
#example Example 7: Half a turn more
θ ends in Quadrant I, and sin θ = 9/41. What is cos(θ + π)?
1. The other coordinate is 40/41. So θ ends at (40/41, 9/41).
2. π is half a turn. The point goes to the opposite side: (−40/41, −9/41).
3. The cosine is the first coordinate: −40/41.
#watch Watch out
The cosine comes first in the point, and the sine comes second. Many people switch them.
#check Check yourself
Sine and cosine always lie between −1 and 1. Do the signs fit the quadrant?
#sum Remember
- On the unit circle, a point is (cos θ, sin θ).
- The tangent is y divided by x.
- x² + y² = 1 gives the missing coordinate, and the quadrant gives its sign.`,
  es: `
# Exact values in three steps
You know the exact values for 30°, 45° and 60°. The unit circle is symmetric. So you can use them for many other angles, too:
1. Find the quadrant in which the angle ends.
2. Find the reference angle, and take the value for it.
3. Choose the sign for this quadrant.
Which signs? Think of the point (x, y): the cosine is x, the sine is y, and the tangent is y/x.
- Quadrant I: all are positive.
- Quadrant II: only the sine is positive.
- Quadrant III: only the tangent is positive.
- Quadrant IV: only the cosine is positive.
#example Example 1: See it
This angle has 150°. It ends in Quadrant II, and its reference angle is 30°. There, x is negative. So its cosine is that of 30° with a minus sign: −√3/2.
#example Example 2: The values to know
- 30° or π/6: sine 1/2, cosine √3/2, tangent √3/3
- 45° or π/4: sine √2/2, cosine √2/2, tangent 1
- 60° or π/3: sine √3/2, cosine 1/2, tangent √3
#example Example 3: Any reference angle
This works for all angles, not only the special ones. 187° has the reference angle 7° and ends in Quadrant III. So sin 187° = −sin 7°.
#example Example 4: With radians
4π/3 is a little more than π. It ends in Quadrant III, and its reference angle is π/3. The tangent is positive there, so it is √3.
#example Example 5: Large and negative angles
Take away or add full turns first. −45° ends in Quadrant IV. So its sine is −√2/2.
#example Example 6: A calculation
In a longer expression, first find each exact value with its sign. Then multiply, and add last: 20 sin(7π/6) is 20 times −1/2, or −10.
#example Example 7: Find all angles
2 cos θ − √3 = 0, and θ is between 0 and 2π. What are the solutions?
1. Solve for the cosine: it is √3/2.
2. The reference angle is π/6.
3. The cosine is positive in the Quadrants I and IV. So θ is π/6 or 11π/6.
#watch Watch out
Do not stop after one solution. In one full turn, there are usually two angles with the same sine, cosine or tangent.
#check Check yourself
Make a small drawing of the angle. Is the end above or below the x-axis? Is it to the left or to the right of the y-axis?
#sum Remember
- The reference angle gives the number.
- The quadrant gives the sign.
- Coterminal angles have the same values.`,
  ec: `
# Turn the values over
csc θ, sec θ and cot θ are the reciprocals of sine, cosine and tangent. So for any angle, you can go the same way as before:
1. Find the quadrant and the reference angle.
2. Find the sine, the cosine or the tangent with its sign.
3. Turn it over. If a root stands below the line, multiply above and below by it.
A reciprocal has the same sign. So the cosecant has the sign of the sine, the secant that of the cosine, and the cotangent that of the tangent.
#example Example 1: See it
This angle has 240°. It ends in Quadrant III, and its reference angle is 60°. Its cosine is −1/2. So its secant is −2.
#example Example 2: A root below the line
The sine of 60° is √3/2. Turned over, that is 2/√3. Multiply above and below the line by √3: csc 60° = 2√3/3.
#example Example 3: The special values
- 30°: csc 2, sec 2√3/3, cot √3
- 45°: csc √2, sec √2, cot 1
- 60°: csc 2√3/3, sec 2, cot √3/3
#example Example 4: No value
You cannot divide by 0. The cosine of 90° is 0, so sec 90° has no value. The sine of 180° is 0, so csc 180° and cot 180° have no value.
And cot 90°? There, x is 0 and y is 1. The cotangent is x/y, so it is 0.
#example Example 5: A negative angle
−30° ends in Quadrant IV. The sine is −1/2, so the cosecant is −2.
#example Example 6: A product
csc(π/6) × sec(π/3): both values are 2. So the product is 4.
#example Example 7: From one ratio and a sign
sec θ = −41/9, and sin θ is positive. What is cot θ?
1. The secant is negative, so x is negative. The sine is positive, so y is positive. That is Quadrant II.
2. The hypotenuse is 41, and the adjacent leg is 9. The other leg is 40. So x is −9, and y is 40.
3. The cotangent is x/y: −9/40.
#watch Watch out
1 divided by −1/2 is −2, not −1/2. Only 1 and −1 stay the same when you turn them over.
#check Check yourself
Secant and cosecant are never between −1 and 1, because sine and cosine are never greater than 1.
#sum Remember
- First sine, cosine or tangent, then turn it over.
- The sign stays the same.
- If the sine, the cosine or the tangent is 0, its reciprocal has no value.`,
  se: `
# The graph of the sine is a wave
Let a point go around the unit circle, and draw its height for every angle x. The height is sin x. It starts at 0, goes up to 1, back to 0, down to −1, and back to 0. After a full turn, everything repeats. So the graph is a wave.
- The line in the middle of the wave is the **midline**. Here, it is the x-axis.
- The distance from the midline to the highest point is the **amplitude**.
- The length of one whole wave is the **period**. For sin x, it is 2π.
f(x) = a sin(bx) is a wave, too. Its amplitude is a without its sign, and its period is 2π divided by b. If a is negative, the wave is turned over: it goes down first.
#example Example 1: See it
This is the graph of f(x) = 6 sin(2x). It starts at (0, 0) and goes up to 6. The amplitude is 6. One wave is π long, and 2π divided by 2 is π.
#example Example 2: Read the amplitude
A wave goes from −20 to 20. Its midline is the x-axis. So the amplitude is 20, and not 40.
#example Example 3: Read the period
Start at (0, 0). Go up and down and back to the midline. Only then is one wave complete. If that takes π/5, the period is π/5.
#example Example 4: From the period to b
b is 2π divided by the period. For the period π/5, that is 2π × 5/π, or 10. So b is 10.
#example Example 5: A long wave
The period is 8π. Then b is 2π divided by 8π, or 1/4. A small b makes a long wave.
#example Example 6: Numbers without π
On some graphs, the x-axis has whole numbers. The period is 20. Then b is 2π/20, or π/10. The rule is a sin((π/10)x).
#example Example 7: From one point
f(x) = a sin(bx), and a and b are positive. The first highest point on the right is (π/10, 20). What is f(7π/30)?
1. The highest point comes after a quarter of a wave. So the period is four times π/10, or 2π/5.
2. b is 2π divided by 2π/5, and that is 5. The amplitude is 20. So f(x) = 20 sin(5x).
3. Put in 7π/30: inside, it is 7π/6. Its sine is −1/2. So the value is −10.
#watch Watch out
From a highest to the next lowest point, it is only half a wave. Use the whole wave for the period.
#check Check yourself
Put the x-value of the first highest point into your rule. Inside the parentheses, you must get π/2.
#sum Remember
- Amplitude: from the midline to the top.
- b = 2π divided by the period.
- The graph goes down first: a is negative.
- After one period, all values repeat.`,
  cq: `
# The cosine starts at the top
The cosine is the first coordinate of the point on the unit circle. For the angle 0, this point is (1, 0). So the cosine starts at 1, its highest value. After a quarter of a turn, it is 0. After half a turn, it is −1. Then it goes back.
f(x) = a cos(bx) has the amplitude a without its sign, and the period 2π divided by b, just like the sine. Only the start is different:
- A sine starts on its midline.
- A cosine starts at its highest point. If a is negative, it starts at its lowest point.
#example Example 1: See it
This is the graph of f(x) = 6 cos(3x). It starts at (0, 6). One wave is 2π/3 long.
#example Example 2: Sine or cosine?
Look at the y-axis. A graph goes through (0, 0): that is a sine. A graph has its highest or lowest point there: that is a cosine.
#example Example 3: Find a
A cosine graph goes through (0, −20). The cosine of 0 is 1. So a is −20.
#example Example 4: Find b
From one highest point to the next one, it is π/5. That is the period. So b is 2π divided by π/5, and that is 10.
#example Example 5: From the top to the bottom
A cosine starts at its highest point, (0, 20). Its first lowest point is (7π, −20). That is half a wave, so the period is 14π. b is 2π divided by 14π, or 1/7.
#example Example 6: Numbers without π
The wave starts at its lowest point, (0, −7), and it is 20 long. Then b is 2π/20, or π/10. So the rule is f(x) = −7 cos((π/10)x).
#example Example 7: From a zero
f(x) = a cos(bx) goes through (0, 20), and b is positive. It first crosses the x-axis at x = π/10. What is f(2π/15)?
1. The cosine is 0 after a quarter of a wave. So the period is four times π/10, or 2π/5, and b is 5.
2. For x = 0, the value is 20. So f(x) = 20 cos(5x).
3. Put in 2π/15: inside, it is 2π/3. Its cosine is −1/2. So the value is −10.
#watch Watch out
A cosine crosses the x-axis after a quarter of its period. A sine does so after half of it.
#check Check yourself
Put x = 0 into your rule. Do you get the height on the y-axis?
#sum Remember
- The start of the wave tells you sine or cosine.
- The value at 0 is a.
- b = 2π divided by the period.`,
  c1: `
# Move a wave
You have moved many graphs. Waves move in the same way:
- cos x + k moves the graph up by k. A negative k moves it down.
- cos(x − h) moves the graph to the right by h. cos(x + h) moves it to the left.
A move does not change the amplitude or the period. But a move up or down changes the **midline**. It is now y = k.
#example Example 1: See it
This is the graph of y = 2 cos x + 5. The dashed midline is y = 5. The wave goes 2 up from there, to 7, and 2 down, to 3.
#example Example 2: To the side
y = cos(x − π/7). The cosine has its highest point where the parentheses are 0. That is at x = π/7. So the graph is moved π/7 to the right.
#example Example 3: Inside or outside?
In cos x − 20, the number stands outside. It changes y, so the graph moves 20 down. In cos(x − π/20), the number stands inside, with x. So the graph moves to the side.
#example Example 4: From the graph to the rule
A cosine graph with the amplitude 20 has a highest point at x = 3π/7. Write x − 3π/7 in the place of x: f(x) = 20 cos(x − 3π/7).
#example Example 5: With a number in front of x
Move 20 cos(7x) to the left by π/9. Write x + π/9 in the place of x: 20 cos(7(x + π/9)). The 7 multiplies the whole group.
#example Example 6: The range
y = −20 cos(7x) + 30. The cosine goes from −1 to 1, so −20 cos(7x) goes from −20 to 20. Add 30: the range is [10, 50]. Both ends belong to it.
#example Example 7: The smallest move
How far must you move y = cos(20x) to the right, so that it becomes y = −cos(20x)?
1. The minus sign turns the wave over. So the highest points must come to the places of the lowest ones.
2. That is half a wave.
3. The period is 2π divided by 20, or π/10. Half of it is π/20.
After a whole wave, the graph lies on its old place again.
#watch Watch out
The sign inside the parentheses looks wrong to many people: x − h moves the graph to the right.
#check Check yourself
Where is the highest point now? Put its x-value into the rule. The parentheses must give 0.
#sum Remember
- Number outside: up or down, and the midline moves.
- Number inside, with x: to the side.
- Highest value: midline plus amplitude. Lowest value: midline minus amplitude.`,
  gs: `
# Five key points for a sine graph
To draw one wave of y = a sin(bx), you need only five points. Cut the period into four equal parts:
- start: 0
- after one quarter: a
- after two quarters: 0
- after three quarters: −a
- after the whole period: 0
Then join the points with a smooth curve, and repeat it.
#example Example 1: See it
This is y = 6 sin(2x). The period is π, so a quarter is π/4. The key points are (0, 0), (π/4, 6), (π/2, 0), (3π/4, −6) and (π, 0).
#example Example 2: Another wave
y = 20 sin(7x). The period is 2π/7. A quarter of it is π/14. So the first highest point is (π/14, 20), and the first lowest point is (3π/14, −20).
#example Example 3: Turned over
y = −20 sin(7x) goes down first. Its first lowest point is (π/14, −20).
#example Example 4: Where does it cross the x-axis?
A sine crosses the x-axis after every half period. For sin(7x), half a period is π/7. So it crosses at π/7, 2π/7, 3π/7 and so on.
#example Example 5: Rising and falling
y = 20 sin(7x) rises until π/14. Then it falls until 3π/14, for half a period. Then it rises again until 5π/14.
#example Example 6: Count the waves
From 0 to 2π, sin(bx) has b waves. So sin(20x) has 20 waves there, and from 0 to π it has only 10. Each wave has one highest and one lowest point.
#example Example 7: How many solutions?
How many solutions does 20 sin(9x) = 11 have between 0 and 2π?
1. Look at the graph of 20 sin(9x), and think of a horizontal line at the height 11.
2. Each wave goes up to 20. So it meets this line two times: on its way up and on its way down.
3. There are 9 waves. So there are 18 solutions.
With the height 20, each wave meets the line only once, at its top. And with the height 21, there is no solution at all.
#watch Watch out
A greater number in front of x makes the waves shorter, not longer.
#check Check yourself
Put your x-value into the rule. At the first highest point of a positive sine, the parentheses must give π/2.
#sum Remember
- Period: 2π divided by b.
- A quarter of the period takes you to the next key point.
- Heights of the key points: 0, a, 0, −a, 0.`,
  gc: `
# Five key points for a cosine graph
For y = a cos(bx), cut the period into four equal parts again. The cosine starts at its highest point:
- start: a
- after one quarter: 0
- after two quarters: −a
- after three quarters: 0
- after the whole period: a
#example Example 1: See it
This is y = 6 cos(2x). The period is π, so a quarter is π/4. The key points are (0, 6), (π/4, 0), (π/2, −6), (3π/4, 0) and (π, 6).
#example Example 2: The zeros
y = 20 cos(7x). The period is 2π/7, and a quarter of it is π/14. The graph crosses the x-axis at π/14, then at 3π/14, and then again after every half period.
#example Example 3: Turned over
y = −20 cos(7x) starts at its lowest point, (0, −20). Its first highest point comes after half a period: (π/7, 20).
#example Example 4: The highest point after the start
y = 20 cos(7x) starts at a highest point on the y-axis. The next one to the right comes after a whole period, at (2π/7, 20).
#example Example 5: Above or below the x-axis
y = 20 cos(7x) is negative between π/14 and 3π/14. Then it is positive between 3π/14 and 5π/14.
#example Example 6: A table of key points
y = −20 cos(7x) for x = 0, π/14, π/7, 3π/14 and 2π/7. The cosine is 1, 0, −1, 0 and 1. Multiply by −20: the values are −20, 0, 20, 0 and −20.
#example Example 7: The sum of all solutions
20 cos(10x) = 11 has many solutions between 0 and 2π. What is their sum?
1. There are 10 waves, and each one comes to the height 11 two times. So there are 20 solutions.
2. The graph looks the same on both sides of x = π. So the solutions make pairs. The two numbers of a pair are equally far from π, and their sum is 2π.
3. There are 10 pairs. So the sum is 20π.
You do not need to know a single solution.
#watch Watch out
The first zero of a cosine comes after a quarter of its period, not after half of it.
#check Check yourself
Put x = 0 into the rule. The graph must start at this height.
#sum Remember
- Heights of the key points: a, 0, −a, 0, a.
- The graph is symmetric about the y-axis and about every highest and lowest point.
- A negative a: start at the lowest point.`,
  gb: `
# Two waves together
Sine and cosine have the same shape. They only start at different points. So for every graph, ask three questions:
1. What is at x = 0? On the midline, it is a sine. At the top or at the bottom, it is a cosine.
2. Which way does it go? That gives the sign of a.
3. How long is one wave? That gives b.
#example Example 1: See it
The blue graph is y = 3 sin x, and the red graph is y = 3 cos x. The sine starts at (0, 0), and the cosine starts at (0, 3). Between 0 and 2π, they meet two times.
#example Example 2: Name the graph
A graph has its lowest point at (0, −20), and it first crosses the x-axis at x = π/18. It is a cosine with a minus sign. A quarter of the period is π/18, so the period is 2π/9. The rule is y = −20 cos(9x).
#example Example 3: Compare two functions
f(x) = 20 sin(9x) and g(x) = 30 cos(11x). g has the greater amplitude, 30. And g has the shorter period, because 11 is greater than 9.
#example Example 4: A fraction in front of x
In y = 20 sin((2/9)x), divide 2π by 2/9. The period is 9π.
#example Example 5: Solutions are meeting points
At a point where two graphs meet, both functions have the same value. So to solve an equation with two functions, draw both graphs, and count or read the meeting points.
#example Example 6: Solve it exactly
7 sin x = 7 cos x. Divide both sides by 7 cos x. On the left, sine over cosine is the tangent. So tan x = 1. In one turn, that is π/4 and 5π/4. Both are half a turn apart, because there sine and cosine have the same sign.
#example Example 7: With a number in front of x
Where do y = 11 sin(9x) and y = 11 cos(9x) meet for the second time, to the right of the y-axis?
1. Divide by the cosine: tan(9x) = 1.
2. So 9x is π/4, 5π/4, 9π/4 and so on.
3. Take the second one, and divide by 9: x = 5π/36.
#watch Watch out
At a meeting point, sine and cosine must have the same sign. In Quadrant II and in Quadrant IV, they do not.
#check Check yourself
Put your x-value into both functions. Do you get the same value?
#sum Remember
- Start on the midline: sine. Start at the top or bottom: cosine.
- Same value: the graphs meet.
- sin x divided by cos x is tan x.`,
  wp: `
# From properties to a rule
Sometimes there is no graph, only a description. Four numbers are enough for the rule y = a cos(bx) + k or y = a sin(bx) + k:
- The **midline** k is the mean of the highest and the lowest value.
- The **amplitude** is half the distance between these two values.
- b is 2π divided by the period.
- The start tells you sine or cosine, and the sign of a. At the top: cosine. At the bottom: cosine with a minus sign. On the midline: sine.
#example Example 1: See it
This wave goes between −1 and 5. The midline is y = 2, and the amplitude is 3. It starts at the top, so it is a cosine. Its period is 2π, so b is 1. The rule is y = 3 cos x + 2.
#example Example 2: Highest and lowest value
A wave goes between −30 and 70. The sum of both is 40, so the midline is y = 20. The distance is 100, so the amplitude is 50.
#example Example 3: The period has π
The period is 2π/9. So b is 9. With the amplitude 20, a sine has the rule y = 20 sin(9x).
#example Example 4: The period is a whole number
The period is 14. Then b is 2π/14, or π/7. A cosine with the amplitude 20 has the rule y = 20 cos((π/7)x).
#example Example 5: From two points
A highest point is (11, 70), and the next lowest point is (31, −30). From 11 to 31, it is 20, and that is half a period. So the period is 40, and b is π/20.
#example Example 6: A wave in time
A light changes between 42 and 58 percent. One wave takes 14 seconds, and it starts at the lowest value. The midline is 50, and the amplitude is 8. So f(t) = −8 cos((π/7)t) + 50.
#example Example 7: Find a value
The loudness of a horn changes like a wave. It starts at its highest value, 96 decibels. After 15 seconds, it comes to its lowest value, 36 decibels, for the first time. What is the value after 5 seconds?
1. The midline is 66, and the amplitude is 30.
2. Half a period is 15 seconds, so the period is 30 seconds, and b is π/15.
3. So f(t) = 30 cos((π/15)t) + 66.
4. For t = 5, the angle is π/3, and its cosine is 1/2. So the value is 15 more than 66, and that is 81.
#watch Watch out
The time from the highest to the lowest value is only half a period.
#check Check yourself
Midline plus amplitude must give the highest value, and midline minus amplitude the lowest one.
#sum Remember
- Midline: mean of the highest and the lowest value.
- Amplitude: half their distance.
- b: 2π divided by the period.`,
  sy: `
# Use symmetry, save work
If you know one value of a function, symmetry and the period give you many more.
**Even functions** look the same on both sides of the y-axis: f(−x) = f(x). The cosine is even.
**Odd functions** change their sign: f(−x) = −f(x). Turn the graph by half a turn around (0, 0), and it looks the same. The sine and the tangent are odd.
**Period:** sine and cosine repeat after every 2π, and the tangent repeats after every π. So whole periods change nothing.
#example Example 1: See it
The two marked points on the cosine graph are equally far from the y-axis. They have the same height: cos(−π/3) = cos(π/3).
#example Example 2: Even or odd
sin x = 0.05. So sin(−x) = −0.05. If cos x = 0.05, then cos(−x) = 0.05.
#example Example 3: Whole periods
sin x = 0.05. So sin(x + 20π) = 0.05, because 20π is 10 periods. And tan(x + 9π) = tan x, because the period of the tangent is π.
#example Example 4: Any function with a period
f has the period 20, and f(3) = 50. Then f(103) = 50, too, because 100 is 5 periods.
#example Example 5: Half a turn on the unit circle
x + π ends on the opposite side of the circle. Both coordinates change their signs. So sin(x + π) = −sin x, and cos(x + π) = −cos x.
The angle π − x is the mirror image of x on the other side of the y-axis. The height is the same, but the first coordinate changes its sign. So sin(π − x) = sin x, and cos(π − x) = −cos x.
The angle 2π − x ends where −x ends.
#example Example 6: Which function is even?
y = 20 cos(7x) + 3 is even, because neither the factor nor the added number changes the symmetry. y = 20 sin(7x) is odd. But y = sin x + 3 is neither even nor odd: at −x, the 3 does not change its sign.
#example Example 7: Three angles in one sum
sin x = 0.05. What is 20 sin(−x) + 30 sin(x + 2π) + 40 sin(π − x)?
1. sin(−x) = −sin x. So the first part is −20 sin x.
2. 2π is a whole period. So the second part is 30 sin x.
3. sin(π − x) = sin x. So the third part is 40 sin x.
4. Together, that is 50 sin x, or 2.5.
#watch Watch out
A half turn is not a period of sine and cosine. After π, they have the other sign.
#check Check yourself
Draw a small unit circle with both angles. Compare the heights for the sine, and the first coordinates for the cosine.
#sum Remember
- cos(−x) = cos x, sin(−x) = −sin x, tan(−x) = −tan x.
- Period 2π: sine and cosine. Period π: tangent.
- Simplify every angle first, and work out the numbers last.`,
  tg: `
# A graph with many pieces
The tangent is sine divided by cosine. Where the cosine is 0, the tangent has no value. There, the graph has a vertical **asymptote**: it comes closer and closer to this line, and goes up or down without an end.
The graph of y = tan x
- goes through (0, 0), and through (π/4, 1),
- has asymptotes at x = π/2 and x = −π/2,
- rises between two asymptotes, and repeats after every π.
So the period of the tangent is π, and not 2π. And there is no amplitude, because there is no highest point.
For y = a tan(bx), the period is π divided by b. The first asymptote lies half a period away from 0. Halfway to it, the value is a.
#example Example 1: See it
This is y = 2 tan x. The dashed lines are the asymptotes. Halfway from 0 to the first one, at x = π/4, the value is 2.
#example Example 2: The period
y = 20 tan(7x) has the period π/7.
#example Example 3: The asymptotes
For y = 20 tan(7x), half a period is π/14. So the first asymptote on the right is x = π/14. The next one comes one period later: x = 3π/14.
#example Example 4: The sign of a
If a is negative, the graph is turned over. Then it falls between two asymptotes.
#example Example 5: From the graph to the rule
From one asymptote to the next one, it is π/9. So b is 9. Halfway from 0 to the first asymptote, the value is −20. So the rule is y = −20 tan(9x).
#example Example 6: A value far away
f(x) = 20 tan(7x). What is f(2π/7 + π/28)? Inside, it is 2π + π/4. Take away whole periods of π: π/4 is left, and its tangent is 1. So the value is 20.
Just as well, you can count: from 0 to π, tan(7x) has 7 periods, each with one asymptote. It has 8 zeros, because both ends count.
#example Example 7: From two asymptotes and a point
f(x) = a tan(bx) has the neighboring asymptotes x = −π/10 and x = π/10. It goes through (π/20, 7). What is f(π/15)?
1. The asymptotes are π/5 apart. That is the period, so b is 5.
2. π/20 is halfway to the asymptote. There, the tangent is 1. So a is 7.
3. f(x) = 7 tan(5x). For x = π/15, the angle is π/3, and its tangent is √3. So the value is 7√3.
#watch Watch out
For sine and cosine, divide 2π. For the tangent, divide only π.
#check Check yourself
Put the x-value of an asymptote into bx. You must get π/2, 3π/2 or another odd number of halves of π.
#sum Remember
- Period: π divided by b.
- Zeros at 0 and after every period. Asymptotes in the middle between two zeros.
- Halfway from a zero to the next asymptote, the value is a.`,
  t1: `
# All four numbers of a sine
y = a sin(b(x − h)) + k has four numbers, and each one has its own job:
- a gives the amplitude. A negative a turns the wave over.
- b gives the period: 2π divided by b.
- h moves the wave to the right. With x + h, it moves to the left.
- k moves it up, and y = k is the midline.
To draw it, first go to the new start: the point (h, k). There, a sine crosses its midline. Then go on in quarters of the period.
#example Example 1: See it
This is y = 2 sin(x − π/2) + 3. The dashed midline is y = 3. The marked point (π/2, 3) is the new start. From there, the wave goes up.
#example Example 2: Two moves
y = 20 sin(x + π/7) − 30: the graph of 20 sin x is moved π/7 to the left and 30 down.
#example Example 3: Greatest and smallest value
In Example 2, the midline is −30, and the amplitude is 20. So the greatest value is −10, and the smallest is −50.
#example Example 4: Find a highest point
y = 20 sin(5(x − π/7)) + 30. The period is 2π/5, and a quarter of it is π/10. The wave starts at x = π/7 and goes up. So a highest point comes after a quarter: at π/7 and π/10 together, and that is 17π/70. Its height is 50.
#example Example 5: From the graph to the rule
1. Draw the midline in the middle between the highest and the lowest points. It gives k.
2. The distance from there to the top is the amplitude.
3. Find a point where the graph crosses the midline and goes up. Its x-value is h.
4. Measure a whole wave, and work out b.
#example Example 6: Take b out first
y = sin(7x − π/2). Here you cannot read the move yet. Take 7 out of the parentheses: sin(7(x − π/14)). So the graph is moved π/14 to the right, and not π/2.
#example Example 7: The first lowest point
y = −20 sin(5x − π/2) + 30. Where is the first lowest point to the right of the y-axis?
1. Take out 5: −20 sin(5(x − π/10)) + 30.
2. The period is 2π/5, and a quarter of it is π/10.
3. The wave starts at x = π/10, on its midline. a is negative, so it goes down first.
4. After a quarter, at x = π/5, it is at the bottom. One period before that, x is negative. So the point is (π/5, 10).
#watch Watch out
In sin(7x − π/2), the move is not π/2. Divide by the number in front of x.
#check Check yourself
Put h into the parentheses. They must give 0.
#sum Remember
- Start at (h, k), then count quarters of the period.
- Take out b before you read the move.
- There may be a point of the same kind nearer to the y-axis: go one period back and look.`,
  t2: `
# All four numbers of a cosine
Before, you moved a cosine graph only once: up, down or to the side. Now everything comes together, as in the last chapter: y = a cos(b(x − h)) + k.
The only difference from the sine is the start. At x = h, the parentheses give 0, and the cosine of 0 is 1. So there, the graph has a highest point: (h, k + a). If a is negative, this is a lowest point.
#example Example 1: See it
This is y = 2 cos(2(x − π/4)) + 1. The dashed midline is y = 1. The marked point (π/4, 3) is a highest point. One wave is π long.
#example Example 2: Read a point
y = −20 cos(7(x − π/9)) + 30 has a lowest point at (π/9, 10).
#example Example 3: Write the rule
A cosine graph with the amplitude 20 and the period 2π/7 starts at its highest point. It is moved π/9 to the left and 30 down. b is 7. So the rule is 20 cos(7(x + π/9)) − 30.
#example Example 4: Take out b
20 cos(7x + π/2): divide π/2 by 7. So it is equal to 20 cos(7(x + π/14)). The graph is moved π/14 to the left.
With a fraction, it is the same: cos((1/3)x − π/2) is cos((1/3)(x − 3π/2)), because π/2 divided by 1/3 is 3π/2.
#example Example 5: From the graph to the rule
Find a highest point. Its x-value is h. Find the midline, the amplitude and the period as before. Every highest point of the wave gives a right rule. The nearest one gives the simplest rule.
#example Example 6: A value, without π in x
f(x) = 20 cos((π/10)(x − 7)) + 30. The period is 2π divided by π/10, and that is 20. What is f(57)? From 7 to 57, it is 50. That is two and a half periods. After a half period, the cosine is −1. So the value is 10.
#example Example 7: From two points to the rule
A highest point is (π/9, 50). The next lowest point to the right is (4π/9, 10).
1. The midline is the mean of 50 and 10: y = 30. The amplitude is 20.
2. From π/9 to 4π/9, it is π/3. That is half a period. So the period is 2π/3, and b is 3.
3. The highest point gives h = π/9. The rule is y = 20 cos(3(x − π/9)) + 30.
#watch Watch out
k is the height of the midline, not of the highest point.
#check Check yourself
Put the x-values of both points into your rule. You must get their heights.
#sum Remember
- Highest point of a positive cosine: (h, k + a).
- Half a period from a highest to the next lowest point.
- Write b in front of the parentheses, not with x alone.`,
  t3: `
# One wave, two names
Move a sine a quarter of its period to the left, and you get a cosine. Move a cosine a quarter of its period to the right, and you get a sine. So every wave can be written with a sine or with a cosine. You may choose the one that is easier:
- Use a cosine if you see a highest point.
- Use a sine if you see where the graph crosses its midline and goes up.
#example Example 1: See it
This graph has a highest point at (π/2, 2), and it crosses its midline at (0, 0). So it is y = 2 sin x, and it is also y = 2 cos(x − π/2).
#example Example 2: Move and compare
Move y = 20 sin x to the left by π. Put 0 into the new rule: 20 sin π is 0, and then the graph goes down. So it is y = −20 sin x.
#example Example 3: With a period
Write y = 20 cos(7x) as a sine. The period is 2π/7, and a quarter of it is π/14. The sine must move to the left: y = 20 sin(7(x + π/14)).
#example Example 4: Start of the wave
At x = π/9, a graph is on its midline and goes up. So it is a sine with x − π/9. If it had its highest point there, it would be a cosine with x − π/9.
#example Example 5: Turned over and moved
y = −20 cos(x − π/2). Move the cosine π/2 to the right, and then turn it over. At x = π/2, the graph now has a lowest point.
#example Example 6: Daylight in a year
In many places, the hours of daylight go up and down like a wave, with a period of 12 months. So b is 2π/12, or π/6. D(t) = 3 cos((π/6)(t − 6)) + 11 gives the hours in month t. The longest days come in June, for t = 6: there are 14 hours. In December, the cosine is −1, and there are 8 hours.
For April, t is 4. The angle is −π/3, and its cosine is 1/2. So a day has 12.5 hours of daylight.
#example Example 7: Go back to the month
In which months does a day have 9.5 hours of daylight, if D(t) = 3 cos((π/6)(t − 6)) + 11?
1. Subtract 11: −1.5 is left. Divide by 3: the cosine must be −1/2.
2. That is so for the angles 2π/3 and −2π/3.
3. One month is π/6, so these are 4 months after June and 4 months before June: October and February.
If the rule has a sine, first find its highest point, a quarter of the period after its start. Then count from there in the same way.
#watch Watch out
A wave comes to most heights two times in each period. So look for two months, not one.
#check Check yourself
Put one point of the graph into both rules. Do they give the same value?
#sum Remember
- Sine and cosine are a quarter of a period apart.
- Half a period turns the graph over.
- Equal heights lie at equal distances from a highest or lowest point.`,
}, {
  r1: { "Example 1: See it": p(tri(40, 18, { b: "40", v: "9", s: "41", A: "θ" })) },
  sd: { "Example 1: See it": p(tri(Math.sqrt(3), 1, { v: "x", s: "50", A: "30°" })) },
  sp: { "Example 1: See it": p(tri(Math.sqrt(3), 1, { b: "√3", v: "1", s: "2", A: "30°", T: "60°" })) },
  rc: { "Example 1: See it": p(tri(40, 18, { b: "40", v: "9", s: "41", A: "θ" })) },
  cv: { "Example 1: See it": p(uc(180 / PI, { sec: true, r: "radius", arc: "radius", lab: "1" })) },
  arc: { "Example 1: See it": p(uc(72, { sec: true, r: "50", arc: "20π", lab: pT((2 * PI) / 5) })) },
  cot: { "Example 1: See it": p(uc(410, { lab: "410°" })) },
  rf: { "Example 1: See it": p(uc(168, { lab: "168°" })) },
  un: { "Example 1: See it": p(uc(102.68, { lab: "θ", pt: "(−9/41, 40/41)" })) },
  es: { "Example 1: See it": p(uc(150, { lab: "150°", pt: "(−√3/2, 1/2)" })) },
  ec: { "Example 1: See it": p(uc(240, { lab: "240°", pt: "(−1/2, −√3/2)" })) },
  se: { "Example 1: See it": wv(W("sin", 6, 2, 0, 0), 1.5, { pts: [[PI / 4, 6], [PI / 2, 0]] }) },
  cq: { "Example 1: See it": wv(W("cos", 6, 3, 0, 0), 1.5, { pts: [[0, 6], [PI / 6, 0]] }) },
  c1: { "Example 1: See it": wv(W("cos", 2, 1, 0, 5), 1.5, { mid: 5 }) },
  gs: { "Example 1: See it": wv(W("sin", 6, 2, 0, 0), 1.5, { pts: [0, 1, 2, 3, 4].map((i) => [(i * PI) / 4, [0, 6, 0, -6, 0][i]]) }) },
  gc: { "Example 1: See it": wv(W("cos", 6, 2, 0, 0), 1.5, { pts: [0, 1, 2, 3, 4].map((i) => [(i * PI) / 4, [6, 0, -6, 0, 6][i]]) }) },
  gb: { "Example 1: See it": wp([W("sin", 3, 1, 0, 0), W("cos", 3, 1, 0, 0)], [0, 4], PI / 2, [-4, 4]) },
  wp: { "Example 1: See it": wv(W("cos", 3, 1, 0, 2), 1.5, { mid: 2 }) },
  sy: { "Example 1: See it": wp([W("cos", 2, 1, 0, 0)], [-6, 6], PI / 3, [-3, 3], { pts: [[-PI / 3, 1], [PI / 3, 1]] }) },
  tg: { "Example 1: See it": tP(W("tan", 2, 1, 0, 0), [-3, 3], PI / 2, undefined, [[PI / 4, 2]]) },
  t1: { "Example 1: See it": wp([W("sin", 2, 1, PI / 2, 3)], [0, 6], PI / 2, [-1, 6], { mid: 3, pts: [[PI / 2, 3]] }) },
  t2: { "Example 1: See it": wp([W("cos", 2, 2, PI / 4, 1)], [0, 6], PI / 4, [-2, 4], { mid: 1, pts: [[PI / 4, 3]] }) },
  t3: { "Example 1: See it": wp([W("sin", 2, 1, 0, 0)], [0, 6], PI / 2, [-3, 3], { pts: [[0, 0], [PI / 2, 2]] }) },
});
