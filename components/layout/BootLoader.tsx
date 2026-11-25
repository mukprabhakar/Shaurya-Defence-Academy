"use client";

import { useEffect, useState } from "react";
import { BrandLockup } from "@/components/ui/BrandMark";

const KEY = "aharada-boot-shown";

export function BootLoader() {
  const [state, setState] = useState<"idle" | "visible" | "leaving" | "done">("idle");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const alreadyShown = sessionStorage.getItem(KEY) === "1";
    if (reduce || alreadyShown) {
      setState("done");
      return;
    }
    setState("visible");
    sessionStorage.setItem(KEY, "1");
    const leave = setTimeout(() => setState("leaving"), 1250);
    const finish = setTimeout(() => setState("done"), 1900);
    return () => {
      clearTimeout(leave);
      clearTimeout(finish);
    };
  }, []);

  if (state === "idle" || state === "done") return null;

  return (
    <div
      aria-hidden="true"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-forest transition-opacity duration-700 ${
        state === "leaving" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="tactical-grid-light absolute inset-0 opacity-40" />
      <div className="relative flex flex-col items-center">
        <BrandLockup className="h-20 lg:h-[90px]" />
        <p className="mt-6 font-display text-lg uppercase tracking-[0.34em] text-white">Aharada</p>
        <p className="mt-2 font-mono text-[9px] uppercase tracking-[0.44em] text-white/45">
          Defence Academy
        </p>
        <div className="mt-8 h-px w-44 overflow-hidden bg-white/15">
          <div
            className="h-full bg-olive"
            style={{ animation: "bootbar 1.4s cubic-bezier(0.22,1,0.36,1) forwards" }}
          />
        </div>
        <p className="mt-4 font-mono text-[9px] uppercase tracking-[0.3em] text-white/35">
          Discipline · Dedication · Determination
        </p>
      </div>
      <style>{`@keyframes bootbar{from{width:0%}to{width:100%}}`}</style>
    </div>
  );
}
