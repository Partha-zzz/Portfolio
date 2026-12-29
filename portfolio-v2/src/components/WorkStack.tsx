"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ExternalLink, Trophy } from "lucide-react";
import { Project } from "../data/projects";
import Artwork from "./Artwork";
import BrutalButton from "./BrutalButton";
import { GithubIcon } from "./Icons";

const TABS = ["bg-sun text-ink", "bg-grape text-white", "bg-ink text-[#FFD600]"];
const TAB_OFFSETS = ["ml-5", "ml-5 lg:ml-[30%]", "ml-5 lg:ml-[60%]"];

/** Project folders that pile up on each other while you scroll (large screens). */
export default function WorkStack({ projects }: { projects: Project[] }) {
  return (
    <ol className="space-y-10 lg:space-y-24">
      {projects.map((project, i) => (
        <li key={project.slug} className="lg:sticky lg:top-28" style={{ zIndex: i + 1 }}>
          <article className="group">
            {/* Folder tab */}
            <div className={`${TAB_OFFSETS[i % 3]} ${TABS[i % 3]} relative w-fit max-w-[85%] border-3 border-b-0 border-line rounded-t-xl px-4 pt-2 pb-1.5 font-mono text-xs font-bold truncate`}>
              {String(i + 1).padStart(2, "0")} / {project.category}
            </div>

            <div className="bg-paper border-3 border-line rounded-2xl brutal-shadow-lg overflow-hidden grid lg:grid-cols-12 lg:min-h-[480px]">
              <Link
                href={`/projects/${project.slug}`}
                data-cursor="OPEN CASE"
                aria-label={`Open the ${project.title} case study`}
                className="relative block lg:col-span-6 aspect-[16/9] lg:aspect-auto border-b-3 lg:border-b-0 lg:border-r-3 border-line overflow-hidden"
              >
                {project.image ? (
                  <Image src={project.image} alt="" fill sizes="(max-width: 1024px) 100vw, 620px" className="object-cover transition-transform duration-500 group-hover:scale-105" />
                ) : (
                  <Artwork slug={project.slug} />
                )}
              </Link>

              <div className="lg:col-span-6 p-6 md:p-8 flex flex-col justify-between gap-6">
                <div className="space-y-4">
                  <h3 className="text-3xl md:text-4xl xl:text-5xl font-extrabold uppercase tracking-tight leading-[0.98] text-fg text-balance">
                    <Link href={`/projects/${project.slug}`} className="hover:underline decoration-[#FFD600] decoration-[6px] underline-offset-4">
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-base font-medium text-mute leading-relaxed max-w-[60ch]">{project.description}</p>
                </div>

                <div className="space-y-5">
                  {project.achievementBadge && (
                    <div className="bg-sun text-ink border-2 border-line rounded-xl p-3 flex items-center gap-3">
                      <Trophy className="w-7 h-7 stroke-[2.5] shrink-0" aria-hidden="true" />
                      <div className="font-mono">
                        <span className="block text-[11px] font-bold">{project.achievementBadge.event}</span>
                        <span className="block text-sm font-bold">{project.achievementBadge.award}</span>
                      </div>
                    </div>
                  )}
                  <ul className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 6).map((tech) => (
                      <li key={tech} className="font-mono text-xs font-bold bg-subtle text-fg px-2.5 py-1 border-2 border-line rounded">
                        {tech}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap items-center gap-3 pt-5 border-t-3 border-line">
                    <BrutalButton href={`/projects/${project.slug}`} variant="yellow" icon>
                      CASE STUDY
                    </BrutalButton>
                    {project.demo && (
                      <BrutalButton href={project.demo} variant="purple" external>
                        <span className="flex items-center gap-2">LIVE <ExternalLink className="w-4 h-4 stroke-[2.5]" /></span>
                      </BrutalButton>
                    )}
                    {project.github && (
                      <BrutalButton href={project.github} variant="white" external>
                        <span className="flex items-center gap-2">CODE <GithubIcon className="w-4 h-4" /></span>
                      </BrutalButton>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </article>
        </li>
      ))}
    </ol>
  );
}
