"use client";

import { useState } from "react";

type View = {image:string; alt:string; label:string; title:string; text:string};

export default function ModelGallery({id, views, detail=false}: {id:string;views:View[];detail?:boolean}) {
  const [active,setActive]=useState(0);
  const current=views[active];
  const move=(delta:number)=>setActive(value=>(value+delta+views.length)%views.length);
  return <div className={`model-gallery${detail?" model-gallery-detail":""}`} aria-label={detail?"Dettagli della Venere":"Prospettive della Venere"}>
    <div className="mg-stage" id={`${id}-image`}>
      {views.map((view,i)=><img key={view.image} className={active===i?"mg-active":""} src={view.image} alt={active===i?view.alt:""} aria-hidden={active!==i} loading="lazy" decoding="async"/>)}
      <div className="mg-count" aria-hidden="true">{String(active+1).padStart(2,"0")} <span/> {String(views.length).padStart(2,"0")}</div>
      <button type="button" className="mg-prev" onClick={()=>move(-1)} aria-label="Immagine precedente">‹</button>
      <button type="button" className="mg-next" onClick={()=>move(1)} aria-label="Immagine successiva">›</button>
    </div>
    <div className="mg-controls" role="group" aria-label="Seleziona immagine">
      {views.map((view,i)=><button type="button" key={view.image} aria-pressed={i===active} aria-controls={`${id}-image`} onClick={()=>setActive(i)}>{view.label}</button>)}
    </div>
    <div className="mg-caption" aria-live="polite" aria-atomic="true" key={active}><h3>{current.title}</h3><p>{current.text}</p></div>
  </div>;
}
