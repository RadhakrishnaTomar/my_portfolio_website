"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { CONTACT_LINKS, NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const socialItems = CONTACT_LINKS.filter(
    (c) => c.id === "linkedin" || c.id === "github" || c.id === "email"
  );

  const iconMap = {
    linkedin: LinkedinIcon,
    github: GithubIcon,
    email: Mail,
  };

  return (
    <footer className="border-t border-border-subtle bg-bg-main py-10">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          {/* Brand */}
          <div className="flex items-center gap-3.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-primary/35 bg-gradient-to-br from-accent-primary/20 to-accent-secondary/15 text-sm font-extrabold text-text-main">
              {PERSONAL_INFO.initials}
              <span className="text-accent-secondary">.</span>
            </span>
            <div>
              <p className="text-sm font-bold text-text-main">
                {PERSONAL_INFO.fullName}
              </p>
              <p className="text-xs text-text-secondary">
                {PERSONAL_INFO.professionalTitle}
              </p>
            </div>
          </div>

          {/* Quick Navigation */}
          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap gap-x-5 gap-y-2"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="text-xs font-medium text-text-secondary transition-colors hover:text-accent-secondary sm:text-sm"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Socials & Back to Top */}
          <div className="flex items-center gap-2.5">
            {socialItems.map((item) => {
              const Icon = iconMap[item.id as "linkedin" | "github" | "email"];
              const isConfigured = !item.isPlaceholder && Boolean(item.href);

              if (isConfigured) {
                return (
                  <a
                    key={item.id}
                    href={item.href}
                    target={item.id === "email" ? undefined : "_blank"}
                    rel={item.id === "email" ? undefined : "noopener noreferrer"}
                    aria-label={item.label}
                    className="flex h-9 w-9 items-center justify-center rounded-xl border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-accent-secondary/50 hover:text-accent-secondary"
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              }

              return (
                <span
                  key={item.id}
                  title={`${item.label}: ${item.value}`}
                  aria-label={`${item.label} (not configured yet)`}
                  className="flex h-9 w-9 cursor-not-allowed items-center justify-center rounded-xl border border-dashed border-border-subtle bg-bg-card/50 text-text-secondary/50"
                >
                  <Icon className="h-4 w-4" />
                </span>
              );
            })}

            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Back to top"
              className="ml-2 inline-flex items-center gap-1.5 rounded-xl border border-border-subtle bg-bg-card px-3 py-2 text-xs font-semibold text-text-main transition-colors hover:border-accent-secondary/50 hover:text-accent-secondary"
            >
              <ArrowUp className="h-3.5 w-3.5" />
              Back to Top
            </button>
          </div>
        </div>

        <div className="mt-8 border-t border-border-subtle/70 pt-6 text-center text-xs text-text-secondary">
          © 2026 {PERSONAL_INFO.fullName}. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
