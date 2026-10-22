import { MessageCircle, Users } from "lucide-react";
import Instagram from "@/components/InstagramIcon";
import { site } from "@/lib/site";

const ways = [
  { href: site.whatsapp, icon: MessageCircle, title: "Let's chat", text: "Ask anything or book on WhatsApp." },
  { href: site.community, icon: Users, title: "Join community", text: "Programs, moon circles and news first." },
  { href: site.instagram, icon: Instagram, title: "Follow us", text: site.instagramHandle },
];

export default function Connect() {
  return (
    <section className="on-dark bg-plum text-cream">
      <div className="mx-auto grid max-w-[1440px] gap-8 px-4 py-14 md:px-8 md:py-20 lg:grid-cols-12 lg:items-end">
        <div className="lg:col-span-5">
          <h2 className="title text-[clamp(2.4rem,5vw,4.5rem)] leading-[0.98]">Need something personal?</h2>
          <p className="mt-4 max-w-md text-lede text-cream/85">
            Tell us what you’re looking for and we’ll shape a session or package around you.
          </p>
        </div>
        <ul className="grid gap-3 sm:grid-cols-3 lg:col-span-7">
          {ways.map(({ href, icon: Icon, title, text }) => (
            <li key={title}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center gap-4 rounded-[22px] bg-cream/10 p-5 transition-colors duration-300 hover:bg-cream hover:text-plum-deep sm:flex-col sm:items-start sm:gap-6 sm:p-6"
              >
                <Icon className="size-7 shrink-0 text-sage transition-colors group-hover:text-plum" aria-hidden />
                <span>
                  <span className="block text-2xl font-bold">{title}</span>
                  <span className="mt-1 block text-cream/75 group-hover:text-plum-deep/75">{text}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
