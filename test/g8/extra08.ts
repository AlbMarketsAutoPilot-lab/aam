// Grade 8 Topic 8: the extra hard questions (src/math/g8/extra08.ts), worked out again from their text. An answer with π counts as a
// number times π; without π, it is divided by 3.14.
import { expect } from "vitest";
import { type Checks, pred } from "../g5/kit";
import { SV } from "../g6/num";
import { clean } from "./check01";

type Q = Parameters<Checks[string]>[0];
const { sqrt } = Math, n1 = (t: string, re: RegExp) => SV(re.exec(t)![1]);
const U = /[\d,.]+π? (cm|m|in\.|ft)(?![a-z])/;
/** the answer is v × π in the unit of the question to the power p, or v itself for a length */
const is = (q: Q, t: string, v: number, p: 1 | 2 | 3) => {
  const w = U.exec(t)![1], e = /in terms of π/.test(t); expect(p === 1 || e !== /Use 3\.14 for π/.test(t)).toBe(true);
  return pred(q, (o0) => { const m = /^([\d,.]+)(π?) (.+)$/.exec(clean(o0))!; expect(m[3] === w + ["", "", "²", "³"][p] && (m[2] === "π") === (p > 1 && e), o0).toBe(true); return Math.abs(SV(m[1]) / (p > 1 && !e ? 3.14 : 1) - v) < 1e-6; });
};
export const X: Checks = {
  "8.1.1": (q, t) => { const S = n1(t, /area of ([\d,]+)π/), h = n1(t, /cylinder is ([\d,]+) /), r = S / (2 * h); return is(q, t, S + 2 * r * r, 2); },
  "8.1.2": (q, t) => { const r = n1(t, /circumference of ([\d,]+)π/) / 2, h = n1(t, /cone is ([\d,]+) /); return is(q, t, r * r + r * sqrt(r * r + h * h), 2); },
  "8.1.3": (q, t) => { const r = n1(t, /radius of ([\d,]+) /), h = n1(t, /height of ([\d,]+) /); return is(q, t, sqrt((r * r + r * h) / 2), 1); },
  "8.2.1": (q, t) => { const r = n1(t, /radius of ([\d,]+) /), a = n1(t, /in it stands ([\d,]+) /), b = n1(t, /then it stands ([\d,]+) /), n = ["Two", "Three", "Four", "Five", "Six"].indexOf(/(\w+) equal stones/.exec(t)![1]) + 2; return is(q, t, (r * r * (b - a)) / n, 3); },
  "8.3.1": (q, t) => { const A = n1(t, /area of ([\d,]+)π/), r = n1(t, /base is ([\d,]+) /), l = A / r; return is(q, t, (r * r * sqrt(l * l - r * r)) / 3, 3); },
  "8.4.1": (q, t) => { const R = n1(t, /diameter of ([\d,]+) /) / 2, i = R - n1(t, /wall is ([\d,]+) /); expect(i).toBeGreaterThan(0); return is(q, t, (4 * (R ** 3 - i ** 3)) / 3, 3); },
};
