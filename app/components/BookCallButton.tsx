"use client";

import { useBookCall } from "../context/BookCallContext";

export default function BookCallButton({
  topic,
  label = "Book a call →",
  variant = "primary",
}: {
  topic?: string;
  label?: string;
  variant?: "primary" | "outline";
}) {
  const { openBookCall } = useBookCall();

  return (
    <button
      type="button"
      onClick={() => openBookCall(topic)}
      className={
        variant === "primary"
          ? "cursor-pointer border border-amber bg-amber px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-wider text-base transition-opacity hover:opacity-90"
          : "cursor-pointer inline-flex items-center gap-2 border border-line bg-surface px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-text transition-colors hover:border-amber hover:text-amber"
      }
    >
      {variant === "outline" && (
        <span className="h-3 w-[2px] bg-amber" aria-hidden="true" />
      )}
      <span>{label}</span>
    </button>
  );
}
