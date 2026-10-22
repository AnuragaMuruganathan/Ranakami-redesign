import type { MetadataRoute } from "next";
import { categories } from "@/data/categories";
import { services } from "@/data/services";
import { posts } from "@/data/posts";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    { path: "", priority: 1 },
    ...categories.map((c) => ({ path: `/${c.slug}`, priority: 0.9 })),
    ...services.map((s) => ({ path: `/${s.slug}`, priority: 0.8 })),
    { path: "/sanctuary", priority: 0.8 },
    { path: "/contact", priority: 0.7 },
    { path: "/journal", priority: 0.6 },
    ...posts.map((p) => ({ path: `/journal/${p.slug}`, priority: 0.5 })),
  ];
  return paths.map(({ path, priority }) => ({ url: `${site.url}${path}`, priority }));
}
