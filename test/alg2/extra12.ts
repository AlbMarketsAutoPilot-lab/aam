import type { Checks } from "../g5/kit";
import { checkT12 } from "./check12";

const ids = [
  "12.1.1",
  "12.1.2",
  "12.1.3",
  "12.2.1",
  "12.2.2",
  "12.2.3",
  "12.3.1",
  "12.3.2",
  "12.3.3",
  "12.4.1",
  "12.4.2",
  "12.4.3",
  "12.4.4",
  "12.5.1",
  "12.5.2",
  "12.5.3",
  "12.6",
];
export const X: Checks = Object.fromEntries(ids.map((id) => [id, (q) => checkT12(q, id)]));
