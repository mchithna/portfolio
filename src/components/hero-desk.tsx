"use client";

import { useEffect, useRef } from "react";

export function HeroDesk({ note }: { note: string }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");
    if (motion.matches || !finePointer.matches) return;

    const props = [...root.querySelectorAll<HTMLElement>("[data-depth]")];

    function onMove(event: PointerEvent) {
      if (!rootRef.current) return;
      const bounds = rootRef.current.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width - 0.5;
      const y = (event.clientY - bounds.top) / bounds.height - 0.5;
      props.forEach((prop) => {
        const depth = Number(prop.dataset.depth ?? "1");
        prop.style.transform = `translate3d(${x * depth * 14}px, ${y * depth * 10}px, 0)`;
      });
    }

    function onLeave() {
      props.forEach((prop) => {
        prop.style.transform = "translate3d(0, 0, 0)";
      });
    }

    root.addEventListener("pointermove", onMove);
    root.addEventListener("pointerleave", onLeave);
    return () => {
      root.removeEventListener("pointermove", onMove);
      root.removeEventListener("pointerleave", onLeave);
    };
  }, []);

  return (
    <div className="hero-desk" ref={rootRef} aria-hidden="true">
      <div className="desk-prop desk-note" data-depth="1.4">
        <span>{note}</span>
      </div>
      <svg className="desk-prop desk-mug" data-depth="0.8" viewBox="0 0 88 78">
        <ellipse cx="38" cy="70" rx="24" ry="5" fill="oklch(0.3 0.03 310 / 0.18)" />
        <path d="M16 22h44v34c0 8-8 14-22 14s-22-6-22-14V22Z" fill="#efe6d4" stroke="#8b7d68" strokeWidth="2" />
        <path d="M60 30h10c7 0 12 5 12 12s-5 12-12 12H60" fill="none" stroke="#8b7d68" strokeWidth="3" />
        <path d="M22 22c2-8 10-12 16-12s14 4 16 12" fill="none" stroke="#c4b49a" strokeWidth="2" />
        <path d="M28 18c1-6 5-9 10-9" fill="none" stroke="#d8cbb4" strokeWidth="1.6" />
      </svg>
      <svg className="desk-prop desk-floppy" data-depth="1.1" viewBox="0 0 84 84">
        <rect x="8" y="8" width="68" height="68" rx="3" fill="#3d3558" stroke="#241f36" strokeWidth="2" />
        <rect x="20" y="8" width="36" height="24" fill="#d9d2c4" />
        <rect x="26" y="12" width="10" height="16" fill="#3d3558" />
        <rect x="18" y="42" width="48" height="26" fill="#efe8da" />
        <rect x="24" y="48" width="36" height="4" fill="#b7ad9c" />
        <rect x="24" y="56" width="28" height="4" fill="#b7ad9c" />
      </svg>
    </div>
  );
}
