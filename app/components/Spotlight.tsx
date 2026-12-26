"use client";

import { useEffect, useRef } from "react";

/**
 * A torch beam that follows the pointer and lifts the shadows of a dark photo.
 * Touch screens and reduced motion get a slow automatic sweep instead.
 */
export default function Spotlight({ src, alt, children }: { src: string; alt: string; children?: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = root.current;
    if (!node) return;
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)");
    const still = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0, raf = 0, x = 50, y = 55, start = 0, pointerSeen = false;
    const paint = () => { frame = 0; node.style.setProperty("--sx", `${x}%`); node.style.setProperty("--sy", `${y}%`); };
    const move = (event: PointerEvent) => {
      if (!fine.matches) return;
      pointerSeen = true;
      const rect = node.getBoundingClientRect();
      x = ((event.clientX - rect.left) / rect.width) * 100;
      y = ((event.clientY - rect.top) / rect.height) * 100;
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const sweep = (time: number) => {
      if (!start) start = time;
      if (!pointerSeen) {
        const t = (time - start) / 1000;
        x = 50 + Math.sin(t * 0.45) * 32;
        y = 52 + Math.sin(t * 0.9) * 10;
        paint();
      }
      raf = requestAnimationFrame(sweep);
    };
    paint();
    // Only animate while the photo is on screen.
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(raf);
      if (entry.isIntersecting && !still.matches) raf = requestAnimationFrame(sweep);
    });
    observer.observe(node);
    node.addEventListener("pointermove", move);
    return () => { observer.disconnect(); node.removeEventListener("pointermove", move); cancelAnimationFrame(raf); if (frame) cancelAnimationFrame(frame); };
  }, []);
  return <div ref={root} className="spotlight">
    <img className="spotlight-base" src={src} alt={alt} loading="lazy" />
    <img className="spotlight-lit" src={src} alt="" aria-hidden="true" loading="lazy" />
    {children}
  </div>;
}
