import type { Metadata } from "next";
import { EditorialHero, EditorialIntro } from "../components/Editorial";
import Enquiry from "../components/Enquiry";
import Spotlight from "../components/Spotlight";
import { ScrollWords } from "../components/Motion";
import { asset } from "../lib/assets";

export const metadata: Metadata = {
  title: "Breadvan",
  description: "Progetto 02, in sviluppo: lo spirito ribelle della 250 GT SWB Breadvan del 1962 rivive su base Ferrari 812 Superfast.",
};

const preview = asset("/images/breadvan-preview.png");

const eras = [
  { year: "1962", label: "L’originale", title: "250 GT SWB Breadvan", rows: [["Motore", "V12 3.0 aspirato"], ["Carrozzeria", "Piero Drogo"], ["Debutto", "24 Ore di Le Mans"], ["Carattere", "Coda tronca, tetto lungo"]] },
  { year: "Oggi", label: "La base Unica", title: "812 Superfast", rows: [["Motore", "V12 6.5 aspirato"], ["Architettura", "Motore anteriore centrale"], ["Stato", "In sviluppo"], ["Carattere", "Da scoprire"]] },
];

const chapters = [
  ["01", "L’idea", "Ripartire da una delle carrozzerie più audaci della scuola italiana.", true],
  ["02", "Le proporzioni", "Tetto lungo e coda tronca, ripensati attorno al V12 della 812.", true],
  ["03", "Il prototipo", "La forma prende corpo in atelier, un pannello alla volta.", false],
  ["04", "Lo svelamento", "La nuova Breadvan verrà mostrata quando sarà pronta.", false],
] as const;

export default function BreadvanPage() {
  return <main className="ed-page">
    <EditorialHero image={preview} alt="Il progetto Breadvan coperto da un telo" position="60% center" label="Progetto 02 · In sviluppo" title={["Breadvan"]} wordmark={asset("/images/breadvan-wordmark.png")} wordmarkAlt="Breadvan" description="La storia sta per ricominciare." chapter="V12 anteriore · 812 Superfast" next="#progetto" />

    <EditorialIntro id="progetto" label="L’origine" title={<>Una leggenda ribelle. <em>Un nuovo capitolo.</em></>}>
      <p>La 250 GT SWB Breadvan del 1962, realizzata da Piero Drogo, è una delle più audaci interpretazioni della scuola italiana. Unica ne raccoglie lo spirito e lo porta nel presente sulla base della Ferrari 812 Superfast.</p>
    </EditorialIntro>

    <section className="bv-eras" aria-label="L’originale e la base Unica">
      {eras.map(era => <article key={era.year} data-reveal>
        <p className="bv-year" aria-hidden="true">{era.year}</p>
        <p className="u-kicker">{era.label}</p>
        <h2 className="u-h3">{era.title}</h2>
        <dl>{era.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
      </article>)}
    </section>

    <section className="bv-reveal" aria-labelledby="bv-reveal-title">
      <Spotlight src={preview} alt="La nuova Breadvan sotto il telo, in penombra">
        <div className="bv-reveal-copy">
          <p className="u-kicker">Sotto il telo</p>
          <h2 id="bv-reveal-title" className="u-h2">Non ancora.<br /><em>Ma quasi.</em></h2>
          <p className="u-index">Muovi il cursore per fare luce</p>
        </div>
      </Spotlight>
    </section>

    <section className="bv-manifesto" aria-label="Il carattere del progetto">
      <ScrollWords className="h-manifesto-text" text="Forma, funzione," accent="provocazione." />
      <p className="u-body" data-reveal>Come nel 1962, la Breadvan non nasce per piacere a tutti. Nasce per essere inconfondibile.</p>
    </section>

    <section className="bv-chapters" aria-labelledby="bv-chapters-title">
      <div data-reveal><p className="u-kicker">Il percorso</p><h2 id="bv-chapters-title" className="u-h2" style={{ marginTop: 24 }}>Svelata<br /><em>un capitolo alla volta.</em></h2></div>
      <ol>{chapters.map(([n, title, text, done]) => <li key={n} className={done ? "is-done" : ""} data-reveal>
        <span className="u-index">{n}</span><h3 className="u-h3">{title}</h3><p>{text}</p><i>{done ? "In corso" : "Prossimamente"}</i>
      </li>)}</ol>
    </section>

    <Enquiry id="contatti-breadvan" defaultInterest="Breadvan" title={<>Segui la<br /><em>nuova Breadvan.</em></>} />
  </main>;
}
