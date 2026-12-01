import { EditorialHero, EditorialIntro, EditorialCTA } from "../components/Editorial";
import { asset } from "../lib/assets";

const preview=asset("/images/breadvan-preview.png");

export default function BreadvanPage() {
  return <main className="ed-page">
    <EditorialHero image={preview} alt="Progetto Breadvan coperto da un telo" label="Unica / Progetto 02 · In sviluppo" title="Breadvan" wordmark={asset("/images/breadvan-wordmark.png")} description="La storia sta per ricominciare." chapter="02 / In sviluppo" next="#progetto"/>
    <EditorialIntro id="progetto" label="L’origine" title={<>Una leggenda ribelle.<br/><em>Un nuovo capitolo.</em></>}><p>La 250 GT SWB Breadvan del 1962, realizzata da Piero Drogo, è una delle più audaci interpretazioni della scuola italiana. Unica ne raccoglie lo spirito e lo porta nel presente sulla base della Ferrari 812 Superfast.</p></EditorialIntro>
    <section className="ed-facts" aria-label="Il progetto Breadvan"><article><span>Base</span><strong>812 Superfast</strong></article><article><span>Architettura</span><strong>V12 anteriore</strong></article><article><span>Stato</span><strong>In sviluppo</strong></article></section>
    <section className="refined-statement" data-reveal><p className="ed-label">In sviluppo</p><h2>Forma, funzione,<br/><em>provocazione.</em></h2><p>Il progetto verrà svelato progressivamente. Seguici mentre una nuova Breadvan prende forma.</p></section>
    <EditorialCTA label="Un dialogo aperto" title={<>La storia<br/><em>continua.</em></>} href="/atelier/#contatti" action="Parla con l’atelier"/>
  </main>;
}
