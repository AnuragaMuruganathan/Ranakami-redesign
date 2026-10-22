import { MessageCircle } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";

type Props = {
  line: string;
  cta: string;
  message?: string;
};

export default function CtaBand({ line, cta, message }: Props) {
  return (
    <section className="on-dark bg-plum text-cream">
      <div className="mx-auto flex max-w-[1440px] flex-col items-start gap-8 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-8 md:py-20">
        <p className="title max-w-3xl text-[clamp(1.9rem,3.8vw,3.4rem)] leading-[1.05]">{line}</p>
        <div className="flex w-full shrink-0 flex-wrap gap-3 md:w-auto">
          <a
            href={whatsappLink(message)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-cream w-full sm:w-auto"
          >
            <MessageCircle className="size-[1.1rem]" aria-hidden />
            {cta}
          </a>
          <a href={site.community} target="_blank" rel="noopener noreferrer" className="btn btn-ghost w-full text-cream sm:w-auto">
            Join community
          </a>
        </div>
      </div>
    </section>
  );
}
