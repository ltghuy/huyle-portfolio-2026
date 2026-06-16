// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rcos = (x) => Math.round(Math.cos(x) * 1e6) / 1e6;
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;


/* ─── Notebook line overlay (clips to parent shape) ─── */
const NLines = ({ id, w, h, sp = 5 }) =>
<g clipPath={`url(#${id})`} opacity="0.14">
    {Array.from({ length: Math.ceil(h / sp) }).map((_, i) =>
  <line key={i} x1="0" y1={i * sp} x2={w} y2={i * sp} stroke="#8a9ab0" strokeWidth="0.8" />
  )}
  </g>;


/* ─── Cloud with notebook lines ─── */
const Cloud = ({ scale = 1, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 120 55" style={{ width: 120 * scale, height: 55 * scale, ...style }}>
      <defs><clipPath id={id}><path d="M18,44 C4,44 2,35 6,28 C2,20 12,11 24,14 C22,3 36,-1 48,4 C54,-2 64,-1 70,5 C76,-1 90,1 92,13 C100,10 110,18 106,28 C114,28 115,40 106,44 Z" /></clipPath></defs>
      <path d="M18,44 C4,44 2,35 6,28 C2,20 12,11 24,14 C22,3 36,-1 48,4 C54,-2 64,-1 70,5 C76,-1 90,1 92,13 C100,10 110,18 106,28 C114,28 115,40 106,44 Z"
      fill="white" stroke="#555" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round" />
      <NLines id={id} w={120} h={55} sp={5} />
    </svg>);

};


/* ─── Sun with notebook lines + cute face ─── */
const Sun = ({ scale = 1, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 100 100" style={{ width: 100 * scale, height: 100 * scale, ...style }}>
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
        const r = a * Math.PI / 180;
        return <line key={i} x1={50 + 28 * Rcos(r)} y1={50 + 28 * Rsin(r)} x2={50 + 42 * Rcos(r)} y2={50 + 42 * Rsin(r)} stroke="#e0b830" strokeWidth="4" strokeLinecap="round" />;
      })}
      <circle cx="50" cy="50" r="24" fill="#f5dc6a" stroke="#555" strokeWidth="2.5" />
      <defs><clipPath id={id}><circle cx="50" cy="50" r="23" /></clipPath></defs>
      <NLines id={id} w={100} h={100} sp={4.5} />
      <circle cx="42" cy="47" r="3" fill="#555" /><circle cx="58" cy="47" r="3" fill="#555" />
      <path d="M43,56 Q50,63 57,56" fill="none" stroke="#555" strokeWidth="2.2" strokeLinecap="round" />
    </svg>);

};


/* ═══ CULTURAL ELEMENTS ═══ */
const NonLa = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 50 35" style={{ width: 50 * scale, height: 35 * scale, ...style }}>
    <polygon points="25,2 4,30 46,30" fill="#e8dcc0" stroke="#555" strokeWidth="2" strokeLinejoin="round" />
    {[10, 15, 20, 25].map((y) => <line key={y} x1={25 - (y - 2) * 0.7} y1={y} x2={25 + (y - 2) * 0.7} y2={y} stroke="#c8b890" strokeWidth="0.8" opacity="0.6" />)}
    <ellipse cx="25" cy="30" rx="21" ry="3" fill="none" stroke="#555" strokeWidth="1.5" />
    <path d="M12,32 Q6,36 4,34" fill="none" stroke="#8a7a5a" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M38,32 Q44,36 46,34" fill="none" stroke="#8a7a5a" strokeWidth="1.2" strokeLinecap="round" />
  </svg>;


const PhoBowl = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 50 42" style={{ width: 50 * scale, height: 42 * scale, ...style }}>
    <path d="M16,10 Q18,4 16,0" fill="none" stroke="#aaa" strokeWidth="1.3" strokeLinecap="round" opacity="0.5"><animate attributeName="d" values="M16,10 Q18,4 16,0;M16,10 Q14,4 16,0;M16,10 Q18,4 16,0" dur="2s" repeatCount="indefinite" /></path>
    <path d="M25,8 Q27,2 25,-1" fill="none" stroke="#aaa" strokeWidth="1.3" strokeLinecap="round" opacity="0.5"><animate attributeName="d" values="M25,8 Q27,2 25,-1;M25,8 Q23,2 25,-1;M25,8 Q27,2 25,-1" dur="2.5s" repeatCount="indefinite" /></path>
    <path d="M34,10 Q36,4 34,0" fill="none" stroke="#aaa" strokeWidth="1.3" strokeLinecap="round" opacity="0.5"><animate attributeName="d" values="M34,10 Q36,4 34,0;M34,10 Q32,4 34,0;M34,10 Q36,4 34,0" dur="2.2s" repeatCount="indefinite" /></path>
    <path d="M4,16 Q4,36 25,38 Q46,36 46,16 Z" fill="white" stroke="#555" strokeWidth="2.5" strokeLinejoin="round" />
    <path d="M4,16 L46,16" stroke="#555" strokeWidth="2.5" strokeLinecap="round" />
    <ellipse cx="25" cy="18" rx="18" ry="4" fill="#d4a860" opacity="0.5" />
    <circle cx="15" cy="16" r="3" fill="#5a9a3a" opacity="0.6" /><circle cx="30" cy="15" r="2.5" fill="#4a8a2a" opacity="0.6" />
    <line x1="35" y1="6" x2="42" y2="20" stroke="#8a6a3a" strokeWidth="1.8" strokeLinecap="round" />
    <line x1="38" y1="6" x2="44" y2="18" stroke="#8a6a3a" strokeWidth="1.8" strokeLinecap="round" />
  </svg>;


const CaPhe = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 28 42" style={{ width: 28 * scale, height: 42 * scale, ...style }}>
    <rect x="6" y="1" width="16" height="8" rx="1" fill="#888" stroke="#555" strokeWidth="1.5" />
    <rect x="8" y="0" width="12" height="3" rx="1" fill="#999" stroke="#555" strokeWidth="1" />
    <path d="M5,10 L7,38 Q7,40 14,40 Q21,40 21,38 L23,10 Z" fill="rgba(200,180,140,0.3)" stroke="#555" strokeWidth="2" />
    <path d="M7.5,30 L8,38 Q8,39 14,39 Q20,39 20,38 L20.5,30 Z" fill="#f0e8d0" opacity="0.8" />
    <path d="M6.5,18 L7.5,30 L20.5,30 L21.5,18 Z" fill="#6a3a1a" opacity="0.7" />
    <rect x="10" y="14" width="5" height="4" rx="1" fill="rgba(255,255,255,0.5)" stroke="#ccc" strokeWidth="0.5" />
  </svg>;


const Star = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 20 20" style={{ width: 18 * scale, height: 18 * scale, ...style }}>
    <polygon points="10,1 12.5,7.5 19,8 14,13 15.5,19.5 10,16 4.5,19.5 6,13 1,8 7.5,7.5" fill="#f5dc6a" stroke="#555" strokeWidth="1.5" strokeLinejoin="round" />
  </svg>;


const Laptop = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 60 45" style={{ width: 65 * scale, height: 49 * scale, ...style }}>
    <rect x="8" y="2" width="44" height="28" rx="2" fill="#2a2a3a" stroke="#555" strokeWidth="2.5" />
    <rect x="11" y="5" width="38" height="22" rx="1" fill="#1a3a4a" />
    <line x1="14" y1="10" x2="28" y2="10" stroke="#6aaa58" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="14" y1="14" x2="36" y2="14" stroke="#a0a8d8" strokeWidth="1.5" strokeLinecap="round" />
    <line x1="18" y1="18" x2="32" y2="18" stroke="#e8a870" strokeWidth="1.5" strokeLinecap="round" />
    <path d="M4,32 L8,30 L52,30 L56,32 L60,38 Q60,40 58,40 L2,40 Q0,40 0,38 Z" fill="#bbb" stroke="#555" strokeWidth="2" />
  </svg>;


const StickyNote = ({ color = 'note-gold', rotation = -2, children, style = {} }) =>
<div className={`sticky-note ${color}`} style={{ transform: `rotate(${rotation}deg)`, ...style }}>
    <div className="tape"></div>{children}
  </div>;


const ColorHeader = ({ text }) => {
  const c = ['c-vn-red', 'c-vn-gold', 'c-jade', 'c-blue', 'c-brown', 'c-vn-red'];
  return <div className="section-label">{text.split('').map((ch, i) => <span key={i} className={ch === ' ' ? '' : c[i % c.length]}>{ch}</span>)}</div>;
};


/* ─── Rain — localized rain showers from dark cloud ─── */
const RainShower = ({ width = 400, height = 220, style = {} }) => {
  // Generate raindrops with random positions/timing
  const drops = Array.from({ length: 36 }, (_, i) => ({
    x: 20 + i * 11 % (width - 40) + i % 3 * 4,
    delay: i * 0.08 % 1.4,
    dur: 0.9 + i % 5 * 0.12,
    len: 8 + i % 3 * 3
  }));
  return (
    <svg viewBox={`0 0 ${width} ${height}`} overflow="visible"
    style={{ width, height, ...style }}>
      {/* Dark rain cloud */}
      <g>
        <path d="M40,55 C20,55 14,42 22,32 C18,20 32,8 50,12 C48,2 70,-4 86,4 C95,-2 110,0 116,8 C124,2 144,6 146,20 C156,16 172,28 166,40 C176,42 178,56 166,58 L46,58 Z"
        fill="#6a7080" stroke="#3a3540" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
        transform="translate(20, 0)" />
        <path d="M40,55 C20,55 14,42 22,32 C18,20 32,8 50,12 C48,2 70,-4 86,4 C95,-2 110,0 116,8 C124,2 144,6 146,20 C156,16 172,28 166,40 C176,42 178,56 166,58 L46,58 Z"
        fill="#888fa0" opacity="0.5"
        transform="translate(20, 0)" />
        {/* Second cloud overlapping for fuller coverage */}
        <path d="M40,55 C20,55 14,42 22,32 C18,20 32,8 50,12 C48,2 70,-4 86,4 C95,-2 110,0 116,8 C124,2 144,6 146,20 C156,16 172,28 166,40 C176,42 178,56 166,58 L46,58 Z"
        fill="#6a7080" stroke="#3a3540" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"
        transform="translate(180, 10) scale(0.85)" />
      </g>
      {/* Falling raindrops */}
      <g>
        {drops.map((d, i) =>
        <line key={i} x1={d.x} y1="0" x2={d.x - 2} y2={d.len}
        stroke="#5a8a9a" strokeWidth="1.8" strokeLinecap="round" opacity="0.7">
            <animateTransform attributeName="transform" type="translate"
          values={`0,${50};0,${height + 10}`}
          dur={`${d.dur}s`} begin={`${d.delay}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;0.75;0.75;0"
          dur={`${d.dur}s`} begin={`${d.delay}s`} repeatCount="indefinite" />
          </line>
        )}
      </g>
    </svg>);

};


/* ─── Vietnamese Village Backdrop (Cảnh làng quê Việt Nam nhìn từ xa) ─── */
const VietnameseVillageBackdrop = ({ scale = 1, style = {} }) => {
  const s = 600 * scale;
  return (
    <svg viewBox="0 0 600 180" overflow="visible" style={{ width: s, height: s * 0.3, ...style }}>
      {/* === Distant mountain layers (3 layers for depth) === */}
      {/* Far mountains - bluish */}
      <path d="M0,80 L40,40 L90,55 L140,35 L200,50 L250,30 L310,48 L370,32 L430,52 L490,38 L540,55 L600,40 L600,180 L0,180 Z"
      fill="#7a9aba" opacity="0.55" stroke="none" />
      {/* Mid mountains - darker blue-green */}
      <path d="M0,95 L50,65 L100,80 L160,60 L220,75 L280,55 L340,72 L400,58 L460,75 L520,65 L600,80 L600,180 L0,180 Z"
      fill="#5a7a8a" opacity="0.65" stroke="none" />
      {/* Near hills - green-blue */}
      <path d="M0,110 L60,90 L120,105 L180,85 L240,100 L300,80 L360,98 L420,82 L480,98 L540,90 L600,105 L600,180 L0,180 Z"
      fill="#4a7a6a" opacity="0.75" stroke="none" />

      {/* === EXPANDED TERRACED RICE FIELDS (cánh đồng lúa chín vàng đan xen) === */}
      {/* Layer A — large golden patch (back) */}
      <path d="M0,115 Q60,108 130,116 Q210,122 290,114 Q380,118 460,112 Q530,116 600,114 L600,128 L0,128 Z"
      fill="#e8b830" opacity="0.85" stroke="#a07810" strokeWidth="0.5" />
      {/* Layer A texture — tiny vertical rice strokes */}
      {Array.from({ length: 60 }).map((_, i) =>
      <line key={'rA-' + i} x1={i * 10 + 4} y1="118" x2={i * 10 + 4} y2="125"
      stroke="#a07810" strokeWidth="0.35" opacity="0.5" />
      )}

      {/* Layer B — green strip (terraced contrast between golden layers) */}
      <path d="M0,128 Q70,124 140,130 Q220,134 300,126 Q380,130 460,124 Q530,128 600,126 L600,136 L0,136 Z"
      fill="#7aaa3a" opacity="0.75" stroke="#5a8a1a" strokeWidth="0.5" />
      {/* Subtle dividers on Layer B */}
      <line x1="0" y1="128" x2="600" y2="128" stroke="#3a6a08" strokeWidth="0.3" opacity="0.4" />

      {/* Layer C — BIG golden ripe rice patch (foreground) — most prominent */}
      <path d="M0,136 Q80,131 160,138 Q240,142 320,134 Q400,138 480,132 Q540,138 600,135 L600,150 L0,150 Z"
      fill="#daa520" opacity="0.92" stroke="#8a6018" strokeWidth="0.5" />
      {/* Layer C rich texture */}
      {Array.from({ length: 75 }).map((_, i) =>
      <line key={'rC-' + i} x1={i * 8 + 3} y1="139" x2={i * 8 + 3} y2="148"
      stroke="#8a6018" strokeWidth="0.35" opacity="0.55" />
      )}

      {/* Layer D — DEEPER golden front strip */}
      <path d="M0,148 Q90,144 180,150 Q260,154 350,146 Q430,150 510,144 Q560,148 600,146 L600,158 L0,158 Z"
      fill="#c89018" opacity="0.95" stroke="#6a4818" strokeWidth="0.5" />
      {Array.from({ length: 80 }).map((_, i) =>
      <line key={'rD-' + i} x1={i * 7.5 + 3} y1="151" x2={i * 7.5 + 3} y2="156"
      stroke="#6a4818" strokeWidth="0.3" opacity="0.55" />
      )}

      {/* Field divider paths (đường bờ ruộng) — earthy thin lines */}
      <path d="M30,128 Q80,135 130,148" fill="none" stroke="#6a4a18" strokeWidth="1" opacity="0.4" />
      <path d="M200,128 Q250,138 280,150" fill="none" stroke="#6a4a18" strokeWidth="1" opacity="0.4" />
      <path d="M380,128 Q420,138 450,150" fill="none" stroke="#6a4a18" strokeWidth="1" opacity="0.4" />
      <path d="M520,128 Q550,140 580,152" fill="none" stroke="#6a4a18" strokeWidth="1" opacity="0.4" />

      {/* Small green field strips here and there */}
      <ellipse cx="80" cy="143" rx="22" ry="3" fill="#6aaa3a" opacity="0.6" />
      <ellipse cx="240" cy="142" rx="20" ry="3" fill="#6aaa3a" opacity="0.6" />
      <ellipse cx="420" cy="143" rx="22" ry="3" fill="#6aaa3a" opacity="0.6" />

      {/* === HAYSTACKS (đống rơm vàng) scattered on golden fields === */}
      {[55, 175, 295, 415, 535].map((x, i) =>
      <g key={'hay-' + i}>
          <ellipse cx={x} cy="145" rx="6" ry="4" fill="#daa520" stroke="#7a5818" strokeWidth="0.6" />
          <ellipse cx={x} cy="143" rx="5" ry="3.5" fill="#e8b830" stroke="#7a5818" strokeWidth="0.4" />
          <ellipse cx={x} cy="141" rx="3.5" ry="2.5" fill="#f0c040" stroke="#7a5818" strokeWidth="0.3" />
          {/* Pointy top */}
          <path d={`M${x},139 L${x - 2},141 L${x + 2},141 Z`} fill="#daa520" stroke="#7a5818" strokeWidth="0.4" />
        </g>
      )}

      {/* === Small village cluster (left side) === */}
      {/* House 1 */}
      <rect x="60" y="105" width="12" height="9" fill="#e8e0c8" stroke="#5a3a18" strokeWidth="0.4" />
      <polygon points="58,105 66,99 74,105" fill="#a85030" stroke="#5a1a10" strokeWidth="0.4" />
      {/* House 2 - bigger */}
      <rect x="75" y="103" width="16" height="11" fill="#e8e0c8" stroke="#5a3a18" strokeWidth="0.4" />
      <polygon points="73,103 83,96 93,103" fill="#a85030" stroke="#5a1a10" strokeWidth="0.4" />
      <rect x="80" y="108" width="2" height="4" fill="#5a3a18" />
      {/* House 3 */}
      <rect x="94" y="106" width="10" height="8" fill="#e8e0c8" stroke="#5a3a18" strokeWidth="0.4" />
      <polygon points="92,106 99,101 106,106" fill="#a85030" stroke="#5a1a10" strokeWidth="0.4" />
      {/* House 4 - small */}
      <rect x="108" y="107" width="8" height="7" fill="#e8e0c8" stroke="#5a3a18" strokeWidth="0.4" />
      <polygon points="106,107 112,103 118,107" fill="#a85030" stroke="#5a1a10" strokeWidth="0.4" />

      {/* Trees behind/around houses */}
      <ellipse cx="56" cy="105" rx="4" ry="6" fill="#3a7a3a" />
      <ellipse cx="120" cy="107" rx="3" ry="5" fill="#4a8a4a" />
      <ellipse cx="128" cy="105" rx="4" ry="6" fill="#3a7a3a" />

      {/* === Distant village (right side) === */}
      <rect x="430" y="108" width="10" height="7" fill="#e8e0c8" stroke="#5a3a18" strokeWidth="0.3" opacity="0.85" />
      <polygon points="428,108 435,103 442,108" fill="#a85030" stroke="#5a1a10" strokeWidth="0.3" opacity="0.85" />
      <rect x="444" y="109" width="8" height="6" fill="#e8e0c8" stroke="#5a3a18" strokeWidth="0.3" opacity="0.85" />
      <polygon points="442,109 448,105 454,109" fill="#a85030" stroke="#5a1a10" strokeWidth="0.3" opacity="0.85" />

      {/* === Dirt road winding through === */}
      <path d="M130,140 Q190,135 250,138 Q320,142 380,140 Q440,138 480,142"
      fill="none" stroke="#c8a878" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
      <path d="M130,140 Q190,135 250,138 Q320,142 380,140 Q440,138 480,142"
      fill="none" stroke="#a88858" strokeWidth="1" strokeLinecap="round" opacity="0.5" />

      {/* === Tiny grazing buffalo silhouettes === */}
      <g opacity="0.7">
        <ellipse cx="170" cy="130" rx="3" ry="1.5" fill="#3a3530" />
        <rect x="168" y="130" width="0.6" height="2" fill="#3a3530" />
        <rect x="172" y="130" width="0.6" height="2" fill="#3a3530" />

        <ellipse cx="200" cy="132" rx="2.5" ry="1.2" fill="#3a3530" />
        <rect x="198" y="132" width="0.5" height="1.5" fill="#3a3530" />
        <rect x="202" y="132" width="0.5" height="1.5" fill="#3a3530" />

        <ellipse cx="260" cy="130" rx="3" ry="1.5" fill="#3a3530" />
        <rect x="258" y="130" width="0.6" height="2" fill="#3a3530" />
        <rect x="262" y="130" width="0.6" height="2" fill="#3a3530" />
      </g>

      {/* === Green hill clusters with bushes on right === */}
      <g>
        <ellipse cx="510" cy="125" rx="32" ry="14" fill="#4a8a4a" opacity="0.85" />
        <ellipse cx="560" cy="128" rx="38" ry="16" fill="#3a7a3a" opacity="0.85" />
        {/* Tree clusters */}
        <ellipse cx="495" cy="118" rx="6" ry="9" fill="#3a7a3a" />
        <ellipse cx="540" cy="116" rx="7" ry="11" fill="#2a6a2a" />
        <ellipse cx="580" cy="118" rx="6" ry="9" fill="#3a7a3a" />
        {/* Tall pointy cypress-style */}
        <polygon points="505,122 502,108 508,108" fill="#2a6a2a" />
        <polygon points="555,120 552,106 558,106" fill="#3a7a3a" />
      </g>

      {/* === Small trees in foreground === */}
      <g>
        <ellipse cx="320" cy="135" rx="5" ry="7" fill="#3a7a3a" />
        <ellipse cx="350" cy="138" rx="4" ry="6" fill="#4a8a4a" />
      </g>
    </svg>);

};

export { NLines, Cloud, Sun, NonLa, PhoBowl, CaPhe, Star, Laptop, StickyNote, ColorHeader, RainShower, VietnameseVillageBackdrop };
