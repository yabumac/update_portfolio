"use client";

import { useEffect, useState } from "react";

type CategoryKind = "Build" | "Design" | "Production" | string;

export default function CraftIconSwitcher({
  category,
  accent,
}: {
  category: CategoryKind;
  accent: "amber" | "violet";
}) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setIdx((prev) => (prev + 1) % 3);
    }, 1800);

    return () => clearInterval(timer);
  }, []);

  const colorClass = accent === "violet" ? "text-violet" : "text-amber";

  return (
    <span
      className={`relative inline-flex h-4 w-4 shrink-0 items-center justify-center ${colorClass}`}
      aria-hidden="true"
    >
      {category === "Design" ? (
        <DesignCraftIcon step={idx} />
      ) : category === "Production" ? (
        <ProductionCraftIcon step={idx} />
      ) : (
        <BuildCraftIcon step={idx} />
      )}
    </span>
  );
}

function DesignCraftIcon({ step }: { step: number }) {
  // 3 switching design & craft icons: Pen nib, Grid frame, Layered prism
  if (step === 0) {
    return (
      <svg
        key="pen"
        className="h-3.5 w-3.5 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d="M12 19l7-7 3 3-7 7-3-3z" />
        <path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z" />
        <path d="M2 2l7.586 7.586" />
      </svg>
    );
  }
  if (step === 1) {
    return (
      <svg
        key="grid"
        className="h-3.5 w-3.5 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="3" width="7" height="7" />
        <rect x="14" y="3" width="7" height="7" />
        <rect x="3" y="14" width="7" height="7" />
        <rect x="14" y="14" width="7" height="7" />
      </svg>
    );
  }
  return (
    <svg
      key="layers"
      className="h-3.5 w-3.5 transition-all duration-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <polygon points="12 2 2 7 12 12 22 7 12 2" />
      <polyline points="2 12 12 17 22 12" />
      <polyline points="2 17 12 22 22 17" />
    </svg>
  );
}

function BuildCraftIcon({ step }: { step: number }) {
  // 3 switching engineering icons: Terminal, CPU, Code Brackets
  if (step === 0) {
    return (
      <svg
        key="term"
        className="h-3.5 w-3.5 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <polyline points="4 17 10 11 4 5" />
        <line x1="12" y1="19" x2="20" y2="19" />
      </svg>
    );
  }
  if (step === 1) {
    return (
      <svg
        key="cpu"
        className="h-3.5 w-3.5 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <rect x="6" y="6" width="12" height="12" />
        <line x1="9" y1="2" x2="9" y2="6" />
        <line x1="15" y1="2" x2="15" y2="6" />
        <line x1="9" y1="18" x2="9" y2="22" />
        <line x1="15" y1="18" x2="15" y2="22" />
        <line x1="2" y1="9" x2="6" y2="9" />
        <line x1="2" y1="15" x2="6" y2="15" />
        <line x1="18" y1="9" x2="22" y2="9" />
        <line x1="18" y1="15" x2="22" y2="15" />
      </svg>
    );
  }
  return (
    <svg
      key="code"
      className="h-3.5 w-3.5 transition-all duration-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <polyline points="16 18 22 12 16 6" />
      <polyline points="8 6 2 12 8 18" />
    </svg>
  );
}

function ProductionCraftIcon({ step }: { step: number }) {
  // 3 switching audio production icons: Faders, Waveform, Headphones/Rack
  if (step === 0) {
    return (
      <svg
        key="sliders"
        className="h-3.5 w-3.5 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <line x1="4" y1="21" x2="4" y2="14" />
        <line x1="4" y1="10" x2="4" y2="3" />
        <line x1="12" y1="21" x2="12" y2="12" />
        <line x1="12" y1="8" x2="12" y2="3" />
        <line x1="20" y1="21" x2="20" y2="16" />
        <line x1="20" y1="12" x2="20" y2="3" />
        <line x1="2" y1="14" x2="6" y2="14" />
        <line x1="10" y1="8" x2="14" y2="8" />
        <line x1="18" y1="16" x2="22" y2="16" />
      </svg>
    );
  }
  if (step === 1) {
    return (
      <svg
        key="wave"
        className="h-3.5 w-3.5 transition-all duration-300"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path d="M2 12h2l2-5 3 10 3-14 3 16 2-7h5" />
      </svg>
    );
  }
  return (
    <svg
      key="music"
      className="h-3.5 w-3.5 transition-all duration-300"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      viewBox="0 0 24 24"
    >
      <path d="M9 18V5l12-2v13" />
      <rect x="4" y="15" width="5" height="5" />
      <rect x="16" y="13" width="5" height="5" />
    </svg>
  );
}
