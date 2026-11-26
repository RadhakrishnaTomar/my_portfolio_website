"use client";

import React, { useEffect, useState } from "react";
import { Download, Menu, Moon, Sun, X } from "lucide-react";
import { NAV_ITEMS, PERSONAL_INFO } from "@/data/portfolio";
import { useTheme } from "@/components/ThemeProvider";

export function Navbar() {
  const { theme, toggleTheme, mounted } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sectionIds = NAV_ITEMS.map((item) => item.id);
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0 && visible[0].target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    setActiveId(id);
  };

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-border-subtle/80 bg-[var(--nav-glass)] shadow-sm backdrop-blur-md"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8"
      >
        {/* Left Logo */}
        <a
          href="#home"
          onClick={() => handleNavClick("home")}
          className="group flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary rounded-lg"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-accent-primary/40 bg-gradient-to-br from-accent-primary/20 to-accent-secondary/20 text-base font-extrabold tracking-tight text-text-main shadow-sm transition-transform duration-200 group-hover:scale-105">
            {PERSONAL_INFO.initials}
            <span className="text-accent-secondary">.</span>
          </span>
          <span className="flex flex-col leading-tight">
            <span className="text-sm font-bold text-text-main">
              {PERSONAL_INFO.fullName}
            </span>
            <span className="text-xs text-text-secondary">
              {PERSONAL_INFO.shortSubtitle}
            </span>
          </span>
        </a>

        {/* Desktop Nav Links */}
        <div className="hidden items-center gap-1 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => handleNavClick(item.id)}
                className={`relative rounded-lg px-3 py-2 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary ${
                  isActive
                    ? "text-text-main"
                    : "text-text-secondary hover:text-text-main"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-3 bottom-1 left-3 h-0.5 rounded-full bg-gradient-to-r from-accent-primary to-accent-secondary" />
                )}
              </a>
            );
          })}
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              mounted && theme === "dark"
                ? "Switch to light mode"
                : "Switch to dark mode"
            }
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-secondary transition-colors hover:border-accent-primary/50 hover:text-text-main focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary"
          >
            {mounted ? (
              theme === "dark" ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </button>

          <a
            href={PERSONAL_INFO.resumePath}
            download={PERSONAL_INFO.resumeFileName}
            className="hidden items-center gap-2 rounded-lg bg-accent-primary px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-accent-primary/90 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary sm:inline-flex"
          >
            <Download className="h-3.5 w-3.5" />
            Download Resume
          </a>

          {/* Mobile Hamburger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border-subtle bg-bg-card text-text-main transition-colors hover:border-accent-primary/50 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent-primary lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Menu */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-b border-border-subtle bg-bg-secondary/95 px-4 pt-2 pb-5 backdrop-blur-md lg:hidden"
        >
          <div className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                    isActive
                      ? "bg-accent-primary/15 text-accent-secondary"
                      : "text-text-secondary hover:bg-bg-card hover:text-text-main"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
            <a
              href={PERSONAL_INFO.resumePath}
              download={PERSONAL_INFO.resumeFileName}
              className="mt-3 inline-flex items-center justify-center gap-2 rounded-lg bg-accent-primary px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-accent-primary/90 sm:hidden"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
