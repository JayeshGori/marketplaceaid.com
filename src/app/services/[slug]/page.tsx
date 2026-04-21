import { notFound } from "next/navigation";
import { getServiceBySlug, services } from "@/data/services";
import type { Metadata } from "next";
import ServiceDetailView from "./ServiceDetailView";

interface PageProps {
  params: { slug: string };
}

export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const service = getServiceBySlug(params.slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: `${service.title} | Marketplace Aid`,
    description: service.shortDescription,
  };
}

export default function ServicePage({ params }: PageProps) {
  const service = getServiceBySlug(params.slug);
  if (!service) notFound();

  const relatedSlugs = services
    .filter((s) => s.category === service.category && s.slug !== service.slug)
    .slice(0, 3)
    .map((s) => s.slug);

  return <ServiceDetailView slug={params.slug} relatedSlugs={relatedSlugs} />;
}
