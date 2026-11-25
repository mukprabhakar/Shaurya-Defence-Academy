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
      <Image
        src="/images/brand/navbar-logo-white.png"
        alt="Aharada Defence Academy"
        width={360}
        height={160}
        priority={priority}
        className="h-full w-auto object-contain drop-shadow-[0_2px_8px_rgba(0,0,0,0.5)]"
      />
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
      <Image
        src={solid ? "/images/brand/navbar-logo.png" : "/images/brand/navbar-logo-white.png"}
        alt="Aharada Defence Academy"
        width={360}
        height={160}
        priority={priority}
        className={`h-11 w-auto object-contain transition-all duration-300 sm:h-12 lg:h-[58px] ${
          solid ? "" : "drop-shadow-[0_2px_8px_rgba(0,0,0,0.6)]"
        }`}
      />
    </div>
  );
}
