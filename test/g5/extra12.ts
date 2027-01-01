// Grade 5 Topic 12: the extra hard questions and the levels' own third ones (src/math/g5/extra12.ts), worked out again from the
// amounts in the texts. An amount is read into its smallest unit (mm or inches, mL or fluid ounces, mg or ounces, seconds).
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { type Checks, checker, eq, only, opts, pred, V } from "./kit";

const SIZE: Record<string, number> = { millimeter: 1, centimeter: 10, meter: 1000, kilometer: 1e6, milliliter: 1, liter: 1000, milligram: 1, gram: 1000, kilogram: 1e6, inch: 1, foot: 12, yard: 36, mile: 63360, "fluid ounce": 1, cup: 8, pint: 16, quart: 32, gallon: 128, ounce: 1, pound: 16, ton: 32000, second: 1, minute: 60, hour: 3600 };
const sing = (u: string) => (u === "inches" ? "inch" : u === "feet" ? "foot" : u.replace(/s$/, ""));
const U = Object.keys(SIZE).flatMap((u) => [u === "inch" ? "inches" : u === "foot" ? "feet" : `${u}s`, u]).sort((a, b) => b.length - a.length).join("|");
const ONE = String.raw`(\d[\d,]*(?:\.\d+)?(?: \d+\/\d+|\/\d+)?) (${U})\b`;
/** every amount of the text, "3 feet 4 inches" as one */
const amounts = (t: string) => [...t.matchAll(new RegExp(`${ONE}(?: ${ONE})?`, "g"))].map((m) => V(m[1]) * SIZE[sing(m[2])] + (m[3] ? V(m[3]) * SIZE[sing(m[4])] : 0));
/** the numbers without a unit */
const bare = (t: string) => [...t.replace(new RegExp(ONE, "g"), "").matchAll(/(?<![\d/$])\d[\d,]*(?![\d/])/g)].map((m) => V(m[0].replace(/,$/, "")));
/** the unit that the question asks for */
const unit = (t: string) => { const m = [...t.matchAll(new RegExp(String.raw`(?:[Hh]ow many (?:more )?|in )(${U})\b`, "g"))].pop(); expect(m, t).toBeTruthy(); return SIZE[sing(m![1])]; };
const usd = (t: string) => V(/\$(\d+)/.exec(t)![1]);
const amt = (o: string) => amounts(o)[0];
const same: Checks[string] = (q, t) => pred(q, (o) => eq(amt(o), amounts(t)[0]));
const gap: Checks[string] = (q, t) => { const [N, n] = amounts(t); return only(q, (N - n) / unit(t)); };
const fill: Checks[string] = (q, t) => { const a = amounts(t); return only(q, Math.max(...a) / Math.min(...a)); };
const share: Checks[string] = (q, t) => only(q, amounts(t)[0] / bare(t)[0] / unit(t));
const between: Checks[string] = (q, t) => { const [a, b] = amounts(t); return pred(q, (o) => amt(o) > a && amt(o) < b); };
/** whole things that are enough: one less is not */
const enough = (q: Question, need: number, one: number, f: (o: string) => number = V) => pred(q, (o) => f(o) * one >= need && (f(o) - 1) * one < need);
const LEN = { m: ["millimeter", "centimeter", "meter", "kilometer"], u: ["inch", "foot", "yard", "mile"] };
/** how long the real thing may be, in millimeters or inches */
const REAL: [RegExp, [number, number], [number, number]][] = [[/pencil/, [150, 200], [6, 9]], [/door/, [1900, 2300], [75, 90]], [/school bus/, [9000, 14000], [340, 560]], [/bike ride/, [1.5e7, 5e7], [6e5, 2e6]], [/bed/, [1800, 2200], [72, 86]], [/paper clip/, [20, 60], [1, 3]], [/soccer field/, [90000, 120000], [3500, 4500]], [/two cities/, [2e7, 1e9], [1e6, 3e7]], [/table/, [800, 2500], [36, 100]], [/tree/, [15000, 50000], [500, 2000]]];

const X: Checks = {
  "12.1.1": (q, t, n) => { if (/equals|another way/.test(t)) return same(q, t, n); const [x, d] = amounts(t); return only(q, (x + d) / 2 / unit(t)); },
  "12.1.2": (q, t) => { const [x, d] = amounts(t); return only(q, (2 * x + d) / unit(t)); },
  "12.2.1": (q, t, n) => { if (/equals|another way/.test(t)) return same(q, t, n); if (/equally/.test(t)) return share(q, t, n); if (/glasses/.test(t)) return fill(q, t, n); const [a, b] = amounts(t), g = V(q.answer) * unit(t); expect(eq(a - g, b + g)).toBe(true); return only(q, g / unit(t)); },
  "12.2.2": (q, t, n) => { if (/less than/.test(t)) return between(q, t, n); const a = amounts(t); if (/barrel/.test(t)) return only(q, (a[0] - bare(t)[0] * a[1]) / a[2]); return only(q, (/pours in/.test(t) ? a[0] + a[1] : a[0] - a[1]) / unit(t)); },
  "12.3.1": (q, t, n) => { if (/equals|another way/.test(t)) return same(q, t, n); if (/equally|equal bags/.test(t)) return share(q, t, n); if (/bags/.test(t)) return fill(q, t, n); const [x, e] = amounts(t); return only(q, (x - e) / bare(t)[0] / unit(t)); },
  "12.3.2": (q, t, n) => { if (/less than/.test(t)) return between(q, t, n); const x = amounts(t)[0], k = Number(/1\/(\d+) of this/.exec(t)![1]); return only(q, (x * (k - 1)) / k / unit(t)); },
  "12.4.1": (q, t, n) => { if (/missing/.test(t)) return gap(q, t, n); const [x, d] = amounts(t); return only(q, (4 * x - 2 * d) / unit(t)); },
  "12.4.2": (q, t) => { const [a, y] = amounts(t); return only(q, (10 * a - y) / unit(t)); },
  "12.5.1": (q, t, n) => { if (/missing/.test(t)) return gap(q, t, n); const a = amounts(t); if (/soup/.test(t)) return only(q, (bare(t)[0] * a[0]) / unit(t)); return only(q, a[0] / (a[1] + a[2])); },
  "12.5.2": (q, t) => { const [g, b] = amounts(t); return enough(q, bare(t)[0] * g, b); },
  "12.6.1": (q, t, n) => { if (/missing/.test(t)) return gap(q, t, n); const k = bare(t)[0]; return only(q, (amounts(t)[0] * k) / (k + 1) / unit(t)); },
  "12.6.2": (q, t) => { const [a, b] = amounts(t); return only(q, (2 * b - a) / unit(t)); },
  "12.7.1": (q, t) => { const [l, b] = amounts(t), k = bare(t)[0]; return only(q, (k * l + (k - 1) * b) / 60); },
  "12.8.1": (q, t) => {
    const a = amounts(t);
    if (/rooms/.test(t)) return enough(q, bare(t)[0] * a[0], a[1], (o) => V(o) / usd(t));
    if (/sells/.test(t)) return only(q, (a[0] / a[1]) * usd(t));
    if (/runs/.test(t)) return only(q, (2 * a[0] - a[1]) / unit(t));
    return only(q, (2 * a[1]) / a[0]);
  },
  "12.8.2": (q, t) => {
    const a = amounts(t), b = bare(t);
    if (/machine/.test(t)) return only(q, (((a[2] / a[1]) * a[0]) / unit(t)));
    if (/food/.test(t)) return only(q, a[1] / (b[0] * a[0]));
    return only(q, (a[0] - b[0] * a[1] * b[1]) / unit(t));
  },
  "12.9.1": (q, t) => {
    const a = amounts(t);
    if (/___/.test(t)) {
      const r = REAL.find(([x]) => x.test(t))!, us = LEN.u.some((u) => new RegExp(`\\b${sing(u)}`).test(q.answer.replace("feet", "foot"))), [lo, hi] = us ? r[2] : r[1];
      for (const o of opts(q)) expect((us ? LEN.u : LEN.m).some((u) => sing(o.split(" ")[1]) === u), o).toBe(true);
      return pred(q, (o) => amt(o) >= lo && amt(o) <= hi);
    }
    if (/paint/.test(t)) { let have = 0; while (have < a[0]) have += a[1]; return only(q, (have - a[0]) / unit(t)); }
    const k = bare(t)[0]; return only(q, (a[0] - k * a[1]) / (k + 1) / unit(t));
  },
};
export const checkExtra12 = checker(X);
