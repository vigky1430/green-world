import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedCounter from "@/components/AnimatedCounter";
import { getServiceHref, SERVICE_SLUGS } from "./services/services-data";

const BASE_URL = "https://www.greenworld.sg";

export const metadata: Metadata = {
  title: "GreenWorld Landscaping Singapore | Garden Design & Maintenance",
  description:
    "Transforming ordinary outdoor spaces into breathtaking sustainable sanctuaries. Expert landscape design, garden maintenance, hydroculture, and floral displays in Singapore.",
  keywords: [
    "landscaping Singapore",
    "garden design",
    "landscape maintenance",
    "hydroculture",
    "floral display",
    "green world landscaping",
    "outdoor space transformation",
    "sustainable landscaping",
  ],
  alternates: {
    canonical: BASE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_SG",
    siteName: "GreenWorld Landscaping",
    title: "GreenWorld Landscaping Singapore | Garden Design & Maintenance",
    description:
      "Transforming ordinary outdoor spaces into breathtaking sustainable sanctuaries. Expert landscape design, garden maintenance, hydroculture, and floral displays in Singapore.",
    url: BASE_URL,
    images: [
      {
        url: "https://www.greenworld.sg/images/general/greenworld-work-showcase.jpeg",
        width: 1024,
        height: 723,
        type: "image/jpeg",
        alt: "GreenWorld Landscaping Singapore – Completed Projects and Team Showcase",
      },
    ],
  },
  twitter: {
    title: "GreenWorld Landscaping Singapore | Garden Design & Maintenance",
    description:
      "Transforming ordinary outdoor spaces into breathtaking sustainable sanctuaries. Expert landscape design, garden maintenance, hydroculture, and floral displays.",
    images: ["https://www.greenworld.sg/images/general/greenworld-work-showcase.jpeg"],
  },
};

import ImageSlideshow from "./components/ImageSlideshow";
import CertifiedBadges from "./components/CertifiedBadges";
import WorkProgressStickySlider, {
  type WorkProgressStage,
} from "./components/WorkProgressStickySlider";

export default function HomePage() {
  const startDate = new Date("2024-11-25");
  const today = new Date();
  let yearsExperience = today.getFullYear() - startDate.getFullYear();
  if (
    today.getMonth() < startDate.getMonth() ||
    (today.getMonth() === startDate.getMonth() && today.getDate() < startDate.getDate())
  ) {
    yearsExperience--;
  }
  yearsExperience = Math.max(0, yearsExperience);

  const workingImages = [
    "/images/landscape-design-and-build/landscape-maintanance-5.jpeg",
    "/images/landscape-maintenance/WhatsApp Image 2026-12-10 at 6.06.33 PM.jpeg",
    "/images/tree-care-and-pruning/WhatsApp Image 2026-05-03 at 7.03.52 PM.jpeg",
    "/images/hydroculture/hydro-culture-4.jpeg",
    "/images/fresh-flowers-floral-display/floral-display-1.jpeg",
  ];

  const workProgressStages: WorkProgressStage[] = [
    {
      step: "01",
      phase: "Site Clearing",
      title: "Safe Removal & Zone Setup",
      description:
        "Our crew secures the walkway with safety cones and carefully cuts and clears aged palms to prepare the planter bed for renewal.",
      image: "/images/progress-image/Progress-image-1.png",
      alt: "GreenWorld Landscaping crew in safety gear cordoning the walkway with cones while clearing old palms from a street-side planter bed",
    },
    {
      step: "02",
      phase: "Soil Excavation",
      title: "Ground Prep & Site Protection",
      description:
        "After clearing, we excavate planting pits, stage soil mounds, and shield the work zone with protective tarps and perimeter barriers.",
      image: "/images/progress-image/Progress-image-2.png",
      alt: "Excavated street-side planter bed covered with protective tarps and cordoned off with safety cones and caution tape at dusk",
    },
    {
      step: "03",
      phase: "Palm Installation",
      title: "Crane-Assisted Tree Planting",
      description:
        "Using a lorry crane, our team lifts and positions mature replacement palms into each pit, guiding and packing soil around the root balls.",
      image: "/images/progress-image/Progress-image-3.png",
      alt: "Lorry crane hoisting a mature palm tree into position as the landscaping team guides and anchors the root ball into the soil bed",
    },
    {
      step: "04",
      phase: "Soil Finishing",
      title: "Backfilling & Walkway Cleanup",
      description:
        "With all palms rooted and aligned along the bed, we backfill and level the soil, collect safety cones, and clear the stone pavement.",
      image: "/images/progress-image/Progress-image-4.png",
      alt: "Row of newly planted palm trees along a wall as crew members collect safety cones and clear the paved walkway",
    },
    {
      step: "05",
      phase: "Final Showcase",
      title: "Tripod Staking & Lush Underplanting",
      description:
        "Each palm is secured with sturdy tripod staking and framed by vibrant green underplanting, delivering a clean, thriving street-side landscape.",
      image: "/images/progress-image/Progress-image-5.png",
      alt: "Completed street-side landscape featuring newly planted palm trees secured with tripod stakes and lush green groundcover along the planter bed",
    },
  ];

  return (
    <>
      {/* Hero Section */}
      <section className="relative flex items-center overflow-hidden bg-surface-container-low">
        <div className="absolute inset-0 z-0">
          <Image fill sizes="100vw" className="object-cover opacity-20" alt="lush sprawling garden with manicured lawn, architectural shrubs, and soft morning sunlight filtering through oak trees" src="/images/general/home-hero-bg.webp" />
          <div className="absolute inset-0 bg-gradient-to-r from-background/70 via-background/40 to-transparent"></div>
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:py-20 w-full grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="space-y-6 md:space-y-8">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs sm:text-sm font-semibold uppercase tracking-wider">
              <span className="material-symbols-outlined !text-sm" style={{ fontVariationSettings: '"FILL" 1' }}>eco</span>
              Professional Landscaping Services
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-primary leading-[1.1] tracking-tight">
              We Make{" "}
              <span className="inline-flex">
                {"Greenery".split("").map((char, index) => (
                  <span
                    key={index}
                    className="animate-wave inline-block"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary via-[#00ac3f] to-primary bg-[length:200%_auto] animate-gradient-x">
                      {char}
                    </span>
                  </span>
                ))}
              </span>{" "}
              For Your Vision
            </h1>
            <p className="text-lg md:text-xl text-on-surface-variant max-w-lg leading-relaxed">
              Transforming ordinary outdoor spaces into breathtaking sustainable sanctuaries. Expert design, meticulous maintenance, and organic care for your environment.
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <Link href="/contact-us" className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 hover:shadow-xl transition-all">
                Get Quote
                <span className="material-symbols-outlined">arrow_forward</span>
              </Link>
              {/* <Link href="/contact-us" className="bg-surface-container-highest text-on-surface px-8 py-4 rounded-xl font-bold text-lg flex items-center gap-2 hover:bg-surface-container-high transition-all">
                Contact Us
              </Link> */}
            </div>
          </div>
          <div className="hidden lg:grid grid-cols-2 gap-4 h-[500px]">
            <div className="space-y-4 pt-12">
              <div className="relative h-64 rounded-2xl overflow-hidden shadow-2xl group">
                <Image fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition-transform group-hover:scale-110" alt="close up of vibrant green fern leaves with dew drops in a professional garden setting" src="/images/general/WhatsApp Image 2026-05-03 at 7.00.10 PM.jpeg" />
              </div>
              <div className="h-40 rounded-2xl bg-tertiary-container flex items-center justify-center p-6 text-on-tertiary-container text-center">
                <div className="space-y-1">
                  <AnimatedCounter end={yearsExperience} suffix="+" className="text-4xl font-black" />
                  <div className="text-sm font-medium uppercase tracking-widest">Years Experience</div>
                </div>
              </div>
            </div>
            <div className="space-y-4">
              <div className="h-40 rounded-2xl bg-secondary flex items-center justify-center p-6 text-on-secondary text-center">
                <div className="space-y-1">
                  <AnimatedCounter end={15} suffix="+" className="text-4xl font-black" />
                  <div className="text-sm font-medium uppercase tracking-widest">Projects Completed</div>
                </div>
              </div>
              <div className="relative h-80 rounded-2xl overflow-hidden shadow-2xl group">
                <Image fill sizes="(max-width: 768px) 100vw, 25vw" className="object-cover transition-transform group-hover:scale-110" alt="modern backyard patio design with limestone pavers and lush surrounding garden beds" src="/images/general/WhatsApp Image 2026-05-03 at 6.50.51 PM.jpeg" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Work Progress Sticky Slider */}
      <WorkProgressStickySlider stages={workProgressStages} />

      {/* Services Highlights - Bento Grid */}
      <section className="py-14 md:py-24 px-6 max-w-7xl mx-auto">
        <div className="mb-10 md:mb-16 text-center">
          <h2 className="text-3xl md:text-4xl font-extrabold text-primary mb-4">Crafting Natural Masterpieces</h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto">From residential retreats to commercial landscapes, we provide end-to-end solutions that harmonize with nature.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 group relative overflow-hidden rounded-2xl bg-surface-container h-[280px] sm:h-[340px] lg:h-[400px]">
            <Link href={getServiceHref(SERVICE_SLUGS.landscapeDesignAndBuild)}>
              <Image fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover transition-transform duration-500 group-hover:scale-110" alt="large scale landscape architectural project with stone paths and diverse ornamental plants" src="/images/landscape-design-and-build/landscape-maintanance-5.jpeg" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 md:p-8 text-on-primary">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">Landscape Design and Build works</h3>
                <p className="text-sm sm:text-base text-on-primary-container/90 max-w-md">Custom design plans that blend aesthetics with functionality for your unique space.</p>
              </div>
            </Link>
          </div>
          <div className="group relative overflow-hidden rounded-2xl bg-surface-container h-[280px] sm:h-[340px] lg:h-[400px]">
            <Link href={getServiceHref(SERVICE_SLUGS.landscapeMaintenance)}>
              <Image fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-110" alt="professional gardener trimming hedges with precision tools in a formal garden" src="/images/landscape-maintenance/landscape-maintanance-2.jpeg" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 md:p-8 text-on-primary">
                <h3 className="text-xl md:text-2xl font-bold mb-2">Landscape maintenance</h3>
                <p className="text-sm sm:text-base text-on-primary-container/90">Year-round maintenance to keep your greenery thriving and pristine.</p>
              </div>
            </Link>
          </div>
          <div className="group relative overflow-hidden rounded-2xl bg-surface-container h-[280px] sm:h-[340px] lg:h-[400px]">
            <Link href={getServiceHref(SERVICE_SLUGS.freshFlowersFloralDisplay)}>
              <Image fill sizes="(max-width: 1024px) 100vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-110" alt="vibrant and seasonal fresh flower floral display arrangement" src="/images/fresh-flowers-floral-display/floral-display-1.jpeg" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 md:p-8 text-on-primary">
                <h3 className="text-xl md:text-2xl font-bold mb-2">Fresh Flower Floral Display</h3>
                <p className="text-sm sm:text-base text-on-primary-container/90">Vibrant and seasonal floral arrangements for events or daily aesthetics.</p>
              </div>
            </Link>
          </div>
          <div className="lg:col-span-2 group relative overflow-hidden rounded-2xl bg-surface-container h-[280px] sm:h-[340px] lg:h-[400px]">
            <Link href={getServiceHref(SERVICE_SLUGS.hydroculture)}>
              <Image fill sizes="(max-width: 1024px) 100vw, 66vw" className="object-cover transition-transform duration-500 group-hover:scale-110" alt="modern hydroculture planting solution for indoor environment" src="/images/hydroculture/hydro-culture-1.jpeg" />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/90 via-primary/35 to-transparent"></div>
              <div className="absolute bottom-0 left-0 p-6 md:p-8 text-on-primary">
                <h3 className="text-2xl md:text-3xl font-bold mb-2">Hydroculture Service</h3>
                <p className="text-sm sm:text-base text-on-primary-container/90 max-w-md">Soil-less planting solutions for indoor and unique outdoor spaces.</p>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-14 md:py-24 bg-surface-container-low">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative">
              <div className="h-[300px] sm:h-[380px] lg:h-auto lg:aspect-square rounded-3xl overflow-hidden shadow-2xl">
                <ImageSlideshow images={workingImages} />
              </div>
              <div className="mt-4 lg:mt-0 lg:absolute lg:-bottom-6 lg:-right-6 bg-primary text-on-primary p-6 md:p-8 rounded-2xl shadow-xl lg:max-w-xs">
                <p className="text-base md:text-lg italic">&ldquo;We don&apos;t just plant trees, we grow ecosystems that inspire the soul.&rdquo;</p>
                <div className="mt-3 md:mt-4 font-bold">- Raja, Manager</div>
              </div>
            </div>
            <div className="space-y-8 md:space-y-10">
              <div className="space-y-4">
                <h2 className="text-3xl md:text-4xl font-extrabold text-primary">Rooted in Excellence</h2>
                <p className="text-on-surface-variant text-lg">Since 2025, we&apos;ve been the trusted partner for premium landscaping solutions that respect the environment.</p>
              </div>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>eco</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-on-surface mb-1">Eco-Conscious Approach</h4>
                    <p className="text-on-surface-variant">We prioritize native species and sustainable materials in every design.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>verified</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-on-surface mb-1">Certified Expertise</h4>
                    <p className="text-on-surface-variant">Our team consists of licensed horticulturists and master landscapers.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-secondary-container flex items-center justify-center text-on-secondary-container">
                    <span className="material-symbols-outlined" style={{ fontVariationSettings: '"FILL" 1' }}>psychology_alt</span>
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-on-surface mb-1">Vision-First Design</h4>
                    <p className="text-on-surface-variant">We translate your personal style into a living, breathing landscape.</p>
                  </div>
                </div>
              </div>
              <CertifiedBadges />
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-12 md:py-20 px-6">
        <div className="max-w-7xl mx-auto rounded-3xl bg-primary text-on-primary overflow-hidden relative">
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <Image fill sizes="100vw" className="object-cover" alt="abstract top down texture of lush green hedge leaves" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBDj7nzt6UNksWCbPLD8eKUUMi2qUEG4C2UVb0kg6rgeTepff4c8m99fnD4Ymuw23T1zeBrtdc5PhgWHJuSdOfc1AWtCu3JKSpJpJ8MmYoo3iiJpHfeXD0_XwhtfLKIEK54wZjDHzcI4FYp5gV1A-KIFDHhDMnB3qsT6OT8ZK7r9u_I3QPb2td2IgxJurBcsw3j-plkrW0uP6VfgAKj8Ekoe6GAJxv8tl0XWYlZ6zTf9ga-jk5dwlcyAn8c_N0PfJSJYQiZcVBSjqc" />
          </div>
          <div className="relative z-10 p-6 sm:p-10 lg:p-20 flex flex-col lg:flex-row items-center justify-between gap-6 lg:gap-10">
            <div className="space-y-3 md:space-y-4 text-center lg:text-left">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black">Ready to transform your space?</h2>
              <p className="text-base md:text-xl text-on-primary-container max-w-xl">Join hundreds of homeowners who have elevated their living environment with our expert care.</p>
            </div>
            <div className="flex-shrink-0 w-full sm:w-auto text-center">
              <Link href="/contact-us" className="inline-block w-full sm:w-auto bg-secondary-fixed text-on-secondary-fixed px-7 py-4 md:px-10 md:py-5 rounded-2xl font-black text-base md:text-xl hover:bg-secondary-fixed-dim transition-all shadow-lg hover:-translate-y-1">
                Book Your Consultation
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
