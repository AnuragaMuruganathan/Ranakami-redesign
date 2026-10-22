import ParallaxImage from "@/components/ParallaxImage";
import { site } from "@/lib/site";

export default function Homebase() {
  return (
    <section className="bg-plum">
      <div className="mx-auto max-w-[1440px] px-4 pb-4 md:px-8 md:pb-8">
        <div className="relative min-h-[72svh] overflow-hidden rounded-[26px] md:min-h-[88svh] md:rounded-[32px]">
          <ParallaxImage
            src="/images/sanctuary-7628.webp"
            alt="Open-air terrace at Ranakami overlooking the Penestanan rice fields"
            sizes="(min-width: 1440px) 1376px, 100vw"
            strength={10}
            className="absolute inset-0"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-plum-deep/60 via-transparent to-transparent md:bg-gradient-to-r md:from-plum-deep/55" />
          <div className="relative flex min-h-[72svh] items-end p-3 md:min-h-[88svh] md:p-8 lg:p-12">
            <div className="max-w-xl rounded-[22px] bg-linen/95 p-6 backdrop-blur md:p-9">
              <h2 className="title text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.02] text-plum">Our homebase in Penestanan</h2>
              <p className="mt-4 text-[1.15rem] leading-relaxed">
                Guests tell us they feel held here: safe, quiet, wrapped in gentle and loving energy. Still in the heart of
                things, yet wholly at peace.
              </p>
              <a
                href={site.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="link-underline mt-3 inline-block py-2 font-bold text-plum"
              >
                {site.addressShort}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
