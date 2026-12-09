"use client";

import { useEffect, useState, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useReactiveColor } from "../context/ReactiveColorContext";
import { useBookCall } from "../context/BookCallContext";
import ThemeToggle from "./ThemeToggle";
import NavSignalIndicator from "./NavSignalIndicator";

const navLinks = [
  { href: "/systems", label: "systems" },
  { href: "/experience", label: "experience" },
  { href: "/skills", label: "skills" },
  { href: "/contact", label: "contact" },
];

export default function HeroBottomBar() {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const { currentColor } = useReactiveColor();
  const { openBookCall } = useBookCall();
  const { r, g, b } = currentColor;

  const [scrollY, setScrollY] = useState(0);
  const [viewportHeight, setViewportHeight] = useState(800);
  const [collisionFlash, setCollisionFlash] = useState(false);
  const hasCollidedRef = useRef(false);
  const flashTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrollY(y);

      if (pathname === "/") {
        if (y >= 75 && !hasCollidedRef.current) {
          hasCollidedRef.current = true;
          setCollisionFlash(true);
          if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
          flashTimerRef.current = setTimeout(() => {
            setCollisionFlash(false);
          }, 550);
        } else if (y < 45 && hasCollidedRef.current) {
          hasCollidedRef.current = false;
          setCollisionFlash(false);
        }
      } else if (hasCollidedRef.current) {
        hasCollidedRef.current = false;
        setCollisionFlash(false);
      }
    };

    const handleResize = () => {
      setViewportHeight(window.innerHeight || 800);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });
    const initRaf = requestAnimationFrame(() => {
      handleScroll();
      handleResize();
    });

    return () => {
      cancelAnimationFrame(initRaf);
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (flashTimerRef.current) clearTimeout(flashTimerRef.current);
    };
  }, [pathname]);

  const flightProgress = isHome ? Math.min(1, Math.max(0, scrollY / 75)) : 1;
  const isDockedAtTop = !isHome || scrollY >= 75;

  const flightDistance = viewportHeight - 64;
  const flareTranslateY = -flightProgress * flightDistance;
  const flareOpacity = isDockedAtTop ? 0 : Math.max(0, 1 - flightProgress * 1.4);

  return (
    <>
      {/* 1. BOTTOM FLARE (Home top only): shoots up fast on scroll and collides into navbar */}
      {isHome && (
        <aside
          aria-label="Scroll prompt and location"
          style={{
            transform: `translate(-50%, ${flareTranslateY}px)`,
            opacity: flareOpacity,
            pointerEvents: flareOpacity > 0.1 ? "auto" : "none",
          }}
          className="fixed bottom-6 left-1/2 z-40 w-auto select-none transition-transform duration-100 ease-out"
        >
          <a
            href="#systems"
            className="group relative flex items-center gap-3 border border-line bg-surface/90 px-4 py-2 shadow-2xl backdrop-blur-md transition-all duration-300 hover:border-amber"
            style={{
              boxShadow: `0 8px 30px -4px rgba(${r}, ${g}, ${b}, 0.25)`,
            }}
          >
            <div
              aria-hidden="true"
              className="absolute -inset-0.5 opacity-40 blur-sm transition-colors duration-700"
              style={{
                background: `radial-gradient(circle, rgba(${r}, ${g}, ${b}, 0.45), transparent 70%)`,
              }}
            />

            <span className="relative flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-muted group-hover:text-text transition-colors">
              <NavSignalIndicator compact />
              <span>Addis Ababa / remote</span>
            </span>

            <span className="relative text-line font-mono text-xs">|</span>

            <span className="relative flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted group-hover:text-amber transition-colors">
              <span>Scroll to explore</span>
              <svg
                className="h-3 w-3 text-amber transition-transform duration-200 group-hover:translate-y-0.5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                viewBox="0 0 24 24"
                aria-hidden="true"
              >
                <path d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </span>
          </a>
        </aside>
      )}

      {/* 2. BOOM COLLISION IMPACT FLASH */}
      <div
        aria-hidden="true"
        className={`pointer-events-none fixed top-0 inset-x-0 z-50 h-16 transition-opacity duration-500 ease-out ${
          isHome && collisionFlash ? "opacity-100" : "opacity-0"
        }`}
        style={{
          background: `radial-gradient(ellipse 70% 100% at 50% 0%, rgba(${r}, ${g}, ${b}, 0.75), transparent 85%)`,
          filter: "blur(18px)",
        }}
      />

      {/* 3. MINIMAL PERSISTENT STICKY TOP NAVBAR */}
      <nav
        aria-label="Main persistent navigation"
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ease-out ${
          isDockedAtTop
            ? "translate-y-0 opacity-100 pointer-events-auto"
            : "-translate-y-full opacity-0 pointer-events-none"
        }`}
      >
        <div className="relative border-b border-line/70 bg-base/90 backdrop-blur-md transition-colors duration-300">
          <div
            aria-hidden="true"
            className="absolute inset-x-0 bottom-0 h-[1px] opacity-45 transition-colors duration-700"
            style={{
              background: `linear-gradient(to right, transparent, rgba(${r}, ${g}, ${b}, 0.8), transparent)`,
            }}
          />

          <div className="mx-auto flex h-11 max-w-6xl items-center justify-between gap-3 px-4 sm:h-12 sm:px-8">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-mono text-xs tracking-tight text-text hover:text-amber transition-colors"
            >
              <NavSignalIndicator compact />
              <span className="font-semibold">yabsera</span>
            </Link>

            <ul className="flex items-center gap-3 font-mono text-xs text-muted sm:gap-6">
              {navLinks.map((item) => {
                const isActive =
                  pathname === item.href ||
                  (item.href === "/systems" && pathname.startsWith("/projects"));
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className={`transition-colors ${
                        isActive ? "text-amber font-medium" : "hover:text-text"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="flex items-center gap-2 sm:gap-3">
              <button
                type="button"
                onClick={() => openBookCall()}
                className="hidden cursor-pointer border border-line bg-surface/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wider text-amber transition-colors hover:border-amber hover:bg-amber hover:text-base sm:inline-flex"
              >
                Book a call
              </button>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}
