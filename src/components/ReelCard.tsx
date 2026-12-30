"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Play } from "lucide-react";
import { AiVideo } from "../data/aiVideos";
import { InstagramIcon, YoutubeIcon } from "./Icons";

const PLATFORMS = {
  Instagram: { Icon: InstagramIcon, tone: "bg-[#FFD600] text-ink" },
  YouTube: { Icon: YoutubeIcon, tone: "bg-[#635BFF] text-white" },
};

/** Links to a video. A silent clip plays on hover or keyboard focus, and once when it scrolls into view on a touch screen. */
export default function ReelCard({ video }: { video: AiVideo }) {
  const cardRef = useRef<HTMLAnchorElement>(null);
  const clipRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const inView = useInView(cardRef, { amount: 0.8 });
  const reduced = useReducedMotion();
  const { Icon, tone } = PLATFORMS[video.platform];

  const play = useCallback(
    (loop: boolean) => {
      const clip = clipRef.current;
      if (!clip || reduced) return;
      clip.loop = loop;
      clip.currentTime = 0;
      clip.play().catch(() => {}); // rejects when the pointer leaves before the clip has loaded
    },
    [reduced]
  );
  const stop = useCallback(() => clipRef.current?.pause(), []);

  useEffect(() => {
    if (!window.matchMedia("(hover: none)").matches) return;
    if (inView) play(false);
    else stop();
  }, [inView, play, stop]);

  return (
    <a
      ref={cardRef}
      href={video.href}
      target="_blank"
      rel="noopener noreferrer"
      data-cursor="WATCH"
      onPointerEnter={(e) => e.pointerType === "mouse" && play(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && stop()}
      onFocus={(e) => e.currentTarget.matches(":focus-visible") && play(true)}
      onBlur={stop}
      className="group relative h-full flex flex-col border-3 border-white rounded-2xl overflow-hidden bg-ink transition-transform duration-200 hover:-translate-y-2"
    >
      <span className="relative block aspect-[9/16] overflow-hidden">
        <Image src={video.poster} alt="" fill sizes="(min-width: 1024px) 220px, (min-width: 640px) 30vw, 68vw" className="object-cover" />
        <video
          ref={clipRef}
          src={video.clip}
          muted
          playsInline
          preload="none"
          aria-hidden="true"
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className={`absolute inset-0 size-full object-cover ${playing ? "" : "opacity-0"}`}
        />
        <span className={`absolute left-3 bottom-3 size-11 grid place-items-center rounded-full border-3 border-ink bg-white text-ink transition-opacity ${playing ? "opacity-0" : ""}`}>
          <Play className="size-4 fill-current translate-x-px" aria-hidden="true" />
        </span>
      </span>

      <span className={`flex-1 flex flex-col gap-2.5 p-4 border-t-3 border-white ${tone}`}>
        <span className="flex items-start justify-between gap-2">
          <span className="font-extrabold text-5xl xl:text-6xl tracking-tighter leading-[0.8]">{video.views}</span>
          <ArrowUpRight className="size-6 shrink-0 stroke-[2.5] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
        </span>
        <span className="flex items-center gap-1.5 font-mono text-xs font-bold">
          <Icon className="size-4 shrink-0" />
          views on {video.platform}
        </span>
        <span className="font-bold leading-snug">
          {video.title}
          <span className="sr-only"> (opens in a new tab)</span>
        </span>
      </span>
    </a>
  );
}
