// Algebra 2, Topic 8. Each lesson ends with a worked version of the challenge.
import { intros } from "./build";
import { tri, uc } from "./trig07";
import { plane } from "./trig08";

type Example = [string, string];
function guide(title: string, body: string, examples: [Example, Example, Example, Example, Example, Example, Example], watch: string, check: string, sum: string) {
  return [
    "# " + title, body,
    ...examples.map(([heading, steps], i) => `#example Example ${i+1}: ${heading}\n${steps}`),
    "#watch Watch out", watch, "#check Check yourself", check, "#sum Remember", sum
  ].join("\n");
}

export const INTRO08 = intros({
  degrees: guide("Which angle does the calculator return?",
    `Sine takes an angle and gives a number. Inverse sine goes back from that number to one angle. The name arcsin means inverse sine. You might see the same key labeled sin⁻¹.
Many angles have the same sine. To give just one answer, each inverse has its own range.
- Arcsin returns angles from −90° through 90°.
- Arccos returns angles from 0° through 180°.
- Arctan returns angles strictly between −90° and 90°.
Set your calculator to degrees. When combining two inverses, find each principal angle before adding or subtracting. For a familiar ratio, you can work backward from the unit circle instead.`, [
    ["Start at the circle", "The height at 30° is 1/2. Since 30° is in the arcsin range, arcsin(1/2) is 30°."],
    ["Use the horizontal coordinate", "Cosine is negative on the left. The angle in the upper half with cosine −1/2 is 120°. Thus arccos(−1/2) is 120°."],
    ["A negative slope", "The line at −45° has slope −1. Its angle lies in the allowed interval, so arctan(−1) is −45°."],
    ["An endpoint", "At 180° the horizontal coordinate is −1. Arccos includes that endpoint, so arccos(−1) is 180°."],
    ["Work from the inside", "For arcsin(sin 150°), first find the height, 1/2. The answer is 30° because 150° lies outside the range."],
    ["Remove a turn", "For arctan(tan 405°), subtract 360° inside. The slope is 1, so the inverse gives 45°."],
    ["Combine the steps", "Evaluate 110° − 2 arccos(cos 300°). Cosine is 1/2, so arccos gives 60°. Twice that is 120°. Subtracting leaves −10°."]
  ], "The reciprocal of sine is cosecant. The inverse function returns an angle.", "Apply the original function to your angle. Do you get the input back?", "Check the range before accepting an angle."),

  basic: guide("Find every angle in one turn",
    `An inverse gives you a starting point. To solve an equation, look for every place on the unit circle with the required coordinate or slope. Include 0° and leave out 360° so that the starting point counts once.
1. Isolate the trigonometric function, just as you would isolate a variable.
2. Find one angle t with that value.
3. For sine, try 180° − t as well. For cosine, try −t. For tangent, add 180°.
4. Add or subtract full turns until each answer is in the interval. List each angle only once.`, [
    ["Same height", "For sin x = 1/2, start at 30°. Reflect across the vertical axis. The second angle is 150°."],
    ["Same horizontal coordinate", "For cos x = −1/2, start at 120°. Reflect across the horizontal axis to get 240°."],
    ["Same slope", "For tan x = −1, start at −45°. The angles in the interval are 135° and 315°."],
    ["Isolate first", "If 4 sin x + 1 = 3, subtract 1 and divide by 4. The required height is 1/2, giving 30° and 150°."],
    ["Undo a shift", "If cos(x + 20°) = 1/2, the inside can be 60° or 300°. Subtract 20° to get 40° and 280°."],
    ["Two turns", "For sin(2x) = 1/2, halve 30° and 150°. The first answers are 15° and 75°. Add 180° to get 195° and 255°."],
    ["A shifted double angle", "For 2 cos(2x − 10°) + 3 = 4, first get cosine alone. Its value is 1/2. Add 10° to 60° and 300°, then halve. The four answers are 35°, 155°, 215° and 335°."]
  ], "A negative starting angle may still lead to a solution in the interval.", "Substitute every angle into the original equation.", "Use symmetry, then account for every turn."),

  extended: guide("Reciprocals and squares in equations",
    `A complicated equation can hide a familiar unit circle question. Look for the last operation performed on the trigonometric function and undo that operation first. If a constant was added, subtract it. If a factor stands in front, divide by it.
- Secant is the reciprocal of cosine. Cosecant is the reciprocal of sine. Cotangent is cosine divided by sine.
- If a square is positive, both the positive root and the negative root are possible. Solve both equations.
For this lesson, use angles from 0° up to but excluding 360°. Keep the full set until the end.`, [
    ["Secant", "If sec x = 2, take reciprocals to obtain cos x = 1/2. The angles are 60° and 300°."],
    ["Cosecant", "If csc x = −2, sine is −1/2. The two points below the axis give 210° and 330°."],
    ["Cotangent", "If cot x = 1, tangent is also 1. The line has slope 1 at 45° and 225°."],
    ["Undo the outside operation", "For 3 sec x + 2 = 8, subtract 2 and divide by 3. Secant is 2, so x is 60° or 300°."],
    ["Shift the argument", "If csc(x − 5°) = 2, add 5° to the two angles with sine 1/2. This gives 35° and 155°."],
    ["Two signs", "For (sin x)² = 1/4, sine can be 1/2 or −1/2. Use all four quadrants. The answers are 30°, 150°, 210° and 330°."],
    ["Two signs over two turns", "For 4(cos(2x + 20°))² + 1 = 2, the square is 1/4. The inside angles are 60°, 120°, 240° and 300° in one turn. Subtract 20° and halve. Start with 20°, 50°, 110° and 140°. Adding 180° supplies 200°, 230°, 290° and 320°."]
  ], "Never take a reciprocal of zero. Use the original definition when a value is zero.", "Squaring either sign should give the same number.", "Separate the branches before solving for x."),

  radians: guide("Principal angles in radians",
    `In radian mode, a full turn measures 2π. The coordinates of the unit circle stay the same. Only the labels on the angles change. It helps to picture π/2 at the top, π on the left and 3π/2 at the bottom.
An inverse chooses a single angle. Read the range before simplifying.
- Arcsin uses the right half of the circle, from −π/2 to π/2.
- Arccos uses the upper half, from 0 to π.
- Arctan uses the open interval between −π/2 and π/2.
For a sum or difference, first find each principal angle separately. Keep π as a symbol. Add or subtract fractions using a common denominator.`, [
    ["A familiar height", "The sine at π/6 is 1/2. The angle is in range, so arcsin(1/2) is π/6."],
    ["A familiar slope", "The tangent at π/4 is 1. The negative slope −1 gives the inverse angle −π/4."],
    ["Choose the upper half", "For arccos(−√2/2), the reference angle is π/4. Go to Quadrant II to get 3π/4."],
    ["An endpoint", "The height −1 occurs at the bottom. Arcsin returns −π/2 there, even though 3π/2 reaches the same spot."],
    ["A reflection", "For arcsin(sin(5π/6)), the height is 1/2. Reflect to the right half to get π/6."],
    ["A repeated slope", "The tangent at 7π/6 is the same as at π/6. Thus arctan(tan(7π/6)) is π/6."],
    ["Keep the fraction exact", "Evaluate π − 3 arccos(cos(7π/4)). The cosine is √2/2 and the inverse returns π/4. Subtract three quarters of π from π to get π/4."]
  ], "An inverse does not undo a turn outside its range without a change of angle.", "Locate the answer on the circle and verify both the sign and the reference angle.", "Evaluate the inside first. Return to the required half circle."),

  angle: guide("Which sides tell you the angle?",
    `To find an acute angle from two sides of a right triangle, stand at that angle in your drawing. The longest side is across from the right angle. The opposite leg is across from you. The adjacent leg touches you.
- Use arcsin for the opposite leg divided by the hypotenuse.
- Use arccos for the adjacent leg divided by the hypotenuse.
- Use arctan for the opposite leg divided by the adjacent leg.
Set the calculator to degrees. Keep all the digits until you have the angle the question asks for. Round the final answer to the nearest tenth.`, [
    ["Two legs", "The rise is 3 and the run is 4. The tangent is 3/4. The angle θ is arctan(3/4), about 36.9°."],
    ["A known hypotenuse", "An opposite leg of 5 and hypotenuse of 13 give arcsin(5/13), about 22.6°."],
    ["The side beside you", "An adjacent leg of 8 and hypotenuse of 17 give arccos(8/17), about 61.9°."],
    ["Change corners", "The two acute angles add to 90°. In the first triangle the angle at the top is about 53.1°."],
    ["A slope", "A trail rises 1 for every 10 horizontally. Its angle to the horizontal is arctan(1/10), about 5.7°."],
    ["Measure from eye level", "A target is at height 12 and your eyes are at height 2. From a horizontal distance of 10, the rise and run match. The elevation is 45°."],
    ["Two viewpoints", "A pole is 10 tall. The first viewpoint is 10 from its base, the next is 10 farther away. Subtract arctan(10/20) from arctan(10/10). The difference is about 18.4°."]
  ], "The horizontal run and the sloping path are different sides.", "A larger rise with the same run should give a steeper angle.", "Name the sides, choose the ratio, then use its inverse."),

  right: guide("Solve a right triangle",
    `To solve a triangle, find its missing sides and angles. Name the right angle C. Side c is the hypotenuse. The letters a and b name the sides opposite A and B. Draw a sketch and mark the known information.
When you know both legs, the Pythagorean Theorem gives c. Inverse tangent gives an angle. When you know a side and an acute angle, choose a ratio that includes that side. Relative to angle A, the opposite side is a and the adjacent leg is b.
Use degree mode and keep calculator precision until you round the final result to the nearest tenth.`, [
    ["Find c", "The legs are {6 m and 8 m|9 ft and 12 ft}. Their squares add to {100|225}. The positive square root gives {10 m|15 ft}."],
    ["Find A", "Using those legs, tan A is {6/8|9/12}. Take the inverse tangent to get about 36.9°."],
    ["Find B", "The two acute angles sum to 90°. Subtract the unrounded value of A. Angle B is about 53.1°."],
    ["Start with c", "If A is 30° and c is {14 m|18 ft}, multiply by sin 30°. Side a is {7 m|9 ft}."],
    ["Recover the hypotenuse", "If A is 60° and b is {6 m|8 ft}, divide b by cos 60°. Side c is {12 m|16 ft}."],
    ["Add the legs", "When A is 45°, both legs equal c times √2/2. If their sum is {20 m|26 ft}, divide by √2 to get c, about {14.1 m|18.4 ft}."],
    ["Start with the perimeter", "Suppose A is 30° and the perimeter is {30 m|42 ft}. Write a as c sin A and b as c cos A. Divide the perimeter by 1 + sin A + cos A. Multiply that result by cos A to get b, about {11.0 m|15.4 ft}."]
  ], "A perimeter includes all three sides.", "The hypotenuse must be longer than either leg.", "Use ratios to express all three sides in terms of one length."),

  sines: guide("Match each side with its opposite angle",
    `In any triangle, label the angles A, B and C. Label the sides across from them a, b and c. The Law of Sines says that a/sin A, b/sin B and c/sin C all have the same value. Imagine dropping an altitude. Two right triangles give two expressions for the same height, which is why the ratios agree.
1. Look for a complete pair, a side and its opposite angle.
2. Write the ratio for that pair. Set it equal to the ratio that includes the unknown.
3. Solve, using degree mode. Keep the full answer until the last step.`, [
    ["A complete pair", "If A is 30° and a is {5 m|7 ft}, divide by 1/2. The common ratio is {10 m|14 ft}."],
    ["Find a second side", "If B is 90° in that triangle, sin B is 1. Multiplying the common ratio by 1 gives b = {10 m|14 ft}."],
    ["Find the third angle", "With A at 30° and B at 90°, subtract both from 180°. Angle C is 60°."],
    ["Finish the lengths", "Multiply the common ratio by sin 60°. The length of c is about {8.7 m|12.1 ft}."],
    ["Use a total", "For angles 30°, 60° and 90°, the side lengths are in the ratio 1 to √3 to 2. Divide a perimeter of {24 m|36 ft} by 3 + √3 to get the shortest side, about {5.1 m|7.6 ft}."],
    ["Two possible triangles", "Take A = 30°, a = {8 m|12 ft} and b = {10 m|15 ft}. Then sin B is 0.625. The inverse gives about 38.7°. Its supplement, about 141.3°, also leaves a positive angle for C."],
    ["Choose the shorter side", "In that last example, the larger B leaves C at about 8.7°. The other choice leaves about 111.3°. Multiply the common ratio {16|24} by each sine using unrounded angles. The shorter c is about {2.4 m|3.6 ft}."]
  ], "An angle and its supplement have equal sines. Reject any choice that leaves no room for the third angle.", "The longest side faces the largest angle.", "Use opposite pairs and check every possible triangle."),

  cosines: guide("The angle between two known sides",
    `Suppose two sides meet at an angle C. Bring them closer together and the side across the opening gets shorter. The Law of Cosines captures that change.
- c² = a² + b² − 2ab cos C
At a right angle, the cosine term disappears and you recognize the Pythagorean Theorem. For an acute angle, the cosine is positive, so you subtract a positive amount. For an obtuse angle, the cosine is negative.
You can also work backward from three lengths. Move the square of the opposite side to the other side of the equation, divide by twice the product of the adjacent sides and take arccos.`, [
    ["A right angle", "With sides {3 m and 4 m|6 ft and 8 ft} and a 90° opening, add the squares. The missing length is {5 m|10 ft}."],
    ["A narrower opening", "For sides {5 m and 5 m|8 ft and 8 ft} meeting at 60°, the cosine is 1/2. The product term cancels one square. The third side is {5 m|8 ft}."],
    ["An obtuse opening", "Change that angle to 120°. Its cosine is −1/2, so the new square is three times one side squared. The length is about {8.7 m|13.9 ft}."],
    ["Start with three sides", "If all sides are {7 m|9 ft}, the cosine of any angle is 1/2. Taking arccos gives 60°."],
    ["Choose the right angle to find", "For lengths {3 m, 4 m and 5 m|6 ft, 8 ft and 10 ft}, the largest angle faces {5 m|10 ft}. Subtract its square from the sum of the other squares to get zero. Its angle is 90°."],
    ["A perimeter", "The triangle in the previous example has perimeter {12 m|24 ft}. Include all three lengths."],
    ["Recover two sides first", "Two sides total {18 m|27 ft} and differ by {2 m|3 ft}. Add the equations and divide by two. The longer side is {10 m|15 ft} and the shorter is {8 m|12 ft}. At 60° the opposite square is {84|189}, so the length is about {9.2 m|13.7 ft}."]
  ], "Use the angle between the known sides in the formula for the third side.", "The result must lie between their difference and their sum.", "Three sides or two sides and the included angle suggest the Law of Cosines."),

  solve: guide("Choose a method from the information",
    `Solving a triangle means finding all the missing angles and lengths. Before reaching for a formula, draw a rough triangle. Put the lowercase letters across from their matching uppercase letters. Mark what you know and circle the quantity you need.
- With two angles, find the third. With any one length, the Law of Sines now gives the others.
- With two sides and the angle between them, start with the Law of Cosines.
- With all three sides, find the largest angle first using arccos. This avoids choosing the wrong angle from a sine.
Keep unrounded measurements for later steps. Round only your final result to the nearest tenth.`, [
    ["Fill the gap", "If A is 45° and B is 90°, the third angle is 45°. Equal angles mean a and c are equal."],
    ["One known side", "In that triangle, let a be {6 m|10 ft}. Divide by sin 45° and multiply by sin 90°. Side b is about {8.5 m|14.1 ft}."],
    ["Find the total", "Since c equals a, add twice a to the unrounded b. The perimeter is about {20.5 m|34.1 ft}."],
    ["Two sides and their opening", "For equal sides of {4 m|7 ft} and a 60° opening, the cosine formula gives a third side of {4 m|7 ft}. All angles are 60°."],
    ["All three sides", "With sides {5 m, 12 m and 13 m|10 ft, 24 ft and 26 ft}, the squares of the shorter sides sum to the longest side squared. The largest angle is 90°."],
    ["Share a perimeter", "A triangle has angles 45°, 45° and 90°. The longest side takes a share of √2 divided by 2 + √2. For a perimeter of {40 m|50 ft}, that gives about {16.6 m|20.7 ft}."],
    ["Recover hidden measurements", "Two sides total {18 m|27 ft} and differ by {2 m|3 ft}. Half the sum plus half the difference gives {10 m|15 ft}. The other length is {8 m|12 ft}. With an included angle of 60°, the third side is √{84|189}. Add it to the given total for a perimeter of about {27.2 m|40.7 ft}."]
  ], "The angle between two sides is opposite the third side.", "Match the order of the side lengths to the order of the angles.", "Let your sketch guide the first calculation."),

  single: guide("One identity connects two ratios",
    `An identity is true wherever both sides are defined. The unit circle gives the most useful one. If a point on the circle has coordinates cos θ and sin θ, its distance from the origin is 1. The Pythagorean Theorem gives the first equation below. Dividing it by cosine squared or sine squared gives the other two.
- sin² θ + cos² θ = 1
- 1 + tan² θ = sec² θ
- 1 + cot² θ = csc² θ
The reciprocal pairs are sine and cosecant, cosine and secant, tangent and cotangent. Look first for a pair that connects the given ratio directly to the unknown.`, [
    ["Turn the ratio over", "If sin θ is 4/5, then csc θ is 5/4. Their product must be 1."],
    ["Keep the sign", "If cos θ is −3/5, the reciprocal sec θ is −5/3. Two negative factors give a positive product."],
    ["Another pair", "If tan θ is −7/2, then cot θ is −2/7. Both ratios have the same sign."],
    ["Use a square", "In Quadrant II, sin θ is 4/5. Subtract 16/25 from 1 to get 9/25. The horizontal coordinate is negative, so cos θ is −3/5."],
    ["Find a secant", "In Quadrant III, tan θ is 3/4. Adding 1 to 9/16 gives 25/16. Secant is negative there, so use −5/4."],
    ["Work backward", "If csc θ is 13/5 in Quadrant I, subtract 1 from 169/25. The positive square root of 144/25 gives cot θ = 12/5."],
    ["Combine the results", "In Quadrant IV, cos θ is 12/13. The missing sine is −5/13 because its square is 25/169. Subtract cosine from sine to get −17/13."]
  ], "Taking a square root gives a magnitude. Decide the sign separately.", "Substitute the two ratios into the original identity.", "Choose the pair, solve for the magnitude and use the quadrant."),

  multiple: guide("Build a chain of identities",
    `Sometimes no single identity connects the given ratio and the one you need. A point on the terminal ray can store all six ratios. Let its coordinates be x and y, and let its distance from the origin be r.
- Cosine is x/r and sine is y/r.
- Tangent is y/x and cotangent is x/y.
- Secant is r/x and cosecant is r/y.
Choose a convenient scale so the given fraction uses whole coordinates. Find the missing length with x² + y² = r². The radius stays positive. Use the signs of the coordinates to put the point in the correct quadrant.`, [
    ["Start with secant", "If sec θ is 5/3, take its reciprocal. The cosine is 3/5, so set x to 3 and r to 5."],
    ["Recover the height", "The missing coordinate has square 25 − 9, or 16. In Quadrant IV take y = −4."],
    ["Read a new ratio", "At (3, −4), tangent is −4/3. Its reciprocal gives cotangent −3/4."],
    ["Start with a slope", "A tangent of 5/12 in Quadrant III suggests (−12, −5). The radius is 13, so the sine is −5/13."],
    ["Use a sign clue", "If sin θ is 5/13 and cosine is negative, the point is in Quadrant II. Use (−12, 5). Secant is −13/12."],
    ["Start with cosecant", "For csc θ = −17/8 and positive cosine, use y = −8 and r = 17. The positive x is 15, giving tangent −8/15."],
    ["Combine two ratios", "In Quadrant II let tan θ be −3/4. A point is (−4, 3), so r is 5. Sec θ is −5/4. Adding tangent gives −8/4, or −2."]
  ], "A negative tangent means the coordinates have opposite signs. You still need to know which one is negative.", "Square the coordinates and verify the radius.", "One correctly signed point gives all six ratios."),

  combine: guide("Combine angles without finding them",
    `If you know the sine and cosine of two angles, you can find the sine or cosine of their sum without measuring either angle. Think of rotating the point for A by a further angle B. Both coordinates contribute to the new height and horizontal position.
- sin(A + B) = sin A cos B + cos A sin B
- cos(A + B) = cos A cos B − sin A sin B
For a difference, reverse the middle sign in each formula. To find tangent, divide the new sine by the new cosine when the cosine is nonzero. Keep fractions exact until you can simplify.`, [
    ["Find missing entries", "Suppose A and B are acute, with sin A = 3/5 and sin B = 5/13. The Pythagorean identity gives cos A = 4/5 and cos B = 12/13."],
    ["Sine of a sum", "Use the two cross products. Their numerators over 65 are 36 and 20. Add them to get sin(A + B) = 56/65."],
    ["Cosine of a sum", "The cosine product is 48/65 and the sine product is 15/65. Subtract to get 33/65."],
    ["Sine of a difference", "Keep the same cross products. This time subtract 20/65 from 36/65. The answer is 16/65."],
    ["Cosine of a difference", "Add the like products, 48/65 and 15/65. The answer is 63/65."],
    ["Change quadrants", "Move A to Quadrant II with the same sine. Its cosine becomes −4/5. The sum now has sine 16/65 and cosine −63/65."],
    ["A tangent across quadrants", "Use the new A and the original B. Divide 16/65 by −63/65. The common denominators cancel, so tan(A + B) is −16/63."]
  ], "Sine keeps the sign between the angles. Cosine reverses it.", "The squares of your new sine and cosine must add to 1.", "Write both coordinate pairs before multiplying."),

  expand: guide("Recognize a hidden angle",
    `A long equation can describe a single rotation. Look at the products before you start calculating. When each product uses one sine and one cosine, look for a sine identity. If the first product has two cosines and the other has two sines, look for a cosine identity.
1. Identify the repeated angles in the products.
2. For sine, keep the sign between the products. For cosine, reverse it.
3. Solve the shorter equation for the entire inside angle.
4. Undo any shift and scale. Keep every solution from 0° up to but excluding 360°.`, [
    ["A sine sum", "The expression sin x cos 20° + cos x sin 20° is sin(x + 20°). Both products mix the functions."],
    ["A cosine difference", "The expression cos x cos 10° + sin x sin 10° becomes cos(x − 10°). The plus sign becomes a minus."],
    ["Solve after combining", "Set the first expression equal to 1/2. The inside angle can be 30° or 150°. Subtract 20° to get 10° and 130°."],
    ["Undo subtraction", "Set the second expression equal to 1/2. The inside can be 60° or 300°. Add 10° for 70° and 310°."],
    ["Cross zero", "For sin(x + 50°) = 1/2, subtraction gives −20° and 100°. Add a turn to the negative angle. Use 100° and 340°."],
    ["Look for a doubled variable", "The products sin(2x) cos 10° − cos(2x) sin 10° combine to sin(2x − 10°). The inside covers two turns."],
    ["Recover all the roots", "Twice that last expression plus 3 equals 4. Subtract 3 and divide by 2. The sine is 1/2. Add 10° to 30° and 150°. Divide both results by two for 20° and 80°. Adding 180° gives 200° and 260° as well."]
  ], "The plus sign between two like products signals the cosine of a difference.", "Try each solution in the original products.", "Recognize the pattern, solve the inside and count the turns."),

  plot: guide("Give a complex number an address",
    `In the complex plane the horizontal axis, labeled Re, records the real part. The vertical axis, labeled Im, records the coefficient of i. A number a + bi belongs at the point (a, b).
Start at the origin, where the two axes meet. Move horizontally according to a, then vertically according to b. Positive directions are right and up. Negative directions are left and down.
Look at the scale before counting squares. If the labels two squares apart differ by six, each square stands for three coordinate units. Use that same scale on both axes here.`, [
    ["Read a point", "The point is three squares left and two squares up on a grid with spacing 1. Its coordinates are (−3, 2), so it represents −3 + 2i."],
    ["Go from number to graph", "For 4 − 3i, move four units right and three down. Choose the point (4, −3)."],
    ["A missing part", "The number −5i has real part zero. Its point lies on the vertical axis five units below the origin."],
    ["Count intervals", "A point is two squares right and three up. Each square represents 2. The point is (4, 6), giving 4 + 6i."],
    ["Reflect", "Reflect 4 + 6i across the real axis. The horizontal position stays fixed. Its new height is −6, giving 4 − 6i."],
    ["Take the negative", "The negative of 4 + 6i reverses both coordinates. The new point is (−4, −6)."],
    ["Move from a scaled point", "On a grid with spacing 3, start two squares left and one up. That is −6 + 3i. Move four units right and five down. You arrive at −2 − 2i."]
  ], "A coefficient of 1 can be hidden. The number i is at (0, 1).", "Read the number back from your point.", "Real goes across. Imaginary goes up or down."),

  middle: guide("Halfway in both directions",
    `The midpoint of a segment in the complex plane is a complex number. To reach it, travel halfway from one endpoint to the other. That means covering half the horizontal change and half the vertical change. You can get the same result by averaging the endpoints.
1. Add the real parts and divide by two.
2. Add the imaginary coefficients and divide by two.
3. Put the two averages together.
If you know the midpoint M and just one endpoint A, work backward. The movement from either endpoint to M is half the movement to the other end. Twice M is the sum of the endpoints. Subtract A to get the missing endpoint.`, [
    ["Read the segment", "The endpoints are −4 + 2i and 2 + 4i. The horizontal average is −1 and the vertical average is 3. The midpoint is −1 + 3i."],
    ["A horizontal segment", "For 1 − 2i and 7 − 2i, the height remains −2. The real parts average to 4. Use 4 − 2i."],
    ["Cross the origin", "The numbers 5 + 3i and −5 − 3i cancel. Their midpoint is zero."],
    ["A fractional result", "For 2 + 3i and 5 + 4i, both coordinate sums are 7. The midpoint is 3.5 + 3.5i."],
    ["Recover an endpoint", "With midpoint 3 + i and endpoint 1 + 4i, double the midpoint to get 6 + 2i. Subtract the endpoint to get 5 − 2i."],
    ["Check by averaging", "Add 1 + 4i and 5 − 2i. Half their sum is 3 + i again."],
    ["Move just one end", "For endpoints 2 and 6 + 4i, the midpoint is 4 + 2i. To move it to 5 − i while fixing the first end, double the change 1 − 3i. The other end must move by 2 − 6i."]
  ], "Half the difference describes a movement. Start at an endpoint if you use that method.", "The midpoint must be equally far from the two ends.", "Average both parts, or double the midpoint to work backward."),

  distance: guide("Measure a straight path",
    `Distance in the complex plane is an ordinary nonnegative real number. Imagine walking from one point to the other along the grid. Your horizontal and vertical moves make two perpendicular legs. The direct path between the points is the hypotenuse.
1. Subtract real parts to find the horizontal change.
2. Subtract imaginary coefficients to find the vertical change.
3. Square the changes, add the squares and take the positive square root.
The letter i labels a direction. Use the coefficient alone when you square the vertical change. Keep the radical exact and take out any perfect square factors.`, [
    ["A path from zero", "The point 3 + 4i is three units right and four up. The squares add to 25, so its distance from zero is 5."],
    ["Between two points", "From −2 + i to 2 − 2i the changes are 4 and −3. Their squares add to 25. The distance is 5."],
    ["A vertical path", "The numbers 4 − 6i and 4 + 2i have the same real part. The vertical gap alone gives a distance of 8."],
    ["Simplify a radical", "Changes of 2 and 4 give a squared distance of 20. Since 20 is four times five, the distance is 2√5."],
    ["Reverse direction", "Changes of −2 and −4 give the same squares. The return journey is also 2√5."],
    ["Stop at the midpoint", "A segment from zero to 6 + 8i has length 10. Halfway along it the distance from zero is 5."],
    ["Recover the whole", "An endpoint is 1 + i and the midpoint is 4 + 4i. The changes are both 3, giving a half length of √18, or 3√2. Double it to get 6√2."]
  ], "Adding the lengths of the two legs measures a path with a corner.", "Square your final length and compare with the sum of the squared gaps.", "Use both gaps and the positive square root."),

  plus: guide("Add a movement to a point",
    `A complex number has two useful meanings on a graph. It can name a point, or it can describe the movement from zero to that point. To add two numbers, start at the first point and copy the second movement there. Keep its direction and length unchanged.
The real parts combine because both describe horizontal moves. The imaginary coefficients combine because both describe vertical moves. A movement to the left can cancel part of a movement to the right. The same happens with up and down.
To undo an addition, subtract the known movement from the endpoint. If two identical moves take you there, divide each component of the total movement by two.`, [
    ["Two plotted points", "Start at the red point 2 + i. The blue point −3 + 2i tells you to move three left and two up. The sum is −1 + 3i."],
    ["A downward move", "Start at 3 + 2i and add 1 − 5i. The new horizontal position is 4 and the new height is −3. Use 4 − 3i."],
    ["Cancel one part", "Add 7 − 2i and −7 + 4i. The horizontal moves cancel. Two units upward remain, giving 2i."],
    ["Reverse the order", "Add −7 + 4i first and 7 − 2i second. The endpoint is still 2i."],
    ["Read a vector", "From 5 − i, move by (−2, 6). The new position is (3, 5), or 3 + 5i."],
    ["Find a missing move", "If 2 + 3i plus w gives 7 + i, subtract the starting point. The change is 5 − 2i."],
    ["Undo two moves", "Starting at 1 + i, add w and then 3 − 2i to reach 8 + 4i. Undo the last move to get 5 + 6i. Subtract the start to find w = 4 + 5i."]
  ], "Keep real and imaginary parts in separate columns.", "Subtract one addend from the sum. You should recover the other.", "Add each direction independently."),

  minus: guide("Find the movement between two points",
    `For two complex numbers A and B, the difference A − B describes the displacement from B to A. Picture an arrow with its tail at B and its tip at A. Its horizontal component is the real part of A minus the real part of B. The vertical component is the corresponding difference in imaginary coefficients.
You can also add the negative of B. Reflect B through the origin to reverse both directions and add that movement to A. This gives the same answer. To undo two identical moves, find the full displacement and halve both components. A displacement keeps its direction even when you move the whole arrow to start at zero.`, [
    ["From blue to red", "Let A be 3 + i and B be −1 + 3i. To reach red from blue, move four right and two down. The difference is 4 − 2i."],
    ["Subtract a negative", "From 2 + 5i subtract 1 − 3i. The imaginary coefficient becomes 5 plus 3. The result is 1 + 8i."],
    ["Horizontal change", "Subtract 6 + 4i from 2 + 4i. The equal heights cancel. Four units left give −4."],
    ["Reverse the trip", "If A − B is 4 − 2i, then B − A is −4 + 2i. Both directions reverse."],
    ["Recover the destination", "If w − (2 + i) = 4 − 3i, add 2 + i back. The destination is 6 − 2i."],
    ["Recover the starting point", "If (7 + i) − w = 3 + 5i, subtract the displacement from the destination. The start is 4 − 4i."],
    ["A final adjustment", "If (6 + 2i) − w + (1 − i) = 3 + 4i, first remove 1 − i. This leaves 2 + 5i. Subtract that from 6 + 2i to get w = 4 − 3i."]
  ], "The subtraction sign applies to both parts inside the parentheses.", "Add the displacement back to the starting point.", "Subtract the start from the destination."),

  parts: guide("A length and a direction",
    `Draw a segment from the origin to a nonzero complex number z = a + bi. The length is called the modulus, written |z|. The direction is called an argument, written θ. Measure counterclockwise from the positive real axis.
The real and imaginary coordinates are the legs of a right triangle. The modulus r is the positive square root of a² + b². Divide both coordinates by r to get cos θ and sin θ. The signs tell you the quadrant, and the absolute values help you recognize a reference angle.
A counterclockwise quarter turn adds 90° or π/2. A reflection across the imaginary axis reverses the real part. Choose the argument in one turn beginning at zero. The number zero itself has no argument because it has no direction.`, [
    ["A familiar triangle", "For 3 + 4i, the squares add to 25. The modulus is 5. Its argument is arctan(4/3), about 53.1°."],
    ["A point on an axis", "The number −6i points straight down. Its modulus is 6 and its argument is 270°."],
    ["Equal components", "For 2 + 2i, the modulus is √8, or 2√2. Equal positive coordinates give an argument of 45°."],
    ["Use the quadrant", "For −3 + 3i, the reference angle is 45°. The point is in Quadrant II, so the argument is 135°."],
    ["In radians", "The same angle is three quarters of π. Write the pair as (3√2, 3π/4)."],
    ["Take the negative", "Negating 4i moves the point from the top to the bottom. The modulus stays 4 and the angle becomes 3π/2."],
    ["Reflect in the real axis", "For −√3 + i, the radius is 2 and the angle is 5π/6. Double the number, then reflect it across the real axis. The radius doubles to 4. The new argument is 2π minus 5π/6, or 7π/6. The pair is (4, 7π/6)."]
  ], "Tangent alone cannot distinguish opposite rays.", "Rebuild both coordinates using the radius and the angle.", "Length comes from the squares. Direction comes from both signs."),

  polar: guide("Write a point as a rotation and a length",
    `Rectangular form gives the horizontal and vertical components. Polar form describes the same point by its distance from zero and the direction of its ray. The standard expression is r(cos θ + i sin θ).
1. For z = a + bi, calculate r as the square root of a² + b².
2. Divide a and b by r. Read the two ratios as cosine and sine, in that order.
3. Find the angle with both values. Use the requested range and angle unit.
4. Write the radius outside the parentheses. Use the same angle twice inside.
A counterclockwise quarter turn adds 90° or π/2. A reflection across the imaginary axis reverses the real part. A positive radius stretches the point on the unit circle to its correct distance.`, [
    ["Positive real axis", "For 7, the distance is 7 and the angle is zero. Its polar form is 7(cos 0° + i sin 0°)."],
    ["Positive imaginary axis", "The point 5i is five units above zero. Use 5(cos 90° + i sin 90°)."],
    ["A first quadrant point", "For √3 + i, the squares add to 4. Divide by 2 to get √3/2 and 1/2. Use 2(cos 30° + i sin 30°)."],
    ["Go left", "For −√3 + i, cosine is negative and sine is positive. The new angle is 150°. The radius remains 2."],
    ["Radians below the axis", "For 1 − i, the radius is √2. The direction is 7π/4. Use √2(cos 7π/4 + i sin 7π/4)."],
    ["Opposite ray", "Negate √3 + i. Add π to π/6 and keep the radius. Use 2(cos 7π/6 + i sin 7π/6)."],
    ["Reflect before converting", "Double −1 − √3i and reflect across the real axis. The new point is −2 + 2√3i. The radius is 4 and the normalized coordinates are −1/2 and √3/2. Write 4(cos 2π/3 + i sin 2π/3)."]
  ], "The radius multiplies both parts.", "Check whether the signs of sine and cosine match the final point.", "Normalize the coordinates to find the direction."),

  rect: guide("Recover the horizontal and vertical parts",
    `Polar form r(cos θ + i sin θ) gives the radius and angle of a point. Drop a perpendicular from the point to the real axis. The horizontal position is r cos θ and the signed height is r sin θ. Put those numbers into a + bi.
A counterclockwise quarter turn adds 90° or π/2. A reflection across the imaginary axis reverses the real part. Begin by reducing a large or negative angle to a familiar position. Add or subtract a full turn, 360° or 2π, as often as needed. Identify the reference angle. Use the quadrant to choose the signs. Exact sine and cosine values let you keep square roots in the answer.`, [
    ["An axis", "For radius 9 and angle 180°, cosine is −1 and sine is zero. The number is −9."],
    ["Two components", "For radius 8 and angle 30°, multiply √3/2 and 1/2 by 8. The result is 4√3 + 4i."],
    ["Negative real part", "At 120° the cosine is −1/2 and the sine is √3/2. With radius 6, the point is −3 + 3√3i."],
    ["Equal magnitudes", "For radius 4 and angle 225°, both ratios are −√2/2. This gives −2√2 − 2√2i."],
    ["A negative angle", "An angle of −π/3 ends at 5π/3. With radius 10 the horizontal part is 5 and the height is −5√3. Write 5 − 5√3i."],
    ["An extra turn", "For 13π/6, subtract 2π to get π/6. Radius 6 gives 3√3 + 3i."],
    ["Reflect a ray", "Take radius 4 and angle 17π/6. Remove a turn to get 5π/6. Reflection across the real axis changes this to 7π/6. Double the radius to 8. Multiply the two ratios by 8 to get −4√3 − 4i."]
  ], "Attach i only to the vertical component.", "The squared components should add to the square of the radius.", "Multiply cosine and sine by the same radius."),

  mixed: guide("Move between the two forms",
    `Think of a complex number as one point with two descriptions. If the description gives a real part and an imaginary part, you already know the coordinates. If it gives a radius and an angle, you know where to point and how far to go.
- For polar form, calculate the distance from zero. Divide the coordinates by that distance and identify the angle on the unit circle.
- For rectangular form, multiply the radius by cosine for the real part and by sine for the imaginary coefficient.
A counterclockwise quarter turn adds 90° or π/2. A reflection across the imaginary axis reverses the real part. A drawing can save work. Taking the negative rotates a point half a turn. Reflecting across the real axis keeps the horizontal part and reverses the vertical part.`, [
    ["Read the coordinates", "For 2 + 2√3i, the sum of squares is 16. The radius is 4 and the normalized coordinates are 1/2 and √3/2. Use 4(cos 60° + i sin 60°)."],
    ["Go back", "Multiply 4 by cos 60° and sin 60°. The components are 2 and 2√3, giving the original number."],
    ["A vertical ray", "For −8i the radius is 8. The angle is 270°, giving 8(cos 270° + i sin 270°)."],
    ["A diagonal", "Radius 6 and angle 3π/4 give a negative horizontal part and positive height. The result is −3√2 + 3√2i."],
    ["A half turn", "The negative of 2 + 2√3i has the same radius. Add π to π/3, giving 4(cos 4π/3 + i sin 4π/3)."],
    ["Remove an extra turn", "Radius 2 at 7π/3 gives the same point as radius 2 at π/3. Its rectangular form is 1 + √3i."],
    ["Reflect after reducing", "For radius 6 at −π/6, the point is 3√3 − 3i. Double it and reflect across the real axis. The radius becomes 12 and the angle becomes π/6. The result is 6√3 + 6i."]
  ], "Check the requested form and angle unit before selecting an answer.", "Convert back and compare both coordinates.", "Use the description that makes the next step easiest.")
}, {
  degrees: { "Example 1: Start at the circle": uc(30, {lab:"30°"}).pic! },
  angle: { "Example 1: Two legs": tri(4,3,{A:"θ",b:"4",v:"3"}).pic! },
  plot: { "Example 1: Read a point": plane([[-3,2]]) },
  middle: { "Example 1: Read the segment": plane([[-4,2],[2,4]],[[-4,2],[2,4]]) },
  distance: { "Example 2: Between two points": plane([[-2,1],[2,-2]],[[-2,1],[2,-2]]) },
  plus: { "Example 1: Two plotted points": plane([[2,1],[-3,2]],[[0,0],[2,1],[-1,3]]) },
  minus: { "Example 1: From blue to red": plane([[3,1],[-1,3]],[[-1,3],[3,1]]) },
  parts: { "Example 1: A familiar triangle": plane([[3,4]],[[0,0],[3,4],[3,0],[0,0]]) },
  polar: { "Example 2: Positive imaginary axis": plane([[0,5]],[[0,0],[0,5]]) },
  rect: { "Example 4: Equal magnitudes": plane([[-Math.sqrt(8),-Math.sqrt(8)]],[[0,0],[-Math.sqrt(8),-Math.sqrt(8)]]) },
});
