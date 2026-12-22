"use client";

import {
  Suspense,
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useDialogLightDismissFallback } from "@/app/components/useDialogLightDismissFallback";
import {
  CATEGORIES,
  findMatchingCategory,
  PROJECTS,
  type Project,
} from "./projects-data";

function ProjectCategoryParamSync({
  onSelectCategoryFromUrl,
}: {
  onSelectCategoryFromUrl: (category: string) => void;
}) {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get("category");
  const prevCategoryParamRef = useRef<string | null>(null);

  useEffect(() => {
    if (categoryParam) {
      const matched = findMatchingCategory(categoryParam);
      if (matched) {
        onSelectCategoryFromUrl(matched);
      }
    } else if (prevCategoryParamRef.current) {
      onSelectCategoryFromUrl("All");
    }
    prevCategoryParamRef.current = categoryParam;
  }, [categoryParam, onSelectCategoryFromUrl]);

  return null;
}

export default function ProjectsGallery() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const gallerySectionRef = useRef<HTMLElement>(null);
  const skipNextScrollRef = useRef(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const dialogTitleId = useId();

  const filteredProjects = PROJECTS.filter((p) =>
    activeCategory === "All" ? true : p.category === activeCategory
  );

  const handleSelectCategoryFromUrl = useCallback((category: string) => {
    setActiveCategory(category);
    if (skipNextScrollRef.current) {
      skipNextScrollRef.current = false;
      return;
    }
    if (category !== "All") {
      requestAnimationFrame(() => {
        gallerySectionRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      });
    }
  }, []);

  const handleCategoryClick = useCallback((cat: string) => {
    skipNextScrollRef.current = true;
    setActiveCategory(cat);

    const params = new URLSearchParams(window.location.search);
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const nextSearch = params.toString();
    const nextUrl = nextSearch
      ? `${window.location.pathname}?${nextSearch}`
      : window.location.pathname;
    window.history.replaceState(null, "", nextUrl);
  }, []);

  const openModal = useCallback((project: Project) => {
    setSelectedProject(project);
    setCurrentImageIndex(0);
  }, []);

  const closeModal = useCallback(() => {
    dialogRef.current?.close();
  }, []);

  const handleDialogClose = useCallback(() => {
    const dialog = dialogRef.current;
    if (dialog) {
      dialog.returnValue = "";
    }
    setSelectedProject(null);
  }, []);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject && !dialog.open) {
      dialog.showModal();
    } else if (!selectedProject && dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  useDialogLightDismissFallback(dialogRef);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProject) {
      setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
    }
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (selectedProject) {
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (!selectedProject || selectedProject.images.length <= 1) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setCurrentImageIndex((prev) => (prev + 1) % selectedProject.images.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setCurrentImageIndex((prev) =>
        prev === 0 ? selectedProject.images.length - 1 : prev - 1
      );
    }
  };

  return (
    <>
      <Suspense fallback={null}>
        <ProjectCategoryParamSync
          onSelectCategoryFromUrl={handleSelectCategoryFromUrl}
        />
      </Suspense>

      {/* Categories/Filters */}
      <section
        id="projects-gallery"
        ref={gallerySectionRef}
        className="scroll-mt-24 px-6 mb-8 md:mb-12 max-w-screen-2xl mx-auto"
      >
        <div className="border-b border-surface-variant pb-2">
          <div className="overflow-x-auto pb-2 hide-scrollbar">
            <div className="flex flex-nowrap md:flex-wrap gap-2 md:gap-4 whitespace-nowrap md:whitespace-normal w-max md:w-auto">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => handleCategoryClick(cat)}
                  className={`font-label text-xs sm:text-sm uppercase tracking-[0.05em] px-4 py-2 transition-all rounded-full border cursor-pointer ${
                    activeCategory === cat
                      ? "bg-primary text-on-primary border-primary font-bold shadow-md"
                      : "bg-surface-container text-on-surface-variant hover:bg-surface-container-high border-transparent"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Grid */}
      <section className="px-6 mb-14 md:mb-32 max-w-screen-2xl mx-auto">
        {filteredProjects.length === 0 ? (
          <div className="text-center py-14 md:py-20 text-on-surface-variant">
            <span className="material-symbols-outlined !text-5xl mb-4 opacity-50">
              imagesmode
            </span>
            <h3 className="text-xl font-bold">
              No projects found in this category
            </h3>
            <p>Check back later for updates!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project) => (
              <article
                key={project.id}
                onClick={() => openModal(project)}
                className="bg-surface-container-lowest rounded-2xl toned-shadow flex flex-col group cursor-pointer transition-all duration-300 hover:-translate-y-2 hover:shadow-xl overflow-hidden border border-outline-variant/30"
              >
                <div className="h-[260px] sm:h-[340px] lg:h-auto lg:aspect-[4/3] w-full relative overflow-hidden">
                  <Image
                    alt={project.title}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                    src={project.images[0]}
                  />
                  {project.images.length > 1 && (
                    <div className="absolute top-4 right-4 bg-black/60 text-white text-xs px-3 py-1.5 rounded-full flex items-center gap-1 backdrop-blur-sm">
                      <span className="material-symbols-outlined !text-sm">
                        photo_library
                      </span>
                      {project.images.length}
                    </div>
                  )}
                </div>
                <div className="p-6 flex flex-col justify-between flex-grow">
                  <div>
                    <div className="font-label text-xs uppercase tracking-[0.05em] text-primary font-bold mb-2 truncate">
                      {project.category}
                    </div>
                    <h3 className="font-headline text-2xl font-bold text-on-surface mb-3 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="font-body text-sm text-on-surface-variant mb-6 line-clamp-3">
                      {project.description}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openModal(project);
                    }}
                    className="flex items-center text-primary font-bold text-sm group-hover:text-tertiary-container transition-colors text-left cursor-pointer"
                  >
                    View Gallery{" "}
                    <span
                      className="material-symbols-outlined ml-2 !text-lg group-hover:translate-x-1 transition-transform"
                      style={{ fontVariationSettings: '"FILL" 0' }}
                    >
                      arrow_forward
                    </span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      {/* Modal Carousel */}
      <dialog
        ref={dialogRef}
        aria-labelledby={selectedProject ? dialogTitleId : undefined}
        onClose={handleDialogClose}
        onKeyDown={handleKeyDown}
        className="gallery-dialog m-auto w-[calc(100vw-2rem)] md:w-[calc(100vw-4rem)] max-w-6xl max-h-[90dvh] bg-transparent p-0 border-0 overflow-visible"
        {...({ closedby: "any" } as Record<string, string>)}
      >
        {selectedProject && (
          <div className="relative w-full max-h-[90dvh] flex flex-col items-center justify-center">
            {/* Top Close Control */}
            <div className="w-full flex justify-end mb-3">
              <button
                type="button"
                onClick={closeModal}
                aria-label="Close project gallery"
                className="text-white bg-white/15 hover:bg-white/25 border border-white/20 w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md transition-colors cursor-pointer"
              >
                <span className="material-symbols-outlined !text-2xl">
                  close
                </span>
              </button>
            </div>

            {/* Image & Navigation Row */}
            <div className="relative w-full flex items-center justify-center sm:gap-4">
              {selectedProject.images.length > 1 && (
                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="absolute left-2 sm:static top-1/2 -translate-y-1/2 sm:translate-y-0 z-20 shrink-0 text-white bg-black/50 sm:bg-white/15 hover:bg-black/75 sm:hover:bg-white/25 border border-white/20 p-2.5 sm:p-3 rounded-full backdrop-blur-md transition-all group cursor-pointer"
                >
                  <span className="material-symbols-outlined !text-2xl sm:!text-3xl group-hover:-translate-x-0.5 transition-transform">
                    chevron_left
                  </span>
                </button>
              )}

              {/* Image Container */}
              <div className="relative flex-1 w-full h-[min(62vh,calc(90dvh-10rem))] sm:h-[min(68vh,calc(90dvh-8.5rem))] flex items-center justify-center">
                <Image
                  src={selectedProject.images[currentImageIndex]}
                  alt={`${selectedProject.title} - Image ${
                    currentImageIndex + 1
                  }`}
                  fill
                  sizes="(max-width: 640px) 100vw, 85vw"
                  className="object-contain select-none"
                />
              </div>

              {selectedProject.images.length > 1 && (
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-2 sm:static top-1/2 -translate-y-1/2 sm:translate-y-0 z-20 shrink-0 text-white bg-black/50 sm:bg-white/15 hover:bg-black/75 sm:hover:bg-white/25 border border-white/20 p-2.5 sm:p-3 rounded-full backdrop-blur-md transition-all group cursor-pointer"
                >
                  <span className="material-symbols-outlined !text-2xl sm:!text-3xl group-hover:translate-x-0.5 transition-transform">
                    chevron_right
                  </span>
                </button>
              )}
            </div>

            {/* Image Indicator / Info */}
            <div className="mt-4 flex flex-col sm:flex-row items-center justify-between w-full gap-3 sm:gap-4 text-white">
              <div className="text-center sm:text-left">
                <h1
                  id={dialogTitleId}
                  className="text-lg sm:text-xl md:text-2xl font-headline font-bold"
                >
                  {selectedProject.title}
                </h1>
                <p className="text-white/70 text-sm">
                  {selectedProject.category}
                  {selectedProject.images.length > 1 &&
                    ` • Image ${currentImageIndex + 1} of ${selectedProject.images.length}`}
                </p>
              </div>

              {selectedProject.images.length > 1 && (
                <div className="flex items-center gap-2 flex-wrap justify-center">
                  {selectedProject.images.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCurrentImageIndex(idx);
                      }}
                      className={`h-2 rounded-full transition-all cursor-pointer ${
                        idx === currentImageIndex
                          ? "w-8 bg-white"
                          : "w-2 bg-white/40 hover:bg-white/60"
                      }`}
                      aria-label={`Go to slide ${idx + 1}`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </>
  );
}
