"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  Database,
  Download,
  Gem,
  Mail,
  MapPin,
  Server,
  Terminal,
} from "lucide-react";
import { CONTACT_LINKS, PERSONAL_INFO } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

export function HeroSection() {
  const shouldReduceMotion = useReducedMotion();

  const fadeProps = shouldReduceMotion
    ? {}
    : {
        initial: { opacity: 0, y: 16 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.48, ease: [0.22, 1, 0.36, 1] as const },
      };

  const linkedin = CONTACT_LINKS.find((c) => c.id === "linkedin");
  const github = CONTACT_LINKS.find((c) => c.id === "github");

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-28"
    >
      {/* Subtle Architectural Grid & Soft Ambient Glow */}
      <div
        aria-hidden="true"
        className="bg-grid-pattern pointer-events-none absolute inset-0 -z-20 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-40 left-1/2 h-[420px] w-[760px] -translate-x-1/2 rounded-full bg-accent-primary/12 blur-[130px]" />
        <div className="absolute top-36 right-0 h-[320px] w-[420px] rounded-full bg-accent-secondary/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column */}
          <motion.div {...fadeProps} className="lg:col-span-7">
            {/* Availability & Experience Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-medium text-emerald-400">
                <span className="relative flex h-2 w-2">
                  {!shouldReduceMotion && (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  )}
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                </span>
                {PERSONAL_INFO.availabilityStatus}
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-accent-primary/35 bg-accent-primary/10 px-3.5 py-1.5 text-xs font-semibold text-accent-secondary">
                <Gem className="h-3.5 w-3.5 text-accent-primary" />
                {PERSONAL_INFO.experienceBadge}
              </span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-text-main sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              {PERSONAL_INFO.heroHeading}
            </h1>

            <p className="mt-4 bg-gradient-to-r from-accent-secondary via-text-main to-accent-primary bg-clip-text text-xl font-bold text-transparent sm:text-2xl">
              {PERSONAL_INFO.heroHeadline}
            </p>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {PERSONAL_INFO.heroDescription}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-accent-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-accent-primary/20 transition-all hover:-translate-y-0.5 hover:bg-accent-primary/90 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              >
                Explore My Work
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-card px-5 py-3 text-sm font-semibold text-text-main shadow-xs transition-all hover:-translate-y-0.5 hover:border-accent-secondary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              >
                <Download className="h-4 w-4 text-accent-secondary" />
                Download Resume
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-text-secondary transition-colors hover:border-border-subtle hover:bg-bg-card/60 hover:text-text-main focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
              >
                <Mail className="h-4 w-4 text-accent-secondary" />
                Contact Me
              </a>
            </div>

            {/* Quick Recruiter Social Strip */}
            <div className="mt-7 flex flex-wrap items-center gap-4 border-t border-border-subtle/70 pt-6 text-xs text-text-secondary">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-accent-secondary" />
                {PERSONAL_INFO.location}
              </span>
              <span className="h-3 w-px bg-border-subtle" aria-hidden="true" />
              {linkedin && !linkedin.isPlaceholder && linkedin.href ? (
                <a
                  href={linkedin.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-text-secondary transition-colors hover:text-accent-secondary"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-medium text-text-secondary transition-colors hover:text-accent-secondary"
                >
                  <LinkedinIcon className="h-3.5 w-3.5" />
                  LinkedIn
                </a>
              )}
              {github && !github.isPlaceholder && github.href ? (
                <a
                  href={github.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 font-medium text-text-secondary transition-colors hover:text-accent-secondary"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
              ) : (
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 font-medium text-text-secondary transition-colors hover:text-accent-secondary"
                >
                  <GithubIcon className="h-3.5 w-3.5" />
                  GitHub
                </a>
              )}
            </div>
          </motion.div>

          {/* Right Column: Engineer Profile & Backend Architecture Card */}
          <motion.div
            {...(shouldReduceMotion
              ? {}
              : {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.55, delay: 0.08 },
                })}
            className="relative lg:col-span-5"
          >
            <div className="relative overflow-hidden rounded-2xl border border-border-subtle bg-bg-card/95 p-6 shadow-2xl backdrop-blur-md">
              {/* Top Hairline Accent */}
              <div
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-accent-secondary/60 to-transparent"
              />

              {/* Profile Header */}
              <div className="flex items-center gap-4 border-b border-border-subtle pb-5">
                <div className="relative flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-accent-secondary/30 bg-gradient-to-br from-accent-primary/25 via-bg-secondary to-accent-secondary/20 text-text-main shadow-inner">
                  {PERSONAL_INFO.profileImageUrl ? (
                    <Image
                      src={PERSONAL_INFO.profileImageUrl}
                      alt={`${PERSONAL_INFO.fullName} profile`}
                      width={64}
                      height={64}
                      className="h-full w-full rounded-2xl object-cover"
                    />
                  ) : (
                    <span className="text-xl font-extrabold tracking-tight text-text-main">
                      {PERSONAL_INFO.initials}
                      <span className="text-accent-secondary">.</span>
                    </span>
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-base font-bold text-text-main">
                    {PERSONAL_INFO.fullName}
                  </p>
                  <p className="truncate text-xs font-semibold text-accent-secondary">
                    {PERSONAL_INFO.professionalTitle}
                  </p>
                  <p className="mt-1 text-xs text-text-secondary">
                    Backend Architecture • APIs • Cloud Integrations
                  </p>
                </div>
              </div>

              {/* Ruby on Rails Code Preview */}
              <div className="mt-5 rounded-xl border border-border-subtle bg-bg-main/90 p-4 font-mono text-xs leading-relaxed">
                <div className="mb-3 flex items-center justify-between border-b border-border-subtle/80 pb-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
                    <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
                  </div>
                  <span className="text-[11px] text-text-secondary">
                    app/services/backend_engineer.rb
                  </span>
                </div>
                <pre className="overflow-x-auto text-text-secondary">
                  <code>
                    <span className="text-accent-primary">class</span>{" "}
                    <span className="text-accent-secondary">
                      BackendEngineer
                    </span>
                    {"\n  "}
                    <span className="text-accent-primary">STACK</span> = %w[
                    <span className="text-emerald-400">Rails</span>{" "}
                    <span className="text-emerald-400">PostgreSQL</span>{" "}
                    <span className="text-emerald-400">Sidekiq</span>{" "}
                    <span className="text-emerald-400">Redis</span>]
                    {"\n  "}
                    <span className="text-accent-primary">FOCUS</span> ={" "}
                    <span className="text-amber-400">
                      &quot;Scalable REST APIs &amp; Clean Code&quot;
                    </span>
                    {"\n"}
                    <span className="text-accent-primary">end</span>
                  </code>
                </pre>
              </div>

              {/* Core Stack Pills */}
              <div className="mt-5 grid grid-cols-3 gap-2.5">
                <div className="flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-secondary/80 px-3 py-2.5">
                  <Server className="h-4 w-4 shrink-0 text-accent-secondary" />
                  <span className="truncate text-xs font-semibold text-text-main">
                    REST APIs
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-secondary/80 px-3 py-2.5">
                  <Database className="h-4 w-4 shrink-0 text-accent-primary" />
                  <span className="truncate text-xs font-semibold text-text-main">
                    PostgreSQL
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-xl border border-border-subtle bg-bg-secondary/80 px-3 py-2.5">
                  <Terminal className="h-4 w-4 shrink-0 text-emerald-400" />
                  <span className="truncate text-xs font-semibold text-text-main">
                    Sidekiq
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
