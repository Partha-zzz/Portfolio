import React from "react";
import BrutalButton from "../components/BrutalButton";
import Sticker from "../components/Sticker";

export default function NotFound() {
  return (
    <section className="py-10 md:py-16">
      <div className="relative bg-grape text-white border-3 border-line rounded-3xl brutal-shadow-lg p-8 md:p-14 overflow-hidden min-h-[60vh] flex flex-col justify-end">
        {[["4", "left-[8%] top-10", -8], ["0", "left-[36%] top-16", 5], ["4", "left-[64%] top-8", 11]].map(([digit, position, rotate], i) => (
          <Sticker key={i} rotate={Number(rotate)} className={String(position)}>
            <span className="block bg-sun text-ink border-3 border-ink rounded-2xl px-5 md:px-9 font-extrabold text-[22vw] md:text-[190px] leading-[1.05] shadow-[8px_8px_0_#111111]">{digit}</span>
          </Sticker>
        ))}
        <div className="relative pt-[44vw] md:pt-72 space-y-5">
          <h1 className="text-4xl md:text-6xl font-extrabold uppercase tracking-tight">This page doesn&apos;t exist.</h1>
          <p className="text-lg font-medium max-w-[48ch]">You can still drag the numbers around. When you are done, head back to something real.</p>
          <div className="flex flex-wrap gap-4">
            <BrutalButton href="/" variant="yellow" icon>BACK TO SUMMARY</BrutalButton>
            <BrutalButton href="/work" variant="white">SEE MY WORK</BrutalButton>
          </div>
        </div>
      </div>
    </section>
  );
}
