"use client";

import React from "react";
import { Network, Puzzle, Sparkles, TrendingUp } from "lucide-react";
import { DEVELOPMENT_APPROACH } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

const APPROACH_ICONS = {
  Sparkles,
  Puzzle,
  Network,
  TrendingUp,
};

export function ApproachSection() {
  return (
    <section
      id="approach"
      className="border-t border-border-subtle/70 bg-bg-secondary/45 py-18 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Engineering Mindset"
          heading="How I Approach Development"
          subheading="Principles I apply to every backend module, API endpoint, and database schema."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {DEVELOPMENT_APPROACH.map((item, idx) => {
            const Icon = APPROACH_ICONS[item.iconName];
            return (
              <Reveal key={item.id} delay={idx * 0.06} className="flex">
                <div className="group flex w-full flex-col rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent-secondary/50 hover:shadow-lg">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-primary/30 bg-accent-primary/15 text-accent-secondary transition-colors group-hover:bg-accent-primary group-hover:text-white">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-5 text-lg font-bold text-text-main">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                    {item.description}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
