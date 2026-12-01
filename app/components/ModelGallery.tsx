"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";

type View = {image:string; alt:string; label:string; title:string; text:string};

const clamp = (value:number) => Math.max(0,Math.min(1,value));

export default function ModelGallery({id, views, detail=false}: {id:string;views:View[];detail?:boolean}) {
  const track = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const layers = useRef<(HTMLImageElement|null)[]>([]);
  const progressBar = useRef<HTMLSpanElement>(null);
  const [enhanced,setEnhanced] = useState(false);
  const [active,setActive] = useState(0);
  const current = views[active];

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce), (max-height: 560px)");
    const sync = () => setEnhanced(views.length > 1 && !media.matches && CSS.supports("position","sticky"));
    sync();
    media.addEventListener("change",sync);
    return () => media.removeEventListener("change",sync);
  },[views.length]);

  useEffect(() => {
    if (!enhanced) return;
    let frame = 0;
    let previous = -1;
    const update = () => {
      frame = 0;
      if (!track.current || !stage.current) return;
      const rect = track.current.getBoundingClientRect();
      const stageHeight = stage.current.getBoundingClientRect().height;
      const top = Number.parseFloat(window.getComputedStyle(stage.current).top) || 0;
      const travel = Math.max(1,rect.height-stageHeight);
      const progress = clamp((top-rect.top)/travel);
      const position = progress*(views.length-1);
      const from = Math.floor(position);
      const to = Math.min(views.length-1,from+1);
      // A settled image at either end; blend only around each transition.
      const mix = clamp((position-from-.32)/.36);
      layers.current.forEach((layer,index) => {
        if (!layer) return;
        // Incoming image overlays the fully opaque outgoing photograph.
        layer.style.opacity = String(index===from?1:index===to?mix:0);
      });
      const next = Math.min(views.length-1,Math.round(position));
      if (next!==previous) { previous=next; setActive(next); }
      if (progressBar.current) progressBar.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => { if (!frame) frame=window.requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll",schedule,{passive:true});
    window.addEventListener("resize",schedule,{passive:true});
    window.addEventListener("pageshow",schedule);
    const resize = typeof ResizeObserver !== "undefined" ? new ResizeObserver(schedule) : null;
    if (track.current) resize?.observe(track.current);
    if (stage.current) resize?.observe(stage.current);
    return () => {
      window.removeEventListener("scroll",schedule);
      window.removeEventListener("resize",schedule);
      window.removeEventListener("pageshow",schedule);
      resize?.disconnect();
      if (frame) window.cancelAnimationFrame(frame);
    };
  },[enhanced,views.length]);

  return <div id={id} className={`model-gallery${detail?" model-gallery-detail":""}`} data-scroll-enhanced={enhanced} aria-label={detail?"Dettagli della Venere":"Prospettive della Venere"}>
    <div className="mg-track" ref={track} style={{"--mg-steps":Math.max(0,views.length-1)} as CSSProperties} aria-hidden="true">
      <div className="mg-sticky" ref={stage}>
        <div className="mg-stage">
          {views.map((view,i)=><img key={view.image} ref={element=>{layers.current[i]=element;}} src={view.image} alt="" loading="lazy" decoding="async" style={{opacity:i===0?1:0}}/>)}
          <div className="mg-count">{String(active+1).padStart(2,"0")} <span/> {String(views.length).padStart(2,"0")}</div>
        </div>
        <div className="mg-scroll-index">
          {views.map((view,i)=><span key={view.image} className={i===active?"mg-current":""}>{view.label}</span>)}
          <span className="mg-scroll-hint">Scorri <span>↓</span></span>
          <div className="mg-progress"><span ref={progressBar}/></div>
        </div>
        <div className="mg-caption" key={active}><h3>{current.title}</h3><p>{current.text}</p></div>
      </div>
    </div>
    <div className="mg-linear">
      {views.map(view=><figure key={view.image}>
        <img src={view.image} alt={view.alt} loading="lazy" decoding="async"/>
        <figcaption><p className="ed-label">{view.label}</p><h3>{view.title}</h3><p>{view.text}</p></figcaption>
      </figure>)}
    </div>
  </div>;
}
