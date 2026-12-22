export const SERVICE_SLUGS = {
  landscapeMaintenance: "landscape-maintenance",
  landscapeDesignAndBuild: "landscape-design-and-build",
  treeCareAndPruning: "tree-care-and-pruning",
  waterFeatures: "water-features",
  constructionWorks: "construction-works",
  artificialTurf: "artificial-turf",
  hydroculture: "hydroculture",
  irrigationSystem: "irrigation-system",
  freshFlowersFloralDisplay: "fresh-flowers-floral-display",
  greenWallInstallation: "green-wall-installation",
} as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[keyof typeof SERVICE_SLUGS];

export type Service = {
  id: string;
  slug: ServiceSlug;
  title: string;
  icon: string;
  shortDesc: string;
  longDesc: string;
  features?: string[];
  images: string[];
  color: "surface" | "high";
  gridSpan: string;
};

export const SERVICES: Service[] = [
  {
    id: "s1",
    slug: SERVICE_SLUGS.landscapeMaintenance,
    title: "Landscape maintenance",
    icon: "potted_plant",
    shortDesc:
      "Ongoing seasonal cleanup, Grass Maintance, and soil enrichment for a large suburban estate.",
    longDesc:
      "Our comprehensive maintenance programs are designed to keep your landscape in peak condition throughout the year. We combine traditional horticultural wisdom with modern soil science to ensure your plants thrive.",
    features: [
      "Seasonal Cleanup",
      "Grass Maintance",
      "Soil Enrichment",
      "General Upkeep",
    ],
    images: [
      "/images/landscape-maintenance/landscape-maintanance-2.jpeg",
      "/images/landscape-maintenance/landscape-maintanance-3.jpeg",
      "/images/landscape-maintenance/WhatsApp Image 2026-05-03 at 6.48.51 PM.jpeg",
      "/images/landscape-maintenance/WhatsApp Image 2026-05-03 at 6.54.33 PM.jpeg",
      "/images/landscape-maintenance/WhatsApp Image 2026-12-10 at 6.06.33 PM.jpeg",
      "/images/landscape-maintenance/WhatsApp Image 2026-12-10 at 6.06.33 PM (1).jpeg",
      "/images/landscape-maintenance/WhatsApp Image 2026-12-10 at 6.06.33 PM (2).jpeg",
      "/images/landscape-maintenance/WhatsApp Image 2026-12-10 at 7.20.47 PM.jpeg",
      "/images/landscape-maintenance/WhatsApp Image 2026-12-15 at 10.52.43 PM.jpeg",
    ],
    color: "surface",
    gridSpan: "lg:col-span-8",
  },
  {
    id: "s2",
    slug: SERVICE_SLUGS.landscapeDesignAndBuild,
    title: "Landscape Design and Build works",
    icon: "architecture",
    shortDesc:
      "Conceptualizing and constructing bespoke landscapes that merge aesthetic vision with functional engineering.",
    longDesc:
      "From initial concept to final construction, we handle every aspect of your landscape transformation. Our design-build approach ensures that the original vision is preserved while maintaining strict quality control through the build phase.",
    images: [
      "/images/landscape-design-and-build/landscape-maintanance-5.jpeg",
      "/images/landscape-design-and-build/WhatsApp Image 2026-12-09 at 7.14.47 PM.jpeg",
      "/images/landscape-design-and-build/WhatsApp Image 2026-12-09 at 8.41.59 PM.jpeg",
      "/images/landscape-design-and-build/WhatsApp Image 2026-12-16 at 11.39.49 AM.jpeg",
      "/images/landscape-design-and-build/WhatsApp Image 2026-12-16 at 11.39.49 AM (1).jpeg",
    ],
    color: "surface",
    gridSpan: "lg:col-span-4",
  },
  {
    id: "s3",
    slug: SERVICE_SLUGS.treeCareAndPruning,
    title: "Tree Care & Pruning Services",
    icon: "yard",
    shortDesc:
      "Expert tree health assessments, pruning, and precise grass cutting.",
    longDesc:
      "Our arborist-led team provides expert care for your trees and turf. We focus on long-term plant health, using precision techniques to enhance growth and prevent disease.",
    images: [
      "/images/tree-care-and-pruning/WhatsApp Image 2026-05-03 at 7.03.52 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-09 at 6.11.09 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.38.23 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.38.23 PM (1).jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.43.44 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.43.44 PM (1).jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.43.45 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.43.45 PM (1).jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.43.46 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.49.54 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.49.54 PM (1).jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.49.54 PM (2).jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.55.48 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.55.49 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.55.57 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.55.57 PM (1).jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.55.58 PM (1).jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.56.02 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 12.56.02 PM (1).jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 5.45.33 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 5.45.33 PM (1).jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 6.57.48 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-10 at 6.58.10 PM.jpeg",
      "/images/progress-image/Progress-image-1.png",
      "/images/progress-image/Progress-image-2.png",
      "/images/progress-image/Progress-image-3.png",
      "/images/progress-image/Progress-image-4.png",
      "/images/progress-image/Progress-image-5.png",
    ],
    color: "surface",
    gridSpan: "lg:col-span-4",
  },
  {
    id: "s4",
    slug: SERVICE_SLUGS.waterFeatures,
    title: "Water Features Installation",
    icon: "water_drop",
    shortDesc: "Serene waterfalls, koi ponds, and architectural fountains.",
    longDesc:
      "Water brings life and tranquility to any outdoor space. We specialize in creating custom water features that are both beautiful and sustainable, incorporating advanced filtration and circulation systems.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCv-b2STqB-GgpwEd7inlkOHmDDdwk9_3pa3HVNNMSjSOBN1d7M3Xgl7s9QV7lbD36AmGDPq-P2YVfMgTUtM-LWvEi9jHuFAetpjAZ3s8J4Rfm1ZnwRS921EAF3fsMUGGgz8H-cfOUoXJpPTjYX2w1Th-OP9ulcUjuOepMZf_Je-9OUiKoT1C8svIFX0O_l4YdSMdTy68sL5xUyrghDbZCvfzFK2UOozjYy__m8fyS60tz3K_WABWMCXkXZH1i4MocKymv86wA4GZk",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCPvTrNQ81wFG52LunCHnNn5G45oEWQWAxfKh9atNM5WGvMatzahpA30fVzeLAH2xKOtFyxLHjTm_nxSijI6WcJYSTI6No17-Pgzl9t71qa7sxxi39Sm5a7BuNv99nUn57gUW3oRV4W8CvSginQ76Yn0kZZRenXs8MM73zFk-5yTi_Xl8d_cuxH08hG4mmVltrxsjV1Dg8YWMScFw4PNrodZJ1oz-H_rXqWg5TneXGO_ucwJV3NxfiM798Kq8g6mbDvinDNAItsmow",
    ],
    color: "surface",
    gridSpan: "lg:col-span-4",
  },
  {
    id: "s5",
    slug: SERVICE_SLUGS.constructionWorks,
    title: "Construction Works",
    icon: "foundation",
    shortDesc:
      "Structural masonry, retaining walls, and custom hardscaping projects.",
    longDesc:
      "Our construction team excels in precision hardscaping and structural landscaping. We use durable materials and proven engineering methods to create lasting outdoor foundations.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuCqGNaiTU37_R6Qx-C52zHsH8TK9chdCrKCY1ma7MLGnehZTOG53u2dLUGACYxlsePm9Q4ZwDfw1FI4HR7s_YxTNszIsXjBj845pDphmX5olK9k4LaSRhf9cHHUKl6J9l_dpnFeG_vfG5r41OH5nKgDQgy2cGIlklgps5HX0dnVIKjE3p83O0yM972QV77apEHeSJlDQr6nwbJg_qntHnmNRvIWOcG_j7atgQvCJD2rEuI4vWsIhgU74wfvu9w7eA_mTd-tZbAYh9I",
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDkW19pTePcyUS8RCygUMqqs-L_DYlfCCXskgfNuMGgpIOj73euoqLVZ0-ni7KPPtW_WhhAWukgCyQI9tl0t5l_HgYaAG--aly_KbHDHQh6DrYPHzGrK3ZQBgEmnzXZ9FH8zkqCJ9cR6mIWsrNusggyL4uubhwQ_G0E-CGsmyP-r2dzN5zjTdHZaGUsXcvoU9eGPkwKozvZsHl2DJnZkZOKqG4uYAq4ALk8b0LPKr41_j5l2dm599bq6XjdktpwTr3j0CwnQb1c300",
    ],
    color: "surface",
    gridSpan: "lg:col-span-4",
  },
  {
    id: "s6",
    slug: SERVICE_SLUGS.artificialTurf,
    title: "Artificial Turf Service",
    icon: "energy_savings_leaf",
    shortDesc: "Premium quality, low-maintenance artificial grass installation.",
    longDesc:
      "Transform your lawn with our premium artificial turf solutions. Perfect for high-traffic areas or spots where natural grass struggles, our turf looks and feels like the real thing without the maintenance.",
    images: ["/images/artificial-turf/artificial_turf.png"],
    color: "high",
    gridSpan: "lg:col-span-4",
  },
  {
    id: "s7",
    slug: SERVICE_SLUGS.hydroculture,
    title: "Hydroculture Service",
    icon: "science",
    shortDesc:
      "Soil-less planting solutions for indoor and unique outdoor spaces.",
    longDesc:
      "Embrace the future of planting with our hydroculture services. Ideal for corporate offices and modern homes, these systems offer cleaner, more controlled plant growth with minimal mess.",
    images: [
      "/images/hydroculture/hydro-culture-1.jpeg",
      "/images/hydroculture/hydro-culture-2.jpeg",
      "/images/hydroculture/hydro-culture-3.jpeg",
      "/images/hydroculture/hydro-culture-4.jpeg",
      "/images/hydroculture/hydro-culture-5.jpeg",
      "/images/hydroculture/hydro-culture-6.jpeg",
      "/images/hydroculture/hydro-culture-7.jpeg",
      "/images/hydroculture/hydro-culture-8.jpeg",
      "/images/hydroculture/hydro-culture-9.jpeg",
      "/images/hydroculture/hydro-culture-10.jpeg",
      "/images/hydroculture/hydro-culture-11.jpeg",
      "/images/hydroculture/hydro-culture-12.jpeg",
      "/images/hydroculture/hydro-culture-13.jpeg",
      "/images/hydroculture/WhatsApp Image 2026-12-10 at 5.25.23 PM.jpeg",
      "/images/hydroculture/WhatsApp Image 2026-12-10 at 5.25.24 PM.jpeg",
      "/images/hydroculture/WhatsApp Image 2026-12-10 at 5.26.18 PM.jpeg",
      "/images/hydroculture/WhatsApp Image 2026-12-10 at 5.26.19 PM.jpeg",
      "/images/hydroculture/WhatsApp Image 2026-12-10 at 5.47.49 PM.jpeg",
      "/images/hydroculture/WhatsApp Image 2026-12-16 at 2.29.06 PM.jpeg",
      "/images/hydroculture/WhatsApp Image 2026-12-16 at 2.29.31 PM.jpeg",
      "/images/hydroculture/WhatsApp Image 2026-12-16 at 2.30.03 PM.jpeg",
    ],
    color: "high",
    gridSpan: "lg:col-span-4",
  },
  {
    id: "s8",
    slug: SERVICE_SLUGS.irrigationSystem,
    title: "Irrigation System Installation",
    icon: "water",
    shortDesc: "Automated, water-efficient watering systems.",
    longDesc:
      "Optimize your water usage with our smart irrigation systems. We design and install automated solutions that react to weather conditions and soil moisture, ensuring your garden gets exactly what it needs.",
    images: [
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDOdu5IlmQLrCPdZZ0hLDIZ9wisvMLmBXsTmHHmKCG5u_vitDZ5zL2D2Wxv3gg3bF3IL0SzAaNJm6OPFyL62thYWU2pKZsVQJSmdM6JPv_BLjoDqHv0GBE1jo3sTLdZN-BvcRdjAeKbA_FD48acn8f0Ue1mtwDQbVqk7D-0eq2KFwNoKTLypU-2Cb-WQ3F4QBPibyMigEZYsyWhWQj914jKsaEhAL-ysOmAankupRNfzsYqyT3nrQDd2X8R2_yyZU7DrT-zOiiLfdQ",
    ],
    color: "high",
    gridSpan: "lg:col-span-4",
  },
  {
    id: "s9",
    slug: SERVICE_SLUGS.freshFlowersFloralDisplay,
    title: "Fresh Flowers Floral Display",
    icon: "local_florist",
    shortDesc:
      "Vibrant and seasonal floral arrangements for events or daily aesthetics.",
    longDesc:
      "Bring color and fragrance to your space with our custom floral displays. We source the freshest seasonal blooms to create stunning arrangements that elevate any environment.",
    images: [
      "/images/fresh-flowers-floral-display/floral-display-1.jpeg",
      "/images/fresh-flowers-floral-display/floral-display-2.jpeg",
      "/images/fresh-flowers-floral-display/WhatsApp Image 2026-12-10 at 5.34.48 PM.jpeg",
      "/images/fresh-flowers-floral-display/WhatsApp Image 2026-12-10 at 5.35.20 PM.jpeg",
      "/images/fresh-flowers-floral-display/WhatsApp Image 2026-12-10 at 5.36.05 PM.jpeg",
      "/images/fresh-flowers-floral-display/WhatsApp Image 2026-12-10 at 5.38.58 PM.jpeg",
    ],
    color: "high",
    gridSpan: "lg:col-span-6",
  },
  {
    id: "s10",
    slug: SERVICE_SLUGS.greenWallInstallation,
    title: "Live and Artificial Green Wall Installation",
    icon: "filter_vintage",
    shortDesc:
      "Transform vertical spaces into lush, living art pieces or ultra-realistic artificial green accents.",
    longDesc:
      "Our green walls are architectural focal points. Whether you choose living plants for air purification or premium artificial foliage for zero maintenance, we create vertical gardens that inspire.",
    images: ["/images/green-wall-installation/green_wall_installation.png"],
    color: "high",
    gridSpan: "lg:col-span-6",
  },
];

export function getServiceHref(slug: ServiceSlug): string {
  return `/services/${slug}`;
}

export function findServiceBySlug(slug: string): Service | undefined {
  const normalized = slug.trim().toLowerCase();
  if (!normalized) return undefined;
  return SERVICES.find((service) => service.slug.toLowerCase() === normalized);
}
