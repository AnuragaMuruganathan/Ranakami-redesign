import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { formatDate, posts } from "@/data/posts";

export default function Journal() {
  const post = posts[0];
  return (
    <section className="mx-auto max-w-[1440px] px-4 pb-14 md:px-8 md:pb-20">
      <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
        <h2 className="title max-w-3xl text-[clamp(2.4rem,5.4vw,5rem)] leading-[0.98] text-plum">
          Wellness insights and healing wisdom
        </h2>
        <Link href="/journal" className="btn btn-ghost self-start text-plum md:self-auto">
          Read the journal
        </Link>
      </div>
      <Link
        href={`/journal/${post.slug}`}
        className="group mt-8 grid overflow-hidden rounded-[22px] bg-lilac md:mt-10 md:grid-cols-12"
      >
        <div className="relative aspect-[16/10] overflow-hidden md:col-span-7 md:aspect-auto md:min-h-[420px]">
          <Image
            src={post.image}
            alt=""
            fill
            sizes="(min-width: 768px) 58vw, 100vw"
            className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.04]"
          />
        </div>
        <div className="flex flex-col justify-center gap-3 p-6 md:col-span-5 md:p-10">
          <time dateTime={post.date} className="text-sm text-muted">
            {formatDate(post.date)}
          </time>
          <h3 className="text-[clamp(1.7rem,2.6vw,2.5rem)] leading-tight font-bold text-ink transition-colors group-hover:text-plum">
            {post.title}
          </h3>
          <p className="text-[1.08rem] text-muted">{post.excerpt}</p>
          <span className="mt-2 inline-flex items-center gap-2 font-bold text-plum">
            Read the story
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" aria-hidden />
          </span>
        </div>
      </Link>
    </section>
  );
}
