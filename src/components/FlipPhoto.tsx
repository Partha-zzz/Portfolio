"use client";

import React, { useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";

const FACTS = [
  ["NAME", "Partha Sarathi Sarkar"],
  ["STUDYING", "Computer Science & Engineering"],
  ["INTO", "Machine learning, data science"],
  ["ALSO", "Anime, novels, philosophy"],
  ["HANDLE", "@Partha-zzz"],
];

/** Polaroid that flips over to its handwritten side. */
export default function FlipPhoto() {
  const [flipped, setFlipped] = useState(false);
  const reduced = useReducedMotion();
  const face = "absolute inset-0 border-3 border-line rounded-2xl [backface-visibility:hidden] brutal-shadow-lg";

  return (
    <div className="relative max-w-md mx-auto w-full rotate-[-2deg] hover:rotate-0 transition-transform duration-300">
      <button
        type="button"
        onClick={() => setFlipped((f) => !f)}
        aria-pressed={flipped}
        aria-label={flipped ? "Turn the photo back over" : "Turn the photo over to read facts about Partha"}
        data-cursor="FLIP"
        className="block w-full aspect-[4/5] text-left [perspective:1400px]"
      >
        <motion.span
          className="relative block w-full h-full [transform-style:preserve-3d]"
          initial={false}
          animate={{ rotateY: flipped ? 180 : 0 }}
          transition={reduced ? { duration: 0 } : { type: "spring", stiffness: 140, damping: 17 }}
        >
          <span className={`${face} bg-paper p-4 flex flex-col gap-3`}>
            <span className="relative flex-1 border-3 border-line rounded-xl overflow-hidden bg-sun">
              <Image src="/partha.jpg" alt="" fill priority sizes="(max-width: 768px) 100vw, 420px" className="object-cover" />
            </span>
            <span className="flex items-center justify-between gap-3 text-fg">
              <span className="font-extrabold text-lg">PARTHA S. SARKAR</span>
              <span className="font-mono text-xs font-bold bg-sun text-ink border-2 border-line rounded px-2 py-1">FLIP ME ↻</span>
            </span>
          </span>
          <span className={`${face} bg-sun text-ink p-7 flex flex-col justify-between [transform:rotateY(180deg)]`}>
            <span className="font-extrabold text-4xl tracking-tight leading-none">ON THE<br />BACK</span>
            <span className="block divide-y-2 divide-ink border-y-2 border-ink">
              {FACTS.map(([label, value]) => (
                <span key={label} className="block py-2.5">
                  <span className="block font-mono text-[11px] font-bold">{label}</span>
                  <span className="block font-bold text-lg leading-tight">{value}</span>
                </span>
              ))}
            </span>
          </span>
        </motion.span>
      </button>
      <div aria-hidden="true" className="absolute -top-3 left-1/2 -translate-x-1/2 w-28 h-7 bg-[#635BFF] border-2 border-ink rotate-[-3deg]" />
    </div>
  );
}
