"use client";

import type { ReactNode } from "react";

interface TechMarqueeProps {
  items: string[];
  reverse?: boolean;
  speedSeconds?: number;
}

/**
 * Adapted from Magic UI's Marquee with pause-on-hover and edge fade mask.
 */
export function TechMarquee({ items, reverse = false, speedSeconds = 34 }: TechMarqueeProps) {
  const renderTrack = (keyPrefix: string): ReactNode => (
    <div
      className={`marquee-track ${reverse ? "is-reverse" : ""}`}
      style={{ animationDuration: `${speedSeconds}s` }}
      aria-hidden={keyPrefix !== "a"}
    >
      {items.map((item, idx) => (
        <span key={`${keyPrefix}-${idx}`} className="marquee-chip">
          <span className="marquee-dot" aria-hidden="true" />
          {item}
        </span>
      ))}
    </div>
  );

  return (
    <div className="marquee-viewport" role="region" aria-label="Principais tecnologias">
      {renderTrack("a")}
      {renderTrack("b")}
    </div>
  );
}
