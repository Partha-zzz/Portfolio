"use client";

import React, { useEffect, useRef, useSyncExternalStore } from "react";

const QUERY = "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)";

function useCursorAllowed() {
  return useSyncExternalStore(
    (notify) => {
      const media = window.matchMedia(QUERY);
      media.addEventListener("change", notify);
      return () => media.removeEventListener("change", notify);
    },
    () => window.matchMedia(QUERY).matches,
    () => false
  );
}

/**
 * A chunky arrow whose tip is the real hotspot, with a small tag beside it, so
 * the label never covers what you are pointing at. Writes styles directly to
 * avoid a React render on every mouse move.
 */
export default function CustomCursor() {
  const allowed = useCursorAllowed();
  const rootRef = useRef<HTMLDivElement>(null);
  const arrowRef = useRef<SVGPathElement>(null);
  const tagRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    const arrow = arrowRef.current;
    const tag = tagRef.current;
    if (!allowed || !root || !arrow || !tag) return;

    const html = document.documentElement;
    const last = { x: 0, y: 0 };

    const refresh = (target: EventTarget | null) => {
      const el = target instanceof Element ? target : null;
      const label = el?.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? "";
      const clickable = Boolean(el?.closest("a, button, [role='button'], label, summary"));
      if (tag.textContent !== label) tag.textContent = label;
      tag.style.opacity = label ? "1" : "0";
      arrow.style.fill = clickable || label ? "#FFD600" : "#FFFFFF";
    };

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      html.classList.add("has-custom-cursor");
      last.x = e.clientX;
      last.y = e.clientY;
      root.style.opacity = "1";
      root.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      refresh(e.target);
    };
    const onScroll = () => refresh(document.elementFromPoint(last.x, last.y));
    const onLeave = () => {
      root.style.opacity = "0";
    };
    const onDown = () => root.classList.add("is-down");
    const onUp = () => root.classList.remove("is-down");

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    html.addEventListener("mouseleave", onLeave);
    return () => {
      html.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      html.removeEventListener("mouseleave", onLeave);
    };
  }, [allowed]);

  if (!allowed) return null;

  return (
    <div ref={rootRef} aria-hidden="true" className="group/cursor fixed top-0 left-0 z-[9999] pointer-events-none opacity-0 will-change-transform">
      <svg viewBox="0 0 28 32" className="w-7 h-8 -ml-[3px] -mt-[2px] transition-transform duration-100 group-[.is-down]/cursor:scale-[0.82]" style={{ transformOrigin: "3px 2px" }}>
        <path d="M3 2 L3 26 L9.5 20.5 L14 30 L19 27.6 L14.6 18.4 L23 17.5 Z" fill="#111111" transform="translate(2 1.5)" />
        <path ref={arrowRef} d="M3 2 L3 26 L9.5 20.5 L14 30 L19 27.6 L14.6 18.4 L23 17.5 Z" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" strokeLinejoin="round" />
      </svg>
      <span ref={tagRef} className="absolute left-6 top-6 whitespace-nowrap bg-[#111111] text-[#FFD600] font-mono text-[11px] font-bold px-2 py-1 rounded opacity-0" />
    </div>
  );
}
