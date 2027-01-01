// Grade 6 Topic 3: the extra hard questions (src/math/g6/extra03.ts), worked out again from their text.
import { type Checks, eq, ev, only, pred } from "../g5/kit";

/** the value of an expression with letters: the × that is not written is put in, then the letters become numbers */
const E = (e: string, vars: Record<string, number>) => ev(e.replace(/(\d|[a-z]|\))(?=[a-z(])/g, "$1 × ").replace(/[a-z]/g, (c) => `(${vars[c]})`));
const VALS = [{}, {}, {}].map((_, i) => Object.fromEntries([..."abcdefghijklmnopqrstuvwxyz"].map((c, j) => [c, ((j * 7 + i * 5) % 11) + 2 + i])));
/** the same value as `f` for three sets of numbers */
const same = (o: string, f: (v: Record<string, number>) => number) => VALS.every((v) => eq(E(o, v), f(v)));
const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹", up = (t: string) => Number([...t].map((c) => SUP.indexOf(c)).join(""));
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a), prime = (n: number) => { for (let i = 2; i * i <= n; i++) if (n % i === 0) return false; return n > 1; };
const count = (n: number, f: (i: number) => boolean) => { let c = 0; for (let i = 1; i <= n; i++) if (f(i)) c++; return c; };
const find = (f: (n: number) => boolean) => { for (let n = 0; n < 100000; n++) if (f(n)) return n; throw new Error("none"); };
const wr = (x: number) => `(${x})`;
export const X: Checks = {
  "3.1.1": (q, t) => { const b = Number(/one power of (\d+)/.exec(t)![1]); let v = 1; for (const m of t.matchAll(/([\d,]+)([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g)) v *= Number(m[1].replace(/,/g, "")) ** up(m[2]); return only(q, Math.round(Math.log(v) / Math.log(b))); },
  "3.1.2": (q, _, [, b, , d]) => { let s = 0, c = 1; for (let i = 0; i < d; i++) { c *= b; s += c; } return only(q, s); },
  "3.1.3": (q, t) => { const m = /([\d.]+) × 10(.) \+ n × 10(.) = ([\d,]+)/.exec(t)!; return only(q, (Number(m[4].replace(/,/g, "")) - Number(m[1]) * 10 ** up(m[2])) / 10 ** up(m[3])); },
  "3.1.4": (q, t) => { const m = /a(.) = ([\d,]+) and (\d+)ᵇ = ([\d,]+)/.exec(t)!, z = (x: string) => Number(x.replace(/,/g, "")), a = find((n) => n ** up(m[1]) === z(m[2])), b = find((n) => Number(m[3]) ** n === z(m[4])); return only(q, a ** b); },
  "3.2.1": (q, _, [n]) => { let p = n; while (!prime(p) || n % p) p--; let r = p + 1; while (!prime(r)) r++; return only(q, (n / p) * r); },
  "3.2.2": (q, _, [a, b]) => only(q, count(a, (i) => a % i === 0 && b % i === 0)),
  "3.2.3": (q, _, [L, a, b]) => only(q, find((n) => n > L && n % a === 0 && n % b === 0)),
  "3.2.4": (q, _, [n]) => { const k = find((m) => m > 0 && Number.isInteger(Math.sqrt(n * m))); return only(q, Math.sqrt(n * k)); },
  "3.2.5": (q, _, [a, b, t]) => { const g = gcd(a, b); return only(q, (a / g - 1 + b / g - 1) * t); },
  "3.2.6": (q, _, [a, b, k]) => { const g = gcd(a, b); return only(q, a + b - k * (a / g + b / g)); },
  "3.3.1": (q, _, [a, b, c, L]) => { let n = 0; while (a + b * (n + 1 + c) ** 2 < L) n++; return only(q, n); },
  "3.3.2": (q, t) => { const [l, r] = /(\d.*) = ([\d,]+), and/.exec(t)!.slice(1); return only(q, find((n) => eq(ev(l.replace("n", wr(n))), ev(r)))); },
  "3.3.3": (q, t) => {
    const e = / into (.*), so that/.exec(t)![1], l = e.split(" "), v: number[] = [];
    for (let i = 0; i < l.length; i += 2) for (let j = i; j < l.length; j += 2) for (const inn of [true, false]) { const w = [...l], x = /²$/.test(w[j]); if (!x && !inn) continue; if (i === j) continue; w[i] = `(${w[i]}`; w[j] = x && !inn ? w[j].replace("²", ")²") : `${w[j]})`; v.push(ev(w.join(" "))); }
    const same0 = ev(e), pos = v.filter((x) => x > 0); return only(q, /as great/.test(t) ? Math.max(...pos) : Math.min(...pos, same0));
  },
  "3.3.4": (q, _, [T, a, d, b]) => pred(q, (o) => { let left = T - a * d, n = d; while (left > 0) { left -= b; n++; } return left === 0 && eq(ev(o), n); }),
  "3.3.5": (q, t) => { const [e, l] = /out (.*) one step at a time\. The last step is (.*?)\. Which/.exec(t)!.slice(1); return only(q, find((n) => eq(ev(e.replace("n", wr(n))), ev(l)))); },
  "3.3.6": (q, t) => { const [, a, b, T] = /([\d.]+) × n \+ (\([\d.]+\)²) = ([\d.]+)\. W/.exec(t)!; return only(q, (Number(T) - ev(b)) / Number(a)); },
  "3.3.7": (q, t) => { const [, e, T] = /(n ÷ .*) = (.*)\. W/.exec(t)!; return pred(q, (o) => eq(ev(e.replace("n", `(${o.replace(/(\d+) (\d+\/\d+)/, "$1 + $2")})`)), ev(`${T} + 0`))); },
  "3.3.8": (q, _, [a, b, c, d]) => { const f = (w: string) => (/adds/.test(w) ? (a + b) * (c + d) ** 2 : /squares/.test(w) ? a + b * (c ** 2 + d ** 2) : a + (b * (c + d)) ** 2), s = _.split(". ").filter((w) => /adds|squares|multiplies/.test(w)); return only(q, Math.abs(f(s[0]) - f(s[1]))); },
  "3.4.1": (q, t, [k, a, b]) => { const v = / is ([a-z]) years/.exec(t)![1]; return pred(q, (o) => same(o, (x) => k * (x[v] - a) + b)); },
  "3.4.2": (q, t, [a, c, z, s]) => { const v = /buys ([a-z]) boxes/.exec(t)![1]; return pred(q, (o) => same(o, (x) => s * (a * x[v] - z) - c * x[v])); },
  "3.4.3": (q, t) => { let s = 0; for (const w of /in (.*)\?/.exec(t)![1].split(" + ")) { const m = /^(\d*)[a-z](?:\/(\d+))?$/.exec(w); if (m) s += Number(m[1] || 1) / Number(m[2] || 1); } return only(q, s); },
  "3.5.1": (q, t) => { const m = /In (\d+)[a-z](²?) \+ k .* = (\d+) the value is (\d+)\. .* = (\d+)\?/.exec(t)!, p = m[2] ? 2 : 1; return only(q, Number(m[1]) * (Number(m[5]) ** p - Number(m[3]) ** p) + Number(m[4])); },
  "3.5.2": (q, _, [b, x, V, y]) => only(q, ((V - b) / x) * y + b),
  "3.5.3": (q, t) => { const [, e, s, z] = /is (.*?) (?:meters|feet) high.* after (\d) seconds? than after (\d)/.exec(t)!; return only(q, E(e, { t: Number(s) }) - E(e, { t: Number(z) })); },
  "3.6.1": (q, _, [b, c, d, A]) => only(q, (A / b) * c + d),
  "3.6.2": (q, t, [A, B]) => { const v = /\d([a-z]) \+/.exec(t)![1], g = gcd(A, B); return pred(q, (o) => same(o, (x) => 2 * g + (2 * (A * x[v] + B)) / g)); },
  "3.6.3": (q, t) => { const m = /in ([a-z]) = (\d+): (.*)\. What/.exec(t)!; return only(q, E(m[3], { [m[1]]: Number(m[2]) })); },
  "3.6.4": (q, t, [w, a, b, s]) => { const v = /\d([a-z]) \+/.exec(t)![1]; return pred(q, (o) => same(o, (x) => w * (a * x[v] + b) - s * s)); },
  "3.6.5": (q, t, [a, b, c, x, y]) => { expect0(t, q.question); const g = gcd(gcd(a, b), c); return only(q, (a * x + b * y + c) / g); },
  "3.7.1": (q, t) => { const l = [...t.matchAll(/\d+[a-z] \+ \d+/g)].map((m) => m[0]); return pred(q, (o) => same(o, (x) => E(l[0], x) - E(l[1], x) - E(l[2], x))); },
  "3.7.2": (q, t) => { const [, a, b] = /^(.*) and (.*) are equivalent/.exec(t)!; return pred(q, (o) => VALS.every((v) => eq(E(a, v), E(b.replace("___", o), v)))); },
  "3.7.3": (q, t, [p, k, A, B]) => { void t; return only(q, B / p + (A - p * k)); },
  "3.7.4": (q, t, [n, A, B]) => { const c = /, one box/.test(t) ? 1 : Number(/, (\d+) boxes/.exec(t)![1]), d = Number(/and (\d+) boxes/.exec(t)![1]), v = /\d([a-z]) \+/.exec(t)![1]; return pred(q, (o) => same(o, (x) => (A * x[v] + B) / n - c * x[v] - d)); },
};
function expect0(t: string, q: string) { if (!/three parts/.test(t)) throw new Error(q); }
