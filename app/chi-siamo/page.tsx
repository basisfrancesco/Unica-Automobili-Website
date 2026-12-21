import type { Metadata } from "next";
import { EditorialHero, EditorialIntro, EditorialSplit, EditorialStatement, vPhoto } from "../components/Editorial";

export const metadata: Metadata = {
  title: "Chi siamo",
  description: "Unica Automobili nasce a Bergamo dal sogno di tre ragazzi: costruire automobili impossibili da confondere.",
};

const beliefs = [
  ["01 · Design", "La forma segue il carattere.", "Non cerchiamo uno stile da applicare a tutto. Ogni progetto deve esprimere la meccanica e la personalità da cui nasce."],
  ["02 · Ingegneria", "La tecnica è parte del design.", "Prestazioni, ergonomia e bellezza si sviluppano come un solo problema, non come discipline separate."],
  ["03 · Atelier", "Il cliente è parte del progetto.", "Una Unica non si sceglie da un catalogo. Si costruisce attraverso un dialogo, fino all’ultimo dettaglio."],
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
    <EditorialStatement label="Tre fondatori, una visione" title={<>La competenza si costruisce.<br /><em>La passione viene prima.</em></>}>
      Siamo presenti in ogni fase e siamo noi il primo contatto del cliente. Nessun filtro, nessuna distanza tra chi immagina l’automobile e chi la rende reale.
    </EditorialStatement>
    <section className="ed-principles">
      <div data-reveal><p className="u-kicker">Il nostro metodo</p><h2 className="u-h2" style={{ marginTop: 24 }}>Tre principi.<br /><em>Una sola firma.</em></h2></div>
      <div className="ed-principle-grid">{beliefs.map(([label, title, text]) => <article key={label} data-reveal><p className="u-index">{label}</p><h3>{title}</h3><p>{text}</p></article>)}</div>
    </section>
    <EditorialSplit image={vPhoto("rear-light")} alt="Il fanale posteriore di Venere" label="Il nostro nome" title={<>Unica non è una promessa. <em>È un metodo.</em></>}>
      <p>Ogni scelta, dalla prima linea all’ultima cucitura, deve poter essere spiegata. È così che un’automobile smette di essere un prodotto e diventa una firma.</p>
    </EditorialSplit>
  </main>;
}
