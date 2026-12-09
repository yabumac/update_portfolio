import Link from "next/link";
import type { Metadata } from "next";
import { contact } from "../data";
import ContactFormClient from "../components/ContactFormClient";
import BookCallButton from "../components/BookCallButton";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Contact & Book a Call — Yabsera Teshome",
  description:
    "Direct inquiry channel for EdTech systems, AI/RAG architecture, full-stack builds, and audio engineering.",
};

export default function ContactPage() {
  return (
    <main className="flex-1 pt-16 sm:pt-20">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-16">
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-amber transition-colors"
          >
            <span>←</span>
            <span>Control Room</span>
          </Link>
          <BookCallButton label="Quick Call Popup" variant="outline" />
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-8">
            <header>
              <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                <span className="h-3.5 w-[2px] bg-amber" aria-hidden="true" />
                Open Channel
              </p>
              <h1 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
                Let&apos;s build it end to end.
              </h1>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Send a clear brief or lock in a call window. I reply quickly
                with concrete scope, timeline, and delivery options.
              </p>
            </header>

            <div className="space-y-4 border-t border-line pt-6 font-mono text-sm">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted">
                  Direct Email
                </div>
                <a
                  href={`mailto:${contact.email}`}
                  className="text-amber hover:underline"
                >
                  {contact.email}
                </a>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted">
                  Phone / Signal
                </div>
                <a
                  href={`tel:${contact.phone}`}
                  className="text-text hover:text-amber"
                >
                  {contact.phone}
                </a>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-muted">
                  Base
                </div>
                <span className="text-text">{contact.location} · Remote Worldwide</span>
              </div>
              <div className="flex flex-wrap gap-4 pt-2 text-xs">
                <a
                  href={contact.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-line bg-surface px-3 py-1.5 text-muted hover:border-amber hover:text-text"
                >
                  GitHub (@yabumac) ↗
                </a>
                <a
                  href={contact.youtube}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-line bg-surface px-3 py-1.5 text-muted hover:border-amber hover:text-text"
                >
                  YouTube (@Yabuonthebeat) ↗
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <ContactFormClient />
          </div>
        </div>
      </div>

      <Footer />
    </main>
  );
}
