// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";
import { NLines } from "./misc";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

/* ═══ LANDMARKS ═══ */
const GoldenBridge = ({ scale = 1, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  const s = 280 * scale;
  return (
    <svg viewBox="0 0 280 170" overflow="visible" style={{ width: s, height: s * 0.607, ...style }}>
      <defs>
        <linearGradient id={id + 'bridgeGold'} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f0c850"/>
          <stop offset="50%" stopColor="#e8b840"/>
          <stop offset="100%" stopColor="#c89020"/>
        </linearGradient>
        <linearGradient id={id + 'handGrad'} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#8a8a90"/>
          <stop offset="50%" stopColor="#b8b8c0"/>
          <stop offset="100%" stopColor="#6a6a72"/>
        </linearGradient>
      </defs>

      {/* === GREEN BASE MOUND === */}
      <path d="M0,160 Q40,140 70,148 Q100,134 130,144 Q160,132 200,142 Q240,138 280,150 L280,170 L0,170 Z"
        fill="#4a8a3a" stroke="#2a6a1a" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M0,160 Q40,140 70,148 Q100,134 130,144 Q160,132 200,142 Q240,138 280,150"
        fill="none" stroke="#3a7a2a" strokeWidth="1.2" opacity="0.6"/>

      {/* === BUSHES CLUSTER under the bridge === */}
      <ellipse cx="105" cy="118" rx="22" ry="14" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="1.5"/>
      <ellipse cx="140" cy="112" rx="26" ry="16" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5"/>
      <ellipse cx="175" cy="118" rx="22" ry="14" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="1.5"/>
      <ellipse cx="50" cy="125" rx="24" ry="15" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5"/>
      <ellipse cx="75" cy="122" rx="18" ry="12" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="1.5"/>
      <ellipse cx="210" cy="122" rx="20" ry="13" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="1.5"/>
      <ellipse cx="232" cy="125" rx="24" ry="15" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5"/>
      <ellipse cx="22" cy="135" rx="22" ry="12" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5"/>
      <ellipse cx="260" cy="135" rx="22" ry="12" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5"/>

      {/* === LEFT HAND === rounded palm + 4 finger bumps */}
      <path d="M55,130 L48,80 Q47,65 53,58 Q60,52 65,60 Q66,55 73,55 Q78,57 79,64 Q82,55 88,57 Q93,60 92,68 Q97,62 102,67 Q106,72 102,82 L100,130 Z"
        fill={`url(#${id}handGrad)`} stroke="#3a3a40" strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M58,80 Q62,90 60,128" fill="none" stroke="#5a5a60" strokeWidth="1.5" opacity="0.5"/>
      <path d="M75,75 Q78,90 78,128" fill="none" stroke="#5a5a60" strokeWidth="1.5" opacity="0.4"/>
      <path d="M92,82 Q95,95 95,128" fill="none" stroke="#5a5a60" strokeWidth="1.5" opacity="0.4"/>

      {/* === RIGHT HAND === mirror */}
      <path d="M225,130 L232,80 Q233,65 227,58 Q220,52 215,60 Q214,55 207,55 Q202,57 201,64 Q198,55 192,57 Q187,60 188,68 Q183,62 178,67 Q174,72 178,82 L180,130 Z"
        fill={`url(#${id}handGrad)`} stroke="#3a3a40" strokeWidth="2.5" strokeLinejoin="round"/>
      <path d="M222,80 Q218,90 220,128" fill="none" stroke="#5a5a60" strokeWidth="1.5" opacity="0.5"/>
      <path d="M205,75 Q202,90 202,128" fill="none" stroke="#5a5a60" strokeWidth="1.5" opacity="0.4"/>
      <path d="M188,82 Q185,95 185,128" fill="none" stroke="#5a5a60" strokeWidth="1.5" opacity="0.4"/>

      {/* === BRIDGE DECK — thick golden arch with red border === */}
      <path d="M40,60 Q140,8 240,60 Q140,32 40,60 Z"
        fill="#c84a20" stroke="#8a3010" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M48,56 Q140,12 232,56 Q140,40 48,56 Z"
        fill={`url(#${id}bridgeGold)`} stroke="#8a5010" strokeWidth="2" strokeLinejoin="round"/>
      <path d="M58,48 Q140,18 222,48" fill="none" stroke="#fff0b0" strokeWidth="1.5" opacity="0.7"/>

      {/* === RED RAILING POSTS along the arch === */}
      {Array.from({ length: 13 }).map((_, i) => {
        const t = (i + 1) / 14;
        const x = 56 + t * 168;
        const y = 56 - Rsin(t * Math.PI) * 38;
        return (
          <g key={i}>
            <line x1={x} y1={y - 12} x2={x} y2={y + 4}
              stroke="#c84a20" strokeWidth="2.2" strokeLinecap="round"/>
            <circle cx={x} cy={y - 13} r="1.5" fill="#c84a20"/>
          </g>
        );
      })}

      <path d="M62,44 Q140,8 220,44" fill="none" stroke="#c84a20" strokeWidth="2" strokeLinecap="round"/>
    </svg>);

};


const HaLongBay = ({ scale = 1, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  const s = 380 * scale;
  return (
    <svg viewBox="0 0 380 220" overflow="visible" style={{ width: s, height: s * 0.579, ...style }}>
      <defs>
        {/* Per-islet clip paths so notebook lines + erosion stay inside */}
        <clipPath id={id + 'a'}><path d="M14,200 Q8,160 12,120 Q20,80 35,68 Q55,60 70,72 Q82,88 78,120 Q78,160 72,200 Z" /></clipPath>
        <clipPath id={id + 'b'}><path d="M80,205 Q72,170 78,138 Q88,108 102,98 Q120,92 132,102 Q142,120 138,140 Q140,175 134,205 Z" /></clipPath>
        <clipPath id={id + 'c'}><path d="M148,212 Q140,178 144,142 Q150,98 168,80 Q190,72 208,82 Q224,100 222,140 Q224,178 218,212 Z" /></clipPath>
        <clipPath id={id + 'd'}><path d="M220,205 Q216,168 222,135 Q232,100 248,90 Q268,84 280,96 Q290,115 288,140 Q290,170 284,205 Z" /></clipPath>
        <clipPath id={id + 'e'}><path d="M294,210 Q286,176 292,138 Q302,105 318,92 Q340,82 358,98 Q372,118 368,148 Q372,178 364,210 Z" /></clipPath>
      </defs>

      {/* === BACK LAYER mountains (faded distant) === */}
      <g opacity="0.45">
        <path d="M0,140 Q20,100 50,118 Q80,80 110,108 Q140,70 175,100 Q210,75 250,105 Q290,85 330,115 Q360,95 380,118 L380,180 L0,180 Z"
        fill="#9aaab8" stroke="#7a8898" strokeWidth="1.2" />
        {/* Tree tops on back range */}
        {[[20, 118, 12], [55, 116, 14], [90, 106, 11], [125, 98, 13], [160, 98, 12], [200, 98, 13], [240, 102, 11], [280, 98, 12], [320, 108, 12], [355, 108, 11]].map(([cx, cy, r], i) =>
        <ellipse key={'bt' + i} cx={cx} cy={cy} rx={r} ry={r * 0.45} fill="#4a8a3a" stroke="#3a7a2a" strokeWidth="0.8" />
        )}
      </g>

      {/* === KARST 1 — small left === */}
      <path d="M14,200 Q8,160 12,120 Q20,80 35,68 Q55,60 70,72 Q82,88 78,120 Q78,160 72,200 Z"
      fill="#9a9a96" stroke="#3a3530" strokeWidth="3" strokeLinejoin="round" />
      <g clipPath={`url(#${id}a)`}>
        <path d="M25,75 Q23,120 28,180" fill="none" stroke="#5a5450" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
        <path d="M52,68 Q50,118 56,190" fill="none" stroke="#5a5450" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        <path d="M68,90 Q66,140 70,200" fill="none" stroke="#6a6460" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        <path d="M32,110 L36,128 L33,144" fill="none" stroke="#3a3530" strokeWidth="1" strokeLinecap="round" />
        <NLines id={id + 'a'} w={380} h={220} sp={5} />
      </g>
      {/* Tree tops on karst 1 */}
      <g>
        <ellipse cx="30" cy="68" rx="10" ry="5" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="50" cy="62" rx="12" ry="6" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="68" cy="70" rx="9" ry="4.5" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5" />
        {/* Small tufts */}
        <path d="M28,58 Q30,52 32,58" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="0.8" />
        <path d="M48,54 Q50,46 53,54" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="0.8" />
        <path d="M66,60 Q68,54 70,60" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="0.8" />
      </g>

      {/* === KARST 2 — middle-left, tall === */}
      <path d="M80,205 Q72,170 78,138 Q88,108 102,98 Q120,92 132,102 Q142,120 138,140 Q140,175 134,205 Z"
      fill="#aaa6a0" stroke="#3a3530" strokeWidth="3" strokeLinejoin="round" />
      <g clipPath={`url(#${id}b)`}>
        <path d="M90,100 Q88,140 94,200" fill="none" stroke="#5a5450" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
        <path d="M115,98 Q113,140 120,200" fill="none" stroke="#5a5450" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        <path d="M132,108 Q130,150 134,200" fill="none" stroke="#6a6460" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        <path d="M100,130 L104,148 L101,162" fill="none" stroke="#3a3530" strokeWidth="1" strokeLinecap="round" />
        <NLines id={id + 'b'} w={380} h={220} sp={5} />
      </g>
      {/* Tree tops on karst 2 */}
      <g>
        <ellipse cx="92" cy="98" rx="10" ry="5" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="112" cy="92" rx="13" ry="6" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="130" cy="100" rx="9" ry="4.5" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5" />
        <path d="M90,88 Q92,82 94,88" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="0.8" />
        <path d="M110,82 Q112,74 115,82" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="0.8" />
      </g>

      {/* === KARST 3 — CENTER tallest === */}
      <path d="M148,212 Q140,178 144,142 Q150,98 168,80 Q190,72 208,82 Q224,100 222,140 Q224,178 218,212 Z"
      fill="#989490" stroke="#3a3530" strokeWidth="3" strokeLinejoin="round" />
      <g clipPath={`url(#${id}c)`}>
        <path d="M160,82 Q158,140 166,210" fill="none" stroke="#5a5450" strokeWidth="3.5" strokeLinecap="round" opacity="0.7" />
        <path d="M185,76 Q183,138 192,210" fill="none" stroke="#5a5450" strokeWidth="3" strokeLinecap="round" opacity="0.6" />
        <path d="M210,82 Q208,140 216,210" fill="none" stroke="#6a6460" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        {/* Cracks */}
        <path d="M170,120 L176,140 L172,160" fill="none" stroke="#3a3530" strokeWidth="1.2" strokeLinecap="round" />
        <path d="M198,140 L204,160 L200,180" fill="none" stroke="#3a3530" strokeWidth="1.2" strokeLinecap="round" />
        {/* Highlights */}
        <path d="M168,100 Q170,140 166,180" fill="none" stroke="#d0c8c0" strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
        <NLines id={id + 'c'} w={380} h={220} sp={5} />
      </g>
      {/* Big tree forest on top of karst 3 */}
      <g>
        <ellipse cx="160" cy="80" rx="11" ry="6" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="180" cy="72" rx="14" ry="7" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="200" cy="74" rx="13" ry="6" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="216" cy="82" rx="10" ry="5" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5" />
        {/* Small vertical tufts (pine-like) */}
        <path d="M160,68 Q162,58 164,68" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="0.8" />
        <path d="M180,60 Q182,50 184,60" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="0.8" />
        <path d="M200,62 Q202,52 204,62" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="0.8" />
        <path d="M215,70 Q217,62 219,70" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="0.8" />
      </g>

      {/* === KARST 4 — middle-right === */}
      <path d="M220,205 Q216,168 222,135 Q232,100 248,90 Q268,84 280,96 Q290,115 288,140 Q290,170 284,205 Z"
      fill="#a8a4a0" stroke="#3a3530" strokeWidth="3" strokeLinejoin="round" />
      <g clipPath={`url(#${id}d)`}>
        <path d="M232,92 Q230,135 238,200" fill="none" stroke="#5a5450" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
        <path d="M258,88 Q256,138 264,200" fill="none" stroke="#5a5450" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        <path d="M282,100 Q280,150 286,200" fill="none" stroke="#6a6460" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
        <NLines id={id + 'd'} w={380} h={220} sp={5} />
      </g>
      <g>
        <ellipse cx="234" cy="90" rx="9" ry="4.5" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="258" cy="84" rx="13" ry="6" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="282" cy="94" rx="9" ry="5" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5" />
        <path d="M256,72 Q258,64 260,72" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="0.8" />
      </g>

      {/* === KARST 5 — right === */}
      <path d="M294,210 Q286,176 292,138 Q302,105 318,92 Q340,82 358,98 Q372,118 368,148 Q372,178 364,210 Z"
      fill="#9a9692" stroke="#3a3530" strokeWidth="3" strokeLinejoin="round" />
      <g clipPath={`url(#${id}e)`}>
        <path d="M306,96 Q304,140 312,200" fill="none" stroke="#5a5450" strokeWidth="3" strokeLinecap="round" opacity="0.65" />
        <path d="M330,90 Q328,140 338,210" fill="none" stroke="#5a5450" strokeWidth="3.2" strokeLinecap="round" opacity="0.6" />
        <path d="M358,100 Q356,148 364,205" fill="none" stroke="#6a6460" strokeWidth="2.5" strokeLinecap="round" opacity="0.55" />
        <path d="M318,138 L324,158 L320,178" fill="none" stroke="#3a3530" strokeWidth="1.2" strokeLinecap="round" />
        <NLines id={id + 'e'} w={380} h={220} sp={5} />
      </g>
      {/* Tree top on karst 5 */}
      <g>
        <ellipse cx="310" cy="98" rx="10" ry="5" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="334" cy="88" rx="14" ry="7" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="1.5" />
        <ellipse cx="358" cy="98" rx="11" ry="5.5" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="1.5" />
        <path d="M332,76 Q334,66 336,76" fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="0.8" />
        <path d="M308,86 Q310,78 312,86" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="0.8" />
      </g>

      {/* === Water at base === */}
      <rect x="0" y="195" width="380" height="25" fill="#3a8898" opacity="0.55" rx="2" />
      {/* Water shadows under islets */}
      <ellipse cx="42" cy="207" rx="36" ry="3" fill="#2a5a6a" opacity="0.5" />
      <ellipse cx="106" cy="207" rx="36" ry="3" fill="#2a5a6a" opacity="0.5" />
      <ellipse cx="184" cy="212" rx="48" ry="4" fill="#2a5a6a" opacity="0.55" />
      <ellipse cx="252" cy="207" rx="40" ry="3.5" fill="#2a5a6a" opacity="0.5" />
      <ellipse cx="330" cy="208" rx="42" ry="3.5" fill="#2a5a6a" opacity="0.5" />
      {/* Reflection streaks */}
      <path d="M14,202 Q26,204 38,202" fill="none" stroke="white" strokeWidth="1" opacity="0.4" />
      <path d="M82,202 Q96,204 110,202" fill="none" stroke="white" strokeWidth="1" opacity="0.4" />
      <path d="M160,206 Q180,208 200,206" fill="none" stroke="white" strokeWidth="1.2" opacity="0.4" />
      <path d="M226,202 Q244,204 262,202" fill="none" stroke="white" strokeWidth="1" opacity="0.4" />
      <path d="M300,202 Q322,204 344,202" fill="none" stroke="white" strokeWidth="1" opacity="0.4" />
    </svg>);

};


const VietFlag = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 36 30" style={{ width: 35 * scale, height: 29 * scale, ...style }}>
    <line x1="3" y1="0" x2="3" y2="30" stroke="#6a5222" strokeWidth="2.5" strokeLinecap="round" />
    <rect x="4" y="1" width="30" height="20" rx="1" fill="#c83a2a" stroke="#555" strokeWidth="1.5" />
    <polygon points="19,5 20.5,9.5 25,10 21.5,13 22.5,17.5 19,15 15.5,17.5 16.5,13 13,10 17.5,9.5" fill="#f5dc6a" />
  </svg>;


/* ─── Flag Tower (Cột Cờ Hà Nội) ─── */
const FlagTower = ({ scale = 1, style = {} }) => {
  const s = 100 * scale;
  return (
    <svg viewBox="0 0 50 105" style={{ width: s * 0.48, height: s, ...style }}>
      {/* Base */}
      <rect x="3" y="78" width="44" height="16" rx="1" fill="#c8a060" stroke="#555" strokeWidth="2" />
      <path d="M10,82 L10,90 L16,90 L16,82" fill="#4a3a2a" stroke="#555" strokeWidth="1" />
      <path d="M34,82 L34,90 L40,90 L40,82" fill="#4a3a2a" stroke="#555" strokeWidth="1" />
      {/* Middle tier */}
      <rect x="8" y="60" width="34" height="18" rx="1" fill="#d0a868" stroke="#555" strokeWidth="2" />
      <path d="M16,65 Q19,60 22,65 L22,72 L16,72 Z" fill="#4a3a2a" stroke="#555" strokeWidth="0.8" />
      <path d="M28,65 Q31,60 34,65 L34,72 L28,72 Z" fill="#4a3a2a" stroke="#555" strokeWidth="0.8" />
      {/* Upper tier */}
      <rect x="13" y="44" width="24" height="16" rx="1" fill="#d8b070" stroke="#555" strokeWidth="1.5" />
      <circle cx="21" cy="52" r="2.5" fill="#4a3a2a" stroke="#555" strokeWidth="0.5" />
      <circle cx="29" cy="52" r="2.5" fill="#4a3a2a" stroke="#555" strokeWidth="0.5" />
      {/* Tower cylinder */}
      <rect x="18" y="32" width="14" height="12" rx="2" fill="#d0a868" stroke="#555" strokeWidth="1.5" />
      {/* Flag pole */}
      <line x1="25" y1="2" x2="25" y2="32" stroke="#6a5222" strokeWidth="2.5" strokeLinecap="round" />
      {/* Flag */}
      <rect x="26" y="4" width="22" height="15" rx="1" fill="#c83a2a" stroke="#555" strokeWidth="1.2">
        <animate attributeName="width" values="22;20;22" dur="2s" repeatCount="indefinite" />
      </rect>
      <polygon points="37,7 38.5,11 42,11.5 39.5,13.5 40,17 37,15 34,17 34.5,13.5 32,11.5 35.5,11" fill="#f5dc6a" />
      {/* Bushes */}
      <ellipse cx="10" cy="94" rx="10" ry="5" fill="#4a8a3a" stroke="#3a7a2a" strokeWidth="1" />
      <ellipse cx="40" cy="94" rx="10" ry="5" fill="#5a9a48" stroke="#4a8a38" strokeWidth="1" />
    </svg>);

};


/* ─── Turtle Tower (Tháp Rùa, Hồ Hoàn Kiếm) ─── */
const TurtleTower = ({ scale = 1, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 140" overflow="visible" style={{ width: 120 * scale, height: 140 * scale, ...style }}>
      <defs>
        <clipPath id={id}>
          <rect x="0" y="0" width="120" height="135" />
        </clipPath>
      </defs>
      {/* === Small grass island base === */}
      <ellipse cx="60" cy="132" rx="55" ry="6" fill="#5a9a48" stroke="#3a7a2a" strokeWidth="2" />
      <ellipse cx="60" cy="130" rx="50" ry="3" fill="#6aaa58" opacity="0.7" />
      {/* Grass tufts */}
      <path d="M14,130 L13,126 L15,128 L17,124 L18,128 L20,126" fill="none" stroke="#3a7a2a" strokeWidth="1.2" strokeLinecap="round" />
      <path d="M100,130 L101,126 L103,128 L105,124 L106,128" fill="none" stroke="#3a7a2a" strokeWidth="1.2" strokeLinecap="round" />

      {/* === GROUND FLOOR — wide base === */}
      <rect x="18" y="92" width="84" height="38" fill="#c8b8a8" stroke="#3a2520" strokeWidth="2.5" />
      {/* Stone base detail */}
      <rect x="14" y="125" width="92" height="5" fill="#a89888" stroke="#3a2520" strokeWidth="1.5" />
      {/* 3 arched openings ground floor */}
      <g>
        {/* Left arch */}
        <path d="M24,128 L24,108 Q24,100 30,100 Q36,100 36,108 L36,128 Z" fill="#3a2520" stroke="#5a3530" strokeWidth="1.5" />
        {/* Center arch — bigger */}
        <path d="M48,128 L48,103 Q48,94 60,94 Q72,94 72,103 L72,128 Z" fill="#2a1510" stroke="#5a3530" strokeWidth="1.5" />
        {/* Center arch step */}
        <rect x="52" y="125" width="16" height="4" fill="#a89888" stroke="#3a2520" strokeWidth="1" />
        {/* Right arch */}
        <path d="M84,128 L84,108 Q84,100 90,100 Q96,100 96,108 L96,128 Z" fill="#3a2520" stroke="#5a3530" strokeWidth="1.5" />
      </g>
      {/* Inner column highlights */}
      <line x1="42" y1="94" x2="42" y2="128" stroke="#b8a898" strokeWidth="2.5" />
      <line x1="78" y1="94" x2="78" y2="128" stroke="#b8a898" strokeWidth="2.5" />

      {/* === MIDDLE FLOOR DIVIDER (with red band + balcony) === */}
      <rect x="14" y="86" width="92" height="6" fill="#c8b8a8" stroke="#3a2520" strokeWidth="2" />
      {/* Red band */}
      <rect x="20" y="87" width="80" height="3" fill="#a04030" stroke="#3a2520" strokeWidth="0.8" />
      {/* Balustrade dots */}
      {[28, 40, 52, 68, 80, 92].map((x) =>
      <circle key={x} cx={x} cy="90" r="1.5" fill="#a89888" stroke="#3a2520" strokeWidth="0.6" />
      )}

      {/* === SECOND FLOOR === */}
      <rect x="24" y="58" width="72" height="28" fill="#c8b8a8" stroke="#3a2520" strokeWidth="2.5" />
      {/* 3 arched windows on 2nd floor */}
      <path d="M30,84 L30,70 Q30,64 35,64 Q40,64 40,70 L40,84 Z" fill="#2a1510" stroke="#5a3530" strokeWidth="1.5" />
      <path d="M52,84 L52,67 Q52,60 60,60 Q68,60 68,67 L68,84 Z" fill="#2a1510" stroke="#5a3530" strokeWidth="1.5" />
      <path d="M80,84 L80,70 Q80,64 85,64 Q90,64 90,70 L90,84 Z" fill="#2a1510" stroke="#5a3530" strokeWidth="1.5" />
      {/* Column highlights */}
      <line x1="46" y1="60" x2="46" y2="86" stroke="#b8a898" strokeWidth="2" />
      <line x1="74" y1="60" x2="74" y2="86" stroke="#b8a898" strokeWidth="2" />

      {/* Top balustrade with finials */}
      <rect x="20" y="54" width="80" height="4" fill="#c8b8a8" stroke="#3a2520" strokeWidth="1.5" />
      {/* Corner finials/posts */}
      <rect x="20" y="48" width="4" height="6" fill="#a89888" stroke="#3a2520" strokeWidth="1" />
      <rect x="96" y="48" width="4" height="6" fill="#a89888" stroke="#3a2520" strokeWidth="1" />
      {/* Small balustrade rail */}
      <line x1="20" y1="52" x2="100" y2="52" stroke="#3a2520" strokeWidth="0.8" />
      {[28, 40, 52, 68, 80, 92].map((x) =>
      <rect key={x} x={x - 0.6} y="48" width="1.2" height="6" fill="#a89888" />
      )}

      {/* === THIRD FLOOR — small upper pavilion === */}
      <rect x="40" y="32" width="40" height="22" fill="#c8b8a8" stroke="#3a2520" strokeWidth="2.5" />
      {/* Round window (oculus) */}
      <circle cx="60" cy="42" r="5" fill="#2a1510" stroke="#5a3530" strokeWidth="1.5" />
      <circle cx="60" cy="42" r="3" fill="#3a2520" />

      {/* === CURVED PAGODA ROOF (top) === */}
      {/* Bottom roof tier */}
      <path d="M32,32 Q32,28 36,28 L84,28 Q88,28 88,32 L86,34 L34,34 Z"
      fill="#5a4540" stroke="#2a1510" strokeWidth="2" strokeLinejoin="round" />
      {/* Curved upturned eaves on bottom roof — left and right */}
      <path d="M32,32 Q26,30 22,26 Q24,24 28,26 L34,30 Z" fill="#5a4540" stroke="#2a1510" strokeWidth="2" strokeLinejoin="round" />
      <path d="M88,32 Q94,30 98,26 Q96,24 92,26 L86,30 Z" fill="#5a4540" stroke="#2a1510" strokeWidth="2" strokeLinejoin="round" />
      {/* Roof tile lines on bottom tier */}
      {[40, 48, 56, 64, 72, 80].map((x) => <line key={'rb' + x} x1={x} y1="28" x2={x} y2="34" stroke="#3a2520" strokeWidth="0.6" />)}

      {/* Upper pagoda roof — second tier (smaller) */}
      <path d="M44,20 Q44,16 48,16 L72,16 Q76,16 76,20 L74,22 L46,22 Z"
      fill="#5a4540" stroke="#2a1510" strokeWidth="2" strokeLinejoin="round" />
      {/* Upturned eaves second tier */}
      <path d="M44,20 Q40,18 36,14 Q38,12 42,14 L46,18 Z" fill="#5a4540" stroke="#2a1510" strokeWidth="2" strokeLinejoin="round" />
      <path d="M76,20 Q80,18 84,14 Q82,12 78,14 L74,18 Z" fill="#5a4540" stroke="#2a1510" strokeWidth="2" strokeLinejoin="round" />
      {/* Top roof tile lines */}
      {[50, 56, 62, 68].map((x) => <line key={'rt' + x} x1={x} y1="16" x2={x} y2="22" stroke="#3a2520" strokeWidth="0.6" />)}

      {/* Top finial / spire */}
      <line x1="60" y1="8" x2="60" y2="16" stroke="#2a1510" strokeWidth="2" />
      <circle cx="60" cy="6" r="2.5" fill="#5a4540" stroke="#2a1510" strokeWidth="1.5" />
      <circle cx="60" cy="3" r="1.5" fill="#daa520" stroke="#2a1510" strokeWidth="0.8" />

      {/* === Notebook lines through structure === */}
      <g clipPath={`url(#${id})`}>
        <NLines id={id} w={120} h={140} sp={5} />
      </g>
    </svg>);

};


/* ─── Bitexco Financial Tower (HCMC) ─── */
const Bitexco = ({ scale = 1, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 100 280" overflow="visible" style={{ width: 100 * scale, height: 280 * scale, ...style }}>
      <defs>
        <clipPath id={id}>
          <path d="M30,275 L26,260 L26,75 Q26,40 38,18 Q48,4 56,2 Q64,4 70,18 Q74,30 74,75 L74,260 L70,275 Z" />
        </clipPath>
      </defs>

      {/* === Main tower silhouette — tall slim with curved top === */}
      <path d="M30,275 L26,260 L26,75 Q26,40 38,18 Q48,4 56,2 Q64,4 70,18 Q74,30 74,75 L74,260 L70,275 Z"
      fill="#3a90c8" stroke="#1a2530" strokeWidth="2.5" strokeLinejoin="round" />

      {/* === Lighter accent stripe (front face) === */}
      <path d="M48,275 L48,75 Q48,30 56,8 Q58,30 58,75 L58,260 Q58,272 56,275 Z"
      fill="#6ab4d8" opacity="0.85" />

      {/* === Darker shadow stripe (right edge) === */}
      <path d="M70,260 L74,75 Q74,42 64,22 Q68,40 68,75 L68,260 Z"
      fill="#1a4070" opacity="0.55" />

      {/* === Top curved bud silhouette outline === */}
      <path d="M26,75 Q26,40 38,18 Q48,4 56,2" fill="none" stroke="#1a2530" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M74,75 Q74,42 64,22" fill="none" stroke="#1a2530" strokeWidth="2.5" strokeLinecap="round" />

      {/* === HELIPAD (jutting disc on right side around 1/3 from top) === */}
      <g>
        {/* Support stem under helipad */}
        <path d="M68,108 Q72,106 80,107" fill="none" stroke="#1a2530" strokeWidth="2.5" strokeLinecap="round" />
        {/* Disc shadow underneath */}
        <ellipse cx="84" cy="110" rx="18" ry="3" fill="#1a4070" opacity="0.7" />
        {/* Helipad disc */}
        <ellipse cx="84" cy="107" rx="17" ry="4" fill="#3a90c8" stroke="#1a2530" strokeWidth="2" />
        <ellipse cx="84" cy="106" rx="14" ry="2.5" fill="#6ab4d8" opacity="0.9" />
        {/* H marking */}
        <text x="84" y="109" textAnchor="middle" fill="white" fontSize="4" fontWeight="bold" fontFamily="sans-serif">H</text>
      </g>

      {/* === Window line bands (suggestion of floors) === */}
      <g stroke="#1a2530" strokeWidth="0.6" opacity="0.7">
        {/* Upper window bands — taller spacing near top */}
        {Array.from({ length: 10 }).map((_, i) => {
          const y = 50 + i * 6;
          const xL = 30 + (75 - y) * 0.2;
          const xR = 70 - (75 - y) * 0.2;
          return <line key={'u' + i} x1={xL} y1={y} x2={xR} y2={y} />;
        })}
        {/* Mid window bands */}
        {Array.from({ length: 18 }).map((_, i) => {
          const y = 130 + i * 4;
          return <line key={'m' + i} x1="34" y1={y} x2="66" y2={y} />;
        })}
        {/* Lower window bands */}
        {Array.from({ length: 14 }).map((_, i) => {
          const y = 215 + i * 4;
          return <line key={'l' + i} x1="32" y1={y} x2="68" y2={y} />;
        })}
      </g>

      {/* === Highlight reflection on left/front edge === */}
      <path d="M32,260 L32,80 Q32,48 42,28" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" opacity="0.4" />

      {/* === Tower base / podium === */}
      <rect x="22" y="270" width="56" height="8" rx="1" fill="#2a5a80" stroke="#1a2530" strokeWidth="2" />
      <rect x="18" y="276" width="64" height="3" rx="1" fill="#1a2530" />

      {/* === Notebook lines === */}
      <g clipPath={`url(#${id})`}>
        <NLines id={id} w={100} h={280} sp={5} />
      </g>

      {/* === Top antenna === */}
      <line x1="56" y1="2" x2="56" y2="-8" stroke="#1a2530" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="56" cy="-9" r="1.2" fill="#c83a2a" />
    </svg>);

};


/* ─── Chùa Thiên Mụ (7-tier pagoda in Huế) ─── */
const ThienMuPagoda = ({ scale = 1, style = {} }) => {
  const s = 200 * scale;
  // 7 tiers from bottom (widest) to top
  const tiers = [
  { y: 162, w: 64 },
  { y: 138, w: 58 },
  { y: 116, w: 52 },
  { y: 96, w: 46 },
  { y: 78, w: 40 },
  { y: 62, w: 34 },
  { y: 48, w: 28 }];

  return (
    <svg viewBox="0 0 130 200" overflow="visible" style={{ width: s * 0.65, height: s, ...style }}>
      {/* === Base platform === */}
      <rect x="20" y="178" width="90" height="14" rx="1" fill="#c8a060" stroke="#3a2010" strokeWidth="2" />
      <rect x="14" y="190" width="102" height="6" rx="1" fill="#8a6a3a" stroke="#3a2010" strokeWidth="2" />
      {/* Base steps */}
      <line x1="22" y1="184" x2="108" y2="184" stroke="#3a2010" strokeWidth="0.8" opacity="0.5" />
      {/* Door at bottom center */}
      <rect x="60" y="168" width="10" height="14" rx="1" fill="#5a2010" stroke="#3a2010" strokeWidth="1.2" />
      <path d="M60,170 Q65,166 70,170" fill="#5a2010" stroke="#3a2010" strokeWidth="1" />

      {/* === 7 tiers (bottom to top) === */}
      {tiers.map((t, i) => {
        const cx = 65;
        const w = t.w;
        const h = i === 0 ? 16 : 14;
        const wallY = t.y;
        const wallW = w - 12;
        // Roof above this tier's wall
        const roofY = wallY - 2;
        return (
          <g key={i}>
            {/* Wall (octagonal — slight trapezoid) */}
            <path
              d={`M${cx - wallW / 2},${wallY + h} L${cx - wallW / 2 - 2},${wallY + h + 2} L${cx + wallW / 2 + 2},${wallY + h + 2} L${cx + wallW / 2},${wallY + h} L${cx + wallW / 2 - 1},${wallY} L${cx - wallW / 2 + 1},${wallY} Z`}
              fill="#e8c870" stroke="#3a2010" strokeWidth="1.5" />
            {/* Window — small arched, warmly lit (glowing candle/lamp interior) */}
            <rect x={cx - 3} y={wallY + 3} width="6" height={h - 6} rx="2" fill="#f8d060" stroke="#3a2010" strokeWidth="0.8"/>
            {/* Window inner glow */}
            <rect x={cx - 2} y={wallY + 4} width="4" height={h - 8} rx="1" fill="#ffe890" opacity="0.85"/>
            <line x1={cx} y1={wallY + 3} x2={cx} y2={wallY + h - 3} stroke="#a06010" strokeWidth="0.5"/>
            {/* Roof — curved upturned corners */}
            <path
              d={`M${cx - w / 2},${roofY + 4} Q${cx - w / 2 - 3},${roofY - 1} ${cx - w / 2 - 5},${roofY - 3}
                  Q${cx - w / 4},${roofY - 7} ${cx},${roofY - 8}
                  Q${cx + w / 4},${roofY - 7} ${cx + w / 2 + 5},${roofY - 3}
                  Q${cx + w / 2 + 3},${roofY - 1} ${cx + w / 2},${roofY + 4}
                  L${cx + w / 2 - 2},${roofY + 5} Q${cx},${roofY + 2} ${cx - w / 2 + 2},${roofY + 5} Z`}
              fill="#a04030" stroke="#3a2010" strokeWidth="1.5" strokeLinejoin="round" />
            {/* Roof ridge accent */}
            <path
              d={`M${cx - w / 2 - 3},${roofY - 2} Q${cx},${roofY - 6} ${cx + w / 2 + 3},${roofY - 2}`}
              fill="none" stroke="#7a2010" strokeWidth="0.8" opacity="0.6" />
            {/* Roof tile lines */}
            <path
              d={`M${cx - w / 4},${roofY - 5} L${cx - w / 4 - 1},${roofY + 3}`}
              stroke="#7a2010" strokeWidth="0.5" opacity="0.4" />
            <path
              d={`M${cx + w / 4},${roofY - 5} L${cx + w / 4 + 1},${roofY + 3}`}
              stroke="#7a2010" strokeWidth="0.5" opacity="0.4" />
          </g>);

      })}

      {/* Top finial/spire — with warm crown glow at night */}
      <ellipse cx="65" cy="20" rx="8" ry="22" fill="rgba(255, 200, 80, 0.18)" opacity="0.8"/>
      <rect x="62" y="32" width="6" height="14" rx="1" fill="#a04030" stroke="#3a2010" strokeWidth="1.2" />
      <line x1="65" y1="8" x2="65" y2="32" stroke="#3a2010" strokeWidth="2" strokeLinecap="round" />
      {/* Decorative orbs on spire */}
      <circle cx="65" cy="14" r="3" fill="#daa520" stroke="#3a2010" strokeWidth="1" />
      <circle cx="65" cy="22" r="2.5" fill="#daa520" stroke="#3a2010" strokeWidth="1" />
      <circle cx="65" cy="29" r="2" fill="#daa520" stroke="#3a2010" strokeWidth="1" />
      {/* Top crescent/flame */}
      <path d="M65,8 Q62,4 65,0 Q68,4 65,8 Z" fill="#daa520" stroke="#3a2010" strokeWidth="1" />

      {/* === Bushes at base === */}
      <ellipse cx="20" cy="194" rx="10" ry="4" fill="#4a8a3a" stroke="#3a7a2a" strokeWidth="1.2" />
      <ellipse cx="110" cy="194" rx="10" ry="4" fill="#5a9a48" stroke="#4a8a38" strokeWidth="1.2" />
    </svg>);

};


/* ─── Chùa Một Cột (One Pillar Pagoda) ─── */
const OnePillarPagoda = ({ scale = 1, style = {} }) => {
  return (
    <svg viewBox="0 0 200 280" overflow="visible" style={{ width: 200 * scale, height: 280 * scale, ...style }}>
      {/* ═══ WATER POND with lotus pads ═══ */}
      <path d="M0,258 Q20,254 50,256 Q80,258 110,255 Q140,253 170,257 Q190,258 200,260 L200,280 L0,280 Z"
      fill="#5aa8c8" stroke="#2a78a0" strokeWidth="2" strokeLinejoin="round"/>
      {/* Water surface ripples */}
      <path d="M10,265 Q40,262 80,265 Q120,268 160,264 Q180,263 195,266" fill="none" stroke="#3a98c0" strokeWidth="1" opacity="0.6"/>
      <path d="M5,272 Q35,270 75,272 Q115,274 155,272 Q180,271 195,273" fill="none" stroke="#3a98c0" strokeWidth="0.8" opacity="0.5"/>

      {/* Lily pads */}
      <ellipse cx="20" cy="262" rx="14" ry="4.5" fill="#4a8a3a" stroke="#2a6a1a" strokeWidth="1.2"/>
      <ellipse cx="50" cy="267" rx="12" ry="4" fill="#5a9a48" stroke="#2a6a1a" strokeWidth="1.2"/>
      <ellipse cx="148" cy="264" rx="15" ry="5" fill="#4a8a3a" stroke="#2a6a1a" strokeWidth="1.2"/>
      <ellipse cx="178" cy="269" rx="12" ry="4" fill="#5a9a48" stroke="#2a6a1a" strokeWidth="1.2"/>
      {/* Lotus flowers */}
      <g transform="translate(38 254)">
        <ellipse cx="0" cy="0" rx="3" ry="6" fill="#f0a0c0" stroke="#c87898" strokeWidth="1" transform="rotate(-25)"/>
        <ellipse cx="0" cy="0" rx="3" ry="6" fill="#f0a0c0" stroke="#c87898" strokeWidth="1" transform="rotate(25)"/>
        <ellipse cx="0" cy="-1" rx="2.5" ry="5" fill="#f8c0d8" stroke="#c87898" strokeWidth="1"/>
        <circle cx="0" cy="-1" r="1.5" fill="#daa520"/>
      </g>
      <g transform="translate(165 256)">
        <ellipse cx="0" cy="0" rx="3" ry="6" fill="#e88098" stroke="#c85878" strokeWidth="1" transform="rotate(-25)"/>
        <ellipse cx="0" cy="0" rx="3" ry="6" fill="#e88098" stroke="#c85878" strokeWidth="1" transform="rotate(25)"/>
        <ellipse cx="0" cy="-1" rx="2.5" ry="5" fill="#f0a0b8" stroke="#c85878" strokeWidth="1"/>
        <circle cx="0" cy="-1" r="1.5" fill="#daa520"/>
      </g>

      {/* ═══ SINGLE THICK WOODEN PILLAR ═══ */}
      <rect x="86" y="160" width="28" height="100" fill="#7a5a3a" stroke="#3a2010" strokeWidth="2.5"/>
      {/* Pillar shading on left side */}
      <rect x="86" y="160" width="6" height="100" fill="#5a3a1a" opacity="0.6"/>
      {/* Pillar highlight on right */}
      <rect x="108" y="160" width="4" height="100" fill="#9a7a5a" opacity="0.5"/>
      {/* Wood grain */}
      <line x1="96" y1="165" x2="96" y2="255" stroke="#3a2010" strokeWidth="0.7" opacity="0.4"/>
      <line x1="104" y1="165" x2="104" y2="255" stroke="#3a2010" strokeWidth="0.7" opacity="0.4"/>

      {/* ═══ X-CROSS BRACES at base of pillar (4 sides visible) ═══ */}
      {/* Left brace */}
      <line x1="72" y1="222" x2="96" y2="190" stroke="#5a3a1a" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="72" y1="222" x2="96" y2="230" stroke="#5a3a1a" strokeWidth="3.5" strokeLinecap="round"/>
      {/* Right brace */}
      <line x1="128" y1="222" x2="104" y2="190" stroke="#5a3a1a" strokeWidth="3.5" strokeLinecap="round"/>
      <line x1="128" y1="222" x2="104" y2="230" stroke="#5a3a1a" strokeWidth="3.5" strokeLinecap="round"/>
      {/* Horizontal brace beams */}
      <rect x="68" y="218" width="64" height="6" fill="#6a4a2a" stroke="#3a2010" strokeWidth="1.5"/>
      {/* Cross-brace knots */}
      <circle cx="96" cy="210" r="2" fill="#3a2010"/>
      <circle cx="104" cy="210" r="2" fill="#3a2010"/>

      {/* ═══ PAVILION PLATFORM (sits on pillar) ═══ */}
      <rect x="48" y="148" width="104" height="14" fill="#7a5a3a" stroke="#3a2010" strokeWidth="2.5"/>
      <line x1="50" y1="154" x2="150" y2="154" stroke="#3a2010" strokeWidth="0.8" opacity="0.6"/>

      {/* Platform support brackets (decorative, visible under platform) */}
      <path d="M48,160 L52,164 L56,160 Z" fill="#5a3a1a" stroke="#3a2010" strokeWidth="1"/>
      <path d="M144,160 L148,164 L152,160 Z" fill="#5a3a1a" stroke="#3a2010" strokeWidth="1"/>

      {/* ═══ PAVILION BODY (rectangular hall with dark window opening) ═══ */}
      <rect x="56" y="112" width="88" height="36" fill="#8a6a3a" stroke="#3a2010" strokeWidth="2.5"/>
      {/* Wall planks */}
      <line x1="72" y1="114" x2="72" y2="146" stroke="#5a3a1a" strokeWidth="0.8" opacity="0.5"/>
      <line x1="128" y1="114" x2="128" y2="146" stroke="#5a3a1a" strokeWidth="0.8" opacity="0.5"/>
      {/* Center opening (door/window) — dark interior */}
      <rect x="76" y="118" width="48" height="30" fill="#2a1a08" stroke="#3a2010" strokeWidth="1.5"/>
      <line x1="100" y1="118" x2="100" y2="148" stroke="#5a3a1a" strokeWidth="0.6" opacity="0.5"/>
      {/* Top trim banner */}
      <rect x="56" y="108" width="88" height="6" fill="#f0e0c0" stroke="#3a2010" strokeWidth="1.5"/>

      {/* ═══ ROOF EAVES (horizontal band under roof with gentle upturn) ═══ */}
      <path d="M36,108 Q40,104 50,102 L150,102 Q160,104 164,108 L160,114 L40,114 Z"
        fill="#5a3a1a" stroke="#1a0808" strokeWidth="2.5" strokeLinejoin="round"/>
      {/* Upturned left tip */}
      <path d="M36,108 Q26,102 18,98 Q28,106 32,114 Z" fill="#5a3a1a" stroke="#1a0808" strokeWidth="2" strokeLinejoin="round"/>
      {/* Upturned right tip */}
      <path d="M164,108 Q174,102 182,98 Q172,106 168,114 Z" fill="#5a3a1a" stroke="#1a0808" strokeWidth="2" strokeLinejoin="round"/>

      {/* ═══ PYRAMIDAL ROOF (single tier, curved sides) ═══ */}
      <path d="M50,102 Q60,80 80,60 L120,60 Q140,80 150,102 Z"
        fill="#8a5028" stroke="#1a0808" strokeWidth="2.5" strokeLinejoin="round"/>
      {/* Roof side shading */}
      <path d="M50,102 Q60,80 80,60 L78,62 Q62,82 56,102 Z" fill="#6a3a18" opacity="0.5"/>
      {/* Roof tile pattern lines */}
      <path d="M64,92 Q100,86 136,92" fill="none" stroke="#3a1808" strokeWidth="0.8" opacity="0.5"/>
      <path d="M70,80 Q100,74 130,80" fill="none" stroke="#3a1808" strokeWidth="0.8" opacity="0.5"/>
      <path d="M76,68 Q100,64 124,68" fill="none" stroke="#3a1808" strokeWidth="0.8" opacity="0.4"/>

      {/* Upper triangle (pyramid top portion) */}
      <path d="M80,60 L100,40 L120,60 Z" fill="#7a4020" stroke="#1a0808" strokeWidth="2" strokeLinejoin="round"/>

      {/* ═══ ROOF FINIAL / SPIRE ═══ */}
      <line x1="100" y1="40" x2="100" y2="28" stroke="#3a2010" strokeWidth="2.5" strokeLinecap="round"/>
      <circle cx="100" cy="32" r="3" fill="#daa520" stroke="#3a2010" strokeWidth="1"/>
      <circle cx="100" cy="24" r="2.5" fill="#c83a2a" stroke="#3a2010" strokeWidth="1"/>

      {/* Birds flying overhead */}
      <path d="M30,20 Q35,16 40,20 Q45,16 50,20" fill="none" stroke="#3a3a40" strokeWidth="1.8" strokeLinecap="round"/>
      <path d="M150,30 Q155,26 160,30 Q165,26 170,30" fill="none" stroke="#3a3a40" strokeWidth="1.8" strokeLinecap="round"/>
    </svg>);

};


/* ─── Nhà Rông (Tây Nguyên ethnic stilt house) ─── */
const NhaRong = ({ scale = 1, style = {} }) => {
  return (
    <svg viewBox="0 0 220 300" overflow="visible" style={{ width: 220 * scale, height: 300 * scale, ...style }}>
      {/* === GROUND base === */}
      <ellipse cx="110" cy="294" rx="108" ry="5" fill="#4a8a3a" opacity="0.45"/>
      <ellipse cx="30" cy="292" rx="14" ry="3" fill="#5a9a48" opacity="0.7"/>
      <ellipse cx="190" cy="292" rx="14" ry="3" fill="#5a9a48" opacity="0.7"/>

      {/* === STILTS (round wooden log pillars) === */}
      {[28, 58, 88, 132, 162, 192].map((x, i) => (
        <g key={i}>
          <rect x={x - 4} y="224" width="8" height="66" fill="#7a4a20" stroke="#3a2010" strokeWidth="1.5"/>
          <rect x={x - 4} y="224" width="2.5" height="66" fill="#4a2810" opacity="0.6"/>
          <ellipse cx={x} cy="224" rx="4.5" ry="2" fill="#8a5230" stroke="#3a2010" strokeWidth="1"/>
        </g>
      ))}

      {/* Front entrance bamboo poles (twisted) */}
      <path d="M104,222 L100,290" stroke="#9a6a3a" strokeWidth="5" strokeLinecap="round"/>
      <path d="M116,222 L120,290" stroke="#9a6a3a" strokeWidth="5" strokeLinecap="round"/>
      {[238, 252, 266, 280].map((y, i) => (
        <g key={'ring' + i}>
          <line x1="99" y1={y} x2="108" y2={y} stroke="#5a3010" strokeWidth="0.9"/>
          <line x1="112" y1={y} x2="121" y2={y} stroke="#5a3010" strokeWidth="0.9"/>
        </g>
      ))}

      {/* === HOUSE BODY (lattice/woven bamboo walls) === */}
      <rect x="14" y="190" width="192" height="36" fill="#a87a4a" stroke="#3a2010" strokeWidth="2.5"/>
      <rect x="12" y="187" width="196" height="5" fill="#6a4220" stroke="#3a2010" strokeWidth="1.5"/>
      <rect x="12" y="222" width="196" height="5" fill="#6a4220" stroke="#3a2010" strokeWidth="1.5"/>
      {/* Vertical lattice slats (close-packed bamboo) */}
      {Array.from({ length: 38 }).map((_, i) => {
        const x = 18 + i * 5;
        if (x > 96 && x < 124) return null;
        return <line key={'slat' + i} x1={x} y1="192" x2={x} y2="222" stroke="#5a3a18" strokeWidth="1" opacity="0.7"/>;
      })}
      <line x1="16" y1="207" x2="204" y2="207" stroke="#5a3a18" strokeWidth="1.2" opacity="0.8"/>
      {/* Dark central doorway */}
      <rect x="96" y="190" width="28" height="36" fill="#1a1008" stroke="#1a0808" strokeWidth="1.5"/>

      {/* === TRAPEZOIDAL THATCH ROOF (wide at bottom, narrower at top) === */}
      <path d="M-4,190 L48,36 L172,36 L224,190 Z"
        fill="#e8c468" stroke="#7a5018" strokeWidth="2.5" strokeLinejoin="round"/>

      {/* Right side roof shading */}
      <path d="M110,36 L172,36 L224,190 L110,190 Z" fill="#c89438" opacity="0.22"/>

      {/* Thatch hair texture — swirly curved strokes throughout roof */}
      {Array.from({ length: 48 }).map((_, i) => {
        const row = Math.floor(i / 8);
        const col = i % 8;
        const t = row / 8;
        // trapezoid bounds at this y
        const xL = -4 + 52 * t + 4;
        const xR = 224 - 52 * t - 4;
        const y = 36 + (190 - 36) * t + (row % 2 === 0 ? 6 : 14);
        const x = xL + (xR - xL) * (col / 7) + (col % 2 === 0 ? 4 : 10);
        const flip = (i % 3 === 0 ? 1 : i % 3 === 1 ? -1 : 0);
        return (
          <path key={'thatch' + i}
            d={`M${x},${y} q${flip*6},-3 ${flip*10},2`}
            fill="none" stroke="#a07820" strokeWidth="0.9" opacity="0.6"/>
        );
      })}
      {/* Light highlights between thatch strands */}
      {Array.from({ length: 22 }).map((_, i) => {
        const row = Math.floor(i / 5);
        const col = i % 5;
        const t = row / 5;
        const xL = -4 + 52 * t + 12;
        const xR = 224 - 52 * t - 12;
        const y = 50 + (190 - 50) * t + 20;
        const x = xL + (xR - xL) * (col / 4);
        return (
          <path key={'tl' + i}
            d={`M${x},${y} q${i%2===0?-5:5},-2 ${i%2===0?-9:9},-1`}
            fill="none" stroke="#fff0a0" strokeWidth="0.6" opacity="0.55"/>
        );
      })}
      {/* A few light wisps at left edge */}
      <path d="M8,80 Q14,90 6,150" fill="none" stroke="#fff8c8" strokeWidth="1" opacity="0.55"/>
      <path d="M12,170 Q18,180 14,188" fill="none" stroke="#fff8c8" strokeWidth="0.8" opacity="0.45"/>

      {/* === ROOF TOP DECORATIVE BAND (cream with colored diamond patterns) === */}
      <path d="M40,38 Q110,28 180,38 L180,52 L40,52 Z"
        fill="#f0d090" stroke="#5a3010" strokeWidth="1.8" strokeLinejoin="round"/>
      {/* Colored diamonds on band */}
      {[50, 64, 78, 92, 106, 120, 134, 148, 162, 176].map((x, i) => {
        const colors = ['#c83a2a', '#daa520', '#4a8a3a', '#3a78a8', '#8a4a8a'];
        const c = colors[i % colors.length];
        return (
          <path key={'diamond' + i}
            d={`M${x},45 L${x+3},40 L${x+6},45 L${x+3},50 Z`}
            fill={c} stroke="#3a2010" strokeWidth="0.7" strokeLinejoin="round"/>
        );
      })}

      {/* === SPIKES on top of band (decorative wooden spike teeth) === */}
      {Array.from({ length: 26 }).map((_, i) => {
        const x = 44 + i * 5.4;
        const h = 12 + (i % 3) * 5;
        return (
          <path key={'spike' + i}
            d={`M${x-1.5},38 L${x},${38-h} L${x+1.5},38 Z`}
            fill="#5a4a50" stroke="#2a2025" strokeWidth="0.7" strokeLinejoin="round"/>
        );
      })}

      {/* === CURVED HOOK ORNAMENTS at top corners (signature of Nhà Rông) === */}
      {/* Left hook */}
      <path d="M42,38 Q30,26 26,18 Q34,20 40,24 Q46,30 50,38 Z"
        fill="#daa520" stroke="#5a3010" strokeWidth="1.5" strokeLinejoin="round"/>
      {/* Right hook */}
      <path d="M178,38 Q190,26 194,18 Q186,20 180,24 Q174,30 170,38 Z"
        fill="#daa520" stroke="#5a3010" strokeWidth="1.5" strokeLinejoin="round"/>
    </svg>);

};


/* ─── Thatched Roof Hut (Nhà tranh) — traditional Vietnamese countryside house ─── */
const ThatchedHut = ({ scale = 1, style = {} }) => {
  const s = 130 * scale;
  return (
    <svg viewBox="0 0 150 130" overflow="visible" style={{ width: s * 1.15, height: s, ...style }}>
      {/* === FOUNDATION / DIRT MOUND === */}
      <ellipse cx="75" cy="125" rx="68" ry="5" fill="#7a5a2a" opacity="0.4" />

      {/* === HOUSE WALLS — clay/wood === */}
      <rect x="22" y="68" width="106" height="55" rx="1" fill="#c8a878" stroke="#5a3a1a" strokeWidth="2.5" />
      {/* Wood grain texture */}
      <line x1="22" y1="78" x2="128" y2="78" stroke="#8a6a3a" strokeWidth="0.7" opacity="0.4" />
      <line x1="22" y1="92" x2="128" y2="92" stroke="#8a6a3a" strokeWidth="0.7" opacity="0.4" />
      <line x1="22" y1="108" x2="128" y2="108" stroke="#8a6a3a" strokeWidth="0.7" opacity="0.4" />
      {/* Wall studs */}
      <line x1="50" y1="68" x2="50" y2="123" stroke="#8a6a3a" strokeWidth="0.7" opacity="0.4" />
      <line x1="100" y1="68" x2="100" y2="123" stroke="#8a6a3a" strokeWidth="0.7" opacity="0.4" />

      {/* === THATCHED ROOF (lá dừa nước) === */}
      {/* Main roof body */}
      <path d="M8,72 L75,18 L142,72 L130,76 L20,76 Z" fill="#8a6a3a" stroke="#3a2010" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Thatch layers — overlapping curved strokes for texture */}
      <g stroke="#5a3a10" strokeWidth="1" strokeLinecap="round" opacity="0.6" fill="none">
        {Array.from({ length: 8 }).map((_, i) => {
          const y = 30 + i * 5;
          const widthAtY = 8 + (y - 18) * 1.18;
          return (
            <g key={i}>
              <path d={`M${75 - widthAtY / 2},${y} Q${75 - widthAtY / 4},${y - 1} ${75},${y}`} />
              <path d={`M${75},${y} Q${75 + widthAtY / 4},${y - 1} ${75 + widthAtY / 2},${y}`} />
            </g>);

        })}
      </g>
      {/* Lighter highlights for thatch */}
      <path d="M30,55 L120,55" stroke="#a08550" strokeWidth="1.2" opacity="0.4" />
      <path d="M22,62 L128,62" stroke="#a08550" strokeWidth="1.2" opacity="0.4" />
      <path d="M16,68 L134,68" stroke="#a08550" strokeWidth="1.2" opacity="0.4" />
      {/* Roof ridge */}
      <line x1="75" y1="18" x2="75" y2="22" stroke="#3a2010" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="75" cy="18" rx="3" ry="1.5" fill="#5a3a10" />
      {/* Ridge tied with bamboo lashing */}
      <path d="M68,24 Q75,28 82,24" fill="none" stroke="#3a2010" strokeWidth="1" opacity="0.6" />
      <path d="M65,32 Q75,36 85,32" fill="none" stroke="#3a2010" strokeWidth="1" opacity="0.5" />

      {/* === DOORWAY — center === */}
      <rect x="64" y="86" width="22" height="37" rx="1" fill="#4a2a10" stroke="#2a1a05" strokeWidth="1.8" />
      <line x1="75" y1="86" x2="75" y2="123" stroke="#2a1a05" strokeWidth="0.8" opacity="0.5" />
      {/* Door handles */}
      <circle cx="71" cy="105" r="1.2" fill="#daa520" />
      <circle cx="79" cy="105" r="1.2" fill="#daa520" />
      {/* Threshold */}
      <rect x="62" y="121" width="26" height="3" fill="#3a2010" stroke="#2a1a05" strokeWidth="0.8" />

      {/* === WINDOWS — bamboo lattice === */}
      <rect x="33" y="86" width="20" height="20" rx="1" fill="#3a2810" stroke="#2a1a05" strokeWidth="1.5" />
      {/* Bamboo lattice */}
      <line x1="36" y1="86" x2="36" y2="106" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="41" y1="86" x2="41" y2="106" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="46" y1="86" x2="46" y2="106" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="51" y1="86" x2="51" y2="106" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="33" y1="92" x2="53" y2="92" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="33" y1="98" x2="53" y2="98" stroke="#8a6a3a" strokeWidth="1" />

      <rect x="97" y="86" width="20" height="20" rx="1" fill="#3a2810" stroke="#2a1a05" strokeWidth="1.5" />
      <line x1="100" y1="86" x2="100" y2="106" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="105" y1="86" x2="105" y2="106" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="110" y1="86" x2="110" y2="106" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="115" y1="86" x2="115" y2="106" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="97" y1="92" x2="117" y2="92" stroke="#8a6a3a" strokeWidth="1" />
      <line x1="97" y1="98" x2="117" y2="98" stroke="#8a6a3a" strokeWidth="1" />

      {/* === DETAILS === */}
      {/* Hanging bamboo decoration above door */}
      <line x1="68" y1="78" x2="82" y2="78" stroke="#5a3a10" strokeWidth="1.2" />
      <ellipse cx="71" cy="82" rx="1.5" ry="2" fill="#c83a2a" stroke="#5a3a10" strokeWidth="0.6" />
      <ellipse cx="75" cy="82" rx="1.5" ry="2" fill="#daa520" stroke="#5a3a10" strokeWidth="0.6" />
      <ellipse cx="79" cy="82" rx="1.5" ry="2" fill="#c83a2a" stroke="#5a3a10" strokeWidth="0.6" />

      {/* Small chimney */}
      <rect x="92" y="32" width="4" height="14" fill="#7a5a2a" stroke="#3a2010" strokeWidth="1" />
      <ellipse cx="94" cy="32" rx="2" ry="1" fill="#3a2010" />
    </svg>);

};

export { GoldenBridge, HaLongBay, VietFlag, FlagTower, TurtleTower, Bitexco, ThienMuPagoda, OnePillarPagoda, NhaRong, ThatchedHut };
