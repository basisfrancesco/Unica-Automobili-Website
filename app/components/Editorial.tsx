import type { ReactNode } from "react";
import Link from "next/link";
import { asset } from "../lib/assets";

export const vPhoto = (name: string) => asset(`/images/V3/web/${name}.webp`);

type Photo = { image: string; alt: string; position?: string; contain?: boolean };
type HeroProps = Photo & { label: string; title: ReactNode; description: ReactNode; chapter: string; next: string; wordmark?: string };

export function EditorialHero({image, alt, position, contain, label, title, description, chapter, next, wordmark}: HeroProps) {
  return <section className={`ed-hero${contain ? " ed-hero-contained" : ""}`}>
    <div className="ed-hero-media"><img src={image} alt={alt} style={{objectPosition:position}} fetchPriority="high"/></div>
    <div className="ed-hero-veil" aria-hidden="true"/>
    <div className="ed-hero-top" aria-hidden="true"><span>UNICA / AUTOMOBILI</span><span>BERGAMO · ITALIA</span></div>
    <div className="ed-hero-content"><p className="ed-label">{label}</p><h1>{wordmark ? <img className="ed-hero-wordmark" src={wordmark} alt={typeof title === "string" ? title : alt}/> : title}</h1><p className="ed-hero-description">{description}</p></div>
    <div className="ed-hero-bottom"><a href={next}>Scopri <span aria-hidden="true">↓</span></a><span>{chapter}</span></div>
  </section>;
}

export function EditorialIntro({id, label, title, children}: {id?: string; label: string; title: ReactNode; children?: ReactNode}) {
  return <section className="ed-intro" id={id}><div className="ed-margin" data-reveal><p className="ed-label">{label}</p><span>UNICA / AUTOMOBILI</span></div><div data-reveal><h2>{title}</h2>{children && <div className="ed-intro-body">{children}</div>}</div></section>;
}

export function EditorialScene({image, alt, position, contain, label, title, children, align="left", id}: Photo & {id?: string;label: string; title: ReactNode; children?:ReactNode; align?: "left"|"right"}) {
  return <section id={id} className={`ed-scene ed-scene-${align}${contain ? " ed-scene-contained" : ""}`}>
    <img src={image} alt={alt} style={{objectPosition:position}} loading="lazy"/>
    <div className="ed-scene-veil" aria-hidden="true"/>
    <div className="ed-scene-copy" data-reveal><p className="ed-label">{label}</p><h2>{title}</h2>{children && <div className="ed-scene-body">{children}</div>}</div>
    <span className="ed-scene-mark" aria-hidden="true">UNICA / AUTOMOBILI</span>
  </section>;
}

export function EditorialCTA({label,title,description,href,action}: {label:string;title:ReactNode;description?:string;href:string;action:string}) {
  return <section className="ed-cta" data-reveal><p className="ed-label">{label}</p><div><h2>{title}</h2>{description && <p>{description}</p>}</div>{href.startsWith("mailto:") ? <a className="maison-action" href={href}>{action}<span aria-hidden="true">↗</span></a> : <Link className="maison-action" href={href}>{action}<span aria-hidden="true">↗</span></Link>}</section>;
}
