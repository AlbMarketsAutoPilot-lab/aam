// The check of Algebra 2 Topic 4 (Rational Functions): every question is worked out again from its words or its picture; the right answer
// fits, and the three wrong ones do not. One table per chapter, as in check03.ts. Nothing is taken from the generators.
//   rat    a rational expression, also with fractions inside fractions, as [numerator, denominator], two polynomials that nothing is cancelled in
//   red    the same with every common factor cancelled        low   an answer in simplest form
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { deg, divide, eqP, ev, gcdP, lead, type Pol, plus, poly, real, times } from "./check03";
import { abs, is, isP, isV, must, N, nums, opic, re, type Row, run, win, type Win, type Z } from "./kit";

export type Rat = [Pol, Pol];
const UP = "⁰¹²³⁴⁵⁶⁷⁸⁹", body = (t: string) => t.replace(/^(?:[a-z]\([a-z]\)|y) = /, "");
/** the rational expression in the letter v; other letters have the values of `k` */
export const rat = (t: string, v = "x", k: Record<string, number> = {}): Rat => {
  const e = body(t), T = e.match(/\d+(?:\.\d+)?|[⁰¹²³⁴-⁹]+|[a-z()+−×÷/]/g) ?? []; expect(T.join(""), `a rational expression: ${t}`).toBe(e.replace(/ /g, "")); let i = 0;
  const by = (a: Rat, b: Rat): Rat => { expect(deg(b[0]) > 0 || b[0][0] !== 0, `never divided by 0: ${t}`).toBe(true); return [times(a[0], b[1]), times(a[1], b[0])]; }, x2 = (a: Rat, b: Rat): Rat => [times(a[0], b[0]), times(a[1], b[1])];
  const add = (a: Rat, b: Rat, s: number): Rat => (eqP(a[1], b[1]) ? [plus(a[0], b[0], s), a[1]] : [plus(times(a[0], b[1]), times(b[0], a[1]), s), times(a[1], b[1])]);
  const atom = (): Rat => { const x = T[i++]; expect(x, `a rational expression: ${t}`).toBeDefined(); if (x === "(") { const s = sum(); expect(T[i++], t).toBe(")"); return s; } if (x === v) return [[0, 1], [1]]; if (k[x] !== undefined) return [[k[x]], [1]]; expect(x, `a number in ${t}`).toMatch(/^\d/); return [[+x], [1]]; };
  const pw = (): Rat => { let x = atom(); while (T[i] && UP.includes(T[i][0])) { const n = Number([...T[i++]].map((c) => UP.indexOf(c)).join("")); let y: Rat = [[1], [1]]; for (let j = 0; j < n; j++) y = x2(y, x); x = y; } return x; };
  const fac = (): Rat => { let x = pw(); while (T[i] && !/^[)+−×÷]$/.test(T[i])) { if (T[i] === "/") { i++; x = by(x, pw()); } else x = x2(x, pw()); } return x; };
  const sg = (): Rat => { if (T[i] === "−") { i++; const [a, b] = fac(); return [a.map((c) => -c), b]; } return fac(); };
  const prod = (): Rat => { let x = sg(); while (T[i] === "×" || T[i] === "÷") { const o = T[i++], y = sg(); x = o === "×" ? x2(x, y) : by(x, y); } return x; };
  const sum = (): Rat => { let x = prod(); while (T[i] === "+" || T[i] === "−") { const o = T[i++], y = prod(); x = add(x, y, o === "+" ? 1 : -1); } return x; };
  const x = sum(); expect(i, `the whole expression: ${t}`).toBe(T.length); return x;
};
export const eqR = (a: Rat, b: Rat) => eqP(times(a[0], b[1]), times(b[0], a[1]));
/** the value at x; NaN where it is not defined */
export const atR = (r: Rat, x: number) => { const d = ev(r[1], x); return abs(d) < 1e-9 ? NaN : ev(r[0], x) / d; };
export const red = ([n, d]: Rat): Rat => { const g = gcdP(n, d); if (deg(g) < 1) return [n, d]; const [a, r] = divide(n, g), [b, s] = divide(d, g); expect([...r, ...s].every((c) => abs(c) < 1e-5), `a common factor of ${n} and ${d}`).toBe(true); return [a, b]; };
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : abs(a));
/** in simplest form: no common factor above and below the line, neither a polynomial nor a number */
export const low = (o: string) => { const [n, d] = rat(o); expect(deg(gcdP(n, d)) < 1, `simplest form: ${o}`).toBe(true); expect([...n, ...d].every((c) => Number.isInteger(c)), `whole numbers in ${o}`).toBe(true); expect([...n, ...d].reduce(gcd, 0), `no common number: ${o}`).toBe(1); };
export const one = (l: number[], t: string) => { expect(l.length, `one answer: ${t}`).toBe(1); return l[0]; };
const Zs = (l: number[]): Z[] => [...new Set(l.map((x) => Math.round(x * 1e6) / 1e6))].map((x) => [x, 0]);

/** "Simplify E." and "Which expression is equal to E in simplest form?" */
const SIMP: Row = [/^(?:Simplify (.+)\.|Which expression is equal to (.+) in simplest form\?)$/, (m, q) => { const e = rat(m[1] ?? m[2]); low(q.answer); return (o) => eqR(rat(o), e); }];
const VAL = "^(?:What is the value of|Find the value of) (.+?) (?:for|when) ";
const HELP = "(?:[?.]| ?[?.] (?:Simplify first|It helps to simplify first)\\.)$";

// ---- graphs ----
/** the picture shows this function: every branch, the marked points, the asymptotes */
const fits = (w: Win, r: Rat) => {
  expect(w.crv.length, "two branches").toBeGreaterThan(1); const [n, d] = red(r);
  if (w.asy) { const z = real(d), h = deg(n) < deg(d) ? 0 : deg(n) === deg(d) ? lead(n) / lead(d) : NaN; if (z.length !== w.asy.x.length || !z.every((x) => w.asy!.x.some((y) => abs(x - y) < 1e-6)) || abs(h - (w.asy.y ?? NaN)) > 1e-9) return false; }
  return (w.pts ?? []).every(([x, y]) => abs(atR(r, x) - y) < 1e-6) && w.crv.every((c) => c.filter((p) => abs(p[1]) < 4).every(([x, y]) => abs(atR(r, x) - y) < 0.04));
};

// ---- equations ----
/** the real solutions of an equation with fractions: zeros of the whole numerator that make no denominator 0 */
const solve = (t: string): Z[] => {
  const [l, r, ...z] = t.split(" = "); expect(r !== undefined && !z.length, `an equation: ${t}`).toBe(true); const a = rat(l), b = rat(r), f: Pol = plus(times(a[0], b[1]), times(b[0], a[1]), -1); expect(deg(f), `an equation with x: ${t}`).toBeGreaterThan(0);
  const no = [...t.matchAll(/\/(\([^()]*x[^()]*\)|x)/g)].flatMap((m) => real(poly(m[1]))); expect(no.length, `a denominator with x: ${t}`).toBeGreaterThan(0);
  return Zs(real(f).filter((x) => !no.some((y) => abs(x - y) < 1e-4)));
};
const isSol = (l: Z[]) => (o: string) => o !== "Every number" && isV(l)(o);

const T: Record<string, Row[]> = {
  "4.1.1": [
    [re("^y varies inversely with x\\. y is # when x is #\\. (?:What is the equation|Which equation fits)\\?$"), (m) => { const k = must(m[1]) * must(m[2]); return (o) => eqR(rat(o), [[k], [0, 1]]); }],
    [re("^y varies inversely with x\\. y is # when x is #\\. (?:What is y when x is #\\?|Find y for x = #\\.)$"), (m) => is((must(m[1]) * must(m[2])) / must(m[3] ?? m[4]))],
    [/^(?:In which table does y vary inversely with x|Which table shows an inverse variation)\?$/, () => (o) => { const [x, y] = o.split("; ").map(nums); expect(x.length === y.length && x.length > 2, o).toBe(true); return x.every((v, i) => abs(v * y[i] - x[0] * y[0]) < 1e-9); }],
    [/graph\?$/, (_, q) => (o) => fits(win(q), rat(o))],
    [/^(\d+) people need (\d+) hours to .+ All of them work equally fast\. How (?:long|many hours) do (\d+) people need\?$/, (m) => is((+m[1] * +m[2]) / +m[3])],
    [/^At (\d+) (km\/h|mph), a drive takes (\d+) hours\. .+ at (\d+) \2\?$/, (m) => is((+m[1] * +m[3]) / +m[4])],
    [/^A seesaw is in balance when weight times distance .+ of (\d+) (\w+) sits (\d+) (\w+) from the middle\. (?:At which distance|How far) from the middle must .+ of (\d+) \2 sit\?$/, (m) => (o) => { expect(o.endsWith(` ${m[4]}`) || o.startsWith("1 "), o).toBe(true); return is((+m[1] * +m[3]) / +m[5])(o); }],
    [re("^y varies inversely with the square of x\\. y is # when x is #\\. (?:What is y when x is #\\?|Find y for x = #\\.)$"), (m) => is((must(m[1]) * must(m[2]) ** 2) / must(m[3] ?? m[4]) ** 2)],
    [/x (falls|grows) by (\d+)%\. (?:What happens to y|How does y change)\?$/, (m) => { const f = 1 / (1 + ((m[1] === "falls" ? -1 : 1) * +m[2]) / 100); return (o) => { const w = /^It (falls|grows) by (\d+)%$/.exec(o); expect(w, o).not.toBeNull(); return abs(1 + ((w![1] === "falls" ? -1 : 1) * +w![2]) / 100 - f) < 1e-9; }; }],
  ],
  "4.2.1": [
    [/^f\(x\) = (.+)\. Which numbers (?:can x not be|are not in the domain of f)\?$/, (m) => isV(Zs(real(rat(m[1])[1])))],
    [/^f\(x\) = (.+)\. (?:Which horizontal asymptote does the graph have|What is the horizontal asymptote of the graph)\?$/, (m) => { const [n, d] = rat(m[1]), h = deg(n) > deg(d) ? null : deg(n) < deg(d) ? 0 : lead(n) / lead(d); return (o) => (o === "There is none" ? h === null : h !== null && is(h)(o)); }],
    [/^Which (?:function belongs to|rule matches) this graph\?$/, (_, q) => { expect(win(q).asy, "dashed asymptotes").toBeDefined(); return (o) => fits(win(q), rat(o)); }],
    [/^f\(x\) = (.+)\. (?:At which point|Where) does the graph have a hole\?$/, (m) => { const r = rat(m[1]), s = red(r), x = one(real(r[1]).filter((v) => Number.isFinite(atR(s, v))), m[0]); return isP([x, atR(s, x)]); }],
    [/^f\(x\) = (.+)\. (?:Which vertical asymptote does the graph have|What is the vertical asymptote of the graph)\?$/, (m) => { const z = Zs(real(red(rat(m[1]))[1])); return (o) => isV(z)(o.replace(/x = /g, "")); }],
    [/^Which (?:is the graph of|graph belongs to) (f\(x\) = .+)\?$/, (m, q) => { const r = rat(m[1]); return (o) => fits(opic(q, o) as Win, r); }],
    [/^f\(x\) = (.+)\. (?:At which x|Where) does the graph cross the x-axis\?/, (m) => is(one(real(red(rat(m[1]))[0]), m[0]))],
  ],
  "4.3.1": [
    [/^Simplify (.+)\. (?:Which numbers can x not be\?|Also say which numbers x cannot be\.)$/, (m, q) => {
      const e = rat(m[1]), no = Zs(real(e[1])), cut2 = (o: string) => { const i = o.indexOf(", x ≠ "); expect(i, o).toBeGreaterThan(0); return [o.slice(0, i), o.slice(i + 2).replace(/x ≠ /g, "")]; };
      low(cut2(q.answer)[0]); return (o) => { const [a, b] = cut2(o); return eqR(rat(a), e) && isV(no)(b); };
    }],
    SIMP,
  ],
  "4.3.2": [
    [/^(\(.+\)\/\(.+\)) ÷ (\(.+\)\/\(.+\))\. (?:Which numbers can x not be|For which x is this not defined)\?$/, (m) => { const a = rat(m[1]), b = rat(m[2]); return isV(Zs([...real(a[1]), ...real(b[0]), ...real(b[1])])); }],
    SIMP,
  ],
  "4.4.1": [
    [/least common denominator of (.+) and (.+)\?$/, (m) => { const [a, b] = [rat(m[1])[1], rat(m[2])[1]], [l, r] = divide(times(a, b), gcdP(a, b)); expect(r.every((c) => abs(c) < 1e-5), m[0]).toBe(true); return (o) => eqP(poly(o).map((c) => Math.round(c)), l.map((c) => Math.round(c))); }],
    SIMP,
  ],
  "4.5.1": [
    [/^(?:Solve (.+)\.|Which number solves (.+)\?|What are the solutions of (.+)\?)$/, (m) => isSol(solve(m[1] ?? m[2] ?? m[3]))],
    [/^One .+ in (\d+) hours, and a second .+ in (\d+) hours\. How long /, (m) => is(1 / (1 / +m[1] + 1 / +m[2]))],
    [/^Two .+ together .+ in (\d+) hours\. The first one alone needs (\d+) hours\. How (?:long|many hours) does the second one need alone\?$/, (m) => is(1 / (1 / +m[1] - 1 / +m[2]))],
    [/ travels (\d+) (\w+) in the same time in which .+ travels (\d+) \2\. The first one is (\d+) (km\/h|mph) faster\. (?:How fast is|What is the speed of) the (first|second) one\?$/, (m) => { const x = (+m[3] * +m[4]) / (+m[1] - +m[3]); return (o) => { expect(o.endsWith(` ${m[5]}`), o).toBe(true); return is(m[6] === "first" ? x + +m[4] : x)(o); }; }],
  ],
  "4.5.2": [
    [new RegExp(`${VAL}x (?:=|is) ${N}${HELP}`), (m) => is(atR(rat(m[1]), must(m[2])))],
    [/^For which (?:number )?x is (.+) (equal to 0|not defined)\?$/, (m) => { const r = rat(m[1]); return is(one(real(m[2] === "not defined" ? r[1] : red(r)[0]), m[0])); }],
    [re("^Put x = # into (.+)\\. Then put the result in for x once more\\. "), (m) => { const r = rat(m[2]); return is(atR(r, atR(r, must(m[1])))); }],
  ],
  "4.5.3": [
    [new RegExp(`${VAL}x = ${N} and y = ${N}${HELP}`), (m) => is(atR(rat(m[1], "x", { y: must(m[3]) }), must(m[2])))],
    [new RegExp(`${VAL}a = ${N}, b = ${N} and c = ${N}${HELP}`), (m) => is(atR(rat(m[1], "a", { b: must(m[3]), c: must(m[4]) }), must(m[2])))],
    [re("^x/y = #\\. (?:What is|Find) the value of (.+)[?.]$"), (m) => is(atR(rat(m[2], "x", { y: 1 }), must(m[1])))],
  ],
};
export const checkT4 = (q: Question, id: string): boolean | null => run(T[id.slice(5).replace("/us", "")], q);
