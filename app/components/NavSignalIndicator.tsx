"use client";

import { useEffect, useState } from "react";
import { useReactiveColor } from "../context/ReactiveColorContext";

const WAVE_STATES = [
  [0.35, 0.85, 0.5, 0.95, 0.4],
  [0.75, 0.4, 0.95, 0.45, 0.8],
  [0.45, 0.95, 0.35, 0.75, 0.55],
  [0.9, 0.5, 0.7, 0.35, 0.9],
];

const BINARY_FRAMES = [
  "101101",
  "011010",
  "110100",
  "010111",
  "100110",
  "011101",
];

export default function NavSignalIndicator({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { currentColor } = useReactiveColor();
  const [step, setStep] = useState(0);

  useEffect(() => {
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const interval = setInterval(() => {
      setStep((s) => s + 1);
    }, 340);

    return () => clearInterval(interval);
  }, []);

  const bars = WAVE_STATES[step % WAVE_STATES.length];
  const binary = BINARY_FRAMES[step % BINARY_FRAMES.length];

  return (
    <span
      className="inline-flex items-center gap-2 select-none"
      aria-hidden="true"
    >
      {/* Switching waveform bars (replaces circle dot) */}
      <span className="inline-flex h-3.5 items-end gap-[2px]">
        {bars.slice(0, compact ? 4 : 5).map((heightRatio, idx) => (
          <span
            key={idx}
            className="w-[2px] transition-all duration-300 ease-out"
            style={{
              height: `${Math.round(heightRatio * 100)}%`,
              backgroundColor:
                idx % 2 === 0 ? currentColor.hex : "var(--amber)",
              opacity: 0.7 + heightRatio * 0.3,
            }}
          />
        ))}
      </span>

      {/* Flowing binary number readout */}
      <span
        className="font-mono text-[10px] tracking-[0.14em] tabular-nums transition-colors duration-700"
        style={{ color: currentColor.hex }}
      >
        {compact ? binary.slice(0, 4) : binary}
      </span>
    </span>
  );
}
