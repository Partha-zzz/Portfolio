"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { Award, FileText, FlaskConical, FolderOpen, Navigation, Search, Zap } from "lucide-react";
import { CREDENTIALS } from "../data/credentials";
import { LAB_ITEMS } from "../data/lab";
import { PROJECTS } from "../data/projects";
import { EMAIL } from "./CopyEmail";
import { useTheme } from "./ThemeProvider";

export const OPEN_PALETTE = "portfolio:open-palette";

type Kind = "PAGE" | "PROJECT" | "LAB" | "CERTIFICATE" | "ACTION";
interface Command {
  id: string;
  kind: Kind;
  label: string;
  hint?: string;
  keywords?: string;
  run: () => void | Promise<void>;
}

const ICONS = { PAGE: Navigation, PROJECT: FolderOpen, LAB: FlaskConical, CERTIFICATE: Award, ACTION: Zap };

export default function CommandPalette() {
  const router = useRouter();
  const { toggleTheme } = useTheme();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(0);

  const close = useCallback(() => dialogRef.current?.close(), []);
  const open = useCallback(() => {
    if (dialogRef.current?.open) return;
    setQuery("");
    setSelected(0);
    dialogRef.current?.showModal();
    inputRef.current?.focus();
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const typing = e.target instanceof HTMLElement && e.target.closest("input, textarea, select, [contenteditable]");
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        if (dialogRef.current?.open) close();
        else open();
      } else if (e.key === "/" && !typing && !e.ctrlKey && !e.metaKey) {
        e.preventDefault();
        open();
      }
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener(OPEN_PALETTE, open);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener(OPEN_PALETTE, open);
    };
  }, [open, close]);

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => router.push(href);
    const visit = (href: string) => () => {
      window.open(href, "_blank", "noopener,noreferrer");
    };
    return [
      { id: "p-home", kind: "PAGE", label: "Summary", hint: "/", keywords: "home start", run: go("/") },
      { id: "p-work", kind: "PAGE", label: "Work", hint: "/work", keywords: "projects", run: go("/work") },
      { id: "p-about", kind: "PAGE", label: "About", hint: "/about", keywords: "who bio hobbies", run: go("/about") },
      { id: "p-lab", kind: "PAGE", label: "Lab", hint: "/lab", keywords: "experiments", run: go("/lab") },
      { id: "p-cert", kind: "PAGE", label: "Certifications", hint: "/certifications", keywords: "credentials awards", run: go("/certifications") },
      { id: "p-contact", kind: "PAGE", label: "Contact", hint: "/contact", keywords: "email message hire", run: go("/contact") },
      { id: "a-theme", kind: "ACTION", label: "Switch theme", keywords: "dark light mode", run: () => toggleTheme({ x: window.innerWidth / 2, y: window.innerHeight / 3 }) },
      { id: "a-email", kind: "ACTION", label: "Copy email address", hint: EMAIL, run: () => navigator.clipboard.writeText(EMAIL).catch(() => { window.location.href = `mailto:${EMAIL}`; }) },
      { id: "a-resume", kind: "ACTION", label: "Open resume", hint: "PDF", keywords: "cv", run: visit("/resume.pdf") },
      { id: "a-github", kind: "ACTION", label: "Open GitHub", run: visit("https://github.com/Partha-zzz") },
      { id: "a-linkedin", kind: "ACTION", label: "Open LinkedIn", run: visit("https://www.linkedin.com/in/partha-sarathi-sarkar-7385a8367/") },
      ...PROJECTS.map((p): Command => ({ id: `w-${p.slug}`, kind: "PROJECT", label: p.title, keywords: `${p.category} ${p.technologies.join(" ")}`, run: go(`/projects/${p.slug}`) })),
      ...LAB_ITEMS.map((l): Command => ({ id: `l-${l.id}`, kind: "LAB", label: l.title, keywords: `${l.category} ${l.technologies.join(" ")}`, run: go(`/lab/${l.slug || l.id}`) })),
      ...CREDENTIALS.map((c): Command => ({ id: `c-${c.id}`, kind: "CERTIFICATE", label: c.title, keywords: `${c.organization} ${c.category} ${c.type}`, run: go(`/certifications?view=${c.id}`) })),
    ];
  }, [router, toggleTheme]);

  const words = query.toLowerCase().split(/\s+/).filter(Boolean);
  const results = words.length
    ? commands.filter((c) => {
        const text = `${c.label} ${c.kind} ${c.hint ?? ""} ${c.keywords ?? ""}`.toLowerCase();
        return words.every((w) => text.includes(w));
      })
    : commands.filter((c) => c.kind === "PAGE" || c.kind === "ACTION" || c.kind === "PROJECT");
  const index = Math.min(selected, results.length - 1);

  const execute = (command?: Command) => {
    if (!command) return;
    close();
    void command.run();
  };

  const select = (i: number) => {
    setSelected(i);
    listRef.current?.children[i]?.scrollIntoView({ block: "nearest" });
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (results.length) select((index + (e.key === "ArrowDown" ? 1 : -1) + results.length) % results.length);
    } else if (e.key === "Enter") {
      e.preventDefault();
      execute(results[index]);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      aria-label="Search the portfolio"
      onClick={(e) => {
        if (e.target === e.currentTarget) close();
      }}
      className="m-auto mt-[12vh] w-[min(640px,calc(100vw-24px))] bg-transparent p-0 pb-3 pr-3 backdrop:bg-ink/75 overflow-visible"
    >
      <div className="bg-paper text-fg border-3 border-line rounded-2xl shadow-[10px_10px_0_#FFD600] overflow-hidden">
        <div className="flex items-center gap-3 px-4 border-b-3 border-line bg-sun text-ink">
          <Search className="w-5 h-5 stroke-[3] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setSelected(0);
            }}
            onKeyDown={onKeyDown}
            role="combobox"
            aria-expanded="true"
            aria-controls="palette-results"
            aria-activedescendant={results[index] ? `palette-${results[index].id}` : undefined}
            aria-label="Search pages, projects, experiments and certificates"
            placeholder="Try “python”, “nasa” or “dark”"
            className="w-full bg-transparent py-4 text-lg font-bold placeholder:text-ink/60 outline-none"
          />
          <button type="button" onClick={close} className="font-mono text-xs font-bold border-2 border-ink rounded px-2 py-1 bg-white shrink-0">ESC</button>
        </div>

        <ul ref={listRef} id="palette-results" role="listbox" aria-label="Results" className="max-h-[52vh] overflow-y-auto p-2">
          {results.map((c, i) => {
            const Icon = ICONS[c.kind];
            const isSelected = i === index;
            return (
              <li
                key={c.id}
                id={`palette-${c.id}`}
                role="option"
                aria-selected={isSelected}
                onPointerMove={() => setSelected(i)}
                onClick={() => execute(c)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg border-2 cursor-pointer ${isSelected ? "bg-grape text-white border-line" : "border-transparent"}`}
              >
                <Icon className="w-4 h-4 stroke-[2.5] shrink-0" aria-hidden="true" />
                <span className="font-bold truncate">{c.label}</span>
                <span className="ml-auto font-mono text-[11px] font-bold opacity-80 truncate max-w-[45%]">{c.hint ?? c.kind}</span>
              </li>
            );
          })}
          {results.length === 0 && (
            <li className="p-6 text-center font-bold flex flex-col items-center gap-2">
              <FileText className="w-7 h-7" aria-hidden="true" />
              Nothing matches “{query}”. Try a tool like SQL or React.
            </li>
          )}
        </ul>

        <p className="hidden sm:flex gap-4 px-4 py-2.5 border-t-3 border-line bg-subtle font-mono text-[11px] font-bold text-mute">
          <span>↑↓ MOVE</span>
          <span>ENTER OPEN</span>
          <span>/ OR CTRL+K FROM ANYWHERE</span>
        </p>
      </div>
    </dialog>
  );
}
