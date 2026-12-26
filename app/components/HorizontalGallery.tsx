"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type GalleryItem = { src: string; srcSet?: string; alt: string; ratio: number; caption: string; note?: string };

/**
 * A pinned gallery that travels sideways while the page scrolls down.
 * Without fine pointer support, on short screens or with reduced motion it
 * falls back to a native swipeable strip with scroll snapping.
 */
export default function HorizontalGallery({ items, heading, id }: { items: GalleryItem[]; heading: ReactNode; id?: string }) {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLSpanElement>(null);
  const [pinned, setPinned] = useState(false);
  const [distance, setDistance] = useState(0);

  useEffect(() => {
    const media = window.matchMedia("(min-width: 900px) and (min-height: 600px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setPinned(media.matches);
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!pinned) return;
    let frame = 0;
    const measure = () => { if (track.current) setDistance(Math.max(0, track.current.scrollWidth - window.innerWidth)); };
    const update = () => {
      frame = 0;
      const node = section.current;
      if (!node || !track.current) return;
      const rect = node.getBoundingClientRect();
      const travel = Math.max(1, rect.height - window.innerHeight);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      track.current.style.transform = `translate3d(${-progress * (track.current.scrollWidth - window.innerWidth)}px,0,0)`;
      if (bar.current) bar.current.style.transform = `scaleX(${progress})`;
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const onResize = () => { measure(); schedule(); };
    measure(); update();
    const observer = new ResizeObserver(onResize);
    if (track.current) observer.observe(track.current);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", onResize);
    return () => { observer.disconnect(); window.removeEventListener("scroll", schedule); window.removeEventListener("resize", onResize); if (frame) cancelAnimationFrame(frame); if (track.current) track.current.style.transform = ""; };
  }, [pinned]);

  return <section ref={section} id={id} className={`hg${pinned ? " is-pinned" : ""}`} style={pinned ? { height: `calc(100svh + ${distance}px)` } : undefined}>
    <div className="hg-sticky">
      <div className="hg-head">{heading}<div className="hg-progress" aria-hidden="true"><span ref={bar} /></div></div>
      <div className="hg-viewport">
        <div className="hg-track" ref={track}>
          {items.map((item, i) => <figure key={item.src} className="hg-item" style={{ "--r": item.ratio } as React.CSSProperties}>
            <div className="hg-frame"><img src={item.src} srcSet={item.srcSet} sizes="(max-width: 900px) 80vw, 60vw" alt={item.alt} loading="lazy" decoding="async" /></div>
            <figcaption><span className="u-index">{String(i + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}</span><strong>{item.caption}</strong>{item.note && <span>{item.note}</span>}</figcaption>
          </figure>)}
        </div>
      </div>
    </div>
  </section>;
}
