// Grade 5 Topic 8: the extra hard questions and the levels' own third ones (src/math/g5/extra08.ts), worked out again.
import { expect } from "vitest";
import { type Checks, checker, eq, ev, exprs, fits, nums, only, pred, V } from "./kit";

type Grid = { a: number; n: number; b: number; m: number };
const g = (q: { pic?: unknown }) => q.pic as Grid;
const isInt = (x: number) => eq(x, Math.round(x));
const W: Record<string, number> = { half: 1 / 2, third: 1 / 3, fourth: 1 / 4, fifth: 1 / 5 };
const fitQ = (q: Parameters<Checks[string]>[0], t: string) => { const e = /[\d/ ×+−.]*(?:___)[\d/ ×+−]* = [\d/ ×+−_]*\d|[\d/ ×+−]*\d = [\d/ ×+−]*___(?:[\d/ ×+−]*\d)?/.exec(t)![0].trim(); return pred(q, (o) => fits(e, o)); };
/** the smallest multiple of x that is greater than w */
const after = (x: number, w: number) => { let k = 1; while (k * x <= w + 1e-9) k++; return k * x; };
const X: Checks = {
  "8.1.1": (q, _t, n) => { const u = n.filter((x) => x > 0 && x < 1); return only(q, (n[0] * u[0]) / u[1]); },
  "8.1.2": (q, _t, n) => { expect(isInt(n[1] * n[2])).toBe(true); return only(q, Math.ceil(n[0] * n[1] - 1e-9)); },
  "8.1.3": (q, t) => fitQ(q, t),
  "8.1.4": (q, t, n) => { const u = n[0], [a, b] = [n[1], n[2]]; let c = 0; for (let k = 1; k * u < b - 1e-9; k++) if (k * u > a + 1e-9) c++; expect(t).toContain("1/"); return only(q, c); },
  "8.1.5": (q, t, n) => /Which of these/.test(t) ? pred(q, (o) => isInt(V(o) / n[0])) : only(q, after(n[0], t.startsWith("Count") ? n[2] : n[1])),
  "8.2.1": (q, t, n) => { const [N, a, r] = /^An/.test(t) ? [n[0], n[1], n[2]] : [n[1], n[0], n[2]], h = N * (1 - a); return only(q, h - h * r); },
  "8.2.2": (q, t, n) => { const [f, p, x] = /^\d+ is/.test(t) ? [n[1], n[0], n[2]] : n; return only(q, (p / f) * x); },
  "8.2.3": (q, t, n) => { if (q.pic) { const p = q.pic as unknown as { hops: number; n: number; to: number }; expect(n.slice(0, 1)).toEqual([p.n]); return only(q, p.hops / p.n); } if (/snail/.test(t)) return only(q, n[1] * (n[2] + n[3] * (1 - n[2]))); if (/^Start/.test(t)) return only(q, n[2] * (n[1] + n[3] * (1 - n[1]))); return only(q, n[1] * Math.abs(n[2] - n[3])); },
  "8.3.1": (q, t) => { if (/whole number/.test(t)) return pred(q, (o) => isInt(ev(o))); if (/know|^\d.*What is/.test(t)) { const e = exprs(t); return only(q, ev(e[e.length - 1])); } return fitQ(q, t); },
  "8.3.2": (q, t, n) => { if (/least|right after/.test(t)) return only(q, Math.floor(n[0] * n[1] + 1e-9) + 1); return only(q, n[0] * (1 - n[1]) * (1 - n[2])); },
  "8.3.3": (q, t, n) => only(q, /week/.test(t) ? n[0] - n[1] * n[2] - n[3] * n[4] : n[0] - n[1] * n[2] - n[3] * n[4]),
  "8.4.1": (q, t) => fitQ(q, t),
  "8.4.2": (q, _t, n) => only(q, ((n[0] - n[2]) * (n[1] - n[3])) / (n[0] * n[1])),
  "8.5.1": (q, t, n) => { if (/same product|equal to/.test(t)) return pred(q, (o) => eq(ev(o), n[0] * n[1])); const [f, h] = /^Mult/.test(t) ? [n[1], n[0]] : n; return only(q, h - f * h); },
  "8.5.2": (q, _t, n) => only(q, n[0] * n[1] * (1 - n[2])),
  "8.5.3": (q, _t, n) => only(q, (n[1] / n[0]) * n[2]),
  "8.5.4": (q, t) => fitQ(q, t),
  "8.6.1": (q, t, n) => {
    if (q.pic) return only(q, 1 - (g(q).a * g(q).b) / (g(q).n * g(q).m));
    if (/^A rect/.test(t)) { expect(isInt(n[0] / n[2]) && isInt(n[1] / n[3])).toBe(true); return only(q, n[0] * n[1] - n[4] * n[2] * n[3]); }
    const k = /^Each/.test(t) ? n[2] : n[0], [a, b] = /^Each/.test(t) ? n : n.slice(1); return only(q, k * a * b);
  },
  "8.6.2": (q, t, n) => /calculation/.test(t) ? pred(q, (o) => exprs(o).length === 1 && / × /.test(o) && eq(ev(o), n[0] * n[1])) : only(q, n[0] * (n[1] - n[2])),
  "8.6.3": (q, t, n) => { if (/painted|cuts/.test(t)) return only(q, n[0] * n[1] * n[2]); if (n.length === 1) return pred(q, (o) => eq(V(o) ** 2, n[0])); return only(q, n[0] ** 2 / n[1]); },
  "8.7.1": (q, _t, n) => { const r = n.map(Math.round); n.forEach((x, i) => expect(Math.abs(x - r[i])).toBeLessThan(0.13)); return only(q, r[0] * r[1] - r[2] * r[3]); },
  "8.7.2": (q, t, n) => { if (/four parts/.test(t)) { const [a, b] = [Math.floor(n[0]), Math.floor(n[1])], k = [a * b, a * (n[1] - b), (n[0] - a) * b, (n[0] - a) * (n[1] - b)].sort((x, y) => x - y); return pred(q, (o) => { const l = nums(o).sort((x, y) => x - y); return l.length === 4 && l.every((x, i) => eq(x, k[i])); }); } return only(q, n[0] * n[1] - n[2] * n[3]); },
  "8.7.3": (q, t, n) => { const w = /one (half|third|fourth|fifth)/.exec(t); if (w) return only(q, n[0] * W[w[1]]); expect(n[0]).toBe(n[1]); return only(q, (n[2] - n[0]) * n[0]); },
  "8.7.4": (q, t, n) => { const f = n.filter((x) => !isInt(x)); expect(f.length, t).toBe(2); return only(q, 4 - f[0] * f[1]); },
  "8.7.5": (q, _t, n) => { if (q.pic) { const p = g(q); expect(p.m).toBe(1); return only(q, p.a * p.b); } const x = n[0] * n[1]; return only(q, Math.ceil(x) - x); },
  "8.7.6": (q, _t, n) => { const [k, x, j, y] = n.slice(-5).length === 5 ? n.slice(1) : n; return only(q, k * x - j * y); },
  "8.8.1": (q, t) => { const c = nums(t)[0]; return only(q, exprs(t).filter((e) => ev(e) > c + 1e-9).length); },
  "8.8.2": (q, t, n) => { if (/greatest/.test(t)) return pred(q, (o) => [q.answer, ...q.wrong.map((w) => w.option)].every((x) => ev(x) <= ev(o))); const w = (s: string) => (/three times/.test(s) ? 3 : /two times/.test(s) ? 2 : 1), m = n[0], [a, b] = t.replace(/^.*Which product/, "").split(/, but| and /), lo = w(a) * m, hi = w(b) * m; expect(n.every((x) => x === m)).toBe(true); expect(hi).toBeGreaterThan(lo); return pred(q, (o) => ev(o) > lo + 1e-9 && ev(o) < hi - 1e-9); },
  "8.9.1": (q, _t, n) => only(q, n[0] * n[1] + n[2] * n[3]),
  "8.9.2": (q, t, n) => { if (/missing|still buy/.test(t)) return only(q, /^One/.test(t) ? n[0] * n[1] - n[2] : n[1] * n[2] - n[0]); return only(q, n[2] * (n[0] - n[1])); },
};
export const checkExtra8 = checker(X);
