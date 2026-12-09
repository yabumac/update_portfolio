import Link from "next/link";
import type { Metadata } from "next";
import { skillCategories } from "../data";
import CraftIconSwitcher from "../components/CraftIconSwitcher";
import BookCallButton from "../components/BookCallButton";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Skills & Engineering Craft — Yabsera Teshome",
  description:
    "Full-stack web, AI/RAG pipelines, WhatsApp & Telegram bots, Three.js spatial design, instructional authoring, and audio mastering.",
};

const fill = {
  amber: "bg-amber",
  violet: "bg-violet",
};

const STACK_LAYERS = [
  {
    layer: "Frontend & Spatial 3D",
    items: ["Next.js 16 (App Router)", "React 18 / 19", "TypeScript", "Tailwind CSS v4", "Three.js / WebGL", "Framer Motion"],
  },
  {
    layer: "Backend, Bots & AI",
    items: ["Python / FastAPI", "Node.js", "Laravel 8 & 11", "RAG Pipelines", "Gemini & Anthropic APIs", "WhatsApp Cloud API", "Telegram WebApps", "Gmail API"],
  },
  {
    layer: "Data, Auth & Payments",
    items: ["PostgreSQL / Neon / Supabase", "SQLite", "Upstash Redis", "Chapa Checkout", "Telebirr / CBE Birr", "Stripe & PayPal"],
  },
  {
    layer: "Design & Audio Engineering",
    items: ["Figma / Systems UI", "Instructional Authoring", "FL Studio", "FabFilter Pro Suite", "Soundtoys", "-14 LUFS Streaming Mastering"],
  },
];

export default function SkillsPage() {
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
          <BookCallButton topic="Technical Stack / Advisory" label="Book a call" variant="outline" />
        </div>

        <header className="mb-14">
          <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <span className="h-3.5 w-[2px] bg-amber" aria-hidden="true" />
            Craft &amp; Engineering Matrix
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Build, design, and sound.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            Every discipline I run in production—pairing full-stack systems and
            AI retrieval with interface design, curriculum authoring, and studio-grade
            audio production.
          </p>
        </header>

        {/* Three Switching Craft Columns */}
        <section className="grid gap-8 sm:grid-cols-3">
          {skillCategories.map((cat) => (
            <div key={cat.name} className="border border-line bg-surface p-6">
              <div className="mb-3 flex items-center gap-2.5">
                <CraftIconSwitcher category={cat.name} accent={cat.accent} />
                <h2 className="font-display text-xl font-semibold text-text">
                  {cat.name}
                </h2>
              </div>
              <p className="mb-6 text-xs leading-relaxed text-muted">
                {cat.tagline}
              </p>

              <ul className="space-y-5">
                {cat.skills.map((skill) => (
                  <li key={skill.label}>
                    <div className="mb-1.5 flex items-baseline justify-between">
                      <span className="text-sm font-medium text-text">
                        {skill.label}
                      </span>
                      <span className="font-mono text-xs text-muted">
                        {skill.level}%
                      </span>
                    </div>
                    <div
                      className="relative h-2 w-full bg-surface-2"
                      role="meter"
                      aria-valuenow={skill.level}
                      aria-valuemin={0}
                      aria-valuemax={100}
                      aria-label={`${skill.label} level`}
                    >
                      <div
                        className={`relative h-full ${fill[cat.accent]}`}
                        style={{ width: `${skill.level}%` }}
                      >
                        <span
                          aria-hidden="true"
                          className="absolute -right-[1px] -top-0.5 h-3 w-[2px] bg-text/80"
                        />
                      </div>
                    </div>
                    {skill.note && (
                      <p className="mt-1.5 font-mono text-[10px] text-muted">
                        {skill.note}
                      </p>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </section>

        {/* Detailed Tech & Craft Layers */}
        <section className="mt-16 border-t border-line pt-14">
          <div className="mb-8 flex items-center gap-2.5">
            <span className="h-5 w-[2.5px] bg-violet" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-text">
              Production Tooling &amp; Ecosystem
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {STACK_LAYERS.map((group) => (
              <div
                key={group.layer}
                className="border border-line bg-surface p-6"
              >
                <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-amber">
                  <span className="h-3 w-[2px] bg-amber" aria-hidden="true" />
                  <span>{group.layer}</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="border border-line bg-base px-2.5 py-1 font-mono text-xs text-text"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
