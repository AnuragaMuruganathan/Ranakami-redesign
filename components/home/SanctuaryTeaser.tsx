import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import ParallaxImage from "@/components/ParallaxImage";
import { whatsappLink } from "@/lib/site";

const perks = ["Minimum 3-night stay", "25% off a healing session", "Air conditioning and free Wi-Fi"];

export default function SanctuaryTeaser() {
  return (
    <section className="relative overflow-hidden bg-sand">
      <Image
        src="/images/leaf-5.webp"
        unoptimized
        alt=""
        width={600}
        height={897}
        className="pointer-events-none absolute -bottom-24 -left-20 hidden w-72 opacity-40 lg:block"
      />
      <div className="relative mx-auto grid max-w-[1440px] gap-4 px-4 py-14 md:gap-5 md:px-8 md:py-20 lg:grid-cols-12">
        <div className="grid grid-cols-2 gap-4 md:gap-5 lg:col-span-7 lg:grid-rows-[1.35fr_1fr]">
          <ParallaxImage
            src="/images/sanctuary-7592.webp"
            alt="The guest room with a king bed and macramé wall hanging"
            sizes="(min-width: 1024px) 58vw, 100vw"
            strength={0}
            className="col-span-2 aspect-[16/10] rounded-[22px] lg:aspect-auto"
          />
          <ParallaxImage
            src="/images/sanctuary-7608.webp"
            alt="Stone basin and carved panel in the shared bathroom"
            sizes="(min-width: 1024px) 29vw, 50vw"
            strength={0}
            className="aspect-square rounded-[22px] lg:aspect-auto"
          />
          <ParallaxImage
            src="/images/sanctuary-7595.webp"
            alt="Writing desk and full-length mirror in the guest room"
            sizes="(min-width: 1024px) 29vw, 50vw"
            strength={0}
            className="aspect-square rounded-[22px] lg:aspect-auto"
          />
        </div>

        <div className="flex flex-col justify-between gap-8 rounded-[22px] bg-linen p-6 md:p-10 lg:col-span-5">
          <div>
            <h2 className="title text-[clamp(2.4rem,4.4vw,4.25rem)] leading-[0.98] text-plum">Stay in our sanctuary</h2>
            <p className="mt-4 text-[1.15rem] leading-relaxed">
              One private room for solo travellers. A friendly, serene home base for your Ubud adventure, connected
              yet independent.
            </p>
          </div>

          <div>
            <p className="flex items-baseline gap-2 text-plum">
              <span className="text-sm text-muted">IDR</span>
              <span className="text-[clamp(2.6rem,4.6vw,4rem)] leading-none font-bold tracking-tight">750.000</span>
              <span className="text-muted">/ night</span>
            </p>
            <ul className="mt-5 space-y-2">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <span className="grid size-6 shrink-0 place-items-center rounded-full bg-sage/30 text-sage-deep">
                    <Check className="size-3.5" aria-hidden strokeWidth={3} />
                  </span>
                  {p}
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href={whatsappLink("Hi Ranakami, I’d like to book a stay at the sanctuary.")}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-plum w-full sm:w-auto"
            >
              Book your stay
            </a>
            <Link href="/sanctuary" className="btn btn-ghost w-full text-plum sm:w-auto">
              See the room
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
