// Algebra 1 Topic 8: the extra hard questions (src/math/alg1/extra08.ts), worked out again from their text.
import type { Question } from "../../src/math/course";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, SV } from "../g6/num";
import { clean, val } from "./check06";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b)), span = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i), N = "(−?[\\d,]+)";
const get = (t: string, re: string) => { const m = new RegExp(re).exec(t); if (!m) throw new Error(`${re}: ${t}`); return m.slice(1).map((x) => (x && /^−?[\d,]+$/.test(x) ? SV(x) : NaN)); };
/** the parabola through three points */
const par = (P: [number, number][]) => (x: number) => P.reduce((s, [a, y], i) => s + y * P.reduce((p, [b], j) => (j === i ? p : (p * (x - b)) / (a - b)), 1), 0);
/** least and greatest value on a fine net of numbers */
const ext = (f: (x: number) => number, a: number, b: number) => { const l = span(0, 2 * Math.round(b - a)).map((i) => f(a + i / 2)); return [Math.min(...l), Math.max(...l)]; };
const body = (t: string, name = "f\\(x\\)") => clean(new RegExp(`${name} = ([^.]+?)(?: is | has | and its|\\. | meters| feet|$)`).exec(t)![1]);

export const X: Checks = {
  "8.1.1": (q, t) => { const [a, b, z] = get(t, `f\\(${N}\\) = f\\(${N}\\)\\. One zero of f is x = ${N}`); return pred(q, (o) => { const w = SV(o); if (near(w, z)) return false; return near((a - z) * (a - w), (b - z) * (b - w)); }); },
  "8.1.2": (q, t) => { const [h, k, s, lo, hi] = get(t, `vertex \\(${N}, ${N}\\)\\. It goes from x = ${N} to x = n.*range is ${N} ≤ y ≤ ${N}\\.`), e = near(k, lo) ? hi : lo, f = (x: number) => k + ((e - k) * (x - h) ** 2) / (s - h) ** 2, ok = span(s + 1, 60).filter((n) => { const [a, b] = ext(f, s, n); return near(a, lo) && near(b, hi); }); return t.includes("How many") ? only(q, ok.length) : onlyS(q, Math.max(...ok)); },
  "8.2.1": (q, t) => { const a = /factor (\d+)/.exec(t), [p, v, w] = get(t, `through \\(${N}, ${N}\\) and \\(${N},`), k = v - (a ? +a[1] : 1) * ((w - p) / 2) ** 2; if (k > 0 !== / up\?/.test(t) || (p + w > 0) !== t.includes("moved right")) throw new Error(t); return only(q, Math.abs(k)); },
  "8.2.2": (q, t) => { const e = body(t), f = (x: number) => val(e, { x }), [p, r] = get(t, `x = ${N} and x = ${N}`), h = (p + r) / 2; if (!near(f(h + 1), f(h - 1))) throw new Error("vertex"); return only(q, (Math.abs(f(p) - f(h)) * (r - p)) / 2); },
  "8.2.3": (q, t) => { const [k, p, r, v, x] = get(t, `value of a quadratic function f is ${N}, and f\\(${N}\\) = f\\(${N}\\) = ${N}\\. What is f\\(${N}\\)`), f = par([[p, v], [r, v], [(p + r) / 2, k]]); if (v > k !== t.includes("least")) throw new Error(t); return onlyS(q, f(x)); },
  "8.2.4": (q, t) => { const [v, a, m] = get(t, `value of f is ${N}\\. The \\w+ value of g\\(x\\) = ${N}f\\(x [+−] \\d+\\) \\+ c is ${N}`), w = [...t.matchAll(/(least|greatest) value/g)].map((x) => x[1]); if ((w[0] === w[1]) !== a > 0) throw new Error(t); return pred(q, (o) => near(a * v + SV(o), m)); },
  "8.3.1": (q, t) => { const e = body(t), [h] = get(t, `symmetry x = ${N}`), b = span(-200, 200).filter((i) => near(val(e, { x: h + 1, b: i }), val(e, { x: h - 1, b: i }))); if (b.length !== 1) throw new Error(t); return onlyS(q, val(e, { x: h, b: b[0] })); },
  "8.3.2": (q, t) => { const [p, r, m] = get(t, `zeros ${N} and ${N}\\. Its \\w+ value is ${N}`); if (m < 0 !== t.includes("least")) throw new Error(t); return onlyS(q, par([[p, 0], [r, 0], [(p + r) / 2, m]])(0)); },
  "8.3.3": (q, t) => { const e = body(t), [a, b] = get(t, `${N} ≤ x ≤ ${N}`), [lo, hi] = ext((x) => val(e, { x }), a, b); return only(q, hi - lo + 1); },
  "8.4.1": (q, t) => {
    if (t.includes("seconds")) { const e = body(t, "h\\(t\\)"), l = span(0, 40).map((i) => val(e, { t: i / 2 })), m = Math.max(...l); return only(q, t.includes("greatest height") ? m : m - l[0]); }
    const [n, p, k] = get(t, `sells ${N} .*? at \\$${N} each\\. For each \\$1 less, it sells ${N} more`), E = (c: number) => c * (n + k * (p - c)), best = span(1, p).sort((a, b) => E(b) - E(a)); if (near(E(best[0]), E(best[1]))) throw new Error("two prices"); return only(q, best[0]);
  },
  "8.5.1": (q, t) => { const [a, b, n] = get(t, `f\\(0\\) = g\\(0\\) = ${N} and f\\(1\\) = g\\(1\\) = ${N}\\. What is g\\(${N}\\)`); return onlyS(q, a * (b / a) ** n - (a + n * (b - a))); },
  "8.5.2": (q, t) => { const m = get(t, `From x = ${N} to`)[0], R = get(t, `is ${N}, and n is`)[0], e = body(t), f = (x: number) => val(e, { x }); return pred(q, (o) => near((f(SV(o)) - f(m)) / (SV(o) - m), R)); },
  "8.5.3": (q, t) => { const [a, b, d, s] = get(t, `f\\(0\\) = ${N}, f\\(1\\) = ${N} and f\\(3\\) = ${N}\\. Its second differences are all ${N}`), f = par([[0, a], [1, b], [3, d]]); if (!near(f(2) - 2 * b + a, s)) throw new Error("second differences"); return onlyS(q, f(2)); },
  "8.5.4": (q, t) => { const [b, x, y, e, n] = get(t, `y = a × (\\d+)\\^\\(x\\)\\. The point \\(${N}, ${N}\\) of the data has the residual ${N}\\. What does the curve predict for x = ${N}`); return onlyS(q, (y - e) * b ** (n - x)); },
};
export type { Question };
