"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { asset } from "../lib/assets";
import { CONTACT_EMAIL, CITY } from "../lib/site";

const nav = [
  { href: "/venere/", label: "Venere", index: "01" },
  { href: "/breadvan/", label: "Breadvan", index: "02" },
  { href: "/configuratore/", label: "Configuratore", index: "03" },
  { href: "/atelier/", label: "Atelier", index: "04" },
  { href: "/chi-siamo/", label: "Chi siamo", index: "05" },
];

export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const cleanPath = pathname.replace(/\/$/, "") || "/";
  const isConfigurator = cleanPath === "/configuratore";
  const pageHasEnquiry = ["/", "/atelier", "/venere", "/breadvan"].includes(cleanPath);
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const progress = useRef<HTMLDivElement>(null);

  const isCurrent = (href: string) => cleanPath === href.replace(/\/$/, "");

  useEffect(() => {
    let last = window.scrollY;
    let frame = 0;
    const update = () => {
      frame = 0;
      const y = window.scrollY;
      setScrolled(y > 40);
      // Tuck the header away while reading downwards; bring it back on any upward intent.
      if (y < 640 || y < last - 4) setHidden(false);
      else if (y > last + 4) setHidden(true);
      last = y;
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (progress.current) progress.current.style.transform = `scaleX(${total > 0 ? y / total : 0})`;
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMenuOpen(false); };
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("keydown", onKey);
    update();

    const revealItems = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    revealItems.forEach((element, index) => element.style.setProperty("--reveal-delay", `${(index % 3) * 90}ms`));
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => {
        if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
      }),
      { threshold: 0.12, rootMargin: "0px 0px -6% 0px" },
    );
    revealItems.forEach(element => observer.observe(element));
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("keydown", onKey);
      if (frame) cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle("menu-locked", menuOpen);
    return () => document.body.classList.remove("menu-locked");
  }, [menuOpen]);

  useEffect(() => {
    const breakpoint = window.matchMedia("(min-width: 1101px)");
    const close = () => { if (breakpoint.matches) setMenuOpen(false); };
    breakpoint.addEventListener("change", close);
    return () => breakpoint.removeEventListener("change", close);
  }, []);

  const headerClass = ["site-header", scrolled || menuOpen ? "scrolled" : "", hidden && !menuOpen ? "is-hidden" : ""].filter(Boolean).join(" ");

  return <>
    <a className="skip-link" href="#contenuto">Vai al contenuto</a>
    {!isConfigurator && <div className="scroll-progress" ref={progress} style={{ transform: "scaleX(0)" }} aria-hidden="true" />}
    <header className={headerClass}>
      <Link className="brand" href="/" onClick={() => setMenuOpen(false)} aria-label="Unica Automobili, homepage">
        <img src={asset("/images/unica-mark.png")} alt="" width={30} height={39} />
        <span>UNICA <small>AUTOMOBILI</small></span>
      </Link>
      <nav className="desktop-nav" aria-label="Navigazione principale">
        {nav.map(item => <Link key={item.href} href={item.href} className={isCurrent(item.href) ? "nav-current" : ""} aria-current={isCurrent(item.href) ? "page" : undefined}>{item.label}</Link>)}
      </nav>
      <div className="header-actions">
        <Link className="header-cta" href="/atelier/#contatti"><i aria-hidden="true" />Inizia il tuo progetto</Link>
        <button type="button" className={menuOpen ? "menu-button active" : "menu-button"} onClick={() => setMenuOpen(open => !open)} aria-expanded={menuOpen} aria-controls="unica-menu">
          {menuOpen ? "Chiudi" : "Menu"}<b aria-hidden="true" />
        </button>
      </div>
    </header>

    <div className={menuOpen ? "menu-overlay open" : "menu-overlay"} id="unica-menu" aria-hidden={!menuOpen} inert={!menuOpen}
      onClick={event => { if ((event.target as Element).closest("a")) setMenuOpen(false); }}>
      <nav aria-label="Menu">
        <Link href="/" style={{ "--i": 0 } as React.CSSProperties}><small>00</small>Home</Link>
        {nav.map((item, i) => <Link key={item.href} href={item.href} style={{ "--i": i + 1 } as React.CSSProperties}><small>{item.index}</small>{item.label}</Link>)}
        <Link href="/atelier/#contatti" style={{ "--i": nav.length + 1 } as React.CSSProperties}><small>06</small><em>Contatti</em></Link>
      </nav>
      <div className="menu-overlay-foot"><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a><span>{CITY}, Italia</span></div>
    </div>

    <div id="contenuto">{children}</div>

    {!isConfigurator && <footer className="site-footer">
      {!pageHasEnquiry && <div className="footer-cta">
        <h2 className="u-h2" data-reveal>Ogni Unica inizia con <em>una conversazione.</em></h2>
        <div className="footer-cta-side" data-reveal>
          <p>Raccontaci come guidi, cosa ami e cosa nessuna automobile di serie è riuscita a darti. Rispondiamo personalmente.</p>
          <Link className="u-button is-solid" href="/atelier/#contatti">Inizia il tuo progetto <span aria-hidden="true">↗</span></Link>
        </div>
      </div>}
      <div className="footer-grid">
        <div>
          <Link className="brand" href="/" aria-label="Unica Automobili, homepage"><img src={asset("/images/unica-mark.png")} alt="" width={30} height={39} /><span>UNICA <small>AUTOMOBILI</small></span></Link>
          <p className="footer-brand-note" style={{ marginTop: 24 }}>Carrozzeria contemporanea italiana. Automobili irripetibili, costruite attorno a chi le guiderà.</p>
        </div>
        <div><h3>Collezione</h3><ul><li><Link href="/venere/">Venere</Link></li><li><Link href="/breadvan/">Breadvan</Link></li><li><Link href="/configuratore/">Configuratore</Link></li></ul></div>
        <div><h3>Maison</h3><ul><li><Link href="/atelier/">Atelier</Link></li><li><Link href="/chi-siamo/">Chi siamo</Link></li><li><Link href="/atelier/#contatti">Contatti</Link></li></ul></div>
        <div><h3>Contatti</h3><ul><li><a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></li><li><span style={{ color: "var(--text-dim)" }}>{CITY}, Italia</span></li></ul></div>
      </div>
      <span className="footer-wordmark" aria-hidden="true">Unica</span>
      <div className="footer-legal"><span>© {new Date().getFullYear()} Unica Automobili</span><span>Carrozzeria contemporanea · {CITY}</span><a href="#contenuto">Torna su ↑</a></div>
    </footer>}
  </>;
}
