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
      <span className="inline-flex h-full items-center justify-center rounded-xl bg-white px-5 py-3 shadow-md border border-white/20">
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
    <div className={`flex shrink-0 items-center transition-all duration-300 ${className}`}>
      <span
        className={`inline-flex shrink-0 items-center justify-center transition-all duration-300 ${
          solid
            ? "bg-transparent py-0.5"
            : "rounded-xl bg-white px-4 py-2 shadow-sm ring-1 ring-black/5"
        }`}
      >
        <Image
          src="/images/brand/navbar-logo.png"
          alt="Aharada Defence Academy"
          width={995}
          height={415}
          priority={priority}
          className="h-12 w-auto shrink-0 object-contain transition-all duration-300 sm:h-14 lg:h-[66px]"
        />
      </span>
    </div>
  );
}
