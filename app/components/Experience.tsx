"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { experienceMain, experienceBuild, type Experience } from "../data";
import Section from "./Section";

const laneBar: Record<"a" | "b", string> = {
  a: "bg-amber shadow-[0_0_6px_var(--amber)]",
  b: "bg-violet shadow-[0_0_6px_var(--violet)]",
};

function Entry({ job, lane }: { job: Experience; lane: "a" | "b" }) {
  return (
    <li data-item data-lane={lane} className="relative pb-12 last:pb-0">
      {/* Vertical "|" signal marker on timeline rail */}
      <span
        data-dot
        className={`absolute top-1 -left-[33px] h-4 w-[2.5px] ${laneBar[lane]}`}
        aria-hidden="true"
      />
      <div className="mb-1 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="font-display text-xl font-semibold text-text">
          {job.where}
        </h3>
        <span className="text-sm text-muted">{job.role}</span>
      </div>
      <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
        <span>{job.range}</span>
        {job.highlightMetric && (
          <span className="border border-line bg-surface px-2 py-0.5 text-[10px] text-amber">
            {job.highlightMetric}
          </span>
        )}
      </div>
      <ul className="max-w-xl space-y-1">
        {job.outcomes.map((o) => (
          <li key={o} className="text-sm leading-relaxed text-muted">
            {o}
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Experience() {
  const rootRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (reduced) return;

    const root = rootRef.current;
    if (!root) return;
    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-item]"));
    if (!items.length) return;

    let raf = 0;

    const update = () => {
      const vh = window.innerHeight;
      for (const el of items) {
        const rect = el.getBoundingClientRect();
        const lane = el.dataset.lane === "b" ? "b" : "a";
        const span = lane === "b" ? vh * 0.95 : vh * 0.65;
        const progress = Math.max(0, Math.min(1, (vh - rect.top) / span));

        el.style.opacity = String(0.15 + 0.85 * progress);

        const dot = el.querySelector<HTMLElement>("[data-dot]");
        if (!dot) continue;
        dot.style.opacity = String(0.2 + 0.8 * progress);
      }
    };

    const tick = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", tick, { passive: true });
    window.addEventListener("resize", tick, { passive: true });

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", tick);
      window.removeEventListener("resize", tick);
    };
  }, []);

  return (
    <Section id="experience" label="Experience">
      <div className="mb-12 flex flex-wrap items-center justify-between gap-4">
        <p className="max-w-xl text-sm leading-relaxed text-muted">
          One signal, two lanes. Scroll the chain — each stop lights up as it
          passes.
        </p>
        <Link
          href="/experience"
          className="font-mono text-xs text-amber hover:underline"
        >
          Full career dossier →
        </Link>
      </div>

      <div ref={rootRef} className="grid gap-14 lg:grid-cols-2 lg:gap-12">
        <div>
          <div className="mb-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted">
            <span
              className="inline-block h-3.5 w-[2px] bg-amber"
              aria-hidden="true"
            />
            lane A / leads &amp; systems
          </div>
          <ol className="relative border-l border-line pl-8">
            {experienceMain.map((job) => (
              <Entry key={job.where} job={job} lane="a" />
            ))}
          </ol>
        </div>

        <div>
          <div className="mb-8 flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-muted">
            <span
              className="inline-block h-3.5 w-[2px] bg-violet"
              aria-hidden="true"
            />
            lane B / products &amp; builds
          </div>
          <ol className="relative border-l border-line pl-8">
            {experienceBuild.map((job) => (
              <Entry key={job.where} job={job} lane="b" />
            ))}
          </ol>
        </div>
      </div>
    </Section>
  );
}
