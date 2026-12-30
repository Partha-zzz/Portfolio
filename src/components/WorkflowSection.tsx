"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Cpu, Database, Layout, Play } from "lucide-react";
import SectionHeading from "./SectionHeading";

const STAGES = [
  {
    step: "01",
    name: "DATA",
    icon: Database,
    accent: "bg-[#FFD600] text-[#111111]",
    description: "Extracting, cleaning, and exploring complex datasets to uncover patterns.",
    tools: ["Python", "Pandas", "NumPy", "SQL", "Matplotlib"],
    log: "raw rows in, clean table out",
  },
  {
    step: "02",
    name: "MODEL",
    icon: Cpu,
    accent: "bg-[#635BFF] text-white",
    description: "Architecting, training, and evaluating predictive intelligent models.",
    tools: ["Scikit-learn", "TensorFlow", "Computer Vision", "Deep Learning"],
    log: "clean table in, trained model out",
  },
  {
    step: "03",
    name: "PRODUCT",
    icon: Layout,
    accent: "bg-[#111111] text-[#FFD600]",
    description: "Building production web interfaces and deploying functional user products.",
    tools: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Git & GitHub"],
    log: "trained model in, usable software out",
  },
];

const STATION = ["16.66%", "50%", "83.33%"];
const STAGE_MS = 1300;

/** The thing on the belt: scattered dots, then a network, then an app window. */
function Cargo({ stage }: { stage: number }) {
  return (
    <svg viewBox="0 0 96 80" className="w-24 h-20" aria-hidden="true">
      <rect x="6" y="6" width="88" height="72" fill="#111111" />
      <rect x="2" y="2" width="88" height="72" fill={["#FFFFFF", "#FFD600", "#635BFF"][stage]} stroke="#111111" strokeWidth="4" />
      {stage === 0 &&
        [[16, 18], [38, 12], [64, 22], [24, 42], [50, 36], [74, 46], [14, 58], [42, 58], [66, 62]].map(([x, y], i) => (
          <rect key={i} x={x} y={y} width="8" height="8" fill={i % 3 ? "#111111" : "#635BFF"} transform={`rotate(${i * 23} ${x + 4} ${y + 4})`} />
        ))}
      {stage === 1 && (
        <g stroke="#111111" strokeWidth="3">
          {[20, 38, 56].map((y1) => [28, 48].map((y2) => <path key={`${y1}${y2}`} d={`M 20 ${y1} L 46 ${y2}`} />))}
          <path d="M 46 28 L 72 38 M 46 48 L 72 38" />
          {[20, 38, 56].map((y) => <circle key={y} cx="20" cy={y} r="6" fill="#FFFFFF" />)}
          {[28, 48].map((y) => <circle key={y} cx="46" cy={y} r="6" fill="#635BFF" />)}
          <circle cx="72" cy="38" r="8" fill="#FFFFFF" />
        </g>
      )}
      {stage === 2 && (
        <g>
          <rect x="12" y="14" width="68" height="48" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <rect x="12" y="14" width="68" height="11" fill="#FFD600" stroke="#111111" strokeWidth="3" />
          <rect x="19" y="32" width="24" height="22" fill="#635BFF" />
          <rect x="49" y="32" width="24" height="5" fill="#111111" />
          <rect x="49" y="41" width="18" height="5" fill="#111111" />
        </g>
      )}
    </svg>
  );
}

export default function WorkflowSection() {
  const [stage, setStage] = useState(0);
  const [running, setRunning] = useState(false);
  const timers = useRef<number[]>([]);
  const reduced = useReducedMotion();

  const clearTimers = () => {
    timers.current.forEach(clearTimeout);
    timers.current = [];
  };
  useEffect(() => clearTimers, []);

  const run = () => {
    clearTimers();
    setStage(0);
    setRunning(true);
    timers.current = [
      window.setTimeout(() => setStage(1), STAGE_MS * 0.6),
      window.setTimeout(() => setStage(2), STAGE_MS * 1.7),
      window.setTimeout(() => setRunning(false), STAGE_MS * 2.6),
    ];
  };

  const pick = (i: number) => {
    clearTimers();
    setRunning(false);
    setStage(i);
  };

  return (
    <section id="workflow" className="scroll-mt-24">
      <SectionHeading
        number="03"
        title="FROM DATA → TO PRODUCT."
        subtitle="Press run and follow one batch through my workflow, or tap any machine to inspect it."
        badge="WORKFLOW"
        badgeColor="purple"
      />

      <div className="bg-paper border-3 border-line rounded-2xl brutal-shadow-lg overflow-hidden">
        {/* Control panel */}
        <div className="flex flex-wrap items-center justify-between gap-4 p-4 md:px-6 border-b-3 border-line">
          <button
            type="button"
            onClick={run}
            disabled={running}
            className="brutal-btn rounded-md bg-sun text-ink font-extrabold text-base px-5 py-2.5 flex items-center gap-2 disabled:opacity-70"
          >
            <Play className="w-5 h-5 fill-current" />
            {running ? "RUNNING…" : "RUN THE PIPELINE"}
          </button>
          <p aria-live="polite" className="font-mono text-xs sm:text-sm font-bold text-fg">
            <span className="text-grape dark:text-sun">[{STAGES[stage].step}]</span> {STAGES[stage].log}
          </p>
        </div>

        {/* Belt */}
        <div className="relative h-[236px] md:h-[252px] bg-subtle graph-paper overflow-hidden">
          {STAGES.map((s, i) => {
            const Icon = s.icon;
            const active = i === stage;
            return (
              <button
                key={s.name}
                type="button"
                onClick={() => pick(i)}
                aria-pressed={active}
                aria-label={`Inspect the ${s.name} stage`}
                className="absolute top-5 bottom-[52px] -translate-x-1/2 w-[29%] max-w-56 group/machine"
                style={{ left: STATION[i] }}
              >
                {/* Machine arch: the batch passes underneath */}
                <span className={`absolute inset-x-0 top-0 z-[1] flex items-center justify-center gap-2 h-12 border-3 border-line rounded-t-xl font-black text-xs sm:text-lg transition-colors ${active ? s.accent : "bg-paper text-fg group-hover/machine:bg-[#FFD600] group-hover/machine:text-ink"}`}>
                  <Icon className="w-4 h-4 sm:w-5 sm:h-5 stroke-[2.5] shrink-0" />
                  {s.name}
                </span>
                <span className="absolute left-0 top-[45px] bottom-0 w-3 md:w-4 bg-paper border-3 border-line" />
                <span className="absolute right-0 top-[45px] bottom-0 w-3 md:w-4 bg-paper border-3 border-line" />
              </button>
            );
          })}

          <motion.div
            className="absolute bottom-[52px] pointer-events-none z-10"
            initial={false}
            animate={{ left: STATION[stage] }}
            transition={reduced ? { duration: 0 } : { duration: 0.75, ease: [0.65, 0, 0.35, 1] }}
          >
            <motion.div
              key={stage}
              className="-translate-x-1/2 scale-[0.72] sm:scale-100 origin-bottom"
              initial={reduced ? false : { rotate: -5, y: -6 }}
              animate={{ rotate: 0, y: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 12, delay: 0.3 }}
            >
              <Cargo stage={stage} />
            </motion.div>
          </motion.div>

          <div className={`absolute inset-x-0 bottom-7 h-6 border-y-3 border-line belt ${running ? "belt-running" : ""}`} />
        </div>

        {/* Stage details: all three on large screens, the active one on small screens */}
        <div className="grid lg:grid-cols-3 border-t-3 border-line lg:divide-x-3 divide-line">
          {STAGES.map((s, i) => (
            <div key={s.name} className={`${i === stage ? "flex" : "hidden lg:flex"} flex-col gap-5 p-6 transition-colors ${i === stage ? "bg-paper" : "bg-subtle"}`}>
              <div className="flex items-center gap-3">
                <span className={`font-mono text-sm font-bold px-2.5 py-1 border-2 border-line rounded ${s.accent}`}>{s.step}</span>
                <h3 className="text-2xl md:text-3xl font-extrabold tracking-tight text-fg">{s.name}</h3>
              </div>
              <p className="font-medium text-mute leading-relaxed">{s.description}</p>
              <ul className="flex flex-wrap gap-2 mt-auto">
                {s.tools.map((tool) => (
                  <li key={tool} className="font-mono text-xs font-bold px-2.5 py-1.5 bg-paper text-fg border-2 border-line rounded">
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <p className="bg-sun text-ink border-t-3 border-line px-6 py-4 font-extrabold text-base md:text-xl text-balance">
          I work with data, turn data into models, and turn models into usable software.
        </p>
      </div>
    </section>
  );
}
