// Grade 8 Topic 7: the extra hard questions (src/math/g8/extra07.ts), worked out again from their text and their picture.
import { expect } from "vitest";
import { type Checks, nums, only } from "../g5/kit";
import { type Angs, pts } from "./check06";

const { sqrt, hypot } = Math;
export const X: Checks = {
  "7.1.1": (q, t) => { const [A, a] = nums(t); return only(q, hypot(a, (2 * A) / a)); },
  "7.1.2": (q, t) => { const [c, b] = nums(t); return only(q, (b * sqrt(c * c - (b * b) / 4)) / 2); },
  "7.1.3": (q, t) => {
    const [A] = nums(t), g = q.pic as Angs, [ab, ac, bc, ad] = g.seg!, h = Number(ad[2]), c = Number(ab[2]), L = (s: readonly (number | string | undefined)[]) => hypot(g.p[s[0] as number][0] - g.p[s[1] as number][0], g.p[s[0] as number][1] - g.p[s[1] as number][1]);
    expect(g.n).toEqual(["A", "B", "C", "D"]); expect(ac[2]).toBe("?"); expect(Math.abs(L(ab) - c) + Math.abs(L(ad) - h) + Math.abs(L(bc) - (2 * A) / h) < 1e-6, "drawn to scale").toBe(true);
    return only(q, hypot(h, (2 * A) / h - sqrt(c * c - h * h)));
  },
  "7.2.1": (q, t) => { const s = nums(t), p = s.reduce((a, b) => a + b, 0) / 2; expect(s.length).toBe(3); return only(q, Math.round(sqrt(p * (p - s[0]) * (p - s[1]) * (p - s[2])) * 1e6) / 1e6); },
  "7.3.1": (q, t) => { const [a, b, c] = nums(t); return only(q, sqrt(c * c - a * a - b * b)); },
  "7.4.1": (q, t) => { const k = Number(/one unit is (\d+)/.exec(t)![1]), [a, b, c] = pts(t), d = (p: number[], o: number[]) => hypot(p[0] - o[0], p[1] - o[1]); return only(q, (d(a, b) + d(b, c)) * k); },
  "7.4.2": (q, t) => { const [P, d] = nums(t); return only(q, 2 * sqrt((P / 4) ** 2 - (d / 2) ** 2)); },
};
