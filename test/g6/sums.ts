// Grade 6: every calculation written whole in a text ("180 − 24 = 156", also a chain of them) is worked out again.
import { expect } from "vitest";

const SUP = "⁰¹²³⁴⁵⁶⁷⁸⁹";
const A = String.raw`(?:[([|]*−?\$?\d+(?:,\d{3})*(?:\.\d+)?(?: \d+\/\d+|\/\d+)?[°%]?[⁰¹²³⁴⁵⁶⁷⁸⁹]*[)\]|]*[⁰¹²³⁴⁵⁶⁷⁸⁹]*)`;
const R = new RegExp(`${A}(?: [+−×÷] ${A})*(?: = ${A}(?: [+−×÷] ${A})*)+`, "g");
const value = (e: string): number => {
  const t = e.replace(/(\d),(?=\d{3})/g, "$1").replace(/[$°%]/g, "").replace(/(?<![\d/.])(\d+) (\d+\/\d+)/g, "($1+$2)").replace(/(?<![\d.(+])(\d+\/\d+)(?![\d)])/g, "($1)").replace(/\|([^|]+)\|/g, "Math.abs($1)")
    .replace(/−/g, "-").replace(/([⁰¹²³⁴⁵⁶⁷⁸⁹]+)/g, (x) => `**${[...x].map((c) => SUP.indexOf(c)).join("")}`).replace(/×/g, "*").replace(/÷/g, "/").replace(/\[/g, "(").replace(/\]/g, ")");
  try { return Function(`return (${t})`)() as number; } catch { return NaN; }
};
/** Every whole calculation of the text is right. A part of a longer one (a letter, sign or parenthesis beside it) is left out. */
export const sumsRight = (text: string) => {
  for (const m of text.replace(/\u00a0/g, " ").matchAll(R)) {
    const before = text.slice(0, m.index), after = text.slice(m.index + m[0].length);
    if (/[/a-z([|]$| [+−×÷] $|= $/.test(before) || /^(?:[a-zA-Z/([…]| [+−×÷] |\.\d)/.test(after) || (m[0].match(/[([]/g)?.length ?? 0) !== (m[0].match(/[)\]]/g)?.length ?? 0)) continue;
    const v = m[0].split(" = ").map(value);
    for (const x of v) expect(Math.abs(x - v[0]) < 1e-6 * Math.max(1, Math.abs(v[0])), `wrong calculation: ${m[0]}`).toBe(true);
  }
};
