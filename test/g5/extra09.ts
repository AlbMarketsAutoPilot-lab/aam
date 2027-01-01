// Grade 5 Topic 9: the extra hard questions and the levels' own third ones (src/math/g5/extra09.ts), worked out again.
import { type Checks, checker, eq, fits, nums, only, pred } from "./kit";

type Grid = { a: number; n: number; b: number; m: number };
const X: Checks = {
  "9.1.1": (q, _t, n) => { const k = n.filter((x) => x > 0); return only(q, (k[0] + k[2]) / (k[1] + k[3])); },
  "9.2.1": (q, t) => { const e = /[\d÷ ]+ = [\d÷ ]+___/.exec(t)![0].trim(); return pred(q, (o) => fits(e, o)); },
  "9.2.2": (q, _t, n) => only(q, n[0] / n[1] + n[2]),
  "9.3.1": (q, _t, n) => only(q, n[2] / n[1] + (n[4] - n[2]) / n[3]),
  "9.3.2": (q, t, n) => { const p = q.pic as Grid | undefined; if (p) { const w = p.a / p.n; if (!eq(nums(t)[1], 1 / p.n)) throw new Error(t); return only(q, w * p.n); } return only(q, (n[0] / n[1]) * (1 - n[2])); },
  "9.4.1": (q, t) => { const k = /1\/(\d+)/.exec(t)!, d = Number((/(?:is|gets) ([\d,]+) greater/.exec(t)![1]).replace(",", "")); return pred(q, (o) => { const x = nums(o)[0]; return eq(x / (1 / Number(k[1])) - x, d); }); },
  "9.5.1": (q, _t, n) => only(q, 1 / n[0] / n[1] + 1 / n[0] / n[2]),
  "9.5.2": (q, t) => { const e = /1\/\d+ ÷ \d+ = 1\/\d+ ÷ ___/.exec(t)![0]; return pred(q, (o) => fits(e, o)); },
  "9.6.1": (q, _t, n) => only(q, n[2] / (n[0] / n[1])),
  "9.6.2": (q, t, n) => { if (/Point A|lead from 1/.test(t)) { const f = n.filter((x) => x < 1 && x > 0), k = n.filter((x) => x > 1); return only(q, (Math.max(...f) - Math.min(...f)) / k[0]); } const k = n.filter((x) => x !== 0); return only(q, k[1] / k[0] - k[3] / k[2]); },
  "9.6.3": (q, t, n) => { const f = n.find((x) => x < 1)!, g = Number(/(?:gets|is) ([\d,]+)/.exec(t)![1].replace(",", "")), d = n.find((x) => eq(x, 1 / f))!; return only(q, (g * f) / d); },
  "9.7.1": (q, t, n) => only(q, (n[1] / n[2]) * n[3] - n[0] + 0 * t.length),
  "9.8.1": (q, _t, n) => only(q, (n[0] * (1 - n[1])) / n[2]),
};
export const checkExtra9 = checker(X);
