"use client";

import { useEffect, useRef, useState } from "react";

export default function SectionDivider({
  sectionRef,
}: {
  sectionRef: React.RefObject<HTMLElement | null>;
}) {
  const [progress, setProgress] = useState(0);
  const rafRef = useRef<number>(0);
  const currentProgressRef = useRef(0);
  const targetProgressRef = useRef(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) {
      rafRef.current = requestAnimationFrame(() => setProgress(100));
      return () => cancelAnimationFrame(rafRef.current);
    }

    const calculateProgress = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const startTrigger = viewportHeight * 0.85;
      const endTrigger = viewportHeight * 0.2;

      const totalDistance = startTrigger - endTrigger;
      const traveled = startTrigger - rect.top;

      const rawRatio = traveled / totalDistance;
      const clamped = Math.max(0, Math.min(1, rawRatio));

      targetProgressRef.current = clamped * 100;
    };

    const updateLoop = () => {
      const diff = targetProgressRef.current - currentProgressRef.current;
      currentProgressRef.current += diff * 0.15;

      if (Math.abs(diff) > 0.05) {
        setProgress(Math.round(currentProgressRef.current * 10) / 10);
      }

      rafRef.current = requestAnimationFrame(updateLoop);
    };

    const onScroll = () => {
      calculateProgress();
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", calculateProgress, { passive: true });
    calculateProgress();
    rafRef.current = requestAnimationFrame(updateLoop);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", calculateProgress);
      cancelAnimationFrame(rafRef.current);
    };
  }, [sectionRef]);

  return (
    <div
      className="absolute inset-x-0 top-0 h-5 -translate-y-1/2 pointer-events-none overflow-hidden"
      aria-hidden="true"
    >
      <div className="absolute top-1/2 left-0 right-0 h-[1px] -translate-y-1/2 bg-line" />

      <div
        className="absolute top-1/2 left-0 h-[1.5px] -translate-y-1/2 bg-gradient-to-r from-amber/20 via-amber/80 to-amber transition-none"
        style={{
          width: `${progress}%`,
          boxShadow: progress > 1 ? "0 0 10px var(--amber)" : "none",
        }}
      />

      <div
        className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 transition-none"
        style={{
          left: `${Math.max(0.5, Math.min(99.5, progress))}%`,
        }}
      >
        <span className="relative flex h-4 w-2 items-center justify-center">
          <span
            className="h-3.5 w-[2.5px] bg-amber"
            style={{
              boxShadow: "0 0 8px var(--amber), 0 0 3px var(--amber)",
            }}
          />
        </span>
      </div>
    </div>
  );
}
