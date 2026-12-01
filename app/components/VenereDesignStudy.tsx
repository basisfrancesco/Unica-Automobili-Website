"use client";

import {useEffect,useLayoutEffect,useRef,useState,type CSSProperties,type KeyboardEvent} from "react";
import {asset} from "../lib/assets";

const points=[
  {id:"front",label:"Il frontale",title:"Una linea essenziale.",text:"Un muso basso e raccolto, modellato intorno alla presa d’aria e alla firma luminosa.",x:15,y:60,cardX:"4%"},
  {id:"cockpit",label:"La barchetta",title:"Il centro dell’esperienza.",text:"L’abitacolo arretrato e l’apertura della barchetta definiscono le proporzioni dell’intera vettura.",x:61,y:38,cardX:"65%"},
  {id:"exhaust",label:"La fiancata",title:"La funzione diventa forma.",text:"Gli scarichi laterali sono parte del disegno. Materia, tecnica e silhouette convergono in un unico gesto.",x:38,y:64,cardX:"31%"},
] as const;

export default function VenereDesignStudy(){
  const [active,setActive]=useState<number|null>(0);
  const point=active===null?null:points[active];
  const root=useRef<HTMLDivElement>(null);
  const stage=useRef<HTMLDivElement>(null);
  const card=useRef<HTMLDivElement>(null);
  const connector=useRef<SVGPathElement>(null);
  const pins=useRef<(HTMLButtonElement|null)[]>([]);
  const lastTrigger=useRef<HTMLButtonElement|null>(null);

  // The connecting line is measured in the same coordinate system as the image.
  // It therefore stays aligned even when the viewport or popup dimensions change.
  useLayoutEffect(()=>{
    if(active===null||!point||!stage.current||!card.current)return;
    const sync=()=>{
      const frame=stage.current?.getBoundingClientRect();
      const bounds=card.current?.getBoundingClientRect();
      if(!frame||!bounds||!connector.current||frame.width===0||frame.height===0)return;
      const startX=point.x*10,startY=point.y*5.5818;
      const localX= Math.max(bounds.left+18,Math.min(bounds.right-18,frame.left+frame.width*point.x/100));
      const endX=(localX-frame.left)/frame.width*1000;
      const endY=(bounds.bottom-frame.top)/frame.height*558.18;
      const elbowY=endY+Math.max(8,Math.min(22,(startY-endY)*.45));
      connector.current.setAttribute("d",`M ${startX} ${startY} L ${startX} ${elbowY} L ${endX} ${endY}`);
    };
    sync();
    const observer=typeof ResizeObserver==="undefined"?null:new ResizeObserver(sync);
    observer?.observe(stage.current);
    observer?.observe(card.current);
    window.addEventListener("resize",sync,{passive:true});
    return()=>{observer?.disconnect();window.removeEventListener("resize",sync);};
  },[active,point]);

  useEffect(()=>{
    const node=stage.current;
    if(!node)return;
    const observer=typeof IntersectionObserver==="undefined"?null:new IntersectionObserver(entries=>{
      if(entries.some(entry=>entry.isIntersecting)){node.dataset.vxVisible="true";observer?.disconnect();}
    },{threshold:.18});
    if(observer)observer.observe(node);else node.dataset.vxVisible="true";
    const media=window.matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame=0,x=50,y=40;
    const paint=()=>{
      frame=0;
      node.style.setProperty("--vx-light-x",`${x}%`);
      node.style.setProperty("--vx-light-y",`${y}%`);
    };
    const move=(event:PointerEvent)=>{
      if(!media.matches||event.pointerType!=="mouse")return;
      const rect=node.getBoundingClientRect();
      if(!rect.width||!rect.height)return;
      x=Math.max(0,Math.min(100,(event.clientX-rect.left)/rect.width*100));
      y=Math.max(0,Math.min(100,(event.clientY-rect.top)/rect.height*100));
      if(!frame)frame=requestAnimationFrame(paint);
    };
    const reset=()=>{
      if(frame)cancelAnimationFrame(frame);
      frame=0;
      node.style.removeProperty("--vx-light-x");
      node.style.removeProperty("--vx-light-y");
    };
    node.addEventListener("pointermove",move,{passive:true});
    node.addEventListener("pointerleave",reset);
    media.addEventListener("change",reset);
    return()=>{
      observer?.disconnect();
      reset();
      node.removeEventListener("pointermove",move);
      node.removeEventListener("pointerleave",reset);
      media.removeEventListener("change",reset);
    };
  },[]);

  const close=()=>{
    if(active!==null&&card.current?.contains(document.activeElement)){
      (lastTrigger.current??pins.current[active])?.focus({preventScroll:true});
    }
    setActive(null);
  };
  const keydown=(event:KeyboardEvent<HTMLDivElement>)=>{
    if(event.key==="Escape"&&active!==null){event.preventDefault();close();}
  };

  return <div className="vx-study" ref={root} onKeyDown={keydown}>
    <div className="vx-study-stage" ref={stage}>
      <div className="vx-study-visual">
        <img src={asset("/images/V3/web/side.webp")} width={2200} height={1228} alt="Profilo laterale di Venere" loading="lazy" decoding="async"/>
        <div className="vx-study-light" aria-hidden="true"/>
        <svg className="vx-drawing" viewBox="0 0 1000 558.18" preserveAspectRatio="none" aria-hidden="true">
          <path className="vx-drawing-line" d="M239 374 V464 H769 V374 M229 464 H249 M759 464 H779" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke"/>
          {point&&<path key={point.id} ref={connector} className="vx-connector" fill="none" stroke="currentColor" strokeWidth="1" vectorEffect="non-scaling-stroke" pathLength="1"/>}
        </svg>
        {points.map((item,index)=><button type="button" className="vx-pin" key={item.id} ref={node=>{pins.current[index]=node;}}
          style={{left:`${item.x}%`,top:`${item.y}%`}}
          aria-label={item.label} aria-expanded={index===active} aria-controls={index===active?"vx-detail-popup":undefined}
          onPointerEnter={event=>{if(event.pointerType==="mouse"){lastTrigger.current=event.currentTarget;setActive(index);}}}
          onClick={event=>{lastTrigger.current=event.currentTarget;setActive(index);}}>
          <span aria-hidden="true">{String(index+1).padStart(2,"0")}</span>
        </button>)}
        <p className="vx-stage-label" aria-hidden="true">Studio delle proporzioni</p>
      </div>
      {point&&<div className="vx-popup" ref={card} id="vx-detail-popup" style={{"--vx-card-x":point.cardX} as CSSProperties}>
        <button type="button" className="vx-popup-close" onClick={close} aria-label="Chiudi dettaglio">×</button>
        <div className="vx-popup-content" key={point.id} aria-live="polite" aria-atomic="true">
          <p className="vx-popup-kicker"><span>{String((active??0)+1).padStart(2,"0")}</span>{point.label}</p>
          <h3>{point.title}</h3>
          <p className="vx-popup-description">{point.text}</p>
        </div>
      </div>}
      {!point&&<div className="vx-mobile-hint">Tocca un punto per scoprirne il dettaglio.</div>}
    </div>
    <div className="vx-study-controls">
      <div className="vx-study-tabs" role="group" aria-label="Esplora il design">
        {points.map((item,index)=><button type="button" key={item.id} aria-expanded={index===active} aria-controls={index===active?"vx-detail-popup":undefined}
          onPointerEnter={event=>{if(event.pointerType==="mouse"){lastTrigger.current=event.currentTarget;setActive(index);}}}
          onClick={event=>{lastTrigger.current=event.currentTarget;setActive(index);}}>
          <span aria-hidden="true">{String(index+1).padStart(2,"0")}</span>{item.label}
        </button>)}
      </div>
      <p className="vx-study-hint">Esplora i punti sulla carrozzeria</p>
    </div>
  </div>;
}
