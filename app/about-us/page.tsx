import type { Metadata } from "next";
import Image from "next/image";
import AnimatedCounter from "@/components/AnimatedCounter";
import CertifiedBadges from "../components/CertifiedBadges";

const PAGE_URL = "https://www.greenworld.sg/about-us";

export const metadata: Metadata = {
  title: "About GreenWorld Landscaping | Sustainable Landscaping Company",
  description:
    "Learn about GreenWorld Landscaping — our mission to transform landscapes into natural paradises, our vision for a greener future, and our commitment to eco-friendly, sustainable outdoor spaces.",
  keywords: [
    "about GreenWorld Landscaping",
    "sustainable landscaping company Singapore",
    "eco-friendly landscaping",
    "landscape architects",
    "green world landscaping team",
    "landscaping company",
  ],
  alternates: {
    canonical: PAGE_URL,
  },
  openGraph: {
    type: "website",
    locale: "en_SG",
    siteName: "GreenWorld Landscaping",
    title: "About GreenWorld Landscaping | Sustainable Landscaping Company",
    description:
      "Learn about GreenWorld Landscaping — our mission to transform landscapes into natural paradises and our commitment to a greener, eco-friendly future.",
    url: PAGE_URL,
    images: [
      {
        url: "https://www.greenworld.sg/images/general/greenworld-work-showcase.jpeg",
        width: 1024,
        height: 723,
        type: "image/jpeg",
        alt: "GreenWorld Landscaping team, indoor hydroculture, floral displays, and completed landscape works in Singapore",
      },
    ],
  },
  twitter: {
    title: "About GreenWorld Landscaping | Sustainable Landscaping Company",
    description:
      "Learn about GreenWorld Landscaping — our mission to transform landscapes into natural paradises and our commitment to eco-friendly, sustainable outdoor spaces.",
    images: ["https://www.greenworld.sg/images/general/greenworld-work-showcase.jpeg"],
  },
};

export default function AboutUsPage() {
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

  return (
    <>
      {/* Hero Section */}
      <section className="relative py-12 md:py-20 px-6 overflow-hidden bg-surface-container-low">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <div className="z-10">
            <span className="inline-block px-4 py-1.5 rounded-full bg-secondary-container text-on-secondary-container text-xs sm:text-sm font-bold tracking-wider mb-5 md:mb-6">ESTABLISHED 2025</span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-on-surface leading-tight mb-5 md:mb-6">Cultivating the Future of <span className="text-primary">Sustainable Landscapes</span></h1>
            <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-lg mb-8 font-body">
              We blend innovative technology with ecological wisdom to create outdoor spaces that aren&apos;t just beautiful, but are living systems designed to thrive for generations.
            </p>
            <div className="flex items-center gap-4">
              <div className="flex -space-x-3">
                <Image width={48} height={48} className="w-12 h-12 rounded-full border-4 border-surface object-cover" alt="professional landscape architect smiling in a sunny outdoor setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDkmy3dD5DRAaKD9p3IZ8_t8py21q_T7vCdtqbUxq0aZfpaVvBy2weOFZ9LfYdsr_iNFOCvyxPPlLi8Wp_RFoApgc7dHVnLCYsnOr0zUhmdK1IPipljnSIxQmw-5KpVJFqRdrLtAj3pfp5qfkIX4A4J7llEIPsJ9xaVCkLKAfIuVu9USuIseLlguVHtYQb565IgHv-kpq1cs2U8A0bMStBxJ16XI9hNCvS8cT3we_bMshlDDUkvVYiWS8dlO8ByCsGU6WsD7JGBVs4" />
                <Image width={48} height={48} className="w-12 h-12 rounded-full border-4 border-surface object-cover" alt="botanical expert examining a native plant species in a garden" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDs39f1stQg9e4_0gCCc31w3yCV7xnsm5smGUIfdXzCknt9U5HfvBXdYqX5JxIwm4G5vb61KPQXHifzfeYEkYBH0bZiSbRuKwapuzGYhRY1iEJlaA3sDVDRaJvLokK2qTfVKADIUK7uDzYSpH6IYynkHl-3OFczl8vF62nK4JN-jBwhL_9RMKfDXSWurIwVChSo9KVE_NfMLWq9pg0F9d4nw7rSbglK88KpEnsvq6JSsbpSiPJCaCyapiY1T9DqkM8I8ls0JJkewTU" />
                <Image width={48} height={48} className="w-12 h-12 rounded-full border-4 border-surface object-cover" alt="sustainable design consultant working on a site plan at a wooden desk" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDxyda8GVEjnC9vn7JoxMgjbTyJu9YdWGNMqrOkyMMzhK6W9u5GunwriJW6IM3zIBvvnbqI4AMvoggRi55gMY0lw1VYMHhry1Q3kCU2BJkYhUz4CMBj9Dlla_RczBUZYq8n3MsGYe2081MMJ_BbDdOvXMm5SgoaaIup5B4g0TfZf6Khd2qTIMc8TRAlvKBEFsyGtTm6PNPRgdTlOyCSpvB7lXyy3PoOtMUqUgr-iuZq6n51l9x15bsSvZca2rIEbE3Veneh7PSzK-E" />
              </div>
              <div className="text-sm">
                <p className="font-bold text-on-surface">Join 5+ Happy Clients</p>
                <p className="text-on-surface-variant">Expert-led sustainable projects</p>
              </div>
            </div>
            <CertifiedBadges className="mt-6 max-w-xl" />
          </div>
          <div className="relative">
            <div className="h-[300px] sm:h-[380px] lg:h-auto lg:aspect-square rounded-2xl overflow-hidden shadow-2xl relative">
              <Image fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover" alt="overhead view of a modern sustainable garden design featuring native plants, stone walkways, and a smart irrigation system" src="/images/landscape-maintenance/WhatsApp Image 2026-05-03 at 6.48.51 PM.jpeg" />
            </div>
            <div className="bottom-3 left-3 absolute lg:-bottom-6 lg:-left-6 bg-white p-4 md:p-6 rounded-xl shadow-xl flex items-center gap-3 md:gap-4 border border-surface-container-high">
              <div className="bg-primary-container p-2.5 md:p-3 rounded-lg">
                <span className="material-symbols-outlined text-on-primary-container" style={{ fontVariationSettings: '"FILL" 1' }}>eco</span>
              </div>
              <div>
                <p className="text-xl md:text-2xl font-bold text-primary">100%</p>
                <p className="text-[11px] md:text-xs font-semibold text-on-surface-variant uppercase tracking-widest">Eco-Friendly Materials</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission Bento Grid */}
      <section className="py-14 md:py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-3 gap-6">
          {/* Mission Card */}
          <div className="lg:col-span-2 bg-primary-container text-on-primary-container p-6 md:p-12 rounded-2xl flex flex-col justify-between">
            <div>
              <span className="material-symbols-outlined !text-4xl mb-4 md:mb-6">flag</span>
              <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6">Our Mission</h2>
              <p className="text-lg md:text-xl leading-relaxed opacity-90">
                To satisfy every client by transforming their landscape to look like a natural paradise. We believe in being frank about what works for your space, because the right solution is what turns expectations into reality.
              </p>
            </div>
            <div className="mt-8 md:mt-12 flex items-center gap-8">
              <div className="flex flex-col">
                <AnimatedCounter end={yearsExperience} suffix="+" className="text-3xl font-black" />
                <span className="text-sm uppercase tracking-tighter font-bold opacity-75">Years Experience</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-black">2.5+</span>
                <span className="text-sm uppercase tracking-tighter font-bold opacity-75">Hectares Restored</span>
              </div>
            </div>
          </div>

          {/* Vision Card */}
          <div className="bg-surface-container-highest p-6 md:p-12 rounded-2xl border border-outline-variant flex flex-col">
            <span className="material-symbols-outlined !text-4xl text-primary mb-4 md:mb-6">visibility</span>
            <h2 className="text-3xl md:text-4xl font-bold mb-4 md:mb-6 text-on-surface">Our Vision</h2>
            <p className="text-base md:text-lg leading-relaxed text-on-surface-variant mb-6">
              We envision making a future of greenery for every vision and crafting landscapes that become a lifestyle.
            </p>
            <ul className="space-y-4 mt-auto">
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary !text-xl" style={{ fontVariationSettings: '"FILL" 1' }}>check_circle</span>
                <span className="font-medium">Net-Zero Operations</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary !text-xl" style={{ fontVariationSettings: '"FILL" 1' }}>check_circle</span>
                <span className="font-medium">Smart Irrigation</span>
              </li>
              <li className="flex items-center gap-3">
                <span className="material-symbols-outlined text-primary !text-xl" style={{ fontVariationSettings: '"FILL" 1' }}>check_circle</span>
                <span className="font-medium">Biodiversity Leadership</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Our Team & Work in Action Showcase */}
      <section className="pb-14 md:pb-24 px-6 max-w-6xl mx-auto">
        <div className="text-center mb-8 md:mb-10">
          <span className="inline-block px-3.5 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs font-bold tracking-wider uppercase mb-3">
            Our Team &amp; Craft
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-3">
            Green World in Action
          </h2>
          <p className="text-on-surface-variant max-w-2xl mx-auto font-body">
            From indoor hydroculture and orchid floral displays to courtyard builds and on-site maintenance by our uniformed Singapore crew.
          </p>
        </div>
        <div className="bg-white p-2.5 sm:p-4 rounded-2xl shadow-xl border border-outline-variant/40">
          <Image
            src="/images/general/greenworld-work-showcase.jpeg"
            alt="Green World Landscaping showcase collage of completed indoor hydroculture planters, floral displays, courtyard gardens, and uniformed maintenance team in action"
            width={1024}
            height={723}
            sizes="(max-width: 768px) 100vw, 1024px"
            className="w-full h-auto rounded-xl object-contain"
          />
        </div>
      </section>

      {/* Core Values / Innovation Section */}
      <section className="px-6 py-14 md:py-24 bg-surface-dim">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-10 md:mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-on-surface mb-4">Innovation at Our Core</h2>
            <p className="text-on-surface-variant max-w-2xl mx-auto font-body">We don&apos;t just use tools; we pioneer new methods to ensure your landscape is smart, sustainable, and stunning.</p>
          </div>
          <div className="grid lg:grid-cols-4 gap-6 lg:gap-8">
            <div className="bg-surface rounded-xl p-6 md:p-8 hover:shadow-xl transition-shadow border border-surface-container-high group">
              <div className="bg-secondary-fixed text-on-secondary-fixed w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined !text-3xl">precision_manufacturing</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-on-surface">Smart Tech</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Automated soil monitoring and weather-responsive maintenance systems.</p>
            </div>
            <div className="bg-surface rounded-xl p-6 md:p-8 hover:shadow-xl transition-shadow border border-surface-container-high group">
              <div className="bg-secondary-fixed text-on-secondary-fixed w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined !text-3xl">water_drop</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-on-surface">Hydro-Efficiency</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Advanced rainwater harvesting and greywater recycling integration.</p>
            </div>
            <div className="bg-surface rounded-xl p-6 md:p-8 hover:shadow-xl transition-shadow border border-surface-container-high group">
              <div className="bg-secondary-fixed text-on-secondary-fixed w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined !text-3xl">potted_plant</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-on-surface">Native Species</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Specialized focus on endemic flora to ensure low maintenance and high resilience.</p>
            </div>
            <div className="bg-surface rounded-xl p-6 md:p-8 hover:shadow-xl transition-shadow border border-surface-container-high group">
              <div className="bg-secondary-fixed text-on-secondary-fixed w-14 h-14 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <span className="material-symbols-outlined !text-3xl">solar_power</span>
              </div>
              <h3 className="text-xl font-bold mb-3 text-on-surface">Solar Lighting</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Fully integrated, self-sustaining illumination designs for evening ambiance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Sustainability Commitment */}
      <section className="py-14 md:py-24 px-6 max-w-7xl mx-auto overflow-hidden">
        <div className="bg-inverse-surface text-inverse-on-surface rounded-3xl flex flex-col lg:flex-row items-stretch">
          <div className="flex-1 p-6 py-10 md:p-12 lg:p-20">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8">Committed to the <span className="text-primary-fixed">Environment</span></h2>
            <div className="space-y-6 md:space-y-8">
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-1 rounded-full bg-primary-fixed"></div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Circular Materials</h4>
                  <p className="opacity-70 text-sm">We source 90% of our hardscaping materials from recycled or sustainable local quarries, reducing our carbon footprint.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-1 rounded-full bg-primary-fixed"></div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Chemical-Free Care</h4>
                  <p className="opacity-70 text-sm">Our maintenance programs utilize 100% organic fertilizers and biological pest control methods.</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex-shrink-0 w-1 rounded-full bg-primary-fixed"></div>
                <div>
                  <h4 className="text-xl font-bold mb-2">Education First</h4>
                  <p className="opacity-70 text-sm">Every project includes a &ldquo;Green Growth Guide&rdquo; to help our clients maintain their new ecosystem sustainably.</p>
                </div>
              </div>
            </div>
          </div>
          <div className="h-64 sm:h-80 lg:h-auto lg:w-1/2 lg:min-h-[400px] relative">
            <Image fill sizes="(max-width: 1024px) 100vw, 50vw" className="object-cover rounded-b-3xl lg:rounded-r-3xl lg:rounded-bl-none" alt="vibrant garden showing healthy soil, blooming wildflowers, and a modern birdbath attracting local birds" src="/images/fresh-flowers-floral-display/floral-display-1.jpeg" />
          </div>
        </div>
      </section>
    </>
  );
}
