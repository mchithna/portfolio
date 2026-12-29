"use client";

import type { PointerEvent } from "react";
import type { Certification } from "../../content/schema";
import { isHttpUrl } from "@/lib/content-links";

function tilt(event: PointerEvent<HTMLElement>) {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  card.style.setProperty("--rx", `${(0.5 - y) * 10}deg`);
  card.style.setProperty("--ry", `${(x - 0.5) * 14}deg`);
  card.style.setProperty("--mx", `${x * 100}%`);
  card.style.setProperty("--my", `${y * 100}%`);
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  const card = event.currentTarget;
  card.style.setProperty("--rx", "0deg");
  card.style.setProperty("--ry", "0deg");
}

export function CertCards({ items }: { items: Certification[] }) {
  return (
    <div className="cert-deck">
      {items.map((item) => (
        <article
          key={item.id}
          className={item.featured ? "trade-card is-featured" : "trade-card"}
          onPointerMove={tilt}
          onPointerLeave={resetTilt}
        >
          <p className="os-label">{item.date}</p>
          <h3>{item.name}</h3>
          <p>{item.issuer}</p>
          {isHttpUrl(item.verifyUrl) ? (
            <a href={item.verifyUrl} target="_blank" rel="noreferrer">
              Verify credential
            </a>
          ) : (
            <p className="os-label">Verify link pending</p>
          )}
        </article>
      ))}
    </div>
  );
}
