"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { ExternalLink, Trophy } from "lucide-react";
import { Project } from "../data/projects";
import Artwork from "./Artwork";
import BrutalButton from "./BrutalButton";
import { GithubIcon } from "./Icons";

const SPRING = { stiffness: 260, damping: 20 };

export default function ProjectCard({ project }: { project: Project }) {
  const rotateX = useSpring(useMotionValue(0), SPRING);
  const rotateY = useSpring(useMotionValue(0), SPRING);

  // The card tips toward the pointer, like a board resting on a pin.
  const onPointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = e.currentTarget.getBoundingClientRect();
    rotateY.set(((e.clientX - r.left) / r.width - 0.5) * 7);
    rotateX.set(((e.clientY - r.top) / r.height - 0.5) * -5);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
    <motion.article
      onPointerMove={onPointerMove}
      onPointerLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1100 }}
      className="group bg-paper border-3 border-line rounded-2xl brutal-shadow-md hover:shadow-[12px_12px_0_var(--shadow)] transition-shadow flex flex-col overflow-hidden h-full"
    >
      <Link href={`/projects/${project.slug}`} data-cursor="OPEN CASE" aria-hidden="true" tabIndex={-1} className="relative block aspect-[16/9] border-b-3 border-line overflow-hidden">
        {project.image ? (
          <Image src={project.image} alt="" fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
        ) : (
          <Artwork slug={project.slug} />
        )}
        <span className="absolute top-3 left-3 font-mono text-[11px] font-bold bg-white text-ink px-2.5 py-1 border-2 border-ink rounded">{project.category}</span>
      </Link>

      <div className="flex-1 p-6 md:p-7 flex flex-col gap-5">
        <div className="space-y-3">
          <h3 className="text-2xl sm:text-3xl font-extrabold text-fg uppercase tracking-tight leading-[1.02] text-balance">
            <Link href={`/projects/${project.slug}`} className="hover:underline decoration-[#FFD600] decoration-4 underline-offset-4">{project.title}</Link>
          </h3>
          <p className="font-medium text-mute leading-relaxed">{project.description}</p>
        </div>

        {project.achievementBadge && (
          <div className="bg-sun text-ink border-2 border-line rounded-xl p-3 flex items-center gap-3 font-mono">
            <Trophy className="w-6 h-6 stroke-[2.5] shrink-0" aria-hidden="true" />
            <div>
              <span className="block text-[11px] font-bold">{project.achievementBadge.event}</span>
              <span className="block text-sm font-bold">{project.achievementBadge.award}</span>
            </div>
          </div>
        )}

        <ul className="flex flex-wrap gap-2 mt-auto">
          {project.technologies.map((tech) => (
            <li key={tech} className="font-mono text-xs font-bold bg-subtle text-fg px-2.5 py-1 border-2 border-line rounded">{tech}</li>
          ))}
        </ul>

        <div className="pt-5 border-t-3 border-line flex flex-wrap items-center gap-3">
          <BrutalButton href={`/projects/${project.slug}`} variant="yellow" size="sm" icon>CASE STUDY</BrutalButton>
          {project.demo && (
            <BrutalButton href={project.demo} variant="purple" size="sm" external>
              <span className="flex items-center gap-1.5">LIVE <ExternalLink className="w-3.5 h-3.5 stroke-[2.5]" /></span>
            </BrutalButton>
          )}
          {project.github && (
            <BrutalButton href={project.github} variant="white" size="sm" external>
              <span className="flex items-center gap-1.5">CODE <GithubIcon className="w-3.5 h-3.5" /></span>
            </BrutalButton>
          )}
        </div>
      </div>
    </motion.article>
  );
}
