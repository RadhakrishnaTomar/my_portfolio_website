"use client";

import React, { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, Layers, X } from "lucide-react";
import { PROJECTS } from "@/data/portfolio";
import { ProjectItem } from "@/types/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { ProjectVisual } from "@/components/ProjectVisual";

export function ProjectsSection() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedProject(null);
      }
    };
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedProject]);

  return (
    <section id="projects" className="py-18 sm:py-22">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Portfolio"
          heading="Featured Projects"
          subheading="Some Real-World Applications I've Worked On."
        />

        <div className="grid gap-7 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, idx) => (
            <Reveal key={project.id} delay={idx * 0.08} className="flex">
              <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-border-subtle bg-bg-card transition-all duration-300 hover:-translate-y-1.5 hover:border-accent-secondary/50 hover:shadow-xl">
                {/* Thumbnail */}
                <div className="overflow-hidden border-b border-border-subtle">
                  <div className="transition-transform duration-300 group-hover:scale-[1.03]">
                    <ProjectVisual
                      theme={project.visualTheme}
                      label={project.screenshotPlaceholderLabel}
                    />
                  </div>
                </div>

                {/* Body */}
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-md border border-accent-primary/25 bg-accent-primary/10 px-2.5 py-0.5 text-[11px] font-semibold tracking-wide text-accent-secondary uppercase">
                      {project.role}
                    </span>
                  </div>

                  <h3 className="mt-3 text-xl font-bold leading-snug text-text-main">
                    {project.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-text-secondary">
                    {project.shortDescription}
                  </p>

                  {/* Key Contributions Preview */}
                  <div className="mt-4 flex-1 rounded-xl border border-border-subtle/80 bg-bg-secondary/50 p-3.5">
                    <p className="text-[11px] font-bold tracking-wider text-text-secondary uppercase">
                      Key Contributions
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {project.contributions.slice(0, 2).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs leading-relaxed text-text-secondary"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-accent-secondary" />
                          <span className="line-clamp-2">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Tech Tags */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border-subtle bg-bg-secondary/80 px-2.5 py-1 text-xs font-medium text-text-main"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="rounded-md border border-border-subtle bg-bg-secondary/80 px-2.5 py-1 text-xs font-medium text-text-secondary">
                        +{project.technologies.length - 4} more
                      </span>
                    )}
                  </div>

                  <div className="mt-5 border-t border-border-subtle/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-accent-primary/40 bg-accent-primary/15 px-4 py-2.5 text-sm font-semibold text-text-main transition-all hover:bg-accent-primary hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
                    >
                      View Project Details
                      <ArrowUpRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      {/* Accessible Project Details Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-border-subtle bg-bg-card shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header Visual */}
            <div className="relative border-b border-border-subtle">
              <ProjectVisual
                theme={selectedProject.visualTheme}
                label={selectedProject.screenshotPlaceholderLabel}
              />
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project details"
                className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-slate-900/85 text-white transition-colors hover:bg-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="rounded-full border border-accent-primary/30 bg-accent-primary/10 px-3 py-1 text-xs font-semibold text-accent-secondary">
                  {selectedProject.role}
                </span>
                <span className="text-xs text-text-secondary">
                  {selectedProject.subtitle}
                </span>
              </div>

              <h3
                id="project-modal-title"
                className="mt-3 text-2xl font-bold text-text-main sm:text-3xl"
              >
                {selectedProject.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-text-secondary sm:text-base">
                {selectedProject.fullDescription}
              </p>

              {/* Key Features */}
              <div className="mt-6">
                <h4 className="text-xs font-bold tracking-wider text-text-main uppercase">
                  Key Features
                </h4>
                <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                  {selectedProject.keyFeatures.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2 text-sm text-text-secondary"
                    >
                      <Layers className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* My Contributions */}
              <div className="mt-6">
                <h4 className="text-xs font-bold tracking-wider text-text-main uppercase">
                  My Contributions
                </h4>
                <ul className="mt-3 space-y-2">
                  {selectedProject.contributions.map((contribution) => (
                    <li
                      key={contribution}
                      className="flex items-start gap-2.5 text-sm text-text-secondary"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                      <span>{contribution}</span>
                    </li>
                  ))}
                </ul>
                {selectedProject.contributionsEditableNote && (
                  <p className="mt-3 rounded-lg border border-border-subtle bg-bg-secondary/70 px-3 py-2 text-xs text-text-secondary">
                    {selectedProject.contributionsEditableNote}
                  </p>
                )}
              </div>

              {/* Technologies */}
              <div className="mt-6 border-t border-border-subtle pt-5">
                <h4 className="text-xs font-bold tracking-wider text-text-secondary uppercase">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-lg border border-border-subtle bg-bg-secondary px-3 py-1.5 text-xs font-medium text-text-main"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
