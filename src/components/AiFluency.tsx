import React from "react";
import { AI_VIDEOS, COUNTED_ON, PLATFORM_VIEWS, TOTAL_VIEWS_MILLIONS } from "../data/aiVideos";
import BrutalButton from "./BrutalButton";
import CountUp from "./CountUp";
import ReelCard from "./ReelCard";
import SectionHeading from "./SectionHeading";

/** What I got done with AI: one number, and the three videos behind most of it. */
export default function AiFluency() {
  return (
    <section id="ai-fluency" className="on-ink scroll-mt-24 full-bleed bg-ink text-white border-y-3 border-line py-16 md:py-24">
      <div className="grid gap-x-10 lg:grid-cols-12 xl:grid-cols-[minmax(0,1fr)_660px]">
        <SectionHeading
          number="02"
          title="AI FLUENCY."
          subtitle="I used AI to make short Hindi comedy videos, from the first idea to the final edit, and posted them on Instagram and YouTube."
          badge="MADE WITH AI"
          badgeColor="purple"
          tone="ink"
          className="lg:col-span-12 xl:col-span-1 xl:mb-12"
        />

        <div className="@container self-center lg:col-span-4 xl:col-span-1">
          {/* Sized so the number, the line under it and, on wide screens, the heading all end at the same edge */}
          <p className="font-extrabold uppercase text-[length:min(51.3cqw,265px)]">
            <span className="block text-[#FFD600] tracking-tighter leading-[0.8] -ml-[0.03em]">
              <CountUp value={TOTAL_VIEWS_MILLIONS} />M+
            </span>
            <span className="block mt-[0.4em] text-[0.247em] tracking-tighter leading-none">views in 3 weeks</span>
          </p>
          <p className="mt-6 font-mono text-xs md:text-sm font-bold leading-relaxed text-white/80">
            {PLATFORM_VIEWS.Instagram} on Instagram, {PLATFORM_VIEWS.YouTube} on YouTube. <span className="inline-block">Counted {COUNTED_ON}.</span>
          </p>
          <div className="mt-8">
            <BrutalButton href="/certifications?view=ai-fluency-anthropic" variant="yellow" icon>
              SEE MY AI FLUENCY CERTIFICATE
            </BrutalButton>
          </div>
        </div>

        {/* Swipeable on phones, side by side from tablets up */}
        <ul className="mt-12 lg:mt-0 lg:col-span-8 xl:col-span-1 xl:col-start-2 xl:row-start-1 xl:row-span-2 self-center flex gap-4 -mx-4 px-4 scroll-px-4 overflow-x-auto snap-x snap-mandatory [scrollbar-width:none] sm:grid sm:grid-cols-3 sm:gap-5 sm:mx-0 sm:px-0 sm:overflow-visible">
          {AI_VIDEOS.map((video, i) => (
            <li key={video.id} className={`w-[68%] shrink-0 snap-start sm:w-auto ${i % 2 ? "lg:translate-y-8" : ""}`}>
              <ReelCard video={video} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
