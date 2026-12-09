import Link from "next/link";
import type { Metadata } from "next";
import {
  experienceMain,
  experienceBuild,
  achievements,
  languages,
} from "../data";
import BookCallButton from "../components/BookCallButton";
import Footer from "../components/Footer";

export const metadata: Metadata = {
  title: "Experience & Impact — Yabsera Teshome",
  description:
    "Full career timeline across EdTech Hub, Ministry of Education Ethiopia, Elixir Research, V808 Records, Orchid Labs, and field impact.",
};

export default function ExperiencePage() {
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
          <BookCallButton topic="Leadership & Engineering Role" label="Book a call" variant="outline" />
        </div>

        <header className="mb-14">
          <p className="mb-3 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
            <span className="h-3.5 w-[2px] bg-amber" aria-hidden="true" />
            Career Dossier &amp; Field Outcomes
          </p>
          <h1 className="font-display text-4xl font-bold tracking-tight text-text sm:text-5xl">
            Experience across systems &amp; craft.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted">
            From leading technical strategy and AI pipelines at EdTech Hub to
            digitizing national curricula for 4,000+ school leaders and shipping
            commercial audio and WebGL studios.
          </p>
        </header>

        {/* Two Career Lanes Expanded */}
        <div className="grid gap-14 lg:grid-cols-2 lg:gap-12">
          <section>
            <div className="mb-8 flex items-center gap-2.5 border-b border-line pb-3 font-mono text-xs uppercase tracking-widest text-text">
              <span className="h-4 w-[2px] bg-amber" aria-hidden="true" />
              <span>Lane A / Leads &amp; Institutional Systems</span>
            </div>
            <ol className="relative border-l border-line pl-8 space-y-12">
              {experienceMain.map((job) => (
                <li key={job.where} className="relative">
                  <span
                    className="absolute top-1 -left-[33px] h-5 w-[2.5px] bg-amber"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-display text-2xl font-semibold text-text">
                      {job.where}
                    </h2>
                    <span className="font-mono text-xs text-amber">
                      {job.range}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <span className="text-sm font-medium text-muted">
                      {job.role}
                    </span>
                    {job.highlightMetric && (
                      <span className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-amber">
                        {job.highlightMetric}
                      </span>
                    )}
                  </div>
                  <ul className="mt-4 space-y-2">
                    {job.outcomes.map((o) => (
                      <li
                        key={o}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <span
                          className="mt-2 h-2 w-[2px] shrink-0 bg-amber/70"
                          aria-hidden="true"
                        />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                  {job.stack && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.stack.map((s) => (
                        <span
                          key={s}
                          className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>

          <section>
            <div className="mb-8 flex items-center gap-2.5 border-b border-line pb-3 font-mono text-xs uppercase tracking-widest text-text">
              <span className="h-4 w-[2px] bg-violet" aria-hidden="true" />
              <span>Lane B / Products, Studios &amp; Builds</span>
            </div>
            <ol className="relative border-l border-line pl-8 space-y-12">
              {experienceBuild.map((job) => (
                <li key={job.where} className="relative">
                  <span
                    className="absolute top-1 -left-[33px] h-5 w-[2.5px] bg-violet"
                    aria-hidden="true"
                  />
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h2 className="font-display text-2xl font-semibold text-text">
                      {job.where}
                    </h2>
                    <span className="font-mono text-xs text-violet">
                      {job.range}
                    </span>
                  </div>
                  <div className="mt-1 flex flex-wrap items-center gap-3">
                    <span className="text-sm font-medium text-muted">
                      {job.role}
                    </span>
                    {job.highlightMetric && (
                      <span className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-violet">
                        {job.highlightMetric}
                      </span>
                    )}
                  </div>
                  <ul className="mt-4 space-y-2">
                    {job.outcomes.map((o) => (
                      <li
                        key={o}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <span
                          className="mt-2 h-2 w-[2px] shrink-0 bg-violet/70"
                          aria-hidden="true"
                        />
                        <span>{o}</span>
                      </li>
                    ))}
                  </ul>
                  {job.stack && (
                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {job.stack.map((s) => (
                        <span
                          key={s}
                          className="border border-line bg-surface px-2 py-0.5 font-mono text-[10px] text-muted"
                        >
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </li>
              ))}
            </ol>
          </section>
        </div>

        {/* Field Impact & Program Outcomes */}
        <section className="mt-20 border-t border-line pt-14">
          <div className="mb-8 flex items-center gap-2.5">
            <span className="h-5 w-[2.5px] bg-amber" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-text">
              Field Impact &amp; Recognition
            </h2>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {achievements.map((a) => (
              <div
                key={a.title}
                className="border border-line bg-surface p-6"
              >
                <div className="mb-3 flex items-center justify-between">
                  <span className="h-0.5 w-8 bg-amber" aria-hidden="true" />
                  {a.metric && (
                    <span className="font-mono text-xs text-amber">
                      {a.metric}
                    </span>
                  )}
                </div>
                <h3 className="font-display text-lg font-semibold text-text">
                  {a.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  {a.outcome}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Languages & References */}
        <section className="mt-16 grid gap-10 border-t border-line pt-14 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h3 className="mb-5 flex items-center gap-2 font-display text-xl font-semibold text-text">
              <span className="h-4 w-[2px] bg-amber" aria-hidden="true" />
              <span>Working Languages</span>
            </h3>
            <div className="grid gap-3 sm:grid-cols-2">
              {languages.map((lang) => (
                <div
                  key={lang.name}
                  className="flex items-center justify-between border border-line bg-surface px-4 py-3"
                >
                  <div>
                    <div className="text-sm font-medium text-text">
                      {lang.name}
                    </div>
                    <div className="font-mono text-[10px] text-muted">
                      {lang.level}
                    </div>
                  </div>
                  <span className="h-4 w-[2px] bg-amber" aria-hidden="true" />
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 border border-line bg-surface p-6">
            <h3 className="mb-3 flex items-center gap-2 font-display text-xl font-semibold text-text">
              <span className="h-4 w-[2px] bg-violet" aria-hidden="true" />
              <span>References &amp; Credentials</span>
            </h3>
            <p className="text-sm leading-relaxed text-muted">
              Available on request from program leads, NGO partners, and commercial
              clients I&apos;ve shipped with across Ethiopia and remotely.
            </p>
            <div className="mt-6">
              <BookCallButton
                topic="Reference / Background Request"
                label="Request references →"
                variant="outline"
              />
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </main>
  );
}
