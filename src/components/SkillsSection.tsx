"use client";

import React from "react";
import {
  CloudCog,
  Code2,
  Database,
  Layers,
  Layout,
  Server,
  Wrench,
} from "lucide-react";
import { SKILL_CATEGORIES } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

const CATEGORY_ICONS = {
  Code2,
  Server,
  Layout,
  Database,
  Layers,
  CloudCog,
  Wrench,
};

export function SkillsSection() {
  return (
    <section id="skills" className="py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          heading="Technical Skills"
          subheading="Technologies and Tools I Work With."
        />

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            return (
              <Reveal key={category.id} delay={idx * 0.05}>
                <div className="group flex h-full flex-col rounded-2xl border border-border-subtle bg-bg-card p-6 transition-all duration-200 hover:-translate-y-1 hover:border-accent-primary/50 hover:shadow-lg">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-primary/30 bg-accent-primary/10 text-accent-secondary transition-colors group-hover:bg-accent-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-bold text-text-main">
                      {category.title}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => (
                      <span
                        key={skill}
                        className="rounded-lg border border-border-subtle bg-bg-secondary/80 px-3 py-1.5 text-xs font-medium text-text-main transition-colors hover:border-accent-secondary/50 hover:text-accent-secondary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
