"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Eraser } from "lucide-react";
import { Pt, readDigit, Stroke, writeDigit } from "../lib/digitNet";

const W = 320;
const H = 200;
const DEMO = [7, 3, 8, 5, 2, 9, 4, 6];
/** A stroke that starts this long after the last one is a new number, not more of the old one. */
const NEW_NUMBER_AFTER = 1800;

type Mood = "hello" | "thinking" | "sure" | "unsure";

interface Guess {
  probs: number[];
  best: number;
  second: number;
}

function toGuess(probs: number[]): Guess {
  const order = probs.map((_, d) => d).sort((a, b) => probs[b] - probs[a]);
  return { probs, best: order[0], second: order[1] };
}

/** "a 7", but "an 8" */
const named = (d: number) => `${d === 8 ? "an" : "a"} ${d}`;

const toPath = (strokes: Stroke[]) =>
  strokes
    .map((s) => `M${s.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join("L")}${s.length === 1 ? "h0.1" : ""}`)
    .join("");

const strokeLength = (strokes: Stroke[]) =>
  strokes.reduce((sum, s) => sum + s.reduce((n, p, i) => (i ? n + Math.hypot(p.x - s[i - 1].x, p.y - s[i - 1].y) : n), 0), 0);

const MOUTHS: Record<Mood, React.ReactNode> = {
  hello: <path d="M84 113 Q100 124 116 113" />,
  thinking: <path d="M90 116 H110" />,
  sure: <path d="M80 109 H120 Q118 128 100 128 Q82 128 80 109 Z" fill="#F7F7F2" />,
  unsure: <path d="M82 117 Q88 110 94 117 T106 117 T118 117" />,
};

function Head({ mood, pupils }: { mood: Mood; pupils: React.RefObject<SVGGElement | null> }) {
  return (
    <svg viewBox="0 0 200 164" className="block w-full h-auto overflow-visible" aria-hidden="true">
      <g stroke="#111111" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round">
        <path d="M100 34 V20" stroke="var(--foreground)" />
        <circle cx="100" cy="13" r="9" fill={mood === "thinking" ? "#FFFFFF" : "#635BFF"} />
        <rect x="80" y="140" width="40" height="30" fill="#D9D9D4" />
        <rect x="8" y="70" width="22" height="42" rx="7" fill="#635BFF" />
        <rect x="170" y="70" width="22" height="42" rx="7" fill="#635BFF" />
        <rect x="24" y="33" width="152" height="112" rx="26" fill="#FFD600" />
        <rect x="40" y="50" width="120" height="86" rx="18" fill="#111111" />
      </g>
      <g className="bot-blink">
        <ellipse cx="74" cy="81" rx="15" ry="18" fill="#F7F7F2" />
        <ellipse cx="126" cy="81" rx="15" ry="18" fill="#F7F7F2" />
        <g ref={pupils} className="transition-transform duration-100 ease-out">
          <circle cx="74" cy="81" r="8" fill="#111111" />
          <circle cx="126" cy="81" r="8" fill="#111111" />
          <circle cx="77" cy="78" r="2.5" fill="#FFFFFF" />
          <circle cx="129" cy="78" r="2.5" fill="#FFFFFF" />
        </g>
      </g>
      <g fill="none" stroke="#F7F7F2" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round">
        {MOUTHS[mood]}
      </g>
    </svg>
  );
}

/** A robot that reads the number you draw on its chest. */
export default function DigitBot() {
  const reduced = useReducedMotion();
  const rootRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<HTMLDivElement>(null);
  const padRef = useRef<SVGSVGElement>(null);
  const inkRef = useRef<SVGPathElement>(null);
  const pupilsRef = useRef<SVGGElement>(null);
  const strokesRef = useRef<Stroke[]>([]);
  const drawingRef = useRef(false);
  const lastRef = useRef({ read: 0, lifted: 0 });
  const inView = useInView(rootRef, { amount: 0.3 });

  // What the robot is writing by itself; null once the visitor takes over.
  const [script, setScript] = useState<{ digits: number[]; loop: boolean } | null>({ digits: DEMO, loop: true });
  const [guess, setGuess] = useState<Guess | null>(null);
  const [busy, setBusy] = useState(false);
  const yours = script === null;

  const lookAt = useCallback((clientX: number, clientY: number) => {
    const head = headRef.current?.getBoundingClientRect();
    if (!head || !pupilsRef.current) return;
    const dx = clientX - (head.left + head.width / 2);
    const dy = clientY - (head.top + head.height / 2);
    const reach = Math.min(1, Math.hypot(dx, dy) / 160) / (Math.hypot(dx, dy) || 1);
    pupilsRef.current.style.transform = `translate(${(dx * reach * 6).toFixed(1)}px, ${(dy * reach * 8).toFixed(1)}px)`;
  }, []);

  const paint = useCallback((strokes: Stroke[]) => {
    inkRef.current?.setAttribute("d", toPath(strokes));
  }, []);

  const read = useCallback(() => {
    // A dot or a tiny mark is not a number yet.
    if (strokeLength(strokesRef.current) < 30) return setGuess(null);
    setGuess(toGuess(readDigit(strokesRef.current)));
  }, []);

  // The robot writes numbers on its own until someone draws.
  useEffect(() => {
    if (!script || !inView) return;
    const box = { x: W / 2 - 75, y: 22, size: 150 };
    let raf = 0;
    let timer = 0;

    const play = (turn: number) => {
      const full = writeDigit(script.digits[turn % script.digits.length], box.x, box.y, box.size);
      const total = full.reduce((n, s) => n + s.length, 0);
      const finish = () => {
        strokesRef.current = full;
        paint(full);
        read();
        setBusy(false);
        if (script.loop && !reduced) timer = window.setTimeout(() => play(turn + 1), 2600);
      };
      setGuess(null);
      if (reduced) return finish();
      setBusy(true);
      const start = performance.now();
      const tick = (now: number) => {
        let left = Math.ceil(((now - start) / 1100) * total);
        if (left >= total) return finish();
        const partial: Stroke[] = [];
        let tip: Pt | undefined;
        for (const stroke of full) {
          if (left <= 0) break;
          partial.push(stroke.slice(0, left));
          tip = stroke[Math.min(left, stroke.length) - 1];
          left -= stroke.length;
        }
        paint(partial);
        const rect = padRef.current?.getBoundingClientRect();
        if (rect && tip) lookAt(rect.left + (tip.x / W) * rect.width, rect.top + (tip.y / H) * rect.height);
        raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(() => play(0));
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(timer);
    };
  }, [script, inView, reduced, paint, read, lookAt]);

  // Eyes follow the mouse once the robot has stopped writing.
  useEffect(() => {
    if (!inView || busy || reduced) return;
    const follow = (e: PointerEvent) => lookAt(e.clientX, e.clientY);
    window.addEventListener("pointermove", follow, { passive: true });
    return () => window.removeEventListener("pointermove", follow);
  }, [inView, busy, reduced, lookAt]);

  const pointFrom = (e: React.PointerEvent<SVGSVGElement>): Pt => {
    const rect = e.currentTarget.getBoundingClientRect();
    return {
      x: Math.max(0, Math.min(W, ((e.clientX - rect.left) / rect.width) * W)),
      y: Math.max(0, Math.min(H, ((e.clientY - rect.top) / rect.height) * H)),
    };
  };

  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (e.button !== 0 || !e.isPrimary) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    if (!yours || e.timeStamp - lastRef.current.lifted > NEW_NUMBER_AFTER) {
      strokesRef.current = [];
      setGuess(null);
    }
    setScript(null);
    setBusy(true);
    drawingRef.current = true;
    strokesRef.current = [...strokesRef.current, [pointFrom(e)]];
    paint(strokesRef.current);
  };

  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawingRef.current) return;
    strokesRef.current[strokesRef.current.length - 1].push(pointFrom(e));
    paint(strokesRef.current);
    lookAt(e.clientX, e.clientY);
    if (e.timeStamp - lastRef.current.read > 90) {
      lastRef.current.read = e.timeStamp;
      read();
    }
  };

  const onUp = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!drawingRef.current) return;
    drawingRef.current = false;
    lastRef.current.lifted = e.timeStamp;
    setBusy(false);
    read();
  };

  const clear = () => {
    strokesRef.current = [];
    paint([]);
    setScript(null);
    setGuess(null);
    setBusy(false);
  };

  const sure = guess !== null && guess.probs[guess.best] >= 0.7;
  const mood: Mood = busy ? "thinking" : !guess ? "hello" : sure ? "sure" : "unsure";
  const percent = guess ? Math.min(99, Math.round(guess.probs[guess.best] * 100)) : 0;

  let title = "Draw a number!";
  let note = "I will guess what it is.";
  if (busy) {
    title = guess && yours ? `Is it ${named(guess.best)}?` : "Hmm...";
    note = yours ? "Keep going, I am watching." : "Let me read this one.";
  } else if (guess) {
    title = sure ? `That's ${named(guess.best)}!` : `${guess.best}? Or ${guess.second}?`;
    note = yours ? `I am ${percent}% sure. Try another!` : "Now you draw one for me.";
  }

  return (
    <div ref={rootRef} className="w-full max-w-[540px] mx-auto">
      {/* Head and speech bubble */}
      <div className="flex items-end gap-5 sm:gap-7 pl-4 sm:pl-6">
        <div ref={headRef} className="w-[39%] shrink-0">
          <Head mood={mood} pupils={pupilsRef} />
        </div>
        <div className="relative flex-1 mb-6 mr-2 bg-paper text-fg border-3 border-line rounded-2xl brutal-shadow px-4 py-3 sm:px-5 sm:py-4">
          <svg viewBox="0 0 24 30" className="absolute -left-[21px] bottom-4 w-6 h-[30px]" aria-hidden="true">
            <path d="M24 2 L3 24 L24 24" fill="var(--card)" stroke="var(--border)" strokeWidth="3" strokeLinejoin="round" />
          </svg>
          <p aria-live={yours && !busy ? "polite" : "off"}>
            <span className="block text-[22px] sm:text-[26px] whitespace-nowrap font-extrabold tracking-tight leading-tight">{title}</span>
            <span className="block mt-1 text-sm sm:text-base font-medium text-mute leading-snug min-h-[2lh]">{note}</span>
          </p>
        </div>
      </div>

      {/* Body */}
      <div className="relative z-10 mx-3 sm:mx-5">
        <span className="absolute -left-4 sm:-left-6 top-14 w-9 h-28 bg-[#FFD600] border-3 border-line rounded-full" aria-hidden="true" />
        <span className="absolute -right-4 sm:-right-6 top-14 w-9 h-28 bg-[#FFD600] border-3 border-line rounded-full" aria-hidden="true" />

        <div className="relative bg-[#635BFF] border-3 border-line rounded-[28px] brutal-shadow-lg p-4 sm:p-5">
          <div className="relative bg-[#F7F7F2] border-3 border-[#111111] rounded-2xl overflow-hidden">
            <svg
              ref={padRef}
              viewBox={`0 0 ${W} ${H}`}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onUp}
              data-cursor="DRAW"
              role="img"
              aria-label="Drawing pad. Draw a number from 0 to 9 and the robot guesses it. You can also press a number key below."
              className="block w-full h-auto touch-none select-none cursor-crosshair"
            >
              {yours && !guess && !busy && (
                <text x={W / 2} y={H / 2 + 8} textAnchor="middle" fontSize="22" fontWeight="700" fill="#8A8A84">
                  Draw here
                </text>
              )}
              <path
                ref={inkRef}
                fill="none"
                stroke="#111111"
                strokeWidth="15"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <button
              type="button"
              onClick={clear}
              className="absolute top-2.5 right-2.5 inline-flex items-center gap-1.5 bg-white text-[#111111] hover:bg-[#FFD600] border-2 border-[#111111] rounded-lg px-2.5 py-1.5 text-sm font-bold"
            >
              <Eraser className="w-4 h-4" aria-hidden="true" /> Clear
            </button>
          </div>

          {/* One key per digit; each fills up with how likely the robot thinks it is */}
          <div className="grid grid-cols-10 gap-1 sm:gap-1.5 mt-4" role="group" aria-label="Ask the robot to write a number">
            {Array.from({ length: 10 }, (_, d) => {
              const p = guess ? guess.probs[d] : 0;
              const best = guess?.best === d;
              return (
                <button
                  key={d}
                  type="button"
                  onClick={() => setScript({ digits: [d], loop: false })}
                  aria-label={`Write ${named(d)}`}
                  className={`relative h-12 overflow-hidden bg-white text-[#111111] border-2 sm:border-3 border-[#111111] rounded-lg font-extrabold text-lg sm:text-xl transition-transform duration-200 ${
                    best ? "-translate-y-1.5 shadow-[0_6px_0_#111111]" : "hover:-translate-y-0.5"
                  }`}
                >
                  <span
                    className="absolute inset-0 bg-[#FFD600] origin-bottom transition-transform duration-300"
                    style={{ transform: `scaleY(${p.toFixed(3)})` }}
                    aria-hidden="true"
                  />
                  <span className="relative">{d}</span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="relative flex justify-center gap-[22%]" aria-hidden="true">
          <span className="w-20 h-9 -mt-[3px] bg-[#FFD600] border-3 border-line rounded-b-xl" />
          <span className="w-20 h-9 -mt-[3px] bg-[#FFD600] border-3 border-line rounded-b-xl" />
        </div>
      </div>
    </div>
  );
}
