import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  findServiceBySlug,
  getServiceHref,
  SERVICES,
} from "../services-data";
import {
  getProjectsCategoryHref,
  hasActiveProjectForService,
} from "@/app/projects/projects-data";
import { ServiceImageGallery } from "./ServiceImageGallery";

const BASE_URL = "https://www.greenworld.sg";

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICES.map((service) => ({
    slug: service.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = findServiceBySlug(slug);

  if (!service) {
    return {
      title: "Service Not Found",
    };
  }

  const pageUrl = `${BASE_URL}/services/${service.slug}`;

  return {
    title: `${service.title} in Singapore`,
    description: service.longDesc,
    alternates: {
      canonical: pageUrl,
    },
    openGraph: {
      title: `${service.title} | GreenWorld Landscaping`,
      description: service.shortDesc,
      url: pageUrl,
      images: service.images[0]
        ? [{ url: service.images[0], alt: service.title }]
        : undefined,
    },
    twitter: {
      title: `${service.title} | GreenWorld Landscaping`,
      description: service.shortDesc,
      images: service.images[0] ? [service.images[0]] : undefined,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = findServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const currentIndex = SERVICES.findIndex((item) => item.slug === service.slug);
  const otherServices = [1, 2, 3].map(
    (offset) => SERVICES[(currentIndex + offset) % SERVICES.length]
  );
  const hasRelatedProjects = hasActiveProjectForService(service.title);

  return (
    <>
      {/* Service Hero & Detail */}
      <section className="bg-surface-container-low border-b border-outline-variant/60 py-8 md:py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <Link
            href="/services"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline mb-6 md:mb-8"
          >
            <span className="material-symbols-outlined !text-lg">
              arrow_back
            </span>
            Back to All Services
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            <div className="lg:col-span-6">
              <ServiceImageGallery
                title={service.title}
                images={service.images}
              />
            </div>

            <div className="lg:col-span-6 space-y-6">
              <div className="inline-flex items-center gap-3">
                <span className="w-12 h-12 rounded-xl bg-primary-container text-on-primary-container flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    {service.icon}
                  </span>
                </span>
                <span className="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold uppercase tracking-wider">
                  Our Specialization
                </span>
              </div>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-on-surface leading-tight tracking-tight">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed">
                {service.longDesc}
              </p>

              {service.features && (
                <div className="pt-2">
                  <h2 className="text-sm uppercase tracking-widest font-bold text-primary mb-4">
                    Core Deliverables
                  </h2>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {service.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-center gap-2 text-on-surface"
                      >
                        <span
                          className="material-symbols-outlined text-primary"
                          style={{ fontVariationSettings: '"FILL" 1' }}
                        >
                          check_circle
                        </span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-4 pt-4">
                <Link
                  href={`/contact-us?service=${encodeURIComponent(
                    service.title
                  )}`}
                  className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-center hover:shadow-lg transition-all inline-flex items-center justify-center gap-2"
                >
                  Request Quote
                  <span className="material-symbols-outlined !text-xl">
                    arrow_forward
                  </span>
                </Link>
                {hasRelatedProjects && (
                  <Link
                    href={getProjectsCategoryHref(service.title)}
                    className="bg-surface-container-high text-on-surface px-8 py-4 rounded-xl font-bold text-center hover:bg-surface-bright transition-all border border-outline-variant inline-flex items-center justify-center gap-2"
                  >
                    <span className="material-symbols-outlined !text-xl">
                      photo_library
                    </span>
                    View Related Projects
                  </Link>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Explore Other Services */}
      <section className="py-12 md:py-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8 md:mb-12">
          <div>
            <h2 className="text-3xl font-extrabold text-on-surface mb-2">
              Explore Other Services
            </h2>
            <p className="text-on-surface-variant">
              Discover more ways we design, build, and maintain sustainable spaces.
            </p>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-2 font-bold text-primary hover:underline"
          >
            All Services
            <span className="material-symbols-outlined !text-lg">
              arrow_forward
            </span>
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {otherServices.map((other) => (
            <Link
              key={other.id}
              href={getServiceHref(other.slug)}
              className="group bg-surface-container-low border border-outline-variant rounded-2xl overflow-hidden flex flex-col transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              <div className="relative h-56 lg:h-48 overflow-hidden bg-surface-container">
                <Image
                  src={other.images[0]}
                  alt={other.title}
                  fill
                  sizes="(max-width: 1024px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-110"
                />
              </div>
              <div className="p-6 flex flex-col flex-1">
                <div className="flex items-center gap-2 text-primary mb-2">
                  <span className="material-symbols-outlined !text-xl">
                    {other.icon}
                  </span>
                  <h3 className="text-xl font-bold text-primary">
                    {other.title}
                  </h3>
                </div>
                <p className="text-sm text-on-surface-variant mb-4 flex-1">
                  {other.shortDesc}
                </p>
                <div className="flex items-center gap-2 text-sm font-bold text-on-surface">
                  View Service
                  <span className="material-symbols-outlined !text-lg transition-transform group-hover:translate-x-1">
                    arrow_forward
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
