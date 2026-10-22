import Image from "next/image";
import Link from "next/link";
import { formatDate, type Post } from "@/data/posts";
import { focus } from "@/lib/images";

export default function JournalCard({ post, large, className = "" }: { post: Post; large?: boolean; className?: string }) {
  return (
    <Link href={`/journal/${post.slug}`} className={`group flex flex-col ${className}`}>
      <div className={`relative overflow-hidden rounded-[22px] ${large ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-[16/10]"}`}>
        <Image
          src={post.image}
          alt=""
          fill
          sizes={large ? "(min-width: 1024px) 58vw, 100vw" : "(min-width: 1024px) 40vw, 100vw"}
          style={focus(post.image)}
          className="object-cover transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.04]"
        />
      </div>
      <div className="pt-4">
        <time dateTime={post.date} className="text-sm text-muted">
          {formatDate(post.date)}
        </time>
        <h3 className={`mt-1 font-bold leading-tight text-ink transition-colors group-hover:text-plum ${large ? "text-[clamp(1.6rem,2.4vw,2.2rem)]" : "text-[1.45rem]"}`}>
          {post.title}
        </h3>
        <p className="mt-1 text-muted">{post.excerpt}</p>
      </div>
    </Link>
  );
}
