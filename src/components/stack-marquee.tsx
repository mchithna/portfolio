"use client";

import { useState } from "react";

export function StackMarquee({ items }: { items: string[] }) {
  const [paused, setPaused] = useState(false);

  if (items.length === 0) return null;

  const loop = [...items, ...items];

  return (
    <div className="stack-marquee" data-paused={paused}>
      <p className="sr-only">Project stack</p>
      <div className="stack-marquee-track">
        {loop.map((item, index) => (
          <span key={`${item}-${index}`}>{item}</span>
        ))}
      </div>
      <button
        className="marquee-toggle"
        type="button"
        aria-pressed={paused}
        onClick={() => setPaused((value) => !value)}
      >
        {paused ? "Play ticker" : "Pause ticker"}
      </button>
    </div>
  );
}
