import { Star } from "lucide-react";
import { reviewCount, reviews } from "@/data/reviews";
import { site } from "@/lib/site";

type Review = (typeof reviews)[number];

function Card({ r }: { r: Review }) {
  return (
    <figure className="flex w-[82vw] max-w-[22rem] shrink-0 snap-start flex-col justify-between gap-5 rounded-[22px] bg-lilac p-6 md:w-auto md:max-w-none md:p-7">
      <blockquote lang={"lang" in r ? r.lang : undefined} className="text-[1.08rem] leading-relaxed text-ink">
        {r.text}
      </blockquote>
      <figcaption className="flex items-center justify-between gap-3">
        <span className="font-bold text-plum">{r.name}</span>
        <span className="flex text-peach" aria-label="5 out of 5 stars">
          {Array.from({ length: 5 }).map((_, i) => (
            <Star key={i} className="size-4 fill-current" aria-hidden />
          ))}
        </span>
      </figcaption>
    </figure>
  );
}

export default function Reviews() {
  return (
    <section aria-labelledby="reviews-title" className="py-14 md:py-20">
      <div className="mx-auto flex max-w-[1440px] flex-col gap-4 px-4 md:flex-row md:items-end md:justify-between md:px-8">
        <h2 id="reviews-title" className="title text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.98] text-plum">
          Kind words from our guests
        </h2>
        <div className="flex items-center gap-4">
          <p className="leading-tight md:text-right">
            <span className="block text-3xl font-bold text-plum">{reviewCount}</span>
            <span className="text-muted">Google reviews</span>
          </p>
          <a href={site.reviewUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost text-plum">
            Write a review
          </a>
        </div>
      </div>
      <div className="mx-auto mt-8 flex max-w-[1440px] snap-x snap-mandatory scroll-px-4 gap-4 overflow-x-auto px-4 pb-2 [scrollbar-width:none] md:mt-10 md:grid md:grid-cols-2 md:overflow-visible md:px-8 md:pb-0 lg:grid-cols-4">
        {reviews.map((r) => (
          <Card key={r.name} r={r} />
        ))}
      </div>
    </section>
  );
}
