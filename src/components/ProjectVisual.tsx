import React from "react";
import { Calendar, MessageSquareCode, Utensils } from "lucide-react";

interface ProjectVisualProps {
  theme: "chatwoot" | "petzai" | "famealie";
  label: string;
}

export function ProjectVisual({ theme, label }: ProjectVisualProps) {
  if (theme === "chatwoot") {
    return (
      <div
        role="img"
        aria-label={label}
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0f172a] via-[#131f38] to-[#0a101f] p-5 text-slate-200"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 text-[11px] font-semibold text-indigo-300">
            <MessageSquareCode className="h-3.5 w-3.5" />
            Rails Platform
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            chatwoot_custom.rb
          </span>
        </div>

        <div className="my-auto grid grid-cols-3 gap-2.5 pt-2">
          <div className="col-span-1 space-y-1.5 rounded-lg border border-slate-700/70 bg-slate-900/80 p-2.5">
            <div className="h-2 w-12 rounded bg-indigo-400/60" />
            <div className="h-1.5 w-full rounded bg-slate-700" />
            <div className="h-1.5 w-4/5 rounded bg-slate-700" />
            <div className="h-1.5 w-3/5 rounded bg-sky-400/50" />
          </div>
          <div className="col-span-2 space-y-2 rounded-lg border border-slate-700/70 bg-slate-900/80 p-2.5">
            <div className="flex items-center justify-between">
              <div className="h-2 w-20 rounded bg-sky-400/60" />
              <div className="h-2 w-8 rounded bg-emerald-400/60" />
            </div>
            <div className="h-2 w-full rounded bg-slate-800" />
            <div className="h-2 w-5/6 rounded bg-slate-800" />
            <div className="flex gap-1.5 pt-1">
              <span className="h-2.5 w-12 rounded bg-indigo-500/40" />
              <span className="h-2.5 w-12 rounded bg-sky-500/40" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between text-[10px] font-medium text-slate-400">
          <span>Customer Communication</span>
          <span>PostgreSQL • Redis</span>
        </div>
      </div>
    );
  }

  if (theme === "petzai") {
    return (
      <div
        role="img"
        aria-label={label}
        className="relative flex h-44 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#0c1a30] via-[#10233d] to-[#081221] p-5 text-slate-200"
      >
        <div className="flex items-center justify-between">
          <span className="inline-flex items-center gap-1.5 rounded-lg border border-sky-400/30 bg-sky-500/15 px-2.5 py-1 text-[11px] font-semibold text-sky-300">
            <Calendar className="h-3.5 w-3.5" />
            Booking &amp; Scheduling
          </span>
          <span className="font-mono text-[10px] text-slate-400">
            POST /api/v1/bookings
          </span>
        </div>

        <div className="my-auto grid grid-cols-4 gap-2 pt-2">
          {["Mon", "Tue", "Wed", "Thu"].map((day, i) => (
            <div
              key={day}
              className="rounded-lg border border-slate-700/70 bg-slate-900/80 p-2 text-center"
            >
              <div className="text-[10px] font-semibold text-slate-400">
                {day}
              </div>
              <div
                className={`mt-1.5 h-3.5 rounded ${
                  i % 2 === 0 ? "bg-sky-500/45" : "bg-indigo-500/45"
                }`}
              />
              <div className="mt-1 h-1.5 w-full rounded bg-slate-800" />
            </div>
          ))}
        </div>

        <div className="flex items-center justify-between text-[10px] font-medium text-slate-400">
          <span>Multi-Provider Marketplace</span>
          <span>S3 / MinIO • Plivo • SNS</span>
        </div>
      </div>
    );
  }

  return (
    <div
      role="img"
      aria-label={label}
      className="relative flex h-44 w-full flex-col justify-between overflow-hidden bg-gradient-to-br from-[#141736] via-[#181d42] to-[#0b1024] p-5 text-slate-200"
    >
      <div className="flex items-center justify-between">
        <span className="inline-flex items-center gap-1.5 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-2.5 py-1 text-[11px] font-semibold text-indigo-300">
          <Utensils className="h-3.5 w-3.5" />
          Meal &amp; Job Engine
        </span>
        <span className="font-mono text-[10px] text-slate-400">
          Sidekiq::Worker
        </span>
      </div>

      <div className="my-auto space-y-2 pt-2">
        <div className="flex items-center justify-between rounded-lg border border-slate-700/70 bg-slate-900/80 px-3 py-2">
          <span className="text-[11px] font-medium text-slate-300">
            Weekly Meal Schedule
          </span>
          <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-emerald-300">
            Synced
          </span>
        </div>
        <div className="flex items-center justify-between rounded-lg border border-slate-700/70 bg-slate-900/80 px-3 py-2">
          <span className="text-[11px] font-medium text-slate-300">
            Shopping &amp; Renewal Reminders
          </span>
          <span className="rounded bg-sky-500/20 px-1.5 py-0.5 text-[10px] font-semibold text-sky-300">
            Queued
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between text-[10px] font-medium text-slate-400">
        <span>Family &amp; Vendor Coordination</span>
        <span>Sidekiq • Redis • RSpec</span>
      </div>
    </div>
  );
}
