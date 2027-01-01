// Grade 7 Topic 8: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g7/extra08.ts works every answer out again.
import type { CountPic } from "../../render/art-count";
import { lg, one1, sm } from "../g6/t07";
import { int, pick, type Rnd } from "../gk";
import { clean, dec as N, type Maker, usd, wit, xn } from "./build";
import { D, M, re, u, X } from "./shared";

const PI = 3.14, P3 = "Use 3.14 for π.";
const isI = (v: number) => Number.isInteger(clean(v)), p2 = (v: number) => v > 0 && isI(v * 100), I1 = { int: true } as const, V = { ok: p2 } as const;
const deg = wit(N, "°"), DEG = { f: deg, int: true, ok: (v: number) => v > 0 && v < 180 } as const;
const half = (rnd: Rnd) => rnd() < 0.5;
const cu = (a: string) => `cubic ${a}`, sq = (a: string) => `square ${a}`;

/** 8.1.1: what a floor costs, from the plan. */
const sd: Maker = (rnd) => {
  const [, a] = sm(), [, b] = lg(), { k, p, q, c } = re(() => { const k = pick(rnd, u([0.5, 1, 1.5, 2], [2, 3, 4, 5])), p = int(rnd, 4, 12), q = int(rnd, 3, 9), c = int(rnd, u(12, 2), u(60, 9)), m = [p * k, q * k]; return p > q && k !== 1 && m[1] >= u(2, 8) && m[0] <= u(20, 50) ? { k, p, q, c } : undefined; }), A = p * k * q * k, r = A * c;
  return xn(rnd, `In a plan with the scale 1 ${one1(a)} = ${N(k)} ${b}, a room is ${p} by ${q} ${a}. A new floor costs ${usd(c)} per ${sq(one1(b))}. How much does it cost for this room?`, r, [
    [p * q * k * c, "Both sides grow, so the scale counts for both of them."], [p * q * c, `That is the price for the area of the drawing, in ${sq(b)}.`], [2 * (p + q) * k * c, "That uses the perimeter of the room. The price goes with the area."], [(p + q) * k * c, "Multiply the two sides of the room, do not add them."], [(p * q * c) / (k * k), "From the drawing to the real room, multiply by the scale."], [2 * r, "That is twice the area."], [r / 2, "That is only half of the area."],
  ], `The real sides: ${p} ${X} ${N(k)} = ${N(p * k)} and ${q} ${X} ${N(k)} = ${N(q * k)} ${b}. The area: ${N(p * k)} ${X} ${N(q * k)} = ${N(A)} ${sq(b)}. ${N(A)} ${X} ${usd(c)} = ${usd(r)}.`, { f: usd, ok: p2 });
};
/** 8.1.2: from the perimeter of the copy to its area. */
const sf: Maker = (rnd) => {
  const [, a] = sm(), { w, h, k, t } = re(() => { const [t, lo, hi] = pick(rnd, [["picture", 5, 30], ["photo", 5, 20], ["drawing", 8, 40]] as const), w = int(rnd, lo, hi), h = int(rnd, lo - 1, hi - 1), k = pick(rnd, [0.5, 1.5, 2, 2.5, 3, 4, 5]); return w > h && w < 2 * h && isI(2 * (w + h) * k) && isI(w * k * h * k) && w * k <= u(150, 60) && h * k >= 3 ? { w, h, k, t } : undefined; }), p = 2 * (w + h), r = w * h * k * k;
  return xn(rnd, `A ${t} is ${w} ${a} wide and ${h} ${a} high. A copy of it has a perimeter of ${N(p * k)} ${a}. What is the area of the copy, in ${sq(a)}?`, r, [
    [w * h * k, "Width and height both change, so the factor counts twice."], [w * h, `That is the area of the first ${t}.`], [w * h * 4 * k * k, `The perimeter has four sides: 2 ${X} (${w} + ${h}) = ${p}.`], [(w + p * k - p) * (h + p * k - p), "All lengths are multiplied by the same factor. Nothing is added."], [(p * k * p * k) / 16, "The copy is not a square."], [w * k + h * k, "That is only half of the perimeter."], [(w * h) / (k * k), "The factor is used the wrong way around."], [2 * r, "That is twice the area."],
  ], `The perimeter of the ${t} is 2 ${X} (${w} + ${h}) = ${p}, so the scale factor is ${N(p * k)} ${D} ${p} = ${N(k)}. The copy is ${N(w * k)} by ${N(h * k)} ${a}, and ${N(w * k)} ${X} ${N(h * k)} = ${N(r)}.`, { int: true });
};
/** 8.2.1: a condition for two angles next to each other. */
const dq: Maker = (rnd) => {
  const t = pick(rnd, ["parallelogram", "rhombus"]), big = half(rnd);
  if (half(rnd)) {
    const d = 2 * int(rnd, 6, 55), s = (180 - d) / 2, g = s + d, r = big ? g : s;
    return xn(rnd, `In a ${t}, one angle is ${d}° ${big ? "greater" : "less"} than the angle next to it. How large is the ${big ? "greater" : "smaller"} angle?`, r, [
      [big ? s : g, `That is the ${big ? "smaller" : "greater"} angle.`], [180 - d, `That is without the ${d}°. Now there are two equal parts.`], [90 - d, "Two angles next to each other make 180°, not 90°."], [90 + d, `The two angles are ${d}° apart. Share the ${d}° between both.`], [d, "That is only the difference of the two angles."], [s + 10, "Check the tens."], [g - 10, "Check the tens."], [r - 2, "Check: the two angles must make 180°."],
    ], `The two angles make 180°. (180 ${M} ${d}) ${D} 2 = ${s}, so the smaller one is ${s}°, and the greater one is ${s} + ${d} = ${g}°.`, DEG);
  }
  const k = pick(rnd, [2, 3, 4, 5, 8, 9, 11, 14]), s = 180 / (k + 1), g = k * s, r = big ? g : s;
  return xn(rnd, `In a ${t}, one angle is ${k === 2 ? "twice" : `${k} times`} as large as the angle next to it. How large is the ${big ? "greater" : "smaller"} angle?`, r, [
    [big ? s : g, `That is the ${big ? "smaller" : "greater"} angle.`], [180 / k, `There are ${k} + 1 = ${k + 1} equal parts, not ${k}.`], [(360 / (k + 1)) * (big ? k : 1), "Two angles next to each other make 180°, not 360°."], [(90 / (k + 1)) * (big ? k : 1), "Two angles next to each other make 180°, not 90°."], [180 - 180 / k, `There are ${k} + 1 = ${k + 1} equal parts, not ${k}.`], [r + 10, "Check: the two angles must make 180°."], [r - 2, "Check: the two angles must make 180°."],
  ], `The two angles make 180°, and that is ${k} + 1 = ${k + 1} equal parts. One part is 180 ${D} ${k + 1} = ${s}, so the angles are ${s}° and ${k} ${X} ${s} = ${g}°.`, DEG);
};
/** 8.3.1: the greatest and the least perimeter. */
const ti: Maker = (rnd) => {
  const { a, b } = re(() => { const a = int(rnd, 5, 40), b = int(rnd, 4, 35); return a !== b ? { a, b } : undefined; }), hi = a + b - 1, lo = Math.abs(a - b) + 1, r = hi - lo, m = Math.max(a, b), n = Math.min(a, b);
  return xn(rnd, `Two sides of a triangle are ${a} and ${b} units long. The third side is a whole number of units. How much greater is the greatest possible perimeter than the least possible one?`, r, [
    [r + 2, `With ${a + b} or ${m - n} units, the sides lie flat.`], [r + 1, `The third side is from ${lo} to ${hi}. Subtract, do not count.`], [hi, "That is the greatest third side."], [lo, "That is the least third side."], [a + b + hi, "That is the greatest perimeter."], [a + b + lo, "That is the least perimeter."], [m - n, "That is the difference of the two sides."], [hi - 1, `The third side must be longer than ${m} ${M} ${n} = ${m - n}.`], [r - 2, `The third side can be ${lo}, and it can be ${hi}.`],
  ], `The third side is less than ${a} + ${b} = ${a + b} and greater than ${m} ${M} ${n} = ${m - n}. So it is ${hi} at most and ${lo} at least. The other two sides stay the same: ${hi} ${M} ${lo} = ${r}.`, I1);
};
/** 8.4.1: a chain of angles. */
const ia: Maker = (rnd) => {
  const o = pick(rnd, [0, 1, 2]), a = int(rnd, 3, 87), s = 180 - a, k = 90 - a, W = "are vertical", S = "are supplementary", C = "are complementary";
  const [q, g, r, why] = ([[[W, S, C], s, k, `B = ${s}°, C = 180 ${M} ${s} = ${a}°, and D = 90 ${M} ${a} = ${k}°.`], [[C, W, S], a, 180 - k, `B = 90 ${M} ${a} = ${k}°, C = ${k}°, and D = 180 ${M} ${k} = ${180 - k}°.`], [[C, S, W], a, 180 - k, `B = 90 ${M} ${a} = ${k}°, C = 180 ${M} ${k} = ${180 - k}°, and D = ${180 - k}°.`]] as [string[], number, number, string][])[o];
  return xn(rnd, `Angles A and B ${q[0]}, angles B and C ${q[1]}, and angles C and D ${q[2]}. Angle A measures ${g}°. How large is angle D?`, r, [
    [g, "Angle D would equal angle A only if all the pairs were vertical."], [180 - g, "One step is missing: look at each pair once more."], [90 - g, "One step is missing: look at each pair once more."], [180 - r, `Angle D ${o === 0 ? "and angle C make 90°, not 180°" : "is not the supplement of this one. Go step by step"}.`], [o === 0 ? a : k, o === 0 ? "That is angle C." : "That is angle B."], [r + 10, "Check the tens in your subtraction."], [r - 10, "Check the tens in your subtraction."],
  ], `Vertical angles are equal, complementary ones make 90°, and supplementary ones 180°. So ${why}`, DEG);
};
/** 8.4.2: a ratio with three parts. */
const ma: Maker = (rnd) => {
  const { q, n, T, k } = re(() => { const T = pick(rnd, [180, 180, 90]), q = [int(rnd, 1, 5), int(rnd, 2, 8), int(rnd, 3, 11)], n = q[0] + q[1] + q[2], k = T / n; return q[0] < q[1] && q[1] < q[2] && Number.isInteger(k) && k > 1 ? { q, n, T, k } : undefined; }), r = (q[2] - q[0]) * k, w = T === 180 ? "a straight line" : "a right angle";
  return xn(rnd, `Three angles make ${w}. Their measures are in the ratio ${q[0]} to ${q[1]} to ${q[2]}. How much larger is the largest angle than the smallest one?`, r, [
    [q[2] * k, "That is the largest angle."], [q[0] * k, "That is the smallest angle."], [q[1] * k, "That is the angle in the middle."], [(q[2] - q[1]) * k, "Compare the largest with the smallest, not with the middle one."], [((270 - T) / n) * (q[2] - q[0]), `Together they make ${w}, and that is ${T}°.`], [(360 / n) * (q[2] - q[0]), `Together they make ${T}°, not 360°.`], [k, "That is only one part."], [q[2] - q[0], "Those are the parts. How large is one part?"], [r + k, "That is one part too many."], [r - k, "That is one part too few."],
  ], `${q.join(" + ")} = ${n} parts, and one part is ${T} ${D} ${n} = ${k}°. The largest angle has ${q[2]} ${M} ${q[0]} = ${q[2] - q[0]} parts more than the smallest: ${q[2] - q[0]} ${X} ${k} = ${r}°.`, DEG);
};
/** 8.4.3: the angle next to two vertical ones. */
const ea: Maker = (rnd) => {
  const { a, b, c, d, x, v } = re(() => { const a = int(rnd, 2, 9), c = int(rnd, 1, 8), x = int(rnd, 4, 25), v = int(rnd, 32, 148), b = v - a * x, d = v - c * x; return a > c && b && d && Math.abs(b) <= 60 && Math.abs(d) <= 90 && Math.abs(v - 90) > 4 ? { a, b, c, d, x, v } : undefined; }), r = 180 - v, E = (k: number, m: number) => `${k === 1 ? "" : k}x ${m < 0 ? M : "+"} ${Math.abs(m)}`, s = (b + d) / (a + c);
  const t = int(rnd, -10, 10), dirs = [t, t + v, t + 180, t + 180 + v];
  return xn(rnd, "Two straight lines cross. How large is the angle with the question mark?", r, [
    [v, "That is the angle with x. The one you look for is next to it."], [x, "That is x. Put it into an expression to get the angle."], [90 - v > 0 ? 90 - v : v - 90, "There is no right angle here. On a straight line, it is 180°."], [180 - x, `That is 180 ${M} x. First find the angle with x.`], [180 - (180 - b - d) / (a + c), "Vertical angles are equal. They do not make 180° together."], [s > 0 ? 180 - s : r + 10, "Look at the signs when you solve for x."], [r + 10, "Check the tens in your subtraction."], [r - 10, "Check the tens in your subtraction."],
  ], `Vertical angles are equal: ${E(a, b)} = ${E(c, d)}. So ${a - c === 1 ? "" : a - c}x = ${d - b}, and x = ${x}. The angle is ${a} ${X} ${x} ${b < 0 ? M : "+"} ${Math.abs(b)} = ${v}°, and the one next to it is 180 ${M} ${v} = ${r}°.`, { ...DEG, pic: { kind: "rays", dirs, labs: [[0, 1, `(${E(a, b)})°`], [2, 3, `(${E(c, d)})°`], [1, 2, "?"]] } as unknown as CountPic });
};
/** 8.5.1: circles in a rectangle. */
const pa: Maker = (rnd) => {
  const n = int(rnd, 2, 9), d = int(rnd, 3, 24), P = 2 * (n + 1) * d, r = d / 2, w = pick(rnd, ["circles", "coins", "buttons"]);
  return xn(rnd, `${n} equal round ${w} lie in a row and fit exactly into a rectangle with a perimeter of ${P} units. What is the radius of each one, in units?`.replace("round circles", "circles"), r, [
    [d, "That is the diameter."], [P / n / 2, "The rectangle has four sides. All of them belong to its perimeter."], [P / (2 * n) / 2, "The two short sides belong to the perimeter, too."], [P / (n + 1) / 2, `The perimeter is ${2 * (n + 1)} diameters long, not ${n + 1}.`], [P / (2 * n + 1) / 2, "There are two short sides, not one."], [P / 4, "The rectangle is not a square."], [P / (4 * n), "The short sides belong to the perimeter, too."], [2 * d, "That is twice the diameter."], [r / 2, "Take half of the diameter only once."], [r - 1, `Check: the rectangle is ${n} diameters long and 1 diameter wide.`], [r + 1, `Check: the rectangle is ${n} diameters long and 1 diameter wide.`], [r + 0.5, `Check: the rectangle is ${n} diameters long and 1 diameter wide.`], [r - 0.5, `Check: the rectangle is ${n} diameters long and 1 diameter wide.`],
  ], `The rectangle is ${n} diameters long and 1 diameter wide. Its perimeter is 2 ${X} (${n} + 1) = ${2 * (n + 1)} diameters. ${P} ${D} ${2 * (n + 1)} = ${d} is the diameter, and ${d} ${D} 2 = ${N(r)}.`, { u: 0.5, ok: (v) => v > 0 && isI(v * 10) });
};
/** 8.5.2: how far a wheel rolls in some minutes. */
const ci: Maker = (rnd) => {
  const [, w] = lg(), { d, t, m } = re(() => { const d = pick(rnd, u([0.3, 0.4, 0.5, 0.6, 0.7], [1, 1.5, 2, 2.5])), t = int(rnd, 2, 4), m = int(rnd, 2, 9); return d * t <= u(2, 6) ? { d, t, m } : undefined; }), C = clean(PI * d), r = C * t * 60 * m, k = pick(rnd, d > u(0.5, 1.5) ? ["A bicycle wheel"] : ["The wheel of a scooter", "The wheel of a cart"]);
  return xn(rnd, `${k} has a diameter of ${N(d)} ${w}. It turns ${t} times every second. How many ${w} does it roll in ${m} minutes? ${P3}`, r, [
    [C * t * m, "1 minute has 60 seconds."], [C * t * 60, "That is the way in 1 minute."], [C * 60 * m, `It turns ${t} times every second, not once.`], [r * 2, "The diameter is given, so do not double it."], [r / 2, "The diameter is given, so do not halve it."], [d * t * 60 * m, "In one turn, the wheel rolls its circumference, not its diameter."], [C * t * 100 * m, "1 minute has 60 seconds, not 100."],
  ], `One turn: 3.14 ${X} ${N(d)} = ${N(C)}. One second: ${t} ${X} ${N(C)} = ${N(t * C)}. ${m} minutes are ${m * 60} seconds: ${m * 60} ${X} ${N(t * C)} = ${N(r)} ${w}.`, { ok: (v) => v > 0 && isI(v * 100) });
};
/** 8.6.1: four circles are cut out of a square. */
const ar: Maker = (rnd) => {
  const [, a] = sm(), R = u(0, 1) ? int(rnd, 4, 15) / 2 : int(rnd, 2, 14), s = 4 * R, A = PI * R * R, Q = s * s, r = Q - 4 * A, [m, t] = pick(rnd, [["paper", "sheet of paper"], ["cloth", "piece of cloth"], ["cardboard", "sheet of cardboard"]]);
  return xn(rnd, `From a square ${t} with sides of ${s} ${a}, four equal circles are cut out, as large as possible. How many ${sq(a)} of ${m} are left? ${P3}`, r, [
    [4 * A, "That is the area of the four circles."], [Q - A, "That takes away only one circle."], [Q - 4 * PI * 4 * R * R > 0 ? Q - 4 * PI * 4 * R * R : 16 * A - Q, `Two circles lie next to each other, so the diameter is ${s} ${D} 2 = ${2 * R}, and the radius ${R}.`], [Q, `That is the whole ${t}.`], [Q - 2 * A, "That takes away only two circles."], [Math.abs(Q - 4 * 2 * PI * R), "That uses the circumference. Take the area."], [Q - 4 * R * R, "The factor π is missing."], [A, "That is the area of one circle."], [r / 4, "That is left around one circle only."], [r / 2, "That is left around two of the circles only."],
  ], `Two circles lie next to each other, so each diameter is ${s} ${D} 2 = ${2 * R}, and the radius is ${R}. Four circles: 4 ${X} 3.14 ${X} ${R} ${X} ${R} = ${N(4 * A)}. ${s} ${X} ${s} = ${N(Q)}, and ${N(Q)} ${M} ${N(4 * A)} = ${N(r)}.`, V);
};
/** 8.6.2: a fence along the outer edge of a path. */
const cw: Maker = (rnd) => {
  const [, w] = lg(), [t, m] = pick(rnd, [["pond", "path"], ["pool", "deck"], ["fountain", "flower bed"]]), { d, p, c, k } = re(() => { const d = 2 * int(rnd, 3, 20), p = int(rnd, 1, u(4, 8)), c = int(rnd, u(10, 4), u(40, 25)), k = half(rnd); return 2 * p < d ? { d, p, c, k } : undefined; }), O = d + 2 * p, C = PI * O, r = C * c;
  return xn(rnd, `A round ${t} has a ${k ? "diameter" : "radius"} of ${k ? d : d / 2} ${w}. Around it runs a ${m}, ${p} ${p === 1 ? one1(w) : w} wide. A fence along the outer edge of the ${m} costs ${usd(c)} per ${one1(w)}. How much does the fence cost? ${P3}`, r, [
    [PI * d * c, `That is a fence around the ${t}. The ${m} makes the circle larger.`], [PI * (d + p) * c, `The ${m} is on both sides, so the diameter grows by 2 ${X} ${p}.`], [(r * 1) / 2, "Take the diameter, not the radius."], [2 * r, "Take the diameter, and do not double it again."], [PI * (O / 2) ** 2 * c, "The fence goes around. So take the circumference, not the area."], [O * c, "The factor π is missing."], [C, "That is the length of the fence. Now find the price."],
  ], `The outer diameter is ${k ? "" : `${d / 2} + ${d / 2} = ${d}, and `}${d} + ${p} + ${p} = ${O} ${w}. The fence: 3.14 ${X} ${O} = ${N(C)} ${w}. ${N(C)} ${X} ${usd(c)} = ${usd(r)}.`, { f: usd, ok: p2 });
};
/** 8.6.3: how many bags of grass seed? */
const ac: Maker = (rnd) => {
  const [, w] = lg(), { R, b, n } = re(() => { const R = int(rnd, u(5, 12), u(30, 55)), b = pick(rnd, u([20, 25, 30, 40, 50, 60, 80], [100, 150, 200, 250, 300, 400])), n = Math.ceil((PI * R * R) / b); return n >= 4 && n <= 60 ? { R, b, n } : undefined; }), C = 2 * PI * R, A = PI * R * R, up = (v: number) => Math.ceil(clean(v / b));
  return xn(rnd, `A fence of ${N(C)} ${w} stands around a round lawn. One bag of grass seed is enough for ${b} ${sq(w)}. How many bags are needed for the lawn? ${P3}`, n, [
    [n - 1, `${n - 1} bags are enough for only ${N((n - 1) * b)} ${sq(w)}.`], [n + 1, `${n} bags are enough: for ${N(n * b)} ${sq(w)}.`], [up(4 * A), `${2 * R} is the diameter. Multiply the radius by itself.`], [up(C), "The fence is a length. Find the area of the lawn."], [up(A / 2), "That is only half of the lawn."], [up(R * R), "The factor π is missing."], [up(2 * A), "That is twice the area of the lawn."], [n + 2, `${n} bags are enough: for ${N(n * b)} ${sq(w)}.`], [n - 2, `${n - 2} bags are enough for only ${N((n - 2) * b)} ${sq(w)}.`],
  ], `The diameter is ${N(C)} ${D} 3.14 = ${2 * R}, and the radius ${R}. The area is 3.14 ${X} ${R} ${X} ${R} = ${N(A)} ${sq(w)}. ${n - 1} bags are enough for ${N((n - 1) * b)}, and ${n} for ${N(n * b)}. So ${n} bags.`, I1);
};
/** 8.6.4: the field inside a track, from one lap. */
const sh: Maker = (rnd) => {
  const [, w] = lg(), { R, s } = re(() => { const R = int(rnd, u(5, 15), u(35, 60)), s = 5 * int(rnd, u(4, 10), u(24, 60)); return s !== 2 * R && s > R ? { R, s } : undefined; }), C = 2 * PI * R, L = C + 2 * s, A = PI * R * R, r = s * 2 * R + A;
  return xn(rnd, `A track has two straight parts of ${s} ${w} and a half circle at each end. One lap is ${N(L)} ${w}. What is the area inside the track, in ${sq(w)}? ${P3}`, r, [
    [s * 2 * R, "The two half circles belong to the area, too."], [A, "That is only the two half circles."], [s * 2 * R + 4 * A, `${2 * R} is the diameter. Multiply the radius by itself.`], [s * R + A, "The rectangle is as wide as the diameter, not the radius."], [s * 2 * R + A / 2, "There are two half circles, and they make a whole one."], [s * 2 * R + 2 * A, "The two half circles make only one circle."], [s * s + A, "The rectangle is not a square."], [s * 2 * R + C, "That adds a length to an area."],
  ], `The half circles: ${N(L)} ${M} ${N(2 * s)} = ${N(C)}, so the diameter is ${N(C)} ${D} 3.14 = ${2 * R}, and the radius ${R}. ${s} ${X} ${2 * R} = ${N(s * 2 * R)}, and 3.14 ${X} ${R} ${X} ${R} = ${N(A)}. Together: ${N(r)} ${sq(w)}.`, V);
};
/** 8.7.1: the area of a cross section. */
const cs: Maker = (rnd) => {
  const { a, H, h, s } = re(() => { const H = int(rnd, 10, 60), h = int(rnd, 3, H - 3), a = int(rnd, 6, 50), s = (a * (H - h)) / H; return Number.isInteger(s) && s > 1 && 2 * h !== H && s !== h ? { a, H, h, s } : undefined; }), r = s * s;
  return xn(rnd, `A square pyramid is ${H} units high, and the sides of its base are ${a} units long. It is cut parallel to the base, ${h} units above the base. What is the area of the cross section, in square units?`, r, [
    [((a * h) / H) ** 2, `The cut is ${H} ${M} ${h} = ${H - h} units from the tip. Count from the tip.`], [s, "That is the side of the cut. Now find its area."], [a * a, "That is the area of the base. A pyramid gets smaller toward the tip."], [a * s, "All sides of the cut are shorter, not only two."], [4 * s, "That is the perimeter of the cut."], [(a * a * (H - h)) / H, "Length and width both change. So the factor counts twice."], [(a - h) ** 2, "The sides do not get shorter by the height of the cut."], [(s + 1) ** 2, `Each side of the cut is ${H - h}/${H} of ${a}.`], [(s - 1) ** 2, `Each side of the cut is ${H - h}/${H} of ${a}.`],
  ], `From the tip to the cut: ${H} ${M} ${h} = ${H - h} units. Each side of the cut is ${a} ${X} ${H - h} ${D} ${H} = ${s} units long. The cut is a square: ${s} ${X} ${s} = ${N(r)}.`, I1);
};
/** 8.8.1: a house front without its door. */
const cf: Maker = (rnd) => {
  const [, b] = lg(), { w, H, h, x, y } = re(() => { const w = 2 * int(rnd, u(3, 10), u(8, 24)), h = int(rnd, u(3, 9), u(7, 20)), H = h + int(rnd, u(2, 5), u(5, 14)), [x, y] = pick(rnd, u([[2, 1], [2, 2], [3, 2]], [[7, 3], [8, 3], [7, 6], [8, 6], [9, 5]])); return H - h < w && h !== w ? { w, H, h, x, y } : undefined; }), t = (w * (H - h)) / 2, d = x * y, r = w * h + t - d;
  return xn(rnd, `The front of a house is ${w} ${b} wide and ${H} ${b} high to the top. The walls are ${h} ${b} high, and on them stands a triangle. The door, ${x} by ${y} ${b}, is not painted. How many ${sq(b)} are painted?`, r, [
    [r + d, "The door is not painted. Subtract it."], [r + 2 * d, "Subtract the door, do not add it."], [r + t, "The area of a triangle is half of base times height."], [w * h + (w * H) / 2 - d, `The triangle is only ${H} ${M} ${h} = ${H - h} ${b} high.`], [w * H - d, "The top is a triangle, not a rectangle."], [w * h - d, "The triangle is painted, too."], [r + d - x - y, "For the door, multiply its two sides."], [w * h + t / 2 - d, "Take half only once."],
  ], `The rectangle: ${w} ${X} ${h} = ${N(w * h)}. The triangle is ${H} ${M} ${h} = ${H - h} ${b} high: ${w} ${X} ${H - h} ${D} 2 = ${t}. The door: ${x} ${X} ${y} = ${d}. ${N(w * h)} + ${t} ${M} ${d} = ${N(r)}.`, I1);
};
/** 8.8.2: cubes glued together in a row. */
const sp: Maker = (rnd) => {
  const [, a] = sm(), n = int(rnd, 3, 8), e = pick(rnd, u([2, 3, 4, 5, 6, 7, 8, 9], [2, 3, 4, 5, 6, 7])), F = e * e, r = (4 * n + 2) * F, W = pick(rnd, ["painted", "covered with paper"]);
  return xn(rnd, `${n} equal wooden cubes with edges of ${e} ${a} are glued together in a row. Then the whole row is ${W}. How many ${sq(a)} are ${W}?`, r, [
    [6 * n * F, "Where two cubes are glued, two faces are hidden."], [4 * n * F, "The two faces at the ends count, too."], [(5 * n + 1) * F, "Each place with glue hides two faces, not one."], [6 * F, "That is only one cube."], [n * e ** 3, "That is the volume of the row."], [(4 * n + 2) * e, `Each face has ${e} ${X} ${e} = ${F} ${sq(a)}.`], [(4 * n + 1) * F, "There are two ends, not one."], [(4 * n - 2) * F, "Count the faces once more: 4 for each cube, and the two ends."],
  ], `Each cube shows 4 faces: ${n} ${X} 4 = ${4 * n}. With the two ends, there are ${4 * n + 2} faces. Each one has ${e} ${X} ${e} = ${F} ${sq(a)}: ${4 * n + 2} ${X} ${F} = ${N(r)}.`, I1);
};
/** 8.9.1: from the surface of a cube to the height of a prism. */
const vp: Maker = (rnd) => {
  const [, a] = sm(), { e, B, h } = re(() => { const e = int(rnd, 4, 24), h = int(rnd, 4, 50), B = e ** 3 / h; return Number.isInteger(B) && B >= 10 && B <= 900 && h !== e && h * h < 9 * B ? { e, B, h } : undefined; }), S = 6 * e * e;
  return xn(rnd, `The surface area of a cube is ${N(S)} ${sq(a)}. A prism has the same volume as the cube, and its base has an area of ${B} ${sq(a)}. How many ${a} high is the prism?`, h, [
    [e, "That is the edge of the cube."], [S / B, `${N(S)} is the surface area of the cube, not its volume.`], [(e * e) / B, "Three edges are multiplied for the volume."], [(3 * e ** 3) / B, "A prism has base times height. There is no factor 3."], [(2 * e ** 3) / B, "The area of the base is given. Do not double anything."], [e ** 3 / B / 2, "The area of the base is given. Do not take half."], [h + 1, `Check: ${B} ${X} ${h + 1} = ${N(B * (h + 1))}.`], [h - 1, `Check: ${B} ${X} ${h - 1} = ${N(B * (h - 1))}.`], [h + 2, `Check: ${B} ${X} ${h + 2} = ${N(B * (h + 2))}.`], [h - 2, `Check: ${B} ${X} ${h - 2} = ${N(B * (h - 2))}.`],
  ], `One face of the cube: ${N(S)} ${D} 6 = ${e * e}, so the edge is ${e} ${a}. The volume: ${e} ${X} ${e} ${X} ${e} = ${N(e ** 3)} ${cu(a)}. ${N(e ** 3)} ${D} ${B} = ${h} ${a}.`, I1);
};
/** 8.9.2: stairs of concrete. */
const va: Maker = (rnd) => {
  const [, a] = sm(), n = int(rnd, 3, 5), y = int(rnd, u(15, 6), u(19, 8)), x = int(rnd, u(25, 10), u(32, 12)), w = 10 * int(rnd, u(8, 3), u(15, 6)), k = (n * (n + 1)) / 2, F = x * y, r = k * F * w;
  return xn(rnd, `Stairs of concrete have ${n} equal steps. Each step is ${y} ${a} high and ${x} ${a} deep, and the stairs are ${w} ${a} wide. How many ${cu(a)} of concrete are in them?`, r, [
    [n * F * w, "The stairs are solid. Under the upper steps there is concrete, too."], [n * n * F * w, "That is a whole block. The stairs fill only a part of it."], [(n * n * F * w) / 2, "The steps reach over the slanted line, so it is more than half of the block."], [(k - n) * F * w, "Count the blocks in each step: 1, 2, 3, and so on."], [k * F, "That is only the area from the side."], [(k + 1) * F * w, `1 + 2 + … + ${n} = ${k} blocks.`], [(k - 1) * F * w, `1 + 2 + … + ${n} = ${k} blocks.`], [F * w, "That is only the first step."],
  ], `From the side, there are ${Array.from({ length: n }, (_, i) => i + 1).join(" + ")} = ${k} equal blocks. One has ${y} ${X} ${x} = ${F} ${sq(a)}, and together ${k} ${X} ${F} = ${N(k * F)}. ${N(k * F)} ${X} ${w} = ${N(r)}.`, I1);
};
/** 8.9.3: several equal stones sink in a tank. */
const vb: Maker = (rnd) => {
  const [, a] = sm(), { L, W, d, t, n } = re(() => { const L = 5 * int(rnd, u(8, 3), u(20, 9)), W = int(rnd, u(20, 8), u(45, 20)), d = int(rnd, u(15, 8), u(35, 16)), t = pick(rnd, u([1, 1.5, 2, 2.5, 3, 4], [0.5, 1, 1.5, 2])), n = int(rnd, 3, 12), v = (L * W * t) / n; return L > W && Number.isInteger(v) && v >= u(60, 8) && v <= u(1500, 90) ? { L, W, d, t, n } : undefined; }), all = L * W * t, r = all / n, o = pick(rnd, ["stones", "metal balls", "glass blocks"]);
  return xn(rnd, `A tank is ${L} ${a} long and ${W} ${a} wide. The water in it is ${d} ${a} deep. When ${n} equal ${o} sink to the bottom, it is ${N(d + t)} ${a} deep. What is the volume of one of the ${o}, in ${cu(a)}?`, r, [
    [all, `That is the volume of all ${n} ${o}.`], [(L * W * (d + t)) / n, "Only the layer that rises belongs to them, not all the water."], [(L * W * d) / n, "That is the water from before. Use only how much it rises."], [(L * W) / n, `The water rises by ${N(t)} ${a}, not by 1.`], [L * W * t * n, `Divide by ${n}, do not multiply.`], [all / (n + 1), `There are ${n} ${o}, not ${n + 1}.`], [all / (n - 1), `There are ${n} ${o}, not ${n - 1}.`], [2 * r, "That is the volume of two of them."], [r / 2, "That is half of the volume of one."], [all / (n + 2), `There are ${n} ${o}, not ${n + 2}.`],
  ], `The water rises by ${N(d + t)} ${M} ${d} = ${N(t)} ${a}. All together: ${L} ${X} ${W} ${X} ${N(t)} = ${N(all)} ${cu(a)}. One: ${N(all)} ${D} ${n} = ${N(r)}.`, I1);
};

export const EXTRA8 = { sd, sf, dq, ti, ia, ma, ea, pa, ci, ar, cw, ac, sh, cs, cf, sp, vp, va, vb };
