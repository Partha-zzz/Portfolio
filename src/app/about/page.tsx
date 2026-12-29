import React from "react";
import SectionHeading from "../../components/SectionHeading";
import FlipPhoto from "../../components/FlipPhoto";
import HobbyTV from "../../components/HobbyTV";
import SkillCard from "../../components/SkillCard";
import BrutalButton from "../../components/BrutalButton";
import { SKILL_GROUPS } from "../../data/skills";
import {
  GraduationCap,
  Sparkles,
  Rocket,
  Brain,
} from "lucide-react";

export default function AboutPage() {
  return (
    <div className="space-y-16 md:space-y-24 py-6">
      {/* ================= HERO SECTION WITH PHOTO ================= */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        {/* Left Column: Typography & Introduction */}
        <div className="lg:col-span-7 space-y-6">
          <h1 className="text-7xl sm:text-8xl md:text-[150px] font-extrabold text-[#111111] dark:text-[#F7F7F2] uppercase tracking-tighter leading-[0.88]">
            WHO <br />
            <span className="bg-[#FFD600] text-[#111111] px-4 py-1 border-3 border-[#111111] dark:border-[#77756F] inline-block my-1 rounded-2xl shadow-[8px_8px_0_#635BFF] transition-transform hover:rotate-2">
              AM I?
            </span>
          </h1>

          <p className="text-xl sm:text-2xl font-bold text-[#111111] dark:text-[#F7F7F2] leading-relaxed bg-paper border-3 border-line rounded-xl brutal-shadow p-6">
            &quot;I&apos;m a Computer Science & Engineering student interested in
            machine learning, data science and building useful software
            systems.&quot;
          </p>
        </div>

        {/* Right Column: Profile Photo Card */}
        <div className="lg:col-span-5 w-full">
          <FlipPhoto />
        </div>
      </section>

      {/* ================= VISUAL INFORMATION GRID CARDS ================= */}
      <section className="grid grid-cols-1 md:grid-cols-2 bg-line gap-[3px] border-3 border-line rounded-2xl overflow-hidden brutal-shadow-lg">
        {/* CARD 1: EDUCATION */}
        <div className="bg-white dark:bg-[#222222] p-6 md:p-9 flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center justify-between border-b-2 border-[#111111] dark:border-[#77756F] pb-4 mb-4">
              <span className="font-mono text-xs font-black uppercase bg-[#FFD600] text-[#111111] px-3 py-1 border border-[#111111] rounded shadow-[2px_2px_0px_var(--shadow)]">
                BACKGROUND
              </span>
              <GraduationCap className="w-6 h-6 text-[#111111] dark:text-[#F7F7F2] stroke-[2.5]" />
            </div>

            <h3 className="font-black text-2xl md:text-3xl text-[#111111] dark:text-[#F7F7F2] uppercase tracking-tight mb-4">
              EDUCATION & CORE
            </h3>
            <div className="space-y-3 font-medium text-base text-[#111111]/90 dark:text-[#F7F7F2]/90">
              <p>
                <strong className="font-bold text-[#111111] dark:text-[#F7F7F2]">Degree:</strong> Computer
                Science & Engineering Student
              </p>
              <p>
                <strong className="font-bold text-[#111111] dark:text-[#F7F7F2]">Specialization:</strong> Artificial
                Intelligence, Machine Learning & Software Engineering
              </p>
              <p className="text-sm text-[#111111]/75 dark:text-[#F7F7F2]/75 leading-relaxed pt-2 border-t border-[#111111]/20 dark:border-[#77756F]/20">
                Focusing on core computer science foundations, algorithm design, data structures, linear algebra, probability, and modern software development pipelines.
              </p>
            </div>
          </div>
          <div className="mt-6 font-mono text-xs font-bold text-[#635BFF] dark:text-[#FFD600]">
            STATUS: ACTIVE ENROLLMENT
          </div>
        </div>

        {/* CARD 2: FOCUS AREAS */}
        <div className="bg-[#635BFF] text-white p-6 md:p-9 flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center justify-between border-b-2 border-white/30 pb-4 mb-4">
              <span className="font-mono text-xs font-black uppercase bg-[#FFD600] text-[#111111] px-3 py-1 border border-[#111111] rounded shadow-[2px_2px_0px_var(--shadow)]">
                SPEC
              </span>
              <Brain className="w-6 h-6 text-white stroke-[2.5]" />
            </div>

            <h3 className="font-black text-2xl md:text-3xl text-white uppercase tracking-tight mb-4">
              AREAS EXPLORED
            </h3>
            <ul className="space-y-3 font-bold text-base">
              <li className="flex items-center gap-3">
                <span className="w-3 h-3 bg-[#FFD600] border border-black rounded-sm" />
                Supervised & Unsupervised Machine Learning
              </li>
              <li className="flex items-center gap-3">
                <span className="w-3 h-3 bg-white border border-black rounded-sm" />
                Computer Vision & Image Processing
              </li>
              <li className="flex items-center gap-3">
                <span className="w-3 h-3 bg-[#FFD600] border border-black rounded-sm" />
                Exploratory Data Analysis & Relational SQL
              </li>
              <li className="flex items-center gap-3">
                <span className="w-3 h-3 bg-white border border-black rounded-sm" />
                Full-Stack Web Application Architecture
              </li>
            </ul>
          </div>
          <div className="mt-6 font-mono text-xs font-bold text-white/80">
            PRACTICAL APPLIED WORK
          </div>
        </div>

        {/* CARD 3: CURRENTLY LEARNING */}
        <div className="bg-[#FFD600] text-[#111111] p-6 md:p-9 flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center justify-between border-b-2 border-[#111111] pb-4 mb-4">
              <span className="font-mono text-xs font-black uppercase bg-white text-[#111111] px-3 py-1 border border-[#111111] rounded shadow-[2px_2px_0px_#111111]">
                ROADMAP
              </span>
              <Sparkles className="w-6 h-6 text-[#111111] stroke-[2.5]" />
            </div>

            <h3 className="font-black text-2xl md:text-3xl text-[#111111] uppercase tracking-tight mb-4">
              CURRENTLY LEARNING
            </h3>
            <div className="space-y-3 font-bold text-base text-[#111111]">
              <p className="flex items-start gap-2">
                <span className="font-mono text-xs text-[#635BFF] font-black uppercase mt-1">
                  01/
                </span>
                Deep Learning Architectures (CNNs, Transformers & Model Tuning)
              </p>
              <p className="flex items-start gap-2">
                <span className="font-mono text-xs text-[#635BFF] font-black uppercase mt-1">
                  02/
                </span>
                Optimized Inference API Deployment & Serverless Integration
              </p>
              <p className="flex items-start gap-2">
                <span className="font-mono text-xs text-[#635BFF] font-black uppercase mt-1">
                  03/
                </span>
                Advanced Data Analytics Pipelines & SQL Optimization
              </p>
            </div>
          </div>
          <div className="mt-6 font-mono text-xs font-bold text-[#111111]/80">
            CONTINUOUS GROWTH
          </div>
        </div>

        {/* CARD 4: WHAT I LIKE BUILDING */}
        <div className="bg-white dark:bg-[#222222] p-6 md:p-9 flex flex-col justify-between transition-colors">
          <div>
            <div className="flex items-center justify-between border-b-2 border-[#111111] dark:border-[#77756F] pb-4 mb-4">
              <span className="font-mono text-xs font-black uppercase bg-[#635BFF] text-white px-3 py-1 border border-[#111111] rounded shadow-[2px_2px_0px_var(--shadow)]">
                VISION
              </span>
              <Rocket className="w-6 h-6 text-[#111111] dark:text-[#F7F7F2] stroke-[2.5]" />
            </div>

            <h3 className="font-black text-2xl md:text-3xl text-[#111111] dark:text-[#F7F7F2] uppercase tracking-tight mb-4">
              WHAT I LIKE BUILDING
            </h3>
            <p className="text-base font-medium text-[#111111]/85 dark:text-[#F7F7F2]/85 leading-relaxed mb-4">
              Software where intelligent algorithms meet intuitive user interfaces. I enjoy converting complex mathematical models into practical tools that solve real-world problems in agriculture, education, and analytical decision-making.
            </p>
          </div>
          <div className="mt-4 pt-4 border-t-2 border-[#111111] dark:border-[#77756F]">
            <BrutalButton href="/work" variant="yellow" size="sm" icon>
              CHECK MY PROJECTS
            </BrutalButton>
          </div>
        </div>
      </section>

      {/* ================= SKILLS SHOWCASE ================= */}
      <section>
        <SectionHeading
          number="02"
          title="COMPLETE SKILLS ARCHITECTURE."
          subtitle="A breakdown of my technical stack across software development, data science, and AI."
          badge="CAPABILITIES"
          badgeColor="yellow"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SKILL_GROUPS.map((group) => (
            <SkillCard key={group.category} group={group} />
          ))}
        </div>
      </section>

      {/* ================= BEYOND THE CODE (PERSONAL INTERESTS) ================= */}
      <section>
        <SectionHeading
          number="03"
          title="BEYOND THE CODE."
          subtitle="Outside of building things, I'm usually reading, watching something, or falling down a rabbit hole researching a completely random topic."
          badge="PERSONAL INTERESTS"
          badgeColor="purple"
        />

        <HobbyTV />
      </section>
    </div>
  );
}
