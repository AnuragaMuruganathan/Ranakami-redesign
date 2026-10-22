import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, Users } from "lucide-react";
import Instagram from "@/components/InstagramIcon";
import ParallaxImage from "@/components/ParallaxImage";
import RiseIn from "@/components/RiseIn";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description: "Book a session or ask a question. Ranakami Wellness, Jl. Raya Penestanan Kelod no 16, Ubud. WhatsApp +62 852 5386 1441.",
  alternates: { canonical: "/contact" },
};

const channels = [
  { href: site.whatsapp, icon: MessageCircle, title: "Chat with us", text: "The quickest way to book or ask." },
  { href: site.community, icon: Users, title: "Join our community", text: "Programs, moon circles and news first." },
  { href: site.instagram, icon: Instagram, title: "Follow along", text: site.instagramHandle },
];

export default function ContactPage() {
  return (
    <>
      <section className="mx-auto max-w-[1440px] px-4 md:px-8">
        <div className="grid gap-2 md:gap-3 lg:grid-cols-2">
          <RiseIn className="flex flex-col gap-8 rounded-[26px] bg-lilac p-6 md:rounded-[32px] md:p-10 lg:p-12">
            <div>
              <div className="overflow-hidden pb-[0.08em]">
                <h1 data-rise className="display text-[clamp(3.2rem,8vw,7.5rem)] text-plum">
                  let’s talk
                </h1>
              </div>
              <p data-rise className="mt-4 max-w-md text-lede text-ink">
                Questions, or ready to book your next wellness experience in Ubud? We’re here to guide you.
              </p>
            </div>

            <ul data-rise className="grid gap-2">
              {channels.map(({ href, icon: Icon, title, text }) => (
                <li key={title}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-5 rounded-[18px] bg-linen p-5 transition-colors duration-300 hover:bg-plum hover:text-cream"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-full bg-lilac text-plum transition-colors group-hover:bg-cream/15 group-hover:text-cream">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <span>
                      <span className="block text-xl font-bold">{title}</span>
                      <span className="text-muted transition-colors group-hover:text-cream/80">{text}</span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </RiseIn>

          <ParallaxImage
            src="/images/sanctuary-7629.webp"
            alt="Daybed on the shaded terrace at Ranakami Wellness"
            sizes="(min-width: 1024px) 50vw, 100vw"
            preload
            className="h-[48svh] min-h-[320px] rounded-[26px] md:rounded-[32px] lg:h-auto"
          />
        </div>
      </section>

      <section className="mx-auto grid max-w-[1440px] gap-4 px-4 py-14 md:gap-5 md:px-8 md:py-20 lg:grid-cols-12">
        <div className="relative overflow-hidden rounded-[22px] bg-sand lg:col-span-8">
          <p className="absolute inset-0 grid place-content-center justify-items-center gap-3 text-center text-muted">
            <MapPin className="size-6 text-plum" aria-hidden />
            Loading map…
          </p>
          <iframe
            title="Map showing Ranakami Wellness in Penestanan, Ubud"
            src={site.mapsEmbed}
            className="relative block h-[360px] w-full md:h-[460px] lg:h-full lg:min-h-[480px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
        <div className="flex flex-col gap-px overflow-hidden rounded-[22px] bg-plum/15 lg:col-span-4">
          <div className="flex-1 bg-linen p-6">
            <MapPin className="size-5 text-sage-deep" aria-hidden />
            <h2 className="mt-3 text-xl font-bold text-plum">Visit</h2>
            <address className="mt-1 not-italic">{site.address}</address>
            <a href={site.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-1 inline-block py-2 font-bold text-plum">
              Get directions
            </a>
          </div>
          <div className="flex-1 bg-linen p-6">
            <Phone className="size-5 text-sage-deep" aria-hidden />
            <h2 className="mt-3 text-xl font-bold text-plum">Call or write</h2>
            <a href={site.phoneHref} className="link-underline mt-1 inline-flex items-center gap-2 py-1.5">
              <Phone className="size-4" aria-hidden />
              {site.phone}
            </a>
            <br />
            <a href={`mailto:${site.email}`} className="link-underline inline-flex items-center gap-2 py-1.5">
              <Mail className="size-4" aria-hidden />
              {site.email}
            </a>
          </div>
          <div className="flex-1 bg-linen p-6">
            <h2 className="text-xl font-bold text-plum">Moments of presence</h2>
            <ul className="mt-2 space-y-1">
              {site.hours.map((h) => (
                <li key={h}>{h}</li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
