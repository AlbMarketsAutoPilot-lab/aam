// Independent coordinate reader. No imports from the conic question makers.
import { expect } from "vitest";
import type { Question } from "../../src/math/course";
import { opic, words, type P } from "./kit";

type Model={missing?:number;h:number;k:number;v:boolean;a:number;b:number};
const clean=(s:string)=>s.replace(/−/g,"-").replace(/\u00a0/g," ").replace(/(\d),(?=\d{3})/g,"$1");
const tight=(s:string)=>clean(s).replace(/\s/g,"");
const near=(x:number,y:number)=>Math.abs(x-y)<1e-7;
function num(t:string){
  const [p,q="1"]=t.split("/");
  const [f,d]=p.split("√");
  return (d?(f?Number(f):1)*Math.sqrt(+d):Number(p))/Number(q);
}
const points=(s:string):P[]=>[...s.replace(/\s/g,"").matchAll(/\((-?[\d/]+),(-?[\d/]+)\)/g)].map(m=>[num(m[1]),num(m[2])]);
const midpoint=(p:P,q:P):P=>[(p[0]+q[0])/2,(p[1]+q[1])/2];
const length=(p:P,q:P)=>Math.hypot(p[0]-q[0],p[1]-q[1]);
const nums=(s:string)=>[...s.matchAll(/-?\d+(?:\/\d+)?/g)].map(m=>num(m[0]));
const eq=(p:P,q:P)=>near(p[0],q[0])&&near(p[1],q[1]);

// Read vertex form or standard form directly. For a hyperbola the leading
// fraction determines orientation, regardless of the size of its denominator.
function standard(s:string,lesson:number):Model{
  const t=tight(s);
  const shift=(letter:string)=>-Number(new RegExp(letter+"([+-]\\d+)\\)²").exec(t)?.[1]??0);
  if(lesson===1){
    const m=/^([xy])=(-?[\d/]+)\([xy][+-]\d+\)²([+-]\d+)$/.exec(t)!;
    const v=m[1]==="y";
    return {h:v?shift("x"):+m[3],k:v?+m[3]:shift("y"),v,a:1/(4*num(m[2])),b:1};
  }
  const h=shift("x"),k=shift("y");
  if(lesson===2){
    const a=Math.sqrt(num(t.split("=")[1]));
    return {h,k,v:false,a,b:a};
  }
  const [[,axis,,first],[,,,second]]=[...t.matchAll(/\(([xy])([+-]\d+)\)²\/([\d.]+)/g)];
  expect(t.includes("²/"+first+"-")).toBe(lesson===4);
  return {h,k,v:axis==="y",a:Math.sqrt(+first),b:Math.sqrt(+second)};
}

function general(s:string,lesson:number):Model{
  const [lhs,rhs]=tight(s).split("=");
  const coeff=(name:string)=>{
    const m=new RegExp("([+-]?)(\\d*|M)"+name+"(?!²)").exec(lhs);
    return m?(m[1]==="-"?-1:1)*Number(m[2]||1):0;
  };
  const A=coeff("x²"),B=coeff("y²");
  let D=coeff("x"),E=coeff("y");
  if(!Number.isFinite(D))D=-2*A*(lesson===1?points(s)[0][0]:nums(s).at(-1)!);
  if(!Number.isFinite(E))E=-2*B*points(s)[0][1];
  let h=-D/(2*A),k=-E/(2*B);
  const R=Number(rhs.split(",")[0]);
  if(lesson===1){
    if(A)k=(R+A*h*h)/E;
    else h=(R+B*k*k)/D;
    return {h,k,missing:A?D:E,v:!!A,a:A?-E/(4*A):-D/(4*B),b:1};
  }
  if(rhs.startsWith("M")){
    const a=nums(s).at(-1)!;
    return {h,k,v:false,a,b:a,missing:A*(a*a-h*h-k*k)};
  }
  const total=R+A*h*h+B*k*k;
  const v=lesson===4?total/B>0:Math.abs(A)>Math.abs(B);
  return {h,k,v,missing:D,a:Math.sqrt(Math.abs(total/(v?B:A))),b:Math.sqrt(Math.abs(total/(v?A:B)))};
}

function read(s:string,lesson:number,q:Question):Model{
  if(q.pic){
    if(q.pic.kind!=="conic")throw Error("Expected a coordinate graph");
    const {h,k,vertical:v,a,b,curve}=q.pic;
    expect(curve).toBe(["","parabola","circle","ellipse","hyperbola"][lesson]);
    return {h,k,v,a,b};
  }
  if(s.includes("²"))return s.includes(")²")?standard(s,lesson):general(s,lesson);
  const [p,u,z]=points(s),n=nums(s),last=n.at(-1)!;
  let [h,k]=p;
  if(lesson===1){
    let a:number,v:boolean;
    if(s.startsWith("Symmetric")){
      v=p[1]===u[1];
      if(v){h=(p[0]+u[0])/2;k=last;a=(p[0]-h)**2/(4*(p[1]-k));}
      else{k=(p[1]+u[1])/2;h=last;a=(p[1]-k)**2/(4*(p[0]-h));}
    }else if(s.includes("directrix")){
      v=s.includes("directrix y");
      a=(v?k:h)-last;
      if(s.startsWith("focus")){
        a/=2;
        if(v)k-=a;else h-=a;
      }
    }else if(s.includes("point")){
      v=s.includes("x =");
      a=v?(u[0]-h)**2/(4*(u[1]-k)):(u[1]-k)**2/(4*(u[0]-h));
    }else{
      v=u[0]===h;a=v?u[1]-k:u[0]-h;
    }
    return {h,k,v,a,b:1};
  }
  if(lesson===2){
    if(s.startsWith("Diameter"))[h,k]=midpoint(p,u);
    const a=u?length([h,k],u):s.includes("diameter")?last/2:last;
    return {h,k,v:false,a,b:a};
  }
  if(s.includes("axis of length")&&s.startsWith("Center"))
    return {h,k,v:s.includes("vertical"),a:n[2]/2,b:n[3]/2};
  const half=s.startsWith("Center");
  if(!half)[h,k]=midpoint(p,u);
  if(s.includes("one vertex"))return {h,k,v:u[0]===h,a:length(p,u),b:last/2};
  const reverse=s.startsWith("Co-vertices");
  const v=(p[0]===u[0])!==reverse;
  let a=length([h,k],u),b=0;
  if(reverse){b=a;a=last/2;}
  else if(s.includes("slope"))b=v?a/last:a*last;
  else if(s.includes("axis of length"))b=last/2;
  else if(s.includes("point on")){
    const dx=z[0]-h,dy=z[1]-k;
    b=Math.abs(v?dx:dy)/Math.sqrt(Math.abs(1-((v?dy:dx)/a)**2));
  }else if(z)b=Math.abs(v?z[0]-h:z[1]-k);
  return {h,k,v,a,b};
}

function same(a:Model,b:Model,lesson:number){
  return near(a.h,b.h)&&near(a.k,b.k)&&near(a.a,b.a)&&
    (lesson===2||a.v===b.v)&&(lesson<3||near(a.b,b.b));
}
function onLines(s:string,h:number,k:number,m:number,expanded:boolean){
  const lines=s.split("and");
  if(lines.length!==2)return false;
  return lines.every((line,i)=>{
    const pattern=expanded?/^y=(-?[\d/]+)x([+-][\d/]+)?$/:/^y([+-]\d+)=(-?[\d/]+)\(x([+-]\d+)\)$/;
    const z=pattern.exec(line);
    if(!z)return false;
    const slope=num(z[expanded?1:2]);
    const intercept=expanded?num(z[2]??"0"):slope*(+z[3])-(+z[1]);
    return near(slope,i?-m:m)&&near(slope*h+intercept,k);
  });
}
export function checkT9(q:Question,id:string){
  const lesson=Number(id.split(".")[1]);
  const text=clean(q.question);
  const [,curve,ask,rest]=/^For this (\w+), find (.+?)\. (.*)\.$/.exec(text)!;
  expect(curve).toBe(["","parabola","circle","ellipse","hyperbola"][lesson]);
  const [s,other]=rest.split(". Given point ");
  const model=read(s,lesson,q);
  const {h,k,v,a,b}=model;
  const dx=v?b:a,dy=v?a:b;
  const at=(i:number,j=0):P=>v?[h+j,k+i]:[h+i,k+j];
  const axis=(v?"x=":"y=")+(v?h:k),line=(v?"y=":"x=")+((v?k:h)-a);
  const f=lesson===1?Math.abs(a):Math.sqrt(a*a+(lesson===4?1:-1)*b*b);
  const target=ask.replace("M and ","").replace("transverse","major").replace("conjugate","minor");
  const match=(option:string)=>{
    let o=tight(option);
    if(ask.startsWith("M and ")){
      const m=/^M=(-?\d+),(.+)$/.exec(o)!;
      if(!near(+m[1],model.missing!))return false;
      o=m[2];
    }
    const ps=points(o);
    const is=(...expected:P[])=>ps.length===expected.length&&ps.every((p,i)=>eq(p,expected[i]));
    switch(target){
      case "the matching graph":{
        const pic=opic(q,option);
        if(pic.kind!=="conic")throw Error("Missing conic graph");
        expect(pic.curve).toBe(curve);
        const graph={...pic,v:pic.vertical};
        expect(same(graph,standard(o,lesson),lesson)).toBe(true);
        return same(graph,model,lesson);
      }
      case "the equation in standard form":case "the equation in vertex form":return same(standard(o,lesson),model,lesson);
      case "the center":case "the vertex":return is([h,k]);
      case "the axis of symmetry":return o===axis;
      case "the vertex and axis of symmetry":return is([h,k])&&o.endsWith(","+axis);
      case "the focus":return is(at(a));
      case "the directrix":return o===line;
      case "the focus and directrix":return is(at(a))&&o.endsWith(","+line);
      case "the opening direction":return o===(v?(a>0?"up":"down"):(a>0?"right":"left"));
      case "the axis and the reflection of the given point across it":{
        const [[x,y]]=points(other);
        return o.startsWith(axis+",")&&is(v?[2*h-x,y]:[x,2*k-y]);
      }
      case "the coefficient of the squared expression in vertex form":return near(num(o)*4*a,1);
      case "the radius":return near(num(o),a);
      case "the diameter length":case "the major axis length":return near(num(o),2*a);
      case "the squared radius":return near(num(o),a*a);
      case "the rightmost point":return is([h+a,k]);
      case "the highest point":return is([h,k+a]);
      case "the center and the position of the given point":{
        const d=length(points(other)[0],[h,k]);
        return is([h,k])&&o.endsWith(","+(near(d,a)?"on":d<a?"inside":"outside")+"thecircle");
      }
      case "the direction of the major axis":return o===(v?"vertical":"horizontal");
      case "the minor axis length":return near(num(o),2*b);
      case "the lengths of the major and minor axes, in that order":return is([2*a,2*b]);
      case "the denominators under the x and y squares, in that order":return is([dx*dx,dy*dy]);
      
      case "the co-vertices":return is(at(0,-b),at(0,b));
      case "the vertices followed by the co-vertices":return is(at(-a),at(a),at(0,-b),at(0,b));
      case "the upper right corner of the guide rectangle":return is([h+dx,k+dy]);
      case "the distance from vertex to focus":case "the distance from the center to either focus":return near(num(o),f);
      case "the vertices":case "both foci":{
        const distance=target==="the vertices"?a:f;
        if(!o.includes("±"))return is(at(-distance),at(distance));
        const coords=o.slice(1,-1).split(",");
        const [mid,d]=coords[v?1:0].split("±");
        return d!==undefined&&near(+mid,v?k:h)&&near(+coords[v?0:1],v?h:k)&&near(num(d),distance);
      }
      case "the two asymptote slopes":return o.startsWith("±")&&near(num(o.slice(1)),dy/dx);
      case "both asymptote equations":case "both asymptotes in slope-intercept form":return onLines(o,h,k,dy/dx,target.includes("intercept"));
      default:throw Error("Unknown conic task "+ask);
    }
  };
  return words(q,text,match);
}
