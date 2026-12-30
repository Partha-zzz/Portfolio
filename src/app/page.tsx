import React from "react";
import AiFluency from "../components/AiFluency";
import BuildLog from "../components/BuildLog";
import BrutalButton from "../components/BrutalButton";
import ContactCTA from "../components/ContactCTA";
import FeaturedCredentials from "../components/FeaturedCredentials";
import Hero from "../components/Hero";
import HeroInfoCards from "../components/HeroInfoCards";
import LabStrips from "../components/LabStrips";
import MetricsStrip from "../components/MetricsStrip";
import SectionHeading from "../components/SectionHeading";
import SkillBoard from "../components/SkillBoard";
import Ticker from "../components/Ticker";
import WorkflowSection from "../components/WorkflowSection";
import WorkStack from "../components/WorkStack";
import { LAB_ITEMS } from "../data/lab";
import { PROJECTS } from "../data/projects";
import { SKILL_GROUPS } from "../data/skills";

const NASA = "nasas-forgotten-legacy";

export default function Home() {
  // Featured projects, with the NASA Space Apps Challenge entry first
  const selectedProjects = PROJECTS.filter((p) => p.featured).sort(
    (a, b) => Number(b.slug === NASA) - Number(a.slug === NASA)
  );
  const skillNames = SKILL_GROUPS.flatMap((g) => g.skills.map((s) => s.name));

  return (
    <div className="space-y-20 md:space-y-32 pb-4">
      <Hero />

      {/* Two tapes crossing the page */}
      <div className="full-bleed !px-0 relative h-36 md:h-44 !mt-16 md:!mt-20" aria-label="Skills and projects">
        <Ticker items={PROJECTS.map((p) => p.title)} tone="grape" reverse className="absolute -inset-x-4 top-10 md:top-12 rotate-[2.2deg]" />
        <Ticker items={skillNames} tone="sun" className="absolute -inset-x-4 top-10 md:top-12 -rotate-[1.6deg]" />
      </div>

      <div className="space-y-10 md:space-y-12 !mt-12">
        <HeroInfoCards />
        <MetricsStrip />
      </div>

      <section id="work" className="scroll-mt-24">
        <SectionHeading
          number="01"
          title="SELECTED WORK."
          subtitle="Featured projects where data, code and ideas turn into something usable."
          badge="FEATURED PREVIEW"
          badgeColor="yellow"
        />
        <WorkStack projects={selectedProjects} />
        <div className="mt-14 text-center">
          <BrutalButton href="/work" variant="purple" size="lg" icon>
            VIEW ALL {PROJECTS.length} PROJECTS
          </BrutalButton>
        </div>
      </section>

      <AiFluency />

      <WorkflowSection />

      <section id="skills" className="on-grape scroll-mt-24 full-bleed bg-[#635BFF] border-y-3 border-line py-16 md:py-24">
        <SectionHeading
          number="04"
          title="SKILLS & TOOLING."
          subtitle="Press a key. The display tells you how I use it and where I have used it."
          badge="TECHNICAL CAPABILITIES"
          badgeColor="yellow"
          tone="grape"
        />
        <SkillBoard />
      </section>

      <FeaturedCredentials />

      <section id="lab" className="scroll-mt-24">
        <SectionHeading
          number="06"
          title="THE LAB."
          subtitle="Not everything needs to be a product. Experiments, learning projects, and active prototypes."
          badge="EXPERIMENTS"
          badgeColor="yellow"
        />
        <LabStrips items={LAB_ITEMS} />
        <div className="mt-12 text-center">
          <BrutalButton href="/lab" variant="black" size="lg" icon>
            EXPLORE THE FULL LAB
          </BrutalButton>
        </div>
      </section>

      <BuildLog />

      <ContactCTA />
    </div>
  );
}
