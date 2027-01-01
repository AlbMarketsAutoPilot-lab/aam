// Plain text of the chapters → HTML: stacked fractions, exponents, roots, repeating decimals, bold and new lines.
// The rules for roots, exponents and what never breaks come from dgm's quiz screen.
import { esc } from "../render/html";

const SUPS = "⁰¹²³⁴⁵⁶⁷⁸⁹", SUBS = "₀₁₂₃₄₅₆₇₈₉";
const isSup = (c: string) => c !== "" && "⁻ⁿ".concat(SUPS).includes(c);
const isSub = (c: string) => c !== "" && "₋₊ₙ".concat(SUBS).includes(c);

/** The index of the parenthesis that closes (step 1) or opens (step -1) the one at `i`; -1 when there is none. */
function partner(t: string, i: number, step: 1 | -1): number {
  for (let d = 0, k = i; k >= 0 && k < t.length; k += step) {
    if (t[k] === "(") d += step;
    else if (t[k] === ")") d -= step;
    if (d === 0) return k;
  }
  return -1;
}

/** Finished pieces of HTML (a root, a raised exponent, a fraction) wait here behind one private character each, so the
 * rules that follow treat each as one sign. `plain` is the same piece as the author wrote it, for screen readers. */
class Pieces {
  private list: { html: string; plain: string; sup: boolean }[] = [];
  put(html: string, plain: string, sup = false): string { this.list.push({ html, plain: this.plain(plain), sup }); return String.fromCharCode(0xe000 + this.list.length - 1); }
  private at(c: string) { return this.list[c.charCodeAt(0) - 0xe000]; }
  isSup(c: string): boolean { return PIECE.test(c) && !!this.at(c)?.sup; }
  plain(t: string): string { return t.replace(PIECES, (c) => this.at(c).plain); }
  fill(t: string): string { return t.replace(PIECES, (c) => this.fill(this.at(c).html)); }
}
const PIECE = /^[\ue000-\uf0ff]$/, PIECES = /[\ue000-\uf0ff]/g, GAP = "\uf8ff";

/** Where the numerator that ends just before `end` begins (`end` itself: there is none). */
function numerator(t: string, end: number): number {
  let i = end;
  while (i > 0) {
    const c = t[i - 1];
    if (c === ")") {
      const o = partner(t, i - 1, -1);
      if (o < 0) break;
      i = o;
    } else if (/[\p{L}\d_\u0305]/u.test(c) || PIECE.test(c) || isSup(c) || isSub(c)) i--;
    // a comma or a period only inside a number: 1,250 or 0.5
    else if (/\d/.test(t[i - 2] ?? "") && (c === "." ? /\d/.test(t[i]) && i < end : c === "," && /^\d{3}(?!\d)/.test(t.slice(i, end)))) i--;
    else break;
  }
  return i;
}

/** Where the denominator that begins at `at` ends (`at` itself: there is none). `num`: the numerator is a plain number. */
function denominator(t: string, at: number, num: boolean, p: Pieces): number {
  const powers = (i: number) => { while (i < t.length && (isSup(t[i]) || isSub(t[i]) || t[i] === "\u0305" || p.isSup(t[i]))) i++; return i; };
  if (t[at] === "(") { const c = partner(t, at, 1); return c < 0 ? at : powers(c + 1); }
  const n = /^(?:(?:\d{1,3}(?:,\d{3})+(?!\d)|\d+)(?:\.\d+)?|_+)/.exec(t.slice(at));
  let i = powers(at + (n?.[0].length ?? 0));
  if (n && num) return i; // 2/3x is two thirds of x
  while (i < t.length && (/\p{L}/u.test(t[i]) || PIECE.test(t[i]))) i = powers(i + 1);
  return i;
}

/** The fraction whose bar is the slash at `s`: where it begins and ends; null for words (input/output) and units (km/h). */
function fraction(t: string, s: number, p: Pieces): [number, number] | null {
  const a = numerator(t, s), n = t.slice(a, s);
  if (!n) return null;
  const b = denominator(t, s + 1, /^[\d.,_]+$/.test(n), p), d = t.slice(s + 1, b);
  if (!d) return null;
  const word = (x: string) => /^\p{L}{2,}$/u.test(x);
  if ((word(n) && !/^\d/.test(d)) || (word(d) && !/^(?:[a-e]{2}|[pqrs]{2}|[xyz]{2})$/.test(d))) return null;
  return [a, b];
}

/** Outer parentheses that only hold a group together under a root's or a fraction's bar: the bar replaces them. */
const bare = (t: string) => (t[0] === "(" && partner(t, 0, 1) === t.length - 1 ? t.slice(1, -1) : t);

const RADICAL = '<svg viewBox="0 0 12 20" preserveAspectRatio="none" aria-hidden="true"><path d="M.8 12.4l2.3-1.3 3.3 7.4L11.6.9" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" vector-effect="non-scaling-stroke"/></svg>';

/** Algebra 2: a matrix ⟦1, 2 | 5; 3, −1 | 4⟧ (a bar before the last column) and a sum ∑[k=1;20], its limits above and below the sign. */
function blocks(t: string, p: Pieces): string {
  return t.replace(/⟦([^⟧]+)⟧/g, (all, m: string) => {
    const rows = m.split(";").map((r) => r.split(/,\s+|\|/).map((c) => c.trim())), bar = m.includes("|") ? rows[0].length - 1 : -1;
    const html = `<span class="mt-mx" role="img" aria-label="matrix, ${rows.map((r, i) => `row ${i + 1}: ${esc(r.join(", "))}`).join("; ")}" style="grid-template-columns:repeat(${rows[0].length},auto)">${rows.map((r) => r.map((c, i) => `<span${i === bar ? ' class="bar"' : ""}>${pieces(c, p)}</span>`).join("")).join("")}</span>`;
    return p.put(html, all);
  }).replace(/∑\[([a-z])=([^;\]]+);([^\]]+)\]/g, (all, k: string, a: string, b: string) => p.put(`<span class="mt-sum"><span class="sr">sum for ${k} from ${esc(a)} to ${esc(b)} of </span><span aria-hidden="true">${line(b)}</span><b aria-hidden="true">∑</b><span aria-hidden="true">${line(`${k} = ${a}`)}</span></span>`, all));
}

function pieces(t0: string, p: Pieces): string {
  let t = /[⟦∑]/.test(t0) ? blocks(t0, p) : t0;
  // Algebra 2: a logarithm whose base is a letter, a fraction or a root: log_b, log_(1/2), log_(√3)
  if (t.includes("log_")) t = t.replace(/log_(?:([a-z])|\(([^()]+)\))/g, (_, a?: string, b?: string) => `log${p.put(`<sub>${b && /[√∛]/.test(b) ? pieces(b, p) : line(a ?? b!)}</sub>`, `_${a ?? `(${b})`}`, true)}`);
  // exponents that are no whole number, x^(2/3) and 2^(x + 1): raised, their fractions on one line
  for (let at = t.indexOf("^("); at >= 0; at = t.indexOf("^(", at + 1)) {
    const c = partner(t, at + 1, 1);
    if (c < 0) break;
    const e = t.slice(at + 2, c);
    t = t.slice(0, at) + p.put(`<sup>${line(e)}</sup>`, `^(${e})`, true) + t.slice(c + 1);
  }
  // roots of a number or a letter (√45, √x), or of a group (√(9/16), ∛(−27)); ⁴√ to ⁹√ carry their number
  for (let at = t.search(/[√∛]/); at >= 0;) {
    const idx = t[at] === "√" && /[⁴-⁹]/.test(t[at - 1] ?? "") ? t[at - 1] : "", from = at - idx.length;
    let end = at + 1;
    if (t[end] === "(") end = partner(t, end, 1) + 1;
    else end += /^(?:\d[\d.,]*\d|\d|[a-z])?/.exec(t.slice(end))![0].length;
    if (end > at + 1) {
      const k = t[at] === "∛" ? "3" : idx ? String(SUPS.indexOf(idx)) : "", say = k === "3" ? "cube root of " : k ? `root ${k} of ` : "square root of ";
      t = t.slice(0, from) + p.put(`<span class="mt-root${k ? " idx" : ""}"><span class="sr">${say}</span>${k ? `<i aria-hidden="true">${k}</i>` : ""}${RADICAL}<span>${pieces(bare(t.slice(at + 1, end)), p)}</span></span>`, t.slice(from, end)) + t.slice(end);
      at = from;
    }
    const k = t.slice(at + 1).search(/[√∛]/);
    at = k < 0 ? -1 : at + 1 + k;
  }
  for (let at = t.indexOf("/"); at >= 0; at = t.indexOf("/", at + 1)) {
    const f = fraction(t, at, p);
    if (!f) continue;
    const [a, b] = f, n = t.slice(a, at), d = t.slice(at + 1, b);
    let from = a, to = b, html = `<span class="mt-fr" role="img" aria-label="${esc(p.plain(`${n}/${d}`))}"><span>${pieces(bare(n), p)}</span><span>${pieces(bare(d), p)}</span></span>`;
    // (3/4)² and (−3/4)²: parentheses as high as the fraction they hold
    const open = t[a - 1] === "(" ? a - 1 : t[a - 1] === "−" && t[a - 2] === "(" ? a - 2 : -1;
    if (open >= 0 && t[b] === ")") {
      from = open; to = b + 1;
      html = `<span class="mt-par">(</span>${t.slice(open + 1, a)}${html}<span class="mt-par">)</span>`;
    }
    t = t.slice(0, from) + p.put(html, t.slice(from, to)) + t.slice(to);
    at = from;
  }
  return line(t);
}

/** One line of text without fractions: escaped, exponents raised, signs that belong together kept together. */
function line(t: string): string {
  return esc(t.replace(/−(?=[(|])/g, "−\u2060").replace(/\b([a-z]-)(?=[a-z])/gi, "$1\u2060"))
    .replace(/(?:\d\u0305)+/g, (d) => `<span class="mt-rep">${d.replace(/\u0305/g, "")}</span>`)
    .replace(/[⁻⁰¹²³⁴⁵⁶⁷⁸⁹ⁿ]+/g, (d) => `\u2060<sup>${[...d].map((c) => (c === "⁻" ? "−" : c === "ⁿ" ? "n" : SUPS.indexOf(c))).join("")}</sup>`)
    .replace(/[₀₁₂₃₄₅₆₇₈₉ₙ₋₊]+/g, (d) => `\u2060<sub>${[...d].map((c) => (c === "₋" ? "−" : c === "₊" ? "+" : c === "ₙ" ? "n" : SUBS.indexOf(c))).join("")}</sub>`);
}

/** Text → HTML. A number, its fraction, its exponents and the sign before it never part at the end of a line. */
export function math(t: string): string {
  const p = new Pieces();
  return p.fill(pieces(t, p)
    .replace(/(\d)[ \u00a0](?=[\ue000-\uf0ff])/g, `$1${GAP}`) // 2 3/4: a thin space
    .replace(/[^\s*]*[\ue000-\uf0ff][^\s*]*/g, '<span class="mt-nb">$&</span>')
    .replaceAll(GAP, '<span class="mt-gap"> </span>'));
}
/** Text with **bold** and new lines. */
export const rich = (t: string): string => t.split("\n").map(math).join("<br>").replace(/\*\*(.+?)\*\*/g, "<b>$1</b>");
/** A question: the lines after its first one (a solution line by line, equations A to D) stand on their own. */
export function asked(t: string): string {
  const [q, ...l] = t.split("\n");
  return math(q) + (l.length ? `<span class="mt-lines">${l.map((x) => `<span>${math(x)}</span>`).join("")}</span>` : "");
}
