/**
 * Brand assets taken from docs/aharada defence Logo-3.png.
 *
 * `BrandMark` is the square shield used where the old drawn crest sat.
 * `BrandLockup` is the full shield + wordmark, placed on a white plate so the
 * blue artwork stays legible on the forest and camo backgrounds.
 */

export function BrandMark({ className = "" }: { className?: string }) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/images/brand/mark.png"
      alt=""
      aria-hidden="true"
      width={512}
      height={512}
      className={`shrink-0 object-contain ${className}`}
    />
  );
}

export function BrandLockup({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex items-center justify-center bg-white p-2 ${className}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/brand/logo.png"
        alt=""
        aria-hidden="true"
        width={2125}
        height={941}
        className="h-full w-auto"
      />
    </span>
  );
}
