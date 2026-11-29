"use client";

import type { CSSProperties } from "react";

interface BorderBeamProps {
  size?: number;
  duration?: number;
  delay?: number;
  colorFrom?: string;
  colorTo?: string;
  borderWidth?: number;
}

/**
 * Adapted from Magic UI's BorderBeam using pure CSS offset-path animation.
 */
export function BorderBeam({
  size = 110,
  duration = 8,
  delay = 0,
  colorFrom = "#c084fc",
  colorTo = "#6366f1",
  borderWidth = 1.5
}: BorderBeamProps) {
  return (
    <div
      className="border-beam-wrapper"
      aria-hidden="true"
      style={
        {
          "--beam-size": `${size}px`,
          "--beam-duration": `${duration}s`,
          "--beam-delay": `-${delay}s`,
          "--beam-from": colorFrom,
          "--beam-to": colorTo,
          "--beam-width": `${borderWidth}px`
        } as CSSProperties
      }
    >
      <div className="border-beam-light" />
    </div>
  );
}
