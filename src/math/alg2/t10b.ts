import { G, P, imp, type XY as V, type TC } from "./shared";
import { sys } from "../g5/build";
import { ask, pair, random, signed, type Skill } from "./matrix10";
import { last } from "./t10c";
import type { VectorPic } from "../../render/art-vector";

const vec = ([x, y]: V) => `⟨${imp(x)}, ${imp(y)}⟩`;
const sum = (a: V, b: V, k = 1): V => [a[0] + k * b[0], a[1] + k * b[1]];
const times = ([x, y]: V, k: number): V => [k * x, k * y];
const zero: V = [0, 0];
function root(n: number) {
  for (let d = Math.floor(Math.sqrt(n)); d >= 2; d--)
    if (n % (d * d) === 0) return imp(d) + (d * d === n ? "" : "√" + imp(n / d / d));
  return n < 2 ? imp(n) : "√" + imp(n);
}
const arrows =
  (kind: number): Skill =>
  (r, l, j) => {
    const n = j < 3 ? 3 : j < 6 ? 5 : 8;
    const draw = (size = n): V => [signed(r, size), signed(r, size)];
    const a = draw(),
      b = draw(),
      c = draw(),
      s = sum(a, b),
      d = sum(a, b, -1);
    const k = [2, -2, random(r, 4) + 1, -3, 1 / 2, -1 / 2, 2, -4, -random(r, 4) / 2, -random(r, 4) - 1][j];
    const pic = (start: V, end: V, sides?: [V, V]): VectorPic => ({
      kind: "vector",
      start,
      end,
      ...(sides ? { sides } : {}),
    });
    const { scalar } = ask(r, l);
    function answer(q: string, v: V, why: string, picture?: VectorPic, point = false) {
      const [x, y] = v,
        show = point ? (p: V) => pair(...p) : vec;
      const errors: [V, string][] = [
        [[y, x], "That exchanges horizontal and vertical changes."],
        [[-x, y], "That reverses the horizontal sign."],
        [[x, -y], "That reverses the vertical sign."],
        [[-x, -y], "That reverses both directions."],
        [[x + 1, y], "That adds one extra horizontal step."],
        [[x, y - 1], "That goes one step too far down."],
      ];
      if (!x && !y) return;
      return P(
        r,
        l,
        q,
        show(v),
        errors.map(([p, t]) => [show(p), t]),
        why,
        picture ? { pic: picture } : {},
      );
    }
    function graph(q: string, start: V, end: V, why: string, sides?: [V, V]) {
      const option = (p: V, t: V) => ({ t: `${pair(...p)} to ${pair(...t)}`, pic: pic(p, t, sides) });
      const v = sum(end, start, -1);
      if (!v[0] || !v[1] || Math.max(...start.map(Math.abs), ...end.map(Math.abs)) > 16) return;
      const wrong: [ReturnType<typeof option>, string][] = [
        [option(end, start), "That arrow runs backward."],
        [option(start, sum(start, [-v[0], v[1]])), "That reverses the horizontal change."],
        [option(start, sum(start, [v[0], -v[1]])), "That reverses the vertical change."],
      ];
      if (sides && j >= 3) {
        const [u, w] = sides;
        const changed = (h: V, t: V) => ({ t: `${pair(0, 0)} to ${pair(...sum(h, t))}`, pic: pic(zero, sum(h, t), [h, t]) });
        wrong.splice(
          0,
          3,
          [changed(u, times(w, -1)), `That reverses the side ending at ${pair(...w)}.`],
          [changed(times(u, -1), w), `That reverses the side ending at ${pair(...u)}.`],
          [changed(times(u, -1), times(w, -1)), "That reverses both sides."],
        );
      } else if (sides)
        wrong.splice(
          1,
          2,
          [option(sides[0], sides[1]), "That connects the two heads and shows a difference."],
          [option(sides[1], sides[0]), "That subtracts the second side from the first."],
        );
      return G(r, l, q, option(start, end), wrong, why);
    }
    const ab = `u = ${vec(a)} and v = ${vec(b)}. `;
    if (kind === 1) {
      if (a[0] === b[0] && a[1] === b[1]) return;
      const why = `Subtract the tail ${pair(...a)} from the head ${pair(...b)}. The horizontal change is ${imp(d[0] * -1)} and the vertical change is ${imp(-d[1])}.`;
      if (j === 1 || j === 6)
        return answer(
          "What is the component form of the red arrow? Each square counts as one.",
          times(d, -1),
          why,
          pic(a, b),
        );
      if (j === 2 || j === 5)
        return scalar(
          `From ${pair(...a)} to ${pair(...b)}, what is the ${j === 2 ? "horizontal" : "vertical"} component?`,
          -d[j === 2 ? 0 : 1],
          why,
        );
      if (j === 4 || j === 7)
        return answer(
          `An arrow has components ${vec(a)} and ${j === 4 ? "starts" : "ends"} at ${pair(...b)}. Find its ${j === 4 ? "head" : "tail"}.`,
          j === 4 ? s : times(d, -1),
          `${j === 4 ? "Add" : "Subtract"} the components ${vec(a)} ${j === 4 ? "to" : "from"} the known point ${pair(...b)}.`,
          undefined,
          true,
        );
      if (j >= 8)
        return answer(
          `The arrow from ${pair(...a)} to ${pair(...b)} is translated so its ${j === 8 ? "tail" : "head"} is ${pair(...c)}. Find its new ${j === 8 ? "head" : "tail"}.`,
          sum(c, d, j === 8 ? -1 : 1),
          why + ` ${j === 8 ? "Add" : "Subtract"} that displacement at ${pair(...c)}.`,
          undefined,
          true,
        );
      return answer(`Find the components from ${pair(...a)} to ${pair(...b)}.`, times(d, -1), why);
    }
    if (kind === 2 || kind === 8) {
      const minus = kind === 8,
        f = minus ? "u − v" : "u + v",
        v = minus ? d : s;
      const why = `${minus ? "Subtract" : "Add"} matching components of ${vec(a)} and ${vec(b)} to get ${vec(v)}.`;
      if (j === 1 || j === 6)
        return graph(
          ab + `Which red arrow represents ${f} starting at ${pair(...(j === 1 ? zero : c))}?`,
          j === 1 ? zero : c,
          j === 1 ? v : sum(c, v),
          why + " Move from the specified tail.",
        );
      if (j === 5)
        return scalar(
          ab + `From ${pair(...c)}, follow ${f}. What is the final vertical coordinate?`,
          c[1] + v[1],
          why + ` Add the vertical change to ${imp(c[1])}.`,
          [[v[1], "That gives the change alone."]],
        );
      if (j === 2) return scalar(ab + `Find the horizontal component of ${f}.`, v[0], why);
      if (j === 3 || j === 7)
        return answer(
          ab + `Starting at ${pair(...c)}, follow ${j === 3 ? f : minus ? "v − u" : "u + v + u"}. Where do you finish?`,
          sum(c, j === 3 ? v : minus ? times(v, -1) : sum(v, a)),
          why +
            (j === 3 ? "" : minus ? " Reverse that difference." : ` Add ${vec(a)} once more.`) +
            ` Add the resulting change to ${pair(...c)}.`,
          undefined,
          true,
        );
      if (j === 4 || j === 8)
        return answer(
          `u = ${vec(a)} and ${j === 4 ? f : minus ? "v − u" : "v + u"} = ${vec(j === 4 ? v : minus ? times(v, -1) : v)}. Find v.`,
          b,
          `Isolate the missing components. Check by substitution. ${why}`,
        );
      if (j === 9)
        return minus
          ? answer(
              `u = ${vec(a)} and 3(v − u) + u = ${vec(sum(a, d, -3))}. Find v.`,
              b,
              `Remove ${vec(a)} and divide by three. This gives v − u = ${vec(times(d, -1))}. Add u back.`,
            )
          : answer(
              `A path starts at ${pair(...c)}, follows ${vec(a)}, then v, then ${vec(c)}, and ends at ${pair(...sum(s, c, 2))}. Find v.`,
              b,
              `The total change is ${vec(sum(s, c))}. The known moves contribute ${vec(sum(a, c))}. Fill the gap in each component.`,
            );
      return answer(ab + "Find " + f + ".", v, why);
    }
    if (kind === 3) {
      const v = times(a, k),
        why = `Multiply both entries of ${vec(a)} by ${imp(k)}. The result is ${vec(v)}.`;
      if (j === 1 || j === 6) return graph(`u = ${vec(a)}. Which arrow shows ${imp(k)}u from the origin?`, zero, v, why);
      if (j === 8)
        return scalar(
          `Scaling the arrow from ${pair(...b)} to ${pair(...s)} by k gives ${vec(v)}. Find k.`,
          k,
          `Subtract the starting coordinates to recover ${vec(a)}. Divide ${imp(v[0])} by ${imp(a[0])}. Check with the other component. ` +
            why,
          [[1 / k, "That reverses the ratio."]],
        );
      if (j === 2)
        return scalar(
          `Find k if k${vec(a)} = ${vec(v)}.`,
          k,
          `Divide ${imp(v[0])} by ${imp(a[0])}, then check the vertical component. ` + why,
        );
      if (j === 5) return answer(`${imp(k)}u = ${vec(v)}. Find u.`, a, `Divide both components by ${imp(k)}. ` + why);
      if (j === 7 || j === 9)
        return answer(
          `u = ${vec(a)}. ${j === 9 ? `ku has horizontal component ${imp(v[0])}.` : `k = ${imp(k)}.`} Find the endpoint of ku from ${pair(...b)}.`,
          sum(b, v),
          `The factor is ${imp(v[0])} ÷ (${imp(a[0])}) = ${imp(k)}. ` + why + ` Add this to ${pair(...b)}.`,
          undefined,
          true,
        );
      return answer(`Find ${imp(k)} times ${vec(a)}.`, v, why);
    }
    if (kind === 4) {
      const v = j === 3 || j === 7 ? d : j === 4 ? times(a, 2) : j === 6 ? s : a;
      const [x, y] = v,
        t = x * x + y * y;
      if (!t || Math.max(Math.abs(x), Math.abs(y)) > 16) return;
      const why = `For ${vec(v)}, the squares are ${x * x} and ${y * y}. Their sum is ${t}, so the magnitude is ${root(t)}.`;
      if (j === 8) {
        const total = sum(a, b);
        if (!total[0]) return;
        const squared = total[0] ** 2 + total[1] ** 2;
        return scalar(
          `The sum of ⟨x, ${imp(a[1])}⟩ and ${vec(b)} has magnitude ${root(squared)} and points ${total[0] > 0 ? "right" : "left"}. Find x.`,
          a[0],
          `The vertical total is ${imp(total[1])}. Subtract its square from ${imp(squared)} to leave ${imp(total[0] ** 2)}. The direction selects ${imp(total[0])}. Remove ${imp(b[0])} to recover x.`,
          [
            [total[0], "That gives the total horizontal change."],
            [-total[0] - b[0], "That takes the other square root."],
          ],
        );
      }
      if ([2, 5, 9].includes(j)) {
        const i = j === 5 || j === 9 ? 1 : 0,
          z = a[i],
          u = j === 9 ? times(a, 3) : a;
        const total = u[0] ** 2 + u[1] ** 2;
        return scalar(
          `v = ⟨${i ? imp(a[0]) : "x"}, ${i ? "y" : imp(a[1])}⟩. The magnitude of ${j === 9 ? "3" : ""}v is ${root(total)}. The arrow points ${i ? (z > 0 ? "up" : "down") : z > 0 ? "right" : "left"}. Find ${i ? "y" : "x"}.`,
          z,
          `${j === 9 ? "Divide the magnitude by three first. " : ""}The squared length is ${t}. Remove ${a[1 - i] ** 2} to leave ${z * z}. Choose the ${z > 0 ? "positive" : "negative"} root.`,
          [[z * z, "That stops before taking the square root."]],
        );
      }
      const q =
        j === 3 || j === 7
          ? `Find the magnitude of the arrow from ${pair(...b)} to ${pair(...a)}.`
          : j === 6
            ? ab + "Find the magnitude of u + v."
            : j === 4
              ? `Find the magnitude of twice ${vec(a)}.`
              : j === 1
                ? "Find the magnitude of the red arrow. Each square counts as one."
                : `Find the magnitude of ${vec(a)}.`;
      return P(
        r,
        l,
        q,
        root(t),
        [
          [imp(t), "That leaves the length squared."],
          [imp(Math.abs(x) + Math.abs(y)), "That follows the two legs."],
          [root(Math.abs(x * x - y * y)), "That subtracts squares."],
          [root(2 * t), "That counts both squares twice."],
          [imp(Math.abs(x)), "That uses only the horizontal component."],
        ],
        why,
        j === 1 ? { pic: pic(zero, a) } : {},
      );
    }
    if (kind === 7) {
      const u: V = [random(r, 4) + 1, j < 3 ? 0 : 1],
        v: V = [j < 3 ? 0 : -random(r, 3), signed(r, 4)];
      if (j >= 6) u[0] *= -1;
      const t = sum(u, v);
      if (!t[1] || !t[0] || Math.abs(u[0] * v[1] - u[1] * v[0]) < 3) return;
      const prompt = [
        `Use adjacent sides ${vec(u)} and ${vec(v)}.`,
        `Complete the rectangle on ${vec(v)} and ${vec(u)}.`,
        `The side endpoints are ${pair(...u)} and ${pair(...v)}.`,
        `Combine ${vec(u)} with ${vec(v)}.`,
        `Use sides ${vec(v)} and ${vec(u)} from the origin.`,
        `One side is ${vec(u)}. The opposite side runs from ${pair(...v)} to ${pair(...t)}.`,
        `Use ${vec(u)} and the opposite of ${vec(times(v, -1))}.`,
        `Use ${vec(v)} and half of ${vec(times(u, 2))}.`,
        `The diagonal ends at ${pair(...t)} and one side is ${vec(v)}.`,
        `One side is ${vec(u)}. A parallel copy of the other runs from ${pair(...a)} to ${pair(...sum(a, v))}.`,
      ][j];
      return graph(
        prompt + " Which red arrow is the resultant from the origin by the parallelogram method?",
        zero,
        t,
        (j === 9 ? `Subtract ${pair(...a)} from ${pair(...sum(a, v))} to get ${vec(v)}. ` : "") +
          `The two sides ${vec(u)} and ${vec(v)} meet at the origin. Add components to reach ${pair(...t)}. Follow the diagonal from the shared tail.`,
        [u, v],
      );
    }
    return bearing(kind === 6, r, l, j);
  };

const bearing = (combined: boolean, ...[r, l, j]: Parameters<Skill>) => {
  const us = sys.us,
    unit = us ? "ft" : "m",
    n = (us ? 9 : 1) + (j < 3 ? 2 : j < 6 ? 5 : 8);
  const draw = (): V => [0, 1].map(() => (r() < 0.5 ? -1 : 1) * (random(r, n) + (us ? 10 : 0))) as V;
  const a = draw(),
    b = draw(),
    c = draw();
  if (!combined && (5 * Math.abs(a[0]) === 12 * Math.abs(a[1]) || 12 * Math.abs(a[0]) === 5 * Math.abs(a[1]))) return;
  if (j === 0) {
    a[0] = Math.abs(a[0]);
    a[1] = Math.abs(a[1]);
  }
  const factor = [1, 1, 1, 1, 2, 3, -1, 4, -2, -3][j];
  const v = combined ? sum(times(a, factor), b) : times(a, factor);
  const [x, y] = v;
  if (!x || !y || Math.abs(x) === Math.abs(y) || Math.max(Math.abs(x), Math.abs(y)) > 95) return;
  const ref = (Math.atan2(Math.abs(y), Math.abs(x)) * 180) / Math.PI;
  const angle = Math.round(((Math.atan2(y, x) * 180) / Math.PI + 360) % 360) % 360;
  const mag = x * x + y * y;
  const disp = (p: V) => vec(p) + " " + unit;
  const prompt =
    j === 9 && !combined
      ? `An arrow from ${pair(...c)} to ${pair(...sum(c, a))} is scaled by ${imp(factor)} and translated. Coordinates are in ${unit}.`
      : [2, 5, 8].includes(j)
        ? `u runs from ${pair(...c)} to ${pair(...sum(c, a))} on a grid in ${unit}.`
        : `u = ${disp(a)}.`;
  const f = (factor === 1 ? "" : factor === -1 ? "−" : imp(factor)) + "u" + (combined ? " + v" : "");
  const q =
    prompt +
    (combined ? ` v = ${disp(b)}.` : "") +
    ` Find the ${combined ? "magnitude and " : ""}direction angle of ${j === 9 && !combined ? "the final arrow" : f}. Measure counterclockwise from positive x, from 0° up to but excluding 360°. Round the angle to the nearest degree.`;
  const show = (t: number, m = mag) => (combined ? root(m) + " " + unit + ", " : "") + ((t + 360) % 360) + "°";
  const choices: TC = [
    [show(angle + 180), "That points in the opposite direction."],
    [show(-angle), "That measures clockwise."],
    [show(180 - angle), "That reverses the horizontal component."],
    [show(90 - angle), "That exchanges the components."],
  ];
  if (combined)
    choices.push(
      [show(angle, Math.abs(x * x - y * y)), "That subtracts the component squares."],
      [show(angle, (Math.abs(x) + Math.abs(y)) ** 2), "That adds the two leg lengths."],
    );
  return P(
    r,
    l,
    q,
    show(angle),
    choices,
    `The original change is ${disp(a)}. After scaling${combined ? " and adding the second vector" : ""}, use ${disp(v)}. ${combined ? `The square root of the sum of component squares gives ${root(mag)} ${unit}. ` : ""}Use inverse tangent of ${Math.abs(y)}/${Math.abs(x)}. The reference angle is about ${ref.toFixed(2)}°. The signs place the arrow in quadrant ${x > 0 ? (y > 0 ? "I" : "IV") : y > 0 ? "II" : "III"}, giving ${angle}° after rounding.`,
  );
};
export const second = {
  "10.3.1": arrows(1),
  "10.3.2": arrows(2),
  "10.3.3": arrows(3),
  "10.3.4": arrows(4),
  "10.3.5": arrows(5),
  "10.3.6": arrows(6),
  "10.3.7": arrows(7),
  "10.3.8": arrows(8),
  ...last,
};
