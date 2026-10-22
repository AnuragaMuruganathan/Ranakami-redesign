import Image from "next/image";
import Link from "next/link";
import type { Service } from "@/data/services";
import { focus } from "@/lib/images";

export default function ServiceCard({
  service,
  className = "",
  sizes = "(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw",
}: {
  service: Service;
  className?: string;
  sizes?: string;
}) {
  return (
    <Link
      href={`/${service.slug}`}
      className={`group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[22px] bg-plum-deep p-6 text-cream md:p-7 ${className}`}
    >
      <Image
        src={service.image}
        alt=""
        fill
        sizes={sizes}
        style={focus(service.image)}
        className="-z-10 object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.06]"
      />
      <span className="absolute inset-0 -z-10 bg-gradient-to-t from-plum-deep/95 via-plum-deep/55 to-plum-deep/5" />
      <span className="absolute top-5 right-5 rounded-full bg-linen/90 px-3 py-1 text-sm font-bold text-plum backdrop-blur">
        {service.duration} min
      </span>
      <h3 className="text-[1.75rem] leading-tight font-bold md:text-[2rem]">{service.name}</h3>
      <p className="mt-1 line-clamp-2 min-h-[3.2em] max-w-md text-cream/95">{service.tagline}</p>
      <span className="mt-4 link-underline self-start font-bold text-cream group-hover:bg-[length:100%_1.5px]">
        Discover
      </span>
    </Link>
  );
}
