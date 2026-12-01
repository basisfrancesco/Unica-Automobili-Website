import type { Metadata } from "next";
import Link from "next/link";
import { asset } from "../lib/assets";
import VenereTransformation from "../components/VenereTransformation";
import VenereMotion from "../components/VenereMotion";
import VenereDesignStudy from "../components/VenereDesignStudy";
import "./venere.css";
import "./venere-cinema.css";
import "./venere-experience.css";

export const metadata: Metadata = {
  title:"Venere — Unica Automobili",
  description:"La reinterpretazione italiana della GranTurismo: proporzioni da barchetta, V8 aspirato e sei rapporti manuali.",
};

function Photograph({name,alt,sizes="100vw",priority=false}:{name:string;alt:string;sizes?:string;priority?:boolean}){
  const src=(width:number)=>asset(`/images/V3/editorial/${name}-${width}.webp`);
  return <img src={src(1280)} srcSet={[640,1280,2560].map(width=>`${src(width)} ${width}w`).join(", ")} sizes={sizes} alt={alt} loading={priority?"eager":"lazy"} fetchPriority={priority?"high":"auto"} decoding="async"/>;
}

export default function VenerePage(){
  return <main className="v-story venere-cinema">
    <VenereMotion/>
    <section className="vc-hero" data-vc-motion="hero" aria-labelledby="venere-heading">
      <div className="vc-hero-media"><Photograph name="coast" alt="Venere blu, vista a tre quarti anteriore sulla costa" priority/></div>
      <div className="vc-hero-copy"><h1 id="venere-heading"><img className="vc-hero-wordmark" src={asset("/images/venere-wordmark.png")} alt="Venere" fetchPriority="high"/></h1><p>La forma del desiderio.</p></div>
      <a className="vc-hero-discover" href="#essenza">Scopri Venere <span aria-hidden="true">↓</span></a>
    </section>

    <section className="vc-essence" id="essenza" aria-labelledby="vc-essence-title">
      <div className="vc-editorial-copy">
        <p className="vc-label">L’essenza</p>
        <h2 id="vc-essence-title">Un’anima italiana.<br/><em>Una nuova libertà.</em></h2>
        <p className="vc-body">Venere nasce dalla Maserati GranTurismo. Ne conserva il carattere del V8 aspirato e ne ripensa le proporzioni, per restituire al piacere di guidare la sua forma più pura.</p>
      </div>
    </section>

    <section className="vx-design" id="design" aria-labelledby="vx-design-title">
      <div className="vc-editorial-copy">
        <p className="vc-label">Design</p>
        <h2 id="vx-design-title">L’equilibrio delle forme.</h2>
        <p className="vc-body">Cofano disteso, abitacolo arretrato, passo accorciato. Dalla prima linea all’ultimo dettaglio, ogni elemento appartiene alla stessa idea.</p>
      </div>
      <VenereDesignStudy/>
    </section>

    <section className="vc-design vx-coast" aria-label="Le prospettive di Venere">
      <div className="vc-pair vc-pair-portrait vx-portraits">
        <figure data-vc-motion="photo"><Photograph name="coast-front" alt="Il frontale della Venere blu" sizes="(max-width: 760px) 50vw, 36vw"/></figure>
        <figure data-vc-motion="photo"><Photograph name="coast-rear" alt="La coda della Venere blu" sizes="(max-width: 760px) 50vw, 36vw"/></figure>
      </div>
      <div className="vc-detail" id="dettagli">
        <figure className="vx-poster">
          <div className="vx-poster-image"><Photograph name="coast-wheel" alt="Cerchio e scarichi laterali di Venere blu"/></div>
          <figcaption className="vx-poster-copy"><p className="vc-label">Materia e funzione</p><h2>Nulla di<br/><em>superfluo.</em></h2></figcaption>
        </figure>
        <div className="vc-editorial-copy vx-detail-intro"><p className="vc-label">Da vicino</p><h2>La cura del dettaglio.</h2><p className="vc-body">La luce, la materia, lo scarico laterale. La funzione diventa parte del disegno.</p></div>
        <div className="vc-pair vc-pair-square">
          <figure data-vc-motion="photo"><Photograph name="atelier-light" alt="Dettaglio della firma luminosa anteriore della Venere bronzo" sizes="(max-width: 760px) 50vw, 43vw"/></figure>
          <figure data-vc-motion="photo"><Photograph name="atelier-exhaust" alt="Scarichi laterali e fiancata della Venere bronzo" sizes="(max-width: 760px) 50vw, 43vw"/></figure>
        </div>
      </div>
    </section>

    <VenereTransformation/>

    <section className="vc-mechanics" id="meccanica" aria-labelledby="vc-mechanics-title">
      <div className="vc-editorial-copy">
        <p className="vc-label">Meccanica</p>
        <h2 id="vc-mechanics-title">Il piacere di guidare.</h2>
        <p className="vc-body">Il carattere del V8 aspirato. Una trasmissione transaxle ripensata per il comando manuale. Un rapporto diretto con l’automobile.</p>
      </div>
      <dl className="vc-specs">
        <div><dt>Motore</dt><dd>4.7 <small>V8 aspirato</small></dd></div>
        <div><dt>Trasmissione</dt><dd>6 <small>rapporti manuali</small></dd></div>
        <div><dt>Architettura</dt><dd>Barchetta<small>Passo accorciato</small></dd></div>
      </dl>
      <div className="vc-pair vc-pair-mechanics">
        <figure><img src={asset("/images/venere/technical/engine.png")} alt="Motore V8 4.7 della GranTurismo" loading="lazy"/></figure>
        <figure><img src={asset("/images/venere/technical/gearbox.png")} alt="Comando del cambio manuale" loading="lazy"/></figure>
      </div>
    </section>

    <section className="vc-finale" id="configuratore" aria-labelledby="vc-finale-title">
      <figure className="vc-finale-photo" data-vc-motion="photo"><Photograph name="atelier-finale" alt="Venere bronzo vista da dietro in officina" sizes="(max-width: 760px) 100vw, 55vw"/></figure>
      <div className="vc-finale-copy">
        <p className="vc-label">Su misura</p>
        <h2 id="vc-finale-title">Una Venere.<br/><em>La tua.</em></h2>
        <p className="vc-body">Immagina la tua interpretazione.</p>
        <Link className="maison-action" href="/configuratore/">Configura Venere <span aria-hidden="true">↗</span></Link>
      </div>
    </section>
  </main>;
}
