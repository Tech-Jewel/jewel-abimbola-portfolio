import React, { useState, useEffect, useRef } from "react";
const h = React.createElement;
import { NAV } from "../data/content";

export default function Nav({light}){
  const [open,setOpen]=useState(false);
  const [cur,setCur]=useState(null);
  // Scroll-spy: the current section is the last one whose top has passed 40% of the viewport.
  useEffect(()=>{
    let t=0;
    const f=()=>{t=0;
      const els=NAV.map(n=>document.getElementById(n.toLowerCase())).filter(Boolean);
      const atEnd=innerHeight+scrollY>=document.documentElement.scrollHeight-4;
      let a=null;
      els.forEach(e=>{if(e.getBoundingClientRect().top<=innerHeight*.4)a=e.id});
      if(atEnd&&els.length)a=els[els.length-1].id;
      setCur(a)};
    const on=()=>{if(!t)t=requestAnimationFrame(f)};
    f();addEventListener("scroll",on,{passive:true});addEventListener("resize",on);
    return()=>{removeEventListener("scroll",on);removeEventListener("resize",on);cancelAnimationFrame(t)}},[]);
  return h("nav",{className:(light?"light":"")+(open?" mopen":"")},
    h("a",{className:"logo",href:"#top",onClick:()=>setOpen(false)},h("b",null,"JA"),"Jewel Abimbola"),
    h("button",{className:"menu mono","aria-expanded":open,onClick:()=>setOpen(!open)},open?"Close":"Menu"),
    h("ul",{className:open?"open":""},NAV.map(t=>{const id=t.toLowerCase();
      return h("li",{key:t},h("a",{href:"#"+id,className:cur===id?"on":undefined,"aria-current":cur===id?"location":undefined,onClick:()=>setOpen(false)},t))})));
}
