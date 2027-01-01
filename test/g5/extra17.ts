// Grade 5 Topic 17: the extra hard questions and the levels' own third ones (src/math/g5/extra17.ts), worked out again from the
// text and the numbers of the picture.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { type Checks, checker, only, pred, V } from "./kit";

/** an integer with a true minus sign */
const I = (s: string) => { const v = Number(s.replace("−", "-").replace(/,/g, "")); expect(Number.isInteger(v), s).toBe(true); return v; };
const ints = (t: string) => [...t.matchAll(/−?\d+/g)].map((m) => I(m[0]));
const F = (s: string) => { const m = /^(\d+)\/(\d+)$/.exec(s)!; return Number(m[1]) / Number(m[2]); };
const fr = (t: string) => [...t.matchAll(/\d+\/\d+/g)].map((m) => F(m[0]));
const near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const pct = (o: string) => { expect(o.endsWith("%")).toBe(true); return V(o.slice(0, -1)); };
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const ratio = (o: string) => o.split(/:| to /).map(Number);
const times = (t: string) => (/twice/.test(t) ? 2 : Number(/(\d+) times/.exec(t)![1]));
/** 2⁵ or 1,000⁴ → base and exponent */
const pow = (s: string): [number, number] => { const m = /^([\d,]+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)$/.exec(s); return m ? [V(m[1]), Number([...m[2]].map((c) => "⁰¹²³⁴⁵⁶⁷⁸⁹".indexOf(c)).join(""))] : [V(s), 1]; };
type Pic = { kind: string; rows: number[][]; ks: number[]; pts: [number, string][] };
const P = (q: Question) => q.pic as unknown as Pic;
const WORD: Record<string, number> = { "One hour": 1, "Two hours": 2, "Three hours": 3, "Four hours": 4 };
/** the percent names of benchmark percents */
const bench = (s: string) => (/33 1\/3/.test(s) ? 1 / 3 : /66 2\/3/.test(s) ? 2 / 3 : Number(s) / 100);
const X: Checks = {
  "17.1.1": (q, t, n) => { const f = fr(t); return pred(q, (o) => near(V(o) + n[0] / f[0], n[0] / f[1])); },
  "17.1.2": (q, t, n) => { const p = Number(/earns \$(\d+)/.exec(t)![1]); return pred(q, (o) => near((V(o) / p) * fr(t)[0], n[0] - n[1])); },
  "17.1.3": (q, t) => { const f = fr(t)[0]; if (!/When you/.test(t)) return pred(q, (o) => near(f * (o.includes("/") ? F(o) : V(o)), 1)); return pred(q, (o) => near(V(o) + (/add/.test(t) ? -f : f), 1 / f)); },
  "17.2.1": (q, t) => { const [a, b] = ints(t), k = times(t), A = /as far from B as from A/.test(t); return pred(q, (o) => { const c = I(o); return c > a && c < b && (A ? b - c === k * (c - a) : c - a === k * (b - c)); }); },
  "17.2.2": (q, t) => {
    if (P(q)) return pred(q, (o) => { const v = o.split(" and ").map((l) => P(q).pts.find(([, x]) => x === l)![0]); return v[0] === -v[1]; });
    const [d, j] = ints(t); return pred(q, (o) => { const s = I(o) + (/to the right/.test(t) ? -j : j); return Math.abs(2 * s) === d && s < 0 === /the negative one/.test(t); });
  },
  "17.2.3": (q, t) => {
    if (/These integers/.test(t)) { const v = I(/Where does (\S+) belong/.exec(t)![1]), l = ints(t.slice(0, t.indexOf("Where"))); return pred(q, (o) => { const [a, b] = ints(o); return a < v && v < b && l.indexOf(b) === l.indexOf(a) + 1; }); }
    const m = [...t.matchAll(/In (\w+) it is (\S+) degrees/g)], T: Record<string, number> = {}; for (const x of m) T[x[1]] = I(x[2]);
    for (const x of t.matchAll(/(\w+) is (\d+) degrees (colder|warmer) than (\w+)/g)) T[x[1]] = T[x[4]] + (x[3] === "colder" ? -1 : 1) * Number(x[2]);
    return pred(q, (o) => { const l = o.split(", ").map((x) => T[x]); return l.length === 4 && l.every((v, i) => !i || (/coldest to warmest/.test(t) ? v > l[i - 1] : v < l[i - 1])); });
  },
  "17.2.4": (q, t) => { const [a, b, e] = ints(t); return pred(q, (o) => I(o) - a + b === e); },
  "17.3.1": (q, t) => { const [x, y, z, w] = ints(t), b = Math.abs(x - z), h = Math.abs(y - w); return only(q, /area/.test(t) ? b * h : 2 * b + 2 * h); },
  "17.4.1": (q, t) => { const b = Number(/power of (\d+)/.exec(t)![1]), f = /(?:: |equal to )(.+)[.?]$/.exec(t)![1].split(" × ").map(pow), lg = f.reduce((a, [x, k]) => a + (k * Math.log(x)) / Math.log(b), 0); return pred(q, (o) => { const [x, k] = pow(o); return x === b && near(k, lg); }); },
  "17.4.2": (q, _t, n) => { const [a, b] = n; let s = 0, v = 0; for (let i = 0; i < a + b; i++) s += a + b; for (let i = 0; i < a; i++) v += a; for (let i = 0; i < b; i++) v += b; return only(q, s - v); },
  "17.4.3": (q, t) => { const m = /^(\d+) × (\d+)ⁿ ([+−]) (\d+) = ([\d,]+)/.exec(t)!; return pred(q, (o) => { let p = Number(m[1]); for (let i = 0; i < V(o); i++) p *= Number(m[2]); return p + (m[3] === "+" ? 1 : -1) * Number(m[4]) === V(m[5]); }); },
  "17.5.1": (q, t) => { const [x, a, b, d] = ints(t); return pred(q, (o) => d * x - V(o) === a * x + b); },
  "17.5.2": (q, t) => { const m = /(\d+)x ([+−]) (\d+) = (\d+) and (\d+)x \+ y = (\d+)/.exec(t)!.slice(1), x = Array.from({ length: 60 }, (_, i) => i).find((x) => Number(m[0]) * x + (m[1] === "+" ? 1 : -1) * Number(m[2]) === Number(m[3]))!; expect(x).toBeGreaterThan(0); return pred(q, (o) => Number(m[4]) * x + V(o) === Number(m[5])); },
  "17.6.1": (q, t, n) => {
    if (/What does that tell/.test(t)) { const m = /of (\w+) to (\w+) is/.exec(t)!; return pred(q, (o) => o === `${n[0]} ${m[1]} for every ${n[1]} ${m[2]}`); }
    const A = n[0] + (/puts in/.test(t) ? n[2] : -n[2]); return pred(q, (o) => { const [x, y] = ratio(o); return x * n[1] === y * A && gcd(x, y) === 1; });
  },
  "17.6.2": (q, _t, n) => pred(q, (o) => { const all = 2 * V(o), a = (all * n[0]) / (n[0] + n[1]); return near(all - a - a, n[2]); }),
  "17.7.1": (q, t) => { const m = /goes ([\d,]+) \w+ in (\d+) hours? and (\d+) minutes/.exec(t)!; return pred(q, (o) => V(o) * (Number(m[2]) * 60 + Number(m[3])) === V(m[1]) * 60); },
  "17.7.2": (q, t, n) => { const s = WORD[/(\w+ hours?) later/.exec(t)![1]]; return pred(q, (o) => n[0] * (V(o) + s) === n[1] * V(o)); },
  "17.7.3": (q, t, n) => {
    if (/lemonade/.test(t)) return pred(q, (o) => near(V(o), Math.abs((n[4] / n[1]) * n[0] - (n[4] / n[3]) * n[2])));
    const r = P(q).rows;
    if (/simplest form/.test(t)) return pred(q, (o) => { const [a, b] = ratio(o); return gcd(a, b) === 1 && r[0].every((x, i) => x * b === r[1][i] * a); });
    const h = (P(q) as unknown as { heads: string[] }).heads, first = new RegExp(`How many ${h[0].toLowerCase()} `).test(t), [a, b] = [r[0][0], r[1][0]]; expect(r[0][1] * b).toBe(r[1][1] * a);
    return pred(q, (o) => { const x = V(o), y = first ? (x * b) / a : (x * a) / b; return near(Math.abs(x - y), n[0]); });
  },
  "17.8.1": (q, t) => { const k = P(q).ks[0], w = 100 - k, f = { half: 2, "one third": 3, "one fourth": 4, "one fifth": 5 }[/paints (half|one \w+) of/.exec(t)![1]]!; return pred(q, (o) => near(pct(o), /still white/.test(t) ? w - w / f : k + w / f)); },
  "17.8.2": (q, t) => { const m = /^([\d/ ]+)% of a number is (\d+)\. .*? ([\d/ ]+)% of/.exec(t)!; return pred(q, (o) => near(V(o), (Number(m[2]) / bench(m[1].trim())) * bench(m[3].trim()))); },
  "17.8.3": (q, t) => { const [a, b] = fr(t); if (/other squares/.test(t)) return pred(q, (o) => near(pct(o), 100 * (1 - a) * (1 - b))); return pred(q, (o) => near(/not painted/.test(t) ? 100 - pct(o) : pct(o), 100 * (a + b))); },
  "17.9.1": (q, t) => { const d = Number(/0\.\d+/.exec(t)![0]) * 100, f = fr(t)[0] * 100; return pred(q, (o) => near(pct(o) - Math.min(d, f), Math.max(d, f) - pct(o))); },
  "17.9.2": (q, t, n) => pred(q, (o) => near(V(o) + (n[0] * n[1]) / 100 + n[0] * fr(t)[0], n[0])),
  "17.10.1": (q, t, n) => { const k = times(t), b = /its base\?/.test(t); return pred(q, (o) => { const x = V(o); return b ? (x * x) / k === n[0] : x * x * k === n[0]; }); },
  "17.10.2": (q, t, n) => { if (/sheet/.test(t)) return only(q, n[0] * n[1] - n[2] * n[3]); return pred(q, (o) => V(o) * n[4] + n[2] * n[3] === n[0] * n[1]); },
};
export const checkExtra17 = checker(X);
