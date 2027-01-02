// The three dedicated third questions and the challenge use the same independent readers.
import type { Checks } from "../g5/kit";
import { checkT8 } from "./check08";

export const X: Checks = Object.fromEntries([6,3,4,5,4].flatMap((count,i) =>
  Array.from({length:count},(_,j) => {
    const id = `8.${i+1}.${j+1}`;
    return [id, q => checkT8(q,id)];
  })
));
