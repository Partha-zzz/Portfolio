"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { Credential, CREDENTIALS } from "../data/credentials";
import BrutalButton from "./BrutalButton";
import CredentialLightbox from "./CredentialLightbox";
import SectionHeading from "./SectionHeading";

const FEATURED = [
  "nasa-space-apps-2026",
  "ai-skills-house",
  "ai-fluency-anthropic",
  "ultimate-job-ready-data-science-course",
]
  .map((id) => CREDENTIALS.find((c) => c.id === id))
  .filter((c): c is Credential => Boolean(c));

const REST = [
  { rotate: -1.5, x: 0, y: 0 },
  { rotate: 3, x: 16, y: 12 },
  { rotate: -4, x: -12, y: 22 },
  { rotate: 6, x: 24, y: 30 },
];

/** A pile of certificates: throw the top one aside to reach the next. */
export default function FeaturedCredentials() {
  const [top, setTop] = useState(0);
  const [openId, setOpenId] = useState<string | null>(null);
  const reduced = useReducedMotion();
  const count = FEATURED.length;
  const current = FEATURED[top];
  const move = (step: number) => setTop((t) => (t + step + count) % count);

  return (
    <section id="credentials" className="scroll-mt-24">
      <SectionHeading
        number="05"
        title="FEATURED CREDENTIALS."
        subtitle="Throw the top certificate aside to see the next one, or open it full size."
        badge="CERTIFICATE PREVIEW"
        badgeColor="purple"
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-7 relative aspect-[4/3] w-[92%] mx-auto lg:mx-0 mb-8 lg:mb-6">
          {FEATURED.map((cred, i) => {
            const depth = (i - top + count) % count;
            const isTop = depth === 0;
            return (
              <motion.div
                key={cred.id}
                drag={isTop ? "x" : false}
                dragSnapToOrigin
                dragElastic={0.9}
                dragConstraints={{ left: 0, right: 0 }}
                onDragEnd={(_, info) => {
                  if (Math.abs(info.offset.x) > 90 || Math.abs(info.velocity.x) > 500) move(1);
                }}
                initial={false}
                animate={{ ...REST[depth % REST.length], scale: 1 - depth * 0.02 }}
                whileDrag={{ rotate: 5, scale: 1.02 }}
                transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 260, damping: 24 }}
                style={{ zIndex: count - depth }}
                aria-hidden={!isTop}
                data-cursor={isTop ? "← THROW →" : undefined}
                className={`absolute inset-0 bg-paper border-3 border-line rounded-xl p-3 pb-12 sm:pb-14 brutal-shadow [touch-action:pan-y] ${isTop ? "cursor-grab active:cursor-grabbing" : ""}`}
              >
                <div className="relative w-full h-full bg-ink border-2 border-line rounded-md overflow-hidden">
                  <Image src={cred.image} alt={isTop ? `${cred.title} certificate` : ""} fill draggable={false} sizes="(max-width: 1024px) 92vw, 660px" className="object-contain pointer-events-none select-none" />
                </div>
                <div className="absolute inset-x-4 bottom-0 h-12 sm:h-14 flex items-center justify-between gap-3 font-mono text-[11px] sm:text-xs font-bold text-fg">
                  <span className="truncate">{cred.organization}</span>
                  <span className="shrink-0">{cred.date}</span>
                </div>
                <div aria-hidden="true" className="absolute -top-3 left-1/2 -translate-x-1/2 w-24 h-6 bg-[#FFD600] border-2 border-ink rotate-[-2deg]" />
              </motion.div>
            );
          })}
        </div>

        <div className="lg:col-span-5 space-y-5">
          <div aria-live="polite" className="space-y-5">
            <div className="flex flex-wrap gap-2 font-mono text-xs font-bold">
              <span className="bg-grape text-white border-2 border-line rounded px-2.5 py-1">{current.type}</span>
              {current.badge && <span className="bg-sun text-ink border-2 border-line rounded px-2.5 py-1">{current.badge}</span>}
            </div>
            <h3 className="text-3xl md:text-4xl font-extrabold uppercase tracking-tight leading-[1.02] text-fg text-balance">{current.title}</h3>
            <p className="font-medium text-mute leading-relaxed max-w-[52ch]">{current.description}</p>
          </div>
          <div className="flex items-center gap-3 pt-1">
            <button type="button" onClick={() => move(-1)} aria-label="Previous credential" className="brutal-btn rounded-md bg-paper text-fg p-3"><ArrowLeft className="w-5 h-5 stroke-[3]" /></button>
            <button type="button" onClick={() => move(1)} aria-label="Next credential" className="brutal-btn rounded-md bg-paper text-fg p-3"><ArrowRight className="w-5 h-5 stroke-[3]" /></button>
            <span className="font-mono text-sm font-bold text-fg tabular-nums px-1">{top + 1} / {count}</span>
            <button type="button" onClick={() => setOpenId(current.id)} className="brutal-btn rounded-md bg-sun text-ink font-bold px-4 py-2.5 flex items-center gap-2">
              <Maximize2 className="w-4 h-4 stroke-[3]" /> OPEN
            </button>
          </div>
          <div className="pt-5 border-t-3 border-line">
            <BrutalButton href="/certifications" variant="black" icon>
              SEE ALL {CREDENTIALS.length} CERTIFICATES
            </BrutalButton>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {openId && <CredentialLightbox items={FEATURED} activeId={openId} onChange={setOpenId} onClose={() => setOpenId(null)} />}
      </AnimatePresence>
    </section>
  );
}
