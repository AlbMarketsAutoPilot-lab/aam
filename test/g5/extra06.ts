// Grade 5 Topic 6: the extra hard questions and the levels' own third ones (src/math/g5/extra06.ts), worked out again.
import { expect } from "vitest";
import { type Checks, checker, eq, ev, exprs, is, money, nums, only, pred, V } from "./kit";

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const pow = (t: string) => [...t.matchAll(/10([⁰¹²³⁴⁵⁶⁷⁸⁹])/g)].map((m) => 10 ** SUP.indexOf(m[1]));
type Pic = { top: number[]; side: number; show: (number | null)[]; askSide?: boolean };
const inside = (p: Pic) => { const i = p.show.indexOf(null), k = p.show.findIndex((x) => x !== null), d = p.show[k]! / p.top[k]; expect(eq(d, p.side)).toBe(true); return p.top[i] * d; };
/** the blocks of a text in hundredths */
const blocks = (t: string) => [...t.matchAll(/(\d+) (flat|rod|small cube)/g)].reduce((a, m) => a + Number(m[1]) * { flat: 100, rod: 10, "small cube": 1 }[m[2]]!, 0);
const X: Checks = {
  "6.1.1": (q, t) => { const [a, b] = pow(t), A = V(/(?:gets|is) ([\d.,]+?)\. /.exec(t)![1]); return only(q, (A * a) / b); },
  "6.1.2": (q, t) => { const e = exprs(t).slice(1).map(ev); expect(e.length).toBe(2); return only(q, /greater|difference/.test(t) ? e[0] - e[1] : e[0] + e[1]); },
  "6.1.3": (q, t) => { if (/same number/.test(t)) { const n = nums(t); return only(q, n[2] / (n[0] / n[1])); } return pred(q, (o) => { const [l, r] = /\(.*$/.exec(t)![0].replace("___", o).split(" = "); return eq(ev(l), ev(r)); }); },
  "6.1.4": (q, t) => { const big = V(/(?:for|of) (100|1,000) /.exec(t)![1]), [a, b] = money(t); return only(q, b - (a / big) * 10); },
  "6.2.1": (q, t, n) => {
    if (/estimate/.test(t)) { const [N, d] = n, e = n[n.length - 1] === N ? n[2] / d : n[2] / n[3]; return is(q, `${N / d > e ? "More" : "Less"} than ${e}, because ${N} is ${N > n[2] ? "greater" : "less"} than ${n[2]}`); }
    const [a, b, c] = /^\d+ people|^\S+ \S+ \S+ \d/.test(t) ? n : n, x = b / a + c; expect(Math.abs(V(q.answer) - x) / x).toBeLessThan(0.13); for (const w of q.wrong) expect(Math.abs(V(w.option) - x) / x, `${t}: ${w.option}`).toBeGreaterThan(0.18); return true;
  },
  "6.3.1": (q, t, n) => { if (q.pic) return only(q, inside(q.pic as never)); const d = /side is/.test(t) ? n[0] : n[0], Q = n[2]; return only(q, d * Q - n[1]); },
  "6.3.2": (q, t, n) => {
    if (/next/.test(t)) { const l = V(/(\d+) rods are left/.exec(t)![1]); return is(q, `Trade them for ${l * 10} small cubes`); }
    if (/flat|rod/.test(t)) { const d = V(/among (\d+) groups/.exec(t)![1]), N = blocks(t); if (/^\d\.\d/.test(t)) expect(Math.round(n[0] * 100)).toBe(N); return pred(q, (o) => blocks(o) * d === N); }
    return only(q, (n[0] / n[1]) * n[2]);
  },
  "6.4.1": (q, _t, n) => { if (q.pic) { expect((q.pic as unknown as Pic).askSide).toBe(true); return only(q, inside(q.pic as never)); } const [a, i, b] = n; return only(q, (i / a) * (a + b)); },
  "6.4.2": (q, t, n) => { const N = n[0] * n[1]; expect(eq(N, Math.round(N)), t).toBe(true); return only(q, N / n[2]); },
  "6.4.3": (q, _t, n) => { const d = n[0], w = n[n.length - 1]; return only(q, w / d / d); },
  "6.5.1": (q, t, n) => { const [a, N, b] = /fit/.test(t) ? n : [n[1], n[0], n[2]]; return only(q, N / a - N / b); },
  "6.5.2": (q, _t, n) => only(q, n[1] / n[0] / n[2]),
  "6.6.1": (q, _t, n) => only(q, (n[0] / n[1]) * n[2]),
};
export const checkExtra6 = checker(X);
