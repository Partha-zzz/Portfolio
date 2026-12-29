"use client";

import React from "react";
import { motion } from "framer-motion";

interface PostcardProps {
  name: string;
  subject: string;
  message: string;
  sent: boolean;
}

/** Fills itself in as the visitor types in the contact form, then gets stamped once sent. */
export default function Postcard({ name, subject, message, sent }: PostcardProps) {
  return (
    <div aria-hidden="true" className="relative bg-[#FFFDF2] text-ink border-3 border-ink rounded-xl shadow-[9px_9px_0_#FFD600] p-5 rotate-[-1.5deg] grid grid-cols-[1fr_124px] gap-4 min-h-60">
      <div className="min-w-0 border-r-2 border-dashed border-ink pr-4 flex flex-col">
        <p className="font-extrabold text-lg leading-tight break-words line-clamp-2">{subject || "Your subject"}</p>
        <p className={`mt-2 text-sm font-medium leading-relaxed whitespace-pre-wrap break-words line-clamp-6 ${message ? "" : "text-ink/60"}`}>
          {message || "Start typing and your message appears here."}
        </p>
        <p className="mt-auto pt-3 font-bold truncate">From {name || "you"}</p>
      </div>
      <div className="flex flex-col justify-between">
        <div className="self-end w-20 h-24 bg-[#635BFF] border-3 border-ink outline-2 outline-dashed outline-ink outline-offset-4 m-1.5 flex flex-col items-center justify-center text-white">
          <span className="text-3xl leading-none">⚡</span>
          <span className="font-mono text-[10px] font-bold mt-1.5">AI/ML 2026</span>
        </div>
        <div className="font-bold text-sm leading-snug">
          <span className="block border-b-2 border-ink pb-1">Partha</span>
          <span className="block border-b-2 border-ink py-1">CSE × AI/ML</span>
          <span className="block pt-1">Internet</span>
        </div>
      </div>
      {sent && (
        <motion.span
          initial={{ scale: 2.4, opacity: 0, rotate: -30 }}
          animate={{ scale: 1, opacity: 1, rotate: -14 }}
          transition={{ type: "spring", stiffness: 420, damping: 20 }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 border-4 border-[#4B44D6] text-[#4B44D6] bg-white font-extrabold text-4xl tracking-tight px-4 py-1 rounded-lg"
        >
          SENT
        </motion.span>
      )}
    </div>
  );
}
