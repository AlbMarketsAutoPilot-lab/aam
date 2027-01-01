// The extra questions of Algebra 2 Topic 7, worked out again from their words (see check07.ts for the reader of expressions with angles).
import { expect } from "vitest";
import type { Checks } from "../g5/kit";
import type { Row } from "./kit";
import { abs, ev, ext, first, fun, FN, isF, isV, MO, mu, near, NTH, PI, pts, QU, quad, rat, ref, rtri, run7, sameF, sides, swap, SX, SY, table, TR, turns, zero } from "./check07";

/** all places between 0 and X where f is 0 and changes its sign */
const roots = (f: (x: number) => number, X: number) => { const n = 9973, l: number[] = []; for (let i = 0; i < n; i++) { let a = (i * X) / n, b = ((i + 1) * X) / n; if (f(a) * f(b) >= 0) continue; for (let k = 0; k < 60; k++) { const c = (a + b) / 2; if (f(a) * f(c) <= 0) b = c; else a = c; } l.push(a); } return l; };
const T: Record<string, Row[]> = {
  "7.1.1": [[new RegExp(`sin A = (\\S+)\\. .*${TR} B[?.]$`), (m) => isV(rat(m[2], swap(sides.sin(mu(m[1])))))]],
  "7.1.2": [[/ground, (\d+) .* is (\d+)°, .* is (\d+)°\. /, (m, _, t) => { const g = table(t); return isV(+m[1] * (g[`tan${m[3]}`] - g[`tan${m[2]}`]), 1e-6); }]],
  "7.1.3": [[/dashed line/, (_, q) => { const p = rtri(q); expect(p.s2).toBe("x"); return isV((mu(p.s!) * Math.sin(mu(p.A!))) / Math.sin(mu(p.A2!))); }]],
  "7.1.4": [[new RegExp(`^θ is an acute angle, and ${TR} θ = (\\S+)\\. .*?${TR} θ \\+ ${TR} θ[?.]$`), (m) => { const s = sides[m[1]](mu(m[2])); return isV(rat(m[3], s) + rat(m[4], s)); }]],
  "7.2.1": [[/angle A has (\S+) radians\. Angle B is (\d+°) greater than angle C/, (m) => { const v = (PI - mu(m[1]) + mu(m[2])) / 2; return (o) => !o.includes("°") && near(ev(o), v); }]],
  "7.2.2": [[/radius of (\d+) \w+\. Its angle is (\S+)\. /, (m) => isV(+m[1] * (2 + mu(m[2])))]],
  "7.2.3": [[/^How many angles between (\S+) and (\S+) are coterminal with (\S+)\? /, (m) => { const lo = mu(m[1]), up = mu(m[2]), a = mu(m[3]); let n = 0; for (let k = -40; k <= 40; k++) { const x = a + 2 * PI * k; expect(near(x, lo, 1e-9) || near(x, up, 1e-9), "not on an end").toBe(false); if (x > lo && x < up) n++; } return isV(n); }]],
  "7.2.4": [[/ends in Quadrant (\w+)\. It is (\d+) times as large/, (m) => (o) => { const v = ev(o); return v > 0 && v < 2 * PI && quad(v) === QU[m[1]] && near(v, +m[2] * ref(v)); }]],
  "7.3.1": [[/^θ ends in Quadrant (\w+), and (sin|cos) θ = (\S+)\. .*(sin|cos)\(θ [+−] π\)[?.]$/, (m) => { const n = QU[m[1]], c = mu(m[3]), d = Math.sqrt(1 - c * c), y = m[2] === "sin" ? c : SY[n] * d, x = m[2] === "cos" ? c : SX[n] * d; expect(Math.sign(y) === SY[n] && Math.sign(x) === SX[n]).toBe(true); return isV(m[4] === "sin" ? -y : -x); }]],
  "7.3.2": [[/^(.+) = 0, and θ is between 0 and 2π\. /, (m) => { const f = fun(m[1]), n = Array.from({ length: 24 }, (_, i) => (i * PI) / 12).filter((a) => abs(f(a)) < 1e-9).length; expect(n).toBe(2); return (o) => { const l = o.split(" and ").map((x) => mu(x)); return l.length === 2 && l[0] !== l[1] && l.every((a) => a >= 0 && a < 2 * PI && abs(f(a)) < 1e-9); }; }]],
  "7.3.3": [[new RegExp(`^${TR} θ = (\\S+), and ${TR} θ is (positive|negative)\\. .*${TR} θ[?.]$`), (m) => { const p = mu(m[2]), s = sides[m[1]](abs(p)), l = [1, 2, 3, 4].map((n) => ({ o: SY[n] * s.o, a: SX[n] * s.a, h: s.h })).filter((t) => near(rat(m[1], t), p) && rat(m[3], t) > 0 === (m[4] === "positive")); expect(l.length).toBe(1); return isV(rat(m[5], l[0])); }]],
  "7.4.1": [[/graph is (\(.+?\))\. .*f\((.+)\)[?.]$/, (m) => { const [[x, a]] = pts(m[1]); return isV(a * Math.sin((PI / 2 / x) * mu(m[2]))); }]],
  "7.4.2": [[/goes through (\(.+?\)), .* at x = (\S+)\. .*f\((.+)\)[?.]$/, (m) => { const [[, a]] = pts(m[1]); return isV(a * Math.cos((PI / 2 / mu(m[2])) * mu(m[3]))); }]],
  "7.4.3": [[/^The graph of (y = .+?) is moved to the (left|right) until it (?:is the graph of (y = .+?)|lies exactly on its old place again)\. /, (m) => { const f = fun(m[1]), g = m[3] ? fun(m[3]) : f, s = m[2] === "left" ? 1 : -1, ok = (t: number) => sameF(g, (x) => f(x + s * t)); return (o) => { const t = ev(o); return t > 0 && ok(t) && ![2, 3, 4, 5, 6, 7].some((k) => ok(t / k)); }; }]],
  "7.4.4": [[/^(?:How many solutions does )?(.+?) = (−?\d+)(?::| have).*x = 0 and x = ([^?]+)\?$/, (m) => { const f = fun(m[1]), c = mu(m[2]), X = mu(m[3]), [lo, hi] = ext(f); if (c > hi + 1e-3 || c < lo - 1e-3) return isV(0); const edge = abs(c - hi) < 1e-3 || abs(c - lo) < 1e-3; return isV(edge ? turns((x) => f(x) - c * 0.999, 0, X) / 2 : turns((x) => f(x) - c, 0, X)); }]],
  "7.4.5": [[/^(.+?) = (−?\d+) has several solutions between x = 0 and x = ([^?.]+)\. /, (m) => { const f = fun(m[1]), c = mu(m[2]); return isV(roots((x) => f(x) - c, mu(m[3])).reduce((a, b) => a + b, 0), 1e-6); }]],
  "7.4.6": [[/^The graphs of (y = .+?) and (y = .+?) meet many times\. .* (first|second|third) (?:time|meeting point)\?$/, (m) => { const f = fun(m[1]), g = fun(m[2]); return zero((x) => f(x) - g(x), NTH[m[3]]); }]],
  "7.4.7": [[/its (highest|lowest) value, (\d+) \w+\. After (\S+) seconds?, it comes to its (?:highest|lowest) value, (\d+) \w+, .*after (\S+) seconds?, in/, (m) => { const a = (+m[2] - +m[4]) / 2, k = (+m[2] + +m[4]) / 2; expect(a > 0).toBe(m[1] === "highest"); return isV(a * Math.cos((PI / mu(m[3])) * mu(m[5])) + k); }]],
  "7.4.8": [[/^(sin|cos) x = (\S+)\. [^\n]*\n(.+)$/, (m) => { const v = mu(m[2]), x = m[1] === "sin" ? Math.asin(v) : Math.acos(v), y = m[1] === "sin" ? PI - x : -x, a = mu(m[3], { x }); expect(near(a, mu(m[3], { x: y }))).toBe(true); return isV(a); }]],
  "7.5.1": [[/asymptotes x = (\S+) and x = (\S+)\. It goes through (\(.+?\))\. .*f\((.+)\)[?.]$/, (m) => { const b = PI / (mu(m[2]) - mu(m[1])), [[x, y]] = pts(m[3]), a = y / Math.tan(b * x); return isV(a * FN.tan(b * mu(m[4])), 1e-6); }]],
  "7.6.1": [[/^(y = .+?)\. .*first (highest|lowest) point/, (m) => first(fun(m[1]), m[2] === "highest")]],
  "7.6.2": [[/highest point at (\(.+?\))\. The next lowest point to the right is (\(.+?\))\. /, (m) => { const [[x, y]] = pts(m[1]), [[u, v]] = pts(m[2]); return isF((t) => ((y - v) / 2) * Math.cos((PI / (u - x)) * (t - x)) + (y + v) / 2); }]],
  "7.6.3": [[/D\(t\) = (.+?) gives .* (\d+) hours of daylight/, (m) => { const l = MO.filter((_, i) => near(mu(m[1], { t: i + 1 }), +m[2])); expect(l.length).toBe(2); return (o) => o === l.join(" and "); }]],
};
export const X: Checks = Object.fromEntries(Object.entries(T).map(([id, rows]) => [id, (q) => { const r = run7(rows, q); expect(r, `an extra question this test does not know: ${q.question}`).not.toBeNull(); return r!; }]));
