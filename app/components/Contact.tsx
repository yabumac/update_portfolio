"use client";

import Link from "next/link";
import { contact } from "../data";
import { useBookCall } from "../context/BookCallContext";

export default function Contact() {
  const { openBookCall } = useBookCall();

  return (
    <section id="contact" className="relative border-b border-line">
      {/* Sharp vertical "|" waypoint marker (no circle dot) */}
      <div
        className="absolute top-0 left-6 hidden h-3 w-[2px] -translate-y-1/2 bg-amber sm:block"
        aria-hidden="true"
      />
      <div className="mx-auto max-w-6xl px-6 py-24 sm:px-10 sm:py-32">
        <p className="mb-6 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
          <span
            className="inline-block h-3.5 w-[2px] bg-amber"
            aria-hidden="true"
          />
          open channel
        </p>
        <h2 className="font-display max-w-3xl text-4xl font-bold leading-tight tracking-tight text-text sm:text-5xl">
          If it needs building, I&apos;ll build it — end to end.
        </h2>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted">
          Prefer a short message and a clear brief. I&apos;ll tell you what I
          can ship and when, and I don&apos;t disappear mid-build.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-4">
          <button
            type="button"
            onClick={() => openBookCall("New Project / Technical Lead")}
            className="cursor-pointer border border-amber bg-amber px-5 py-3 font-mono text-xs font-semibold uppercase tracking-wider text-base transition-opacity hover:opacity-90"
          >
            Book a call →
          </button>
          <Link
            href="/contact"
            className="border border-line bg-surface px-5 py-3 font-mono text-xs uppercase tracking-wider text-text transition-colors hover:border-amber hover:text-amber"
          >
            Open Inquiry Console
          </Link>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-3 font-mono text-sm">
          <span className="text-muted">{contact.location}</span>
          <a
            href={`mailto:${contact.email}`}
            className="text-amber hover:underline"
          >
            {contact.email}
          </a>
          <a href={`tel:${contact.phone}`} className="text-muted hover:text-text">
            {contact.phone}
          </a>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted hover:text-text"
          >
            github.com/yabumac ↗
          </a>
        </div>
      </div>
    </section>
  );
}
