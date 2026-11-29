import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "../lib/assets";
import "./prova.css";

export const metadata: Metadata = {
  title: "Prova — Unica Automobili",
  description: "Spazio temporaneo di sperimentazione grafica di Unica Automobili.",
  robots: { index: false, follow: false },
};

export default function ProvaPage() {
  return <main className="prova-page">
    <section className="prova-hero" aria-labelledby="prova-title">
      <div className="prova-hero-image" aria-hidden="true">
        <img src={asset("/images/V3/web/front-three-quarter.webp")} alt="" fetchPriority="high" />
      </div>
      <div className="prova-hero-gradient" aria-hidden="true" />
      <div className="prova-content">
        <p className="prova-eyebrow"><span /> UNICA AUTOMOBILI / LABORATORIO</p>
        <span className="prova-index">00 — SPAZIO SPERIMENTALE</span>
        <h1 id="prova-title">Il futuro<br/>prende <em>forma.</em></h1>
        <p className="prova-intro">Una pagina temporanea, uno spazio dove esplorare nuove idee e nuove esperienze firmate Unica Automobili.</p>
        <div className="prova-actions">
          <Link href="/venere/">Esplora Venere <span aria-hidden="true">↗</span></Link>
          <Link href="/">Torna alla home <span aria-hidden="true">←</span></Link>
        </div>
      </div>
      <span className="prova-bottom-note">BERGAMO · ITALIA</span>
      <span className="prova-side-note" aria-hidden="true">DESIGN / ENGINEERING / COACHBUILDING</span>
    </section>
    <section className="prova-outro">
      <div><p className="prova-eyebrow">/ WORK IN PROGRESS</p><h2>Ogni grande idea<br/>inizia da una <em>visione.</em></h2></div>
      <p>Qui prenderanno forma i prossimi esperimenti del sito. Nel frattempo puoi continuare a scoprire il mondo Unica.</p>
    </section>
  </main>;
}
