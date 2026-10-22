"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { focus } from "@/lib/images";

type Props = {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  imgClassName?: string;
  preload?: boolean;
  /** percentage of travel, 0 disables */
  strength?: number;
};

export default function ParallaxImage({
  src,
  alt,
  sizes,
  className = "",
  imgClassName = "",
  preload,
  strength = 8,
}: Props) {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!strength) return;
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-parallax]",
          { yPercent: -strength },
          {
            yPercent: strength,
            ease: "none",
            scrollTrigger: { trigger: root.current, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <div ref={root} className={`${className.split(" ").includes("absolute") ? "" : "relative"} overflow-hidden ${className}`}>
      <div data-parallax className="absolute -inset-y-[12%] inset-x-0">
        <Image
          src={src}
          alt={alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={80}
          style={focus(src)}
          className={`object-cover ${imgClassName}`}
        />
      </div>
    </div>
  );
}
