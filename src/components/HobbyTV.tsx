"use client";

import React, { useEffect, useRef, useState } from "react";

const INK = "#111111";
const SUN = "#FFD600";
const GRAPE = "#635BFF";
const CREAM = "#F7F7F2";

interface Channel {
  short: string;
  kicker: string;
  title: string;
  text: string;
  tags?: string[];
  bg: string;
  art: React.ReactNode;
}

const CHANNELS: Channel[] = [
  {
    short: "ANIME",
    kicker: "MEDIA & ART",
    title: "WATCHING ANIME",
    text: "I enjoy watching anime and exploring different genres, stories, characters and visual storytelling.",
    bg: SUN,
    art: (
      <>
        {Array.from({ length: 28 }, (_, i) => {
          const a = (i / 28) * Math.PI * 2;
          const x = (r: number) => (240 + Math.cos(a) * r).toFixed(1);
          const y = (r: number) => (110 + Math.sin(a) * r).toFixed(1);
          return <path key={i} d={`M ${x(i % 2 ? 128 : 146)} ${y(i % 2 ? 128 : 146)} L ${x(330)} ${y(330)}`} stroke={INK} strokeWidth={i % 3 ? 5 : 11} />;
        })}
        {[182, 298].map((cx) => (
          <g key={cx}>
            <ellipse cx={cx} cy="116" rx="40" ry="54" fill={CREAM} stroke={INK} strokeWidth="5" />
            <ellipse cx={cx} cy="124" rx="25" ry="38" fill={GRAPE} stroke={INK} strokeWidth="4" />
            <ellipse cx={cx} cy="130" rx="11" ry="19" fill={INK} />
            <circle cx={cx - 9} cy="104" r="9" fill={CREAM} />
            <path d={`M ${cx - 46} 82 Q ${cx} 46 ${cx + 46} 82`} stroke={INK} strokeWidth="11" fill="none" />
          </g>
        ))}
      </>
    ),
  },
  {
    short: "NOVELS",
    kicker: "LITERATURE & FICTION",
    title: "READING NOVELS",
    text: "I enjoy reading novels and fiction. 15+ novels read this year.",
    bg: GRAPE,
    art: (
      <>
        {[
          [92, 176, 210, 34, SUN],
          [112, 142, 190, 34, CREAM],
          [84, 104, 200, 38, INK],
          [118, 72, 172, 32, SUN],
        ].map(([x, y, w, h, fill]) => (
          <g key={y}>
            <rect x={x} y={y} width={w} height={h} fill={String(fill)} stroke={INK} strokeWidth="5" />
            <path d={`M ${Number(x) + 22} ${y} v ${h} M ${Number(x) + 34} ${y} v ${h}`} stroke={fill === INK ? CREAM : INK} strokeWidth="4" />
          </g>
        ))}
        <circle cx="374" cy="112" r="62" fill={INK} transform="translate(6 6)" />
        <circle cx="374" cy="112" r="62" fill={SUN} stroke={INK} strokeWidth="5" />
        <text x="374" y="130" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="52" fill={INK}>15+</text>
      </>
    ),
  },
  {
    short: "SERIES",
    kicker: "CINEMA & DRAMA",
    title: "WATCHING SERIES & MOVIES",
    text: "I enjoy watching series and movies, especially when the storytelling, characters or ideas give me something interesting to think about.",
    bg: "#D9D9D4",
    art: (
      <>
        <rect x="130" y="86" width="220" height="124" fill={INK} transform="translate(8 8)" />
        <rect x="130" y="86" width="220" height="124" fill={CREAM} stroke={INK} strokeWidth="5" />
        <g transform="rotate(-9 130 84)">
          <rect x="130" y="50" width="220" height="34" fill={INK} stroke={INK} strokeWidth="5" />
          {[146, 194, 242, 290].map((x) => <polygon key={x} points={`${x},84 ${x + 24},84 ${x + 40},50 ${x + 16},50`} fill={SUN} />)}
        </g>
        <path d="M 130 126 H 350 M 214 126 V 210 M 276 126 V 210" stroke={INK} strokeWidth="4" />
        <text x="240" y="115" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="20" fill={INK}>SCENE 03</text>
        <polygon points="230,150 230,188 262,169" fill={GRAPE} stroke={INK} strokeWidth="4" />
      </>
    ),
  },
  {
    short: "RESEARCH",
    kicker: "DEEP DIVES",
    title: "RESEARCHING RANDOM THINGS",
    text: "I have a habit of researching things that catch my attention, driven by curiosity and continuous learning across diverse domains.",
    tags: ["TECH", "NON-TECH"],
    bg: SUN,
    art: (
      <>
        <g stroke={INK} strokeWidth="5">
          <path d="M 70 60 L 170 120 L 92 184 M 170 120 L 390 52 M 170 120 L 420 150 L 390 52" fill="none" />
          <rect x="50" y="42" width="40" height="36" fill={CREAM} />
          <rect x="72" y="166" width="40" height="36" fill={GRAPE} />
          <rect x="370" y="34" width="40" height="36" fill={GRAPE} />
          <rect x="402" y="132" width="40" height="36" fill={CREAM} />
        </g>
        <path d="M 274 158 L 330 212" stroke={INK} strokeWidth="24" strokeLinecap="round" />
        <circle cx="228" cy="112" r="64" fill={CREAM} stroke={INK} strokeWidth="13" />
        <text x="228" y="136" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="70" fill={INK}>?</text>
      </>
    ),
  },
  {
    short: "MIND",
    kicker: "HUMAN BEHAVIOR & THOUGHT",
    title: "PHILOSOPHY & PSYCHOLOGY",
    text: "I have a strong interest in philosophy and psychology. I enjoy exploring fundamental questions around human behavior, thought, consciousness, relationships, meaning, and how people perceive the world.",
    tags: ["HUMAN BEHAVIOR", "CONSCIOUSNESS", "RELATIONSHIPS", "PERCEPTION"],
    bg: GRAPE,
    art: (
      <>
        <path d="M 176 222 V 180 C 136 160 126 74 188 42 C 252 12 324 46 322 108 L 344 142 L 320 150 V 178 Q 318 190 300 188 L 276 186 V 222 Z" fill={INK} transform="translate(8 6)" />
        <path d="M 176 222 V 180 C 136 160 126 74 188 42 C 252 12 324 46 322 108 L 344 142 L 320 150 V 178 Q 318 190 300 188 L 276 186 V 222 Z" fill={CREAM} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
        <path d="M 230 104 c 0 -12 18 -12 18 2 c 0 22 -38 22 -38 -4 c 0 -34 60 -34 60 6 c 0 44 -84 44 -84 -8" fill="none" stroke={GRAPE} strokeWidth="9" strokeLinecap="round" />
        <circle cx="398" cy="66" r="20" fill={SUN} stroke={INK} strokeWidth="5" />
        <circle cx="82" cy="150" r="13" fill={SUN} stroke={INK} strokeWidth="5" />
      </>
    ),
  },
];

/** Interests, broadcast on an old television. Turn the dial or press a channel. */
export default function HobbyTV() {
  const [channel, setChannel] = useState(0);
  const [tuning, setTuning] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const tune = (i: number) => {
    setChannel((i + CHANNELS.length) % CHANNELS.length);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setTuning(true);
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setTuning(false), 320);
  };

  const c = CHANNELS[channel];

  return (
    <div className="pt-20 md:pt-24 relative">
      <svg viewBox="0 0 300 100" className="absolute top-0 left-1/2 -translate-x-1/2 w-60 md:w-72 text-line" aria-hidden="true">
        <path d="M 150 98 L 60 10 M 150 98 L 252 22" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
        <circle cx="60" cy="10" r="9" fill={SUN} stroke="currentColor" strokeWidth="4" />
        <circle cx="252" cy="22" r="9" fill={GRAPE} stroke="currentColor" strokeWidth="4" />
        <path d="M 112 100 A 38 26 0 0 1 188 100 Z" fill="currentColor" />
      </svg>

      <div className="on-ink bg-ink border-3 border-line rounded-[28px] p-4 md:p-6 shadow-[12px_12px_0_#FFD600] grid lg:grid-cols-[1fr_220px] gap-5 md:gap-6">
        {/* Screen */}
        <div className="relative rounded-2xl overflow-hidden border-4 border-white bg-white text-ink">
          <svg viewBox="0 0 480 220" preserveAspectRatio="xMidYMid slice" className="block w-full h-52 sm:h-72 md:h-80 border-b-4 border-ink" style={{ backgroundColor: c.bg }} aria-hidden="true">
            {c.art}
          </svg>
          <div aria-live="polite" className="p-5 md:p-7 min-h-[230px] md:min-h-[200px]">
            <p className="font-mono text-xs font-bold text-[#4B44D6]">CH {channel + 1} / {c.kicker}</p>
            <h3 className="mt-1.5 text-2xl md:text-4xl font-extrabold tracking-tight leading-none text-balance">{c.title}</h3>
            <p className="mt-3 font-medium leading-relaxed max-w-[66ch]">{c.text}</p>
            {c.tags && (
              <ul className="mt-4 flex flex-wrap gap-2">
                {c.tags.map((tag) => <li key={tag} className="font-mono text-[11px] font-bold px-2 py-1 border-2 border-ink rounded bg-[#F7F7F2]">{tag}</li>)}
              </ul>
            )}
          </div>
          {tuning && <div className="absolute inset-0 tv-static" aria-hidden="true" />}
        </div>

        {/* Controls */}
        <div className="flex lg:flex-col items-center gap-4 lg:gap-5">
          <button
            type="button"
            onClick={() => tune(channel + 1)}
            data-cursor="TURN"
            aria-label="Next channel"
            className="relative shrink-0 w-20 h-20 lg:w-32 lg:h-32 rounded-full bg-[#D9D9D4] border-4 border-white transition-transform duration-300 ease-out active:scale-95"
            style={{ transform: `rotate(${channel * 60 - 120}deg)` }}
          >
            <span className="absolute left-1/2 top-1.5 -translate-x-1/2 w-3 h-1/2 bg-ink rounded-full" />
          </button>
          <div className="flex-1 w-full grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-1 gap-2">
            {CHANNELS.map((ch, i) => (
              <button
                key={ch.short}
                type="button"
                onClick={() => tune(i)}
                aria-pressed={i === channel}
                className={`text-left font-mono text-xs sm:text-sm font-bold px-3 py-2 rounded-lg border-2 transition-colors ${i === channel ? "bg-[#FFD600] text-ink border-[#FFD600]" : "text-white border-white/50 hover:bg-white hover:text-ink"}`}
              >
                {i + 1} {ch.short}
              </button>
            ))}
          </div>
          <div aria-hidden="true" className="hidden lg:grid gap-1.5 w-full mt-auto">
            {Array.from({ length: 6 }, (_, i) => <span key={i} className="h-1.5 rounded-full bg-[#3A3A3A]" />)}
          </div>
        </div>
      </div>
    </div>
  );
}
