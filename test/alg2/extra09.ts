// The three dedicated third questions and the challenge use the same independent readers.
import type { Checks } from "../g5/kit";
import { checkT9 } from "./check09";

export const X: Checks = Object.fromEntries([7,5,6,8].flatMap((count,i) =>
  Array.from({length:count},(_,j) => {
    const id = `9.${i+1}.${j+1}`;
    return [id, q => checkT9(q,id)];
  })
));
