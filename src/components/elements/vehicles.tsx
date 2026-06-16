// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";
import { NLines } from "./misc";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rcos = (x) => Math.round(Math.cos(x) * 1e6) / 1e6;
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

const Sampan = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 180 90" overflow="visible" style={{ width: 180 * scale, height: 90 * scale, ...style }}>
    {/* === MAIN WOODEN HULL — bow pointing right === */}
    <path d="M6,52 Q3,58 8,68 Q14,76 30,78 Q90,82 150,76 L172,68 Q176,62 172,56 Q166,52 150,50 L20,50 Z"
  fill="#7a5a3a" stroke="#3a2010" strokeWidth="2.5" strokeLinejoin="round" />
    {/* Hull lighter top edge */}
    <path d="M8,52 Q90,48 170,54" fill="none" stroke="#a07a4a" strokeWidth="2.5" strokeLinecap="round" />
    {/* Plank lines along hull */}
    <path d="M10,58 Q90,62 168,58" fill="none" stroke="#3a2010" strokeWidth="0.8" opacity="0.6" />
    <path d="M10,64 Q90,68 165,64" fill="none" stroke="#3a2010" strokeWidth="0.8" opacity="0.55" />
    <path d="M14,70 Q90,74 160,70" fill="none" stroke="#3a2010" strokeWidth="0.8" opacity="0.5" />
    {/* Hull dark shadow at waterline */}
    <path d="M14,75 Q90,80 158,75" fill="none" stroke="#2a1505" strokeWidth="1.2" opacity="0.6" />

    {/* === BLACK TIRE BUMPERS hanging on side === */}
    {[28, 50, 72, 94, 116, 138].map((x, i) =>
  <g key={i}>
        <ellipse cx={x} cy="60" rx="5" ry="5.5" fill="#1a1a1a" stroke="#000" strokeWidth="0.8" />
        <ellipse cx={x} cy="60" rx="2.5" ry="3" fill="#5a5a5a" stroke="#222" strokeWidth="0.6" />
        {/* Rope */}
        <line x1={x} y1="55" x2={x} y2="51" stroke="#3a2010" strokeWidth="0.6" />
      </g>
  )}

    {/* === BLUE WHEELHOUSE / CABIN === */}
    {/* Roof shadow */}
    <path d="M28,16 L128,16 L130,18 L26,18 Z" fill="#2a3a5a" stroke="#1a1a3a" strokeWidth="1.2" strokeLinejoin="round" />
    {/* Wheelhouse body */}
    <rect x="32" y="18" width="92" height="32" fill="#3a7ab0" stroke="#1a3a5a" strokeWidth="2" />
    {/* Lighter blue highlight */}
    <rect x="34" y="20" width="88" height="6" fill="#5a98c8" opacity="0.6" />
    {/* Windows */}
    <rect x="40" y="24" width="14" height="14" rx="1" fill="#c8e0e8" stroke="#1a3a5a" strokeWidth="1.5" />
    <line x1="47" y1="24" x2="47" y2="38" stroke="#1a3a5a" strokeWidth="0.8" />
    <line x1="40" y1="31" x2="54" y2="31" stroke="#1a3a5a" strokeWidth="0.8" />

    <rect x="60" y="24" width="14" height="14" rx="1" fill="#c8e0e8" stroke="#1a3a5a" strokeWidth="1.5" />
    <line x1="67" y1="24" x2="67" y2="38" stroke="#1a3a5a" strokeWidth="0.8" />
    <line x1="60" y1="31" x2="74" y2="31" stroke="#1a3a5a" strokeWidth="0.8" />

    <rect x="80" y="24" width="14" height="14" rx="1" fill="#c8e0e8" stroke="#1a3a5a" strokeWidth="1.5" />
    <line x1="87" y1="24" x2="87" y2="38" stroke="#1a3a5a" strokeWidth="0.8" />
    <line x1="80" y1="31" x2="94" y2="31" stroke="#1a3a5a" strokeWidth="0.8" />

    {/* Door at right end of cabin */}
    <rect x="102" y="26" width="14" height="22" rx="1" fill="#1a3a5a" stroke="#0a1a3a" strokeWidth="1.5" />
    <circle cx="113" cy="38" r="0.8" fill="#daa520" />

    {/* === FLOWERS ON CABIN ROOF (yellow potted plant) === */}
    <rect x="36" y="12" width="10" height="6" rx="1" fill="#6a4a2a" stroke="#3a2010" strokeWidth="1" />
    <circle cx="38" cy="10" r="2.5" fill="#daa520" stroke="#a07810" strokeWidth="0.6" />
    <circle cx="42" cy="9" r="3" fill="#e8b830" stroke="#a07810" strokeWidth="0.6" />
    <circle cx="44" cy="11" r="2" fill="#daa520" stroke="#a07810" strokeWidth="0.6" />
    <path d="M40,12 L40,8" stroke="#5a8a3a" strokeWidth="0.8" />
    <path d="M42,12 L42,7" stroke="#5a8a3a" strokeWidth="0.8" />

    {/* === RED BOW ACCENT (right side) with anchor === */}
    <path d="M124,18 L172,40 Q176,46 172,52 L150,50 L124,50 Z"
  fill="#c83020" stroke="#7a1010" strokeWidth="2" strokeLinejoin="round" />
    {/* Red bow lighter highlight */}
    <path d="M128,22 L168,42 Q172,46 168,48 L128,46 Z" fill="#e85040" opacity="0.4" />

    {/* White anchor symbol */}
    <g stroke="white" strokeWidth="1.8" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <line x1="152" y1="32" x2="152" y2="44" />
      <circle cx="152" cy="30" r="1.8" fill="white" />
      <path d="M146,36 L158,36" />
      <path d="M146,42 Q146,46 152,46 Q158,46 158,42" />
    </g>

    {/* === SMOKESTACK on cabin === */}
    <rect x="110" y="6" width="4" height="12" fill="#3a2a1a" stroke="#1a0505" strokeWidth="1" />
    <ellipse cx="112" cy="6" rx="2.5" ry="1" fill="#1a0505" />
    {/* Smoke puff */}
    <circle cx="112" cy="2" r="2" fill="#cccccc" opacity="0.6" />
    <circle cx="115" cy="-1" r="1.5" fill="#cccccc" opacity="0.4" />

    {/* === ROOF railing posts === */}
    <line x1="32" y1="18" x2="32" y2="14" stroke="#1a1a3a" strokeWidth="1.2" />
    <line x1="124" y1="18" x2="124" y2="14" stroke="#1a1a3a" strokeWidth="1.2" />
    <line x1="32" y1="14" x2="124" y2="14" stroke="#1a1a3a" strokeWidth="1.2" />

    {/* === MOORING ROPE at bow === */}
    <path d="M170,52 Q176,58 178,62" fill="none" stroke="#5a3a1a" strokeWidth="1.5" strokeLinecap="round" />

    {/* === Stern (back) detail === */}
    <path d="M4,52 L8,46 L12,52 Z" fill="#5a3a1a" />
  </svg>;


/* ─── Bamboo Bush (Bụi tre lớn) ─── */
const BambooBush = ({ scale = 1, style = {} }) => {
  const s = 200 * scale;
  const stalks = [
  { x: 18, h: 195, w: 7, lean: -2 },
  { x: 36, h: 178, w: 6.5, lean: -1 },
  { x: 56, h: 200, w: 8, lean: 0 },
  { x: 76, h: 185, w: 7, lean: 1 },
  { x: 96, h: 170, w: 6.5, lean: 2 },
  { x: 28, h: 165, w: 5.5, lean: -3 },
  { x: 88, h: 158, w: 5, lean: 3 }];

  return (
    <svg viewBox="0 0 120 210" overflow="visible" style={{ width: s * 0.57, height: s * 1.05, ...style }}>
      {stalks.map((b, i) => {
        const topY = 208 - b.h;
        const botX = b.x;
        const topX = b.x + b.lean;
        return (
          <g key={i}>
            <line x1={botX} y1="208" x2={topX} y2={topY} stroke="#4a8a3a" strokeWidth={b.w} strokeLinecap="round" />
            {/* Joint nodes */}
            {Array.from({ length: Math.floor(b.h / 24) }).map((_, j) => {
              const t = j / Math.floor(b.h / 24);
              const x = botX + (topX - botX) * t;
              const y = 208 - j * 24 - 14;
              return <line key={j} x1={x - b.w / 2 - 1} y1={y} x2={x + b.w / 2 + 1} y2={y} stroke="#3a7a2a" strokeWidth="1.5" />;
            })}
            {/* Leaves at top */}
            <path d={`M${topX},${topY + 5} Q${topX - 14},${topY - 2} ${topX - 22},${topY - 14}`} fill="none" stroke="#5a9a48" strokeWidth="2.5" strokeLinecap="round" />
            <path d={`M${topX},${topY + 5} Q${topX + 14},${topY - 2} ${topX + 22},${topY - 14}`} fill="none" stroke="#5a9a48" strokeWidth="2.5" strokeLinecap="round" />
            <path d={`M${topX - 5},${topY + 15} Q${topX - 18},${topY + 5} ${topX - 26},${topY - 2}`} fill="none" stroke="#6aaa58" strokeWidth="2" strokeLinecap="round" />
            <path d={`M${topX + 5},${topY + 15} Q${topX + 18},${topY + 5} ${topX + 26},${topY - 2}`} fill="none" stroke="#6aaa58" strokeWidth="2" strokeLinecap="round" />
          </g>);

      })}
      {/* Ground sprouts */}
      <path d="M10,205 Q5,195 8,185" fill="none" stroke="#5a9a48" strokeWidth="2" strokeLinecap="round" />
      <path d="M110,205 Q115,195 112,185" fill="none" stroke="#5a9a48" strokeWidth="2" strokeLinecap="round" />
    </svg>);

};


/* ─── Airplane (Codrops/Vietnam Airways paper-craft style) ─── */
const Airplane = ({ scale = 1, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 200 100" overflow="visible" style={{ width: 200 * scale, height: 100 * scale, ...style }}>
      <defs>
        <clipPath id={id}>
          <path d="M20,50 Q22,30 50,28 L160,28 Q190,30 196,46 Q198,58 190,68 Q170,72 50,72 Q22,70 20,50 Z" />
        </clipPath>
      </defs>
      {/* Main fuselage */}
      <path d="M20,50 Q22,30 50,28 L160,28 Q190,30 196,46 Q198,58 190,68 Q170,72 50,72 Q22,70 20,50 Z"
      fill="white" stroke="#2a2520" strokeWidth="3" strokeLinejoin="round" />
      {/* Blue accent — nose */}
      <path d="M20,50 Q22,30 50,28 L52,32 Q40,38 42,52 Q40,66 52,68 L50,72 Q22,70 20,50 Z"
      fill="#6ab4d8" stroke="none" />
      {/* Blue accent — bottom belly */}
      <path d="M50,68 Q120,76 190,68 Q170,72 50,72 Z" fill="#6ab4d8" stroke="none" />
      {/* Notebook lines through plane */}
      <NLines id={id} w={200} h={100} sp={5} />
      {/* Windows — 3 round */}
      <circle cx="78" cy="48" r="5" fill="white" stroke="#2a2520" strokeWidth="2.5" />
      <circle cx="100" cy="48" r="5" fill="white" stroke="#2a2520" strokeWidth="2.5" />
      <circle cx="122" cy="48" r="5" fill="white" stroke="#2a2520" strokeWidth="2.5" />
      {/* Cockpit window — bigger oval */}
      <ellipse cx="46" cy="44" rx="6" ry="4" fill="white" stroke="#2a2520" strokeWidth="2" />
      <ellipse cx="46" cy="44" rx="4" ry="2.5" fill="rgba(106,180,216,0.3)" />
      {/* Tail fin */}
      <path d="M165,28 L180,8 L195,28 L188,32 Z" fill="white" stroke="#2a2520" strokeWidth="3" strokeLinejoin="round" />
      <path d="M168,28 L180,12 L182,28 Z" fill="#6ab4d8" />
      {/* Wing — lower */}
      <path d="M90,68 L110,90 L150,90 L160,70" fill="white" stroke="#2a2520" strokeWidth="3" strokeLinejoin="round" />
      <path d="M110,90 L150,90 L155,82 L115,82 Z" fill="#6ab4d8" />
      {/* Airline text */}
      <text x="100" y="62" textAnchor="middle" fill="#6ab4d8" fontSize="8" fontWeight="bold" fontFamily="'Caveat',cursive">Vietnam Airways</text>
      {/* Drop logo on nose */}
      <path d="M32,48 Q30,42 32,38 Q34,42 32,48 Z" fill="white" stroke="#2a2520" strokeWidth="1.2" />
    </svg>);

};


/* ─── Vietnamese Kite (Diều) — diamond shape with tail + string ─── */
const Kite = ({ scale = 1, color = '#c83a2a', stringLength = 280, stringAngle = 35, style = {} }) => {
  const s = 70 * scale;
  // Calculate string endpoint based on angle (degrees from vertical down-right)
  const rad = stringAngle * Math.PI / 180;
  const stringEndX = 35 + Rsin(rad) * stringLength;
  const stringEndY = 60 + Rcos(rad) * stringLength;
  const accent = color === '#c83a2a' ? '#daa520' : color === '#2d8a4e' ? '#daa520' : '#c83a2a';
  const dark = color === '#c83a2a' ? '#8a1a0a' : color === '#2d8a4e' ? '#1a5a2a' : '#8a6a10';

  return (
    <svg viewBox={`0 0 ${Math.max(stringEndX + 20, 80)} ${Math.max(stringEndY + 20, 100)}`}
    overflow="visible"
    style={{ width: s + stringLength * scale * 0.7, height: (60 + stringLength) * scale, ...style }}>
      {/* String — long curved line from kite down to anchor */}
      <path d={`M35,60 Q${(35 + stringEndX) / 2 + 8},${(60 + stringEndY) / 2 - 5} ${stringEndX},${stringEndY}`}
      fill="none" stroke="#3a3530" strokeWidth="1.2" strokeLinecap="round" opacity="0.75" />

      {/* Long ribbon tail (3 bows) */}
      <path d="M35,60 Q33,76 36,90 Q39,104 34,118" fill="none" stroke={accent} strokeWidth="1.5" strokeLinecap="round" />
      <path d="M30,73 L40,71 L36,76 L40,80 L30,78 L34,75 Z" fill={color} stroke={dark} strokeWidth="1" />
      <path d="M31,92 L41,90 L37,95 L41,99 L31,97 L35,94 Z" fill={accent} stroke={dark} strokeWidth="1" />
      <path d="M29,111 L39,109 L35,114 L39,118 L29,116 L33,113 Z" fill={color} stroke={dark} strokeWidth="1" />

      {/* Diamond kite body — 4 colored triangles */}
      <polygon points="35,8 60,32 35,56 10,32" fill={color} stroke="#1a1a10" strokeWidth="2" strokeLinejoin="round" />
      {/* Cross sticks */}
      <line x1="35" y1="8" x2="35" y2="56" stroke="#1a1a10" strokeWidth="1.2" opacity="0.4" />
      <line x1="10" y1="32" x2="60" y2="32" stroke="#1a1a10" strokeWidth="1.2" opacity="0.4" />
      {/* 4 quarter colors */}
      <polygon points="35,8 60,32 35,32" fill={accent} stroke="none" opacity="0.75" />
      <polygon points="35,56 10,32 35,32" fill={accent} stroke="none" opacity="0.6" />
      {/* Center circle */}
      <circle cx="35" cy="32" r="4" fill={dark} stroke="#1a1a10" strokeWidth="1" />
      <circle cx="35" cy="32" r="2" fill={accent} />
      {/* Highlight */}
      <ellipse cx="30" cy="22" rx="4" ry="6" fill="white" opacity="0.18" />
    </svg>);

};


/* ─── Vietnamese Motorbike (Xe máy) — common Vietnamese vehicle ─── */
const Motorbike = ({ scale = 1, color = '#c83a2a', style = {} }) => {
  const s = 60 * scale;
  return (
    <svg viewBox="0 0 60 38" overflow="visible"
    style={{ width: s, height: s * 0.63, ...style }}>
      {/* Shadow */}
      <ellipse cx="30" cy="36" rx="22" ry="1.5" fill="rgba(0,0,0,0.25)" />
      {/* Wheels */}
      <circle cx="12" cy="30" r="6" fill="#1a1a1a" stroke="#3a3530" strokeWidth="1.5" />
      <circle cx="12" cy="30" r="2.5" fill="#3a3530" />
      <circle cx="48" cy="30" r="6" fill="#1a1a1a" stroke="#3a3530" strokeWidth="1.5" />
      <circle cx="48" cy="30" r="2.5" fill="#3a3530" />
      {/* Body */}
      <path d="M14,26 L22,20 L38,20 L46,26 Z" fill={color} stroke="#3a3530" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M22,20 L24,12 L34,12 L36,20 Z" fill={color} stroke="#3a3530" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Seat */}
      <ellipse cx="35" cy="18" rx="6" ry="1.5" fill="#1a1a1a" />
      {/* Handlebar */}
      <line x1="22" y1="14" x2="16" y2="8" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="8" x2="20" y2="6" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />
      <line x1="16" y1="8" x2="12" y2="6" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />
      {/* Headlight */}
      <circle cx="13" cy="14" r="3" fill="#f5dc70" stroke="#3a3530" strokeWidth="1" />
      <circle cx="13" cy="14" r="1.5" fill="#fff" opacity="0.7" />
      {/* Side mirror */}
      <circle cx="18" cy="4" r="1.5" fill="#3a3530" />
      {/* Exhaust */}
      <rect x="42" y="26" width="6" height="2" fill="#3a3530" stroke="#1a1a1a" strokeWidth="0.5" />
    </svg>);

};


/* ─── Car (Ô tô) — small sedan parked ─── */
const Car = ({ scale = 1, color = '#3a78a8', style = {} }) => {
  const s = 80 * scale;
  return (
    <svg viewBox="0 0 80 38" overflow="visible"
    style={{ width: s, height: s * 0.475, ...style }}>
      {/* Shadow */}
      <ellipse cx="40" cy="36" rx="32" ry="2" fill="rgba(0,0,0,0.25)" />
      {/* Wheels */}
      <circle cx="16" cy="30" r="5.5" fill="#1a1a1a" stroke="#3a3530" strokeWidth="1.5" />
      <circle cx="16" cy="30" r="2.5" fill="#888" />
      <circle cx="64" cy="30" r="5.5" fill="#1a1a1a" stroke="#3a3530" strokeWidth="1.5" />
      <circle cx="64" cy="30" r="2.5" fill="#888" />
      {/* Body bottom */}
      <path d="M4,28 L8,18 L18,12 L62,12 L72,18 L76,28 Z"
      fill={color} stroke="#3a3530" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Windows */}
      <path d="M22,12 L24,6 L40,6 L42,12 Z" fill="#a0c0d8" stroke="#3a3530" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M42,12 L44,6 L58,6 L60,12 Z" fill="#a0c0d8" stroke="#3a3530" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Window reflection */}
      <path d="M24,9 L28,8 L26,11 Z" fill="#fff" opacity="0.5" />
      <path d="M46,9 L50,8 L48,11 Z" fill="#fff" opacity="0.5" />
      {/* Door line */}
      <line x1="42" y1="12" x2="42" y2="28" stroke="#3a3530" strokeWidth="0.8" opacity="0.5" />
      {/* Headlights */}
      <ellipse cx="10" cy="22" rx="2" ry="1.5" fill="#f5dc70" stroke="#3a3530" strokeWidth="0.6" />
      <ellipse cx="70" cy="22" rx="2" ry="1.5" fill="#f06060" stroke="#3a3530" strokeWidth="0.6" />
      {/* Body highlight */}
      <line x1="10" y1="20" x2="70" y2="20" stroke="#fff" strokeWidth="0.5" opacity="0.4" />
    </svg>);

};


/* ─── Bánh Mì Cart (Xe Bánh Mì) — bread vendor with grandma ─── */
const BanhMiCart = ({ scale = 1, style = {} }) => {
  const s = 140 * scale;
  return (
    <svg viewBox="0 0 140 130" overflow="visible"
    style={{ width: s, height: s * 0.93, ...style }}>
      {/* Cart base */}
      <rect x="34" y="80" width="60" height="32" fill="#c83a2a" stroke="#5a1a10" strokeWidth="2" />
      {/* Top counter */}
      <rect x="30" y="74" width="68" height="8" fill="#f5e8d0" stroke="#5a3a1a" strokeWidth="1.5" />
      
      {/* Glass display case */}
      <rect x="64" y="50" width="34" height="28" fill="rgba(200,220,240,0.4)" stroke="#3a3530" strokeWidth="1.5" />
      {/* Bread inside */}
      <ellipse cx="72" cy="62" rx="5" ry="2.5" fill="#daa520" stroke="#7a5a10" strokeWidth="0.8" />
      <ellipse cx="82" cy="62" rx="5" ry="2.5" fill="#daa520" stroke="#7a5a10" strokeWidth="0.8" />
      <ellipse cx="92" cy="62" rx="5" ry="2.5" fill="#daa520" stroke="#7a5a10" strokeWidth="0.8" />
      <ellipse cx="78" cy="70" rx="5" ry="2.5" fill="#daa520" stroke="#7a5a10" strokeWidth="0.8" />
      <ellipse cx="88" cy="70" rx="5" ry="2.5" fill="#daa520" stroke="#7a5a10" strokeWidth="0.8" />
      
      {/* Sauces/bottles on top */}
      <rect x="36" y="64" width="3" height="12" fill="#c83a2a" stroke="#3a3530" strokeWidth="0.6" />
      <rect x="40" y="62" width="3" height="14" fill="#daa520" stroke="#3a3530" strokeWidth="0.6" />
      <rect x="44" y="65" width="3" height="11" fill="#3a3530" stroke="#1a1a10" strokeWidth="0.6" />
      
      {/* Cutting board with bread + ingredients on counter */}
      <rect x="34" y="72" width="22" height="3" fill="#8a6a3a" stroke="#3a2010" strokeWidth="0.6" />
      <ellipse cx="42" cy="69" rx="5" ry="2" fill="#daa520" stroke="#7a5a10" strokeWidth="0.8" />
      <ellipse cx="50" cy="70" rx="3" ry="1.5" fill="#7a3030" stroke="#3a1a10" strokeWidth="0.6" />
      
      {/* "BÁNH MÌ" sign */}
      <rect x="38" y="84" width="52" height="14" fill="#f5e8d0" stroke="#3a3530" strokeWidth="1" />
      <text x="64" y="95" fontFamily="serif" fontSize="10" fontWeight="bold" fill="#c83a2a" textAnchor="middle">BANH MI</text>
      <text x="64" y="103" fontFamily="serif" fontSize="6" fontStyle="italic" fill="#3a78a8" textAnchor="middle">Nguyen</text>
      
      {/* Cart wheels */}
      <circle cx="44" cy="116" r="6" fill="#1a1a10" stroke="#3a3530" strokeWidth="1.2" />
      <circle cx="44" cy="116" r="2" fill="#888" />
      <circle cx="86" cy="116" r="6" fill="#1a1a10" stroke="#3a3530" strokeWidth="1.2" />
      <circle cx="86" cy="116" r="2" fill="#888" />

      {/* Grandma vendor */}
      {/* Head */}
      <circle cx="18" cy="60" r="5" fill="#e8b888" stroke="#3a3530" strokeWidth="1" />
      {/* White hair bun */}
      <ellipse cx="18" cy="56" rx="5.5" ry="3" fill="#e8e0d0" stroke="#3a3530" strokeWidth="0.6" />
      <circle cx="18" cy="53" r="2" fill="#e8e0d0" stroke="#3a3530" strokeWidth="0.6" />
      {/* Body — red blouse */}
      <path d="M12,67 Q10,80 13,94 L23,94 Q26,80 24,67 Z" fill="#c83a2a" stroke="#5a1a10" strokeWidth="1.2" />
      {/* Arm reaching over counter */}
      <path d="M22,68 Q30,72 32,74" fill="none" stroke="#e8b888" strokeWidth="3" strokeLinecap="round" />
      {/* Other arm */}
      <path d="M14,68 Q10,76 11,82" fill="none" stroke="#e8b888" strokeWidth="3" strokeLinecap="round" />
      {/* Pants */}
      <rect x="13" y="92" width="5" height="14" fill="#7a5a3a" stroke="#3a2010" strokeWidth="0.8" />
      <rect x="18" y="92" width="5" height="14" fill="#7a5a3a" stroke="#3a2010" strokeWidth="0.8" />
      {/* Sandals */}
      <ellipse cx="15" cy="108" rx="3" ry="1.2" fill="#3a3530" />
      <ellipse cx="20" cy="108" rx="3" ry="1.2" fill="#3a3530" />

      {/* Stool nearby */}
      <rect x="100" y="115" width="8" height="6" fill="#c83a2a" stroke="#5a1a10" strokeWidth="0.6" />
      
      {/* Small dog sitting */}
      <ellipse cx="115" cy="118" rx="6" ry="3" fill="#daa520" stroke="#7a5a10" strokeWidth="1" />
      <circle cx="120" cy="115" r="2.5" fill="#daa520" stroke="#7a5a10" strokeWidth="1" />
      <path d="M118,113 L117,111 L119,112 Z" fill="#5a3a10" />
      <path d="M122,113 L123,111 L121,112 Z" fill="#5a3a10" />
      <circle cx="121" cy="115" r="0.5" fill="#000" />
      <line x1="109" y1="118" x2="107" y2="120" stroke="#daa520" strokeWidth="1.5" strokeLinecap="round" />

      {/* Label */}
      <text x="70" y="128" fontFamily="serif" fontSize="9" fontWeight="bold" fill="#7a5a3a" textAnchor="middle">BANH MI CART</text>
    </svg>);

};


/* ─── Xe Ôm (Motorbike Taxi) — driver resting on his motorbike ─── */
const XeOm = ({ scale = 1, style = {} }) => {
  const s = 130 * scale;
  return (
    <svg viewBox="0 0 130 130" overflow="visible"
    style={{ width: s, height: s, ...style }}>
      {/* Tree (background) */}
      <rect x="100" y="64" width="4" height="40" fill="#5a3a1a" />
      <ellipse cx="102" cy="50" rx="22" ry="20" fill="#5a9a48" stroke="#3a7028" strokeWidth="1.5" />
      <ellipse cx="92" cy="44" rx="8" ry="8" fill="#6aaa58" opacity="0.7" />
      <ellipse cx="112" cy="48" rx="10" ry="9" fill="#4a8a3a" opacity="0.7" />
      <ellipse cx="98" cy="56" rx="9" ry="8" fill="#6aaa58" opacity="0.6" />

      {/* Street lamp */}
      <line x1="22" y1="40" x2="22" y2="108" stroke="#3a3530" strokeWidth="1.5" />
      <path d="M22,40 Q22,36 18,36 L8,36" fill="none" stroke="#3a3530" strokeWidth="1.5" />
      <ellipse cx="6" cy="38" rx="4" ry="2.5" fill="#f5dc70" stroke="#3a3530" strokeWidth="0.8" />
      <ellipse cx="6" cy="38" rx="10" ry="5" fill="#f5dc70" opacity="0.2" />

      {/* Motorbike body */}
      <ellipse cx="65" cy="100" rx="32" ry="3" fill="rgba(0,0,0,0.3)" />
      {/* Wheels */}
      <circle cx="42" cy="96" r="10" fill="#1a1a10" stroke="#3a3530" strokeWidth="1.5" />
      <circle cx="42" cy="96" r="4" fill="#888" />
      <circle cx="42" cy="96" r="1.5" fill="#3a3530" />
      <circle cx="88" cy="96" r="10" fill="#1a1a10" stroke="#3a3530" strokeWidth="1.5" />
      <circle cx="88" cy="96" r="4" fill="#888" />
      <circle cx="88" cy="96" r="1.5" fill="#3a3530" />
      {/* Bike body — teal/green vintage Honda */}
      <path d="M44,92 L52,84 L78,84 L86,92 Z" fill="#3a8a8a" stroke="#1a4a4a" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M52,84 L54,72 L70,72 L72,84 Z" fill="#4a9a9a" stroke="#1a4a4a" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Seat */}
      <ellipse cx="63" cy="74" rx="11" ry="2" fill="#1a1a10" />
      {/* Handlebar */}
      <line x1="52" y1="76" x2="42" y2="68" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />
      <line x1="42" y1="68" x2="46" y2="64" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />
      <line x1="42" y1="68" x2="38" y2="64" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />
      {/* Headlight */}
      <circle cx="42" cy="78" r="4" fill="#f5dc70" stroke="#3a3530" strokeWidth="1" />
      <circle cx="42" cy="78" r="2" fill="#fff" opacity="0.7" />

      {/* DRIVER lying back on bike, relaxed */}
      {/* Legs stretched out forward */}
      <path d="M62,76 Q70,74 80,72" fill="none" stroke="#7a5a3a" strokeWidth="6" strokeLinecap="round" />
      <path d="M62,76 Q70,72 80,68" fill="none" stroke="#7a5a3a" strokeWidth="6" strokeLinecap="round" />
      {/* Shoes */}
      <ellipse cx="82" cy="68" rx="4" ry="2" fill="#3a3530" />
      <ellipse cx="82" cy="72" rx="4" ry="2" fill="#3a3530" />
      {/* Body — shirt */}
      <path d="M48,68 Q44,60 50,52 L66,52 Q68,60 64,68 Z" fill="#3a3530" stroke="#1a1a10" strokeWidth="1.2" />
      {/* Arm holding head */}
      <path d="M52,56 Q44,46 42,44" fill="none" stroke="#e8b888" strokeWidth="3" strokeLinecap="round" />
      {/* Head */}
      <circle cx="42" cy="46" r="5" fill="#e8b888" stroke="#3a3530" strokeWidth="1.2" />
      {/* Cap with brim */}
      <path d="M37,45 L37,42 L47,42 L47,45 Z" fill="#daa520" stroke="#3a3530" strokeWidth="1" />
      <ellipse cx="42" cy="42" rx="6" ry="1.5" fill="#daa520" stroke="#3a3530" strokeWidth="1" />
      {/* Eyes — relaxed, closed */}
      <path d="M40,46 Q41,45 42,46" fill="none" stroke="#3a3530" strokeWidth="0.6" strokeLinecap="round" />
      <path d="M43,46 Q44,45 45,46" fill="none" stroke="#3a3530" strokeWidth="0.6" strokeLinecap="round" />
      {/* Mouth */}
      <path d="M41,49 Q42,50 43,49" fill="none" stroke="#3a3530" strokeWidth="0.5" strokeLinecap="round" />
      {/* Mustache */}
      <path d="M40,48 Q42,48.5 44,48" fill="none" stroke="#3a2010" strokeWidth="0.6" strokeLinecap="round" />

      {/* Phone in other hand */}
      <rect x="50" y="58" width="6" height="10" fill="#1a1a2a" stroke="#3a3530" strokeWidth="0.8" />
      <rect x="51" y="59" width="4" height="6" fill="#3a78a8" opacity="0.7" />
      
      {/* Cat sitting nearby */}
      <ellipse cx="118" cy="100" rx="5" ry="2" fill="white" stroke="#3a3530" strokeWidth="0.8" />
      <circle cx="121" cy="97" r="2" fill="white" stroke="#3a3530" strokeWidth="0.8" />
      <path d="M120,95 L119,93 L121,94 Z" fill="#3a3530" />
      <path d="M122,95 L123,93 L121,94 Z" fill="#3a3530" />
      <path d="M114,98 Q110,96 113,93" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" />
      <path d="M114,98 Q110,96 113,93" fill="none" stroke="#3a3530" strokeWidth="0.4" />

      {/* Label */}
      <text x="65" y="125" fontFamily="serif" fontSize="9" fontWeight="bold" fill="#7a5a3a" textAnchor="middle">MOTORBIKE TAXI</text>
    </svg>);

};


/* ─── Bamboo Raft (Bè tre) — small traditional bamboo raft ─── */
const BambooRaft = ({ scale = 1, style = {} }) => {
  const s = 140 * scale;
  return (
    <svg viewBox="0 0 140 60" overflow="visible" style={{ width: s, height: s * 0.43, ...style }}>
      {/* Water ripples beneath */}
      <ellipse cx="70" cy="56" rx="55" ry="3" fill="rgba(255,255,255,0.55)" stroke="#88b0c8" strokeWidth="0.5" />
      <ellipse cx="40" cy="58" rx="20" ry="2" fill="rgba(255,255,255,0.5)" stroke="#88b0c8" strokeWidth="0.4" />
      <ellipse cx="100" cy="58" rx="18" ry="2" fill="rgba(255,255,255,0.5)" stroke="#88b0c8" strokeWidth="0.4" />

      {/* Raft body — 7 parallel bamboo poles lashed together */}
      <g>
        {[
        { y: 24, color: '#c8a868', shadow: '#7a5010' },
        { y: 30, color: '#daa520', shadow: '#7a5010' },
        { y: 36, color: '#c8a868', shadow: '#7a5010' },
        { y: 42, color: '#daa520', shadow: '#7a5010' },
        { y: 48, color: '#c8a868', shadow: '#7a5010' }].
        map((p, i) =>
        <g key={i}>
            <rect x="10" y={p.y} width="120" height="5" rx="2.5" fill={p.color} stroke={p.shadow} strokeWidth="1" />
            {/* Bamboo node joints */}
            <line x1="35" y1={p.y} x2="35" y2={p.y + 5} stroke={p.shadow} strokeWidth="0.7" opacity="0.7" />
            <line x1="62" y1={p.y} x2="62" y2={p.y + 5} stroke={p.shadow} strokeWidth="0.7" opacity="0.7" />
            <line x1="90" y1={p.y} x2="90" y2={p.y + 5} stroke={p.shadow} strokeWidth="0.7" opacity="0.7" />
            <line x1="115" y1={p.y} x2="115" y2={p.y + 5} stroke={p.shadow} strokeWidth="0.7" opacity="0.7" />
            {/* Highlight */}
            <line x1="12" y1={p.y + 1} x2="128" y2={p.y + 1} stroke="rgba(255,235,180,0.6)" strokeWidth="0.6" />
          </g>
        )}
      </g>

      {/* End caps — rope lashing binding bamboo poles together */}
      <g>
        {/* Left rope wrap */}
        <ellipse cx="14" cy="36" rx="4" ry="14" fill="#5a3a10" opacity="0.4" />
        <path d="M10,24 Q18,28 16,36 Q14,44 18,48" fill="none" stroke="#5a3a10" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M10,28 Q18,32 16,40 Q14,48 18,52" fill="none" stroke="#7a5010" strokeWidth="1.2" strokeLinecap="round" />
        {/* Right rope wrap */}
        <ellipse cx="126" cy="36" rx="4" ry="14" fill="#5a3a10" opacity="0.4" />
        <path d="M122,24 Q130,28 128,36 Q126,44 130,48" fill="none" stroke="#5a3a10" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M122,28 Q130,32 128,40 Q126,48 130,52" fill="none" stroke="#7a5010" strokeWidth="1.2" strokeLinecap="round" />
      </g>

      {/* Middle cross-lashing */}
      <line x1="68" y1="20" x2="68" y2="54" stroke="#5a3a10" strokeWidth="1.5" opacity="0.75" />
      <ellipse cx="70" cy="36" rx="4" ry="2" fill="#3a2a05" opacity="0.5" />

      {/* Standing pole (sào) — bamboo pole sticking up */}
      <line x1="92" y1="18" x2="98" y2="-12" stroke="#daa040" strokeWidth="2" strokeLinecap="round" />
      <line x1="92" y1="18" x2="98" y2="-12" stroke="#7a5010" strokeWidth="0.7" opacity="0.6" strokeLinecap="round" />
      <line x1="95" y1="0" x2="98" y2="0" stroke="#5a3a05" strokeWidth="0.7" />

      {/* Small cargo bundle — woven basket */}
      <ellipse cx="55" cy="22" rx="14" ry="5" fill="#7a5a2a" stroke="#3a2a05" strokeWidth="1.2" />
      <path d="M42,22 L42,18 Q42,14 55,14 Q68,14 68,18 L68,22 Z" fill="#8a6a3a" stroke="#3a2a05" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Basket weave */}
      {[44, 50, 56, 62].map((x) => <line key={x} x1={x} y1="14" x2={x} y2="22" stroke="#5a3a05" strokeWidth="0.4" opacity="0.6" />)}
      <line x1="42" y1="18" x2="68" y2="18" stroke="#5a3a05" strokeWidth="0.4" opacity="0.6" />
    </svg>);

};


/* ─── Partial Car Row — top half of cars visible, driving along bottom edge ─── */
const PartialCar = ({ scale = 1, color = '#c83a2a', label = null as string | null, style = {} }) => {
  const s = 90 * scale;
  return (
    <svg viewBox="0 0 90 28" overflow="visible" style={{ width: s, height: s * 0.31, ...style }}>
      {/* Car body — only top half shown (rounded top, flat bottom cut off) */}
      <path d="M5,28 L5,18 Q5,14 8,12 L24,8 Q28,6 34,5 L60,5 Q66,6 70,8 L82,12 Q85,14 85,18 L85,28 Z"
      fill={color} stroke="#1a1510" strokeWidth="1.8" strokeLinejoin="round" />
      {/* Roof shading */}
      <path d="M24,8 L60,5 L66,6 L28,8 Z" fill="#fff" opacity="0.18" />
      {/* Windshield + windows */}
      <path d="M27,11 L33,7 L57,7 L63,11 Z" fill="#1a3a5a" stroke="#1a1510" strokeWidth="1.2" strokeLinejoin="round" />
      <line x1="45" y1="7" x2="45" y2="11" stroke="#1a1510" strokeWidth="0.8" />
      {/* Window highlight */}
      <path d="M30,10 L34,8 L42,8" stroke="#aac8e0" strokeWidth="0.8" fill="none" opacity="0.7" />
      <path d="M48,8 L56,8 L60,10" stroke="#aac8e0" strokeWidth="0.8" fill="none" opacity="0.7" />
      {/* Side strip */}
      <rect x="5" y="18" width="80" height="1.5" fill="#1a1510" opacity="0.4" />
      {/* Door line */}
      <line x1="45" y1="12" x2="45" y2="28" stroke="#1a1510" strokeWidth="0.7" opacity="0.5" />
      {/* Front headlight glow (right side) */}
      <ellipse cx="83" cy="16" rx="2" ry="1.5" fill="#f5dc70" opacity="0.9" />
      <ellipse cx="83" cy="16" rx="3.5" ry="2.5" fill="#f5dc70" opacity="0.3" />
      {/* Tail light (left side) */}
      <ellipse cx="7" cy="16" rx="1.5" ry="1.2" fill="#e84030" opacity="0.95" />
      {/* Optional brand label (white text on door panel) */}
      {label &&
      <g>
          <text x="45" y="24.5" fontFamily="sans-serif" fontSize="4.8" fontWeight="bold"
        fill="#ffffff" textAnchor="middle" letterSpacing="0.2">{label}</text>
        </g>
      }
    </svg>);

};


/* ─── Saigon City Bus (Xe buýt thành phố — green w/ white pattern) ─── */
const SaigonBus = ({ scale = 1, style = {} }) => {
  const s = 160 * scale;
  return (
    <svg viewBox="0 0 160 50" overflow="visible" style={{ width: s, height: s * 0.31, ...style }}>
      {/* Bus body — green */}
      <path d="M5,48 L5,16 Q5,11 10,9 L20,7 L138,7 Q145,7 148,10 L154,16 L154,48 Z"
      fill="#2d8a4e" stroke="#1a3a2a" strokeWidth="2" strokeLinejoin="round" />
      {/* Top white roof strip */}
      <path d="M14,12 L138,12 Q142,12 144,14 L146,16 L14,16 L12,14 Z"
      fill="#f0f5ee" stroke="#1a3a2a" strokeWidth="1" />
      {/* White diagonal pattern stripes on body */}
      <path d="M30,48 L42,16 L48,16 L36,48 Z" fill="#f0f5ee" opacity="0.92" />
      <path d="M60,48 L72,16 L78,16 L66,48 Z" fill="#f0f5ee" opacity="0.92" />
      <path d="M90,48 L102,16 L108,16 L96,48 Z" fill="#f0f5ee" opacity="0.92" />
      <path d="M120,48 L132,16 L138,16 L126,48 Z" fill="#f0f5ee" opacity="0.92" />
      {/* Windows — long row */}
      <rect x="14" y="18" width="20" height="14" rx="1" fill="#1a3a5a" stroke="#1a3a2a" strokeWidth="1.2" />
      <rect x="48" y="18" width="20" height="14" rx="1" fill="#1a3a5a" stroke="#1a3a2a" strokeWidth="1.2" />
      <rect x="78" y="18" width="20" height="14" rx="1" fill="#1a3a5a" stroke="#1a3a2a" strokeWidth="1.2" />
      <rect x="108" y="18" width="20" height="14" rx="1" fill="#1a3a5a" stroke="#1a3a2a" strokeWidth="1.2" />
      {/* Window highlights */}
      <path d="M17,21 L22,21" stroke="#aac8e0" strokeWidth="0.8" opacity="0.7" />
      <path d="M51,21 L56,21" stroke="#aac8e0" strokeWidth="0.8" opacity="0.7" />
      <path d="M81,21 L86,21" stroke="#aac8e0" strokeWidth="0.8" opacity="0.7" />
      <path d="M111,21 L116,21" stroke="#aac8e0" strokeWidth="0.8" opacity="0.7" />
      {/* Front windshield (right side) */}
      <path d="M134,18 L144,18 L148,28 L134,28 Z" fill="#1a3a5a" stroke="#1a3a2a" strokeWidth="1.2" />
      <line x1="138" y1="20" x2="146" y2="20" stroke="#aac8e0" strokeWidth="0.7" opacity="0.6" />
      {/* Door */}
      <rect x="36" y="34" width="10" height="14" rx="0.5" fill="#1a3a2a" stroke="#0a1a10" strokeWidth="0.8" />
      <line x1="41" y1="34" x2="41" y2="48" stroke="#0a1a10" strokeWidth="0.6" />
      {/* Bus number panel (white box with route #) */}
      <rect x="100" y="9" width="20" height="6" rx="0.6" fill="#f0f5ee" stroke="#1a3a2a" strokeWidth="0.8" />
      <text x="110" y="14" fontFamily="sans-serif" fontSize="4.5" fontWeight="bold" fill="#2d8a4e" textAnchor="middle">D4</text>
      {/* Headlight */}
      <ellipse cx="151" cy="34" rx="2.5" ry="2" fill="#f5dc70" stroke="#1a3a2a" strokeWidth="0.6" />
      <ellipse cx="151" cy="34" rx="4" ry="3" fill="#f5dc70" opacity="0.3" />
      {/* Tail light */}
      <ellipse cx="8" cy="34" rx="2" ry="1.5" fill="#e84030" stroke="#1a3a2a" strokeWidth="0.5" />
      {/* Bottom dark band */}
      <rect x="5" y="44" width="149" height="4" fill="#1a3a2a" opacity="0.5" />
      {/* Side strip */}
      <line x1="5" y1="38" x2="154" y2="38" stroke="#1a3a2a" strokeWidth="0.6" opacity="0.4" />
    </svg>);

};


/* ─── Jungle Bush (Bụi cây nhỏ — for ground layer) ─── */
const JungleBush = ({ scale = 1, variant = 0, style = {} }) => {
  const s = 50 * scale;
  const colors = ['#3a7a3a', '#4a8a4a', '#5a9a48'];
  const c = colors[variant % 3];
  return (
    <svg viewBox="0 0 50 30" overflow="visible" style={{ width: s, height: s * 0.6, ...style }}>
      <ellipse cx="25" cy="22" rx="22" ry="8" fill={c} stroke="#2a5a2a" strokeWidth="1.5" />
      <ellipse cx="14" cy="18" rx="10" ry="6" fill={c} stroke="#2a5a2a" strokeWidth="1.2" />
      <ellipse cx="36" cy="18" rx="11" ry="6" fill={c} stroke="#2a5a2a" strokeWidth="1.2" />
      <ellipse cx="25" cy="14" rx="9" ry="5" fill="#5a9a48" stroke="#2a5a2a" strokeWidth="1" />
      {/* Few sprigs on top */}
      <path d="M20,12 L18,7" stroke="#3a7a2a" strokeWidth="0.8" strokeLinecap="round" />
      <path d="M28,11 L30,6" stroke="#3a7a2a" strokeWidth="0.8" strokeLinecap="round" />
      <ellipse cx="18" cy="6" rx="1.5" ry="2" fill="#5a9a48" />
      <ellipse cx="30" cy="5" rx="1.5" ry="2" fill="#5a9a48" />
    </svg>);

};


/* ─── Cable Car System (Hệ thống cáp treo) — sagging cable with moving cabins ─── */
const CableCarSystem = ({ scale = 1, noPylons = false, tallPillars = false, pillarBottom = 400, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  const s = 800 * scale;
  // When tallPillars enabled, expand viewBox to include pillars going DOWN to water
  const vbHeight = tallPillars ? pillarBottom + 50 : 200;
  return (
    <svg viewBox={`0 0 800 ${vbHeight}`} overflow="visible" style={{ width: s, height: s * vbHeight / 800, ...style }}>
      <defs>
        <filter id="cable-shadow">
          <feDropShadow dx="0" dy="2" stdDeviation="1" floodColor="#000" floodOpacity="0.25" />
        </filter>
      </defs>

      {/* === Support pylons (3 modes: noPylons=hidden, tallPillars=industrial water pillars, default=short pylons) === */}
      {!noPylons && !tallPillars &&
      <g>
          <g filter="url(#cable-shadow)">
            <rect x="35" y="30" width="6" height="60" fill="#5a4a3a" stroke="#3a2a18" strokeWidth="1.5" />
            <polygon points="32,30 38,18 44,30" fill="#7a6a48" stroke="#3a2a18" strokeWidth="1.5" />
            <line x1="30" y1="34" x2="46" y2="34" stroke="#3a2a18" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="38" y1="20" x2="38" y2="34" stroke="#3a2a18" strokeWidth="1.5" />
          </g>
          <g filter="url(#cable-shadow)">
            <rect x="755" y="80" width="6" height="60" fill="#5a4a3a" stroke="#3a2a18" strokeWidth="1.5" />
            <polygon points="752,80 758,68 764,80" fill="#7a6a48" stroke="#3a2a18" strokeWidth="1.5" />
            <line x1="750" y1="84" x2="766" y2="84" stroke="#3a2a18" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="758" y1="70" x2="758" y2="84" stroke="#3a2a18" strokeWidth="1.5" />
          </g>
        </g>
      }

      {/* === TALL WATER PILLARS (industrial gray steel, extending from cable endpoint DOWN to water) === */}
      {tallPillars && [{ cx: 38 }, { cx: 758 }].map((p, i) => {
        const topY = 28; // Cable endpoint Y
        const baseY = pillarBottom; // Water surface Y
        const pw = 56; // Pillar width
        const cx = p.cx;
        return (
          <g key={'tp' + i}>
            {/* Top shoulder/platform (where cable attaches) */}
            <path d={`M${cx - pw / 2 + 5},${topY + 15} L${cx - pw / 2 + 10},${topY} L${cx + pw / 2 - 10},${topY} L${cx + pw / 2 - 5},${topY + 15} L${cx + pw / 2 - 8},${topY + 25} L${cx - pw / 2 + 8},${topY + 25} Z`}
            fill={`url(#pillar-grad-${id})`} stroke="#2a2a2a" strokeWidth="2" strokeLinejoin="round" />
            {/* Top horizontal arm */}
            <rect x={cx - pw / 2 + 8} y={topY + 7} width={pw - 16} height="6" fill="#6a6a6a" stroke="#2a2a2a" strokeWidth="1.5" />
            {/* Cable attachment hook */}
            <circle cx={cx} cy={topY} r="3" fill="#daa520" stroke="#7a5010" strokeWidth="1" />
            <circle cx={cx} cy={topY} r="1.5" fill="#3a2a18" />

            {/* Main column (slim, tapered) */}
            <path d={`M${cx - pw / 2 + 14},${topY + 25} L${cx - pw / 2 + 18},${baseY - 25} L${cx + pw / 2 - 18},${baseY - 25} L${cx + pw / 2 - 14},${topY + 25} Z`}
            fill={`url(#pillar-grad-${id})`} stroke="#2a2a2a" strokeWidth="2" strokeLinejoin="round" />
            {/* Highlight band */}
            <path d={`M${cx - pw / 2 + 16},${topY + 25} L${cx - pw / 2 + 20},${baseY - 25}`} fill="none" stroke="#bababa" strokeWidth="1.5" opacity="0.6" />
            {/* Shadow band */}
            <path d={`M${cx + pw / 2 - 16},${topY + 25} L${cx + pw / 2 - 20},${baseY - 25}`} fill="none" stroke="#3a3a3a" strokeWidth="1.5" opacity="0.7" />

            {/* X-bracing inside */}
            {Array.from({ length: Math.floor((baseY - topY - 80) / 40) }).map((_, j) => {
              const y1 = topY + 35 + j * 40;
              const y2 = y1 + 35;
              return (
                <g key={j} stroke="#3a3a3a" strokeWidth="1" opacity="0.7">
                  <line x1={cx - 8} y1={y1} x2={cx + 8} y2={y2} />
                  <line x1={cx + 8} y1={y1} x2={cx - 8} y2={y2} />
                  <line x1={cx - 8} y1={y1} x2={cx + 8} y2={y1} />
                </g>);

            })}

            {/* Base platform (wider, in water) */}
            <path d={`M${cx - pw / 2 + 10},${baseY - 25} L${cx - pw / 2 + 18},${baseY - 25} L${cx - pw / 2 + 18},${baseY - 8} L${cx - pw / 2 + 10},${baseY - 8} Z`}
            fill="#7a7a7a" stroke="#2a2a2a" strokeWidth="1.5" />
            <path d={`M${cx + pw / 2 - 18},${baseY - 25} L${cx + pw / 2 - 10},${baseY - 25} L${cx + pw / 2 - 10},${baseY - 8} L${cx + pw / 2 - 18},${baseY - 8} Z`}
            fill="#7a7a7a" stroke="#2a2a2a" strokeWidth="1.5" />
            <rect x={cx - pw / 2 + 10} y={baseY - 25} width={pw - 20} height="4" fill="#5a5a5a" stroke="#2a2a2a" strokeWidth="1" />

            {/* Green algae at waterline */}
            <ellipse cx={cx} cy={baseY - 8} rx={pw / 2 - 8} ry="3" fill="#3a7a3a" opacity="0.6" />

            {/* Water splash ripple */}
            <ellipse cx={cx} cy={baseY - 4} rx={pw / 2 - 4} ry="3" fill="#5a98c8" opacity="0.55" />
            <ellipse cx={cx} cy={baseY - 4} rx={pw / 2 + 2} ry="4" fill="none" stroke="#a8d8e8" strokeWidth="1.5" opacity="0.65" />
          </g>);

      })}

      {/* Pillar gradient (for tallPillars mode) */}
      {tallPillars &&
      <defs>
          <linearGradient id={`pillar-grad-${id}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#5a5a5a" />
            <stop offset="50%" stopColor="#9a9a9a" />
            <stop offset="100%" stopColor="#5a5a5a" />
          </linearGradient>
        </defs>
      }

      {/* === MAIN CABLE — symmetric sagging catenary (both endpoints at same height for natural pillar connection) === */}
      {/* Outer thicker shadow */}
      <path d="M 38,28 Q 400,140 758,28"
      fill="none" stroke="#1a1a1a" strokeWidth="3.5" strokeLinecap="round" />
      {/* Inner cable highlight */}
      <path d="M 38,28 Q 400,140 758,28"
      fill="none" stroke="#444" strokeWidth="1.8" strokeLinecap="round" />

      {/* Secondary support cable (slightly above) */}
      <path d="M 38,24 Q 400,130 758,24"
      fill="none" stroke="#2a2a2a" strokeWidth="1.5" strokeLinecap="round" opacity="0.65" />

      {/* === CABLE CARS / CABINS moving along the cable === */}
      {/* Use motion path animation following the curve */}
      <defs>
        <path id={`cable-path-1-${id}`} d="M 38,28 Q 400,140 758,28" fill="none" />
        <path id={`cable-path-2-${id}`} d="M 758,28 Q 400,140 38,28" fill="none" />
      </defs>

      {/* === CABIN 1 — red, traveling left to right === */}
      <g>
        <animateMotion dur="22s" repeatCount="indefinite" rotate="auto">
          <mpath href={`#cable-path-1-${id}`} />
        </animateMotion>
        {/* Hanger */}
        <line x1="0" y1="0" x2="0" y2="8" stroke="#1a1a1a" strokeWidth="2" />
        <circle cx="0" cy="0" r="2.5" fill="#5a5a5a" stroke="#1a1a1a" strokeWidth="1" />
        {/* Cabin body — red */}
        <rect x="-12" y="8" width="24" height="16" rx="3" fill="#c83030" stroke="#5a1010" strokeWidth="1.5" />
        {/* Window */}
        <rect x="-9" y="11" width="18" height="7" rx="1" fill="#88c8d8" stroke="#5a1010" strokeWidth="0.8" />
        {/* Glass divider */}
        <line x1="0" y1="11" x2="0" y2="18" stroke="#5a1010" strokeWidth="0.5" />
        {/* Bottom rail */}
        <rect x="-12" y="22" width="24" height="2" fill="#3a3530" />
        {/* Roof highlight */}
        <ellipse cx="0" cy="10" rx="8" ry="1.2" fill="#e85050" opacity="0.6" />
        {/* Logo dot */}
        <circle cx="0" cy="14" r="0.8" fill="#fff" />
      </g>

      {/* === CABIN 2 — yellow, traveling right to left (opposite direction) === */}
      <g>
        <animateMotion dur="22s" repeatCount="indefinite" rotate="auto">
          <mpath href={`#cable-path-2-${id}`} />
        </animateMotion>
        <line x1="0" y1="0" x2="0" y2="8" stroke="#1a1a1a" strokeWidth="2" />
        <circle cx="0" cy="0" r="2.5" fill="#5a5a5a" stroke="#1a1a1a" strokeWidth="1" />
        <rect x="-12" y="8" width="24" height="16" rx="3" fill="#daa520" stroke="#7a5010" strokeWidth="1.5" />
        <rect x="-9" y="11" width="18" height="7" rx="1" fill="#88c8d8" stroke="#7a5010" strokeWidth="0.8" />
        <line x1="0" y1="11" x2="0" y2="18" stroke="#7a5010" strokeWidth="0.5" />
        <rect x="-12" y="22" width="24" height="2" fill="#3a3530" />
        <ellipse cx="0" cy="10" rx="8" ry="1.2" fill="#f0c040" opacity="0.6" />
        <circle cx="0" cy="14" r="0.8" fill="#5a1010" />
      </g>

      {/* === CABIN 3 — blue, with delay (1/3 cycle offset) === */}
      <g>
        <animateMotion dur="22s" begin="-7.3s" repeatCount="indefinite" rotate="auto">
          <mpath href={`#cable-path-1-${id}`} />
        </animateMotion>
        <line x1="0" y1="0" x2="0" y2="8" stroke="#1a1a1a" strokeWidth="2" />
        <circle cx="0" cy="0" r="2.5" fill="#5a5a5a" stroke="#1a1a1a" strokeWidth="1" />
        <rect x="-12" y="8" width="24" height="16" rx="3" fill="#2a78c8" stroke="#1a4080" strokeWidth="1.5" />
        <rect x="-9" y="11" width="18" height="7" rx="1" fill="#a8e0e8" stroke="#1a4080" strokeWidth="0.8" />
        <line x1="0" y1="11" x2="0" y2="18" stroke="#1a4080" strokeWidth="0.5" />
        <rect x="-12" y="22" width="24" height="2" fill="#3a3530" />
        <ellipse cx="0" cy="10" rx="8" ry="1.2" fill="#4a98e8" opacity="0.6" />
        <circle cx="0" cy="14" r="0.8" fill="#fff" />
      </g>

      {/* === CABIN 4 — green, with delay (2/3 cycle offset) === */}
      <g>
        <animateMotion dur="22s" begin="-14.6s" repeatCount="indefinite" rotate="auto">
          <mpath href={`#cable-path-2-${id}`} />
        </animateMotion>
        <line x1="0" y1="0" x2="0" y2="8" stroke="#1a1a1a" strokeWidth="2" />
        <circle cx="0" cy="0" r="2.5" fill="#5a5a5a" stroke="#1a1a1a" strokeWidth="1" />
        <rect x="-12" y="8" width="24" height="16" rx="3" fill="#2d8a4e" stroke="#1a5a2a" strokeWidth="1.5" />
        <rect x="-9" y="11" width="18" height="7" rx="1" fill="#a8e0a8" stroke="#1a5a2a" strokeWidth="0.8" />
        <line x1="0" y1="11" x2="0" y2="18" stroke="#1a5a2a" strokeWidth="0.5" />
        <rect x="-12" y="22" width="24" height="2" fill="#3a3530" />
        <ellipse cx="0" cy="10" rx="8" ry="1.2" fill="#5aaa6e" opacity="0.6" />
        <circle cx="0" cy="14" r="0.8" fill="#fff" />
      </g>
    </svg>);

};

export { Sampan, BambooBush, Airplane, Kite, Motorbike, Car, BanhMiCart, XeOm, BambooRaft, PartialCar, SaigonBus, JungleBush, CableCarSystem };
