"use client";

import React from "react";
import {
  CloudCog,
  Code2,
  Database,
  Layers,
  Layout,
  Server,
  Star,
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

const CORE_HIGHLIGHT_SKILLS = new Set([
  "Ruby",
  "Ruby on Rails",
  "RESTful APIs",
  "PostgreSQL",
  "Redis",
  "Sidekiq",
  "Background Jobs",
]);

const BENTO_ORDER_AND_SPAN: Record<string, { order: number; span: string; featured?: boolean }> = {
  backend: { order: 1, span: "lg:col-span-6", featured: true },
  libraries: { order: 2, span: "lg:col-span-6", featured: true },
  languages: { order: 3, span: "lg:col-span-4" },
  databases: { order: 4, span: "lg:col-span-4" },
  integrations: { order: 5, span: "lg:col-span-4" },
  frontend: { order: 6, span: "lg:col-span-6" },
  tools: { order: 7, span: "lg:col-span-6" },
};

export function SkillsSection() {
  const orderedCategories = [...SKILL_CATEGORIES].sort(
    (a, b) =>
      (BENTO_ORDER_AND_SPAN[a.id]?.order ?? 99) -
      (BENTO_ORDER_AND_SPAN[b.id]?.order ?? 99)
  );

  return (
    <section id="skills" className="py-18 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Capabilities"
          heading="Technical Skills"
          subheading="Technologies and tools I use to architect reliable Ruby on Rails applications."
        />

        {/* Core Specialization Strip */}
        <Reveal className="mb-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-2xl border border-accent-primary/25 bg-gradient-to-r from-accent-primary/10 via-bg-card to-accent-secondary/10 px-5 py-3.5 text-xs">
            <span className="inline-flex items-center gap-1.5 font-bold tracking-wider text-accent-secondary uppercase">
              <Star className="h-3.5 w-3.5 text-accent-secondary" />
              Core Stack:
            </span>
            {[
              "Ruby",
              "Ruby on Rails",
              "RESTful APIs",
              "PostgreSQL",
              "Redis",
              "Sidekiq",
            ].map((core) => (
              <span
                key={core}
                className="rounded-lg border border-accent-secondary/30 bg-bg-main/80 px-2.5 py-1 font-semibold text-text-main"
              >
                {core}
              </span>
            ))}
          </div>
        </Reveal>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {orderedCategories.map((category, idx) => {
            const Icon = CATEGORY_ICONS[category.iconName];
            const layout = BENTO_ORDER_AND_SPAN[category.id] ?? {
              span: "lg:col-span-4",
            };

            return (
              <Reveal
                key={category.id}
                delay={idx * 0.04}
                className={`flex ${layout.span}`}
              >
                <div
                  className={`group flex w-full flex-col rounded-2xl border p-6 transition-all duration-200 hover:-translate-y-1 hover:shadow-lg ${
                    layout.featured
                      ? "border-accent-primary/30 bg-gradient-to-br from-bg-card via-bg-card to-accent-primary/[0.06] hover:border-accent-secondary/50"
                      : "border-border-subtle bg-bg-card hover:border-accent-primary/45"
                  }`}
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-primary/30 bg-accent-primary/15 text-accent-secondary transition-colors group-hover:bg-accent-primary group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <h3 className="text-base font-bold text-text-main">
                        {category.title}
                      </h3>
                    </div>
                    {layout.featured && (
                      <span className="rounded-full border border-accent-secondary/30 bg-accent-secondary/10 px-2.5 py-0.5 text-[11px] font-semibold text-accent-secondary">
                        Primary Focus
                      </span>
                    )}
                  </div>

                  <div className="mt-5 flex flex-wrap gap-2">
                    {category.skills.map((skill) => {
                      const isCore = CORE_HIGHLIGHT_SKILLS.has(skill);
                      return (
                        <span
                          key={skill}
                          className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                            isCore
                              ? "border-accent-secondary/35 bg-accent-secondary/10 font-semibold text-text-main hover:border-accent-secondary"
                              : "border-border-subtle bg-bg-secondary/80 text-text-secondary hover:border-accent-primary/40 hover:text-text-main"
                          }`}
                        >
                          {skill}
                        </span>
                      );
                    })}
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
