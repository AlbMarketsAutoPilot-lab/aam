// Grade 8 Topic 4: the extra hard questions (src/math/g8/extra04.ts), worked out again from their text and their plot.
import type { Question } from "../../src/math/course";
import type { CountPic } from "../../src/render/art-count";
import { type Checks, only, pred } from "../g5/kit";
import { onlyP, pairs, SV } from "../g6/num";
import { clean } from "./check01";
import { line, through } from "./check02";

type XY = [number, number];
type Scat = Extract<CountPic, { kind: "scat" }>;
const sum = (l: number[]) => l.reduce((a, b) => a + b, 0), near = (a: number, b: number) => Math.abs(a - b) < 1e-9;
const pct = (q: Question, v: number) => pred(q, (o) => { if (!/^\d+%$/.test(o)) throw new Error(o); return near(parseInt(o), v); });
const plain = (t: string) => t.replace(/(\d),(?=\d{3}(?!\d))/g, "$1");
/** a pair far from the line through the others */
const lsq = (p: XY[]) => { const n = p.length, a = sum(p.map((q) => q[0])) / n, b = sum(p.map((q) => q[1])) / n, m = sum(p.map(([x, y]) => (x - a) * (y - b))) / sum(p.map(([x]) => (x - a) ** 2)); return (x: number) => m * (x - a) + b; };
const K: Record<string, number> = { twice: 2, "three times": 3, "four times": 4 };
/** the directions of the associations in row, as people know them: more of the first thing, more (1) or less (−1) of the second */
const KNOWN: [RegExp, RegExp, 1 | -1][] = [[/temperature outside/, /ice cream/, 1], [/hours of rain/, /sandwiches/, -1], [/speed of a train/, /pages read/, -1], [/price of a ticket/, /empty seats/, 1], [/hours of practice/, /correct the mis/, -1], [/number of customers/, /rolls left/, -1], [/size of a garden/, /water the pl/, 1], [/phone use/, /turns off/, -1], [/guests/, /food left/, -1], [/mountain hut/, /hot drinks/, 1], [/days with rain/, /water bill/, -1], [/cars on a road/, /way to work/, 1], [/age of a laptop/, /when you sell/, -1], [/helpers/, /free time/, 1]];

export const X: Checks = {
  "4.1.1": (q, t) => { const [[a, b], [c, d]] = pairs(plain(t)), m = [...t.matchAll(/(\d+) spaces to the right of .+? and (\d+) spaces? (above|below)/g)].map((x) => [Number(x[1]), Number(x[2]) * (x[3] === "above" ? 1 : -1)]), sx = (c - a) / m[0][0], sy = (d - b) / m[0][1]; if (sx <= 0 || sy <= 0) throw new Error("the axes"); return onlyP(q, [c + m[1][0] * sx, d + m[1][1] * sy]); },
  "4.1.2": (q, t) => { const p = (q.pic as Scat).pts as XY[], [, w, x, h] = /with (more|fewer) than (\d+) .* more than ([\d,]+) /.exec(t)!, l = p.filter((d) => (w === "more" ? d[0] > Number(x) : d[0] < Number(x))); return pct(q, (100 * l.filter((d) => d[1] > SV(h)).length) / l.length); },
  "4.1.3": (q, t) => { const p = pairs(t), r = p.map((d, i) => { const o = p.filter((_, j) => j !== i), f = lsq(o); return [Math.max(...o.map(([x, y]) => Math.abs(y - f(x)))), Math.abs(d[1] - f(d[0]))]; }), k = r.flatMap(([a, b], i) => (a < 2.5 && b > 18 ? [i] : [])); if (k.length !== 1) throw new Error(`${k.length} outliers`); return only(q, sum(p.filter((_, i) => i !== k[0]).map((d) => d[1])) / 4); },
  "4.2.1": (q, t) => { const s = [...t.matchAll(/ is (positive|negative)\./g)].map((m) => (m[1] === "positive" ? 1 : -1)); if (s.length !== 2) throw new Error("two plots"); const k = KNOWN.find(([a, b]) => a.test(t.slice(t.lastIndexOf(". "))) && b.test(t.slice(t.lastIndexOf(". ")))); if (!k || k[2] !== s[0] * s[1]) throw new Error("not so in real life"); return pred(q, (o) => o === `Dots that ${s[0] * s[1] > 0 ? "rise" : "fall"} along a line`); },
  "4.2.2": (q, t) => { const l = line(clean(/fit is (y = .+?)\. Its/.exec(t)![1])), p = pairs(t); return only(q, sum(p.map(([x, y]) => Math.abs(y - l.m * x - l.b))) / p.length); },
  "4.3.1": (q, t) => { const u = plain(t), l = line(clean(/fit is (y = .+?)\. Here/.exec(u)![1])), [, d, hl, aw, k, ml, x] = /the start is (\d+) .+? (higher|lower), and each .+? (adds|takes away) (\d+) .+? (more|less)\. .* for (\d+) /.exec(u)!; if ((aw === "adds") !== l.m > 0) throw new Error("the direction"); const m = Math.sign(l.m) * (Math.abs(l.m) + (ml === "more" ? 1 : -1) * Number(k)); return only(q, m * Number(x) + l.b + (hl === "higher" ? 1 : -1) * Number(d)); },
  "4.3.2": (q, t) => { const [a, b] = (q.pic as Scat).lns![0].p as [XY, XY], l = through(a, b), [, x, y] = /value for (\d+) .+? is ([\d,]+) /.exec(t)!; return only(q, Math.abs(l.m * Number(x) + l.b - SV(y))); },
  "4.3.3": (q, t) => { const [a, b] = pairs(t), l = through(a, b); return only(q, l.m * Number(/x = (\d+)\?/.exec(t)![1]) + l.b); },
  "4.4.1": (q, t) => { const [, T, k, a, o] = /counts (\d+) .+? are (twice|three times|four times) as many .+?\. (\d+) of the .+? In all, (\d+) /.exec(t)!, n = Number(T) / (K[k] + 1), b = K[k] * n - Number(a), d = Number(o) - b; if (!Number.isInteger(n) || b < 0 || d < 0 || n < d) throw new Error("no table"); return only(q, n - d); },
  "4.5.1": (q, t) => { const [s, p, k] = [...t.matchAll(/(\d+)%/g)].map((m) => Number(m[1])); return pct(q, (s * p + (100 - s) * k) / 100); },
};
