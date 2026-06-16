// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

/* Per-scene ground band (paddy / mekong / saigon / sand). Shared primitive used by
   both the scenes in PortfolioApp.tsx and GoodbyeScene in goodbye.tsx. */
const Ground = ({ type = 'paddy' }) =>
<div className={`ground ground-${type}`}><div className="ground-surface"></div><div className="ground-planks"></div></div>;


const RicePaddy = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 140 50" style={{ width: 140 * scale, height: 50 * scale, ...style }}>
    <path d="M0,35 Q20,25 40,30 Q60,35 80,28 Q100,22 120,30 Q135,35 140,32 L140,50 L0,50 Z" fill="#5a9a3a" stroke="#4a8a2a" strokeWidth="1.5" opacity="0.7" />
    <path d="M0,40 Q30,32 60,38 Q90,44 120,36 L140,40 L140,50 L0,50 Z" fill="#4a8a2a" stroke="#3a7a1a" strokeWidth="1" opacity="0.6" />
  </svg>;


const WaveLine = ({ width = 160, style = {} }) =>
<svg viewBox="0 0 200 12" preserveAspectRatio="none" style={{ width, height: 12, ...style }}>
    <path d="M0,6 Q10,1 20,6 Q30,11 40,6 Q50,1 60,6 Q70,11 80,6 Q90,1 100,6 Q110,11 120,6 Q130,1 140,6 Q150,11 160,6 Q170,1 180,6 Q190,11 200,6" fill="none" stroke="#2a6880" strokeWidth="2.5" strokeLinecap="round" opacity="0.5" />
  </svg>;


/* ─── Rice Field (Ruộng lúa chín vàng) ─── */
const RiceField = ({ scale = 1, style = {} }) => {
  const s = 220 * scale;
  return (
    <svg viewBox="0 0 220 90" style={{ width: s, height: s * 0.41, ...style }}>
      {/* Field base — golden ripe rice */}
      <path d="M0,55 Q30,40 60,50 Q90,60 120,48 Q150,38 180,50 Q200,58 220,52 L220,90 L0,90 Z"
      fill="#daa520" stroke="#a07810" strokeWidth="1.5" />
      <path d="M0,68 Q35,58 70,65 Q105,72 140,62 Q175,55 210,65 L220,68 L220,90 L0,90 Z"
      fill="#c89018" opacity="0.7" />
      {/* Rice stalks */}
      {Array.from({ length: 40 }).map((_, i) => {
        const x = i * 5.5 + 4;
        const baseY = 48 - Rsin(x * 0.06) * 3;
        const tipX = x + (i % 2 === 0 ? -1 : 1);
        const tipY = baseY - 9;
        return (
          <g key={i}>
            <line x1={x} y1={baseY} x2={tipX} y2={tipY} stroke="#b08810" strokeWidth="0.7" />
            <ellipse cx={tipX} cy={tipY - 1} rx="1.2" ry="2.5" fill="#e8b830" />
            <ellipse cx={tipX - 1.5} cy={tipY + 1} rx="0.8" ry="1.5" fill="#e8c840" opacity="0.7" />
            <ellipse cx={tipX + 1.5} cy={tipY + 1} rx="0.8" ry="1.5" fill="#e8c840" opacity="0.7" />
          </g>);

      })}
    </svg>);

};


/* ─── Mountain Range (Dãy núi xa) ─── */
const MountainRange = ({ scale = 1, style = {} }) => {
  const s = 280 * scale;
  return (
    <svg viewBox="0 0 280 90" overflow="visible" style={{ width: s, height: s * 0.32, ...style }}>
      {/* Back layer — distant mountains */}
      <path d="M0,80 L30,40 L60,55 L95,30 L130,50 L170,25 L210,48 L245,32 L280,55 L280,90 L0,90 Z"
      fill="#9aa8b8" stroke="#7a8898" strokeWidth="1.5" opacity="0.6" />
      {/* Front layer — closer mountains */}
      <path d="M0,82 L25,55 L55,68 L90,45 L125,62 L160,42 L195,58 L235,48 L280,70 L280,90 L0,90 Z"
      fill="#7a8a78" stroke="#5a6a58" strokeWidth="1.5" />
      {/* Snow caps on a few */}
      <path d="M88,48 L95,30 L102,48 Z" fill="white" opacity="0.7" />
      <path d="M165,28 L170,25 L175,28 Z" fill="white" opacity="0.7" />
      {/* Green tops */}
      <ellipse cx="30" cy="55" rx="14" ry="4" fill="#5a8a4a" opacity="0.5" />
      <ellipse cx="125" cy="62" rx="16" ry="4" fill="#5a8a4a" opacity="0.5" />
      <ellipse cx="235" cy="48" rx="12" ry="3" fill="#5a8a4a" opacity="0.5" />
    </svg>);

};


/* ─── Waterfall (Thác nước lớn) ─── */
const Waterfall = ({ scale = 1, style = {} }) => {
  const s = 260 * scale;
  return (
    <svg viewBox="0 0 240 320" overflow="visible" style={{ width: 240 * scale, height: 320 * scale, ...style }}>
      {/* === Cliff backdrop (rocky walls) === */}
      {/* Left cliff side */}
      <path d="M0,40 Q10,30 25,40 L40,80 Q35,100 50,130 L55,180 Q60,220 75,260 L80,300 L0,300 Z"
      fill="#6a6258" stroke="#3a3530" strokeWidth="2" strokeLinejoin="round" />
      {/* Right cliff side */}
      <path d="M240,40 Q230,30 215,40 L200,80 Q205,100 190,130 L185,180 Q180,220 165,260 L160,300 L240,300 Z"
      fill="#5a5248" stroke="#3a3530" strokeWidth="2" strokeLinejoin="round" />
      {/* Cliff texture lines */}
      <path d="M15,80 Q25,90 35,100" fill="none" stroke="#3a3530" strokeWidth="0.8" opacity="0.5" />
      <path d="M25,160 Q35,170 45,180" fill="none" stroke="#3a3530" strokeWidth="0.8" opacity="0.5" />
      <path d="M225,80 Q215,90 205,100" fill="none" stroke="#3a3530" strokeWidth="0.8" opacity="0.5" />
      <path d="M215,160 Q205,170 195,180" fill="none" stroke="#3a3530" strokeWidth="0.8" opacity="0.5" />
      {/* Moss patches on cliffs */}
      <ellipse cx="30" cy="120" rx="10" ry="4" fill="#4a8a3a" opacity="0.6" />
      <ellipse cx="210" cy="120" rx="10" ry="4" fill="#4a8a3a" opacity="0.6" />
      <ellipse cx="40" cy="200" rx="8" ry="3" fill="#5a9a48" opacity="0.5" />
      <ellipse cx="200" cy="200" rx="8" ry="3" fill="#5a9a48" opacity="0.5" />

      {/* === Top ledge with greenery === */}
      <ellipse cx="120" cy="35" rx="100" ry="8" fill="#4a8a3a" stroke="#3a7a2a" strokeWidth="1.5" />
      {/* Top rocks */}
      <path d="M20,40 Q30,30 45,38 L55,42 Q40,46 25,44 Z" fill="#7a7268" stroke="#3a3530" strokeWidth="1.2" />
      <path d="M195,38 Q205,30 220,38 L215,44 Q200,46 185,44 Z" fill="#7a7268" stroke="#3a3530" strokeWidth="1.2" />

      {/* === Waterfall body (main cascade) === */}
      {/* ClipPath to contain falling water inside cascade shape */}
      <defs>
        <clipPath id="waterfall-clip">
          <path d="M55,40 Q50,80 48,140 Q46,200 55,260 L185,260 Q194,200 192,140 Q190,80 185,40 Z" />
        </clipPath>
      </defs>

      {/* Back layer — base water column */}
      <path d="M55,40 Q50,80 48,140 Q46,200 55,260 L185,260 Q194,200 192,140 Q190,80 185,40 Z"
      fill="#a8d8e8" opacity="0.95" />
      {/* Lighter cascade highlights */}
      <path d="M65,42 Q60,90 58,150 Q56,210 65,260 L80,260 Q72,210 74,150 Q76,90 75,42 Z"
      fill="#d0e8f0" opacity="0.7" />
      <path d="M165,42 Q170,90 168,150 Q166,210 175,260 L160,260 Q152,210 154,150 Q156,90 155,42 Z"
      fill="#d0e8f0" opacity="0.7" />

      {/* === ANIMATED falling water streaks (translate Y for flowing effect) === */}
      <g clipPath="url(#waterfall-clip)">
        {/* Long flowing streaks — translate Y from -100 to 260 in loop */}
        {[
        { x: 68, dur: 1.2, delay: 0, w: 1.3, opacity: 0.7 },
        { x: 78, dur: 1.5, delay: 0.3, w: 1.1, opacity: 0.6 },
        { x: 88, dur: 1.0, delay: 0.6, w: 1.4, opacity: 0.75 },
        { x: 98, dur: 1.4, delay: 0.1, w: 1.2, opacity: 0.65 },
        { x: 108, dur: 1.1, delay: 0.4, w: 1.3, opacity: 0.7 },
        { x: 118, dur: 1.3, delay: 0.7, w: 1.1, opacity: 0.6 },
        { x: 128, dur: 1.0, delay: 0.2, w: 1.4, opacity: 0.75 },
        { x: 138, dur: 1.5, delay: 0.5, w: 1.2, opacity: 0.65 },
        { x: 148, dur: 1.2, delay: 0.0, w: 1.3, opacity: 0.7 },
        { x: 158, dur: 1.4, delay: 0.3, w: 1.1, opacity: 0.6 },
        { x: 168, dur: 1.1, delay: 0.6, w: 1.4, opacity: 0.75 },
        { x: 178, dur: 1.3, delay: 0.4, w: 1.2, opacity: 0.65 }].
        map((s, i) =>
        <g key={i}>
            <line x1={s.x} y1="0" x2={s.x} y2="60" stroke="white" strokeWidth={s.w} opacity={s.opacity} strokeLinecap="round">
              <animateTransform attributeName="transform" type="translate"
            values="0,-80; 0,260" dur={`${s.dur}s`} begin={`${s.delay}s`} repeatCount="indefinite" />
            </line>
          </g>
        )}

        {/* Shorter accent droplet trails */}
        {[
        { x: 73, dur: 0.9, delay: 0.5, len: 25 },
        { x: 93, dur: 1.0, delay: 0.2, len: 30 },
        { x: 113, dur: 0.8, delay: 0.7, len: 25 },
        { x: 133, dur: 1.1, delay: 0.3, len: 28 },
        { x: 153, dur: 0.9, delay: 0.6, len: 25 },
        { x: 173, dur: 1.0, delay: 0.1, len: 28 }].
        map((s, i) =>
        <ellipse key={'d' + i} cx={s.x} cy="0" rx="1.5" ry={s.len / 2} fill="white" opacity="0.85">
            <animateTransform attributeName="transform" type="translate"
          values="0,-30; 0,290" dur={`${s.dur}s`} begin={`${s.delay}s`} repeatCount="indefinite" />
          </ellipse>
        )}
      </g>

      {/* Top edge of waterfall — splashing over */}
      <path d="M55,42 Q70,36 90,40 Q120,44 150,40 Q170,36 185,42 Q185,46 175,45 Q120,48 65,45 Q55,46 55,42 Z"
      fill="white" opacity="0.7">
        <animate attributeName="opacity" values="0.7;0.9;0.7" dur="1.5s" repeatCount="indefinite" />
      </path>

      {/* === Mist/spray at bottom (where waterfall hits water) === */}
      <ellipse cx="120" cy="265" rx="80" ry="14" fill="white" opacity="0.6">
        <animate attributeName="ry" values="14;18;14" dur="2.5s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="80" cy="270" rx="35" ry="9" fill="white" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.8;0.5" dur="1.8s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="160" cy="270" rx="35" ry="9" fill="white" opacity="0.5">
        <animate attributeName="opacity" values="0.5;0.8;0.5" dur="2.1s" repeatCount="indefinite" />
      </ellipse>
      {/* Foam bubbles */}
      <circle cx="60" cy="275" r="4" fill="white" opacity="0.7" />
      <circle cx="180" cy="275" r="4" fill="white" opacity="0.7" />
      <circle cx="100" cy="280" r="3" fill="white" opacity="0.6" />
      <circle cx="140" cy="280" r="3" fill="white" opacity="0.6" />

      {/* === Ripples in pool at base === */}
      <ellipse cx="120" cy="290" rx="100" ry="6" fill="none" stroke="white" strokeWidth="1.5" opacity="0.5">
        <animate attributeName="rx" values="100;110;100" dur="3s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="120" cy="295" rx="80" ry="4" fill="none" stroke="white" strokeWidth="1" opacity="0.4">
        <animate attributeName="rx" values="80;95;80" dur="3.5s" repeatCount="indefinite" />
      </ellipse>

      {/* === Small grass tufts on top ledge === */}
      <path d="M30,32 Q28,26 32,22" fill="none" stroke="#5a9a48" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M35,33 Q35,27 38,23" fill="none" stroke="#5a9a48" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M205,32 Q207,26 203,22" fill="none" stroke="#5a9a48" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M210,33 Q210,27 207,23" fill="none" stroke="#5a9a48" strokeWidth="1.8" strokeLinecap="round" />
    </svg>);

};


/* ─── Water Ripple (Gợn sóng trên mặt nước) ─── */
const WaterRipple = ({ scale = 1, delay = 0, style = {} }) => {
  const s = 80 * scale;
  return (
    <svg viewBox="0 0 80 30" overflow="visible" style={{ width: 80 * scale, height: 30 * scale, ...style }}>
      {/* Outer ripple (largest, fades out) */}
      <ellipse cx="40" cy="15" rx="6" ry="2" fill="none" stroke="#a8d8e8" strokeWidth="1.5" opacity="0">
        <animate attributeName="rx" values="6;34" dur="3.5s" begin={`${delay}s`} repeatCount="indefinite" />
        <animate attributeName="ry" values="2;10" dur="3.5s" begin={`${delay}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0.7;0" dur="3.5s" begin={`${delay}s`} repeatCount="indefinite" />
      </ellipse>
      {/* Middle ripple */}
      <ellipse cx="40" cy="15" rx="4" ry="1.5" fill="none" stroke="white" strokeWidth="1.2" opacity="0">
        <animate attributeName="rx" values="4;26" dur="3.5s" begin={`${delay + 0.5}s`} repeatCount="indefinite" />
        <animate attributeName="ry" values="1.5;7" dur="3.5s" begin={`${delay + 0.5}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0.8;0" dur="3.5s" begin={`${delay + 0.5}s`} repeatCount="indefinite" />
      </ellipse>
      {/* Inner ripple (smallest, brightest) */}
      <ellipse cx="40" cy="15" rx="2" ry="0.8" fill="none" stroke="white" strokeWidth="1" opacity="0">
        <animate attributeName="rx" values="2;18" dur="3.5s" begin={`${delay + 1}s`} repeatCount="indefinite" />
        <animate attributeName="ry" values="0.8;5" dur="3.5s" begin={`${delay + 1}s`} repeatCount="indefinite" />
        <animate attributeName="opacity" values="0;0.9;0" dur="3.5s" begin={`${delay + 1}s`} repeatCount="indefinite" />
      </ellipse>
      {/* Center dot — the impact point */}
      <ellipse cx="40" cy="15" rx="1.2" ry="0.5" fill="white" opacity="0.7">
        <animate attributeName="opacity" values="0.7;0.3;0.7" dur="3.5s" begin={`${delay}s`} repeatCount="indefinite" />
      </ellipse>
    </svg>);

};


/* ─── Village Pond (Ao làng) — wider pond with animated ripples + lotus ─── */
const VillagePond = ({ scale = 1, style = {} }) => {
  const s = 200 * scale;
  return (
    <svg viewBox="0 0 200 70" overflow="visible" style={{ width: s, height: s * 0.35, ...style }}>
      {/* Pond water shape — wider */}
      <ellipse cx="100" cy="42" rx="98" ry="25" fill="#5a98b8" stroke="#3a7088" strokeWidth="2" />
      {/* Lighter water reflection */}
      <ellipse cx="100" cy="36" rx="86" ry="14" fill="#7ab0c8" opacity="0.5" />
      {/* Soft sunlight glint */}
      <ellipse cx="60" cy="34" rx="22" ry="4" fill="#a8d0e0" opacity="0.45" />
      <ellipse cx="140" cy="40" rx="18" ry="3" fill="#a8d0e0" opacity="0.4" />

      {/* === ANIMATED RIPPLES (concentric rings) === */}
      <g className="anim-pond-ripple">
        <ellipse cx="45" cy="42" rx="8" ry="2.5" fill="none" stroke="#a8d0e0" strokeWidth="1" opacity="0.6" />
        <ellipse cx="45" cy="42" rx="14" ry="4" fill="none" stroke="#a8d0e0" strokeWidth="0.8" opacity="0.4" />
      </g>
      <g className="anim-pond-ripple-2">
        <ellipse cx="155" cy="48" rx="7" ry="2" fill="none" stroke="#a8d0e0" strokeWidth="1" opacity="0.6" />
        <ellipse cx="155" cy="48" rx="12" ry="3.5" fill="none" stroke="#a8d0e0" strokeWidth="0.8" opacity="0.4" />
      </g>
      <g className="anim-pond-ripple-3">
        <ellipse cx="100" cy="55" rx="9" ry="2.5" fill="none" stroke="#a8d0e0" strokeWidth="1" opacity="0.6" />
        <ellipse cx="100" cy="55" rx="15" ry="4" fill="none" stroke="#a8d0e0" strokeWidth="0.8" opacity="0.4" />
      </g>

      {/* Subtle wavy ripple lines */}
      <path d="M15,45 Q25,43 35,45" fill="none" stroke="#3a7088" strokeWidth="0.7" opacity="0.4" />
      <path d="M75,50 Q85,48 95,50" fill="none" stroke="#3a7088" strokeWidth="0.7" opacity="0.4" />
      <path d="M125,45 Q135,43 145,45" fill="none" stroke="#3a7088" strokeWidth="0.7" opacity="0.4" />
      <path d="M170,52 Q180,50 190,52" fill="none" stroke="#3a7088" strokeWidth="0.7" opacity="0.4" />

      {/* Lily pads (large, flat on water) */}
      <ellipse cx="38" cy="50" rx="9" ry="4" fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="1" />
      <path d="M38,50 L36,46 L40,47 Z" fill="#3a6a2a" stroke="none" opacity="0.6" />
      <ellipse cx="72" cy="55" rx="8" ry="3.5" fill="#5a9a48" stroke="#3a6a2a" strokeWidth="1" />
      <ellipse cx="130" cy="52" rx="9" ry="4" fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="1" />
      <ellipse cx="168" cy="48" rx="7" ry="3" fill="#5a9a48" stroke="#3a6a2a" strokeWidth="1" />

      {/* === LOTUS BLOOMS (hoa sen) === */}
      {/* Pink lotus 1 */}
      <g transform="translate(58, 28)">
        <ellipse cx="0" cy="6" rx="9" ry="3" fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="0.8" opacity="0.85" />
        {[-25, -10, 5, 20].map((deg, i) =>
        <ellipse key={i} cx="0" cy="0" rx="2.5" ry="6" fill="#f4c0d0" stroke="#c88898" strokeWidth="0.8" transform={`rotate(${deg}) translate(0,-3)`} />
        )}
        <ellipse cx="0" cy="-2" rx="2.5" ry="6" fill="#f0a0c0" stroke="#c88898" strokeWidth="0.8" />
        <ellipse cx="0" cy="0" rx="2.5" ry="3" fill="#f5dc70" stroke="#a07810" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="0.7" fill="#a07810" />
      </g>
      {/* Pink lotus 2 (smaller) */}
      <g transform="translate(108, 30) scale(0.8)">
        <ellipse cx="0" cy="6" rx="9" ry="3" fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="0.8" opacity="0.85" />
        {[-30, -10, 10, 30].map((deg, i) =>
        <ellipse key={i} cx="0" cy="0" rx="2.5" ry="6" fill="#f0a0c0" stroke="#c88898" strokeWidth="0.8" transform={`rotate(${deg}) translate(0,-3)`} />
        )}
        <ellipse cx="0" cy="-2" rx="2.5" ry="6" fill="#f4c0d0" stroke="#c88898" strokeWidth="0.8" />
        <ellipse cx="0" cy="0" rx="2.5" ry="3" fill="#f5dc70" stroke="#a07810" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="0.7" fill="#a07810" />
      </g>
      {/* White lotus 3 */}
      <g transform="translate(148, 32) scale(0.9)">
        <ellipse cx="0" cy="6" rx="9" ry="3" fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="0.8" opacity="0.85" />
        {[-30, -10, 10, 30].map((deg, i) =>
        <ellipse key={i} cx="0" cy="0" rx="2.5" ry="6" fill="#f8f0e8" stroke="#c8a098" strokeWidth="0.8" transform={`rotate(${deg}) translate(0,-3)`} />
        )}
        <ellipse cx="0" cy="-2" rx="2.5" ry="6" fill="#fff" stroke="#c8a098" strokeWidth="0.8" />
        <ellipse cx="0" cy="0" rx="2.5" ry="3" fill="#f5dc70" stroke="#a07810" strokeWidth="0.7" />
        <circle cx="0" cy="0" r="0.7" fill="#a07810" />
      </g>
      {/* Closed lotus bud (still pink) */}
      <g transform="translate(28, 36)">
        <ellipse cx="0" cy="4" rx="6" ry="2" fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="0.7" opacity="0.85" />
        <ellipse cx="0" cy="-1" rx="2.2" ry="5" fill="#f4c0d0" stroke="#c88898" strokeWidth="0.7" />
        <path d="M0,-6 Q-1,-3 0,-1 Q1,-3 0,-6" fill="#e8a0b8" stroke="#c88898" strokeWidth="0.5" />
      </g>

      {/* Grass tufts at edges */}
      <path d="M3,40 Q2,32 5,28" fill="none" stroke="#3a7028" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M9,40 Q10,32 13,28" fill="none" stroke="#3a7028" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M197,42 Q198,34 195,30" fill="none" stroke="#3a7028" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M191,42 Q190,34 187,30" fill="none" stroke="#3a7028" strokeWidth="1.5" strokeLinecap="round" />
    </svg>);

};

/* ─── Small River — flowing water under bridge ─── */
const SmallRiver = ({ scale = 1, style = {} }) => {
  const s = 320 * scale;
  return (
    <svg viewBox="0 0 320 50" overflow="visible" style={{ width: s, height: s * 0.156, ...style }}>
      {/* River main body */}
      <path d="M0,8 Q40,4 80,8 Q120,12 160,6 Q200,2 240,8 Q280,14 320,8 L320,48 L0,48 Z"
      fill="#5a98b8" stroke="#3a7088" strokeWidth="1.5" />
      {/* Light water reflection */}
      <path d="M10,16 Q60,12 110,16 Q160,20 210,14 Q260,10 310,16 L310,20 Q260,16 210,20 Q160,24 110,20 Q60,16 10,20 Z"
      fill="#7ab0c8" opacity="0.5" />
      {/* Flowing ripples */}
      <path d="M20,24 Q40,22 60,24" fill="none" stroke="#3a7088" strokeWidth="0.8" opacity="0.5">
        <animate attributeName="d" values="M20,24 Q40,22 60,24;M20,24 Q40,26 60,24;M20,24 Q40,22 60,24" dur="3s" repeatCount="indefinite" />
      </path>
      <path d="M100,28 Q120,26 140,28" fill="none" stroke="#3a7088" strokeWidth="0.8" opacity="0.5">
        <animate attributeName="d" values="M100,28 Q120,26 140,28;M100,28 Q120,30 140,28;M100,28 Q120,26 140,28" dur="3.5s" repeatCount="indefinite" />
      </path>
      <path d="M180,24 Q200,22 220,24" fill="none" stroke="#3a7088" strokeWidth="0.8" opacity="0.5">
        <animate attributeName="d" values="M180,24 Q200,22 220,24;M180,24 Q200,26 220,24;M180,24 Q200,22 220,24" dur="3.2s" repeatCount="indefinite" />
      </path>
      <path d="M260,30 Q280,28 300,30" fill="none" stroke="#3a7088" strokeWidth="0.8" opacity="0.5">
        <animate attributeName="d" values="M260,30 Q280,28 300,30;M260,30 Q280,32 300,30;M260,30 Q280,28 300,30" dur="3.7s" repeatCount="indefinite" />
      </path>
      {/* Small fish */}
      <path d="M70,32 L74,30 L72,34 Z" fill="#daa520" />
      <path d="M170,36 L174,34 L172,38 Z" fill="#daa520" />
      <path d="M250,32 L254,30 L252,34 Z" fill="#e8c040" />
    </svg>);

};


/* ─── Big Rock Cluster (Tảng đá lớn) — boulder pile for waterfall base ─── */
const BigRock = ({ scale = 1, variant = 0, style = {} }) => {
  const s = 120 * scale;
  // Variant 0: tall jagged boulder
  // Variant 1: rounded large boulder
  // Variant 2: small flat rock
  if (variant === 1) {
    return (
      <svg viewBox="0 0 120 80" overflow="visible" style={{ width: s, height: s * 0.67, ...style }}>
        <path d="M5,75 Q3,55 12,42 Q22,28 38,22 Q60,18 80,24 Q102,30 112,48 Q118,65 115,75 Z"
        fill="#787068" stroke="#3a3530" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Highlights */}
        <path d="M20,40 Q35,30 55,28 Q70,30 80,38" fill="none" stroke="#a8a098" strokeWidth="2" opacity="0.55" strokeLinecap="round" />
        <ellipse cx="40" cy="35" rx="14" ry="6" fill="#9a9088" opacity="0.45" />
        {/* Crack lines */}
        <path d="M60,30 L65,50 L72,68" fill="none" stroke="#3a3530" strokeWidth="0.8" opacity="0.55" />
        <path d="M28,45 L30,60" fill="none" stroke="#3a3530" strokeWidth="0.8" opacity="0.55" />
        {/* Moss patches */}
        <ellipse cx="22" cy="50" rx="6" ry="2.5" fill="#4a7a3a" opacity="0.7" />
        <ellipse cx="95" cy="55" rx="7" ry="2.8" fill="#3a6a2a" opacity="0.65" />
        <ellipse cx="75" cy="22" rx="5" ry="2" fill="#4a7a3a" opacity="0.6" />
      </svg>);

  }
  if (variant === 2) {
    return (
      <svg viewBox="0 0 80 50" overflow="visible" style={{ width: s * 0.67, height: s * 0.42, ...style }}>
        <path d="M3,46 Q2,32 10,22 Q22,15 38,16 Q56,18 70,26 Q76,38 75,46 Z"
        fill="#888078" stroke="#3a3530" strokeWidth="2" strokeLinejoin="round" />
        <ellipse cx="28" cy="26" rx="11" ry="4" fill="#a8a098" opacity="0.5" />
        <path d="M40,20 L42,32" fill="none" stroke="#3a3530" strokeWidth="0.7" opacity="0.55" />
        <ellipse cx="56" cy="40" rx="6" ry="2" fill="#4a7a3a" opacity="0.65" />
      </svg>);

  }
  // Variant 0 — tall jagged boulder
  return (
    <svg viewBox="0 0 100 110" overflow="visible" style={{ width: s * 0.83, height: s * 0.92, ...style }}>
      <path d="M8,105 Q4,70 10,45 Q20,18 38,8 Q60,5 78,16 Q92,30 95,55 Q98,82 92,105 Z"
      fill="#6a605a" stroke="#2a2520" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Layered highlights */}
      <path d="M18,40 Q30,25 50,18 Q70,15 82,22" fill="none" stroke="#9a9088" strokeWidth="2.5" opacity="0.55" strokeLinecap="round" />
      <ellipse cx="40" cy="35" rx="20" ry="9" fill="#88807a" opacity="0.5" />
      <ellipse cx="65" cy="55" rx="14" ry="8" fill="#7a7068" opacity="0.45" />
      {/* Cracks */}
      <path d="M50,18 L55,55 L60,90" fill="none" stroke="#2a2520" strokeWidth="1" opacity="0.6" />
      <path d="M30,50 L26,75 L30,95" fill="none" stroke="#2a2520" strokeWidth="0.8" opacity="0.55" />
      <path d="M75,40 L80,70" fill="none" stroke="#2a2520" strokeWidth="0.8" opacity="0.55" />
      {/* Moss patches */}
      <ellipse cx="20" cy="70" rx="8" ry="3" fill="#4a7a3a" opacity="0.7" />
      <ellipse cx="78" cy="80" rx="9" ry="3.5" fill="#3a6a2a" opacity="0.7" />
      <ellipse cx="48" cy="100" rx="14" ry="3" fill="#4a7a3a" opacity="0.55" />
      <ellipse cx="60" cy="20" rx="6" ry="2" fill="#5a8a4a" opacity="0.65" />
    </svg>);

};


/* ─── Water Splash Effect — bursts of water droplets at waterfall base ─── */
const WaterSplash = ({ scale = 1, style = {} }) => {
  const s = 130 * scale;
  return (
    <svg viewBox="0 0 130 70" overflow="visible" style={{ width: s, height: s * 0.54, ...style }}>
      {/* Main splash arc — white spray rising */}
      <path d="M30,65 Q40,30 65,28 Q90,30 100,65 Q90,40 65,40 Q40,40 30,65 Z"
      fill="rgba(220,235,245,0.65)" stroke="#a8c8d8" strokeWidth="1" strokeLinejoin="round" />
      {/* Inner glow */}
      <path d="M40,62 Q50,40 65,38 Q80,40 90,62"
      fill="rgba(255,255,255,0.45)" stroke="none" />

      {/* Outer droplets bursting outward */}
      {[
      [25, 50, 3], [22, 35, 2], [18, 25, 2.5], [28, 18, 2],
      [105, 50, 3], [108, 35, 2], [112, 25, 2.5], [102, 18, 2],
      [65, 8, 2.5], [55, 12, 2], [75, 12, 2],
      [50, 20, 1.8], [80, 20, 1.8],
      [40, 14, 1.5], [90, 14, 1.5]].
      map(([cx, cy, r], i) =>
      <g key={i}>
          <ellipse cx={cx} cy={cy} rx={r} ry={r * 1.3} fill="rgba(220,235,245,0.85)" stroke="#88b0c8" strokeWidth="0.6" />
          <ellipse cx={cx - r * 0.3} cy={cy - r * 0.3} rx={r * 0.3} ry={r * 0.4} fill="white" opacity="0.7" />
        </g>
      )}

      {/* Foam at base */}
      <ellipse cx="65" cy="65" rx="55" ry="6" fill="rgba(240,250,255,0.7)" stroke="#a8c8d8" strokeWidth="0.8" />
      <ellipse cx="45" cy="65" rx="14" ry="3" fill="white" opacity="0.6" />
      <ellipse cx="85" cy="65" rx="14" ry="3" fill="white" opacity="0.6" />
    </svg>);

};


/* ─── Saigon River View at Night — distant view from riverbank ─── */
const SaigonRiverView = ({ scale = 1, style = {} }) => {
  const s = 800 * scale;
  return (
    <svg viewBox="0 0 800 240" overflow="visible"
    style={{ width: s, height: s * 0.3, ...style }}>
      {/* ═══ DISTANT SKYLINE SILHOUETTE — spread across width ═══ */}
      <g opacity="0.92">
        {/* Building 1 — left edge medium */}
        <rect x="8" y="115" width="34" height="70" fill="#1a2a40" stroke="#2a3a50" strokeWidth="0.6" />
        {Array.from({ length: 12 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 3 + c * 2) % 5 < 3;
          return <rect key={'b1-' + r + '-' + c} x={11 + c * 7} y={118 + r * 5} width="3" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.9" />;
        }))}
        <line x1="25" y1="115" x2="25" y2="105" stroke="#3a3530" strokeWidth="0.8" />
        <circle cx="25" cy="105" r="1" fill="#c83a2a" />

        {/* Building 2 — tall office with Times Square LED */}
        <rect x="50" y="85" width="42" height="100" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.6" />
        {Array.from({ length: 18 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => {
          const lit = (r * 5 + c * 3) % 6 < 4;
          return <rect key={'b2-' + r + '-' + c} x={54 + c * 7.2} y={89 + r * 5} width="3" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.9" />;
        }))}
        <line x1="70" y1="89" x2="70" y2="184" stroke="#e040c0" strokeWidth="1.5" opacity="0.8">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
        </line>

        {/* Building 3 — Saigon Centre supertall */}
        <rect x="100" y="50" width="34" height="135" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.6" />
        {Array.from({ length: 25 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 7 + c * 2) % 5 < 3;
          return <rect key={'b3-' + r + '-' + c} x={103 + c * 7.5} y={54 + r * 5} width="3" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.9" />;
        }))}
        <rect x="110" y="44" width="14" height="8" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.6" />
        <line x1="117" y1="44" x2="117" y2="30" stroke="#3a3530" strokeWidth="1" />
        <circle cx="117" cy="29" r="1.5" fill="#c83a2a">
          <animate attributeName="opacity" values="0.4;1;0.4" dur="1.4s" repeatCount="indefinite" />
        </circle>

        {/* Building 4 — orange Times Square neon LED */}
        <rect x="142" y="68" width="38" height="117" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.6" />
        {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 5 + c * 3) % 6 < 4;
          return <rect key={'b4-' + r + '-' + c} x={146 + c * 8} y={72 + r * 5} width="3.5" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.9" />;
        }))}
        <rect x="144" y="98" width="34" height="28" fill="#c83a8a" opacity="0.55">
          <animate attributeName="opacity" values="0.3;0.6;0.3" dur="1.8s" repeatCount="indefinite" />
        </rect>

        {/* Building 5 — red-brick Liberty Central */}
        <rect x="188" y="125" width="34" height="60" fill="#3a2828" stroke="#5a3838" strokeWidth="0.6" />
        {Array.from({ length: 10 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 3 + c) % 4 < 2;
          return <rect key={'b5-' + r + '-' + c} x={192 + c * 7.5} y={129 + r * 5} width="3" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.9" />;
        }))}

        {/* Building 6 — TALLEST Vietcombank tower */}
        <path d="M230,185 L233,42 Q236,20 245,12 Q254,20 257,42 L260,185 Z"
        fill="#1a2840" stroke="#2a3a50" strokeWidth="0.8" />
        {Array.from({ length: 30 }).map((_, i) => {
          const y = 48 + i * 4.5;
          const w = 30 - i * 0.14;
          return <line key={'b6-' + i} x1={245 - w / 2} y1={y} x2={245 + w / 2} y2={y} stroke={i % 3 === 0 ? '#f5dc70' : '#3a4a6a'} strokeWidth="0.5" opacity="0.7" />;
        })}
        <line x1="245" y1="12" x2="245" y2="-2" stroke="#3a3530" strokeWidth="1" />
        <circle cx="245" cy="-2" r="1.5" fill="#c83a2a">
          <animate attributeName="opacity" values="0.3;1;0.3" dur="1.6s" repeatCount="indefinite" />
        </circle>

        {/* Building 7 — office mid */}
        <rect x="270" y="105" width="28" height="80" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.6" />
        {Array.from({ length: 14 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 5 + c * 2) % 4 < 2;
          return <rect key={'b7-' + r + '-' + c} x={274 + c * 7} y={109 + r * 5} width="3" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Building 8 — short bunker */}
        <rect x="306" y="140" width="24" height="45" fill="#3a2828" stroke="#5a3838" strokeWidth="0.5" />
        {Array.from({ length: 7 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 2 + c) % 3 < 2;
          return <rect key={'b8-' + r + '-' + c} x={309 + c * 6.5} y={144 + r * 5} width="2.5" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Building 9 — tall slim with green accent */}
        <rect x="340" y="78" width="32" height="107" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.6" />
        {Array.from({ length: 20 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 4 + c * 3) % 5 < 3;
          return <rect key={'b9-' + r + '-' + c} x={343 + c * 7} y={82 + r * 5} width="3" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.9" />;
        }))}
        <line x1="356" y1="82" x2="356" y2="180" stroke="#40e040" strokeWidth="1.2" opacity="0.7">
          <animate attributeName="opacity" values="0.4;0.9;0.4" dur="1.7s" repeatCount="indefinite" />
        </line>

        {/* Building 10 — short modern */}
        <rect x="380" y="118" width="30" height="67" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.6" />
        {Array.from({ length: 11 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 3 + c * 2) % 4 < 2;
          return <rect key={'b10-' + r + '-' + c} x={384 + c * 7.5} y={122 + r * 5} width="3" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Building 11 — small luxury hotel */}
        <rect x="416" y="135" width="26" height="50" fill="#3a2828" stroke="#5a3838" strokeWidth="0.5" />
        {Array.from({ length: 8 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 2 + c) % 3 < 2;
          return <rect key={'b11-' + r + '-' + c} x={419 + c * 7} y={138 + r * 5} width="2.5" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Building 12 — small with red LED */}
        <rect x="448" y="130" width="22" height="55" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 9 }).map((_, r) => Array.from({ length: 2 }).map((_, c) => {
          const lit = (r * 3 + c) % 4 < 2;
          return <rect key={'b12-' + r + '-' + c} x={452 + c * 8} y={134 + r * 5} width="3" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <line x1="459" y1="134" x2="459" y2="180" stroke="#c83a2a" strokeWidth="1" opacity="0.7">
          <animate attributeName="opacity" values="0.4;0.9;0.4" dur="2.2s" repeatCount="indefinite" />
        </line>

        {/* Building 13 — right edge tower */}
        <rect x="476" y="95" width="30" height="90" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.6" />
        {Array.from({ length: 17 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 4 + c * 2) % 5 < 3;
          return <rect key={'b13-' + r + '-' + c} x={480 + c * 7.5} y={99 + r * 5} width="3" height="2.5" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.9" />;
        }))}
      </g>

      {/* ═══ RIVER BANK (far shore) ═══ */}
      <rect x="0" y="183" width="510" height="3" fill="#0a1830" opacity="0.7" />
      {[55, 105, 165, 215, 270, 320, 370, 420, 470].map((x, i) =>
      <circle key={'pl-' + i} cx={x} cy="184" r="0.8" fill="#f5dc70" opacity="0.9">
          <animate attributeName="opacity" values="0.6;1;0.6" dur="2s" begin={i * 0.3 + 's'} repeatCount="indefinite" />
        </circle>
      )}

      {/* ═══ WIDE WATER SURFACE — extends across full SVG ═══ */}
      <rect x="0" y="186" width="800" height="54" fill="#0a1428" opacity="0.85" />
      {/* Water ripple highlights across full width */}
      {[195, 205, 215, 225, 235].map((y, i) =>
      <line key={'wr-' + i} x1="0" y1={y} x2="800" y2={y} stroke="#1a2a48" strokeWidth="0.6" opacity={0.5 - i * 0.07} />
      )}

      {/* ═══ VERTICAL LIGHT REFLECTIONS under buildings ═══ */}
      {[25, 70, 117, 160, 205, 245, 285, 320, 356, 397, 430, 459, 491].map((x, i) =>
      <g key={'ref-' + i}>
          <line x1={x} y1="186" x2={x} y2="225" stroke="#f5dc70" strokeWidth="1.2" opacity="0.4">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur={2 + i * 0.18 + 's'} repeatCount="indefinite" />
          </line>
          <line x1={x - 1} y1="186" x2={x - 1} y2="218" stroke="#f5dc70" strokeWidth="0.4" opacity="0.25" />
          <line x1={x + 1} y1="186" x2={x + 1} y2="218" stroke="#f5dc70" strokeWidth="0.4" opacity="0.25" />
        </g>
      )}
      {/* Pink LED reflection */}
      <line x1="70" y1="186" x2="70" y2="228" stroke="#e040c0" strokeWidth="0.8" opacity="0.55">
        <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" repeatCount="indefinite" />
      </line>
      {/* Green LED reflection */}
      <line x1="356" y1="186" x2="356" y2="228" stroke="#40e040" strokeWidth="0.8" opacity="0.5">
        <animate attributeName="opacity" values="0.3;0.7;0.3" dur="1.7s" repeatCount="indefinite" />
      </line>
      {/* Red reflection */}
      <line x1="459" y1="186" x2="459" y2="220" stroke="#c83a2a" strokeWidth="0.6" opacity="0.4">
        <animate attributeName="opacity" values="0.2;0.6;0.2" dur="2.2s" repeatCount="indefinite" />
      </line>

      {/* ═══ MODERN CRUISE YACHT (Saigon Yacht) — anchored right side ═══ */}
      <g className="anim-rock" style={{ transformOrigin: '600px 215px' }}>
        {/* Hull */}
        <path d="M548,222 L554,212 L658,212 L664,222 Z" fill="#fff8e8" stroke="#3a3530" strokeWidth="1" />
        <rect x="554" y="218" width="104" height="3" fill="#3a3530" />
        <rect x="588" y="215" width="34" height="3" fill="#daa520" stroke="#3a3530" strokeWidth="0.3" />
        <text x="605" y="217.5" fontFamily="serif" fontSize="2.5" fontWeight="bold" fill="#3a3530" textAnchor="middle">SAIGON YACHT</text>
        {/* Mid deck */}
        <rect x="556" y="205" width="100" height="7" fill="#3a2820" stroke="#3a3530" strokeWidth="0.6" />
        {Array.from({ length: 24 }).map((_, i) =>
        <rect key={'yw-' + i} x={559 + i * 4} y="207" width="3" height="3" fill="#f5dc70" opacity="0.95">
            <animate attributeName="opacity" values="0.7;1;0.7" dur={1.5 + i % 3 * 0.5 + 's'} repeatCount="indefinite" />
          </rect>
        )}
        {/* Upper deck */}
        <rect x="560" y="198" width="92" height="7" fill="#3a2820" stroke="#3a3530" strokeWidth="0.6" />
        {Array.from({ length: 21 }).map((_, i) =>
        <rect key={'yu-' + i} x={563 + i * 4.2} y="200" width="3" height="3" fill="#f5dc70" opacity="0.95">
            <animate attributeName="opacity" values="0.7;1;0.7" dur={1.5 + i % 4 * 0.3 + 's'} repeatCount="indefinite" />
          </rect>
        )}
        {/* Top open deck */}
        <rect x="564" y="191" width="84" height="7" fill="#daa520" opacity="0.5" stroke="#3a3530" strokeWidth="0.5" />
        {Array.from({ length: 11 }).map((_, i) =>
        <line key={'yr-' + i} x1={566 + i * 8} y1="191" x2={566 + i * 8} y2="197" stroke="#3a3530" strokeWidth="0.4" />
        )}
        <rect x="566" y="192" width="80" height="3" fill="#f5dc70" opacity="0.6" />
        {/* Wheelhouse */}
        <path d="M594,191 L594,181 L622,181 L622,191 Z" fill="#fff8e8" stroke="#3a3530" strokeWidth="0.6" />
        <rect x="596" y="183" width="24" height="5" fill="#3aa8c8" opacity="0.85" />
        {/* Mast + flag */}
        <line x1="608" y1="181" x2="608" y2="170" stroke="#3a3530" strokeWidth="0.8" />
        <circle cx="608" cy="169" r="1.2" fill="#daa520" />
        <rect x="608" y="172" width="6" height="4" fill="#c83a2a" stroke="#5a1a10" strokeWidth="0.3" />
        <polygon points="611,173 611.5,174 612.5,174 611.7,174.7 612,175.5 611,175 610,175.5 610.3,174.7 609.5,174 610.5,174" fill="#f5dc70" />
        {/* Anchor lights */}
        <circle cx="554" cy="210" r="0.8" fill="#c83a2a">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
        </circle>
        <circle cx="658" cy="210" r="0.8" fill="#40e040">
          <animate attributeName="opacity" values="0.5;1;0.5" dur="1.5s" repeatCount="indefinite" />
        </circle>
      </g>

      {/* Yacht reflection */}
      <g opacity="0.4">
        <rect x="554" y="225" width="104" height="2" fill="#daa520" opacity="0.7" />
        <rect x="556" y="228" width="100" height="1.5" fill="#daa520" opacity="0.5" />
        <rect x="558" y="231" width="96" height="1.5" fill="#daa520" opacity="0.35" />
        <rect x="560" y="234" width="92" height="1.2" fill="#daa520" opacity="0.2" />
      </g>

      {/* ═══ Second small boat — far right ═══ */}
      <g className="anim-rock" style={{ transformOrigin: '730px 220px', animationDelay: '0.8s' }}>
        <path d="M708,222 L712,217 L746,217 L750,222 Z" fill="#fff8e8" stroke="#3a3530" strokeWidth="0.7" />
        <rect x="710" y="220" width="38" height="1.5" fill="#3a3530" />
        <rect x="715" y="213" width="28" height="4" fill="#3a2820" stroke="#3a3530" strokeWidth="0.4" />
        {Array.from({ length: 7 }).map((_, i) =>
        <rect key={'sb-' + i} x={716 + i * 4} y="214" width="2.5" height="2" fill="#f5dc70" opacity="0.9" />
        )}
        <line x1="729" y1="213" x2="729" y2="207" stroke="#3a3530" strokeWidth="0.6" />
        <circle cx="729" cy="207" r="0.8" fill="#daa520" />
      </g>
      <g opacity="0.35">
        <rect x="708" y="225" width="42" height="1.5" fill="#daa520" opacity="0.6" />
        <rect x="710" y="228" width="38" height="1" fill="#daa520" opacity="0.35" />
      </g>

      {/* ═══ Third small distant boat — far left ═══ */}
      <g className="anim-rock" style={{ transformOrigin: '70px 222px', animationDelay: '1.4s' }}>
        <path d="M55,224 L58,220 L84,220 L87,224 Z" fill="#fff8e8" stroke="#3a3530" strokeWidth="0.5" />
        <rect x="58" y="222" width="29" height="1" fill="#3a3530" />
        <rect x="62" y="217" width="22" height="3" fill="#3a2820" stroke="#3a3530" strokeWidth="0.3" />
        {Array.from({ length: 5 }).map((_, i) =>
        <rect key={'tb-' + i} x={63 + i * 4.2} y="218" width="2.5" height="1.5" fill="#f5dc70" opacity="0.9" />
        )}
      </g>
    </svg>);

};

export { Ground, RicePaddy, WaveLine, RiceField, MountainRange, Waterfall, WaterRipple, VillagePond, SmallRiver, BigRock, WaterSplash, SaigonRiverView };
