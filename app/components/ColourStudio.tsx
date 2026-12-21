"use client";

import Link from "next/link";
import { useState, type CSSProperties } from "react";
import VenereRender, { preloadRender } from "./VenereRender";
import { renderColours, renderViews, selectedOverlays } from "../lib/venere-renders";

const side = renderViews.find(view => view.id === "side")!;
const overlays = selectedOverlays({}, "side");

/** A small slice of the configurator: pick a body colour and watch the real render change. */
export default function ColourStudio() {
  const [index, setIndex] = useState(1);
  const colour = renderColours[index];
  return <section className="h-colours u-light" aria-labelledby="h-colours-title">
    <div className="h-colours-head">
      <div data-reveal>
        <p className="u-kicker">Su misura · {renderColours.length} carrozzerie</p>
        <h2 id="h-colours-title" className="u-h2" style={{ marginTop: 24 }}>Una Venere.<br /><em>La tua.</em></h2>
      </div>
      <div data-reveal style={{ display: "grid", gap: 28, justifyItems: "start" }}>
        <p className="u-body">Colore, cerchi, pinze, interni e scarichi: oltre diecimila combinazioni, ciascuna fotografata. Scegli una tinta per iniziare, poi continua nel configuratore.</p>
        <Link className="u-button" href="/configuratore/">Apri il configuratore <span aria-hidden="true">↗</span></Link>
      </div>
    </div>
    <div className="h-colours-stage">
      <VenereRender source={colour.images.side} overlays={overlays} framing={side.framing} height={side.height} label={`Venere in ${colour.name}, vista laterale`} />
      <div className="h-colours-bar">
        <p className="h-colours-name" aria-live="polite"><span className="u-index">{String(index + 1).padStart(2, "0")} / {String(renderColours.length).padStart(2, "0")}</span><strong>{colour.name}</strong></p>
        <div className="h-swatches" role="group" aria-label="Colore carrozzeria">
          {renderColours.map((option, i) => <button key={option.slug} type="button" aria-pressed={i === index} aria-label={option.name} title={option.name}
            style={{ "--c": option.sample } as CSSProperties}
            onPointerEnter={() => preloadRender(option.images.side, overlays)} onFocus={() => preloadRender(option.images.side, overlays)}
            onClick={() => setIndex(i)} />)}
        </div>
      </div>
    </div>
  </section>;
}
