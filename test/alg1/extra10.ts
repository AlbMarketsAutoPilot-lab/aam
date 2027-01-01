// Algebra 1 Topic 10: the extra hard questions (src/math/alg1/extra10.ts), worked out again from their text and graph.
import type { Question } from "../../src/math/course";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, SV } from "../g6/num";
import { clean, val } from "./check06";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-6 * Math.max(1, Math.abs(a), Math.abs(b)), N = "(−?[\\d,]+)";
const get = (t: string, re: string) => { const m = new RegExp(re).exec(t); if (!m) throw new Error(`${re}: ${t}`); return m.slice(1).map((x) => (x && /^−?[\d,]+$/.test(x) ? SV(x) : NaN)); };
const rule = (t: string, re: RegExp) => { const m = re.exec(t); if (!m) throw new Error(`${re}: ${t}`); return clean(m[1]); };
const crv = (q: Question) => (q.pic as unknown as { crv: [number, number][][] }).crv[0];
/** the vertex of a quadratic function */
const ver = (f: (x: number) => number) => { const c = f(0), a = (f(1) + f(-1)) / 2 - c, b = f(1) - a - c, x = -b / (2 * a); return [x, f(x)]; };

export const X: Checks = {
  "10.1.1": (q, t) => { const [h, k, p, y, v] = get(t, `starts at \\(${N}, ${N}\\) and goes through \\(${N}, ${N}\\)\\. At which x is f\\(x\\) = ${N}`), a = (y - k) / Math.sqrt(p - h); return pred(q, (o) => near(a * Math.sqrt(SV(o) - h) + k, v)); },
  "10.1.2": (q, t) => { const e = rule(t, /f\(x\) = (.+?) has the domain/), [p, c, n] = get(t, `domain x [≥≤] ${N} and the range y [≥≤] ${N}\\. What is f\\(${N}\\)`), m = /√\((−?\d+)x/.exec(e)!, b = -SV(m[1]) * p; if (t.includes("x ≥") !== SV(m[1]) > 0 || t.includes("y ≥") !== !e.startsWith("−")) throw new Error(t); return onlyS(q, val(e, { x: n, b, c })); },
  "10.1.3": (q, t) => { const a = get(t, `g\\(x\\) = ${N}f\\(x\\) \\+ c`)[0], [B] = get(t, `range y [≥≤] ${N}\\.`), [x0, k] = (q.pic as unknown as { pts: [number, number][] }).pts[0], c = crv(q), up = c.every((p) => p[1] >= k - 1e-6); if (!c.some((p) => near(p[0], x0) && near(p[1], k)) || (!up && !c.every((p) => p[1] <= k + 1e-6)) || t.includes("y ≥") !== a > 0 === up) throw new Error("start"); return pred(q, (o) => near(a * k + SV(o), B)); },
  "10.1.4": (q, t) => { const [p, x, a, , s, b] = get(t, `From x = ${N} to x = ${N}, .*? is ${N}\\. From x = ${N} to x = ${N}, it is ${N}\\.`); return onlyS(q, (a * (x - p) + b * (s - x)) / (s - p)); },
  "10.2.1": (q, t) => { const [a, b] = get(t, `^∛${N} [+−] ∛${N} = `), s = / − ∛/.test(t) ? -1 : 1; return only(q, Math.round((Math.cbrt(a) + s * Math.cbrt(b)) ** 3)); },
  "10.2.2": (q, t) => { const [h, k, p, y] = get(t, `middle at \\(${N}, ${N}\\) and goes through \\(${N}, ${N}\\)`), a = (y - k) / Math.cbrt(p - h); return pred(q, (o) => Math.abs(a * Math.cbrt(SV(o) - h) + k) < 1e-6); },
  "10.3.1": (q, t) => { const [k, u, v, n] = get(t, `range y [<>] ${N}\\. f\\(0\\) = ${N} and f\\(1\\) = ${N}\\. What is f\\(${N}\\)`), a = u - k, b = (v - k) / a; if (t.includes("y >") !== a > 0) throw new Error(t); return onlyS(q, a * b ** n + k); },
  "10.4.1": (q, t) => { const [f, g] = [rule(t, /f\(x\) = (.+?) moves to/), rule(t, /g\(x\) = (.+?)\. How/)].map((e) => ver((x) => val(e, { x }))), d = /move (\w+)\?/.exec(t)![1], w = { up: g[1] - f[1], down: f[1] - g[1], right: g[0] - f[0], left: f[0] - g[0] }[d]!; return only(q, w); },
  "10.5.1": (q, t) => { const e = rule(t, /f\(x\) = (.+?), and g/), [n] = get(t, `What is f\\(${N}\\)`), f = (x: number) => val(e, { x }); return onlyS(q, / \+ g\(\d+\)\?/.test(t) ? f(n) - f(-n) : f(n) + f(-n)); },
  "10.5.2": (q, t) => { const [T] = get(t, `area ${N}\\.`), m = /g\(x\) = (\d+)f\((?:x\/(\d+)|(\d+)x)\)/.exec(t)!; return only(q, T * +m[1] * (m[2] ? +m[2] : 1 / +m[3])); },
  "10.5.3": (q, t) => { const m = /moved (\d+) (up|down), then stretched vertically by the factor (\d+)(, then reflected over the x-axis)? and at last moved (\d+) (up|down)\. Now it goes through \(\S+, (\S+)\)\./.exec(t)!; return pred(q, (o) => near((m[4] ? -1 : 1) * +m[3] * (SV(o) + (m[2] === "up" ? 1 : -1) * +m[1]) + (m[6] === "up" ? 1 : -1) * +m[5], SV(m[7]))); },
  "10.6.1": (q, t) => { const a = rule(t, /\(f \+ g\)\(x\) = (.+?) and/), b = rule(t, /\(f − g\)\(x\) = (.+?)\. What/), m = /What is (f|g)\((\d+)\)/.exec(t)!, x = +m[2]; return onlyS(q, (val(a, { x }) + (m[1] === "f" ? 1 : -1) * val(b, { x })) / 2); },
  "10.6.2": (q, t) => { const f = rule(t, /f\(x\) = (.+?) and g/), g = rule(t, /g\(x\) = (.+?), and \(f/), [m, v, n] = get(t, `\\(f · g\\)\\(${N}\\) = ${N}\\. What is \\(f · g\\)\\(${N}\\)`), F = (x: number, k: number) => val(f, { x, k }) * val(g, { x }), k = (v - F(m, 0)) / (F(m, 1) - F(m, 0)); return onlyS(q, Math.round(F(n, k) * 1e6) / 1e6); },
  "10.7.1": (q, t) => { const [a, p, b, r, v] = get(t, `f⁻¹\\(${N}\\) = ${N} and f⁻¹\\(${N}\\) = ${N}\\. What is f⁻¹\\(${N}\\)`); return pred(q, (o) => near((SV(o) - p) * (b - a), (v - a) * (r - p))); },
  "10.7.2": (q, t) => { const [b] = get(t.replace(/([+−]) (\d+) and f/, "$1$2 and f").replace("+", ""), `kx ${N} and f`), [v, p, w] = get(t, `f⁻¹\\(${N}\\) = ${N}\\. What is f⁻¹\\(${N}\\)`); return pred(q, (o) => near(((v - b) / p) * SV(o) + b, w)); },
  "10.7.3": (q, t) => { const [y] = get(t, `f⁻¹\\(${N}\\)`), c = crv(q), i = Math.floor(c.length / 2), [u, v, w] = [c[1], c[i], c[c.length - 2]], f = (x: number) => [[u, v, w], [v, u, w], [w, u, v]].reduce((s, [a, b, d]) => s + (a[1] * (x - b[0]) * (x - d[0])) / ((a[0] - b[0]) * (a[0] - d[0])), 0), [h] = ver(f), right = c.every((p) => p[0] > h - 0.01); if (!right && !c.every((p) => p[0] < h + 0.01)) throw new Error("half"); return pred(q, (o) => Math.abs(f(SV(o)) - y) < 1e-2 && (right ? SV(o) > h : SV(o) < h)); },
};
