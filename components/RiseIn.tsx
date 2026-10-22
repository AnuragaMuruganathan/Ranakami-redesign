"use client";

import { useRef, type ReactNode } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/** Page-load entrance: children marked [data-rise] rise in sequence. */
export default function RiseIn({ children, className = "", delay = 0.15 }: { children: ReactNode; className?: string; delay?: number }) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from("[data-rise]", {
          yPercent: 60,
          opacity: 0,
          duration: 1.1,
          ease: "expo.out",
          stagger: 0.09,
          delay,
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  );
}
