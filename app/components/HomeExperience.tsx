import Link from "next/link";
import { asset } from "../lib/assets";
import { CITY } from "../lib/site";
import ColourStudio from "./ColourStudio";
import Enquiry from "./Enquiry";
import { MaskLines, ScrollVar, ScrollWords } from "./Motion";

const photo = (name: string) => asset(`/images/V3/web/${name}.webp`);

const steps = [
  { title: "Conversazione", text: "Parli direttamente con i fondatori. Capiamo come guidi, cosa ami e cosa cerchi davvero." },
  { title: "Co-creazione", text: "Colori, materiali, assetto e carattere si definiscono insieme. Non una lista di optional: un progetto." },
  { title: "Costruzione", text: "Segui ogni passaggio e vieni in atelier quando vuoi. Le nostre porte restano aperte." },
  { title: "Consegna", text: "Conosci già ogni scelta che l’ha resa tua. La consegna non chiude il rapporto: lo porta su strada." },
];

export default function HomeExperience() {
  return <div className="unica-home">
    <ScrollVar as="section" mode="exit" className="h-hero" aria-labelledby="h-hero-title">
      <div className="h-hero-media" style={{ transform: "translate3d(0, calc(var(--p, 0) * 22vh), 0) scale(calc(1 + var(--p, 0) * .08))" }}>
        <img src={photo("front-three-quarter")} alt="Venere di Unica Automobili, vista a tre quarti anteriore" fetchPriority="high" width={2200} height={1228} />
      </div>
      <div className="h-hero-shade" aria-hidden="true" />
      <div className="h-hero-meta" aria-hidden="true"><span>Unica Automobili · {CITY}</span><span>Carrozzeria contemporanea italiana</span></div>
      <div className="h-hero-copy" style={{ opacity: "calc(1 - var(--p, 0) * 1.8)" }}>
        <h1 id="h-hero-title" className="u-display"><MaskLines lines={["La forma italiana,", <em key="e">senza compromessi.</em>]} delay={250} /></h1>
      </div>
      <div className="h-hero-foot">
        <p>Venere: V8 aspirato, sei rapporti manuali, proporzioni da barchetta. Una nuova interpretazione della Gran Turismo.</p>
        <a className="h-hero-scroll" href="#manifesto"><i aria-hidden="true" />Scorri</a>
        <Link className="u-button" href="/venere/">Scopri Venere <span aria-hidden="true">↗</span></Link>
      </div>
    </ScrollVar>

    <section className="h-manifesto" id="manifesto" aria-label="La nostra filosofia">
      <div data-reveal><p className="u-kicker">La nostra filosofia</p></div>
      <div>
        <ScrollWords className="h-manifesto-text" text="Le grandi automobili non si limitano a muoversi." accent="Muovono qualcosa." />
        <div className="h-manifesto-foot" data-reveal>
          <p className="u-body">Unica Automobili nasce a {CITY} dal sogno condiviso di tre ragazzi e da una passione che non ha mai accettato automobili anonime. Partiamo da meccaniche straordinarie e le trasformiamo in qualcosa di personale, irripetibile, davvero unico.</p>
          <Link className="u-link" href="/chi-siamo/">La nostra storia <span aria-hidden="true">↗</span></Link>
        </div>
      </div>
    </section>

    <section className="h-venere" aria-labelledby="h-venere-title">
      <div className="h-venere-head">
        <div data-reveal>
          <p className="u-kicker">Progetto 01 · Gran Turismo</p>
          <h2 id="h-venere-title" style={{ marginTop: 28 }}><img className="h-venere-wordmark" src={asset("/images/venere-wordmark.png")} alt="Venere" width={2172} height={724} /></h2>
        </div>
        <p data-reveal>Nasce dalla Maserati GranTurismo. Ne conserva il V8 aspirato e ne ripensa ogni proporzione: cofano disteso, abitacolo arretrato, passo accorciato.</p>
      </div>
      <ScrollVar className="h-venere-stage">
        <img src={photo("side-dark")} alt="Venere di profilo, in studio" loading="lazy" width={2200} height={1228} style={{ transform: "scale(calc(1.16 - var(--p, .5) * .16))" }} />
      </ScrollVar>
      <dl className="h-venere-specs">
        <div data-reveal><dt>Motore</dt><dd>4.7<small>litri, V8 aspirato</small></dd></div>
        <div data-reveal><dt>Trasmissione</dt><dd>6<small>rapporti, cambio manuale</small></dd></div>
        <div data-reveal><dt>Carrozzeria</dt><dd>Barchetta<small>due posti, passo accorciato</small></dd></div>
        <div data-reveal><dt>Base</dt><dd>GranTurismo<small>Maserati, reinterpretata</small></dd></div>
      </dl>
      <div className="h-venere-actions">
        <Link className="u-button is-solid" href="/venere/">Esplora Venere <span aria-hidden="true">↗</span></Link>
        <Link className="u-button" href="/configuratore/">Configurala <span aria-hidden="true">↗</span></Link>
      </div>
    </section>

    <ColourStudio />

    <section className="h-collection" aria-labelledby="h-collection-title">
      <div className="h-collection-head">
        <div data-reveal><p className="u-kicker">La collezione</p><h2 id="h-collection-title" className="u-h2" style={{ marginTop: 24 }}>Due progetti.<br /><em>Una sola idea.</em></h2></div>
        <p className="u-body" data-reveal>Ogni Unica parte da una meccanica eccezionale e da una storia da raccontare di nuovo.</p>
      </div>
      <div className="h-models">
        <Link className="h-model" href="/venere/" data-reveal>
          <img src={photo("rear-three-quarter")} alt="" loading="lazy" width={2200} height={1228} />
          <div className="h-model-top"><span>01 · Gran Turismo</span><span>V8 aspirato</span></div>
          <div className="h-model-bottom"><div><img src={asset("/images/venere-wordmark.png")} alt="Venere" loading="lazy" /><p>Una nuova libertà. Sei rapporti, tre pedali.</p></div><span className="h-model-go" aria-hidden="true">↗</span></div>
        </Link>
        <Link className="h-model h-model-breadvan" href="/breadvan/" data-reveal>
          <img src={asset("/images/breadvan-preview.png")} alt="" loading="lazy" width={1672} height={941} />
          <div className="h-model-top"><span>02 · In sviluppo</span><span>V12</span></div>
          <div className="h-model-bottom"><div><img src={asset("/images/breadvan-wordmark.png")} alt="Breadvan" loading="lazy" /><p>Una leggenda ribelle. Un nuovo capitolo.</p></div><span className="h-model-go" aria-hidden="true">↗</span></div>
        </Link>
      </div>
    </section>

    <section className="h-method u-light" aria-labelledby="h-method-title">
      <div className="h-method-head">
        <div data-reveal><p className="u-kicker">Il metodo</p><h2 id="h-method-title" className="u-h2" style={{ marginTop: 24 }}>Dal primo incontro<br /><em>alla prima strada.</em></h2></div>
        <p className="u-body" data-reveal>Una Unica non si sceglie da un catalogo. Si costruisce attraverso un dialogo diretto con chi la disegna e la realizza, fino all’ultimo dettaglio.</p>
      </div>
      <ol className="h-steps">
        {steps.map((step, i) => <li key={step.title} data-reveal><span className="u-index">0{i + 1} / 04</span><h3 className="u-h3">{step.title}</h3><p>{step.text}</p></li>)}
      </ol>
    </section>

    <ScrollVar as="section" className="h-atelier" aria-labelledby="h-atelier-title">
      <img src={asset("/images/atelier/atelier.png")} alt="L’atelier Unica Automobili con Venere e Breadvan" loading="lazy" width={1672} height={941} style={{ transform: "translate3d(0, calc((var(--p, .5) - .5) * -12%), 0)" }} />
      <div className="h-atelier-copy">
        <div data-reveal><p className="u-kicker">L’atelier</p><h2 id="h-atelier-title" className="u-h1" style={{ marginTop: 24 }}>Dove l’idea<br />diventa <em>materia.</em></h2></div>
        <div data-reveal><p className="u-body">Il cliente non osserva il progetto da lontano: entra in atelier, incontra chi costruisce la sua automobile e ne segue ogni passaggio.</p><Link className="u-button" href="/atelier/">Vivi l’atelier <span aria-hidden="true">↗</span></Link></div>
      </div>
    </ScrollVar>

    <Enquiry id="contatti-home" />
  </div>;
}
