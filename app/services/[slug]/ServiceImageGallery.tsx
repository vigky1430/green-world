"use client";

import {
  useCallback,
  useEffect,
  useId,
  useRef,
  useState,
  type RefObject,
} from "react";

function useDialogLightDismissFallback(
  dialogRef: RefObject<HTMLDialogElement | null>
) {
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || "closedBy" in HTMLDialogElement.prototype) return;

    const isOutsideDialog = (event: PointerEvent) => {
      const rect = dialog.getBoundingClientRect();
      return (
        event.clientX < rect.left ||
        event.clientX > rect.right ||
        event.clientY < rect.top ||
        event.clientY > rect.bottom
      );
    };

    let pressedOutside = false;

    const handlePointerDown = (event: PointerEvent) => {
      pressedOutside =
        dialog.open && event.target === dialog && isOutsideDialog(event);
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (
        dialog.open &&
        pressedOutside &&
        event.target === dialog &&
        isOutsideDialog(event)
      ) {
        dialog.close();
      }
      pressedOutside = false;
    };

    dialog.addEventListener("pointerdown", handlePointerDown);
    dialog.addEventListener("pointerup", handlePointerUp);

    return () => {
      dialog.removeEventListener("pointerdown", handlePointerDown);
      dialog.removeEventListener("pointerup", handlePointerUp);
    };
  }, [dialogRef]);
}

export function ServiceImageGallery({
  title,
  images,
}: {
  title: string;
  images: string[];
}) {
  const [isGalleryOpen, setIsGalleryOpen] = useState(false);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const galleryDialogRef = useRef<HTMLDialogElement>(null);
  const galleryTitleId = useId();
  const hasMultipleImages = images.length > 1;

  const openGallery = useCallback(() => {
    if (!hasMultipleImages) return;
    setCurrentImageIndex(0);
    setIsGalleryOpen(true);
  }, [hasMultipleImages]);

  const closeGallery = useCallback(() => {
    galleryDialogRef.current?.close();
  }, []);

  const handleGalleryClose = useCallback(() => {
    const galleryDialog = galleryDialogRef.current;
    if (galleryDialog) {
      galleryDialog.returnValue = "";
    }
    setIsGalleryOpen(false);
  }, []);

  useEffect(() => {
    const galleryDialog = galleryDialogRef.current;
    if (!galleryDialog) return;

    if (isGalleryOpen && hasMultipleImages && !galleryDialog.open) {
      galleryDialog.showModal();
    } else if ((!isGalleryOpen || !hasMultipleImages) && galleryDialog.open) {
      galleryDialog.close();
    }
  }, [isGalleryOpen, hasMultipleImages]);

  useDialogLightDismissFallback(galleryDialogRef);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) =>
      prev === 0 ? images.length - 1 : prev - 1
    );
  };

  const handleGalleryKeyDown = (e: React.KeyboardEvent<HTMLDialogElement>) => {
    if (!hasMultipleImages) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      setCurrentImageIndex((prev) => (prev + 1) % images.length);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      setCurrentImageIndex((prev) =>
        prev === 0 ? images.length - 1 : prev - 1
      );
    }
  };

  return (
    <>
      <div className="relative rounded-3xl overflow-hidden shadow-2xl bg-black aspect-[4/3]">
        <img
          src={images[0]}
          alt={title}
          className="w-full h-full object-cover select-none"
        />

        {hasMultipleImages && (
          <button
            type="button"
            onClick={openGallery}
            className="absolute bottom-4 right-4 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-black/70 hover:bg-black/85 text-white text-sm font-semibold backdrop-blur-md shadow-lg border border-white/15 transition-all cursor-pointer"
          >
            <span className="material-symbols-outlined !text-lg">
              photo_library
            </span>
            <span>View Gallery</span>
            <span className="px-1.5 py-0.5 text-xs rounded-full bg-white/20">
              {images.length}
            </span>
          </button>
        )}
      </div>

      {hasMultipleImages && (
        <dialog
          ref={galleryDialogRef}
          aria-labelledby={isGalleryOpen ? galleryTitleId : undefined}
          onClose={handleGalleryClose}
          onKeyDown={handleGalleryKeyDown}
          className="gallery-dialog m-auto w-[calc(100vw-2rem)] md:w-[calc(100vw-4rem)] max-w-6xl max-h-[90vh] bg-transparent p-0 border-0 overflow-visible"
          {...({ closedby: "any" } as Record<string, string>)}
        >
          {isGalleryOpen && (
            <div className="relative w-full max-h-[90vh] flex flex-col items-center justify-center">
              {/* Image Container */}
              <div className="relative w-full h-[min(70vh,calc(90vh-5.5rem))] flex items-center justify-center rounded-2xl overflow-hidden shadow-2xl bg-black">
                <button
                  type="button"
                  onClick={closeGallery}
                  aria-label="Close gallery"
                  className="absolute top-4 right-4 text-white bg-black/60 hover:bg-black/85 w-10 h-10 flex items-center justify-center rounded-full backdrop-blur-md transition-colors z-20 cursor-pointer"
                >
                  <span className="material-symbols-outlined text-2xl">
                    close
                  </span>
                </button>

                <img
                  src={images[currentImageIndex]}
                  alt={`${title} - Image ${currentImageIndex + 1}`}
                  className="w-full h-full object-contain select-none"
                />

                <button
                  type="button"
                  onClick={prevImage}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 p-3 rounded-full backdrop-blur-md transition-all group cursor-pointer"
                >
                  <span className="material-symbols-outlined text-3xl group-hover:-translate-x-1 transition-transform">
                    chevron_left
                  </span>
                </button>
                <button
                  type="button"
                  onClick={nextImage}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white bg-black/50 hover:bg-black/80 p-3 rounded-full backdrop-blur-md transition-all group cursor-pointer"
                >
                  <span className="material-symbols-outlined text-3xl group-hover:translate-x-1 transition-transform">
                    chevron_right
                  </span>
                </button>
              </div>

              {/* Image Indicator / Info */}
              <div className="mt-4 flex flex-col sm:flex-row items-center justify-between w-full gap-4 text-white">
                <div className="text-center sm:text-left">
                  <h1
                    id={galleryTitleId}
                    className="text-xl md:text-2xl font-headline font-bold"
                  >
                    {title}
                  </h1>
                  <p className="text-white/70 text-sm">
                    Image {currentImageIndex + 1} of {images.length}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  {images.map((_, idx) => (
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
              </div>
            </div>
          )}
        </dialog>
      )}
    </>
  );
}
