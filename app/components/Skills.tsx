"use client";

import Link from "next/link";
import { skillCategories } from "../data";
import Section from "./Section";
import CraftIconSwitcher from "./CraftIconSwitcher";

const fill = {
  amber: "bg-amber",
  violet: "bg-violet",
};

export default function Skills() {
  return (
    <Section id="skills" label="Skills & tools">
      <div className="lg:grid lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3 space-y-4">
          <p className="text-sm leading-relaxed text-muted">
            Levels, not buzzwords. Violet for build engineering, amber for design
            &amp; audio craft.
          </p>
          <Link
            href="/skills"
            className="inline-block font-mono text-xs text-amber hover:underline"
          >
            Explore full stack matrix →
          </Link>
        </div>

        <div className="mt-8 grid gap-10 sm:grid-cols-3 lg:col-span-9 lg:mt-0">
          {skillCategories.map((cat) => (
            <div key={cat.name}>
              <div className="mb-5 flex items-center gap-2.5">
                <CraftIconSwitcher category={cat.name} accent={cat.accent} />
                <h3 className="font-display text-lg font-semibold text-text">
                  {cat.name}
                </h3>
              </div>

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
                    {/* Sharp track + vertical "|" playhead cap (zero circle dots) */}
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
        </div>
      </div>
    </Section>
  );
}
