import Link from "next/link";
import { asset } from "../lib/assets";

const photo = (name: string) => asset(`/images/V3/web/${name}.webp`);

/** The two Unica projects as large photographic cards. */
export default function ModelCards() {
  return <>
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
  </>;
}
