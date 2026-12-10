import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ProjectsGallery from "./ProjectsGallery";

const PAGE_URL = "https://www.greenworld.sg/projects";

export const metadata: Metadata = {
  title: "Our Projects & Portfolio | GreenWorld Landscaping",
  description:
    "Browse GreenWorld Landscaping's portfolio of completed projects. From architectural gardens to hydroculture installations and floral displays — see our living masterpieces.",
  keywords: [
    "landscaping portfolio Singapore",
    "garden design projects",
    "landscape project gallery",
    "hydroculture installation",
    "floral display project",
    "completed landscape projects",
    "green world landscaping portfolio",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    title: "Our Projects & Portfolio | GreenWorld Landscaping",
    description:
      "Browse GreenWorld Landscaping's portfolio — architectural gardens, hydroculture installations, and floral displays.",
    url: PAGE_URL,
    images: [
      {
        url: "https://www.greenworld.sg/images/hydroculture/hydro-culture-4.jpeg",
        width: 1200,
        height: 630,
        alt: "GreenWorld Landscaping project portfolio – architectural garden designs",
      },
    ],
  },
  twitter: {
    title: "Our Projects & Portfolio | GreenWorld Landscaping",
    description:
      "Browse GreenWorld Landscaping's portfolio — architectural gardens, hydroculture installations, and floral displays.",
    images: ["https://www.greenworld.sg/images/hydroculture/hydro-culture-4.jpeg"],
  },
};

export default function ProjectsPage() {
  return (
    <>
      {/* Hero Section */}
      <section className="px-6 mb-12 md:mb-24 max-w-screen-2xl mx-auto pt-4 md:pt-8">
        <div className="flex flex-col lg:flex-row gap-8 lg:gap-16 items-start">
          <div className="w-full lg:w-1/2 pt-4 lg:pt-24">
            <h1 className="font-headline text-4xl sm:text-[2.5rem] md:text-[3.5rem] leading-tight tracking-[-0.02em] font-extrabold text-on-surface mb-4 md:mb-6">
              Our Portfolio of<br />
              <span className="text-gradient">Living Masterpieces</span>
            </h1>
            <p className="font-body text-base sm:text-lg text-on-surface-variant max-w-xl leading-relaxed">
              We don&apos;t just plant; we sculpt space. Explore our collection of architectural landscapes where organic fluidity meets structural precision, creating enduring environments.
            </p>
          </div>
          <div className="w-full lg:w-1/2 relative">
            <div className="h-[280px] sm:h-[380px] lg:h-auto lg:aspect-[4/3] rounded-xl overflow-hidden bg-surface-container-low relative">
              <Image fill sizes="(max-width: 1024px) 100vw, 50vw" alt="Architectural garden with precise stone pathways and lush structural planting" className="object-cover p-1 rounded-xl" src="/images/hydroculture/hydro-culture-4.jpeg" />
            </div>
          </div>
        </div>
      </section>

      <ProjectsGallery />

      {/* Before & After Transformation */}
      <section className="bg-surface-container-low py-14 md:py-24 mb-14 md:mb-24">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="font-headline text-2xl sm:text-[1.75rem] font-bold text-on-surface mb-4">
              Structural Transformation
            </h2>
            <p className="font-body text-on-surface-variant max-w-2xl mx-auto">
              Witness the precision of our process — from an outdated palm-and-shrub bed to a sculptural feature tree centerpiece with natural boulders, gravel mulch, and layered tropical planting.
            </p>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-1.5 toned-shadow relative">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-1.5">
              <div className="aspect-[1280/935] relative group overflow-hidden rounded-t-lg lg:rounded-l-lg lg:rounded-tr-none">
                <Image
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt="Before landscaping: circular granite planter with original palms and dense groundcover prior to redesign"
                  className="object-cover"
                  src="/images/landscape-design-and-build/WhatsApp Image 2026-12-10 at 8.16.08 PM.jpeg"
                />
                <div className="absolute top-4 left-4 glass-panel px-3 py-1.5 rounded-md font-label text-xs font-bold uppercase tracking-wider text-on-surface shadow-sm">
                  Before &middot; Original Planting
                </div>
              </div>
              <div className="aspect-[1280/935] relative overflow-hidden rounded-b-lg lg:rounded-r-lg lg:rounded-bl-none">
                <Image
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  alt="After landscaping: completed circular planter featuring gravel mulch, decorative boulders, and layered tropical plants"
                  className="object-cover"
                  src="/images/landscape-design-and-build/transformation-after.jpg"
                />
                <div className="absolute top-4 left-4 lg:left-auto lg:right-4 glass-panel px-3 py-1.5 rounded-md font-label text-xs font-bold uppercase tracking-wider text-primary shadow-sm">
                  After &middot; Completed Design
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 max-w-3xl mx-auto text-center mb-12 md:mb-16">
        <h2 className="font-headline text-3xl md:text-[2.5rem] font-bold text-on-surface mb-4 md:mb-6">Have a Vision? Let&apos;s Build It.</h2>
        <p className="font-body text-base md:text-lg text-on-surface-variant mb-8 md:mb-10">Schedule a consultation to discuss the structural and botanical requirements of your next project.</p>
        <Link href="/contact-us" className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-on-primary gradient-primary rounded-md shadow-md hover:shadow-lg transition-all scale-100 hover:scale-[1.02]">
          Start the Process
          <span className="material-symbols-outlined ml-2" style={{ fontVariationSettings: '"FILL" 0' }}>arrow_forward</span>
        </Link>
      </section>
    </>
  );
}
