// Lessons 8.4 and 8.5. The same two coordinates drive the graph, the algebra and the feedback.
import { int, pick, type Rnd } from "../gk";
import { bq } from "../g5/build";
import { cx, P } from "./quad02";
import { abs, G, half, nb, pt, sZ, type TC, type XY } from "./shared";
import { dT, ex, fv, rT, su } from "./trig07";
import { plane, type Skill, turn } from "./trig08";

const coord = (r: Rnd, n = 5) => int(r,1,n)*(half(r) ? -1 : 1);
const z = (v: XY) => cx(...v);
const scale = ([x,y]: XY, k: number): XY => [k*x,k*y];
const add = ([x,y]: XY,[a,b]: XY, k = 1): XY => [x+k*a,y+k*b];
type Mistake = [XY,string];
const signs = ([x,y]: XY): Mistake[] => [
  [[y,x],"The real part comes first, along the horizontal axis."],
  [[-x,y],"That reverses the horizontal direction."],
  [[x,-y],"That reverses the vertical direction."],
  [[-x,-y],"That reflects the point through the origin."],
  [[-y,x],"A quarter turn moves the point to a different ray."],
];
const errors = (v: XY, more: Mistake[] = []): TC => [...more,...signs(v)].map(([p,t]) => [z(p),t]);

export const plot: Skill = (r,l,j) => {
  const step = j < 3 ? 1 : j < 6 ? 2 : pick(r,[3,4,5]);
  const p = scale([coord(r),coord(r)],step), [x,y] = p;
  const reflect = j === 6 || j === 8, negate = j === 7;
  const a: XY = reflect ? [x,-y] : negate ? [-x,-y] : p;
  let why = `Each square represents ${step}. Read the horizontal coordinate first and the vertical coordinate second. The point is ${pt(p)}.`;
  if (reflect) why += " Reflection across the real axis reverses the imaginary part.";
  if (negate) why += " The negative lies across the origin, so reverse both signs.";
  if (j === 9) {
    const b: XY = [coord(r),coord(r)], v = add(p,b);
    return P(r,l,`Starting at the plotted point, move ${abs(b[0])} units ${b[0]>0?"right":"left"} and ${abs(b[1])} units ${b[1]>0?"up":"down"}. Which complex number is the endpoint?`,z(v),
      errors(v,[[p,"That is the starting point."],[add(p,b,-1),"That undoes the movement."],[add(p,scale(b,step)),"Count coordinate units, not grid squares."]]),
      why + ` Change the real part by ${b[0]} and the imaginary part by ${b[1]}.`.replace(/-/g,"−"), {pic:plane([p],undefined,step)});
  }
  if ([0,3,5,6].includes(j)) {
    const graph = (v: XY) => ({t:pt(v),pic:plane([v],undefined,step)});
    return G(r,l, `Which graph shows ${reflect ? "the reflection across the real axis of " : ""}${z(p)}?`,graph(a),
      signs(a).map(([v,t]) => [graph(v),t]),why);
  }
  const name = j === 2 || j === 4 ? "ordered pair" : "complex number";
  const show = name === "ordered pair" ? pt : z;
  return P(r,l, `Which ${name} represents ${reflect ? "the reflection of the point across the real axis" : negate ? "the negative of the plotted number" : "the plotted point"}?`,show(a),
    signs(a).map(([v,t]) => [show(v),t]),why,{pic:plane([p],undefined,step)});
};

export const middle: Skill = (r,l,j) => {
  const offset = j === 4 || j === 5 ? 0.5 : 0;
  const m: XY = [coord(r, j < 3 ? 2 : 9)+offset,coord(r, j < 3 ? 2 : 9)+offset];
  const d: XY = [coord(r,3)+offset,coord(r,3)+offset];
  const a = add(m,d), b = add(m,d,-1);
  if (j === 9) {
    const c: XY = [coord(r,8),coord(r,8)], n = add(m,c), v = add(b,scale(c,2));
    return P(r,l,`One segment has endpoints ${z(a)} and ${z(b)}. A second segment shares the endpoint ${z(a)} and has midpoint ${z(n)}. Find the change from ${z(b)} to the new endpoint.`,z(scale(c,2)),
      errors(scale(c,2),[[c,"That is only the change in midpoint."],[v,"That is the new endpoint. Find the change from the old one."]]),
      `The original midpoint is ${z(m)}. With one endpoint fixed, the other moves twice as far as the midpoint. Double the change ${z(c)}.`);
  }
  const missing = j >= 6, graph = j < 3 && j !== 1, pair = j === 2 || j === 4 || j === 8;
  const v = missing ? b : m, show = pair ? pt : z;
  const q = missing ? `One endpoint is ${z(a)} and the midpoint is ${z(m)}. Find the other endpoint` :
    `Find the midpoint of ${graph ? "the plotted points" : z(a)+" and "+z(b)}`;
  const why = missing ? `Double the midpoint to recover the sum ${z(scale(m,2))}. Subtract ${z(a)} from that sum.` :
    `The coordinates are ${pt(a)} and ${pt(b)}. Average the two horizontal coordinates and the two vertical coordinates separately to get ${pt(m)}.`;
  const slips: Mistake[] = missing ? [[add(m,a,-1),"Double the midpoint before subtracting."],[scale(m,2),"This is the sum of the endpoints."],[add(m,a),"Use twice the midpoint minus the known endpoint."]] :
    [[scale(m,2),"Divide the sum by two."],[d,"Half the difference gives a displacement."],[[m[0]*2,m[1]],"Average both coordinates."]];
  return P(r,l,q + (pair ? " as an ordered pair." : " as a complex number."),show(v),
    [...slips,...signs(v)].map(([p,t])=>[show(p),t]),why,graph ? {pic:plane([a,b],[a,b])} : {});
};

export const distance: Skill = (r,l,j) => {
  const step = j === 2 ? 2 : 1;
  const point = (): XY => scale([coord(r,j < 3 ? 5 : 12),coord(r,j < 3 ? 5 : 12)],step);
  const a = point(), b: XY = j === 0 ? [0,0] : point(), [x,y] = add(a,b,-1);
  if (!x || !y) return;
  const graph = j === 1 || j === 2, k = j === 9 ? 2 : j === 8 ? 0.5 : 1;
  const q = j === 9 ? `A segment has endpoint ${z(a)} and midpoint ${z(b)}. Find its full length.` :
    j === 8 ? `Find the distance from ${z(a)} to the midpoint of ${z(a)} and ${z(b)}.` :
    `Find the exact distance between ${graph ? "the plotted points" : z(a)+" and "+z(b)}.${j >= 6 ? " Give the result in simplest radical form if needed." : ""}`;
  const n = x*x + y*y;
  // At the hard level, ensure that a perfect square can be factored out of the radical.
  if (j === 6 && (x % 2 || y % 2 || Number.isInteger(Math.sqrt(n)))) return;
  if (j === 7 && (x % 3 || y % 3 || Number.isInteger(Math.sqrt(n)))) return;
  const show = (s: number) => su(k === 2 ? 2 : 1,s,k === 0.5 ? 2 : 1);
  const why = `The horizontal and vertical gaps are ${abs(x)} and ${abs(y)}. Their squares add to ${n}. Take the square root${k === 1 ? "." : k === 2 ? ", then double it because the midpoint is halfway." : ", then halve it for the distance to the midpoint."}`;
  return bq(r,l,q,n,show,[[x*x,"That counts only the horizontal gap."],[y*y,"That counts only the vertical gap."],
    [(abs(x)+abs(y))**2,"That follows the grid instead of the straight segment."],[abs(x*x-y*y),"Add the squares of the gaps."],
    [(a[0]+b[0])**2+(a[1]+b[1])**2,"Take differences before squaring."]],why,
    t => n+t > 0 ? [n+t, "Check the sum of the two squared gaps before simplifying."] : undefined,
    graph ? plane([a,b],[a,b],step) : undefined);
};

export const motion = (subtract: boolean): Skill => (r,l,j) => {
  const sign = subtract ? -1 : 1, op = subtract ? "−" : "+";
  const step = j === 2 ? 2 : 1;
  const p = (): XY => scale([coord(r,j < 3 ? 5 : 12),coord(r,j < 3 ? 5 : 12)],step);
  const a = p(), b = p(), v = add(a,b,sign), c = p();
  if (a[0] === b[0] || a[1] === b[1]) return;
  const graph = j === 0 || j === 2, unknown = j >= 6 && j <= 8;
  const rule = subtract ? "Subtract both coordinates of the second point, including their signs." : "Add horizontal parts together and vertical parts together.";
  let ans = v, q = graph ? `The red point is A and the blue point is B. Find A ${op} B as a complex number.` :
    `Find (${z(a)}) ${op} (${z(b)}) in the complex plane.`;
  let why = `${rule} Start at ${pt(a)} and move by ${pt(scale(b,sign))} to ${pt(v)}.`;
  let slips: Mistake[] = [[add(a,b,-sign),"That uses the other operation."],[[v[0],a[1]-sign*b[1]],"Check the sign on the imaginary part of the second number."],[[a[0]-sign*b[0],v[1]],"Check the sign on the real part of the second number."]];
  if (j === 4 || j === 5) {
    q = subtract ? `Which displacement takes ${z(b)} to ${z(a)}?` : `Starting at ${z(a)}, move by the vector ${pt(b)}. Find the endpoint as a complex number.`;
  }
  if (unknown || j === 9) {
    const first = j === 7, rhs = j === 9 ? add(v,c) : v;
    q = `Solve for w in the complex plane.\n${first ? "w" : "("+z(a)+")"} ${op} ${first ? "("+z(b)+")" : "w"}${j === 9 ? " + ("+z(c)+")" : ""} = ${z(rhs)}`;
    ans = first ? a : b;
    const solve = first ? `${subtract ? "Add" : "Subtract"} ${z(b)}${subtract ? " to" : " from"} both sides.` :
      subtract ? `Subtract ${z(v)} from ${z(a)} to recover the number taken away.` : `Subtract ${z(a)} from ${z(v)} to recover the missing addend.`;
    why = (j === 9 ? `First remove the last addend to get ${z(v)} on the right. ` : "") + solve;
    slips = [[v,"That leaves the combined value instead of isolating w."],[add(v,first ? b : a),"Check which operation undoes the known term."],[scale(ans,-1),"That gives the negative of w."]];
  }
  return P(r,l,q,z(ans),errors(ans,slips),why,graph ? {pic:plane([a,b],undefined,step)} : {});
};

// All radii are even so the special-angle coordinates have no denominators.
export const rectangular = (m: number, d: number) => {
  const a = ex(m*fv("cos",d)), b = ex(m*fv("sin",d));
  if (b === "0") return a;
  const im = b.replace("−","").replace(/^1$/,"")+"i";
  return nb(a === "0" ? (b.startsWith("−") ? "−" : "") + im : `${a} ${b.startsWith("−") ? "−" : "+"} ${im}`);
};
const polar = (m: number, d: number, rad: boolean) => {
  const t = rad ? rT(d) : dT(d);
  return nb(`${m}(cos ${t} + i sin ${t})`);
};
export const convert = (kind: "parts" | "toPolar" | "toRect" | "mixed"): Skill => (r,l,j) => {
  const parts = kind === "parts", toRect = kind === "toRect" || (kind === "mixed" && j % 2 === 1);
  const rad = j === 4 || j === 5 || j >= 7, fmt = rad ? rT : dT;
  const a = pick(r,[30,45,60]), d = j === 0 ? pick(r,[0,90,180,270]) : j === 1 ? a : a + 90*int(r,0,3);
  const m = int(r,1,j < 3 ? 8 : 16)*2, t = j === 9 ? turn(-d) : j === 8 ? turn(d+180) : d;
  const givenAngle = toRect && j >= 6 ? d + 360*pick(r,[1,-1]) : d;
  const source = toRect ? polar(m,givenAngle,rad) : rectangular(m,d);
  const action = j === 9 ? "the reflection of z across the real axis" : j === 8 ? "−z" : "z";
  const range = `Use 0 ≤ θ < ${rad ? "2π" : "360°"}.`;
  const goal = parts ? j === 0 || j === 3 ? "the modulus" : j === 1 || j === 4 ? "the argument" : "the pair (modulus, argument)" :
    toRect ? "the rectangular form" : "the polar form";
  const show = (v: number, angle: number) => parts ? goal === "the modulus" ? sZ(v) : goal === "the argument" ? fmt(turn(angle)) : nb(`(${v}, ${fmt(turn(angle))})`) :
    toRect ? rectangular(v,turn(angle)) : polar(v,turn(angle),rad);
  const why = (j === 9 ? "Reflection negates the angle and preserves the radius. " : j === 8 ? "Negation turns the ray halfway around the circle. " : "") +
    (toRect ? `Reduce the angle to ${fmt(t)}. Multiply its cosine by ${m} for the real part and its sine by ${m} for the imaginary part.` :
    `The squared coordinates add to ${sZ(m*m)}, so the radius is ${m}. The point ${rectangular(m,t)} has cosine ${ex(fv("cos",t))} and sine ${ex(fv("sin",t))} after division by the radius. These locate the ray at ${fmt(t)}.`);
  const wrong: TC = [
    [show(m,-t),"That reverses the imaginary coordinate."],[show(m,180-t),"That reverses the real coordinate."],
    [show(m,90-t),"That interchanges sine and cosine."],[show(m,t+180),"That describes the opposite ray."],
    [show(m,t+90),"That turns the ray one quarter turn too far."],
    [show(m*2,t),"That doubles the radius."],[show(m/2,t),"That halves the radius."],
    [show(m+2,t),"Check the scale factor multiplying both coordinates."],
    [show(m*m,t),"The sum of the squares is the squared modulus."],
  ];
  if (goal === "the modulus") {
    const slips: [number,string][] = [[m/2,"That halves the radius."],[m*2,"That doubles the radius."],
      [m*m,"Take the square root of the sum of squares."]];
    return bq(r,l,`Let z = ${source}. Find the modulus of z.`,m,sZ,slips,why,
      k => m+k > 0 ? [m+k,"Check the squared distance from the origin, then take its square root."] : undefined);
  }
  return P(r,l,`Let z = ${source}. Find ${goal} of ${action}.${toRect ? "" : " "+range}`,show(m,t),wrong,why);
};
