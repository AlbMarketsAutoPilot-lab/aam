// The extra hard questions of Algebra 2 Topic 4, worked out again from their words (the helpers are in check04.ts).
import { expect } from "vitest";
import type { Checks } from "../g5/kit";
import { divide, ev, isPol, linear, poly } from "./check03";
import { atR, eqR, low, rat, type Rat } from "./check04";
import { abs, is, must, re, type Row, run } from "./kit";

const T: Record<string, Row[]> = {
  "4.1.1": [[/^(\d+) equal .+ in (\d+) hours\. Today all \1 start together, but after (\d+) hours?, (\d+) of them stops?\. How (?:long|many hours) does the whole job take today\?$/, (m) => { const [n, t, a, k] = m.slice(1, 5).map(Number); expect(a < t && k < n, m[0]).toBe(true); return is(a + (n * t - n * a) / (n - k)); }]],
  "4.2.1": [[re("asymptotes x = # and y = #, and it goes through \\(#, #\\)\\. (?:What is|Find) f\\(#\\)[?.]$"), (m) => { const [p, h, u, v, w] = m.slice(1, 6).map((x) => must(x)), b = linear((k) => (h * u + k) / (u - p) - v, m[0]); return is((h * w + b) / (w - p)); }]],
  "4.3.1": [[/^For one number k, \((.+)\)\/\((.+)\) can be simplified to a polynomial\. /, (m) => { const d = poly(m[2]); expect(d.length === 2 && d[1] === 1, m[0]).toBe(true); const k = linear((v) => ev(poly(m[1], "x", { k: v }), -d[0]), m[0]), [q, r] = divide(poly(m[1], "x", { k }), d); expect(abs(r[0]) < 1e-6, m[0]).toBe(true); return isPol(q); }]],
  "4.3.2": [[/^You divide an expression by (.+)\. Then you multiply by (.+) and get (.+)\. (?:What was the first expression|Which expression did you begin with)\?$/, (m, q) => { const e: Rat = rat(`((${m[3]}) ÷ (${m[2]})) × (${m[1]})`); low(q.answer); return (o) => eqR(rat(o), e); }]],
  "4.4.1": [[/^(.+) = A\/(\(.+?\)) \+ B\/(\(.+?\)) for every x that is allowed\. /, (m) => { const e = rat(m[1]); return (o) => { const l = /^A = (−?\d+) and B = (−?\d+)$/.exec(o); expect(l, o).not.toBeNull(); return eqR(rat(`(${l![1]})/${m[2]} + (${l![2]})/${m[3]}`), e); }; }]],
  "4.5.1": [[/ goes (\d+) (\w+) up a river and the same way back\. In all, that takes (\d+) hours?\. The current has a speed of (\d+) (km\/h|mph)\. /, (m) => { const d = +m[1], t = +m[3], c = +m[4], x = (d + Math.sqrt(d * d + t * t * c * c)) / t; expect(abs(d / (x - c) + d / (x + c) - t) < 1e-9 && x > c, m[0]).toBe(true); return (o) => { expect(o.endsWith(` ${m[5]}`), o).toBe(true); return is(x)(o); }; }]],
  "4.5.2": [[re("^For x = #, the value of (.+) is #\\. (?:Find|What is) its value for x = #[?.]$"), (m) => { const x = must(m[1]), v = must(m[3]), k = linear((u) => { const [n, d] = rat(m[2], "x", { k: u }); return ev(n, x) - v * ev(d, x); }, m[0]); return is(atR(rat(m[2], "x", { k }), must(m[4]))); }]],
  "4.5.3": [[re("^x \\+ y = # and xy = #\\. (?:What is|Find) the value of x/y \\+ y/x[?.] You do not need x and y\\.$"), (m) => { const s = must(m[1]), p = must(m[2]); return is((s * s - 2 * p) / p); }]],
};
export const X: Checks = Object.fromEntries(Object.entries(T).map(([id, rows]) => [id, (q) => { const r = run(rows, q); expect(r, `an extra question this test does not know: ${q.question}`).not.toBeNull(); return r!; }]));
