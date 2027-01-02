import type { Conic } from "../../render/art-conic";
import type { Level, Question } from "../course";
import { int, pick, type Rnd } from "../gk";
import { G, half, imp, pt, type XY, type TC } from "./shared";
import { bq } from "../g5/build";
import { P } from "./quad02";

export type Skill = (r:Rnd,l:Level,j:number)=>Question|undefined;
type Source = "exact"|"edges"|"partialPlot"|"single"|"obliquePlot"|"general"|"scaled"|"negative"|"standard"|"plot"|"pair"|"focusPlot"|"mirror"|"vertexFocus"|"vertexLine"|"focal"|"vertexPoint"|"missing"|"radius"|"diameter"|"ends"|"oblique"|"centerPoint"|"diagonal"|"constant"|"classify"|"marked"|"radical"|"diamPlot"|"lengths"|"verticesMinor"|"endsBoth"|"coMajor"|"partial"|"offset"|"halfOffset"|"corner"|"opposite"|"verticesOnly"|"slope"|"inset";
const targets = {
  vertex:"the vertex",center:"the center",axis:"the axis of symmetry",opening:"the opening direction",
  focus:"the focus",line:"the directrix",distance:"the distance from the center to either focus",
  vertexAxis:"the vertex and axis of symmetry",focalPair:"the focus and directrix",
  coefficient:"the coefficient of the squared expression in vertex form",
  equation:"the equation in standard form",reflection:"the axis and the reflection of the given point across it",
  graph:"the matching graph",radius:"the radius",diameter:"the diameter length",square:"the squared radius",
  rightmost:"the rightmost point",top:"the highest point",location:"the position of the given point",
  direction:"the direction of the major axis",major:"the major axis length",minor:"the minor axis length",
  vertices:"the vertices",co:"the co-vertices",endpoints:"the vertices followed by the co-vertices",
  denominators:"the denominators under the x and y squares, in that order",lengths:"the lengths of the major and minor axes, in that order",
  foci:"both foci",box:"the upper right corner of the guide rectangle",slopes:"the two asymptote slopes",
  lines:"both asymptote equations",intercepts:"both asymptotes in slope-intercept form"
};
type Target=keyof typeof targets;
type Task=`${Source} ${Target}`;
const signed=(x:number)=> (x<0?" − ":" + ")+imp(Math.abs(x));
const shift=(x:string,n:number)=>n ? `${x}${signed(-n)}` : x;
const sq=(x:string,n:number)=>n ? ` (${shift(x,n)})²`.trim() : x+"²";
const root=(n:number)=>{
  for(let d=Math.floor(Math.sqrt(n));d>1;d--) if(n%(d*d)===0)
    return n===d*d ? imp(d) : `${d}√${n/(d*d)}`;
  return n===1?"1":`√${n}`;
};
function properties(c:Conic) {
  const {curve,h,k,vertical:v,a,b}=c;
  const par=curve==="parabola", circle=curve==="circle", hyp=curve==="hyperbola";
  const along=v?"y":"x", across=v?"x":"y", u=v?k:h, w=v?h:k;
  const x=v?b:a, y=v?a:b;
  const at=(i:number,j=0):XY=>v?[h+j,k+i]:[h+i,k+j];
  const loc=(i:number,j=0)=>pt(at(i,j));
  const center=loc(0), vertices=loc(-a)+" and "+loc(a), co=loc(0,-b)+" and "+loc(0,b);
  const axis=across+" = "+imp(w), line=along+" = "+imp(u-a);
  const opening=v?(a>0?"up":"down"):(a>0?"right":"left");
  const direction=v?"vertical":"horizontal";
  const slope=y/x;
  const equation=par ? `${along} = ${imp(1/(4*a))}${sq(across,w)}${u?signed(u):""}` :
    circle ? `${sq("x",h)} + ${sq("y",k)} = ${imp(a*a)}` :
    `${sq(along,u)}/${a*a} ${hyp?"−":"+"} ${sq(across,w)}/${b*b} = 1`;
  const d2=a*a+(hyp?1:-1)*b*b;
  const foci=(n:number)=>{
    if(Number.isInteger(Math.sqrt(n))) return loc(-Math.sqrt(n))+" and "+loc(Math.sqrt(n));
    const f=imp(u)+" ± "+root(n);
    return v ? `(${imp(h)}, ${f})` : `(${f}, ${imp(k)})`;
  };
  const lines=(m:number,expand=false)=>[m,-m].map(z=>{
    const intercept=k-z*h;
    return expand ? `y = ${imp(z)}x${Math.abs(intercept)>1e-8?signed(intercept):""}` :
      `${shift("y",k)} = ${imp(z)}(${shift("x",h)})`;
  }).join(" and ");
  return {par,circle,hyp,along,across,u,w,x,y,at,loc,center,vertices,co,axis,line,opening,direction,slope,equation,d2,foci,lines};
}

// Expand with integer coefficients. Keep the multiplier on every term, including the constant.
function expand(c:Conic,s:Source,j:number){
  const {h,k,a,vertical:v}=c;
  const {par,circle,hyp,x,y}=properties(c);
  const scale=s==="negative"||s==="exact"?-2:s==="scaled"||s==="marked"?3:j<3?1:2;
  const A=scale*(par?+v:circle?1:(hyp&&v?-1:1)*y*y);
  const B=scale*(par?+!v:circle?1:(hyp&&!v?-1:1)*x*x);
  const D=A?-2*h*A:-4*a*scale, E=B?-2*k*B:-4*a*scale;
  const product=x*x*y*y*(s==="exact"?2:1);
  const R=Math.round(scale*(par?0:circle?a*a:product)-(A?h*h*A:-D*h)-(B?k*k*B:-E*k))||0;
  const missing=s==="missing", mx=missing&&(!par||v);
  const term=(n:number,t:string)=>n?signed(n).replace(/1$/,(m)=>Math.abs(n)===1?"":m)+t:"";
  const lhs=(term(A,"x²")+term(B,"y²")+(mx?" + Mx":term(D,"x"))+(missing&&!mx?" + My":term(E,"y"))).replace(/^ \+ /,"").replace(/^ − /,"−");
  const text=lhs+" = "+(s==="constant"?"M":imp(R));
  const complete=(n:number,t:string,z:number)=>n?`${n<0?"Subtract":"Add"} ${imp(Math.abs(n)*z*z)} ${n<0?"from":"to"} both sides for the ${t} square.`:"";
  const divisor=scale*(par?4*a:circle?1:product);
  const normalized=s==="exact"?properties(c).equation.replace(/\/(\d+)/g,(_,n)=>"/"+2*Number(n)):properties(c).equation;
  const why=(missing?`The ${mx?"x":"y"} coordinate ${imp(mx?h:k)} gives M = ${imp(mx?D:E)}. `:"")+
    (s==="constant"?`The completed right side must be ${imp(scale*a*a)}, so M = ${imp(R)}. `:"")+
    `${complete(A,"x",h)} ${complete(B,"y",k)} ${par?"Isolate "+(v?"y":"x"):"Divide by "+imp(divisor)} to get ${normalized}.`;
  return {text,why,unknown:missing?(mx?D:E):R};
}

function evidence(c:Conic,s:Source,j:number){
  const {a,b,h,k,curve}=c;
  const {par,hyp,center,loc,vertices,co,direction,equation,line,slope,x,y,axis,across}=properties(c);
  const {text,why}=expand(c,s,j);
  const focus="focus "+loc(a), vertex="vertex "+center, directrix="directrix "+line;
  const major=hyp?"transverse":"major", minor=hyp?"conjugate":"minor";
  const point=par ? loc(4*a,-4*a) : hyp ? loc(5*a/3,4*b/3) : loc(3*a/5,4*b/5);
  const ends=s==="oblique" ? loc(-3,-4)+" and "+loc(3,4) : vertices;
  const guide=`The ${major} axis is ${direction}. The distances along and across it are ${a} and ${b}.`;
  const mid=`Average corresponding coordinates to get ${center}.`;
  const sizes=`Halve each full length. ${guide}`;
  const plot=`Each grid square spans 1. ${hyp?"Use the dashed guide rectangle.":""}`;
  const pair=`The symmetric points have midpoint ${loc(a)} on ${axis}. The turn is at ${center}.`;
  const gap=`The vertex lies halfway between the focus and the nearest point on the directrix, at ${center}.`;
  const radial=`Square and add the coordinate changes to get ${a*a}.`;
  const src=(given:string,step:string,pic?:Conic)=>({given,step,pic});
  switch(s){
    case "exact":case "general":case "scaled":case "negative":case "radical":return src(text,why);
    case "standard":return src(equation,`Set the shifted expressions to zero to locate ${center}.`);
    case "missing":return src(text+(par?", "+focus:`, center x-coordinate ${imp(h)}`),why);
    case "constant":return src(text+`, radius ${a}`,why);
    case "marked":return src(text+`, marked boundary point ${loc(a)}`,why+` The graph must pass through ${loc(a)}.`);
    case "classify":return src(text,why);
    case "single":return src(`Center ${center}, one vertex ${loc(-a)}, conjugate axis of length ${2*b}`,`The vertex is ${a} from the center. Reflect it through ${center} for the other vertex. Half the conjugate length is ${b}.`);
    case "edges":return src("Use the extreme points"+(hyp?" of the guide rectangle":"")+". Each square spans 1.",`Average ${imp(h-x)} and ${imp(h+x)} for the horizontal midpoint and ${imp(k-y)} and ${imp(k+y)} for the vertical midpoint. The half-spans are ${x} and ${y}.`,c);
    case "partialPlot":return src("Use the three dots to recover both axis lengths. Each square spans 1.",mid+` The co-vertex is ${b} from the center.`,{...c,marks:"three"});
    case "plot":return src(plot.trim(),par?`The turn is at ${center}. From there the marked point ${loc(a,2*a)} moves ${imp(a)} along the axis and ${imp(2*a)} across it.`:
      `The extreme grid coordinates ${imp(h-x)} and ${imp(h+x)} horizontally and ${imp(k-y)} and ${imp(k+y)} vertically ${hyp?"on the rectangle ":""}give midpoint ${center}.`,c);
    case "inset":return src("Read the two vertices and the dashed rectangle. Each square spans 1.",mid+" "+guide,c);
    case "pair":return src("Use the two marked points on the curve. Each square spans 1.",pair,{...c,marks:"pair"});
    case "mirror":return src(`Symmetric points ${loc(a,-2*a)} and ${loc(a,2*a)}, ${across==="x"?"vertex height":"vertex x-coordinate"} ${imp(across==="x"?k:h)}`,pair,{...c,marks:"pair"});
    case "focusPlot":return src("The dot is the focus and the dashed line is the directrix. Each square spans 1.",gap,{...c,marks:"focus"});
    case "vertexFocus":return src(vertex+", "+focus,`Compare ${center} with ${loc(a)} along the axis.`);
    case "vertexLine":return src(vertex+", "+directrix,`Move from the directrix toward ${center} to find the opening direction.`);
    case "focal":return src(focus+", "+directrix,gap);
    case "vertexPoint":return src(vertex+", "+axis+", point "+point,`Divide the signed change ${imp(4*a)} along the axis by the square of ${imp(-4*a)} to get ${imp(1/(4*a))}.`);
    case "radius":return src(`Center ${center}, radius ${a}`,`Square the radius ${a} to get ${a*a}.`);
    case "diameter":return src(`Center ${center}, diameter length ${2*a}`,`Half of ${2*a} gives radius ${a}.`);
    case "ends":case "oblique":return src("Diameter endpoints "+ends,mid+" "+radial);
    case "obliquePlot":return src("Use the endpoints of the sloping diameter. Each square spans 1.",mid+" "+radial,{...c,marks:"diameter"});
    case "diamPlot":return src("The marked segment is a diameter. Each square spans 1.",mid+" "+radial,{...c,marks:"straight"});
    case "centerPoint":case "diagonal":return src(`Center ${center}, boundary point ${s==="diagonal"?loc(3,4):loc(0,-a)}`,radial);
    case "lengths":return src(`Center ${center}, ${direction} ${major} axis of length ${2*a}, ${minor} axis of length ${2*b}`,sizes);
    case "verticesOnly":return src("Vertices "+vertices,mid);
    case "verticesMinor":return src(`Vertices ${vertices}, ${minor} axis of length ${2*b}`,mid+" "+sizes);
    case "coMajor":return src(`Co-vertices ${co}, major axis of length ${2*a}`,mid+" "+sizes);
    case "endsBoth":return src(`Vertices ${vertices}, co-vertices ${co}`,mid+" "+guide);
    case "partial":return src(`Vertices ${vertices}, one co-vertex ${loc(0,b)}`,mid+` The co-vertex is ${b} from the center.`);
    case "offset":case "halfOffset":return src((s==="offset"?"Vertices "+vertices:`Center ${center}, vertex ${loc(a)}`)+", point on the "+curve+" "+point,
      (s==="offset"?mid+" ":"")+`The axial distance is ${a}. Substituting ${point} gives ${hyp?"25/9 − 1 = 16/9":"1 − 9/25 = 16/25"} for the second squared fraction. Divide ${imp((hyp?4*b/3:4*b/5)**2)} by that fraction to get ${b*b}.`);
    case "corner":return src(`Vertices ${vertices}, guide rectangle corner ${loc(a,b)}`,mid+` The corner is ${b} across from the vertex.`);
    case "opposite":return src(`Points ${loc(-5*a/3,-4*b/3)} and ${point} are opposite through the center`,mid);
    case "slope":return src(`Vertices ${vertices}, one asymptote has slope ${imp(slope)}`,mid+` Rise divided by run is ${imp(slope)}, so the horizontal and vertical distances are ${x} and ${y}.`);
  }
}

function response(c:Conic,t:Target,p:XY){
  const {h,k,a,b,vertical:v}=c;
  const {center,axis,loc,line,opening,equation,foci,d2,vertices,co,x,y,direction,slope,lines,w,at}=properties(c);
  switch(t){
    case "vertex":case "center":return center;
    case "opening":return opening;
    case "axis":return axis;
    case "focus":return loc(a);
    case "line":return line;
    case "distance":return c.curve==="parabola"?imp(Math.abs(a)):root(d2);
    case "vertexAxis":return center+", "+axis;
    case "focalPair":return loc(a)+", "+line;
    case "coefficient":return imp(1/(4*a));
    case "equation":case "graph":return equation;
    case "reflection":return axis+", "+pt(at((v?p[1]-k:p[0]-h),w-(v?p[0]:p[1])));
    case "radius":return imp(a);
    case "diameter":return imp(2*a);
    case "square":return imp(a*a);
    case "rightmost":return pt([h+a,k]);
    case "top":return pt([h,k+a]);
    case "location":{
      const r2=(p[0]-h)**2+(p[1]-k)**2;
      return center+", "+(r2===a*a?"on the circle":r2<a*a?"inside the circle":"outside the circle");
    }
    case "direction":return direction;
    case "major":return imp(2*a);
    case "minor":return imp(2*b);
    case "vertices":return vertices;
    case "co":return co;
    case "endpoints":return vertices+", then "+co;
    case "denominators":return pt([x*x,y*y]);
    case "lengths":return pt([2*a,2*b]);
    case "foci":return foci(d2);
    case "box":return pt([h+x,k+y]);
    case "slopes":return "±"+imp(slope);
    case "lines":return lines(slope);
    case "intercepts":return lines(slope,true);
  }
}

function explain(c:Conic,t:Target,p:XY){
  const {h,k,a,b,vertical:v}=c;
  const {par,circle,hyp,axis,opening,center,d2,x,y,slope,direction}=properties(c);
  if(par) return `The axis is ${axis}. The coefficient ${imp(1/(4*a))} gives signed focal distance ${imp(a)} by taking its reciprocal and dividing by 4. Move ${opening} toward the focus and the same distance the other way for the directrix.`+
    (t==="reflection"?` Double ${imp(v?h:k)} and subtract ${imp(v?p[0]:p[1])} to reflect the changing coordinate.`:"");
  if(circle&&!Number.isInteger(a))return `The center is ${center}. Keep the squared radius ${imp(a*a)} on the right. The radius is ${root(Math.round(a*a))}.`;
  if(circle) return `Use center ${center} and radius ${imp(a)}. The squared radius is ${imp(a*a)} and the diameter is ${imp(2*a)}.`+
    (t==="location"?` Compare the squared distance ${(p[0]-h)**2+(p[1]-k)**2} with ${a*a}.`:
      t==="top"||t==="rightmost"?` Add ${a} to the ${t==="top"?"y":"x"} coordinate.`:"");
  const base=`The ${hyp?"positive term":"larger denominator"} puts the ${hyp?"transverse":"major"} axis ${direction==="vertical"?"along y":"along x"}. From ${center}, measure ${x} horizontally and ${y} vertically.`;
  if(t==="distance"||t==="foci")return base+` The focal distance squared is ${a*a} ${hyp?"+":"−"} ${b*b} = ${d2}. Move ${root(d2)} each way along the ${direction} axis.`;
  if(["lines","slopes","intercepts"].includes(t))return base+` The diagonals have slopes ±${imp(slope)}. Pass both lines through ${center}. For each slope m the intercept is ${imp(k)} − m(${imp(h)}).`;
  return base+(["major","minor","lengths"].includes(t)?" Double each distance for the full length.":
    ["denominators","equation"].includes(t)?` Square those distances for denominators ${x*x} and ${y*y}.`:"");
}

function slips(c:Conic,t:Target,p:XY):TC{
  const {a,b,h,k}=c;
  const {par,hyp,slope,lines,d2,center,foci,axis,across,along,u,w}=properties(c);
  const answer=response(c,t,p);
  const out:TC=[];
  const add=(o:string,msg:string)=>{if(o!==answer&&!out.some(([s])=>s===o))out.push([o,msg]);};
  const change=(patch:Partial<Conic>,msg:string)=>add(response({...c,...patch},t,p),msg);
  const flip="That reverses the sign of the ";
  if(t==="axis"||t==="reflection"){
    change(c.vertical?{h:-h}:{k:-k},flip+"fixed coordinate.");
    change({vertical:!c.vertical},"That uses the perpendicular line.");
    change({vertical:!c.vertical,h:-h,k:-k},"That exchanges directions and reverses the shift.");
    if(t==="axis"){
      add(across+" = "+imp(w+a),"That shifts the axis by the focal distance.");
      add(along+" = "+imp(u-a),"That gives the directrix.");
    } else add(axis+", "+pt(p),"That leaves the point on its original side.");
    return out;
  }
  if(t==="direction")return [[c.vertical?"horizontal":"vertical","That switches the two axes."],["diagonal rising to the right","That joins opposite corners of a rectangle."],["diagonal falling to the right","A diagonal would require a rotated axis."]];
  if(t==="opening"){
    change({a:-a},"That opens away from the focus.");
    change({vertical:!c.vertical},"That squares the other variable.");
    change({vertical:!c.vertical,a:-a},"That swaps variables and reverses the sign.");
    return out;
  }
  if(t==="location"){
    for(const place of ["on the circle","inside the circle","outside the circle"])
      add(center+", "+place,`That would require the squared distance to be ${place.startsWith("on")?"equal to":place.startsWith("in")?"less than":"greater than"} ${a*a}.`);
  }
  if(t==="coefficient"){
    add(imp(-1/(4*a)),"That reverses the opening.");
    add(imp(1/a),"That drops the factor of four.");
    add(imp(a),"That uses the signed focal distance.");
    add(imp(4*a),"That skips the reciprocal.");
    return out;
  }
  if(par&&t==="distance"){
    add(imp(2*Math.abs(a)),"That measures from focus to directrix.");
    add(imp(4*Math.abs(a)),"That stops at four times the distance.");
    add(imp(1/Math.abs(4*a)),"That uses the coefficient's magnitude.");
    add(imp(Math.abs(a)/2),"That halves the vertex-to-focus distance again.");
    return out;
  }
  if(t==="foci"||t==="distance"){
    for(const [n,msg] of [[a*a,"That uses the vertex distance."],[b*b,"That uses the perpendicular distance."],[Math.abs(a*a+(hyp?-1:1)*b*b),"That uses the other conic's focal rule."],[4*d2,"That doubles the focal distance."],[(a+b)**2,"That adds lengths before squaring."]] as [number,string][])
      if(n>0)add(t==="distance"?root(n):foci(n),msg);
    if(t==="distance")return out;
  }
  if(["slopes","lines","intercepts"].includes(t)){
    for(const [m,msg] of [[1/slope,"That divides run by rise."],[slope*slope,"That uses the squared distances."],[2*slope,"That doubles only the rise."],[slope/2,"That doubles only the run."]] as [number,string][])
      add(t==="slopes"?"±"+imp(m):lines(m,t==="intercepts"),msg);
    if(t==="slopes")return out;
  }
  change({h:-h},flip+"horizontal shift.");
  change({k:-k},flip+"vertical shift.");
  change({h:-h,k:-k},"That reverses both coordinate shifts.");
  if(par){
    change({a:-a},"That puts the focus on the wrong side of the vertex.");
    change({a:2*a},"That uses the entire focus-to-directrix gap.");
    change({vertical:!c.vertical},"That exchanges the axis directions.");
  }else if(c.curve==="circle"){
    if(!Number.isInteger(a))return out;
    change({a:a+1,b:a+1},"That increases the required radius by one.");
    change({a:a-1,b:a-1},"That decreases the required radius by one.");
  }else{
    if(!["distance","foci","lines","intercepts"].includes(t)){
      change({vertical:!c.vertical},"That swaps the horizontal and vertical roles.");
      change({a:2*a,b:2*b},"That uses full lengths as distances from the center.");
      if(t!=="equation")change({a:a/2,b:b/2},"That halves both distances a second time.");
      change({a:2*a},"That doubles only the distance along the main axis.");
    }
  }
  return out;
}

export const skill=(curve:Conic["curve"])=>(...tasks:[Task,Task,Task,Task,Task,Task,Task,Task,Task,Task]):Skill=>(r,l,j)=>{
  const [s,t]=tasks[j].split(" ") as [Source,Target];
  const par=curve==="parabola",circle=curve==="circle",hyp=curve==="hyperbola";
  const sign=()=>half(r)?1:-1;
  const graph=t==="graph"||["edges","partialPlot","obliquePlot","mirror","plot","pair","inset","diamPlot","focusPlot"].includes(s);
  const range=graph?2:j<3?3:j<6?5:8;
  const h=sign()*int(r,1,range), k=sign()*int(r,1,range);
  const vertical=!circle&&(j<2?j===0:half(r));
  let a=int(r,3,graph?5:6), b=int(r,1,a-1);
  if(par){ a=sign()*int(r,1,graph?2:j<3?2:5); b=1; }
  if(s==="focusPlot"&&a===(vertical?k:h))a=-a;
  if(circle){
    if(["diagonal","oblique","obliquePlot"].includes(s))a=5;
    if(s==="radical")a=Math.sqrt(pick(r,graph?[6,12,13,20]:[5,10,13,17,26,29]));
    b=a;
  }
  if(hyp&&half(r))[a,b]=[b,a];
  if(["offset","halfOffset","opposite"].includes(s)){
    [a,b]=hyp?pick(r,[[3,6],[6,3],[6,9],[9,6]]):pick(r,[[10,5],[15,5],[15,10],[20,15]]);
  }
  if(["distance","foci"].includes(t)&&!par&&j<3)[a,b]=hyp?pick(r,[[3,4],[4,3]]):pick(r,[[5,3],[5,4]]);
  const c:Conic={kind:"conic",curve,h,k,a,b,vertical};
  const {given,step,pic}=evidence(c,s,j);
  const p:XY=t==="location"?[h+sign()*(a+int(r,-1,1)),k]:[h+sign()*int(r,1,4),k+sign()*int(r,1,4)];
  let label:string=targets[t];
  if(par&&t==="distance")label="the distance from vertex to focus";
  if(par&&t==="equation")label="the equation in vertex form";
  if(hyp)label=label.replace("major","transverse").replace("minor","conjugate");
  if(t==="location")label="the center and the position of the given point";
  const extra=t==="location"||t==="reflection"?" Given point "+pt(p)+".":"";
  if(s==="missing"||s==="constant")label="M and "+label;
  const q=`For this ${curve}, find ${label}. ${given.replace(/\.$/,"")}.${extra}`;
  if(s==="exact"){
    // Twice the usual completed constant makes both axis distances irrational.
    const {foci,center,direction}=properties(c);
    const across=properties({...c,vertical:!vertical});
    return P(r,l,q,foci(2*a*a),[
      [foci(2*b*b),"That uses the denominator of the negative term."],
      [across.foci(2*a*a),"That moves along the conjugate axis."],
      [foci(8*a*a),"That moves a full transverse length in each direction."],
      [across.foci(2*b*b),"That uses the conjugate distance and direction."]
    ],step+` From ${center} move ${root(2*a*a)} each way in the ${direction} direction, using the positive term.`);
  }
  const why=(step+" "+explain(c,t,p)).replace(/ +/g," ").trim();
  if(t==="graph"){
    const graphOf=(o:Conic)=>({pic:o,t:properties(o).equation});
    if(s==="radical"){
      const n=Math.round(a*a),size=(r:number)=>graphOf({...c,a:r,b:r});
      return G(r,l,q,graphOf(c),[
        [graphOf({...c,h:-h}),"That reflects the center across the y-axis."],
        [graphOf({...c,k:-k}),"That reflects the center across the x-axis."],
        [size(a/2),"That treats the radius as a diameter and halves it."],
        [size(a/Math.SQRT2),"That divides the squared radius between the axes. Either squared change can take the entire value."]
      ],why+` The radius lies between ${Math.floor(a)} and ${Math.ceil(a)} because their squares bracket ${n}.`);
    }
    return G(r,l,q,graphOf(c),[
      [graphOf({...c,h:-h}),"That reflects the graph across the y-axis."],
      [graphOf({...c,k:-k}),"That reflects the graph across the x-axis."],
      [graphOf(par?{...c,a:-a}:{...c,a:a-1,b:b-1}),par?"That parabola opens in the opposite direction.":"That circle has a radius one too small."],
      [graphOf(par?{...c,vertical:!vertical}:{...c,a:a+1,b:b+1}),par?"That axis is perpendicular to the required one.":"That radius counts one extra interval."]
    ],why);
  }
  if(["radius","diameter","square","major","minor"].includes(t)){
    const n=t==="minor"?b:a, other=t==="minor"?a:b;
    const value=t==="square"?a*a:t==="radius"?a:2*n;
    const candidates:[number,string][]=[
      [n,"That uses the distance from the center."],[2*n,"That gives the full span."],
      [n*n,"That uses a squared distance."],[n/2,"That halves the distance from the center."],
      [4*n,"That doubles the full span."],[4*n*n,"That squares the full span."]];
    if(!circle)candidates.push([2*other,"That measures the other axis."],[other,"That gives half the other axis."]);
    return bq(r,l,q,value,imp,candidates,why,d=>[value+d,`That is ${Math.abs(d)} too ${d>0?"large":"small"}. Check the distance before ${t==="square"?"squaring it":t==="radius"?"taking the radius":"doubling it"}.`],pic);
  }
  const answer=response(c,t,p), errors=slips(c,t,p);
  if(s==="missing"||s==="constant"){
    const n=expand(c,s,j).unknown;
    const show=(value:number,o:string)=>`M = ${imp(value)}, ${o}`;
    const choices:TC=errors.slice(0,2).map(([o,msg])=>[show(n,o),msg]);
    choices.push([show(n===0?2*a*a:-n,answer),n===0?"That omits both shifts.":"That reverses the sign of the missing term."],
      [show(n===0?-2*a*a:2*n,answer),n===0?"The squared shifts exactly balance the squared radius.":"That doubles the missing term."]);
    return P(r,l,q,show(n,answer),choices,why);
  }
  return P(r,l,q,answer,errors,why,pic?{pic}:{});
};
