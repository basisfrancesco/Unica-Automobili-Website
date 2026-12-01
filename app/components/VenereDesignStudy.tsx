"use client";

import {useState} from "react";
import {asset} from "../lib/assets";

const points=[
  {id:"front",label:"Il frontale",title:"Una linea essenziale.",text:"Un muso basso e raccolto, modellato intorno alla presa d’aria e alla firma luminosa.",x:15,y:60},
  {id:"cockpit",label:"La barchetta",title:"Il centro dell’esperienza.",text:"L’abitacolo arretrato e l’assenza del tetto esaltano le proporzioni della carrozzeria.",x:61,y:38},
  {id:"exhaust",label:"La fiancata",title:"La funzione diventa forma.",text:"Gli scarichi laterali sono integrati nella superficie, non aggiunti alla linea.",x:38,y:64},
] as const;

export default function VenereDesignStudy(){
  const [active,setActive]=useState(1);
  const point=points[active];
  return <div className="vx-study">
    <div className="vx-study-stage">
      <img src={asset("/images/V3/web/side.webp")} width={2200} height={1228} alt="Profilo laterale di Venere, con punti interattivi per frontale, abitacolo e scarichi" loading="lazy" decoding="async"/>
      <svg className="vx-drawing" viewBox="0 0 1000 558.18" preserveAspectRatio="none" aria-hidden="true">
        <path className="vx-drawing-line" d="M239 365 V464 H769 V365" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" pathLength="1"/>
        <path d="M229 464 H249 M759 464 H779" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke"/>
      </svg>
      {points.map((item,index)=><button type="button" className="vx-pin" key={item.id} style={{left:`${item.x}%`,top:`${item.y}%`}} aria-label={item.label} aria-pressed={index===active} onPointerEnter={event=>{if(event.pointerType==="mouse")setActive(index)}} onFocus={()=>setActive(index)} onClick={()=>setActive(index)}><span aria-hidden="true">{String(index+1).padStart(2,"0")}</span></button>)}
      <p className="vx-stage-label" aria-hidden="true">Studio delle proporzioni</p>
    </div>
    <div className="vx-study-controls">
      <div className="vx-study-tabs" role="group" aria-label="Esplora il design">
        {points.map((item,index)=><button type="button" key={item.id} aria-pressed={index===active} onPointerEnter={event=>{if(event.pointerType==="mouse")setActive(index)}} onFocus={()=>setActive(index)} onClick={()=>setActive(index)}><span aria-hidden="true">{String(index+1).padStart(2,"0")}</span>{item.label}</button>)}
      </div>
      <div className="vx-study-caption" aria-live="polite" aria-atomic="true" key={point.id}><h3>{point.title}</h3><p>{point.text}</p></div>
      <p className="vx-study-hint">Esplora i punti sulla carrozzeria</p>
    </div>
  </div>;
}
