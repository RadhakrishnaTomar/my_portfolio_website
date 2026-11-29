"use client";

import React from "react";
import { Building2, Calendar, CheckCircle2, FolderKanban } from "lucide-react";
import { EXPERIENCES } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="border-t border-border-subtle/70 bg-bg-secondary/45 py-18 sm:py-22"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Career"
          heading="Professional Experience"
          subheading="Real-world Ruby on Rails backend engineering and platform customization."
        />

        <div className="relative space-y-7 before:absolute before:top-3 before:bottom-3 before:left-5 before:w-0.5 before:bg-gradient-to-b before:from-accent-secondary before:via-accent-primary/60 before:to-border-subtle sm:before:left-7">
          {EXPERIENCES.map((exp, idx) => (
            <Reveal key={exp.id} delay={idx * 0.08}>
              <div className="relative pl-14 sm:pl-18">
                {/* Timeline Node */}
                <span
                  aria-hidden="true"
                  className={`absolute top-7 left-3 flex h-4 w-4 items-center justify-center rounded-full ring-4 ring-bg-main sm:left-5 ${
                    exp.isEditablePlaceholder
                      ? "bg-border-subtle"
                      : "bg-accent-secondary shadow-md shadow-accent-secondary/40"
                  }`}
                />

                <article
                  className={`rounded-2xl border p-6 sm:p-7 transition-all ${
                    exp.isEditablePlaceholder
                      ? "border-dashed border-border-subtle bg-bg-card/60"
                      : "border-border-subtle bg-bg-card shadow-sm hover:border-accent-secondary/45"
                  }`}
                >
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <h3 className="text-lg font-bold text-text-main sm:text-xl">
                          {exp.designation}
                        </h3>
                        {!exp.isEditablePlaceholder ? (
                          <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-400">
                            Most Recent
                          </span>
                        ) : (
                          <span className="rounded-full border border-amber-500/30 bg-amber-500/10 px-2.5 py-0.5 text-[11px] font-medium text-amber-400">
                            Editable Placeholder
                          </span>
                        )}
                      </div>

                      <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-text-secondary">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-accent-secondary">
                          <Building2 className="h-4 w-4" />
                          {exp.company}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Calendar className="h-4 w-4 text-text-secondary" />
                          {exp.duration}
                        </span>
                      </div>
                    </div>

                    {exp.project && (
                      <span className="inline-flex items-center gap-1.5 rounded-xl border border-accent-primary/30 bg-accent-primary/10 px-3 py-1.5 text-xs font-semibold text-accent-secondary">
                        <FolderKanban className="h-3.5 w-3.5 text-accent-primary" />
                        Project: {exp.project}
                      </span>
                    )}
                  </div>

                  <ul className="mt-5 space-y-2.5">
                    {exp.responsibilities.map((item, rIdx) => (
                      <li
                        key={rIdx}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-text-secondary"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  {exp.technologies && exp.technologies.length > 0 && (
                    <div className="mt-5 flex flex-wrap gap-2 border-t border-border-subtle/70 pt-4">
                      {exp.technologies.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-lg border border-border-subtle bg-bg-secondary/80 px-2.5 py-1 text-xs font-medium text-text-main"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  )}
                </article>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
