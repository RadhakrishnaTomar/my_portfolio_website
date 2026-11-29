"use client";

import React from "react";
import { Award, GraduationCap } from "lucide-react";
import { EDUCATION } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";

export function EducationSection() {
  return (
    <section id="education" className="py-18 sm:py-22">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Academic Background"
          heading="Education"
          subheading="Formal computer science and applications foundation."
        />

        <div className="grid gap-6 md:grid-cols-2">
          {EDUCATION.map((edu, idx) => (
            <Reveal key={edu.id} delay={idx * 0.08} className="flex">
              <article className="relative flex w-full flex-col justify-between overflow-hidden rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-7 transition-all duration-200 hover:-translate-y-1 hover:border-accent-secondary/50 hover:shadow-lg">
                <div
                  aria-hidden="true"
                  className="absolute inset-x-0 top-0 h-0.5 bg-gradient-to-r from-accent-primary/60 via-accent-secondary/60 to-transparent"
                />
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-accent-primary/30 bg-accent-primary/15 text-accent-secondary">
                      <GraduationCap className="h-5 w-5" />
                    </div>
                    <span className="rounded-full border border-border-subtle bg-bg-secondary px-3 py-1 text-xs font-semibold text-accent-secondary">
                      Completed {edu.completionYear}
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-text-main sm:text-xl">
                    {edu.degree}
                  </h3>
                  <p className="mt-1.5 text-sm font-semibold text-accent-secondary">
                    {edu.institution}
                  </p>

                  {edu.highlights && (
                    <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                      {edu.highlights}
                    </p>
                  )}
                </div>

                {edu.grade && (
                  <div className="mt-5 flex items-center gap-2 border-t border-border-subtle/80 pt-4 text-sm font-semibold text-text-main">
                    <Award className="h-4 w-4 text-accent-secondary" />
                    <span>{edu.grade}</span>
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
