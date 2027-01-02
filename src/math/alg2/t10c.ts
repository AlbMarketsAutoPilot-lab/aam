import { imp, P } from "./shared";
import {
  add,
  array,
  ask,
  det,
  dot,
  fmt,
  inverse,
  minor,
  mul,
  pair,
  scale,
  signed,
  trans,
  type M,
  type Skill,
} from "./matrix10";

const determinant: Skill = (r, l, j) => {
  const { scalar } = ask(r, l);
  if ([4, 6, 7, 8, 9].includes(j)) {
    const a = array(r, 3, 3, j < 6 ? 3 : 5);
    if (j === 4 || j === 6) a[0][1] = 0;
    if (j === 4) a[0][2] = 0;
    const [x, y, z] = a[0],
      [[b, c, d], [e, f, g]] = a.slice(1);
    const u = c * g - d * f,
      v = b * g - d * e,
      w = b * f - c * e;
    const t = x * u - y * v + z * w;
    if (!u || !t) return;
    const why = `Delete the top row and each column in turn. The smaller determinants are ${imp(u)}, ${imp(v)} and ${imp(w)}. Use alternating signs. The last two contributions total ${imp(-y * v + z * w)}.`;
    if (j === 9)
      return scalar(
        `The determinant of ${fmt(a, "x")} is ${imp(t)}. Find x.`,
        x,
        why + ` This leaves ${imp(u)}x = ${imp(x * u)}. Divide by ${imp(u)}.`,
        [
          [t / u, "That omits the known contributions."],
          [(t - y * v - z * w) / u, "That adds the middle term with the wrong sign."],
        ],
      );
    if (j === 8)
      return scalar(
        `Find the signed contribution of the middle entry of the first row when expanding the determinant of ${fmt(a)} along that row.`,
        -y * v,
        `Its minor is ${imp(v)}. The middle sign is negative, so multiply by ${imp(-y)}.`,
        [
          [v, "That gives the unsigned minor alone."],
          [-v, "That omits the entry."],
        ],
      );
    return scalar(`Find the determinant of ${fmt(a)}.`, t, why + ` Add ${imp(x * u)} to obtain ${imp(t)}.`, [
      [x * u, "That uses just the first term."],
      [t + 2 * y * v, "That adds the middle term."],
      [t - z * w, "That omits the last term."],
    ]);
  }
  const a = array(r, 2, 2, j < 3 ? 4 : 8);
  if (j === 0) a[1][0] = 0;
  const t = det(a),
    [[x, y], [z, w]] = a;
  if (j === 2 || j === 5) {
    const i = j === 2 ? 0 : 1;
    return scalar(
      `The determinant of ${fmt(a, i ? ".x" : "x")} is ${imp(t)}. Find x.`,
      a[0][i],
      `The main product minus the other product is ${imp(t)}. The missing product is ${imp(i ? x * w - t : t + y * z)}. Divide it by ${imp(i ? z : w)}.`,
      [[t / (i ? z : w), "That ignores the known diagonal."]],
    );
  }
  return scalar(
    `Find the determinant of ${fmt(a)}.`,
    t,
    `Use the main diagonal product minus the other product. ${minor(a)}.`,
    [
      [x * w + y * z, "That adds both products."],
      [x * w, "That uses only the main diagonal."],
      [y * z, "That uses only the other diagonal."],
    ],
  );
};
const invertible: Skill = (r, l, j) => {
  const a = array(r, 2, 2, j < 3 ? 4 : 7),
    { scalar } = ask(r, l);
  if (j === 9) {
    const u = signed(r, 5),
      v = signed(r, 6);
    if (Math.abs(u) === Math.abs(v) || u + v === 0) return;
    const show = (x: number, y: number) =>
      [x, y]
        .sort((a, b) => a - b)
        .map(imp)
        .join(" and ");
    const lo = Math.min(u, v),
      hi = Math.max(u, v);
    return P(
      r,
      l,
      `Which two values of x make ⟦x, 1; ${imp(-u * v)}, x − (${imp(u + v)})⟧ singular? List in increasing order.`,
      show(lo, hi),
      [
        [show(-lo, -hi), "That reverses the sign of the root sum."],
        [show(-lo, hi), "That reverses one factor sign."],
        [show(lo, -hi), "That changes the product sign."],
      ],
      `Set the determinant to zero. The quadratic has leading coefficient one, root sum ${imp(u + v)} and root product ${imp(u * v)}. Factor it as (x − (${imp(lo)}))(x − (${imp(hi)})).`,
    );
  }
  if ([2, 5, 7, 8].includes(j)) {
    const [[x, y], [z, w]] = a;
    const i = j === 2 ? 0 : j === 5 ? 1 : j === 7 ? 2 : 3;
    if (j === 8) {
      const offset = Math.abs(w) + 1,
        root = (y * z) / x;
      return scalar(
        `Which x must be excluded for ⟦${imp(x)}, ${imp(y)}; ${imp(z)}, x + ${offset}⟧ to be invertible?`,
        root - offset,
        `Set the products equal. The lower right entry must equal ${imp(y * z)} divided by ${imp(x)}, or ${imp(root)}. Subtract ${offset} to isolate x.`,
        [
          [root, "That gives the entire lower right entry."],
          [root + offset, "That adds the offset again."],
        ],
      );
    }
    const v = [(y * z) / w, (x * w) / z, (x * w) / y, (y * z) / x][i];
    return scalar(
      `Which x must be excluded for ${fmt(a, ".".repeat(i) + "x")} to be invertible?`,
      v,
      `A zero determinant makes the diagonal products equal. Divide ${imp(i === 0 || i === 3 ? y * z : x * w)} by ${imp([w, z, y, x][i])} to get ${imp(v)}.`,
      [[1 / v, "That reverses the division."]],
    );
  }
  if (r() < 0.5) a[1] = scale([a[0]], signed(r, 3))[0];
  if (j === 0) a[1][0] = 0;
  if (j === 6) {
    const f = signed(r, 4),
      b = [
        [f, 0, 0],
        [2, ...a[0]],
        [-1, ...a[1]],
      ],
      d = f * det(a);
    const w = (v: number, yes: boolean) => `${yes ? "Invertible" : "Singular"}, determinant ${imp(v)}`;
    const alt = d ? 0 : f * a[0][0] * a[1][1];
    return P(
      r,
      l,
      `Is ${fmt(b)} invertible? Choose the classification and determinant.`,
      w(d, d !== 0),
      [
        [w(d, d === 0), "That reverses the zero test."],
        [w(alt, alt !== 0), "That misreads the minor."],
        [w(alt, alt === 0), "That misses the minor and reverses the test."],
      ],
      `Expand along the first row. Multiply ${imp(f)} by the minor ${imp(det(a))} to get ${imp(d)}. Only zero rules out an inverse.`,
    );
  }
  const t = det(a),
    word = (x: number, yes: boolean) => `${yes ? "Invertible" : "Singular"}, determinant ${imp(x)}`;
  const alt = t ? 0 : a[0][0] * a[1][1];
  return P(
    r,
    l,
    `Is ${fmt(a)} invertible? Choose the classification and determinant.`,
    word(t, t !== 0),
    [
      [word(t, t === 0), "That reverses the zero test."],
      [word(alt, alt !== 0), "That miscalculates the difference of diagonal products."],
      [word(alt, alt === 0), "That misses the determinant and reverses the test."],
    ],
    `${minor(a)}. A square matrix is invertible exactly when its determinant is nonzero.`,
  );
};
const inv =
  (identify: boolean): Skill =>
  (r, l, j) => {
    const a = array(r, 2, 2, j < 3 ? 3 : j < 6 ? 4 : 6),
      { matrix, scalar } = ask(r, l);
    if (j === 0) a[0][1] = a[1][0] = 0;
    if (j === 1 || j === 3) a[1][0] = 0;
    const t = det(a);
    if (!t || (j >= 6 && Math.abs(t) < 2)) return;
    const x = inverse(a),
      A = fmt(a),
      X = fmt(x);
    const why = `The determinant is ${minor(a)}. Swap the diagonal entries, negate the other two and divide by ${imp(t)} to get ${X}.`;
    const verify = `Multiply by ${A} to get the identity. ${dot(a, x)} The top right entry is zero.`;
    if (identify) {
      if (j === 9 || j === 5)
        return matrix(
          `A = ${A}. Its inverse is ${fmt(x, j === 9 ? "p..q" : ".pq")}. Find (p, q).`,
          j === 9 ? [[x[0][0], x[1][1]]] : [[x[0][1], x[1][0]]],
          why + " " + verify,
          [],
          (m) => pair(...(m[0] as [number, number])),
        );
      if (j === 2 || j === 4 || j === 7) {
        const b = x.map((row) => row.slice());
        const i = j === 2 ? 0 : 1,
          k = j === 7 ? 1 : 0;
        b[i][k] += signed(r, 2);
        const prod = mul(a, b);
        return matrix(
          `A = ${A} and B = ${fmt(b)}. Which product AB shows that B fails the inverse test?`,
          prod,
          dot(a, b, 0, k) + ` Compare ${fmt(prod)} with the identity.`,
          [
            [mul(b, a), "That finds BA."],
            [
              [
                [1, 0],
                [0, 1],
              ],
              "That assumes B is already correct.",
            ],
          ],
        );
      }
      if (j === 8) return scalar(`A = ${A}. Which x makes ${fmt(x, ".x")} its inverse?`, x[0][1], why + " " + verify);
    }
    if (!identify && j === 8) {
      return scalar(
        `Find the sum of the diagonal entries of the inverse of ${A}.`,
        x[0][0] + x[1][1],
        why + ` Add ${imp(x[0][0])} and ${imp(x[1][1])}.`,
        [
          [a[0][0] + a[1][1], "That uses the original diagonal."],
          [x[1][0] + x[0][1], "That uses the other diagonal."],
        ],
      );
    }
    if (!identify && [2, 5].includes(j)) {
      const i = j === 2 ? 0 : 1,
        k = 0;
      return scalar(`Find entry (${i + 1}, ${k + 1}) of the inverse of ${A}.`, x[i][k], why, [
        [a[i][k] / t, "That leaves the numerator unchanged."],
        [x[i][k] * t, "That omits division by the determinant."],
      ]);
    }
    if (!identify && j === 9) {
      return matrix(
        `The determinant of ${fmt(a, "x")} is ${imp(t)}. Find the inverse.`,
        x,
        `The main diagonal product must be ${imp(a[0][0] * a[1][1])}. Divide by ${imp(a[1][1])} to get ${imp(a[0][0])}. ` +
          why,
      );
    }
    const [[p, q], [u, v]] = a;
    return matrix(
      identify ? `Which matrix pairs with ${A} to give the identity?` : `Find the inverse of ${A}.`,
      x,
      why + (identify ? " " + verify : ""),
      [
        [scale(x, t), "That omits division by the determinant."],
        [
          scale(
            [
              [p, -q],
              [-u, v],
            ],
            1 / t,
          ),
          "That keeps the diagonal entries in place.",
        ],
        [
          scale(
            [
              [v, q],
              [u, p],
            ],
            1 / t,
          ),
          "That skips both sign changes.",
        ],
        [trans(x), "That exchanges the off-diagonal positions."],
      ],
    );
  };
const equations: Skill = (r, l, j) => {
  const { matrix, scalar } = ask(r, l);
  const x = array(r, 2, j === 0 ? 1 : 2, j < 3 ? 3 : 6),
    a = array(r, 2, x[0].length, 5),
    k = signed(r, 3) * 2;
  const A = fmt(a);
  if (j === 9) {
    const b = add(x, a),
      c = add(scale(x, 2), a, -1);
    return matrix(
      `X + Y = ${fmt(b)} and 2X − Y = ${fmt(c)}. Find X.`,
      x,
      `Add both equations. The Y terms cancel and 3X = ${fmt(scale(x, 3))}. Divide each entry by three.`,
      [
        [a, "That gives Y."],
        [scale(x, 3), "That stops before division."],
        [scale(add(b, c, -1), 1 / 3), "That subtracts the equations."],
      ],
    );
  }
  if (j === 2 || j === 5 || j === 8) {
    const i = j === 2 ? 0 : 1,
      t = j === 8 ? 1 : 0;
    const f = j === 2 ? 1 : k,
      b = add(scale(x, f), a);
    return scalar(
      `Find x if ${f === 1 ? "" : imp(f)}${fmt(x, ".".repeat(2 * i + t) + "x")} + ${A} = ${fmt(b)}.`,
      x[i][t],
      `At row ${i + 1}, column ${t + 1}, subtract ${imp(a[i][t])} from ${imp(b[i][t])} and divide by ${imp(f)}.`,
      [[b[i][t], "That copies the right side."]],
    );
  }
  const rows: [string, M, number, number][] = [
    ["X + A", add(x, a), 1, 1],
    ["A − X", add(a, x, -1), -1, 1],
    ["", x, 1, 0],
    [imp(k) + "X − A", add(scale(x, k), a, -1), k, -1],
    ["A + " + imp(k) + "X", add(a, x, k), k, 1],
    ["", x, 1, 0],
    ["2(X − A)", scale(add(x, a, -1), 2), 2, -2],
    [imp(k) + "X + 3A − X", add(scale(x, k - 1), a, 3), k - 1, 3],
  ];
  const [expr, b, u, v] = rows[j];
  return matrix(
    `A = ${A}. Solve ${expr.replace("+ −", "− ")} = ${fmt(b)} for X.`,
    x,
    `After collecting terms, the coefficient of X is ${imp(u)}. Remove ${fmt(scale(a, v))} to leave ${fmt(scale(x, u))}. Divide by ${imp(u)}.`,
    [
      [scale(add(b, a, v), 1 / u), "That adds the known term again."],
      [scale(b, 1 / u), "That ignores A."],
    ],
  );
};
const systems: Skill = (r, l, j) => {
  const { matrix } = ask(r, l);
  const a = array(r, 2, 2, j < 3 ? 3 : 6),
    x = array(r, 2, 2, 5);
  if (j === 0) a[0][1] = a[1][0] = 0;
  if (j === 1) a[1][0] = 0;
  if (j === 9 && a.flat().some((v) => Math.abs(v) === 1)) return;
  if (!det(a)) return;
  const invA = inverse(a),
    A = fmt(a),
    k = signed(r, 3);
  const why = `The determinant is ${minor(a)}, so the inverse exists. It is ${fmt(invA)}.`;
  if ([2, 5, 8, 9].includes(j)) {
    const y = [[x[0][0]], [x[1][0]]],
      b = mul(a, y);
    const line = (i: number) => `${imp(a[i][0])}x ${a[i][1] < 0 ? "−" : "+"} ${imp(Math.abs(a[i][1]))}y = ${imp(b[i][0])}`;
    const q =
      j === 2
        ? `${A}⟦x; y⟧ = ${fmt(b)}.`
        : j === 5
          ? `Solve ${line(0)} and ${line(1)}.`
          : j === 8
            ? `Solve ${line(0)} and ${imp(a[1][1])}y = ${imp(b[1][0])} − (${imp(a[1][0])})x.`
            : `Two signed scores x and y satisfy these conditions. ${imp(a[0][0])} times the first plus ${imp(a[0][1])} times the second gives ${imp(b[0][0])}. ${imp(a[1][1])} times the second plus ${imp(a[1][0])} times the first gives ${imp(b[1][0])}.`;
    return matrix(
      q + " Use an inverse to find (x, y).",
      trans(y),
      `In x, y order the coefficient matrix is ${A}. ${why} Multiply it by ${fmt(b)}. ${dot(invA, b)} ${dot(invA, b, 1)}`,
      [
        [trans(b), "That reports the constants."],
        [trans(mul(a, b)), "That multiplies by the original coefficients."],
      ],
      (m) => pair(m[0][0], m[0][1]),
    );
  }
  const left = [0, 3, 6].includes(j),
    v = left ? mul(a, x) : mul(x, a),
    f = j >= 6 ? k : 1;
  const b = scale(v, f),
    s = (f === 1 ? "" : imp(f)) + (left ? "AX" : "XA");
  return matrix(
    `A = ${A}. Solve ${s} = ${fmt(b)} using an inverse.`,
    x,
    why +
      ` Divide the right side by ${imp(f)} and multiply by the inverse on the ${left ? "left" : "right"}. ${left ? dot(invA, v) : dot(v, invA)}`,
    [
      [left ? mul(v, invA) : mul(invA, v), "That applies the inverse on the wrong side."],
      [v, "That omits the inverse."],
      [scale(x, f), "That leaves the scalar in place."],
    ],
  );
};
export const last = {
  "10.4.1": determinant,
  "10.4.2": invertible,
  "10.4.3": inv(false),
  "10.4.4": inv(true),
  "10.5.1": equations,
  "10.5.2": systems,
};
