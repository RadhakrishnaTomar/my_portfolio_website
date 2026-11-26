"use client";

import React from "react";
import { Briefcase, FolderGit2, ServerCog, Webhook } from "lucide-react";
import { ABOUT_DATA, PERSONAL_INFO } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

const ICON_MAP = {
  Briefcase,
  FolderGit2,
  Webhook,
  ServerCog,
};

export function AboutSection() {
  return (
    <section
      id="about"
      className="border-t border-border-subtle/60 bg-bg-secondary/40 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About"
          heading={ABOUT_DATA.heading}
          subheading={ABOUT_DATA.subheading}
        />

        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Narrative */}
          <Reveal className="space-y-4 lg:col-span-7">
            <div className="rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-8 shadow-sm">
              <div className="space-y-4 text-base leading-relaxed text-text-secondary">
                {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-accent-primary/25 bg-accent-primary/5 p-4">
                <p className="text-xs font-semibold tracking-wider text-accent-secondary uppercase">
                  Career Objective
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-text-main">
                  {PERSONAL_INFO.careerObjective}
                </p>
              </div>
            </div>
          </Reveal>

          {/* 4 Achievement Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-5">
            {ABOUT_DATA.achievements.map((item, idx) => {
              const Icon = ICON_MAP[item.iconName];
              return (
                <Reveal key={item.label} delay={idx * 0.07}>
                  <div className="group h-full rounded-2xl border border-border-subtle bg-bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-accent-primary/50 hover:shadow-lg">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-primary/15 text-accent-primary transition-colors group-hover:bg-accent-primary group-hover:text-white">
                      <Icon className="h-5 w-5" />
                    </div>
                    <p className="mt-4 text-2xl font-extrabold tracking-tight text-text-main">
                      {item.value}
                    </p>
                    <p className="mt-1 text-sm font-semibold text-accent-secondary">
                      {item.label}
                    </p>
                    <p className="mt-2 text-xs leading-relaxed text-text-secondary">
                      {item.description}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
