import Image from "next/image";
import { Check } from "lucide-react";

export default function BenefitGrid({ title, items }: { title: string; items: string[] }) {
  const cols = items.length % 4 === 0 ? "lg:grid-cols-4" : items.length % 3 === 0 ? "lg:grid-cols-3" : items.length === 5 ? "lg:grid-cols-5" : "lg:grid-cols-4";
  const smCols = items.length === 5 ? "grid-cols-2 [&>li:last-child]:col-span-2 lg:[&>li:last-child]:col-span-1" : items.length === 4 && items.some((b) => b.length > 24) ? "sm:grid-cols-2" : "grid-cols-2";
  return (
    <section className="relative overflow-hidden bg-sand">
      <Image
        src="/images/leaf-5.webp"
        unoptimized
        alt=""
        width={600}
        height={897}
        className="pointer-events-none absolute -top-10 -right-24 hidden w-80 opacity-45 md:block"
      />
      <div className="relative mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <h2 className="title max-w-xl text-[clamp(2rem,4vw,3.25rem)] text-plum">{title}</h2>
        <ul className={`mt-8 grid gap-px overflow-hidden rounded-[22px] bg-plum/15 md:mt-10 ${smCols} ${cols}`}>
          {items.map((b) => (
            <li
              key={b}
              className="flex items-center gap-3 bg-linen/80 p-4 text-[1.02rem] leading-snug font-bold text-ink sm:p-5 sm:text-[1.15rem] md:p-6 md:text-[1.25rem]"
            >
              <span className="grid size-7 shrink-0 place-items-center rounded-full bg-sage/30 text-sage-deep">
                <Check className="size-4" aria-hidden strokeWidth={3} />
              </span>
              {b}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
