"use client";

import { useEffect, useRef, useState } from "react";
import SectionDivider from "./SectionDivider";

type SectionProps = {
  id: string;
  label: string;
  children: React.ReactNode;
};

export default function Section({ id, label, children }: SectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
        } else if (entry.boundingClientRect.top > window.innerHeight) {
          setRevealed(false);
        }
      },
      {
        threshold: 0.08,
        rootMargin: "0px 0px -40px 0px",
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      id={id}
      className="relative border-b border-line transition-colors duration-300"
    >
      {/* Dynamic scrolling waypoint track and traveling "|" progress bar */}
      <SectionDivider sectionRef={sectionRef} />

      <div
        className={`mx-auto max-w-6xl px-6 py-20 sm:px-10 sm:py-28 transition-all duration-700 ease-out ${
          revealed
            ? "opacity-100 translate-y-0 filter-none"
            : "opacity-15 translate-y-8 blur-[2px]"
        }`}
      >
        <div className="mb-12 flex items-center gap-3">
          <span
            className="inline-block h-5 w-[2.5px] bg-amber shadow-[0_0_6px_var(--amber)]"
            aria-hidden="true"
          />
          <h2 className="font-display text-2xl font-semibold tracking-tight text-text sm:text-3xl">
            {label}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
