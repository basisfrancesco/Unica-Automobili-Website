"use client";

import { useEffect, useRef, type ReactNode } from "react";

const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Words light up one by one as the paragraph travels through the viewport. */
export function ScrollWords({ text, accent, className }: { text: string; accent?: string; className?: string }) {
  const root = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const node = root.current;
    if (!node || reduced()) return;
    const words = Array.from(node.querySelectorAll<HTMLElement>(".w"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const progress = Math.min(1, Math.max(0, (vh * 0.85 - rect.top) / (rect.height + vh * 0.35)));
      const lit = progress * words.length;
      words.forEach((word, i) => word.style.setProperty("--o", String(Math.min(1, Math.max(0.16, 0.16 + (lit - i) * 0.84)))));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); if (frame) cancelAnimationFrame(frame); };
  }, []);
  const split = (value: string, emphasis: boolean, offset: number) => value.split(" ").filter(Boolean).map((word, i) =>
    emphasis ? <em key={offset + i} className="w">{word} </em> : <span key={offset + i} className="w">{word} </span>);
  const base = split(text, false, 0);
  return <p ref={root} className={className}>
    <span className="sr-only">{accent ? `${text} ${accent}` : text}</span>
    <span aria-hidden="true">{base}{accent && split(accent, true, base.length)}</span>
  </p>;
}

/**
 * Writes a scroll-linked custom property on the wrapped element.
 * `mode="through"` maps entering-to-leaving the viewport to 0…1;
 * `mode="exit"` maps the element's own scroll-out (for heroes) to 0…1.
 */
export function ScrollVar({ children, className, name = "--p", mode = "through", as: Tag = "div", ...rest }:
  { children: ReactNode; className?: string; name?: string; mode?: "through" | "exit"; as?: "div" | "section" } & React.HTMLAttributes<HTMLElement>) {
  const root = useRef<HTMLElement>(null);
  useEffect(() => {
    const node = root.current;
    if (!node || reduced()) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const rect = node.getBoundingClientRect();
      const vh = window.innerHeight;
      const value = mode === "exit"
        ? Math.min(1, Math.max(0, -rect.top / Math.max(1, rect.height)))
        : Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
      node.style.setProperty(name, value.toFixed(4));
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => { window.removeEventListener("scroll", schedule); window.removeEventListener("resize", schedule); if (frame) cancelAnimationFrame(frame); };
  }, [mode, name]);
  return <Tag ref={root as React.Ref<HTMLDivElement>} className={className} {...rest}>{children}</Tag>;
}

/** Headline lines that rise from a mask on first paint. */
export function MaskLines({ lines, delay = 0 }: { lines: ReactNode[]; delay?: number }) {
  return <>{lines.map((line, i) => <span key={i} className="u-mask"><span style={{ "--d": `${delay + i * 110}ms` } as React.CSSProperties}>{line}</span></span>)}</>;
}
