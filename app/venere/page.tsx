import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "../lib/assets";
import VenereFilm, { type FilmImage, type FilmScene } from "../components/VenereFilm";
import VenereTransformation from "../components/VenereTransformation";
import "./venere.css";
import "./venere-cinema.css";

export const metadata: Metadata = {
  title:"Venere — Unica Automobili",
  description:"La reinterpretazione italiana della GranTurismo: proporzioni da barchetta, V8 aspirato e sei rapporti manuali.",
};
const photo=(name:string)=>asset(`/images/V3/web/${name}.webp`);
const editorial=(name:string,alt:string):FilmImage=>({
  src:asset(`/images/V3/editorial/${name}-1280.webp`),
  srcSet:[640,1280,2560].map(width=>`${asset(`/images/V3/editorial/${name}-${width}.webp`)} ${width}w`).join(", "),
  alt,
});
const coast=editorial("coast","Venere blu, vista a tre quarti anteriore sulla costa");
const finale=editorial("atelier-finale","Venere color bronzo, vista posteriore in officina");
const scenes:FilmScene[]=[
  {label:"Proporzioni",title:"La purezza di una linea.",text:"Cofano disteso, abitacolo arretrato e passo accorciato. L’equilibrio nasce dalle proporzioni.",images:[{src:photo("side"),alt:"Profilo laterale completo di Venere"}]},
  {label:"Identità",title:"Una forma, due prospettive.",text:"Dal frontale raccolto alla coda, il disegno conserva la stessa tensione delle superfici.",images:[editorial("coast-front","Venere blu, dettaglio del frontale sulla costa"),editorial("coast-rear","Venere blu vista da dietro sulla costa")]},
  {label:"Materia",title:"La forma incontra la funzione.",text:"Cerchi, scarichi e superfici si integrano in un unico gesto.",images:[editorial("coast-wheel","Cerchio anteriore e scarichi laterali di Venere blu")]},
  {anchor:"dettagli",label:"I dettagli",title:"Il carattere emerge da vicino.",text:"La firma luminosa e il disegno dei cerchi danno carattere alla carrozzeria, anche nei suoi elementi più piccoli.",images:[editorial("atelier-light","Dettaglio del faro anteriore di Venere bronzo"),editorial("atelier-wheel","Dettaglio del cerchio di Venere bronzo")]},
  {label:"La firma",title:"Ogni elemento ha una ragione.",text:"Lo scarico laterale appartiene al disegno stesso della fiancata. La coda si riconosce in un cerchio di luce.",images:[editorial("atelier-exhaust","Scarichi laterali e fiancata di Venere bronzo"),editorial("atelier-rear","Dettaglio del fanale posteriore di Venere bronzo")]},
];

export default function VenerePage(){
  return <main className="v-story venere-cinema">
    <section className="vc-hero" aria-labelledby="venere-heading">
      <div className="vc-hero-media"><img src={coast.src} srcSet={coast.srcSet} sizes="100vw" alt={coast.alt} fetchPriority="high"/></div>
      <div className="vc-hero-copy"><p className="vc-label">Unica Automobili</p><h1 id="venere-heading">Venere</h1><p>La forma del desiderio.</p></div>
      <div className="vc-hero-rail"><a href="#essenza">Esplora Venere <span aria-hidden="true">↓</span></a><span>Barchetta · V8 aspirato</span></div>
    </section>
    <section className="vc-essence vc-light" id="essenza" aria-labelledby="vc-essence-title">
      <div className="vc-wrap">
        <div className="vc-heading" data-reveal><p className="vc-label">L’essenza</p><div><h2 id="vc-essence-title">Un’anima italiana.<br/><em>Una nuova libertà.</em></h2><p>Venere nasce dalla prima generazione Maserati GranTurismo. Ne conserva il carattere del V8 aspirato e ne ripensa proporzioni, masse e rapporto con chi guida.</p></div></div>
        <dl className="vc-specs" data-reveal><div><dt>Motore</dt><dd>4.7 <small>V8 aspirato</small></dd></div><div><dt>Trasmissione</dt><dd>6 <small>rapporti manuali</small></dd></div><div><dt>Architettura</dt><dd>Barchetta<small>Passo accorciato</small></dd></div></dl>
      </div>
    </section>
    <section className="vc-design" id="design" aria-labelledby="vc-design-title">
      <div className="vc-wrap vc-design-intro" data-reveal><div className="vc-heading"><p className="vc-label">Design</p><div><h2 id="vc-design-title">Dalla forma<br/><em>al dettaglio.</em></h2><p>Una sola identità, raccontata da prospettive diverse.</p></div></div></div>
      <VenereFilm scenes={scenes}/>
    </section>
    <VenereTransformation/>
    <section className="vc-mechanics" id="meccanica" aria-labelledby="vc-mechanics-title">
      <div className="vc-wrap">
        <div className="vc-heading" data-reveal><p className="vc-label">Meccanica</p><div><h2 id="vc-mechanics-title">Il piacere <em>di guidare.</em></h2><p>Una meccanica straordinaria, un rapporto diretto con l’automobile.</p></div></div>
        <div className="vc-mechanical-grid">
          <article data-reveal><figure><img src={asset("/images/venere/technical/engine.png")} alt="Motore V8 4.7 della GranTurismo" loading="lazy"/></figure><div className="vc-mechanical-caption"><p className="vc-label">Il motore</p><h3>4.7 <span>V8 aspirato</span></h3><p>Respirazione, risposta e scarico: interventi mirati per conservare il carattere del motore.</p></div></article>
          <article data-reveal><figure><img src={asset("/images/venere/technical/gearbox.png")} alt="Comando del cambio manuale" loading="lazy"/></figure><div className="vc-mechanical-caption"><p className="vc-label">La trasmissione</p><h3>6 <span>rapporti. Tre pedali.</span></h3><p>La trasmissione transaxle MC-Shift ripensata nell’azionamento per restituire il controllo diretto al pilota.</p></div></article>
        </div>
      </div>
    </section>
    <section className="vc-finale" id="configuratore" aria-labelledby="vc-finale-title">
      <div className="vc-finale-photo"><img src={finale.src} srcSet={finale.srcSet} sizes="(max-width: 760px) 100vw, 60vw" alt={finale.alt} loading="lazy"/></div>
      <div className="vc-finale-copy" data-reveal><p className="vc-label">Su misura</p><h2 id="vc-finale-title">Una Venere.<br/><em>La tua.</em></h2><p>Colori, materiali e finiture. Immagina la tua interpretazione.</p><Link className="maison-action" href="/configuratore/">Configura Venere <span aria-hidden="true">↗</span></Link><Link className="vc-text-link" href="/atelier/#contatti">Parla con l’atelier <span aria-hidden="true">↗</span></Link></div>
    </section>
  </main>;
}
