"use client";

import React, { useState } from "react";
import { LabItem } from "../data/lab";
import Artwork from "./Artwork";
import BrutalButton from "./BrutalButton";

const SPINE = ["bg-[#FFD600] text-ink", "bg-[#635BFF] text-white", "bg-[#D9D9D4] text-ink", "bg-[#FFD600] text-ink", "bg-[#635BFF] text-white"];

/** Experiments filed as strips. Opening one squeezes the rest. */
export default function LabStrips({ items }: { items: LabItem[] }) {
  const [open, setOpen] = useState(items[0]?.id);

  return (
    <div className="flex flex-col lg:flex-row lg:h-[500px] border-3 border-line rounded-2xl overflow-hidden brutal-shadow-lg divide-y-3 lg:divide-y-0 lg:divide-x-3 divide-line bg-paper">
      {items.map((item, i) => {
        const isOpen = item.id === open;
        return (
          <div
            key={item.id}
            className={`flex flex-col lg:flex-row min-w-0 lg:basis-0 transition-[flex-grow] duration-500 ease-[cubic-bezier(0.2,0.9,0.25,1)] motion-reduce:transition-none ${isOpen ? "lg:grow-[7]" : "lg:grow"}`}
          >
            <button
              type="button"
              onClick={() => setOpen(item.id)}
              aria-expanded={isOpen}
              aria-controls={`lab-${item.id}`}
              data-cursor={isOpen ? undefined : "OPEN"}
              className={`flex lg:flex-col items-center justify-between gap-4 px-5 py-4 lg:py-6 lg:px-0 text-left shrink-0 transition-colors ${isOpen ? "lg:w-20 lg:border-r-3 border-line" : "w-full hover:bg-ink hover:text-[#FFD600]"} ${SPINE[i % SPINE.length]}`}
            >
              <span className="font-mono text-xs font-bold shrink-0 order-last lg:order-first">{item.number.replace("EXP-", "")}</span>
              <span className="font-extrabold uppercase text-xl lg:text-2xl tracking-tight lg:[writing-mode:vertical-rl] lg:rotate-180 lg:max-h-[400px] lg:overflow-hidden leading-tight">
                {item.title}
              </span>
            </button>

            {isOpen && (
              <div id={`lab-${item.id}`} className="group flex-1 min-w-0 flex flex-col border-t-3 lg:border-t-0 border-line overflow-hidden">
                <div className="relative h-44 lg:h-[46%] shrink-0 border-b-3 border-line">
                  <Artwork slug={item.slug || item.id} />
                </div>
                <div className="flex-1 p-5 md:p-6 flex flex-col justify-between gap-5 lg:min-w-[460px]">
                  <div className="space-y-3">
                    <p className="font-mono text-xs font-bold text-mute">{item.status} / {item.category}</p>
                    <p className="font-medium text-fg leading-relaxed max-w-[62ch]">{item.description}</p>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <ul className="flex flex-wrap gap-1.5">
                      {item.technologies.slice(0, 4).map((tech) => (
                        <li key={tech} className="font-mono text-[11px] font-bold bg-subtle text-fg px-2 py-1 border-2 border-line rounded">{tech}</li>
                      ))}
                    </ul>
                    <BrutalButton href={`/lab/${item.slug || item.id}`} variant="yellow" icon>VIEW EXPERIMENT</BrutalButton>
                  </div>
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
