"use client";

import { useEffect, useRef } from "react";

/** Pointer-guided depth, independent of scrolling and with no React rerenders. */
export default function VenereMotion(){
  const marker=useRef<HTMLSpanElement>(null);
  useEffect(()=>{
    const root=marker.current?.closest(".venere-cinema");
    if(!root)return;
    const media=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    const nodes=Array.from(root.querySelectorAll<HTMLElement>("[data-vc-motion]"));
    let pending=0;
    let active:HTMLElement|null=null;
    let x=0,y=0;
    const reset=(node:HTMLElement)=>{
      node.style.removeProperty("--vc-pointer-x");
      node.style.removeProperty("--vc-pointer-y");
      node.removeAttribute("data-vc-hover");
    };
    const clear=()=>{
      if(pending)window.cancelAnimationFrame(pending);
      pending=0;
      if(active)reset(active);
      active=null;
    };
    const paint=()=>{
      pending=0;
      if(!active||!media.matches)return;
      const rect=active.getBoundingClientRect();
      if(rect.width<=0||rect.height<=0)return;
      const strength=active.dataset.vcMotion==="hero"?13:9;
      const nx=Math.max(-.5,Math.min(.5,(x-rect.left)/rect.width-.5));
      const ny=Math.max(-.5,Math.min(.5,(y-rect.top)/rect.height-.5));
      active.style.setProperty("--vc-pointer-x",`${(-nx*strength).toFixed(2)}px`);
      active.style.setProperty("--vc-pointer-y",`${(-ny*strength).toFixed(2)}px`);
      active.dataset.vcHover="true";
    };
    const move=(event:PointerEvent)=>{
      if(!media.matches||event.pointerType!=="mouse")return;
      const node=event.currentTarget as HTMLElement;
      if(active!==node){clear();active=node;}
      x=event.clientX;y=event.clientY;
      if(!pending)pending=window.requestAnimationFrame(paint);
    };
    const leave=()=>clear();
    nodes.forEach(node=>{
      node.addEventListener("pointermove",move,{passive:true});
      node.addEventListener("pointerleave",leave);
      node.addEventListener("pointercancel",leave);
    });
    // Reset when the pointer leaves the tab, the device changes or motion is disabled.
    media.addEventListener("change",clear);
    window.addEventListener("blur",clear);
    return()=>{
      clear();
      nodes.forEach(node=>{
        node.removeEventListener("pointermove",move);
        node.removeEventListener("pointerleave",leave);
        node.removeEventListener("pointercancel",leave);
      });
      media.removeEventListener("change",clear);
      window.removeEventListener("blur",clear);
    };
  },[]);
  return <span ref={marker} hidden aria-hidden="true"/>;
}
