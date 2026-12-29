"use client";

import React from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import BrutalButton from "./BrutalButton";
import Sticker from "./Sticker";
import TrainMe from "./TrainMe";

function Burst() {
  return (
    <div className="relative w-28 h-28">
      <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full" aria-hidden="true">
        <polygon
          points={Array.from({ length: 32 }, (_, i) => {
            const r = i % 2 ? 48 : 58;
            const a = (i / 32) * Math.PI * 2;
            return `${(60 + Math.cos(a) * r).toFixed(1)},${(60 + Math.sin(a) * r).toFixed(1)}`;
          }).join(" ")}
          fill="#635BFF"
          stroke="#111111"
          strokeWidth="3"
        />
      </svg>
      <svg viewBox="0 0 120 120" className="spin-slow absolute inset-0 w-full h-full" aria-hidden="true">
        <defs>
          <path id="burst-ring" d="M 60 60 m -36 0 a 36 36 0 1 1 72 0 a 36 36 0 1 1 -72 0" />
        </defs>
        <text fontFamily="var(--font-space-mono), monospace" fontSize="13" fontWeight="bold" fill="#FFFFFF">
          <textPath href="#burst-ring" textLength="222">CSE × AI/ML × DATA ×</textPath>
        </text>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-3xl" aria-hidden="true">⚡</span>
    </div>
  );
}

export default function Hero() {
  const { scrollY } = useScroll();
  const reduced = useReducedMotion();
  const distance = reduced ? 0 : 1;
  const topY = useTransform(scrollY, [0, 500], [0, -26 * distance]);
  const midX = useTransform(scrollY, [0, 500], [0, 34 * distance]);
  const lowY = useTransform(scrollY, [0, 500], [0, 14 * distance]);

  return (
    <section className="pt-2 md:pt-6">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        <div className="lg:col-span-7 relative">
          {/* Sized from this column, so the longest word always fits beside the demo */}
          <div className="@container">
            <h1 className="text-[length:min(17cqw,124px)] font-extrabold text-fg uppercase tracking-tighter leading-[0.88]">
              <motion.span style={{ y: topY }} className="inline-block">I BUILD</motion.span>
              <br />
              <motion.span style={{ x: midX }} className="inline-block my-2">
                <span className="inline-block bg-grape text-white px-3 md:px-4 pt-1.5 pb-1 border-3 border-line rounded-xl shadow-[8px_8px_0_#FFD600] transition-transform duration-200 hover:-rotate-1">
                  INTELLIGENT
                </span>
              </motion.span>
              <br />
              <motion.span style={{ y: lowY }} className="inline-block">SYSTEMS.</motion.span>
            </h1>
          </div>

          <Sticker rotate={10} className="hidden sm:block right-0 lg:right-2 xl:right-6 top-0 lg:-top-3">
            <Burst />
          </Sticker>

          <div className="mt-8 flex items-center gap-5 sm:gap-6">
            <div className="relative shrink-0 w-24 h-24 sm:w-28 sm:h-28">
              <div className="absolute inset-0 bg-sun rounded-full translate-x-2 translate-y-2 border-3 border-line" />
              <Image src="/partha.jpg" alt="Partha" fill priority sizes="112px" className="object-cover rounded-full border-3 border-line" />
            </div>
            <p className="text-lg sm:text-xl font-medium text-mute max-w-[42ch] leading-relaxed">
              <strong className="text-fg font-extrabold">Hi, I&apos;m Partha.</strong> Computer Science & Engineering
              student exploring machine learning, data science and software engineering through real-world projects.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-4 mt-8">
            <BrutalButton href="/work" variant="yellow" size="lg">VIEW MY WORK</BrutalButton>
            <BrutalButton href="https://github.com/Partha-zzz" variant="white" size="lg" external icon>GITHUB</BrutalButton>
          </div>
        </div>

        <div className="lg:col-span-5 relative">
          <TrainMe />
          <p className="mt-6 font-medium text-mute leading-relaxed">
            <strong className="text-fg">That is a real neural network</strong>, learning in your browser right now.
            Click the grid to add points and watch it change its mind.
          </p>
        </div>
      </div>
    </section>
  );
}
