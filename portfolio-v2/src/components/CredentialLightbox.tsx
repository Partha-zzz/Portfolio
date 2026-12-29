"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { Credential } from "../data/credentials";

interface Props {
  items: Credential[];
  activeId: string;
  onChange: (id: string) => void;
  onClose: () => void;
}

/** Full-size certificate viewer. Arrow keys move between certificates, Escape closes. */
export default function CredentialLightbox({ items, activeId, onChange, onClose }: Props) {
  const index = Math.max(0, items.findIndex((c) => c.id === activeId));
  const cred = items[index];
  const dialogRef = useRef<HTMLDivElement>(null);

  // Move focus into the dialog, lock page scroll, and give focus back on close.
  useEffect(() => {
    const opener = document.activeElement as HTMLElement | null;
    dialogRef.current?.focus();
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const go = (step: number) => onChange(items[(index + step + items.length) % items.length].id);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") go(1);
      else if (e.key === "ArrowLeft") go(-1);
      else if (e.key === "Tab" && dialogRef.current) {
        const nodes = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
        const first = nodes[0];
        const last = nodes[nodes.length - 1];
        if (e.shiftKey && (document.activeElement === first || document.activeElement === dialogRef.current)) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [index, items, onChange, onClose]);

  if (!cred) return null;
  const step = (n: number) => onChange(items[(index + n + items.length) % items.length].id);
  const btn = "p-2 border-2 border-line rounded-lg bg-subtle text-fg hover:bg-[#FFD600] hover:text-ink transition-colors";

  return (
    <div className="fixed inset-0 z-[80] flex items-center justify-center p-3 sm:p-6">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose} className="absolute inset-0 bg-ink/85" />
      <motion.div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label={cred.title}
        tabIndex={-1}
        initial={{ opacity: 0, y: 30, rotate: -1 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, y: 30 }}
        transition={{ type: "spring", stiffness: 380, damping: 28 }}
        className="relative w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-paper text-fg border-3 border-line rounded-2xl shadow-[10px_10px_0_#FFD600] outline-none"
      >
        <div className="sticky top-0 z-10 bg-paper border-b-3 border-line px-4 sm:px-6 py-3 flex items-center justify-between gap-3">
          <span className="font-mono text-xs font-bold truncate">{cred.organization} / {cred.date}</span>
          <div className="flex items-center gap-2 shrink-0">
            {items.length > 1 && (
              <>
                <span className="font-mono text-xs font-bold tabular-nums mr-1">{index + 1}/{items.length}</span>
                <button type="button" onClick={() => step(-1)} aria-label="Previous certificate" className={btn}><ArrowLeft className="w-4 h-4 stroke-[3]" /></button>
                <button type="button" onClick={() => step(1)} aria-label="Next certificate" className={btn}><ArrowRight className="w-4 h-4 stroke-[3]" /></button>
              </>
            )}
            <button type="button" onClick={onClose} aria-label="Close" className="p-2 border-2 border-line rounded-lg bg-sun text-ink"><X className="w-4 h-4 stroke-[3]" /></button>
          </div>
        </div>

        <div className="relative w-full h-[46vh] sm:h-[56vh] bg-ink border-b-3 border-line">
          <Image key={cred.id} src={cred.image} alt={`${cred.title} certificate`} fill sizes="(max-width: 1024px) 100vw, 900px" className="object-contain p-3" />
        </div>

        <div className="p-5 sm:p-7 space-y-4">
          <div className="flex flex-wrap gap-2 font-mono text-xs font-bold">
            <span className="px-2.5 py-1 bg-grape text-white border-2 border-line rounded">{cred.type}</span>
            {cred.badge && <span className="px-2.5 py-1 bg-sun text-ink border-2 border-line rounded">{cred.badge}</span>}
            <span className="px-2.5 py-1 bg-subtle border-2 border-line rounded">{cred.category}</span>
          </div>
          <h3 className="text-2xl sm:text-3xl font-extrabold uppercase leading-tight text-balance">{cred.title}</h3>
          <p className="font-medium text-mute leading-relaxed max-w-[68ch]">{cred.description}</p>
          {cred.id === "nasa-space-apps-2026" && (
            <Link href="/projects/nasas-forgotten-legacy" className="brutal-btn inline-block rounded-md bg-sun text-ink font-bold text-sm px-4 py-2.5">
              VIEW PROJECT CASE STUDY →
            </Link>
          )}
        </div>
      </motion.div>
    </div>
  );
}
