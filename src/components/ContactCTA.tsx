import React from "react";
import BrutalButton from "./BrutalButton";
import CopyEmail, { EMAIL } from "./CopyEmail";
import DeskIllustration from "./DeskIllustration";

export default function ContactCTA() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="on-ink bg-ink text-white border-3 border-line rounded-3xl shadow-[12px_12px_0_#FFD600] overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-7 p-7 sm:p-10 md:p-14 space-y-8">
          <h2 className="text-5xl sm:text-7xl xl:text-8xl font-extrabold tracking-tighter uppercase leading-[0.9]">
            Let&apos;s <br />
            <span className="inline-block bg-[#FFD600] text-ink px-3 -ml-1 my-1 rounded-xl transition-transform duration-200 hover:-rotate-2">build</span> <br />
            something.
          </h2>
          <p className="text-lg sm:text-xl font-medium text-white/90 max-w-[46ch] leading-relaxed">
            Have an idea, ML project or software collaboration? I&apos;m always
            open to discussing data challenges and intelligent software.
          </p>
          <div className="space-y-5 max-w-xl">
            <CopyEmail />
            <div className="flex flex-wrap gap-4">
              <BrutalButton href={`mailto:${EMAIL}`} variant="yellow" external icon>EMAIL ME</BrutalButton>
              <BrutalButton href="https://github.com/Partha-zzz" variant="purple" external icon>GITHUB</BrutalButton>
              <BrutalButton href="https://www.linkedin.com/in/partha-sarathi-sarkar-7385a8367/" variant="white" external icon>LINKEDIN</BrutalButton>
            </div>
          </div>
        </div>
        <div className="lg:col-span-5 bg-[#635BFF] border-t-3 lg:border-t-0 lg:border-l-3 border-white/90 flex items-center justify-center p-4 min-h-72">
          <DeskIllustration />
        </div>
      </div>
    </section>
  );
}
