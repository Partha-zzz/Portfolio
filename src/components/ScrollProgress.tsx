"use client";

import React, { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

const SECTIONS = [
  { id: "work", label: "Work" },
  { id: "ai-fluency", label: "AI fluency" },
  { id: "workflow", label: "Workflow" },
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "lab", label: "The Lab" },
  { id: "timeline", label: "Build log" },
  { id: "contact", label: "Contact" },
];

/** Slim section markers in the page gutter. Labels only appear on hover, so nothing is covered. */
export default function ScrollProgress() {
  const pathname = usePathname();
  const [active, setActive] = useState("");

  useEffect(() => {
    if (pathname !== "/") return;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    SECTIONS.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [pathname]);

  if (pathname !== "/") return null;

  return (
    <nav aria-label="Sections on this page" className="fixed right-1.5 top-1/2 -translate-y-1/2 z-40 hidden xl:block">
      <ul className="flex flex-col items-end gap-1">
        {SECTIONS.map((s) => {
          const isActive = active === s.id;
          return (
            <li key={s.id}>
              <a href={`#${s.id}`} aria-current={isActive ? "true" : undefined} className="group/dot relative flex items-center justify-end w-4 h-7">
                <span className="absolute right-6 whitespace-nowrap bg-ink text-[#FFD600] font-mono text-xs font-bold px-2 py-1 rounded opacity-0 translate-x-1 group-hover/dot:opacity-100 group-hover/dot:translate-x-0 group-focus-visible/dot:opacity-100 pointer-events-none transition-all">
                  {s.label}
                </span>
                <span className={`block w-3 border-2 border-[#111111] dark:border-[#E8E6DF] transition-all ${isActive ? "h-7 bg-[#FFD600]" : "h-3 bg-white dark:bg-[#222222] group-hover/dot:bg-[#635BFF]"}`} />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
