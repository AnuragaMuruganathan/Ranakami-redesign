import type { Metadata } from "next";
import JournalCard from "@/components/JournalCard";
import RiseIn from "@/components/RiseIn";
import CtaBand from "@/components/CtaBand";
import { posts } from "@/data/posts";

export const metadata: Metadata = {
  title: "Journal",
  description: "Wellness insights and healing wisdom from Ranakami in Ubud, Bali.",
  alternates: { canonical: "/journal" },
};

export default function JournalPage() {
  const [first, ...rest] = posts;
  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 pt-10 pb-14 md:px-8 md:pt-14 md:pb-20">
        <RiseIn className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="overflow-hidden pb-[0.08em]">
            <h1 data-rise className="display text-[clamp(3.4rem,10vw,9rem)] text-plum">
              journal
            </h1>
          </div>
          <p data-rise className="max-w-md text-lede text-muted">
            Heartfelt stories, guidance and timeless healing practices for mind, body and spirit.
          </p>
        </RiseIn>

        <div className="mt-8 grid gap-8 md:mt-12 lg:grid-cols-12 lg:gap-5">
          <JournalCard post={first} large className="lg:col-span-7" />
          <div className="grid gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1 lg:gap-5">
            {rest.map((p) => (
              <JournalCard key={p.slug} post={p} />
            ))}
          </div>
        </div>
      </section>
      <CtaBand line="Ready to feel it for yourself? Begin your journey in Ubud." cta="Let's chat" />
    </>
  );
}
