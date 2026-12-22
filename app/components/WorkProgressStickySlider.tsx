"use client";

import { useEffect, useId, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

export interface WorkProgressStage {
  step: string;
  phase: string;
  title: string;
  description: string;
  image: string;
  alt: string;
}

interface WorkProgressStickySliderProps {
  stages: WorkProgressStage[];
}

export default function WorkProgressStickySlider({
  stages,
}: WorkProgressStickySliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [shouldPreloadSlides, setShouldPreloadSlides] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const stickyFrameRef = useRef<HTMLDivElement>(null);
  const stepRefs = useRef<(HTMLLIElement | null)[]>([]);
  const activeIndexRef = useRef(0);
  const scrollRafRef = useRef<number | null>(null);

  const headingId = useId();

  // Preload remaining slide images once user scrolls near this section
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || shouldPreloadSlides) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldPreloadSlides(true);
          observer.disconnect();
        }
      },
      { rootMargin: "450px 0px" }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, [shouldPreloadSlides]);

  // Sync sticky slider smoothly across all stages on both mobile and desktop
  useEffect(() => {
    if (typeof window === "undefined" || stages.length === 0) return;

    const syncFromScroll = () => {
      scrollRafRef.current = null;

      const grid = gridRef.current;
      const stickyFrame = stickyFrameRef.current;
      if (!grid || !stickyFrame) return;

      const gridRect = grid.getBoundingClientRect();
      const frameRect = stickyFrame.getBoundingClientRect();
      const travel = gridRect.height - frameRect.height;

      if (travel <= 1) return;

      let nextIndex = 0;

      if (window.innerWidth < 1024) {
        if (frameRect.top > 120) {
          nextIndex = 0;
        } else if (frameRect.top < 64) {
          nextIndex = stages.length - 1;
        } else {
          const focalY = Math.min(
            frameRect.bottom + 75,
            window.innerHeight * 0.65
          );
          let closestDistance = Infinity;

          stepRefs.current.forEach((stepEl, index) => {
            if (!stepEl) return;
            const rect = stepEl.getBoundingClientRect();
            const centerY = rect.top + rect.height / 2;
            const distance = Math.abs(centerY - focalY);
            if (distance < closestDistance) {
              closestDistance = distance;
              nextIndex = index;
            }
          });
        }
      } else {
        const rawProgress = (frameRect.top - gridRect.top) / travel;
        const clampedProgress = Math.max(0, Math.min(1, rawProgress));
        nextIndex = Math.min(
          stages.length - 1,
          Math.floor(clampedProgress * stages.length)
        );
      }

      if (activeIndexRef.current !== nextIndex) {
        activeIndexRef.current = nextIndex;
        setActiveIndex(nextIndex);
      }
    };

    const onScrollOrResize = () => {
      if (scrollRafRef.current === null) {
        scrollRafRef.current = requestAnimationFrame(syncFromScroll);
      }
    };

    window.addEventListener("scroll", onScrollOrResize, { passive: true });
    window.addEventListener("resize", onScrollOrResize, { passive: true });
    syncFromScroll();

    return () => {
      window.removeEventListener("scroll", onScrollOrResize);
      window.removeEventListener("resize", onScrollOrResize);
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, [stages.length]);

  if (stages.length === 0) return null;

  const currentStage = stages[activeIndex] ?? stages[0];

  return (
    <section
      ref={sectionRef}
      aria-labelledby={headingId}
      className="py-14 md:py-24 px-6 max-w-7xl mx-auto"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 md:mb-14">
        <div className="space-y-3 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container text-xs sm:text-sm font-semibold uppercase tracking-wider">
            <span
              className="material-symbols-outlined !text-sm"
              style={{ fontVariationSettings: '"FILL" 1' }}
            >
              engineering
            </span>
            Work Progress Showcase
          </div>
          <h2
            id={headingId}
            className="text-3xl md:text-4xl font-extrabold text-primary tracking-tight"
          >
            From Groundwork to Living Greenery
          </h2>
          <p className="text-on-surface-variant text-base md:text-lg leading-relaxed">
            Follow our five-stage process on site — from safe clearing and soil
            excavation to crane-assisted planting, staking, and lush finishing.
          </p>
        </div>
        <Link
          href="/projects"
          className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-container transition-colors shrink-0"
        >
          Explore Full Portfolio
          <span className="material-symbols-outlined !text-lg">
            arrow_forward
          </span>
        </Link>
      </div>

      <div
        ref={gridRef}
        className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-12 items-start"
      >
        {/* Sticky Work Progress Slider (scroll-driven, no image nav or click actions) */}
        <div
          ref={stickyFrameRef}
          className="sticky top-[67px] md:top-[80px] lg:top-24 z-20 lg:col-span-7 self-start -mt-2 -mx-6 px-6 pt-2 bg-background pb-4 lg:m-0 lg:p-0 lg:bg-transparent"
        >
          <div className="relative rounded-3xl bg-surface-container-lowest border border-outline-variant/40 shadow-[0_4px_14px_-2px_rgba(26,28,24,0.10)] lg:shadow-[0_12px_32px_-4px_rgba(26,28,24,0.08)] overflow-hidden">
            {/* GPU-composited horizontal slide viewport */}
            <div className="overflow-hidden">
              <div
                className="flex motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out will-change-transform"
                style={{
                  transform: `translate3d(-${activeIndex * 100}%, 0, 0)`,
                }}
              >
                {stages.map((stage, index) => (
                  <div
                    key={stage.step}
                    className="relative w-full shrink-0 aspect-[16/10] bg-surface-container"
                  >
                    <Image
                      src={stage.image}
                      alt={stage.alt}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      loading={
                        index === 0 || shouldPreloadSlides ? "eager" : "lazy"
                      }
                      fetchPriority={index === 0 ? undefined : "low"}
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-black/10 pointer-events-none" />
                    <div className="absolute top-3 left-3 sm:top-4 sm:left-4 pointer-events-none">
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-black/65 text-white text-[11px] sm:text-xs font-bold uppercase tracking-wider backdrop-blur-md border border-white/15">
                        Stage {stage.step} • {stage.phase}
                      </span>
                    </div>
                    <div className="absolute bottom-3 left-3 right-3 sm:bottom-6 sm:left-6 sm:right-6 text-white pointer-events-none">
                      <h3 className="text-lg sm:text-2xl font-bold leading-snug mb-1">
                        {stage.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-white/85 line-clamp-2 max-w-xl">
                        {stage.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Read-only pagination dots */}
            <div className="px-4 py-3 sm:px-6 sm:py-3.5 bg-surface-container-lowest border-t border-outline-variant/30 flex items-center justify-between gap-4">
              <div
                aria-hidden="true"
                className="flex items-center gap-2"
              >
                {stages.map((stage, index) => {
                  const isActive = index === activeIndex;
                  return (
                    <span
                      key={stage.step}
                      className={`block h-2.5 rounded-full motion-safe:transition-all motion-safe:duration-300 ${
                        isActive
                          ? "w-7 bg-primary ring-2 ring-primary/25"
                          : "w-2.5 bg-outline-variant"
                      }`}
                    />
                  );
                })}
              </div>

              <span className="text-xs font-semibold text-on-surface-variant truncate">
                {currentStage.phase}
              </span>
            </div>
          </div>
          <div
            aria-hidden="true"
            className="lg:hidden pointer-events-none absolute inset-x-0 top-full h-4 bg-gradient-to-b from-background to-transparent"
          />
        </div>

        {/* Work Progress Stage List (scroll-synced) */}
        <ol className="lg:col-span-5 space-y-4 lg:space-y-10 lg:py-6">
          {stages.map((stage, index) => {
            const isActive = index === activeIndex;
            return (
              <li
                key={stage.step}
                ref={(el) => {
                  stepRefs.current[index] = el;
                }}
                aria-current={isActive ? "step" : undefined}
                className={`w-full text-left rounded-2xl p-5 sm:p-6 lg:p-7 border motion-safe:transition-all motion-safe:duration-300 ${
                  isActive
                    ? "bg-surface-container-lowest border-primary shadow-sm lg:shadow-lg opacity-100 lg:translate-x-1"
                    : "bg-surface-container-low/80 border-outline-variant/40 opacity-80"
                }`}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={`flex-shrink-0 w-10 h-10 rounded-xl font-extrabold text-sm flex items-center justify-center transition-colors ${
                      isActive
                        ? "bg-primary text-on-primary shadow-sm"
                        : "bg-secondary-container text-on-secondary-container"
                    }`}
                  >
                    {stage.step}
                  </span>
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-xs font-bold uppercase tracking-wider ${
                          isActive ? "text-primary" : "text-on-surface-variant"
                        }`}
                      >
                        {stage.phase}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold text-on-surface leading-snug">
                      {stage.title}
                    </h3>
                    <p className="text-sm text-on-surface-variant leading-relaxed">
                      {stage.description}
                    </p>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
