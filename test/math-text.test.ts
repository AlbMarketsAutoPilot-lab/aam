// The quiz screen's text → HTML (src/ui/math-text.ts): stacked fractions, roots, exponents.
import { describe, expect, it } from "vitest";
import { math, rich } from "../src/ui/math-text";

/** Fractions as [numerator|denominator], raised exponents as ^{…}, roots as √{…}: what the player sees, readable here. */
const seen = (t: string) => {
  let h = math(t).replace(/<svg.*?<\/svg>|<span class="sr">.*?<\/span>|\u2060/g, "");
  for (let was = ""; was !== h;) {
    was = h;
    h = h.replace(/<span class="(mt-nb|mt-par|mt-gap|mt-rep)">([^<]*)<\/span>/g, "$2").replace(/<su[pb]>([^<]*)<\/su[pb]>/g, "^{$1}")
      .replace(/<span class="mt-fr"[^>]*><span>([^<]*)<\/span><span>([^<]*)<\/span><\/span>/g, "[$1|$2]")
      .replace(/<span class="mt-root[^>]*>(?:<i[^>]*>(\d)<\/i>)?<span>([^<]*)<\/span><\/span>/g, "$1√{$2}");
  }
  return h;
};

describe("math text", () => {
  it.each([
    ["Add 2 3/4 and 1/2.", "Add 2 [3|4] and [1|2]."],
    ["3/1,000 or 1,250/2,000, 0.5/2.5", "[3|1,000] or [1,250|2,000], [0.5|2.5]"],
    ["___/8 = 5/___", "[___|8] = [5|___]"],
    ["−3/4 and 5/(−6)", "−[3|4] and [5|−6]"],
    ["(2/3)² and (−1/2)³", "([2|3])^{2} and (−[1|2])^{3}"],
    ["3/10⁴ and 2⁵/2⁸", "[3|10^{4}] and [2^{5}|2^{8}]"],
    ["1/2(x + 4) = 2/3x", "[1|2](x + 4) = [2|3]x"],
    ["(3 + x)/2 and −b/(2a)", "[3 + x|2] and −[b|2a]"],
    ["x/5, 8/x and 1/pq", "[x|5], [8|x] and [1|pq]"],
    ["x^(2/3) and (1/2)^(x + 1)", "x^{2/3} and ([1|2])^{x + 1}"],
    ["4x^(1/2)/y^(1/2)", "[4x^{1/2}|y^{1/2}]"],
    ["√(9/16), ∛(−27), ⁴√x", "√{[9|16]}, 3√{−27}, 4√{x}"],
    ["(5 + 2√5)/3 and √3/2", "[5 + 2√{5}|3] and [√{3}|2]"],
    ["(−1 ± √(1 − 4ac))/(2a)", "[−1 ± √{1 − 4ac}|2a]"],
    ["33 1/3% of 60 km/h, input/output, to/from", "33 [1|3]% of 60 km/h, input/output, to/from"],
    ["(3/4, 5)", "([3|4], 5)"],
    ["a < b & 0.2\u0305", "a &lt; b &amp; 0.2"],
  ])("%s", (t, out) => expect(seen(t)).toBe(out));

  it("keeps bold and new lines, and never lets text become markup", () => {
    expect(rich("**1/2** <b>\nx")).toMatch(/^<b>.*mt-fr.*<\/b> &lt;b&gt;<br>x$/);
  });
  it("tells screen readers the fraction as written", () => {
    expect(math("4x^(1/2)/3")).toContain('aria-label="4x^(1/2)/3"');
  });
});
