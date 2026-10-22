import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, Clock, MessageCircle } from "lucide-react";
import ParallaxImage from "@/components/ParallaxImage";
import RiseIn from "@/components/RiseIn";
import BenefitGrid from "@/components/BenefitGrid";
import CtaBand from "@/components/CtaBand";
import ServiceCard from "@/components/ServiceCard";
import { getCategory } from "@/data/categories";
import { servicesIn, type Service } from "@/data/services";
import { focus } from "@/lib/images";
import { whatsappLink } from "@/lib/site";

export default function ServiceView({ service: s }: { service: Service }) {
  const category = getCategory(s.category)!;
  const siblings = servicesIn(s.category);
  const at = siblings.findIndex((x) => x.slug === s.slug);
  const related = [1, 2, 3].map((n) => siblings[(at + n) % siblings.length]).filter((x) => x.slug !== s.slug);
  const message = `Hi Ranakami, I’d like to book ${s.name}.`;

  const facts = [
    { term: "Duration", value: `${s.duration} minutes` },
    ...(s.notes?.length ? [{ term: "Format", value: s.notes.join(". ") }] : []),
    { term: "Where", value: "Ranakami, Penestanan, Ubud" },
    { term: "Booking", value: "By appointment on WhatsApp" },
  ];

  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="grid gap-2 md:gap-3 lg:h-[min(calc(100svh-112px),760px)] lg:min-h-[560px] lg:grid-cols-2">
          <ParallaxImage
            src={s.image}
            alt={`${s.name} at Ranakami Wellness`}
            sizes="(min-width: 1024px) 50vw, 100vw"
            preload
            className="h-[52svh] min-h-[340px] rounded-[26px] md:rounded-[32px] lg:order-2 lg:h-auto"
          />
          <RiseIn className="on-dark flex flex-col justify-between gap-10 rounded-[26px] bg-plum p-6 text-cream md:rounded-[32px] md:p-10 lg:p-12">
            <Link
              href={`/${category.slug}`}
              data-rise
              className="inline-flex min-h-11 items-center gap-1 self-start text-cream/80 transition-colors hover:text-cream"
            >
              <ChevronLeft className="size-4" aria-hidden />
              {category.name}
            </Link>
            <div>
              <div className="overflow-hidden pb-[0.08em]">
                <h1 data-rise className="display text-[clamp(3rem,6.6vw,6.75rem)]">
                  {s.name}
                </h1>
              </div>
              <p data-rise className="mt-4 max-w-lg text-[clamp(1.3rem,2vw,1.75rem)] leading-snug italic text-cream/90">
                {s.tagline}
              </p>
              <div data-rise className="mt-8 flex flex-wrap items-center gap-3">
                <span className="inline-flex min-h-12 items-center gap-2 rounded-full bg-cream/12 px-5 font-bold">
                  <Clock className="size-4 text-sage" aria-hidden />
                  {s.duration} min / session
                </span>
                <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer" className="btn btn-cream w-full sm:w-auto">
                  <MessageCircle className="size-[1.1rem]" aria-hidden />
                  {s.cta}
                </a>
              </div>
            </div>
          </RiseIn>
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-4 px-4 py-14 md:gap-5 md:px-8 md:py-20 lg:grid-cols-12">
        <div className="flex flex-col gap-5 lg:col-span-7">
          <p className="text-[clamp(1.6rem,2.6vw,2.4rem)] leading-[1.25] text-ink">{s.intro}</p>

          {s.options && (
            <div className="grid gap-4 sm:grid-cols-2">
              {s.options.map((o) => (
                <div key={o.title} className="rounded-[22px] bg-lilac p-6">
                  <p className="text-sm text-muted">{o.detail}</p>
                  <h3 className="mt-1 text-2xl font-bold text-plum">{o.title}</h3>
                  <p className="mt-2">{o.text}</p>
                </div>
              ))}
            </div>
          )}

          <dl
            className={`grid gap-px overflow-hidden rounded-[22px] bg-plum/15 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2 ${s.detail ? "" : "lg:hidden"}`}
          >
            {facts.map((f) => (
              <div key={f.term} className="bg-linen p-5">
                <dt className="text-sm text-muted">{f.term}</dt>
                <dd className="mt-1 text-[1.1rem] font-bold text-ink">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="lg:col-span-5">
          {s.detail ? (
            <div className="relative aspect-[4/3] overflow-hidden rounded-[22px] lg:aspect-auto lg:h-full lg:min-h-[420px]">
              <Image
                src={s.detail}
                alt={`${s.name} at Ranakami`}
                fill
                sizes="(min-width: 1024px) 40vw, 100vw"
                style={focus(s.detail)}
                className="object-cover"
              />
            </div>
          ) : (
            <dl className="hidden h-full flex-col justify-between gap-6 rounded-[22px] bg-lilac p-7 lg:flex">
              {facts.map((f) => (
                <div key={f.term}>
                  <dt className="text-sm text-muted">{f.term}</dt>
                  <dd className="mt-1 text-[1.35rem] font-bold text-plum">{f.value}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      <BenefitGrid title={s.benefitsTitle ?? "Benefits"} items={s.benefits} />

      <CtaBand line={s.closing} cta={s.cta} message={message} />

      <section className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <h2 className="title text-[clamp(2rem,4vw,3.5rem)] leading-none text-plum">More {category.name.toLowerCase()}</h2>
          <Link href={`/${category.slug}`} className="btn btn-ghost self-start text-plum md:self-auto">
            View all
          </Link>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {related.map((r) => (
            <ServiceCard key={r.slug} service={r} />
          ))}
        </div>
      </section>
    </>
  );
}
