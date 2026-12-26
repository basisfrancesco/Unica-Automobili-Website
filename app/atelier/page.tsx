import type { Metadata } from "next";
import Link from "next/link";
import { EditorialHero, EditorialIntro, EditorialStatement, vPhoto } from "../components/Editorial";
import Enquiry from "../components/Enquiry";
import HorizontalGallery, { type GalleryItem } from "../components/HorizontalGallery";
import { renderColours, renderGroups } from "../lib/venere-renders";
import { asset } from "../lib/assets";

export const metadata: Metadata = {
  title: "Atelier",
  description: "Dal primo incontro alla consegna: come nasce una Unica, in dialogo diretto con chi la disegna e la costruisce.",
};

const steps = [
  { label: "Conversazione", title: "Prima di tutto, ci conosciamo.", text: "Parli direttamente con noi. Vogliamo capire come guidi, cosa ami e ciò che nessuna automobile di serie riesce a darti.", image: vPhoto("front-logo"), alt: "Lo scudo Unica sul cofano" },
  { label: "Co-creazione", title: "Ogni scelta è davvero tua.", text: "Colori, materiali, dettagli, assetto e carattere vengono definiti insieme. La personalizzazione non è una lista di optional, ma parte del progetto.", image: vPhoto("front-light"), alt: "Dettaglio del frontale di Venere" },
  { label: "Accesso diretto", title: "La costruzione non avviene lontano.", text: "Puoi seguire l’avanzamento, parlare con chi lavora sulla vettura e venire in atelier. Le nostre porte restano aperte.", image: vPhoto("side-vent"), alt: "Dettaglio della presa d’aria laterale di Venere" },
  { label: "Consegna", title: "Il primo viaggio inizia molto prima.", text: "Quando l’automobile è pronta, conosci già ogni scelta e ogni passaggio che l’ha resa tua. La consegna non conclude il rapporto: lo porta sulla strada.", image: vPhoto("rear-three-quarter"), alt: "Venere vista da dietro" },
];

const editorial = (name: string) => asset(`/images/V3/editorial/${name}-1280.webp`);

const details: GalleryItem[] = [
  { src: vPhoto("front-light"), ratio: 1340 / 2400, alt: "Il faro anteriore di Venere", caption: "Luce", note: "Il faro come tratto di matita." },
  { src: editorial("atelier-light"), ratio: 1, alt: "La firma luminosa della Venere bronzo", caption: "Superficie", note: "La vernice che segue ogni volume." },
  { src: vPhoto("side-vent"), ratio: 1340 / 2400, alt: "La presa d’aria laterale di Venere", caption: "Respiro", note: "La presa d’aria disegnata dalla funzione." },
  { src: editorial("atelier-wheel"), ratio: 1, alt: "Il cerchio della Venere bronzo", caption: "Appoggio", note: "Cinque razze, nulla di più." },
  { src: vPhoto("rear-light"), ratio: 1340 / 2400, alt: "Il fanale posteriore circolare di Venere", caption: "Firma", note: "Il fanale circolare, segno della coda." },
  { src: vPhoto("rear-logo"), ratio: 1, alt: "La scritta Venere sulla coda", caption: "Nome", note: "Ogni Unica porta il proprio." },
];

const materials = [
  { label: "Carrozzeria", count: renderColours.length, unit: "tinte", samples: renderColours.map(colour => colour.sample) },
  ...renderGroups.map(group => ({ label: group.label, count: group.options.length, unit: "finiture", samples: group.options.map(option => option.sample) })),
];

export default function AtelierPage() {
  return <main className="ed-page">
    <EditorialHero image={asset("/images/atelier/atelier.png")} alt="L’atelier Unica Automobili con Venere e Breadvan" label="L’atelier" title={["Dall’idea", <em key="e">alla materia.</em>]} description="Un solo progetto, tutte le competenze necessarie per costruire un’automobile coerente." chapter="Su appuntamento · Bergamo" next="#metodo" />

    <EditorialIntro id="metodo" label="Il nostro metodo" title={<>La tua automobile. Con noi, <em>dall’inizio alla fine.</em></>}>
      <p>La personalizzazione è un dialogo continuo, dal primo incontro alla consegna. Lavori con le stesse persone dall’inizio alla fine.</p>
    </EditorialIntro>

    <section className="ed-process" aria-labelledby="percorso-title">
      <div data-reveal><p className="u-kicker">Il percorso</p><h2 id="percorso-title" className="u-h2" style={{ marginTop: 24 }}>Quattro momenti.<br /><em>Un progetto condiviso.</em></h2></div>
      <div className="ed-process-list">
        {steps.map((step, i) => <article className="ed-step" key={step.label} data-reveal>
          <span>0{i + 1}</span>
          <div><p className="u-index" style={{ marginBottom: 14 }}>{step.label}</p><h3>{step.title}</h3></div>
          <p>{step.text}</p>
          <figure><img src={step.image} alt={step.alt} loading="lazy" /></figure>
        </article>)}
      </div>
    </section>

    <section className="at-materials u-light" aria-labelledby="materials-title">
      <div className="h-method-head">
        <div data-reveal><p className="u-kicker">Il campionario</p><h2 id="materials-title" className="u-h2" style={{ marginTop: 24 }}>Ogni dettaglio<br /><em>è una scelta.</em></h2></div>
        <div data-reveal style={{ display: "grid", gap: 28, justifyItems: "start" }}>
          <p className="u-body">Per Venere abbiamo fotografato ogni finitura disponibile. Assetto, materiali e dettagli oltre il campionario si definiscono insieme, in atelier.</p>
          <Link className="u-button" href="/configuratore/">Prova il configuratore <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
      <ul className="at-material-grid">
        {materials.map(item => <li key={item.label} data-reveal>
          <span className="u-index">{item.unit}</span>
          <strong>{item.count}</strong>
          <h3>{item.label}</h3>
          <div className="at-dots" aria-hidden="true">{item.samples.map((sample, i) => <i key={i} style={{ background: sample }} />)}</div>
        </li>)}
      </ul>
    </section>

    <HorizontalGallery id="materia" items={details} heading={<div><p className="u-kicker">La materia</p><h2 className="u-h2" style={{ marginTop: 20 }}>Dove si vede <em>la cura.</em></h2></div>} />

    <EditorialStatement label="Porte aperte" title={<>Nessuna distanza tra chi immagina <em>e chi costruisce.</em></>}>
      Il cliente entra in atelier, incontra le persone che lavorano alla sua vettura e ne segue ogni fase.
    </EditorialStatement>

    <Enquiry id="contatti" defaultInterest="Un progetto su misura" />
  </main>;
}
