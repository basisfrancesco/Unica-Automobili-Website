import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "../lib/assets";
import VenereTransformation from "../components/VenereTransformation";
import VenereDesignStudy from "../components/VenereDesignStudy";
import ColourStudio from "../components/ColourStudio";
import Enquiry from "../components/Enquiry";
import HorizontalGallery, { type GalleryItem } from "../components/HorizontalGallery";
import { MaskLines, ScrollVar, ScrollWords } from "../components/Motion";
import "./venere-experience.css";
import "./venere-page.css";

export const metadata: Metadata = {
  title: "Venere",
  description: "La reinterpretazione italiana della GranTurismo: proporzioni da barchetta, V8 aspirato 4.7 e sei rapporti manuali.",
};

const editorial = (name: string) => asset(`/images/V3/editorial/${name}-1280.webp`);
const editorialSet = (name: string) => [640, 1280, 2560].map(width => `${asset(`/images/V3/editorial/${name}-${width}.webp`)} ${width}w`).join(", ");

const gallery: GalleryItem[] = [
  { src: editorial("coast-front"), srcSet: editorialSet("coast-front"), ratio: 1280 / 2293, alt: "Il frontale della Venere blu sulla spiaggia", caption: "Il frontale", note: "Muso basso, firma luminosa sottile." },
  { src: editorial("coast-wheel"), srcSet: editorialSet("coast-wheel"), ratio: 1280 / 714, alt: "Cerchio e scarichi laterali della Venere blu", caption: "Materia e funzione", note: "Scarichi laterali integrati nella fiancata." },
  { src: editorial("coast-rear"), srcSet: editorialSet("coast-rear"), ratio: 1280 / 2293, alt: "La coda della Venere blu", caption: "La coda", note: "Fanali circolari, volumi raccolti." },
  { src: editorial("atelier-light"), srcSet: editorialSet("atelier-light"), ratio: 1, alt: "La firma luminosa anteriore della Venere bronzo", caption: "La luce", note: "Un solo tratto, dal faro alla presa d’aria." },
  { src: editorial("atelier-exhaust"), srcSet: editorialSet("atelier-exhaust"), ratio: 1, alt: "Scarichi laterali e fiancata della Venere bronzo", caption: "Lo scarico", note: "Il suono del V8 esce dove nasce la forma." },
  { src: editorial("atelier-wheel"), srcSet: editorialSet("atelier-wheel"), ratio: 1, alt: "Il cerchio della Venere bronzo", caption: "Il cerchio", note: "Cinque razze, disegno essenziale." },
];

const specs = [
  ["Motore", "4.7", "litri · V8 aspirato", "Il cuore della GranTurismo, conservato per il suo carattere e la sua voce."],
  ["Cambio", "6", "rapporti · manuale", "Una trasmissione transaxle ripensata per il comando manuale. Tre pedali."],
  ["Carrozzeria", "Barchetta", "due posti · passo accorciato", "Abitacolo arretrato, cofano disteso, nessun tetto tra te e la strada."],
  ["Base", "GranTurismo", "Maserati", "Una meccanica straordinaria, reinterpretata da Unica a Bergamo."],
];

export default function VenerePage() {
  return <main className="v-story venere-cinema vp">
    <ScrollVar as="section" mode="exit" className="vp-hero" aria-labelledby="venere-heading">
      <div className="vp-hero-media" style={{ transform: "translate3d(0, calc(var(--p, 0) * 20vh), 0) scale(calc(1.02 + var(--p, 0) * .08))" }}>
        <img src={asset("/images/V3/editorial/coast-1280.webp")} srcSet={editorialSet("coast")} sizes="100vw" alt="Venere blu, vista a tre quarti anteriore sulla costa" fetchPriority="high" />
      </div>
      <div className="vp-hero-shade" aria-hidden="true" />
      <div className="vp-hero-meta" aria-hidden="true"><span>Progetto 01 · Gran Turismo</span><span>Unica Automobili · Bergamo</span></div>
      <div className="vp-hero-title" style={{ opacity: "calc(1 - var(--p, 0) * 1.6)" }}>
        <h1 id="venere-heading"><img src={asset("/images/venere-wordmark.png")} alt="Venere" width={2172} height={724} /></h1>
        <p className="vp-hero-tagline"><MaskLines lines={[<em key="t">La forma del desiderio.</em>]} delay={500} /></p>
      </div>
      <div className="vp-hero-foot">
        <dl>
          <div><dt>Motore</dt><dd>V8 4.7 aspirato</dd></div>
          <div><dt>Cambio</dt><dd>Manuale, 6 rapporti</dd></div>
          <div><dt>Carrozzeria</dt><dd>Barchetta due posti</dd></div>
        </dl>
        <Link className="u-button" href="/configuratore/">Configura la tua <span aria-hidden="true">↗</span></Link>
      </div>
    </ScrollVar>

    <section className="vp-intro" id="essenza" aria-label="L’essenza">
      <div data-reveal><p className="u-kicker">L’essenza</p></div>
      <div>
        <ScrollWords className="vp-intro-text" text="Venere nasce dalla Maserati GranTurismo. Ne conserva il V8 aspirato e ne ripensa ogni proporzione," accent="per restituire alla guida la sua forma più pura." />
        <div className="vp-intro-foot" data-reveal>
          <p className="u-body">Cofano disteso, abitacolo arretrato, passo accorciato. Dalla prima linea all’ultimo dettaglio, ogni elemento appartiene alla stessa idea: un’automobile da guidare, non da guardare passare.</p>
          <a className="u-link" href="#design">Il disegno <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </section>

    <section className="vx-design vp-design" id="design" aria-labelledby="vx-design-title">
      <div className="vp-section-head">
        <div data-reveal><p className="u-kicker">Design</p><h2 id="vx-design-title" className="u-h2" style={{ marginTop: 24 }}>L’equilibrio<br /><em>delle forme.</em></h2></div>
        <p className="u-body" data-reveal>Tocca i punti sulla vettura per scoprire le tre scelte che definiscono la silhouette di Venere.</p>
      </div>
      <VenereDesignStudy />
    </section>

    <HorizontalGallery id="dettagli" items={gallery} heading={<div><p className="u-kicker">Da vicino</p><h2 className="u-h2" style={{ marginTop: 20 }}>Nulla di <em>superfluo.</em></h2></div>} />

    <VenereTransformation />

    <section className="vp-mechanics" id="meccanica" aria-labelledby="vp-mechanics-title">
      <div className="vp-section-head">
        <div data-reveal><p className="u-kicker">Meccanica</p><h2 id="vp-mechanics-title" className="u-h2" style={{ marginTop: 24 }}>Il piacere<br /><em>di guidare.</em></h2></div>
        <p className="u-body" data-reveal>Il carattere del V8 aspirato, una trasmissione ripensata per il comando manuale, un rapporto diretto con l’automobile. Nessun filtro tra chi guida e la strada.</p>
      </div>
      <dl className="vp-specs">
        {specs.map(([label, value, unit, text]) => <div key={label} data-reveal><dt className="u-index">{label}</dt><dd><strong>{value}</strong><span>{unit}</span></dd><p>{text}</p></div>)}
      </dl>
      <div className="vp-tech">
        <figure data-reveal><img src={asset("/images/venere/technical/engine.png")} alt="Il motore V8 4.7 della GranTurismo" loading="lazy" /><figcaption><span className="u-index">A</span>V8 aspirato, 4.7 litri</figcaption></figure>
        <figure data-reveal><img src={asset("/images/venere/technical/gearbox.png")} alt="Il pomello del cambio manuale a sei rapporti" loading="lazy" /><figcaption><span className="u-index">B</span>Cambio manuale a griglia</figcaption></figure>
      </div>
    </section>

    <ColourStudio />

    <ScrollVar as="section" className="vp-finale" aria-labelledby="vp-finale-title">
      <img src={editorial("atelier-finale")} srcSet={editorialSet("atelier-finale")} sizes="100vw" alt="Venere bronzo vista da dietro in officina" loading="lazy" style={{ transform: "translate3d(0, calc((var(--p, .5) - .5) * -10%), 0)" }} />
      <div className="vp-finale-copy">
        <div data-reveal><p className="u-kicker">Su misura</p><h2 id="vp-finale-title" className="u-h1" style={{ marginTop: 24 }}>Una Venere.<br /><em>La tua.</em></h2></div>
        <div data-reveal style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Link className="u-button is-solid" href="/configuratore/">Configura Venere <span aria-hidden="true">↗</span></Link>
          <a className="u-button" href="#contatti-venere">Parlane con noi <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </ScrollVar>

    <Enquiry id="contatti-venere" defaultInterest="Venere" title={<>La tua Venere<br /><em>inizia qui.</em></>} />
  </main>;
}
