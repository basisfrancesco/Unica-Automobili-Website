import Link from "next/link";
import { asset } from "../lib/assets";
import { EditorialIntro, EditorialScene } from "../components/Editorial";
import ModelGallery from "../components/ModelGallery";
import VenereTransformation from "../components/VenereTransformation";
import "./venere.css";

const photo = (name: string) => asset(`/images/V3/web/${name}.webp`);

const perspectives = [
  { image: "front-three-quarter", label: "Tre quarti", title: "La presenza è tutto.", text: "Bassa, larga, raccolta. Una linea di carattere che nasce dall’equilibrio tra proporzioni nuove e una memoria ancora riconoscibile.", alt: "Venere, tre quarti anteriore" },
  { image: "side", label: "Profilo", title: "Una linea. Nessuna interruzione.", text: "Cofano disteso, abitacolo arretrato, coda compatta. Nel profilo si legge il senso di ogni trasformazione.", alt: "Venere, vista laterale completa" },
  { image: "rear-three-quarter", label: "Posteriore", title: "L’ultima impressione.", text: "I volumi dietro i sedili accompagnano lo sguardo fino alla firma luminosa. Una forma che resta nella memoria.", alt: "Venere, tre quarti posteriore" },
];

const details = [
  { image: "front-light", label: "Faro anteriore", title: "Lo sguardo.", text: "La luce entra nella scultura della carrozzeria: superfici, ombre e tecnologia si fondono in un gesto essenziale.", alt: "Dettaglio del nuovo faro anteriore Venere" },
  { image: "side-vent", label: "Scarico laterale", title: "La voce.", text: "Lo scarico laterale fa parte del disegno e ne racconta il carattere. Nessun dettaglio è un’aggiunta casuale.", alt: "Dettaglio dello scarico laterale Venere" },
  { image: "rear-light", label: "Fanale posteriore", title: "La firma.", text: "Un cerchio di luce emerge dai volumi della coda: immediato, riconoscibile, personale.", alt: "Dettaglio del fanale posteriore Venere" },
];

export default function VenerePage() {
  return <main className="v-story v-editorial">
    <section className="v-opening" aria-labelledby="venere-heading">
      <div className="v-opening-copy">
        <p className="v-kicker">Unica Automobili · Venere</p>
        <h1 id="venere-heading">Venere<span>La forma del desiderio.</span></h1>
        <p>Un’anima italiana.<br/>Una nuova libertà.</p>
      </div>
      <img className="v-opening-car" src={photo("front-three-quarter")} alt="Venere, vista completa a tre quarti anteriore" fetchPriority="high" width="2200" height="1228"/>
      <div className="v-opening-bottom"><a href="#essenza">Scopri la sua storia <span aria-hidden="true">↓</span></a><span>V8 aspirato · Barchetta · Unica</span></div>
      
    </section>

    <nav className="ed-chapter-nav" aria-label="Capitoli Venere"><a href="#essenza">Essenza</a><a href="#trasformazione">Trasformazione</a><a href="#design">Design</a><a href="#dettagli">Dettagli</a><a href="#meccanica">Meccanica</a><Link href="/configuratore/">Configura ↗</Link></nav>
    <EditorialIntro id="essenza" label="L’essenza" title={<>La memoria di una GT.<br/><em>L’istinto di qualcosa di nuovo.</em></>}>
      <p>Venere nasce dalla prima generazione Maserati GranTurismo. Ne conserva l’idea di un V8 4.7 aspirato e ne reinterpreta proporzioni, masse e rapporto con chi guida.</p>
    </EditorialIntro>
    <div className="ed-facts"><article><span>Architettura</span><strong>Passo corto.</strong></article><article><span>Motore</span><strong>4.7 V8</strong></article><article><span>Trasmissione</span><strong>Sei rapporti.</strong></article></div>

    <VenereTransformation />

    <section className="refined-gallery-section" id="design" aria-labelledby="v-design-title">
      <div className="refined-heading" data-reveal><p className="ed-label">Design</p><h2 id="v-design-title">Ogni linea ha<br/><em>una ragione.</em></h2><p>Una forma raccolta, riconoscibile da ogni prospettiva. Scorrendo, la Venere rivela le sue linee.</p></div>
      <ModelGallery id="venere-design" views={perspectives.map(view=>({...view,image:photo(view.image)}))}/>
    </section>
    <section className="refined-gallery-section refined-details" id="dettagli" aria-labelledby="v-detail-heading">
      <div className="refined-heading" data-reveal><p className="ed-label">I dettagli</p><h2 id="v-detail-heading">Il carattere<br/>è nelle <em>sfumature.</em></h2></div>
      <ModelGallery id="venere-details" detail views={details.map(view=>({...view,image:photo(view.image)}))}/>
    </section>

    <section className="v-mechanics" id="meccanica" aria-labelledby="v-mechanics-heading">
      <div className="v-mechanics-heading" data-reveal><p className="v-kicker">Meccanica</p><h2 id="v-mechanics-heading">Prima di tutto,<br/><em>un’automobile.</em></h2></div>
      <div className="v-mechanics-stories">
        <article className="v-mechanics-story" data-reveal>
          <div className="v-mechanics-image"><img src={asset("/images/venere/technical/engine.png")} alt="Il motore V8 4.7 della GranTurismo" loading="lazy"/></div>
          <div className="v-mechanics-copy"><p className="v-kicker">Il motore</p><span className="v-mechanical-number">4.7<small>V8 aspirato</small></span><h3>Una voce da conservare.</h3><p>Il V8 viene riportato alla sua forma migliore e affinato con interventi mirati su respirazione, risposta e scarico. Il carattere rimane il vero dato da misurare.</p></div>
        </article>
        <article className="v-mechanics-story v-mechanics-story-reverse" data-reveal>
          <div className="v-mechanics-image"><img src={asset("/images/venere/technical/gearbox.png")} alt="Comando del cambio manuale" loading="lazy"/></div>
          <div className="v-mechanics-copy"><p className="v-kicker">La trasmissione</p><span className="v-mechanical-number">6<small>rapporti</small></span><h3>Il controllo torna nelle mani.</h3><p>La trasmissione transaxle MC-Shift viene ripensata nell’azionamento per restituire al pilota la leva, la frizione e il controllo diretto.</p></div>
        </article>
      </div>
    </section>

    <section className="ed-signatures">
      <div className="ed-dark-intro" data-reveal><p className="ed-label">L’identità</p><h2>Unica, nel nome.<br/><em>Venere, nell’anima.</em></h2></div>
      <div className="ed-signature-pair">
        <figure><img src={photo("front-logo")} alt="Lo scudo Unica sul cofano" loading="lazy"/><figcaption><span>01 / UNICA</span><strong>La firma di chi la immagina.</strong></figcaption></figure>
        <figure><img src={photo("rear-logo")} alt="Il nome Venere sulla coda" loading="lazy"/><figcaption><span>02 / VENERE</span><strong>Il nome che ne racconta la forma.</strong></figcaption></figure>
      </div>
    </section>

    <EditorialScene id="configuratore" image={photo("rear-three-quarter")} alt="Venere vista da dietro a tre quarti" contain label="Su misura" title={<>Immaginala.<br/><em>Falla tua.</em></>}><Link className="maison-action" href="/configuratore/">Configura la tua Venere <span aria-hidden="true">↗</span></Link></EditorialScene>
  </main>;
}
