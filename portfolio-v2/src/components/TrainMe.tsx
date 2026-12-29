"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Pause, Play, RotateCcw } from "lucide-react";
import { makePreset, Point, Preset, PRESETS, TinyNet } from "../lib/tinyNet";
import { useTheme } from "./ThemeProvider";

const COLS = 34;
const ROWS = 24;
const CELL = 20; // internal canvas pixels per block
const MAX_EPOCHS = 420;

interface Stats {
  epoch: number;
  loss: number;
  accuracy: number;
}

const PALETTE = {
  light: { ink: "#111111", yellow: ["#FFFBE0", "#FFF09A", "#FFE34D", "#FFD600"], purple: ["#EEEDFF", "#C9C6FF", "#9C97FF", "#635BFF"] },
  dark: { ink: "#0D0D0D", yellow: ["#33301F", "#6B5D16", "#A68E0C", "#E8C400"], purple: ["#26252F", "#38355F", "#4D479A", "#6259D6"] },
};

/** Hero playground: visitors place data points and a real network learns them live. */
export default function TrainMe() {
  const { theme } = useTheme();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const netRef = useRef<TinyNet | null>(null);
  const pointsRef = useRef<Point[]>([]);
  const inView = useInView(wrapRef, { amount: 0.3 });

  const [preset, setPreset] = useState<Preset | "YOURS">("MOONS");
  const [brush, setBrush] = useState<0 | 1>(1);
  const [running, setRunning] = useState(true);
  const [stats, setStats] = useState<Stats>({ epoch: 0, loss: 0, accuracy: 0 });

  const draw = useCallback(() => {
    const ctx = canvasRef.current?.getContext("2d");
    const net = netRef.current;
    if (!ctx || !net) return;
    const colors = PALETTE[theme];

    for (let row = 0; row < ROWS; row++) {
      for (let col = 0; col < COLS; col++) {
        const p = net.predict(((col + 0.5) / COLS) * 2 - 1, ((row + 0.5) / ROWS) * 2 - 1);
        const level = Math.min(3, Math.floor(Math.abs(p - 0.5) * 8));
        ctx.fillStyle = (p > 0.5 ? colors.purple : colors.yellow)[level];
        ctx.fillRect(col * CELL, row * CELL, CELL, CELL);
      }
    }

    ctx.lineWidth = 4;
    for (const point of pointsRef.current) {
      const x = ((point.x + 1) / 2) * COLS * CELL;
      const y = ((point.y + 1) / 2) * ROWS * CELL;
      ctx.fillStyle = point.label ? "#635BFF" : "#FFD600";
      ctx.strokeStyle = colors.ink;
      ctx.beginPath();
      if (point.label) ctx.arc(x, y, 9, 0, Math.PI * 2);
      else ctx.rect(x - 8, y - 8, 16, 16);
      ctx.fill();
      ctx.stroke();
    }
  }, [theme]);

  const publish = useCallback(() => {
    const net = netRef.current;
    if (net) setStats({ epoch: net.epoch, ...net.evaluate(pointsRef.current) });
  }, []);

  // The loop only runs while the canvas is on screen and there is something to learn.
  useEffect(() => {
    if (!netRef.current) {
      netRef.current = new TinyNet();
      pointsRef.current = makePreset("MOONS");
    }
    draw();
    if (!inView || !running) return;

    const net = netRef.current;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      while (net.epoch < MAX_EPOCHS) net.step(pointsRef.current);
    }

    let frame = 0;
    let raf = requestAnimationFrame(function tick() {
      frame++;
      if (net.epoch >= MAX_EPOCHS) {
        draw();
        publish();
        setRunning(false);
        return;
      }
      net.step(pointsRef.current);
      if (frame % 3 === 0) draw();
      if (frame % 9 === 0) publish();
      raf = requestAnimationFrame(tick);
    });
    return () => cancelAnimationFrame(raf);
  }, [draw, publish, inView, running]);

  const restart = (points: Point[]) => {
    netRef.current = new TinyNet(Math.floor(Math.random() * 1e6));
    pointsRef.current = points;
    draw();
    publish();
    // Toggle off then on so the loop picks up the fresh network.
    setRunning(false);
    requestAnimationFrame(() => setRunning(true));
  };

  const addPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    pointsRef.current = [
      ...pointsRef.current,
      {
        x: ((e.clientX - rect.left) / rect.width) * 2 - 1,
        y: ((e.clientY - rect.top) / rect.height) * 2 - 1,
        label: brush,
      },
    ];
    if (netRef.current) netRef.current.epoch = Math.min(netRef.current.epoch, MAX_EPOCHS - 260);
    setPreset("YOURS");
    draw();
    publish();
    setRunning(true);
  };

  const toggle = () => {
    if (!running && netRef.current && netRef.current.epoch >= MAX_EPOCHS) restart(pointsRef.current);
    else setRunning((r) => !r);
  };

  const chip = "font-mono text-[11px] font-bold px-2 py-1 border-2 border-line rounded transition-colors";

  return (
    <div ref={wrapRef} className="bg-paper border-3 border-line rounded-2xl brutal-shadow-lg overflow-hidden">
      {/* Title bar */}
      <div className="bg-grape text-white border-b-3 border-line px-4 py-2.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="w-3.5 h-3.5 rounded-full bg-sun border-2 border-ink" />
          <span className="w-3.5 h-3.5 rounded-full bg-white border-2 border-ink" />
          <span className="w-3.5 h-3.5 rounded-full bg-ink border-2 border-ink" />
        </div>
        <span className="font-mono text-xs font-bold truncate">train_me.ts</span>
      </div>

      {/* Dataset picker */}
      <div className="px-4 py-3 flex flex-wrap items-center gap-1.5 border-b-3 border-line">
        <span className="font-mono text-[11px] font-bold text-mute mr-1">DATASET</span>
        {PRESETS.map((name) => (
          <button
            key={name}
            type="button"
            aria-pressed={preset === name}
            onClick={() => {
              setPreset(name);
              restart(makePreset(name));
            }}
            className={`${chip} ${preset === name ? "bg-sun text-ink" : "bg-subtle text-fg hover:bg-sun hover:text-ink"}`}
          >
            {name}
          </button>
        ))}
      </div>

      <canvas
        ref={canvasRef}
        width={COLS * CELL}
        height={ROWS * CELL}
        onPointerDown={addPoint}
        data-cursor={brush ? "+ PURPLE" : "+ YELLOW"}
        role="img"
        aria-label={`Live neural network learning to separate yellow squares from purple circles. Training accuracy ${Math.round(stats.accuracy * 100)} percent.`}
        className="block w-full aspect-[17/12] [touch-action:manipulation] cursor-crosshair"
      />

      {/* Controls */}
      <div className="px-4 py-3 border-t-3 border-line flex flex-wrap items-center gap-2">
        <span className="font-mono text-[11px] font-bold text-mute">DROP</span>
        <button type="button" aria-pressed={brush === 0} onClick={() => setBrush(0)} className={`${chip} flex items-center gap-1.5 ${brush === 0 ? "bg-fg text-page" : "bg-subtle text-fg"}`}>
          <span className="w-3 h-3 bg-[#FFD600] border-2 border-ink" /> YELLOW
        </button>
        <button type="button" aria-pressed={brush === 1} onClick={() => setBrush(1)} className={`${chip} flex items-center gap-1.5 ${brush === 1 ? "bg-fg text-page" : "bg-subtle text-fg"}`}>
          <span className="w-3 h-3 rounded-full bg-[#635BFF] border-2 border-ink" /> PURPLE
        </button>
        <div className="flex gap-2 ml-auto">
          <button type="button" onClick={toggle} className={`${chip} bg-sun text-ink flex items-center gap-1`}>
            {running ? <Pause className="w-3 h-3 stroke-[3]" /> : <Play className="w-3 h-3 stroke-[3]" />}
            {running ? "PAUSE" : "TRAIN"}
          </button>
          <button type="button" onClick={() => restart(pointsRef.current)} aria-label="Forget everything and retrain" title="Forget everything and retrain" className={`${chip} bg-subtle text-fg hover:bg-sun hover:text-ink`}>
            <RotateCcw className="w-3.5 h-3.5 stroke-[3]" />
          </button>
        </div>
      </div>

      {/* Live readout */}
      <dl className="bg-ink text-white font-mono grid grid-cols-3 divide-x-2 divide-white/20 border-t-3 border-line">
        {[
          ["EPOCH", String(stats.epoch)],
          ["LOSS", stats.loss.toFixed(3)],
          ["TRAIN ACC", `${Math.round(stats.accuracy * 100)}%`],
        ].map(([label, value]) => (
          <div key={label} className="px-3 sm:px-4 py-2.5">
            <dt className="text-[10px] font-bold text-white/70">{label}</dt>
            <dd className="text-lg sm:text-xl font-bold text-[#FFD600] tabular-nums leading-tight">{value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}
