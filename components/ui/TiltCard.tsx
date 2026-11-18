"use client";

import { useRef, type PointerEvent, type ReactNode } from "react";

/**
 * Pointer-reactive 3D card. Uses a small CSS transform rather than a WebGL
 * context per card, so a page of cards stays cheap on mobile.
 */
export function TiltCard({
  children,
  className = "",
  intensity = 7,
}: {
  children: ReactNode;
  className?: string;
  intensity?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const handleMove = (event: PointerEvent<HTMLDivElement>) => {
    if (event.pointerType !== "mouse") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const node = ref.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width - 0.5;
    const py = (event.clientY - rect.top) / rect.height - 0.5;
    node.style.transform = `perspective(1100px) rotateX(${(-py * intensity).toFixed(
      2,
    )}deg) rotateY(${(px * intensity).toFixed(2)}deg) translateY(-4px)`;
    node.style.setProperty("--glow-x", `${(px + 0.5) * 100}%`);
    node.style.setProperty("--glow-y", `${(py + 0.5) * 100}%`);
  };

  const reset = () => {
    const node = ref.current;
    if (node) node.style.transform = "perspective(1100px) rotateX(0deg) rotateY(0deg)";
  };

  return (
    <div
      ref={ref}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className={`motion-lift transform-gpu transition-transform duration-300 ease-tactical will-change-transform ${className}`}
      style={{ transformStyle: "preserve-3d" }}
    >
      {children}
    </div>
  );
}
