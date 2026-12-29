"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { LayoutGrid, List, Search } from "lucide-react";
import Artwork from "../../components/Artwork";
import ProjectCard from "../../components/ProjectCard";
import SectionHeading from "../../components/SectionHeading";
import { Project, PROJECTS } from "../../data/projects";

const CATEGORIES = ["ALL", ...Array.from(new Set(PROJECTS.map((p) => p.category)))];

function matches(project: Project, query: string) {
  const text = [project.title, project.description, project.event, project.achievement, ...project.technologies].join(" ").toLowerCase();
  return text.includes(query.trim().toLowerCase());
}

/** One full-width line per project; the artwork slides open on hover or focus. */
function IndexRow({ project }: { project: Project }) {
  return (
    <li>
      <Link
        href={`/projects/${project.slug}`}
        data-cursor="OPEN CASE"
        className="group relative flex items-center gap-4 md:gap-8 px-4 md:px-6 min-h-24 py-4 overflow-hidden text-fg transition-colors hover:bg-sun hover:text-ink focus-visible:bg-sun focus-visible:text-ink"
      >
        <span className="font-mono text-sm md:text-lg font-bold">{project.number}</span>
        <span className="min-w-0 flex-1 transition-transform duration-300 group-hover:translate-x-2">
          <span className="block text-xl md:text-4xl font-extrabold uppercase tracking-tight leading-[1.02] text-balance">{project.title}</span>
          <span className="block font-mono text-[11px] md:text-xs font-bold mt-1.5">{project.category}</span>
        </span>
        <span aria-hidden="true" className="hidden md:block relative w-0 h-28 shrink-0 border-ink rounded-lg overflow-hidden transition-[width] duration-300 ease-out group-hover:w-52 group-hover:border-3 group-focus-visible:w-52 group-focus-visible:border-3">
          {project.image ? <Image src={project.image} alt="" fill sizes="208px" className="object-cover" /> : <Artwork slug={project.slug} />}
        </span>
        <span aria-hidden="true" className="text-2xl md:text-4xl font-extrabold">→</span>
      </Link>
    </li>
  );
}

export default function WorkPage() {
  const [category, setCategory] = useState("ALL");
  const [query, setQuery] = useState("");
  const [view, setView] = useState<"cards" | "index">("cards");

  const filtered = PROJECTS.filter((p) => (category === "ALL" || p.category === category) && matches(p, query));
  const groups = [
    { title: "MY WORK", tone: "bg-sun text-ink", items: filtered.filter((p) => p.classification === "INDIVIDUAL PROJECT") },
    { title: "COLLABORATIVE WORK", tone: "bg-grape text-white", items: filtered.filter((p) => p.classification !== "INDIVIDUAL PROJECT") },
  ].filter((g) => g.items.length > 0);

  const viewButton = (value: typeof view, label: string, Icon: typeof List) => (
    <button
      type="button"
      onClick={() => setView(value)}
      aria-pressed={view === value}
      className={`flex items-center gap-2 px-3.5 py-2 font-mono text-xs font-bold transition-colors ${view === value ? "bg-ink text-[#FFD600]" : "bg-subtle text-fg hover:bg-[#FFD600] hover:text-ink"}`}
    >
      <Icon className="w-4 h-4 stroke-[2.5]" /> {label}
    </button>
  );

  return (
    <div className="space-y-12 py-6">
      <SectionHeading
        number="01"
        title="ALL WORK."
        subtitle="Explore my complete portfolio of Machine Learning, AI platforms, and Data Science software projects."
        badge="PROJECT ARCHIVE"
        badgeColor="yellow"
      />

      <div className="bg-paper border-3 border-line rounded-2xl brutal-shadow-md overflow-hidden">
        <div className="flex flex-col sm:flex-row border-b-3 border-line">
          <label className="relative flex-1 flex items-center">
            <Search className="absolute left-4 w-5 h-5 text-fg stroke-[3]" aria-hidden="true" />
            <input
              type="search"
              aria-label="Search projects by keyword or tech"
              placeholder="Search by keyword or tech..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="w-full bg-transparent pl-12 pr-4 py-4 text-lg font-bold text-fg placeholder:text-mute focus-visible:-outline-offset-4"
            />
          </label>
          <div role="group" aria-label="Layout" className="flex border-t-3 sm:border-t-0 sm:border-l-3 border-line divide-x-3 divide-line [&>button]:flex-1">
            {viewButton("cards", "CARDS", LayoutGrid)}
            {viewButton("index", "INDEX", List)}
          </div>
        </div>
        <div className="p-4 flex flex-wrap items-center gap-2" role="group" aria-label="Filter by category">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setCategory(cat)}
              aria-pressed={category === cat}
              className={`font-mono text-xs font-bold px-3 py-1.5 border-2 border-line rounded-lg transition-all ${category === cat ? "bg-sun text-ink translate-x-[2px] translate-y-[2px]" : "bg-subtle text-fg brutal-shadow-sm hover:bg-[#FFD600] hover:text-ink"}`}
            >
              {cat === "ALL" ? "SHOW ALL" : cat}
            </button>
          ))}
        </div>
      </div>

      <p aria-live="polite" className="sr-only">{filtered.length} projects shown</p>

      {groups.map((group) => (
        <section key={group.title} className="space-y-6">
          <div className="flex items-center gap-4">
            <h2 className={`text-2xl sm:text-3xl font-extrabold uppercase tracking-tight px-4 py-1.5 border-3 border-line rounded-lg ${group.tone}`}>{group.title}</h2>
            <span className="flex-1 h-[3px] bg-line" />
            <span className="font-mono text-lg font-bold text-fg">{group.items.length}</span>
          </div>
          {view === "cards" ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {group.items.map((p) => <ProjectCard key={p.slug} project={p} />)}
            </div>
          ) : (
            <ul className="bg-paper border-3 border-line rounded-2xl overflow-hidden brutal-shadow-md divide-y-3 divide-line">
              {group.items.map((p) => <IndexRow key={p.slug} project={p} />)}
            </ul>
          )}
        </section>
      ))}

      {groups.length === 0 && (
        <div className="bg-paper text-fg border-3 border-line rounded-2xl p-10 text-center brutal-shadow-md space-y-5">
          <h2 className="font-extrabold text-3xl">Nothing matches that filter</h2>
          <button type="button" onClick={() => { setQuery(""); setCategory("ALL"); }} className="brutal-btn rounded-md bg-sun text-ink font-bold px-5 py-2.5">
            SHOW ALL PROJECTS
          </button>
        </div>
      )}
    </div>
  );
}
