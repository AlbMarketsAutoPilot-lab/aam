// Algebra 2 Topic 7, Lessons 7.1 to 7.3: ratios in right triangles, angles and radians, the unit circle and exact values (Common Core
// G-SRT.C.6 to C.8, F-TF.A.1, F-TF.A.2, F-TF.A.3). All of it is new: no grade before has sine, cosine, tangent or radians.
import { int, pick, type Rnd } from "../gk";
import { de, rd } from "./log06";
import { dT, deg, ex, fd, type Fn, fr, fv, N, NO, pT, rat, REC, rT, SAY, su, T3, tri, uc, V, D2 } from "./trig07";
import { abs, form, gcd, type Gen, half, imp, isI, M, nb, type NC, P, retry, sZ, type TC, u, X, z } from "./shared";

export const wh = (r: Rnd, e: string) => form(r, `What is ${e}?`, `Find ${e}.`), ev = (r: Rnd, e: string) => form(r, `What is the exact value of ${e}?`, `Find the exact value of ${e}.`);
export const qt = (a: number, b: number) => imp(a / b);
const SCT: Fn[] = ["sin", "cos", "tan"], RCT: Fn[] = ["csc", "sec", "cot"], ALL: Fn[] = [...SCT, ...RCT];
/** a right triangle: the leg opposite θ, the leg beside θ, the hypotenuse; `k` makes it larger */
const leg = (r: Rnd, k = 1) => { const [a, b, c] = pick(r, T3), s = half(r); return { o: (s ? a : b) * k, a: (s ? b : a) * k, h: c * k }; };
type Tr = { o: number; a: number; h: number };
/** its picture, θ at the base or at the top; `hide` leaves a label out */
const pTri = (r: Rnd, t: Tr, o: { top?: boolean; hide?: "o" | "a" | "h"; n?: string } = {}) => {
  const L = { o: sZ(t.o), a: sZ(t.a), h: sZ(t.h) }; if (o.hide) L[o.hide] = ""; const n = o.n ?? "θ", fl = half(r) ? { fl: true } : {};
  return o.top ? tri(t.o, t.a, { b: L.o, v: L.a, s: L.h, T: n, ...fl }) : tri(t.a, t.o, { b: L.a, v: L.o, s: L.h, A: n, ...fl });
};
const isR: Record<Fn, string> = { sin: "the sine", cos: "the cosine", tan: "the tangent", csc: "the cosecant", sec: "the secant", cot: "the cotangent" };
const big = (s: string) => s[0].toUpperCase() + s.slice(1);
/** the other ratios of the same triangle as wrong options */
const other = (f: Fn, t: Tr, l: Fn[] = ALL): TC => l.filter((g) => g !== f).map((g) => [imp(rat(g, t.o, t.a, t.h)), `That is ${SAY[g]}, so it is ${isR[g]}.`]);
const why = (f: Fn, t: Tr) => `${big(isR[f])} is ${SAY[f]}: ${({ sin: [t.o, t.h], cos: [t.a, t.h], tan: [t.o, t.a], csc: [t.h, t.o], sec: [t.h, t.a], cot: [t.a, t.o] } as Record<Fn, number[]>)[f].join("/")}`;
const end = (f: Fn, t: Tr) => { const w = why(f, t), v = imp(rat(f, t.o, t.a, t.h)); return `${w}${w.endsWith(v) ? "" : `, and that is ${v}`}.`; };
const sq = (n: number) => `${sZ(n)}²`;

// ======================= 7.1.1 trigonometric ratios: sin, cos and tan =======================
/** before 7.1.4, the three reciprocals are only ratios that are upside down */
const flip = (f: Fn, t: Tr): TC => RCT.map((g) => [imp(rat(g, t.o, t.a, t.h)), g === REC[f] ? "That ratio is upside down." : `For ${f} θ, use ${SAY[f]}.`]);
const r1: Gen[] = [
  retry((r, l) => { const t = leg(r), f = pick(r, SCT); return V(r, l, form(r, `The triangle shows an angle θ. What is ${f} θ?`, `Look at the angle θ. Find ${f} θ.`), imp(rat(f, t.o, t.a, t.h)), other(f, t, SCT), end(f, t), flip(f, t), pTri(r, t)); }),
  retry((r, l) => {
    const t = leg(r), f = pick(r, SCT), g = half(r), v = imp(rat(f, t.o, t.a, t.h)), [A, B] = g ? ["A", "B"] : ["B", "A"], n: TC = f === "tan" ? [["sin", A], ["cos", A], ["tan", B]].map(([q, p]) => [nb(`${q} ${p}`), p === B ? `From angle ${B}, the two legs change places.` : `That has the hypotenuse below the line. Here, ${v} is a leg divided by a leg.`]) : [[f === "sin" ? "cos" : "sin", A], ["tan", A], ["tan", B]].map(([q, p]) => [nb(`${q} ${p}`), q === "tan" ? "The tangent does not use the hypotenuse." : `That uses the leg ${q === "sin" ? "opposite" : "beside"} angle ${p}.`]);
    return P(r, l, `The triangle has a right angle at C. The leg opposite ${nb(`angle ${A}`)} is ${t.o} long, the leg opposite ${nb(`angle ${B}`)} is ${t.a} long, and the hypotenuse is ${t.h} long. ${form(r, `Which ratio is ${v}?`, `What is equal to ${v}?`)}`, nb(`${f} ${A}`), n, `For ${nb(`angle ${A}`)}, ${isR[f]} is ${SAY[f]}, and that is ${v}.`, g ? tri(t.a, t.o, { A: "A", T: "B" }) : tri(t.o, t.a, { A: "A", T: "B" }));
  }),
  retry((r, l) => {
    const t = leg(r, pick(r, [1, 1, 2])), f = pick(r, SCT), hide = f === "sin" ? "a" : f === "cos" ? "o" : "h", miss = pick(r, (["o", "a", "h"] as const).filter((x) => x !== hide)), [p, q] = miss === "h" ? [t.o, t.a] : [t.h, miss === "o" ? t.a : t.o], m = t[miss];
    return V(r, l, `${form(r, "First find the missing side.", "One side is missing.")} ${wh(r, `${f} θ`)}`, imp(rat(f, t.o, t.a, t.h)), [...other(f, t, SCT), miss === "h" ? [qt(f === "sin" ? t.o : t.a, t.o + t.a), "The hypotenuse is not the sum of the legs. Use the Pythagorean Theorem."] : [qt(f === "cos" ? t.h - t.o : f === "sin" ? t.h - t.a : miss === "o" ? t.h - t.a : t.o, f === "tan" ? (miss === "o" ? t.a : t.h - t.o) : t.h), "The missing leg is not the difference of the sides. Use the Pythagorean Theorem."]], `${nb(miss === "h" ? `${sq(p)} + ${sq(q)} = ${sq(m)}` : `${sq(p)} ${M} ${sq(q)} = ${sq(m)}`)}, so the missing side is ${m}. ${end(f, t)}`, flip(f, t), pTri(r, t, { hide: miss }));
  }),
  retry((r, l) => { const t = leg(r, pick(r, [2, 3, 4])), f = pick(r, SCT); if (t.h > 90) return undefined; const s: Tr = { o: t.a, a: t.o, h: t.h }; return V(r, l, `The angle θ is at the top. ${form(r, `What is ${f} θ in simplest form?`, `Find ${f} θ in simplest form.`)}`, imp(rat(f, t.o, t.a, t.h)), [[imp(rat(f, s.o, s.a, s.h)), "That belongs to the other acute angle. Start from θ: the opposite leg does not touch it."], ...other(f, t, SCT)], end(f, t), flip(f, t), pTri(r, t, { top: true })); }),
  retry((r, l) => {
    const t = leg(r), [f, g] = pick(r, [["sin", "tan"], ["sin", "cos"], ["cos", "tan"], ["cos", "sin"], ["tan", "sin"], ["tan", "cos"]] as [Fn, Fn][]), G = (q: Fn) => imp(rat(q, t.o, t.a, t.h)), m = f === "sin" ? t.a : f === "cos" ? t.o : t.h;
    return V(r, l, `θ is an acute angle, and ${nb(`${f} θ = ${G(f)}`)}. ${wh(r, `${g} θ`)}`, G(g), [...other(g, t, SCT).filter(([x]) => x !== G(f)), [imp(1 / rat(f, t.o, t.a, t.h)), `That only turns ${G(f)} over.`], [imp(rat(g === "tan" ? "cot" : g === "sin" ? "csc" : "sec", t.o, t.a, t.h)), "The ratio is upside down."]], `Draw a triangle with these two sides. The third side is ${m}, because ${nb(`${t.o < t.a ? `${sq(t.o)} + ${sq(t.a)}` : `${sq(t.a)} + ${sq(t.o)}`} = ${sq(t.h)}`)}. ${end(g, t)}`, flip(g, t));
  }),
  retry((r, l) => {
    const t = leg(r), k = int(r, 2, 9), [f, kn, as] = pick(r, [["tan", "h", "o"], ["tan", "h", "a"], ["sin", "o", "a"], ["cos", "a", "o"], ["tan", "o", "h"], ["sin", "a", "h"]] as [Fn, keyof Tr, keyof Tr][]), nm = { o: "the leg opposite θ", a: "the leg beside θ", h: "the hypotenuse" }, A = t[as] * k, rest = (["o", "a", "h"] as const).find((x) => x !== kn && x !== as)!;
    return N(r, l, `In a right triangle, ${nb(`${f} θ = ${imp(rat(f, t.o, t.a, t.h))}`)}, and ${nm[kn]} is ${t[kn] * k} long. ${form(r, `How long is ${nm[as]}?`, `Find the length of ${nm[as]}.`)}`, A, [[t[rest] * k, `That is ${nm[rest]}.`], [t[as], `That is the side of the small triangle. All sides are ${k} times as long here.`], [A + t[as], `Divide ${t[kn] * k} by ${t[kn]} to get the factor.`], [t[as] + t[kn] * (k - 1), "All sides grow by the same factor, not by the same amount."]], `The sides ${t.o}, ${t.a} and ${t.h} have this ratio. Here ${nb(`${t[kn] * k} ÷ ${t[kn]} = ${k}`)}, so every side is ${k} times as long: ${nb(`${t[as]} ${X} ${k} = ${A}`)}.`);
  }),
];

// ======================= 7.1.2 trigonometric ratios: find a side length (Metric and US) =======================
/** the values to two decimal places */
const AG = [20, 25, 28, 32, 35, 37, 40, 42, 48, 50, 52, 55, 58, 62, 65, 70];
const v2 = (f: Fn, d: number) => rd(fv(f, d), 2), val3 = (d: number) => `${nb(`sin ${d}° ≈ ${de(v2("sin", d))}`)}, ${nb(`cos ${d}° ≈ ${de(v2("cos", d))}`)}, ${nb(`tan ${d}° ≈ ${de(v2("tan", d))}`)}`;
const LU = () => u("m", "ft"), LW = () => u("meters", "feet"), lo = { f: de, u: 1, int: false };
const sid = (d: number, o: { a?: string; o?: string; h?: string; top?: boolean }) => { const x = Math.tan(d * D2); return o.top ? tri(x, 1, { b: o.o, v: o.a, s: o.h, T: dT(d) }) : tri(1, x, { b: o.a, v: o.o, s: o.h, A: dT(d) }); };
const WY: Record<string, string> = { sin: "The sine uses the opposite leg and the hypotenuse.", cos: "The cosine uses the leg beside the angle and the hypotenuse.", tan: "The tangent uses the two legs." };
const mul = (L: number, f: Fn, d: number): NC => [...SCT.filter((g) => g !== f).map((g): [number, string] => [rd(L * v2(g, d), 2), WY[g]]), [rd(L / v2(f, d), 1), "Here you must multiply, not divide."], [rd(L - L * v2(f, d), 2), "That subtracts the two lengths."]];
const sd: Gen[] = [
  retry((r, l) => {
    const d = pick(r, AG), L = int(r, 2, 30) * u(1, 2), f = pick(r, ["sin", "cos"] as Fn[]), A = rd(L * v2(f, d), 2), w = f === "sin" ? { o: "x" } : { a: "x" };
    return N(r, l, `${val3(d)}. ${form(r, "About how long is the side x?", "What is the length of x, about?")}`, A, mul(L, f, d), `x is ${f === "sin" ? "opposite the angle" : "beside the angle"}, and ${L} ${LW()} is the hypotenuse. So ${nb(`x = ${L} ${X} ${f} ${d}° ≈ ${de(A)}`)}.`, { ...lo, f: (v) => `${de(v)} ${LU()}`, ...sid(d, { h: `${L} ${LU()}`, ...w }) });
  }),
  retry((r, l) => {
    const d = pick(r, AG), L = int(r, 3, 40), k = pick(r, [0, 1, 2, 3, 4, 5]), [f, kn, un] = ([["sin", "h", "o"], ["cos", "h", "a"], ["tan", "a", "o"], ["sin", "o", "h"], ["cos", "a", "h"], ["tan", "o", "a"]] as [Fn, string, string][])[k], up = un === "o" || (un === "a" && f === "cos"), E = (g: Fn, t: boolean) => nb(`${g} ${d}° = ${t ? `x/${L}` : `${L}/x`}`);
    return P(r, l, form(r, "Which equation is right for x?", "With which equation can you find x?"), E(f, up), [[E(f, !up), `The fraction is upside down. ${WY[f]}`], ...SCT.filter((g) => g !== f).flatMap((g): TC => [[E(g, up), WY[g]]])], `${WY[f]} So ${E(f, up)}.`, sid(d, { [kn]: `${L} ${LU()}`, [un]: "x" }));
  }),
  retry((r, l) => {
    const d = pick(r, AG), L = int(r, 2, 30) * u(1, 2), A = rd(L * v2("tan", d), 2), top = half(r);
    return N(r, l, `${val3(d)}. ${form(r, "About how long is the side x?", "What is the length of x, about?")}`, A, mul(L, "tan", d), `x is opposite the angle, and ${L} ${LW()} is the leg beside it. So ${nb(`x = ${L} ${X} tan ${d}° ≈ ${de(A)}`)}.`, { ...lo, f: (v) => `${de(v)} ${LU()}`, ...sid(d, { a: `${L} ${LU()}`, o: "x", ...(top ? { top } : {}) }) });
  }),
  retry((r, l) => {
    const k = int(r, 0, 2), d = pick(r, k === 0 ? [62, 65, 70] : k === 1 ? [20, 25] : AG), f: Fn = k < 2 ? "sin" : "tan", L = k === 0 ? int(r, u(3, 8), u(8, 24)) : k === 1 ? int(r, u(20, 60), u(90, 300)) : int(r, u(8, 25), u(60, 200)), A = rd(L * v2(f, d), 2);
    const s = [`A ladder is ${L} ${LW()} long and leans against a wall. It makes an angle of ${d}° with the ground. ${form(r, "About how high up the wall does it reach?", "How high does the ladder reach, about?")}`, `A straight hiking path is ${L} ${LW()} long. It climbs at an angle of ${d}°. ${form(r, "About how many vertical WW do you gain on it?", "How much higher is its end, about?").replace("WW", LW())}`, `You stand ${L} ${LW()} from the foot of a tree. From the ground there, the angle up to its top is ${d}°. ${form(r, "About how tall is the tree?", "What is the height of the tree, about?")}`][k];
    return N(r, l, `${s} ${val3(d)}.`, A, mul(L, f, d), `The height is opposite the angle, and ${k < 2 ? "the given length is the hypotenuse" : "the distance is the leg beside the angle"}. So use the ${f === "sin" ? "sine" : "tangent"}: ${nb(`${L} ${X} ${de(v2(f, d))} = ${de(A)}`)}.`, { ...lo, f: (v) => `${de(v)} ${LU()}` });
  }),
  retry((r, l) => {
    const d = pick(r, AG), A = int(r, 2, 20) * u(5, 10), f = pick(r, ["sin", "cos"] as Fn[]), L = rd(A * v2(f, d), 2), g: Fn = f === "sin" ? "cos" : "sin";
    return N(r, l, `${val3(d)}. ${form(r, "About how long is the side x?", "What is the length of x, about?")}`, A, [[rd(L * v2(f, d), 1), "x is the hypotenuse, so it must be longer than the leg. Divide."], [rd(L / v2(g, d), 1), WY[g]], [rd(L / v2("tan", d), 1), WY.tan], [rd(L * v2("tan", d), 1), WY.tan]], `x is the hypotenuse: ${nb(`${f} ${d}° = ${de(L)}/x`)}. So ${nb(`x = ${de(L)} ÷ ${de(v2(f, d))} = ${A}`)}.`, { ...lo, f: (v) => `${de(v)} ${LU()}`, ...sid(d, { h: "x", [f === "sin" ? "o" : "a"]: `${de(L)} ${LU()}` }) });
  }),
  retry((r, l) => {
    const k = int(r, 0, 1), d = pick(r, k ? [20, 25, 28, 32, 35] : [20, 25, 28, 32]), f: Fn = k ? "tan" : "sin", A = int(r, 2, 15) * (k ? u(20, 50) : u(5, 20)), L = rd(A * v2(f, d), 2), g: Fn = k ? "sin" : "cos";
    const s = k ? `From the top of a lighthouse, a boat is seen at an angle of ${d}° below the horizontal line. The top is ${de(L)} ${LW()} above the sea. ${form(r, "About how far is the boat from the foot of the lighthouse?", "What is the distance from the boat to the foot of the lighthouse, about?")}` : `The string of a kite is tight and makes an angle of ${d}° with the ground. The kite is ${de(L)} ${LW()} above the ground. ${form(r, "About how long is the string?", "What is the length of the string, about?")}`;
    return N(r, l, `${s} ${val3(d)}.`, A, [[rd(L * v2(f, d), 1), "The unknown side stands below the line of the ratio, so divide."], [rd(L / v2(g, d), 1), WY[g]], [rd(L / v2(k ? "cos" : "tan", d), 1), WY[k ? "cos" : "tan"]], [rd(L * v2(k ? "sin" : "cos", d), 1), "Look which side is unknown: it stands below the line."]], `${k ? `The boat sees the top at the same angle, ${d}°. The height is opposite it, and the distance is beside it` : "The height is opposite the angle, and the string is the hypotenuse"}: ${nb(`${f} ${d}° = ${de(L)}/x`)}. So ${nb(`x = ${de(L)} ÷ ${de(v2(f, d))} = ${A}`)}.`, { ...lo, f: (v) => `${de(v)} ${LU()}` });
  }),
];

// ======================= 7.1.3 special right triangles =======================
const t45 = (o: object) => tri(1, 1, { A: "45°", T: "45°", ...o }), t30 = (r: Rnd, o: { s?: string; l?: string; h?: string }) => (half(r) ? tri(Math.sqrt(3), 1, { A: "30°", T: "60°", b: o.l, v: o.s, s: o.h }) : tri(1, Math.sqrt(3), { A: "60°", T: "30°", b: o.s, v: o.l, s: o.h }));
const S45 = "In a 45-45-90 triangle, the hypotenuse is √2 times as long as a leg.", S30 = "In a 30-60-90 triangle, the hypotenuse is 2 times the short leg, and the long leg is √3 times the short leg.";
const sp: Gen[] = [
  retry((r, l) => { const n = int(r, 2, 25); return V(r, l, form(r, "What is the exact length of x?", "Find the exact length of x."), su(n, 2), [[su(n, 3), "√3 belongs to the 30-60-90 triangle."], [sZ(2 * n), "Twice as long is the hypotenuse of a 30-60-90 triangle."], [su(n, 2, 2), "That is shorter than the leg. The hypotenuse is the longest side."], [sZ(n), "Only the two legs are equal."]], `${S45} So ${nb(`x = ${su(n, 2)}`)}.`, [], t45({ b: sZ(n), s: "x" })); }),
  retry((r, l) => { const n = int(r, 2, 25), h = half(r); return V(r, l, form(r, "What is the exact length of x?", "Find the exact length of x."), h ? sZ(2 * n) : su(n, 3), [[h ? su(n, 3) : sZ(2 * n), `That is the ${h ? "long leg" : "hypotenuse"}.`], [su(n, 2), "√2 belongs to the 45-45-90 triangle."], [su(n, 3, h ? 1 : 2), h ? "That is the long leg." : "Do not divide by 2. Start from the short leg."], [sZ(3 * n), "The factor is √3, not 3."]], `${S30} So ${nb(`x = ${h ? 2 * n : su(n, 3)}`)}.`, [], t30(r, { s: sZ(n), [h ? "h" : "l"]: "x" })); }),
  retry((r, l) => {
    const n = int(r, 2, 20), h = half(r), A = h ? su(n, 3) : sZ(2 * n);
    return V(r, l, form(r, "What is the exact length of x?", "Find the exact length of x."), A, h ? [[sZ(n), "That is the short leg."], [su(2 * n, 3), `Take half of ${2 * n} first: the short leg is ${n}.`], [su(n, 2), "√2 belongs to the 45-45-90 triangle."], [su(2 * n, 3, 3), "First find the short leg. It is half the hypotenuse."]] : [[sZ(n), "That is the short leg."], [sZ(3 * n), "Divide by √3 to get the short leg, then double it."], [su(2 * n, 3), "First divide by √3 to get the short leg."], [su(n, 6), "√2 belongs to the 45-45-90 triangle."]], `${S30} The short leg is ${n}, so ${nb(`x = ${A}`)}.`, [], t30(r, h ? { h: sZ(2 * n), l: "x" } : { l: su(n, 3), h: "x" }));
  }),
  retry((r, l) => {
    const d = pick(r, [30, 45, 60]), f = pick(r, SCT), A = ex(fv(f, d)), q = 90 - d, W = (g: Fn, e: number): [string, string] => [ex(fv(g, e)), `That is ${fd(g, e)}.`], k = int(r, 2, 9);
    const E = half(r) ? 1 : k; return V(r, l, ev(r, `${E === 1 ? "" : `${E} × `}${fd(f, d)}`), ex(E * fv(f, d)), ([...SCT.filter((g) => g !== f).map((g) => W(g, d)), d === 45 ? W("sin", 60) : W(f, q), W(f, d === 45 ? 30 : 45)] as TC).map(([t, w]) => [E === 1 ? t : ex(E * [30, 45, 60].flatMap((e) => SCT.map((g) => fv(g, e))).find((v) => ex(v) === t)!), E === 1 ? w : w.replace(/That is/, `That is ${E} times`)]), `${d === 45 ? "The legs 1 and 1 have the hypotenuse √2." : "The sides 1, √3 and 2 make a 30-60-90 triangle."} So ${nb(`${fd(f, d)} = ${A}`)}${E === 1 ? "" : `, and ${E} times as much is ${ex(E * fv(f, d))}`}.`);
  }),
  retry((r, l) => { const n = int(r, 3, 30); return V(r, l, `The hypotenuse of a 45-45-90 triangle is ${n} long. ${form(r, "How long is each leg, exactly?", "What is the exact length of a leg?")}`, su(n, 2, 2), [[su(n, 2), "That is longer than the hypotenuse. Divide by √2."], [imp(n / 2), "Half the hypotenuse is the short leg of a 30-60-90 triangle."], [su(n, 3, 2), "√3 belongs to the 30-60-90 triangle."], [su(n, 2, 4), `${n} divided by √2 is ${su(n, 2, 2)}.`]], `${S45} So a leg is ${n} ÷ √2. Multiply above and below the line by √2: ${su(n, 2, 2)}.`); }),
  retry((r, l) => {
    const n = int(r, 2, 30), h = half(r), A = h ? su(2 * n, 3, 3) : su(n, 3, 3);
    return V(r, l, `In a 30-60-90 triangle, the long leg is ${n} long. ${form(r, `How long is the ${h ? "hypotenuse" : "short leg"}, exactly?`, `What is the exact length of the ${h ? "hypotenuse" : "short leg"}?`)}`, A, [[h ? su(n, 3, 3) : su(2 * n, 3, 3), `That is the ${h ? "short leg" : "hypotenuse"}.`], [su(n, 3), "The long leg is √3 times the short one. So divide by √3 first."], [h ? sZ(2 * n) : imp(n / 2), `${h ? "Twice" : "Half"}: that uses the long leg as if it were the ${h ? "short one" : "hypotenuse"}.`], [su(n, 2, 2), "√2 belongs to the 45-45-90 triangle."]], `The short leg is ${n} ÷ √3, and that is ${su(n, 3, 3)}.${h ? ` The hypotenuse is twice as long: ${A}.` : ""}`);
  }),
];

// ======================= 7.1.4 trigonometric ratios: csc, sec and cot =======================
const rc: Gen[] = [
  retry((r, l) => { const t = leg(r), f = pick(r, RCT); return V(r, l, form(r, `The triangle shows an angle θ. What is ${f} θ?`, `Look at the angle θ. Find ${f} θ.`), imp(rat(f, t.o, t.a, t.h)), [...other(f, t, RCT), [imp(rat(REC[f], t.o, t.a, t.h)), `That is ${REC[f]} θ. Turn it over.`]], end(f, t), other(f, t), pTri(r, t)); }),
  retry((r, l) => { const t = leg(r), f = pick(r, RCT), g = REC[f], G = (q: Fn) => imp(rat(q, t.o, t.a, t.h)); return V(r, l, `θ is an acute angle, and ${nb(`${g} θ = ${G(g)}`)}. ${wh(r, `${f} θ`)}`, G(f), other(f, t).filter(([x]) => x !== G(g)), `${big(isR[f])} is the reciprocal of ${isR[g]}: ${nb(`${f} θ = 1/${g} θ`)}. Turn ${G(g)} over.`, [[G(g), `That is still ${g} θ.`]]); }),
  retry((r, l) => {
    const t = leg(r, pick(r, [1, 1, 2])), f = pick(r, RCT), g = REC[f], hide = g === "sin" ? "a" : g === "cos" ? "o" : "h", miss = pick(r, (["o", "a", "h"] as const).filter((x) => x !== hide)), [p, q] = miss === "h" ? [t.o, t.a] : [t.h, miss === "o" ? t.a : t.o];
    return V(r, l, `${form(r, "First find the missing side.", "One side is missing.")} ${wh(r, `${f} θ`)}`, imp(rat(f, t.o, t.a, t.h)), [...other(f, t, RCT), [imp(rat(g, t.o, t.a, t.h)), `That is ${g} θ. Turn it over.`]], `${nb(miss === "h" ? `${sq(p)} + ${sq(q)} = ${sq(t[miss])}` : `${sq(p)} ${M} ${sq(q)} = ${sq(t[miss])}`)}, so the missing side is ${t[miss]}. ${end(f, t)}`, other(f, t), pTri(r, t, { hide: miss, top: half(r) }));
  }),
  retry((r, l) => {
    const t = leg(r), f = pick(r, RCT), g = half(r), v = imp(rat(f, t.o, t.a, t.h)), [A, B] = g ? ["A", "B"] : ["B", "A"], n: TC = f === "cot" ? [[nb(`tan ${A}`), `tan ${A} is ${imp(t.o / t.a)}. Turn it over.`], [nb(`cot ${B}`), `From angle ${B}, the two legs change places.`], [nb(`sec ${A}`), "The secant has the hypotenuse above the line."]] : [[nb(`${f === "csc" ? "sec" : "csc"} ${A}`), `That divides the hypotenuse by the leg ${f === "csc" ? "beside" : "opposite"} angle ${A}.`], [nb(`${REC[f]} ${A}`), `${v} is greater than 1. ${REC[f]} ${A} is its reciprocal.`], [nb(`cot ${A}`), "The cotangent does not use the hypotenuse."], [nb(`${f} ${B}`), `From angle ${B}, the two legs change places.`]];
    return P(r, l, `The triangle has a right angle at C. The leg opposite ${nb(`angle ${A}`)} is ${t.o} long, the leg opposite ${nb(`angle ${B}`)} is ${t.a} long, and the hypotenuse is ${t.h} long. ${form(r, `Which ratio is ${v}?`, `What is equal to ${v}?`)}`, nb(`${f} ${A}`), n, `For ${nb(`angle ${A}`)}, ${isR[f]} is ${SAY[f]}, and that is ${v}.`, g ? tri(t.a, t.o, { A: "A", T: "B" }) : tri(t.o, t.a, { A: "A", T: "B" }));
  }),
  retry((r, l) => {
    const d = pick(r, [30, 45, 60]), f = pick(r, RCT), k = pick(r, [1, 1, 2, 3, 4, 5, 6]), W = (g: Fn, e: number): [string, string] => [ex(k * fv(g, e)), `That is ${k === 1 ? "" : `${k} times `}${fd(g, e)}.`];
    return V(r, l, ev(r, `${k === 1 ? "" : `${k} × `}${fd(f, d)}`), ex(k * fv(f, d)), [W(REC[f], d), ...RCT.filter((g) => g !== f).map((g) => W(g, d)), ...(d === 45 ? [W(f, 60)] : [W(f, 90 - d)])], `${nb(`${fd(REC[f], d)} = ${ex(fv(REC[f], d))}`)}. Its reciprocal is ${ex(fv(f, d))}${k === 1 ? "" : `, and ${k} times as much is ${ex(k * fv(f, d))}`}.`, [W(f, 30), W(f, 60), W(f, 45)]);
  }),
  retry((r, l) => {
    const t = leg(r), [f, g] = pick(r, [["csc", "cot"], ["csc", "sec"], ["sec", "cot"], ["sec", "csc"], ["cot", "csc"], ["cot", "sec"], ["csc", "tan"], ["sec", "tan"]] as [Fn, Fn][]), G = (q: Fn) => imp(rat(q, t.o, t.a, t.h)), m = f === "csc" ? "a" : f === "sec" ? "o" : "h";
    return V(r, l, `θ is an acute angle, and ${nb(`${f} θ = ${G(f)}`)}. ${wh(r, `${g} θ`)}`, G(g), other(g, t).filter(([x]) => x !== G(f) && x !== G(REC[f])), `Draw a triangle with these two sides. The third side is ${t[m]}, because ${nb(`${sq(Math.min(t.o, t.a))} + ${sq(Math.max(t.o, t.a))} = ${sq(t.h)}`)}. ${end(g, t)}`, [[G(REC[f]), `That only turns ${G(f)} over.`]]);
  }),
];

// ======================= 7.2.1 convert between radians and degrees =======================
const DG = [15, 20, 36, 40, 50, 54, 70, 72, 75, 80, 100, 105, 108, 110, 126, 130, 140, 144, 160, 165, 195, 200, 216, 220, 250, 252, 260, 280, 285, 288, 320, 324, 340, 345];
const HP = "180° is π radians";
const offR = (d: number): TC => [[rT(2 * d), "180° is π radians, not 2π."], [rT(d / 2), "360° is 2π radians, not π."], [rT(d + (d > 90 ? -10 : 10)), `Check: ${rT(d + (d > 90 ? -10 : 10))} is ${dT(d + (d > 90 ? -10 : 10))}.`], [rT(d > 180 ? 360 - d : 180 - d), `That angle and ${dT(d)} make ${d > 180 ? "a full" : "a half"} turn together.`], [imp(d / 180), "π is missing."]].filter(([t]) => t.length < 9) as TC;
const cv: Gen[] = [
  retry((r, l) => { const d = pick(r, DG), A = rT(d), g = gcd(d, 180); return V(r, l, form(r, `Change ${dT(d)} to radians.`, `How many radians are ${dT(d)}?`), A, offR(d), `${HP}. So ${dT(d)} is ${nb(`${d}π/180 = ${A}`)}. Both numbers were divided by ${g}.`); }),
  retry((r, l) => { const d = pick(r, DG), k = Number(/^\d*/.exec(rT(d))![0] || 1), q = 180 / gcd(d, 180); return N(r, l, form(r, `Change ${rT(d)} radians to degrees.`, `How many degrees are ${rT(d)} radians?`), d, [[2 * d, "π radians is 180°, not 360°."], [d / 2, "π radians is 180°, not 90°."], [180 / q, `That is only π/${q}. Multiply by ${k}.`], [d > 180 ? 360 - d : 180 - d, `That is what is missing to ${d > 180 ? 360 : 180}°.`]].filter(([v]) => isI(v as number)) as NC, `${HP}. So π/${q} is ${nb(`180° ÷ ${q} = ${180 / q}°`)}${k === 1 ? "" : `, and ${k} times as much is ${dT(d)}`}.`, deg); }),
  retry((r, l) => {
    const d = pick(r, [-1, 1]) * pick(r, [75, 105, 135, 210, 225, 300, 315, 330, 390, 405, 420, 450, 480, 495, 540, 570, 600, 630, 660]), b = half(r), s = Math.sign(d);
    if (b) return V(r, l, form(r, `Change ${dT(d)} to radians.`, `How many radians are ${dT(d)}?`), rT(d), [[rT(-d), "The sign of the angle stays the same."], [rT(2 * d), "180° is π radians, not 2π."], [rT(d / 2), "360° is 2π radians, not π."], [rT(d - s * 30), `Check: that is ${dT(d - s * 30)}.`]], `${HP}. So divide by 180 and write π: ${nb(`${sZ(d)}π/180 = ${rT(d)}`)}.`);
    return N(r, l, form(r, `Change ${rT(d)} radians to degrees.`, `How many degrees are ${rT(d)} radians?`), d, [[-d, "The sign of the angle stays the same."], [2 * d, "π radians is 180°, not 360°."], [d - s * 180, "That is half a turn less."], [d + s * 30, "Put 180° in the place of π, and work it out once more."]], `${HP}. Put 180° in the place of π: the result is ${dT(d)}.`, { ...deg, below: true });
  }),
  retry((r, l) => { const [n, q] = pick(r, [[1, 3], [2, 3], [1, 5], [2, 5], [3, 5], [4, 5], [1, 6], [5, 6], [3, 8], [5, 8], [7, 8], [1, 9], [2, 9], [4, 9], [1, 10], [3, 10], [7, 10], [5, 12], [7, 12], [1, 12], [3, 4], [5, 4], [3, 2]]), d = (360 * n) / q, S = pick(r, ["A wheel", "A windmill", "A dancer", "A turntable"]); return V(r, l, `${S} makes ${n}/${q} of a full turn. ${form(r, "Through how many radians does it turn?", "What is this angle in radians?")}`, rT(d), [[rT(d / 2), "A full turn is 2π radians, not π."], [rT(2 * d), "A full turn is 2π radians, not 4π."], [imp(n / q), "That is the part of a turn. Multiply it by 2π."], [rT(abs(360 - d)), "That is the rest of the turn."]], `A full turn is 2π radians. ${nb(`${n}/${q} ${X} 2π = ${rT(d)}`)}.`, [[rT(d + 30), `That is ${dT(d + 30)}, but the angle is ${imp(d)}°.`]]); }),
  retry((r, l) => {
    const up = half(r), c = pick(r, [60, 75, 100, 120, 150, 200, 210, 240, 300]), ds = [0, 1, 2, 3].map(() => c + int(r, -6, 6) * 5); if (new Set(ds).size < 4) return undefined; const A = up ? Math.max(...ds) : Math.min(...ds), t = (d: number, i: number) => (i % 2 ? dT(d) : rT(d)), T = ds.map((d, i) => t(d, i)); if (T.some((x) => /\/(?:36|180|90)/.test(x))) return undefined;
    return P(r, l, form(r, `Which angle is the ${up ? "greatest" : "smallest"}?`, `Three of these angles are ${up ? "smaller" : "greater"} than the fourth one. Which is the ${up ? "greatest" : "smallest"}?`), T[ds.indexOf(A)], ds.flatMap((d, i): TC => (d === A ? [] : [[T[i], `That is ${i % 2 ? `${rT(d)} radians` : dT(d)}. Write all angles in degrees to compare them.`]])), `In degrees, the angles are ${[...ds].sort((a, b) => a - b).map(dT).join(", ")}. So the ${up ? "greatest" : "smallest"} one is ${dT(A)}.`);
  }),
  retry((r, l) => {
    const v = int(r, 3, 62) / 10, q = Math.floor(v / (Math.PI / 2)), e = v % (Math.PI / 2); if (e < 0.12 || e > 1.45) return undefined; const Q = ["I", "II", "III", "IV"], B = ["0 and π/2", "π/2 and π", "π and 3π/2", "3π/2 and 2π"], D = ["0 and 1.57", "1.57 and 3.14", "3.14 and 4.71", "4.71 and 6.28"];
    return P(r, l, `An angle of ${de(v)} ${v === 1 ? "radian" : "radians"} starts at the positive x-axis and turns counterclockwise. ${form(r, "In which quadrant does it end?", "Which quadrant does it end in?")}`, `Quadrant ${Q[q]}`, Q.flatMap((n, i): TC => (i === q ? [] : [[`Quadrant ${n}`, `Angles there lie between ${B[i]}. That is between ${D[i]}.`]])), `π is about 3.14, and half of it is about 1.57. So ${de(v)} lies between ${B[q]}.`);
  }),
];

// ======================= 7.2.2 radians and arc length (Metric and US) =======================
const SU = () => u("cm", "in."), SW = () => u("centimeters", "inches");
/** "5π/6" times a length: k·π/q as a text with its unit */
const pi = (v: number, un = true) => { const d = v * 180; return isI(Math.round(d * 1e6) / 1e6) ? `${rT(Math.round(d))}${un ? ` ${SU()}` : ""}` : "NaN"; };
const AR = [30, 36, 40, 45, 60, 72, 80, 90, 100, 108, 120, 135, 140, 144, 150, 160, 210, 216, 225, 240, 252, 270, 300, 315];
const arc: Gen[] = [
  retry((r, l) => {
    const d = pick(r, AR), R = int(r, 2, 30), s = (R * d) / 180; if (s * gcd(d, 180) > 90 * 60 || !isI(s * 2)) return undefined;
    return V(r, l, form(r, `The angle of this slice is ${rT(d)}. How long is its arc?`, `The slice has the angle ${rT(d)}. What is the length of its arc?`), pi(s), [[pi(2 * s), "That uses twice the radius."], [pi(s / 2), "Do not divide by 2. Multiply the radius by the angle."], [pi((R * R * d) / 360), "That is the number for the area. The arc is radius times angle."], [pi(2 * R - s > 0 ? 2 * R - s : 2 * R), 2 * R - s > 0 ? "That is the other part of the circle." : "That is the whole circle."]], `The arc is radius times angle in radians: ${nb(`${R} ${X} ${rT(d)} = ${pi(s, false)}`)}.`, [], uc(d, { sec: true, r: `${R} ${SU()}`, lab: rT(d), arc: "?" }));
  }),
  retry((r, l) => { const R = int(r, 2, 30), a = pick(r, [0.5, 1.5, 2, 2.5, 3, 0.8, 1.2, 1.4, 0.6, 3.5, 4]), s = rd(R * a, 2); return N(r, l, `A circle has a radius of ${R} ${SW()}. ${form(r, `How long is the arc of an angle of ${de(a)} radians?`, `An angle of ${de(a)} radians cuts off an arc. How long is it?`)}`, s, [[rd(2 * s, 2), "That uses twice the radius."], [rd(R + a, 2), "Multiply the radius by the angle. Do not add them."], [rd(R / a, 1), "Multiply, do not divide."], [rd((R * s) / 2, 2), "That is the number for the area of the slice."], [rd(s / 2, 2), "Do not divide by 2."]], `One radian cuts off an arc as long as the radius. So ${de(a)} radians make ${nb(`${R} ${X} ${de(a)} = ${de(s)}`)} ${SW()}.`, { f: (v) => `${de(v)} ${SU()}`, u: 1, int: false }); }),
  retry((r, l) => {
    const d = pick(r, AR), R = int(r, 2, 30), s = (R * d) / 180; if (!isI(s * 3) && !isI(s * 2)) return undefined;
    return N(r, l, `An angle of ${rT(d)} cuts off an arc of ${pi(s, false)} ${SW()}. ${form(r, "What is the radius of the circle?", "How long is the radius of this circle?")}`, R, [[2 * R, "That is the diameter."], [rd((s * d) / 180, 2), "Divide the arc by the angle. Do not multiply."], [s, "Only the π is gone. Divide by the whole angle."], [R / 2, `Divide by ${rT(d)} and not by twice as much.`]].filter(([v]) => isI(v as number)) as NC, `Arc = radius ${X} angle. So the radius is arc ÷ angle: ${nb(`${pi(s, false)} ÷ ${rT(d)} = ${R}`)}.`, { f: (v) => `${sZ(v)} ${SU()}`, int: true });
  }),
  retry((r, l) => {
    const m = pick(r, [5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55]), R = int(r, 3, u(40, 20)), s = (R * m) / 30; if (!isI(s * 6)) return undefined;
    return V(r, l, `The minute hand of a clock is ${R} ${SW()} long. ${form(r, `How far does its tip move in ${m} minutes?`, `What distance does its tip travel in ${m} minutes?`)}`, pi(s), [[pi(s / 2), "A full turn is 2π radians, not π."], [pi(2 * s), "The hand is the radius, not the diameter."], [pi(2 * R), "That is the way of a whole hour."], [pi(2 * R - s), `That is the way of the other ${60 - m} minutes.`]], `In ${m} minutes, the hand turns through ${nb(`${m}/60 ${X} 2π = ${rT(m * 6)}`)}. So its tip moves ${nb(`${R} ${X} ${rT(m * 6)} = ${pi(s, false)}`)} ${SW()}.`, [[pi(R), "That is the way of half an hour."]]);
  }),
  retry((r, l) => {
    const d = pick(r, AR), R = int(r, 2, 36), s = (R * d) / 180; if (!isI(s * 2)) return undefined;
    return V(r, l, `A circle has a radius of ${R} ${SW()}. ${form(r, `How long is the arc of an angle of ${dT(d)}?`, `What is the length of the arc for an angle of ${dT(d)}?`)}`, pi(s), [[`${sZ(R * d)} ${SU()}`, "The angle must be in radians first."], [pi(s / 2), `${dT(d)} is ${rT(d)}, not ${rT(d / 2)}.`], [pi(2 * s), "That uses the diameter."], [pi(abs(2 * R - s)), "That is the other part of the circle."]], `${dT(d)} is ${rT(d)} in radians. So the arc is ${nb(`${R} ${X} ${rT(d)} = ${pi(s, false)}`)} ${SW()} long.`, [[pi(2 * R), "That is the whole circle."]]);
  }),
  retry((r, l) => {
    const d = pick(r, AR), R = int(r, 2, 36), s = (R * d) / 180; if (!isI(s)) return undefined;
    return N(r, l, `On a circle with a radius of ${R} ${SW()}, an arc is ${pi(s, false)} ${SW()} long. ${form(r, "How many degrees has its angle?", "What is its angle in degrees?")}`, d, [[2 * d, "Arc ÷ radius gives radians, and π radians is 180°."], [d / 2, "Divide by the radius, not by the diameter."], [360 - d, "That is the angle of the other arc."], [180 - d, "That is the rest of a half turn."]].filter(([v]) => (v as number) > 0 && isI(v as number)) as NC, `The angle is ${nb(`${pi(s, false)} ÷ ${R} = ${rT(d)}`)}. With 180° in the place of π, that is ${dT(d)}.`, deg);
  }),
];

// ======================= 7.2.3 coterminal angles =======================
const cot: Gen[] = [
  retry((r, l) => { const d = int(r, 1, 71) * 5, A = d + 360; if (d % 90 === 0) return undefined; return P(r, l, form(r, `Which angle is coterminal with ${dT(d)}?`, `Which angle ends at the same place as ${dT(d)}?`), dT(A), [[dT(d + 180), "That is half a turn more. It ends on the opposite side."], [dT(d > 180 ? 540 - d : 360 - d), "That angle is its mirror image, or a part of the turn is missing."], [dT(-d), "That turns the same amount, but in the other direction."], [dT(d + 90), "That is only a quarter turn more."]], `Coterminal angles differ by full turns of 360°: ${nb(`${d}° + 360° = ${A}°`)}.`); }),
  retry((r, l) => { const d = int(r, 1, 71) * 5, n = pick(r, [-2, -1, 1, 2]), D = d + 360 * n; return N(r, l, `${form(r, `Which angle between 0° and 360° is coterminal with ${dT(D)}?`, `An angle of ${dT(D)} ends at the same place as an angle between 0° and 360°. Which one?`)}`, d, [[360 - d, "That turns the other way."], [d > 180 ? d - 180 : d + 180, "Take away full turns of 360°, not half turns."], [d > 90 ? d - 90 : d + 90, "A full turn has 360°."], [d > 270 ? d - 270 : d + 270 > 360 ? d + 45 : d + 270, `Work it out once more: ${D > 0 ? "subtract" : "add"} 360° until the angle is between 0° and 360°.`]], `${D > 0 ? "Subtract" : "Add"} ${abs(n) === 1 ? "one full turn" : "two full turns"}: ${nb(`${sZ(D)}° ${D > 0 ? M : "+"} ${360 * abs(n)}° = ${d}°`)}.`, { ...deg, ok: (v: number) => v > 0 && v < 360 }); }),
  retry((r, l) => { const q = pick(r, [3, 4, 5, 6, 8, 9, 10, 12]), k = pick(r, [...Array(2 * q - 1).keys()].map((i) => i + 1).filter((i) => gcd(i, q) === 1)), d = (180 * k) / q, n = int(r, 1, 3), D = d + 360 * n; return V(r, l, form(r, `Which angle between 0 and 2π is coterminal with ${rT(D)}?`, `The angle ${rT(D)} ends at the same place as an angle between 0 and 2π. Which one?`), rT(d), [[rT(360 - d), "That turns the other way."], [rT(d > 180 ? d - 180 : d + 180), "Take away full turns of 2π, not half turns of π."], [rT(d === 180 / q ? 2 * d : d - 180 / q), `One full turn is ${2 * q}π/${q}. Check the subtraction.`], [rT(d === (360 * q - 180) / q ? d / 2 : d + 180 / q), `One full turn is ${2 * q}π/${q}. Check the subtraction.`]], `One full turn is ${nb(`2π = ${2 * q}π/${q}`)}. Take it away ${n === 1 ? "once" : n === 2 ? "twice" : "three times"}: ${rT(d)} is left.`); }),
  retry((r, l) => { const q = pick(r, [3, 4, 5, 6, 8, 9]), k = pick(r, [...Array(2 * q - 1).keys()].map((i) => i + 1).filter((i) => gcd(i, q) === 1)), d = (180 * k) / q, A = d - 360; return V(r, l, form(r, `Which negative angle is coterminal with ${rT(d)}?`, `Which negative angle ends at the same place as ${rT(d)}?`), rT(A), [[rT(-d), "That turns the same amount in the other direction. It ends somewhere else."], [rT(d - 180 < 0 ? d - 180 : d - 540), "That is half a turn away. Use full turns of 2π."], [rT(A - 180 / q), `One full turn is ${2 * q}π/${q}. Check the subtraction.`], [rT(A + 180 / q || -360), `One full turn is ${2 * q}π/${q}. Check the subtraction.`]], `Subtract one full turn: ${nb(`${rT(d)} ${M} ${2 * q}π/${q} = ${rT(A)}`)}.`); }),
  retry((r, l) => {
    const rad = half(r), d = rad ? pick(r, [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330]) : int(r, 2, 34) * 10, t = (x: number) => (rad ? rT(x) : dT(x)), ks = [-720, -360, 360, 720, 1080], g = ks.filter(() => half(r)); if (g.length < 3 || d === 180) return undefined; const e = pick(r, [d + 180, d - 180, -d, d + 540, 360 - d]); if ((e - d) % 360 === 0) return undefined;
    return P(r, l, form(r, `Which angle is NOT coterminal with ${t(d)}?`, `Three of these angles end at the same place as ${t(d)}. Which one does not?`), t(e), g.slice(0, 3).map((k) => [t(d + k), `The difference from ${t(d)} is ${t(abs(k))}: ${abs(k) === 360 ? "one full turn" : `${abs(k) / 360} full turns`}. So it is coterminal.`]), `The difference between ${t(e)} and ${t(d)} is ${t(abs(e - d))}. That is no whole number of full turns.`);
  }),
  retry((r, l) => {
    const d = pick(r, [20, 30, 40, 45, 60, 80, 100, 120, 135, 140, 150, 210, 225, 240, 260, 300, 315, 320, 330]), n = pick(r, [-3, -2, -1, 1, 2, 3]), D = d + 360 * n, pos = half(r), A = pos ? d : d - 360;
    return N(r, l, `${form(r, `What is the ${pos ? "smallest positive angle" : "greatest negative angle"} that is coterminal with ${rT(D)}, in degrees?`, `An angle is ${rT(D)}. Find the ${pos ? "smallest positive" : "greatest negative"} coterminal angle in degrees.`)}`, A, [[pos ? d - 360 : d, pos ? "That one is negative." : "That one is positive."], [-A, "That turns the other way. It ends somewhere else."], [pos ? d + 360 : d - 720, `That is coterminal, too. But there is a ${pos ? "smaller" : "greater"} one.`], [pos ? (d > 180 ? d - 180 : d + 180) : (d > 180 ? d - 540 : d - 180), "That is half a turn away."]], `${rT(D)} is ${dT(D)}. ${(A > D ? "Add" : "Subtract")} ${abs(A - D) / 360 === 1 ? "one full turn" : `${abs(A - D) / 360} full turns`}: ${dT(A)}.`, { ...deg, below: true });
  }),
];

// ======================= 7.2.4 reference angles =======================
const QN = ["I", "II", "III", "IV"];
export const quad = (d: number) => Math.floor((((d % 360) + 360) % 360) / 90), base = (d: number) => ((d % 360) + 360) % 360;
/** the reference angle */
export const ref = (d: number) => { const b = base(d), q = quad(d); return q === 0 ? b : q === 1 ? 180 - b : q === 2 ? b - 180 : 360 - b; };
export const howR = (d: number, t: (x: number) => string = dT) => { const b = base(d), q = quad(d); return q === 0 ? `The angle is acute, so it is its own reference angle.` : nb(q === 1 ? `${t(180)} ${M} ${t(b)} = ${t(ref(d))}` : q === 2 ? `${t(b)} ${M} ${t(180)} = ${t(ref(d))}` : `${t(360)} ${M} ${t(b)} = ${t(ref(d))}`); };
const offRef = (d: number): [number, string][] => { const b = base(d), a = ref(d); return [[90 - a, "That is the angle to the y-axis. Use the x-axis."], [b, "A reference angle is always acute."], [360 - b, quad(d) === 3 ? "" : "That goes back to the start. Use the nearest part of the x-axis."], [180 - a, "A reference angle is always acute."], [a > 45 ? a - 30 : a + 30, "Measure from the end of the angle to the x-axis once more."]].filter(([v, t]) => t && v !== a) as [number, string][]; };
const QA = [30, 45, 60, 36, 72, 40, 80, 20, 50, 70, 54, 18, 22.5, 67.5].filter(isI);
const inQ = (q: number, a: number) => [a, 180 - a, 180 + a, 360 - a][q];
const rf: Gen[] = [
  retry((r, l) => { const d = int(r, 19, 71) * 5; if (d % 90 === 0 || ref(d) === 45) return undefined; return N(r, l, form(r, `What is the reference angle of ${dT(d)}?`, `Find the reference angle of ${dT(d)}.`), ref(d), offRef(d), `${dT(d)} ends in Quadrant ${QN[quad(d)]}. To the x-axis, it is ${howR(d)}.`, { ...deg, ...uc(d, { lab: dT(d) }) }); }),
  retry((r, l) => { const d = pick(r, [int(r, 1, 71) * 5, -int(r, 1, 71) * 5, 360 + int(r, 1, 71) * 5]), q = quad(d); if (d % 90 === 0) return undefined; return P(r, l, form(r, `In which quadrant does the angle ${dT(d)} end?`, `Which quadrant does the angle ${dT(d)} end in?`), `Quadrant ${QN[q]}`, QN.flatMap((n, i): TC => (i === q ? [] : [[`Quadrant ${n}`, `Angles there are between ${dT(90 * i)} and ${dT(90 * i + 90)}, or full turns away from that.`]])), `${d === base(d) ? "" : `${dT(d)} is coterminal with ${dT(base(d))}. `}${dT(base(d))} lies between ${dT(90 * q)} and ${dT(90 * q + 90)}. That is Quadrant ${QN[q]}.`); }),
  retry((r, l) => { const a = pick(r, QA), q = int(r, 1, 3), d = inQ(q, a); if (a === 45) return undefined; return V(r, l, form(r, `What is the reference angle of ${rT(d)}?`, `Find the reference angle of ${rT(d)}.`), rT(a), offRef(d).map(([v, t]) => [rT(v), t]), `${rT(d)} ends in Quadrant ${QN[q]}. To the x-axis, it is ${howR(d, rT)}.`, [], uc(d, { lab: rT(d) })); }),
  retry((r, l) => { const b = int(r, 1, 71) * 5, n = pick(r, [-2, -1, 1, 2]), d = b + 360 * n; if (b % 90 === 0 || ref(b) === 45) return undefined; return N(r, l, form(r, `What is the reference angle of ${dT(d)}?`, `Find the reference angle of ${dT(d)}.`), ref(d), offRef(d), `${dT(d)} is coterminal with ${dT(b)}, and that ends in Quadrant ${QN[quad(b)]}. ${quad(b) ? `To the x-axis, it is ${howR(b)}.` : `It is acute, so the reference angle is ${dT(b)}.`}`, { ...deg }); }),
  retry((r, l) => { const a = pick(r, QA), q = int(r, 1, 3), rad = half(r), t = rad ? rT : dT, d = inQ(q, a); return V(r, l, `An angle between ${t(0)} and ${t(360)} ends in Quadrant ${QN[q]}. Its reference angle is ${t(a)}. ${form(r, "What is the angle?", "Which angle is it?")}`, t(d), [1, 2, 3, 0].filter((i) => i !== q).map((i) => [t(inQ(i, a)), `That angle ends in Quadrant ${QN[i]}.`]), `In Quadrant ${QN[q]}, ${q === 1 ? `subtract the reference angle from ${t(180)}` : q === 2 ? `add the reference angle to ${t(180)}` : `subtract the reference angle from ${t(360)}`}: ${t(d)}.`, [[t(90 + a), "Start from the x-axis, not from the y-axis."]]); }),
  retry((r, l) => { const a = pick(r, QA.filter((x) => x !== 45)), q = int(r, 0, 3), n = pick(r, [-2, -1, 1, 2]), d = inQ(q, a) + 360 * n, b = base(d); return V(r, l, form(r, `What is the reference angle of ${rT(d)}?`, `Find the reference angle of ${rT(d)}.`), rT(a), offRef(d).map(([v, t]) => [rT(v), t]), `${rT(d)} is coterminal with ${rT(b)}, and that ends in Quadrant ${QN[q]}. ${q ? `To the x-axis, it is ${howR(d, rT)}.` : `It is acute, so the reference angle is ${rT(a)}.`}`); }),
];

// ======================= 7.3.1 find trigonometric ratios using the unit circle =======================
const SP = [30, 45, 60, 120, 135, 150, 210, 225, 240, 300, 315, 330], AX = [0, 90, 180, 270];
const pnt = (d: number) => nb(`(${ex(fv("cos", d))}, ${ex(fv("sin", d))})`);
/** a point of the unit circle with fractions */
const upt = (r: Rnd) => { const [a, b, c] = pick(r, T3), s = half(r), sx = half(r) ? 1 : -1, sy = half(r) ? 1 : -1; return { x: (sx * (s ? a : b)) / c, y: (sy * (s ? b : a)) / c, q: sx > 0 ? (sy > 0 ? 0 : 3) : sy > 0 ? 1 : 2, d: 0 }; };
const dirOf = (x: number, y: number) => base((Math.atan2(y, x) * 180) / Math.PI), XYS = "On the unit circle, x is the cosine and y is the sine.";
const sgnW = "Look at the signs of x and y.";
const un: Gen[] = [
  retry((r, l) => { const { x, y } = upt(r), f = pick(r, SCT), v = { sin: y, cos: x, tan: y / x }[f as "sin"], t = (n: number) => nb(imp(n)); return V(r, l, `On the unit circle, the angle θ ends at the point ${nb(`(${imp(x)}, ${imp(y)})`)}. ${wh(r, `${f} θ`)}`, t(v), [[t(f === "sin" ? x : y), f === "sin" ? "That is x, the cosine." : "That is y, the sine."], [t(f === "tan" ? x / y : y / x), f === "tan" ? "The tangent is y divided by x." : "That is y divided by x, the tangent."], [t(-v), sgnW], [t(f === "cos" ? -y : -x), sgnW]], `${f === "tan" ? "The tangent is y divided by x" : `${f === "sin" ? "The sine is y" : "The cosine is x"}`}. So ${nb(`${f} θ = ${imp(v)}`)}.`, [], uc(dirOf(x, y), { lab: "θ", pt: nb(`(${imp(x)}, ${imp(y)})`) })); }),
  retry((r, l) => { const d = pick(r, [...SP, ...SP, ...AX.slice(1)]), c = ex(fv("cos", d)), s = ex(fv("sin", d)), rad = half(r), t = rad ? rT(d) : dT(d), p = (a: number, b: number) => nb(`(${ex(a)}, ${ex(b)})`), [C, S] = [fv("cos", d), fv("sin", d)]; return P(r, l, form(r, `Where on the unit circle does the angle ${t} end?`, `The angle ${t} ends at a point on the unit circle. Which one?`), pnt(d), ([[p(S, C), "x and y are switched."], [p(-C, S), "The sign of x is wrong, or the angle ends on the other side."], [p(C, -S), "Check if the angle ends above or below the x-axis."], [p(-S, -C), "Draw the angle: it ends somewhere else."], [p(-C, -S), "That point is half a turn away."]] as TC).filter(([q]) => q !== pnt(d)), `${XYS} For ${t}, the cosine is ${c} and the sine is ${s}.`); }),
  retry((r, l) => { const d = pick(r, SP), f = pick(r, SCT), [S, C, T] = [fv("sin", d), fv("cos", d), fv("tan", d)], v = fv(f, d); return V(r, l, form(r, `The angle ${rT(d)} ends at ${pnt(d)}. What is ${fr(f, d)}?`, `The point for the angle ${rT(d)} is ${pnt(d)}. Find ${fr(f, d)}.`), ex(v), [[ex(f === "sin" ? C : S), f === "sin" ? "That is x, the cosine." : "That is y, the sine."], [ex(f === "tan" ? 1 / T : T), f === "tan" ? "The tangent is y divided by x." : "That is y divided by x, the tangent."], [ex(-v), sgnW], [ex(f === "tan" ? C : -T), f === "tan" ? "That is x, the cosine." : "That is no sine or cosine: it is not x and not y."]], `${f === "tan" ? "The tangent is y divided by x" : XYS.slice(0, -1)}. So ${nb(`${fr(f, d)} = ${ex(v)}`)}.`, [[ex(f === "tan" ? -C : 2 * v), sgnW], [ex(v * 3), "Read the point once more."]], uc(d, { lab: rT(d), pt: pnt(d) })); }),
  retry((r, l) => {
    const q = int(r, 0, 3), sg = [[1, 1, 1], [1, -1, -1], [-1, -1, 1], [-1, 1, -1]], [f, g] = pick(r, [[0, 1], [0, 2], [1, 2], [1, 0], [2, 0], [2, 1]]), w = (i: number, k: number) => `${SCT[i]} θ is ${sg[k][i] > 0 ? "positive" : "negative"}`;
    return P(r, l, `${big(w(f, q))}, and ${w(g, q)}. ${form(r, "In which quadrant does θ end?", "Which quadrant does θ end in?")}`, `Quadrant ${QN[q]}`, QN.flatMap((n, i): TC => (i === q ? [] : [[`Quadrant ${n}`, `There, ${w(sg[i][f] !== sg[q][f] ? f : g, i)}.`]])), `The cosine is x, the sine is y, and the tangent is y divided by x. In Quadrant ${QN[q]}, x is ${sg[q][1] > 0 ? "positive" : "negative"} and y is ${sg[q][0] > 0 ? "positive" : "negative"}.`);
  }),
  retry((r, l) => {
    const { x, y, q } = upt(r), gx = half(r), f = pick(r, gx ? ["sin", "tan"] : ["cos", "tan"]) as Fn, v = f === "sin" ? y : f === "cos" ? x : y / x, [n, h] = imp(abs(gx ? x : y)).split("/").map(Number), m = Math.round(Math.sqrt(h * h - n * n));
    return V(r, l, `A point on the unit circle has the ${gx ? `x-coordinate ${imp(x)}` : `y-coordinate ${imp(y)}`} and lies in Quadrant ${QN[q]}. Its angle is θ. ${wh(r, `${f} θ`)}`, imp(v), [[imp(-v), `Check the signs in Quadrant ${QN[q]}.`], [imp(f === "tan" ? x / y : gx ? x : y), f === "tan" ? "The tangent is y divided by x." : `That is the ${gx ? "cosine" : "sine"}.`], [imp(f === "tan" ? (gx ? y : x) : (Math.sign(v) * (h - n)) / h), f === "tan" ? "That is only the other coordinate." : `Use ${nb("x² + y² = 1")}, not a difference.`], [imp(f === "tan" ? -x / y : y / x), f === "tan" ? "The tangent is y divided by x." : "That is the tangent."]], `${nb("x² + y² = 1")}, so the other coordinate is ${m}/${h} or ${M}${m}/${h}. In Quadrant ${QN[q]}, it is ${imp(gx ? y : x)}.${f === "tan" ? ` Now divide y by x: ${imp(v)}.` : ""}`);
  }),
  retry((r, l) => {
    const pz = (): [number, Fn, number] => [z(r, 2, 9), pick(r, ["sin", "cos"] as Fn[]), pick(r, [-360, -270, -180, -90, 90, 180, 270, 360, 450, 540])], [a, f, d] = pz(), [b, g, e] = pz(), A = a * fv(f, d) + b * fv(g, e), nx = (q: Fn): Fn => (q === "sin" ? "cos" : "sin"); if (!fv(f, d) && !fv(g, e) || d === e && f === g || a < 0) return undefined;
    return N(r, l, `${form(r, "Use the unit circle. What is", "Use the unit circle to find")} ${nb(`${a} × ${fr(f, d)} ${b < 0 ? M : "+"} ${abs(b)} × ${fr(g, e)}`)}${"?"}`.replace(/(Use the unit circle to find .*)\?$/, "$1."), A, [[a * fv(nx(f), d) + b * fv(nx(g), e), "Sine and cosine are switched: the sine is y, and the cosine is x."], [a * fv(f, d) - b * fv(g, e), "Check the sign of the second part."], [-a * fv(f, d) + b * fv(g, e), "Check the sign of the first part."], [a + b, "Not all of these values are 1."], [a * fv(f, d) + b * fv(nx(g), e), "Look at the second angle once more."]], `${nb(`${fr(f, d)} = ${ex(fv(f, d))}`)}, and ${nb(`${fr(g, e)} = ${ex(fv(g, e))}`)}. So the result is ${sZ(A)}.`, { below: true });
  }),
];

// ======================= 7.3.2 and 7.3.3 evaluate ratios using reference angles =======================
const SG = (f: Fn, q: number) => { const g = RCT.includes(f) ? REC[f] : f; return g === "sin" ? q < 2 : g === "cos" ? q === 0 || q === 3 : q === 0 || q === 2; };
const wyR = (f: Fn, d: number, t: (x: number) => string) => { const q = quad(d), a = ref(d), F = (x: number) => (t === dT ? fd(f, x) : fr(f, x)); return `The angle ends in Quadrant ${QN[q]}, and its reference angle is ${t(a)}. ${nb(`${F(a)} = ${ex(fv(f, a))}`)}, and the ${({ sin: "sine", cos: "cosine", tan: "tangent", csc: "cosecant", sec: "secant", cot: "cotangent" })[f]} is ${SG(f, q) ? "positive" : "negative"} there.`; };
const offE = (f: Fn, d: number, L: Fn[]): TC => { const v = fv(f, d), a = ref(d), s = Math.sign(v), c = L.filter((g) => g !== f)[0], c2 = L.filter((g) => g !== f)[1]; return [[ex(-v), `Check the sign in Quadrant ${QN[quad(d)]}.`], [ex(s * fv(f, a === 45 ? 30 : 90 - a)), `The reference angle is ${dT(a)}, or ${rT(a)}.`], [ex(-s * fv(f, a === 45 ? 60 : 90 - a)), "Check both the sign and the reference angle."], [ex(fv(c, d)), `That is the ${({ sin: "sine", cos: "cosine", tan: "tangent", csc: "cosecant", sec: "secant", cot: "cotangent" })[c]}.`], [ex(fv(c2, d)), `That is the ${({ sin: "sine", cos: "cosine", tan: "tangent", csc: "cosecant", sec: "secant", cot: "cotangent" })[c2]}.`]]; };
const evQ = (L: Fn[], ds: number[], rad: boolean, pic = false): Gen => retry((r, l) => { const d = pick(r, ds), f = pick(r, L), t = rad ? rT : dT; return V(r, l, ev(r, rad ? fr(f, d) : fd(f, d)), ex(fv(f, d)), offE(f, d, L), wyR(f, d, t) + (d === base(d) ? "" : ` ${t(d)} is coterminal with ${t(base(d))}.`), [], pic ? uc(d, { lab: t(d) }) : {}); });
const Q24 = SP.slice(3), FAR = [...SP.map((d) => d + 360), ...SP.map((d) => d - 360), ...SP.map((d) => d - 720), ...SP.map((d) => d + 720)], NEG = SP.map((d) => -d);
const es: Gen[] = [
  evQ(SCT, Q24, false, true),
  retry((r, l) => {
    const d = int(r, 19, 71) * 5, a = ref(d), f = pick(r, SCT), g: Fn = f === "sin" ? "cos" : "sin", s = SG(f, quad(d)); if (d % 90 === 0 || a === 45) return undefined; const t = (q: Fn, x: number, p: boolean) => nb(`${p ? "" : M}${q} ${x}°`);
    return V(r, l, form(r, `Which one has the same value as ${fd(f, d)}?`, `What is equal to ${fd(f, d)}?`), t(f, a, s), [[t(f, a, !s), `Check the sign of the ${f === "sin" ? "sine" : f === "cos" ? "cosine" : "tangent"} in Quadrant ${QN[quad(d)]}.`], [t(f, 90 - a, s), `The reference angle is ${dT(a)}. Measure to the x-axis.`], [t(f, 90 - a, !s), `The reference angle is ${dT(a)}, and the sign is wrong, too.`], [t(g, a, s), "The function stays the same."]], `${dT(d)} ends in Quadrant ${QN[quad(d)]}, and its reference angle is ${dT(a)}. There, the ${f === "sin" ? "sine" : f === "cos" ? "cosine" : "tangent"} is ${s ? "positive" : "negative"}.`);
  }),
  evQ(SCT, Q24, true), evQ(SCT, [...NEG, ...SP.map((d) => d + 360)], false), evQ(SCT, FAR, true),
  retry((r, l) => {
    const T = (): { a: number; f: Fn; d: number; v: number } | undefined => { const f = pick(r, SCT), d = pick(r, SP), a = int(r, 2, 8), v = a * fv(f, d); return isI(Math.round(v * 1e6) / 1e6) ? { a, f, d, v: Math.round(v) } : undefined; }, p = T(), q = T(); if (!p || !q || (p.f === q.f && p.d === q.d)) return undefined; const m = half(r), A = p.v + (m ? -q.v : q.v);
    return N(r, l, `${form(r, "What is the value of", "Work out")} ${nb(`${p.a} ${fr(p.f, p.d)} ${m ? M : "+"} ${q.a} ${fr(q.f, q.d)}`)}?`.replace(/^(Work out .*)\?$/, "$1."), A, [[p.v - (m ? -q.v : q.v), `${fr(q.f, q.d)} is ${ex(fv(q.f, q.d))}. Check its sign.`], [-p.v + (m ? -q.v : q.v), `${fr(p.f, p.d)} is ${ex(fv(p.f, p.d))}. Check its sign.`], [-A, "Check the signs of both values."], [p.v, "The second part is missing."], [abs(p.v) + abs(q.v), "Not all of these values are positive."]], `${nb(`${fr(p.f, p.d)} = ${ex(fv(p.f, p.d))}`)}, and ${nb(`${fr(q.f, q.d)} = ${ex(fv(q.f, q.d))}`)}. So it is ${nb(`${sZ(p.v)} ${m ? M : "+"} ${q.v < 0 ? `(${sZ(q.v)})` : sZ(q.v)} = ${sZ(A)}`)}.`, { below: true });
  }),
];
const ec: Gen[] = [
  evQ(RCT, Q24, false, true),
  retry((r, l) => {
    const f = pick(r, RCT), rad = half(r), t = rad ? rT : dT, cs = f === "sec", A = pick(r, cs ? [90, 270, -90, 450] : [0, 180, 360, -180, 540]), w = [...(cs ? [0, 180, 360, -180] : [90, 270, -90, 450]), ...SP, 45, 135], g = REC[f];
    return P(r, l, form(r, `For which angle has ${f} θ no value?`, `${big(f)} θ has no value for one of these angles. Which one?`), t(A), [pick(r, w.slice(0, 4)), pick(r, SP), pick(r, [60, 150, 225, 300].filter(() => true)), pick(r, [30, 135, 240])].map((d) => [t(d), f === "cot" ? `There, tan θ has ${/No/.test(ex(fv("tan", d))) ? "no value, and the cotangent is 0" : `the value ${ex(fv("tan", d))}, and that is not 0`}.` : `There, ${g} θ is ${ex(fv(g, d))}, and that is not 0.`]), `${f === "cot" ? `The cotangent is x divided by y. For ${t(A)}, y is 0` : `${nb(`${f} θ = 1/${g} θ`)}. For ${t(A)}, ${g} θ is 0`}. You cannot divide by 0.`);
  }),
  evQ(RCT, Q24, true), evQ(RCT, [...NEG, ...SP.map((d) => d + 360)], false), evQ(RCT, FAR, true),
  retry((r, l) => {
    const f = pick(r, RCT), g = pick(r, ALL.filter((x) => x !== f)), d = pick(r, SP), e = pick(r, SP), v = fv(f, d) * fv(g, e), A = ex(v), a = ex(fv(f, d)), b = ex(fv(g, e)), pr = (t: string) => (t[0] === M ? `(${t})` : t); if (A === "NaN" || a === b || a.replace(M, "") === "1" && b.replace(M, "") === "1") return undefined;
    return V(r, l, `${form(r, "What is the exact value of", "Find the exact value of")} ${nb(`${fr(f, d)} × ${fr(g, e)}`)}?`.replace(/^(Find .*)\?$/, "$1."), A, [[ex(-v), "Check the signs of both values."], [ex(fv(REC[f], d) * fv(g, e)), `The first value is that of the ${({ sin: "sine", cos: "cosine", tan: "tangent", csc: "cosecant", sec: "secant", cot: "cotangent" })[REC[f]]}. Turn it over.`], [ex(-fv(REC[f], d) * fv(g, e)), "Check the reciprocal and the signs."], [ex(fv(f, d) * fv(g, 180 - e === 0 ? e : 90 - e)), "Check the reference angle of the second angle."], [ex(2 * v), "Multiply the two values once more."]], `${nb(`${fr(f, d)} = ${a}`)}, and ${nb(`${fr(g, e)} = ${b}`)}. ${nb(`${a} ${X} ${pr(b)} = ${A}`)}.`);
  }),
];

export const QA7 = { r1, sd, sp, rc, cv, arc, cot, rf, un, es, ec };
export { QN, SCT, RCT, SP, SU, SW, leg, v2, AG, LU, LW, pi, base as turn0, NO, abs, pT };
