// Reconstruct values from the displayed data, independently of the chapter makers.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { ev, FN, mu, near, rtri } from "./check07";
import { opic, plain, words, type P } from "./kit";

type Match = (o: string) => boolean;
const D = Math.PI / 180, sin = (v: number) => Math.sin(v*D), cos = (v: number) => Math.cos(v*D);
const nums = (s: string) => [...s.matchAll(/\d+(?:\.\d+)?/g)].map(m => Number(m[0]));
const val = (v: number): Match => o => near(ev(o),v);
const rounded = (n: number, angle = false): Match => o => {
  expect(o, "Unit of every measurement choice").toMatch(angle ? /°$/ : / (m|ft)$/);
  return near(ev(o),(Math.round(n*10 + 1e-9)/10)*(angle ? D : 1));
};

function inverse(t: string): Match {
  const values: Record<string,number> = {};
  const expression = t.split(" of ")[1].slice(0,-1).replace(/arc(sin|cos|tan)\(([^()]*(?:\([^()]*\))?)\)/g, (_,fn,arg) => {
    const x = mu(arg), name = "x" in values ? "y" : "x";
    values[name] = fn === "sin" ? Math.asin(x) : fn === "cos" ? Math.acos(x) : Math.atan(x);
    return name;
  });
  const answer = mu(expression,values);
  return o => near(ev(o), answer) && (t.includes("radians") ? !o.includes("°") : o.includes("°"));
}

// All angles here lie on a half-degree lattice. Sweep it so a missing branch fails, too.
function roots(t: string): Match {
  const [lhs,rhs] = t.split("\n")[1].split(" = "), v = mu(rhs), solutions: number[] = [];
  for (let i = 0; i < 720; i++) {
    const x = i*D/2, y = ev(lhs,{x});
    if (Number.isFinite(y) && Math.abs(y-v)<1e-7) solutions.push(x);
  }
  expect(solutions.length,t).toBeGreaterThan(0);
  return o => {
    const angles = o.split(", ").map(u => mu(u));
    return angles.length === solutions.length && angles.every((a,i) => near(a,solutions[i]));
  };
}

function findAngle(q: Question): Match {
  const t = q.question, [a,b,c] = nums(t);
  if (q.pic) {
    const p = rtri(q), x = Number(p.b), y = Number(p.v), h = Number(p.s);
    const angle = Math.atan2(y || Math.sqrt(h*h-x*x), x || Math.sqrt(h*h-y*y))/D;
    return rounded(t.includes("at the top") ? 90-angle : angle,true);
  }
  if (t.includes("observer")) return rounded(Math.atan((b-a)/c)/D,true);
  const first = Math.atan(a/b)/D, second = Math.atan(a/(b+c))/D;
  return rounded(t.includes("hillside") ? first : t.includes("difference") ? first-second : second,true);
}

function right(t: string): Match {
  const [x,y] = nums(t.split("Given ")[1]);
  if (t.includes("Given a =")) {
    if (t.includes("find c.")) return rounded(Math.hypot(x,y));
    return rounded(Math.atan(t.includes("find A.") ? x/y : y/x)/D,true);
  }
  if (t.includes("legs total")) return rounded(x/(cos(y)+sin(y)));
  if (t.includes("perimeter is")) return rounded(x/(1 + Math.tan(y*D) + 1/cos(y)));
  const hyp = t.includes("and c =") ? y : t.includes("and a =") ? y/sin(x) : y/cos(x);
  return rounded(t.includes("find a.") ? hyp*sin(x) : t.includes("find c.") ? hyp : hyp*(1+sin(x)+cos(x)));
}

const third = (a: number,b: number,C: number) => Math.hypot(a-b*cos(C), b*sin(C));
const facing = (a: number,b: number,c: number) => Math.acos((b*b+c*c-a*a)/(2*b*c))/D;
function triangle(t: string): Match {
  const [a,b,c] = nums(t.split("Given ")[1]);
  if (t.includes("a = b =")) return rounded(2*a*sin(b/2));
  if (t.includes("a + b =")) return rounded(third((a+b)/2,(a-b)/2,c)+(t.includes("perimeter") ? a : 0));
  if (t.includes("perimeter is")) return rounded(a*sin(b+c)/(sin(b)+sin(c)+sin(b+c)));
  if (t.includes(", B =")) return rounded(a*sin(c)/sin(b+c));
  if (t.includes("a =") && t.includes(", A =")) {
    const B = t.includes("and C =") ? 180-b-c : c, C = 180-b-B;
    const y = a*sin(B)/sin(b), z = a*sin(C)/sin(b);
    if (t.includes("absolute difference")) return rounded(Math.abs(y-z));
    return rounded(t.includes("find b.") ? y : t.includes("find c.") ? z : a+y+z);
  }
  if (t.includes("and A =")) {
    // Intersect the ray with the circle of radius a. Its two intersections give both possible lengths.
    const gap = Math.sqrt(a*a - (b*sin(c))**2), short = b*cos(c)-gap;
    if (t.includes("shorter")) return rounded(short);
    return rounded(facing(b,a,t.includes("acute") ? short+2*gap : short),true);
  }
  if (t.includes("and c =")) {
    const A = facing(a,b,c), C = facing(c,a,b);
    return rounded(t.includes("largest") ? Math.max(A,C,180-A-C) : t.includes("find A.") ? A : C,true);
  }
  const z = third(a,b,c);
  if (t.includes("two shorter sides")) return rounded(a+b+z-Math.max(a,b,z));
  if (t.includes("find A.")) return rounded(facing(a,b,z),true);
  return rounded(t.includes("perimeter") ? a+b+z : z);
}

const quadrant = (x: number) => Math.cos(x) > 0 ? Math.sin(x)>0 ? "I" : "IV" : Math.sin(x)>0 ? "II" : "III";
function identity(t: string): Match {
  const [,fn,v,clue,target] = /^Given (\w+) θ = ([^, ]+)(.*), find (.+)\.$/.exec(t)!;
  const n = mu(v), a = Math.abs(n);
  const ref = {sin:Math.asin(a),cos:Math.acos(a),tan:Math.atan(a),cot:Math.atan(1/a),csc:Math.asin(1/a),sec:Math.acos(1/a)}[fn]!;
  const angles = [ref, Math.PI-ref,Math.PI+ref,-ref].filter(x => {
    if (!near(FN[fn](x),n)) return false;
    if (clue.includes("Quadrant")) return clue.endsWith(" "+quadrant(x));
    if (clue) return ((clue.includes("cos") ? Math.cos(x) : Math.sin(x)) > 0) === clue.endsWith("positive");
    return true;
  });
  expect(angles.length,t).toBeGreaterThan(0);
  return o => angles.every(θ => near(ev(o),mu(target,{θ})));
}

function combined(t: string): Match {
  const [a,b] = [...t.matchAll(/Quadrant (\w+) and (sin|cos) \w = (\S+?)\./g)].map(([,q,f,v]) => {
    const x = Math.abs(mu(v)), d = f === "sin" ? Math.asin(x) : Math.acos(x);
    return [d,Math.PI-d,Math.PI+d,-d].find(u => quadrant(u) === q)!;
  });
  const [,fn,op] = /Find (\w+)\(A (.) B\)/.exec(t)!;
  return val(FN[fn](op === "+" ? a+b : a-b));
}

const sum = ([x,y]: P,[a,b]: P,k = 1): P => [x+k*a,y+k*b];
const scaled = ([x,y]: P,k: number): P => [k*x,k*y];
const same = (a: P,b: P) => near(a[0],b[0]) && near(a[1],b[1]);
function read(s: string): P {
  const point = /^\((.+), (.+)\)$/.exec(s);
  if (point) return [mu(point[1]),mu(point[2])];
  const polar = /^(\d+)\(cos (.+) \+ i sin (.+)\)$/.exec(s);
  if (polar) {
    const d = mu(polar[2]);
    expect(d).toBeCloseTo(mu(polar[3]));
    return [+polar[1]*Math.cos(d),+polar[1]*Math.sin(d)];
  }
  // Rectangular expressions are linear in i. Evaluate at 0 and at 1 to read the coefficients.
  const x = mu(s,{i:0});
  return [x,mu(s,{i:1})-x];
}
function complex(q: Question, id: string): Match {
  const t = q.question, pts = q.pic?.kind === "argand" ? q.pic.points : [];
  const is = (p: P): Match => o => same(read(o),p);
  if (id === "8.4.1") {
    const m = /move (\d+) units? (left|right) and (\d+) units? (up|down)/.exec(t);
    if (m) return is(sum(pts[0],[+m[1]*(m[2] === "left" ? -1 : 1),+m[3]*(m[4] === "down" ? -1 : 1)]));
    const [a,b] = pts[0] ?? read(t.replace(/^Which graph shows (?:the reflection across the real axis of )?/,"").slice(0,-1));
    const v: P = t.includes("reflection") ? [a,-b] : t.includes("negative") ? [-a,-b] : [a,b];
    return o => {
      if (!q.optionPics) return is(v)(o);
      const p = opic(q,o);
      return p.kind === "argand" && same(p.points[0],v) && same(read(o),v);
    };
  }
  if (id === "8.4.2") {
    if (t.includes("blue point is the midpoint")) return is(sum(scaled(pts[1],2),pts[0],-1));
    const change = /^Find the displacement from (.+) to the midpoint of (.+) and (.+)\./.exec(t);
    if (change) return is(sum(scaled(sum(read(change[2]),read(change[3])),0.5),read(change[1]),-1));
    let m = /^One segment has endpoints (.+) and (.+)\. .* midpoint (.+)\. Find/.exec(t);
    if (m) return is(sum(sum(scaled(read(m[3]),2),read(m[1]),-1),read(m[2]),-1));
    m = /^One endpoint is (.+) and the midpoint is (.+)\. Find/.exec(t);
    if (m) return o => same(scaled(sum(read(o),read(m![1])),0.5),read(m![2]));
    const [,x,y] = /midpoint of (.+) and (.+) as (?:a|an) /.exec(t) ?? [];
    return is(scaled(sum(pts[0] ?? read(x),pts[1] ?? read(y)),0.5));
  }
  if (id === "8.4.3") {
    const [,x,y] = /(?:between |endpoint |midpoint of )(.+?) and (?:midpoint )?(.+?)\./.exec(t) ?? [];
    const diff = sum(pts[0] ?? read(x),pts[1] ?? read(y),-1);
    if (t.includes("squared distance")) return val(Math.hypot(...diff)**2);
    return val(Math.hypot(...diff)*(t.includes("full length") ? 2 : t.includes("midpoint") ? 0.5 : 1));
  }
  const sign = id === "8.4.4" ? 1 : -1;
  if (pts.length === 2) return is(sum(pts[0],pts[1],sign));
  const twice = /^Start at (.+)\. (Add|Subtract) the vector (\(.+\)) twice/.exec(t);
  if (twice) {
    const v = read(twice[3]), k = twice[2] === "Add" ? 1 : -1;
    return is(sum(sum(read(twice[1]),v,k),v,k));
  }
  if (t.includes("Solve for w")) {
    const [lhs,rhs] = t.split("\n")[1].split(" = ");
    const terms = lhs.match(/\([^)]+\)|2?w/g)!;
    return o => {
      const [a,b,c] = terms.map(v => v === "2w" ? scaled(read(o),2) : read(v === "w" ? o : v.slice(1,-1)));
      return same(sum(sum(a,b,sign),c ?? [0,0]),rhs === "P" ? pts[0] : read(rhs));
    };
  }
  const move = /^Starting at (.+), move by the vector (\(.+\))\./.exec(t);
  if (move) return is(sum(read(move[1]),read(move[2])));
  const sub = /^Which displacement takes (.+) to (.+)\?/.exec(t);
  if (sub) return is(sum(read(sub[2]),read(sub[1]),-1));
  const [,x,y] = /^Find \((.+)\) . \((.+)\) in/.exec(t)!;
  return is(sum(read(x),read(y),sign));
}

function polar(t: string): Match {
  const [a,b] = read(/^Let z = (.+?)\. Find/.exec(t)![1]);
  const point: P = t.includes("imaginary axis") ? [-a,b] : t.includes("real axis") ? [a,-b] :
    t.includes("quarter turn") ? [-b,a] : t.includes("of −z") ? [-a,-b] : [a,b];
  const p = scaled(point,t.includes("2z") ? 2 : 1);
  const radius = Math.hypot(...p), tau = 2*Math.PI, angle = (Math.atan2(p[1],p[0])+tau)%tau;
  if (t.includes("the modulus of")) return val(radius);
  if (t.includes("the argument of")) return val(angle);
  if (t.includes("the pair")) return o => same(read(o),[radius,angle]);
  return o => {
    const m = /cos (.+) \+ i sin/.exec(o);
    if (t.includes("polar form") && (!m || mu(m[1]) < 0 || mu(m[1]) >= tau)) return false;
    return same(read(o),p);
  };
}

export function checkT8(raw: Question, id: string): boolean {
  const q = plain(raw), t = q.question;
  const check = (): Match => {
    switch (id) {
      case "8.1.1": case "8.1.4": return inverse(t);
      case "8.1.2": case "8.1.3": case "8.3.4": return roots(t);
      case "8.1.5": return findAngle(q);
      case "8.1.6": return right(t);
      case "8.2.1": case "8.2.2": case "8.2.3": return triangle(t);
      case "8.3.1": case "8.3.2": return identity(t);
      case "8.3.3": return combined(t);
      case "8.4.1": case "8.4.2": case "8.4.3": case "8.4.4": case "8.4.5": return complex(q,id);
      case "8.5.1": case "8.5.2": case "8.5.3": case "8.5.4": return polar(t);
      default: throw new Error("Unknown chapter " + id);
    }
  };
  return words(q,t,check());
}
