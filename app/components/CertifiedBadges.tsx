import Image from "next/image";

export type Certification = {
  id: string;
  shortLabel: string;
  issuer: string;
  logoSrc: string;
  logoAlt: string;
  width: number;
  height: number;
  unoptimized?: boolean;
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: "nparks",
    shortLabel: "NParks Certified",
    issuer: "Government of Singapore",
    logoSrc: "/images/certification/nparks-logo.svg",
    logoAlt: "National Parks Board (NParks) Singapore Logo",
    width: 227,
    height: 255,
    unoptimized: true,
  },
  {
    id: "bizsafe-3",
    shortLabel: "bizSAFE Level 3",
    issuer: "WSH Council, Singapore",
    logoSrc: "/images/certification/bizsafe-3-logo.png",
    logoAlt: "bizSAFE Level 3 Certification Logo",
    width: 600,
    height: 600,
  },
];

interface CertifiedBadgesProps {
  compact?: boolean;
  className?: string;
}

export default function CertifiedBadges({
  compact = false,
  className = "",
}: CertifiedBadgesProps) {
  if (compact) {
    return (
      <div className={`space-y-1.5 ${className}`}>
        <p className="text-[11px] font-semibold uppercase tracking-wider text-primary">
          Certified &amp; Accredited
        </p>
        <div className="flex flex-wrap items-center gap-2.5">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.id}
              className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white border border-outline-variant/40 shrink-0"
            >
              <Image
                src={cert.logoSrc}
                alt={cert.logoAlt}
                width={cert.width}
                height={cert.height}
                unoptimized={cert.unoptimized}
                className="h-9 w-9 md:h-12 md:w-12 object-contain flex-shrink-0"
              />
              <div className="leading-tight">
                <p className="text-xs font-semibold text-on-surface whitespace-nowrap">
                  {cert.shortLabel}
                </p>
                {/* <p className="text-[10px] text-neutral-500">
                  {cert.issuer}
                </p> */}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`space-y-2 ${className}`}>
      <p className="text-[11px] font-semibold uppercase tracking-widest text-on-surface-variant">
        Certified &amp; Accredited · Singapore
      </p>
      <div className="flex flex-wrap items-center gap-2.5">
        {CERTIFICATIONS.map((cert) => (
          <div
            key={cert.id}
            className="flex items-center gap-2 sm:gap-2.5 px-2.5 py-2 sm:px-3 rounded-xl bg-white border border-outline-variant/40 shadow-xs shrink-0"
          >
            <Image
              src={cert.logoSrc}
              alt={cert.logoAlt}
              width={cert.width}
              height={cert.height}
              unoptimized={cert.unoptimized}
              className="h-7 w-7 sm:h-9 sm:w-9 object-contain flex-shrink-0"
            />
            <div className="leading-tight">
              <p className="text-[11px] sm:text-sm font-semibold text-on-surface whitespace-nowrap">
                {cert.shortLabel}
              </p>
              {/* <p className="text-[11px] text-on-surface-variant">
                {cert.issuer}
                    </p> */}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
