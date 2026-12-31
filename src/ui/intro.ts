// The introduction as a page to read: paragraphs, lists, framed parts (example, mistake, check, summary) and pictures.
import type { IntroPart } from "../math/course";
import { countPic } from "../render/art-count";
import { rich } from "./math-text";

/** The lines of a text: "1. " and "- " at the start of neighboring lines make one list, every other line is a paragraph. */
function lines(text: string): string {
  let out = "", list = "";
  const end = () => { if (list) out += `</${list}>`; list = ""; };
  for (const l of text.split("\n")) {
    const m = /^(\d+\.|-) (.+)$/.exec(l), tag = m ? (m[1] === "-" ? "ul" : "ol") : "";
    if (tag !== list) { end(); if (tag) out += `<${tag}>`; list = tag; }
    if (l) out += m ? `<li>${rich(m[2])}</li>` : `<p>${rich(l)}</p>`;
  }
  end();
  return out;
}

export const introHtml = (parts: IntroPart[]): string => parts.map((p) => {
  const body = `<h3>${rich(p.heading)}</h3>${p.pic ? `<div class="qz-pic">${countPic(p.pic)}</div>` : ""}${lines(p.text)}`;
  return p.kind ? `<section class="qz-part ${p.kind}">${body}</section>` : body;
}).join("");
