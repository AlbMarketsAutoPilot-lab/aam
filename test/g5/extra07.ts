// Grade 5 Topic 7: the extra hard questions and the levels' own third ones (src/math/g5/extra07.ts), worked out again.
import { expect } from "vitest";
import { type Checks, checker, eq, ev, exprs, fits, is, nums, only, opts, pred, V } from "./kit";

type Bar = { n: number; k: number; k2?: number; x?: number };
const bar = (q: { pic?: unknown }) => (q.pic as { bars: Bar[] }).bars;
/** a number close to a half of a whole: 0, 1, 2 … halves */
const hv = (x: number) => { const h = Math.round(x * 2); expect(Math.abs(x - h / 2)).toBeLessThan(0.09); return h; };
const low = (x: number) => { for (let n = 1; n < 400; n++) if (Math.abs(x * n - Math.round(x * n)) < 1e-9) return [Math.round(x * n), n]; throw new Error(`no fraction: ${x}`); };
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const X: Checks = {
  "7.1.1": (q, t, n) => { const [s, a, b] = /___/.test(t) ? [n[2], n[0], n[1]] : [n[0], n[1], n[2]]; return pred(q, (o) => hv(a) + hv(b) + hv(V(o)) === s * 2); },
  "7.2.1": (q, _t, n) => { const [a, b] = low(n[0]); expect(n[1] % (a + b)).toBe(0); return only(q, (a * n[1]) / (a + b)); },
  "7.2.2": (q, t) => { const [a, m, b, k] = [...t.matchAll(/(\d+)\/(\d+)/g)].flatMap((x) => [Number(x[1]), Number(x[2])]), l = (m * k) / gcd(m, k), x = (a * l) / m, y = (b * l) / k; return only(q, /sum|together/.test(t) ? x + y : Math.abs(x - y)); },
  "7.3.1": (q, _t, n) => { expect(bar(q)[0]).toMatchObject({ n: n[0], k: n[1], k2: n[2] }); return only(q, n[3] - (n[1] + n[2]) / n[0]); },
  "7.3.2": (q, _t, n) => n.length === 1 ? pred(q, (o) => eq(ev(o), n[0])) : only(q, Math.max(...n) + Math.min(...n)),
  "7.4.1": (q, t, n) => { const b = bar(q); if (/parts each/.test(t)) { expect([b[0].k, b[1].k, b[0].n]).toEqual([n[1], n[2], n[0]]); return only(q, (n[1] - n[2]) / 2 / n[0]); } if (n.length === 2) { expect(eq(b[0].k / b[0].n, n[0]) && eq(b[1].k / b[1].n, n[1])).toBe(true); return only(q, n[0] - n[1]); } return only(q, (b[0].k - b[0].x!) / b[0].n); },
  "7.4.2": (q, t, n) => { if (/addition/.test(t)) { expect(eq(n[0] - n[1], n[2])).toBe(true); return pred(q, (o) => { const [l, r] = o.split(" = "); return eq(ev(l), ev(r)); }); } return only(q, /1\/2/.test(t) && n.length === 2 ? Math.abs(n[0] - n[1]) : n[0] - n[1] - (n[1] - n[2])); },
  "7.5.1": (q, t, n) => { if (/machine|same fraction/.test(t)) return only(q, n[1] - n[0] + n[2]); if (/know|^\d+\/\d+ \+/.test(t)) return only(q, n[3] - n[4]); const [a, b, r] = n; return only(q, /^Start/.test(t) ? (/Add .*subtract/.test(t) ? r + b - a : r - b + a) : /First \S+ is added/.test(t) ? r + b - a : r - b + a); },
  "7.5.2": (q, _t, n) => { const x = nums(_t.replace(/Row \d:/g, "")); expect(x.length).toBe(5); return only(q, x[0] + x[1] + x[2] - x[3] - x[4] + 0 * n.length); },
  "7.5.3": (q, t, n) => { if (/\(/.test(t)) return only(q, ev(exprs(t)[0])); const plus = /should add|was a \+/.test(t); return only(q, plus ? n[1] + 2 * n[0] : n[1] - 2 * n[0]); },
  "7.5.4": (q, _t, n) => only(q, 1 - 2 * (n[0] + n[1])),
  "7.6.1": (q, t, n) => {
    if (/estimate/.test(t)) { const s = Math.round(n[0]) + Math.round(n[1]); return is(q, n[0] + n[1] > s ? `More than ${s}, because both numbers were rounded down` : `Less than ${s}, because both numbers were rounded up`); }
    const r = n.map(Math.round); n.forEach((x, i) => expect(Math.abs(x - r[i])).toBeLessThan(0.1)); return only(q, r[0] - r[1] - r[2] - r[3]);
  },
  "7.7.1": (q, _t, n) => { if (!n.length) return pred(q, (o) => eq(ev(o), Math.round(ev(o)))); expect(eq(n[1] - n[0], n[2] - n[1])).toBe(true); return only(q, 2 * n[2] - n[1]); },
  "7.8.1": (q, t, n) => /^Which/.test(t) ? pred(q, (o) => (/more/.test(t) ? ev(o) > n[0] : ev(o) < n[0])) : only(q, 2 * (n[0] + n[1])),
  "7.9.1": (q, t, n) => { if (!/___/.test(t)) return only(q, n[0] - 2 * n[1]); const e = /\d+ \d+\/\d+ = \d+ ___\/\d+/.exec(t)![0]; return pred(q, (o) => fits(e, o)); },
  "7.10.1": (q, _t, n) => only(q, n[1] - n[0] - n[2]),
  "7.11.1": (q, t, n) => { if (/start/.test(t)) return only(q, /to the right .*left/.test(t) ? n[0] + n[1] - n[2] : n[0] - n[1] + n[2]); const [x, m] = /middle/.test(t) ? [n[1], n[0]] : n; if (!/middle/.test(t)) expect(x > m).toBe(/above \d/.test(t)); return only(q, 2 * m - x); },
  "7.11.2": (q, t, n) => only(q, / (parcels|rabbit) /.test(t) ? n[0] - n[1] : n[0] - n[1] - (n[1] - n[2])),
  "7.11.3": (q, t, n) => {
    if (/^A /.test(t)) return only(q, (/^A \+/.test(t) ? n[1] - n[0] : n[1] + n[0]) - n[2]);
    if (/n \+/.test(t)) return only(q, n[1] - n[0] + n[2]);
    if (/ than /.test(t)) return pred(q, (o) => (/greater/.test(t) ? V(o) + n[0] > n[1] + 1e-9 : V(o) + n[0] < n[1] - 1e-9));
    const e = /(?:___|\d[\d /]*) [+−] (?:___|\d[\d /]*) = \d[\d /]*\d/.exec(t)![0].trim(); expect(opts(q).length).toBe(4);
    return pred(q, (o) => { const k = nums(o); if (k.length < 2 || /two times/.test(o)) return false; const w = /^Add/.test(o) ? k[0] + k[1] : k[1] - k[0]; if (w < 0) return false; const [p, s, r] = [/^___/.test(e) ? w : n[0], / − /.test(e) ? -1 : 1, n[1]]; return /^___/.test(e) ? eq(p + s * n[0], r) : eq(n[0] + s * w, r); });
  },
  "7.12.1": (q, t, n) => { const more = /longer|more/.test(t), [a, d, b] = /model/.test(t) ? [n[0], n[2], n[1]] : n; return only(q, a + (more ? a + d : a - d) + b); },
  "7.12.2": (q, _t, n) => only(q, n[2] - 2 * (n[0] + n[1])),
  "7.12.3": (q, t, n) => only(q, n[0] - n[1] - (/ more than/.test(t) ? n[1] + n[2] : n[1] - n[2])),
};
export const checkExtra7 = checker(X);
