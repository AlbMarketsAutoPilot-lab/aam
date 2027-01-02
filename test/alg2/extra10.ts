// The three dedicated third questions and the challenge use the same independent readers.
import type { Checks } from "../g5/kit";
import { checkT10 } from "./check10";

export const X: Checks = Object.fromEntries(
  [3, 4, 8, 4, 2].flatMap((count, i) =>
    Array.from({ length: count }, (_, j) => {
      const id = `10.${i + 1}.${j + 1}`;
      return [id, (q) => checkT10(q, id)];
    }),
  ),
);
