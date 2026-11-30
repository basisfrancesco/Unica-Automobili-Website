"use client";

import { useRef, useState, type PointerEvent } from "react";
import VenereRender from "./VenereRender";
import { renderColours, renderViews, selectedOverlays } from "../lib/venere-renders";
import { asset } from "../lib/assets";

const side = renderViews.find(view => view.id === "side")!;
const silver = renderColours.find(colour => colour.slug === "argento") ?? renderColours[0];

/**
 * Calibrated against the two actual source images (no distortion).
 * Original GranTurismo photo: 1920 × 1073 pixels.
 * Wheel centres approximately (400, 820) and (1450, 820).
 * Venere configurator render: 2200 × 654 pixels.
 * Wheel centres approximately (440, 450) and (1786, 450).
 *
 * The SVG viewBox is 1000 × 297.2044; Venere wheels therefore land at
 * x≈200 / x≈812, y≈205. Match both original wheels to those anchors using
 * a uniform image scale of ~0.583 (1120 / 1920 = 626 / 1073).
 * The actual differences in the silhouette and wheel diameter remain visible.
 */
const originalFrame = {
  x: -57,
  y: -292,
  width: 1172,
  height: 655,
};

export default function VenereTransformation() {
  const stage = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(50);

  const update = (clientX: number) => {
    const rect = stage.current?.getBoundingClientRect();
    if (!rect || rect.width <= 0) return;
    setPosition(Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)));
  };

  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") event.currentTarget.setPointerCapture(event.pointerId);
    update(event.clientX);
  };

  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" || event.currentTarget.hasPointerCapture(event.pointerId)) {
      update(event.clientX);
    }
  };

  return <section className="vt-section" id="trasformazione" aria-labelledby="vt-title">
    <div className="vt-intro" data-reveal>
      <p className="v-kicker">La trasformazione / Prima e dopo</p>
      <h2 id="vt-title">La stessa origine.<br/><em>Un’altra identità.</em></h2>
      <p>Un confronto tra la Maserati GranTurismo originale e Venere. Le due sagome condividono la stessa inquadratura: trascina il separatore per scoprire come cambiano le proporzioni.</p>
    </div>

    <div className="vt-stage" ref={stage} onPointerDown={onPointerDown} onPointerMove={onPointerMove} aria-label="Confronto fotografico interattivo: Venere a sinistra, Maserati GranTurismo originale a destra">
      <div className="vt-venere" aria-hidden="true">
        <VenereRender source={silver.images.side} framing={side.framing} height={side.height} label="Venere vista laterale, render configuratore" overlays={selectedOverlays({}, "side")} />
      </div>
      <div className="vt-granturismo" style={{ clipPath: `inset(0 0 0 ${position}%)` }} aria-hidden="true">
        <svg viewBox={side.framing} preserveAspectRatio="xMidYMid meet" focusable="false">
          <image href={asset("/images/venere/1067_p7_l.jpg")} x={originalFrame.x} y={originalFrame.y} width={originalFrame.width} height={originalFrame.height} preserveAspectRatio="none" />
        </svg>
      </div>
      <span className="vt-divider" style={{ left: `${position}%` }} aria-hidden="true"><span>‹ ›</span></span>
      <span className="vt-corner vt-corner-left">01 / Venere</span>
      <span className="vt-corner vt-corner-right">02 / GranTurismo</span>
    </div>
    <div className="vt-range">
      <label htmlFor="venere-transformation-range">Confronta le silhouette</label>
      <input id="venere-transformation-range" type="range" min={0} max={100} value={Math.round(position)} onChange={event => setPosition(Number(event.target.value))} aria-valuetext={`Venere visibile per il ${Math.round(position)} per cento`}/>
      <span>Muovi il cursore o trascina</span>
    </div>
    <p className="vt-footnote">Venere è rappresentata dal render laterale del configuratore; la GranTurismo dalla fotografia originale (Motorcar Classics). Le differenze di passo e di carrozzeria sono reali caratteristiche del confronto, non deformazioni delle immagini.</p>
  </section>;
}
