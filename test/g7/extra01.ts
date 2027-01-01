// Grade 7 Topic 1: the extra hard questions (src/math/g7/extra01.ts), worked out again from their text.
import type { Question } from "../../src/math/course";
import { type Checks, eq, only, V } from "../g5/kit";
import { onlyS, sn, SV } from "../g6/num";

const WORD: Record<string, number> = { twice: 2, "three times": 3, "four times": 4 };
const times = (t: string) => WORD[/twice|three times|four times/.exec(t)![0]];
/** the one integer with this property */
const find = (f: (n: number) => boolean, to = 3000): number => { const l: number[] = []; for (let n = -to; n <= to; n++) if (f(n)) l.push(n); if (l.length !== 1) throw new Error(`${l.length} integers fit: ${l.slice(0, 5)}`); return l[0]; };
const S = (q: Question, v: number) => onlyS(q, v);
export const X: Checks = {
  "1.1.1": (q, t) => { const T = sn(t).pop()!, neg = /a is negative/.test(t); return S(q, find((c) => c % 1 === 0 && 5 * Math.abs(c) === T && (c > 0) === neg)); },
  "1.1.2": (q, t, [a, b, c]) => only(q, times(t) * (a - b) - c),
  "1.1.3": (q, t) => { const [n, lo, , d] = sn(t); let top = lo; for (let k = 1; k < n; k++) top++; return S(q, top - d); },
  "1.1.4": (q, t) => { const [a, b] = sn(t); return S(q, -find((c) => a + c === 2 * b)); },
  "1.1.5": (q, t) => { const [lo, hi, n, k] = sn(t); return S(q, -Math.abs(lo + (k * (hi - lo)) / n)); },
  "1.2.1": (q, t) => { const m = /n\/(\d+) = (\S+)\. /.exec(t)!; return S(q, Math.round(SV(m[2]) * Number(m[1]))); },
  "1.2.2": (q, t) => { const d = /(\d)\.(\d+)…/.exec(t)!, v = Number(`${d[1]}.${d[2].repeat(8)}`); return [q.answer, ...q.wrong.map((w) => w.option)].every((o, i) => (Math.abs(V(o) - v) < 1e-6) === (i === 0)); },
  "1.2.3": (q, t) => { const k = SV(/quotient (−?\d+)\/n/.exec(t)![1]); let c = 0; for (let n = -100; n <= 100; n++) if (n && k % n === 0 && (/not a whole/.test(t) ? k / n < 0 : /a whole/.test(t) ? k / n > 0 : true)) c++; return only(q, c); },
  "1.3.1": (q, t) => { const [s, e] = sn(t), m = times(t); return S(q, find((j) => s + j - m * j === e)); },
  "1.3.2": (q, t) => { const [a, s, u] = sn(t); return S(q, u - (s - a)); },
  "1.3.3": (q, t) => { const l = sn(t).slice(0, 3), n = /Exactly two/.test(t) ? 2 : 1, v: number[] = []; for (let m = 0; m < 8; m++) { const g = l.map((x, i) => ((m >> i) & 1 ? -x : x)); if (g.filter((x) => x < 0).length === n) v.push(g[0] + g[1] + g[2]); } return S(q, /greatest/.test(t) ? Math.max(...v) : Math.min(...v)); },
  "1.3.4": (q, t) => { const [a, s] = sn(t), d = /down from/.test(t) ? -1 : 1; let n = a, sum = a; while (sum !== s || n === a) { n += d; sum += n; } return S(q, n); },
  "1.4.1": (q, t) => { const [x, y, c] = sn(t); return S(q, x + y + c); },
  "1.4.2": (q, t) => { const [b, d, e] = sn(t); return S(q, (/less than/.test(t) ? e - d : e + d) + b); },
  "1.4.3": (q, t) => { const [a, b, c, d] = sn(t); return S(q, c - (a + b - d)); },
  "1.4.4": (q, t) => { const d = sn(t)[0], e = /value of \((\w) − \w\) − \((\w)/.exec(t)!, first = /that (\w) −/.exec(t)![1]; return S(q, e[1] === first ? 2 * d : -2 * d); },
  "1.4.5": (q, t) => { const m = /___ ([+−]) (\d+) = (\S+) − ___/.exec(t)!, a = m[1] === "+" ? Number(m[2]) : -Number(m[2]); return S(q, find((x) => x + a === SV(m[3]) - x)); },
  "1.5.1": (q, t) => { const [a, b] = sn(t), m = times(t); return S(q, /far from A/.test(t) ? a + ((b - a) * m) / (m + 1) : a + (b - a) / (m + 1)); },
  "1.5.2": (q, t) => { const [s, a, b] = sn(t); return S(q, s - a + b); },
  "1.5.3": (q, t) => { const m = /−\(\w ([+−]) ([\d.]+)\) \+ \(\w ([+−]) ([\d.]+)\)/.exec(t)!, g = (s: string, n: string) => (s === "+" ? 1 : -1) * Number(n); return S(q, -g(m[1], m[2]) + g(m[3], m[4])); },
  "1.5.4": (q, t) => { const [a, b, e] = sn(t); return S(q, a + b - e); },
  "1.5.5": (q, t) => { const [p, s, u] = sn(t); return S(q, u - (s - p)); },
  "1.6.1": (q, t, [n, k]) => { const odd = /is negative/.test(t); let m = n - k; while ((m % 2 === 1) !== odd) m--; return only(q, m); },
  "1.6.2": (q, t) => { const [s, j, e] = sn(t); let k = 0, x = s; while (x >= e) { x += j; k++; } return S(q, k); },
  "1.6.3": (q, t) => { const [p, s] = sn(t), l: number[] = []; for (let a = -400; a <= 400; a++) if (a * (s - a) === p) l.push(a); return l.length === 2 && S(q, /smaller/.test(t) ? l[0] : l[1]); },
  "1.7.1": (q, t) => { const [c, n, h] = sn(t); return S(q, n - h * c); },
  "1.7.2": (q, t) => { const [a, o, i, n] = sn(t); return S(q, a - n * o + n * i); },
  "1.7.3": (q, t) => { const [a, c] = sn(t); return S(q, (c / a) ** 2); },
  "1.8.1": (q, t) => { const [x, y, c] = sn(t); return S(q, x * y * c); },
  "1.8.2": (q, t) => { const m = /−\(n\/(\d+)\) = (−?[\d,]+)\/\(?(−?\d+)\)?\./.exec(t)!; return S(q, find((n) => eq(-n / Number(m[1]), SV(m[2]) / SV(m[3])))); },
  "1.8.3": (q, t) => { const [n, m, k, ...l] = sn(t); return k === n - 1 && l.length === k && S(q, n * m - l.reduce((a, b) => a + b, 0)); },
  "1.8.4": (q, t) => { const [a, b, d, e] = sn(t); return S(q, find((x) => (x * a + (/adds/.test(t) ? b : -b)) / d === e)); },
  "1.9.1": (q, t) => { const [a, r] = sn(t); return S(q, r * a * a); },
  "1.9.2": (q, t) => { const m = /(−\d+) × ([\d.]+) ([+−]) \((−\d+)\) × ([\d.]+)\./.exec(t)!, x = SV(m[1]) * Number(m[2]), y = SV(m[4]) * Number(m[5]); return S(q, m[3] === "+" ? x + y : x - y); },
  "1.9.3": (q, t) => { const [a, d, e] = sn(t); return S(q, (e * d) / a); },
  "1.10.1": (q, t) => { const [m, c, s, e] = sn(t); return S(q, (e - s) / (c / m)); },
  "1.10.2": (q, t) => { const [T, f, n, a, b] = sn(t); return S(q, T - T * f - n * a + b); },
  "1.10.3": (q, t) => { const [T, a, d] = sn(t); return S(q, T - a - (/shorter/.test(t) ? a - d : a + d)); },
  "1.10.4": (q, t) => { const [a, f, b] = sn(t); return S(q, (b * f) / a); },
};
