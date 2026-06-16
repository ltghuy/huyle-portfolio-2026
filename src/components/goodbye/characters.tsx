// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

/* ─── Surfer riding a curling crash wave ───
   Cartoon person on a board with a big curling wave + foam spray.
   Drop into the sea band; CSS .anim-surf gives a bob + ride-along tilt. */
const SurferOnWave = ({ scale = 1, flip = false, style = {} }) => {
  const w = 220,
    h = 130;
  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      style={{
        width: w * scale,
        height: h * scale,
        overflow: "visible",
        transform: flip ? "scaleX(-1)" : "none",
        ...style,
      }}
    >
      {/* === Wave body — curling crest with translucent body === */}
      <path
        d="M6,90 C 20,70 50,52 90,46
               C 130,40 158,46 178,62
               C 196,76 208,90 214,108
               L 214,118 L 6,118 Z"
        fill="#3aa0c8"
        stroke="#1f6a92"
        strokeWidth="1.6"
        strokeLinejoin="round"
        opacity="0.95"
      />
      {/* Lighter inner crest — water highlight */}
      <path
        d="M30,86 C 50,70 80,58 110,56
               C 140,54 162,62 180,76
               C 192,86 200,98 206,110"
        fill="none"
        stroke="#8ed3e6"
        strokeWidth="2.2"
        opacity="0.85"
      />
      {/* === Curling lip — the white foam crest === */}
      <path
        d="M86,46 C 118,32 156,30 186,46
               C 200,54 208,66 214,80
               C 200,72 184,68 172,72
               C 160,76 152,84 146,94
               C 138,82 124,72 110,70
               C 100,68 92,72 86,80
               C 80,68 78,56 86,46 Z"
        fill="#ffffff"
        stroke="#a8e0f0"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Foam droplets around the lip */}
      <circle cx="200" cy="44" r="3.2" fill="#fff" opacity="0.95" />
      <circle cx="208" cy="56" r="2.2" fill="#fff" opacity="0.85" />
      <circle cx="194" cy="32" r="2.4" fill="#fff" opacity="0.8" />
      <circle cx="170" cy="36" r="2.0" fill="#fff" opacity="0.7" />
      <circle cx="156" cy="28" r="1.6" fill="#fff" opacity="0.7" />
      {/* === Surfboard — long red board with stripe === */}
      <g transform="translate(60, 92) rotate(-14)">
        <ellipse
          cx="40"
          cy="6"
          rx="46"
          ry="6"
          fill="#d8453a"
          stroke="#1f1a14"
          strokeWidth="1.4"
        />
        <path
          d="M-2,6 Q 40,1.5 82,6"
          fill="none"
          stroke="#ffcfbf"
          strokeWidth="1"
          opacity="0.85"
        />
        <path
          d="M-2,6 Q 40,11 82,6"
          fill="none"
          stroke="#7a1a14"
          strokeWidth="0.8"
          opacity="0.55"
        />
      </g>
      {/* === Surfer figure — crouched riding pose === */}
      <g transform="translate(74, 50)">
        {/* Body (torso) — leaning forward */}
        <path
          d="M14,30 C 10,18 14,8 24,6
                 C 34,4 42,10 42,22
                 C 42,32 38,40 30,42
                 L 18,40 Z"
          fill="#f4d2a8"
          stroke="#1f1a14"
          strokeWidth="1.3"
          strokeLinejoin="round"
        />
        {/* Red swim shorts */}
        <path
          d="M14,28 L 14,42 L 30,46 L 40,40 L 40,26 Z"
          fill="#e84a3a"
          stroke="#1f1a14"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Bent legs — knees forward in crouched riding stance */}
        <path
          d="M18,42 C 16,52 22,60 30,58 L 32,52 L 26,46 Z"
          fill="#f4d2a8"
          stroke="#1f1a14"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M34,40 C 40,48 44,56 38,60 L 32,58 L 32,46 Z"
          fill="#f4d2a8"
          stroke="#1f1a14"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Arms outstretched for balance */}
        <path
          d="M14,18 C 4,18 -8,16 -14,18 L -14,22 C -6,24 4,24 14,22 Z"
          fill="#f4d2a8"
          stroke="#1f1a14"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        <path
          d="M40,16 C 50,16 58,20 64,24 L 62,28 C 54,26 46,24 40,22 Z"
          fill="#f4d2a8"
          stroke="#1f1a14"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Head + hair */}
        <circle
          cx="34"
          cy="-4"
          r="10"
          fill="#f4d2a8"
          stroke="#1f1a14"
          strokeWidth="1.3"
        />
        <path
          d="M24,-8 C 24,-16 44,-16 44,-6 C 44,-10 38,-12 34,-12 C 30,-12 24,-10 24,-8 Z"
          fill="#2a1a10"
          stroke="#1f1a14"
          strokeWidth="1"
        />
        {/* Face dots */}
        <circle cx="38" cy="-4" r="0.8" fill="#1f1a14" />
        <path
          d="M36,0 Q 38,2 40,0"
          fill="none"
          stroke="#1f1a14"
          strokeWidth="0.8"
        />
      </g>
      {/* Front splash spray at the board nose */}
      <g opacity="0.92">
        <ellipse cx="38" cy="100" rx="14" ry="3" fill="#fff" />
        <circle cx="28" cy="96" r="3" fill="#fff" />
        <circle cx="22" cy="92" r="2" fill="#fff" />
        <circle cx="46" cy="92" r="2.2" fill="#fff" />
      </g>
    </svg>
  );
};

export { SurferOnWave };
