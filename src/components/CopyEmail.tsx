"use client";

import React, { useEffect, useState } from "react";
import { Check, Copy } from "lucide-react";

export const EMAIL = "atomic.here007@gmail.com";

export default function CopyEmail({ className = "" }: { className?: string }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (state === "idle") return;
    const t = setTimeout(() => setState("idle"), 2200);
    return () => clearTimeout(t);
  }, [state]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setState("copied");
    } catch {
      setState("failed");
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      data-cursor="COPY"
      className={`group/copy w-full flex items-center justify-between gap-3 text-left font-mono font-bold text-sm sm:text-lg border-3 border-ink rounded-xl px-4 py-3.5 bg-white text-ink hover:bg-[#FFD600] transition-colors ${className}`}
    >
      <span className="truncate">{EMAIL}</span>
      <span aria-live="polite" className={`shrink-0 flex items-center gap-1.5 text-xs px-2.5 py-1 border-2 border-ink rounded ${state === "copied" ? "bg-grape text-white rotate-[-4deg]" : "bg-[#FFD600] group-hover/copy:bg-white"}`}>
        {state === "copied" ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Copy className="w-3.5 h-3.5 stroke-[3]" />}
        {state === "copied" ? "COPIED" : state === "failed" ? "SELECT IT" : "COPY"}
      </span>
    </button>
  );
}
