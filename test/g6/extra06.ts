// Grade 6 Topic 6: the extra hard questions and the new third ones (src/math/g6/extra06.ts), worked out again from text and picture.
import type { Question } from "../../src/math/course";
import { type Checks, eq, ev, nums, only, pred, V } from "../g5/kit";

type Pic = { rows: [string, number][]; n: number; k: number };
const pic = (q: Question) => q.pic as unknown as Pic;
/** 35%, 0.35 or 7/20 as a percent */
const P = (t: string) => (t.endsWith("%") ? V(t.slice(0, -1)) : 100 * V(t));
const pc = (q: Question, v: number) => pred(q, (o) => o.endsWith("%") && eq(P(o), v));
export const X: Checks = {
  "6.1.1": (q, t) => { const r = pic(q).rows, w = /percent of the other \w+ are (\w+)/.exec(t)![1], go = /all the \w+\. Then all the (\w+)/.exec(t)![1], l = r.filter(([s]) => s.toLowerCase() !== go), T = l.reduce((s, x) => s + x[1], 0); return pc(q, (100 * l.find(([s]) => s.toLowerCase() === w)![1]) / T); },
  "6.1.2": (q, _, [b, p]) => { const { n, k } = pic(q); return only(q, ((b / k) * (n - k) * p) / 100); },
  "6.1.3": (q, _, [G, p, f]) => only(q, G - (G * p) / 100 - G * f),
  "6.2.1": (q, t) => { const [, a, b] = /between (\S+) and (\S+)\?/.exec(t)!; return pc(q, (P(a) + P(b)) / 2); },
  "6.2.2": (q, _, [f, a, b]) => pc(q, f * a + (1 - f) * b),
  "6.3.1": (q, _, [a, b]) => pc(q, (a * b) / 100),
  "6.4.1": (q, _, [n, a, b]) => { const x = n * (1 - (a + b) / 100), v = [...q.wrong.map((w) => w.option)].map(V), r = V(q.answer); return Math.abs(r - x) < 0.03 * n && v.every((w) => Math.abs(w - x) > 1.5 * Math.abs(r - x)); },
  "6.5.1": (q, t, [n, p, r]) => only(q, (n * (1 + (/increased/.test(t) ? p : -p) / 100) * r) / 100),
  "6.5.2": (q, t, [a, n, b, m]) => /exactly/.test(t) ? pred(q, (o) => { const [x, y] = nums(o); return eq((100 * x) / y, a); }) : pc(q, (100 * (a + b)) / (n + m)),
  "6.5.3": (q, _, [n, p, r]) => only(q, n * (1 - p / 100) * (1 - r / 100)),
  "6.5.4": (q, _, [A, a, B, b]) => only(q, (A * a - B * b) / 100),
  "6.5.5": (q, _, [n, T, p]) => only(q, (T / n) * (1 + p / 100)),
  "6.5.6": (q, _, [n, c, p, B]) => only(q, B - n * c * (1 - p / 100)),
  "6.6.1": (q, t) => {
    const n = nums(t);
    if (/Which calculation/.test(t)) { const W = (100 * n[0]) / n[1]; return pred(q, (o) => eq(ev(o), W)); }
    if (/same number/.test(t)) return only(q, (n[1] / n[0]) * n[2]);
    return only(q, (100 * n[1]) / n[0]);
  },
  "6.6.2": (q, t) => { const [P0, d] = nums(t), last = d / (P0 / 100 - 1); return only(q, /last year\?$/.test(t) ? last : last + d); },
  "6.6.3": (q, _, [p, k, T]) => only(q, T / (1 + k / 100) / (1 - p / 100)),
};
