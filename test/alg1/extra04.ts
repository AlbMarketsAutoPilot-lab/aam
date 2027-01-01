// Algebra 1 Topic 4: the extra hard questions (src/math/alg1/extra04.ts), worked out again from their text and picture.
import type { Question } from "../../src/math/course";
import { type Checks, only, pred } from "../g5/kit";
import { onlyS, pairs, type Pt, SV } from "../g6/num";
import { ev } from "./check01";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7, NUM = (t: string) => Number(t.replace(/,/g, ""));
const lns = (q: Question, k = 0) => (q.pic as unknown as { lns: { p: [Pt, Pt]; n?: string }[] }).lns[k].p;
const mb = ([x, y]: Pt, [u, v]: Pt): [number, number] => { const m = (v - y) / (u - x); return [m, y - m * x]; };
/** the sides of an equation or inequality: left minus right */
const split = (e: string) => e.split(/ [=<>≤≥] /), sign = (e: string) => / ([=<>≤≥]) /.exec(e)![1], cl = (e: string) => e.replace(/(\d),(?=\d{3})/g, "$1");
const diff = (e: string, x: Record<string, number>) => { const [l, r] = split(cl(e)); return ev(l, x) - ev(r, x); };
const holds = (e: string, x: Record<string, number>) => { const d = diff(e, x), w = sign(e); return near(d, 0) ? "≤≥=".includes(w) : w === "<" || w === "≤" ? d < 0 : w === "=" ? false : d > 0; };
/** the lines "A: …" under the question */
const rows = (t: string) => t.split("\n").slice(1).map((l) => l.slice(3));
/** ax + by = c from an equation by trying numbers */
const abc = (e: string, more: Record<string, number> = {}) => { const g = (x: number, y: number) => diff(e, { ...more, x, y }), c = g(0, 0); return [g(1, 0) - c, g(0, 1) - c, -c]; };
const cross = (e: string, f: string, more: Record<string, number> = {}): Pt => { const [a, b, c] = abc(e, more), [p, q, s] = abc(f, more), d = a * q - b * p; return [(c * q - b * s) / d, (a * s - c * p) / d]; };
/** the value of a letter that makes both sides equal */
const find = (e: string, v: string, more: Record<string, number> = {}) => { const g = (x: number) => diff(e, { ...more, [v]: x }); return -g(0) / (g(1) - g(0)); };

export const X: Checks = {
  "4.1.1": (q, t) => { const [m, b] = mb(...lns(q, 0)), [n, d] = mb(...lns(q, 1)), k = Number(/f\(x\) = (\d)g\(x\)/.exec(t)![1]); return pred(q, (o) => near(m * SV(o) + b, k * (n * SV(o) + d))); },
  "4.1.2": (q, t) => { const m = /Line A is (.+?)\. Line B goes through \((\S+), (\S+)\) and \((\S+), k\)/.exec(t)!, [a, b, c] = abc(m[1]), [x, y, u] = m.slice(2).map(SV); if (near(a * x + b * y, c)) throw new Error("same line"); return pred(q, (o) => near(a * (u - x) + b * (SV(o) - y), 0)); },
  "4.1.3": (q, t) => { const m = /A is (\d+) \S+ higher .* After (\d+) min.* is B (\d+) /.exec(t)!.slice(1).map(Number); return only(q, m[1] + (m[2] * m[1]) / m[0]); },
  "4.1.4": (q, t) => { const [[x, y]] = pairs(t), [A, B] = rows(t); return onlyS(q, find(A, "a", { x, y }) + find(B, "b", { x, y })); },
  "4.1.5": (q, t) => { const m = /A: (.+?) and B: (.+?)\. W/.exec(t)!, go = (e: string, v: string, k: number) => { const [p, u] = lns(q, k), a = find(e, v, { x: p[0], y: p[1] }), b = find(e, v, { x: u[0], y: u[1] }), w = [p, u].filter((s) => s[v === "a" ? 0 : 1] !== 0).length; if (w === 2 && !near(a, b)) throw new Error(`${a} ${b}`); return p[v === "a" ? 0 : 1] !== 0 ? a : b; }; return onlyS(q, go(m[1], "a", 0) + go(m[2], "b", 1)); },
  "4.2.1": (q, t) => { const m = /y is (\d+) (greater|less) than x/.exec(t)!, [A, B] = rows(t), e = (m[2] === "greater" ? 1 : -1) * Number(m[1]), [x, y] = cross(A, `y = x + ${e}`.replace("+ -", "− ")); return onlyS(q, find(B, "k", { x, y })); },
  "4.2.2": (q, t) => { const m = /perimeter of (\d+) .* is (\d+) \S+ (more|less) than (\d+) times/.exec(t)!, p = Number(m[1]) / 2, e = (m[3] === "more" ? 1 : -1) * Number(m[2]), k = Number(m[4]), w = (p - e) / (k + 1); return only(q, w * (p - w)); },
  "4.2.3": (q, t) => { const [A, B] = rows(t); return pred(q, (o) => { const [a, b, c] = abc(A, { k: SV(o) }), [p, u, s] = abc(B, { k: SV(o) }); return near(a * u, b * p) && near(a * s, c * p) && near(b * s, c * u); }); },
  "4.3.1": (q, t) => { const [A, B] = rows(t), [x, y] = cross(A, B); return onlyS(q, t.includes("x + y?") ? x + y : x - y); },
  "4.3.2": (q, t) => { const [V, p, e] = /holds (\d+) .* is (\d+)% .* is (\d+)% /.exec(t)!.slice(1).map(Number); return pred(q, (o) => near(((V - SV(o)) * p) / 100 + SV(o), (V * e) / 100)); },
  "4.3.3": (q, t) => { const m = /weighs ([\d,]+) .* only (.+?) full, it weighs ([\d,]+) /.exec(t)!, f = ({ half: 1 / 2, "one third": 1 / 3, "one quarter": 1 / 4, "one fifth": 1 / 5, "two thirds": 2 / 3, "three quarters": 3 / 4 } as Record<string, number>)[m[2]]; return pred(q, (o) => near(SV(o) + (NUM(m[1]) - SV(o)) * f, NUM(m[3]))); },
  "4.3.4": (q, t) => { const m = /sum is (\d+)\. .* is (\d+) (greater|less)\./.exec(t)!, d = (m[3] === "greater" ? 1 : -1) * Number(m[2]), ok: number[] = []; for (let n = 10; n < 100; n++) { const a = Math.floor(n / 10), b = n % 10; if (a + b === Number(m[1]) && 10 * b + a - n === d) ok.push(n); } if (ok.length !== 1) throw new Error(t); return only(q, ok[0]); },
  "4.4.1": (q, t) => { const e = /line of (.+?) goes/.exec(t)![1], [p, u] = pairs(t), F = (x: number, y: number, a: number) => ev(split(e)[0], { x, y, a }), g = (a: number) => F(...p, a) - F(...u, a), a = -g(0) / (g(1) - g(0)); return onlyS(q, a + F(...p, a)); },
  "4.4.2": (q, t) => { const n = [...t.matchAll(/\d[\d,]*/g)].map((m) => NUM(m[0])), el = t.startsWith("An elevator"), [L, d, a] = n, [b, k] = el ? [n[4], n[3]] : [n[3], n[4]]; let x = 0; while ((x + 1) * a + (x + 1) * k * b + d <= L) x++; return only(q, x); },
  "4.4.3": (q, t) => { const m = /moved (\d+) to the (right|left)/.exec(t)!, h = (m[2] === "right" ? 1 : -1) * Number(m[1]), g = (q.pic as unknown as { hp: { p: [Pt, Pt]; s: number; d?: 1 }[] }).hp[0], [s, b] = mb(...g.p), c = b - s * h; return pred(q, (o) => { const w = sign(o); return w === (g.s > 0 ? (g.d ? ">" : "≥") : g.d ? "<" : "≤") && [0, 3, -7].every((x) => near(ev(split(o)[1], { x }), s * x + c)); }); },
  "4.4.4": (q, t) => { const m = /point \(k, (.+?)\) satisfies (.+?)\. What is the (least|greatest)/.exec(t)!, ok: number[] = []; for (let k = -300; k <= 300; k++) if (holds(m[2], { x: k, y: ev(m[1], { k }) })) ok.push(k); if (ok.includes(-300) === ok.includes(300) || ok.includes(-300) === (m[3] === "least")) throw new Error(t); return onlyS(q, m[3] === "least" ? ok[0] : ok[ok.length - 1]); },
  "4.4.5": (q, t) => { const m = /^(.+?) and (.+?) have/.exec(t)!, p: Pt[] = [], f = (x: number) => ev(split(m[2])[1], { x }); p.push([0, f(0)], [1, f(1)]); const g = (x: number, y: number, k: number) => ev(split(m[1])[0], { x, y, k }), c = g(0, f(0), 0), k = (c - g(1, f(1), 0)) / (g(1, f(1), 1) - g(1, f(1), 0)); for (const y of [f(2) + 1, f(2) - 1, f(2)]) if (holds(m[2], { x: 2, y }) !== holds(m[1].replace(/ c$/, ` ${String(c).replace("-", "−")}`), { x: 2, y, k })) throw new Error("another inequality"); return onlyS(q, k + c); },
  "4.5.1": (q, t) => { const r = rows(t), c = [[0, 1], [0, 2], [1, 2]].map(([i, j]) => cross(r[i], r[j])); if (!c.every(([x, y]) => r.every((e) => Math.abs(diff(e, { x, y })) < 1e-9 || holds(e, { x, y })))) throw new Error("a corner outside"); return only(q, Math.abs((c[1][0] - c[0][0]) * (c[2][1] - c[0][1]) - (c[2][0] - c[0][0]) * (c[1][1] - c[0][1])) / 2); },
  "4.5.2": (q, t) => { const r = rows(t); let n = 0; for (let x = -30; x <= 30; x++) for (let y = -30; y <= 30; y++) if (r.every((e) => holds(e, { x, y }))) n++; return only(q, n); },
};
