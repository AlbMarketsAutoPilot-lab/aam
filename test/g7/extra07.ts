// Grade 7 Topic 7: the extra hard questions (src/math/g7/extra07.ts), worked out again from their text: outcomes are listed and
// counted, unknown numbers are found by trying.
import { type Checks, only } from "../g5/kit";

const near = (a: number, b: number) => Math.abs(a - b) < 1e-7 * Math.max(1, Math.abs(b));
/** the only whole number that fits */
const find = (f: (n: number) => boolean, to = 5000) => { const l: number[] = []; for (let n = 1; n <= to; n++) if (f(n)) l.push(n); if (l.length !== 1) throw new Error(`${l.length} numbers fit`); return l[0]; };
const first = (f: (n: number) => boolean) => { for (let n = 1; n < 9999; n++) if (f(n)) return n; throw new Error("nothing fits"); };
const fr = (s: string) => { const [a, b] = s.split("/").map(Number); return a / b; };
const range = (a: number, b: number) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
/** the whole numbers of a text, "3/5" as two of them */
const ints = (t: string) => [...t.replace(/(\d),(?=\d{3})/g, "$1").matchAll(/\d+/g)].map((m) => Number(m[0]));
export const X: Checks = {
  "7.1.1": (q, t) => { const [r, s, a, b] = ints(t); return only(q, find((x) => near((r + x) / (r + x + s), a / b))); },
  "7.2.1": (q, t) => { const [p, g] = t.match(/\d+\/\d+/g)!.map(fr), C = Number(/are (\d+) /.exec(t)![1]), n = find((n) => near(n - n * p - n * g, C)); return only(q, n * p); },
  "7.2.2": (q, t) => { const [c, , k, n, K] = ints(t); return only(q, find((w) => near(n * c - (n / k) * w, K), 200)); },
  "7.3.1": (q, t) => { const [n, p, m, s] = ints(t); return only(q, find((x) => near(((n * p) / 100 + x) / (n + m), s / 100))); },
  "7.3.2": (q, t) => { const [k, n, need, c] = ints(t); return only(q, first((x) => x * c * (k / n) >= need - 1e-9)); },
  "7.4.1": (q, t) => { const [, a, x, b, y, c, n, w] = /spinner, (\w+) is (twice|\d times) as likely as (\w+), and \w+ is (twice|\d times) as likely as (\w+)\. .* of ([\d,]+) spins will land on (\w+)\?/.exec(t)!, k = (s: string) => (s === "twice" ? 2 : Number(s[0])), P: Record<string, number> = { [c]: 1 }; P[b] = k(y) * P[c]; P[a] = k(x) * P[b]; return only(q, (Number(n.replace(/,/g, "")) * P[w]) / (P[a] + P[b] + P[c])); },
  "7.4.2": (q, t) => { const [a, b, x, y] = ints(t); return only(q, range(a, b).filter((n) => n % x === 0 || n % y === 0).length); },
  "7.5.1": (q, t) => { const [k, one, d, g] = ints(t), fits = (x: number) => (/ an odd /.test(t) ? x % 2 === 1 : / an even /.test(t) ? x % 2 === 0 : x > g); let n = 0; const go = (c: number[]): void => { if (c.length === k) { if (fits(c[0])) n++; return; } for (const x of range(1, d)) if (!c.includes(x)) go([...c, x]); }; go([]); if (one !== 1) throw new Error("from 1"); return only(q, n); },
  "7.5.2": (q, t) => { const [a, b] = ints(t), l = [...range(1, a).map(() => "x"), ...range(1, b).map(() => "y")]; let n = 0; l.forEach((u, i) => l.slice(i + 1).forEach((v) => { if (u === v) n++; })); return only(q, n); },
  "7.6.1": (q, t) => { const [a, b, c, d] = ints(t), A = [...range(1, a).map(() => 0), ...range(1, b).map(() => 1)], B = [...range(1, c).map(() => 0), ...range(1, d).map(() => 1)], all = A.flatMap((x) => B.map((y) => x === y)), same = /the same color/.test(t); return only(q, all.filter((x) => x === same).length / all.length); },
  "7.7.1": (q, t) => { const p = Number(/(\d+)%/.exec(t)![1]) / 10, g = /3 tries: ([\d, ]+)\./.exec(t)![1].split(", "), n = Number(/how many of (\d+)/.exec(t)![1]); if (g.length !== 10) throw new Error("10 groups"); return only(q, (g.filter((x) => [...x].filter((d) => Number(d) < p).length >= 2).length / 10) * n); },
};
