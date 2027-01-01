// Grade 8 Topic 8: the extra hard question (10 points) of every chapter: at least one step it does not name, only with what the
// chapters up to it have taught. test/g8/extra08.ts works every answer out again. The names of the units are short, as in t08.ts.
import type { Question } from "../course";
import { int, pick, type Rnd, shuffled } from "../gk";
import { clean, type Maker, xt } from "./build";
import { cm, D, half, M, NB, re, rt, u, X } from "./shared";
import { TRI } from "./t08";

type C = [number, string];
const big = (r: Rnd) => (half(r) ? u("m", "ft") : u("cm", "in.")), sm = () => u("cm", "in."), W = Number.isInteger, c2 = (n: number) => cm(n * n);
const one = (t: string) => t.replace(/in\.\.(?=\s|$)/g, "in."), fin = (q: Question): Question => ({ ...q, question: one(q.question).replace(/ π(?=[.?])/g, `${NB}π`), right: one(q.right), wrong: q.wrong.map((w) => ({ ...w, text: one(w.text) })) });
const near = (v: number): C[] => [[v + 10, "That is 10π too much: work it out again."], [v - 10, "That is 10π too little: work it out again."], [v + 20, "That is 20π too much: work it out again."]];
/** an area (p = 2) or a volume (p = 3) as a number times π, exactly or with 3.14; `c`: the mistakes as numbers times π */
const pa = (r: Rnd, q: string, v: number, c: C[], why: string, w: string, p: 2 | 3) => {
  const e = half(r), o = (x: number) => `${e ? `${cm(x)}π` : cm(clean(x * 3.14))}${NB}${w}${p === 2 ? "²" : "³"}`, l = c.filter(([x]) => W(x) && x > 0 && x !== v), all = l.length > 2 ? l : [...l, ...near(v).filter(([x]) => x > 0 && !l.some(([y]) => y === x)).map(([x, t]): C => [x, e ? t : t.replace("10π", cm(31.4)).replace("20π", cm(62.8))])];
  return fin(xt(r, `${q} ${e ? "Give it in terms of π." : "Use 3.14 for π."}`, o(v), all.map(([x, t]): [string, string] => [o(x), t]), `${why}${e ? "" : ` ${cm(v)} ${X} 3.14 = ${cm(clean(v * 3.14))}.`}`));
};
const len = (v: number, w: string) => `${cm(v)}${NB}${w}`;

/** 8.1.1: from the curved side to the whole surface. */
const cy: Maker = (r) => {
  const w = big(r), { R, h } = re(() => { const R = int(r, 3, 16), h = int(r, 4, 36); return h / R > 0.6 && h / R < 4.5 && R !== h && 2 * R !== h ? { R, h } : undefined; }), S = 2 * R * h, B = 2 * R * R, v = S + B;
  return pa(r, `The curved side of a cylinder has an area of ${cm(S)}π ${w}². The cylinder is ${len(h, w)} high. How large is its whole surface area?`, v, [
    [B, "Those are only the two bases. Add the curved side."], [S + R * R, "A cylinder has two bases, not one."], [S + 8 * R * R, `2 ${X} π ${X} r ${X} h is the curved side. So divide by 2 ${X} h to find r.`], [S + 4 * R, "The bases are areas, so square the radius."], [S + 2 * h * h, "The radius belongs to the bases, not the height."],
  ], `2 ${X} ${h} ${X} r = ${cm(S)}, so the radius is ${cm(S)} ${D} ${2 * h} = ${R}. Two bases: 2 ${X} π ${X} ${R}² = ${cm(B)}π. Together: ${cm(v)}π.`, w, 2);
};
/** 8.1.2: from the circumference of the base and the height to the whole surface. */
const co: Maker = (r) => {
  const w = big(r), [R, h, l] = pick(r, TRI), v = R * R + R * l;
  return pa(r, `The base of a cone has a circumference of ${2 * R}π ${w}. The cone is ${len(h, w)} high. How large is its whole surface area?`, v, [
    [R * l, "That is only the curved side. Add the base."], [R * R + R * h, `The height is not the slanted side. Find it with the theorem.`], [R * R + 2 * R * l, `The curved side of a cone is π ${X} r ${X} l, without the factor 2.`], [4 * R * R + R * 2 * l, `The circumference is 2 ${X} π ${X} r. So r is only ${R}.`], [R * R, "That is only the base. Add the curved side."], [(R * R * h) / 3, "That is the volume, not the surface area."],
  ], `The radius is ${2 * R} ${D} 2 = ${R}. The slanted side is √(${R}² + ${h}²) = ${rt(c2(l))} = ${l}. Base: ${c2(R)}π. Curved side: π ${X} ${R} ${X} ${l} = ${cm(R * l)}π. Together: ${cm(v)}π.`, w, 2);
};
/** 8.1.3: a sphere with the surface area of a cylinder. */
const PAIRS = Array.from({ length: 27 }, (_, i) => i + 4).flatMap((R) => Array.from({ length: 27 }, (_, i) => i + 3).flatMap((a): [number, number, number][] => { const h = (2 * R * R) / a - a; return W(h) && h > 1 && h !== a && h / a < 8 && h / a > 0.15 && h <= 60 ? [[R, a, h]] : []; }));
const sp: Maker = (r) => {
  const w = big(r), [R, a, h] = pick(r, PAIRS), S = 2 * a * a + 2 * a * h, L = (v: number) => len(v, w);
  return fin(xt(r, `A cylinder has a radius of ${len(a, w)} and a height of ${len(h, w)}. A sphere has the same surface area. How long is the radius of the sphere?`, L(R), ([
    [2 * R, "That is the diameter of the sphere."], [R * R, "That is the square of the radius. Take the square root."], [(R * R) / 2, "Take the square root, do not take half."], [Math.sqrt(S), "Divide by 4 before you take the square root."], [Math.sqrt((a * h) / 2), "The two bases of the cylinder are missing."], [a, "That is the radius of the cylinder. The sphere has another one."], [R + 1, `Test it: 4 ${X} ${R + 1}² is ${cm(4 * (R + 1) ** 2)}, not ${cm(S)}.`], [R - 1, `Test it: 4 ${X} ${R - 1}² is ${cm(4 * (R - 1) ** 2)}, not ${cm(S)}.`],
  ] as C[]).filter(([x]) => W(x) && x > 0 && x !== R).map(([x, t]): [string, string] => [L(x), t]), `The cylinder has 2 ${X} π ${X} ${a}² + 2 ${X} π ${X} ${a} ${X} ${h} = ${cm(S)}π. For the sphere, 4 ${X} π ${X} r² = ${cm(S)}π, so r² = ${c2(R)} and r = ${R}.`));
};
/** 8.2.1: stones in water. */
const NUM = ["", "", "Two", "Three", "Four", "Five", "Six"];
const cv: Maker = (r) => {
  const w = sm(), { R, a, d, n } = re(() => { const R = int(r, 3, u(12, 8)), n = int(r, 2, 6), d = int(r, 1, 4), a = int(r, R, 3 * R); return (R * R * d) % n === 0 && a > 5 ? { R, a, d, n } : undefined; }), v = (R * R * d) / n, k = n === 2 ? "both stones" : `all ${NUM[n].toLowerCase()} stones`;
  return pa(r, `A glass vase is a cylinder with a radius of ${len(R, w)}. The water in it stands ${len(a, w)} high. ${NUM[n]} equal stones are put in, and then it stands ${len(a + d, w)} high. What is the volume of one stone?`, v, [
    [v * n, `That is the volume of ${k}.`], [(R * R * (a + d)) / n, "That counts the water, too. Use only how much it rises."], [(R * R * a) / n, "That is the water from before. Use only how much it rises."], [(R * d) / n, "Square the radius first."], [4 * v, "That uses the diameter instead of the radius."], [(2 * R * d) / n, "Squaring is not doubling: multiply the radius by itself."], [R * R * (a + d), "That is the water with all stones. Use only how much it rises."],
  ], `The water rises by ${a + d} ${M} ${a} = ${d}. ${k[0].toUpperCase()}${k.slice(1)}: π ${X} ${R}² ${X} ${d} = ${cm(v * n)}π. One stone: ${cm(v * n)}π ${D} ${n} = ${cm(v)}π.`, w, 3);
};
/** 8.3.1: from the curved side of a cone to its volume. */
const kv: Maker = (r) => {
  const w = big(r), [R, h, l] = re(() => { const t = pick(r, TRI); return W((t[0] * t[0] * t[1]) / 3) ? t : undefined; }), v = (R * R * h) / 3;
  return pa(r, `The curved side of a cone has an area of ${cm(R * l)}π ${w}². The radius of its base is ${len(R, w)}. What is the volume of the cone?`, v, [
    [3 * v, "That is the whole cylinder. A cone is one third of it."], [(R * R * l) / 3, "That uses the slanted side. Find the height first."], [(R * h) / 3, "Square the radius first."], [R * R + R * l, "That is the whole surface area, not the volume."], [v * 1.5, "A cone is one third of the cylinder, not half."], [(R * R * (l - R)) / 3, "The height is not the difference of the two lengths. Use their squares."],
  ], `The slanted side is ${cm(R * l)} ${D} ${R} = ${l}. The height is √(${l}² ${M} ${R}²) = ${rt(c2(h))} = ${h}. 1/3 ${X} π ${X} ${R}² ${X} ${h} = ${cm(v)}π.`, w, 3);
};
/** 8.4.1: a hollow ball. */
const sv: Maker = (r) => {
  const w = sm(), { R, t } = re(() => { const t = pick(r, [3, 3, 6]), R = t + int(r, 1, t === 3 ? u(15, 12) : 9); return { R, t }; }), i = R - t, V = (4 * R ** 3) / 3, I = (4 * i ** 3) / 3, v = Math.round(V - I);
  return pa(r, `A hollow concrete ball has an outer diameter of ${len(2 * R, w)}. Its wall is ${len(t, w)} thick. How much concrete is it?`, v, shuffled(r, [
    [V, "That is a ball without a hollow part. Subtract the inside."], [I, "That is only the hollow part inside."], [(4 * t ** 3) / 3, "Cube each radius first, and then subtract."], [4 * (R * R - i * i), "Those are surfaces. For a volume, the radius counts three times."], [R ** 3 - i ** 3, "The factor 4/3 is missing."], [8 * v, "That uses the diameters instead of the radii."], [2 * (R ** 3 - i ** 3), "The factor is 4/3, not 2."],
  ] as C[]), `The outer radius is ${2 * R} ${D} 2 = ${R}, and the inner radius is ${R} ${M} ${t} = ${i}. ${R}³ ${M} ${i}³ = ${cm(R ** 3)} ${M} ${cm(i ** 3)} = ${cm(R ** 3 - i ** 3)}, and 4/3 of it is ${cm(v)}. So it is ${cm(v)}π.`, w, 3);
};

export const EXTRA8 = { cy, co, sp, cv, kv, sv };
