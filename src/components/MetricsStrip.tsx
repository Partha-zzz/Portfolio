import React from "react";
import { METRICS } from "../data/metrics";
import CountUp from "./CountUp";

export default function MetricsStrip() {
  return (
    <section aria-label="Numbers so far">
      <dl className="grid grid-cols-2 lg:grid-cols-4 bg-paper border-3 border-line rounded-2xl overflow-hidden brutal-shadow-md [&>*]:border-line [&>*:nth-child(odd)]:border-r-3 [&>*:nth-child(-n+2)]:border-b-3 lg:[&>*]:border-b-0 lg:[&>*:not(:last-child)]:border-r-3">
        {METRICS.map((metric) => (
          <div key={metric.id} className="p-5 md:p-7 flex flex-col justify-between gap-3 text-fg transition-colors hover:bg-sun hover:text-ink">
            <dd className="font-extrabold text-6xl md:text-8xl tracking-tighter leading-[0.85] tabular-nums">
              <CountUp value={metric.numericValue} />
            </dd>
            <dt className="font-mono text-xs md:text-sm font-bold leading-snug order-last">{metric.label}</dt>
          </div>
        ))}
      </dl>
    </section>
  );
}
