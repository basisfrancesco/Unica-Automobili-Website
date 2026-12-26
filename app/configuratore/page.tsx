"use client";
import Link from "next/link";
import { useEffect, useState, type CSSProperties } from "react";
import VenereRender, { preloadRender } from "../components/VenereRender";
import { renderColours, renderGroups, renderViews, selectedOverlays, type RenderView } from "../lib/venere-renders";
import { CONTACT_EMAIL } from "../lib/site";
import "./configurator.css";

const combinations = renderColours.length * renderGroups.reduce((total, group) => total * group.options.length, 1);

/** Reads `#carrozzeria=blu&cerchi=nero…` so a configuration can be shared as a link. */
function readHash() {
  const params = new URLSearchParams(window.location.hash.slice(1));
  const colour = Math.max(0, renderColours.findIndex(item => item.slug === params.get("carrozzeria")));
  const selection: Record<string, number> = {};
  renderGroups.forEach(group => {
    const index = group.options.findIndex(option => option.slug === params.get(group.label.toLowerCase()));
    if (index > 0) selection[group.id] = index;
  });
  const view = renderViews.some(item => item.id === params.get("vista")) ? params.get("vista") as RenderView : "side";
  return { colour, selection, view };
}

export default function ConfiguratorPage() {
  const [colourIndex, setColourIndex] = useState(0);
  const [selection, setSelection] = useState<Record<string, number>>({});
  const [viewId, setViewId] = useState<RenderView>("side");
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);
  const colour = renderColours[colourIndex];
  const view = renderViews.find(item => item.id === viewId)!;
  const overlays = selectedOverlays(selection, viewId);
  const choices = renderGroups.map(group => ({ ...group, selected: group.options[selection[group.id] ?? 0] }));
  const description = choices.map(group => `${group.label}: ${group.selected.name}`).join(", ");
  const label = `Venere ${colour.name}, ${description}, vista ${view.label.toLowerCase()}`;
  const warmView = (id: RenderView) => preloadRender(colour.images[id], selectedOverlays(selection, id));

  useEffect(() => {
    const apply = () => { const state = readHash(); setColourIndex(state.colour); setSelection(state.selection); setViewId(state.view); };
    const frame = requestAnimationFrame(() => { apply(); setHydrated(true); });
    window.addEventListener("hashchange", apply);
    return () => { cancelAnimationFrame(frame); window.removeEventListener("hashchange", apply); };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    const params = new URLSearchParams({ carrozzeria: colour.slug });
    choices.forEach(group => params.set(group.label.toLowerCase(), group.selected.slug));
    if (viewId !== "side") params.set("vista", viewId);
    window.history.replaceState(null, "", `#${params.toString()}`);
  });

  const share = async () => {
    try { await navigator.clipboard.writeText(window.location.href); setCopied(true); setTimeout(() => setCopied(false), 2200); } catch { /* clipboard unavailable: the address bar already holds the link */ }
  };

  const buildMail = () => `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`La mia Venere — ${colour.name}`)}&body=${encodeURIComponent(`Vorrei approfondire questa configurazione di Venere.\n\nCarrozzeria: ${colour.name}\n${choices.map(group => `${group.label}: ${group.selected.name}`).join("\n")}\n\nLink: ${window.location.href}\n`)}`;

  return <main className="venere-studio">
    <header className="studio-header">
      <Link href="/venere/" className="studio-back"><span aria-hidden="true">←</span> Venere</Link>
      <h1>Configuratore <em>Venere</em></h1>
      <span className="studio-edition">{combinations.toLocaleString("it-IT")} combinazioni</span>
    </header>
    <div className="studio-workspace">
      <nav className="studio-views" aria-label="Scegli la vista dell’auto">
        <span className="studio-eyebrow">Vista</span>
        {renderViews.map((item, index) => <button key={item.id} type="button" className={view.id === item.id ? "selected" : ""}
          aria-pressed={view.id === item.id} onPointerEnter={() => warmView(item.id)} onFocus={() => warmView(item.id)} onClick={() => setViewId(item.id)}>
          <span className="studio-view-number">0{index + 1}</span>
          <VenereRender source={colour.thumbnails[item.id]} overlays={[]} framing={item.framing} height={item.height} label="" thumbnail />
          <span>{item.label}</span>
        </button>)}
      </nav>
      <section className="studio-stage" aria-label="Anteprima della tua Venere">
        <div className="studio-stage-heading"><span className="studio-eyebrow">La tua Venere</span><span className="studio-view-indicator">{view.label} · {renderViews.findIndex(item => item.id === viewId) + 1}/{renderViews.length}</span></div>
        <div className="studio-image"><div className="studio-plate"><VenereRender source={colour.images[viewId]} overlays={overlays} framing={view.framing} height={view.height} label={label} /></div></div>
        <div className="studio-caption">
          <div><span className="studio-eyebrow">Carrozzeria</span><h2 key={colour.slug}>{colour.name}</h2></div>
          <ul>{choices.map(group => <li key={group.id}><span>{group.label}</span>{group.selected.name}</li>)}</ul>
        </div>
      </section>
      <aside className="studio-panel" aria-label="Personalizza la tua Venere">
        <nav className="studio-material-nav" aria-label="Vai alla personalizzazione">
          <button type="button" onClick={() => document.getElementById("studio-paint")?.scrollIntoView({ block: "start", behavior: "smooth" })}>Carrozzeria</button>
          {choices.map(group => <button type="button" key={group.id} onClick={() => document.getElementById(`studio-${group.id}`)?.scrollIntoView({ block: "start", behavior: "smooth" })}>{group.label}</button>)}
        </nav>
        <div className="studio-options" tabIndex={0} role="region" aria-label="Personalizzazioni disponibili, menu scorrevole">
          <fieldset className="studio-section" id="studio-paint">
            <legend><span>01</span>Carrozzeria</legend><p>{renderColours.length} tinte · <strong>{colour.name}</strong></p>
            <div className="studio-swatches studio-swatches-paint">
              {renderColours.map((option, index) => <label key={option.slug} className={colour.slug === option.slug ? "chosen" : ""}
                onPointerEnter={() => preloadRender(option.images[viewId], overlays)}>
                <input type="radio" name="paint" value={option.slug} checked={colour.slug === option.slug}
                  onFocus={() => preloadRender(option.images[viewId], overlays)} onChange={() => setColourIndex(index)} />
                <span className="studio-swatch" style={{ "--finish": option.sample } as CSSProperties} aria-hidden="true" />
                <span className="studio-option-name">{option.name}</span>
              </label>)}
            </div>
          </fieldset>
          {choices.map((group, groupIndex) => <fieldset key={group.id} id={`studio-${group.id}`} className="studio-section">
            <legend><span>0{groupIndex + 2}</span>{group.label}</legend>
            <p>{group.options.length} finiture · <strong>{group.selected.name}</strong>{group.id !== "interior" && viewId !== "side" && <><br />Visibile nella vista laterale.</>}</p>
            <div className="studio-swatches studio-swatches-paint">
              {group.options.map((option, index) => {
                const next = { ...selection, [group.id]: index };
                const warm = () => preloadRender(colour.images[viewId], selectedOverlays(next, viewId));
                return <label key={option.slug} className={group.selected.slug === option.slug ? "chosen" : ""} onPointerEnter={warm}>
                  <input type="radio" name={group.id} value={option.slug} checked={group.selected.slug === option.slug} onFocus={warm} onChange={() => setSelection(next)} />
                  <span className="studio-swatch" style={{ "--finish": option.sample } as CSSProperties} aria-hidden="true" />
                  <span className="studio-option-name">{option.name}</span>
                </label>;
              })}
            </div>
          </fieldset>)}
          <section className="studio-summary" aria-label="Riepilogo configurazione"><h3>La tua selezione</h3>
            <dl><div><dt>Modello</dt><dd>Venere</dd></div><div><dt>Carrozzeria</dt><dd>{colour.name}</dd></div>
              {choices.map(group => <div key={group.id}><dt>{group.label}</dt><dd>{group.selected.name}</dd></div>)}
            </dl>
          </section>
        </div>
        <div className="studio-actions">
          <button type="button" onClick={() => { setColourIndex(0); setSelection({}); setViewId("side"); }}>Ripristina</button>
          <button type="button" onClick={share} aria-live="polite">{copied ? "Link copiato ✓" : "Copia link"}</button>
          <a href={`mailto:${CONTACT_EMAIL}`} onClick={event => { event.currentTarget.href = buildMail(); }}>Invia all’atelier <span aria-hidden="true">↗</span></a>
        </div>
      </aside>
    </div>
    <p className="studio-announcement" role="status" aria-live="polite">{label}.</p>
  </main>;
}
