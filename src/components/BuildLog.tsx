"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { BUILD_LOGS } from "../data/buildLogs";
import { LAB_ITEMS } from "../data/lab";
import { PROJECTS } from "../data/projects";
import SectionHeading from "./SectionHeading";

function linkFor(id: string) {
  const project = PROJECTS.find((p) => p.slug === id || `${p.slug}-projects` === id);
  if (project) return `/projects/${project.slug}`;
  const lab = LAB_ITEMS.find((l) => (l.slug || l.id) === id);
  return lab ? `/lab/${lab.slug || lab.id}` : null;
}

/** Pick a milestone and the machine prints its receipt. */
export default function BuildLog() {
  const [activeId, setActiveId] = useState(BUILD_LOGS[0].id);
  const [copies, setCopies] = useState(0);
  const printerRef = useRef<HTMLDivElement>(null);
  const inView = useInView(printerRef, { once: true, amount: 0.2 });
  const reduced = useReducedMotion();
  const log = BUILD_LOGS.find((l) => l.id === activeId) ?? BUILD_LOGS[0];
  const href = linkFor(log.id);

  const print = (id: string) => {
    setActiveId(id);
    setCopies((c) => c + 1);
  };

  return (
    <section id="timeline" className="scroll-mt-24 full-bleed bg-sun border-y-3 border-line py-16 md:py-24">
      <SectionHeading
        number="07"
        title="BUILD LOG."
        subtitle="Real code milestones, ML pipelines and project releases. Pick one to print its receipt."
        badge="TIMELINE"
        badgeColor="white"
        tone="sun"
      />

      <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Milestone picker */}
        <ol className="lg:col-span-7 border-3 border-ink rounded-2xl overflow-hidden bg-paper divide-y-3 divide-line shadow-[7px_7px_0_#111111]">
          {BUILD_LOGS.map((entry) => {
            const active = entry.id === activeId;
            return (
              <li key={entry.id}>
                <button
                  type="button"
                  onClick={() => print(entry.id)}
                  aria-pressed={active}
                  data-cursor="PRINT"
                  className={`w-full text-left px-5 py-4 md:py-5 flex items-center gap-4 md:gap-6 transition-colors ${active ? "bg-ink text-white" : "text-fg hover:bg-grape hover:text-white"}`}
                >
                  <span className={`font-mono text-xl md:text-2xl font-bold ${active ? "text-[#FFD600]" : ""}`}>{entry.logNumber.replace("BUILD LOG ", "")}</span>
                  <span className="min-w-0 flex-1">
                    <span className="block font-extrabold uppercase text-base md:text-xl tracking-tight leading-tight">{entry.project}</span>
                    <span className="block font-mono text-xs font-bold opacity-80 mt-1">{entry.role}</span>
                  </span>
                  <span className="hidden sm:block font-mono text-xs font-bold shrink-0">{entry.date}</span>
                </button>
              </li>
            );
          })}
        </ol>

        {/* Printer */}
        <div ref={printerRef} className="lg:col-span-5 max-w-md w-full mx-auto">
          <div className="relative z-10 bg-ink rounded-2xl px-5 pt-5 pb-4 shadow-[7px_7px_0_#635BFF] border-3 border-ink">
            <div className="flex items-center justify-between font-mono text-xs font-bold text-white">
              <span>PARTHA PRINT 80MM</span>
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#FFD600]" /> READY
              </span>
            </div>
            <div className="mt-4 h-3 rounded-full bg-[#333333] border-2 border-[#555555]" />
          </div>

          <div className="mx-5 -mt-6 pt-1 overflow-hidden min-h-[520px]">
            <motion.div
              key={`${activeId}-${copies}`}
              initial={reduced ? false : { y: "-100%" }}
              animate={inView || reduced ? { y: "0%" } : undefined}
              transition={{ duration: 1.1, ease: (t: number) => Math.floor(t * 16) / 16 }}
              className="receipt bg-white text-ink font-mono px-6 pt-10 pb-9"
              aria-live="polite"
            >
              <p className="text-center font-bold text-xl">{log.logNumber}</p>
              <p className="text-center text-xs font-bold mt-1">{log.date}</p>
              <hr className="border-t-2 border-dashed border-ink my-4" />
              <p className="font-bold text-lg leading-tight">{log.project}</p>
              <p className="text-xs font-bold text-[#4B44D6] mt-1">{log.role}</p>
              <p className="text-[13px] leading-relaxed mt-3">{log.summary}</p>
              <hr className="border-t-2 border-dashed border-ink my-4" />
              <ul className="text-sm font-bold space-y-1">
                {log.stack.map((item) => (
                  <li key={item} className="flex justify-between gap-3">
                    <span>{item}</span>
                    <span>x1</span>
                  </li>
                ))}
              </ul>
              <div className="flex justify-between text-base font-bold border-t-2 border-ink mt-3 pt-2">
                <span>TOTAL ITEMS</span>
                <span>{log.stack.length}</span>
              </div>
              <div className="barcode h-12 mt-5" aria-hidden="true" />
              {href && (
                <Link href={href} className="block text-center text-sm font-bold mt-4 underline decoration-2 underline-offset-4 hover:bg-[#FFD600]">
                  SEE WHAT WAS BUILT →
                </Link>
              )}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
