"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import HeroShowcase from "./HeroShowcase";
import HeroHeadline from "./HeroHeadline";
import ThemeToggle from "./ThemeToggle";
import NavSignalIndicator from "./NavSignalIndicator";
import { useReactiveColor } from "../context/ReactiveColorContext";
import { useBookCall } from "../context/BookCallContext";

export default function Hero() {
  const { currentColor } = useReactiveColor();
  const { openBookCall } = useBookCall();
  const { r, g, b } = currentColor;

  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Keep reference clean even if unused visually
  void scrollY;

  return (
    <header className="relative border-b border-line transition-colors duration-300">
      <div className="mx-auto max-w-6xl px-6 py-16 sm:px-10 sm:py-24">
        <nav
          aria-label="Hero primary navigation"
          className="mb-14 flex flex-wrap items-center justify-between gap-4 text-sm sm:mb-16"
        >
          {/* Brand with subtle reactive cloudy aura + switching waveform & flowing binary */}
          <div className="relative inline-flex items-center">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-x-8 -inset-y-4 rounded-full transition-all duration-1000 ease-out"
              style={{
                background: `radial-gradient(ellipse at 50% 50%, rgba(${r}, ${g}, ${b}, 0.22), transparent 75%)`,
                filter: "blur(26px)",
              }}
            />
            <Link
              href="/"
              className="relative z-10 inline-flex items-center gap-2.5 font-mono text-xs tracking-tight text-muted hover:text-amber transition-colors"
            >
              <NavSignalIndicator />
              <span>yabsera _ control room</span>
            </Link>
          </div>

          <div className="flex items-center gap-4 sm:gap-7">
            <ul className="flex items-center gap-4 font-mono text-xs text-muted sm:gap-6">
              <li>
                <Link href="/systems" className="hover:text-text transition-colors">
                  systems
                </Link>
              </li>
              <li>
                <Link href="/experience" className="hover:text-text transition-colors">
                  experience
                </Link>
              </li>
              <li>
                <Link href="/skills" className="hover:text-text transition-colors">
                  skills
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-amber transition-colors">
                  contact
                </Link>
              </li>
            </ul>
            <ThemeToggle />
          </div>
        </nav>

        <div className="grid gap-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <HeroHeadline />

            <p className="readout-in mt-8 max-w-lg text-lg leading-relaxed text-muted">
              I&apos;m Yabsera Teshome — a tech lead and full-stack/AI developer
              in Addis Ababa who ships EdTech systems end-to-end. From RAG
              pipelines and chatbots to 60+ interactive learning modules. I also
              mix records.
            </p>

            <div className="readout-in mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#systems"
                className="inline-flex items-center gap-2 border border-amber px-5 py-3 font-medium text-amber hover:bg-amber hover:text-base transition-colors"
              >
                See what I&apos;ve built
              </a>
              <button
                type="button"
                onClick={() => openBookCall("EdTech / AI System")}
                className="inline-flex cursor-pointer items-center gap-2.5 border border-line bg-surface/80 px-5 py-3 font-mono text-xs uppercase tracking-wider text-text transition-colors hover:border-amber hover:text-amber"
              >
                <span
                  className="inline-block h-3.5 w-[2px] bg-amber"
                  aria-hidden="true"
                />
                <span>Book a call</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <HeroShowcase />
          </div>
        </div>
      </div>
    </header>
  );
}
