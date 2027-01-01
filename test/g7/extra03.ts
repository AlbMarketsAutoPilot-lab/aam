// Grade 7 Topic 3: the extra hard questions (src/math/g7/extra03.ts), worked out again from their text.
import { expect } from "vitest";
import { type Checks, only, opts, V } from "../g5/kit";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(b));
/** the least number in these steps for which f is true: found by trying */
const first = (f: (k: number) => boolean, step = 1, to = 20000) => { for (let k = 1; k * step <= to; k++) if (f(k * step)) return k * step; throw new Error("nothing fits"); };
const P = (q: Parameters<Checks[string]>[0], v: number) => only(q, v, "%");
export const X: Checks = {
  "3.1.1": (q, _t, [p, r, n]) => only(q, (((n * r) / 100) * p) / 100),
  "3.1.2": (q, _t, [a, p, r]) => P(q, a * (p / 100) + (100 - a) * (r / 100)),
  "3.1.3": (q, t, [p, all]) => { const f = 1 + (/more/.test(t) ? p : -p) / 100, b = first((k) => near(k + k * f, all)); return only(q, all - b); },
  "3.2.1": (q, _t, [p, a, r]) => only(q, first((y) => near((((y * r) / 100) * p) / 100, a), 1, 50000)),
  "3.2.2": (q, _t, [n, p, c]) => only(q, (n - c) * (1 - p / 100) - (n * (1 - p / 100) - c)),
  "3.2.3": (q, _t, [p, a, r]) => { const v = (a / p) * r, d = opts(q).map((o) => Math.abs(V(o) - v)); expect(d[0] / v, q.question).toBeLessThan(0.1); for (const x of d.slice(1)) expect(x / v, q.question).toBeGreaterThan(0.29); return true; },
  "3.3.1": (q, _t, [a, b, l]) => only(q, first((n) => near(n * (1 - a / 100) * (1 - b / 100), l))),
  "3.3.2": (q, _t, [n, p, c]) => only(q, first((b) => near(b + (b * p) / 100, n * c))),
  "3.3.3": (q, _t, [f, a, b]) => only(q, first((s) => near(f + (a * s) / 100, (b * s) / 100), 10)),
  "3.4.1": (q, t, [p, e]) => { const a = 100 + (/number rises/.test(t) ? p : -p), z = 100 + (/greater/.test(t) ? e : -e); return P(q, (100 * Math.abs(z - a)) / a); },
  "3.4.2": (q, _t, [n, p, e]) => { const m = n * (1 + p / 100); return P(q, (100 * Math.abs(e - m)) / m); },
  "3.4.3": (q, t, [a, p, b]) => { const n = a / (1 + (/too low/.test(t) ? -p : p) / 100); return P(q, (100 * Math.abs(b - n)) / n); },
  "3.4.4": (q, t, [p, r, e]) => only(q, first((n) => near(n * (1 + p / 100) * (1 - r / 100), /fewer/.test(t) ? n - e : n + e))),
  "3.5.1": (q, _t, [n, c, p, k, r]) => { const v = c + (c * p) / 100; return only(q, k * v + (n - k) * (v - (v * r) / 100) - n * c); },
  "3.5.2": (q, _t, [n, p, e]) => { const m = n - (n * p) / 100; return P(q, (100 * (m - e)) / m); },
  "3.5.3": (q, _t, [b, n, p, r]) => { const m = n - (n * p) / 100; return only(q, b - m - (m * r) / 100); },
  "3.5.4": (q, _t, [p, c, e]) => only(q, first((n) => near(n - (n * p) / 100 - c, e))),
  "3.6.1": (q, _t, [a, p, b, r, all]) => only(q, first((t) => near(((a * p) / 100) * t + ((b * r) / 100) * t, all))),
};
