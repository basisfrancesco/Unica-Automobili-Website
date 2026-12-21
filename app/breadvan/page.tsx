import type { Metadata } from "next";
import { EditorialHero, EditorialIntro, EditorialStatement } from "../components/Editorial";
import { asset } from "../lib/assets";

export const metadata: Metadata = {
  title: "Breadvan",
  description: "Progetto 02, in sviluppo: lo spirito ribelle della 250 GT SWB Breadvan del 1962 rivive su base Ferrari 812 Superfast.",
};

export default function BreadvanPage() {
  return <main className="ed-page">
    <EditorialHero image={asset("/images/breadvan-preview.png")} alt="Il progetto Breadvan coperto da un telo" position="60% center" label="Progetto 02 · In sviluppo" title={["Breadvan"]} wordmark={asset("/images/breadvan-wordmark.png")} wordmarkAlt="Breadvan" description="La storia sta per ricominciare." chapter="V12 anteriore · 812 Superfast" next="#progetto" />
    <EditorialIntro id="progetto" label="L’origine" title={<>Una leggenda ribelle. <em>Un nuovo capitolo.</em></>}>
      <p>La 250 GT SWB Breadvan del 1962, realizzata da Piero Drogo, è una delle più audaci interpretazioni della scuola italiana. Unica ne raccoglie lo spirito e lo porta nel presente sulla base della Ferrari 812 Superfast.</p>
    </EditorialIntro>
    <section className="ed-facts" aria-label="Il progetto Breadvan in sintesi">
      <article data-reveal><span>Base</span><strong>812 Superfast</strong></article>
      <article data-reveal><span>Architettura</span><strong>V12 anteriore</strong></article>
      <article data-reveal><span>Stato</span><strong>In sviluppo</strong></article>
    </section>
    <EditorialStatement label="Svelamento progressivo" title={<>Forma, funzione, <em>provocazione.</em></>}>
      Il progetto verrà svelato un capitolo alla volta. Scrivici per seguirlo da vicino mentre una nuova Breadvan prende forma.
    </EditorialStatement>
  </main>;
}
