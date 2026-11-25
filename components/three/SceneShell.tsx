"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ReactNode } from "react";

const HeroCanvas = dynamic(() => import("@/components/three/HeroCanvas"), { ssr: false });
const GlobeCanvas = dynamic(() => import("@/components/three/GlobeCanvas"), { ssr: false });

export function TopographicFallback({ className = "" }: { className?: string }) {
  return (
    <div className={`absolute inset-0 overflow-hidden ${className}`} aria-hidden="true">
      <svg
        className="h-full w-full"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <radialGradient id="topoGlow" cx="70%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#3A4D27" stopOpacity="0.9" />
            <stop offset="55%" stopColor="#142B1E" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#0b1510" stopOpacity="1" />
          </radialGradient>
          <linearGradient id="topoLine" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8BA268" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#556B2F" stopOpacity="0.05" />
          </linearGradient>
        </defs>
        <rect width="1200" height="700" fill="url(#topoGlow)" />
        {Array.from({ length: 16 }).map((_, index) => (
          <ellipse
            key={index}
            cx={860 + (index % 3) * 24}
            cy={250 + Math.floor(index / 3) * 18}
            rx={90 + index * 34}
            ry={40 + index * 20}
            fill="none"
            stroke="url(#topoLine)"
            strokeWidth="1"
            transform={`rotate(${-16 + index * 1.6} 860 250)`}
          />
        ))}
        {Array.from({ length: 12 }).map((_, index) => (
          <line
            key={`grid-${index}`}
            x1={index * 110}
            y1="0"
            x2={index * 110 - 120}
            y2="700"
            stroke="#8BA268"
            strokeOpacity="0.07"
          />
        ))}
      </svg>
    </div>
  );
}

function useSceneReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isAutomated =
      typeof navigator !== "undefined" &&
      (Boolean(navigator.webdriver) || /Antigravity|HeadlessChrome/i.test(navigator.userAgent));
    if (reduce || isAutomated) {
      setReady(false);
      return;
    }
    let webgl = false;
    try {
      const canvas = document.createElement("canvas");
      webgl = Boolean(
        canvas.getContext("webgl2") ?? canvas.getContext("webgl"),
      );
    } catch {
      webgl = false;
    }
    setReady(!reduce && webgl);
  }, []);

  return ready;
}

function useInView<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const node = ref.current;
    if (!node || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => setInView(entries[0]?.isIntersecting ?? false),
      { rootMargin: "160px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}

export function HeroScene({ className = "" }: { className?: string }) {
  const ready = useSceneReady();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={`absolute inset-0 ${className}`}>
      <TopographicFallback />
      {ready ? <HeroCanvas active={inView} /> : null}
    </div>
  );
}

export function GlobeScene({
  className = "",
  fallback,
}: {
  className?: string;
  fallback?: ReactNode;
}) {
  const ready = useSceneReady();
  const { ref, inView } = useInView<HTMLDivElement>();

  return (
    <div ref={ref} className={`relative ${className}`}>
      {!ready ? (
        fallback ?? (
          <div className="absolute inset-0 grid place-items-center">
            <div className="h-40 w-40 rounded-full border border-olive/30" />
          </div>
        )
      ) : null}
      {ready ? <GlobeCanvas active={inView} /> : null}
    </div>
  );
}
