import Link from "next/link";
import { projects, type Project } from "../data";
import Section from "./Section";
import ProjectCard from "./ProjectCard";

const groupMeta: Record<
  Project["category"],
  { title: string; note: string; accent: "amber" | "violet" }
> = {
  edtech: {
    title: "AI / EdTech systems",
    note: "Systems that run at scale",
    accent: "violet",
  },
  product: {
    title: "Product, studio & commerce",
    note: "Live storefronts & platforms",
    accent: "amber",
  },
  freelance: {
    title: "Client & applied builds",
    note: "Shipped production work",
    accent: "amber",
  },
};

const order: Project["category"][] = ["edtech", "product", "freelance"];

const bar = {
  amber: "bg-amber",
  violet: "bg-violet",
};

export default function Systems() {
  const liveCount = projects.filter((p) => Boolean(p.liveUrl)).length;

  return (
    <Section id="systems" label="Systems built">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3 space-y-5">
          <p className="text-sm leading-relaxed text-muted">
            Proof of work, not a hobby shelf. Hover any build to preview the
            live interface, or open its dossier for README architecture and
            production links.
          </p>

          <div className="space-y-2 border-t border-line pt-4 font-mono text-xs text-muted">
            <p className="flex items-center gap-2">
              <span className="h-3 w-[2px] bg-amber" aria-hidden="true" />
              <span>{projects.length} shipped systems</span>
            </p>
            <p className="flex items-center gap-2 text-amber">
              <span className="h-3 w-[2px] bg-amber" aria-hidden="true" />
              <span>{liveCount} live on Vercel</span>
            </p>
          </div>

          <Link
            href="/systems"
            className="inline-flex items-center gap-2 border border-line bg-surface px-4 py-2 font-mono text-xs text-text transition-colors hover:border-amber hover:text-amber"
          >
            All systems &amp; live filter →
          </Link>
        </div>

        <div className="lg:col-span-9">
          {order.map((cat) => {
            const meta = groupMeta[cat];
            const list = projects.filter((p) => p.category === cat);
            return (
              <div key={cat} className="mb-14 last:mb-0">
                <div className="mb-5 flex items-center gap-2.5">
                  {/* Sharp "|" marker (no circle dot) */}
                  <span
                    className={`h-4 w-[2px] ${bar[meta.accent]}`}
                    aria-hidden="true"
                  />
                  <h4 className="font-medium text-text">{meta.title}</h4>
                  <span className="font-mono text-xs text-muted">
                    / {meta.note}
                  </span>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  {list.map((p) => (
                    <ProjectCard key={p.slug} project={p} accent={meta.accent} />
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </Section>
  );
}
