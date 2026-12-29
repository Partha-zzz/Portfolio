"use client";

import React, { useState } from "react";
import Link from "next/link";
import { LAB_ITEMS } from "../data/lab";
import { PROJECTS } from "../data/projects";
import { SKILL_GROUPS } from "../data/skills";

const LEGENDS: Record<string, string> = {
  Python: "Py", Java: "Jv", C: "C", Pandas: "Pd", NumPy: "Np", SQL: "SQL", Matplotlib: "Plt",
  "Scikit-learn": "Sk", TensorFlow: "TF", "Computer Vision": "CV", "Deep Learning": "DL",
  "Next.js": "Nx", React: "Re", "Tailwind CSS": "Tw", "Git & GitHub": "Git", "JavaScript / TypeScript": "TS",
};

const KEY_COLORS = [
  "bg-[#FFD600] text-[#111111]",
  "bg-white text-[#111111]",
  "bg-[#2E2E2E] text-[#FFD600]",
  "bg-[#D9D9D4] text-[#111111]",
];

/** Other spellings used in the project and lab data. */
const ALIASES: Record<string, string[]> = {
  "JavaScript / TypeScript": ["typescript", "javascript"],
  "Git & GitHub": ["git / github"],
  SQL: ["sql", "sqlite"],
  "Deep Learning": ["keras"],
};

function usedIn(skill: string) {
  const names = ALIASES[skill] ?? [skill.toLowerCase()];
  const matches = (techs: string[]) => techs.some((t) => names.includes(t.toLowerCase()));
  return [
    ...PROJECTS.filter((p) => matches(p.technologies)).map((p) => ({ title: p.title, href: `/projects/${p.slug}` })),
    ...LAB_ITEMS.filter((l) => matches(l.technologies)).map((l) => ({ title: l.title, href: `/lab/${l.slug || l.id}` })),
  ];
}

/** Skills as a mechanical keyboard. Press a key and the display explains it. */
export default function SkillBoard() {
  const [active, setActive] = useState("Python");
  const group = SKILL_GROUPS.find((g) => g.skills.some((s) => s.name === active)) ?? SKILL_GROUPS[0];
  const skill = group.skills.find((s) => s.name === active) ?? group.skills[0];
  const proof = usedIn(skill.name);

  return (
    <div className="grid lg:grid-cols-12 gap-8 items-stretch">
      {/* Display */}
      <div className="lg:col-span-5 bg-ink text-white border-3 border-ink rounded-2xl p-6 md:p-7 shadow-[10px_10px_0_#FFD600] flex flex-col min-h-[340px]" aria-live="polite">
        <div className="flex items-center justify-between gap-3 font-mono text-xs font-bold text-white/70 pb-4 border-b-2 border-white/20">
          <span>{group.category}</span>
          <span className="flex gap-1.5">
            {[skill.tag, skill.secondaryTag].filter(Boolean).map((tag) => (
              <span key={tag} className="bg-[#FFD600] text-ink px-2 py-0.5 rounded">{tag}</span>
            ))}
          </span>
        </div>
        <h3 className="mt-6 text-4xl md:text-5xl font-extrabold tracking-tight leading-none text-[#FFD600] text-balance">{skill.name}</h3>
        <p className="mt-4 text-lg font-medium leading-relaxed text-white/90">{skill.description}</p>
        {proof.length > 0 && (
          <div className="mt-auto pt-6">
            <span className="block font-mono text-xs font-bold text-white/70 mb-2.5">USED IN</span>
            <ul className="flex flex-wrap gap-2">
              {proof.slice(0, 4).map((p) => (
                <li key={p.href}>
                  <Link href={p.href} className="block font-mono text-[11px] font-bold border-2 border-white/40 rounded px-2 py-1 hover:bg-[#FFD600] hover:text-ink hover:border-[#FFD600] transition-colors">
                    {p.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>

      {/* Keyboard */}
      <div className="lg:col-span-7 bg-[#F7F7F2] border-3 border-ink rounded-2xl p-4 sm:p-6 pb-6 sm:pb-8 shadow-[10px_10px_0_#111111] flex flex-col justify-center gap-5">
        {SKILL_GROUPS.map((g, row) => (
          <div key={g.category} role="group" aria-label={g.category} className="flex gap-2 sm:gap-3">
            {g.skills.map((s) => (
              <button
                key={s.name}
                type="button"
                aria-pressed={active === s.name}
                aria-label={s.name}
                onClick={() => setActive(s.name)}
                data-cursor={s.name.toUpperCase()}
                className={`keycap relative flex-1 min-w-0 h-[68px] sm:h-[84px] border-3 border-ink rounded-xl px-2 sm:px-3 py-2 text-left ${KEY_COLORS[row % 4]}`}
              >
                <span className="block font-extrabold text-xl sm:text-3xl leading-none tracking-tight">{LEGENDS[s.name] ?? s.name.slice(0, 2)}</span>
                <span className="hidden sm:block absolute left-3 right-2 bottom-2 font-mono text-[10px] font-bold truncate">{s.name}</span>
                {active === s.name && <span aria-hidden="true" className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[#635BFF] border-2 border-ink" />}
              </button>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
