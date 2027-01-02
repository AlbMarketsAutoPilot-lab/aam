// Lesson 8.3. Signed legs keep every identity exact, including sums across quadrants.
import { pick, type Rnd } from "../gk";
import { P } from "./quad02";
import { abs, gcd, half, imp, nb, sZ, type TC } from "./shared";
import { type Fn, rat, REC, T3 } from "./trig07";
import type { Skill } from "./trig08";

// The guides work through the 3-4-5, 5-12-13 and 8-15-17 triangles.
const triples = [...T3.filter(([, ,h]) => h > 17), [9,40,41], [12,35,37], [11,60,61], [16,63,65], [28,45,53]];
const quad = ["I","II","III","IV"];
const ratios: Fn[] = ["sin","cos","tan","csc","sec","cot"];
function point(r: Rnd, acute = false) {
  const [a,b,h] = pick(r,triples), q = acute ? 0 : Math.floor(r()*4), flip = half(r);
  const x = (flip ? a : b) * (q === 1 || q === 2 ? -1 : 1), y = (flip ? b : a) * (q >= 2 ? -1 : 1);
  return { x,y,h, quadrant: quad[q], value: (f: Fn) => rat(f,y,x,h) };
}
function fraction(a: number, b: number) {
  const g = gcd(abs(a),abs(b));
  return sZ(a*Math.sign(b)/g) + (abs(b) === g ? "" : "/" + sZ(abs(b)/g));
}

export const identity = (multi: boolean): Skill => (r,l,j) => {
  const p = point(r), {x,y,h,value} = p;
  const groups: Fn[][] = [["sin","cos"],["tan","sec"],["cot","csc"]];
  const first = j === 0 ? "sin" : j === 1 ? "cos" : j === 2 ? pick(r,["tan","cot"] as const) :
    j < 9 ? pick(r,groups[j % 3]) : pick(r,ratios);
  const reciprocal = !multi && j <= 2;
  const pairs: Record<Fn,Fn> = {sin:"cos",cos:"sin",tan:"sec",sec:"tan",cot:"csc",csc:"cot"};
  const second = reciprocal ? REC[first] : multi ?
    pick(r, ratios.filter(t => t !== first && t !== REC[first] && t !== pairs[first] &&
      (j < 3 ? ["sin","cos","tan"] : ["sec","cot","csc"]).includes(t))) :
    pairs[first];
  const v = value(second), given = imp(value(first));
  const extra = j === 9, op = half(r) ? 1 : -1;
  const target = extra ? `${second} θ ${op === 1 ? "+" : "−"} ${first} θ` : `${second} θ`;
  const answer = (f: Fn, sign: number) => {
    const nums = {sin:y,cos:x,tan:y,csc:h,sec:h,cot:x};
    const a = nums[f], b = nums[REC[f]], c = nums[first], d = nums[REC[first]];
    return extra ? fraction(a*d + sign*c*b,b*d) : fraction(a,b);
  };
  if (reciprocal) {
    return P(r,l,`Given ${nb(first+" θ = "+given)}, find ${nb(target)}.`,answer(second,op),[
      [given,"That repeats the given ratio. Exchange its numerator and denominator."],
      [imp(-value(first)),"Changing only the sign gives the additive inverse."],
      [imp(-v),"The reciprocal has the same sign as the original ratio."],
    ],`${second} and ${first} are reciprocals. Turn ${given} upside down and keep its sign. Their product must be 1.`);
  }
  const q = j >= 6 ? pick(r, (["cos","sin"] as const).filter(f => f !== first && f !== REC[first])) : "";
  const clue = q ? `${q} θ is ${value(q) > 0 ? "positive" : "negative"}` : `θ ends in Quadrant ${p.quadrant}`;
  const why =
    `${multi ? "Recover the other coordinate with the Pythagorean identity." : first === "sin" || first === "cos" ? "Use sin² θ + cos² θ = 1." : first === "tan" || first === "sec" ? "Use 1 + tan² θ = sec² θ." : "Use 1 + cot² θ = csc² θ."} The signs place θ in Quadrant ${p.quadrant}. A point on its ray is (${sZ(x)}, ${sZ(y)}) with radius ${h}. So ${second} θ = ${imp(v)}.${extra ? " Combine the fractions over a common denominator." : ""}`;
  const errors: TC = ratios.filter(f => f !== second && (!extra || f !== first)).map(f => [answer(f,op),`That uses ${f} θ in place of ${second} θ.`]);
  if (extra) errors.push([answer(second,-op),"Check the operation between the two ratios."],[imp(v),"That stops after the first term."]);
  else errors.push([imp(-v),`Check the sign of ${second} in Quadrant ${p.quadrant}.`]);
  return P(r,l,`Given ${nb(first+" θ = "+given)} and ${clue}, find ${nb(target)}.`,answer(second,op),errors,why);
};

export const combine: Skill = (r,l,j) => {
  const a = point(r,j < 6), b = point(r,j < 4);
  const f = j === 0 ? "sin" : j === 1 ? "cos" : j === 9 ? "tan" : pick(r,["sin","cos"]);
  const sign = j < 2 || j === 4 || j === 6 ? 1 : j === 2 || j === 3 || j === 5 || j === 7 ? -1 : half(r) ? 1 : -1;
  const op = sign === 1 ? "+" : "−", g = j < 3 ? "sin" : pick(r,["sin","cos"] as const);
  const info = (p: ReturnType<typeof point>, name: string) => {
    const ratio = j >= 8 && name === "B" ? (g === "sin" ? "cos" : "sin") : g;
    return `${name} ends in Quadrant ${p.quadrant} and ${ratio} ${name} = ${imp(p.value(ratio))}`;
  };
  const sine = a.y*b.x + sign*a.x*b.y, cosine = a.x*b.x - sign*a.y*b.y, den = a.h*b.h;
  if (!sine || !cosine || abs(sine) === abs(cosine)) return;
  const show = (s: number, c: number) => f === "tan" ? fraction(s,c) : fraction(f === "sin" ? s : c,den);
  const value = show(sine,cosine);
  const why = `The cosine and sine pairs are (${imp(a.x/a.h)}, ${imp(a.y/a.h)}) and (${imp(b.x/b.h)}, ${imp(b.y/b.h)}). ${f !== "cos" ? `The cross products give sin(A ${op} B) = ${fraction(sine,den)}. ` : ""}${f !== "sin" ? `The like products use the opposite sign and give cos(A ${op} B) = ${fraction(cosine,den)}. ` : ""}${f === "tan" ? "Divide sine by cosine." : ""}`;
  return P(r,l,`${info(a,"A")}. ${info(b,"B")}. Find ${f}(A ${op} B).`,value,[
    [show(a.y*b.x-sign*a.x*b.y,a.x*b.x+sign*a.y*b.y),"That uses the identity for the other sign."],
    [show(cosine,sine),"The sine formula pairs unlike functions. The cosine formula pairs like functions."],
    [value.startsWith("−") ? value.slice(1) : "−"+value,"Check the quadrant signs before multiplying."],
    [fraction(f === "cos" ? a.x*b.x : a.y*b.x,den),"The first product alone is incomplete."],
    [fraction(f === "cos" ? a.y*b.y : a.x*b.y,den),"The second product alone is incomplete."],
  ],why.trim());
};
