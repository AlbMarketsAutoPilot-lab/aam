import { lesson } from "../intro";
import type { VectorPic } from "../../render/art-vector";
type Seven = [string, string, string, string, string, string, string];
function guide(title: string, body: string, examples: Seven, check: string, pic?: VectorPic) {
  const names = [
    "Start with the structure",
    "Read the signs",
    "Work backward",
    "Change the form",
    "Check a detail",
    "Connect the steps",
    "Put it together",
  ];
  const headings = names.map((name, i) => "Example " + (i + 1) + ": " + name);
  return lesson(
    [
      "# " + title,
      body,
      ...examples.map((s, i) => "#example " + headings[i] + "\n" + s),
      "#check Check your reasoning",
      check,
    ].join("\n"),
    pic ? { [headings[0]]: pic } : {},
  );
}
const positions =
  "A matrix is a rectangular arrangement of entries. Read its size as rows by columns. Rows run across and columns run down. Entry (2, 1) sits in the second row at the left. Two matrices are equal when their sizes agree and every corresponding pair of entries agrees.";
const products =
  "To multiply matrices, read across a row of the left factor and down a column of the right factor. Pair entries in order, multiply each pair and add those products. This produces one entry. Its row comes from the left factor and its column comes from the right factor.";
const direction =
  "Components record changes. A positive first component points right and a negative one points left. A positive second component points up and a negative one points down. The arrowhead marks the finish. Moving the entire arrow without turning it or stretching it preserves both changes.";
const square =
  "For a two by two matrix ⟦a, b; c, d⟧, the determinant is ad − bc. Keep the signs attached to the entries. A nonzero determinant means the matrix has an inverse. Multiplying a matrix by its inverse in either order gives the identity ⟦1, 0; 0, 1⟧.";
const inverse =
  "To build the inverse, exchange a and d, change the signs of b and c, then divide every entry by the determinant. Leave fractions exact so that rounding cannot spoil a product.";
const matrixCheck =
  "Check both dimensions first. Then choose a position containing a negative entry and redo that part independently. To check a missing entry, put it back and compare both sides in the same position.";
const turn = (us: boolean, combined: boolean) => {
  const unit = us ? "ft" : "m",
    n = us ? 37 : 29;
  const p = (x: number, y: number) => `⟨${x * n}, ${y * n}⟩ ${unit}`.replace(/-/g, "−");
  return guide(
    combined ? "Describe a resultant" : "Measure a direction",
    direction +
      " Measure direction counterclockwise from positive x. Use angles from 0° up to but excluding 360°. For nonzero components, take the inverse tangent of the absolute vertical change divided by the absolute horizontal change. That gives the reference angle. Use the signs to pick the quadrant. Keep calculator precision until the last step. " +
      (combined
        ? "Add matching components before finding length or direction. The magnitude is the square root of the sum of the squared components."
        : "Translation leaves direction unchanged. A negative factor turns the arrow halfway around. The zero vector has no direction."),
    combined
      ? [
          `Combine ${p(1, 0)} with ${p(0, 1)}. The sum is ${p(1, 1)}. Equal positive components give 45° and the length is ${n}√2 ${unit}.`,
          `Add ${p(-2, 1)} and ${p(2, 2)}. The horizontal changes cancel. The vertical change is ${3 * n} ${unit}, so the length is ${3 * n} ${unit} and the direction is 90°.`,
          `A sum of ${p(-3, 4)} comes from ${p(-1, 2)} and ${p(-2, 2)}. The 3–4–5 ratio gives length ${5 * n} ${unit}. Subtract the reference angle from 180° to get about 127°.`,
          `Twice ${p(1, 1)} plus ${p(1, 2)} gives ${p(3, 4)}. The two legs give magnitude ${5 * n} ${unit}. In the first quadrant the reference angle itself rounds to 53°.`,
          `Combine ${p(1, -2)} and ${p(2, -2)}. The result ${p(3, -4)} has magnitude ${5 * n} ${unit}. Subtract the reference angle from 360° to obtain about 307°.`,
          `Reverse ${p(2, 1)} and add ${p(-1, -3)}. This yields ${p(-3, -4)}. Its length is ${5 * n} ${unit}. Add the reference angle to 180° to get about 233°.`,
          `Scale ${p(1, -2)} by −3 before adding ${p(-1, -3)}. The first move becomes ${p(-3, 6)} and the sum becomes ${p(-4, 3)}. The length is ${5 * n} ${unit}. The arrow points up and left. Subtract the angle with tangent 3/4 from 180° and round to 143°.`,
        ]
      : [
          `For ${p(1, 0)}, the vertical change vanishes. The arrow points right along the starting ray, so its direction is 0°.`,
          `For ${p(0, -1)}, the motion is straight down. Three quarter turns counterclockwise from positive x give 270°. No division is needed.`,
          `A move of ${p(5, 12)} has reference angle given by the inverse tangent of 12/5. Both signs are positive, so round directly to 67°.`,
          `For ${p(-5, 12)}, keep the same reference angle. The arrow lies above the negative horizontal axis, so subtract from 180° to obtain about 113°.`,
          `For ${p(-5, -12)}, both components are negative. Move past 180° by the reference angle. The resulting direction rounds to 247°.`,
          `For ${p(5, -12)}, the reference angle measures the gap below positive x. Subtract it from 360° to obtain about 293°.`,
          `On a grid in ${unit}, go from (${n}, ${2 * n}) to (${13 * n}, ${7 * n}). Subtract to obtain ${p(12, 5)}. Multiply by −2 and move the tail. Both components are now negative. Add the reference angle with tangent 5/12 to 180° and round to 203°.`,
        ],
    "Use degree mode. Check which side of each axis the final arrow occupies. If both changes cancel, its length is zero and no direction angle exists.",
  );
};
export const intro = {
  "10.1.1": guide(
    "Combine matching entries",
    positions +
      " For addition or subtraction both dimensions must agree. Combine only entries that share a position. Keep the order when subtracting, even when a negative entry follows the subtraction sign.",
    [
      "Read ⟦11, 0, 4; 2, 6, 9⟧. Two rows and three columns give size 2 by 3. Entry (2, 3) is 9.",
      "Add ⟦11, −5⟧ and ⟦2, 8⟧. The first column totals 13 and the second totals 3. Keep the row shape to get ⟦13, 3⟧.",
      "If ⟦x, 11⟧ plus ⟦5, 6⟧ gives ⟦22, 17⟧, remove 5 from the first total. This gives x = 17.",
      "Subtract ⟦4; −6⟧ from ⟦12; 3⟧. Removing a negative adds six in the lower position. The column becomes ⟦8; 9⟧.",
      "A row with twelve entries and a column with twelve entries have different shapes. Their sum is undefined even though the totals match.",
      "In ⟦12, 3⟧ − X = ⟦17, 2⟧, subtract the result from the first row. The missing row is ⟦−5, 1⟧.",
      "If X − ⟦11, 4⟧ + ⟦3, 5⟧ gives ⟦7, 9⟧, remove the final row to leave ⟦4, 4⟧. Restore the subtracted row to obtain X = ⟦15, 8⟧.",
    ],
    matrixCheck,
  ),
  "10.1.2": guide(
    "Scale every entry",
    positions +
      " A scalar is a single number. Multiplying a matrix by a scalar multiplies every entry by that number without changing the dimensions. To undo a nonzero factor, divide each product by that same factor.",
    [
      "Triple ⟦11, 2⟧. Three copies of 11 give 33 and three copies of 2 give 6. The result is ⟦33, 6⟧.",
      "Multiply ⟦−12; 5⟧ by −2. The two negative signs cancel at the top. The lower product is negative. Read ⟦24; −10⟧.",
      "If k⟦11, 4⟧ equals ⟦44, 16⟧, divide 44 by 11 to get 4. The other product confirms the factor.",
      "Half of ⟦13, −8⟧ gives ⟦13/2, −4⟧. Keep the first fraction exact and divide the second entry evenly.",
      "Scaling ⟦11, 0⟧ by zero produces ⟦0, 0⟧. A zero position alone cannot tell you the original value.",
      "To undo −3X = ⟦12, −33⟧, divide both entries by −3. This yields X = ⟦−4, 11⟧.",
      "Suppose k⟦x, 11⟧ = ⟦−21, −33⟧. The known pair gives k = −3. Divide −21 by −3 to recover x = 7. Checking both positions confirms the factor.",
    ],
    matrixCheck,
  ),
  "10.1.3": guide(
    "Build a linear combination",
    positions +
      " Each scalar tells how much of one matrix to use. Scale first, then combine corresponding entries. Carry the subtraction sign through every entry of the second term. Two unknown coefficients may require two independent positions.",
    [
      "Double ⟦11, 2⟧ and add ⟦3, 5⟧. The first row becomes ⟦22, 4⟧ before addition and ⟦25, 9⟧ afterward.",
      "From ⟦12, 3⟧ subtract twice ⟦−4, 1⟧. Subtracting −8 raises the first entry to 20. The second falls to 1.",
      "If 3X + ⟦11, 2⟧ gives ⟦20, 8⟧, remove the known row. Divide ⟦9, 6⟧ by three to recover ⟦3, 2⟧.",
      "Half of ⟦13, 6⟧ plus ⟦1, 2⟧ gives ⟦15/2, 5⟧. Add two halves to thirteen halves in the first position.",
      "In 2A − 3B with first entries 11 and 4, subtract 12 from 22. The first entry is 10.",
      "In 2⟦11, 1⟧ − 3⟦x, 2⟧ = ⟦7, −4⟧, the first position requires 3x = 15. Divide to get 5.",
      "Let p⟦11, 1⟧ + q⟦1, 1⟧ equal ⟦35, 5⟧. Subtract the second position equation from the first to eliminate q. Then 10p = 30 gives p = 3. The second equation gives q = 2.",
    ],
    matrixCheck,
  ),
  "10.2.1": guide(
    "Build a matrix product",
    products +
      " The number of columns on the left must equal the number of rows on the right. The outer dimensions tell the shape of the answer. Reversing the factors can change the result or make multiplication impossible.",
    [
      "A matrix with twelve rows and four columns can multiply a four by seven matrix. The common four disappears from the size, leaving twelve by seven.",
      "Multiply ⟦11, −3⟧ by ⟦2; 4⟧. The products are 22 and −12. Add them to get the single entry 10.",
      "If ⟦x, 11⟧ times ⟦3; 2⟧ gives 40 in the only position, remove 22 and divide by three. This gives x = 6.",
      "Multiply ⟦11; 2⟧ by ⟦3, 4⟧. Each row has one entry. The first produces 33 and 44, the second 6 and 8.",
      "For ⟦1, 11⟧ times ⟦2, 3; 4, 5⟧, column two gives 3 plus 55. Place 58 in the second position.",
      "Pair ⟦11, 2, −4⟧ with ⟦1; 3; 5⟧. Combine 11, 6 and −20. All three terms contribute to −3.",
      "Multiply ⟦x, 11; 1, 2⟧ by ⟦3, 1; 2, 4⟧. A top left entry of 34 leaves 12 after removing 22, so x = 4. Finish the three other pairings to get ⟦34, 48; 7, 9⟧.",
    ],
    matrixCheck,
  ),
  "10.2.2": guide(
    "Keep products in order",
    products +
      " Evaluate parentheses first. A square means a matrix multiplied by itself. Complete products before entrywise sums. A scalar can move through a product, but the order of matrix factors matters.",
    [
      "Let A = ⟦1, 11; 0, 1⟧. In A² the top right entry combines 11 and 11. The result is ⟦1, 22; 0, 1⟧.",
      "Let B = ⟦2, 0; 0, 3⟧. With A above, AB scales the columns of A to give ⟦2, 33; 0, 3⟧.",
      "Reverse the order. BA scales the rows of A instead. Its top right entry is 22, so AB and BA differ.",
      "Subtract BA from AB. Matching diagonal entries cancel, leaving ⟦0, 11; 0, 0⟧. The difference records the change in order.",
      "Square A + B. The sum is ⟦3, 11; 0, 4⟧. The top right entry combines 33 and 44, giving ⟦9, 77; 0, 16⟧.",
      "To evaluate (AB)A, multiply the earlier product on the right by A. The upper right becomes 22 plus 33, yielding ⟦2, 55; 0, 3⟧.",
      "Evaluate (A + B)(A − B) + AB. The second factor is ⟦−1, 11; 0, −2⟧. Multiplication gives ⟦−3, 11; 0, −8⟧. Add AB to obtain ⟦−1, 44; 0, −5⟧.",
    ],
    matrixCheck,
  ),
  "10.2.3": guide(
    "Know which laws survive",
    products +
      " Addition commutes. Products can be regrouped without changing factor order. Multiplication distributes on either side of a sum. The identity I has ones on its main diagonal and zeros elsewhere. O has only zeros. To disprove a universal claim, one counterexample is enough.",
    [
      "Take A = ⟦11, 1; 0, 2⟧. Multiplying by I copies each column unchanged, so AI is again ⟦11, 1; 0, 2⟧.",
      "Adding O contributes zero in every position of A. Multiplying by O instead pairs every entry with zero and gives O.",
      "A times the opposite of I reverses each column. The result ⟦−11, −1; 0, −2⟧ cancels A when added to it.",
      "Let B = ⟦1, 0; 0, 3⟧. The product AB is ⟦11, 3; 0, 6⟧. Distributing A over B + I adds A, giving ⟦22, 4; 0, 8⟧.",
      "In A(B − I) − AB, expansion gives AB − A − AB. Cancel the matching products. The remainder is the opposite of A.",
      "Regroup (AB)I as A(BI). Since BI equals B, the result stays ⟦11, 3; 0, 6⟧. No factors changed places.",
      "Test commutativity with A and C = ⟦1, 0; 4, 1⟧. The top left of AC combines 11 and 4 to give 15. In CA it combines 11 and zero to give 11. One differing entry disproves the claim.",
    ],
    matrixCheck,
  ),
  "10.2.4": guide(
    "Trace the dimensions",
    products +
      " Work with sizes before doing arithmetic. A sum or difference requires equal sizes. For a product the inner counts agree and the outer counts survive. Give an unknown matrix one symbol for rows and another for columns. Record each restriction as you move through the expression.",
    [
      "If A has size 12 by 4, adding X requires twelve rows and four columns in X. Both counts must match.",
      "Multiplying A by −3 changes its entries but keeps the size. A matrix subtracted from that result must still be twelve by four.",
      "If AX is twelve by seven, A needs four rows in X. The product keeps seven columns from X, making X four by seven.",
      "If XA is nine by four, X supplies nine rows and must meet the twelve rows of A. X is nine by twelve.",
      "Let B be four by seven. AB exists and is twelve by seven. BA fails because seven and twelve do not match.",
      "For (AB)X + A, the product must end with four columns to match A. Since AB has seven columns, X is seven by four.",
      "For A(XC) − D, let C be eight by five and D twelve by five. XC must have four rows to follow A. X needs eight columns to precede C. With X four by eight, the final product matches D.",
    ],
    "Replace each letter by the proposed row and column counts. Check every adjacent pair in each product, then compare the sizes on both sides of each addition or subtraction.",
  ),
  "10.3.1": guide(
    "Read an arrow as two changes",
    direction +
      " Subtract the starting coordinate from the ending coordinate separately on each axis. Write the horizontal change first inside angle brackets. To locate a missing head, add the changes to the tail. To locate a missing tail, undo both changes.",
    [
      "Follow the arrow from (−4, 0) to (5, 2). Travel nine places right and two up. Its component form is ⟨9, 2⟩.",
      "Going from (12, 3) to (5, −1) means moving left seven and down four. Both changes are negative, giving ⟨−7, −4⟩.",
      "An arrow ending at (11, 8) has components ⟨4, 2⟩. Undo four right and two up. Its tail is (7, 6).",
      "Start at (−11, 2) and move by ⟨3, −5⟩. Adding three gives −8 and moving down five gives −3. The head is (−8, −3).",
      "From (11, 6) to (11, −5), the horizontal coordinate stays fixed. The vertical change is −11. Keep the zero in ⟨0, −11⟩.",
      "From (12, 5) to (8, 0), the change is ⟨−4, −5⟩. Shift the tail to (1, 3) and repeat the changes to reach (−3, −2).",
      "Translate the arrow from (2, 11) to (7, 3) so its head is (15, 4). The change stays ⟨5, −8⟩. Move left five and up eight from the new head to recover the tail (10, 12).",
    ],
    "Count intervals between grid lines. Check that adding the components to the tail really lands on the head.",
    { kind: "vector", start: [-4, 0], end: [5, 2] },
  ),
  "10.3.2": guide(
    "Join directed moves",
    direction +
      " Slide the second arrow until its tail touches the head of the first. The sum runs from the original tail to the final head. Add horizontal changes together and vertical changes together. The starting point matters when locating an endpoint.",
    [
      "Follow ⟨11, 2⟩ with ⟨3, 1⟩. The horizontal moves total fourteen and the vertical moves total three. The sum is ⟨14, 3⟩.",
      "Combine ⟨12, −4⟩ and ⟨−7, 6⟩. The leftward move takes away seven. The upward move leaves two up, giving ⟨5, 2⟩.",
      "A total of ⟨15, 7⟩ follows a first move of ⟨11, 3⟩. Four more right and four more up complete the sum. The missing move is ⟨4, 4⟩.",
      "Start at (11, 3). The moves ⟨2, 1⟩ and ⟨−1, 4⟩ total ⟨1, 5⟩. Add that to the start to finish at (12, 8).",
      "Combine ⟨13, 2⟩ with ⟨−13, −2⟩. Both coordinates cancel. The zero vector brings you back to the starting point.",
      "Take ⟨11, 3⟩ twice with ⟨−2, 5⟩ between. The two repeated moves total ⟨22, 6⟩. The combined move is ⟨20, 11⟩.",
      "Start at (11, 0) and end at (17, 9). The total change is ⟨6, 9⟩. The first and last moves ⟨1, 4⟩ and ⟨2, 2⟩ contribute ⟨3, 6⟩. The missing middle move is ⟨3, 3⟩.",
    ],
    "Add all the horizontal changes once and do the same vertically. Include the starting point only when you need a location.",
  ),
  "10.3.3": guide(
    "Scale an arrow",
    direction +
      " A scalar multiplies both components. Its absolute value controls the stretch. A negative factor reverses the arrow. A factor between zero and one shortens it. A factor of zero collapses both components to zero. Scaling acts on the displacement even when the tail is away from the origin.",
    [
      "Twice ⟨11, 3⟩ repeats the move. The horizontal change becomes 22 and the vertical change becomes 6, giving ⟨22, 6⟩.",
      "Scale ⟨12, −4⟩ by −3. The horizontal change becomes −36 while the downward component reverses to 12. The result is ⟨−36, 12⟩.",
      "To turn ⟨11, 2⟩ into ⟨−44, −8⟩, divide −44 by 11. The factor −4 also sends 2 to −8.",
      "Half of ⟨13, −6⟩ is ⟨13/2, −3⟩. Keeping thirteen halves avoids any need to round the first change.",
      "Suppose twice a vector gives ⟨14, −22⟩. Divide both entries by two to recover ⟨7, −11⟩.",
      "From (11, 2), follow three times ⟨2, −1⟩. The scaled change is ⟨6, −3⟩. Add it to the tail to reach (17, −1).",
      "Scale ⟨11, −3⟩ so the first change becomes −22. Division gives a factor of −2, making the second change 6. Starting at (8, 7), move left 22 and up six to reach (−14, 13).",
    ],
    "Check the same factor in both positions. A zero component stays zero, so use a nonzero component to recover a missing factor.",
  ),
  "10.3.4": guide(
    "Measure a vector with a right triangle",
    direction +
      " A vector’s magnitude is its length. The horizontal and vertical changes form perpendicular legs. Square each, add the squares and take the nonnegative square root. Take square factors outside a radical in pairs. Opposite arrows have equal lengths.",
    [
      "The vector ⟨9, 12⟩ has squared length 81 plus 144, or 225. The nonnegative square root gives length 15.",
      "For ⟨−11, 0⟩, the negative first entry squares to 121. The other square is zero. The length is 11.",
      "An arrow ⟨x, 12⟩ has length 13 and points left. Removing 144 from 169 leaves 25. Select x = −5 because left is negative.",
      "For ⟨18, 18⟩ the squared length is 648. Factor out 324, whose square root is 18. This yields 18√2.",
      "From (11, 2) to (6, 14) the changes are −5 and 12. Their squares total 169. The length is 13.",
      "Add ⟨11, 7⟩ and ⟨−3, 8⟩ before measuring. The sum ⟨8, 15⟩ has squared length 289, so its length is 17.",
      "Suppose three times ⟨12, y⟩ has length 39 and the original points down. Divide by three to obtain length 13. Remove 144 from its square, leaving 25. Downward motion selects y = −5.",
    ],
    "Square your proposed magnitude and compare it with the sum of the component squares. The signs of missing components require separate directional information. For a sum, first recover the missing total change, then remove the known contribution.",
  ),
  "10.3.5": turn(false, false),
  "10.3.6": turn(false, true),
  "10.3.7": guide(
    "Draw the resultant diagonal",
    direction +
      " Give the two blue arrows a common tail. Through each head, draw a parallel copy of the other side. The copies close a parallelogram. Draw the resultant in red from the common tail to the opposite corner. It shows the same combined change as two head-to-tail moves.",
    [
      "Use sides ⟨7, 0⟩ and ⟨0, 3⟩. Complete the rectangle. The opposite corner is (7, 3), so the red diagonal runs there from the origin.",
      "Combine ⟨−6, 0⟩ and ⟨0, −3⟩. Move left six and down three. The diagonal must end at (−6, −3).",
      "The diagonal reaches (11, 5) and one side ends at (4, 2). The remaining changes are seven and three, giving the other side ⟨7, 3⟩.",
      "Use ⟨7, 2⟩ and ⟨−3, 4⟩. A parallel copy from (7, 2) moves left three and up four to (4, 6).",
      "For ⟨6, 2⟩ and ⟨1, 5⟩, joining the heads misses the common tail. Their sum gives the correct corner (7, 7).",
      "Combine half of ⟨14, 4⟩ with ⟨−1, 2⟩. The first side becomes ⟨7, 2⟩. The diagonal reaches (6, 4).",
      "A side copy goes from (11, 4) to (8, 9), so its change is ⟨−3, 5⟩. Pair it with ⟨7, 1⟩. Slide both to the origin and select the diagonal pointing toward (4, 6).",
    ],
    "Both parallel copies must meet at the same corner. Check the arrowhead there and the tail at the origin.",
    {
      kind: "vector",
      start: [0, 0],
      end: [7, 3],
      sides: [
        [7, 0],
        [0, 3],
      ],
    },
  ),
  "10.3.8": guide(
    "Subtract by adding the opposite",
    direction +
      " To subtract a vector, reverse both of its components and add the result. For arrows with a shared tail, the first vector minus the second runs from the second head to the first head. You can translate this difference to any starting point.",
    [
      "Subtract ⟨4, 2⟩ from ⟨11, 5⟩. The first change drops to seven and the second to three. The difference is ⟨7, 3⟩.",
      "Subtract ⟨−3, 4⟩ from ⟨12, 2⟩. Reversing the second arrow contributes ⟨3, −4⟩. Addition gives ⟨15, −2⟩.",
      "If ⟨11, 4⟩ minus v gives ⟨6, 3⟩, remove the difference from the first arrow. This leaves v = ⟨5, 1⟩.",
      "The arrow from (11, 3) to (8, 9) moves left three and up six. Its displacement is the head position minus the tail position, ⟨−3, 6⟩.",
      "Reverse that subtraction. The new arrow travels right three and down six. The components ⟨3, −6⟩ are the opposite of the original pair.",
      "From (13, 4), follow ⟨8, 2⟩ minus ⟨3, 7⟩. Add the change ⟨5, −5⟩ to reach (18, −1).",
      "Let u = ⟨11, 2⟩ and 3(v − u) + u = ⟨17, 11⟩. Remove u to get ⟨6, 9⟩. Divide by three to obtain ⟨2, 3⟩. Add u back for v = ⟨13, 5⟩.",
    ],
    "Restore the subtracted vector by addition. If you recover the first arrow in both positions, your order and signs agree.",
  ),
  "10.4.1": guide(
    "Expand a determinant",
    square +
      " For a three by three determinant, expand across the first row. Each entry has a minor. Cover its row and column and find the determinant of what remains. Multiply each entry by its minor. Add the first product, subtract the middle product and add the last product.",
    [
      "In ⟦11, 3; 0, 2⟧ the main diagonal contributes 22. The other product vanishes because it contains zero. The determinant is 22.",
      "For ⟦11, −3; 2, 4⟧ the products are 44 and −6. Subtracting a negative raises the determinant to 50.",
      "Let ⟦x, 11; 2, 3⟧ have determinant 8. The main product must be 30 since the other product is 22. Thus x = 10.",
      "Consider ⟦11, 0, 0; 2, 3, 1; 5, 4, 2⟧. Only the first term survives. Its minor is 6 less 4, so the determinant is 22.",
      "Change the first row to ⟦11, 2, 0⟧. The middle minor is 4 less 5, or −1. Subtract twice that number, bringing the result to 24.",
      "Use ⟦11, 2, 3⟧ instead. The last minor is 8 less 15, or −7. Add three times −7 to 24. This gives 3.",
      "Replace 11 by x in the last matrix and require determinant 9. The known terms contribute 2 and −21. The equation becomes 2x − 19 = 9. Restore 19 and divide by two to get x = 14.",
    ],
    "Keep the alternating signs separate from the signs inside the minors. Substitute an unknown back into the whole expansion.",
  ),
  "10.4.2": guide(
    "Decide whether an inverse exists",
    square +
      " A square matrix with zero determinant is singular. When a parameter appears, first find the values making the determinant zero. Those are exactly the values to exclude for invertibility. When an entry contains a sum, solve for the whole entry first and then remove the known addend. For a larger square matrix, expand its determinant first. A quadratic may have two excluded values, one repeated value or no real exclusions.",
    [
      "The matrix ⟦11, 0; 0, 3⟧ has determinant 33 because the other diagonal contains zero. The matrix is invertible.",
      "For ⟦11, 2; −22, −4⟧ both diagonal products equal −44. Subtraction gives zero. The second row is a multiple of the first, so the matrix is singular.",
      "For ⟦x, 11; 3, 2⟧, equal products require 2x = 33. Exclude 33/2 and allow every other real value.",
      "With ⟦11, x; 2, 3⟧ the main product is 33. A zero determinant again requires 2x = 33, so exclude 33/2.",
      "Check ⟦0, 11; 2, 0⟧. The main product vanishes but the other is 22. The determinant is −22, which permits inversion.",
      "The determinant of ⟦x, 11; 0, x⟧ is x². Both factors vanish together at zero. There is only one excluded value.",
      "For ⟦x, 1; −22, x − 13⟧ the determinant is x² − 13x + 22. Seek two numbers with sum 13 and product 22. Factoring gives (x − 2)(x − 11), so 2 and 11 are precisely the singular values.",
    ],
    "Check each proposed exclusion in the original determinant. A negative result still permits inversion. Only zero rules it out.",
  ),
  "10.4.3": guide(
    "Construct an inverse",
    square + " " + inverse,
    [
      "For ⟦11, 0; 0, 2⟧ the determinant is 22. Swapping the diagonal and dividing by 22 gives ⟦1/11, 0; 0, 1/2⟧.",
      "Start with ⟦11, −2; 0, 1⟧. The determinant is 11. Change −2 to 2, then divide to get ⟦1/11, 2/11; 0, 1⟧.",
      "In ⟦11, 2; 5, 1⟧ the products differ by one. The inverse is simply the rearranged matrix ⟦1, −2; −5, 11⟧.",
      "Reverse the rows of the original to get ⟦5, 1; 11, 2⟧. The determinant becomes −1. Division reverses every sign, giving ⟦−2, 1; 11, −5⟧.",
      "In the inverse of ⟦12, 2; 1, 1⟧, the top right entry uses −2 over the determinant 10. Reduce to −1/5.",
      "Try ⟦11, 1; 22, 2⟧. Both diagonal products are 22, so division would be by zero. Stop because no inverse exists.",
      "The determinant of ⟦x, 11; 1, 2⟧ is 13. Add 11 and divide by two to recover x = 12. Swap 12 with 2 and reverse the off-diagonal signs. Divide by 13 for ⟦2/13, −11/13; −1/13, 12/13⟧.",
    ],
    "Multiply the original by the proposed inverse. Verify the two ones and both zeros before accepting the answer.",
  ),
  "10.4.4": guide(
    "Test an inverse pair",
    square +
      " " +
      inverse +
      " One incorrect entry in the product disproves a proposed pair. To establish a pair, verify the entire product.",
    [
      "Pair ⟦11, 0; 0, 1⟧ with ⟦1/11, 0; 0, 1⟧. The diagonal products are both one and the off-diagonal entries stay zero. The pair works.",
      "Let A = ⟦11, 2; 5, 1⟧ and B = ⟦1, −2; −5, 11⟧. The top left of AB combines 11 and −10 to give one.",
      "Check the top right as well. Its two contributions are −22 and 22, so they cancel. The first row of AB is ⟦1, 0⟧.",
      "The second row combines 5 and −5 for zero, then −10 and 11 for one. AB is the identity, confirming the pair.",
      "Change the top right of B to 2. The upper right product becomes 22 plus 22, giving 44. This candidate fails despite its correct first column.",
      "Replace the lower left entry of B by x. The lower left product must be zero. The equation 5 + x = 0 gives x = −5.",
      "Test ⟦p, −2; −5, q⟧ against A. The upper left requires 11p − 10 = 1, so p = 1. The lower right requires −10 + q = 1, so q = 11. The two zero checks above confirm the completed inverse.",
    ],
    "A single diagonal one is insufficient. Check the other diagonal position and make sure both off-diagonal products cancel.",
  ),
  "10.5.1": guide(
    "Isolate a matrix",
    positions +
      " Apply the same operation to both sides of an equation. Undo a known addend by subtracting it. Undo a nonzero scalar by dividing every entry. If the unknown appears more than once, collect its coefficients. With two equations, look for terms that cancel.",
    [
      "If X + ⟦11; 2⟧ equals ⟦15; 8⟧, remove the known column from each side. The remaining column is X = ⟦4; 6⟧.",
      "From ⟦11, 2⟧ − X = ⟦4, 8⟧, subtract the result from the starting row. That leaves X = ⟦7, −6⟧.",
      "Suppose 3X = ⟦12, −33⟧. Divide both entries by three. The first becomes 4 and the second −11.",
      "In 2X + ⟦11, 1⟧ = ⟦17, 9⟧, subtraction leaves ⟦6, 8⟧. Divide by two for X = ⟦3, 4⟧.",
      "For 2(X − ⟦11, 1⟧) = ⟦6, 8⟧, halve the right side first. Add the known row back to get X = ⟦14, 5⟧.",
      "Combine 4X − X to get 3X. If the result is ⟦33, 6⟧, divide each entry by three to get ⟦11, 2⟧.",
      "Let X + Y = ⟦11, 6⟧ and 2X − Y = ⟦4, 3⟧. Adding cancels Y, leaving 3X = ⟦15, 9⟧. Divide to get X = ⟦5, 3⟧. The first equation then gives Y = ⟦6, 3⟧.",
    ],
    matrixCheck,
  ),
  "10.5.2": guide(
    "Choose the side for the inverse",
    square +
      " " +
      inverse +
      " To solve AX = B, multiply both sides on the left by the inverse of A. For XA = B, work on the right. To solve a system, write each equation in the same variable order and put constants in a separate column.",
    [
      "Take A = ⟦11, 2; 5, 1⟧. Its determinant is one. Exchanging the diagonal and changing two signs yields the inverse ⟦1, −2; −5, 11⟧.",
      "To solve AX = ⟦15; 7⟧, apply that inverse to the column. The first entry is 15 less 14. The second combines −75 and 77. Thus X = ⟦1; 2⟧.",
      "For XA = ⟦21, 4⟧, multiply on the right. The products give 21 less 20 and −42 plus 44. The row is ⟦1, 2⟧.",
      "With 2AX = ⟦30; 14⟧, divide the constants by two. This returns the column ⟦15; 7⟧, yielding X = ⟦1; 2⟧.",
      "Read 11x + 2y = 26 and 5x + y = 12 as A times a column. Applying the inverse gives x = 2 and y = 2.",
      "Rewrite y = 12 − 5x by adding 5x to both sides. The coefficient row is now ⟦5, 1⟧ and the constant is 12.",
      "Eleven first scores plus twice the second total 37. One second score plus five first scores totals 17. Restore x, y order to get A. Its determinant is one. Applying the inverse gives 37 less 34 and −185 plus 187, so the scores are 3 and 2.",
    ],
    "Substitute the ordered pair in both original conditions. For a matrix unknown, multiply back on the original side and restore any scalar.",
  ),
};
export const introUS = { "10.3.5": turn(true, false), "10.3.6": turn(true, true) };
