import type { Checks } from "../g5/kit";
import { checkT11 } from "./check11";

const ids = ["11.1", "11.2.1", "11.2.2", "11.3.1", "11.3.2", "11.4.1", "11.4.2", "11.4.3", "11.4.4", "11.5", "11.6.1"];
export const X: Checks = Object.fromEntries(ids.map((id) => [id, (q) => checkT11(q, id)]));
