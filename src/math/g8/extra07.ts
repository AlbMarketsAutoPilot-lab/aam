// Grade 8 Topic 7: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g8/extra07.ts works every answer out again.
import type { CountPic } from "../../render/art-count";
import { int, pick, type Rnd, shuffled } from "../gk";
import { type Maker, su, xn } from "./build";
import { cm, D, half, M, re, rt, u, X } from "./shared";
import { pt } from "./t05";
import { SHR, TR } from "./t07";

type XY = [number, number];
type T3 = [number, number, number];
const INT = { int: true } as const, q2 = (n: number) => cm(n * n);
const add = (a: number, b: number, c: number) => `${a}² + ${b}² = ${q2(a)} + ${q2(b)} = ${q2(c)}, and ${rt(q2(c))} = ${c}`, subt = (c: number, a: number, b: number) => `${c}² ${M} ${a}² = ${q2(c)} ${M} ${q2(a)} = ${q2(b)}, and ${rt(q2(b))} = ${b}`;
const any = (r: Rnd, [a, b, c]: T3): T3 => (half(r) ? [a, b, c] : [b, a, c]), tl = (r: Rnd, lo: number, hi: number) => any(r, pick(r, TR.filter((t) => t[2] >= lo && t[2] <= hi))), R2 = (v: number) => Math.sqrt(v);

/** 7.1.1: the area and one leg. */
const hy: Maker = (r) => {
  const [a, b, c] = tl(r, 10, 75), A = (a * b) / 2, x = A / a;
  return xn(r, `A right triangle has an area of ${cm(A)} square units. One leg is ${a} units long. How many units long is the hypotenuse?`, c, [
    [b, "That is the other leg. Go on to the hypotenuse."], [a + b, "The legs are only added. Square them first."], [R2(a * a + x * x), `The area is leg ${X} leg ${D} 2. So double the area before you divide.`], [c * c, "That is the square of the hypotenuse. Take the square root."], [x, `That is the area divided by ${a}. The triangle is only half of a rectangle.`],
  ], `The two legs multiplied make 2 ${X} ${cm(A)} = ${cm(2 * A)}. So the other leg is ${cm(2 * A)} ${D} ${a} = ${b}. ${add(a, b, c)}.`, INT);
};
/** 7.1.2: the area of a triangle with two equal sides. */
const le: Maker = (r) => {
  const [h, x, c] = re(() => { const t = tl(r, 10, 65); return t[0] / t[1] > 0.3 && t[1] / t[0] > 0.3 ? t : undefined; }), B = 2 * x, v = h * x;
  return xn(r, `A triangle has two sides of ${c} units each, and its third side is ${B} units long. How many square units is its area?`, v, [
    [B * h, `That is base ${X} height. A triangle has half of it.`], [v / 2, "That is only one half of the triangle."], [(B * c) / 2, `The height is not ${c}. Find it with the theorem.`], [2 * c + B, "That is the perimeter."], [h, "That is the height. Go on to the area."], [(c - x) * x, "The lengths are only subtracted to find the height. Subtract their squares."],
  ], `The height cuts the third side into two parts of ${x}. ${subt(c, x, h)}. The area is ${B} ${X} ${h} ${D} 2 = ${cm(v)}.`, INT);
};
/** 7.1.3: a height, a side and the area give the third side. */
const ei: Maker = (r) => {
  const { h, x, y, c1, c2, A } = re(() => { const s = pick(r, SHR), A = ((s.x + s.y) * s.h) / 2; return Number.isInteger(A) && A < 9999 ? { ...s, A } : undefined; }), B = x + y, P: XY[] = [[0, h], [-x, 0], [y, 0], [0, 0]];
  return xn(r, `AD is a height of triangle ABC. The area of the whole triangle is ${cm(A)} square units. How many units long is AC?`, c2, [
    [B, "That is BC. Go on to DC and AC."], [y, "That is only DC. Use it as a leg of triangle ADC."], [c1, "That is AB. The two sides are not equal."], [R2(h * h + B * B), "Only the part DC belongs to triangle ADC, not the whole side BC."], [x, "That is only BD. Find DC, and then AC."], [y + h, "AD and DC are only added. Square them first."],
  ], `BC is 2 ${X} ${cm(A)} ${D} ${h} = ${B}. Triangle ABD: ${subt(c1, h, x)}. So DC is ${B} ${M} ${x} = ${y}. Triangle ADC: ${add(h, y, c2)}.`, { ...INT, pic: { kind: "angs", p: P, n: ["A", "B", "C", "D"], seg: [[0, 1, String(c1)], [0, 2, "?"], [1, 2], [0, 3, String(h)]], rt: [[3, 0, 2]] } as CountPic });
};
/** 7.2.1: the area from three sides. */
const co: Maker = (r) => {
  const U = pick(r, [su("{centimeters|inches}"), su("{meters|feet}")]), [a, b, c] = pick(r, TR.filter((t) => t[2] >= 10 && t[2] <= u(75, 60) && t[2] % 2 === u(0, 1))), v = (a * b) / 2, s = shuffled(r, [a, b, c]);
  return xn(r, `The sides of a triangle are ${s[0]}, ${s[1]} and ${s[2]} ${U} long. How many square ${U} is its area?`, v, [
    [a * b, "That is the area of a rectangle. A triangle has half of it."], [(b * c) / 2, `${c} is the longest side, opposite the right angle. The height on ${b} is ${a}.`], [(a * c) / 2, `${c} is the longest side, opposite the right angle. The height on ${a} is ${b}.`], [a + b + c, "That is the perimeter."], [(a * b * c) / 2, "Three lengths are multiplied. An area needs only base and height."],
  ], `${a}² + ${b}² = ${q2(a)} + ${q2(b)} = ${q2(c)}, and ${c}² = ${q2(c)}. So it is a right triangle with the legs ${a} and ${b}. The area is ${a} ${X} ${b} ${D} 2 = ${cm(v)}.`, INT);
};
/** two whole triangles: the bottom diagonal of the first is a leg of the second */
const BX = () => TR.flatMap(([a, b, m]) => TR.flatMap(([p, q, c]) => (p === m ? [[a, b, m, q, c]] : q === m ? [[a, b, m, p, c]] : []))).filter(([a, , , h]) => a >= 6 && h >= 6);
/** 7.3.1: the height of a box. */
const wo: Maker = (r) => {
  const U = su("{centimeters|inches}"), [a, b, m, h, c] = pick(r, BX().filter((t, i) => i % 2 === u(0, 1) && t[4] <= u(100, 90))), [e, f] = half(r) ? [a, b] : [b, a];
  return xn(r, `The bottom of a box is ${e} by ${f} ${U}. A stick of ${c} ${U} just fits in, from a bottom corner to the opposite top corner. How many ${U} high is the box?`, h, [
    [m, "That is the diagonal of the bottom. Use it as a leg of the next triangle."], [R2(c * c - b * b), `The stick does not stand over the side of ${b} ${U}. Use the diagonal of the bottom.`], [c - m, "The lengths are only subtracted. Subtract their squares."], [R2(c * c - a * a), `The stick does not stand over the side of ${a} ${U}. Use the diagonal of the bottom.`], [a + b + c, "The lengths are only added. Use the theorem twice."], [c - a, "The lengths are only subtracted. Use the theorem twice."],
  ], `Diagonal of the bottom: ${add(a, b, m)}. The stick is the hypotenuse over this diagonal: ${subt(c, m, h)}.`, INT);
};
/** 7.4.1: a way with a turn on a map. */
const di: Maker = (r) => {
  const U = su("{kilometers|miles}"), { A, B, C, s, t, k } = re(() => { const s = tl(r, 5, 26), t = tl(r, 5, 26), k = pick(r, u([2, 3, 5], [4, 6, 10])), g = () => (half(r) ? 1 : -1), A: XY = [int(r, -12, 12), int(r, -12, 12)], B: XY = [A[0] + g() * s[0], A[1] + g() * s[1]], C: XY = [B[0] + g() * t[0], B[1] + g() * t[1]]; return s[2] !== t[2] && [...B, ...C].every((v) => Math.abs(v) <= 20) ? { A, B, C, s, t, k } : undefined; }), v = (s[2] + t[2]) * k, e = Math.hypot(C[0] - A[0], C[1] - A[1]);
  return xn(r, `On a map grid, one unit is ${k} ${U}. A ship sails straight from A${pt(A)} to B${pt(B)}, and then straight to C${pt(C)}. How many ${U} does it sail in all?`, v, [
    [s[2] + t[2], `That is the number of units. One unit is ${k} ${U}.`], [(s[0] + s[1] + t[0] + t[1]) * k, "That is the way along the grid lines. The ship sails straight."], [s[2] * k, "That is only the way from A to B."], [t[2] * k, "That is only the way from B to C."], [e * k, "That is the straight way from A to C. The ship goes through B."],
  ], `From A to B: ${add(s[0], s[1], s[2])}. From B to C: ${add(t[0], t[1], t[2])}. ${s[2]} + ${t[2]} = ${s[2] + t[2]} units, and ${s[2] + t[2]} ${X} ${k} = ${v}.`, INT);
};
/** 7.4.2: a rhombus, from its perimeter to a diagonal. */
const pe: Maker = (r) => {
  const U = pick(r, [su("{centimeters|inches}"), su("{meters|feet}")]), [a, b, c] = re(() => { const t = tl(r, 10, u(75, 60)); return t[2] % 2 === u(0, 1) ? t : undefined; }), v = 2 * b, P = 4 * c;
  return xn(r, `A rhombus has a perimeter of ${P} ${U}. One of its diagonals is ${2 * a} ${U} long. How many ${U} long is the other diagonal?`, v, [
    [b, "That is only half of the other diagonal."], [c, "That is one side of the rhombus."], [2 * (c - a), "The lengths are only subtracted. Subtract their squares."], [P - 2 * a, "The diagonals are not sides. They do not belong to the perimeter."], [P / 2 - 2 * a, "The diagonals are not sides. They do not belong to the perimeter."], [R2(4 * a * a + c * c), `Use half of the diagonal, ${a}, and subtract the squares.`],
  ], `One side is ${P} ${D} 4 = ${c}. The diagonals cut each other in half at right angles, and half of ${2 * a} is ${a}. ${subt(c, a, b)}. The other diagonal is 2 ${X} ${b} = ${v}.`, INT);
};

export const EXTRA7 = { hy, le, ei, co, wo, di, pe };
