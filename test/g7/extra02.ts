// Grade 7 Topic 2: the extra hard questions (src/math/g7/extra02.ts), worked out again from their text.
import { type Checks, only } from "../g5/kit";

/** the least step count k with f(k) true: found by trying, not by the question's own formula */
const first = (f: (k: number) => boolean, step = 1, to = 4000) => { for (let k = step; k <= to; k += step) if (f(k)) return k; throw new Error("nothing fits"); };
const near = (a: number, b: number) => Math.abs(a - b) < 1e-7;
export const X: Checks = {
  "2.1.1": (q, _t, [a, s, b, t, k, all]) => only(q, first((m) => near((a / s) * m + (b / t) * Math.max(0, m - k), all))),
  "2.1.2": (q, _t, [a, p, b, r]) => only(q, (a * p + b * r) / (a + b)),
  "2.1.3": (q, _t, [d, x, m, y, n]) => only(q, first((t) => near(d + (x / m) * t, (y / n) * t))),
  "2.1.4": (q, _t, [p, r, all, s, t]) => { const a = (all * p) / (p + r), b = all - a; return only(q, first((k) => near((a + k) / b, s / t))); },
  "2.2.1": (q, _t, [a, t, e]) => only(q, first((m) => near(e + (a / (t * 60)) * m, 1))),
  "2.3.1": (q, _t, [a, b, c, d]) => only(q, first((k) => near((a + k) / (b + k), c / d))),
  "2.3.2": (q, _t, [a, f, g]) => only(q, a / f / g),
  "2.3.3": (q, _t, [m, g, l, w]) => only(q, ((l * g) / m) * ((w * g) / m)),
  "2.3.4": (q, _t, [a, b, c, h]) => only(q, first((k) => near(c / (h + k), a / b))),
  "2.4.1": (q, t, [a, b, c]) => only(q, (/y \+/.test(t) ? c - b : c + b) / a),
  "2.4.2": (q, _t, [a, b, d, c]) => only(q, (c * d) / (b - a)),
  "2.4.3": (q, _t, [p, y, y2, z]) => only(q, ((y / p) * z) / y2),
  "2.4.4": (q, _t, [p, y, d]) => only(q, first((x) => near((x * y) / p - x, d))),
  "2.5.1": (q, _t, [a, y, c, z]) => only(q, first((b) => near((y - b) / a, (z - b) / c))),
  "2.5.2": (q, _t, [a, y, b, z]) => only(q, (b * y) / a + (z * a) / y),
  "2.5.3": (q, _t, n) => { const [a, y, b, z, x] = n.slice(2); expectZero(n); return only(q, x * (y / a) - x * (z / b)); },
  "2.5.4": (q, _t, n) => { const [t, d, a, l] = n.slice(2); expectZero(n); return only(q, first((h) => near((d / t) * h, (d / t) * a + l), 0.5)); },
  "2.5.5": (q, _t, [a, t, i, j, , , s]) => only(q, ((a / t) * s * i) / j),
  "2.6.1": (q, _t, [a, c, b, g]) => only(q, (b - g) / (c / a)),
};
const expectZero = (n: number[]) => { if (n[0] || n[1]) throw new Error("the line must start at (0, 0)"); };
