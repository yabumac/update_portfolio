"use client";

import Link from "next/link";
import type { Project } from "../data";

const textAccent = {
  amber: "text-amber",
  violet: "text-violet",
};

const barAccent = {
  amber: "bg-amber",
  violet: "bg-violet",
};

export default function ProjectCard({
  project,
  accent = "amber",
  alwaysShowPreview = false,
}: {
  project: Project;
  accent?: "amber" | "violet";
  alwaysShowPreview?: boolean;
}) {
  const isLive = project.liveStatus === "LIVE PRODUCTION";

  return (
    <article className="group relative flex h-[300px] flex-col justify-between overflow-hidden border border-line bg-surface transition-all duration-300 hover:border-amber/60">
      {/* HOVER / ALWAYS-ON SCREENSHOT STAGE */}
      <Link
        href={`/projects/${project.slug}`}
        aria-label={`Inspect ${project.name} details and README`}
        className="relative flex-1 overflow-hidden block"
      >
        {/* Full crisp screenshot: fades in on hover (or always subtle on /systems) */}
        <div
          className={`absolute inset-0 z-10 overflow-hidden transition-all duration-500 ease-out ${
            alwaysShowPreview
              ? "opacity-90 group-hover:opacity-100"
              : "opacity-0 group-hover:opacity-100"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={project.coverImage}
            alt={`${project.name} screenshot preview`}
            className="h-full w-full object-cover object-top scale-105 transition-transform duration-700 ease-out group-hover:scale-100"
          />
          {/* Subtle bottom fade into surface */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent"
          />
          {/* Top-right indicator inside hover screenshot */}
          <span className="absolute top-3 right-3 border border-line/80 bg-base/90 px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-text backdrop-blur">
            README &amp; Case Study →
          </span>
        </div>

        {/* RESTING TEXT CONTENT (smoothly hides when hover screenshot illuminates) */}
        <div
          className={`relative z-0 flex h-full flex-col justify-between p-5 transition-opacity duration-300 ${
            alwaysShowPreview ? "opacity-0" : "group-hover:opacity-0"
          }`}
        >
          <div>
            <div className="mb-3 flex items-center justify-between gap-3">
              <span className="font-mono text-[10px] uppercase tracking-widest text-muted">
                {project.shortTag || project.category}
              </span>
              {/* Sharp "|" indicator (zero circle dots) */}
              <span
                className={`h-3.5 w-[2px] shrink-0 transition-colors ${barAccent[accent]}`}
                aria-hidden="true"
              />
            </div>

            <h3 className="font-display text-lg font-semibold leading-snug text-text">
              {project.name}
            </h3>

            <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-muted">
              {project.what}
            </p>
          </div>

          <div className="pt-2 flex flex-wrap gap-1.5">
            {project.stack.slice(0, 4).map((tech) => (
              <span
                key={tech}
                className="border border-line/80 bg-base/50 px-2 py-0.5 font-mono text-[10px] text-muted"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </Link>

      {/* PERSISTENT BOTTOM ACTION BAR (always crisp & clickable) */}
      <div className="relative z-20 flex items-center justify-between gap-2 border-t border-line bg-surface/95 px-5 py-3 backdrop-blur">
        <Link
          href={`/projects/${project.slug}`}
          className="min-w-0 flex-1 truncate font-display text-sm font-semibold text-text hover:text-amber transition-colors"
        >
          {alwaysShowPreview || isLive ? project.name : project.outcome}
        </Link>

        <div className="flex shrink-0 items-center gap-2">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 border border-amber/60 bg-amber/15 px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-amber transition-colors hover:bg-amber hover:text-base"
            >
              <span className="h-2.5 w-[2px] bg-current" aria-hidden="true" />
              <span>Live ↗</span>
            </a>
          ) : (
            <span
              className={`font-mono text-[10px] uppercase tracking-wider ${textAccent[accent]}`}
            >
              {project.outcome}
            </span>
          )}

          <Link
            href={`/projects/${project.slug}`}
            className="border border-line bg-base/60 px-2 py-1 font-mono text-[10px] text-muted transition-colors hover:border-amber hover:text-text"
            aria-label={`Open ${project.name} detail page`}
          >
            Details →
          </Link>
        </div>
      </div>
    </article>
  );
}
