import { P, imp } from "./shared";
import {
  add,
  array,
  ask,
  det,
  dims,
  dot,
  fmt,
  mul,
  pair,
  random,
  scale,
  signed,
  trans,
  type M,
  type Skill,
} from "./matrix10";

const operations =
  (kind: number): Skill =>
  (r, l, j) => {
    const { matrix, scalar } = ask(r, l);
    const n = j < 3 ? 4 : j < 6 ? 6 : 9,
      h = j === 0 ? 1 : 2,
      w = [2, 4, 7].includes(j) ? 3 : 2;
    const a = array(r, h, w, n),
      b = array(r, h, w, n);
    const k =
      kind === 1
        ? 1
        : j === 0
          ? random(r, 4) + 1
          : j === 1 || j === 3
            ? -random(r, 4) - 1
            : j === 4 || j === 7 || (j === 8 && kind === 2)
              ? -1 / 2
              : signed(r, 4) * 2;
    const m = kind === 2 ? 0 : kind === 1 ? ([1, 4, 6, 9].includes(j) ? -1 : 1) : signed(r, 3) * 2;
    const A = fmt(a),
      B = fmt(b),
      u = scale(a, k),
      v = scale(b, m),
      c = add(u, v);
    const term = (x: number, s: string) => (x === 1 ? "" : x === -1 ? "−" : imp(x)) + s;
    const expr = (x: string, y: string) => term(k, x) + (m ? (m < 0 ? " − " : " + ") + term(Math.abs(m), y) : "");
    const rule = `At the top left, (${imp(k)}) × (${imp(a[0][0])})${m ? ` + (${imp(m)}) × (${imp(b[0][0])})` : ""} gives ${imp(c[0][0])}. Apply the same operation in each position.`;
    if (kind === 1 && j === 2) {
      const f = array(r, 2, random(r, 2) + 2, 4);
      return P(
        r,
        l,
        `Which dimensions must B have for ${fmt(f)} + B to exist?`,
        dims(f),
        [
          [dims(trans(f)), "That exchanges the row and column counts."],
          ["1 by " + 2 * f[0].length, "That puts all the entries in one row."],
          [2 * f[0].length + " by 1", "That puts all the entries in one column."],
        ],
        `Both counts must match the two rows and ${f[0].length} columns shown.`,
      );
    }
    if (j === 9 && kind === 1) {
      const d = array(r, h, w, n),
        e = add(c, d);
      return matrix(
        `Find X if X − ${B} + ${fmt(d)} = ${fmt(e)}.`,
        a,
        `Remove the final addend to get ${fmt(c)}. Add back ${B} to recover X.`,
        [
          [add(c, b, -1), "That subtracts the first known matrix again instead of undoing the subtraction."],
          [add(e, b), "That skips the final addend."],
        ],
      );
    }
    if (j === 9 && kind === 3) {
      const d = a[0][0] * b[0][1] - a[0][1] * b[0][0];
      if (!d || Math.abs(k) === Math.abs(m)) return;
      return matrix(
        `Find (p, q) if pA + qB = ${fmt(c)}, where A = ${A} and B = ${B}.`,
        [[k, m]],
        `Match the first row. Multiply the first equation by ${imp(b[0][1])} and subtract the second times ${imp(b[0][0])}. That leaves ${imp(d)}p = ${imp(d * k)}. Substitute p = ${imp(k)} back to get q = ${imp(m)}.`,
        [],
        (x) => pair(x[0][0], x[0][1]),
      );
    }
    if (kind === 2 && [2, 6, 9].includes(j)) {
      const why = `The bottom right pair gives ${imp(c[1][w - 1])} ÷ (${imp(a[1][w - 1])}) = ${imp(k)}.`;
      if (j === 9)
        return matrix(
          `Find (k, x) if k${fmt(a, "x")} = ${fmt(c)}.`,
          [[k, a[0][0]]],
          why + ` Divide ${imp(c[0][0])} by ${imp(k)} to recover x.`,
          [],
          (x) => pair(x[0][0], x[0][1]),
        );
      return scalar(`Find k if k${A} = ${fmt(c)}.`, k, why, [
        [1 / k, "That divides in reverse order."],
        [c[0][0], "That reads a product as the factor."],
      ]);
    }
    if (kind === 3 && j === 2) {
      return matrix(
        `In ${expr(A, B)}, which matrix is the signed second term?`,
        v,
        `Include the operation sign. Multiply each entry of ${B} by ${imp(m)}, starting with ${imp(b[0][0])} to get ${imp(v[0][0])}.`,
        [
          [u, "That scales the first matrix."],
          [c, "That gives the whole sum."],
          [b, "That ignores the factor."],
        ],
      );
    }
    if (j === 8 && kind === 1) {
      const extra = array(r, h, w, n),
        result = add(c, extra, -1);
      return scalar(
        `Find x if ${A} + ${fmt(b, "x")} − ${fmt(extra)} = ${fmt(result)}.`,
        b[0][0],
        `In the first position, restore ${imp(extra[0][0])} to ${imp(result[0][0])} to get ${imp(c[0][0])}. Then remove ${imp(a[0][0])}.`,
        [
          [c[0][0], "That stops at the subtotal."],
          [b[0][0] - 2 * extra[0][0], "That subtracts the last entry a second time."],
        ],
      );
    }
    if (j === 5 || j === 8) {
      const left = j === 8 && m !== 0;
      const x = left ? b[0][0] : a[0][0],
        other = left ? u[0][0] : v[0][0],
        coef = left ? m : k;
      return scalar(
        `Find x if ${expr(left ? A : fmt(a, "x"), left ? fmt(b, "x") : B)} = ${fmt(c)}.`,
        x,
        `In the first position, remove the known contribution ${imp(other)} from ${imp(c[0][0])}. Divide ${imp(c[0][0] - other)} by ${imp(coef)}.`,
        [
          [c[0][0], "That copies the result."],
          [(c[0][0] + other) / coef, "That adds the known contribution again."],
          [coef * x, "That stops before division."],
        ],
      );
    }
    const errors: [M, string][] = m
      ? [
          [add(u, v, -1), "That reverses the sign of the second term."],
          [add(u, b), "That adds the second matrix without its signed factor."],
          [add(a, v), "That uses the first matrix without scaling it."],
          [u, "That omits the second term."],
        ]
      : [
          [a, "That leaves the entries unchanged."],
          [a.map((row) => row.map((x) => x + k)), "That adds the scalar."],
          [scale(a, 1 / k), "That divides by the scalar."],
        ];
    if (j === 3 || (j === 7 && kind !== 2)) {
      const i = j === 3 ? 1 : 0,
        t = w - 1;
      return scalar(
        `Find entry (${i + 1}, ${t + 1}) of ${expr(A, B)}.`,
        c[i][t],
        `Use row ${i + 1}, column ${t + 1}. The first contribution is ${imp(k)} times ${imp(a[i][t])}${m ? ` and the second is ${imp(m)} times ${imp(b[i][t])}` : ""}. This gives ${imp(c[i][t])}.`,
        errors.map(([e, s]) => [e[i][t], s]),
      );
    }
    if (j === 6 || j === 7) {
      return matrix(
        `Find X if ${expr("X", B)} = ${fmt(c)}.`,
        a,
        `${m ? `Remove ${fmt(v)} to leave ${fmt(u)}. ` : ""}Divide each entry by ${imp(k)}.`,
        [
          [scale(add(c, v), 1 / k), "That adds the second term again."],
          [scale(u, k), "That multiplies instead of dividing."],
        ],
      );
    }
    return matrix(`Calculate ${expr(A, B)}.`, c, rule, errors);
  };

const products: Skill = (r, l, j) => {
  const { matrix, scalar } = ask(r, l);
  const a = array(r, j === 0 ? 1 : 2, [2, 4, 6, 8].includes(j) ? 3 : 2, j < 3 ? 3 : 6),
    b = array(r, a[0].length, [0, 3].includes(j) ? 1 : 2, 5);
  const c = mul(a, b),
    A = fmt(a),
    B = fmt(b);
  if (j === 2 || j === 8) {
    const x = random(r, 4) + 1,
      y = x + random(r, 3),
      z = y + random(r, 3);
    const q =
      j === 2
        ? `A is ${x} by ${y} and B is ${y} by ${z}. What size is AB?`
        : `A is ${x} by ${y} and B is ${y} by ${z}. Which product exists and what is its size?`;
    return P(
      r,
      l,
      q,
      (j === 2 ? "" : "AB, ") + x + " by " + z,
      [
        [(j === 2 ? "" : "AB, ") + y + " by " + y, "That keeps the inner counts."],
        [(j === 2 ? "" : "BA, ") + z + " by " + x, "That reverses the outside counts."],
        [(j === 2 ? "" : "AB, ") + x + " by " + y, "That copies A’s size."],
      ],
      `The two inner counts match at ${y}. Keep ${x} rows and ${z} columns. The reverse order fails because ${z} and ${x} differ.`,
    );
  }
  if (j === 5 || j === 9) {
    const why = `The top left entry is ${imp(c[0][0])}. Remove ${imp(a[0][1] * b[1][0])}, then divide by ${imp(b[0][0])} to get x = ${imp(a[0][0])}.`;
    const q = `A = ${fmt(a, "x")} and B = ${B}. Entry (1, 1) of AB is ${imp(c[0][0])}. `;
    return j === 5
      ? scalar(q + "Find x.", a[0][0], why, [[c[0][0] / b[0][0], "That ignores the second product."]])
      : matrix(q + "Find AB.", c, why + " " + dot(a, b, 0, 1), [
          [mul(b, a), "That uses BA."],
          [mul(trans(a), b), "That uses columns of A as rows."],
        ]);
  }
  if (j === 0 || j === 4 || j === 7) {
    const i = j === 0 ? 0 : 1,
      t = j === 4 ? 0 : b[0].length - 1;
    return scalar(
      `A = ${A} and B = ${B}. Find entry (${i + 1}, ${t + 1}) of AB.`,
      c[i][t],
      dot(a, b, i, t),
      a[i].map((x, k) => [c[i][t] - x * b[k][t], `That omits the product in position ${k + 1}.`]),
    );
  }
  const errors: [M, string][] = [
    [
      mul(
        a.map((row) => [...row].reverse()),
        b,
      ),
      "That pairs entries in reverse order.",
    ],
    [scale(c, -1), "That reverses all product signs."],
  ];
  if (a.length === b.length && b[0].length === 2)
    errors.unshift(
      [mul(b, a), "That multiplies in the opposite order."],
      [mul(a, trans(b)), "That uses rows of B instead of columns."],
    );
  return matrix(`A = ${A} and B = ${B}. Find AB.`, c, dot(a, b) + " Repeat with each row and column.", errors);
};

const expressions: Skill = (r, l, j) => {
  const { matrix } = ask(r, l),
    a = array(r, 2, 2, j < 3 ? 3 : 5),
    b = array(r, 2, 2, 4),
    c = array(r, 2, 2, 3);
  const ab = mul(a, b),
    aa = mul(a, a),
    ba = mul(b, a),
    sum = add(a, b),
    diff = add(a, b, -1);
  const forms: [string, M, string, M, string][] = [
    ["A²", aa, dot(a, a), scale(a, 2), "That doubles A."],
    ["2AB", scale(ab, 2), `AB is ${fmt(ab)}. Double each entry.`, ab, "That omits the scalar."],
    ["AB + A", add(ab, a), `Form AB = ${fmt(ab)} before adding A.`, add(ba, a), "That uses BA."],
    ["A(A − B)", mul(a, diff), `A − B is ${fmt(diff)}. Keep A on the left.`, mul(diff, a), "That reverses the factors."],
    [
      "AB − BA",
      add(ab, ba, -1),
      `Subtract BA = ${fmt(ba)} from AB = ${fmt(ab)}.`,
      scale(a, 0),
      "That assumes the two products commute.",
    ],
    [
      "(A + B)²",
      mul(sum, sum),
      `Multiply ${fmt(sum)} by itself.`,
      add(aa, mul(b, b)),
      "That leaves out both cross products.",
    ],
    [
      "A² − 2AB",
      add(aa, ab, -2),
      `A² is ${fmt(aa)}. Subtract twice ${fmt(ab)}.`,
      add(aa, ab, -1),
      "That misses the factor two.",
    ],
    ["(AB)C", mul(ab, c), `First AB = ${fmt(ab)}. Multiply on the right by C.`, mul(c, ab), "That puts C on the left."],
    [
      "A(B + C) − BA",
      add(mul(a, add(b, c)), ba, -1),
      `B + C is ${fmt(add(b, c))}. Multiply on the left by A and subtract ${fmt(ba)}.`,
      mul(a, c),
      "That cancels AB with BA.",
    ],
    [
      "(A + B)(A − B) + AB",
      add(mul(sum, diff), ab),
      `The factors are ${fmt(sum)} and ${fmt(diff)}. Their product is ${fmt(mul(sum, diff))}. Add ${fmt(ab)}.`,
      add(aa, mul(b, b), -1),
      "That also cancels the surviving BA term.",
    ],
  ];
  const [f, x, why, y, msg] = forms[j];
  return matrix(
    `A = ${fmt(a)}${j ? " and B = " + fmt(b) : ""}${j === 7 || j === 8 ? ", C = " + fmt(c) : ""}. Simplify ${f}.`,
    x,
    why,
    [[y, msg]],
  );
};

const properties: Skill = (r, l, j) => {
  const a = array(r, 2, 2, j < 3 ? 3 : 6),
    b = array(r, 2, 2, 4),
    c = array(r, 2, 2, 3);
  const ab = mul(a, b),
    ba = mul(b, a);
  if (ab[0][0] === ba[0][0] || det(a) === 0) return;
  const z = scale(a, 0);
  const rows: [string, M, string, M, string][] = [
    ["AI", a, "The identity preserves every column.", z, "That treats I as zero."],
    ["A + O", a, "The zero matrix adds zero to each entry.", z, "That uses multiplication by zero."],
    ["AO", z, "Every row meets a column of zeros.", a, "That treats O as the identity."],
    ["A(B + I)", add(ab, a), "Distribute A to get AB + A.", ab, "That omits AI."],
    ["(A + B)A", add(mul(a, a), ba), "Distribution gives A² + BA.", add(mul(a, a), ab), "That exchanges BA with AB."],
    ["AB + A(−B)", z, "The products are opposites and cancel.", scale(ab, 2), "That drops the negative sign."],
    [
      "(AB)C",
      mul(a, mul(b, c)),
      `Regroup as A(BC), with BC = ${fmt(mul(b, c))}.`,
      mul(ba, c),
      "That swaps factors while regrouping.",
    ],
    ["A(B − I) − AB", scale(a, -1), "Distribution gives AB − A − AB.", z, "That drops the identity contribution."],
    [
      "(A + B)² − A² − B²",
      add(ab, ba),
      `Both AB = ${fmt(ab)} and BA = ${fmt(ba)} survive.`,
      scale(ab, 2),
      "That assumes AB equals BA.",
    ],
  ];
  const q = `A = ${fmt(a)}${j > 2 ? " and B = " + fmt(b) : ""}${j === 6 ? ", C = " + fmt(c) : ""}. `;
  if (j === 9) {
    const t = (x: number, y: number) => `AB and BA start with ${imp(x)} and ${imp(y)}`;
    const x = ab[0][0],
      y = ba[0][0];
    if (!x || !y || x === -y) return;
    return P(
      r,
      l,
      q + "Which top left entries disprove the claim that multiplication always commutes?",
      t(x, y),
      [
        [t(y, x), "That exchanges the product order."],
        [t(x, x), "That assumes commutativity."],
        [t(x, -y), "That reverses the sign of the second entry."],
      ],
      dot(a, b) + " For BA, " + dot(b, a) + " The entries differ.",
    );
  }
  const [f, x, why, y, msg] = rows[j];
  return ask(r, l).matrix(
    q +
      (j < 4 || j === 7 ? "I is the identity and O is the zero matrix. " : "") +
      "Use matrix properties to evaluate " +
      f +
      ".",
    x,
    why + " The result is " + fmt(x) + ".",
    [
      [y, msg],
      [b, "That substitutes another matrix."],
      [scale(a, 2), "That doubles A."],
      [trans(a), "That swaps rows with columns."],
      [scale(a, -1), "That takes the opposite of A."],
      [scale(a, 3), "That triples A."],
    ].filter(([v]) => j > 2 || v !== b) as [M, string][],
  );
};

const rules: Skill = (r, l, j) => {
  const a = random(r, 4) + 1,
    b = a + random(r, 3),
    c = b + random(r, 3),
    d = c + 1;
  const rows: [string, string, number, number, string][] = [
    [`A is ${a} by ${b}`, "A + X", a, b, "Addition needs matching dimensions."],
    [`A is ${b} by ${a}`, "A − X", b, a, "Subtraction matches both counts."],
    [`A is ${a} by ${c}`, "3A + X", a, c, "Scaling leaves dimensions unchanged."],
    [`A is ${a} by ${b} and AX is ${a} by ${c}`, "AX", b, c, "Match A’s columns and retain the product’s columns."],
    [`B is ${b} by ${c} and XB is ${a} by ${c}`, "XB", a, b, "Keep the output rows and match B’s rows."],
    [`A is ${a} by ${b} and B is ${b} by ${c}`, "AB − X", a, c, "Match the outer counts of AB."],
    [`A is ${a} by ${b} and B is ${a} by ${c}`, "AX + B", b, c, "AX must have B’s dimensions."],
    [`A is ${b} by ${c} and B is ${a} by ${c}`, "XA − B", a, b, "XA must match B and the inner counts must agree."],
    [
      `A is ${a} by ${b} and B is ${b} by ${c}`,
      "(AB)X + A",
      c,
      b,
      "AB has A’s row count and B’s column count. The result must match A.",
    ],
    [
      `A is ${a} by ${b}, B is ${c} by ${d} and C is ${a} by ${d}`,
      "A(XB) − C",
      b,
      c,
      "XB must start with A’s column count. Its inner counts must match B’s rows. The outer counts then match C.",
    ],
  ];
  const [given, f, h, w, why] = rows[j],
    size = (x: number, y: number) => x + " by " + y;
  const question =
    j === 2
      ? given + `. A student scales A by 3. Which dimensions should they keep?`
      : j === 5
        ? given + ". A student tries to subtract X from AB. What size avoids a mismatch?"
        : given + ". What size must X have for " + f + " to be defined as described?";
  return P(
    r,
    l,
    question,
    size(h, w),
    [
      [size(w, h), "That exchanges rows and columns."],
      [size(h, h), "That repeats the row count."],
      [size(w, w), "That repeats the column count."],
    ],
    why + (j === 2 ? " The row and column counts stay the same." : ` X needs ${h} rows and ${w} columns.`),
  );
};
export const first = {
  "10.1.1": operations(1),
  "10.1.2": operations(2),
  "10.1.3": operations(3),
  "10.2.1": products,
  "10.2.2": expressions,
  "10.2.3": properties,
  "10.2.4": rules,
};
