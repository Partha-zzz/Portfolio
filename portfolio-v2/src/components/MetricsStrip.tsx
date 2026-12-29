"use client";

import React, { useEffect, useRef } from "react";
import { animate, useInView, useReducedMotion } from "framer-motion";
import { MetricItem, METRICS } from "../data/metrics";

function Metric({ metric }: { metric: MetricItem }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-40px" });
  const reduced = useReducedMotion();

  // Counts up by writing to the node; the real value is what gets server-rendered.
  useEffect(() => {
    const node = ref.current;
    if (!node || !inView || reduced) return;
    const controls = animate(0, metric.numericValue, {
      duration: 0.7,
      ease: "easeOut",
      onUpdate: (v) => {
        node.textContent = String(Math.round(v));
      },
    });
    return () => controls.stop();
  }, [inView, reduced, metric.numericValue]);

  return (
    <div className="p-5 md:p-7 flex flex-col justify-between gap-3 text-fg transition-colors hover:bg-sun hover:text-ink">
      <dd className="font-extrabold text-6xl md:text-8xl tracking-tighter leading-[0.85] tabular-nums">
        <span ref={ref}>{metric.value}</span>
      </dd>
      <dt className="font-mono text-xs md:text-sm font-bold leading-snug order-last">{metric.label}</dt>
    </div>
  );
}

export default function MetricsStrip() {
  return (
    <section aria-label="Numbers so far">
      <dl className="grid grid-cols-2 lg:grid-cols-4 bg-paper border-3 border-line rounded-2xl overflow-hidden brutal-shadow-md [&>*]:border-line [&>*:nth-child(odd)]:border-r-3 [&>*:nth-child(-n+2)]:border-b-3 lg:[&>*]:border-b-0 lg:[&>*:not(:last-child)]:border-r-3">
        {METRICS.map((metric) => (
          <Metric key={metric.id} metric={metric} />
        ))}
      </dl>
    </section>
  );
}
