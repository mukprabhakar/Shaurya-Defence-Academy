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
    <span className={`inline-flex items-center justify-center bg-white p-2 ${className}`}>
      <Image
        src="/images/brand/logo.png"
        alt="Academy crest"
        aria-hidden="true"
        width={320}
        height={142}
        priority={priority}
        className="h-full w-auto object-contain"
      />
    </span>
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
    <span
      className={`inline-flex items-center justify-center rounded-md bg-white/95 px-2.5 py-1 shadow-sm ring-1 ring-black/5 backdrop-blur-sm transition-all duration-300 ${className}`}
    >
      <Image
        src="/images/brand/navbar-logo.png"
        alt="Aharada Defence Academy"
        width={320}
        height={142}
        priority={priority}
        className="h-9 w-auto object-contain sm:h-10 lg:h-12"
      />
    </span>
  );
}
