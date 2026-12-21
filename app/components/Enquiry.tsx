"use client";

import { useState, type FormEvent } from "react";
import { CITY, CONTACT_EMAIL } from "../lib/site";

const interests = ["Venere", "Breadvan", "Un progetto su misura", "Visita in atelier"];
const timings = ["Entro 6 mesi", "Entro un anno", "Sto solo esplorando"];

/**
 * The site is static, so the enquiry is composed here and handed to the
 * visitor's own mail app: nothing is stored or sent by the page itself.
 */
export default function Enquiry({ id = "contatti", defaultInterest = "Venere", title }: { id?: string; defaultInterest?: string; title?: React.ReactNode }) {
  const [sent, setSent] = useState(false);
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const interest = String(data.get("interest") ?? "");
    const timing = String(data.get("timing") ?? "");
    const subject = `${interest} — ${name || "Nuovo progetto"}`;
    const body = [
      `Nome: ${name}`,
      `Email: ${String(data.get("email") ?? "").trim()}`,
      data.get("phone") ? `Telefono: ${String(data.get("phone")).trim()}` : "",
      `Interesse: ${interest}`,
      timing ? `Tempistiche: ${timing}` : "",
      "",
      String(data.get("message") ?? "").trim(),
    ].filter((line, i) => line || i === 5).join("\n");
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  return <section className="enquiry" id={id} aria-labelledby={`${id}-title`}>
    <div className="enquiry-intro" data-reveal>
      <p className="u-kicker">Il tuo progetto</p>
      <h2 id={`${id}-title`} className="u-h2">{title ?? <>Raccontaci<br /><em>la tua idea.</em></>}</h2>
      <p className="u-body">Il primo passo è una conversazione con i fondatori. Nessun intermediario, nessun catalogo: solo la tua idea di automobile.</p>
      <dl>
        <div><dt>Scrivici</dt><dd><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></dd></div>
        <div><dt>Atelier</dt><dd>{CITY}, Italia · su appuntamento</dd></div>
      </dl>
    </div>
    <form onSubmit={submit} data-reveal>
      <label className="field"><span>Nome e cognome</span><input name="name" autoComplete="name" required placeholder="Come ti chiami" /></label>
      <label className="field"><span>Email</span><input name="email" type="email" autoComplete="email" required placeholder="nome@email.com" /></label>
      <fieldset className="field wide" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ padding: 0, marginBottom: 14 }}><span className="field-legend">Mi interessa</span></legend>
        <div className="chips">{interests.map(option => <label key={option}><input type="radio" name="interest" value={option} defaultChecked={option === defaultInterest} /><span>{option}</span></label>)}</div>
      </fieldset>
      <fieldset className="field wide" style={{ border: 0, padding: 0, margin: 0 }}>
        <legend style={{ padding: 0, marginBottom: 14 }}><span className="field-legend">Tempistiche</span></legend>
        <div className="chips">{timings.map(option => <label key={option}><input type="radio" name="timing" value={option} /><span>{option}</span></label>)}</div>
      </fieldset>
      <label className="field"><span>Telefono <i style={{ fontStyle: "normal", opacity: .6 }}>(facoltativo)</i></span><input name="phone" type="tel" autoComplete="tel" placeholder="+39" /></label>
      <label className="field wide"><span>La tua idea</span><textarea name="message" rows={4} placeholder="Come guidi, cosa ami, cosa cerchi in un’automobile…" /></label>
      <div className="enquiry-submit">
        <p>{sent ? "Si è aperta la tua app di posta con il messaggio pronto: controlla e invia." : "Il messaggio si apre nella tua app di posta, pronto da inviare. Il sito non conserva i tuoi dati."}</p>
        <button className="u-button is-solid" type="submit">Prepara il messaggio <span aria-hidden="true">↗</span></button>
      </div>
    </form>
  </section>;
}
