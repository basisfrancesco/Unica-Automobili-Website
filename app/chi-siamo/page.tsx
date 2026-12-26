import type { Metadata } from "next";
import { EditorialHero, EditorialIntro, EditorialSplit, vPhoto } from "../components/Editorial";
import ModelCards from "../components/ModelCards";
import { ScrollWords } from "../components/Motion";
import { renderColours, renderGroups } from "../lib/venere-renders";

export const metadata: Metadata = {
  title: "Chi siamo",
  description: "Unica Automobili nasce a Bergamo dal sogno di tre ragazzi: costruire automobili impossibili da confondere.",
};

const combinations = renderColours.length * renderGroups.reduce((total, group) => total * group.options.length, 1);

const facts = [
  ["3", "fondatori", "Il primo contatto di ogni cliente."],
  ["2", "progetti", "Venere e Breadvan."],
  [combinations.toLocaleString("it-IT"), "configurazioni", "Le combinazioni fotografate di Venere."],
  ["1", "atelier", "A Bergamo, con le porte aperte."],
];

const beliefs = [
  ["01 · Design", "La forma segue il carattere.", "Non cerchiamo uno stile da applicare a tutto. Ogni progetto deve esprimere la meccanica e la personalità da cui nasce."],
  ["02 · Ingegneria", "La tecnica è parte del design.", "Prestazioni, ergonomia e bellezza si sviluppano come un solo problema, non come discipline separate."],
  ["03 · Atelier", "Il cliente è parte del progetto.", "Una Unica non si sceglie da un catalogo. Si costruisce attraverso un dialogo, fino all’ultimo dettaglio."],
];

const path = [
  ["Il sogno", "Tre ragazzi di Bergamo, la stessa passione per le grandi carrozzerie italiane."],
  ["Venere", "La prima Unica: la GranTurismo ripensata come barchetta, con V8 aspirato e cambio manuale."],
  ["Breadvan", "Il secondo capitolo, in sviluppo: una leggenda ribelle del 1962 su base 812 Superfast."],
  ["Il tuo progetto", "La prossima Unica può nascere da una conversazione con te."],
];

export default function ChiSiamoPage() {
  return <main className="ed-page">
    <EditorialHero image={vPhoto("front-logo")} alt="Lo scudo Unica sul cofano di Venere" label="Chi siamo" title={["Tre ragazzi.", <em key="e">Un sogno ostinato.</em>]} description="Costruire automobili impossibili da confondere." chapter="Unica Automobili · Bergamo" next="#storia" />

    <EditorialIntro id="storia" label="Le origini" title={<>Una passione diventata <em>progetto.</em></>}>
      <p className="ed-lead">Unica Automobili nasce a Bergamo dal sogno di tre ragazzi cresciuti con la stessa, incontenibile passione per le automobili.</p>
      <div className="ed-columns">
        <p>Non volevamo limitarci ad ammirare le grandi carrozzerie italiane. Volevamo raccoglierne lo spirito: partire da una meccanica eccezionale e avere il coraggio di immaginarla diversamente.</p>
        <p>Il nome Unica è il nostro impegno. Ogni automobile deve esserlo nella forma, nel carattere e nel rapporto con la persona per cui viene costruita. Non una variante: un progetto irripetibile.</p>
      </div>
    </EditorialIntro>

    <dl className="u-facts" aria-label="Unica in numeri">
      {facts.map(([value, unit, note]) => <div key={unit} data-reveal><dd>{value}</dd><dt>{unit}</dt><p>{note}</p></div>)}
    </dl>

    <section className="cs-statement u-light" aria-label="La nostra visione">
      <p className="u-kicker">Tre fondatori, una visione</p>
      <ScrollWords className="h-manifesto-text" text="La competenza si costruisce." accent="La passione viene prima." />
      <p className="u-body" data-reveal>Siamo presenti in ogni fase e siamo noi il primo contatto del cliente. Nessun filtro, nessuna distanza tra chi immagina l’automobile e chi la rende reale.</p>
    </section>

    <section className="ed-principles">
      <div data-reveal><p className="u-kicker">Il nostro metodo</p><h2 className="u-h2" style={{ marginTop: 24 }}>Tre principi.<br /><em>Una sola firma.</em></h2></div>
      <div className="ed-principle-grid">{beliefs.map(([label, title, text]) => <article key={label} data-reveal><p className="u-index">{label}</p><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>

    <section className="cs-path" aria-labelledby="cs-path-title">
      <div data-reveal><p className="u-kicker">Il nostro percorso</p><h2 id="cs-path-title" className="u-h2" style={{ marginTop: 24 }}>Da un sogno<br /><em>a un metodo.</em></h2></div>
      <ol>{path.map(([title, text], i) => <li key={title} data-reveal><span className="u-index">{String(i + 1).padStart(2, "0")}</span><h3 className="u-h3">{title}</h3><p>{text}</p></li>)}</ol>
    </section>

    <EditorialSplit image={vPhoto("rear-light")} alt="Il fanale posteriore di Venere" label="Il nostro nome" title={<>Unica non è una promessa. <em>È un metodo.</em></>}>
      <p>Ogni scelta, dalla prima linea all’ultima cucitura, deve poter essere spiegata. È così che un’automobile smette di essere un prodotto e diventa una firma.</p>
    </EditorialSplit>

    <section className="h-collection" aria-labelledby="cs-collection-title">
      <div className="h-collection-head"><div data-reveal><p className="u-kicker">Il nostro lavoro</p><h2 id="cs-collection-title" className="u-h2" style={{ marginTop: 24 }}>Le nostre <em>automobili.</em></h2></div></div>
      <ModelCards />
    </section>
  </main>;
}
