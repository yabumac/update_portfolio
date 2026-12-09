import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { projects } from "../../data";
import ProjectGallery from "../../components/ProjectGallery";
import BookCallButton from "../../components/BookCallButton";
import Footer from "../../components/Footer";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: "Project Not Found" };

  return {
    title: `${project.name} — Yabsera Teshome`,
    description: project.what,
  };
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) {
    notFound();
  }

  const project = projects[index];
  const prevProject = projects[(index - 1 + projects.length) % projects.length];
  const nextProject = projects[(index + 1) % projects.length];

  const galleryItems =
    project.gallery && project.gallery.length > 0
      ? project.gallery
      : [{ src: project.coverImage, caption: project.name }];

  return (
    <main className="flex-1 pt-16 sm:pt-20">
      <article className="mx-auto max-w-5xl px-6 py-12 sm:px-10 sm:py-16">
        {/* Top Navigation Breadcrumb */}
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3 font-mono text-xs text-muted">
            <Link href="/systems" className="hover:text-amber transition-colors">
              ← Systems
            </Link>
            <span>/</span>
            <span className="text-text">{project.slug}</span>
          </div>

          <BookCallButton
            topic={`Inquiry regarding ${project.name}`}
            label="Discuss similar build"
            variant="outline"
          />
        </div>

        {/* Highlighted LIVE PRODUCTION Banner */}
        {project.liveUrl && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-amber/60 bg-amber/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <span className="h-5 w-[3px] bg-amber shadow-[0_0_8px_var(--amber)]" />
              <div>
                <div className="font-mono text-[10px] font-bold uppercase tracking-widest text-amber">
                  Live Production Deployment
                </div>
                <div className="font-mono text-xs text-text truncate max-w-md">
                  {project.liveUrl}
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.secondaryLiveUrls?.map((sec) => (
                <a
                  key={sec.url}
                  href={sec.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="border border-line bg-surface px-3 py-2 font-mono text-[11px] text-text transition-colors hover:border-amber hover:text-amber"
                >
                  {sec.label} ↗
                </a>
              ))}
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-amber bg-amber px-4 py-2 font-mono text-xs font-semibold uppercase tracking-wider text-base transition-opacity hover:opacity-90"
              >
                <span>Open Live Platform</span>
                <span>↗</span>
              </a>
            </div>
          </div>
        )}

        {/* Header */}
        <header className="mb-10">
          <div className="mb-3 flex flex-wrap items-center gap-3 font-mono text-xs text-muted">
            <span className="inline-flex items-center gap-2 text-amber">
              <span className="h-3 w-[2px] bg-amber" aria-hidden="true" />
              {project.shortTag || project.category}
            </span>
            {project.year && (
              <>
                <span>/</span>
                <span>{project.year}</span>
              </>
            )}
            {project.role && (
              <>
                <span>/</span>
                <span>{project.role}</span>
              </>
            )}
          </div>

          <h1 className="font-display text-3xl font-bold tracking-tight text-text sm:text-5xl">
            {project.name}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-muted sm:text-lg">
            {project.what}
          </p>

          {/* Action Links & Stack */}
          <div className="mt-6 flex flex-wrap items-center gap-3">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-line bg-surface px-4 py-2 font-mono text-xs text-text transition-colors hover:border-amber hover:text-amber"
              >
                <span>GitHub Repository &amp; README ↗</span>
              </a>
            )}
            <span className="border border-line bg-surface/60 px-3 py-2 font-mono text-xs text-amber">
              {project.outcome}
            </span>
          </div>
        </header>

        {/* Screenshot Gallery */}
        <section aria-label="Project screenshots" className="mb-14">
          <ProjectGallery projectName={project.name} items={galleryItems} />
        </section>

        {/* README-derived Detailed Breakdown */}
        <div className="grid gap-12 border-t border-line pt-12 lg:grid-cols-12">
          <div className="lg:col-span-7 space-y-10">
            <section>
              <h2 className="mb-4 flex items-center gap-2.5 font-display text-xl font-semibold text-text">
                <span className="h-4 w-[2px] bg-amber" aria-hidden="true" />
                <span>System Overview</span>
              </h2>
              <p className="text-sm leading-relaxed text-muted sm:text-base">
                {project.overview}
              </p>
            </section>

            <section>
              <h2 className="mb-4 flex items-center gap-2.5 font-display text-xl font-semibold text-text">
                <span className="h-4 w-[2px] bg-violet" aria-hidden="true" />
                <span>Key Capabilities &amp; Outcomes</span>
              </h2>
              <ul className="space-y-3">
                {project.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 border border-line bg-surface/70 p-4 text-sm leading-relaxed text-muted"
                  >
                    <span
                      className="mt-1.5 h-3 w-[2px] shrink-0 bg-amber"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          </div>

          {/* Right Sidebar: Stack & Architecture */}
          <aside className="lg:col-span-5 space-y-8">
            <div className="border border-line bg-surface p-6">
              <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                <span className="h-3 w-[2px] bg-amber" aria-hidden="true" />
                Tech Stack
              </h3>
              <div className="flex flex-wrap gap-2">
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="border border-line bg-base px-2.5 py-1 font-mono text-xs text-text"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.architecture && project.architecture.length > 0 && (
              <div className="border border-line bg-surface p-6">
                <h3 className="mb-4 flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-muted">
                  <span className="h-3 w-[2px] bg-violet" aria-hidden="true" />
                  Architecture Notes
                </h3>
                <dl className="space-y-4">
                  {project.architecture.map((arch) => (
                    <div key={arch.layer} className="border-b border-line/70 pb-3 last:border-b-0 last:pb-0">
                      <dt className="font-mono text-[11px] font-semibold uppercase tracking-wider text-amber">
                        {arch.layer}
                      </dt>
                      <dd className="mt-1 text-xs leading-relaxed text-muted">
                        {arch.detail}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </aside>
        </div>

        {/* Next / Previous Project Navigation */}
        <nav
          aria-label="Project sequence"
          className="mt-16 grid gap-4 border-t border-line pt-10 sm:grid-cols-2"
        >
          <Link
            href={`/projects/${prevProject.slug}`}
            className="group border border-line bg-surface p-5 transition-colors hover:border-amber"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
              ← Previous System
            </div>
            <div className="mt-1 font-display text-base font-semibold text-text group-hover:text-amber transition-colors">
              {prevProject.name}
            </div>
          </Link>

          <Link
            href={`/projects/${nextProject.slug}`}
            className="group border border-line bg-surface p-5 text-right transition-colors hover:border-amber"
          >
            <div className="font-mono text-[10px] uppercase tracking-widest text-muted">
              Next System →
            </div>
            <div className="mt-1 font-display text-base font-semibold text-text group-hover:text-amber transition-colors">
              {nextProject.name}
            </div>
          </Link>
        </nav>
      </article>

      <Footer />
    </main>
  );
}
