export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  images: string[];
};

export const CATEGORIES = [
  "All",
  "Landscape maintenance",
  "Landscape Design and Build works",
  "Tree Care & Pruning Services",
  // "Water Features Installation",
  // "Artificial Turf Service",
  "Hydroculture Service",
  // "Irrigation System Installation",
  "Fresh Flowers Floral Display",
  // "Live and Artificial Green Wall Installation",
  // "Construction Works",
] as const;

export const PROJECTS: Project[] = [
  {
    id: "p7",
    title: "Seasonal Floral Design",
    description:
      "Vibrant and seasonal floral arrangements for a luxury event venue.",
    category: "Fresh Flowers Floral Display",
    images: [
      "/images/fresh-flowers-floral-display/floral-display-1.jpeg",
      "/images/fresh-flowers-floral-display/floral-display-2.jpeg",
    ],
  },
  {
    id: "p8",
    title: "Corporate Hydroculture",
    description:
      "Soil-less planting solutions installed throughout a modern tech office for clean, indoor greenery.",
    category: "Hydroculture Service",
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
    ],
  },
  {
    id: "p9",
    title: "City Park Tree Care",
    description:
      "Expert tree health assessments, pruning, and precise grass cutting for a local community park.",
    category: "Tree Care & Pruning Services",
    images: [
      "/images/tree-care-and-pruning/WhatsApp Image 2026-05-03 at 7.03.52 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-09 at 6.11.09 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-09 at 6.12.13 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-09 at 6.11.08 PM.jpeg",
      "/images/tree-care-and-pruning/WhatsApp Image 2026-12-09 at 6.11.08 PM (1).jpeg",
    ],
  },
  {
    id: "p10",
    title: "Suburban Routine Upkeep",
    description:
      "Ongoing seasonal cleanup, turf management, and soil enrichment for a large suburban estate.",
    category: "Landscape maintenance",
    images: [
      "/images/landscape-maintenance/landscape-maintanance-2.jpeg",
      "/images/landscape-maintenance/landscape-maintanance-3.jpeg",
      "/images/landscape-maintenance/WhatsApp Image 2026-05-03 at 6.48.51 PM.jpeg",
      "/images/landscape-maintenance/WhatsApp Image 2026-05-03 at 6.54.33 PM.jpeg",
    ],
  },
  {
    id: "p11",
    title: "Courtyard & Trellis Landscape Build",
    description:
      "Bespoke courtyard stone gardens, granite planter benches, and architectural trellis greenery designed and built for modern spaces.",
    category: "Landscape Design and Build works",
    images: [
      "/images/landscape-design-and-build/landscape-maintanance-5.jpeg",
      "/images/landscape-design-and-build/WhatsApp Image 2026-12-09 at 7.14.47 PM.jpeg",
      "/images/landscape-design-and-build/WhatsApp Image 2026-12-09 at 8.41.59 PM.jpeg",
    ],
  },
];

export function hasActiveProjectForService(serviceTitle: string): boolean {
  const normalized = serviceTitle.trim().toLowerCase();
  if (!normalized) return false;
  return PROJECTS.some(
    (project) => project.category.toLowerCase() === normalized
  );
}

export function findMatchingCategory(query: string | null): string | undefined {
  if (!query) return undefined;
  const normalized = query.trim().toLowerCase();
  if (!normalized) return undefined;
  return CATEGORIES.find((category) => category.toLowerCase() === normalized);
}

export function getProjectsCategoryHref(serviceTitle: string): string {
  return `/projects?category=${encodeURIComponent(serviceTitle)}#projects-gallery`;
}
