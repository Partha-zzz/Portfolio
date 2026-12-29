import React from "react";

/**
 * Flat, hand-drawn neo-brutalist scenes for each project and experiment.
 * Shapes with the `art-nudge` class move when the parent `.group` is hovered.
 */

const INK = "#111111";
const SUN = "#FFD600";
const GRAPE = "#635BFF";
const CREAM = "#F7F7F2";
const STONE = "#D9D9D4";

const nudge = (transform: string) => ({ "--nudge": transform }) as React.CSSProperties;

function House({ x, h, fill, price }: { x: number; h: number; fill: string; price?: string }) {
  const top = 232 - h;
  return (
    <g className="art-nudge" style={nudge("translateY(-10px)")}>
      <polygon points={`${x - 6},${top} ${x + 32},${top - 32} ${x + 70},${top}`} fill={INK} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      <rect x={x} y={top} width="64" height={h + 14} fill={fill} stroke={INK} strokeWidth="4" />
      <rect x={x + 12} y={top + 14} width="14" height="14" fill={CREAM} stroke={INK} strokeWidth="3" />
      <rect x={x + 38} y={top + 14} width="14" height="14" fill={CREAM} stroke={INK} strokeWidth="3" />
      {price && (
        <g>
          <rect x={x + 8} y={top - 74} width="50" height="26" rx="4" fill={CREAM} stroke={INK} strokeWidth="3" />
          <text x={x + 33} y={top - 56} textAnchor="middle" fontFamily="monospace" fontSize="14" fontWeight="bold" fill={INK}>{price}</text>
        </g>
      )}
    </g>
  );
}

const SCENES: Record<string, { bg: string; art: React.ReactNode }> = {
  "california-housing-predictor": {
    bg: GRAPE,
    art: (
      <>
        <circle cx="404" cy="58" r="30" fill={SUN} stroke={INK} strokeWidth="4" />
        <House x={48} h={44} fill={CREAM} />
        <House x={148} h={72} fill={SUN} />
        <House x={248} h={98} fill={CREAM} />
        <House x={348} h={126} fill={SUN} price="$ ?" />
        <rect x="0" y="244" width="480" height="30" fill={INK} />
        <path d="M 34 172 L 430 62" stroke={CREAM} strokeWidth="5" strokeDasharray="12 10" />
      </>
    ),
  },
  "data-analytics": {
    bg: STONE,
    art: (
      <>
        <rect x="42" y="40" width="250" height="194" fill={INK} />
        <rect x="34" y="32" width="250" height="194" fill={CREAM} stroke={INK} strokeWidth="4" />
        {[
          [58, 60, GRAPE],
          [100, 104, SUN],
          [142, 78, GRAPE],
          [184, 134, SUN],
          [226, 158, INK],
        ].map(([x, h, fill]) => (
          <rect key={x} x={x} y={210 - Number(h)} width="30" height={h} fill={String(fill)} stroke={INK} strokeWidth="4" className="art-nudge" style={{ ...nudge("scaleY(1.12)"), transformOrigin: "bottom" }} />
        ))}
        <g className="art-nudge" style={nudge("rotate(40deg)")}>
          <circle cx="376" cy="98" r="58" fill={SUN} stroke={INK} strokeWidth="4" />
          <path d="M 376 98 L 376 40 A 58 58 0 0 1 429 122 Z" fill={GRAPE} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
        <rect x="316" y="180" width="128" height="46" fill={INK} />
        <text x="380" y="209" textAnchor="middle" fontFamily="monospace" fontSize="17" fontWeight="bold" fill={SUN}>SELECT *</text>
      </>
    ),
  },
  bharatfarm: {
    bg: SUN,
    art: (
      <>
        <circle cx="386" cy="66" r="36" fill={CREAM} stroke={INK} strokeWidth="4" />
        <path d="M 0 176 Q 240 128 480 176 L 480 270 L 0 270 Z" fill={GRAPE} stroke={INK} strokeWidth="4" />
        {[30, 130, 240, 350, 450].map((x) => (
          <path key={x} d={`M ${240 + (x - 240) * 0.35} 156 L ${240 + (x - 240) * 1.5} 270`} stroke={INK} strokeWidth="4" />
        ))}
        <g className="art-nudge" style={nudge("translateY(-10px) rotate(-6deg)")}>
          <path d="M 168 214 C 96 190 90 96 168 42 C 246 96 240 190 168 214 Z" fill={CREAM} stroke={INK} strokeWidth="5" />
          <path d="M 168 232 L 168 78 M 168 128 L 134 104 M 168 128 L 202 104 M 168 168 L 130 144 M 168 168 L 206 144" stroke={INK} strokeWidth="5" fill="none" />
          <circle cx="146" cy="126" r="9" fill={SUN} stroke={INK} strokeWidth="3" />
        </g>
        <path d="M 84 74 V 34 H 124 M 212 34 H 252 V 74 M 252 190 V 230 H 212 M 124 230 H 84 V 190" stroke={INK} strokeWidth="7" fill="none" />
      </>
    ),
  },
  resqai: {
    bg: GRAPE,
    art: (
      <>
        <g transform="translate(240 135)">
          <circle r="112" fill={INK} />
          <circle r="112" fill="none" stroke={CREAM} strokeWidth="4" />
          <circle r="74" fill="none" stroke={CREAM} strokeWidth="3" strokeDasharray="8 8" />
          <circle r="36" fill="none" stroke={CREAM} strokeWidth="3" />
          <path d="M -112 0 H 112 M 0 -112 V 112" stroke={CREAM} strokeWidth="2" opacity="0.5" />
          <g className="art-nudge" style={{ ...nudge("rotate(120deg)"), transformBox: "view-box", transformOrigin: "240px 135px" }}>
            <path d="M 0 0 L 0 -108 A 108 108 0 0 1 76 -76 Z" fill={SUN} />
          </g>
          <circle cx="-48" cy="-36" r="10" fill={SUN} stroke={CREAM} strokeWidth="3" />
          <circle cx="52" cy="46" r="10" fill={CREAM} />
        </g>
        <g className="art-nudge" style={nudge("translateY(-12px)")}>
          <path d="M 398 176 C 356 128 366 74 398 74 C 430 74 440 128 398 176 Z" fill={SUN} stroke={INK} strokeWidth="5" />
          <circle cx="398" cy="110" r="12" fill={INK} />
        </g>
        <g>
          <rect x="34" y="42" width="84" height="38" fill={SUN} stroke={INK} strokeWidth="4" />
          <text x="76" y="68" textAnchor="middle" fontFamily="monospace" fontSize="20" fontWeight="bold" fill={INK}>SOS</text>
        </g>
      </>
    ),
  },
  iplmind: {
    bg: SUN,
    art: (
      <>
        {[96, 122, 148].map((x) => (
          <rect key={x} x={x} y="88" width="13" height="150" fill={CREAM} stroke={INK} strokeWidth="4" />
        ))}
        <g className="art-nudge" style={nudge("translate(-8px, -20px) rotate(-14deg)")}>
          <rect x="92" y="74" width="74" height="13" rx="4" fill={GRAPE} stroke={INK} strokeWidth="4" />
        </g>
        <rect x="0" y="238" width="480" height="34" fill={INK} />
        <g className="art-nudge" style={nudge("translateX(-26px) rotate(-90deg)")}>
          <circle cx="238" cy="196" r="28" fill={GRAPE} stroke={INK} strokeWidth="5" />
          <path d="M 219 176 Q 238 196 219 216 M 257 176 Q 238 196 257 216" stroke={CREAM} strokeWidth="4" fill="none" strokeDasharray="6 4" />
        </g>
        <path d="M 306 44 H 436 V 154 H 366 L 334 184 V 154 H 306 Z" fill={INK} transform="translate(7 7)" />
        <path d="M 306 44 H 436 V 154 H 366 L 334 184 V 154 H 306 Z" fill={CREAM} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <text x="371" y="128" textAnchor="middle" fontFamily="monospace" fontSize="78" fontWeight="bold" fill={INK}>?</text>
      </>
    ),
  },
  juniolang: {
    bg: SUN,
    art: (
      <>
        <g transform="rotate(-8 150 140)">
          <rect x="86" y="54" width="138" height="170" rx="10" fill={GRAPE} stroke={INK} strokeWidth="5" />
          <text x="155" y="172" textAnchor="middle" fontSize="92" fontWeight="bold" fill={CREAM}>あ</text>
        </g>
        <g className="art-nudge" style={nudge("rotate(10deg) translateY(-8px)")}>
          <rect x="206" y="50" width="138" height="170" rx="10" fill={CREAM} stroke={INK} strokeWidth="5" />
          <text x="275" y="168" textAnchor="middle" fontSize="92" fontWeight="bold" fill={INK}>語</text>
        </g>
        <path d="M 366 62 H 450 V 118 H 412 L 390 140 V 118 H 366 Z" fill={INK} />
        <text x="408" y="97" textAnchor="middle" fontFamily="monospace" fontSize="20" fontWeight="bold" fill={SUN}>HAI!</text>
      </>
    ),
  },
  surakshaai: {
    bg: GRAPE,
    art: (
      <>
        <rect x="74" y="28" width="248" height="218" fill={INK} />
        <rect x="66" y="20" width="248" height="218" fill={CREAM} stroke={INK} strokeWidth="4" />
        {Array.from({ length: 30 }, (_, i) => {
          const col = i % 6;
          const row = Math.floor(i / 6);
          const heat = 6 - Math.abs(col - 3.4) * 1.6 - Math.abs(row - 1.8) * 1.5;
          const fill = heat > 3.6 ? INK : heat > 2 ? GRAPE : heat > 0.4 ? SUN : CREAM;
          return <rect key={i} x={76 + col * 38} y={30 + row * 40} width="34" height="36" fill={fill} stroke={INK} strokeWidth="2" />;
        })}
        <g className="art-nudge" style={nudge("translateY(-10px)")}>
          <path d="M 384 60 L 436 78 V 128 C 436 164 410 184 384 194 C 358 184 332 164 332 128 V 78 Z" fill={SUN} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M 360 126 L 378 146 L 412 106" stroke={INK} strokeWidth="9" fill="none" />
        </g>
      </>
    ),
  },
  "python-job-scraper": {
    bg: STONE,
    art: (
      <>
        <rect x="42" y="44" width="176" height="180" fill={INK} />
        <rect x="34" y="36" width="176" height="180" fill={CREAM} stroke={INK} strokeWidth="4" />
        <rect x="34" y="36" width="176" height="28" fill={GRAPE} stroke={INK} strokeWidth="4" />
        <text x="122" y="118" textAnchor="middle" fontFamily="monospace" fontSize="34" fontWeight="bold" fill={INK}>{"</>"}</text>
        {[140, 160, 180].map((y, i) => (
          <rect key={y} x="54" y={y} width={[130, 96, 116][i]} height="10" fill={i === 1 ? SUN : INK} />
        ))}
        <g className="art-nudge" style={nudge("translateX(12px)")}>
          <path d="M 226 120 H 262 V 100 L 296 132 L 262 164 V 144 H 226 Z" fill={SUN} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
        </g>
        <rect x="312" y="60" width="136" height="146" fill={CREAM} stroke={INK} strokeWidth="4" />
        <rect x="312" y="60" width="136" height="30" fill={SUN} stroke={INK} strokeWidth="4" />
        <text x="380" y="81" textAnchor="middle" fontFamily="monospace" fontSize="15" fontWeight="bold" fill={INK}>jobs.csv</text>
        <path d="M 312 128 H 448 M 312 166 H 448 M 358 90 V 206 M 402 90 V 206" stroke={INK} strokeWidth="3" />
      </>
    ),
  },
  "mnist-neural-network-experiment": {
    bg: SUN,
    art: (
      <>
        <rect x="48" y="38" width="186" height="202" fill={INK} />
        <rect x="40" y="30" width="186" height="202" fill={INK} stroke={INK} strokeWidth="4" />
        {["0111110", "0111110", "0000110", "0001100", "0011000", "0011000", "0011000"].flatMap((line, row) =>
          line.split("").map((bit, col) => (
            <rect key={`${row}-${col}`} x={50 + col * 24} y={42 + row * 26} width="21" height="23" fill={bit === "1" ? CREAM : "#2B2B2B"} />
          ))
        )}
        {[70, 134, 198].map((y1) =>
          [102, 166].map((y2) => <path key={`${y1}${y2}`} d={`M 276 ${y1} L 352 ${y2}`} stroke={INK} strokeWidth="4" />)
        )}
        {[102, 166].map((y) => <path key={y} d={`M 352 ${y} L 420 134`} stroke={INK} strokeWidth="4" />)}
        {[70, 134, 198].map((y) => <circle key={y} cx="276" cy={y} r="17" fill={CREAM} stroke={INK} strokeWidth="4" />)}
        {[102, 166].map((y) => <circle key={y} cx="352" cy={y} r="17" fill={GRAPE} stroke={INK} strokeWidth="4" />)}
        <g className="art-nudge" style={nudge("scale(1.18)")}>
          <circle cx="424" cy="134" r="28" fill={GRAPE} stroke={INK} strokeWidth="5" />
          <text x="424" y="145" textAnchor="middle" fontFamily="monospace" fontSize="32" fontWeight="bold" fill={CREAM}>7</text>
        </g>
      </>
    ),
  },
  papertrail: {
    bg: GRAPE,
    art: (
      <>
        <g className="art-nudge" style={nudge("rotate(-6deg)")}>
          <path d="M 52 30 H 154 L 194 70 V 236 H 52 Z" fill={CREAM} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          <path d="M 154 30 V 70 H 194" fill={STONE} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
          {[96, 118, 140, 162, 184, 206].map((y, i) => (
            <rect key={y} x="72" y={y} width={i % 3 === 2 ? 66 : 102} height="11" fill={i === 2 || i === 3 ? SUN : INK} />
          ))}
        </g>
        {[62, 124, 186].map((y, i) => (
          <g key={y}>
            <path d={`M 200 ${132} L 240 ${y + 20}`} stroke={INK} strokeWidth="4" strokeDasharray="8 6" />
            <rect x="240" y={y} width="52" height="40" fill={i === 1 ? SUN : CREAM} stroke={INK} strokeWidth="4" />
          </g>
        ))}
        <path d="M 318 70 H 448 V 176 H 390 L 358 206 V 176 H 318 Z" fill={INK} transform="translate(7 7)" />
        <path d="M 318 70 H 448 V 176 H 390 L 358 206 V 176 H 318 Z" fill={CREAM} stroke={INK} strokeWidth="5" strokeLinejoin="round" />
        <rect x="336" y="92" width="94" height="11" fill={INK} />
        <rect x="336" y="114" width="70" height="11" fill={INK} />
        <rect x="336" y="136" width="58" height="24" fill={SUN} stroke={INK} strokeWidth="3" />
        <text x="365" y="153" textAnchor="middle" fontFamily="monospace" fontSize="13" fontWeight="bold" fill={INK}>[p.4]</text>
      </>
    ),
  },
};

export default function Artwork({ slug, className = "" }: { slug: string; className?: string }) {
  const scene = SCENES[slug];
  if (!scene) return null;
  return (
    <div aria-hidden="true" className={`absolute inset-0 overflow-hidden ${className}`} style={{ backgroundColor: scene.bg }}>
      <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#111111_2px,transparent_2px)] [background-size:18px_18px]" />
      <svg viewBox="0 0 480 270" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 w-full h-full" fill="none">
        {scene.art}
      </svg>
    </div>
  );
}
