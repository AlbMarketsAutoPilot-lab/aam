// Algebra 1 Topic 11: the extra hard questions (src/math/alg1/extra11.ts), worked out again from their text and picture.
import type { Question } from "../../src/math/course";
import { type Checks, pred } from "../g5/kit";
import { sn, SV } from "../g6/num";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6, sum = (l: number[]) => l.reduce((a, b) => a + b, 0), up = (l: number[]) => [...l].sort((a, b) => a - b);
const med = (l: number[]) => { const s = up(l), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2] + s[n / 2 - 1]) / 2; }, mean = (l: number[]) => sum(l) / l.length;
const qs = (l: number[]) => { const s = up(l), h = Math.floor(s.length / 2); return [med(s.slice(0, h)), med(s.slice(s.length - h))]; };
const is = (q: Question, v: number) => pred(q, (o) => near(SV(o), v));
const pic = <T>(q: Question) => q.pic as unknown as T;
/** the numbers of a list behind a colon */
const list = (t: string) => sn(/: ([−\d, x]+?)(?:\. |, and x)/.exec(t)![1].replace(/x/g, ""));

export const X: Checks = {
  "11.1.1": (q, t) => { const p = pic<{ from: number; w: number; vals: number[]; ask: number }>(q), m = +/all values is (\d+)\./.exec(t)![1], mids = sn(/groups are (.+?)\. With/.exec(t)![1]); return pred(q, (o) => { const v = p.vals.map((x, i) => (i === p.ask ? SV(o) : x)); return v.length === mids.length && near(sum(v.map((x, i) => x * mids[i])), m * sum(v)); }); },
  "11.1.2": (q, t) => { const m = /height (\d+)%, and there are (\d+) values\. Then (\d+) more values come in, and (none|\d+) of them/.exec(t)!, b = m[4] === "none" ? 0 : +m[4]; return is(q, (100 * ((+m[1] * +m[2]) / 100 + b)) / (+m[2] + +m[3])); },
  "11.1.3": (q, t) => { const p = pic<{ from: number; xs: number[] }>(q), l = p.xs.flatMap((c, i) => Array<number>(c).fill(p.from + i)), d = t.includes("1 greater") ? 1 : -1; return pred(q, (o) => near(mean([...l, SV(o), SV(o)]), mean(l) + d)); },
  "11.1.4": (q, t) => { const l = list(t), hi = t.includes("least whole"), far = (x: number) => { const [a, b] = qs([...l, x]); return hi ? x > b + 1.5 * (b - a) : x < a - 1.5 * (b - a); }; if (l.length !== 7) throw new Error(t); return pred(q, (o) => far(SV(o)) && !far(SV(o) + (hi ? -1 : 1))); },
  "11.2.1": (q, t) => { const l = list(t); return is(q, mean(l) - med(l)); },
  "11.2.2": (q, t) => {
    const [n, , m, d] = sn(t), h = (n - 1) / 2; // the greatest number g: is there a list with these facts?
    const can = (g: number) => { const rest = n * m - g - d, lo = h * 1 + (h - 1) * d, hi = h * d + (h - 1) * g; return g >= d && rest >= lo && rest <= hi; };
    return pred(q, (o) => can(SV(o)) && !can(SV(o) + 1));
  },
  "11.2.3": (q, t) => { const m = /quartiles (\d+) and (\d+)\. .*?gets (\d+) (greater|less), and .*?gets (\d+) greater\. .*?by (\d+)\./.exec(t)!; return is(q, +m[6] * (+m[2] + +m[5] - (+m[1] + (m[4] === "less" ? -1 : 1) * +m[3]))); },
  "11.2.4": (q, t) => { const [n, m, d, a, b] = sn(t); if (!near(a + b, 2 * m)) throw new Error("the mean moves"); return is(q, (n * d + Math.abs(a - m) + Math.abs(b - m)) / (n + 2)); },
  "11.3.1": (q, t) => { const [m, A, a, B, b, lo, hi] = sn(t), over = (x: number): number => (near(x, a) ? A : near(x, b) ? B : x < m ? 100 - over(2 * m - x) : NaN); return is(q, over(lo) - over(hi)); },
  "11.4.1": (q, t) => { const l = list(t), [n, m] = sn(/These (.+)\. What/.exec(t)![1]), all = [...l, n * m - sum(l)]; if (all.length !== n) throw new Error("number of values"); return is(q, Math.sqrt(mean(all.map((x) => (x - m) ** 2)))); },
  "11.5.1": (q, t) => { const [N, A, T, a] = sn(t), n1 = (N * A) / 100; return is(q, (100 * ((N * T) / 100 - (n1 * a) / 100)) / (N - n1)); },
};
