"use client";

import { useReactiveColor } from "../context/ReactiveColorContext";

const BAR_PROFILES = [
  { duration: "3.2s", delay: "0s" },
  { duration: "3.9s", delay: "-1.2s" },
  { duration: "3.5s", delay: "-2.4s" },
  { duration: "4.2s", delay: "-0.8s" },
  { duration: "3.7s", delay: "-1.9s" },
];

const BINARY_FRAMES = ["101101", "011010", "110100", "010111"];

export default function NavSignalIndicator({
  compact = false,
}: {
  compact?: boolean;
}) {
  const { activeIdx, currentColor } = useReactiveColor();
  const binary = BINARY_FRAMES[activeIdx % BINARY_FRAMES.length];
  const visibleBars = compact ? BAR_PROFILES.slice(0, 4) : BAR_PROFILES;

  return (
    <span
      className="inline-flex items-center gap-2 select-none"
      aria-hidden="true"
    >
      {/* Smooth slow-motion breathing waveform bars */}
      <span className="inline-flex h-3.5 items-end gap-[2px]">
        {visibleBars.map((bar, idx) => (
          <span
            key={idx}
            className="nav-wave-bar h-full w-[2px] transition-colors duration-1000 ease-out"
            style={{
              backgroundColor:
                idx % 2 === 0 ? currentColor.hex : "var(--amber)",
              animationDuration: bar.duration,
              animationDelay: bar.delay,
            }}
          />
        ))}
      </span>

      {/* Calm steady binary readout synced slowly to active showcase */}
      <span
        className="font-mono text-[10px] tracking-[0.14em] tabular-nums opacity-75 transition-colors duration-1000 ease-out"
        style={{ color: currentColor.hex }}
      >
        {compact ? binary.slice(0, 4) : binary}
      </span>
    </span>
  );
}
