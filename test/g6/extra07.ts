// Grade 6 Topic 7: the extra hard questions (src/math/g6/extra07.ts), worked out again from their text and their picture.
import type { Question } from "../../src/math/course";
import { type Checks, eq, only, pred } from "../g5/kit";
import { onlyS, pairs } from "./num";

type XY = [number, number];
const pic = (q: Question) => q.pic as unknown as { polys: [XY[], number][]; cuts: [XY, XY][]; dims: { a: XY; b: XY; t: string }[] };
/** the area of a figure from its corners */
const shoe = (p: XY[]) => Math.abs(p.reduce((s, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return s + x * b - a * y; }, 0)) / 2;
const find = (f: (n: number) => boolean) => { for (let n = 1; n < 5000; n++) if (f(n)) return n; throw new Error("none"); };
const count = (s: string, n: number): Record<string, number> => { const V = s === "prism" ? 2 * n : n + 1, E = s === "prism" ? 3 * n : 2 * n; return { vertices: V, edges: E, faces: E + 2 - V }; };
const SIDES = ["", "", "", "triangular", "rectangular", "pentagonal", "hexagonal", "heptagonal", "octagonal", "nonagonal", "decagonal"];
export const X: Checks = {
  "7.1.1": (q, _, [b, h, k]) => only(q, b * h - b * k),
  "7.1.2": (q, _, [P, h, l]) => only(q, ((P / 4) * h) / l),
  "7.2.1": (q, _, [n, a]) => { const p = pic(q), all = shoe([p.polys[0][0][0], p.polys[0][0][1], p.polys[0][0][2], p.polys[1][0][2]]); return p.cuts.length === n - 1 && only(q, Math.round(a * all / (shoe(p.polys[0][0]) / n))); },
  "7.2.2": (q, t, [A, b, k]) => only(q, A + ((/higher/.test(t) ? 1 : -1) * k * b) / 2),
  "7.2.3": (q, t, [b, h, c, p]) => only(q, Math.ceil((b * h) / (/triangle/.test(t) ? 2 : 1) / c) * p),
  "7.3.1": (q, _, [A]) => { const p = pic(q), [x, y] = p.polys.map((z) => shoe(z[0])); return p.dims.every((d) => eq(Math.hypot(d.a[0] - d.b[0], d.a[1] - d.b[1]), Number(d.t))) && eq(x, A) && only(q, x + y); },
  "7.3.2": (q, t, [A, h, k]) => { const s = find((n) => eq(((n / 2 + n / 2 + k) * h) / 2, A)) / 2; return only(q, /is the longer/.test(t) ? s + k : s); },
  "7.3.3": (q, _, [b, R, T]) => only(q, R / b + (2 * T) / b),
  "7.4.1": (q, _, [a, b, n, p, r]) => pred(q, (o) => o.endsWith("%") && eq(Number(o.slice(0, -1)), 100 - (50 * n * p * r) / (a * b))),
  "7.4.2": (q, t) => only(q, shoe(pairs(t) as XY[])),
  "7.4.3": (q, t, [a, b, w, s]) => { const k = /inches/.test(t) ? 12 : 100, A = (a + 2 * w) * (b + 2 * w) - a * b; return only(q, (A * k * k) / (s * s)); },
  "7.5.1": (q, _, [, a, b, , , c]) => only(q, 4 * (a + b + c)),
  "7.5.2": (q, t, [T]) => { const [, g, k] = /have \d+ (\w+)\. How many (\w+)/.exec(t)!, s = (w: string, n: number) => count("prism", n)[w] + count("pyramid", n)[w]; return only(q, s(k, find((n) => s(g, n) === T))); },
  "7.5.3": (q, t) => { const [, w, m, s] = /(faces|edges|vertices) as an? (\w+) (prism|pyramid)/.exec(t)!, v = count(s, SIDES.indexOf(m))[w], me = /^(?:I am a|Which) (\w+)/.exec(t)![1]; return pred(q, (o) => { const [n, k] = o.toLowerCase().split(" "); return k === me && count(k, SIDES.indexOf(n))[w] === v; }); },
  "7.6.1": (q, _, [a, b, h, c]) => only(q, Math.ceil((a * b + 2 * a * h + 2 * b * h) / c)),
  "7.6.2": (q, _, [l, a, b, c]) => only(q, 2 * (a * b + a * l + b * l) - (a * b + (a + b + c) * l)),
  "7.7.1": (q, _, [s, b]) => only(q, 2 * (s - b * b)),
  "7.8.1": (q, _, [n, e, f]) => only(q, Math.round((n * e ** 3) / f ** 3)),
  "7.8.2": (q, _, [a, b, x, y]) => onlyS(q, a * b * (y - x)),
  "7.8.3": (q, _, [a, b, c, d, e]) => only(q, (a * b * c) / (d * e)),
};
