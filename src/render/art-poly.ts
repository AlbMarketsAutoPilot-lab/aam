// Math mode M9, Algebra 1 Topic 7: pictures for polynomials.
// - `atiles`: algebra tiles to scale: x² a large square, x a long tile, 1 a small square; negative tiles are red and carry a minus sign.
//   `sets`: rows of loose tiles, each [x², −x², x, −x, 1, −1] as counts, with `names` on the left.
//   `top` and `left`: a rectangle whose sides are [x-tiles, 1-tiles] (a negative count: red ones). The sides stand outside as strips; `bare`:
//   without them, only the tiles inside; `open`: the strips and an empty rectangle.
//   `sm`: a picture that is an answer (one set of loose tiles then takes two rows: the x² tiles above).
// - `agrid`: an area model: the lengths `tops` above and `sides` on the left, the area of each part inside. "?" is a red question mark,
//   "" stays empty.
import { C, INK, S2 } from "./art-kit";
import { card, f1, mark } from "./art-area";

export type ATiles = { kind: "atiles"; sets?: number[][]; names?: string[]; top?: [number, number]; left?: [number, number]; bare?: true; open?: true; sm?: true };
export type AGrid = { kind: "agrid"; tops: string[]; sides: string[]; parts: string[][] };

const X = 58, U = 25, POS = ["#a4cbec", "#b9dfae", "#f7d774"], RED = "#f3b9b0", abs = Math.abs;
/** one tile: `k` 0 x², 1 x, 2 the number 1 */
const tile = (x: number, y: number, w: number, h: number, k: number, neg: boolean) => {
  const fs = k === 0 ? 21 : k === 1 ? 18 : 15, t = `${neg ? "−" : ""}${["x²", "x", "1"][k]}`;
  return `<rect x="${f1(x)}" y="${f1(y)}" width="${w}" height="${h}" fill="${neg ? RED : POS[k]}" ${S2}/><text x="${f1(x + w / 2)}" y="${f1(y + h / 2 + fs * 0.35)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${INK}">${t}</text>`;
};
const say3 = (c: number[]) => { const N = ["x²", "−x²", "x", "−x", "1", "−1"], l = c.map((n, i) => (n ? `${n} of ${N[i]}` : "")).filter(Boolean); return l.join(", ") || "no tiles"; };

export function atiles(p: ATiles): string {
  let s = "";
  if (p.sets) {
    const nw = p.names ? Math.max(...p.names.map((t) => t.length)) * 12 + 14 : 0, row = X + 12, g = 4; let W = 0, low = 0;
    p.sets.forEach((c, i) => {
      let y = i * row, x = nw;
      if (p.names) s += mark(nw - 14, y + X / 2 + 7, p.names[i], "end");
      [c[0], c[1]].forEach((n, j) => { for (let k = 0; k < n; k++) { s += tile(x, y, X, X, 0, j === 1); x += X + g; } });
      if (p.sm && c[0] + c[1]) { W = Math.max(W, x - g); x = nw; y += X + 8; low = X + 8; }
      [c[2], c[3]].forEach((n, j) => { for (let k = 0; k < n; k++) { s += tile(x, y, U, X, 1, j === 1); x += U + g; } });
      const ones = [...Array.from({ length: c[4] }, () => false), ...Array.from({ length: c[5] }, () => true)];
      ones.forEach((neg, k) => { s += tile(x + Math.floor(k / 2) * (U + g), y + (k % 2) * (X - U), U, U, 2, neg); }); x += Math.ceil(ones.length / 2) * (U + g);
      W = Math.max(W, x - g);
    });
    return card([0, 0, W, p.sets.length * row - 12 + low], `Algebra tiles. ${p.sets.map((c, i) => `${p.names ? `${p.names[i]}: ` : ""}${say3(c)}`).join(". ")}.`, s);
  }
  const side = ([a, b]: [number, number]) => [...Array.from({ length: abs(a) }, () => ({ w: X, n: a < 0 })), ...Array.from({ length: abs(b) }, () => ({ w: U, n: b < 0 }))];
  const T = side(p.top!), L = side(p.left!), len = (l: { w: number }[]) => l.reduce((a, t) => a + t.w, 0), W = len(T), H = len(L), gap = 9, o = U + gap;
  if (!p.bare) {
    let x = 0; for (const t of T) { s += tile(x, -o, t.w, U, t.w === X ? 1 : 2, t.n); x += t.w; }
    let y = 0; for (const t of L) { s += tile(-o, y, U, t.w, t.w === X ? 1 : 2, t.n); y += t.w; }
    s += `<path d="M${-gap / 2} ${-o}V${H}M${-o} ${-gap / 2}H${W}" stroke="${INK}" stroke-width="2" fill="none"/>`;
  }
  if (p.open) s += `<rect x="0" y="0" width="${W}" height="${H}" fill="#ffffff" stroke="${C.red}" stroke-width="2.4" stroke-dasharray="6 5"/>` + mark(W / 2, H / 2 + 7, "?", "middle");
  else { let y = 0; for (const l of L) { let x = 0; for (const t of T) { s += tile(x, y, t.w, l.w, (t.w === X ? 0 : 1) + (l.w === X ? 0 : 1), t.n !== l.n); x += t.w; } y += l.w; } }
  const st = ([a, b]: [number, number]) => say3([0, 0, Math.max(a, 0), Math.max(-a, 0), Math.max(b, 0), Math.max(-b, 0)]);
  const in3 = () => { const c = [0, 0, 0, 0, 0, 0]; for (const l of L) for (const t of T) c[((t.w === X ? 0 : 1) + (l.w === X ? 0 : 1)) * 2 + (t.n !== l.n ? 1 : 0)]++; return say3(c); };
  return card(p.bare ? [0, 0, W, H] : [-o, -o, W, H], `A rectangle of algebra tiles.${p.bare ? "" : ` Top side: ${st(p.top!)}. Left side: ${st(p.left!)}.`}${p.open ? " Its inside is empty." : ` Inside: ${in3()}.`}`, s);
}

export function agrid(p: AGrid): string {
  const cw = p.tops.map((t, i) => Math.max(84, ...[t, ...p.parts.map((r) => r[i])].map((x) => x.length * 12 + 20))), h = p.sides.length === 1 ? 66 : 50, sw = Math.max(...p.sides.map((t) => (t === "?" ? 28 : t.length * 12))) + 12; let s = "", late = "", y = 0;
  const W = cw.reduce((a, b) => a + b, 0), nm = (t: string) => (t === "?" ? "unknown" : t || "not given");
  p.sides.forEach((a, i) => {
    let x = 0; late += mark(-10, y + h / 2 + 7, a, "end");
    p.tops.forEach((t, j) => { s += `<rect x="${f1(x)}" y="${y}" width="${cw[j]}" height="${h}" fill="${[["#a4cbec", "#b9dfae", "#f7d774"], ["#b9dfae", "#f7d774", "#f2b06a"]][i % 2][j % 3]}" ${S2}/>`; if (!i) late += mark(x + cw[j] / 2, -10, t, "middle"); if (p.parts[i][j]) late += mark(x + cw[j] / 2, y + h / 2 + 7, p.parts[i][j], "middle"); x += cw[j]; });
    y += h;
  });
  return card([-sw - 4, -32, W, y], `An area model. Lengths above: ${p.tops.map(nm).join(", ")}. Lengths on the left: ${p.sides.map(nm).join(", ")}. Areas: ${p.parts.map((r) => r.map(nm).join(", ")).join("; ")}.`, s + late);
}

/** Algebra 2: synthetic division: `c` on the left, and under each other the numbers, the products and the sums */
export type Synd = { kind: "synd"; c: string; rows: string[][] };
/** long division: the divisor, the quotient so far, the polynomial, and rows that begin at the column `at`; `line`: a line under it */
export type LDiv = { kind: "ldiv"; d: string; q: string[]; p: string[]; rows: { at: number; c: string[]; line?: true }[] };
/** the rows of Pascal's triangle */
export type Pasc = { kind: "pasc"; rows: string[][] };
const wd = (t: string) => [...t].reduce((a, c) => a + (/[⁰¹²³⁴⁵⁶⁷⁸⁹]/.test(c) ? 7 : c === " " ? 6 : 12), 0);
export function synd(p: Synd): string {
  const w = Math.max(50, ...p.rows.flat().map((t) => wd(t) + 18)), h = 40, n = p.rows[0].length, W = n * w, cw = wd(p.c) + 22; let s = "";
  const at = (i: number) => i * w + w / 2;
  s += `<rect x="${f1((n - 1) * w + 3)}" y="${2 * h + 5}" width="${w - 6}" height="${h - 4}" rx="6" fill="#f6dfb5" ${S2}/><path d="M0 -4V${2 * h}H${W}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>`;
  p.rows.forEach((r, j) => r.forEach((t, i) => { if (t) s += mark(at(i), j * h + 25 + (j === 2 ? 5 : 0), t, "middle"); })); s += mark(-12, 25, p.c, "end");
  const nm = (t: string) => (t === "?" ? "unknown" : t || "empty"); return card([-cw - 4, -10, W + 6, 3 * h + 8], `Synthetic division with ${nm(p.c)}. First row: ${p.rows[0].map(nm).join(", ")}. Second row: ${p.rows[1].map(nm).join(", ")}. Last row: ${p.rows[2].map(nm).join(", ")}.`, s);
}
export function ldiv(p: LDiv): string {
  const n = p.p.length, off = p.rows[0].c.length - 1, w = p.p.map((t, i) => Math.max(wd(t), ...p.rows.map((r) => wd(r.c[i - r.at] ?? "")), wd(p.q[i - off] ?? "")) + 12), X0 = [0]; w.forEach((v, i) => X0.push(X0[i] + v)); const h = 32; let s = "", y = 0;
  const cell = (i: number, yy: number, t: string) => { if (t) s += mark(X0[i + 1] - 4, yy, t, "end"); };
  p.q.forEach((t, i) => cell(off + i, -12, t));
  s += `<path d="M-6 ${h - 4}q9 -16 0 -34H${X0[n] + 4}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linecap="round"/>` + mark(-14, 22, p.d, "end"); p.p.forEach((t, i) => cell(i, 22, t)); y = h;
  for (const r of p.rows) { r.c.forEach((t, j) => cell(r.at + j, y + 22, t)); y += h; if (r.line) s += `<path d="M${X0[r.at] + 2} ${y - 2}H${X0[r.at + r.c.length]}" stroke="${INK}" stroke-width="2.2"/>`; }
  return card([-wd(p.d) - 22, -36, X0[n] + 12, y + 4], `Long division of ${p.p.join(" ")} by ${p.d}. Quotient so far: ${p.q.join(" ")}. Rows: ${p.rows.map((r) => r.c.map((t) => (t === "?" ? "unknown" : t)).join(" ")).join("; ")}.`, s);
}
export function pasc(p: Pasc): string {
  const n = p.rows.length, w = Math.max(40, ...p.rows.flat().map((t) => wd(t) + 14)), h = 34; let s = "";
  p.rows.forEach((r, i) => r.forEach((t, k) => { const x = (k - i / 2) * w; s += `<rect x="${f1(x - w / 2 + 2)}" y="${i * h}" width="${w - 4}" height="${h - 5}" rx="7" fill="${t === "?" ? "#fffaf0" : ["#a4cbec", "#b9dfae"][i % 2]}" ${S2}/>` + mark(x, i * h + 22, t, "middle"); }));
  return card([-(n * w) / 2 - 4, -5, (n * w) / 2 + 4, n * h + 2], `Pascal's triangle. ${p.rows.map((r, i) => `Row ${i}: ${r.map((t) => (t === "?" ? "unknown" : t)).join(", ")}`).join(". ")}.`, s);
}
