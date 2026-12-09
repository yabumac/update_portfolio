"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";

export type ShowcaseSlide = {
  id: string;
  slug: string;
  category: string;
  title: string;
  highlight: string;
  description: string;
  stack: string[];
  image: string;
  liveUrl?: string;
  themeColor: {
    r: number;
    g: number;
    b: number;
    hex: string;
    accentClass: string;
  };
};

export const SLIDES: ShowcaseSlide[] = [
  {
    id: "edtech-portal",
    slug: "portal",
    category: "AI / EDTECH SYSTEMS",
    title: "EdTech Hub — Portal & Bot",
    highlight: "Live in Production",
    description:
      "WhatsApp teacher-training companion with persistent lesson state, Gemini AI Tutor, and a real-time analytics console.",
    stack: ["Python", "FastAPI", "WhatsApp API", "Gemini"],
    image: "/projects/portal-admin.png",
    liveUrl: "https://portal-six-sepia-65.vercel.app/admin",
    themeColor: {
      r: 122,
      g: 92,
      b: 255,
      hex: "#7a5cff",
      accentClass: "text-[#9d7eff]",
    },
  },
  {
    id: "v808-records",
    slug: "v808-records",
    category: "AUDIO & COMMERCE",
    title: "V808 Records — Studio Vault",
    highlight: "Live Storefront • Chapa & Stripe",
    description:
      "Beat licensing storefront, persistent waveform player, Reminisce EP listening room, and 1-on-1 studio booking.",
    stack: ["React 18", "TypeScript", "Supabase", "Chapa"],
    image: "/projects/v808-records.png",
    liveUrl: "https://v808records.vercel.app",
    themeColor: {
      r: 242,
      g: 169,
      b: 59,
      hex: "#f2a93b",
      accentClass: "text-amber",
    },
  },
  {
    id: "orchid-labs",
    slug: "orchid-labs",
    category: "SPATIAL 3D WEB & AI",
    title: "Orchid Labs — 3D Studio",
    highlight: "Live Production • Three.js",
    description:
      "Cognitive engineering flagship featuring a 64-blade WebGL kinetic sculpture, agent sandbox, and Cmd+K navigation.",
    stack: ["React 19", "Three.js", "Tailwind v4", "TypeScript"],
    image: "/projects/orchid-labs.png",
    liveUrl: "https://orchid-labs.vercel.app",
    themeColor: {
      r: 46,
      g: 230,
      b: 200,
      hex: "#2ee6c8",
      accentClass: "text-[#2ee6c8]",
    },
  },
  {
    id: "nard-candles",
    slug: "nard-candles",
    category: "LUXURY E-COMMERCE",
    title: "NARD Candles Storefront",
    highlight: "Live Commerce • Chapa",
    description:
      "Fullstack luxury candle storefront pairing a React SPA with a Laravel Sanctum API and verified Chapa payments.",
    stack: ["React", "Laravel", "Sanctum", "Chapa"],
    image: "/projects/nard-candles.png",
    liveUrl: "https://nard-candles.vercel.app",
    themeColor: {
      r: 224,
      g: 122,
      b: 95,
      hex: "#e07a5f",
      accentClass: "text-[#f08a70]",
    },
  },
];

type ReactiveColorContextType = {
  activeIdx: number;
  setActiveIdx: (idx: number) => void;
  activeSlide: ShowcaseSlide;
  currentColor: ShowcaseSlide["themeColor"];
  nextSlide: () => void;
  prevSlide: () => void;
  isPaused: boolean;
  setIsPaused: (paused: boolean) => void;
  slides: ShowcaseSlide[];
};

const defaultSlide = SLIDES[0];

const ReactiveColorContext = createContext<ReactiveColorContextType>({
  activeIdx: 0,
  setActiveIdx: () => {},
  activeSlide: defaultSlide,
  currentColor: defaultSlide.themeColor,
  nextSlide: () => {},
  prevSlide: () => {},
  isPaused: false,
  setIsPaused: () => {},
  slides: SLIDES,
});

export function ReactiveColorProvider({ children }: { children: React.ReactNode }) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const nextSlide = useCallback(() => {
    setActiveIdx((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const prevSlide = useCallback(() => {
    setActiveIdx((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      nextSlide();
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, nextSlide]);

  const activeSlide = SLIDES[activeIdx] || SLIDES[0];

  return (
    <ReactiveColorContext.Provider
      value={{
        activeIdx,
        setActiveIdx,
        activeSlide,
        currentColor: activeSlide.themeColor,
        nextSlide,
        prevSlide,
        isPaused,
        setIsPaused,
        slides: SLIDES,
      }}
    >
      {children}
    </ReactiveColorContext.Provider>
  );
}

export function useReactiveColor() {
  return useContext(ReactiveColorContext);
}
