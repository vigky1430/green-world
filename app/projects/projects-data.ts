import {
  findServiceBySlug,
  SERVICE_SLUGS,
  type ServiceSlug,
} from "@/app/services/services-data";

export type Project = {
  id: string;
  title: string;
  description: string;
  category: string;
  images: string[];
};

function getServiceImages(slug: ServiceSlug): string[] {
  return findServiceBySlug(slug)?.images ?? [];
}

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
    images: getServiceImages(SERVICE_SLUGS.freshFlowersFloralDisplay),
  },
  {
    id: "p8",
    title: "Corporate Hydroculture",
    description:
      "Soil-less planting solutions installed throughout a modern tech office for clean, indoor greenery.",
    category: "Hydroculture Service",
    images: getServiceImages(SERVICE_SLUGS.hydroculture),
  },
  {
    id: "p9",
    title: "City Park Tree Care",
    description:
      "Expert tree health assessments, pruning, and precise grass cutting for a local community park.",
    category: "Tree Care & Pruning Services",
    images: getServiceImages(SERVICE_SLUGS.treeCareAndPruning).filter(
      (image) => !image.startsWith("/images/progress-image/")
    ),
  },
  {
    id: "p12",
    title: "Streetscape Palm Replacement & Staking",
    description:
      "Step-by-step street-side palm replacement from safe tree clearing and pit excavation to crane-assisted planting, tripod staking, and lush underplanting.",
    category: "Tree Care & Pruning Services",
    images: [
      "/images/progress-image/Progress-image-1.png",
      "/images/progress-image/Progress-image-2.png",
      "/images/progress-image/Progress-image-3.png",
      "/images/progress-image/Progress-image-4.png",
      "/images/progress-image/Progress-image-5.png",
    ],
  },
  {
    id: "p10",
    title: "Suburban Routine Upkeep",
    description:
      "Ongoing seasonal cleanup, turf management, and soil enrichment for a large suburban estate.",
    category: "Landscape maintenance",
    images: getServiceImages(SERVICE_SLUGS.landscapeMaintenance),
  },
  {
    id: "p11",
    title: "Courtyard & Trellis Landscape Build",
    description:
      "Bespoke courtyard stone gardens, granite planter benches, and architectural trellis greenery designed and built for modern spaces.",
    category: "Landscape Design and Build works",
    images: getServiceImages(SERVICE_SLUGS.landscapeDesignAndBuild),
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
