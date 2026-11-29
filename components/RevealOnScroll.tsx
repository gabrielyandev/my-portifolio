"use client";

import type { ReactNode, CSSProperties } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  className?: string;
  style?: CSSProperties;
}

/**
 * Keeps sections immediately legible on SSR, anchor navigation, and fast scrolling
 * without trapping content behind opacity: 0 IntersectionObserver states.
 */
export default function RevealOnScroll({
  children,
  className = "",
  style
}: RevealOnScrollProps) {
  return (
    <div className={className} style={style}>
      {children}
    </div>
  );
}
