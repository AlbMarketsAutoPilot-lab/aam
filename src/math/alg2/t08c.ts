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

// Reserve points from the corresponding worked examples, including reversed endpoint order.
const workedPoint = (p: XY, examples: XY[]) => examples.some(([x,y]) => p[0] === x && p[1] === y);
export const plot: Skill = (r,l,j) => {
  const step = j < 3 ? 1 : j < 6 ? 2 : pick(r,[3,4,5]);
  const p = scale([coord(r),coord(r)],step), [x,y] = p;
  if (workedPoint(p,[[-3,2],[4,-3],[4,6],[-6,3]])) return;
  const reflect = j === 6 || j === 8, negate = j === 7;
  const a: XY = reflect ? [x,-y] : negate ? [-x,-y] : p;
  let why = `Each square represents ${step}. Read the horizontal coordinate first and the vertical coordinate second. The point is ${pt(p)}.`;
  if (reflect) why += " Reflection across the real axis reverses the imaginary part.";
  if (negate) why += " The negative lies across the origin, so reverse both signs.";
  if (j === 9) {
    const b: XY = [coord(r),coord(r)], v = add(p,b);
    return P(r,l,`Starting at the plotted point, move ${abs(b[0])} ${abs(b[0]) === 1 ? "unit" : "units"} ${b[0]>0?"right":"left"} and ${abs(b[1])} ${abs(b[1]) === 1 ? "unit" : "units"} ${b[1]>0?"up":"down"}. Which complex number is the endpoint?`,z(v),
      errors(v,[[p,"That is the starting point."],[add(p,b,-1),"That undoes the movement."],[add(p,scale(b,step)),"Count coordinate units, not grid squares."]]),
      why + ` Change the real part by ${b[0]} and the imaginary part by ${b[1]}.`.replace(/-/g,"−"), {pic:plane([p],undefined,step)});
  }
  if ([0,3,6].includes(j)) {
    const graph = (v: XY) => ({t:pt(v),pic:plane([v],undefined,step)});
    return G(r,l, `Which graph shows ${reflect ? "the reflection across the real axis of " : ""}${z(p)}?`,graph(a),
      signs(a).map(([v,t]) => [graph(v),t]),why);
  }
  if (j === 5) {
    const u: XY = [x/step,y/step];
    return P(r,l,"Which complex number represents the plotted point?",z(p),
      errors(p,[[u,"Each square is worth two units."],[[u[0],y],"Apply the scale to the real part too."],[[x,u[1]],"Apply the scale to the imaginary part too."]]),
      why,{pic:plane([p],undefined,step)});
  }
  const name = j === 2 || j === 4 ? "ordered pair" : "complex number";
  const show = name === "ordered pair" ? pt : z;
  return P(r,l, `Which ${name} represents ${reflect ? "the reflection of the point across the real axis" : negate ? "the negative of the plotted number" : "the plotted point"}?`,show(a),
    signs(a).map(([v,t]) => [show(v),t]),why,{pic:plane([p],undefined,step)});
};

export const middle: Skill = (r,l,j) => {
  const offset = [4,5,7].includes(j) ? 0.5 : 0;
  const limit = j < 3 || j === 8 ? 2 : 9;
  const m: XY = [coord(r,limit)+offset,coord(r,limit)+offset];
  const d: XY = [coord(r,3)+offset,coord(r,3)+offset];
  const a = add(m,d), b = add(m,d,-1);
  if (workedPoint(m,[[-1,3],[4,-2],[0,0],[3.5,3.5],[3,1],[4,2]])) return;
  if (j === 5) {
    const change = scale(d,-1);
    return P(r,l,`Find the displacement from ${z(a)} to the midpoint of ${z(a)} and ${z(b)}.`,z(change),
      errors(change,[[m,"That locates the midpoint. Subtract the starting point."],
        [scale(change,2),"That covers the whole segment."],[d,"That goes back toward the starting point."]]),
      `Subtract the start from the endpoint to get ${z(scale(change,2))}. The movement to the midpoint is half that change.`);
  }
  if (j === 9) {
    const c: XY = [coord(r,8),coord(r,8)], n = add(m,c), v = add(b,scale(c,2));
    return P(r,l,`One segment has endpoints ${z(a)} and ${z(b)}. A second segment shares the endpoint ${z(a)} and has midpoint ${z(n)}. Find the change from ${z(b)} to the new endpoint.`,z(scale(c,2)),
      errors(scale(c,2),[[c,"That is only the change in midpoint."],[v,"That is the new endpoint. Find the change from the old one."]]),
      `The original midpoint is ${z(m)}. With one endpoint fixed, the other moves twice as far as the midpoint. Double the change ${z(c)}.`);
  }
  const missing = j >= 6, graph = j < 3 && j !== 1, pair = j === 2 || j === 4;
  const v = missing ? b : m, show = pair ? pt : z;
  const q = missing ? `One endpoint is ${z(a)} and the midpoint is ${z(m)}. Find the other endpoint` :
    `Find the midpoint of ${graph ? "the plotted points" : z(a)+" and "+z(b)}`;
  const why = missing ? `Double the midpoint to recover the sum ${z(scale(m,2))}. Subtract ${z(a)} from that sum.` :
    `The coordinates are ${pt(a)} and ${pt(b)}. Average the two horizontal coordinates and the two vertical coordinates separately to get ${pt(m)}.`;
  const slips: Mistake[] = missing ? [[add(m,a,-1),"Double the midpoint before subtracting."],[scale(m,2),"This is the sum of the endpoints."],[add(m,a),"Use twice the midpoint minus the known endpoint."]] :
    [[scale(m,2),"Divide the sum by two."],[d,"Half the difference gives a displacement."],[[m[0]*2,m[1]],"Average both coordinates."]];
  if (j === 8) return P(r,l,"The red point is one endpoint and the blue point is the midpoint. Find the other endpoint as an ordered pair.",
    pt(v),[...slips,...signs(v)].map(([p,t]) => [pt(p),t]),`The midpoint is ${z(m)}. ${why}`,{pic:plane([a,m])});
  return P(r,l,q + (pair ? " as an ordered pair." : " as a complex number."),show(v),
    [...slips,...signs(v)].map(([p,t])=>[show(p),t]),why,graph ? {pic:plane([a,b],[a,b])} : {});
};

export const distance: Skill = (r,l,j) => {
  const step = j === 2 ? 2 : 1;
  const point = (): XY => scale([coord(r,j < 3 ? 5 : 12),coord(r,j < 3 ? 5 : 12)],step);
  const a = point(), b: XY = j === 0 ? [0,0] : point(), [x,y] = add(a,b,-1);
  if (!x || !y || workedPoint(a,[[3,4],[-2,1],[2,-2],[6,8],[1,1],[4,4]])) return;
  if ([2,4].includes(abs(x)) && abs(x*y) === 8) return;
  const graph = j === 1 || j === 2, k = j === 9 ? 2 : j === 8 ? 0.5 : 1;
  const q = j === 5 ? `Find the squared distance between ${z(a)} and ${z(b)}.` :
    j === 9 ? `A segment has endpoint ${z(a)} and midpoint ${z(b)}. Find its full length.` :
    j === 8 ? `Find the distance from ${z(a)} to the midpoint of ${z(a)} and ${z(b)}.` :
    `Find the exact distance between ${graph ? "the plotted points" : z(a)+" and "+z(b)}.${j >= 6 ? " Give the result in simplest radical form if needed." : ""}`;
  const n = x*x + y*y;
  // At the hard level, ensure that a perfect square can be factored out of the radical.
  if (j === 6 && (x % 2 || y % 2 || Number.isInteger(Math.sqrt(n)))) return;
  if (j === 7 && (x % 3 || y % 3 || Number.isInteger(Math.sqrt(n)))) return;
  if (j === 3 && (a[0]*b[0] < 0 || a[1]*b[1] < 0)) return;
  if (j === 4 && (a[0]*b[0] > 0 || a[1]*b[1] > 0)) return;
  const show = (s: number) => j === 5 ? sZ(s) : su(k === 2 ? 2 : 1,s,k === 0.5 ? 2 : 1)
    .replace(/√(\d{4,})/, (_,n) => "√"+sZ(Number(n)));
  const why = `The horizontal and vertical gaps are ${abs(x)} and ${abs(y)}. Their squares add to ${sZ(n)}. ${j === 5 ? "Stop at the sum because the requested distance is squared." : "Take the square root" + (k === 1 ? "." : k === 2 ? ", then double it because the midpoint is halfway." : ", then halve it for the distance to the midpoint.")}`;
  return bq(r,l,q,n,show,[[x*x,"That counts only the horizontal gap."],[y*y,"That counts only the vertical gap."],
    [(abs(x)+abs(y))**2,"That follows the grid instead of the straight segment."],[abs(x*x-y*y),"Add the squares of the gaps."],
    [(a[0]+b[0])**2+(a[1]+b[1])**2,"Take differences before squaring."]],why,
    t => n+t > 0 ? [n+t, `The sum of the squared gaps is ${abs(t)} ${t > 0 ? "less" : "more"} than the value used here.`] : undefined,
    graph ? plane([a,b],[a,b],step) : undefined);
};

export const motion = (subtract: boolean): Skill => (r,l,j) => {
  const sign = subtract ? -1 : 1, op = subtract ? "−" : "+";
  const step = j === 2 ? 2 : 1;
  const p = (): XY => scale([coord(r,j < 3 ? 5 : 12),coord(r,j < 3 ? 5 : 12)],step);
  const a = p(), b = p(), c = p();
  // Only the medium simplification exercise deliberately cancels one component.
  const cancels = a[0] === -sign*b[0] || a[1] === -sign*b[1];
  if (j <= 3 && cancels !== (j === 3)) return;
  const examples: XY[] = subtract ? [[3,1],[-1,3],[2,5],[2,4],[6,-2],[7,1],[6,2]] :
    [[2,1],[-3,2],[3,2],[1,-5],[7,-2],[-7,4],[5,-1],[-2,6],[2,3],[5,-2],[1,1],[4,5]];
  if (workedPoint(a,examples)) return;
  const repeats = j === 5 || j === 8 ? 2 : 1;
  const v = add(a,b,sign*repeats);
  if (j !== 3 && (a[0] === b[0] || a[1] === b[1])) return;
  if (j === 3 && !v[0] && !v[1]) return;
  const graph = j === 0 || j === 2, unknown = j >= 6 && j <= 8;
  const rule = subtract ? "Subtract both coordinates of the second point, including their signs." : "Add horizontal parts together and vertical parts together.";
  let ans = v, q = graph ? `The red point is A and the blue point is B. Find A ${op} B as a complex number.` :
    `Find (${z(a)}) ${op} (${z(b)}) in the complex plane.`;
  let why = `${rule} Start at ${pt(a)} and move by ${pt(scale(b,sign))} to ${pt(v)}.`;
  let slips: Mistake[] = [[add(a,b,-sign),"That uses the other operation."],[[v[0],a[1]-sign*b[1]],"Check the sign on the imaginary part of the second number."],[[a[0]-sign*b[0],v[1]],"Check the sign on the real part of the second number."]];
  if (j === 5) {
    q = `Start at ${z(a)}. ${subtract ? "Subtract" : "Add"} the vector ${pt(b)} twice. Find the endpoint as a complex number.`;
    const once = add(a,b,sign);
    why = `${rule} The first move takes you to ${z(once)}. Repeat the same move to reach ${z(v)}.`;
    slips = [[once,"That is the position after just one move."],[add(a,b,-2*sign),"Both moves go in the opposite direction."],
      [scale(once,2),"Repeat the movement. Doubling the first endpoint also doubles the starting coordinates."]];
  }
  if (j === 4) {
    q = subtract ? `Which displacement takes ${z(b)} to ${z(a)}?` : `Starting at ${z(a)}, move by the vector ${pt(b)}. Find the endpoint as a complex number.`;
  }
  if (unknown || j === 9) {
    const first = j === 7, rhs = j === 9 ? add(v,c) : v;
    q = `Solve for w in the complex plane.\n${first ? "w" : "("+z(a)+")"} ${op} ${first ? "("+z(b)+")" : j === 8 ? "2w" : "w"}${j === 9 ? " + ("+z(c)+")" : ""} = ${z(rhs)}`;
    ans = first ? a : b;
    const solve = first ? `${subtract ? "Add" : "Subtract"} ${z(b)}${subtract ? " to" : " from"} both sides.` :
      subtract ? `Subtract ${z(v)} from ${z(a)} to recover the number taken away.` : `Subtract ${z(a)} from ${z(v)} to recover the missing addend.`;
    why = (j === 9 ? `First remove the last addend to get ${z(v)} on the right. ` : "") + solve;
    if (first) {
      if (abs(v[0]) > 5 || abs(v[1]) > 5) return;
      q = `The plotted point is P. Solve for w in the complex plane.\nw ${op} (${z(b)}) = P`;
      why = `Read P as ${z(v)}. ${why}`;
    }
    if (j === 8) why += " The result is 2w. Halve both components to find w.";
    slips = [[v,"That leaves the combined value instead of isolating w."],[add(v,first ? b : a),"Check which operation undoes the known term."],[scale(ans,-1),"That gives the negative of w."]];
  }
  if (j === 8) slips.unshift([scale(ans,2),"Divide both components of 2w by two."]);
  if (j === 2) return P(r,l,q.replace("a complex number","an ordered pair"),pt(ans),
    [...slips,...signs(ans)].map(([p,t])=>[pt(p),t]),why,{pic:plane([a,b],undefined,step)});
  return P(r,l,q,z(ans),errors(ans,slips),why,j === 7 ? {pic:plane([v])} : graph ? {pic:plane([a,b],undefined,step)} : {});
};

// All radii are even so the special-angle coordinates have no denominators.
export const rectangular = (m: number, d: number) => {
  const a = ex(m*fv("cos",d)), b = ex(m*fv("sin",d));
  if (b === "0") return a;
  const coefficient = b.replace("−","").replace(/^1$/,"");
  const im = (coefficient.includes("/") ? "("+coefficient+")" : coefficient)+"i";
  return nb(a === "0" ? (b.startsWith("−") ? "−" : "") + im : `${a} ${b.startsWith("−") ? "−" : "+"} ${im}`);
};
const polar = (m: number, d: number, rad: boolean) => {
  const t = rad ? rT(d) : dT(d);
  return nb(`${sZ(m)}(cos ${t} + i sin ${t})`);
};
export const convert = (kind: "parts" | "toPolar" | "toRect" | "mixed"): Skill => (r,l,j) => {
  const parts = kind === "parts", toRect = kind === "toRect" || (kind === "mixed" && j % 2 === 1);
  const rad = j === 4 || j === 5 || j >= 7, fmt = rad ? rT : dT;
  const a = pick(r,[30,45,60]), d = j === 0 ? pick(r,[0,90,180,270]) : j === 1 ? a : j === 2 ? a+pick(r,[90,270]) : j === 3 ? a+180 : a + 90*int(r,0,3);
  // Radii above 10 separate practice from every worked special-angle example.
  const radius = int(r,6,j < 3 ? 12 : 16)*2;
  const m = j === 5 || j === 9 ? 2*radius : radius;
  const t = turn(j === 6 ? 180-d : j === 7 ? d+90 : j === 8 ? d+180 : j === 9 ? -d : d);
  const givenAngle = toRect && j >= 6 ? d + 360*pick(r,[1,-1]) : d;
  const source = toRect ? polar(radius,givenAngle,rad) : rectangular(radius,d);
  const [action,reason] = [
    ["2z","Doubling both coordinates doubles the radius and keeps the angle."],
    ["the reflection of z across the imaginary axis","Reverse the real coordinate. The new angle is half a turn minus the original angle."],
    ["z rotated a quarter turn counterclockwise about the origin","Add a quarter turn and keep the radius."],
    ["−z","Negation adds a half turn and keeps the radius."],
    ["the reflection of 2z across the real axis","Double the radius and negate the angle to reverse the imaginary coordinate."],
  ][j-5] ?? ["z",""];
  const range = `Use 0 ≤ θ < ${rad ? "2π" : "360°"}.`;
  const goal = parts ? j === 0 || j === 3 ? "the modulus" : j === 1 || j === 4 ? "the argument" : "the pair (modulus, argument)" :
    toRect ? "the rectangular form" : "the polar form";
  const show = (v: number, angle: number) => parts ? goal === "the modulus" ? sZ(v) : goal === "the argument" ? fmt(turn(angle)) : nb(`(${sZ(v)}, ${fmt(turn(angle))})`) :
    toRect ? rectangular(v,turn(angle)) : polar(v,turn(angle),rad);
  const start = toRect ? `The given radius is ${radius} and the original angle in one turn is ${fmt(d)}.` :
    `The squared coordinates add to ${sZ(radius*radius)}, so the radius is ${radius}. Divide both coordinates by ${radius} to get cosine ${ex(fv("cos",d))} and sine ${ex(fv("sin",d))}. These give ${fmt(d)}.`;
  const why = [start,reason,toRect ?
    `Multiply cos(${fmt(t)}) and sin(${fmt(t)}) by ${m} for the real and imaginary parts.` :
    reason ? `This gives radius ${m} and angle ${fmt(t)}.` : ""].filter(Boolean).join(" ");
  const wrong: TC = [
    [show(m,-t),"That reverses the imaginary coordinate."],[show(m,180-t),"That reverses the real coordinate."],
    [show(m,90-t),"That interchanges sine and cosine."],[show(m,t+180),"That describes the opposite ray."],
    [show(m,t+90),"That turns the ray one quarter turn too far."],
    [show(m*2,t),"That doubles the radius."],[show(m/2,t),"That halves the radius."],
    [show(m+2,t),"Check the scale factor multiplying both coordinates."],
    [show(m*m,t),"The sum of the squares is the squared modulus."],
  ];
  if (reason) wrong.unshift([show(radius,d),"That describes the original point. Apply the requested change first."]);
  if (goal === "the modulus") {
    const slips: [number,string][] = [[m/2,"That halves the radius."],[m*2,"That doubles the radius."],
      [m*m,"Take the square root of the sum of squares."]];
    return bq(r,l,`Let z = ${source}. Find the modulus of z.`,m,sZ,slips,why,
      k => m+k > 0 ? [m+k,`Squaring that radius gives ${sZ((m+k)**2)}. The squared coordinates add to ${sZ(m*m)}.`] : undefined);
  }
  return P(r,l,`Let z = ${source}. Find ${goal} of ${action}.${toRect ? "" : " "+range}`,show(m,t),wrong,why);
};
