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
      {/* <section className="bg-surface-container-low py-16 md:py-24 mb-32">
        <div className="max-w-screen-2xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="font-headline text-[1.75rem] font-bold text-on-surface mb-4">Structural Transformation</h2>
            <p className="font-body text-on-surface-variant max-w-2xl mx-auto">Witness the precision of our process. From raw earth to architectural refinement.</p>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-1 toned-shadow relative">
            <div className="flex flex-col lg:flex-row h-full">
              <div className="w-full lg:w-1/2 aspect-video lg:aspect-auto relative group overflow-hidden rounded-tl-lg rounded-bl-lg lg:rounded-bl-none">
                <img alt="Overgrown, unstructured backyard space" className="object-cover w-full h-full grayscale-[50%]" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDrTpRjea78EzrqrY4V15MwJN4oP0ipf8ny629E2s8aD55Snv6DtJltw6dkpLqQ-_A4juznHrudaZO0YmmRuO6K3ErTEMzfI8EicSQWQrz0Krh7fHLiTNz8OIkXI3xppwG4PXRX6Rmx63DgAA30YlNLcUH9wChv16KHjt5TAVgpqKl6j_TjsWInpOwzxMxzUasDDUJHZLXn8nLajPeQnWzyfnRdiybnhd5R6Ck6jdw8iXcYRUFQMECg0e_acx-PHXqal4fEi1lIqxI" />
                <div className="absolute top-4 left-4 glass-panel px-3 py-1 rounded-sm font-label text-xs font-bold uppercase text-on-surface">Before</div>
              </div>
              <div className="w-full lg:w-1/2 aspect-video lg:aspect-auto relative overflow-hidden rounded-tr-lg rounded-br-lg lg:rounded-tr-none">
                <img alt="Transformed precise modern garden with stone steps" className="object-cover w-full h-full" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBwgZVe49ZFTganrUTimqIPzORHnFzbZT14XxaJ47flQ68XUJX5uSNoqj_hN9vZ8fMdQoRqRlX64e5634fRzTwvaLGkQvFPsKb2xRJsB6qgi68uSPXC-9Ktt7WOluCOHYzt7ytCMv0PFb2qxunkT2QVQKAn7izMPD9sVcQImNhWm0uVF3OyOKXupyMs5znTxWwc-WTHJiXuN_DqJxF4ONc7sfzYD7QBB9zdX1IK8e3x3cjk0QTQ0Ai4IThEGOI4IR3UC7GGmbQGmss" />
                <div className="absolute top-4 right-4 glass-panel px-3 py-1 rounded-sm font-label text-xs font-bold uppercase text-primary">After</div>
              </div>
            </div>
          </div>
        </div>
      </section> */}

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
