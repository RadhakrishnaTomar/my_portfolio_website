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
      className="border-t border-border-subtle/70 bg-bg-secondary/45 py-18 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="About"
          heading={ABOUT_DATA.heading}
          subheading={ABOUT_DATA.subheading}
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Narrative */}
          <Reveal className="flex lg:col-span-7">
            <div className="flex flex-col justify-between rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-8 shadow-sm">
              <div className="space-y-4 text-base leading-relaxed text-text-secondary">
                {ABOUT_DATA.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>

              <div className="mt-6 rounded-xl border border-accent-secondary/25 bg-gradient-to-r from-accent-primary/10 to-accent-secondary/5 p-4.5">
                <p className="text-xs font-bold tracking-wider text-accent-secondary uppercase">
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
                <Reveal key={item.label} delay={idx * 0.06} className="flex">
                  <div className="group relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-bg-card p-5 transition-all duration-200 hover:-translate-y-1 hover:border-accent-secondary/50 hover:shadow-lg">
                    <div>
                      <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-primary/30 bg-accent-primary/15 text-accent-secondary transition-colors group-hover:bg-accent-primary group-hover:text-white">
                        <Icon className="h-5 w-5" />
                      </div>
                      <p className="mt-4 text-2xl font-extrabold tracking-tight text-text-main">
                        {item.value}
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-accent-secondary">
                        {item.label}
                      </p>
                    </div>
                    <p className="mt-2.5 text-xs leading-relaxed text-text-secondary">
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
