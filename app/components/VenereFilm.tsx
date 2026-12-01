"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

export type FilmImage={src:string;alt:string;srcSet?:string};
export type FilmScene={label:string;title:string;text:string;images:FilmImage[];anchor?:string};

function SceneImages({scene,decorative=false}:{scene:FilmScene;decorative?:boolean}){
  return <div className={`vc-composition ${scene.images.length===2?"vc-pair":"vc-single"}`}>
    {scene.images.map(image=><div className="vc-photo" key={image.src}><img src={image.src} srcSet={image.srcSet} sizes={scene.images.length===2?"(max-width: 760px) 50vw, 45vw":"100vw"} alt={decorative?"":image.alt} loading="lazy" decoding="async"/></div>)}
  </div>;
}

const clamp=(n:number)=>Math.max(0,Math.min(1,n));

export default function VenereFilm({scenes}:{scenes:FilmScene[]}){
  const track=useRef<HTMLDivElement>(null);
  const stage=useRef<HTMLDivElement>(null);
  const layers=useRef<(HTMLDivElement|null)[]>([]);
  const progress=useRef<HTMLSpanElement>(null);
  const [enabled,setEnabled]=useState(false);
  const [active,setActive]=useState(0);

  useEffect(()=>{
    const media=window.matchMedia("(min-width: 820px) and (min-height: 640px) and (prefers-reduced-motion: no-preference)");
    const sync=()=>setEnabled(media.matches&&CSS.supports("position","sticky")&&CSS.supports("overflow","clip"));
    sync();
    media.addEventListener("change",sync);
    return()=>media.removeEventListener("change",sync);
  },[]);

  useEffect(()=>{
    if(!enabled)return;
    let pending=0;
    let previous=-1;
    const paint=()=>{
      pending=0;
      if(!track.current||!stage.current)return;
      const rect=track.current.getBoundingClientRect();
      const stageHeight=stage.current.getBoundingClientRect().height;
      const top=parseFloat(getComputedStyle(stage.current).top)||0;
      const p=clamp((top-rect.top)/Math.max(1,rect.height-stageHeight));
      const position=p*(scenes.length-1);
      const from=Math.floor(position),to=Math.min(from+1,scenes.length-1);
      const t=clamp((position-from-.25)/.5);
      const blend=t*t*(3-2*t);
      const ready=(index:number)=>!!layers.current[index]&&Array.from(layers.current[index]!.querySelectorAll("img")).every(image=>image.complete&&image.naturalWidth>0);
      // Keep the most recent decoded scene visible until the next is ready.
      let base=from;
      while(base>0&&!ready(base))base--;
      const incoming=ready(to);
      layers.current.forEach((layer,i)=>{
        if(layer)layer.style.opacity=String(i===base?1:i===to&&incoming?blend:0);
      });
      const next=incoming&&blend>=.5?to:base;
      if(next!==previous){previous=next;setActive(next);}
      if(progress.current)progress.current.style.transform=`scaleX(${p})`;
    };
    const schedule=()=>{if(!pending)pending=requestAnimationFrame(paint);};
    const resize=typeof ResizeObserver==="undefined"?null:new ResizeObserver(schedule);
    if(track.current)resize?.observe(track.current);
    const photos=Array.from(stage.current?.querySelectorAll("img")??[]);
    photos.forEach(photo=>photo.addEventListener("load",schedule));
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    window.addEventListener("pageshow",schedule);
    paint();
    return()=>{
      resize?.disconnect();
      photos.forEach(photo=>photo.removeEventListener("load",schedule));
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      window.removeEventListener("pageshow",schedule);
      if(pending)cancelAnimationFrame(pending);
    };
  },[enabled,scenes.length]);

  const current=scenes[active];
  return <div className="vc-film" data-enhanced={enabled}>
    {enabled&&<div className="vc-track" ref={track} style={{"--vc-steps":scenes.length-1} as CSSProperties} aria-hidden="true">
      {scenes.map((scene,i)=>scene.anchor&&<span key={scene.anchor} className="vc-anchor" id={scene.anchor} style={{"--vc-anchor-step":i} as CSSProperties}/>)}
      <div className="vc-screen" ref={stage}>
        <div className="vc-stage">
          {scenes.map((scene,i)=><div className="vc-layer" key={scene.label} ref={element=>{layers.current[i]=element;}} style={{opacity:i===0?1:0}}><SceneImages scene={scene} decorative/></div>)}
        </div>
        <div className="vc-film-caption">
          <div className="vc-index"><span>{String(active+1).padStart(2,"0")} / {String(scenes.length).padStart(2,"0")}</span><div className="vc-progress"><span ref={progress}/></div><span>{current.label}</span></div>
          <div className="vc-film-copy" key={active}><h3>{current.title}</h3><p>{current.text}</p></div>
          <span className="vc-hint">Scorri <span>↓</span></span>
        </div>
      </div>
    </div>}
    <div className="vc-linear">
      {scenes.map(scene=><figure key={scene.label} id={enabled?undefined:scene.anchor}>
        <SceneImages scene={scene}/>
        <figcaption><div><span className="vc-label">{scene.label}</span><h3>{scene.title}</h3></div><p>{scene.text}</p></figcaption>
      </figure>)}
    </div>
  </div>;
}
