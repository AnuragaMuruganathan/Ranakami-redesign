"use client";

import Image from "next/image";
import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

/**
 * "ranah" (land) + "kami" (our) fold together into "ranakami" as you scroll.
 */
export default function Meaning() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const q = gsap.utils.selector(root);
        const h = q("[data-h]")[0] as HTMLElement;
        const gap = q("[data-gap]")[0] as HTMLElement;
        const shift = () => h.offsetWidth + gap.offsetWidth;

        gsap.set(q("[data-final]"), { opacity: 0, y: 30 });

        const tl = gsap.timeline({
          defaults: { ease: "power2.inOut" },
          scrollTrigger: {
            trigger: root.current,
            start: "top top",
            end: "+=55%",
            scrub: 0.6,
            pin: true,
            invalidateOnRefresh: true,
          },
        });

        tl.to(q("[data-plus]"), { opacity: 0, scale: 0.4, duration: 0.25 })
          .to(q("[data-tr]"), { opacity: 0, y: -12, duration: 0.3 }, "<")
          .to(h, { opacity: 0, yPercent: 40, duration: 0.35 }, "<0.1")
          .to(q("[data-right]"), { x: () => -shift(), duration: 0.6 }, "<0.1")
          .to(q("[data-row]"), { x: () => shift() / 2, duration: 0.6 }, "<")
          .to(q("[data-final]"), { opacity: 1, y: 0, duration: 0.4, stagger: 0.1 }, "-=0.15")
          .to(q("[data-ylang]"), { rotate: 30, y: -40, duration: 1 }, 0);
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      aria-label="The meaning behind Ranakami"
      className="on-dark relative flex min-h-[72svh] flex-col items-center justify-center overflow-hidden bg-plum px-4 py-20 text-cream md:min-h-[88svh]"
    >
      <Image
        data-ylang
        src="/images/ylang-2.webp"
        unoptimized
        alt=""
        width={512}
        height={512}
        className="pointer-events-none absolute top-6 left-4 w-32 -rotate-12 md:top-10 md:w-56 lg:left-[8%]"
      />
      <Image
        src="/images/line.webp"
        unoptimized
        alt=""
        width={500}
        height={679}
        className="pointer-events-none absolute -top-10 -right-8 w-40 opacity-20 invert md:w-64"
      />

      <p className="sr-only">
        Ranakami comes from the Indonesian words ranah, meaning land, and kami, meaning our: our land.
      </p>

      <div aria-hidden className="relative -mt-[12svh]">
        <div data-row className="flex items-start justify-center text-[clamp(4.2rem,17vw,14rem)] leading-[0.9] font-bold tracking-[-0.05em] lowercase">
          <div className="relative">
            <span>rana</span>
            <span data-h className="inline-block">h</span>
            <span data-tr className="absolute top-full left-1 mt-3 text-[clamp(1.1rem,2.2vw,1.9rem)] font-normal tracking-normal text-sage italic">
              land
            </span>
          </div>
          <span data-gap className="relative inline-block h-[0.95em] w-[0.42em]">
            <span data-plus className="absolute inset-0 grid place-items-center text-[0.4em] font-normal text-sage">+</span>
          </span>
          <div data-right className="relative">
            <span>kami</span>
            <span data-tr className="absolute top-full left-1 mt-3 text-[clamp(1.1rem,2.2vw,1.9rem)] font-normal tracking-normal text-sage italic">
              our
            </span>
          </div>
        </div>
      </div>

      <div className="absolute inset-x-4 bottom-[14svh] mx-auto max-w-2xl text-center">
        <p data-final className="text-[clamp(2rem,4.5vw,3.75rem)] leading-none font-bold italic text-cream">
          our land.
        </p>
        <p data-final className="mt-4 text-lede text-cream/85">
          Our sanctuary, our safe space, our community. A place where you belong.
        </p>
      </div>
    </section>
  );
}
