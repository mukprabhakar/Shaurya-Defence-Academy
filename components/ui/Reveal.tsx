"use client";

import { motion, useReducedMotion } from "framer-motion";
import type { ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "section" | "li" | "article";
};

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({ children, delay = 0, y = 22, className, as = "div" }: RevealProps) {
  const reduce = useReducedMotion();
  const animation = {
    initial: { opacity: 0, y },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-70px" },
    transition: { duration: 0.7, delay, ease: EASE },
  };

  if (reduce) {
    if (as === "li") return <li className={className}>{children}</li>;
    if (as === "section") return <section className={className}>{children}</section>;
    if (as === "article") return <article className={className}>{children}</article>;
    return <div className={className}>{children}</div>;
  }

  if (as === "li")
    return (
      <motion.li className={className} {...animation}>
        {children}
      </motion.li>
    );
  if (as === "section")
    return (
      <motion.section className={className} {...animation}>
        {children}
      </motion.section>
    );
  if (as === "article")
    return (
      <motion.article className={className} {...animation}>
        {children}
      </motion.article>
    );

  return (
    <motion.div className={className} {...animation}>
      {children}
    </motion.div>
  );
}
