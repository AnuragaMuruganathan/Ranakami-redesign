import Link from "next/link";
import { categories } from "@/data/categories";
import { site } from "@/lib/site";
import { MessageCircle } from "lucide-react";
import Instagram from "./InstagramIcon";

const link = "link-underline py-2.5 text-cream/90 lg:py-1";

export default function Footer() {
  return (
    <footer className="on-dark relative flex flex-col overflow-hidden bg-plum-deep text-cream lg:min-h-[min(100svh,50rem)]">
      <div className="relative mx-auto grid w-full max-w-[1440px] grid-cols-2 gap-x-6 gap-y-10 px-4 pt-16 pb-4 md:px-8 lg:grid-cols-[1.3fr_1fr_1fr_1fr] lg:pt-20">
        <div className="col-span-2 max-w-sm lg:col-span-1">
          <p className="text-[1.7rem] leading-tight font-bold">Ready when you are.</p>
          <p className="mt-3 text-cream/70">
            Energy healing, mindful movement and soulful rituals in Penestanan, Ubud.
          </p>
          <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-cream mt-6">
            <MessageCircle className="size-[1.1rem]" aria-hidden />
            Book on WhatsApp
          </a>
        </div>

        <div>
          <h2 className="font-bold text-sage">Visit</h2>
          <address className="mt-3 not-italic text-cream/80">
            Jl. Raya Penestanan Kelod no 16
            <br />
            Sayan, Ubud, Gianyar, Bali
          </address>
          <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline inline-block py-2.5 text-cream">
            Open in Maps
          </a>
          <ul className="mt-3 space-y-1 text-cream/80">
            {site.hours.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-bold text-sage">Talk to us</h2>
          <ul className="mt-1">
            <li>
              <a href={site.phoneHref} className={`${link} inline-block`}>{site.phone}</a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className={`${link} inline-block`}>{site.email}</a>
            </li>
            <li>
              <a href={site.whatsapp} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-2`}>
                <MessageCircle className="size-4" aria-hidden />
                WhatsApp
              </a>
            </li>
            <li>
              <a href={site.instagram} target="_blank" rel="noopener noreferrer" className={`${link} inline-flex items-center gap-2`}>
                <Instagram className="size-4" />
                {site.instagramHandle}
              </a>
            </li>
          </ul>
        </div>

        <nav aria-label="Footer" className="col-span-2 lg:col-span-1">
          <h2 className="font-bold text-sage">Explore</h2>
          <ul className="mt-1 grid grid-cols-2 gap-x-6 lg:grid-cols-1">
            {categories.map((c) => (
              <li key={c.slug}>
                <Link href={`/${c.slug}`} className={`${link} inline-block`}>{c.name}</Link>
              </li>
            ))}
            <li><Link href="/sanctuary" className={`${link} inline-block`}>Sanctuary stay</Link></li>
            <li><Link href="/journal" className={`${link} inline-block`}>Journal</Link></li>
            <li><Link href="/contact" className={`${link} inline-block`}>Contact</Link></li>
          </ul>
        </nav>
      </div>

      <div className="@container relative mx-auto mt-auto w-full max-w-[1440px] px-4 md:px-8">
        <div className="inline-flex max-w-full flex-col">
          <p
            aria-hidden
            className="footer-wordmark leading-[0.78] font-bold lowercase tracking-[-0.05em] text-cream select-none"
          >
            ranakami
          </p>
          <p className="mt-4 flex items-center gap-4 md:mt-6 md:gap-6">
            <span aria-hidden className="h-[2px] flex-1 rounded-full bg-sage/60" />
            <span className="text-lg font-bold italic tracking-wide text-sage md:text-2xl">your path to wellness</span>
          </p>
        </div>
      </div>

      <div className="relative mx-auto mt-8 flex w-full max-w-[1440px] flex-col gap-1 border-t border-cream/12 px-4 py-3 text-sm text-cream/60 sm:flex-row sm:items-center sm:justify-between md:px-8">
        <p>© {new Date().getFullYear()} Ranakami Wellness, Ubud</p>
        <a href={site.reviewUrl} target="_blank" rel="noopener noreferrer" className="link-underline self-start py-1 sm:self-auto">
          Write us a Google review
        </a>
      </div>
    </footer>
  );
}
