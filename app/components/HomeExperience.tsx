"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { asset } from "../lib/assets";

const chapters = [
  { image: "front-three-quarter", label: "Venere", eyebrow: "01 / L’automobile", title: <>La forma italiana.<br/><em>Senza compromessi.</em></>, description: "V8 aspirato. Sei rapporti. Una nuova interpretazione della Gran Turismo.", href: "/venere/", action: "Scopri Venere", alt: "Venere, vista completa a tre quarti anteriore" },
  { image: "front-light", label: "Il design", eyebrow: "02 / Il dettaglio", title: <>Un’icona, vista<br/><em>con occhi nuovi.</em></>, description: "La ricerca di un equilibrio tra memoria, proporzioni e carattere.", href: "/venere/#design", action: "Esplora il design", alt: "Firma luminosa anteriore di Venere" },
  { image: "front-logo", label: "L’atelier", eyebrow: "03 / La materia", title: <>Automobili costruite<br/><em>attorno a te.</em></>, description: "Un dialogo diretto tra chi immagina e chi costruisce.", href: "/atelier/", action: "Entra nell’atelier", alt: "Scudo Unica sul cofano di Venere" },
];

const photo = (name: string) => asset(`/images/V3/web/${name}.webp`);

export default function HomeExperience() {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced, setReduced] = useState(false);
  const [hidden, setHidden] = useState(false);
  const playing = !paused && !reduced && !hidden;
  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const syncMotion = () => setReduced(media.matches);
    const syncVisibility = () => setHidden(document.hidden);
    syncMotion(); syncVisibility();
    media.addEventListener("change", syncMotion);
    document.addEventListener("visibilitychange", syncVisibility);
    return () => { media.removeEventListener("change", syncMotion); document.removeEventListener("visibilitychange", syncVisibility); };
  }, []);
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => setActive(value => (value + 1) % chapters.length), 7500);
    return () => window.clearTimeout(timer);
  }, [active, playing]);
  const chapter = chapters[active];

  return <div className="unica-home">
    <section className="maison-hero" aria-label="Unica Automobili" data-playing={playing} onFocusCapture={event => { if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(":focus-visible")) setPaused(true); }}>
      <div className="maison-hero-art" data-scene={active}>
        {chapters.map((item, index) => <img key={item.image} src={photo(item.image)} alt={active === index ? item.alt : ""} aria-hidden={active !== index} className={active === index ? "is-current" : ""} fetchPriority={index === 0 ? "high" : "auto"} loading="eager" width={2200} height={1228}/>)}
      </div>
      <div className="maison-hero-shade" aria-hidden="true"/>
      <div className="maison-hero-caption" aria-hidden="true"><span>UNICA / AUTOMOBILI</span><span>BERGAMO · ITALIA</span></div>
      <div className="maison-hero-content" key={active}>
        <p className="maison-label">{chapter.eyebrow}</p>
        <h1>{chapter.title}</h1>
        <p className="maison-description">{chapter.description}</p>
        <Link className="maison-action" href={chapter.href}>{chapter.action}<span aria-hidden="true">↗</span></Link>
      </div>
      <div className="maison-hero-rail">
        <a className="maison-discover" href="#vision"><span aria-hidden="true">↓</span> Scopri Unica</a>
        <div className="maison-chapters" role="group" aria-label="Capitoli della presentazione">
          {chapters.map((item,index) => <button key={item.image} type="button" aria-pressed={active===index} onClick={()=>setActive(index)}><span>0{index+1}</span><strong>{item.label}</strong></button>)}
        </div>
        <div className="maison-playback"><span className="maison-counter" aria-hidden="true">0{active+1} <i/> 03</span>{!reduced && <button className="maison-play" type="button" onClick={()=>setPaused(value=>!value)} aria-label={paused ? "Riproduci presentazione" : "Metti in pausa la presentazione"}><span aria-hidden="true">{paused ? "▷" : "Ⅱ"}</span></button>}</div>
      </div>
    </section>

    <section className="maison-manifesto" id="vision">
      <div className="maison-margin" data-reveal><p className="maison-label">01 / Il manifesto</p><span>Carrozzeria contemporanea<br/>Bergamo, Italia</span></div>
      <div data-reveal>
        <h2>Le grandi automobili<br className="maison-desktop-break"/> non si limitano a muoversi.<br/><em>Muovono qualcosa.</em></h2>
        <div className="maison-manifesto-foot">
          <p>Unica Automobili nasce dal sogno condiviso di tre ragazzi e da una passione che non ha mai accettato automobili anonime. Reinterpretiamo meccaniche straordinarie per trasformarle in qualcosa di personale, irripetibile, davvero unico.</p>
          <Link className="maison-inline" href="/chi-siamo/">La nostra storia <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>

    <section className="maison-collection" id="collezione">
      <div className="maison-section-heading" data-reveal><p className="maison-label">02 / La collezione</p><h2>Due anime.<br/><em>Una firma.</em></h2></div>
      <div className="maison-models">
        <article className="maison-model maison-model-venere" data-reveal>
          <Link className="maison-model-photo" href="/venere/" aria-label="Scopri Venere"><img src={photo("side")} alt="Profilo completo di Venere" loading="lazy" width={2200} height={1228}/><span className="maison-photo-index">01 / VENERE</span></Link>
          <div className="maison-model-info"><div><p className="maison-label">Grand Tourer / V8 aspirato</p><img className="maison-wordmark" src={asset("/images/venere-wordmark.png")} alt="Venere" loading="lazy"/><p>Una nuova libertà. Sei rapporti, tre pedali.</p></div><Link className="maison-round" href="/venere/" aria-label="Esplora Venere">↗</Link></div>
        </article>
        <article className="maison-model maison-model-breadvan" data-reveal>
          <Link className="maison-model-photo" href="/breadvan/" aria-label="Scopri il progetto Breadvan"><img src={asset("/images/breadvan-preview.png")} alt="Progetto Breadvan coperto da un telo" loading="lazy"/><span className="maison-photo-index">02 / BREADVAN</span></Link>
          <div className="maison-model-info"><div><p className="maison-label">V12 / In sviluppo</p><img className="maison-wordmark" src={asset("/images/breadvan-wordmark.png")} alt="Breadvan" loading="lazy"/><p>Una leggenda ribelle. Un nuovo capitolo.</p></div><Link className="maison-round" href="/breadvan/" aria-label="Esplora Breadvan">↗</Link></div>
        </article>
      </div>
    </section>

    <section className="maison-personal" data-reveal>
      <div className="maison-personal-copy"><p className="maison-label">03 / Su misura</p><h2>Una Venere.<br/><em>La tua.</em></h2><p>Colori, finiture e dettagli cambiano il modo in cui un’automobile racconta chi la guida. Inizia a immaginare la tua interpretazione.</p><Link className="maison-action" href="/configuratore/">Configura Venere <span aria-hidden="true">↗</span></Link></div>
      <div className="maison-personal-art"><img src={photo("rear-three-quarter")} alt="Venere a tre quarti posteriore" loading="lazy" width={2200} height={1228}/><span>VENERE / ATELIER</span></div>
    </section>

    <section className="maison-craft">
      <img src={photo("front-logo")} alt="Dettaglio dello scudo Unica sul cofano" loading="lazy" width={2200} height={1228}/>
      <div className="maison-craft-shade"/>
      <div className="maison-craft-copy" data-reveal><p className="maison-label">04 / L’atelier</p><h2>Dove l’idea<br/>diventa <em>materia.</em></h2><p>Il cliente non osserva il progetto da lontano: entra nell’atelier, incontra chi costruisce la sua automobile e può seguirne ogni passaggio.</p><Link className="maison-action" href="/atelier/">Vivi l’atelier <span aria-hidden="true">↗</span></Link></div>
      <span className="maison-craft-note">DESIGN / ENGINEERING / COACHBUILDING</span>
    </section>
  </div>;
}
