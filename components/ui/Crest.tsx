export function Crest({
  className = "",
  stroke = "currentColor",
}: {
  className?: string;
  stroke?: string;
}) {
  return (
    <svg
      viewBox="0 0 48 56"
      fill="none"
      aria-hidden="true"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path
        d="M24 2.5 44 9.5v19.2C44 41 35.6 50.4 24 53.5 12.4 50.4 4 41 4 28.7V9.5L24 2.5Z"
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M24 9.5 37.5 14v14.4c0 8.4-5.6 15-13.5 17.6-7.9-2.6-13.5-9.2-13.5-17.6V14L24 9.5Z"
        stroke={stroke}
        strokeWidth="0.9"
        opacity="0.5"
        strokeLinejoin="round"
      />
      <path d="m24 17-6.4 7h12.8L24 17Z" fill={stroke} opacity="0.85" />
      <path d="m24 24.5-7.6 8.4h15.2L24 24.5Z" fill={stroke} opacity="0.55" />
      <circle cx="24" cy="38.8" r="1.9" fill={stroke} />
    </svg>
  );
}

export function ChevronMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path d="M12 3 21 20H3L12 3Z" stroke="currentColor" strokeWidth="1.2" />
      <path d="M12 9.5 17 19H7l5-9.5Z" fill="currentColor" opacity="0.35" />
    </svg>
  );
}
