import { card } from "./art-area";
import { C, INK } from "./art-kit";

export type Conic = {
  kind: "conic";
  curve: "parabola" | "circle" | "ellipse" | "hyperbola";
  h: number; k: number;
  vertical: boolean;
  // Along the main axis, then across it. For a parabola a is signed focal distance.
  a: number; b: number;
  marks?: "three" | "straight" | "focus" | "diameter" | "pair";
};

export function conic({curve,h,k,vertical,a,b,marks}: Conic) {
  const point = (u:number,v:number) => vertical ? [h+v,k+u] : [h+u,k+v];
  const xy = (u:number,v:number) => {
    const [x,y] = point(u,v);
    return `${16*x},${-16*y}`;
  };
  const path = (d:string, guide=false) => `<path d="${d}" fill="none" stroke="${guide ? INK : C.deep}" stroke-width="${guide ? 1.6 : 3.4}" ${guide ? 'stroke-dasharray="5 4"' : ""}/>`;
  const dot = (u:number,v:number) => `<circle transform="translate(${xy(u,v)})" r="4.6" fill="${C.red}" stroke="white" stroke-width="1.4"/>`;
  let grid="", drawing="";
  for(let n=-8;n<=8;n++){
    const d=n*16, label=String(n).replace("-","−");
    grid+=`<path d="M${d} -128V128M-128 ${-d}H128" stroke="${n ? "#cedcea" : INK}" stroke-width="${n ? 1 : 1.8}"/>`;
    if(n%2===0) grid+=`<text x="${d}" y="145">${label}</text><text x="-143" y="${5-d}">${label}</text>`;
  }
  if(curve==="parabola"){
    // The quadratic Bezier is exact. Its midpoint is the vertex.
    const end=36/a;
    drawing=path(`M${xy(end,-12)}Q${xy(-end,0)} ${xy(end,12)}`);
    if(marks==="focus") drawing+=path(`M${xy(-a,-14)}L${xy(-a,14)}`,true)+dot(a,0);
    else drawing+=dot(a,2*a)+(marks==="pair"?dot(a,-2*a):dot(0,0));
  } else if(curve==="hyperbola"){
    drawing=path(`M${xy(-a,-b)}L${xy(a,-b)} ${xy(a,b)} ${xy(-a,b)}Z M${xy(-14*a,-14*b)}L${xy(14*a,14*b)}M${xy(-14*a,14*b)}L${xy(14*a,-14*b)}`,true);
    for(const sign of [-1,1]) drawing+=path(Array.from({length:121},(_,i)=>{
      const v=(i-60)/5;
      return (i?"L":"M")+xy(sign*a*Math.hypot(1,v/b),v);
    }).join(" "))+dot(sign*a,0);
  } else {
    drawing=`<ellipse cx="${16*h}" cy="${-16*k}" rx="${16*(vertical?b:a)}" ry="${16*(vertical?a:b)}" stroke="${C.deep}" stroke-width="3.4" fill="none"/>`;
    if(marks==="diameter") drawing+=path(`M${xy(-3,-4)}L${xy(3,4)}`,true)+dot(-3,-4)+dot(3,4);
    else if(marks==="straight") drawing+=path(`M${xy(-a,0)}L${xy(a,0)}`,true)+dot(-a,0)+dot(a,0);
    else drawing+=dot(-a,0)+dot(a,0)+dot(0,b)+(marks==="three"?"":dot(0,-b));
  }
  return card([-160,-144,152,153],`${curve} on a coordinate grid, one per square`,
    `<g fill="${INK}" text-anchor="middle" font-size="14" font-weight="700">${grid}<text x="141" y="5">x</text><text y="-132">y</text></g><svg x="-128" y="-128" width="256" height="256" viewBox="-128 -128 256 256" overflow="hidden">${drawing}</svg>`);
}
