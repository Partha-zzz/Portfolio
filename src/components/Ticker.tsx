import React from "react";

interface TickerProps {
  items: string[];
  tone?: "sun" | "grape" | "ink";
  reverse?: boolean;
  className?: string;
}

const TONES = {
  sun: "bg-[#FFD600] text-[#111111]",
  grape: "bg-[#635BFF] text-white",
  ink: "bg-[#111111] text-[#FFD600]",
};

export default function Ticker({ items, tone = "sun", reverse = false, className = "" }: TickerProps) {
  return (
    <div className={`ticker overflow-hidden border-y-3 border-line py-2.5 md:py-3 ${TONES[tone]} ${className}`}>
      <div className={`ticker-track ${reverse ? "ticker-reverse" : ""}`}>
        {/* Two identical halves make the loop seamless; the copy is hidden from screen readers. */}
        {[0, 1].map((half) => (
          <ul key={half} aria-hidden={half === 1} className="flex shrink-0 items-center">
            {items.map((item) => (
              <li key={item} className="flex items-center gap-6 pr-6 font-black uppercase text-lg md:text-2xl tracking-tight whitespace-nowrap">
                {item}
                <svg viewBox="0 0 24 24" className="w-5 h-5 shrink-0" aria-hidden="true">
                  <path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6z" fill="currentColor" />
                </svg>
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
}
