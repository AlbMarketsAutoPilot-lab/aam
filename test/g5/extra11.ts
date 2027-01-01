// Grade 5 Topic 11: the extra hard questions and the levels' own third ones (src/math/g5/extra11.ts), worked out again from the
// cubes and the labels in the pictures.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { type Checks, checker, ev, nums, only, pred, V } from "./kit";

const cells = (q: Question) => (q.pic as unknown as { cells: [number, number, number][] }).cells;
/** the heights of the columns */
const cols = (q: Question) => { const m = new Map<string, number>(); for (const [x, y] of cells(q)) m.set(`${x},${y}`, (m.get(`${x},${y}`) ?? 0) + 1); return [...m.values()]; };
const prism = (q: Question) => q.pic as unknown as { cols: [number, number][]; w: number };
const mul = (...a: number[]) => a.reduce((x, y) => x * y, 1);
/** hidden: one cube on top, one at the right and one in front of it */
const hidden = (q: Question) => { const has = new Set(cells(q).map((c) => c.join())); return cells(q).filter(([x, y, z]) => has.has([x, y, z + 1].join()) && has.has([x + 1, y, z].join()) && has.has([x, y - 1, z].join())).length; };
const X: Checks = {
  "11.1.1": (q, t, n) => { const k = Number(/(\d+) cubes out/.exec(t)![1]), j = Number(/(\d+) (?:new|more) full/.exec(t)![1]); return only(q, n[0] * (n[1] - k) + j * n[1]); },
  "11.1.2": (q, t, n) => {
    const c = cols(q), V = cells(q).length, top = Math.max(...c);
    if (/exactly/.test(t)) return only(q, c.filter((h) => h === n[0]).length);
    if (/bottom layer is taken/.test(t.replace("The whole ", "").replace(/^.*bottom/, "bottom"))) return only(q, V - c.length);
    if (/top layer is taken/.test(t)) return only(q, V - c.filter((h) => h === top).length);
    if (/not see|cannot see/.test(t)) return only(q, hidden(q));
    return only(q, V + n[0] * c.length);
  },
  "11.2.1": (q, t, n) => {
    if (q.pic) { const c = cells(q), m = [0, 1, 2].map((i) => Math.max(...c.map((x) => x[i])) + 1); return pred(q, (o) => ev(o) === c.filter(([x, , z]) => x < m[0] - 1 && z < m[2] - 1).length); }
    if (/___/.test(t)) return only(q, n[2] + n[5]);
    if (/same volume|same number/.test(t)) return pred(q, (o) => ev(o) === mul(...n.slice(0, 3)));
    return only(q, mul(...n.slice(0, 3)));
  },
  "11.2.2": (q, t, n) => { if (q.pic) { const p = prism(q), [[l, h]] = p.cols; return only(q, l * p.w * (h + n[0]) - l * p.w * h); } const [e, l, w] = /^A cube/.test(t) ? n : [n[2], n[0], n[1]]; return only(q, e ** 3 / (l * w)); },
  "11.2.3": (q, t, n) => { if (/bags/.test(t)) { const V = mul(...n.slice(1, 4)); let b = 0; while (b * n[0] < V) b++; return only(q, b); } if (/by \d+ by/.test(t)) return only(q, mul(...n.slice(0, 3)) - mul(...n.slice(3, 6))); return only(q, (n[0] - mul(...n.slice(1, 4))) / (n[4] * n[5])); },
  "11.3.1": (q, t, n) => { if (!q.pic) return only(q, (n[3] - n[0] ** 3) / (n[1] * n[2])); const p = prism(q), v = p.cols.map(([l, h]) => l * h * p.w); if (/dashed/.test(t)) return only(q, Math.abs(v[0] - v[1])); const H = Math.max(...p.cols.map(([, h]) => h)); expect(n).toContain(H); return only(q, p.cols.reduce((s, [l, h]) => s + l * p.w * (H - h), 0)); },
  "11.4.1": (q, t, n) => {
    if (/calculation/.test(t)) return pred(q, (o) => ev(o) === mul(...n.slice(0, 3)));
    if (/hall/.test(t)) return only(q, (n[0] - n[3]) * n[1] * n[2]);
    if (/pours/.test(t)) return only(q, n[3] - n[0] / (n[1] * n[2]));
    return only(q, n[0] * n[1] * (n[2] - n[3]));
  },
  "11.4.2": (q, t, n) => {
    if (/people/.test(t)) { const r = V(q.answer), a = mul(...n.slice(0, 3)); return pred(q, (o) => V(o) * n[3] <= a && (V(o) + 1) * n[3] > a) && r > 0; }
    if (/carton/.test(t)) return only(q, mul(...n.slice(0, 3)) - n[3] * mul(...n.slice(4, 7)));
    return only(q, (n[0] * n[1] * (n[2] - n[3])) / n[4]);
  },
  "11.5.1": (q, t, n) => {
    if (/Which change/.test(t)) { const b = n.slice(0, 3); return pred(q, (o) => { const i = ["longer", "wider", "taller"].findIndex((w) => o.includes(w)); if (i < 0) return false; const k = nums(o)[0], g = b.map((x) => (mul(...b) / x) * k); return g.every((y, j) => j === i || y < g[i] - 1e-9); }); }
    if (/same base/.test(t)) return only(q, n[0] * n[1] * (n[2] - n[3]));
    if (/twice as long\./.test(t)) return only(q, mul(...n.slice(0, 3).map((x) => 2 * x)) - mul(...n.slice(0, 3)));
    return only(q, 2 * n[0] * (n[1] / 2) * (n[2] + n[3]) - mul(...n.slice(0, 3)));
  },
};
export const checkExtra11 = checker(X);
