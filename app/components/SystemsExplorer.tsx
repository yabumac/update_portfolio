"use client";

import { useState } from "react";
import { projects, type Project } from "../data";
import ProjectCard from "./ProjectCard";

const CATEGORIES: { id: "all" | Project["category"]; label: string }[] = [
  { id: "all", label: "All Systems" },
  { id: "edtech", label: "AI / EdTech" },
  { id: "product", label: "Product & Studio" },
  { id: "freelance", label: "Client & Applied" },
];

export default function SystemsExplorer() {
  const [category, setCategory] = useState<"all" | Project["category"]>("all");
  const [liveOnly, setLiveOnly] = useState(false);
  const [previewAll, setPreviewAll] = useState(true);

  const filtered = projects.filter((p) => {
    const matchCat = category === "all" || p.category === category;
    const matchLive = !liveOnly || Boolean(p.liveUrl);
    return matchCat && matchLive;
  });

  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;

  return (
    <div>
      {/* Controls Bar */}
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-line py-4">
        <div className="flex flex-wrap items-center gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setCategory(cat.id)}
              className={`cursor-pointer border px-3 py-1.5 font-mono text-xs transition-colors ${
                category === cat.id
                  ? "border-amber bg-amber/15 text-amber font-medium"
                  : "border-line bg-surface text-muted hover:text-text"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setLiveOnly((prev) => !prev)}
            className={`cursor-pointer inline-flex items-center gap-2 border px-3 py-1.5 font-mono text-xs transition-colors ${
              liveOnly
                ? "border-amber bg-amber text-base font-semibold"
                : "border-line bg-surface text-muted hover:border-amber hover:text-text"
            }`}
          >
            <span
              className={`h-3 w-[2px] ${liveOnly ? "bg-base" : "bg-amber"}`}
              aria-hidden="true"
            />
            <span>Live Production ({liveCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setPreviewAll((prev) => !prev)}
            className="cursor-pointer border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-amber hover:text-text"
          >
            View: {previewAll ? "Screenshots" : "Specs on Idle"}
          </button>
        </div>
      </div>

      {/* Results count */}
      <div className="mb-6 flex items-center justify-between font-mono text-xs text-muted">
        <span>
          Showing {filtered.length} of {projects.length} systems
        </span>
        <span>Hover or click any card for README &amp; case study</span>
      </div>

      {/* Grid */}
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((project) => (
          <ProjectCard
            key={project.slug}
            project={project}
            accent={project.category === "edtech" ? "violet" : "amber"}
            alwaysShowPreview={previewAll}
          />
        ))}
      </div>
    </div>
  );
}
