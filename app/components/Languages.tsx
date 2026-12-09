import { languages } from "../data";
import Section from "./Section";

export default function Languages() {
  return (
    <Section id="languages" label="Languages">
      <div className="lg:grid lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-3">
          <p className="text-sm leading-relaxed text-muted">
            Quiet detail. I build and work across these.
          </p>
        </div>
        <ul className="mt-6 grid gap-4 sm:grid-cols-4 lg:col-span-9 lg:mt-0">
          {languages.map((lang) => (
            <li
              key={lang.name}
              className="flex items-center justify-between border border-line bg-surface px-4 py-3"
            >
              <div>
                <span className="block text-sm font-medium text-text">
                  {lang.name}
                </span>
                <span className="font-mono text-[10px] text-muted">
                  {lang.level}
                </span>
              </div>
              {/* Sharp vertical "|" bar marker (no circle dot) */}
              <span
                className="h-4 w-[2px] bg-amber"
                aria-hidden="true"
              />
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
