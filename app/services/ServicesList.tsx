import Image from "next/image";
import Link from "next/link";
import { getServiceHref, SERVICES } from "./services-data";

export function ServicesGallery() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-12 gap-6">
      {SERVICES.map((service) => {
        const serviceHref = getServiceHref(service.slug);
        const cardStyle =
          service.color === "primary"
            ? "bg-primary text-on-primary"
            : service.color === "surface"
              ? "bg-surface-container-low border border-outline-variant"
              : "bg-surface-container-high border border-outline-variant hover:bg-surface-bright";

        const bodyContent = (
          <>
            <div
              className={`${service.color === "primary"
                ? "bg-white/20 backdrop-blur-sm"
                : "bg-primary-container text-on-primary-container"
                } w-12 h-12 rounded-lg flex items-center justify-center mb-6`}
            >
              <span className="material-symbols-outlined">{service.icon}</span>
            </div>
            <h3
              className={`text-2xl font-bold mb-3 ${service.color === "primary" ? "text-white" : "text-primary"
                }`}
            >
              {service.title}
            </h3>

            {service.id === "s1" && service.features && (
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-sm font-medium text-on-surface-variant mb-6">
                {service.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="material-symbols-outlined !text-sm text-primary">
                      check_circle
                    </span>{" "}
                    {f}
                  </li>
                ))}
              </ul>
            )}

            {service.id !== "s1" && (
              <p
                className={`mb-8 flex-1 ${service.color === "primary"
                  ? "text-on-primary-container/80"
                  : "text-on-surface-variant"
                  }`}
              >
                {service.shortDesc}
              </p>
            )}

            <div
              className={`relative rounded-lg overflow-hidden ${service.id === "s1" ? "h-64" : "h-40"
                } mb-6 mt-auto`}
            >
              <Image
                alt={service.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                src={service.images[0]}
              />
            </div>
          </>
        );

        if (service.id === "s2") {
          return (
            <div
              key={service.id}
              id={service.id}
              className={`${service.gridSpan} group relative overflow-hidden rounded-xl transition-all duration-300 hover:shadow-xl ${cardStyle} p-6 md:p-8 flex flex-col`}
            >
              <Link
                href={serviceHref}
                className="relative z-10 flex flex-col flex-1"
              >
                {bodyContent}
              </Link>
              <div className="relative z-10 flex flex-wrap items-center gap-4">
                <Link
                  className="inline-flex items-center gap-2 font-bold hover:underline"
                  href="/projects"
                >
                  Explore Portfolio{" "}
                  <span className="material-symbols-outlined">
                    arrow_forward
                  </span>
                </Link>
                <Link
                  href={serviceHref}
                  className="inline-flex items-center gap-1.5 font-bold text-sm text-on-primary/90 hover:text-white"
                >
                  View Details
                  <span className="material-symbols-outlined text-base!">
                    open_in_full
                  </span>
                </Link>
              </div>
            </div>
          );
        }

        return (
          <Link
            key={service.id}
            id={service.id}
            href={serviceHref}
            className={`${service.gridSpan} group relative overflow-hidden rounded-xl transition-all duration-300 hover:shadow-xl ${cardStyle} p-6 md:p-8 flex flex-col`}
          >
            <div className="relative z-10 flex flex-col h-full">
              {bodyContent}
              <div className="flex items-center gap-2 font-bold text-sm">
                View Details{" "}
                <span className="material-symbols-outlined transition-transform group-hover:translate-x-1">
                  arrow_forward
                </span>
              </div>
            </div>
          </Link>
        );
      })}
    </div>
  );
}
