import React from "react";

export default function DeskIllustration() {
  return (
    <svg
        viewBox="0 0 500 400"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-auto max-w-lg" role="img" aria-label="Illustration of Partha working at a desk"
      >
        {/* Desk Platform Base */}
        <path
          d="M 60 280 L 250 360 L 440 280 L 250 200 Z"
          fill="#FFD600"
          stroke="#111111"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <path
          d="M 60 280 L 60 300 L 250 380 L 440 300 L 440 280 L 250 360 Z"
          fill="#111111"
        />

        {/* Floating Monitor / Data Terminal Screen */}
        <g transform="translate(140, 90)">
          {/* Shadow */}
          <rect
            x="8"
            y="8"
            width="220"
            height="140"
            rx="10"
            fill="#111111"
          />
          {/* Frame */}
          <rect
            x="0"
            y="0"
            width="220"
            height="140"
            rx="10"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Header Bar */}
          <rect
            x="0"
            y="0"
            width="220"
            height="28"
            rx="10"
            fill="#635BFF"
            stroke="#111111"
            strokeWidth="4"
          />
          <circle cx="16" cy="14" r="5" fill="#FFD600" stroke="#111111" strokeWidth="2" />
          <circle cx="32" cy="14" r="5" fill="#FFFFFF" stroke="#111111" strokeWidth="2" />
          <circle cx="48" cy="14" r="5" fill="#111111" />

          {/* Terminal Code lines */}
          <rect x="16" y="44" width="100" height="8" rx="2" fill="#111111" />
          <rect x="124" y="44" width="40" height="8" rx="2" fill="#FFD600" />

          <rect x="16" y="60" width="150" height="8" rx="2" fill="#635BFF" />
          <rect x="16" y="76" width="80" height="8" rx="2" fill="#111111" />

          {/* Neural Net Graph Graphic in Terminal */}
          <circle cx="170" cy="95" r="8" fill="#FFD600" stroke="#111111" strokeWidth="3" />
          <circle cx="195" cy="75" r="8" fill="#635BFF" stroke="#111111" strokeWidth="3" />
          <circle cx="195" cy="115" r="8" fill="#FFFFFF" stroke="#111111" strokeWidth="3" />
          <line x1="170" y1="95" x2="195" y2="75" stroke="#111111" strokeWidth="3" />
          <line x1="170" y1="95" x2="195" y2="115" stroke="#111111" strokeWidth="3" />

          {/* Status Bar */}
          <rect x="16" y="104" width="120" height="18" rx="4" fill="#FFD600" stroke="#111111" strokeWidth="2" />
          <text x="24" y="117" fontFamily="monospace" fontSize="10" fontWeight="bold" fill="#111111">
            TRAINING MODEL...
          </text>
        </g>

        {/* Character Figure (Developer sitting at desk) */}
        <g transform="translate(260, 140)">
          {/* Body / Hoodie (Purple) */}
          <path
            d="M 50 120 C 30 120, 20 150, 10 180 L 110 180 C 100 150, 90 120, 70 120 Z"
            fill="#D9D9D4"
            stroke="#111111"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          {/* Hoodie zipper line */}
          <line x1="60" y1="130" x2="60" y2="180" stroke="#111111" strokeWidth="3" />

          {/* Arms holding laptop */}
          <path
            d="M 20 160 Q 40 170 55 160"
            stroke="#111111"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M 100 160 Q 80 170 65 160"
            stroke="#111111"
            strokeWidth="4"
            strokeLinecap="round"
            fill="none"
          />

          {/* Head */}
          <circle
            cx="60"
            cy="90"
            r="28"
            fill="#FFFFFF"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Hair (Black cap / hair block) */}
          <path
            d="M 34 85 C 34 60, 86 60, 86 85 C 80 75, 40 75, 34 85 Z"
            fill="#111111"
          />
          {/* Glasses */}
          <rect x="42" y="86" width="16" height="12" rx="2" fill="#FFD600" stroke="#111111" strokeWidth="3" />
          <rect x="62" y="86" width="16" height="12" rx="2" fill="#FFD600" stroke="#111111" strokeWidth="3" />
          <line x1="58" y1="92" x2="62" y2="92" stroke="#111111" strokeWidth="3" />

          {/* Smile */}
          <path
            d="M 52 106 Q 60 112 68 106"
            stroke="#111111"
            strokeWidth="3"
            strokeLinecap="round"
            fill="none"
          />
        </g>

        {/* Laptop on desk */}
        <g transform="translate(230, 260)">
          <rect x="0" y="0" width="80" height="40" rx="4" fill="#FFFFFF" stroke="#111111" strokeWidth="4" />
          <path d="M -10 40 L 90 40 L 80 50 L -20 50 Z" fill="#111111" />
          <rect x="25" y="10" width="30" height="20" fill="#FFD600" stroke="#111111" strokeWidth="2" />
        </g>

        {/* Geometric Sparkles & Elements */}
        <polygon points="90,70 100,50 110,70 130,80 110,90 100,110 90,90 70,80" fill="#FFD600" stroke="#111111" strokeWidth="3" />
        <polygon points="400,120 408,105 416,120 431,128 416,136 408,151 400,136 385,128" fill="#635BFF" stroke="#111111" strokeWidth="3" />
      </svg>
  );
}
