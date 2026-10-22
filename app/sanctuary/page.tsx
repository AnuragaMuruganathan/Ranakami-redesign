import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AirVent, Bath, BedDouble, Wifi } from "lucide-react";
import ParallaxImage from "@/components/ParallaxImage";
import RiseIn from "@/components/RiseIn";
import Gallery, { type Photo } from "@/components/Gallery";
import CtaBand from "@/components/CtaBand";
import { whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sanctuary Stay",
  description:
    "Stay in our one private room at Ranakami Wellness, Ubud. IDR 750.000 per night, minimum 3 nights, with 25% off a healing session.",
  alternates: { canonical: "/sanctuary" },
  openGraph: { images: ["/images/sanctuary-7592.webp"] },
};

const features = [
  { icon: BedDouble, title: "Comfortable bed", text: "Soft, inviting bedding for restful sleep." },
  { icon: Bath, title: "Shared bathroom", text: "Eco-friendly toiletries for a mindful touch." },
  { icon: AirVent, title: "Air conditioning", text: "Cool and comfortable in Ubud's tropical climate." },
  { icon: Wifi, title: "Free Wi-Fi", text: "Stay connected, or unplug. Your choice." },
];

const sessions = [
  { slug: "chakra-balancing", name: "Chakra Balancing" },
  { slug: "sound-journey", name: "Sound Journey" },
  { slug: "pranic-healing-2", name: "Pranic Healing" },
  { slug: "energetic-facelift", name: "Energetic Facelift" },
];

const photos: Photo[] = [
  { src: "/images/sanctuary-7601.webp", alt: "The bed dressed in white linen" },
  { src: "/images/sanctuary-7592.webp", alt: "The guest room with a macramé wall hanging" },
  { src: "/images/sanctuary-7595.webp", alt: "Writing desk and full-length mirror in the room" },
  { src: "/images/sanctuary-7608.webp", alt: "Stone basin with a carved wooden panel" },
  { src: "/images/sanctuary-7609.webp", alt: "Walk-in shower in the shared bathroom" },
  { src: "/images/sanctuary-7628.webp", alt: "Open-air terrace overlooking the rice fields" },
  { src: "/images/sanctuary-7621.webp", alt: "The tropical garden at Ranakami" },
  { src: "/images/sanctuary-7614.webp", alt: "Lounge corner with timber chairs" },
  { src: "/images/sanctuary-7630.webp", alt: "The shared kitchen" },
  { src: "/images/sanctuary-7629.webp", alt: "Daybed on the shaded terrace" },
];

const BOOK = "Hi Ranakami, I’d like to book a stay at the sanctuary.";

export default function SanctuaryPage() {
  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="on-dark relative h-[calc(100svh-80px)] min-h-[560px] overflow-hidden rounded-[26px] text-cream md:rounded-[32px] lg:h-[calc(100svh-92px)]">
          <ParallaxImage
            src="/images/sanctuary-7623.webp"
            alt="The pool and joglo house at Ranakami"
            sizes="100vw"
            preload
            strength={10}
            className="absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/90 via-plum-deep/25 to-plum-deep/10" />
          <RiseIn className="relative flex h-full flex-col justify-end p-5 md:p-10 lg:p-14">
            <div className="overflow-hidden pb-[0.08em]">
              <h1 data-rise className="display text-[clamp(3.2rem,10vw,9rem)]">
                your sanctuary awaits
              </h1>
            </div>
            <div className="mt-5 flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
              <p data-rise className="max-w-lg text-lede text-cream/90">
                One private room for solo travellers, in a garden home in Penestanan. Independent, yet never alone.
              </p>
              <div data-rise className="flex flex-wrap items-center gap-3">
                <span className="inline-flex min-h-12 items-center rounded-full bg-cream/15 px-5 font-bold backdrop-blur">
                  IDR 750.000 / night
                </span>
                <a href={whatsappLink(BOOK)} target="_blank" rel="noopener noreferrer" className="btn btn-cream w-full sm:w-auto">
                  Book your stay
                </a>
              </div>
            </div>
          </RiseIn>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-4 px-4 py-14 md:gap-5 md:px-8 md:py-20 lg:grid-cols-12">
        <div className="flex flex-col justify-between gap-8 lg:col-span-7">
          <h2 className="title text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[0.98] text-plum">
            Calm interiors, natural tones and a garden to come home to.
          </h2>
          <ul className="grid gap-px overflow-hidden rounded-[22px] bg-plum/15 sm:grid-cols-2">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4 bg-linen p-5 md:p-6">
                <Icon className="mt-1 size-6 shrink-0 text-sage-deep" aria-hidden />
                <div>
                  <h3 className="text-xl font-bold text-ink">{title}</h3>
                  <p className="text-muted">{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        <div className="on-dark relative flex flex-col justify-between gap-8 overflow-hidden rounded-[22px] bg-plum p-6 text-cream md:p-10 lg:col-span-5">
          <Image
            src="/images/ylang-2.webp"
            unoptimized
            alt=""
            width={512}
            height={512}
            className="pointer-events-none absolute -top-10 -right-12 w-44 rotate-12 md:w-56"
          />
          <div className="relative">
            <h2 className="text-2xl font-bold">Special package</h2>
            <p className="mt-4 flex items-baseline gap-2">
              <span className="text-sm text-cream/70">IDR</span>
              <span className="text-[clamp(3rem,5vw,4.5rem)] leading-none font-bold tracking-tight">750.000</span>
              <span className="text-cream/70">/ night</span>
            </p>
            <p className="mt-3 text-cream/85">
              Minimum 3 nights, so you can truly settle into Ubud’s rhythm.
            </p>
          </div>
          <div className="relative">
            <p className="font-bold text-sage">25% off one healing session</p>
            <ul className="mt-3 flex flex-wrap gap-2">
              {sessions.map((s) => (
                <li key={s.slug}>
                  <Link
                    href={`/${s.slug}`}
                    className="inline-flex min-h-10 items-center rounded-full bg-cream/12 px-4 transition-colors hover:bg-cream hover:text-plum-deep"
                  >
                    {s.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <a href={whatsappLink(BOOK)} target="_blank" rel="noopener noreferrer" className="btn btn-cream relative self-start">
            Book your stay
          </a>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 pb-14 md:px-8 md:pb-20">
        <Gallery photos={photos} />
      </section>

      <CtaBand line="Wake up to calm. Reconnect with yourself in a retreat made for your wellbeing." cta="Book your stay" message={BOOK} />
    </>
  );
}
