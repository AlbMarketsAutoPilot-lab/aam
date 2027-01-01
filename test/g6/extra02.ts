// Grade 6 Topic 2: the extra hard questions (src/math/g6/extra02.ts), worked out again from their text.
import type { Checks } from "../g5/kit";
import { pred } from "../g5/kit";
import { onlyP, onlyS, pairs, type Pt, sn, SV } from "./num";

/** "9 right", "4 down" as a step */
const way = (t: string): Pt => { const g = (w: string) => Number(new RegExp(`(\\d+) ${w}`).exec(t)?.[1] ?? 0); return [g("right") - g("left"), g("up") - g("down")]; };
const TH = ["first", "second", "third", "fourth", "fifth", "sixth"];
/** integers from lo to hi that fit */
const many = (lo: number, hi: number, f: (x: number) => boolean) => { let n = 0; for (let x = lo; x <= hi; x++) if (f(x)) n++; return n; };
export const X: Checks = {
  "2.1.1": (q, t) => { const [a, b, k] = sn(t); return onlyS(q, a + ((b - a) / (k + 1)) * (TH.findIndex((w) => t.includes(`the ${w} mark`)) + 1)); },
  "2.1.2": (q, t, [d, , m]) => onlyS(q, -((/less than 0/.test(t) ? -d / 2 : d / 2) + (/that is \d+ greater/.test(t) ? m : -m))),
  "2.1.3": (q, t) => { const [a, b] = sn(t), p = many(a + 1, b - 1, (x) => x > 0), n = many(a + 1, b - 1, (x) => x < 0); return onlyS(q, /more positive/.test(t) ? p - n : n - p); },
  "2.1.4": (q, t) => { const [g, , ...l] = sn(t.replace(/\+/g, "")); return onlyS(q, 4 * g - (g + l[0]) - (g + l[1]) - (g + l[2])); },
  "2.2.1": (q, t) => { const [a, b, k] = sn(t), far = /times as far from (\w)/.exec(t)![1]; return pred(q, (o) => { const c = SV(o), x = Math.abs(c - a), y = Math.abs(c - b); return c > a && c < b && Math.abs(far === "A" ? x - k * y : y - k * x) < 1e-9; }); },
  "2.2.2": (q, t) => { const [, , a, b] = sn(t); return onlyS(q, many(-60, 60, (x) => x / 10 > a && x / 10 < b)); },
  "2.2.3": (q, t) => { const [, a, b, c] = sn(t); return onlyS(q, a + b - c); },
  "2.2.4": (q, t) => { const v = sn(t); let m = 9; for (const a of v) for (const b of v) if (a !== b) m = Math.min(m, Math.abs(a - b)); return pred(q, (o) => { const [a, b] = sn(o); return Math.abs(a - b) < m + 1e-9; }); },
  "2.2.5": (q, t) => onlyS(q, sn(t).filter((x) => Number.isInteger(x) && x < 0).length),
  "2.3.1": (q, t, [, d, , k]) => { const left = /A is to the left/.test(t), a = Array.from({ length: 2 * d + 1 }, (_, i) => i - d).filter((x) => (left ? x < 0 : x > 0) && Math.abs(x) === k * (d - Math.abs(x)))[0]; return onlyS(q, /is A\?/.test(t) ? a : left ? a + d : a - d); },
  "2.3.2": (q, t) => { const m = /\|a\| (.) (\d+) = (−?\d+), and \|b\| − (\d+) = (−?\d+)/.exec(t)!, a = SV(m[3]) + (m[1] === "+" ? -1 : 1) * Number(m[2]), b = SV(m[5]) + Number(m[4]), l = [a - b, a + b, -a - b, -a + b].map(Math.abs); return onlyS(q, /far apart/.test(t) ? Math.max(...l) : Math.min(...l)); },
  "2.3.3": (q, t) => { const l = sn(t); return onlyS(q, l.slice(1).reduce((s, x, i) => s + Math.abs(x - l[i]), 0)); },
  "2.3.4": (q, t) => { const [, k, a, b] = sn(t.replace("fit both", "0 fit both")); return onlyS(q, many(a + 1, b - 1, (x) => Math.abs(x) > k)); },
  "2.4.1": (q, t) => { const [a, b, c] = pairs(t); return onlyP(q, [a[0] + c[0] - b[0], a[1] + c[1] - b[1]]); },
  "2.4.2": (q, t) => { const [a, c] = pairs(t), k = "ABCDEFG".indexOf(/ and (\w) is at/.exec(t)![1]), j = "ABCDEFG".indexOf(/Where is (\w)/.exec(t)![1]); return onlyP(q, [a[0] + ((c[0] - a[0]) / k) * j, a[1] + ((c[1] - a[1]) / k) * j]); },
  "2.4.3": (q, t) => { const [e] = pairs(t), w = way(t), x = /across the x-axis/.test(t); return pred(q, (o) => { const [p] = pairs(o); return (x ? p[0] : -p[0]) + w[0] === e[0] && (x ? -p[1] : p[1]) + w[1] === e[1]; }); },
  "2.4.4": (q, t) => { const Q = /Quadrant (\w+)/.exec(t)![1], [a, b] = sn(t), w = way(t); return onlyP(q, [(/^I$|IV/.test(Q) ? b : -b) + w[0], (/^II?$/.test(Q) ? a : -a) + w[1]]); },
  "2.4.5": (q, t) => { const l = pairs(t), v = t.indexOf("vertical") < t.indexOf("horizontal"), x = l[v ? 0 : 1][0], y = l[v ? 1 : 0][1]; return onlyP(q, /the x-axis/.test(t) ? [x, -y] : [-x, y]); },
  "2.5.1": (q, t) => { const [a, b, c] = pairs(t), l = sn(t.replace(/\([^)]*\)/g, "")), d = (p: Pt, r: Pt) => Math.abs(p[0] - r[0]) + Math.abs(p[1] - r[1]); return onlyS(q, (d(a, b) + d(b, c)) * l[0] * l[1]); },
  "2.5.2": (q, t) => { const [a, b] = pairs(t), w = Number(/whole way is (\d+)/.exec(t)![1]) - Math.abs(a[1] - b[1]); return onlyS(q, a[0] + (/to the right/.test(t) ? w : -w)); },
  "2.5.3": (q, t) => { const [s] = pairs(t); let [x, y] = s, d = ["north", "east", "south", "west"].findIndex((w) => t.includes(`faces ${w}`)); for (const m of t.matchAll(/(\d+) units forward|turns (left|right)/g)) { if (m[2]) d = (d + (m[2] === "right" ? 1 : 3)) % 4; else { x += [0, 1, 0, -1][d] * Number(m[1]); y += [1, 0, -1, 0][d] * Number(m[1]); } } return onlyP(q, [x, y]); },
  "2.6.1": (q, t) => { const [c, p] = pairs(t); return onlyP(q, [2 * c[0] - p[0], 2 * c[1] - p[1]]); },
  "2.6.2": (q, t) => { const [a, b] = pairs(t), k = Number(/plan is (\d+)/.exec(t)![1]); return onlyS(q, Math.abs(a[0] - b[0]) * k * Math.abs(a[1] - b[1]) * k); },
};
