// Grade 5 Topic 16: the extra hard questions and the levels' own third ones (src/math/g5/extra16.ts), worked out again from the
// text and the drawn corners.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { type Checks, checker, ev, only, pred, V } from "./kit";

type P = [number, number];
const nb = (s: string) => s.replace(/\u00a0/g, " ");
const all = (s: string): P[] => [...nb(s).matchAll(/\((\d+), (\d+)\)/g)].map((m) => [Number(m[1]), Number(m[2])]);
const way = (a: P, b: P): P => [b[0] - a[0], b[1] - a[1]];
const par = (u: P, v: P) => u[0] * v[1] === u[1] * v[0];
const sq = (u: P) => u[0] ** 2 + u[1] ** 2;
/** "right 6, down 2" */
const move = (s: string): P => { const g = (a: string, b: string) => { const m = new RegExp(`(${a}|${b}) (\\d+)|(\\d+) (${a}|${b})`).exec(s); return m ? ((m[1] ?? m[4]) === a ? 1 : -1) * Number(m[2] ?? m[3]) : 0; }; return [g("right", "left"), g("up", "down")]; };
/** what the corners of a card say: pairs of parallel sides, right angles, equal sides */
const facts = (p: P[]) => { const s = p.map((a, i) => way(a, p[(i + 1) % 4])); return { k: [0, 1].filter((i) => par(s[i], s[i + 2])).length, r: s.filter((u, i) => u[0] * s[(i + 1) % 4][0] + u[1] * s[(i + 1) % 4][1] === 0).length === 4, e: s.every((u) => sq(u) === sq(s[0])) }; };
const shapes = (q: Question) => (q.pic as unknown as { items: { pts: P[] }[] }).items.map((x) => facts(x.pts));
type F = ReturnType<typeof facts>;
const lets = (q: Question, f: (x: F) => boolean) => shapes(q).flatMap((x, i) => (f(x) ? ["ABCDEF"[i]] : [])).join("");
const num = (s: string) => V(s);
const degs = (o: string) => [...o.matchAll(/(\d+)°/g)].map((m) => Number(m[1]));
const X: Checks = {
  "16.1.1": (q, t, n) => { const big = /the larger one/.test(t); return pred(q, (o) => { const x = V(o); return n[0] + x + (big ? x - n[1] : x + n[1]) === 180; }); },
  "16.1.2": (q, t) => { const m = /perimeter of (.+?) (?:centimeters?|inch(?:es)?)\. .*? is (.+?) (?:centimeters?|inch(?:es)?) longer/.exec(t)!, N = num(m[1]), d = num(m[2]), eq = /each of the equal/.test(t); return pred(q, (o) => { const x = num(o), c = eq ? x - d : x; return Math.abs(3 * c + 2 * d - N) < 1e-9; }); },
  "16.1.3": (q, t, n) => {
    if (/times as large|larger than|smaller than/.test(t)) { const a = Array.from({ length: 89 }, (_, i) => i + 1).map((x) => [x, /times/.test(t) ? n[0] * x : /larger/.test(t) ? x + n[0] : x - n[0]]).filter(([x, y]) => 2 * x + y === 180); expect(a.length).toBe(1); return only(q, a[0][/the third angle\?/.test(t) ? 1 : 0]); }
    const [, k, s] = /(acute|right|obtuse) (isosceles|scalene)/.exec(t)!; return pred(q, (o) => { const l = degs(o), m = Math.max(...l); return l.reduce((a, b) => a + b, 0) === 180 && (m > 90 ? "obtuse" : m === 90 ? "right" : "acute") === k && (new Set(l).size === 2) === (s === "isosceles"); });
  },
  "16.2.1": (q, t, n) => {
    if (/angle A/.test(t)) { const b = /angle B\?/.test(t); return pred(q, (o) => { const x = V(o), A = b ? 180 - x : x; return /times/.test(t) ? 180 - A === n[0] * A : 180 - A === A + n[0]; }); }
    return only(q, n.length === 1 ? 4 * n[0] : n[0] + n[0] + n[1] + n[1]);
  },
  "16.2.2": (q, t) => {
    if (/parallelograms, with/.test(t)) { const [r, e] = /is a square/.test(t) ? [true, true] : /a rectangle, but/.test(t) ? [true, false] : /a rhombus, but/.test(t) ? [false, true] : [false, false]; return pred(q, (o) => { const s = o.match(/\d+/g)!.map(Number); return (s[4] === 90) === r && (s[0] === s[1]) === e; }); }
    const f = /but not 4 right angles and/.test(t) ? (x: F) => x.k > 0 && !x.r && !x.e : /but not 4 right/.test(t) ? (x: F) => x.k === 2 && !x.r : /but not 4 equal/.test(t) ? (x: F) => x.k === 2 && !x.e : (x: F) => x.r !== x.e; return pred(q, (o) => o.replace(/only|and|[, ]/g, "") === lets(q, f));
  },
  "16.2.3": (q, t, n) => {
    if (/How many of these|To how many/.test(t)) { const f = /parallelogram/.test(t) ? (x: F) => x.k === 2 : /rectangle/.test(t) ? (x: F) => x.r : (x: F) => x.e; return only(q, lets(q, f).length); }
    const k = (s: string) => (/rectangles|rhombuses/.test(s) ? 3 : /trapezoids/.test(s) ? 2 : 5); return only(q, t.slice(0, t.indexOf(". On")).split(/, /).reduce((a, s, i) => a + n[i] * k(s), 0));
  },
  "16.2.4": (q, t) => {
    const p = all(t);
    if (/Which side is/.test(t)) return pred(q, (o) => { const [a, b] = all(o); return par(way(a, b), way(p[0], p[1])); });
    if (/quadrilateral ABCD/.test(t)) { const m = ["AB", "BC", "CD"].map((s) => move(new RegExp(`${s} goes ([^.,]+)`).exec(t)![1])); return pred(q, (o) => { const z = move(o); return [0, 1].every((i) => m[0][i] + m[1][i] + m[2][i] + z[i] === 0); }); }
    const k = /twice/.test(t) ? 2 : Number(/(\d) times/.exec(t)![1]), u = way(p[0], p[1]); return pred(q, (o) => { const v = way(p[2], all(o)[0]); return v[0] === k * u[0] && v[1] === k * u[1]; });
  },
  "16.2.5": (q, t) => { const [a, b, c] = all(t), m = move(/moves ([^.]+)\./.exec(t)![1]); return pred(q, (o) => { const d = all(o)[0], e: P = [d[0] - m[0], d[1] - m[1]]; return String(way(a, e)) === String(way(b, c)); }); },
  "16.3.1": (q, _t, n) => pred(q, (o) => n[1] + V(o) - n[2] === n[0]),
  "16.4.1": (q, t, n) => { if (/rhombus/.test(t)) return only(q, (n[0] / 4) ** 2); const b = n[0] / 2 - n[1]; expect(ev(`${n[1]} + ${b}`) * 2).toBe(n[0]); return only(q, n[1] * b); },
};
export const checkExtra16 = checker(X);
