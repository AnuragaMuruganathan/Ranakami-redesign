"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { focus } from "@/lib/images";
import { getLenis } from "./SmoothScroll";

export type Photo = { src: string; alt: string };

// Spans for 10 photos: gapless in both the 2-column and 4-column grid.
const BIG = "col-span-2 row-span-2";
const WIDE = "col-span-2";
const PATTERN = [BIG, "", "", "", "", WIDE, WIDE, "", "", WIDE];

export default function Gallery({ photos }: { photos: Photo[] }) {
  const [open, setOpen] = useState<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (d: number) => setOpen((i) => (i === null ? i : (i + d + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const lenis = getLenis();
    lenis?.stop();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") step(1);
      if (e.key === "ArrowLeft") step(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      lenis?.start();
    };
  }, [open, close, step]);

  return (
    <>
      <ul className="grid auto-rows-[38vw] grid-cols-2 gap-2 sm:auto-rows-[26vw] md:gap-3 lg:auto-rows-[min(17vw,250px)] lg:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.src} className={PATTERN[i] ?? ""}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              aria-label={`Open photo: ${p.alt}`}
              className="group relative block size-full overflow-hidden rounded-[18px]"
            >
              <Image
                src={p.src}
                alt={p.alt}
                fill
                sizes={PATTERN[i] ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                style={focus(p.src)}
                className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-105"
              />
            </button>
          </li>
        ))}
      </ul>

      <AnimatePresence>
        {open !== null && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Photo viewer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="on-dark fixed inset-0 z-[70] flex items-center justify-center bg-plum-deep/95 p-3 backdrop-blur md:p-10"
            onClick={close}
          >
            <motion.div
              key={open}
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              className="relative h-full max-h-[80svh] w-full max-w-6xl"
              onClick={(e) => e.stopPropagation()}
            >
              <Image src={photos[open].src} alt={photos[open].alt} fill sizes="100vw" quality={80} className="object-contain" />
            </motion.div>
            <p className="absolute bottom-5 left-1/2 -translate-x-1/2 text-sm text-cream/80">
              {open + 1} / {photos.length}
            </p>
            <button
              type="button"
              onClick={close}
              aria-label="Close photo viewer"
              autoFocus
              className="absolute top-4 right-4 grid size-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20"
            >
              <X className="size-6" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(-1);
              }}
              aria-label="Previous photo"
              className="absolute left-3 grid size-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 md:left-6"
            >
              <ChevronLeft className="size-6" aria-hidden />
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                step(1);
              }}
              aria-label="Next photo"
              className="absolute right-3 grid size-12 place-items-center rounded-full bg-cream/10 text-cream hover:bg-cream/20 md:right-6"
            >
              <ChevronRight className="size-6" aria-hidden />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
