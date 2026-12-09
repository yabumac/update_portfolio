"use client";

import { useEffect, useRef, useState } from "react";
import { useReactiveColor } from "../context/ReactiveColorContext";

const HEADLINES = [
  {
    lines: ["4,000+ leaders", "use what I", "built."],
  },
  {
    lines: ["60+ modules", "shipped to", "scale."],
  },
  {
    lines: ["Applied AI", "shipped for", "impact."],
  },
  {
    lines: ["Full systems", "built end", "to end."],
  },
];

const COD_CIPHERS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&<>/_[]$";

export default function HeroHeadline() {
  const { activeIdx, currentColor } = useReactiveColor();
  const { r, g, b, hex } = currentColor;

  const targetHeadline = HEADLINES[activeIdx % HEADLINES.length];
  const [displayedLines, setDisplayedLines] = useState<string[]>(targetHeadline.lines);
  const [activeCursorPos, setActiveCursorPos] = useState<{ line: number; col: number } | null>(null);
  const [isGlitching, setIsGlitching] = useState(false);
  const animRef = useRef<number>(0);
  const hasMountedRef = useRef(false);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const lines = targetHeadline.lines;

    // On initial mount, show the first headline immediately with zero blank flash
    if (!hasMountedRef.current) {
      hasMountedRef.current = true;
      animRef.current = requestAnimationFrame(() => {
        setDisplayedLines(lines);
        setActiveCursorPos(null);
      });
      return () => cancelAnimationFrame(animRef.current);
    }

    if (prefersReduced) {
      animRef.current = requestAnimationFrame(() => {
        setDisplayedLines(lines);
        setActiveCursorPos(null);
      });
      return () => cancelAnimationFrame(animRef.current);
    }

    const totalChars = lines.reduce((acc, l) => acc + l.length, 0);
    const startTime = performance.now();
    const duration = 950;
    let glitchTimer: ReturnType<typeof setTimeout> | null = null;

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / duration);
      const currentGlobalChar = Math.floor(progress * (totalChars + 2));

      let charCounter = 0;
      let activeLine = -1;
      let activeCol = -1;

      const nextLines = lines.map((line, lineIdx) => {
        let result = "";
        for (let c = 0; c < line.length; c++) {
          const targetChar = line[c];
          const globalIdx = charCounter;
          charCounter++;

          if (targetChar === " ") {
            result += " ";
            continue;
          }

          if (globalIdx < currentGlobalChar) {
            result += targetChar;
          } else if (globalIdx === currentGlobalChar || globalIdx === currentGlobalChar + 1) {
            activeLine = lineIdx;
            activeCol = c;
            const randCipher = COD_CIPHERS[Math.floor((now / 35 + globalIdx * 7) % COD_CIPHERS.length)];
            result += randCipher;
          } else {
            result += "";
          }
        }
        return result;
      });

      setDisplayedLines(nextLines);
      if (activeLine >= 0) {
        setActiveCursorPos({ line: activeLine, col: activeCol });
      }

      if (progress < 1) {
        animRef.current = requestAnimationFrame(frame);
      } else {
        setDisplayedLines(lines);
        setActiveCursorPos(null);
        setIsGlitching(true);
        glitchTimer = setTimeout(() => {
          setIsGlitching(false);
        }, 280);
      }
    };

    animRef.current = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(animRef.current);
      if (glitchTimer) clearTimeout(glitchTimer);
    };
  }, [activeIdx, targetHeadline]);

  const line0 = displayedLines[0] || "";
  const firstChar = line0.charAt(0);
  const restOfLine0 = line0.slice(1);

  const secondaryColor =
    activeIdx === 0
      ? "#f2a93b"
      : activeIdx === 1
      ? "#ff8a50"
      : activeIdx === 2
      ? "#7a5cff"
      : "#f2a93b";

  return (
    <div className="relative h-[155px] sm:h-[185px] lg:h-[215px] w-full select-none overflow-visible">
      <h1
        className={`font-display text-5xl font-bold leading-[0.95] tracking-tight text-text sm:text-6xl lg:text-7xl h-full flex flex-col justify-between whitespace-nowrap text-left ${
          isGlitching ? "cod-glitch-active" : ""
        }`}
        aria-label={targetHeadline.lines.join(" ")}
      >
        <div className="h-[48px] sm:h-[58px] lg:h-[68px] flex items-center text-left">
          {firstChar && (
            <span
              className="inline-block transition-all duration-1000 ease-out font-display mr-0.5"
              style={{
                backgroundImage: `linear-gradient(135deg, ${hex}, ${secondaryColor}, #ffffff)`,
                backgroundSize: "220% 220%",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                filter: `drop-shadow(0 0 16px rgba(${r}, ${g}, ${b}, 0.45))`,
                animation: "dreamy-flow 5s ease-in-out infinite alternate",
              }}
            >
              {firstChar}
            </span>
          )}
          <span>{restOfLine0}</span>
          {activeCursorPos?.line === 0 && (
            <span
              className="inline-block h-[0.75em] w-[0.35em] ml-1 align-baseline transition-colors"
              style={{ backgroundColor: hex, boxShadow: `0 0 8px ${hex}` }}
            />
          )}
        </div>

        <div className="h-[48px] sm:h-[58px] lg:h-[68px] flex items-center text-left">
          <span>{displayedLines[1] || ""}</span>
          {activeCursorPos?.line === 1 && (
            <span
              className="inline-block h-[0.75em] w-[0.35em] ml-1 align-baseline transition-colors"
              style={{ backgroundColor: hex, boxShadow: `0 0 8px ${hex}` }}
            />
          )}
        </div>

        <div className="h-[48px] sm:h-[58px] lg:h-[68px] flex items-center text-left">
          <span>{displayedLines[2] || ""}</span>
          {activeCursorPos?.line === 2 && (
            <span
              className="inline-block h-[0.75em] w-[0.35em] ml-1 align-baseline transition-colors"
              style={{ backgroundColor: hex, boxShadow: `0 0 8px ${hex}` }}
            />
          )}
        </div>
      </h1>
    </div>
  );
}
