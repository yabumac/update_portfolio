import Link from "next/link";
import type { Metadata } from "next";
import SystemsExplorer from "../components/SystemsExplorer";
import Footer from "../components/Footer";
import BookCallButton from "../components/BookCallButton";
import { projects, contact } from "../data";

export const metadata: Metadata = {
  title: "Systems & Live Production — Yabsera Teshome",
  description:
    "Full catalogue of shipped AI, EdTech, SaaS, 3D WebGL, and commerce systems with live production links and README architecture.",
};

export default function SystemsPage() {
  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;

  return (
    <main className="flex-1 pt-16 sm:pt-20">
      <div className="mx-auto max-w-6xl px-6 py-12 sm:px-10 sm:py-16">
        {/* Breadcrumb & Actions */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-xs text-muted hover:text-amber transition-colors"
          >
            <span>←</span>
            <span>Control Room</span>
          </Link>
          <div className="flex items-center gap-3">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              className="border border-line bg-surface px-3 py-1.5 font-mono text-xs text-muted transition-colors hover:border-amber hover:text-text"
            >
              github.com/yabumac ↗
            </a>
            <BookCallButton topic="Custom System Build" label="Book a call" variant="outline" />
          </div>
        </div>

        {/* Page Hero */}
        <header className="mb-12">
          <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <span className="h-3.5 w-[2px] bg-amber" aria-hidden="true" />
            Systems Archive &amp; Live Deployments
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Systems built end-to-end.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Every system shipped across EdTech Hub, Ministry of Education initiatives,
            spatial web studios, e-commerce, and audio licensing. Open any card for
            its README breakdown, architecture notes, and live production deployment.
          </p>

          {/* Metrics strip */}
          <div className="mt-8 grid max-w-2xl grid-cols-3 gap-4 border border-line bg-surface p-4 font-mono">
            <div>
              <div className="text-xl font-bold text-text">{projects.length}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted">
                Shipped Builds
              </div>
            </div>
            <div className="border-l border-line pl-4">
              <div className="text-xl font-bold text-amber">{liveCount}</div>
              <div className="text-[10px] uppercase tracking-wider text-muted">
                Live Production
              </div>
            </div>
            <div className="border-l border-line pl-4">
              <div className="text-xl font-bold text-violet">4,000+</div>
              <div className="text-[10px] uppercase tracking-wider text-muted">
                Educators Reached
              </div>
            </div>
          </div>
        </header>

        <SystemsExplorer />
      </div>

      <Footer />
    </main>
  );
}
