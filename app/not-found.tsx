import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-4 md:px-8 md:pb-8">
      <div className="on-dark relative flex min-h-[calc(100svh-92px)] flex-col items-start justify-end overflow-hidden rounded-[26px] bg-plum p-6 text-cream md:rounded-[32px] md:p-12">
        <Image
          src="/images/ylang-2.webp"
          unoptimized
          alt=""
          width={512}
          height={512}
          className="pointer-events-none absolute top-6 right-0 w-56 rotate-12 md:right-12 md:w-96"
        />
        <h1 className="display relative text-[clamp(3.2rem,10vw,9rem)]">this path is quiet.</h1>
        <p className="relative mt-4 max-w-md text-lede text-cream/85">
          The page you’re looking for has moved or no longer exists. Let’s guide you home.
        </p>
        <div className="relative mt-8 flex flex-wrap gap-3">
          <Link href="/" className="btn btn-cream w-full sm:w-auto">
            Back to home
          </Link>
          <Link href="/contact" className="btn btn-ghost w-full text-cream sm:w-auto">
            Contact us
          </Link>
        </div>
      </div>
    </section>
  );
}
