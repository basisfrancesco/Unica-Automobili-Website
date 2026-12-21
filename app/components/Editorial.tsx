import type { ReactNode } from "react";
import Link from "next/link";
import { asset } from "../lib/assets";
import { MaskLines } from "./Motion";

export const vPhoto = (name: string) => asset(`/images/V3/web/${name}.webp`);

type Photo = { image: string; alt: string; position?: string; contain?: boolean };
type HeroProps = Photo & { label: string; title: ReactNode[]; description: ReactNode; chapter: string; next: string; wordmark?: string; wordmarkAlt?: string };

export function EditorialHero({ image, alt, position, contain, label, title, description, chapter, next, wordmark, wordmarkAlt }: HeroProps) {
  return <section className={`ed-hero${contain ? " ed-hero-contained" : ""}`}>
    <div className="ed-hero-media"><img src={image} alt={alt} style={{ objectPosition: position }} fetchPriority="high" /></div>
    <div className="ed-hero-veil" aria-hidden="true" />
    <div className="ed-hero-content">
      <p className="u-kicker">{label}</p>
      <h1>{wordmark ? <img className="ed-hero-wordmark" src={wordmark} alt={wordmarkAlt ?? ""} /> : <MaskLines lines={title} delay={200} />}</h1>
      <p className="ed-hero-description">{description}</p>
    </div>
    <div className="ed-hero-bottom"><a href={next}>Scorri <span aria-hidden="true">↓</span></a><span>{chapter}</span></div>
  </section>;
}

export function EditorialIntro({ id, label, title, children }: { id?: string; label: string; title: ReactNode; children?: ReactNode }) {
  return <section className="ed-intro" id={id}>
    <div data-reveal><p className="u-kicker">{label}</p></div>
    <div data-reveal><h2>{title}</h2>{children && <div className="ed-intro-body">{children}</div>}</div>
  </section>;
}

export function EditorialStatement({ label, title, children }: { label: string; title: ReactNode; children?: ReactNode }) {
  return <section className="ed-statement u-light" data-reveal>
    <p className="u-kicker no-rule">{label}</p>
    <h2 className="u-h2">{title}</h2>
    {children && <p>{children}</p>}
  </section>;
}

export function EditorialSplit({ image, alt, label, title, children, reverse = false }: Photo & { label: string; title: ReactNode; children?: ReactNode; reverse?: boolean }) {
  const figure = <figure><img src={image} alt={alt} loading="lazy" /></figure>;
  return <section className="ed-split">
    {!reverse && figure}
    <div data-reveal><p className="u-kicker">{label}</p><h2 className="u-h2">{title}</h2>{children && <div className="u-body">{children}</div>}</div>
    {reverse && figure}
  </section>;
}

export function EditorialCTA({ label, title, description, href, action }: { label: string; title: ReactNode; description?: string; href: string; action: string }) {
  const button = href.startsWith("mailto:")
    ? <a className="u-button is-solid" href={href}>{action}<span aria-hidden="true">↗</span></a>
    : <Link className="u-button is-solid" href={href}>{action}<span aria-hidden="true">↗</span></Link>;
  return <section className="ed-cta" data-reveal>
    <p className="u-kicker">{label}</p>
    <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
    {button}
  </section>;
}
