import type { Metadata } from "next";
import { EditorialHero, EditorialIntro, EditorialStatement, vPhoto } from "../components/Editorial";
import Enquiry from "../components/Enquiry";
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
    <EditorialStatement label="Porte aperte" title={<>Nessuna distanza tra chi immagina <em>e chi costruisce.</em></>}>
      Il cliente entra in atelier, incontra le persone che lavorano alla sua vettura e ne segue ogni fase.
    </EditorialStatement>
    <Enquiry id="contatti" defaultInterest="Un progetto su misura" />
  </main>;
}
