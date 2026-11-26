"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";

interface RevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function Reveal({
  children,
  delay = 0,
  className = "",
  yOffset = 20,
}: RevealProps) {
  const shouldReduceMotion = useReducedMotion();

  if (shouldReduceMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

interface SectionHeaderProps {
  eyebrow: string;
  heading: string;
  subheading?: string;
  align?: "left" | "center";
}

export function SectionHeader({
  eyebrow,
  heading,
  subheading,
  align = "center",
}: SectionHeaderProps) {
  const alignment =
    align === "center" ? "text-center mx-auto max-w-2xl" : "text-left max-w-2xl";

  return (
    <Reveal className={`mb-12 md:mb-16 ${alignment}`}>
      <span className="inline-flex items-center gap-2 rounded-full border border-border-subtle bg-bg-card/80 px-3.5 py-1 text-xs font-semibold tracking-wider text-accent-secondary uppercase">
        <span className="h-1.5 w-1.5 rounded-full bg-accent-primary" />
        {eyebrow}
      </span>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-text-main sm:text-4xl">
        {heading}
      </h2>
      {subheading && (
        <p className="mt-3 text-base text-text-secondary sm:text-lg">
          {subheading}
        </p>
      )}
    </Reveal>
  );
}
