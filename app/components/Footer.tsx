import Link from "next/link";
import { contact } from "../data";

export default function Footer() {
  return (
    <footer className="mx-auto w-full max-w-6xl px-6 py-10 sm:px-10">
      <div className="flex flex-col items-start justify-between gap-4 font-mono text-xs text-muted sm:flex-row sm:items-center">
        <div className="flex items-center gap-2.5">
          <span className="h-3 w-[2px] bg-amber" aria-hidden="true" />
          <span>© {new Date().getFullYear()} Yabsera Teshome</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          <Link href="/" className="hover:text-text transition-colors">
            home
          </Link>
          <Link href="/systems" className="hover:text-text transition-colors">
            systems
          </Link>
          <Link href="/experience" className="hover:text-text transition-colors">
            experience
          </Link>
          <Link href="/skills" className="hover:text-text transition-colors">
            skills
          </Link>
          <Link href="/contact" className="hover:text-amber transition-colors">
            contact
          </Link>
          <a
            href={contact.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-amber transition-colors"
          >
            github ↗
          </a>
        </nav>
      </div>
    </footer>
  );
}
