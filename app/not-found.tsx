import Link from "next/link";

export default function NotFound() {
  return <main className="nf">
    <p className="u-kicker">Errore 404</p>
    <p className="u-display" aria-hidden="true">Fuori strada.</p>
    <h1 className="u-h3">Questa pagina non esiste, o ha preso un’altra via.</h1>
    <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
      <Link className="u-button is-solid" href="/">Torna alla home <span aria-hidden="true">↗</span></Link>
      <Link className="u-button" href="/venere/">Scopri Venere <span aria-hidden="true">↗</span></Link>
    </div>
  </main>;
}
