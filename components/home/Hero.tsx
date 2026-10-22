"use client";

import Image from "next/image";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { whatsappLink } from "@/lib/site";

const slides = [
  { src: "/images/sanctuary-7623.webp", alt: "Pool and joglo house in the Ranakami garden" },
  { src: "/images/sanctuary-7629.webp", alt: "Daybed on the shaded terrace facing the rice fields" },
  { src: "/images/sanctuary-7621.webp", alt: "Tropical garden at Ranakami in Penestanan" },
];

const lines = ["feeling seen.", "feeling heard.", "feeling like home."];

const motionQuery = "(prefers-reduced-motion: reduce)";
const subscribeMotion = (cb: () => void) => {
  const mq = window.matchMedia(motionQuery);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};
const getMotion = () => window.matchMedia(motionQuery).matches;

export default function Hero() {
  const root = useRef<HTMLElement>(null);
  const [{ index, prev }, setSlide] = useState({ index: 0, prev: -1 });
  const go = (i: number) => setSlide((s) => ({ index: i, prev: s.index }));
  const reducedMotion = useSyncExternalStore(subscribeMotion, getMotion, () => false);
  const playing = !reducedMotion;
  const next = (index + 1) % slides.length;

  useEffect(() => {
    if (!playing) return;
    const t = setInterval(
      () => setSlide((s) => ({ index: (s.index + 1) % slides.length, prev: s.index })),
      6500,
    );
    return () => clearInterval(t);
  }, [playing]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({ defaults: { ease: "expo.out" } });
        tl.from("[data-frame]", { clipPath: "inset(6% 4% 6% 4% round 40px)", duration: 1.6, ease: "expo.inOut" })
          .from("[data-line]", { yPercent: 110, duration: 1.2, stagger: 0.12 }, "-=0.7")
          .from("[data-fade]", { opacity: 0, y: 24, duration: 1, stagger: 0.08 }, "-=0.8")
          .from("[data-ylang]", { opacity: 0, scale: 0.6, rotate: -40, duration: 1.6 }, "-=1.2");

        gsap.to("[data-hero-inner]", {
          yPercent: 12,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
      });
      return () => mm.revert();
    },
    { scope: root },
  );

  return (
    <section ref={root} aria-label="Welcome" className="relative mx-auto max-w-[1440px] px-4 md:px-8">
      <div
        data-frame
        className="on-dark relative h-[calc(100svh-80px)] min-h-[560px] overflow-hidden rounded-[26px] bg-plum-deep text-cream md:rounded-[32px] lg:h-[calc(100svh-92px)]"
        style={{ clipPath: "inset(0 0 0 0 round 32px)" }}
      >
        <div data-hero-inner className="absolute inset-0">
          {slides.map((s, i) => (
            <div
              key={s.src}
              aria-hidden={i !== index}
              className={`absolute inset-0 transition-opacity duration-[1600ms] ease-soft ${i === index ? "opacity-100" : "opacity-0"}`}
            >
              {/* Only the visible, outgoing and upcoming slides are mounted. */}
              {(i === index || i === prev || i === next) && (
                <Image
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="100vw"
                  quality={80}
                  preload={i === 0}
                  loading={i === 0 ? "eager" : "lazy"}
                  className={`object-cover ${i === index || i === prev ? "animate-[kenburns_9s_ease-out_forwards]" : ""} ${playing ? "" : "[animation-play-state:paused]"}`}
                />
              )}
            </div>
          ))}
        </div>
        <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/85 via-plum-deep/25 to-plum-deep/10" />
        <div className="absolute inset-0 bg-gradient-to-r from-plum-deep/45 to-transparent" />

        <Image
          data-ylang
          src="/images/ylang-2.webp"
          unoptimized
          alt=""
          width={512}
          height={512}
          className="pointer-events-none absolute top-4 right-3 w-28 rotate-[18deg] md:top-8 md:right-6 md:w-64 lg:w-80"
        />

        <div className="relative flex h-full flex-col justify-end p-5 pb-6 md:p-10 lg:p-14">
          <h1 className="display text-[clamp(2.5rem,10.8vw,9.75rem)]">
            {lines.map((l) => (
              <span key={l} className="block overflow-hidden pb-[0.08em]">
                <span data-line className="block">
                  {l}
                </span>
              </span>
            ))}
          </h1>

          <div className="mt-6 flex flex-col gap-6 md:mt-8 md:flex-row md:items-end md:justify-between">
            <p data-fade className="max-w-md text-lede text-cream/90">
              An authentic sanctuary of healing, movement and connection in the heart of Ubud.
            </p>
            <div data-fade className="flex flex-wrap items-center gap-3">
              <a
                href={whatsappLink("Hi Ranakami, I’d like to start my wellness journey.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-cream w-full sm:w-auto"
              >
                Start your journey
              </a>
              <a href="#offerings" className="btn btn-ghost w-full text-cream sm:w-auto">
                Explore offerings
              </a>
            </div>
          </div>

          <div data-fade className="mt-6 flex items-center gap-3 md:mt-8">
            <div className="flex flex-1 gap-2 md:max-w-xs" role="group" aria-label="Choose photo">
              {slides.map((s, i) => (
                <button
                  key={s.src}
                  type="button"
                  aria-label={`Show photo ${i + 1} of ${slides.length}`}
                  aria-current={i === index}
                  onClick={() => go(i)}
                  className="group relative h-11 flex-1"
                >
                  <span className="absolute inset-x-0 top-1/2 h-[3px] -translate-y-1/2 overflow-hidden rounded-full bg-cream/25">
                    <span
                      key={`${i}-${index}-${playing}`}
                      className={`block h-full origin-left rounded-full bg-cream ${
                        i < index ? "scale-x-100" : i === index ? (playing ? "animate-[grow_6.5s_linear_forwards]" : "scale-x-100") : "scale-x-0"
                      }`}
                    />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
