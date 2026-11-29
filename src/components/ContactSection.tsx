"use client";

import React, { useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Loader2,
  Mail,
  MapPin,
  Send,
} from "lucide-react";
import { CONTACT_LINKS } from "@/data/portfolio";
import { Reveal, SectionHeader } from "@/components/MotionPrimitives";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";

interface FormState {
  fullName: string;
  email: string;
  subject: string;
  message: string;
  website: string; // Honeypot
}

const INITIAL_FORM: FormState = {
  fullName: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const CONTACT_ICONS = {
  email: Mail,
  linkedin: LinkedinIcon,
  github: GithubIcon,
  location: MapPin,
};

export function ContactSection() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [fieldErrors, setFieldErrors] = useState<
    Partial<Record<keyof FormState, string>>
  >({});
  const [status, setStatus] = useState<
    "idle" | "loading" | "success" | "error"
  >("idle");
  const [feedback, setFeedback] = useState("");

  const validate = (): boolean => {
    const errors: Partial<Record<keyof FormState, string>> = {};
    if (form.fullName.trim().length < 2) {
      errors.fullName = "Full name is required (min 2 characters).";
    }
    if (!EMAIL_REGEX.test(form.email.trim())) {
      errors.email = "Please enter a valid email address.";
    }
    if (form.subject.trim().length < 3) {
      errors.subject = "Subject is required (min 3 characters).";
    }
    if (form.message.trim().length < 10) {
      errors.message = "Message must be at least 10 characters.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback("");
    if (!validate()) {
      setStatus("error");
      setFeedback("Please fix the highlighted fields before submitting.");
      return;
    }

    setStatus("loading");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = (await res.json()) as {
        ok?: boolean;
        message?: string;
        error?: string;
      };

      if (!res.ok || !data.ok) {
        setStatus("error");
        setFeedback(
          data.error ?? "Unable to send your message right now. Please try again."
        );
        return;
      }

      setStatus("success");
      setFeedback(data.message ?? "Your message has been sent successfully.");
      setForm(INITIAL_FORM);
      setFieldErrors({});
    } catch {
      setStatus("error");
      setFeedback("Network error occurred while sending your message.");
    }
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (fieldErrors[name as keyof FormState]) {
      setFieldErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  return (
    <section
      id="contact"
      className="border-t border-border-subtle/70 bg-bg-secondary/45 py-18 sm:py-22"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="Get In Touch"
          heading="Have an Opportunity or Project in Mind? Let's Connect."
          subheading="I'm open to Ruby on Rails backend roles, API architecture, and full-stack engineering opportunities."
        />

        <div className="grid gap-8 lg:grid-cols-12 lg:items-stretch">
          {/* Contact Information */}
          <Reveal className="flex lg:col-span-5">
            <div className="flex w-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-8 shadow-sm">
              <div>
                <h3 className="text-xl font-bold text-text-main">
                  Contact Information
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-text-secondary">
                  Recruiters, hiring managers, and engineering teams can reach
                  out directly via the form or connect through the channels
                  below.
                </p>

                <div className="mt-6 space-y-3.5">
                  {CONTACT_LINKS.map((item) => {
                    const Icon = CONTACT_ICONS[item.id];
                    const isLink = !item.isPlaceholder && Boolean(item.href);

                    return (
                      <div
                        key={item.id}
                        className="flex items-start gap-3.5 rounded-xl border border-border-subtle bg-bg-secondary/70 p-4 transition-colors hover:border-accent-primary/40"
                      >
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent-primary/25 bg-accent-primary/15 text-accent-secondary">
                          <Icon className="h-4 w-4" />
                        </div>
                        <div className="min-w-0 flex-1">
                          <p className="text-[11px] font-bold tracking-wider text-text-secondary uppercase">
                            {item.label}
                          </p>
                          {isLink ? (
                            <a
                              href={item.href}
                              target={
                                item.id === "email" ? undefined : "_blank"
                              }
                              rel={
                                item.id === "email"
                                  ? undefined
                                  : "noopener noreferrer"
                              }
                              className="mt-0.5 block truncate text-sm font-semibold text-text-main hover:text-accent-secondary"
                            >
                              {item.value}
                            </a>
                          ) : (
                            <p
                              className={`mt-0.5 truncate text-sm font-medium ${
                                item.isPlaceholder
                                  ? "text-amber-400/90"
                                  : "text-text-main"
                              }`}
                            >
                              {item.value}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <p className="mt-6 border-t border-border-subtle/70 pt-4 text-xs text-text-secondary">
                Configurable in{" "}
                <code className="font-mono text-text-main">
                  src/data/portfolio.ts
                </code>
                .
              </p>
            </div>
          </Reveal>

          {/* Contact Form */}
          <Reveal delay={0.08} className="flex lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="flex w-full flex-col justify-between rounded-2xl border border-border-subtle bg-bg-card p-6 sm:p-8 shadow-sm"
            >
              <div>
                {/* Honeypot Spam Field (hidden from real users) */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Website</label>
                  <input
                    id="website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={form.website}
                    onChange={handleChange}
                  />
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="fullName"
                      className="block text-sm font-semibold text-text-main"
                    >
                      Full Name <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      required
                      value={form.fullName}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="mt-2 w-full rounded-xl border border-border-subtle bg-bg-main/80 px-4 py-2.5 text-sm text-text-main placeholder:text-text-secondary/65 focus:border-accent-secondary focus:outline-none focus:ring-2 focus:ring-accent-secondary/20"
                    />
                    {fieldErrors.fullName && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {fieldErrors.fullName}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="block text-sm font-semibold text-text-main"
                    >
                      Email Address <span className="text-rose-400">*</span>
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@company.com"
                      className="mt-2 w-full rounded-xl border border-border-subtle bg-bg-main/80 px-4 py-2.5 text-sm text-text-main placeholder:text-text-secondary/65 focus:border-accent-secondary focus:outline-none focus:ring-2 focus:ring-accent-secondary/20"
                    />
                    {fieldErrors.email && (
                      <p className="mt-1.5 text-xs text-rose-400">
                        {fieldErrors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="subject"
                    className="block text-sm font-semibold text-text-main"
                  >
                    Subject <span className="text-rose-400">*</span>
                  </label>
                  <input
                    id="subject"
                    name="subject"
                    type="text"
                    required
                    value={form.subject}
                    onChange={handleChange}
                    placeholder="Ruby on Rails Role / Project Collaboration"
                    className="mt-2 w-full rounded-xl border border-border-subtle bg-bg-main/80 px-4 py-2.5 text-sm text-text-main placeholder:text-text-secondary/65 focus:border-accent-secondary focus:outline-none focus:ring-2 focus:ring-accent-secondary/20"
                  />
                  {fieldErrors.subject && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.subject}
                    </p>
                  )}
                </div>

                <div className="mt-5">
                  <label
                    htmlFor="message"
                    className="block text-sm font-semibold text-text-main"
                  >
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={5}
                    required
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Share details about the opportunity, team, or backend requirements..."
                    className="mt-2 w-full resize-y rounded-xl border border-border-subtle bg-bg-main/80 px-4 py-3 text-sm text-text-main placeholder:text-text-secondary/65 focus:border-accent-secondary focus:outline-none focus:ring-2 focus:ring-accent-secondary/20"
                  />
                  {fieldErrors.message && (
                    <p className="mt-1.5 text-xs text-rose-400">
                      {fieldErrors.message}
                    </p>
                  )}
                </div>

                {/* Status Banner */}
                {status === "success" && (
                  <div
                    role="status"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-3.5 text-sm text-emerald-400"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                )}

                {status === "error" && feedback && (
                  <div
                    role="alert"
                    className="mt-5 flex items-start gap-2.5 rounded-xl border border-rose-500/40 bg-rose-500/10 p-3.5 text-sm text-rose-400"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>{feedback}</span>
                  </div>
                )}
              </div>

              <div className="mt-6 flex items-center justify-end">
                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent-primary px-6 py-3 text-sm font-semibold text-white shadow-md shadow-accent-primary/20 transition-all hover:-translate-y-0.5 hover:bg-accent-primary/90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "loading" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      Sending...
                    </>
                  ) : (
                    <>
                      <Send className="h-4 w-4" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
