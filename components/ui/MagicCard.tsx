"use client";

import { useCallback, useRef, type ReactNode, type CSSProperties, type HTMLAttributes } from "react";

interface MagicCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  spotlightSize?: number;
}

/**
 * Adapted from Magic UI's MagicCard (spotlight cursor-tracking border & surface glow)
 * Implemented in zero-dependency React + CSS variables for fast bundle size & theme parity.
 */
export function MagicCard({
  children,
  className = "",
  style,
  spotlightSize = 280,
  onPointerMove,
  onPointerLeave,
  ...props
}: MagicCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (el && e.pointerType === "mouse") {
        const rect = el.getBoundingClientRect();
        el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        el.style.setProperty("--my", `${e.clientY - rect.top}px`);
        el.style.setProperty("--spotlight-opacity", "1");
      }
      onPointerMove?.(e);
    },
    [onPointerMove]
  );

  const handlePointerLeave = useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      const el = cardRef.current;
      if (el) {
        el.style.setProperty("--spotlight-opacity", "0");
      }
      onPointerLeave?.(e);
    },
    [onPointerLeave]
  );

  return (
    <div
      ref={cardRef}
      className={`magic-card ${className}`.trim()}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        {
          "--spotlight-size": `${spotlightSize}px`,
          ...style
        } as CSSProperties
      }
      {...props}
    >
      <div className="magic-card-spotlight" aria-hidden="true" />
      <div className="magic-card-content">{children}</div>
    </div>
  );
}
