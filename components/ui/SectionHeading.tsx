import type { ReactNode } from "react";

export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "dark",
  action,
}: {
  eyebrow: string;
  title: ReactNode;
  intro?: ReactNode;
  align?: "left" | "center";
  tone?: "dark" | "light";
  action?: ReactNode;
}) {
  const isCenter = align === "center";
  return (
    <div
      className={`flex flex-col gap-6 ${
        isCenter ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={isCenter ? "max-w-3xl" : "max-w-2xl"}>
        <div className={`flex items-center gap-3 ${isCenter ? "justify-center" : ""}`}>
          <span className="h-px w-8 bg-olive" aria-hidden="true" />
          <span className={tone === "dark" ? "eyebrow" : "eyebrow-light"}>{eyebrow}</span>
        </div>
        <h2
          className={`display-lg mt-5 ${
            tone === "dark" ? "text-forest" : "text-white"
          }`}
        >
          {title}
        </h2>
        {intro ? (
          <p
            className={`mt-5 text-[15px] leading-relaxed sm:text-base ${
              tone === "dark" ? "text-steel" : "text-white/65"
            }`}
          >
            {intro}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}
