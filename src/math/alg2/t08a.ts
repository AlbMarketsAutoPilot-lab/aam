// Lessons 8.1 and 8.2. Compute in degrees, then format exact angles or round only the final measurement.
import { int, pick } from "../gk";
import { P } from "./quad02";
import { D2, dT, ex, fv, REC, rT, tri } from "./trig07";
import { type Skill, measure, tenths, turn } from "./trig08";
import { abs, half, nb, pm, type TC, u } from "./shared";

type Primary = "sin" | "cos" | "tan";
const primary: Primary[] = ["sin", "cos", "tan"];
const special = [30, 45, 60];
const principal = (f: Primary, d: number) => Math.round(({ sin: Math.asin, cos: Math.acos, tan: Math.atan }[f])(fv(f, d)) / D2);
const ranges: Record<string, string> = { sin: "[−90°, 90°]", cos: "[0°, 180°]", tan: "(−90°, 90°)" };
const radians: Record<string, string> = { sin: "[−π/2, π/2]", cos: "[0, π]", tan: "(−π/2, π/2)" };

export const inverse = (rad: boolean): Skill => (r, l, j) => {
  const fmt = rad ? rT : dT, f = j < 3 ? primary[j] : pick(r, primary);
  const a = pick(r, special), d = j < 2 ? a : j === 3 ? -a : pick(r, [1, -1]) * (a + 90 * int(r, 1, 7));
  const v = principal(f, d), range = (rad ? radians : ranges)[f];
  const inner = j >= 4 ? `${f}(${fmt(d)})` : ex(fv(f, d));
  const inv = `arc${f}(${inner})`, k = [2, 5, 8, 9].includes(j) ? int(r, 1, 20) * (rad ? 15 : 5) : 0;
  const m = j === 9 ? pick(r, [2, 3, 4]) : 1, sign = j >= 8 ? -1 : 1;
  const expr = k ? `${fmt(k)} ${sign > 0 ? "+" : "−"} ${m === 1 ? "" : m}${inv}` : inv;
  const result = (x: number) => fmt(k + sign * m * x);
  const wrong: TC = [
    [result(-v), "Check the sign of the principal angle."],
    [result(180 - v), `The angle returned by arc${f} must lie in ${range}.`],
    [result(90 - abs(v)), "That uses the complementary reference angle."],
    [result(v + 180), "A half turn takes the angle outside the inverse range."],
    [result(v - 180), "Keep the angle in the principal range."],
  ];
  if (j >= 4) wrong.push([result(d), "The functions cancel directly only inside the inverse range."]);
  if (k) wrong.push([fmt(v), "That stops after the inverse."], [fmt(k - sign * m * v), "Check the sign before the inverse."]);
  return P(r, l, `Find the exact value in ${rad ? "radians" : "degrees"} of ${nb(expr)}.`, result(v), wrong,
    `The input to arc${f} is ${ex(fv(f, d))}. In ${range}, the angle with this ${f === "sin" ? "sine" : f === "cos" ? "cosine" : "tangent"} is ${fmt(v)}.${k ? ` Now ${sign > 0 ? "add" : "subtract"} ${fmt(m * v)} ${sign > 0 ? "to" : "from"} ${fmt(k)}.` : ""}`);
};

// Work from both branches. A doubled argument spans two turns, so each branch gives two answers.
export const equations = (kind: "basic" | "extended" | "identity"): Skill => (r, l, j) => {
  const identity = kind === "identity", extended = kind === "extended";
  const f = j < 2 ? primary[j] : j === 2 && !identity ? "tan" : pick(r, identity || (extended && j >= 6) ? primary.slice(0, 2) : primary);
  const a = pick(r, special), d = a + 90 * int(r, 0, 3), v = fv(f, d);
  const b = principal(f, d), other = f === "sin" ? 180 - b : f === "cos" ? -b : 180 + b;
  const double = j === 9 || (j >= 6 && j <= 7 && !extended), n = double ? 2 : 1;
  const x = double ? "2x" : "x";
  const h = (identity || [2, 5, 7, 8, 9].includes(j)) ? pick(r, [1, -1]) * int(r, 1, 17) * 5 : 0;
  const arg = h ? `${x} ${pm(h)}°` : x, term = `${f}(${arg})`;
  const square = extended && j >= 6, rec = extended && j < 6;
  let lhs = rec ? `${REC[f]}(${arg})` : square ? `(${term})²` : term;
  const rhs = rec ? 1 / v : square ? v * v : v;
  let how = rec ? `Take reciprocals to get ${term} = ${ex(v)}.` : square ? `Take both square roots. The values of ${term} are ±${ex(abs(v))}.` : "";
  if (identity) {
    const op = (h > 0) === (f === "sin") ? "+" : "−";
    lhs = `${f}(${x}) cos(${abs(h)}°) ${op} ${f === "sin" ? "cos" : "sin"}(${x}) sin(${abs(h)}°)`;
    how = `The ${f === "sin" ? "sine" : "cosine"} identity gives ${term} = ${ex(v)}. ${f === "cos" ? "Cosine reverses the middle sign." : "Sine keeps the middle sign."}`;
  }
  if ([3, 4, 5, 8, 9].includes(j)) {
    const k = pick(r, [2, 3, 4, 6]), c = int(r, 1, 9);
    // Keep irrational right sides exact by putting the same constant there as a separate term.
    lhs = `${k} ${identity ? "("+lhs+")" : lhs} + ${c}`;
    const right = ex(k * rhs);
    how = `Subtract ${c} and divide by ${k}. ${how || `This gives ${term} = ${ex(v)}.`}`;
    lhs += ` = ${right.includes("√") ? right + " + " + c : ex(k * rhs + c)}`;
  }
  if (!lhs.includes("=")) lhs += ` = ${ex(rhs)}`;
  const bases = square ? [b, other, b + 180, other + 180] : [b, other];
  const list = (angles: number[], shift: number, factor: number) => {
    const set = angles.flatMap(t => factor === 2 ? [turn(t - shift) / 2, turn(t - shift) / 2 + 180] : [turn(t - shift)]);
    return [...new Set(set)].sort((p, q) => p - q).map(dT).join(", ");
  };
  const show = (angles: number[]) => list(angles, h, n);
  const wrong: TC = [
    [show([b]), "One inverse value misses the second branch."],
    [show([other]), "Keep the principal branch as well."],
    [show(bases.map(t => -t)), "Reflecting across the horizontal axis changes the sine."],
    [show(bases.map(t => 180 - t)), "Reflecting across the vertical axis changes the cosine."],
    [show(bases.map(t => 90 - t)), "This exchanges sine and cosine."],
    [show(bases.map(t => t + 90)), "A quarter turn exchanges the two coordinates and changes one sign."],
    [show([b, -b]), "That uses the symmetry of cosine."],
    [show([b, 180 - b]), "That uses the symmetry of sine."],
    [show([b, b + 180]), "Only tangent among the three primary functions repeats every half turn."],
  ];
  if (h) wrong.push([list(bases, -h, n), "Undo the angle shift in the opposite direction."], [list(bases, 0, n), "The inner angle still contains a shift."]);
  if (double) wrong.push([list(bases, h, 1), "Divide the adjusted angles by two and include both turns."]);
  if (square) wrong.push([show([b, other]), "The opposite square root works too."]);
  const steps = `In one turn, ${arg} can match ${list(bases, 0, 1)}.${h ? ` ${h > 0 ? "Subtract" : "Add"} ${abs(h)}° and wrap around a full turn.` : ""}${double ? " Halve each angle, then add 180° to each for the next turn." : ""}`;
  return P(r, l, `Find all solutions for 0° ≤ x < 360°.\n${lhs}`, show(bases), wrong, `${how} ${steps}`.trim());
};

const sin = (d: number) => Math.sin(d * D2), cos = (d: number) => Math.cos(d * D2);
const angle = (a: number, b: number) => Math.atan2(a, b) / D2;
const lengths = () => u(" m", " ft");
export const angleMeasure: Skill = (r, l, j) => {
  const a = int(r, 3, 19), b = int(r, 4, 26), c = int(r, 27, 43);
  const fromSin = j === 1 || j === 4, fromCos = j === 2 || j === 5;
  const opp = fromCos ? Math.sqrt(c*c - b*b) : a, adj = fromSin ? Math.sqrt(c*c - a*a) : b;
  const x = angle(opp, adj), top = j >= 3 && j <= 5;
  if (j < 6 && (x < 21 || x > 66)) return; // Leave room for the angle and side labels.
  const fn = fromSin ? "arcsin" : fromCos ? "arccos" : "arctan";
  let q = "Find the angle θ in degrees.", ans = x;
  let pic = tri(adj, opp, { b: fromSin ? "" : String(b), v: fromCos ? "" : String(a), s: fromSin || fromCos ? String(c) : "", A: "θ", fl: half(r) }).pic;
  let why = `Use ${fn}(${fromCos ? b : a}/${fromCos || fromSin ? c : b}) in degree mode.`;
  if (top) {
    ans = 90 - x;
    q = "Find the acute angle at the top of the triangle in degrees.";
    why += ` This gives θ ≈ ${tenths(x)}°. Subtract the unrounded angle from 90°.`;
  } else if (j >= 6) {
    pic = undefined;
    const h = int(r, 2, 14);
    if (j === 6) {
      q = `A hillside rises ${a} over a horizontal run of ${b}. What angle does it make with the horizontal?`;
    } else if (j === 7) {
      q = `An observer at height ${h} looks at a point at height ${a+h}. The horizontal distance is ${b}. Find the angle of elevation.`;
      why = `The rise is ${a+h} − ${h}, or ${a}. ${why}`;
    } else {
      const y = angle(a, b + h);
      q = `Two points on level ground lie on the same side of a vertical pole of height ${a}. The nearer point is ${b} from the base and the farther point is ${h} beyond it. Find the ${j === 8 ? "angle of elevation at the farther point" : "difference between their angles of elevation to the top"}.`;
      ans = j === 8 ? y : x - y;
      why = `The farther run is ${b+h}, so its angle is arctan(${a}/${b+h}).${j === 9 ? ` Subtract this from arctan(${a}/${b}) before rounding.` : ""}`;
    }
  }
  return measure(r, l, q, ans, "°", [[90-ans, "That is the complementary angle."], [x, "That uses only the angle for the first pair of sides."], [angle(a, c), "The tangent needs two legs."], [180-ans, "An acute angle is less than 90°."], [ans*D2, "The calculator is in radian mode."]], why, pic);
};

export const rightTriangle: Skill = (r, l, j) => {
  const a = int(r, 5, 22), b = int(r, 8, 35), c = Math.hypot(a,b), A = angle(a,b), unit = lengths();
  const d = int(r, 17, 68), s = sin(d), t = cos(d);
  const start = "In right triangle ABC, C = 90°. Each lowercase side is opposite its matching angle. ";
  let given = `a = ${a}${unit} and b = ${b}${unit}`, want = "c", ans = c, why = "Take the square root of the sum of the squares of the legs.";
  let slips: [number,string][] = [[a+b, "The hypotenuse is shorter than the sum of the legs."], [abs(a-b), "Subtracting lengths does not give the hypotenuse."]];
  if (j === 1 || j === 2) {
    want = j === 1 ? "A" : "B"; ans = j === 1 ? A : 90 - A;
    why = `The tangent of ${want} is ${j === 1 ? a+"/"+b : b+"/"+a}. Use arctan in degree mode.`;
    slips = [[90-ans,"That is the other acute angle."], [ans*D2,"Switch to degree mode."]];
  } else if (j >= 3 && j <= 5) {
    given = `A = ${d}° and ${j === 3 ? "c" : "b"} = ${b}${unit}`;
    want = j === 5 ? "c" : "a"; ans = j === 3 ? b*s : j === 4 ? b*s/t : b/t;
    why = [`Use a = c sin A.`, `Use a = b tan A.`, `Use cos A = b/c, so c = b/cos A.`][j-3];
    slips = [[b*t,"Multiplication by cosine takes a hypotenuse to the adjacent leg."], [b/s,"Division by sine requires the opposite leg."], [b*t/s,"Check which leg is opposite A."]];
  } else if (j >= 6) {
    given = `A = ${d}° and ${j === 6 ? "c" : "a"} = ${b}${unit}`;
    const hyp = j === 6 ? b : b/s, base = hyp*t, rise = hyp*s;
    want = "the perimeter"; ans = hyp + base + rise;
    why = `${j === 6 ? "The hypotenuse is given." : "First divide a by sin A to get c."} The legs are c sin A and c cos A. Add both legs and c.`;
    if (j === 8) {
      given = `the legs total ${b}${unit} and A = ${d}°`; want = "c"; ans = b/(s+t);
      why = "The legs add to c(sin A + cos A). Divide their sum by the sum of the ratios.";
    }
    if (j === 9) {
      given = `the perimeter is ${b*3}${unit} and A = ${d}°`; want = "b"; ans = 3*b*t/(1+s+t);
      why = "The perimeter is c(1 + sin A + cos A). Divide to get c, then multiply by cos A to recover b.";
    }
    slips = [[hyp,"This treats the given length as a single side and stops at a hypotenuse."], [base+rise,"Check whether the total includes the hypotenuse."], [b/(s+t),"That divides a total by the sum of the two leg ratios."], [ans*s/t,"Switching sine and cosine exchanges the legs."]];
  }
  return measure(r,l, `${start}Given ${given}, find ${want}.`, ans, /^[AB]$/.test(want) ? "°" : unit, slips, why);
};

const side = (a: number, b: number, C: number) => Math.sqrt(a*a + b*b - 2*a*b*cos(C));
const start = "In triangle ABC, each side is opposite the angle with the same letter. ";
export const triangles = (law: "sines" | "cosines" | "mixed"): Skill => (r,l,j) => {
  const unit = lengths(), a = int(r, 8, 28), b = int(r, 9, 35);
  const A = int(r, 24, 70), B = int(r, 30, 84), C = 180 - A - B;
  const k = a/sin(A), y = k*sin(B), z = k*sin(C);
  const sides = `a = ${a}${unit}`, two = `${sides}, b = ${b}${unit}`;
  const ask = (given: string, target: string, v: number, why: string, slips: [number,string][]) =>
    measure(r,l, `${start}Given ${given}, find ${target}.`, v, /^[ABC]$/.test(target) || target.endsWith("B") ? "°" : unit, slips, why);
  if (law === "sines" && (j === 4 || j === 7 || j === 9)) {
    // A is acute and b sin A < a < b, so the two choices of B are both possible.
    if (b <= a || b*sin(A) >= a - 0.1) return;
    const acute = Math.asin(b/k)/D2, obtuse = 180 - acute;
    const given = `${two} and A = ${A}°`;
    const why = `Use sin B = b sin A / a. The inverse gives ${tenths(acute)}°. Its supplement is ${tenths(obtuse)}°. Both leave room for angle A.`;
    if (j !== 9) return ask(given, j === 4 ? "the acute value of B" : "the obtuse value of B", j === 4 ? acute : obtuse, why,
      [[j === 4 ? obtuse : acute, "That is the other possible angle."], [180-A-acute, "That is C in the triangle with acute B."], [A,"Side b is longer than side a, so B must exceed A."]]);
    return ask(given, "the shorter possible side c", k*sin(180-A-obtuse), why + " The obtuse B leaves the smaller C and gives the shorter c. Use c = a sin C / sin A.",
      [[k*sin(180-A-acute),"That belongs to the other triangle."], [b-a,"The difference of two lengths is only a lower bound."], [k,"That is the common ratio before multiplying by sin C."]]);
  }
  if (law === "sines" || (law === "mixed" && [0,2,4,6,8].includes(j))) {
    if (A === B || A === C || B === C) return;
    const missing = j >= 3, perimeter = j >= 6, c = j === 1 || j === 2 || j === 5;
    const given = j === 2 ? `${sides}, B = ${B}° and C = ${C}°` : `${sides}, A = ${A}° and ${missing ? "C = "+C : "B = "+B}°`;
    const goal = perimeter ? "the perimeter" : c ? "c" : "b";
    const target = c ? C : B, v = c ? z : y;
    const third = `Subtract the two angles from 180° to get ${j === 2 ? "A = "+A : missing ? "B = "+B : "C = "+C}°. `;
    if (j === 8) return ask(`the perimeter is ${3*a}${unit}, A = ${A}° and B = ${B}°`, "c", 3*a*z/(a+y+z),
      third + "The sides are proportional to the sines of their angles. Multiply the perimeter by sin C divided by the sum of all three sines.",
      [[a,"That splits the perimeter equally."],[3*a*sin(C),"Divide by the sum of the three sines."],[3*a*y/(a+y+z),"That is the share for b."]]);
    return ask(given, goal, perimeter ? a+y+z : v,
      (j !== 5 && (missing || c) ? third : "") + (perimeter ? "Use b = a sin B / sin A and c = a sin C / sin A. Add all three lengths before rounding." : `Use ${goal} = ${a} sin ${target}° / sin ${A}°.`),
      perimeter ? [[a+y,"Include side c in the sum."],[y+z,"Include side a in the sum."],[3*a,"The sides need not be equal."]] :
      [[a*sin(A)/sin(target),"That inverts the sine ratio."],[c ? y : z,"Pair the unknown side with its opposite angle."],[a*sin(target),"Divide by the sine of the known side’s angle."]]);
  }
  const v = j === 0 ? 60 : j === 1 ? int(r, 91, 135) : int(r, 27, 142);
  const w = side(a,b,v), given = `${two} and C = ${v}°`;
  const why = "Use c² = a² + b² − 2ab cos C. Take the positive square root.";
  if (j === 3 || j === 4 || j === 7) {
    const c = int(r, abs(a-b)+2, a+b-2), target = j === 3 ? "C" : j === 4 ? "A" : "the largest angle";
    const opposite = j === 3 ? c : j === 4 ? a : Math.max(a,b,c);
    const [p,q] = [a,b,c]; const sides = [p,q,c]; sides.splice(sides.indexOf(opposite),1);
    const [m,n] = sides, x = Math.acos((m*m+n*n-opposite*opposite)/(2*m*n))/D2;
    return ask(`${two} and c = ${c}${unit}`, target, x,
      `${j === 7 ? "The longest side faces the largest angle. " : ""}Subtract the square of ${opposite} from the sum of the squares of ${m} and ${n}. Divide by twice their product and take arccos.`,
      [[180-x,"Reversing the subtraction gives the supplementary angle."],[90,"A right angle requires the Pythagorean equality."],[x*D2,"Use degrees for the inverse cosine."]]);
  }
  if (j === 9) {
    const total = int(r, 42, 85), diff = int(r, 2, 18), p = (total+diff)/2, q = total-p;
    const extra = law === "mixed" ? total : 0;
    return ask(`a + b = ${total}${unit}, a − b = ${diff}${unit} and C = ${v}°`, law === "mixed" ? "the perimeter" : "c", side(p,q,v) + extra,
      `Add the two length equations and halve the result to get a = ${p}. Then b = ${q}. ${why}${law === "mixed" ? " Add a + b to c." : ""}`,
      [[side(total,diff,v)+extra,"The given lengths are a sum and a difference."],[side(total/2,total/2,v)+extra,"The two lengths differ."],[Math.hypot(p,q)+extra,"That assumes a right angle between the two sides."]]);
  }
  if (j === 5 || j === 6 || j === 8) {
    const findAngle = j === 8, x = angle(a*sin(v), b-a*cos(v));
    return ask(given, findAngle ? "A" : "the perimeter", findAngle ? x : a+b+w,
      why + (findAngle ? " Then use arccos((b² + c² − a²)/(2bc)), keeping the full value of c." : " Add c to both known lengths."),
      findAngle ? [[180-v-x,"That is B, opposite side b."],[180-x,"The inverse cosine fixes the angle without a second branch."], [v,"That is the given angle."]] :
      [[w,"That is just side c."],[a+b,"The third side is missing."],[a+b+Math.hypot(a,b),"The included angle need not be a right angle."]]);
  }
  return ask(given,"c",w,why,[[Math.hypot(a,b),"That omits the cosine term."],[side(a,b,180-v),"Check the sign before the cosine term."],[a+b,"That is the upper bound for the third side."],[Math.sqrt(a*a+b*b-a*b*cos(v)),"The product needs a factor of two."]]);
};
