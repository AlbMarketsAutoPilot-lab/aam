// Each row runs from the two opening tasks through the challenge. The first
// word selects the evidence and the second selects what the student must infer.
import { skill } from "./conic09";

const par = skill("parabola"), circ = skill("circle");
export const first = {
  "9.1.1": par("general vertex","general axis","general opening",
    "general focus","general line","general distance",
    "general vertexAxis","general focalPair","general coefficient","scaled focalPair"),
  "9.1.2": par("plot opening","plot vertex","plot axis",
    "plot coefficient","plot equation","plot distance",
    "pair equation","focusPlot equation","plot focalPair","mirror equation"),
  "9.1.3": par("vertexFocus opening","vertexLine distance","vertexFocus equation",
    "vertexPoint coefficient","vertexLine equation","focal vertex",
    "vertexPoint equation","focal axis","vertexPoint focus","focal equation"),
  "9.1.4": par("standard vertex","plot vertex","general vertex",
    "focal vertex","pair vertex","standard vertexAxis",
    "scaled vertex","mirror vertex","focusPlot vertex","missing vertex"),
  "9.1.5": par("standard focus","standard line","vertexFocus line",
    "general focus","general line","vertexLine focus",
    "pair focus","scaled line","general focalPair","vertexPoint focalPair"),
  "9.1.6": par("standard axis","plot axis","vertexFocus axis",
    "general axis","pair axis","focal axis",
    "scaled axis","mirror axis","standard reflection","general reflection"),
  "9.1.7": par("standard graph","vertexFocus graph","vertexLine graph",
    "general graph","vertexPoint graph","standard opening",
    "scaled graph","general vertexAxis","vertexPoint focalPair","focal graph"),

  "9.2.1": circ("general center","general radius","general diameter",
    "general square","scaled center","general rightmost",
    "scaled diameter","scaled radius","general top","classify location"),
  "9.2.2": circ("radius equation","diameter equation","radius square",
    "centerPoint equation","ends center","ends square",
    "diagonal equation","oblique radius","diagonal square","oblique equation"),
  "9.2.3": circ("general center","general square","general equation",
    "scaled center","scaled equation","general radius",
    "scaled square","radical equation","scaled diameter","constant equation"),
  "9.2.4": circ("standard graph","radius graph","diameter graph",
    "general graph","ends graph","standard top",
    "centerPoint graph","radical graph","oblique graph","marked graph"),
  "9.2.5": circ("plot center","plot radius","plot equation",
    "plot diameter","edges equation","plot rightmost",
    "diamPlot center","diamPlot equation","plot top","obliquePlot equation"),
};
