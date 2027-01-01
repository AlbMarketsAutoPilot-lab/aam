// Grade 5 Topic 14: the extra hard questions and the levels' own third ones (src/math/g5/extra14.ts), worked out again from the
// text and the picture.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { type Checks, checker, only, pred, V } from "./kit";

type P = [number, number];
type Plane = { kind: string; pts: [number, number, string?][]; lns: { p: P[] }[]; tab: { rows: P[] } };
const pic = (q: Question) => q.pic as unknown as Plane;
const pt = (s: string): P => { const m = /\(([\d,]+), ([\d,]+)\)/.exec(s.replace(/\u00a0/g, " "))!; return [V(m[1]), V(m[2])]; };
const all = (s: string) => [...s.matchAll(/\([\d,]+, [\d,]+\)/g)].map((m) => pt(m[0]));
const at = (q: Question, n: string): P => { const p = pic(q).pts.find((x) => x[2]!.toLowerCase() === n)!; return [p[0], p[1]]; };
const sum = (l: number[]) => l.reduce((a, b) => a + b, 0);
/** the y of a rule such as "7 × x + 3" */
const rule = (r: string, x: number) => { const m = /^(?:(\d+) × )?x(?: \+ (\d+))?$/.exec(r)!; return (m[1] ? Number(m[1]) : 1) * x + (m[2] ? Number(m[2]) : 0); };

const X: Checks = {
  "14.1.1": (q, t, n) => { const g = /Its ([xy])/.exec(t)![1]; return pred(q, (o) => { const [x, y] = pt(o); return x + y === n[0] && (g === "x" ? x - y : y - x) === n[1]; }); },
  "14.1.2": (q, t, n) => {
    if (/did \w+ start/.test(t)) { const m = /walks (\d+) (right|left) and (\d+) (up|down)\. .*? at the (\w+)\./.exec(t)!, e = at(q, m[5]); return pred(q, (o) => { const [x, y] = pt(o); return x + V(m[1]) * (m[2] === "right" ? 1 : -1) === e[0] && y + V(m[3]) * (m[4] === "up" ? 1 : -1) === e[1]; }); }
    const m = [...t.matchAll(/(?:from|to) the (\w+)/g)].map((x) => at(q, x[1])); expect(m.length).toBe(4);
    return only(q, n[0] * sum(m.slice(1).map((p, i) => Math.abs(p[0] - m[i][0]) + Math.abs(p[1] - m[i][1]))));
  },
  "14.2.1": (q, t) => {
    const [a, b, c] = all(t), N = V(/(?:area|perimeter) is ([\d,]+)/.exec(t)![1]);
    return pred(q, (o) => { const [x, y] = pt(o), w = b[0] - a[0], h = y - a[1]; return x === c[0] && h > 0 && (/area/.test(t) ? w * h : 2 * (w + h)) === N; });
  },
  "14.3.1": (q) => { const p = pic(q); p.pts.forEach((x, i) => expect(x[0]).toBe(p.tab.rows[i][0])); return only(q, sum(p.pts.map((x) => x[1])) - sum(p.tab.rows.map((r) => r[1]))); },
  "14.3.2": (q, t, n) => {
    if (/two rules/.test(t)) { const r = [...t.matchAll(/y = (.+?)(?= and|\. )/g)].map((m) => m[1]); expect(r.length).toBe(2); return pred(q, (o) => { const x = Number(o.slice(4)); return rule(r[0], x) === rule(r[1], x); }); }
    if (/The rule is/.test(t)) { const r = /is y = (.+?)\. /.exec(t)![1], y = n[n.length - 1]; return pred(q, (o) => rule(r, V(o)) === y); }
    const [x, y] = pt(t), k = n[2], z = n[3]; return only(q, y + k * (z - x));
  },
  "14.4.1": (q, t, n) => { const l = pic(q).lns[0].p, r = l[1][1] - l[0][1], k = n[0], m = n[1]; l.forEach(([x, y]) => expect(y).toBe(r * x)); return /how many (days|hours|minutes)/i.test(t) ? pred(q, (o) => V(o) * (r + k) === m) : only(q, (r + k) * m); },
};
export const checkExtra14 = checker(X);
