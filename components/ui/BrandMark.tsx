import Image from "next/image";

/**
 * Brand assets taken from docs/aharada defence Logo-3.png.
 *
 * `BrandMark` is the square shield used where the old drawn crest sat.
 * `BrandLockup` is the full shield + wordmark, placed on a white plate so the
 * blue artwork stays legible on the forest and camo backgrounds.
 */

export function BrandMark({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src="/images/brand/mark.png"
      alt="Academy insignia"
      aria-hidden="true"
      width={128}
      height={128}
      priority={priority}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}

export function BrandLockup({
  className = "",
  priority = false,
}: {
  className?: string;
  priority?: boolean;
}) {
  return (
    <div className={`inline-flex items-center ${className}`}>
      <span className="inline-flex h-full items-center justify-center rounded-lg bg-white px-3.5 py-2 shadow-sm border border-white/20">
        <Image
          src="/images/brand/navbar-logo.png"
          alt="Aharada Defence Academy"
          width={995}
          height={415}
          priority={priority}
          className="h-full w-auto object-contain"
        />
      </span>
    </div>
  );
}

export function NavbarLogo({
  className = "",
  priority = false,
  solid = false,
}: {
  className?: string;
  priority?: boolean;
  solid?: boolean;
}) {
  return (
    <div className={`flex items-center transition-all duration-300 ${className}`}>
      <span
        className={`inline-flex items-center justify-center transition-all duration-300 ${
          solid
            ? "bg-transparent py-0.5"
            : "rounded-lg bg-white px-3.5 py-1.5 shadow-sm ring-1 ring-black/5"
        }`}
      >
        <Image
          src="/images/brand/navbar-logo.png"
          alt="Aharada Defence Academy"
          width={995}
          height={415}
          priority={priority}
          className="h-11 w-auto object-contain transition-all duration-300 sm:h-12 lg:h-[58px]"
        />
      </span>
    </div>
  );
}
