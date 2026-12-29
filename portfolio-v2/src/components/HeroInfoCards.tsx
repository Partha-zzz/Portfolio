import React from "react";
import { BookOpen, Cpu, Target } from "lucide-react";

const FOCUS = ["Machine Learning", "Data Science & Analytics", "Computer Vision", "Software Engineering"];
const STACK = ["Python", "Java", "C", "SQL", "TensorFlow", "Scikit-learn", "Pandas", "Next.js"];

/** Three joined panels: one object with three compartments, not three loose cards. */
export default function HeroInfoCards() {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 border-3 border-line rounded-2xl overflow-hidden brutal-shadow-lg divide-y-3 lg:divide-y-0 lg:divide-x-3 divide-line">
      <div className="bg-paper p-6 md:p-8 transition-colors">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-extrabold text-2xl md:text-3xl tracking-tight text-fg">CURRENTLY</h2>
          <BookOpen className="w-7 h-7 text-fg stroke-[2.5]" aria-hidden="true" />
        </div>
        <dl className="space-y-4">
          <div>
            <dt className="font-mono text-xs font-bold text-grape dark:text-sun">LEARNING</dt>
            <dd className="font-bold text-lg text-fg leading-snug">Machine Learning & Deep Neural Nets</dd>
          </div>
          <div>
            <dt className="font-mono text-xs font-bold text-grape dark:text-sun">BUILDING</dt>
            <dd className="font-bold text-lg text-fg leading-snug">AI + Data Science Real-World Projects</dd>
          </div>
        </dl>
      </div>

      <div className="bg-grape text-white p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-extrabold text-2xl md:text-3xl tracking-tight">CORE FOCUS</h2>
          <Target className="w-7 h-7 stroke-[2.5]" aria-hidden="true" />
        </div>
        <ul className="font-bold text-lg divide-y-2 divide-white/25">
          {FOCUS.map((item) => (
            <li key={item} className="py-2 first:pt-0 last:pb-0 transition-transform hover:translate-x-2">
              {item}
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-sun text-ink p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="font-extrabold text-2xl md:text-3xl tracking-tight">TECH STACK</h2>
          <Cpu className="w-7 h-7 stroke-[2.5]" aria-hidden="true" />
        </div>
        <ul className="flex flex-wrap gap-2.5">
          {STACK.map((tech) => (
            <li key={tech} className="bg-white font-mono text-sm font-bold px-3 py-1.5 border-2 border-ink rounded shadow-[3px_3px_0_#111111] transition-all hover:translate-x-[3px] hover:translate-y-[3px] hover:shadow-none">
              {tech}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
