import type { Metadata } from "next";
import { notFound } from "next/navigation";
import CategoryView from "@/components/views/CategoryView";
import ServiceView from "@/components/views/ServiceView";
import { categories, getCategory } from "@/data/categories";
import { getService, services } from "@/data/services";

export const dynamicParams = false;

export function generateStaticParams() {
  return [...categories, ...services].map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (category) {
    return {
      title: category.name,
      description: `${category.tagline} ${category.intro}`,
      alternates: { canonical: `/${slug}` },
      openGraph: { images: [category.image] },
    };
  }
  const service = getService(slug);
  if (service) {
    return {
      title: service.name,
      description: `${service.tagline} ${service.intro}`,
      alternates: { canonical: `/${slug}` },
      openGraph: { images: [service.image] },
    };
  }
  return {};
}

export default async function Page({ params }: PageProps<"/[slug]">) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (category) return <CategoryView category={category} />;
  const service = getService(slug);
  if (service) return <ServiceView service={service} />;
  notFound();
}
