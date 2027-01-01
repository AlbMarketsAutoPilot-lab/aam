// Algebra 1 Topic 9: the extra hard questions (src/math/alg1/extra09.ts), worked out again from their text, table and graph.
import type { Question } from "../../src/math/course";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, SV } from "../g6/num";
import { clean, val } from "./check06";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(a), Math.abs(b)), span = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i), N = "(−?[\\d,]+)";
const get = (t: string, re: string) => { const m = new RegExp(re).exec(t); if (!m) throw new Error(`${re}: ${t}`); return m.slice(1).map((x) => (x && /^−?[\d,]+$/.test(x) ? SV(x) : NaN)); };
const eqn = (t: string, re: RegExp) => { const m = re.exec(t); if (!m) throw new Error(`${re}: ${t}`); return clean(m[1]).split(" = "); };
/** a x² + b x + c through three values */
const abc = (f: (x: number) => number) => { const c = f(0), a = (f(1) + f(-1)) / 2 - c; return [a, f(1) - a - c, c]; };
const roots = (f: (x: number) => number) => { const [a, b, c] = abc(f), D = b * b - 4 * a * c; return D < -1e-9 ? [] : [(-b - Math.sqrt(Math.max(D, 0))) / (2 * a), (-b + Math.sqrt(Math.max(D, 0))) / (2 * a)]; };
/** the other solution: both must solve the equation, and the option is not the known one */
const other = (q: Question, f: (x: number) => number, p: number) => { if (Math.abs(f(p)) > 1e-6) throw new Error(`${q.question}: ${p} does not fit`); return pred(q, (o) => !near(SV(o), p) && Math.abs(f(SV(o))) < 1e-6); };
/** the integer k that makes f zero (f is linear in k) */
const lin = (f: (k: number) => number) => -f(0) / (f(1) - f(0));

export const X: Checks = {
  "9.1.1": (q, t) => { const [e] = eqn(t, /solution of (.+?), the one/), [y] = [eqn(t, /table is for y = (.+?)\. What/)[0]], rows = (q.pic as unknown as { rows: string[][] }).rows.map((l) => l.map(SV)), f = (x: number) => val(e, { x }); rows[0].forEach((x, i) => { if (!near(val(y, { x }), rows[1][i])) throw new Error("table"); }); const [a, b] = roots(f), inn = [a, b].filter((x) => rows[0].includes(x)); if (inn.length !== 1) throw new Error("in the table"); return other(q, f, inn[0]); },
  "9.1.2": (q, t) => { const [p, d] = get(t, `product ${N}, and one is ${N} greater`), x = (-d + Math.sqrt(d * d + 4 * p)) / 2, w = t.includes("smaller one") ? x : x + d; return only(q, Math.round(w * 10) / 10); },
  "9.2.1": (q, t) => { const [e] = eqn(t, /solution of (.+?) is x/), [p] = get(t, `is x = ${N}\\.`), k = lin((i) => val(e, { x: p, k: i })); return other(q, (x) => val(e, { x, k }), p); },
  "9.2.2": (q, t) => { const [e] = eqn(t, /solutions of (.+?) have the/), m = /the (sum|product) (\S+)\. What/.exec(t)!; return pred(q, (o) => { const [a, b] = roots((x) => val(e, { x, k: SV(o) })); return near(m[1] === "sum" ? a + b : a * b, SV(m[2])); }); },
  "9.2.3": (q, t) => { const [a, b, m, v, n] = get(t, `zeros ${N} and ${N}, and f\\(${N}\\) = ${N}\\. What is f\\(${N}\\)`), g = (x: number) => (x - a) * (x - b); return onlyS(q, (v / g(m)) * g(n)); },
  "9.3.1": (q, t) => { const m = /√\(k([a-z])\^\(m\)\) = (.+?) for positive/.exec(clean(t))!, f = (x: number) => val(m[2], { [m[1]]: x }), k = f(1) ** 2, e = Math.log2(f(2) ** 2 / k); return only(q, Math.round(k) + Math.round(e)); },
  "9.3.2": (q, t) => { const [l, r] = eqn(t, /^(.+?)\. What is k/); return pred(q, (o) => near(val(l, { k: SV(o) }), val(r, {}))); },
  "9.3.3": (q, t) => { const [l] = eqn(t, /^(.+?)\. What is n/); return pred(q, (o) => near(val(l, {}), Math.sqrt(SV(o)))); },
  "9.4.1": (q, t) => { const [l, r] = eqn(t, /solutions of (.+?) are/), [d] = get(t, `are ${N} apart`); return pred(q, (o) => { const s = roots((x) => val(l, { x, k: SV(o) }) - val(r, {})); return s.length === 2 && near(Math.abs(s[1] - s[0]), d); }); },
  "9.5.1": (q, t) => { const e = clean(/f\(x\) = (.+?) is /.exec(t)![1]), [m] = get(t, `[0-9] is ${N}, and b`), s = t.includes("b is negative") ? -1 : 1; return pred(q, (o) => { const b = SV(o); return b * s > 0 && near(val(e, { x: -b / 2, b }), m); }); },
  "9.5.2": (q, t) => { const m = /are (\S+) ± √(\d+)\./.exec(clean(t))!, h = SV(m[1]); return onlyS(q, -2 * h + h * h - +m[2]); },
  "9.5.3": (q, t) => { const [d] = get(t, `c is ${N} greater`), s = t.includes("b is negative") ? -1 : 1, ok = span(1, 400).filter((n) => near((n * n) / 4 - s * n, d)); if (ok.length !== 1) throw new Error(t); return onlyS(q, t.includes("What is b") ? s * ok[0] : ok[0] ** 2 / 4); },
  "9.6.1": (q, t) => { const [l] = eqn(t, /solutions of (.+?) are/), m = /are \((\S+) ± √(\d+)\)\/(\d+)\./.exec(clean(t))!, z = [1, -1].map((s) => (SV(m[1]) + s * Math.sqrt(+m[2])) / +m[3]); return pred(q, (o) => z.every((x) => Math.abs(val(l, { x, c: SV(o) })) < 1e-6)); },
  "9.6.2": (q, t) => { const [l] = eqn(t, /and (.+?) has exactly/); return pred(q, (o) => { const k = SV(o), [a, b, c] = abc((x) => val(l, { x, k })); return k > 0 && near(b * b, 4 * a * c); }); },
  "9.6.3": (q, t) => { const [p, a] = get(t, `fence of ${N} \\S+ goes .* area is ${N} square`), lg = t.includes("longer"); return pred(q, (o) => { const x = SV(o), y = p / 2 - x; return y > 0 && near(x * y, a) && (lg ? x > y : x < y); }); },
  "9.7.1": (q, t) => { const [y] = get(t, `line y = ${N} meets`), p = q.pic as unknown as { crv: [number, number][][]; y: [number, number] }, c = p.crv[0].filter(([, b]) => b > p.y[0] && b < p.y[1]), u = c[0], v = c[Math.floor(c.length / 2)], w = c[c.length - 1]; const f = (x: number) => (u[1] * (x - v[0]) * (x - w[0])) / ((u[0] - v[0]) * (u[0] - w[0])) + (v[1] * (x - u[0]) * (x - w[0])) / ((v[0] - u[0]) * (v[0] - w[0])) + (w[1] * (x - u[0]) * (x - v[0])) / ((w[0] - u[0]) * (w[0] - v[0])), [a, b] = roots((x) => f(x) - y); if (y > p.y[0] && y < p.y[1]) throw new Error("in the picture"); return only(q, Math.round(Math.abs(b - a) * 100) / 100); },
  "9.7.2": (q, t) => { const m = /parabola y = (.+?) and the line y = (.+?) meet at x = (\S+)\. At/.exec(clean(t))!, p = SV(m[3]), c = lin((i) => val(m[1], { x: p, c: i }) - val(m[2], { x: p })); return other(q, (x) => val(m[1], { x, c }) - val(m[2], { x }), p); },
};
