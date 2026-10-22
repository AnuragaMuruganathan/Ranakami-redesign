import Image from "next/image";
import Link from "next/link";
import ParallaxImage from "@/components/ParallaxImage";
import RiseIn from "@/components/RiseIn";
import ServiceCard from "@/components/ServiceCard";
import CtaBand from "@/components/CtaBand";
import type { Category } from "@/data/categories";
import { servicesIn } from "@/data/services";
import { focus } from "@/lib/images";

const BIG = "md:col-span-6 lg:col-span-4 lg:row-span-2";
const SMALL = "md:col-span-3 lg:col-span-2";
const HALF = "md:col-span-3";
const FULL = "md:col-span-6";

/** Gapless bento spans for any count: groups of five, alternating sides. */
function spans(n: number) {
  const out: { cls: string; big: boolean }[] = [];
  for (let start = 0, g = 0; start < n; start += 5, g++) {
    const k = Math.min(5, n - start);
    const group =
      k === 5
        ? g % 2
          ? [SMALL, BIG, SMALL, HALF, HALF]
          : [BIG, SMALL, SMALL, HALF, HALF]
        : k === 4
          ? [BIG, SMALL, SMALL, FULL]
          : k === 3
            ? [BIG, SMALL, SMALL]
            : k === 2
              ? [HALF, HALF]
              : [FULL];
    out.push(...group.map((cls) => ({ cls, big: cls === BIG })));
  }
  return out;
}

export default function CategoryView({ category }: { category: Category }) {
  const list = servicesIn(category.slug);
  const layout = spans(list.length);
  // Long categories read better as a compact list on phones.
  const compact = list.length > 6;

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="on-dark relative h-[min(78svh,760px)] min-h-[520px] overflow-hidden rounded-[26px] text-cream md:rounded-[32px]">
          <ParallaxImage src={category.image} alt="" sizes="100vw" preload strength={10} className="absolute inset-0" />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/95 via-plum-deep/45 to-plum-deep/10" />
          <RiseIn className="relative flex h-full flex-col justify-end p-5 md:p-10 lg:p-14">
            <div className="overflow-hidden pb-[0.08em]">
              <h1 data-rise className="display text-[clamp(3.2rem,10vw,9rem)]">
                {category.name}
              </h1>
            </div>
            <div className="mt-5 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <p data-rise className="max-w-xl text-[clamp(1.4rem,2.4vw,2rem)] leading-tight font-bold italic text-cream">
                {category.tagline}
              </p>
              <p data-rise className="max-w-md text-lede text-cream">
                {category.intro}
              </p>
            </div>
          </RiseIn>
        </div>
      </section>

      <section className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="title text-[clamp(2.2rem,4.6vw,4.25rem)] leading-[0.98] text-plum">
            {list.length} ways to begin
          </h2>
          <p className="max-w-sm text-muted">Every session is held in person at Ranakami, by appointment.</p>
        </div>
        {compact && (
          <ul className="mt-8 grid gap-3 md:hidden">
            {list.map((s) => (
              <li key={s.slug}>
                <Link href={`/${s.slug}`} className="flex items-center gap-4 rounded-[18px] bg-lilac p-3 pr-4">
                  <span className="relative size-20 shrink-0 overflow-hidden rounded-[14px]">
                    <Image src={s.image} alt="" fill sizes="80px" style={focus(s.image)} className="object-cover" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-lg leading-tight font-bold text-ink">{s.name}</span>
                    <span className="mt-1 line-clamp-2 text-sm text-muted">{s.tagline}</span>
                  </span>
                  <span className="shrink-0 text-sm font-bold text-plum">{s.duration} min</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
        <div
          className={`mt-8 gap-4 md:mt-10 md:grid md:grid-flow-dense md:grid-cols-6 lg:auto-rows-[minmax(21rem,auto)] ${compact ? "hidden" : "grid"}`}
        >
          {list.map((s, i) => (
            <ServiceCard
              key={s.slug}
              service={s}
              className={layout[i].cls}
              sizes={layout[i].big ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"}
            />
          ))}
        </div>
      </section>

      <CtaBand
        line={category.closing}
        cta={category.cta}
        message={`Hi Ranakami, I’d like to know more about your ${category.name.toLowerCase()} sessions.`}
      />
    </>
  );
}
