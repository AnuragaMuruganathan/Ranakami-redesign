import Link from "next/link";
import ParallaxImage from "@/components/ParallaxImage";
import { services } from "@/data/services";
import { reviewCount } from "@/data/reviews";

export default function Story() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
      <div className="grid gap-4 md:gap-5 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <div className="lg:col-span-7 lg:pr-6">
          <h2 className="title text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.98] text-plum">
            A gentle place to land, heal and grow in the heart of Ubud.
          </h2>
        </div>

        <ParallaxImage
          src="/images/homebase.webp"
          alt="A group practising qigong together in the Ranakami garden"
          sizes="(min-width: 1024px) 40vw, 100vw"
          strength={0}
          className="aspect-[4/5] rounded-[22px] sm:aspect-[16/11] lg:col-span-5 lg:row-span-2 lg:aspect-auto lg:min-h-[640px]"
        />

        <div className="flex flex-col justify-between gap-8 rounded-[22px] bg-lilac p-6 md:p-8 lg:col-span-3">
          <div>
            <p className="text-[1.15rem] leading-relaxed text-ink">
              We started Ranakami to share Ubud’s healing energy. Curated experiences with local practitioners, in
              spaces that hold you safe, so you feel welcomed, nurtured and empowered.
            </p>
            <Link href="#offerings" className="link-underline mt-3 inline-block py-2 font-bold text-plum">
              See what we offer
            </Link>
          </div>
          <dl className="grid grid-cols-2 gap-4 border-t border-plum/15 pt-5">
            <div>
              <dt className="sr-only">Experiences</dt>
              <dd className="text-[2.4rem] leading-none font-bold text-plum">{services.length}</dd>
              <dd className="mt-1 text-sm text-muted">experiences</dd>
            </div>
            <div>
              <dt className="sr-only">Google reviews</dt>
              <dd className="text-[2.4rem] leading-none font-bold text-plum">{reviewCount}</dd>
              <dd className="mt-1 text-sm text-muted">Google reviews</dd>
            </div>
          </dl>
        </div>

        <ParallaxImage
          src="/images/story.webp"
          alt="Guests painting together during a creative healing session"
          sizes="(min-width: 1024px) 33vw, 100vw"
          strength={0}
          className="aspect-[16/10] rounded-[22px] lg:col-span-4 lg:aspect-auto lg:min-h-[340px]"
        />
      </div>
    </section>
  );
}
