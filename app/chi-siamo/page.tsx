import { EditorialHero, EditorialIntro, EditorialScene, EditorialCTA, vPhoto } from "../components/Editorial";

const beliefs = [
  ["01 / Design","La forma segue il carattere.","Non cerchiamo uno stile applicabile a tutto. Ogni progetto deve esprimere la meccanica e la personalità da cui nasce."],
  ["02 / Engineering","La tecnica è parte del design.","Prestazioni, ergonomia e bellezza vengono sviluppate come un solo problema, non come discipline separate."],
  ["03 / Atelier","Il cliente è parte del progetto.","Una Unica non si sceglie da un catalogo. Si costruisce attraverso un dialogo, fino all’ultimo dettaglio."],
];

export default function ChiSiamoPage() {
  return <main className="ed-page">
    <EditorialHero image={vPhoto("front-logo")} alt="Lo scudo Unica sul cofano" label="Unica / La nostra storia" title={<>Tre ragazzi.<br/><em>Un sogno ostinato.</em></>} description="Costruire automobili impossibili da confondere." chapter="01 / La visione" next="#storia"/>
    <EditorialIntro id="storia" label="01 / Le origini" title={<>Una passione diventata<br/><em>progetto.</em></>}>
      <p className="ed-lead">Unica Automobili nasce a Bergamo dal sogno di tre ragazzi cresciuti con la stessa, incontenibile passione per le automobili.</p>
      <div className="ed-columns"><p>Non volevamo limitarci ad ammirare le grandi carrozzerie italiane. Volevamo raccoglierne lo spirito: partire da una meccanica eccezionale e avere il coraggio di immaginarla diversamente.</p><p>Il nome Unica è il nostro impegno. Ogni automobile deve esserlo nella forma, nel carattere e nel rapporto con la persona per cui viene costruita. Non una variante: un progetto irripetibile.</p></div>
    </EditorialIntro>
    <EditorialScene image={vPhoto("side")} alt="Profilo della Venere" contain label="02 / Tre fondatori, una visione" title={<>La competenza si costruisce.<br/><em>La passione viene prima.</em></>}><p>Siamo presenti in ogni fase e siamo noi il primo contatto del cliente. Nessun filtro, nessuna distanza tra chi immagina l’automobile e chi la rende reale.</p></EditorialScene>
    <section className="ed-principles"><div className="ed-dark-intro" data-reveal><p className="ed-label">03 / Il nostro metodo</p><h2>Tre principi.<br/><em>Una sola firma.</em></h2></div><div className="ed-principle-grid">{beliefs.map(([label,title,text])=><article key={label} data-reveal><p className="ed-label">{label}</p><h3>{title}</h3><p>{text}</p></article>)}</div></section>
    <EditorialCTA label="04 / Il nostro nome" title={<>Unica non è una promessa.<br/><em>È un metodo di lavoro.</em></>} href="/atelier/" action="Scopri l’atelier"/>
  </main>;
}
