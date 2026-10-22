"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { categories } from "@/data/categories";
import { servicesIn } from "@/data/services";
import { focus } from "@/lib/images";

export default function Offerings() {
  const [active, setActive] = useState(0);

  return (
    <section id="offerings" className="scroll-mt-24 mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="title text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.98] text-plum">Three paths to balance</h2>
        <p className="max-w-md text-[1.15rem] text-muted">
          Personal, authentic experiences with local practitioners, for first steps or a deeper journey.
        </p>
      </div>

      <div className="mt-8 flex flex-col gap-3 md:mt-10 lg:h-[min(78svh,780px)] lg:flex-row">
        {categories.map((c, i) => {
          const list = servicesIn(c.slug);
          const isActive = active === i;
          return (
            <article
              key={c.slug}
              onMouseEnter={() => setActive(i)}
              onFocusCapture={() => setActive(i)}
              className={`on-dark group relative isolate flex min-h-[26rem] flex-col justify-end overflow-hidden rounded-[22px] text-cream transition-[flex-grow] duration-700 ease-soft lg:min-h-0 ${
                isActive ? "lg:flex-[2.1]" : "lg:flex-1"
              }`}
            >
              <Image
                src={c.cover}
                alt=""
                fill
                sizes="(min-width: 1024px) 50vw, 100vw"
                style={focus(c.cover)}
                className="-z-10 object-cover transition-transform duration-[1.4s] ease-soft group-hover:scale-105"
              />
              <span className="absolute inset-0 -z-10 bg-gradient-to-t from-plum-deep via-plum-deep/45 to-plum-deep/5" />

              <div className="p-6 md:p-8">
                <p className="text-sm text-cream/75">{list.length} experiences</p>
                <h3 className="mt-1 text-[clamp(2rem,3.2vw,3rem)] leading-none font-bold">
                  <Link href={`/${c.slug}`} className="after:absolute after:inset-0 after:content-['']">
                    {c.name}
                  </Link>
                </h3>
                <p className="mt-2 max-w-sm text-cream/90">{c.tagline}</p>
                <span aria-hidden className="mt-5 inline-flex items-center gap-2 font-bold lg:hidden">
                  Explore {c.name.toLowerCase()}
                  <ArrowRight className="size-4" />
                </span>

                <div
                  className={`hidden transition-[grid-template-rows,opacity] duration-700 ease-soft lg:grid ${
                    isActive ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                  }`}
                >
                  <ul className="relative z-10 flex min-h-0 flex-wrap gap-2 overflow-hidden pt-5">
                    {list.map((s) => (
                      <li key={s.slug}>
                        <Link
                          href={`/${s.slug}`}
                          className="inline-flex min-h-10 items-center rounded-full bg-cream/15 px-4 text-[0.95rem] backdrop-blur-md transition-colors duration-300 hover:bg-cream hover:text-plum-deep"
                        >
                          {s.name}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
