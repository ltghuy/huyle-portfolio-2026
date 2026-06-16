// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

/* ─── Dense Forest Backdrop — silhouette of many trees stacked together ─── */
const DenseForestBackdrop = ({ scale = 1, style = {} }) => {
  const s = 400 * scale;
  return (
    <svg viewBox="0 0 400 120" overflow="visible" style={{ width: s, height: s * 0.3, ...style }}>
      {/* Layer 1 — furthest back, very faded */}
      <g opacity="0.35">
        {[15, 45, 80, 120, 165, 210, 250, 295, 340, 380].map((x, i) =>
        <g key={'l1-' + i}>
            <rect x={x - 2} y={70 + i % 3 * 4} width="4" height="40" fill="#5a7a5a" />
            <ellipse cx={x} cy={60 + i % 4 * 5} rx={12 + i % 3 * 3} ry={10 + i % 4 * 2} fill="#5a8a5a" stroke="#4a7a4a" strokeWidth="0.8" />
          </g>
        )}
      </g>
      {/* Layer 2 — mid distance, less faded */}
      <g opacity="0.55">
        {[25, 60, 100, 140, 185, 230, 275, 315, 360].map((x, i) =>
        <g key={'l2-' + i}>
            <rect x={x - 2.5} y={75 + i % 3 * 5} width="5" height="35" fill="#4a7a3a" />
            <ellipse cx={x} cy={68 + i % 4 * 4} rx={14 + i % 3 * 3} ry={11 + i % 4 * 2} fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="0.8" />
          </g>
        )}
      </g>
      {/* Layer 3 — closer, more vivid */}
      <g opacity="0.78">
        {[35, 70, 115, 160, 205, 250, 295, 340].map((x, i) =>
        <g key={'l3-' + i}>
            <rect x={x - 3} y={80 + i % 3 * 3} width="6" height="30" fill="#4a6a2a" />
            <ellipse cx={x} cy={72 + i % 4 * 3} rx={16 + i % 3 * 4} ry={12 + i % 4 * 2} fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="0.8" />
          </g>
        )}
      </g>
      {/* Underbrush cluster at bottom */}
      <g>
        {[10, 50, 90, 130, 170, 210, 250, 290, 330, 370].map((x, i) =>
        <ellipse key={'br-' + i} cx={x} cy="108" rx={18 + i % 3 * 4} ry={8 + i % 2 * 3}
        fill={i % 2 === 0 ? '#3a7a3a' : '#4a8a4a'} stroke="#2a5a2a" strokeWidth="0.6" />
        )}
      </g>
    </svg>);

};


/* ─── Banana Leaf Plant (Lá chuối/Lá xẻ — tropical split-leaf cluster) ─── */
const BananaLeafPlant = ({ scale = 1, style = {} }) => {
  const s = 80 * scale;
  return (
    <svg viewBox="0 0 80 90" overflow="visible" style={{ width: s, height: s * 1.125, ...style }}>
      {/* Stem center */}
      <rect x="38" y="60" width="4" height="28" rx="1" fill="#5a3a18" stroke="#2a1a08" strokeWidth="0.6" />
      {/* Long banana-shaped leaves with split edges, arching outward */}
      {/* Leaf 1 — far left, arching down */}
      <g transform="translate(40 60)">
        <path d="M0,0 Q-18,-5 -34,-8 Q-38,12 -30,28 Q-15,16 0,0 Z"
        fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="0" y1="0" x2="-32" y2="-6" stroke="#2a5a2a" strokeWidth="0.8" />
        {/* Split edges */}
        <path d="M-32,-7 L-30,-2 M-28,-9 L-26,-4 M-24,-11 L-22,-6 M-20,-13 L-18,-8" stroke="#2a5a2a" strokeWidth="0.5" />
      </g>
      {/* Leaf 2 — upper left, vertical */}
      <g transform="translate(40 60)">
        <path d="M0,0 Q-10,-25 -16,-50 Q-6,-52 4,-50 Q2,-25 0,0 Z"
        fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="0" y1="0" x2="-6" y2="-48" stroke="#2a5a2a" strokeWidth="0.8" />
        {/* Split edges */}
        <path d="M-10,-46 L-8,-42 M-12,-38 L-10,-34 M-13,-30 L-11,-26 M-14,-22 L-12,-18" stroke="#2a5a2a" strokeWidth="0.5" />
      </g>
      {/* Leaf 3 — straight up */}
      <g transform="translate(40 60)">
        <path d="M0,0 Q-3,-30 -2,-58 Q0,-60 2,-58 Q3,-30 0,0 Z"
        fill="#5a9a48" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="0" y1="0" x2="0" y2="-55" stroke="#2a5a2a" strokeWidth="0.8" />
      </g>
      {/* Leaf 4 — upper right, vertical */}
      <g transform="translate(40 60)">
        <path d="M0,0 Q10,-25 16,-50 Q6,-52 -4,-50 Q-2,-25 0,0 Z"
        fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="0" y1="0" x2="6" y2="-48" stroke="#2a5a2a" strokeWidth="0.8" />
        {/* Split edges */}
        <path d="M10,-46 L8,-42 M12,-38 L10,-34 M13,-30 L11,-26 M14,-22 L12,-18" stroke="#2a5a2a" strokeWidth="0.5" />
      </g>
      {/* Leaf 5 — far right, arching down */}
      <g transform="translate(40 60)">
        <path d="M0,0 Q18,-5 34,-8 Q38,12 30,28 Q15,16 0,0 Z"
        fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
        <line x1="0" y1="0" x2="32" y2="-6" stroke="#2a5a2a" strokeWidth="0.8" />
        <path d="M32,-7 L30,-2 M28,-9 L26,-4 M24,-11 L22,-6 M20,-13 L18,-8" stroke="#2a5a2a" strokeWidth="0.5" />
      </g>
    </svg>);

};


/* ─── Tall Grass Cluster (Bụi cỏ cao — pointy grass blades growing in clumps) ─── */
const TallGrassCluster = ({ scale = 1, style = {} }) => {
  const s = 55 * scale;
  return (
    <svg viewBox="0 0 70 60" overflow="visible" style={{ width: s * 1.27, height: s * 1.09, ...style }}>
      {/* Multiple grass blades shooting up */}
      <path d="M35,58 Q33,40 28,15" fill="none" stroke="#4a8a4a" strokeWidth="2" strokeLinecap="round" />
      <path d="M35,58 Q35,38 37,10" fill="none" stroke="#3a7a3a" strokeWidth="2" strokeLinecap="round" />
      <path d="M35,58 Q38,40 44,18" fill="none" stroke="#5a9a48" strokeWidth="2" strokeLinecap="round" />
      <path d="M35,58 Q30,42 22,20" fill="none" stroke="#4a8a4a" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M35,58 Q40,42 50,22" fill="none" stroke="#3a7a3a" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M35,58 Q26,44 15,28" fill="none" stroke="#4a8a4a" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M35,58 Q44,44 55,30" fill="none" stroke="#5a9a48" strokeWidth="1.6" strokeLinecap="round" />
      <path d="M35,58 Q34,46 30,35" fill="none" stroke="#3a7a3a" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M35,58 Q36,46 40,35" fill="none" stroke="#4a8a4a" strokeWidth="1.4" strokeLinecap="round" />
      {/* Pointy tips (slight thickening at top of each blade) */}
      <ellipse cx="28" cy="14" rx="1" ry="2.5" fill="#4a8a4a" transform="rotate(-15 28 14)" />
      <ellipse cx="37" cy="10" rx="1" ry="2.5" fill="#3a7a3a" />
      <ellipse cx="44" cy="17" rx="1" ry="2.5" fill="#5a9a48" transform="rotate(15 44 17)" />
      <ellipse cx="22" cy="19" rx="0.8" ry="2" fill="#4a8a4a" transform="rotate(-20 22 19)" />
      <ellipse cx="50" cy="21" rx="0.8" ry="2" fill="#3a7a3a" transform="rotate(20 50 21)" />
    </svg>);

};


/* ─── Monstera Leaf Plant (Cây trầu bà lá xẻ) — large split-edged tropical leaves ─── */
const MonsteraPlant = ({ scale = 1, style = {} }) => {
  const s = 70 * scale;
  return (
    <svg viewBox="0 0 70 75" overflow="visible" style={{ width: s, height: s * 1.07, ...style }}>
      {/* Stem */}
      <rect x="33" y="55" width="4" height="20" rx="1" fill="#5a3a18" stroke="#2a1a08" strokeWidth="0.6" />
      {/* Monstera leaves with characteristic split holes */}
      {/* Leaf 1 — left big */}
      <g transform="translate(35 55) rotate(-25)">
        <path d="M0,0 Q-25,-5 -32,-25 Q-10,-30 0,0 Z" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Splits/holes */}
        <path d="M-15,-12 L-18,-22" stroke="#2a5a2a" strokeWidth="0.6" />
        <path d="M-22,-10 L-26,-20" stroke="#2a5a2a" strokeWidth="0.6" />
        <ellipse cx="-20" cy="-16" rx="2" ry="1" fill="#3a6a3a" />
        <line x1="0" y1="0" x2="-18" y2="-22" stroke="#2a5a2a" strokeWidth="0.8" />
      </g>
      {/* Leaf 2 — top */}
      <g transform="translate(35 55) rotate(0)">
        <path d="M0,0 Q-8,-20 0,-40 Q8,-20 0,0 Z" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Splits */}
        <line x1="0" y1="0" x2="0" y2="-38" stroke="#2a5a2a" strokeWidth="0.8" />
        <path d="M-4,-12 L-2,-16 M-5,-22 L-3,-26 M4,-12 L2,-16 M5,-22 L3,-26" stroke="#2a5a2a" strokeWidth="0.5" />
      </g>
      {/* Leaf 3 — right big */}
      <g transform="translate(35 55) rotate(25)">
        <path d="M0,0 Q25,-5 32,-25 Q10,-30 0,0 Z" fill="#5a9a48" stroke="#2a5a2a" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="M15,-12 L18,-22" stroke="#2a5a2a" strokeWidth="0.6" />
        <path d="M22,-10 L26,-20" stroke="#2a5a2a" strokeWidth="0.6" />
        <ellipse cx="20" cy="-16" rx="2" ry="1" fill="#4a8a4a" />
        <line x1="0" y1="0" x2="18" y2="-22" stroke="#2a5a2a" strokeWidth="0.8" />
      </g>
    </svg>);

};


/* ─── Aquatic Plant Strip (Cây thuỷ sinh — distant shoreline vegetation) ─── */
const AquaticPlantStrip = ({ scale = 1, style = {} }) => {
  const s = 400 * scale;
  return (
    <svg viewBox="0 0 400 90" overflow="visible" style={{ width: s, height: s * 0.225, ...style }}>
      {/* === Lily pads floating on water surface (back row) === */}
      {[40, 90, 145, 200, 255, 310, 365].map((x, i) =>
      <g key={'lp-' + i} opacity="0.7">
          <ellipse cx={x} cy="60" rx="14" ry="3" fill="#4a8a4a" stroke="#2a6a2a" strokeWidth="0.6" />
          <ellipse cx={x + 4} cy="58" rx="6" ry="1.5" fill="#5a9a48" opacity="0.6" />
        </g>
      )}

      {/* === Reed clusters (cỏ lác) along the shoreline === */}
      {[20, 70, 120, 170, 220, 270, 320, 370].map((x, i) =>
      <g key={'reed-' + i} opacity={0.85}>
          {/* Cluster of tall reeds */}
          <line x1={x} y1="65" x2={x - 3} y2="35" stroke="#5a8a3a" strokeWidth="1.3" strokeLinecap="round" />
          <line x1={x + 2} y1="65" x2={x + 1} y2="30" stroke="#4a7a2a" strokeWidth="1.5" strokeLinecap="round" />
          <line x1={x + 4} y1="65" x2={x + 5} y2="32" stroke="#5a8a3a" strokeWidth="1.3" strokeLinecap="round" />
          <line x1={x + 6} y1="65" x2={x + 8} y2="36" stroke="#4a7a2a" strokeWidth="1.2" strokeLinecap="round" />
          <line x1={x - 2} y1="65" x2={x - 4} y2="38" stroke="#5a8a3a" strokeWidth="1.2" strokeLinecap="round" />
          {/* Reed heads (cattails) on a couple stalks */}
          <rect x={x} y="29" width="2" height="6" rx="0.8" fill="#6a4a18" />
          <rect x={x + 4} y="31" width="2" height="5" rx="0.8" fill="#6a4a18" />
        </g>
      )}

      {/* === Water hyacinth (Bèo lục bình) clusters === */}
      {[50, 130, 230, 290].map((x, i) =>
      <g key={'hy-' + i} opacity="0.8">
          {/* Bulbous floating bases */}
          <ellipse cx={x} cy="62" rx="9" ry="3" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="0.6" />
          {/* Heart-shaped leaves rising up */}
          <path d={`M${x - 4},62 Q${x - 6},54 ${x - 3},50 Q${x},48 ${x - 1},56 Z`} fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="0.5" />
          <path d={`M${x + 4},62 Q${x + 6},54 ${x + 3},50 Q${x},48 ${x + 1},56 Z`} fill="#5a9a48" stroke="#2a5a2a" strokeWidth="0.5" />
          <path d={`M${x},62 Q${x - 1},54 ${x + 1},48 Q${x + 2},48 ${x + 1},58 Z`} fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="0.5" />
          {/* Small purple flower on one */}
          {i % 2 === 0 &&
        <g>
              <circle cx={x + 1} cy="46" r="1.8" fill="#a060c0" stroke="#6a4080" strokeWidth="0.4" />
              <circle cx={x + 1} cy="46" r="0.8" fill="#daa080" />
            </g>
        }
        </g>
      )}

      {/* === Tall water grass blades scattered === */}
      {[15, 60, 105, 150, 190, 240, 280, 335, 380].map((x, i) =>
      <g key={'grass-' + i} opacity="0.65">
          <path d={`M${x},66 Q${x - 1},50 ${x - 3},25`} fill="none" stroke="#5a9a48" strokeWidth="1" strokeLinecap="round" />
          <path d={`M${x + 2},66 Q${x + 3},50 ${x + 5},28`} fill="none" stroke="#4a8a4a" strokeWidth="1" strokeLinecap="round" />
          <path d={`M${x - 1},66 Q${x - 3},50 ${x - 6},32`} fill="none" stroke="#5a9a48" strokeWidth="0.9" strokeLinecap="round" />
        </g>
      )}

      {/* === Pink lotus blossoms in a few spots === */}
      {[100, 180, 310].map((x, i) =>
      <g key={'lotus-' + i} opacity="0.85">
          {/* Petals */}
          <ellipse cx={x} cy="54" rx="2.5" ry="6" fill="#f0a0b8" stroke="#c87898" strokeWidth="0.4" />
          <ellipse cx={x} cy="54" rx="2.5" ry="6" fill="#f0a0b8" stroke="#c87898" strokeWidth="0.4" transform={`rotate(45 ${x} 54)`} />
          <ellipse cx={x} cy="54" rx="2.5" ry="6" fill="#f4b0c4" stroke="#c87898" strokeWidth="0.4" transform={`rotate(90 ${x} 54)`} />
          <ellipse cx={x} cy="54" rx="2.5" ry="6" fill="#f4b0c4" stroke="#c87898" strokeWidth="0.4" transform={`rotate(-45 ${x} 54)`} />
          {/* Center */}
          <circle cx={x} cy="54" r="1.5" fill="#f5dc70" />
        </g>
      )}

      {/* === Small ripples on water surface near plants === */}
      {[35, 110, 175, 250, 325].map((x, i) =>
      <ellipse key={'ri-' + i} cx={x} cy="78" rx="5" ry="0.8" fill="none" stroke="#7aaac0" strokeWidth="0.4" opacity="0.5" />
      )}
    </svg>);

};

export { DenseForestBackdrop, BananaLeafPlant, TallGrassCluster, MonsteraPlant, AquaticPlantStrip };
