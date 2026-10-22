import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import ParallaxImage from "@/components/ParallaxImage";
import RiseIn from "@/components/RiseIn";
import JournalCard from "@/components/JournalCard";
import CtaBand from "@/components/CtaBand";
import { formatDate, getPost, posts } from "@/data/posts";

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/journal/[slug]">): Promise<Metadata> {
  const post = getPost((await params).slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
    alternates: { canonical: `/journal/${post.slug}` },
    openGraph: { type: "article", publishedTime: post.date, images: [post.image] },
  };
}

export default async function PostPage({ params }: PageProps<"/journal/[slug]">) {
  const post = getPost((await params).slug);
  if (!post) notFound();
  const more = posts.filter((p) => p.slug !== post.slug);

  return (
    <>
      <article>
        <header className="mx-auto max-w-[1440px] px-4 pt-8 md:px-8 md:pt-12">
          <RiseIn>
            <Link
              href="/journal"
              data-rise
              className="inline-flex min-h-11 items-center gap-1 text-muted transition-colors hover:text-plum"
            >
              <ChevronLeft className="size-4" aria-hidden />
              Journal
            </Link>
            <h1 data-rise className="title mt-3 max-w-5xl text-[clamp(2.5rem,6vw,5.75rem)] leading-[0.98] text-plum">
              {post.title}
            </h1>
            <time data-rise dateTime={post.date} className="mt-4 block text-muted">
              {formatDate(post.date)}
            </time>
          </RiseIn>
        </header>

        <div className="mx-auto mt-8 max-w-[1440px] px-4 md:mt-10 md:px-8">
          <ParallaxImage
            src={post.image}
            alt=""
            sizes="100vw"
            preload
            className="h-[52svh] min-h-[320px] rounded-[26px] md:h-[70svh] md:rounded-[32px]"
          />
        </div>

        <div className="mx-auto max-w-[44rem] px-4 py-14 md:py-20">
          {post.body.map((b, i) => {
            if (b.type === "h")
              return (
                <h2 key={i} className="mt-12 mb-3 text-[1.9rem] leading-tight font-bold text-plum first:mt-0">
                  {b.text}
                </h2>
              );
            if (b.type === "ul")
              return (
                <ul key={i} className="my-6 space-y-3 border-l-2 border-sage pl-5">
                  {b.items.map((it) => (
                    <li key={it.lead ?? it.text} className="text-[1.15rem] leading-relaxed">
                      {it.lead && <strong className="text-ink">{it.lead}. </strong>}
                      {it.text}
                    </li>
                  ))}
                </ul>
              );
            return (
              <p
                key={i}
                className={`mb-5 leading-relaxed ${i === 0 ? "text-[1.45rem] leading-normal text-ink" : "text-[1.15rem] text-ink/90"}`}
              >
                {b.text}
              </p>
            );
          })}
        </div>
      </article>

      <CtaBand line="Feel the essence of Ubud for yourself." cta="Book a session" />

      <section className="mx-auto max-w-[1440px] px-4 py-14 md:px-8 md:py-20">
        <h2 className="title text-[clamp(2rem,4vw,3.5rem)] leading-none text-plum">Keep reading</h2>
        <div className="mt-8 grid gap-8 md:grid-cols-2 md:gap-5">
          {more.map((p) => (
            <JournalCard key={p.slug} post={p} />
          ))}
        </div>
      </section>
    </>
  );
}
