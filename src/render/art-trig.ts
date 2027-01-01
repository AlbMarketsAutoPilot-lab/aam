// Algebra 2 Topic 7: pictures for trigonometry.
// - `rtri`: a right triangle with the base `w` and the height `h` (only their shape counts). `b`, `v`, `s`: the labels of the base, the
//   vertical side and the slanted side; `A` stands in the angle at the base, `T` in the angle at the top. With `w2`, a second right
//   triangle stands on the other side of the height, with its labels `b2`, `s2`, `A2`. `fl`: turned over, the right angle on the left.
// - `ucirc`: an angle of `d` degrees around the center of a circle, with its curved arrow. `lab` the angle, `pt` the point on the circle,
//   `r` the radius, `arc` the arc; `sec` only the slice, without axes.
// - `wave`: graphs a·f(b(x − h)) + k. The x-axis has ticks from `n[0]` to `n[1]`, each one `st` wide, with the texts `xl`; `y` from and to;
//   `pts` marked points, `asy` dashed vertical lines, `mid` a dashed line at this height, `sm`: an answer.
import { C, INK, S } from "./art-kit";
import { card, f1 } from "./art-area";

type XY = [number, number];
export type RTri = { kind: "rtri"; w: number; h: number; w2?: number; b?: string; v?: string; s?: string; b2?: string; s2?: string; A?: string; T?: string; A2?: string; fl?: true };
export type UCirc = { kind: "ucirc"; d: number; lab?: string; pt?: string; r?: string; arc?: string; sec?: true };
export type WaveF = { f: "sin" | "cos" | "tan"; a: number; b: number; h: number; k: number };
export type Wave = { kind: "wave"; fs: WaveF[]; n: XY; st: number; xl: string[]; y: XY; pts?: XY[]; asy?: number[]; mid?: number; sm?: true };

const txt = (x: number, y: number, t: string, a = "middle", f = 20, fill: string = INK) => `<text x="${f1(x)}" y="${f1(y)}" text-anchor="${a}" font-size="${f}" font-weight="700" fill="${fill}" stroke="#fffaf0" stroke-width="4" paint-order="stroke" stroke-linejoin="round">${t}</text>`;
const wide = (t: string, f = 20) => t.length * f * 0.56, rad = (d: number) => (d * Math.PI) / 180;

export function rtri(p: RTri): string {
  const W0 = p.w + (p.w2 ?? 0), k = Math.min(250 / W0, 150 / p.h), up = 30, B = up + p.h * k, side = Math.max(wide(p.s ?? ""), 24), two = p.w2 !== undefined;
  const X0 = 26 + (p.fl ? wide(p.v ?? "") : 0) + Math.max(0, side - (p.w * k) / 2), XC = X0 + p.w * k, X1 = X0 + W0 * k, R = X1 + (two ? 22 : p.fl ? 22 : wide(p.v ?? "") + 22) + (two || p.fl ? Math.max(0, wide((two ? p.s2 : p.s) ?? "") + 8 - ((two ? p.w2! : p.w) * k) / 2) : 0), m = (x: number) => (p.fl ? X0 + X1 - x : x), end = (a: string) => (p.fl ? (a === "end" ? "start" : a === "start" ? "end" : a) : a);
  let s = `<path d="M${f1(m(X0))} ${f1(B)}H${f1(m(X1))}L${f1(m(XC))} ${up}z" fill="#d5e8f8" ${S}/>`;
  if (two) s += `<path d="M${f1(XC)} ${up}V${f1(B)}" stroke="${INK}" stroke-width="2.6" stroke-dasharray="7 5"/>`;
  s += `<path d="M${f1(m(XC - 13))} ${f1(B)}V${f1(B - 13)}H${f1(m(XC))}" fill="none" stroke="${INK}" stroke-width="2.2"/>`;
  const ang = (x: number, y: number, from: number, to: number, t: string | undefined) => { // from, to: directions in degrees, counterclockwise
    if (!t) return ""; const r = 24, h = Math.abs(to - from) / 2, c = rad((from + to) / 2), d = Math.min(74, Math.max(36, 28 + (wide(t, 18) / 2) * Math.abs(Math.cos(c)) + 7 * Math.abs(Math.sin(c)), (wide(t, 18) / 2 + 3) / Math.tan(rad(Math.min(h, 60))) * 0.72)), P = (a: number): XY => [x + r * Math.cos(rad(a)), y - r * Math.sin(rad(a))], [a, b] = [P(from), P(to)];
    return `<path d="M${f1(m(a[0]))} ${f1(a[1])}A${r} ${r} 0 0 ${p.fl ? 1 : 0} ${f1(m(b[0]))} ${f1(b[1])}" fill="none" stroke="${C.red}" stroke-width="2.8"/>` + txt(m(x + d * Math.cos(c)), y - d * Math.sin(c) + 6, t, "middle", 18, C.red);
  };
  const a1 = (Math.atan2(p.h, p.w) * 180) / Math.PI; s += ang(X0, B, 0, a1, p.A) + ang(XC, up, 180 + a1, 270, p.T);
  if (two) s += ang(X1, B, 180, 180 - (Math.atan2(p.h, p.w2!) * 180) / Math.PI, p.A2);
  if (p.b) s += txt(m((X0 + XC) / 2), B + 24, p.b); if (p.b2) s += txt((XC + X1) / 2, B + 24, p.b2);
  if (p.v) s += two ? txt(XC + 7, (up + B) / 2 + 14, p.v, "start") : txt(m(XC + 9), (up + B) / 2 + 7, p.v, end("start"));
  if (p.s) s += txt(m((X0 + XC) / 2 - 9), (up + B) / 2 - 4, p.s, end("end")); if (p.s2) s += txt((XC + X1) / 2 + 9, (up + B) / 2 - 4, p.s2, "start");
  const say = [["base", p.b], ["height", p.v], ["slanted side", p.s], ["second base", p.b2], ["second slanted side", p.s2], ["angle at the base", p.A], ["angle at the top", p.T], ["second angle at the base", p.A2]].filter(([, t]) => t).map(([n, t]) => `${n} ${t}`).join(", ");
  return card([14, 14, R, B + (p.b || p.b2 ? 34 : 14)], `${two ? "Two right triangles with the same height" : "A right triangle"}: ${say}.`, s);
}

export function ucirc(p: UCirc): string {
  const R = p.sec ? 92 : 84, big = Math.max(wide(p.pt ?? ""), wide(p.arc ?? "")), L = 24 + (big > 40 || p.arc ? big : 20), cx = L + R, cy = 34 + R, P = (d: number, r: number): XY => [cx + r * Math.cos(rad(d)), cy - r * Math.sin(rad(d))], [ex, ey] = P(p.d, R);
  const lg = p.d > 180 ? 1 : 0; let s = "";
  if (p.sec) s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${R}" fill="#ffffff" stroke="#b7c6dc" stroke-width="2"/><path d="M${f1(cx)} ${f1(cy)}H${f1(cx + R)}A${R} ${R} 0 ${lg} 0 ${f1(ex)} ${f1(ey)}z" fill="#d5e8f8" ${S}/><path d="M${f1(cx + R)} ${f1(cy)}A${R} ${R} 0 ${lg} 0 ${f1(ex)} ${f1(ey)}" fill="none" stroke="${C.red}" stroke-width="4.4"/>`;
  else {
    const A = R + 18, ar = (x: number, y: number, dx: number, dy: number) => `M${f1(x - dx * 6 - dy * 5)} ${f1(y - dy * 6 - dx * 5)}L${f1(x)} ${f1(y)}L${f1(x - dx * 6 + dy * 5)} ${f1(y - dy * 6 + dx * 5)}`;
    s += `<circle cx="${f1(cx)}" cy="${f1(cy)}" r="${R}" fill="#ffffff" stroke="${C.deep}" stroke-width="3"/><path d="M${f1(cx - A)} ${f1(cy)}H${f1(cx + A)}${ar(cx + A, cy, 1, 0)}M${f1(cx)} ${f1(cy + A)}V${f1(cy - A)}${ar(cx, cy - A, 0, -1)}" fill="none" stroke="${INK}" stroke-width="2"/>` + txt(cx + A + 2, cy - 8, "x", "middle", 17) + txt(cx + 12, cy - A + 6, "y", "middle", 17);
  }
  const N = Math.max(8, Math.ceil(Math.abs(p.d) / 8)), r0 = 25, r1 = r0 + Math.max(0, (Math.abs(p.d) - 300) / 24), c = Array.from({ length: N + 1 }, (_, i) => P((p.d * i) / N, r0 + ((r1 - r0) * i) / N)), e = c[N], dir = rad(p.d + (p.d < 0 ? -90 : 90) + (p.d < 0 ? 12 : -12)), [ux, uy] = [Math.cos(dir), -Math.sin(dir)];
  s += `<path d="M${f1(cx)} ${f1(cy)}L${f1(ex)} ${f1(ey)}" stroke="${C.red}" stroke-width="3.4" stroke-linecap="round"/><path d="M${c.map(([x, y]) => `${f1(x)} ${f1(y)}`).join("L")}M${f1(e[0] - ux * 8 - uy * 5)} ${f1(e[1] - uy * 8 + ux * 5)}L${f1(e[0])} ${f1(e[1])}L${f1(e[0] - ux * 8 + uy * 5)} ${f1(e[1] - uy * 8 - ux * 5)}" fill="none" stroke="${C.red}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (p.lab) { const h = p.d / 2, half = wide(p.lab, 17) / 2, need = Math.abs(p.d) < 70 ? Math.min(70, Math.max(44, half / Math.tan(rad(Math.abs(h))))) : 34 + half * 0.7, [x, y] = P(Math.abs(p.d) > 360 ? p.d + 180 : Math.abs(p.d) === 180 || Math.abs(p.d) === 360 ? h - 40 : h, Math.abs(p.d) > 360 ? r1 + 12 + half : need); s += txt(x, y + 6, p.lab, "middle", 17, C.red); }
  if (p.r) { const [x, y] = [cx + R / 2 + 6, cy + 20]; s += txt(x, y, p.r, "middle", 18); }
  if (p.arc) { const [x, y] = P(p.d / 2, R + 9), co = Math.cos(rad(p.d / 2)); s += txt(x, y + 6, p.arc, co > 0.25 ? "start" : co < -0.25 ? "end" : "middle", 19, C.red); }
  if (!p.sec) s += `<circle cx="${f1(ex)}" cy="${f1(ey)}" r="5.6" fill="${C.red}" stroke="#ffffff" stroke-width="1.6"/>`;
  if (p.pt) { const co = Math.cos(rad(p.d)), si = Math.sin(rad(p.d)), [x, y] = P(p.d, R + 10); s += txt(Math.abs(co) < 0.2 ? x + 12 : x, y + (si > 0.5 ? 0 : si < -0.5 ? 14 : 6) + (Math.abs(si) < 0.1 ? -10 : 0), p.pt, co < -0.2 ? "end" : "start", 18); }
  return card([14, 14, cx + R + Math.max(28, big + 12), cy + R + 24], `A circle with the angle ${p.lab ?? "of a turn"}${p.pt ? ` and the point ${p.pt}` : ""}${p.r ? `, radius ${p.r}` : ""}${p.arc ? `, arc ${p.arc}` : ""}.`, s);
}

const FN = { sin: Math.sin, cos: Math.cos, tan: Math.tan };
export const waveY = ({ f, a, b, h, k }: WaveF) => (x: number) => a * FN[f](b * (x - h)) + k;
const sgn = (n: number) => (n < 0 ? `−${-n}` : String(n));
export function wave(p: Wave): string {
  const [n0, n1] = p.n, [y0, y1] = p.y, N = n1 - n0, cw = (p.sm ? 250 : 350) / N, ch = (p.sm ? 150 : 158) / (y1 - y0), FS = p.sm ? 20 : 18, st = ch < 7 ? 5 : ch < 12 ? 3 : ch < 20 ? 2 : 1, every = (y: number) => y !== 0 && y % st === 0, yw = Math.max(...Array.from({ length: y1 - y0 + 1 }, (_, i) => y0 + i).filter(every).map((v) => wide(sgn(v), FS)), 10) + 10;
  const L = 18 + Math.max(0, yw + n0 * cw, n0 < 0 ? wide(p.xl[0], FS) / 2 - 6 : 0), top = 28, X = (v: number) => L + (v / p.st - n0) * cw, Y = (v: number) => top + (y1 - v) * ch, ox = X(0), oy = Y(0), R = X(n1 * p.st), B = Y(y0);
  let g = ""; for (let i = n0; i <= n1; i++) if (i) g += `M${f1(X(i * p.st))} ${top}V${f1(B)}`; for (let i = y0; i <= y1; i++) if (i && (ch >= 7 || i % st === 0)) g += `M${f1(L)} ${f1(Y(i))}H${f1(R)}`;
  let s = `<rect x="${f1(L)}" y="${top}" width="${f1(R - L)}" height="${f1(B - top)}" fill="#ffffff"/><path d="${g}" stroke="#b7c6dc" stroke-width="1.3" fill="none"/>`;
  s += `<path d="M${f1(L - 4)} ${f1(oy)}H${f1(R + 11)}m-6 -5l6 5l-6 5M${f1(ox)} ${f1(B + 4)}V${top - 11}m-5 6l5 -6l5 6" fill="none" stroke="${INK}" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/>`;
  const dash = [...(p.asy ?? []).map((v) => `M${f1(X(v))} ${top}V${f1(B)}`), ...(p.mid === undefined ? [] : [`M${f1(L)} ${f1(Y(p.mid))}H${f1(R)}`])]; if (dash.length) s += `<path d="${dash.join("")}" fill="none" stroke="${C.red}" stroke-width="2.6" stroke-dasharray="8 6"/>`;
  p.fs.forEach((w, i) => {
    const F = waveY(w), M = 300, l: string[] = []; let pen = false, last = NaN;
    for (let j = 0; j <= M; j++) { const x = (n0 + (N * j) / M) * p.st, y = F(x), inn = y >= y0 - 1e-9 && y <= y1 + 1e-9; if (inn) { l.push(`${pen && !(w.f === "tan" && (y - last) * w.a * w.b < 0) ? "L" : "M"}${f1(X(x))} ${f1(Y(y))}`); } pen = inn; last = y; }
    s += `<path d="${l.join("")}" fill="none" stroke="${i ? C.red : C.deep}" stroke-width="${p.sm ? 4.4 : 3.6}" stroke-linecap="round" stroke-linejoin="round"${i ? ` stroke-dasharray="9 6"` : ""}/>`;
  });
  const gap = p.sm ? 52 : 40, sk = Math.max(1, Math.ceil(Math.max(gap, ...p.xl.map((t) => wide(t, FS) + 8)) / cw));
  // the numbers of the x-axis stand below the picture's edge, so that no curve crosses them
  for (let i = n0; i <= n1; i++) if (i % sk === 0) s += txt(X(i * p.st), B + 21, p.xl[i - n0], "middle", FS);
  for (let i = y0; i <= y1; i++) if (every(i)) s += txt(ox - 6, Y(i) + 6, sgn(i), "end", FS);
  s += txt(R + 14, oy - 9, "x", "middle", 17) + txt(ox + 13, top - 4, "y", "middle", 17);
  for (const [x, y] of p.pts ?? []) s += `<circle cx="${f1(X(x))}" cy="${f1(Y(y))}" r="${p.sm ? 7 : 5.8}" fill="${C.deep}" stroke="#ffffff" stroke-width="1.6"/>`;
  return card([14, 12, R + 16, B + 27], `The graph of ${p.fs.length > 1 ? "two functions" : "a function"} from x = ${p.xl[0]} to x = ${p.xl[N]}, between y = ${sgn(y0)} and y = ${sgn(y1)}.`, s);
}
