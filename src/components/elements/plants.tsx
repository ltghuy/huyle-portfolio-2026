// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rcos = (x) => Math.round(Math.cos(x) * 1e6) / 1e6;
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

const Lotus = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 60 50" style={{ width: 60 * scale, height: 50 * scale, ...style }}>
    <ellipse cx="30" cy="42" rx="22" ry="6" fill="#4a8a4a" stroke="#3a6a3a" strokeWidth="1.5" opacity="0.8" />
    <ellipse cx="30" cy="26" rx="5" ry="14" fill="#f0b0c0" stroke="#c88898" strokeWidth="1.5" transform="rotate(-15,30,26)" />
    <ellipse cx="30" cy="26" rx="5" ry="14" fill="#f0b0c0" stroke="#c88898" strokeWidth="1.5" transform="rotate(15,30,26)" />
    <ellipse cx="22" cy="28" rx="4.5" ry="12" fill="#f4c0d0" stroke="#c88898" strokeWidth="1.5" transform="rotate(-30,22,28)" />
    <ellipse cx="38" cy="28" rx="4.5" ry="12" fill="#f4c0d0" stroke="#c88898" strokeWidth="1.5" transform="rotate(30,38,28)" />
    <ellipse cx="16" cy="32" rx="4" ry="10" fill="#f8d0d8" stroke="#c88898" strokeWidth="1.2" transform="rotate(-45,16,32)" />
    <ellipse cx="44" cy="32" rx="4" ry="10" fill="#f8d0d8" stroke="#c88898" strokeWidth="1.2" transform="rotate(45,44,32)" />
    <circle cx="30" cy="28" r="5" fill="#f5dc6a" stroke="#c8a830" strokeWidth="1.2" />
  </svg>;


const Bamboo = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 35 120" style={{ width: 35 * scale * 0.29, height: 120 * scale, ...style }}>
    <line x1="14" y1="5" x2="14" y2="118" stroke="#4a8a3a" strokeWidth="5" strokeLinecap="round" />
    {[20, 40, 60, 80, 100].map((y) => <React.Fragment key={y}><line x1="10" y1={y} x2="18" y2={y} stroke="#3a7a2a" strokeWidth="1.5" /></React.Fragment>)}
    <path d="M14,18 Q6,10 2,4" fill="none" stroke="#5a9a48" strokeWidth="2" strokeLinecap="round" />
    <path d="M14,18 Q20,8 28,2" fill="none" stroke="#5a9a48" strokeWidth="2" strokeLinecap="round" />
    <path d="M14,38 Q4,30 0,24" fill="none" stroke="#6aaa58" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M14,58 Q22,50 30,46" fill="none" stroke="#5a9a48" strokeWidth="1.8" strokeLinecap="round" />
  </svg>;


const CoconutTree = ({ scale = 1, style = {} }) =>
<svg viewBox="0 0 70 130" style={{ width: 70 * scale * 0.54, height: 130 * scale, ...style }}>
    <path d="M36,50 Q34,70 35,95 Q35,115 36,128" fill="none" stroke="#7a6232" strokeWidth="6" strokeLinecap="round" />
    <path d="M36,50 Q34,60 33,80" fill="none" stroke="#6a5222" strokeWidth="4" strokeLinecap="round" />
    <path d="M36,48 Q50,30 68,26" fill="none" stroke="#3a7a28" strokeWidth="3" strokeLinecap="round" />
    <path d="M36,48 Q20,28 2,28" fill="none" stroke="#3a7a28" strokeWidth="3" strokeLinecap="round" />
    <path d="M36,48 Q46,22 58,10" fill="none" stroke="#4a8a38" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M36,48 Q26,20 14,12" fill="none" stroke="#4a8a38" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M36,48 Q38,24 40,6" fill="none" stroke="#5a9a48" strokeWidth="2.5" strokeLinecap="round" />
    <circle cx="34" cy="52" r="4" fill="#6a5222" stroke="#555" strokeWidth="1.5" />
    <circle cx="40" cy="50" r="3.5" fill="#6a5222" stroke="#555" strokeWidth="1.5" />
  </svg>;


const GrassTuft = ({ scale = 1, variant = 0, style = {} }) => {
  const f = ['#4a8a38', '#3a7a28', '#5a9a48'][variant % 3];
  return <svg viewBox="0 0 24 20" style={{ width: 28 * scale, height: 23 * scale, ...style }}>
    <path d="M6,20 Q5,10 3,4" fill="none" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M12,20 Q12,8 12,2" fill="none" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
    <path d="M18,20 Q19,10 21,5" fill="none" stroke={f} strokeWidth="2.5" strokeLinecap="round" />
  </svg>;
};

const Flower = ({ scale = 1, color = '#e8a0a0', style = {} }) =>
<svg viewBox="0 0 20 28" style={{ width: 20 * scale, height: 28 * scale, ...style }}>
    <line x1="10" y1="14" x2="10" y2="28" stroke="#4a7a2a" strokeWidth="2" strokeLinecap="round" />
    {[0, 72, 144, 216, 288].map((a, i) => {const r = a * Math.PI / 180;return <circle key={i} cx={10 + 5 * Rcos(r)} cy={9 + 5 * Rsin(r)} r="3.5" fill={color} stroke="#555" strokeWidth="1" />;})}
    <circle cx="10" cy="9" r="3" fill="#f5dc6a" stroke="#555" strokeWidth="1" />
  </svg>;


/* ─── Mai Tree (Cây Mai Vàng) ─── */
const MaiTree = ({ scale = 1, style = {} }) => {
  const s = 110 * scale;
  return (
    <svg viewBox="0 0 100 110" style={{ width: s * 0.91, height: s, ...style }}>
      <path d="M50,108 Q48,80 45,60 Q42,45 38,35" fill="none" stroke="#6a4a2a" strokeWidth="5" strokeLinecap="round" />
      <path d="M50,108 Q52,75 55,55 Q58,40 65,30" fill="none" stroke="#6a4a2a" strokeWidth="4" strokeLinecap="round" />
      <path d="M45,60 Q35,50 28,45" fill="none" stroke="#7a5a3a" strokeWidth="3" strokeLinecap="round" />
      <path d="M55,55 Q65,45 75,40" fill="none" stroke="#7a5a3a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M38,35 Q30,28 22,25" fill="none" stroke="#7a5a3a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M65,30 Q72,22 78,18" fill="none" stroke="#7a5a3a" strokeWidth="2" strokeLinecap="round" />
      {[[22, 23, 5], [35, 18, 6], [50, 12, 5.5], [65, 16, 5], [78, 18, 4.5], [28, 42, 4], [42, 28, 5], [58, 26, 4.5], [72, 35, 4], [38, 10, 4.5], [18, 32, 3.5], [80, 30, 3]].map(([cx, cy, r], i) =>
      <circle key={'f' + i} cx={cx} cy={cy} r={r} fill="#f0c830" stroke="#daa520" strokeWidth="1.2" />
      )}
      {[[22, 23], [35, 18], [50, 12], [65, 16], [42, 28], [58, 26]].map(([cx, cy], i) =>
      <circle key={'c' + i} cx={cx} cy={cy} r="1.5" fill="#c83a2a" />
      )}
      {[[26, 20], [48, 8], [62, 12], [32, 36], [70, 28]].map(([cx, cy], i) =>
      <ellipse key={'l' + i} cx={cx} cy={cy} rx="3" ry="5" fill="#5a9a3a" opacity="0.7" transform={"rotate(" + (-20 + i * 15) + "," + cx + "," + cy + ")"} />
      )}
    </svg>);

};


/* ─── Dao Tree (Cây Đào Hồng) ─── */
const DaoTree = ({ scale = 1, style = {} }) => {
  const s = 110 * scale;
  return (
    <svg viewBox="0 0 70 110" style={{ width: s * 0.64, height: s, ...style }}>
      <path d="M22,98 L20,108 L50,108 L48,98 Z" fill="#88b8d0" stroke="#555" strokeWidth="1.5" />
      <ellipse cx="35" cy="98" rx="16" ry="3" fill="#88b8d0" stroke="#555" strokeWidth="1.5" />
      <path d="M35,98 Q30,75 28,60 Q25,45 30,32" fill="none" stroke="#5a3a1a" strokeWidth="4" strokeLinecap="round" />
      <path d="M28,60 Q22,50 18,42" fill="none" stroke="#6a4a2a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30,45 Q38,35 45,28" fill="none" stroke="#6a4a2a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30,32 Q25,22 20,18" fill="none" stroke="#6a4a2a" strokeWidth="2" strokeLinecap="round" />
      <path d="M30,32 Q35,20 40,15" fill="none" stroke="#6a4a2a" strokeWidth="2" strokeLinecap="round" />
      {[[18, 40, 4], [25, 28, 4.5], [32, 18, 4], [42, 14, 3.5], [20, 16, 3.5], [45, 25, 4], [15, 48, 3], [38, 32, 3.5], [48, 30, 3]].map(([cx, cy, r], i) =>
      <circle key={i} cx={cx} cy={cy} r={r} fill={i % 2 === 0 ? '#f0a0b0' : '#e88898'} stroke="#c87888" strokeWidth="1" />
      )}
      <circle cx="52" cy="55" r="2" fill="#f0b0c0" opacity="0.6" />
      <circle cx="56" cy="70" r="1.5" fill="#f0b0c0" opacity="0.5" />
      <circle cx="10" cy="58" r="2" fill="#f0b0c0" opacity="0.4" />
    </svg>);

};


/* ─── Broad Green Tree (Cây xanh tán rộng) ─── */
const BroadTree = ({ scale = 1, style = {} }) => {
  const s = 100 * scale;
  return (
    <svg viewBox="0 0 100 100" style={{ width: s, height: s, ...style }}>
      <rect x="42" y="58" width="16" height="40" rx="3" fill="#6a4a2a" stroke="#555" strokeWidth="2" />
      <ellipse cx="50" cy="38" rx="42" ry="32" fill="#4a8a3a" stroke="#555" strokeWidth="2" />
      <ellipse cx="28" cy="46" rx="20" ry="16" fill="#5a9a48" stroke="none" />
      <ellipse cx="72" cy="46" rx="20" ry="16" fill="#5a9a48" stroke="none" />
      <ellipse cx="50" cy="32" rx="30" ry="22" fill="#4a8a3a" stroke="none" />
    </svg>);

};


/* ─── Haystack (Đống rơm vàng) ─── */
const Haystack = ({ scale = 1, style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 100 120" overflow="visible" style={{ width: 100 * scale, height: 120 * scale, ...style }}>
      <defs>
        <clipPath id={id}>
          <path d="M8,115 Q4,55 22,28 Q50,4 78,28 Q96,55 92,115 Z" />
        </clipPath>
      </defs>
      {/* Main haystack body — TALLER */}
      <path d="M8,115 Q4,55 22,28 Q50,4 78,28 Q96,55 92,115 Z"
      fill="#e8b830" stroke="#5a3a10" strokeWidth="3" strokeLinejoin="round" />
      {/* Lighter highlight on left side */}
      <path d="M12,110 Q10,60 24,34 Q50,18 70,30 Q40,26 24,58 Q14,90 14,112 Z"
      fill="#f5d050" opacity="0.65" />

      {/* === MULTIPLE TIERED LAYERS (like real bound haystack) === */}
      <g clipPath={`url(#${id})`}>
        {/* Layer 1 — top tier band */}
        <path d="M0,32 Q50,38 100,32 Q50,42 0,36 Z" fill="#c89018" opacity="0.55" />
        <path d="M0,32 Q50,38 100,32" fill="none" stroke="#5a3a10" strokeWidth="1.2" opacity="0.6" />

        {/* Layer 2 */}
        <path d="M0,52 Q50,58 100,52 Q50,62 0,56 Z" fill="#c89018" opacity="0.5" />
        <path d="M0,52 Q50,58 100,52" fill="none" stroke="#5a3a10" strokeWidth="1.2" opacity="0.6" />

        {/* Layer 3 — mid */}
        <path d="M0,72 Q50,78 100,72 Q50,82 0,76 Z" fill="#c89018" opacity="0.5" />
        <path d="M0,72 Q50,78 100,72" fill="none" stroke="#5a3a10" strokeWidth="1.2" opacity="0.6" />

        {/* Layer 4 */}
        <path d="M0,92 Q50,98 100,92 Q50,102 0,96 Z" fill="#c89018" opacity="0.5" />
        <path d="M0,92 Q50,98 100,92" fill="none" stroke="#5a3a10" strokeWidth="1.2" opacity="0.6" />

        {/* Rope/string ties across each tier */}
        <path d="M0,30 Q50,34 100,30" fill="none" stroke="#5a3a10" strokeWidth="0.8" opacity="0.4" strokeDasharray="2,1.5" />
        <path d="M0,50 Q50,54 100,50" fill="none" stroke="#5a3a10" strokeWidth="0.8" opacity="0.4" strokeDasharray="2,1.5" />
        <path d="M0,70 Q50,74 100,70" fill="none" stroke="#5a3a10" strokeWidth="0.8" opacity="0.4" strokeDasharray="2,1.5" />
        <path d="M0,90 Q50,94 100,90" fill="none" stroke="#5a3a10" strokeWidth="0.8" opacity="0.4" strokeDasharray="2,1.5" />

        {/* Straw strands texture across layers */}
        <g stroke="#a07810" strokeWidth="0.9" strokeLinecap="round" fill="none" opacity="0.75">
          {/* Top tier */}
          <path d="M28,16 L26,24" />
          <path d="M36,12 L34,20" />
          <path d="M44,10 L42,18" />
          <path d="M52,10 L54,18" />
          <path d="M60,12 L62,20" />
          <path d="M68,16 L70,24" />
          {/* Tier 1-2 */}
          <path d="M22,42 L20,50" />
          <path d="M34,46 L32,54" />
          <path d="M48,44 L46,52" />
          <path d="M62,46 L64,54" />
          <path d="M76,44 L78,52" />
          {/* Tier 2-3 */}
          <path d="M18,62 L16,70" />
          <path d="M30,66 L28,74" />
          <path d="M44,64 L42,72" />
          <path d="M56,66 L58,74" />
          <path d="M70,64 L72,72" />
          <path d="M84,62 L86,70" />
          {/* Tier 3-4 */}
          <path d="M16,82 L14,90" />
          <path d="M30,86 L28,94" />
          <path d="M46,84 L44,92" />
          <path d="M60,86 L62,94" />
          <path d="M74,84 L76,92" />
          <path d="M88,82 L90,90" />
          {/* Bottom tier */}
          <path d="M14,102 L12,110" />
          <path d="M28,106 L26,114" />
          <path d="M44,104 L42,112" />
          <path d="M58,106 L60,114" />
          <path d="M74,104 L76,112" />
          <path d="M88,102 L90,110" />
        </g>
      </g>

      {/* Loose straws around base */}
      <line x1="2" y1="115" x2="0" y2="118" stroke="#a07810" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="5" y1="114" x2="2" y2="116" stroke="#a07810" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="7" y1="113" x2="3" y2="115" stroke="#a07810" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="95" y1="115" x2="100" y2="117" stroke="#a07810" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="93" y1="114" x2="98" y2="116" stroke="#a07810" strokeWidth="1.8" strokeLinecap="round" />
      <line x1="91" y1="113" x2="95" y2="115" stroke="#a07810" strokeWidth="1.5" strokeLinecap="round" />
    </svg>);

};


/* ─── Ancient Tree (Cây cổ thụ lớn) ─── */
const AncientTree = ({ scale = 1, style = {} }) => {
  const s = 180 * scale;
  return (
    <svg viewBox="0 0 160 220" overflow="visible" style={{ width: 160 * scale, height: 220 * scale, ...style }}>
      {/* === Massive gnarled trunk === */}
      <path d="M70,215 L62,180 Q58,150 60,120 Q62,90 70,70 L90,70 Q98,90 100,120 Q102,150 98,180 L90,215 Z"
      fill="#5a3a1a" stroke="#2a1010" strokeWidth="2.5" strokeLinejoin="round" />
      {/* Trunk texture lines */}
      <path d="M68,200 Q70,160 72,120 Q74,90 78,75" fill="none" stroke="#3a2010" strokeWidth="1" opacity="0.6" />
      <path d="M88,200 Q86,160 84,120 Q82,90 80,75" fill="none" stroke="#3a2010" strokeWidth="1" opacity="0.6" />
      <path d="M75,180 Q77,140 80,100" fill="none" stroke="#3a2010" strokeWidth="0.8" opacity="0.5" />
      {/* Root flares at base */}
      <path d="M62,210 Q55,213 50,218 L80,218 Z" fill="#5a3a1a" stroke="#2a1010" strokeWidth="2" />
      <path d="M98,210 Q105,213 110,218 L80,218 Z" fill="#5a3a1a" stroke="#2a1010" strokeWidth="2" />

      {/* === Branches === */}
      <path d="M70,90 Q55,80 40,70 Q30,60 20,55" fill="none" stroke="#5a3a1a" strokeWidth="6" strokeLinecap="round" />
      <path d="M90,90 Q105,80 120,70 Q130,60 140,55" fill="none" stroke="#5a3a1a" strokeWidth="6" strokeLinecap="round" />
      <path d="M75,70 Q70,55 65,40 Q60,28 55,18" fill="none" stroke="#5a3a1a" strokeWidth="5" strokeLinecap="round" />
      <path d="M85,70 Q90,55 95,40 Q100,28 105,18" fill="none" stroke="#5a3a1a" strokeWidth="5" strokeLinecap="round" />
      {/* Smaller branches */}
      <path d="M40,70 Q30,55 25,45" fill="none" stroke="#5a3a1a" strokeWidth="3" strokeLinecap="round" />
      <path d="M120,70 Q130,55 135,45" fill="none" stroke="#5a3a1a" strokeWidth="3" strokeLinecap="round" />

      {/* === Massive canopy (multiple overlapping foliage clusters) === */}
      <ellipse cx="80" cy="35" rx="55" ry="38" fill="#3a7a28" stroke="#2a5a18" strokeWidth="2.5" />
      <ellipse cx="35" cy="55" rx="32" ry="26" fill="#4a8a38" stroke="#2a5a18" strokeWidth="2" />
      <ellipse cx="125" cy="55" rx="32" ry="26" fill="#4a8a38" stroke="#2a5a18" strokeWidth="2" />
      <ellipse cx="80" cy="20" rx="45" ry="22" fill="#5a9a48" stroke="none" />
      <ellipse cx="55" cy="45" rx="22" ry="15" fill="#5a9a48" stroke="none" opacity="0.85" />
      <ellipse cx="105" cy="45" rx="22" ry="15" fill="#5a9a48" stroke="none" opacity="0.85" />
      {/* Highlight on canopy */}
      <ellipse cx="65" cy="18" rx="22" ry="8" fill="#6aaa58" opacity="0.7" />
      <ellipse cx="95" cy="18" rx="22" ry="8" fill="#6aaa58" opacity="0.5" />

      {/* === Hanging vines === */}
      <path d="M25,50 Q23,75 26,95" fill="none" stroke="#4a8a3a" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <path d="M135,50 Q137,75 134,95" fill="none" stroke="#4a8a3a" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
      <path d="M55,60 Q53,80 56,95" fill="none" stroke="#4a8a3a" strokeWidth="1.2" strokeLinecap="round" opacity="0.6" />
      {/* Vine leaves */}
      <ellipse cx="25" cy="80" rx="2.5" ry="4" fill="#5a9a48" opacity="0.8" />
      <ellipse cx="135" cy="80" rx="2.5" ry="4" fill="#5a9a48" opacity="0.8" />

      {/* === Tree hollow/knot === */}
      <ellipse cx="80" cy="140" rx="6" ry="9" fill="#2a1010" stroke="#1a0808" strokeWidth="1.2" />
      <ellipse cx="80" cy="138" rx="3" ry="5" fill="#1a0808" />
    </svg>);

};


/* ─── Banana Tree (Cây chuối) — Vietnamese countryside staple ─── */
const BananaTree = ({ scale = 1, style = {} }) => {
  const s = 130 * scale;
  return (
    <svg viewBox="0 0 80 130" overflow="visible" style={{ width: s * 0.62, height: s, ...style }}>
      {/* Trunk — segmented banana trunk */}
      <path d="M37,128 Q35,90 36,58 Q37,40 38,28" fill="none" stroke="#7a6a3a" strokeWidth="7" strokeLinecap="round" />
      <path d="M37,128 Q35,90 36,58 Q37,40 38,28" fill="none" stroke="#9a8a4a" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
      {/* Trunk rings (banana characteristic) */}
      {[50, 70, 90, 110].map((y) =>
      <ellipse key={y} cx={37 + (y - 90) * 0.05} cy={y} rx="3.5" ry="1" fill="#5a4a1a" opacity="0.6" />
      )}
      {/* === BIG BANANA LEAVES === */}
      {/* Upper leaves spreading out */}
      <path d="M38,28 Q60,18 72,8 Q70,16 64,22 Q56,30 50,26 Z" fill="#3a7a28" stroke="#1a5a18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M55,15 L66,11" stroke="#1a5a18" strokeWidth="0.7" opacity="0.5" />
      <path d="M55,17 L65,15" stroke="#1a5a18" strokeWidth="0.7" opacity="0.5" />

      <path d="M38,28 Q18,18 4,10 Q8,18 16,24 Q24,32 30,26 Z" fill="#3a7a28" stroke="#1a5a18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M22,15 L10,12" stroke="#1a5a18" strokeWidth="0.7" opacity="0.5" />

      <path d="M38,30 Q56,38 72,40 Q60,46 50,42 Z" fill="#4a8a38" stroke="#1a5a18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M48,38 L66,40" stroke="#1a5a18" strokeWidth="0.7" opacity="0.5" />

      <path d="M38,30 Q22,38 6,38 Q18,46 28,42 Z" fill="#4a8a38" stroke="#1a5a18" strokeWidth="2" strokeLinejoin="round" />
      <path d="M28,38 L12,38" stroke="#1a5a18" strokeWidth="0.7" opacity="0.5" />

      {/* Center upright leaves */}
      <path d="M38,28 Q42,12 44,2 Q40,12 36,16 Z" fill="#5a9a48" stroke="#1a5a18" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M38,28 Q34,12 30,4 Q34,14 36,18 Z" fill="#5a9a48" stroke="#1a5a18" strokeWidth="1.8" strokeLinejoin="round" />

      {/* Banana bunch hanging */}
      <ellipse cx="40" cy="36" rx="3" ry="2" fill="#8a6a3a" stroke="#5a3a10" strokeWidth="1" />
      {[[36, 42], [38, 44], [40, 45], [42, 44], [44, 43]].map(([cx, cy], i) =>
      <path key={i} d={`M${cx - 1.5},${cy} Q${cx},${cy + 5} ${cx + 1.5},${cy}`} fill="#e8c850" stroke="#a08018" strokeWidth="0.8" />
      )}
    </svg>);

};


/* ─── Fruit Tree (Cây ăn trái — mango/orange with hanging fruits) ─── */
const FruitTree = ({ scale = 1, fruitColor = '#f0a040', style = {} }) => {
  const s = 140 * scale;
  return (
    <svg viewBox="0 0 100 140" overflow="visible"
    style={{ width: s * 0.71, height: s, ...style }}>
      {/* Trunk */}
      <path d="M48,138 Q47,110 49,85 Q51,70 53,55" fill="none" stroke="#6a4a2a" strokeWidth="7" strokeLinecap="round" />
      <path d="M48,138 Q47,110 49,85 Q51,70 53,55" fill="none" stroke="#8a6a4a" strokeWidth="3" strokeLinecap="round" opacity="0.4" />
      {/* Branches */}
      <path d="M49,85 Q35,75 25,68" fill="none" stroke="#6a4a2a" strokeWidth="4" strokeLinecap="round" />
      <path d="M51,70 Q65,62 75,55" fill="none" stroke="#6a4a2a" strokeWidth="4" strokeLinecap="round" />
      <path d="M53,55 Q40,42 30,38" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M53,55 Q66,42 78,38" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      {/* Foliage canopy — multiple overlapping ellipses */}
      <ellipse cx="25" cy="60" rx="20" ry="18" fill="#3a7a28" stroke="#2a6a18" strokeWidth="2" />
      <ellipse cx="75" cy="50" rx="22" ry="20" fill="#4a8a38" stroke="#3a7a28" strokeWidth="2" />
      <ellipse cx="50" cy="38" rx="32" ry="26" fill="#4a8a38" stroke="#2a6a18" strokeWidth="2" />
      <ellipse cx="30" cy="35" rx="18" ry="16" fill="#5a9a48" stroke="#3a7a28" strokeWidth="1.5" />
      <ellipse cx="70" cy="30" rx="20" ry="17" fill="#5a9a48" stroke="#3a7a28" strokeWidth="1.5" />
      {/* Highlight */}
      <ellipse cx="45" cy="25" rx="14" ry="10" fill="#6aaa58" opacity="0.5" />
      {/* Hanging fruits */}
      {[[22, 76, 4.5], [38, 70, 4], [62, 68, 4.5], [78, 72, 4], [30, 56, 3.5], [70, 50, 4.5], [50, 60, 4], [44, 48, 3.5], [56, 44, 4]].map(([cx, cy, r], i) =>
      <g key={i}>
          <line x1={cx} y1={cy - r + 0.5} x2={cx - 1} y2={cy - r - 3} stroke="#3a5a18" strokeWidth="1" strokeLinecap="round" />
          <circle cx={cx} cy={cy} r={r} fill={fruitColor} stroke="#5a3a10" strokeWidth="1.2" />
          <ellipse cx={cx - r * 0.4} cy={cy - r * 0.4} rx={r * 0.3} ry={r * 0.2} fill="white" opacity="0.5" />
        </g>
      )}
    </svg>);

};


/* ─── Bamboo Fence (Hàng rào tre) ─── */
const BambooFence = ({ scale = 1, segments = 5, style = {} }) => {
  const s = 30 * scale;
  const segW = 28;
  const totalW = segments * segW + 6;
  return (
    <svg viewBox={`0 0 ${totalW} 50`} overflow="visible"
    style={{ width: totalW * scale, height: s * 1.67, ...style }}>
      {/* Horizontal rails */}
      <line x1="2" y1="18" x2={totalW - 2} y2="18" stroke="#8a6a3a" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="2" y1="34" x2={totalW - 2} y2="34" stroke="#8a6a3a" strokeWidth="2.8" strokeLinecap="round" />
      <line x1="2" y1="18" x2={totalW - 2} y2="18" stroke="#6a4a1a" strokeWidth="1" opacity="0.5" />
      <line x1="2" y1="34" x2={totalW - 2} y2="34" stroke="#6a4a1a" strokeWidth="1" opacity="0.5" />
      {/* Vertical bamboo poles */}
      {Array.from({ length: segments + 1 }).map((_, i) => {
        const x = 4 + i * segW;
        return (
          <g key={i}>
            <line x1={x} y1="4" x2={x} y2="48" stroke="#a08850" strokeWidth="3.5" strokeLinecap="round" />
            <line x1={x - 1.5} y1="14" x2={x + 1.5} y2="14" stroke="#7a5a20" strokeWidth="0.8" />
            <line x1={x - 1.5} y1="26" x2={x + 1.5} y2="26" stroke="#7a5a20" strokeWidth="0.8" />
            <line x1={x - 1.5} y1="38" x2={x + 1.5} y2="38" stroke="#7a5a20" strokeWidth="0.8" />
            {/* Pointed top */}
            <path d={`M${x - 2},5 L${x},1 L${x + 2},5`} fill="#a08850" stroke="#7a5a20" strokeWidth="1" strokeLinejoin="round" />
          </g>);

      })}
      {/* X-cross between rails for some segments */}
      {Array.from({ length: segments }).map((_, i) => {
        const x1 = 4 + i * segW;
        const x2 = 4 + (i + 1) * segW;
        return (
          <g key={'x' + i} opacity="0.7">
            <line x1={x1} y1="18" x2={x2} y2="34" stroke="#7a5a20" strokeWidth="1" />
            <line x1={x2} y1="18" x2={x1} y2="34" stroke="#7a5a20" strokeWidth="1" />
          </g>);

      })}
    </svg>);

};


/* ─── Mango Tree (Cây Xoài) — branching canopy with hanging yellow ripe mangoes ─── */
const MangoTree = ({ scale = 1, style = {} }) => {
  const s = 220 * scale;
  return (
    <svg viewBox="0 0 200 220" overflow="visible"
    style={{ width: s * 0.91, height: s, ...style }}>
      {/* === TRUNK === */}
      <path d="M93,215 Q95,180 92,140 Q90,120 95,100" fill="none" stroke="#6a4a2a" strokeWidth="14" strokeLinecap="round" />
      <path d="M93,215 Q95,180 92,140 Q90,120 95,100" fill="none" stroke="#4a2a10" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
      {/* Trunk base bulge */}
      <ellipse cx="95" cy="215" rx="16" ry="4" fill="#6a4a2a" stroke="#3a2a10" strokeWidth="2" />

      {/* === MAIN BRANCHES (forking out from trunk top) === */}
      {/* Branch up-left */}
      <path d="M95,100 Q70,80 40,55" fill="none" stroke="#6a4a2a" strokeWidth="7" strokeLinecap="round" />
      <path d="M95,100 Q70,80 40,55" fill="none" stroke="#4a2a10" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* Branch up-center */}
      <path d="M95,100 Q92,75 90,40" fill="none" stroke="#6a4a2a" strokeWidth="6" strokeLinecap="round" />
      <path d="M95,100 Q92,75 90,40" fill="none" stroke="#4a2a10" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* Branch up-right */}
      <path d="M95,100 Q120,80 150,55" fill="none" stroke="#6a4a2a" strokeWidth="7" strokeLinecap="round" />
      <path d="M95,100 Q120,80 150,55" fill="none" stroke="#4a2a10" strokeWidth="2" strokeLinecap="round" opacity="0.5" />
      {/* Branch left (lower lateral) */}
      <path d="M93,110 Q60,108 22,100" fill="none" stroke="#6a4a2a" strokeWidth="5" strokeLinecap="round" />
      <path d="M93,110 Q60,108 22,100" fill="none" stroke="#4a2a10" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      {/* Branch right (lower lateral) */}
      <path d="M95,110 Q130,108 175,100" fill="none" stroke="#6a4a2a" strokeWidth="5" strokeLinecap="round" />
      <path d="M95,110 Q130,108 175,100" fill="none" stroke="#4a2a10" strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
      {/* Sub-branches */}
      <path d="M40,55 Q30,45 18,38" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M150,55 Q160,45 178,38" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M90,40 Q85,30 75,18" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M90,40 Q98,30 110,22" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />

      {/* === FOLIAGE CLUMPS — separate clusters at each branch tip === */}
      {[
      // [cx, cy, rx, ry] — foliage clumps positioned at branch tips
      [18, 32, 24, 20], // top-left
      [40, 55, 28, 24], // upper-left
      [75, 18, 22, 18], // top
      [90, 40, 25, 22], // top-center
      [110, 22, 22, 18], // top-right
      [150, 55, 28, 24], // upper-right
      [178, 38, 24, 20], // top-right tip
      [22, 100, 24, 20], // left lateral
      [175, 100, 24, 20], // right lateral
      [60, 90, 26, 22], // mid-left
      [130, 90, 26, 22], // mid-right
      [95, 65, 28, 22], // center-top
      [50, 130, 26, 22], // lower-left
      [140, 130, 26, 22], // lower-right
      [95, 130, 30, 24] // center-bottom
      ].map(([cx, cy, rx, ry], i) =>
      <g key={'fc' + i}>
          {/* Main foliage blob */}
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="2" />
          {/* Highlight on top */}
          <ellipse cx={cx - rx * 0.3} cy={cy - ry * 0.4} rx={rx * 0.55} ry={ry * 0.35} fill="#6aaa48" opacity="0.65" />
          {/* Small leaf details */}
          <ellipse cx={cx + rx * 0.3} cy={cy + ry * 0.3} rx={rx * 0.25} ry={ry * 0.2} fill="#3a7a2a" opacity="0.45" />
        </g>
      )}

      {/* === HANGING YELLOW RIPE MANGOES === */}
      {[
      [25, 50, 1.0], [45, 70, 1.1], [78, 32, 0.95], [95, 55, 1.0],
      [115, 35, 1.0], [148, 70, 1.05], [172, 52, 0.95], [38, 110, 1.0],
      [165, 110, 1.0], [62, 105, 1.1], [125, 105, 1.05], [88, 82, 1.0],
      [55, 145, 1.05], [135, 145, 1.0], [90, 148, 1.15], [100, 145, 1.0],
      [70, 130, 0.95], [120, 130, 1.0], [165, 90, 0.9], [30, 90, 0.95]].
      map(([cx, cy, sc], i) =>
      <g key={'mg' + i}>
          {/* Stem */}
          <line x1={cx} y1={cy - 7 * sc} x2={cx - 0.5} y2={cy - 11 * sc} stroke="#4a3a10" strokeWidth="0.8" strokeLinecap="round" />
          {/* Mango body — slight pear shape */}
          <ellipse cx={cx} cy={cy} rx={4.5 * sc} ry={6.5 * sc} fill="#f0c020" stroke="#a07810" strokeWidth="1" />
          {/* Sunlight highlight */}
          <ellipse cx={cx - 1.5 * sc} cy={cy - 1.5 * sc} rx={1.8 * sc} ry={2.5 * sc} fill="#f5dc60" opacity="0.7" />
          {/* Blush spot */}
          <ellipse cx={cx + 1.2 * sc} cy={cy + 1.5 * sc} rx={1.2 * sc} ry={1.5 * sc} fill="#daa520" opacity="0.5" />
        </g>
      )}
    </svg>);

};


/* ─── Flower Garden (Vườn hoa nhiều màu) — colorful flower bed with mixed blooms ─── */
const FlowerGarden = ({ scale = 1, style = {} }) => {
  const s = 220 * scale;
  return (
    <svg viewBox="0 0 220 180" overflow="visible"
    style={{ width: s, height: s * 0.82, ...style }}>
      {/* === GRASS BED at base === */}
      <ellipse cx="110" cy="170" rx="105" ry="10" fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="1.5" />
      {/* Grass blades sticking up */}
      {[15, 30, 45, 65, 85, 105, 125, 145, 165, 185, 200].map((x, i) =>
      <g key={'g' + i}>
          <path d={`M${x},168 Q${x - 1},158 ${x - 3},150`} fill="none" stroke="#3a7a2a" strokeWidth="1.5" strokeLinecap="round" />
          <path d={`M${x + 2},168 Q${x + 3},156 ${x + 5},148`} fill="none" stroke="#4a8a3a" strokeWidth="1.3" strokeLinecap="round" />
        </g>
      )}

      {/* === TALL STEMS — back row (taller flowers) === */}
      {[
      [25, 85, '#e85088', '#c83870'], // pink
      [55, 75, '#daa520', '#a07810'], // yellow
      [90, 70, '#c83a2a', '#8a2010'], // red
      [125, 75, '#a060c8', '#7a4098'], // purple
      [160, 80, '#3a8aa8', '#2a6088'], // blue
      [195, 90, '#e85088', '#c83870'] // pink
      ].map(([x, headY, color, darkColor], i) =>
      <g key={'tall' + i}>
          {/* Stem */}
          <path d={`M${x},165 Q${x + 1},${(headY + 165) / 2} ${x},${headY + 5}`}
        fill="none" stroke="#3a7a2a" strokeWidth="2.2" strokeLinecap="round" />
          {/* Leaves on stem */}
          <ellipse cx={x - 4} cy={(headY + 165) / 2} rx="4" ry="2" fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="0.8" transform={`rotate(-30 ${x - 4} ${(headY + 165) / 2})`} />
          <ellipse cx={x + 4} cy={(headY + 165) / 2 + 15} rx="4" ry="2" fill="#5a9a3a" stroke="#3a6a2a" strokeWidth="0.8" transform={`rotate(30 ${x + 4} ${(headY + 165) / 2 + 15})`} />
          {/* Flower petals (5-petal daisy style) */}
          {[0, 72, 144, 216, 288].map((a, k) => {
          const r = a * Math.PI / 180;
          return <ellipse key={k} cx={x + 6 * Rcos(r)} cy={headY + 6 * Rsin(r)} rx="4.5" ry="6" fill={color} stroke={darkColor} strokeWidth="1" transform={`rotate(${a} ${x} ${headY})`} />;
        })}
          {/* Flower center */}
          <circle cx={x} cy={headY} r="3.5" fill="#f5dc60" stroke="#a07810" strokeWidth="1" />
          <circle cx={x - 0.7} cy={headY - 0.7} r="1" fill="#fff" opacity="0.6" />
        </g>
      )}

      {/* === MID-HEIGHT TULIPS === */}
      {[
      [40, 115, '#e85088'], // pink
      [75, 110, '#c83a2a'], // red
      [108, 105, '#daa520'], // yellow
      [142, 110, '#a060c8'], // purple
      [175, 115, '#3a8aa8'] // blue
      ].map(([x, headY, color], i) =>
      <g key={'tulip' + i}>
          {/* Stem */}
          <line x1={x} y1="165" x2={x} y2={headY + 7} stroke="#3a7a2a" strokeWidth="2" strokeLinecap="round" />
          {/* Leaf */}
          <ellipse cx={x - 5} cy={(headY + 165) / 2 + 8} rx="5" ry="2.5" fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="0.8" transform={`rotate(-25 ${x - 5} ${(headY + 165) / 2 + 8})`} />
          {/* Tulip cup */}
          <path d={`M${x - 5},${headY + 5} Q${x - 5},${headY - 5} ${x},${headY - 8} Q${x + 5},${headY - 5} ${x + 5},${headY + 5} Z`}
        fill={color} stroke="#3a2010" strokeWidth="1.2" />
          {/* Inner petals */}
          <path d={`M${x - 2.5},${headY + 2} Q${x},${headY - 6} ${x + 2.5},${headY + 2}`}
        fill="none" stroke="#3a2010" strokeWidth="0.7" opacity="0.6" />
          <path d={`M${x},${headY - 8} L${x},${headY + 5}`}
        stroke="#3a2010" strokeWidth="0.6" opacity="0.4" />
        </g>
      )}

      {/* === SMALL FRONT FLOWERS — colorful scattered === */}
      {[
      [15, 140, '#e85088', 3],
      [30, 145, '#daa520', 3.5],
      [55, 148, '#a060c8', 3],
      [78, 142, '#3a8aa8', 3.5],
      [95, 148, '#e85088', 3],
      [115, 145, '#c83a2a', 3.5],
      [135, 148, '#daa520', 3],
      [155, 142, '#a060c8', 3.5],
      [178, 148, '#3a8aa8', 3],
      [200, 145, '#e85088', 3.5]].
      map(([x, y, color, r], i) =>
      <g key={'sm' + i}>
          {/* Stem */}
          <line x1={x} y1="165" x2={x} y2={y + 2} stroke="#3a7a2a" strokeWidth="1.5" strokeLinecap="round" />
          {/* 5 petal small flower */}
          {[0, 72, 144, 216, 288].map((a, k) => {
          const rr = a * Math.PI / 180;
          return <circle key={k} cx={x + r * Rcos(rr)} cy={y + r * Rsin(rr)} r={r * 0.85} fill={color} stroke="#3a2010" strokeWidth="0.6" />;
        })}
          {/* Center */}
          <circle cx={x} cy={y} r="1.6" fill="#f5dc60" stroke="#a07810" strokeWidth="0.5" />
        </g>
      )}

      {/* === BUTTERFLIES floating above === */}
      <g transform="translate(60, 50)">
        <ellipse cx="-3" cy="-1" rx="4" ry="3" fill="#e85088" stroke="#3a2010" strokeWidth="0.6" />
        <ellipse cx="3" cy="-1" rx="4" ry="3" fill="#e85088" stroke="#3a2010" strokeWidth="0.6" />
        <ellipse cx="-3" cy="2" rx="3" ry="2.5" fill="#f0a0c0" stroke="#3a2010" strokeWidth="0.6" />
        <ellipse cx="3" cy="2" rx="3" ry="2.5" fill="#f0a0c0" stroke="#3a2010" strokeWidth="0.6" />
        <line x1="0" y1="-3" x2="0" y2="3" stroke="#3a2010" strokeWidth="1.2" />
      </g>
      <g transform="translate(150, 60)">
        <ellipse cx="-3" cy="-1" rx="4" ry="3" fill="#daa520" stroke="#3a2010" strokeWidth="0.6" />
        <ellipse cx="3" cy="-1" rx="4" ry="3" fill="#daa520" stroke="#3a2010" strokeWidth="0.6" />
        <ellipse cx="-3" cy="2" rx="3" ry="2.5" fill="#f5dc60" stroke="#3a2010" strokeWidth="0.6" />
        <ellipse cx="3" cy="2" rx="3" ry="2.5" fill="#f5dc60" stroke="#3a2010" strokeWidth="0.6" />
        <line x1="0" y1="-3" x2="0" y2="3" stroke="#3a2010" strokeWidth="1.2" />
      </g>
    </svg>);

};


/* ─── Tall Banana Tree with hanging banana bunch (Cây chuối có buồng chín) ─── */
const TallBananaTree = ({ scale = 1, style = {} }) => {
  const s = 280 * scale;
  return (
    <svg viewBox="0 0 160 280" overflow="visible"
    style={{ width: s * 0.57, height: s, ...style }}>
      {/* === TRUNK — tall, slim with vertical fiber lines === */}
      <path d="M76,278 Q78,200 75,120 Q73,80 75,55"
      fill="none" stroke="#6a8a4a" strokeWidth="14" strokeLinecap="round" />
      <path d="M76,278 Q78,200 75,120 Q73,80 75,55"
      fill="none" stroke="#4a6a2a" strokeWidth="4" strokeLinecap="round" opacity="0.5" />
      {/* Trunk fiber lines */}
      <path d="M70,260 Q72,180 70,100" fill="none" stroke="#3a5a1a" strokeWidth="0.6" opacity="0.45" />
      <path d="M80,260 Q82,180 80,100" fill="none" stroke="#3a5a1a" strokeWidth="0.6" opacity="0.45" />
      <path d="M74,260 Q76,180 74,100" fill="none" stroke="#3a5a1a" strokeWidth="0.4" opacity="0.35" />
      {/* Trunk base bulge */}
      <ellipse cx="76" cy="276" rx="14" ry="4" fill="#5a7a3a" stroke="#3a5a1a" strokeWidth="1.5" />
      {/* Banana scar marks (leaf bases) */}
      <ellipse cx="76" cy="200" rx="9" ry="2" fill="#4a6a2a" opacity="0.5" />
      <ellipse cx="75" cy="160" rx="9" ry="2" fill="#4a6a2a" opacity="0.5" />
      <ellipse cx="75" cy="120" rx="9" ry="2" fill="#4a6a2a" opacity="0.5" />

      {/* === HANGING BANANA BUNCH (buồng chuối chín vàng) === */}
      {/* Stem from trunk arching down */}
      <path d="M76,75 Q90,72 100,82 Q104,92 100,108" fill="none" stroke="#7a5a2a" strokeWidth="3.5" strokeLinecap="round" />
      {/* Flower bud (bắp chuối) at the bottom — dark purple */}
      <ellipse cx="100" cy="155" rx="6" ry="14" fill="#6a3a4a" stroke="#3a1a2a" strokeWidth="1.5" />
      <path d="M100,144 Q97,142 97,148" fill="none" stroke="#3a1a2a" strokeWidth="1" />
      <path d="M100,165 Q103,167 103,160" fill="none" stroke="#3a1a2a" strokeWidth="1" />
      <ellipse cx="100" cy="155" rx="3" ry="9" fill="#8a4a5a" opacity="0.6" />

      {/* Banana rows — 4 tiers of ripe yellow bananas */}
      {/* Row 1 (top) — 5 bananas */}
      {[88, 94, 100, 106, 112].map((cx, i) =>
      <g key={'r1' + i}>
          <path d={`M${cx},112 Q${cx + 1.5},120 ${cx + 2.5},132`}
        fill="none" stroke="#daa520" strokeWidth="4.5" strokeLinecap="round" />
          <path d={`M${cx},112 Q${cx + 1.5},120 ${cx + 2.5},132`}
        fill="none" stroke="#a07810" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
          <ellipse cx={cx + 2.5} cy="132" rx="0.8" ry="0.8" fill="#5a3a10" />
        </g>
      )}
      {/* Row 2 — 6 bananas slightly bigger */}
      {[86, 92, 98, 104, 110, 116].map((cx, i) =>
      <g key={'r2' + i}>
          <path d={`M${cx},120 Q${cx + 2},132 ${cx + 4},148`}
        fill="none" stroke="#daa520" strokeWidth="5" strokeLinecap="round" />
          <path d={`M${cx},120 Q${cx + 2},132 ${cx + 4},148`}
        fill="none" stroke="#a07810" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
          <ellipse cx={cx + 4} cy="148" rx="0.9" ry="0.9" fill="#5a3a10" />
        </g>
      )}
      {/* Row 3 — 5 bananas */}
      {[88, 94, 100, 106, 112].map((cx, i) =>
      <g key={'r3' + i}>
          <path d={`M${cx},130 Q${cx + 2},142 ${cx + 4},152`}
        fill="none" stroke="#e8b830" strokeWidth="4.5" strokeLinecap="round" />
          <path d={`M${cx},130 Q${cx + 2},142 ${cx + 4},152`}
        fill="none" stroke="#a07810" strokeWidth="1" opacity="0.6" strokeLinecap="round" />
        </g>
      )}
      {/* Highlight strip on bananas — sunlight */}
      {[90, 96, 102, 108].map((cx, i) =>
      <path key={'hl' + i} d={`M${cx},118 Q${cx + 1},128 ${cx + 2},138`}
      fill="none" stroke="#f5dc60" strokeWidth="1" opacity="0.55" strokeLinecap="round" />
      )}

      {/* === LARGE BANANA LEAVES fanning out from top of trunk === */}
      {/* Upper-left leaf (long, curving up-out) */}
      <path d="M75,55 Q40,30 5,10 Q15,30 35,45 Q55,50 75,55 Z"
      fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M75,55 Q45,38 12,17" fill="none" stroke="#3a6a2a" strokeWidth="1.2" opacity="0.7" />
      {/* Highlight on upper-left leaf */}
      <path d="M75,55 Q45,45 28,42" fill="none" stroke="#6aaa48" strokeWidth="2" opacity="0.55" strokeLinecap="round" />

      {/* Upper-right leaf */}
      <path d="M75,55 Q110,30 145,10 Q135,30 115,45 Q95,50 75,55 Z"
      fill="#4a8a3a" stroke="#3a6a2a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M75,55 Q105,38 138,17" fill="none" stroke="#3a6a2a" strokeWidth="1.2" opacity="0.7" />
      <path d="M75,55 Q105,45 122,42" fill="none" stroke="#6aaa48" strokeWidth="2" opacity="0.55" strokeLinecap="round" />

      {/* Top-center leaf vertical */}
      <path d="M75,55 Q70,25 65,-5 Q78,15 85,35 Q80,50 75,55 Z"
      fill="#5a9a48" stroke="#3a6a2a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M75,55 Q72,30 70,5" fill="none" stroke="#3a6a2a" strokeWidth="1.2" opacity="0.7" />

      {/* Mid-left leaf (drooping outward) */}
      <path d="M76,60 Q40,65 -2,55 Q15,72 40,75 Q60,68 76,60 Z"
      fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M76,60 Q45,65 8,60" fill="none" stroke="#2a5a1a" strokeWidth="1.2" opacity="0.7" />

      {/* Mid-right leaf */}
      <path d="M76,60 Q110,65 152,55 Q135,72 110,75 Q90,68 76,60 Z"
      fill="#3a7a2a" stroke="#2a5a1a" strokeWidth="2" strokeLinejoin="round" />
      <path d="M76,60 Q105,65 142,60" fill="none" stroke="#2a5a1a" strokeWidth="1.2" opacity="0.7" />

      {/* Small middle leaf for fullness */}
      <path d="M75,52 Q82,30 95,18 Q92,42 85,52 Z"
      fill="#5a9a48" stroke="#3a6a2a" strokeWidth="1.5" strokeLinejoin="round" />
    </svg>);

};


/* ─── Star Fruit Tree (Cây Khế) — Ăn Khế Trả Vàng folk tale ─── */
const StarFruitTree = ({ scale = 1, style = {} }) => {
  const s = 220 * scale;
  return (
    <svg viewBox="0 0 200 220" overflow="visible"
    style={{ width: s * 0.91, height: s, ...style }}>
      <path d="M93,215 Q95,180 92,140 Q90,120 95,100" fill="none" stroke="#6a4a2a" strokeWidth="14" strokeLinecap="round" />
      <path d="M93,215 Q95,180 92,140 Q90,120 95,100" fill="none" stroke="#4a2a10" strokeWidth="4" strokeLinecap="round" opacity="0.45" />
      <ellipse cx="95" cy="215" rx="16" ry="4" fill="#6a4a2a" stroke="#3a2a10" strokeWidth="2" />
      <path d="M95,100 Q70,80 40,55" fill="none" stroke="#6a4a2a" strokeWidth="7" strokeLinecap="round" />
      <path d="M95,100 Q92,75 90,40" fill="none" stroke="#6a4a2a" strokeWidth="6" strokeLinecap="round" />
      <path d="M95,100 Q120,80 150,55" fill="none" stroke="#6a4a2a" strokeWidth="7" strokeLinecap="round" />
      <path d="M93,110 Q60,108 22,100" fill="none" stroke="#6a4a2a" strokeWidth="5" strokeLinecap="round" />
      <path d="M95,110 Q130,108 175,100" fill="none" stroke="#6a4a2a" strokeWidth="5" strokeLinecap="round" />
      <path d="M40,55 Q30,45 18,38" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M150,55 Q160,45 178,38" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M90,40 Q85,30 75,18" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M90,40 Q98,30 110,22" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      {[
      [18, 32, 24, 20], [40, 55, 28, 24], [75, 18, 22, 18], [90, 40, 25, 22], [110, 22, 22, 18],
      [150, 55, 28, 24], [178, 38, 24, 20], [22, 100, 24, 20], [175, 100, 24, 20], [60, 90, 26, 22],
      [130, 90, 26, 22], [95, 65, 28, 22], [50, 130, 26, 22], [140, 130, 26, 22], [95, 130, 30, 24]].
      map(([cx, cy, rx, ry], i) =>
      <g key={'fc' + i}>
          <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="2" />
          <ellipse cx={cx - rx * 0.3} cy={cy - ry * 0.4} rx={rx * 0.55} ry={ry * 0.35} fill="#6aaa48" opacity="0.65" />
        </g>
      )}
      {[
      [25, 50, 1], [45, 70, 1.1], [78, 32, 0.95], [95, 55, 1], [115, 35, 1], [148, 70, 1.05],
      [172, 52, 0.95], [38, 110, 1], [165, 110, 1], [62, 105, 1.1], [125, 105, 1.05],
      [88, 82, 1], [55, 145, 1.05], [135, 145, 1], [90, 148, 1.15], [100, 145, 1],
      [70, 130, 0.95], [120, 130, 1], [165, 90, 0.9], [30, 90, 0.95]].
      map(([cx, cy, sc], i) =>
      <g key={'kf' + i}>
          <line x1={cx} y1={cy - 9 * sc} x2={cx - 0.5} y2={cy - 13 * sc} stroke="#3a5a10" strokeWidth="0.9" strokeLinecap="round" />
          <ellipse cx={cx} cy={cy} rx={3.5 * sc} ry={7 * sc} fill="#d8c830" stroke="#7a6810" strokeWidth="1" />
          <line x1={cx - 2.8 * sc} y1={cy - 5 * sc} x2={cx - 2.8 * sc} y2={cy + 5 * sc} stroke="#7a6810" strokeWidth="0.6" opacity="0.7" />
          <line x1={cx - 1.2 * sc} y1={cy - 6 * sc} x2={cx - 1.2 * sc} y2={cy + 6 * sc} stroke="#7a6810" strokeWidth="0.5" opacity="0.6" />
          <line x1={cx} y1={cy - 6.5 * sc} x2={cx} y2={cy + 6.5 * sc} stroke="#7a6810" strokeWidth="0.6" opacity="0.7" />
          <line x1={cx + 1.2 * sc} y1={cy - 6 * sc} x2={cx + 1.2 * sc} y2={cy + 6 * sc} stroke="#7a6810" strokeWidth="0.5" opacity="0.6" />
          <line x1={cx + 2.8 * sc} y1={cy - 5 * sc} x2={cx + 2.8 * sc} y2={cy + 5 * sc} stroke="#7a6810" strokeWidth="0.6" opacity="0.7" />
          <ellipse cx={cx - 1.5 * sc} cy={cy - 1.5 * sc} rx={1 * sc} ry={2.5 * sc} fill="#f0e860" opacity="0.55" />
        </g>
      )}
    </svg>);

};


/* ─── Distant Mangrove Forest (Rừng ngập mặn xa) — varied heights & canopy shapes ─── */
const DistantMangrove = ({ scale = 1, style = {} }) => {
  const s = 320 * scale;
  // BACK ROW with varied heights (28-62), widths (0.8-1.4), and shape variants
  const backTrees = [
  { cx: 12, h: 42, w: 0.9, shape: 'round' },
  { cx: 32, h: 58, w: 1.2, shape: 'tall' },
  { cx: 52, h: 30, w: 0.8, shape: 'bush' },
  { cx: 72, h: 65, w: 1.1, shape: 'umbrella' },
  { cx: 95, h: 38, w: 1.0, shape: 'round' },
  { cx: 118, h: 50, w: 1.3, shape: 'tall' },
  { cx: 140, h: 28, w: 0.7, shape: 'bush' },
  { cx: 160, h: 55, w: 1.1, shape: 'round' },
  { cx: 182, h: 70, w: 1.4, shape: 'umbrella' },
  { cx: 205, h: 35, w: 0.9, shape: 'tall' },
  { cx: 225, h: 48, w: 1.0, shape: 'round' },
  { cx: 248, h: 62, w: 1.2, shape: 'umbrella' },
  { cx: 270, h: 32, w: 0.8, shape: 'bush' },
  { cx: 290, h: 52, w: 1.1, shape: 'tall' },
  { cx: 308, h: 40, w: 0.9, shape: 'round' }];

  return (
    <svg viewBox="0 0 320 130" overflow="visible" style={{ width: s, height: s * 0.41, ...style }}>
      {/* === BACK ROW — varied silhouettes === */}
      {backTrees.map((t, i) => {
        const top = 118 - t.h;
        const trunkColor = i % 2 === 0 ? '#3a2a1a' : '#4a3a2a';
        const greenA = i % 3 === 0 ? '#3a6a3a' : i % 3 === 1 ? '#4a7a3a' : '#5a8a4a';
        const greenB = i % 3 === 0 ? '#4a7a3a' : i % 3 === 1 ? '#5a8a4a' : '#6a9a4a';
        if (t.shape === 'tall') {
          return (
            <g key={i}>
              <line x1={t.cx} y1="118" x2={t.cx} y2={top + t.h * 0.45} stroke={trunkColor} strokeWidth="2.2" strokeLinecap="round" />
              <ellipse cx={t.cx} cy={top + t.h * 0.2} rx={t.h * 0.22 * t.w} ry={t.h * 0.32 * t.w} fill={greenA} stroke="#2a4a1a" strokeWidth="1.2" />
              <ellipse cx={t.cx - 4 * t.w} cy={top + t.h * 0.3} rx={t.h * 0.16 * t.w} ry={t.h * 0.2 * t.w} fill={greenB} stroke="#2a4a1a" strokeWidth="1" />
              <ellipse cx={t.cx + 4 * t.w} cy={top + t.h * 0.3} rx={t.h * 0.16 * t.w} ry={t.h * 0.2 * t.w} fill={greenB} stroke="#2a4a1a" strokeWidth="1" />
            </g>);

        }
        if (t.shape === 'umbrella') {
          return (
            <g key={i}>
              <line x1={t.cx} y1="118" x2={t.cx} y2={top + t.h * 0.55} stroke={trunkColor} strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx={t.cx} cy={top + t.h * 0.35} rx={t.h * 0.42 * t.w} ry={t.h * 0.2 * t.w} fill={greenA} stroke="#2a4a1a" strokeWidth="1.2" />
              <ellipse cx={t.cx - 8 * t.w} cy={top + t.h * 0.32} rx={t.h * 0.2 * t.w} ry={t.h * 0.15 * t.w} fill={greenB} stroke="#2a4a1a" strokeWidth="1" />
              <ellipse cx={t.cx + 8 * t.w} cy={top + t.h * 0.32} rx={t.h * 0.2 * t.w} ry={t.h * 0.15 * t.w} fill={greenB} stroke="#2a4a1a" strokeWidth="1" />
            </g>);

        }
        if (t.shape === 'bush') {
          return (
            <g key={i}>
              <ellipse cx={t.cx} cy={top + t.h * 0.5} rx={t.h * 0.55 * t.w} ry={t.h * 0.45 * t.w} fill={greenA} stroke="#2a4a1a" strokeWidth="1.2" />
              <ellipse cx={t.cx - 5 * t.w} cy={top + t.h * 0.6} rx={t.h * 0.3 * t.w} ry={t.h * 0.22 * t.w} fill={greenB} stroke="#2a4a1a" strokeWidth="1" />
              <ellipse cx={t.cx + 5 * t.w} cy={top + t.h * 0.6} rx={t.h * 0.3 * t.w} ry={t.h * 0.22 * t.w} fill={greenB} stroke="#2a4a1a" strokeWidth="1" />
            </g>);

        }
        // round (default)
        return (
          <g key={i}>
            <line x1={t.cx} y1="118" x2={t.cx} y2={top + t.h * 0.5} stroke={trunkColor} strokeWidth="2.2" strokeLinecap="round" />
            <ellipse cx={t.cx} cy={top + t.h * 0.3} rx={t.h * 0.34 * t.w} ry={t.h * 0.28 * t.w} fill={greenA} stroke="#2a4a1a" strokeWidth="1.2" />
            <ellipse cx={t.cx - 6 * t.w} cy={top + t.h * 0.45} rx={t.h * 0.22 * t.w} ry={t.h * 0.18 * t.w} fill={greenB} stroke="#2a4a1a" strokeWidth="1" />
            <ellipse cx={t.cx + 7 * t.w} cy={top + t.h * 0.42} rx={t.h * 0.22 * t.w} ry={t.h * 0.18 * t.w} fill={greenB} stroke="#2a4a1a" strokeWidth="1" />
          </g>);

      })}

      {/* === MIDDLE ROW — taller mangrove clumps with prop roots and hanging vines === */}
      {[
      { cx: 24, h: 92, w: 1.1 },
      { cx: 68, h: 75, w: 0.9 },
      { cx: 112, h: 88, w: 1.0 },
      { cx: 156, h: 70, w: 0.85 },
      { cx: 198, h: 95, w: 1.15 },
      { cx: 242, h: 72, w: 0.9 },
      { cx: 288, h: 85, w: 1.0 }].
      map((t, i) => {
        const top = 118 - t.h;
        const W = t.w;
        return (
          <g key={'m' + i}>
            {/* Multi-trunk mangrove */}
            <line x1={t.cx} y1="118" x2={t.cx} y2={top + t.h * 0.55} stroke="#5a3a1a" strokeWidth={3 * W} strokeLinecap="round" />
            <line x1={t.cx - 5} y1="118" x2={t.cx - 1} y2={top + t.h * 0.6} stroke="#5a3a1a" strokeWidth={1.8 * W} strokeLinecap="round" />
            <line x1={t.cx + 5} y1="118" x2={t.cx + 1} y2={top + t.h * 0.6} stroke="#5a3a1a" strokeWidth={1.8 * W} strokeLinecap="round" />
            {/* Prop roots */}
            <path d={`M${t.cx - 3},${top + t.h * 0.65} Q${t.cx - 6},${114} ${t.cx - 8},${122}`} fill="none" stroke="#3a2a1a" strokeWidth="1" opacity="0.75" strokeLinecap="round" />
            <path d={`M${t.cx + 3},${top + t.h * 0.65} Q${t.cx + 6},${114} ${t.cx + 8},${122}`} fill="none" stroke="#3a2a1a" strokeWidth="1" opacity="0.75" strokeLinecap="round" />
            {/* Crown — varied per tree */}
            <ellipse cx={t.cx} cy={top + t.h * 0.3} rx={t.h * 0.42 * W} ry={t.h * 0.38 * W} fill="#4a7a3a" stroke="#2a5a1a" strokeWidth="1.5" />
            <ellipse cx={t.cx - 12 * W} cy={top + t.h * 0.4} rx={t.h * 0.3 * W} ry={t.h * 0.25 * W} fill="#5a8a4a" stroke="#2a5a1a" strokeWidth="1.2" />
            <ellipse cx={t.cx + 13 * W} cy={top + t.h * 0.42} rx={t.h * 0.28 * W} ry={t.h * 0.24 * W} fill="#5a8a4a" stroke="#2a5a1a" strokeWidth="1.2" />
            <ellipse cx={t.cx - 2} cy={top + t.h * 0.15} rx={t.h * 0.26 * W} ry={t.h * 0.2 * W} fill="#3a6a3a" stroke="#2a5a1a" strokeWidth="1" />
            <ellipse cx={t.cx - 8 * W} cy={top + t.h * 0.25} rx={t.h * 0.13 * W} ry={t.h * 0.09 * W} fill="#6aaa4a" opacity="0.55" />
            {/* Hanging vines */}
            <path d={`M${t.cx - 14 * W},${top + t.h * 0.5} Q${t.cx - 15 * W},${top + t.h * 0.8} ${t.cx - 16 * W},${118}`} fill="none" stroke="#5a8a3a" strokeWidth="0.9" opacity="0.8" strokeLinecap="round" />
            <path d={`M${t.cx + 14 * W},${top + t.h * 0.55} Q${t.cx + 16 * W},${top + t.h * 0.85} ${t.cx + 17 * W},${118}`} fill="none" stroke="#5a8a3a" strokeWidth="0.9" opacity="0.8" strokeLinecap="round" />
            <path d={`M${t.cx - 8},${top + t.h * 0.6} Q${t.cx - 7},${top + t.h * 0.9} ${t.cx - 9},${119}`} fill="none" stroke="#4a7a3a" strokeWidth="0.7" opacity="0.7" strokeLinecap="round" />
            <path d={`M${t.cx + 9},${top + t.h * 0.62} Q${t.cx + 10},${top + t.h * 0.88} ${t.cx + 11},${119}`} fill="none" stroke="#4a7a3a" strokeWidth="0.7" opacity="0.7" strokeLinecap="round" />
            <ellipse cx={t.cx - 15 * W} cy={top + t.h * 0.7} rx="1.5" ry="0.8" fill="#5a8a3a" opacity="0.7" transform={`rotate(-35 ${t.cx - 15 * W} ${top + t.h * 0.7})`} />
            <ellipse cx={t.cx + 16 * W} cy={top + t.h * 0.72} rx="1.5" ry="0.8" fill="#5a8a3a" opacity="0.7" transform={`rotate(35 ${t.cx + 16 * W} ${top + t.h * 0.72})`} />
          </g>);

      })}

      {/* === Water reflection === */}
      <rect x="0" y="118" width="320" height="11" fill="url(#mg-water-grad)" opacity="0.4" />
      <defs>
        <linearGradient id="mg-water-grad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#4a8a3a" stopOpacity="0.6" />
          <stop offset="1" stopColor="#3a7898" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path d="M5,124 Q15,122 25,124 Q35,126 45,124" fill="none" stroke="#88c8b8" strokeWidth="0.5" opacity="0.55" />
      <path d="M70,124 Q80,122 90,124 Q100,126 110,124" fill="none" stroke="#88c8b8" strokeWidth="0.5" opacity="0.55" />
      <path d="M135,124 Q145,122 155,124 Q165,126 175,124" fill="none" stroke="#88c8b8" strokeWidth="0.5" opacity="0.55" />
      <path d="M200,124 Q210,122 220,124 Q230,126 240,124" fill="none" stroke="#88c8b8" strokeWidth="0.5" opacity="0.55" />
      <path d="M265,124 Q275,122 285,124 Q295,126 305,124" fill="none" stroke="#88c8b8" strokeWidth="0.5" opacity="0.55" />
    </svg>);

};


/* ─── Flower Pot (Chậu hoa nhiều màu) — decorative for city scenes ─── */
const FlowerPot = ({ scale = 1, colors = ['#f06090', '#daa520', '#e85040'], style = {} }) => {
  const s = 45 * scale;
  return (
    <svg viewBox="0 0 36 50" overflow="visible" style={{ width: s, height: s * 1.39, ...style }}>
      {/* Pot — terracotta clay */}
      <path d="M8,32 L28,32 L26,48 L10,48 Z" fill="#a85030" stroke="#5a2010" strokeWidth="1.2" strokeLinejoin="round" />
      <path d="M8,32 L28,32 L26,48 L10,48 Z" fill="url(#pot-shade)" opacity="0.3" />
      <ellipse cx="18" cy="32" rx="10" ry="2.5" fill="#3a1a08" stroke="#5a2010" strokeWidth="1" />
      <ellipse cx="18" cy="31" rx="10" ry="2.5" fill="#7a3a18" stroke="#5a2010" strokeWidth="1" />
      <rect x="7" y="33" width="22" height="2" fill="#c86040" opacity="0.6" />
      {/* Soil */}
      <ellipse cx="18" cy="30.5" rx="9" ry="1.5" fill="#3a2010" opacity="0.7" />

      {/* Greenery / stems behind */}
      <line x1="14" y1="30" x2="11" y2="20" stroke="#3a7a28" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="18" y1="30" x2="18" y2="14" stroke="#3a7a28" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="22" y1="30" x2="25" y2="20" stroke="#3a7a28" strokeWidth="1.2" strokeLinecap="round" />
      <line x1="16" y1="30" x2="14" y2="22" stroke="#5a9a3a" strokeWidth="1" strokeLinecap="round" />
      <line x1="20" y1="30" x2="22" y2="22" stroke="#5a9a3a" strokeWidth="1" strokeLinecap="round" />

      {/* Leaves */}
      <ellipse cx="13" cy="25" rx="2.5" ry="1.2" fill="#4a8a3a" stroke="#3a6a28" strokeWidth="0.5" transform="rotate(-30 13 25)" />
      <ellipse cx="23" cy="25" rx="2.5" ry="1.2" fill="#4a8a3a" stroke="#3a6a28" strokeWidth="0.5" transform="rotate(30 23 25)" />
      <ellipse cx="18" cy="22" rx="2" ry="1" fill="#5a9a48" stroke="#3a6a28" strokeWidth="0.5" />

      {/* Flowers — 3 colorful blooms */}
      {/* Flower 1 (left, color[0]) */}
      <g transform="translate(11 18)">
        <circle cx="0" cy="0" r="3.2" fill={colors[0]} stroke="#5a2030" strokeWidth="0.6" />
        <circle cx="-2.5" cy="-1" r="1.8" fill={colors[0]} stroke="#5a2030" strokeWidth="0.4" />
        <circle cx="2.5" cy="-1" r="1.8" fill={colors[0]} stroke="#5a2030" strokeWidth="0.4" />
        <circle cx="0" cy="-3" r="1.8" fill={colors[0]} stroke="#5a2030" strokeWidth="0.4" />
        <circle cx="-2" cy="1.5" r="1.5" fill={colors[0]} stroke="#5a2030" strokeWidth="0.4" />
        <circle cx="2" cy="1.5" r="1.5" fill={colors[0]} stroke="#5a2030" strokeWidth="0.4" />
        <circle cx="0" cy="0" r="1.4" fill="#daa520" stroke="#7a5010" strokeWidth="0.3" />
      </g>

      {/* Flower 2 (center top, color[1]) */}
      <g transform="translate(18 12)">
        <circle cx="0" cy="0" r="3.8" fill={colors[1]} stroke="#7a5010" strokeWidth="0.6" />
        <circle cx="-3" cy="-1.5" r="2.2" fill={colors[1]} stroke="#7a5010" strokeWidth="0.4" />
        <circle cx="3" cy="-1.5" r="2.2" fill={colors[1]} stroke="#7a5010" strokeWidth="0.4" />
        <circle cx="0" cy="-3.5" r="2.2" fill={colors[1]} stroke="#7a5010" strokeWidth="0.4" />
        <circle cx="-2.5" cy="2" r="1.8" fill={colors[1]} stroke="#7a5010" strokeWidth="0.4" />
        <circle cx="2.5" cy="2" r="1.8" fill={colors[1]} stroke="#7a5010" strokeWidth="0.4" />
        <circle cx="0" cy="0" r="1.6" fill="#c83030" stroke="#5a1010" strokeWidth="0.3" />
      </g>

      {/* Flower 3 (right, color[2]) */}
      <g transform="translate(25 18)">
        <circle cx="0" cy="0" r="3.2" fill={colors[2]} stroke="#5a2010" strokeWidth="0.6" />
        <circle cx="-2.5" cy="-1" r="1.8" fill={colors[2]} stroke="#5a2010" strokeWidth="0.4" />
        <circle cx="2.5" cy="-1" r="1.8" fill={colors[2]} stroke="#5a2010" strokeWidth="0.4" />
        <circle cx="0" cy="-3" r="1.8" fill={colors[2]} stroke="#5a2010" strokeWidth="0.4" />
        <circle cx="-2" cy="1.5" r="1.5" fill={colors[2]} stroke="#5a2010" strokeWidth="0.4" />
        <circle cx="2" cy="1.5" r="1.5" fill={colors[2]} stroke="#5a2010" strokeWidth="0.4" />
        <circle cx="0" cy="0" r="1.4" fill="#daa520" stroke="#7a5010" strokeWidth="0.3" />
      </g>
    </svg>);

};


/* ─── Pine Tree (Cây thông — tall slim conifer) ─── */
const PineTree = ({ scale = 1, style = {} }) => {
  const s = 100 * scale;
  return (
    <svg viewBox="0 0 60 130" overflow="visible" style={{ width: s * 0.46, height: s * 1.3, ...style }}>
      {/* Trunk */}
      <rect x="27" y="100" width="6" height="28" rx="1" fill="#6a4a2a" stroke="#3a2010" strokeWidth="1.5" />
      {/* Layered conical foliage (top to bottom, widening) */}
      <polygon points="30,8 18,38 42,38" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="30,28 14,58 46,58" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="30,50 10,82 50,82" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="30,72 6,105 54,105" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Highlight stripes on each tier */}
      <line x1="28" y1="20" x2="32" y2="20" stroke="#5a9a48" strokeWidth="0.8" opacity="0.7" />
      <line x1="26" y1="44" x2="34" y2="44" stroke="#5a9a48" strokeWidth="0.8" opacity="0.7" />
      <line x1="24" y1="68" x2="36" y2="68" stroke="#5a9a48" strokeWidth="0.8" opacity="0.7" />
    </svg>);

};


/* ─── Umbrella Tree (Cây tán dù — wide flat canopy) ─── */
const UmbrellaTree = ({ scale = 1, style = {} }) => {
  const s = 105 * scale;
  return (
    <svg viewBox="0 0 100 105" overflow="visible" style={{ width: s, height: s * 1.05, ...style }}>
      {/* Tall trunk */}
      <path d="M48,98 Q47,70 49,40 Q51,25 52,15" fill="none" stroke="#7a5a3a" strokeWidth="5" strokeLinecap="round" />
      {/* Branch curves */}
      <path d="M49,40 Q35,38 22,40" fill="none" stroke="#6a4a2a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M50,30 Q65,28 78,30" fill="none" stroke="#6a4a2a" strokeWidth="2.5" strokeLinecap="round" />
      {/* Wide flat canopy — multiple ellipses */}
      <ellipse cx="50" cy="22" rx="42" ry="14" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" />
      <ellipse cx="30" cy="26" rx="20" ry="9" fill="#4a8a4a" stroke="none" />
      <ellipse cx="70" cy="26" rx="22" ry="9" fill="#4a8a4a" stroke="none" />
      <ellipse cx="50" cy="18" rx="35" ry="8" fill="#5a9a48" stroke="none" />
      {/* Few hanging leaves */}
      <ellipse cx="20" cy="34" rx="3" ry="5" fill="#3a7a3a" transform="rotate(20 20 34)" />
      <ellipse cx="78" cy="34" rx="3" ry="5" fill="#3a7a3a" transform="rotate(-20 78 34)" />
    </svg>);

};


/* ─── Round Canopy Tree (Cây tán tròn rậm — bushy with layered leaves) ─── */
const RoundCanopyTree = ({ scale = 1, style = {} }) => {
  const s = 80 * scale;
  return (
    <svg viewBox="0 0 80 100" overflow="visible" style={{ width: s, height: s * 1.25, ...style }}>
      {/* Trunk */}
      <rect x="36" y="60" width="8" height="38" rx="2" fill="#7a5a3a" stroke="#3a2010" strokeWidth="1.5" />
      {/* Branch lines */}
      <line x1="40" y1="70" x2="32" y2="60" stroke="#6a4a2a" strokeWidth="1.2" />
      <line x1="40" y1="70" x2="48" y2="60" stroke="#6a4a2a" strokeWidth="1.2" />
      {/* Round bushy canopy — 4 overlapping circles */}
      <circle cx="40" cy="38" r="28" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.8" />
      <circle cx="22" cy="44" r="18" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" />
      <circle cx="58" cy="44" r="18" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" />
      <circle cx="40" cy="26" r="20" fill="#5a9a48" stroke="#2a5a2a" strokeWidth="1.5" />
      {/* Leaf cluster highlights */}
      <circle cx="34" cy="24" r="6" fill="#6aaa58" opacity="0.7" />
      <circle cx="48" cy="36" r="5" fill="#6aaa58" opacity="0.7" />
      <circle cx="26" cy="40" r="4" fill="#6aaa58" opacity="0.6" />
    </svg>);

};


/* ─── Cypress Tree (Cây tùng — tall thin conical) ─── */
const CypressTree = ({ scale = 1, style = {} }) => {
  const s = 110 * scale;
  return (
    <svg viewBox="0 0 40 130" overflow="visible" style={{ width: s * 0.31, height: s * 1.3, ...style }}>
      {/* Trunk */}
      <rect x="18" y="115" width="4" height="14" rx="0.8" fill="#6a4a2a" stroke="#3a2010" strokeWidth="1" />
      {/* Tall conical foliage — single elongated shape */}
      <path d="M20,4 Q12,40 10,80 Q9,110 14,118 L26,118 Q31,110 30,80 Q28,40 20,4 Z"
      fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Inner highlight */}
      <path d="M20,8 Q15,40 14,80 Q13,108 17,114"
      fill="none" stroke="#5a9a48" strokeWidth="1" opacity="0.6" />
      {/* Texture details — small horizontal marks suggesting needles */}
      {[18, 32, 46, 60, 74, 88, 100].map((y) =>
      <line key={y} x1={20 - (y - 4) * 0.18} y1={y} x2={20 + (y - 4) * 0.18} y2={y} stroke="#2a5a2a" strokeWidth="0.3" opacity="0.4" />
      )}
    </svg>);

};


/* ─── Fern Plant (Dương xỉ — ground cover with arching fronds) ─── */
const FernPlant = ({ scale = 1, style = {} }) => {
  const s = 45 * scale;
  return (
    <svg viewBox="0 0 60 40" overflow="visible" style={{ width: s * 1.33, height: s * 0.89, ...style }}>
      {/* Multiple arching fronds */}
      <path d="M30,38 Q20,20 8,12" fill="none" stroke="#3a7a3a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30,38 Q40,18 52,12" fill="none" stroke="#3a7a3a" strokeWidth="2.5" strokeLinecap="round" />
      <path d="M30,38 Q22,22 14,8" fill="none" stroke="#4a8a4a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M30,38 Q38,22 46,8" fill="none" stroke="#4a8a4a" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M30,38 Q30,18 30,4" fill="none" stroke="#5a9a48" strokeWidth="2" strokeLinecap="round" />
      {/* Small leaflets along fronds */}
      {[[15, 17], [22, 22], [38, 22], [45, 17], [25, 12], [35, 12]].map(([x, y], i) =>
      <ellipse key={i} cx={x} cy={y} rx="2" ry="1.2" fill="#5a9a48" opacity="0.85" transform={`rotate(${i * 12 - 30} ${x} ${y})`} />
      )}
    </svg>);

};


/* ─── Hanging Vine (Dây leo) — curving vine with leaves hanging down ─── */
const HangingVine = ({ scale = 1, length = 100, style = {} }) => {
  const s = 30 * scale;
  const h = length * scale;
  // Generate leaf points along the curve
  const leaves = [];
  const numLeaves = Math.floor(length / 14);
  for (let i = 0; i < numLeaves; i++) {
    const t = (i + 1) / (numLeaves + 1);
    const y = t * length;
    // Curve: x oscillates slightly
    const x = 15 + Rsin(t * 4) * 4;
    leaves.push({ x, y });
  }
  return (
    <svg viewBox={'0 0 30 ' + length} overflow="visible" style={{ width: s, height: h, ...style }}>
      {/* Main vine stem (curved) */}
      <path d={'M15,0 ' + leaves.map((l) => 'L' + l.x + ',' + l.y).join(' ')}
      fill="none" stroke="#5a3a18" strokeWidth="1.5" strokeLinecap="round" />
      {/* Leaves — small ellipses alternating sides */}
      {leaves.map((l, i) =>
      <g key={i}>
          <ellipse cx={l.x + (i % 2 === 0 ? -4 : 4)} cy={l.y}
        rx="3.5" ry="1.6" fill={i % 2 === 0 ? '#4a8a4a' : '#3a7a3a'}
        stroke="#2a5a2a" strokeWidth="0.4"
        transform={'rotate(' + (i % 2 === 0 ? -30 : 30) + ' ' + (l.x + (i % 2 === 0 ? -4 : 4)) + ' ' + l.y + ')'} />
        </g>
      )}
      {/* Tip leaf */}
      <ellipse cx="15" cy={length - 2} rx="2.5" ry="3.5" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="0.5" />
    </svg>);

};


/* ─── Big Canopy Tree (Đại thụ — massive ancient tree with extremely wide canopy) ─── */
const BigCanopyTree = ({ scale = 1, style = {} }) => {
  const s = 180 * scale;
  return (
    <svg viewBox="0 0 180 200" overflow="visible" style={{ width: s, height: s * 1.11, ...style }}>
      {/* Massive thick trunk */}
      <path d="M82,196 L78,140 Q76,100 80,80 Q88,60 92,40 L100,40 Q104,60 100,80 Q98,100 96,140 L98,196 Z"
      fill="#7a5a3a" stroke="#3a2010" strokeWidth="2.5" />
      {/* Trunk shadow/highlight */}
      <path d="M82,196 L80,140 Q78,100 82,80" fill="none" stroke="#5a3a18" strokeWidth="1.2" />
      <path d="M98,196 L96,140 Q94,100 98,80" fill="none" stroke="#9a7a5a" strokeWidth="1" opacity="0.5" />
      {/* Branch arms */}
      <path d="M90,60 Q60,55 30,60" fill="none" stroke="#6a4a2a" strokeWidth="4" strokeLinecap="round" />
      <path d="M90,55 Q120,50 150,55" fill="none" stroke="#6a4a2a" strokeWidth="4" strokeLinecap="round" />
      <path d="M90,40 Q70,30 50,28" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      <path d="M90,40 Q110,30 130,28" fill="none" stroke="#6a4a2a" strokeWidth="3" strokeLinecap="round" />
      {/* Massive layered canopy — 5+ overlapping ellipses */}
      <ellipse cx="90" cy="30" rx="80" ry="32" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="2" />
      <ellipse cx="40" cy="44" rx="35" ry="20" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.5" />
      <ellipse cx="140" cy="44" rx="35" ry="20" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.5" />
      <ellipse cx="90" cy="18" rx="55" ry="18" fill="#5a9a48" stroke="#2a5a2a" strokeWidth="1.5" />
      <ellipse cx="60" cy="30" rx="22" ry="12" fill="#4a8a4a" stroke="none" />
      <ellipse cx="120" cy="30" rx="22" ry="12" fill="#4a8a4a" stroke="none" />
      {/* Leaf cluster highlights for dimension */}
      <circle cx="75" cy="22" r="8" fill="#6aaa58" opacity="0.6" />
      <circle cx="105" cy="22" r="8" fill="#6aaa58" opacity="0.6" />
      <circle cx="50" cy="38" r="6" fill="#6aaa58" opacity="0.5" />
      <circle cx="130" cy="38" r="6" fill="#6aaa58" opacity="0.5" />
    </svg>);

};

export { Lotus, Bamboo, CoconutTree, GrassTuft, Flower, MaiTree, DaoTree, BroadTree, Haystack, AncientTree, BananaTree, FruitTree, BambooFence, MangoTree, FlowerGarden, TallBananaTree, StarFruitTree, DistantMangrove, FlowerPot, PineTree, UmbrellaTree, RoundCanopyTree, CypressTree, FernPlant, HangingVine, BigCanopyTree };
