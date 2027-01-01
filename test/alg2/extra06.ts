// The extra questions of Algebra 2 Topic 6, worked out again from their words (see check06.ts for the reader of logarithms).
import { expect } from "vitest";
import type { Checks } from "../g5/kit";
import { is, must, pairs, run, sub, type Row } from "./kit";
import { add, DOMAIN, EQN, EQS, GIVEN, gsum, L, left, mustL, near, rec, same, sig, TWO, VALUE, wn } from "./check06";

const T: Record<string, Row[]> = {
  "6.1.1": [[/asymptote y = (−?\d+)\. .*f\((−?\d+)\)[?.]$/, (m, _, t) => { const c = must(m[1]), [[a, p], [b, q]] = pairs(t); return is(c + (p - c) * ((q - c) / (p - c)) ** ((must(m[2]) - a) / (b - a))); }]],
  "6.1.2": [TWO],
  "6.2.1": [[/^You save \$(\d+), .*twice a year\. After (one|two) years?, there are \$([\d.]+)\./, (m) => is(Math.round(((+m[3] / +m[1]) ** (1 / (2 * wn(m[2]))) - 1) * 200 * 1e4) / 1e4)]],
  "6.2.2": [TWO],
  "6.3.1": [EQN],
  "6.3.2": [...GIVEN],
  "6.3.3": [...GIVEN],
  "6.3.4": [...GIVEN],
  "6.3.5": [VALUE],
  "6.4.1": [DOMAIN],
  "6.4.2": [[/^The graph of f\(x\) = a (log[₀-₉]*|ln)\(x − h\) \+ k has the asymptote x = (−?\d+)\. .*f\((−?\d+)\)[?.]$/, (m, _, t) => { const h = must(m[2]), u = (x: number) => mustL(`${m[1]} x`, { x: x - h }), [[x1, y1], [x2, y2]] = pairs(t), a = (y2 - y1) / (u(x2) - u(x1)); return is(y1 + a * (u(must(m[3])) - u(x1))); }]],
  "6.5.1": [[/positive numbers\. (.+) is written in three steps/, (m, _, t) => { const l = [...t.matchAll(/Line (\d): (.+)/g)], bad = l.find((x) => !same(m[1], x[2])); expect(l.length === 3 && bad, t).toBeTruthy(); return (o) => o === `Line ${bad![1]}`; }]],
  "6.5.2": [[/^(.+?)(?:,| and) (.+?) and (.+ = .+?)\. (?:What is|Find) (log|log_b|log[₀-₉]+|ln) ([a-z])[?.]$/, (m) => {
    const B = m[4] === "ln" ? Math.E : m[4] === "log" ? 10 : m[4] === "log_b" ? 1.7 : sub(m[4].slice(3)), v: Record<string, number> = m[4] === "log_b" ? { b: 1.7 } : {}; for (const g of [m[1], m[2]]) { const [l, r] = left(g); v[l.slice(-1)] = B ** must(r); }
    const [l, r] = left(m[3]), at1 = L(l, { ...v, [m[5]]: 1 }); return is((must(r) - at1) / (L(l, { ...v, [m[5]]: B }) - at1));
  }]],
  "6.5.3": [[/product[.?]\nlog([₀-₉]+) (\d+) × log([₀-₉]+) (\d+) × .*… × log([₀-₉]+) (\d+)$/, (m) => { expect(sub(m[3]) === +m[2] && sub(m[5]) === +m[6] - 1).toBe(true); return is(Math.log(+m[6]) / Math.log(sub(m[1]))); }]],
  "6.5.4": [[/^(log.+ = .+?), x \+ y = (\d+), and x is (less|greater) than y\. (?:What is|Find) ([xy])[?.]$/, (m) => { const [l, r] = left(m[1]); return (o) => { const w = must(o), x = m[4] === "x" ? w : +m[2] - w, y = +m[2] - x; return x > 0 && y > 0 && (m[3] === "less" ? x < y : x > y) && near(L(l, { x, y }), must(r)); }; }]],
  "6.5.5": [[/^(log.+ = .+?) and x − y = (\d+)\. (?:What is|Find) ([xy])[?.]$/, (m) => { const [l, r] = left(m[1]); return (o) => { const w = must(o), x = m[3] === "x" ? w : +m[2] + w, y = x - +m[2]; return x > 0 && y > 0 && near(L(l, { x, y }), must(r)); }; }]],
  "6.5.6": [EQN],
  "6.5.7": [[/^log 2 ≈ 0\.301 and log 3 ≈ 0\.477\. (?:What is|Find) log (\d+),? to three decimal places/, (m) => { let n = +m[1], v = 0; for (const [p, w] of [[2, 0.301], [3, 0.477], [5, 0.699]]) while (n % p === 0) { n /= p; v += w; } expect(n).toBe(1); return is(Math.round(v * 1000) / 1000); }]],
  "6.6.1": [EQN],
  "6.6.2": [EQS, EQN],
  "6.6.3": [EQS, EQN],
  "6.6.4": [EQS, EQN],
  "6.7.1": [[/positive\. a₁ \+ a₂ = (\d+) and a₃ \+ a₄ = (\d+)\. (?:What is|Find) a₅[?.]$/, (m) => { const r = Math.sqrt(+m[2] / +m[1]); return is((+m[1] / (1 + r)) * r ** 4); }]],
  "6.7.2": [[/first terms are (−?\d+), (−?\d+), (−?\d+), (−?\d+)\. (?:What is|Find) a₅[?.]$/, (m) => { const [a, b, c, d] = m.slice(1, 5).map((x) => must(x)), p = (c - b) / (b - a), q = b - p * a; expect(near(p * c + q, d)).toBe(true); return is(p * d + q); }]],
  "6.7.3": [[/height of (\d+) \w+\. .*up to (\d+\/\d+) of .*for the (\w+) time/, (m) => { const r = must(m[2]), h = +m[1]; return is(h + 2 * gsum(h * r, r, wn(m[3]) - 1)); }]],
  "6.7.4": [[/^(a₁ = .+)\. (?:What is|Find) a([₀-₉]+)[?.]$/, (m) => { const n = sub(m[2]); return is(rec(m[1], n)[n - 1]); }]],
  "6.7.5": [[/^(∑.+\)) = (−?\d+)\. .*(?:upper limit|number is) n\?$/, (m) => (o) => near(add(sig(m[1], must(o))), must(m[2]))]],
};
export const X: Checks = Object.fromEntries(Object.entries(T).map(([id, rows]) => [id, (q) => { const r = run(rows, q); expect(r, `an extra question this test does not know: ${q.question}`).not.toBeNull(); return r!; }]));
