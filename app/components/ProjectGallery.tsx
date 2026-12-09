"use client";

import { useState } from "react";
import type { ProjectGalleryItem } from "../data";

export default function ProjectGallery({
  projectName,
  items,
}: {
  projectName: string;
  items: ProjectGalleryItem[];
}) {
  const [selected, setSelected] = useState(0);
  const active = items[selected] || items[0];

  if (!active) return null;

  return (
    <div className="space-y-4">
      {/* Main Display Frame */}
      <div className="relative overflow-hidden border border-line bg-surface">
        <div className="aspect-[16/10] w-full overflow-hidden bg-base">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={active.src}
            alt={`${projectName} — ${active.caption}`}
            className="h-full w-full object-cover object-top"
          />
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-line bg-surface px-4 py-2.5 font-mono text-xs text-muted">
          <span className="flex items-center gap-2">
            <span className="h-3 w-[2px] bg-amber" aria-hidden="true" />
            <span>{active.caption}</span>
          </span>
          {items.length > 1 && (
            <span className="shrink-0">
              0{selected + 1} / 0{items.length}
            </span>
          )}
        </div>
      </div>

      {/* Thumbnail Strip */}
      {items.length > 1 && (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {items.map((item, idx) => (
            <button
              key={item.src}
              type="button"
              onClick={() => setSelected(idx)}
              className={`group cursor-pointer overflow-hidden border text-left transition-all ${
                idx === selected
                  ? "border-amber ring-1 ring-amber/50"
                  : "border-line opacity-70 hover:opacity-100 hover:border-amber/40"
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden bg-base">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.src}
                  alt={item.caption}
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
