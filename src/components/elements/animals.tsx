// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";
import { NLines } from "./misc";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

/* ─── Bird ─── */
const Bird = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 20 10" style={{ width: 20 * scale, height: 10 * scale, ...style }}>
    <path d="M2,8 Q6,2 10,5 Q14,2 18,8" fill="none" stroke="#555" strokeWidth="2" strokeLinecap="round" />
  </svg>;


const Dragon = ({ scale = 1, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 340 130" overflow="visible" style={{ width: 340 * scale, height: 130 * scale, ...style }}>
      <defs>
        {/* Body gradient — golden yellow shimmer */}
        <linearGradient id={`dg-${id}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0a020" />
          <stop offset="50%" stopColor="#f8c038" />
          <stop offset="100%" stopColor="#daa018" />
        </linearGradient>
        {/* Notebook clip */}
        <clipPath id={`db-${id}`}>
          <path d="M55,70 Q90,40 130,68 Q170,96 210,64 Q250,32 285,60 Q310,72 322,68 L322,84 Q310,80 285,72 Q250,46 210,78 Q170,108 130,84 Q90,56 55,84 Z" />
        </clipPath>
      </defs>

      {/* === BODY OUTLINE (dark red border) === */}
      <path d="M55,70 Q90,38 130,66 Q170,94 210,62 Q250,30 285,58 Q310,70 322,66"
      fill="none" stroke="#a01818" strokeWidth="22" strokeLinecap="round" strokeLinejoin="round" />

      {/* === MAIN GOLD BODY === */}
      <path d="M55,70 Q90,38 130,66 Q170,94 210,62 Q250,30 285,58 Q310,70 322,66"
      fill="none" stroke={`url(#dg-${id})`} strokeWidth="17" strokeLinecap="round" strokeLinejoin="round" />

      {/* === CREAM/WHITE BELLY (underside curve) === */}
      <path d="M58,74 Q90,46 130,72 Q170,90 210,68 Q250,42 285,64 Q308,72 320,68"
      fill="none" stroke="#fff5d0" strokeWidth="8" strokeLinecap="round" opacity="0.95" />

      {/* === Notebook texture === */}
      <g clipPath={`url(#db-${id})`}>
        <NLines id={id} w={340} h={130} sp={4.5} />
      </g>

      {/* === RED TRIANGULAR SCALES along belly (signature Lý dynasty pattern) === */}
      {[
      [70, 76], [82, 80], [94, 82], [106, 82], [118, 80], [130, 78],
      [142, 82], [154, 86], [166, 88], [178, 86], [190, 80], [202, 76],
      [214, 72], [226, 72], [238, 68], [250, 62], [262, 60], [274, 62],
      [286, 66], [298, 70], [310, 72]].
      map(([x, y], i) =>
      <g key={`sc${i}`}>
          <polygon points={`${x - 3},${y} ${x + 3},${y} ${x},${y + 5}`} fill="#c8201a" stroke="#5a0808" strokeWidth="0.6" />
          <polygon points={`${x - 2},${y + 1} ${x + 2},${y + 1} ${x},${y + 4}`} fill="#e83828" />
        </g>
      )}

      {/* === RED SPINAL FINS along the back (curved spikes) === */}
      {[
      [80, 52, 86, 32, 92, 52], [102, 46, 108, 26, 114, 46],
      [124, 52, 130, 34, 136, 52], [148, 64, 154, 46, 160, 64],
      [172, 52, 178, 32, 184, 52], [194, 38, 200, 18, 206, 38],
      [218, 40, 224, 20, 230, 40], [242, 46, 248, 26, 254, 46],
      [266, 50, 272, 32, 278, 50], [290, 58, 296, 40, 302, 58]].
      map((p, i) =>
      <g key={`fin${i}`}>
          <polygon points={p.join(',')} fill="#c8201a" stroke="#5a0808" strokeWidth="1.2" />
          {/* Inner highlight */}
          <polygon points={`${p[0] + 1.5},${p[1]} ${p[2]},${p[3] + 4} ${p[4] - 1.5},${p[5]}`} fill="#e83828" opacity="0.7" />
        </g>
      )}

      {/* === 4 LIMBS with sharp red claws === */}
      <g stroke="#5a0808" strokeWidth="1.5" strokeLinejoin="round">
        {/* Front leg */}
        <path d="M82,76 Q78,84 76,92 L80,94 Q82,86 84,82 Z" fill="#daa020" />
        <path d="M76,92 L72,98 M78,94 L76,100 M82,94 L82,100" stroke="#c8201a" strokeWidth="2.5" strokeLinecap="round" />
        {/* Mid leg */}
        <path d="M168,84 Q166,94 164,102 L168,104 Q170,96 172,90 Z" fill="#daa020" />
        <path d="M164,102 L160,108 M166,104 L164,110 M170,104 L170,110" stroke="#c8201a" strokeWidth="2.5" strokeLinecap="round" />
        {/* Mid-rear leg */}
        <path d="M222,60 Q220,70 218,78 L222,80 Q224,72 226,66 Z" fill="#daa020" />
        <path d="M218,78 L214,84 M220,80 L218,86 M224,80 L224,86" stroke="#c8201a" strokeWidth="2.5" strokeLinecap="round" />
        {/* Back leg (near tail) */}
        <path d="M288,68 Q286,78 284,86 L288,88 Q290,80 292,74 Z" fill="#daa020" />
        <path d="M284,86 L280,92 M286,88 L284,94 M290,88 L290,94" stroke="#c8201a" strokeWidth="2.5" strokeLinecap="round" />
      </g>

      {/* === RED FLAME TAIL === */}
      <g>
        {/* Outer flame */}
        <path d="M320,66 Q335,52 340,32 Q346,42 343,58 Q350,62 343,68 Q346,80 338,80 Q330,74 322,72 Z"
        fill="#c8201a" stroke="#5a0808" strokeWidth="2.2" strokeLinejoin="round" />
        {/* Inner flame highlight */}
        <path d="M325,66 Q335,56 338,42 Q341,52 339,62 Q344,64 339,68 Q341,74 335,74 Z"
        fill="#e83828" stroke="none" />
        <path d="M333,52 Q336,46 335,40" fill="none" stroke="#f5b830" strokeWidth="1.5" strokeLinecap="round" />
      </g>

      {/* === HEAD (left side) === */}
      {/* Main snout/jaw shape */}
      <path d="M14,72 Q4,68 6,58 Q4,50 14,46 L22,42 Q34,40 50,46 Q62,50 62,62 Q62,72 50,76 Q34,80 22,76 Z"
      fill={`url(#dg-${id})`} stroke="#5a0808" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Upper jaw highlight */}
      <path d="M22,46 Q40,42 56,48" fill="none" stroke="#fff5d0" strokeWidth="2" opacity="0.6" />

      {/* Open mouth + teeth + tongue */}
      <path d="M6,62 Q-2,68 4,76 Q14,80 28,74 L36,68" fill="#5a0808" stroke="#3a0404" strokeWidth="2" strokeLinejoin="round" />
      {/* Tongue */}
      <path d="M8,70 Q14,75 22,72 Q26,68 24,64" fill="#e83828" stroke="#5a0808" strokeWidth="1" />
      {/* Sharp teeth (top) */}
      <polygon points="10,62 12,68 14,62" fill="white" stroke="#5a0808" strokeWidth="0.7" />
      <polygon points="18,62 20,68 22,62" fill="white" stroke="#5a0808" strokeWidth="0.7" />
      <polygon points="26,62 28,68 30,62" fill="white" stroke="#5a0808" strokeWidth="0.7" />
      {/* Bottom teeth */}
      <polygon points="14,76 16,72 18,76" fill="white" stroke="#5a0808" strokeWidth="0.7" />
      <polygon points="22,76 24,72 26,76" fill="white" stroke="#5a0808" strokeWidth="0.7" />

      {/* === RED MANE (large flowing back) === */}
      <path d="M55,48 Q64,30 72,18 Q80,28 78,42 Q84,32 88,22 Q90,38 84,52 Q92,46 96,38 Q96,54 88,62 Z"
      fill="#c8201a" stroke="#5a0808" strokeWidth="2" strokeLinejoin="round" />
      <path d="M58,52 Q66,38 72,30 Q76,42 72,52" fill="#e83828" stroke="none" />

      {/* === ANTLERS/HORNS (gold branching) === */}
      <g fill="none" stroke="#daa520" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M40,40 Q34,22 26,8" />
        <path d="M30,18 Q22,8 16,2" />
        <path d="M34,26 Q26,16 18,12" />
        <path d="M52,40 Q58,22 64,8" />
        <path d="M58,18 Q66,8 72,2" />
        <path d="M54,26 Q62,16 66,12" />
      </g>
      {/* Horn tips */}
      <circle cx="26" cy="8" r="2.5" fill="#c8201a" stroke="#5a0808" strokeWidth="0.8" />
      <circle cx="64" cy="8" r="2.5" fill="#c8201a" stroke="#5a0808" strokeWidth="0.8" />
      <circle cx="16" cy="2" r="2" fill="#c8201a" stroke="#5a0808" strokeWidth="0.8" />
      <circle cx="72" cy="2" r="2" fill="#c8201a" stroke="#5a0808" strokeWidth="0.8" />

      {/* === EYE (intense red brow + bright eye) === */}
      {/* Red eyebrow tuft */}
      <path d="M36,42 Q44,38 54,42 Q52,46 44,46 Q38,46 36,44 Z" fill="#c8201a" stroke="#5a0808" strokeWidth="1" />
      {/* Eye white */}
      <ellipse cx="46" cy="54" rx="5" ry="3.5" fill="white" stroke="#5a0808" strokeWidth="1.8" />
      {/* Pupil */}
      <circle cx="47" cy="54" r="2.2" fill="#1a0500" />
      <circle cx="48" cy="53" r="0.8" fill="white" />

      {/* Nostril */}
      <ellipse cx="14" cy="54" rx="2" ry="1.5" fill="#5a0808" />
      <circle cx="13" cy="54" r="0.6" fill="#1a0500" />

      {/* === WHISKERS (long flowing curves) === */}
      <path d="M4,54 Q-12,42 -16,22 Q-12,28 -8,18" fill="none" stroke="#daa520" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M2,58 Q-14,48 -18,34" fill="none" stroke="#daa520" strokeWidth="2" strokeLinecap="round" />

      {/* === BEARD TUFTS (red wisps under chin) === */}
      <path d="M22,80 Q24,92 22,104" fill="none" stroke="#c8201a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M28,80 Q30,94 32,108" fill="none" stroke="#c8201a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M36,80 Q40,92 42,104" fill="none" stroke="#c8201a" strokeWidth="2" strokeLinecap="round" />
      <path d="M44,78 Q46,90 46,100" fill="none" stroke="#daa520" strokeWidth="1.8" strokeLinecap="round" />

      {/* Smoke breath */}
      <path d="M-2,56 Q-18,40 -14,20" fill="none" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" opacity="0.45">
        <animate attributeName="d" values="M-2,56 Q-18,40 -14,20;M-2,56 Q-20,42 -16,22;M-2,56 Q-18,40 -14,20" dur="3s" repeatCount="indefinite" />
      </path>
    </svg>);

};


/* ─── Buffalo + Farmer Plowing (Trâu cày ruộng) ─── */
const BuffaloPlow = ({ scale = 1, style = {} }) => {
  const s = 140 * scale;
  return (
    <svg viewBox="0 0 140 85" overflow="visible" style={{ width: s, height: s * 0.6, ...style }}>
      {/* Buffalo body */}
      <ellipse cx="80" cy="50" rx="32" ry="16" fill="#3a3530" stroke="#1a1510" strokeWidth="2" />
      {/* Body shading */}
      <ellipse cx="80" cy="46" rx="28" ry="10" fill="#4a4540" opacity="0.6" />
      {/* Legs */}
      <rect x="54" y="60" width="6" height="16" rx="1" fill="#3a3530" stroke="#1a1510" strokeWidth="1.2" />
      <rect x="63" y="60" width="6" height="16" rx="1" fill="#3a3530" stroke="#1a1510" strokeWidth="1.2" />
      <rect x="92" y="60" width="6" height="16" rx="1" fill="#3a3530" stroke="#1a1510" strokeWidth="1.2" />
      <rect x="101" y="60" width="6" height="16" rx="1" fill="#3a3530" stroke="#1a1510" strokeWidth="1.2" />
      {/* Hooves */}
      <ellipse cx="57" cy="77" rx="4" ry="1.5" fill="#1a1510" />
      <ellipse cx="66" cy="77" rx="4" ry="1.5" fill="#1a1510" />
      <ellipse cx="95" cy="77" rx="4" ry="1.5" fill="#1a1510" />
      <ellipse cx="104" cy="77" rx="4" ry="1.5" fill="#1a1510" />
      {/* Head */}
      <ellipse cx="110" cy="44" rx="14" ry="12" fill="#3a3530" stroke="#1a1510" strokeWidth="2" />
      {/* Horns — curved */}
      <path d="M104,36 Q98,28 92,30 Q96,32 100,38" fill="#c8b8a0" stroke="#555" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M116,36 Q122,28 128,30 Q124,32 120,38" fill="#c8b8a0" stroke="#555" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Eye */}
      <circle cx="115" cy="42" r="1.5" fill="white" />
      <circle cx="115" cy="42" r="0.8" fill="#000" />
      {/* Nose */}
      <ellipse cx="121" cy="48" rx="3" ry="2" fill="#1a1510" />
      <circle cx="119" cy="48" r="0.5" fill="#000" />
      <circle cx="123" cy="48" r="0.5" fill="#000" />
      {/* Tail */}
      <path d="M50,48 Q42,52 36,62" fill="none" stroke="#3a3530" strokeWidth="2.5" strokeLinecap="round" />
      <ellipse cx="35" cy="63" rx="2.5" ry="3" fill="#3a3530" />
      {/* Yoke + rope */}
      <line x1="50" y1="52" x2="32" y2="62" stroke="#6a4a2a" strokeWidth="2" strokeLinecap="round" />
      <line x1="32" y1="62" x2="22" y2="72" stroke="#6a4a2a" strokeWidth="2" strokeLinecap="round" />
      {/* Farmer */}
      {/* Head */}
      <circle cx="14" cy="46" r="6" fill="#f0c8a0" stroke="#555" strokeWidth="1.2" />
      {/* Nón lá */}
      <polygon points="14,36 4,48 24,48" fill="#e8dcc0" stroke="#555" strokeWidth="1.2" strokeLinejoin="round" />
      <ellipse cx="14" cy="48" rx="10" ry="1.5" fill="none" stroke="#555" strokeWidth="0.8" />
      {/* Body */}
      <rect x="9" y="52" width="10" height="15" rx="1" fill="#5a8a5a" stroke="#555" strokeWidth="1.2" />
      {/* Arms */}
      <path d="M18,55 Q24,60 28,68" fill="none" stroke="#e8b888" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M10,55 Q6,60 5,68" fill="none" stroke="#e8b888" strokeWidth="2.5" strokeLinecap="round" />
      {/* Pants */}
      <rect x="10" y="67" width="4" height="12" rx="1" fill="#3a3530" stroke="#555" strokeWidth="0.8" />
      <rect x="14" y="67" width="4" height="12" rx="1" fill="#3a3530" stroke="#555" strokeWidth="0.8" />
      {/* Feet */}
      <ellipse cx="12" cy="80" rx="2.5" ry="1.2" fill="#1a1510" />
      <ellipse cx="16" cy="80" rx="2.5" ry="1.2" fill="#1a1510" />
      {/* Plow handle */}
      <line x1="28" y1="68" x2="40" y2="78" stroke="#6a4a2a" strokeWidth="2.5" strokeLinecap="round" />
      {/* Plow blade */}
      <path d="M40,78 L48,82 L44,72 Z" fill="#888" stroke="#555" strokeWidth="1.2" />
      {/* Dirt mound */}
      <ellipse cx="46" cy="82" rx="8" ry="2.5" fill="#6a4a2a" opacity="0.7" />
      <circle cx="42" cy="80" r="1.5" fill="#5a3a1a" opacity="0.6" />
      <circle cx="50" cy="81" r="1.2" fill="#5a3a1a" opacity="0.5" />
    </svg>);

};


/* ─── Duck Pair (Đôi vịt trắng) ─── */
const DuckPair = ({ scale = 1, style = {} }) => {
  const s = 120 * scale;
  return (
    <svg viewBox="0 0 120 50" overflow="visible" style={{ width: 120 * scale, height: 50 * scale, ...style }}>
      {/* === Duck 1 (left, slightly bigger) === */}
      {/* Water ripple around duck */}
      <ellipse cx="32" cy="38" rx="22" ry="3" fill="none" stroke="white" strokeWidth="1.2" opacity="0.6">
        <animate attributeName="rx" values="22;26;22" dur="2.5s" repeatCount="indefinite" />
      </ellipse>
      {/* Body */}
      <ellipse cx="32" cy="30" rx="18" ry="11" fill="white" stroke="#3a2010" strokeWidth="1.8" />
      {/* Tail feathers */}
      <path d="M14,28 L8,24 L10,30 L7,32 Z" fill="white" stroke="#3a2010" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Wing detail */}
      <path d="M28,24 Q38,22 44,28 Q40,32 32,32 Q24,30 28,24 Z" fill="#f0f0f0" stroke="#3a2010" strokeWidth="1.2" />
      <line x1="32" y1="26" x2="40" y2="29" stroke="#aaa" strokeWidth="0.6" />
      <line x1="32" y1="28" x2="40" y2="30" stroke="#aaa" strokeWidth="0.6" />
      {/* Neck + Head */}
      <path d="M44,28 Q48,22 47,18" fill="none" stroke="white" strokeWidth="8" strokeLinecap="round" />
      <path d="M44,28 Q48,22 47,18" fill="none" stroke="#3a2010" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="47" cy="15" rx="7" ry="6" fill="white" stroke="#3a2010" strokeWidth="1.8" />
      {/* Eye */}
      <circle cx="49" cy="13" r="1.2" fill="#1a1010" />
      <circle cx="49.3" cy="12.7" r="0.4" fill="white" />
      {/* Beak — orange */}
      <path d="M52,15 L58,14 L58,17 L52,17 Z" fill="#f0a020" stroke="#3a2010" strokeWidth="1" strokeLinejoin="round" />
      <line x1="52" y1="16" x2="58" y2="15.5" stroke="#3a2010" strokeWidth="0.5" />

      {/* === Duck 2 (right, slightly smaller, facing same way) === */}
      <ellipse cx="86" cy="40" rx="20" ry="3" fill="none" stroke="white" strokeWidth="1.2" opacity="0.6">
        <animate attributeName="rx" values="20;24;20" dur="2.8s" repeatCount="indefinite" />
      </ellipse>
      {/* Body */}
      <ellipse cx="86" cy="33" rx="15" ry="9" fill="white" stroke="#3a2010" strokeWidth="1.8" />
      {/* Tail */}
      <path d="M72,32 L66,28 L68,34 L65,36 Z" fill="white" stroke="#3a2010" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Wing */}
      <path d="M82,28 Q92,26 96,32 Q92,35 86,35 Q78,33 82,28 Z" fill="#f0f0f0" stroke="#3a2010" strokeWidth="1.2" />
      <line x1="86" y1="30" x2="93" y2="32" stroke="#aaa" strokeWidth="0.6" />
      {/* Neck + Head */}
      <path d="M96,30 Q100,25 99,22" fill="none" stroke="white" strokeWidth="6.5" strokeLinecap="round" />
      <path d="M96,30 Q100,25 99,22" fill="none" stroke="#3a2010" strokeWidth="1.8" strokeLinecap="round" />
      <ellipse cx="99" cy="20" rx="6" ry="5" fill="white" stroke="#3a2010" strokeWidth="1.8" />
      <circle cx="101" cy="18" r="1" fill="#1a1010" />
      <circle cx="101.2" cy="17.8" r="0.3" fill="white" />
      <path d="M103,20 L108,19 L108,22 L103,22 Z" fill="#f0a020" stroke="#3a2010" strokeWidth="1" strokeLinejoin="round" />

      {/* Water splash dots between ducks */}
      <circle cx="60" cy="36" r="0.8" fill="white" opacity="0.7" />
      <circle cx="65" cy="42" r="1" fill="white" opacity="0.6" />
      <circle cx="55" cy="44" r="0.6" fill="white" opacity="0.5" />
    </svg>);

};


/* ─── Rooster (Gà trống) ─── */
const Rooster = ({ scale = 1, style = {} }) => {
  const s = 80 * scale;
  return (
    <svg viewBox="0 0 80 90" overflow="visible" style={{ width: 80 * scale, height: 90 * scale, ...style }}>
      {/* === Legs === */}
      <line x1="34" y1="65" x2="32" y2="82" stroke="#daa520" strokeWidth="3" strokeLinecap="round" />
      <line x1="44" y1="65" x2="46" y2="82" stroke="#daa520" strokeWidth="3" strokeLinecap="round" />
      {/* Feet */}
      <path d="M28,82 L32,82 L36,82" fill="none" stroke="#daa520" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M42,82 L46,82 L50,82" fill="none" stroke="#daa520" strokeWidth="2.5" strokeLinecap="round" />
      <line x1="32" y1="82" x2="33" y2="86" stroke="#daa520" strokeWidth="2" strokeLinecap="round" />
      <line x1="46" y1="82" x2="45" y2="86" stroke="#daa520" strokeWidth="2" strokeLinecap="round" />

      {/* === Body (egg shape) — dark brown/black === */}
      <ellipse cx="38" cy="52" rx="20" ry="16" fill="#3a2018" stroke="#1a0808" strokeWidth="2" />
      {/* Body highlight */}
      <ellipse cx="34" cy="46" rx="12" ry="9" fill="#5a3028" opacity="0.6" />

      {/* === Wing === */}
      <path d="M30,46 Q42,42 52,52 Q48,60 38,62 Q26,58 30,46 Z"
      fill="#2a1010" stroke="#1a0808" strokeWidth="1.5" />
      {/* Wing feather lines */}
      <path d="M32,50 Q42,48 50,54" fill="none" stroke="#daa520" strokeWidth="1" opacity="0.7" />
      <path d="M32,54 Q42,52 50,58" fill="none" stroke="#daa520" strokeWidth="1" opacity="0.7" />

      {/* === Tail feathers — colorful curve === */}
      <path d="M58,52 Q72,40 76,18 Q70,32 64,46 Q60,50 58,52 Z"
      fill="#3a7a28" stroke="#1a0808" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M58,50 Q74,32 70,12 Q66,28 62,42 Q60,48 58,50 Z"
      fill="#2d6a1e" stroke="#1a0808" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M58,48 Q68,30 60,10 Q58,28 56,42 Q57,46 58,48 Z"
      fill="#daa520" stroke="#1a0808" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M58,46 Q62,32 52,12 Q53,28 54,40 Q56,44 58,46 Z"
      fill="#e85040" stroke="#1a0808" strokeWidth="1.5" strokeLinejoin="round" />

      {/* === Neck + Head === */}
      <path d="M28,42 Q22,30 22,22" fill="none" stroke="#3a2018" strokeWidth="9" strokeLinecap="round" />
      <path d="M28,42 Q22,30 22,22" fill="none" stroke="#1a0808" strokeWidth="1.5" strokeLinecap="round" fillOpacity="0" />
      <ellipse cx="20" cy="20" rx="8" ry="9" fill="#3a2018" stroke="#1a0808" strokeWidth="2" />
      {/* Head highlight */}
      <ellipse cx="17" cy="17" rx="3" ry="4" fill="#5a3028" opacity="0.5" />

      {/* === Comb (mào đỏ — distinctive 3-peak) === */}
      <path d="M14,14 Q12,6 16,4 Q18,8 20,5 Q22,9 24,4 Q26,8 28,8 Q30,12 26,14 Z"
      fill="#e02828" stroke="#8a1010" strokeWidth="1.5" strokeLinejoin="round">
        <animate attributeName="d"
        values="M14,14 Q12,6 16,4 Q18,8 20,5 Q22,9 24,4 Q26,8 28,8 Q30,12 26,14 Z;
                  M14,14 Q12,5 16,3 Q18,7 20,4 Q22,8 24,3 Q26,7 28,7 Q30,11 26,14 Z;
                  M14,14 Q12,6 16,4 Q18,8 20,5 Q22,9 24,4 Q26,8 28,8 Q30,12 26,14 Z"


        dur="2.5s" repeatCount="indefinite" />
      </path>

      {/* === Wattle (yếm đỏ dưới mỏ) === */}
      <path d="M16,26 Q12,30 14,33 Q18,32 19,28 Z"
      fill="#e02828" stroke="#8a1010" strokeWidth="1.2" strokeLinejoin="round" />

      {/* === Eye === */}
      <circle cx="17" cy="18" r="2" fill="white" />
      <circle cx="17" cy="18" r="1.3" fill="#1a0808" />
      <circle cx="16.5" cy="17.5" r="0.4" fill="white" />

      {/* === Beak (orange-yellow) === */}
      <path d="M12,21 L4,23 L12,25 Z" fill="#f0a020" stroke="#8a4010" strokeWidth="1.2" strokeLinejoin="round" />
      <line x1="12" y1="23" x2="4" y2="23" stroke="#8a4010" strokeWidth="0.5" />
    </svg>);

};


/* ─── Small Fish (cá bơi dưới nước) ─── */
const Fish = ({ scale = 1, color = '#e89020', style = {} }) => {
  return (
    <svg viewBox="0 0 30 16" style={{ width: 30 * scale, height: 16 * scale, ...style }}>
      {/* Body */}
      <ellipse cx="12" cy="8" rx="9" ry="5" fill={color} stroke="#3a2010" strokeWidth="1.2" />
      {/* Belly highlight */}
      <ellipse cx="12" cy="10" rx="6" ry="2" fill="#f8d090" opacity="0.6" />
      {/* Tail fin */}
      <path d="M21,8 L28,4 L26,8 L28,12 Z" fill={color} stroke="#3a2010" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Top fin */}
      <path d="M10,3 L14,2 L13,5" fill={color} stroke="#3a2010" strokeWidth="1" strokeLinejoin="round" />
      {/* Eye */}
      <circle cx="7" cy="7" r="1.4" fill="white" stroke="#3a2010" strokeWidth="0.6" />
      <circle cx="7" cy="7" r="0.7" fill="#1a0808" />
      {/* Gill line */}
      <path d="M9,5 Q8,8 9,11" fill="none" stroke="#3a2010" strokeWidth="0.7" opacity="0.6" />
      {/* Stripe */}
      <path d="M14,4 Q15,8 14,12" fill="none" stroke="#3a2010" strokeWidth="0.6" opacity="0.5" />
    </svg>);

};


/* ─── Fish School (animated cluster of fish swimming) ─── */
const FishSchool = ({ scale = 1, direction = 'right', style = {} }) => {
  const s = 120 * scale;
  const flipX = direction === 'left' ? -1 : 1;
  return (
    <div style={{ width: s, height: s * 0.5, position: 'relative', transform: `scaleX(${flipX})`, ...style }}>
      {/* Fish 1 — leader */}
      <div style={{ position: 'absolute', left: '55%', top: '20%' }}>
        <div style={{ animation: 'fish-wiggle 1.2s ease-in-out infinite' }}>
          <Fish scale={scale * 1.1} color="#e89020" />
        </div>
      </div>
      {/* Fish 2 */}
      <div style={{ position: 'absolute', left: '28%', top: '5%' }}>
        <div style={{ animation: 'fish-wiggle 1.4s ease-in-out infinite', animationDelay: '0.3s' }}>
          <Fish scale={scale * 0.85} color="#d87830" />
        </div>
      </div>
      {/* Fish 3 */}
      <div style={{ position: 'absolute', left: '15%', top: '45%' }}>
        <div style={{ animation: 'fish-wiggle 1.1s ease-in-out infinite', animationDelay: '0.6s' }}>
          <Fish scale={scale * 0.9} color="#e8a040" />
        </div>
      </div>
      {/* Fish 4 — small back */}
      <div style={{ position: 'absolute', left: '2%', top: '25%' }}>
        <div style={{ animation: 'fish-wiggle 1.3s ease-in-out infinite', animationDelay: '0.2s' }}>
          <Fish scale={scale * 0.7} color="#c86820" />
        </div>
      </div>
    </div>);

};


/* ─── Pond Duck (Vịt) — small white duck for village pond ─── */
const PondDuck = ({ scale = 1, style = {} }) => {
  const s = 28 * scale;
  return (
    <svg viewBox="0 0 30 22" overflow="visible" style={{ width: s, height: s * 0.73, ...style }}>
      {/* Water ripple beneath */}
      <ellipse cx="15" cy="18" rx="11" ry="1.5" fill="none" stroke="#5a8aa0" strokeWidth="0.7" opacity="0.6" />
      {/* Body */}
      <ellipse cx="14" cy="13" rx="9" ry="5" fill="white" stroke="#3a3a3a" strokeWidth="1.5" />
      {/* Tail tip */}
      <path d="M5,13 L2,10 L6,13 Z" fill="white" stroke="#3a3a3a" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Head */}
      <circle cx="22" cy="9" r="3.5" fill="white" stroke="#3a3a3a" strokeWidth="1.3" />
      {/* Beak */}
      <path d="M25,9 L29,8 L25,10 Z" fill="#daa520" stroke="#7a5010" strokeWidth="0.8" strokeLinejoin="round" />
      {/* Eye */}
      <circle cx="23" cy="8" r="0.7" fill="#3a3a3a" />
      {/* Wing */}
      <path d="M11,12 Q14,9 18,13 Q14,15 11,13 Z" fill="none" stroke="#3a3a3a" strokeWidth="1" opacity="0.6" />
    </svg>);

};


/* ─── Fishing Net Lift (Vó đánh cá miền Tây) — single APEX at top, 4 corners at the
   bottom forming a square pyramid silhouette (lưới chài / vó kéo) ─── */
const FishingNet = ({ scale = 1, style = {} }) => {
  const s = 420 * scale;
  // Pyramid layout:
  //   APEX  (top centre):    (200, 25)
  //   BL (back-left base):   (95, 155)   // back corners sit higher (perspective)
  //   BR (back-right base):  (305, 155)
  //   FL (front-left base):  (45, 220)   // front corners sit lower & wider
  //   FR (front-right base): (355, 220)
  // 4 ropes/poles converge from apex down to each base corner; the net is
  // stretched between the 4 base corners with a gentle gravity sag in the
  // middle. The operator's tripod sits on the bank (SVG right — visual left
  // after the scene-level scaleX(-1) flip) and a long curved bamboo arm
  // reaches up to the apex from it.
  return (
    <svg viewBox="0 0 420 250" overflow="visible"
    style={{ width: s, height: s * 0.595, ...style }}>
      {/* === 3-LEG SPLAYED TRIPOD BASE on bank (chân vó dạng 3 chân vạt) === */}
      {/* Tripod apex (where 3 legs meet) at (372, 190) */}
      <line x1="335" y1="248" x2="372" y2="190" stroke="#a08550" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="335" y1="248" x2="372" y2="190" stroke="#6a4a1a" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      <line x1="372" y1="248" x2="372" y2="190" stroke="#967a48" strokeWidth="4" strokeLinecap="round" opacity="0.9" />
      <line x1="372" y1="248" x2="372" y2="190" stroke="#5a3a0a" strokeWidth="1" opacity="0.55" strokeLinecap="round" />
      <line x1="408" y1="248" x2="372" y2="190" stroke="#a08550" strokeWidth="4.5" strokeLinecap="round" />
      <line x1="408" y1="248" x2="372" y2="190" stroke="#6a4a1a" strokeWidth="1.2" opacity="0.6" strokeLinecap="round" />
      {/* Joints */}
      <line x1="345" y1="232" x2="349" y2="228" stroke="#5a3a0a" strokeWidth="0.9" />
      <line x1="395" y1="232" x2="399" y2="228" stroke="#5a3a0a" strokeWidth="0.9" />
      <line x1="368" y1="220" x2="376" y2="220" stroke="#5a3a0a" strokeWidth="0.9" />
      {/* Lashing rope binding all 3 legs at apex */}
      <ellipse cx="372" cy="190" rx="9" ry="4" fill="#3a2a0a" stroke="#1a1005" strokeWidth="1" />
      <ellipse cx="372" cy="190" rx="11" ry="3" fill="none" stroke="#daa520" strokeWidth="1.1" />
      {/* Foot binders on ground */}
      <ellipse cx="335" cy="248" rx="5" ry="1.8" fill="#6a4a1a" stroke="#3a2a0a" strokeWidth="0.7" />
      <ellipse cx="372" cy="248" rx="5" ry="1.8" fill="#6a4a1a" stroke="#3a2a0a" strokeWidth="0.7" />
      <ellipse cx="408" cy="248" rx="5" ry="1.8" fill="#6a4a1a" stroke="#3a2a0a" strokeWidth="0.7" />
      {/* Operator small platform on tripod apex */}
      <rect x="358" y="184" width="28" height="5" fill="#6a4a1a" stroke="#3a2a0a" strokeWidth="0.9" />

      {/* === LIFTING ARM — long curved bamboo from tripod apex (372,190) reaching up to the net apex (200,25) === */}
      <path d="M372,190 Q310,90 200,25"
      fill="none" stroke="#a08550" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M372,190 Q310,90 200,25"
      fill="none" stroke="#6a4a1a" strokeWidth="1.5" opacity="0.55" strokeLinecap="round" />
      {/* Bamboo joints along the lifting arm */}
      <line x1="338" y1="152" x2="343" y2="157" stroke="#5a3a0a" strokeWidth="0.9" />
      <line x1="294" y1="108" x2="299" y2="113" stroke="#5a3a0a" strokeWidth="0.9" />
      <line x1="248" y1="68"  x2="253" y2="73"  stroke="#5a3a0a" strokeWidth="0.9" />

      {/* === 4 BAMBOO ROPES converging from apex (200,25) down to each base corner === */}
      {/* apex → BL (back-left) */}
      <line x1="200" y1="25" x2="95"  y2="155" stroke="#daa040" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="200" y1="25" x2="95"  y2="155" stroke="#9a6a10" strokeWidth="1.3" opacity="0.5" strokeLinecap="round" />
      {/* apex → BR (back-right) */}
      <line x1="200" y1="25" x2="305" y2="155" stroke="#daa040" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="200" y1="25" x2="305" y2="155" stroke="#9a6a10" strokeWidth="1.3" opacity="0.5" strokeLinecap="round" />
      {/* apex → FL (front-left) */}
      <line x1="200" y1="25" x2="45"  y2="220" stroke="#daa040" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="200" y1="25" x2="45"  y2="220" stroke="#9a6a10" strokeWidth="1.3" opacity="0.5" strokeLinecap="round" />
      {/* apex → FR (front-right) */}
      <line x1="200" y1="25" x2="355" y2="220" stroke="#daa040" strokeWidth="3.6" strokeLinecap="round" />
      <line x1="200" y1="25" x2="355" y2="220" stroke="#9a6a10" strokeWidth="1.3" opacity="0.5" strokeLinecap="round" />

      {/* === APEX BINDING at top — all 4 ropes tied to the lifting arm tip === */}
      <circle cx="200" cy="25" r="7" fill="#3a2a0a" stroke="#1a1005" strokeWidth="1" />
      <ellipse cx="200" cy="25" rx="11" ry="3.5" fill="none" stroke="#daa520" strokeWidth="1.3" />
      <ellipse cx="200" cy="25" rx="11" ry="3.5" fill="none" stroke="#daa520" strokeWidth="1.3" transform="rotate(35 200 25)" />

      {/* 4 base-corner binding wraps */}
      {[[95, 155], [305, 155], [45, 220], [355, 220]].map(([cx, cy], i) =>
      <circle key={i} cx={cx} cy={cy} r="3.2" fill="#6a4a1a" stroke="#3a2a0a" strokeWidth="0.9" />
      )}

      {/* === NET PANEL — trapezoidal base BL→BR→FR→FL with central sag from gravity === */}
      {/* Top edge BL→BR slightly curves UP (back of pyramid base, perspective).
          Side edges bow inward subtly.  Front edge FL→FR sags DOWN. */}
      <path d="M95,155
               Q200,140 305,155
               Q335,185 355,220
               Q200,255 45,220
               Q65,185 95,155 Z"
      fill="rgba(218,130,40,0.50)" stroke="#7a4a10" strokeWidth="1.6" strokeLinejoin="round" />

      {/* === MESH GRID following the trapezoidal net === */}
      {/* Vertical mesh strands: from top edge (BL→BR with up-curve) to bottom edge (FL→FR with down-sag) */}
      {Array.from({ length: 16 }).map((_, i) => {
        const t = (i + 1) / 17;
        // Top edge curve: BL(95,155) → BR(305,155) with control (200, 140)
        const xTop = (1 - t) * (1 - t) * 95  + 2 * (1 - t) * t * 200 + t * t * 305;
        const yTop = (1 - t) * (1 - t) * 155 + 2 * (1 - t) * t * 140 + t * t * 155;
        // Bottom edge curve: FL(45,220) → FR(355,220) with control (200, 255)
        const xBot = (1 - t) * (1 - t) * 45  + 2 * (1 - t) * t * 200 + t * t * 355;
        const yBot = (1 - t) * (1 - t) * 220 + 2 * (1 - t) * t * 255 + t * t * 220;
        // Slight central sag on each vertical strand
        const xMid = (xTop + xBot) / 2;
        const yMid = (yTop + yBot) / 2 + 6;
        return (
          <path key={'v' + i}
          d={`M${xTop},${yTop} Q${xMid},${yMid} ${xBot},${yBot}`}
          fill="none" stroke="#5a3a0a" strokeWidth="0.45" opacity="0.7" />);
      })}
      {/* Horizontal mesh strands: from left edge (BL→FL inward bow) to right edge (BR→FR inward bow) */}
      {Array.from({ length: 10 }).map((_, i) => {
        const t = (i + 1) / 11;
        // Left edge curve: BL(95,155) → FL(45,220) with control (65, 185)
        const xL = (1 - t) * (1 - t) * 95 + 2 * (1 - t) * t * 65 + t * t * 45;
        const yL = (1 - t) * (1 - t) * 155 + 2 * (1 - t) * t * 185 + t * t * 220;
        // Right edge curve: BR(305,155) → FR(355,220) with control (335, 185)
        const xR = (1 - t) * (1 - t) * 305 + 2 * (1 - t) * t * 335 + t * t * 355;
        const yR = (1 - t) * (1 - t) * 155 + 2 * (1 - t) * t * 185 + t * t * 220;
        // Gravity sag on horizontals — deeper toward middle
        const xMid = (xL + xR) / 2;
        const yMid = (yL + yR) / 2 + Rsin(t * Math.PI) * 14;
        return (
          <path key={'h' + i}
          d={`M${xL},${yL} Q${xMid},${yMid} ${xR},${yR}`}
          fill="none" stroke="#5a3a0a" strokeWidth="0.5" opacity="0.7" />);
      })}

      {/* Reinforcement rope around full curved perimeter (same path as net) */}
      <path d="M95,155
               Q200,140 305,155
               Q335,185 355,220
               Q200,255 45,220
               Q65,185 95,155 Z"
      fill="none" stroke="#5a3a0a" strokeWidth="1.5" />

      {/* Lift rope from apex (200,25) straight down through net center — the cord
          the fisher pulls to raise the catch */}
      <line x1="200" y1="25" x2="200" y2="245" stroke="#3a2a0a" strokeWidth="1" opacity="0.55" />

      {/* Water ripples below the net's lowest sag */}
      <ellipse cx="120" cy="248" rx="22" ry="3" fill="#3a7898" opacity="0.45" />
      <ellipse cx="200" cy="252" rx="26" ry="3.2" fill="#3a7898" opacity="0.4" />
      <ellipse cx="280" cy="248" rx="22" ry="3" fill="#3a7898" opacity="0.4" />
    </svg>);

};


/* ─── White Hen (Gà mái trắng) — pecking grain pose ─── */
const WhiteHen = ({ scale = 1, style = {} }) => {
  const s = 80 * scale;
  return (
    <svg viewBox="0 0 80 90" overflow="visible" style={{ width: s, height: s * 1.125, ...style }}>
      {/* Legs */}
      <line x1="34" y1="65" x2="32" y2="82" stroke="#daa520" strokeWidth="3" strokeLinecap="round" />
      <line x1="44" y1="65" x2="46" y2="82" stroke="#daa520" strokeWidth="3" strokeLinecap="round" />
      {/* Feet */}
      <path d="M28,82 L32,82 L36,82" fill="none" stroke="#daa520" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M42,82 L46,82 L50,82" fill="none" stroke="#daa520" strokeWidth="2.5" strokeLinecap="round" />

      {/* Body — white plump egg shape */}
      <ellipse cx="38" cy="52" rx="20" ry="16" fill="#f8f4ee" stroke="#3a2010" strokeWidth="2" />
      {/* Body shadow */}
      <ellipse cx="42" cy="58" rx="14" ry="8" fill="#d8d0c0" opacity="0.65" />
      {/* Wing */}
      <path d="M32,48 Q44,46 54,54 Q50,62 40,64 Q28,60 32,48 Z" fill="#e8e4dc" stroke="#3a2010" strokeWidth="1.5" />
      <path d="M34,52 Q44,50 52,56" fill="none" stroke="#888" strokeWidth="0.8" opacity="0.7" />
      <path d="M34,56 Q44,54 52,60" fill="none" stroke="#888" strokeWidth="0.8" opacity="0.7" />

      {/* Short tail (hens have shorter tails) */}
      <path d="M58,52 Q66,42 64,28 Q62,38 60,46 Q59,50 58,52 Z" fill="#f8f4ee" stroke="#3a2010" strokeWidth="1.5" />
      <path d="M58,50 Q60,40 56,32" fill="none" stroke="#888" strokeWidth="1" opacity="0.7" />

      {/* Neck arched DOWN (pecking) */}
      <path d="M28,42 Q20,50 14,58" fill="none" stroke="#f8f4ee" strokeWidth="9" strokeLinecap="round" />
      <path d="M28,42 Q20,50 14,58" fill="none" stroke="#3a2010" strokeWidth="1.5" strokeLinecap="round" />
      {/* Head — pointing down */}
      <ellipse cx="13" cy="60" rx="7" ry="6" fill="#f8f4ee" stroke="#3a2010" strokeWidth="2" />
      {/* Eye */}
      <circle cx="11" cy="58" r="1" fill="#1a0808" />
      {/* Beak — small triangle pointing to ground */}
      <path d="M9,62 L4,66 L8,64 Z" fill="#daa520" stroke="#7a5010" strokeWidth="0.8" strokeLinejoin="round" />
      {/* Small red comb (smaller than rooster) */}
      <path d="M13,53 Q12,49 14,49 Q15,49 14,53" fill="#e83a30" stroke="#a02010" strokeWidth="0.8" />
      {/* Small wattle */}
      <ellipse cx="13" cy="66" rx="1.2" ry="2" fill="#e83a30" stroke="#a02010" strokeWidth="0.6" />

      {/* Grain (thóc) being pecked on the ground */}
      <ellipse cx="2" cy="69" rx="1.2" ry="0.7" fill="#daa520" stroke="#7a5010" strokeWidth="0.4" />
      <ellipse cx="6" cy="71" rx="1" ry="0.6" fill="#daa520" stroke="#7a5010" strokeWidth="0.4" />
      <ellipse cx="-2" cy="70" rx="1.1" ry="0.7" fill="#c8a040" stroke="#7a5010" strokeWidth="0.4" />
    </svg>);

};


/* ─── Baby Chick (Gà con) — small fluffy yellow chick ─── */
const BabyChick = ({ scale = 1, style = {} }) => {
  const s = 40 * scale;
  return (
    <svg viewBox="0 0 40 42" overflow="visible" style={{ width: s, height: s * 1.05, ...style }}>
      {/* Tiny legs */}
      <line x1="16" y1="32" x2="14" y2="38" stroke="#daa520" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="22" y1="32" x2="24" y2="38" stroke="#daa520" strokeWidth="1.5" strokeLinecap="round" />
      {/* Tiny feet */}
      <path d="M11,38 L14,38 L17,38" fill="none" stroke="#daa520" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M21,38 L24,38 L27,38" fill="none" stroke="#daa520" strokeWidth="1.2" strokeLinecap="round" />

      {/* Round fluffy body — bright yellow */}
      <ellipse cx="19" cy="24" rx="11" ry="9" fill="#f5dc60" stroke="#7a5010" strokeWidth="1.5" />
      {/* Body fluff highlight */}
      <ellipse cx="16" cy="20" rx="6" ry="4" fill="#f8e890" opacity="0.7" />
      {/* Tiny tail bump */}
      <path d="M28,22 Q31,20 32,24 Q30,26 28,25" fill="#f5dc60" stroke="#7a5010" strokeWidth="1" />
      {/* Tiny wing */}
      <path d="M16,22 Q22,20 25,26 Q22,28 18,27 Q15,25 16,22 Z" fill="#e8c850" stroke="#7a5010" strokeWidth="1" />

      {/* Big round head */}
      <circle cx="13" cy="14" r="8" fill="#f5dc60" stroke="#7a5010" strokeWidth="1.5" />
      <ellipse cx="11" cy="11" r="3" fill="#f8e890" opacity="0.7" />
      {/* Tiny eye */}
      <circle cx="11" cy="13" r="1.2" fill="#1a0808" />
      <circle cx="10.5" cy="12.5" r="0.4" fill="#fff" />
      {/* Tiny beak */}
      <path d="M6,14 L2,15 L6,16 Z" fill="#daa520" stroke="#7a5010" strokeWidth="0.6" strokeLinejoin="round" />
      {/* Top fluff tuft */}
      <path d="M11,7 Q12,4 14,7 Q13,6 11,7" fill="#e8c850" stroke="#7a5010" strokeWidth="0.6" />
    </svg>);

};


/* ─── Irrawaddy Dolphin (Cá nược) — slim profile, head + back hump surface ─── */
const IrrawaddyDolphin = ({ scale = 1, style = {} }) => {
  const s = 160 * scale;
  return (
    <svg viewBox="0 0 200 120" overflow="visible" style={{ width: s * 1.25, height: s * 0.75, ...style }}>
      {/* === SUBMERGED BODY — slim faded silhouette below waterline === */}
      <path d="M28,75
               Q22,68 26,60
               Q35,52 50,50
               Q72,48 92,52
               Q115,58 135,68
               Q155,80 168,92
               Q175,100 168,104
               Q155,106 140,102
               Q120,98 100,96
               Q78,96 58,98
               Q40,98 30,92
               Q22,86 28,75 Z"


      fill="rgba(58,72,88,0.45)" stroke="#3a4858" strokeWidth="0.9" strokeLinejoin="round" opacity="0.7" />
      {/* Hint of slim tail fluke underwater */}
      <path d="M162,90 Q175,86 184,90 Q186,96 178,100 Q166,100 162,96 Z"
      fill="rgba(42,53,64,0.5)" stroke="#3a4858" strokeWidth="0.7" strokeLinejoin="round" opacity="0.6" />
      <path d="M165,92 Q175,90 182,94" fill="none" stroke="#2a3540" strokeWidth="0.4" opacity="0.45" />
      {/* Hint of pectoral fin underwater */}
      <path d="M58,82 Q53,90 50,96" fill="none" stroke="#3a4858" strokeWidth="2" opacity="0.5" strokeLinecap="round" />

      {/* === ABOVE-WATER PORTION — slim back hump only === */}
      <path d="M22,72
               Q18,62 22,52
               Q28,42 42,38
               Q60,34 80,38
               Q100,42 118,48
               Q135,55 148,64
               Q158,72 156,76
               Q150,78 140,74
               Q120,68 100,66
               Q80,66 62,70
               Q46,74 36,76
               Q28,78 22,72 Z"


      fill="#3a4858" stroke="#1a2530" strokeWidth="1.5" strokeLinejoin="round" />

      {/* Dark back ridge (top edge above water) */}
      <path d="M22,72 Q18,62 22,52 Q28,42 42,38 Q60,34 80,38 Q100,42 118,48 Q135,55 148,64 Q158,72 156,76"
      fill="none" stroke="#1a2530" strokeWidth="2" opacity="0.65" strokeLinecap="round" />

      {/* Sheen along back */}
      <path d="M38,42 Q60,38 80,44 Q100,50 120,58"
      fill="none" stroke="#5a6878" strokeWidth="1.6" opacity="0.55" strokeLinecap="round" />
      <path d="M44,46 Q60,42 76,48" fill="none" stroke="#7a8898" strokeWidth="0.9" opacity="0.5" strokeLinecap="round" />

      {/* === HEAD MELON — slim & smooth === */}
      <ellipse cx="30" cy="56" rx="14" ry="11" fill="#3a4858" stroke="#1a2530" strokeWidth="1.5" />
      <ellipse cx="25" cy="50" rx="6" ry="2.8" fill="#5a6878" opacity="0.65" />
      <ellipse cx="23" cy="48" rx="4" ry="1.6" fill="#7a8898" opacity="0.55" />

      {/* === MOUTH LINE === */}
      <path d="M14,63 Q22,66 34,65 Q40,64 40,63" fill="none" stroke="#0a1018" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M14,63 Q15,64 17,64" fill="none" stroke="#0a1018" strokeWidth="0.5" opacity="0.65" strokeLinecap="round" />

      {/* === LIGHTER CHIN === */}
      <path d="M16,63 Q12,66 14,71 Q20,74 28,73 Q34,71 38,68 Q36,64 28,64 Q20,63 16,63 Z"
      fill="#c8b8a8" stroke="#9a8878" strokeWidth="0.6" opacity="0.9" />
      <path d="M16,66 Q22,69 32,69" fill="none" stroke="#9a8878" strokeWidth="0.5" opacity="0.6" />

      {/* === EYE === */}
      <circle cx="24" cy="59" r="1.3" fill="#0a0a10" stroke="#000" strokeWidth="0.4" />
      <circle cx="23.7" cy="58.7" r="0.4" fill="white" opacity="0.85" />

      {/* Blowhole */}
      <ellipse cx="28" cy="45" rx="1.8" ry="0.9" fill="#0a0a10" opacity="0.9" />

      {/* Water drips */}
      <path d="M48,46 Q46,52 44,56" fill="none" stroke="rgba(180,210,225,0.75)" strokeWidth="0.6" strokeLinecap="round" />
      <path d="M82,48 Q80,54 78,58" fill="none" stroke="rgba(180,210,225,0.75)" strokeWidth="0.6" strokeLinecap="round" />
      <path d="M118,56 Q116,62 114,66" fill="none" stroke="rgba(180,210,225,0.7)" strokeWidth="0.55" strokeLinecap="round" />
      <circle cx="44" cy="56" r="0.45" fill="rgba(180,210,225,0.85)" />
      <circle cx="78" cy="58" r="0.45" fill="rgba(180,210,225,0.85)" />

      {/* === WATERLINE === */}
      <ellipse cx="88" cy="78" rx="86" ry="3.5" fill="rgba(150,195,215,0.6)" stroke="#5a8aa0" strokeWidth="0.6" />
      <ellipse cx="88" cy="80" rx="78" ry="2" fill="rgba(180,215,225,0.5)" stroke="#7aa8c0" strokeWidth="0.4" />
      <ellipse cx="22" cy="76" rx="14" ry="2" fill="rgba(255,255,255,0.7)" stroke="#88b0c8" strokeWidth="0.4" />
      <ellipse cx="152" cy="78" rx="14" ry="2" fill="rgba(255,255,255,0.7)" stroke="#88b0c8" strokeWidth="0.4" />
      <circle cx="10" cy="73" r="1" fill="rgba(255,255,255,0.85)" stroke="#88b0c8" strokeWidth="0.3" />
      <circle cx="4" cy="70" r="0.8" fill="rgba(255,255,255,0.85)" />
      <circle cx="166" cy="73" r="1" fill="rgba(255,255,255,0.85)" stroke="#88b0c8" strokeWidth="0.3" />
      <circle cx="172" cy="70" r="0.8" fill="rgba(255,255,255,0.85)" />
    </svg>);

};


const Whale = ({ scale = 1, style = {} }) => {
  const s = 200 * scale;
  return (
    <svg viewBox="0 0 220 160" overflow="visible" style={{ width: s * 1.1, height: s * 0.8, ...style }}>
      {/* === SUBMERGED BODY (deeper, lighter blue, behind waterline) === */}
      <path d="M22,95
               Q14,80 18,68
               Q26,52 50,42
               Q90,32 130,38
               Q170,46 200,68
               Q214,85 210,100
               Q205,115 195,128
               Q180,145 155,150
               Q120,154 90,150
               Q60,144 38,130
               Q22,118 22,95 Z"


      fill="rgba(58,80,100,0.55)" stroke="#3a5468" strokeWidth="1.2" strokeLinejoin="round" opacity="0.85" />

      {/* Submerged body deeper shadow (further behind) */}
      <path d="M40,120 Q90,130 150,128 Q180,125 195,118"
      fill="none" stroke="#2a3848" strokeWidth="2" opacity="0.55" strokeLinecap="round" />

      {/* Hint of submerged dorsal/fin shapes underwater */}
      <path d="M140,55 Q150,75 160,90" fill="none" stroke="#3a5468" strokeWidth="2" opacity="0.5" strokeLinecap="round" />
      <path d="M100,108 Q105,122 110,135" fill="none" stroke="#3a5468" strokeWidth="2.5" opacity="0.55" strokeLinecap="round" />

      {/* === BLOWHOLE WATER SPOUT (animated) === */}
      <g className="anim-whale-spout">
        <path d="M68,55 Q66,30 70,8 Q74,30 72,55 Z"
        fill="rgba(220,235,245,0.7)" stroke="#a8c8d8" strokeWidth="0.8" strokeLinejoin="round" />
        <path d="M68,55 Q56,42 48,22 Q58,38 66,52 Z"
        fill="rgba(220,235,245,0.6)" stroke="#a8c8d8" strokeWidth="0.6" strokeLinejoin="round" />
        <path d="M72,55 Q84,42 92,22 Q82,38 74,52 Z"
        fill="rgba(220,235,245,0.6)" stroke="#a8c8d8" strokeWidth="0.6" strokeLinejoin="round" />
        <path d="M65,55 Q52,48 38,38" fill="none" stroke="rgba(220,235,245,0.65)" strokeWidth="2.5" strokeLinecap="round" />
        <path d="M75,55 Q88,48 102,38" fill="none" stroke="rgba(220,235,245,0.65)" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="70" cy="5" r="2.5" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.5" />
        <circle cx="58" cy="12" r="1.8" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
        <circle cx="82" cy="12" r="1.8" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
        <circle cx="50" cy="20" r="1.2" fill="rgba(240,250,255,0.8)" />
        <circle cx="92" cy="20" r="1.3" fill="rgba(240,250,255,0.8)" />
        <circle cx="44" cy="32" r="1" fill="rgba(240,250,255,0.7)" />
        <circle cx="100" cy="32" r="1" fill="rgba(240,250,255,0.7)" />
        <circle cx="64" cy="18" r="0.9" fill="rgba(240,250,255,0.75)" />
        <circle cx="78" cy="18" r="0.9" fill="rgba(240,250,255,0.75)" />
      </g>

      {/* === ABOVE-WATER PORTION — only top hump + head emerges === */}
      <path d="M30,95
               Q24,82 30,72
               Q42,60 60,56
               Q90,50 120,54
               Q150,60 175,70
               Q195,80 200,92
               Q198,98 192,95
               Q170,85 140,80
               Q100,76 70,80
               Q48,82 38,92
               Q32,98 30,95 Z"


      fill="#2a3848" stroke="#0a1018" strokeWidth="2" strokeLinejoin="round" />

      {/* Darker top ridge (back curve above water) */}
      <path d="M30,95 Q24,82 30,72 Q42,60 60,56 Q90,50 120,54 Q150,60 175,70 Q195,80 200,92"
      fill="none" stroke="#0a1018" strokeWidth="2.5" opacity="0.7" strokeLinecap="round" />

      {/* Sheen along upper back (sun glint) */}
      <path d="M45,72 Q75,62 110,58 Q145,62 180,76"
      fill="none" stroke="#5a6878" strokeWidth="2.5" opacity="0.6" strokeLinecap="round" />
      <path d="M55,66 Q85,58 115,56 Q145,60 175,72"
      fill="none" stroke="#7a8898" strokeWidth="1.5" opacity="0.5" strokeLinecap="round" />

      {/* === DORSAL FIN (small hump in middle-back) === */}
      <path d="M138,58 Q144,46 152,54 Q156,62 148,64 Q140,64 138,58 Z"
      fill="#1a2030" stroke="#0a1018" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M142,55 Q148,52 152,58" fill="none" stroke="#0a1018" strokeWidth="0.7" opacity="0.6" />

      {/* === HEAD/EYE === */}
      <circle cx="48" cy="80" r="2.5" fill="#0a0a10" stroke="#000" strokeWidth="0.5" />
      <circle cx="47.3" cy="79.3" r="0.8" fill="white" opacity="0.85" />
      <circle cx="48.5" cy="80.5" r="0.3" fill="white" opacity="0.5" />
      <path d="M44,84 Q50,86 56,84" fill="none" stroke="#0a1018" strokeWidth="0.6" opacity="0.55" />

      {/* === TUBERCLES (humpback signature bumps on head, above water) === */}
      <circle cx="38" cy="72" r="1.4" fill="#1a2030" stroke="#0a1018" strokeWidth="0.4" />
      <circle cx="48" cy="68" r="1.4" fill="#1a2030" stroke="#0a1018" strokeWidth="0.4" />
      <circle cx="58" cy="64" r="1.4" fill="#1a2030" stroke="#0a1018" strokeWidth="0.4" />
      <circle cx="34" cy="78" r="1.2" fill="#1a2030" stroke="#0a1018" strokeWidth="0.4" />
      <circle cx="42" cy="64" r="1.3" fill="#1a2030" stroke="#0a1018" strokeWidth="0.4" />
      <circle cx="52" cy="60" r="1.2" fill="#1a2030" stroke="#0a1018" strokeWidth="0.4" />

      {/* Blowhole */}
      <ellipse cx="70" cy="58" rx="3.5" ry="1.6" fill="#0a0a10" stroke="#000" strokeWidth="0.6" />
      <ellipse cx="70" cy="58" rx="1.8" ry="0.6" fill="#1a2030" />

      {/* Water drips on top portion */}
      <path d="M70,76 Q68,82 66,88" fill="none" stroke="rgba(180,210,225,0.75)" strokeWidth="0.7" strokeLinecap="round" />
      <path d="M110,68 Q108,74 106,80" fill="none" stroke="rgba(180,210,225,0.75)" strokeWidth="0.7" strokeLinecap="round" />
      <path d="M150,72 Q148,78 146,84" fill="none" stroke="rgba(180,210,225,0.7)" strokeWidth="0.6" strokeLinecap="round" />
      <path d="M180,82 Q178,88 176,94" fill="none" stroke="rgba(180,210,225,0.7)" strokeWidth="0.6" strokeLinecap="round" />
      <circle cx="66" cy="88" r="0.5" fill="rgba(180,210,225,0.85)" />
      <circle cx="106" cy="80" r="0.5" fill="rgba(180,210,225,0.85)" />
      <circle cx="176" cy="94" r="0.5" fill="rgba(180,210,225,0.85)" />

      {/* === WATERLINE — overlapping the lower edge of body (where above-water meets submerged) === */}
      <ellipse cx="115" cy="98" rx="100" ry="6" fill="rgba(150,195,215,0.55)" stroke="#5a8aa0" strokeWidth="0.8" />
      <ellipse cx="115" cy="100" rx="92" ry="3.5" fill="rgba(180,215,225,0.45)" stroke="#7aa8c0" strokeWidth="0.5" />
      {/* Waterline splash highlights */}
      <ellipse cx="40" cy="96" rx="20" ry="2.8" fill="rgba(255,255,255,0.7)" stroke="#88b0c8" strokeWidth="0.5" />
      <ellipse cx="190" cy="96" rx="18" ry="2.5" fill="rgba(255,255,255,0.7)" stroke="#88b0c8" strokeWidth="0.5" />
      {/* Splash droplets */}
      <circle cx="22" cy="92" r="1.2" fill="rgba(255,255,255,0.85)" stroke="#88b0c8" strokeWidth="0.3" />
      <circle cx="14" cy="88" r="0.9" fill="rgba(255,255,255,0.85)" />
      <circle cx="205" cy="92" r="1.3" fill="rgba(255,255,255,0.85)" stroke="#88b0c8" strokeWidth="0.3" />
      <circle cx="215" cy="88" r="0.9" fill="rgba(255,255,255,0.85)" />
    </svg>);

};


/* ─── Duck Coop (Chuồng vịt nhỏ) — small rural duck shelter ─── */
const DuckCoop = ({ scale = 1, style = {} }) => {
  const s = 140 * scale;
  return (
    <svg viewBox="0 0 140 110" overflow="visible" style={{ width: s, height: s * 0.79, ...style }}>
      {/* === Back wall (visible above pen) === */}
      <rect x="32" y="35" width="80" height="55" fill="#c8a868" stroke="#5a3a10" strokeWidth="2" />
      {/* Vertical bamboo plank texture */}
      {[42, 52, 62, 72, 82, 92, 102].map((x) =>
      <line key={x} x1={x} y1="35" x2={x} y2="90" stroke="#7a5a10" strokeWidth="0.8" opacity="0.55" />
      )}
      <line x1="32" y1="50" x2="112" y2="50" stroke="#7a5a10" strokeWidth="0.6" opacity="0.4" />
      <line x1="32" y1="70" x2="112" y2="70" stroke="#7a5a10" strokeWidth="0.6" opacity="0.4" />

      {/* === THATCHED ROOF — wider overhang === */}
      <path d="M22,40 L72,8 L122,40 L112,38 L72,12 L32,38 Z" fill="#daa520" stroke="#7a5010" strokeWidth="2" strokeLinejoin="round" />
      {/* Thatch bundles texture */}
      {[28, 38, 48, 58, 68, 78, 88, 98, 108].map((x, i) => {
        const offsetY = Math.abs(x - 72) * 0.55 + 2;
        return (
          <line key={x} x1={x} y1={40 - offsetY} x2={x + 2} y2={40} stroke="#a07810" strokeWidth="1" opacity="0.65" />);

      })}
      {/* Roof ridge */}
      <line x1="72" y1="8" x2="72" y2="14" stroke="#5a3a10" strokeWidth="1.5" strokeLinecap="round" />
      <ellipse cx="72" cy="9" rx="3" ry="1.5" fill="#7a5010" stroke="#5a3a10" strokeWidth="1" />

      {/* === Roof shadow line === */}
      <line x1="22" y1="40" x2="122" y2="40" stroke="#5a3a10" strokeWidth="1.5" opacity="0.5" />

      {/* === Doorway (dark opening) === */}
      <path d="M62,90 L62,68 Q62,60 72,60 Q82,60 82,68 L82,90 Z" fill="#2a1a05" stroke="#5a3a10" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Doorway inner shadow gradient */}
      <path d="M64,88 L64,68 Q64,62 72,62 Q80,62 80,68 L80,88 Z" fill="#1a0a00" opacity="0.7" />

      {/* Small window above door */}
      <rect x="68" y="48" width="8" height="6" rx="1" fill="#2a1a05" stroke="#5a3a10" strokeWidth="1" />
      <line x1="72" y1="48" x2="72" y2="54" stroke="#5a3a10" strokeWidth="0.6" />
      <line x1="68" y1="51" x2="76" y2="51" stroke="#5a3a10" strokeWidth="0.6" />

      {/* === FENCED PEN AREA (in front of coop) === */}
      {/* Front fence stakes */}
      {[20, 30, 40, 50, 100, 110, 120].map((x) =>
      <g key={'st' + x}>
          <line x1={x} y1="90" x2={x} y2="78" stroke="#8a6a3a" strokeWidth="2" strokeLinecap="round" />
          <path d={`M${x - 2},${78} L${x},${75} L${x + 2},${78} Z`} fill="#8a6a3a" stroke="#5a3a10" strokeWidth="0.6" strokeLinejoin="round" />
        </g>
      )}
      {/* Horizontal fence rails */}
      <line x1="18" y1="82" x2="52" y2="82" stroke="#7a5a2a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="18" y1="86" x2="52" y2="86" stroke="#7a5a2a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="98" y1="82" x2="122" y2="82" stroke="#7a5a2a" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="98" y1="86" x2="122" y2="86" stroke="#7a5a2a" strokeWidth="1.5" strokeLinecap="round" />

      {/* === Two small ducks inside pen === */}
      {/* Left duck */}
      <g transform="translate(28, 90)">
        <ellipse cx="0" cy="0" rx="6" ry="4" fill="white" stroke="#5a4030" strokeWidth="1.2" />
        <circle cx="-5" cy="-3" r="2.8" fill="white" stroke="#5a4030" strokeWidth="1.1" />
        <path d="M-8,-3 L-10,-2 L-8,-1 Z" fill="#daa520" stroke="#5a3a10" strokeWidth="0.5" strokeLinejoin="round" />
        <circle cx="-5.5" cy="-3.5" r="0.6" fill="#1a0808" />
        <path d="M4,-1 Q6,-3 7,-1" fill="white" stroke="#5a4030" strokeWidth="0.8" />
      </g>
      {/* Right duck */}
      <g transform="translate(108, 90)">
        <ellipse cx="0" cy="0" rx="6" ry="4" fill="white" stroke="#5a4030" strokeWidth="1.2" />
        <circle cx="-5" cy="-3" r="2.8" fill="white" stroke="#5a4030" strokeWidth="1.1" />
        <path d="M-8,-3 L-10,-2 L-8,-1 Z" fill="#daa520" stroke="#5a3a10" strokeWidth="0.5" strokeLinejoin="round" />
        <circle cx="-5.5" cy="-3.5" r="0.6" fill="#1a0808" />
        <path d="M4,-1 Q6,-3 7,-1" fill="white" stroke="#5a4030" strokeWidth="0.8" />
      </g>

      {/* Straw on ground inside pen */}
      <ellipse cx="36" cy="94" rx="14" ry="2" fill="#daa520" opacity="0.55" />
      <ellipse cx="108" cy="94" rx="14" ry="2" fill="#daa520" opacity="0.55" />
      {[22, 28, 34, 40, 46, 96, 102, 108, 114, 120].map((x, i) =>
      <line key={'s' + x} x1={x} y1="93" x2={x + 0.5} y2="96" stroke="#a07810" strokeWidth="0.6" opacity="0.7" />
      )}

      {/* Drop shadow under coop */}
      <ellipse cx="72" cy="98" rx="56" ry="3" fill="rgba(0,0,0,0.15)" />
    </svg>);

};

export { Bird, Dragon, BuffaloPlow, DuckPair, Rooster, Fish, FishSchool, PondDuck, FishingNet, WhiteHen, BabyChick, IrrawaddyDolphin, Whale, DuckCoop };
