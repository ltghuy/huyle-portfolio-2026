// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";
import { Lotus } from "./elements";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rcos = (x) => Math.round(Math.cos(x) * 1e6) / 1e6;
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

/* Hội An scene components. */

const HoiAnTown = ({ scale = 1, style = {} }) => {
  const s = 260 * scale;
  // Hội An vector palette — yellow ochre + dark brown tile roofs
  const WALL_LIGHT = "#f0c46a";
  const WALL = "#e8b048";
  const WALL_SHADE = "#c89030";
  const ROOF = "#4a2818";
  const ROOF_LIGHT = "#6a3820";
  const ROOF_DARK = "#2a1408";
  const BRICK = "#b86048";
  const BRICK_DARK = "#7a3a28";
  const SHUTTER = "#3a5a4a";
  const SHUTTER_LIGHT = "#5a8070";
  const DOOR = "#3a1810";
  const DOOR_LIGHT = "#5a3018";
  const SIDEWALK = "#cbc4b0";
  const SIDEWALK_DARK = "#9a9078";
  const LINE = "#2a1408";

  // Brick-arch decorative band (semi-circular brick voussoirs)
  const BrickArch = ({ x, y, w, h = 3 }) => (
    <g>
      <rect x={x} y={y} width={w} height={h} fill={BRICK} stroke={BRICK_DARK} strokeWidth="0.4"/>
      {Array.from({ length: Math.floor(w / 3) }).map((_, i) => (
        <path key={i} d={`M${x + 0.5 + i * 3},${y + h} a1.25,1.25 0 0,1 2.5,0`}
          fill="none" stroke={BRICK_DARK} strokeWidth="0.35"/>
      ))}
    </g>
  );

  // Shuttered window (optionally with arched brick top; optional open variant = shutters folded back showing warm interior + tiny figure)
  const Window = ({ x, y, w = 8, h = 14, arched = false, open = false }) => (
    <g>
      {arched && (
        <path d={`M${x - 0.5},${y} L${x - 0.5},${y - 2} Q${x + w/2},${y - 5} ${x + w + 0.5},${y - 2} L${x + w + 0.5},${y} Z`}
          fill={BRICK} stroke={BRICK_DARK} strokeWidth="0.5"/>
      )}
      {open ? (
        <g>
          {/* Warm-lit interior */}
          <rect x={x} y={y} width={w} height={h} fill="#f8d060" stroke={LINE} strokeWidth="0.6"/>
          <rect x={x + 0.6} y={y + 0.6} width={w - 1.2} height={h - 1.2} fill="#ffe890" opacity="0.85"/>
          {/* Faint silhouette of a person/figure inside */}
          <ellipse cx={x + w/2} cy={y + h * 0.45} rx={w * 0.18} ry={h * 0.18} fill="#8a4828" opacity="0.55"/>
          <rect x={x + w/2 - w * 0.22} y={y + h * 0.55} width={w * 0.44} height={h * 0.35} fill="#8a4828" opacity="0.55" rx="0.6"/>
          {/* Shutters folded open against the wall on either side */}
          <rect x={x - 2.4} y={y - 0.4} width="2.4" height={h + 0.8} fill={SHUTTER} stroke={LINE} strokeWidth="0.5"/>
          <line x1={x - 1.2} y1={y + 0.4} x2={x - 1.2} y2={y + h - 0.4} stroke={SHUTTER_LIGHT} strokeWidth="0.3"/>
          <rect x={x + w} y={y - 0.4} width="2.4" height={h + 0.8} fill={SHUTTER} stroke={LINE} strokeWidth="0.5"/>
          <line x1={x + w + 1.2} y1={y + 0.4} x2={x + w + 1.2} y2={y + h - 0.4} stroke={SHUTTER_LIGHT} strokeWidth="0.3"/>
          {/* Window frame muntin */}
          <line x1={x + w/2} y1={y} x2={x + w/2} y2={y + h} stroke="#a06010" strokeWidth="0.4"/>
        </g>
      ) : (
        <g>
          <rect x={x} y={y} width={w} height={h} fill={SHUTTER} stroke={LINE} strokeWidth="0.6"/>
          <line x1={x + w/2} y1={y} x2={x + w/2} y2={y + h} stroke={LINE} strokeWidth="0.5"/>
          <line x1={x + w/4} y1={y + 1} x2={x + w/4} y2={y + h - 1} stroke={SHUTTER_LIGHT} strokeWidth="0.3"/>
          <line x1={x + 3*w/4} y1={y + 1} x2={x + 3*w/4} y2={y + h - 1} stroke={SHUTTER_LIGHT} strokeWidth="0.3"/>
        </g>
      )}
    </g>
  );

  return (
    <svg viewBox="0 0 260 130" overflow="visible" style={{ width: s, height: s * 0.5, ...style }}>

      {/* === SIDEWALK strip === */}
      <rect x="0" y="118" width="260" height="12" fill={SIDEWALK} stroke={SIDEWALK_DARK} strokeWidth="0.6"/>
      <line x1="0" y1="122" x2="260" y2="122" stroke={SIDEWALK_DARK} strokeWidth="0.3" opacity="0.6"/>
      {Array.from({ length: 13 }).map((_, i) => (
        <line key={'sw' + i} x1={18 + i * 20} y1="122" x2={18 + i * 20} y2="128" stroke={SIDEWALK_DARK} strokeWidth="0.3" opacity="0.55"/>
      ))}

      {/* ═══════════════════════════════════════
          BUILDING 1 — far left, 2-story, hanging lanterns
          ═══════════════════════════════════════ */}
      <rect x="0" y="42" width="48" height="76" fill={WALL} stroke={LINE} strokeWidth="1"/>
      <path d="M-3,42 L51,42 L48,30 L0,30 Z" fill={ROOF} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round"/>
      <rect x="-3" y="40" width="54" height="2.5" fill={ROOF_DARK}/>
      {Array.from({ length: 12 }).map((_, i) => (
        <line key={'r1t' + i} x1={-2 + i * 4.5} y1="42" x2={-1 + i * 4.5} y2="30" stroke={ROOF_LIGHT} strokeWidth="0.4" opacity="0.6"/>
      ))}
      <BrickArch x={4} y={76} w={40} h={3.5}/>
      <line x1="0" y1="80" x2="48" y2="80" stroke={LINE} strokeWidth="0.5"/>
      <Window x={6} y={56} w={10} h={16} open={true}/>
      <Window x={30} y={56} w={10} h={16}/>
      {/* Ground-floor doors */}
      <rect x="6" y="90" width="14" height="28" fill={DOOR} stroke={LINE} strokeWidth="0.8"/>
      <line x1="13" y1="90" x2="13" y2="118" stroke={DOOR_LIGHT} strokeWidth="0.4"/>
      <rect x="26" y="90" width="14" height="28" fill={DOOR} stroke={LINE} strokeWidth="0.8"/>
      <line x1="33" y1="90" x2="33" y2="118" stroke={DOOR_LIGHT} strokeWidth="0.4"/>
      {/* Hanging lanterns under eaves */}
      {[8, 18, 28, 38].map((cx, i) => (
        <g key={'l1' + i} className="hoian-lantern" style={{ animationDelay: `${i * 0.2}s` }}>
          <line x1={cx} y1="42" x2={cx} y2="46" stroke={LINE} strokeWidth="0.4"/>
          <ellipse cx={cx} cy="49" rx="1.8" ry="2.4" fill="#c83030" stroke="#5a1a10" strokeWidth="0.5"/>
          <line x1={cx} y1="51.4" x2={cx} y2="53" stroke="#c83030" strokeWidth="0.4"/>
        </g>
      ))}

      {/* ═══════════════════════════════════════
          BUILDING 2 — 2-story w/ balcony + HỘI AN sign
          ═══════════════════════════════════════ */}
      <rect x="48" y="36" width="62" height="82" fill={WALL_LIGHT} stroke={LINE} strokeWidth="1"/>
      <path d="M45,36 L113,36 L109,22 L49,22 Z" fill={ROOF} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round"/>
      <rect x="45" y="34" width="68" height="2.5" fill={ROOF_DARK}/>
      {Array.from({ length: 15 }).map((_, i) => (
        <line key={'r2t' + i} x1={46 + i * 4.5} y1="36" x2={47 + i * 4.5} y2="22" stroke={ROOF_LIGHT} strokeWidth="0.4" opacity="0.6"/>
      ))}
      {/* Brick band between floors */}
      <BrickArch x={50} y={74} w={58} h={3.5}/>
      <line x1="48" y1="78" x2="110" y2="78" stroke={LINE} strokeWidth="0.5"/>
      {/* Balcony rail */}
      <rect x="52" y="71.5" width="54" height="2" fill={WALL_SHADE} stroke={LINE} strokeWidth="0.4"/>
      {/* Three arched upper windows */}
      <Window x={54} y={50} w={9} h={20} arched={true}/>
      <Window x={73} y={50} w={9} h={20} arched={true} open={true}/>
      <Window x={92} y={50} w={9} h={20} arched={true}/>
      {/* "HỘI AN" sign */}
      <rect x="68" y="84" width="24" height="6.5" fill="#f8e8c8" stroke={LINE} strokeWidth="0.5"/>
      <text x="80" y="89" fontSize="3.8" fill={DOOR} textAnchor="middle" fontFamily="serif" fontWeight="bold">HOI AN</text>
      {/* Ground-floor: side door, center wider door, side window */}
      <rect x="52" y="94" width="11" height="24" fill={DOOR} stroke={LINE} strokeWidth="0.8"/>
      <line x1="57.5" y1="94" x2="57.5" y2="118" stroke={DOOR_LIGHT} strokeWidth="0.4"/>
      <rect x="71" y="94" width="14" height="24" fill={DOOR_LIGHT} stroke={LINE} strokeWidth="0.8"/>
      <line x1="78" y1="94" x2="78" y2="118" stroke={DOOR} strokeWidth="0.5"/>
      <Window x={94} y={96} w={11} h={14}/>
      {/* Front step */}
      <rect x="69" y="118" width="18" height="2" fill={SIDEWALK_DARK}/>

      {/* ═══════════════════════════════════════
          BUILDING 3 — center, long single-story
          ═══════════════════════════════════════ */}
      <rect x="110" y="50" width="60" height="68" fill={WALL} stroke={LINE} strokeWidth="1"/>
      <path d="M107,50 L173,50 L169,38 L111,38 Z" fill={ROOF} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round"/>
      <rect x="107" y="48" width="66" height="2.5" fill={ROOF_DARK}/>
      {Array.from({ length: 14 }).map((_, i) => (
        <line key={'r3t' + i} x1={109 + i * 4.6} y1="50" x2={110 + i * 4.6} y2="38" stroke={ROOF_LIGHT} strokeWidth="0.4" opacity="0.6"/>
      ))}
      {/* Decorative brick arch band */}
      <BrickArch x={113} y={62} w={54} h={4}/>
      {/* Row of openings: window, door, window, door */}
      <Window x={115} y={78} w={9} h={18} open={true}/>
      <rect x="129" y="78" width="11" height="40" fill={DOOR_LIGHT} stroke={LINE} strokeWidth="0.8"/>
      <line x1="134.5" y1="78" x2="134.5" y2="118" stroke={DOOR} strokeWidth="0.5"/>
      <Window x={145} y={78} w={9} h={18}/>
      <rect x="158" y="78" width="11" height="40" fill={DOOR} stroke={LINE} strokeWidth="0.8"/>
      <line x1="163.5" y1="78" x2="163.5" y2="118" stroke={DOOR_LIGHT} strokeWidth="0.4"/>
      {/* Step */}
      <rect x="127" y="118" width="15" height="2" fill={SIDEWALK_DARK}/>

      {/* ═══════════════════════════════════════
          BUILDING 4 — 2-story with balcony
          ═══════════════════════════════════════ */}
      <rect x="170" y="38" width="52" height="80" fill={WALL_LIGHT} stroke={LINE} strokeWidth="1"/>
      <path d="M167,38 L225,38 L221,24 L171,24 Z" fill={ROOF} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round"/>
      <rect x="167" y="36" width="58" height="2.5" fill={ROOF_DARK}/>
      {Array.from({ length: 13 }).map((_, i) => (
        <line key={'r4t' + i} x1={168 + i * 4.5} y1="38" x2={169 + i * 4.5} y2="24" stroke={ROOF_LIGHT} strokeWidth="0.4" opacity="0.6"/>
      ))}
      <BrickArch x={172} y={74} w={48} h={3.5}/>
      <line x1="170" y1="78" x2="222" y2="78" stroke={LINE} strokeWidth="0.5"/>
      <rect x="174" y="71.5" width="44" height="2" fill={WALL_SHADE} stroke={LINE} strokeWidth="0.4"/>
      {/* Upper arched windows */}
      <Window x={175} y={52} w={9} h={18} arched={true}/>
      <Window x={191} y={52} w={9} h={18} arched={true} open={true}/>
      <Window x={207} y={52} w={9} h={18} arched={true}/>
      {/* Ground-floor doors + side window */}
      <rect x="174" y="92" width="12" height="26" fill={DOOR} stroke={LINE} strokeWidth="0.8"/>
      <line x1="180" y1="92" x2="180" y2="118" stroke={DOOR_LIGHT} strokeWidth="0.4"/>
      <rect x="190" y="92" width="13" height="26" fill={DOOR_LIGHT} stroke={LINE} strokeWidth="0.8"/>
      <line x1="196.5" y1="92" x2="196.5" y2="118" stroke={DOOR} strokeWidth="0.5"/>
      <Window x={208} y={96} w={11} h={14}/>

      {/* ═══════════════════════════════════════
          BUILDING 5 — far right, 2-story narrower
          ═══════════════════════════════════════ */}
      <rect x="222" y="44" width="38" height="74" fill={WALL} stroke={LINE} strokeWidth="1"/>
      <path d="M219,44 L263,44 L260,32 L222,32 Z" fill={ROOF} stroke={LINE} strokeWidth="1.2" strokeLinejoin="round"/>
      <rect x="219" y="42" width="44" height="2.5" fill={ROOF_DARK}/>
      {Array.from({ length: 10 }).map((_, i) => (
        <line key={'r5t' + i} x1={220 + i * 4.5} y1="44" x2={221 + i * 4.5} y2="32" stroke={ROOF_LIGHT} strokeWidth="0.4" opacity="0.6"/>
      ))}
      <BrickArch x={224} y={78} w={34} h={3.5}/>
      <line x1="222" y1="82" x2="260" y2="82" stroke={LINE} strokeWidth="0.5"/>
      <rect x="225" y="75.5" width="32" height="2" fill={WALL_SHADE} stroke={LINE} strokeWidth="0.4"/>
      <Window x={226} y={58} w={10} h={18}/>
      <Window x={245} y={58} w={10} h={18}/>
      <rect x="228" y="94" width="10" height="24" fill={DOOR} stroke={LINE} strokeWidth="0.8"/>
      <line x1="233" y1="94" x2="233" y2="118" stroke={DOOR_LIGHT} strokeWidth="0.4"/>
      <Window x={245} y={96} w={11} h={14} open={true}/>

      {/* ═══════════════════════════════════════
          CLAY LOTUS URNS (chum sành / chậu hoa sen) — terracotta pots with lotus flowers in front of doors
          ═══════════════════════════════════════ */}
      {[44, 80, 132, 168, 215, 240].map((x, i) => {
        // Alternate urn sizes + lotus flower colors for variety
        const big = i % 2 === 0;
        const urnTop = big ? 108 : 110;
        const urnBot = 118;
        const halfW = big ? 5 : 4;
        const lotusColor = i % 3 === 0 ? '#f0a8c8' : i % 3 === 1 ? '#f8d0d8' : '#e8c8b0';
        const lotusDark = i % 3 === 0 ? '#c87898' : i % 3 === 1 ? '#d8a0a8' : '#b89878';
        return (
          <g key={'urn' + i}>
            {/* Urn body — terracotta bulging clay pot */}
            <path d={`M${x - halfW},${urnTop}
                      Q${x - halfW - 1.6},${urnTop + 4} ${x - halfW},${urnBot}
                      L${x + halfW},${urnBot}
                      Q${x + halfW + 1.6},${urnTop + 4} ${x + halfW},${urnTop} Z`}
              fill="#a04828" stroke="#5a2010" strokeWidth="0.7"/>
            {/* Lip / rim */}
            <ellipse cx={x} cy={urnTop} rx={halfW + 0.6} ry="0.8" fill="#7a2818" stroke="#5a2010" strokeWidth="0.4"/>
            <ellipse cx={x} cy={urnTop} rx={halfW - 0.4} ry="0.5" fill="#3a1408"/>
            {/* Terracotta texture stripes */}
            <path d={`M${x - halfW * 0.9},${urnTop + 3} Q${x},${urnTop + 4} ${x + halfW * 0.9},${urnTop + 3}`}
              fill="none" stroke="#5a2010" strokeWidth="0.3" opacity="0.6"/>
            <path d={`M${x - halfW * 0.85},${urnTop + 7} Q${x},${urnTop + 8} ${x + halfW * 0.85},${urnTop + 7}`}
              fill="none" stroke="#5a2010" strokeWidth="0.3" opacity="0.55"/>
            {/* Highlight */}
            <path d={`M${x - halfW + 0.5},${urnTop + 2} Q${x - halfW - 0.4},${urnTop + 6} ${x - halfW + 0.5},${urnBot - 1}`}
              fill="none" stroke="#c87858" strokeWidth="0.4" opacity="0.7"/>

            {/* Lotus pads sitting on the soil at the rim */}
            <ellipse cx={x - 1.5} cy={urnTop - 0.2} rx="2.4" ry="0.7" fill="#4a8a3a" stroke="#2a6a1a" strokeWidth="0.3"/>
            <ellipse cx={x + 1.8} cy={urnTop - 0.4} rx="2" ry="0.6" fill="#5a9a48" stroke="#2a6a1a" strokeWidth="0.3"/>

            {/* Lotus stem rising upward */}
            <path d={`M${x - 0.3},${urnTop - 0.4} Q${x - 1},${urnTop - 4} ${x - 0.6},${urnTop - 7}`}
              fill="none" stroke="#3a7a2a" strokeWidth="0.5" strokeLinecap="round"/>
            {big && (
              <path d={`M${x + 1.2},${urnTop - 0.4} Q${x + 1.6},${urnTop - 3} ${x + 1.3},${urnTop - 5.5}`}
                fill="none" stroke="#3a7a2a" strokeWidth="0.4" strokeLinecap="round"/>
            )}

            {/* Lotus flower (layered petals) */}
            <g transform={`translate(${x - 0.6} ${urnTop - 7})`}>
              {/* back petals */}
              <ellipse cx="-2.2" cy="0.4" rx="1" ry="2.2" fill={lotusDark} stroke="#7a2858" strokeWidth="0.3" transform="rotate(-35)"/>
              <ellipse cx="2.2" cy="0.4" rx="1" ry="2.2" fill={lotusDark} stroke="#7a2858" strokeWidth="0.3" transform="rotate(35)"/>
              {/* mid petals */}
              <ellipse cx="-1.3" cy="-0.4" rx="0.9" ry="2" fill={lotusColor} stroke={lotusDark} strokeWidth="0.3" transform="rotate(-18)"/>
              <ellipse cx="1.3" cy="-0.4" rx="0.9" ry="2" fill={lotusColor} stroke={lotusDark} strokeWidth="0.3" transform="rotate(18)"/>
              {/* center petal */}
              <ellipse cx="0" cy="-0.8" rx="0.8" ry="1.8" fill={lotusColor} stroke={lotusDark} strokeWidth="0.3"/>
              {/* yellow center / stamen */}
              <circle cx="0" cy="-0.6" r="0.5" fill="#daa520" stroke="#7a5810" strokeWidth="0.2"/>
            </g>

            {/* Small bud (only on big urns) */}
            {big && (
              <g transform={`translate(${x + 1.3} ${urnTop - 5.5})`}>
                <ellipse cx="0" cy="0" rx="0.6" ry="1.3" fill={lotusColor} stroke={lotusDark} strokeWidth="0.3"/>
                <path d="M0,1 L0,1.5" stroke="#3a7a2a" strokeWidth="0.3"/>
              </g>
            )}
          </g>
        );
      })}

      {/* ═══════════════════════════════════════
          HANGING LANTERN STRING across rooftops
          ═══════════════════════════════════════ */}
      <path d="M50,28 Q100,18 175,20 Q220,22 256,32" fill="none" stroke="#7a4828" strokeWidth="0.6"/>
      {[
        [62, 24, '#c83030', 1.9],
        [88, 19, '#daa520', 1.9],
        [116, 18, '#c83030', 2.0],
        [148, 19, '#daa520', 1.9],
        [180, 21, '#e88030', 1.9],
        [212, 25, '#c83030', 1.9],
        [242, 30, '#daa520', 1.8],
      ].map(([cx, cy, c, r], i) => (
        <g key={'sl' + i} className="hoian-lantern" style={{ animationDelay: `${i * 0.2}s` }}>
          <line x1={cx} y1={cy - 1} x2={cx} y2={cy + 1} stroke="#5a3018" strokeWidth="0.4"/>
          <ellipse cx={cx} cy={cy + 3} rx={r} ry={r * 1.25} fill={c} stroke="#3a2010" strokeWidth="0.5"/>
          <ellipse cx={cx} cy={cy + 3} rx={r * 0.55} ry={r * 1} fill="white" opacity="0.25"/>
          <line x1={cx} y1={cy + 5.5} x2={cx} y2={cy + 7} stroke={c} strokeWidth="0.5"/>
        </g>
      ))}
    </svg>);

};


/* ─── Cầu Chùa (Hội An Japanese Covered Bridge) ───
   Architectural reference: front elevation of Hội An Japanese Covered Bridge
   — three brick arches with piers, central tiered pavilion with vertical ribbed
   tile roof, flanking square side-pavilions, ornate cloud-dragon ridge crest. */
const CauChuaHoiAn = ({ scale = 1, style = {} }) => {
  const s = 320 * scale;
  // Palette — aged Hội An patina: warm sepia stone, weathered terracotta tile, deep aged wood
  const STONE = "#e6d4b4";          // bridge masonry — warmer sepia
  const STONE_SHADOW = "#a89070";
  const STONE_LINE = "#6a4a28";
  const STONE_MOSS = "#7a8458";     // moss patina at base
  const BRICK = "#b8845c";          // pier brick — aged warm
  const BRICK_DARK = "#6a3a1a";
  const TILE = "#7a3e2a";           // warm aged-terracotta tile
  const TILE_DARK = "#3a1808";
  const TILE_LIGHT = "#b8704a";
  const TILE_MOSS = "#5a6038";      // hint of moss between tiles
  const COL = "#6a2a18";            // deep aged wood column
  const COL_DARK = "#2a0a04";
  const TRIM = "#a8341c";           // muted vermilion accent
  const PLAQUE = "#a8341c";
  const ORN = "#3a1808";            // dark roof ornaments — aged brown, not pure black
  const RAIL = "#f0e4c8";
  const LANTERN = "#daa84a";

  return (
    <svg viewBox="-10 -40 340 200" overflow="visible" style={{ width: s, height: s * 0.588, ...style }}>

      {/* ═══════════════════════════════════════════════════════════
          1. SUBSTRUCTURE — three brick arches + piers extending down
          ═══════════════════════════════════════════════════════════ */}
      {/* Two outer piers (drop down past deck) */}
      <path d="M70,100 L66,150 L82,150 L82,100 Z" fill={BRICK} stroke={BRICK_DARK} strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M238,100 L238,150 L254,150 L250,100 Z" fill={BRICK} stroke={BRICK_DARK} strokeWidth="1.5" strokeLinejoin="round"/>
      {/* Two inner piers */}
      <path d="M128,100 L126,150 L138,150 L138,100 Z" fill={BRICK} stroke={BRICK_DARK} strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M182,100 L182,150 L194,150 L192,100 Z" fill={BRICK} stroke={BRICK_DARK} strokeWidth="1.5" strokeLinejoin="round"/>

      {/* Brick coursing texture on piers */}
      {[70, 128, 182, 238].map((px, pi) => (
        <g key={'brick' + pi} opacity="0.5">
          {Array.from({ length: 9 }).map((_, r) => (
            <line key={r} x1={px - 2} y1={104 + r * 5} x2={px + 16} y2={104 + r * 5}
              stroke={BRICK_DARK} strokeWidth="0.4"/>
          ))}
          {Array.from({ length: 9 }).map((_, r) => (
            <line key={'v' + r} x1={px + (r % 2 ? 6 : 10)} y1={104 + r * 5} x2={px + (r % 2 ? 6 : 10)} y2={108 + r * 5}
              stroke={BRICK_DARK} strokeWidth="0.4"/>
          ))}
        </g>
      ))}

      {/* Bridge masonry body — arches cut INTO the wall (3 arches between piers) */}
      <path d="M40,100
               L40,118
               Q40,118 56,118
               L82,118 L82,108
               Q82,90 110,88 Q132,86 138,108
               L138,118 L182,118 L182,108
               Q182,86 204,86 Q226,86 238,108
               L238,118 L250,118
               L290,118 L290,100 Z"
        fill={STONE} stroke={STONE_LINE} strokeWidth="2" strokeLinejoin="round"/>

      {/* Arch openings drawn as dark recesses */}
      <path d="M82,118 L82,108 Q82,90 110,88 Q132,86 138,108 L138,118 Z" fill="#1a1a1e" opacity="0.55"/>
      <path d="M138,118 L138,108 Q138,86 160,84 Q182,86 182,108 L182,118 Z" fill="#1a1a1e" opacity="0.55"/>
      <path d="M182,118 L182,108 Q182,86 204,86 Q226,86 238,108 L238,118 Z" fill="#1a1a1e" opacity="0.55"/>

      {/* Arch keystone/voussoir lines */}
      <path d="M82,108 Q110,86 138,108" fill="none" stroke={STONE_LINE} strokeWidth="1.3"/>
      <path d="M138,108 Q160,82 182,108" fill="none" stroke={STONE_LINE} strokeWidth="1.3"/>
      <path d="M182,108 Q210,86 238,108" fill="none" stroke={STONE_LINE} strokeWidth="1.3"/>

      {/* Masonry coursing on visible stone */}
      {[0, 1, 2].map((r) => (
        <line key={'mc' + r} x1="40" y1={104 + r * 5} x2="290" y2={104 + r * 5}
          stroke={STONE_SHADOW} strokeWidth="0.5" opacity="0.45"/>
      ))}

      {/* Decorative inscribed plaque on bridge front (centred above middle arch) */}
      <rect x="138" y="78" width="44" height="7" rx="1" fill="#e8dcc0" stroke={STONE_LINE} strokeWidth="1"/>
      <rect x="140" y="80" width="40" height="3" fill={PLAQUE} opacity="0.85"/>
      {/* Tiny diamond motifs in plaque */}
      {[148, 156, 164, 172].map((x) => (
        <path key={'dm' + x} d={`M${x},80 L${x + 2},81.5 L${x},83 L${x - 2},81.5 Z`} fill="#e8dcc0" opacity="0.9"/>
      ))}

      {/* ═══════════════════════════════════════════════════════════
          2. SIDE PAVILIONS (flanking pavilions — softened with curved hip roofs)
          ═══════════════════════════════════════════════════════════ */}
      {/* LEFT side pavilion body — slightly tapered, not a hard rectangle */}
      <path d="M24,100 L22,42 Q22,40 24,40 L58,40 Q60,40 60,42 L60,100 Z"
        fill={STONE} stroke={STONE_LINE} strokeWidth="1.6" strokeLinejoin="round"/>
      {/* Subtle horizontal banding — weathered wash, no harsh line */}
      <line x1="22" y1="82" x2="60" y2="82" stroke={STONE_SHADOW} strokeWidth="0.5" opacity="0.4"/>
      <line x1="24" y1="66" x2="58" y2="66" stroke={STONE_SHADOW} strokeWidth="0.3" opacity="0.3"/>
      {/* Moss patch at base — adds age */}
      <path d="M22,98 Q30,94 38,97 Q48,93 60,98 L60,100 L22,100 Z" fill={STONE_MOSS} opacity="0.35"/>
      {/* Left pavilion small arched window (replaces rectangle) */}
      <path d="M32,62 L32,55 Q32,49 39,49 Q46,49 46,55 L46,62 Z"
        fill="#2a1810" stroke={STONE_LINE} strokeWidth="0.8" strokeLinejoin="round"/>
      <line x1="39" y1="49" x2="39" y2="62" stroke="#6a4030" strokeWidth="0.4"/>
      <line x1="32" y1="56" x2="46" y2="56" stroke="#6a4030" strokeWidth="0.4"/>
      {/* Tiny hanging lantern in window niche */}
      <line x1="39" y1="49" x2="39" y2="51" stroke={COL_DARK} strokeWidth="0.4"/>
      <ellipse cx="39" cy="53" rx="1.3" ry="1.6" fill={LANTERN} stroke={COL_DARK} strokeWidth="0.4" opacity="0.85"/>
      {/* Left pavilion CURVED HIP ROOF — concave swayback with upturned eaves */}
      <path d="M10,42
               Q14,32 22,28
               Q40,20 60,28
               Q68,32 72,42
               Q66,38 60,36
               Q40,28 22,36
               Q16,38 10,42 Z"
        fill={TILE} stroke={TILE_DARK} strokeWidth="1.5" strokeLinejoin="round"/>
      {/* Vertical ribbed tiles on left side roof (follow the curve) */}
      {Array.from({ length: 16 }).map((_, i) => {
        const t = (i + 0.5) / 16;
        const x = 14 + t * 54;
        const xN = (t - 0.5) * 2;
        const yTop = 28 + Math.abs(xN) * 5;
        const yBot = 42 - Math.abs(xN) * 3;
        return <line key={'lr' + i} x1={x} y1={yTop + 1} x2={x} y2={yBot - 1}
          stroke={TILE_LIGHT} strokeWidth="0.55" opacity="0.75"/>;
      })}
      {/* Round tile ends along left roof eave */}
      {Array.from({ length: 10 }).map((_, i) => {
        const t = (i + 0.5) / 10;
        const x = 14 + t * 54;
        const xN = (t - 0.5) * 2;
        const y = 42 - Math.abs(xN) * 3;
        return <circle key={'lte' + i} cx={x} cy={y - 0.5} r="1.1" fill={TILE_DARK}/>;
      })}
      {/* Left ridge cap — slight swayback */}
      <path d="M22,28 Q40,22 60,28" fill="none" stroke={TILE_DARK} strokeWidth="2" strokeLinecap="round"/>
      <path d="M24,27 Q40,23 58,27" fill="none" stroke={TILE_LIGHT} strokeWidth="0.6" opacity="0.55"/>
      {/* Left pavilion delicate ridge finial (smaller, refined) */}
      <path d="M38,22 Q38,16 41,16 Q44,16 44,22 Z" fill={ORN} opacity="0.85"/>
      <circle cx="41" cy="14.5" r="0.9" fill={ORN}/>
      {/* Soft moss tuft on left ridge */}
      <path d="M30,28 Q32,26 34,28" fill="none" stroke={TILE_MOSS} strokeWidth="1" strokeLinecap="round" opacity="0.55"/>
      <path d="M48,28 Q50,26 52,28" fill="none" stroke={TILE_MOSS} strokeWidth="1" strokeLinecap="round" opacity="0.55"/>

      {/* RIGHT side pavilion (mirror) */}
      <path d="M270,100 L270,42 Q270,40 272,40 L306,40 Q308,40 308,42 L306,100 Z"
        fill={STONE} stroke={STONE_LINE} strokeWidth="1.6" strokeLinejoin="round"/>
      <line x1="270" y1="82" x2="308" y2="82" stroke={STONE_SHADOW} strokeWidth="0.5" opacity="0.4"/>
      <line x1="272" y1="66" x2="306" y2="66" stroke={STONE_SHADOW} strokeWidth="0.3" opacity="0.3"/>
      <path d="M270,98 Q278,94 286,97 Q296,93 308,98 L308,100 L270,100 Z" fill={STONE_MOSS} opacity="0.35"/>
      <path d="M284,62 L284,55 Q284,49 291,49 Q298,49 298,55 L298,62 Z"
        fill="#2a1810" stroke={STONE_LINE} strokeWidth="0.8" strokeLinejoin="round"/>
      <line x1="291" y1="49" x2="291" y2="62" stroke="#6a4030" strokeWidth="0.4"/>
      <line x1="284" y1="56" x2="298" y2="56" stroke="#6a4030" strokeWidth="0.4"/>
      <line x1="291" y1="49" x2="291" y2="51" stroke={COL_DARK} strokeWidth="0.4"/>
      <ellipse cx="291" cy="53" rx="1.3" ry="1.6" fill={LANTERN} stroke={COL_DARK} strokeWidth="0.4" opacity="0.85"/>
      <path d="M258,42
               Q262,32 270,28
               Q288,20 308,28
               Q316,32 320,42
               Q314,38 308,36
               Q288,28 270,36
               Q264,38 258,42 Z"
        fill={TILE} stroke={TILE_DARK} strokeWidth="1.5" strokeLinejoin="round"/>
      {Array.from({ length: 16 }).map((_, i) => {
        const t = (i + 0.5) / 16;
        const x = 262 + t * 54;
        const xN = (t - 0.5) * 2;
        const yTop = 28 + Math.abs(xN) * 5;
        const yBot = 42 - Math.abs(xN) * 3;
        return <line key={'rr' + i} x1={x} y1={yTop + 1} x2={x} y2={yBot - 1}
          stroke={TILE_LIGHT} strokeWidth="0.55" opacity="0.75"/>;
      })}
      {Array.from({ length: 10 }).map((_, i) => {
        const t = (i + 0.5) / 10;
        const x = 262 + t * 54;
        const xN = (t - 0.5) * 2;
        const y = 42 - Math.abs(xN) * 3;
        return <circle key={'rte' + i} cx={x} cy={y - 0.5} r="1.1" fill={TILE_DARK}/>;
      })}
      <path d="M270,28 Q288,22 308,28" fill="none" stroke={TILE_DARK} strokeWidth="2" strokeLinecap="round"/>
      <path d="M272,27 Q288,23 306,27" fill="none" stroke={TILE_LIGHT} strokeWidth="0.6" opacity="0.55"/>
      <path d="M286,22 Q286,16 289,16 Q292,16 292,22 Z" fill={ORN} opacity="0.85"/>
      <circle cx="289" cy="14.5" r="0.9" fill={ORN}/>
      <path d="M278,28 Q280,26 282,28" fill="none" stroke={TILE_MOSS} strokeWidth="1" strokeLinecap="round" opacity="0.55"/>
      <path d="M296,28 Q298,26 300,28" fill="none" stroke={TILE_MOSS} strokeWidth="1" strokeLinecap="round" opacity="0.55"/>

      {/* ═══════════════════════════════════════════════════════════
          3. DECK + RAILINGS (open colonnade between pavilions)
          ═══════════════════════════════════════════════════════════ */}
      {/* Deck plinth above arches */}
      <rect x="60" y="68" width="210" height="10" fill={STONE} stroke={STONE_LINE} strokeWidth="1.5"/>
      <line x1="60" y1="73" x2="270" y2="73" stroke={STONE_SHADOW} strokeWidth="0.5" opacity="0.6"/>

      {/* Top horizontal rail */}
      <rect x="62" y="52" width="206" height="3" fill={RAIL} stroke={STONE_LINE} strokeWidth="0.8"/>
      {/* White picket balustrade */}
      {Array.from({ length: 38 }).map((_, i) => {
        const x = 65 + i * 5.3;
        return <rect key={'pkt' + i} x={x} y="55" width="1.6" height="13"
          fill={RAIL} stroke={STONE_LINE} strokeWidth="0.4"/>;
      })}
      {/* Mid + bottom rails of balustrade */}
      <rect x="62" y="65" width="206" height="1.6" fill={RAIL} stroke={STONE_LINE} strokeWidth="0.4"/>

      {/* ═══════════════════════════════════════════════════════════
          4. CENTRAL PAVILION — columns + tile roof
          ═══════════════════════════════════════════════════════════ */}
      {/* Columns (warm wood) — 4 visible across the pavilion front */}
      {[78, 130, 200, 252].map((cx, i) => (
        <g key={'col' + i}>
          <rect x={cx} y="14" width="6" height="38" fill={COL} stroke={COL_DARK} strokeWidth="1"/>
          <rect x={cx - 1} y="50" width="8" height="2.5" fill={COL_DARK}/>
          <rect x={cx - 1} y="13" width="8" height="2.5" fill={COL_DARK}/>
        </g>
      ))}

      {/* Architrave (entablature beam under roof) */}
      <rect x="60" y="6" width="210" height="9" fill={COL} stroke={COL_DARK} strokeWidth="1.2"/>
      <line x1="60" y1="11" x2="270" y2="11" stroke={TRIM} strokeWidth="0.8" opacity="0.85"/>
      {/* Small bracket details under architrave */}
      {[80, 110, 140, 170, 200, 230, 260].map((bx, i) => (
        <path key={'br' + i} d={`M${bx},14 L${bx + 4},14 L${bx + 2},16 Z`} fill={COL_DARK}/>
      ))}

      {/* === MAIN ROOF (gable elevation, wider than building) ===
          Wrapped in a `bridge-glow` group so ONLY the curved arched roof + its ridge crest
          ornaments pulse with warm light — the piers, deck, arches, balustrade and side
          pavilions stay solid stone. Reads as roof-lantern light spilling through tiles. */}
      <g className="bridge-glow">
      {/* Gentle swayback front elevation of tiled roof */}
      <path d="M40,6
               Q44,-16 70,-18
               Q160,-26 230,-18
               Q256,-16 260,6
               L256,8
               Q252,-12 230,-14
               Q160,-22 70,-14
               Q48,-12 44,8 Z"
        fill={TILE} stroke={TILE_DARK} strokeWidth="2" strokeLinejoin="round"/>

      {/* Vertical ribbed clay tiles — the signature texture in the reference */}
      {Array.from({ length: 64 }).map((_, i) => {
        const t = (i + 0.5) / 64;
        const x = 44 + t * 212;
        // Ribs follow the gentle swayback curve from ridge to eave
        const xN = (t - 0.5) * 2;
        const yTop = -18 + Rcos(xN * Math.PI * 0.5) * -6;        // ridge dips slightly
        const yBot = 6 + Math.abs(xN) * -2;                          // eave dips slightly at ends
        return (
          <line key={'rib' + i} x1={x} y1={yTop + 2} x2={x} y2={yBot}
            stroke={TILE_LIGHT} strokeWidth="0.55" opacity="0.85"/>
        );
      })}

      {/* Highlight along each rib peak — adds the "metallic clay-rib" sheen */}
      {Array.from({ length: 32 }).map((_, i) => {
        const t = (i + 0.5) / 32;
        const x = 46 + t * 208;
        const xN = (t - 0.5) * 2;
        const yTop = -16 + Rcos(xN * Math.PI * 0.5) * -5;
        const yBot = 5 + Math.abs(xN) * -2;
        return (
          <line key={'rh' + i} x1={x + 1.5} y1={yTop + 3} x2={x + 1.5} y2={yBot - 1}
            stroke="#fff8ec" strokeWidth="0.3" opacity="0.35"/>
        );
      })}

      {/* Round tile ends along the bottom eave (semi-circles in a row) */}
      {Array.from({ length: 36 }).map((_, i) => {
        const t = (i + 0.5) / 36;
        const x = 44 + t * 212;
        const xN = (t - 0.5) * 2;
        const y = 6 + Math.abs(xN) * -2;
        return <circle key={'te' + i} cx={x} cy={y} r="1.4"
          fill={TILE_DARK} stroke={TILE_DARK} strokeWidth="0.3"/>;
      })}

      {/* Ridge cap line */}
      <path d="M44,-12 Q70,-18 150,-22 Q230,-18 256,-12"
        fill="none" stroke={TILE_DARK} strokeWidth="2" strokeLinecap="round"/>
      <path d="M48,-10 Q72,-16 150,-20 Q228,-16 252,-10"
        fill="none" stroke={TILE_LIGHT} strokeWidth="0.7" opacity="0.6"/>

      {/* Curled / upturned eave tips */}
      <path d="M40,6 Q26,2 22,-8 Q30,-2 40,4 Z"
        fill={TILE} stroke={TILE_DARK} strokeWidth="1.5" strokeLinejoin="round"/>
      <path d="M260,6 Q274,2 278,-8 Q270,-2 260,4 Z"
        fill={TILE} stroke={TILE_DARK} strokeWidth="1.5" strokeLinejoin="round"/>

      {/* ═══════════════════════════════════════════════════════════
          5. RIDGE CREST — refined cloud-dragon silhouettes (smaller, aged-brown,
             not pure black — reads as patinated rather than harsh)
          ═══════════════════════════════════════════════════════════ */}
      {/* Central ornate cloud-dragon crest */}
      <g transform="translate(150 -22)" opacity="0.92">
        {/* Lower scroll plate — softer, narrower */}
        <path d="M-18,2 Q-22,-2 -18,-5 L-12,-6 Q-10,-9 -7,-6 L7,-6 Q10,-9 12,-6 L18,-5 Q22,-2 18,2 Z"
          fill={ORN} stroke={COL_DARK} strokeWidth="0.5"/>
        {/* Central pillar / mini stupa — slimmer */}
        <path d="M-2.5,-6 L-2.5,-11 L2.5,-11 L2.5,-6 Z" fill={ORN}/>
        <path d="M-5,-11 L5,-11 L3,-14 L-3,-14 Z" fill={ORN}/>
        <circle cx="0" cy="-16" r="1.3" fill={ORN}/>
        <path d="M0,-17.5 L0,-19.5" stroke={ORN} strokeWidth="0.8" strokeLinecap="round"/>
        {/* Side spirals/dragons — gentler curves */}
        <path d="M-18,-5 Q-25,-8 -27,-3 Q-25,-5 -22,-5"
          fill="none" stroke={ORN} strokeWidth="2" strokeLinecap="round"/>
        <path d="M18,-5 Q25,-8 27,-3 Q25,-5 22,-5"
          fill="none" stroke={ORN} strokeWidth="2" strokeLinecap="round"/>
        {/* Top finial tendrils */}
        <path d="M-10,-6 Q-12,-10 -8,-12" fill="none" stroke={ORN} strokeWidth="1.3" strokeLinecap="round"/>
        <path d="M10,-6 Q12,-10 8,-12" fill="none" stroke={ORN} strokeWidth="1.3" strokeLinecap="round"/>
        {/* Tiny gold eye — warm aged accent */}
        <circle cx="0" cy="-8" r="0.65" fill={LANTERN}/>
      </g>

      {/* Left cloud-scroll ornament (smaller, simpler) */}
      <g transform="translate(80 -16)" opacity="0.85">
        <path d="M-11,2 Q-15,-2 -11,-4 L-2,-5 Q0,-7 2,-5 L11,-4 Q15,-2 11,2 Z"
          fill={ORN} stroke={COL_DARK} strokeWidth="0.4"/>
        <path d="M-11,-4 Q-16,-7 -18,-2" fill="none" stroke={ORN} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11,-4 Q16,-7 18,-2" fill="none" stroke={ORN} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M-5,-5 Q-6,-8 -3,-9" fill="none" stroke={ORN} strokeWidth="1" strokeLinecap="round"/>
        <path d="M5,-5 Q6,-8 3,-9" fill="none" stroke={ORN} strokeWidth="1" strokeLinecap="round"/>
      </g>

      {/* Right cloud-scroll ornament (mirror) */}
      <g transform="translate(220 -16)" opacity="0.85">
        <path d="M-11,2 Q-15,-2 -11,-4 L-2,-5 Q0,-7 2,-5 L11,-4 Q15,-2 11,2 Z"
          fill={ORN} stroke={COL_DARK} strokeWidth="0.4"/>
        <path d="M-11,-4 Q-16,-7 -18,-2" fill="none" stroke={ORN} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M11,-4 Q16,-7 18,-2" fill="none" stroke={ORN} strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M-5,-5 Q-6,-8 -3,-9" fill="none" stroke={ORN} strokeWidth="1" strokeLinecap="round"/>
        <path d="M5,-5 Q6,-8 3,-9" fill="none" stroke={ORN} strokeWidth="1" strokeLinecap="round"/>
      </g>
      </g>{/* /bridge-glow main-roof group */}

      {/* End-of-roof acroteria — softer, smaller, aged-brown */}
      <path d="M40,2 L40,-3 L42.5,-3 L42.5,2 Z" fill={ORN} opacity="0.85"/>
      <path d="M38,-3 L44.5,-3 L42,-5.5 L40.5,-5.5 Z" fill={ORN} opacity="0.85"/>
      <path d="M260,2 L260,-3 L262.5,-3 L262.5,2 Z" fill={ORN} opacity="0.85"/>
      <path d="M257.5,-3 L264,-3 L261.5,-5.5 L260,-5.5 Z" fill={ORN} opacity="0.85"/>

      {/* === HANGING LANTERN ROW under central roof — three glowing lanterns add nostalgia === */}
      {[120, 150, 180].map((lx, li) => (
        <g key={'hl' + li}>
          <line x1={lx} y1="8" x2={lx} y2="14" stroke={COL_DARK} strokeWidth="0.5"/>
          <ellipse cx={lx} cy="18" rx="2.6" ry="3.6" fill={LANTERN} stroke={COL_DARK} strokeWidth="0.7"/>
          <path d={`M${lx - 2.6},18 Q${lx},19 ${lx + 2.6},18`} fill="none" stroke={COL_DARK} strokeWidth="0.35" opacity="0.6"/>
          <line x1={lx} y1="21.5" x2={lx} y2="24" stroke="#a8341c" strokeWidth="0.5"/>
          {/* warm glow halo */}
          <ellipse cx={lx} cy="18" rx="5" ry="6" fill={LANTERN} opacity="0.18"/>
        </g>
      ))}
    </svg>);

};


/* ─── Hoa Đăng (floating paper lantern on river — Hội An lantern festival) ─── */
const HoaDangLantern = ({ scale = 1, color = '#daa520', style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");
  const s = 38 * scale;
  // Petal colors derived from main color
  const PETAL = color;
  const PETAL_DARK =
    color === '#daa520' ? '#a87810' :
    color === '#c83030' ? '#7a1a10' :
    color === '#e85a30' ? '#9a3010' :
    color === '#e89030' ? '#aa5a10' :
    color === '#f0a8c0' ? '#a85878' :
    color === '#a8c850' ? '#5a8020' :
    '#7a3a18';
  const PETAL_LIGHT =
    color === '#daa520' ? '#f0d060' :
    color === '#c83030' ? '#e85040' :
    color === '#e85a30' ? '#f88a60' :
    color === '#e89030' ? '#f8b060' :
    color === '#f0a8c0' ? '#f8c8d8' :
    color === '#a8c850' ? '#c8e078' :
    '#f0c060';

  return (
    <svg viewBox="-30 -28 60 50" overflow="visible" style={{ width: s, height: s * 0.83, ...style }}>
      <defs>
        <radialGradient id={`glow-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff4c8" stopOpacity="0.9"/>
          <stop offset="40%" stopColor="#ffd070" stopOpacity="0.55"/>
          <stop offset="100%" stopColor="#ffa040" stopOpacity="0"/>
        </radialGradient>
        <radialGradient id={`flame-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff8d0"/>
          <stop offset="60%" stopColor="#ffd060"/>
          <stop offset="100%" stopColor="#ff8030"/>
        </radialGradient>
      </defs>

      {/* Soft warm halo on water */}
      <ellipse cx="0" cy="0" rx="22" ry="11" fill={`url(#glow-${id})`} opacity="0.85"/>

      {/* Water reflection ripple beneath */}
      <ellipse cx="0" cy="9" rx="14" ry="2.4" fill="none" stroke={PETAL} strokeWidth="0.5" opacity="0.45"/>
      <ellipse cx="0" cy="11" rx="18" ry="2.8" fill="none" stroke={PETAL} strokeWidth="0.4" opacity="0.25"/>

      {/* Lotus base — back petals */}
      <path d="M-14,2 Q-18,-2 -14,-6 Q-10,-3 -8,2 Z" fill={PETAL_DARK} stroke="#3a1810" strokeWidth="0.4"/>
      <path d="M14,2 Q18,-2 14,-6 Q10,-3 8,2 Z" fill={PETAL_DARK} stroke="#3a1810" strokeWidth="0.4"/>
      <path d="M-7,-1 Q-10,-7 -5,-10 Q-1,-6 -2,-1 Z" fill={PETAL_DARK} stroke="#3a1810" strokeWidth="0.4"/>
      <path d="M7,-1 Q10,-7 5,-10 Q1,-6 2,-1 Z" fill={PETAL_DARK} stroke="#3a1810" strokeWidth="0.4"/>

      {/* Lotus base — outer ring of petals */}
      <path d="M-12,4 Q-15,0 -10,-4 Q-6,0 -5,5 Z" fill={PETAL} stroke={PETAL_DARK} strokeWidth="0.5"/>
      <path d="M12,4 Q15,0 10,-4 Q6,0 5,5 Z" fill={PETAL} stroke={PETAL_DARK} strokeWidth="0.5"/>
      <path d="M-7,3 Q-9,-3 -3,-6 Q1,-1 0,4 Z" fill={PETAL_LIGHT} stroke={PETAL_DARK} strokeWidth="0.5"/>
      <path d="M7,3 Q9,-3 3,-6 Q-1,-1 0,4 Z" fill={PETAL_LIGHT} stroke={PETAL_DARK} strokeWidth="0.5"/>

      {/* Front centre petals */}
      <path d="M-4,5 Q-6,-2 -1,-5 Q1,-5 4,-2 Q6,-2 4,5 Z" fill={PETAL_LIGHT} stroke={PETAL_DARK} strokeWidth="0.6"/>
      <line x1="-1" y1="-4" x2="-1" y2="4" stroke={PETAL_DARK} strokeWidth="0.3" opacity="0.6"/>
      <line x1="1" y1="-4" x2="1" y2="4" stroke={PETAL_DARK} strokeWidth="0.3" opacity="0.6"/>

      {/* Cup / saucer ring (small dark band where the candle sits) */}
      <ellipse cx="0" cy="-3" rx="2.8" ry="1" fill="#5a3010" stroke="#2a1408" strokeWidth="0.4"/>

      {/* Candle wax */}
      <rect x="-0.9" y="-7" width="1.8" height="4" fill="#f8e8b0" stroke="#a88030" strokeWidth="0.3"/>

      {/* Flame */}
      <ellipse cx="0" cy="-9" rx="1.2" ry="2.2" fill={`url(#flame-${id})`}/>
      <ellipse cx="0" cy="-9.5" rx="0.5" ry="1.2" fill="#fff8d0"/>

      {/* Sparkle glints around halo */}
      <circle cx="-12" cy="-3" r="0.5" fill="#fff8c8" opacity="0.85"/>
      <circle cx="11" cy="-1" r="0.4" fill="#fff8c8" opacity="0.75"/>
      <circle cx="-6" cy="-8" r="0.35" fill="#fff8c8" opacity="0.7"/>
    </svg>);
};

/* ─── Hoi An River Boat — traditional ghe with arched woven cabin (Hội An vector style) ─── */
const HoiAnRowBoat = ({ scale = 1, color = 'orange', style = {} }) => {
  const id = "c" + React.useId().replace(/:/g, "");

  // Color variants matching the reference (orange ghe + red ghe)
  const C = color === 'red' ? {
    hull: '#c83830', hullDark: '#7a1a10', hullLight: '#e85040',
    cabin: '#e8a880', cabinDark: '#a86040', cabinStripe: '#7a3018',
    shirt: '#f0d048', lantern: '#f0c040',
  } : color === 'teal' ? {
    hull: '#2a7a8a', hullDark: '#0e3a4a', hullLight: '#4a9aaa',
    cabin: '#e8a880', cabinDark: '#a86040', cabinStripe: '#5a3018',
    shirt: '#f08030', lantern: '#daa520',
  } : { // orange (default)
    hull: '#e88030', hullDark: '#a04810', hullLight: '#f0a050',
    cabin: '#e8a880', cabinDark: '#a86040', cabinStripe: '#7a3018',
    shirt: '#daa520', lantern: '#c83030',
  };

  return (
    <svg viewBox="-10 -10 220 110" overflow="visible" style={{ width: 220 * scale, height: 110 * scale, ...style }}>
      <defs>
        <radialGradient id={`bglow-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff4c8" stopOpacity="0.85"/>
          <stop offset="50%" stopColor="#ffd070" stopOpacity="0.4"/>
          <stop offset="100%" stopColor="#ffa040" stopOpacity="0"/>
        </radialGradient>
      </defs>

      {/* Warm halo around the cabin lantern */}
      <ellipse cx="105" cy="32" rx="78" ry="26" fill={`url(#bglow-${id})`} opacity="0.7"/>

      {/* Water reflection beneath hull */}
      <ellipse cx="100" cy="92" rx="95" ry="3.5" fill="none" stroke={C.lantern} strokeWidth="0.7" opacity="0.5"/>
      <ellipse cx="100" cy="96" rx="105" ry="3.2" fill="none" stroke={C.lantern} strokeWidth="0.5" opacity="0.3"/>

      {/* ═══════════════════════════════════════════
          HULL — curved boat body, bow & stern lifted
          ═══════════════════════════════════════════ */}
      {/* Hull main body — sweeping curve */}
      <path d="M0,72
               Q4,82 14,86
               Q40,92 100,92
               Q160,92 186,86
               Q196,82 200,72
               L195,68
               Q175,70 100,70
               Q25,70 5,68 Z"
        fill={C.hull} stroke={C.hullDark} strokeWidth="2" strokeLinejoin="round"/>
      {/* Lighter highlight stripe along top of hull */}
      <path d="M8,70 Q100,67 192,70" fill="none" stroke={C.hullLight} strokeWidth="1.4" strokeLinecap="round"/>
      {/* Shadow stripe near waterline */}
      <path d="M14,84 Q100,90 186,84" fill="none" stroke={C.hullDark} strokeWidth="1.2" opacity="0.7"/>

      {/* Pointed lifted tips at bow & stern */}
      <path d="M0,72 Q-6,64 -2,58 Q3,60 5,68 Z" fill={C.hull} stroke={C.hullDark} strokeWidth="1.6" strokeLinejoin="round"/>
      <path d="M200,72 Q206,64 202,58 Q197,60 195,68 Z" fill={C.hull} stroke={C.hullDark} strokeWidth="1.6" strokeLinejoin="round"/>
      {/* Small dot accents on tips */}
      <circle cx="-1" cy="62" r="1.2" fill={C.hullDark}/>
      <circle cx="201" cy="62" r="1.2" fill={C.hullDark}/>

      {/* ═══════════════════════════════════════════
          ARCHED CABIN (woven bamboo cover / mui ghe)
          ═══════════════════════════════════════════ */}
      {/* Cabin arch shape */}
      <path d="M48,70
               Q48,28 100,28
               Q152,28 152,70 Z"
        fill={C.cabin} stroke={C.cabinDark} strokeWidth="2" strokeLinejoin="round"/>

      {/* Woven bamboo ribs — vertical curved lines following the arch */}
      {[0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.7, 0.8, 0.9].map((t, i) => {
        // Parametric position along the arch (left=0 → right=1)
        const x = 48 + t * 104;
        // Top of the arch curves: cosine bell from y=70 at edges to y=28 at center
        const yTop = 70 - 42 * Rsin(t * Math.PI);
        return (
          <line key={`rib${i}`}
            x1={x} y1={yTop} x2={x} y2={70}
            stroke={C.cabinStripe} strokeWidth="0.6" opacity="0.55"/>
        );
      })}
      {/* Horizontal binding bands */}
      <path d="M52,52 Q100,38 148,52" fill="none" stroke={C.cabinStripe} strokeWidth="0.9" opacity="0.65"/>
      <path d="M50,62 Q100,54 150,62" fill="none" stroke={C.cabinStripe} strokeWidth="0.9" opacity="0.6"/>
      <path d="M55,42 Q100,30 145,42" fill="none" stroke={C.cabinStripe} strokeWidth="0.8" opacity="0.55"/>

      {/* Cabin opening at the front (right side facing the bow) */}
      <path d="M138,70 Q138,40 152,32 Q152,50 152,70 Z" fill="#3a2010" opacity="0.7"/>

      {/* Cabin opening at the back (left side) */}
      <path d="M48,70 Q48,50 62,32 Q62,40 62,70 Z" fill="#3a2010" opacity="0.7"/>

      {/* Decorative ridge cap on top of cabin */}
      <ellipse cx="100" cy="28" rx="3.5" ry="1.5" fill={C.cabinDark}/>

      {/* ═══════════════════════════════════════════
          PERSON sitting at the bow with conical hat
          ═══════════════════════════════════════════ */}
      {/* Body (yellow shirt) */}
      <path d="M160,68 Q160,58 168,56 Q175,56 175,68 Z"
        fill={C.shirt} stroke="#5a3018" strokeWidth="0.8" strokeLinejoin="round"/>
      {/* Head */}
      <circle cx="167.5" cy="52" r="3.5" fill="#e8c090" stroke="#5a3018" strokeWidth="0.6"/>
      {/* Nón lá (conical hat) */}
      <path d="M161,48 Q167.5,40 174,48 Q172,47 167.5,47 Q163,47 161,48 Z"
        fill="#daa520" stroke="#5a3018" strokeWidth="0.7" strokeLinejoin="round"/>
      <ellipse cx="167.5" cy="48" rx="6.5" ry="0.8" fill="#5a3018"/>
      {/* Subtle arm holding oar */}
      <line x1="172" y1="62" x2="180" y2="72" stroke="#e8c090" strokeWidth="1.6" strokeLinecap="round"/>
      {/* Oar */}
      <line x1="180" y1="72" x2="192" y2="86" stroke="#5a3018" strokeWidth="1.3" strokeLinecap="round"/>
      <ellipse cx="193" cy="87" rx="2.6" ry="1" fill="#5a3018" transform="rotate(30 193 87)"/>

      {/* ═══════════════════════════════════════════
          LANTERN hanging from the cabin front (curved pole)
          ═══════════════════════════════════════════ */}
      <path d="M152,32 Q160,20 166,18" fill="none" stroke="#3a2010" strokeWidth="0.8" strokeLinecap="round"/>
      <line x1="166" y1="18" x2="166" y2="22" stroke="#3a2010" strokeWidth="0.5"/>
      <ellipse cx="166" cy="26" rx="3" ry="3.6" fill={C.lantern} stroke="#5a3010" strokeWidth="0.6"/>
      <ellipse cx="166" cy="26" rx="1.4" ry="2.6" fill="#fff8d0" opacity="0.45"/>
      <line x1="166" y1="29.6" x2="166" y2="31.5" stroke={C.lantern} strokeWidth="0.6"/>

      {/* Small wake ripples on either side */}
      <path d="M-8,84 Q-2,82 4,84" fill="none" stroke={C.lantern} strokeWidth="0.5" opacity="0.5"/>
      <path d="M196,84 Q202,82 208,84" fill="none" stroke={C.lantern} strokeWidth="0.5" opacity="0.5"/>
    </svg>);
};

/* ─── Underwater Plant (silhouette reed/aquatic grass peeking up from below the surface) ─── */
const UnderwaterPlant = ({ scale = 1, variant = 0, style = {} }) => {
  const s = 60 * scale;
  const tint = "#1a3a2a";        // deep underwater green
  const tintLight = "#2a5a3a";
  const tintEdge = "#4a7a5a";

  // 3 variants: tall reed, lotus pad cluster, fan-shaped grass
  if (variant === 0) {
    // Tall reed bunch — straight blades rising upward
    return (
      <svg viewBox="-30 -50 60 60" overflow="visible" style={{ width: s, height: s, ...style }}>
        {[-12, -6, 0, 6, 12, -9, 9].map((x, i) => {
          const h = 30 + (i % 3) * 8;
          const lean = (i % 2 === 0 ? 1 : -1) * (2 + i % 3);
          return (
            <g key={i}>
              <path d={`M${x},8 Q${x + lean},${-h / 2} ${x + lean * 1.5},${-h + 4}`}
                fill="none" stroke={i % 2 === 0 ? tint : tintLight} strokeWidth="1.4" strokeLinecap="round"/>
              {/* Reed tip */}
              <path d={`M${x + lean * 1.5},${-h + 4} Q${x + lean * 1.5 - 0.6},${-h - 2} ${x + lean * 1.5},${-h}`}
                fill="none" stroke={tintEdge} strokeWidth="0.8" strokeLinecap="round"/>
            </g>
          );
        })}
        {/* Sediment mound at base */}
        <ellipse cx="0" cy="8" rx="18" ry="3" fill="#0a1a0e" opacity="0.5"/>
      </svg>
    );
  }
  if (variant === 1) {
    // Aquatic grass — wider fan-shaped blades
    return (
      <svg viewBox="-30 -40 60 50" overflow="visible" style={{ width: s, height: s * 0.83, ...style }}>
        {[-18, -12, -6, 0, 6, 12, 18, -15, 15].map((x, i) => {
          const h = 18 + (i % 4) * 6;
          const curve = (x > 0 ? 1 : -1) * (4 + i % 2);
          return (
            <path key={i}
              d={`M${x},8 Q${x + curve * 0.5},${-h / 2} ${x + curve},${-h}`}
              fill="none" stroke={i % 2 === 0 ? tint : tintLight} strokeWidth="1.6" strokeLinecap="round" opacity="0.85"/>
          );
        })}
        <ellipse cx="0" cy="8" rx="22" ry="3" fill="#0a1a0e" opacity="0.5"/>
      </svg>
    );
  }
  // variant === 2: Lotus pads + stems underwater
  return (
    <svg viewBox="-30 -42 60 52" overflow="visible" style={{ width: s, height: s * 0.87, ...style }}>
      {/* Stems */}
      {[-10, 0, 10, -16, 14].map((x, i) => (
        <path key={`stem${i}`}
          d={`M${x},8 Q${x + (i % 2 === 0 ? 2 : -2)},${-15} ${x + (i % 2 === 0 ? 4 : -4)},${-28 - (i % 3) * 4}`}
          fill="none" stroke={tint} strokeWidth="1.2" strokeLinecap="round" opacity="0.85"/>
      ))}
      {/* Lily pads (round leaves with notch) */}
      {[[-6, -28, 7], [4, -32, 8], [12, -25, 6], [-15, -30, 7], [16, -34, 6]].map(([cx, cy, r], i) => (
        <g key={`pad${i}`}>
          <circle cx={cx} cy={cy} r={r} fill={tintLight} stroke={tint} strokeWidth="0.6" opacity="0.85"/>
          <path d={`M${cx},${cy} L${cx + r * 0.7},${cy + r * 0.4}`} stroke={tint} strokeWidth="0.5"/>
          {/* Notch */}
          <path d={`M${cx},${cy} L${cx},${cy + r}`} stroke="#0a1a0e" strokeWidth="1.4" opacity="0.7"/>
        </g>
      ))}
      <ellipse cx="0" cy="8" rx="20" ry="3" fill="#0a1a0e" opacity="0.5"/>
    </svg>
  );
};


/* ─── Hội An Romantic Blossom Tree — sinuous trunk + lush pink-cream blossom clouds,
   warm halos, drifting petals + red lanterns. Replaces the earlier bare/silhouette tree
   which read as "spooky" against the romantic Hội An night sky. Same viewBox (320×380)
   and placement contract as before so it drops into the same scene anchor. ─── */
const HoiAnSilhouetteTree = ({ scale = 1, style = {} }) => {
  const bark = '#1f120a';
  const barkSoft = '#3a2418';
  const id = "c" + React.useId().replace(/:/g, "");

  // Blossom cluster positions [cx, cy, radius, animDelay]
  const clusters = [
    [ 70,  96, 36, 0.0],
    [134,  60, 46, 0.4],
    [202,  52, 44, 0.8],
    [262,  82, 38, 0.2],
    [102, 156, 30, 0.6],
    [176, 140, 34, 0.3],
    [244, 158, 32, 0.7],
    [200, 214, 28, 0.5],
    [276, 208, 26, 0.1],
  ];

  return (
    <svg viewBox="0 0 320 380" overflow="visible" style={{ width: 320 * scale, height: 380 * scale, ...style }}>
      <defs>
        <radialGradient id={`blossom-${id}`} cx="0.5" cy="0.45" r="0.6">
          <stop offset="0%"  stopColor="rgba(255,232,238,0.92)"/>
          <stop offset="55%" stopColor="rgba(247,196,212,0.55)"/>
          <stop offset="100%" stopColor="rgba(220,160,180,0)"/>
        </radialGradient>
        <radialGradient id={`glow-${id}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%"   stopColor="rgba(255,210,170,0.55)"/>
          <stop offset="60%"  stopColor="rgba(255,170,150,0.18)"/>
          <stop offset="100%" stopColor="rgba(255,170,150,0)"/>
        </radialGradient>
      </defs>

      {/* === MAIN TRUNK — graceful sinuous curve, rises from bottom-left, leans gently up & right === */}
      <path d="M30,380 Q34,330 38,278 Q44,228 56,180 Q70,140 90,108"
        fill="none" stroke={bark} strokeWidth="10" strokeLinecap="round"/>
      <path d="M90,108 Q110,82 130,62 Q148,48 168,40"
        fill="none" stroke={bark} strokeWidth="7" strokeLinecap="round"/>
      <path d="M168,40 Q186,36 204,40"
        fill="none" stroke={bark} strokeWidth="4.6" strokeLinecap="round"/>

      {/* Subtle bark highlight (warm undertone) */}
      <path d="M36,360 Q42,302 50,242 Q62,184 80,140"
        fill="none" stroke={barkSoft} strokeWidth="3" strokeLinecap="round" opacity="0.55"/>

      {/* === MAJOR BRANCHES — gentle lifted arms supporting blossom clouds (no skeletal twigs) === */}
      {/* Left lower arm */}
      <path d="M58,170 Q42,160 28,148 Q16,138 12,124"
        fill="none" stroke={bark} strokeWidth="4.4" strokeLinecap="round"/>
      {/* Left mid arm cradling cluster 1 */}
      <path d="M70,138 Q90,124 110,116"
        fill="none" stroke={bark} strokeWidth="3.8" strokeLinecap="round"/>
      {/* Upper sweeping arm crossing the canopy */}
      <path d="M110,84 Q140,72 170,68 Q204,68 236,76 Q262,84 282,94"
        fill="none" stroke={bark} strokeWidth="4" strokeLinecap="round"/>
      {/* High thin branch above */}
      <path d="M168,40 Q200,32 232,34 Q262,40 286,52"
        fill="none" stroke={bark} strokeWidth="3" strokeLinecap="round"/>
      {/* Right descending arm — toward HoiAnTown */}
      <path d="M134,148 Q172,170 208,184 Q244,196 274,204 Q298,210 314,216"
        fill="none" stroke={bark} strokeWidth="3.4" strokeLinecap="round"/>
      {/* Lower drooping arm */}
      <path d="M150,170 Q178,200 200,228 Q220,254 230,280"
        fill="none" stroke={bark} strokeWidth="2.8" strokeLinecap="round"/>

      {/* Short twig stubs poking from canopy edges (give silhouette some life) */}
      <path d="M170,68 Q166,52 162,40" fill="none" stroke={bark} strokeWidth="1.8" strokeLinecap="round" opacity="0.85"/>
      <path d="M232,34 Q234,22 230,12" fill="none" stroke={bark} strokeWidth="1.6" strokeLinecap="round" opacity="0.8"/>
      <path d="M274,204 Q284,222 280,244" fill="none" stroke={bark} strokeWidth="1.8" strokeLinecap="round" opacity="0.8"/>

      {/* === BLOSSOM CLUSTERS — soft layered pink/cream clouds with individual flower dots === */}
      {clusters.map(([cx, cy, r, delay], i) => (
        <g key={'cl' + i} className="blossom-cluster" style={{ transformOrigin: `${cx}px ${cy}px`, animationDelay: `${delay}s` }}>
          {/* Warm halo behind cluster */}
          <circle cx={cx} cy={cy} r={r * 1.45} fill={`url(#glow-${id})`}/>
          {/* Layered soft cloud silhouette */}
          <ellipse cx={cx}              cy={cy}              rx={r}        ry={r * 0.78} fill={`url(#blossom-${id})`}/>
          <ellipse cx={cx - r * 0.35}    cy={cy - r * 0.2}    rx={r * 0.55} ry={r * 0.5}  fill={`url(#blossom-${id})`}/>
          <ellipse cx={cx + r * 0.4}     cy={cy + r * 0.05}   rx={r * 0.5}  ry={r * 0.45} fill={`url(#blossom-${id})`}/>
          <ellipse cx={cx + r * 0.1}     cy={cy + r * 0.4}    rx={r * 0.5}  ry={r * 0.35} fill={`url(#blossom-${id})`}/>
          <ellipse cx={cx - r * 0.15}    cy={cy + r * 0.3}    rx={r * 0.45} ry={r * 0.32} fill={`url(#blossom-${id})`}/>

          {/* Individual flower specks — deterministic pseudo-random scattering inside cluster */}
          {Array.from({ length: 26 }).map((_, j) => {
            const seed = (i * 97 + j * 53);
            const ang  = ((seed % 360) * Math.PI) / 180;
            const rd   = ((i * 31 + j * 19) % 100) / 100 * r * 0.92;
            const fx   = cx + Rcos(ang) * rd;
            const fy   = cy + Rsin(ang) * rd * 0.78;
            const sz   = 1.3 + ((j * 7 + i * 11) % 5) * 0.4;
            const pal  = ['#fce0e6', '#f7b8cc', '#f099b4', '#ffd6cc', '#fcc8d6', '#ffe8c8'];
            const col  = pal[(i + j) % pal.length];
            return <circle key={'f' + j} cx={fx} cy={fy} r={sz} fill={col} opacity="0.95"/>;
          })}
        </g>
      ))}

      {/* === FALLING PETALS — small ovals drifting down (sway via CSS animation) === */}
      {[
        [ 60, 240, 0.0], [115, 280, 0.8], [200, 250, 1.4],
        [275, 296, 0.4], [165, 320, 1.8], [240, 332, 1.2],
        [ 90, 196, 0.6], [298, 250, 1.6],
      ].map(([px, py, delay], i) => (
        <g key={'pt' + i} className="petal-fall" style={{ animationDelay: `${delay}s` }}>
          <ellipse cx={px} cy={py} rx="2" ry="3.4"
            fill={i % 2 ? '#f7c4d0' : '#ffd4cc'} opacity="0.9"
            transform={`rotate(${i * 47} ${px} ${py})`}/>
        </g>
      ))}

      {/* === LONG RED LANTERNS hanging from branches — warm flickering ambience (kept from original) === */}
      {[
        [120,  88, 18, 28, 0.0],
        [196, 120, 22, 32, 0.6],
        [262, 156, 16, 26, 1.1],
        [232,  60, 14, 22, 0.3],
        [298, 218, 20, 30, 0.9],
      ].map(([hx, hy, cordLen, lh, delay], i) => {
        const ly = hy + cordLen;
        const lhalf = lh / 2;
        const lwHalf = lh * 0.28;
        return (
          <g key={'tl' + i} className="tree-lantern" style={{ animationDelay: `${delay}s, ${delay * 0.6}s` }}>
            <line x1={hx} y1={hy} x2={hx} y2={ly} stroke="#3a2010" strokeWidth="1.1" strokeLinecap="round"/>
            <ellipse cx={hx} cy={ly} rx={lwHalf * 0.6} ry="1.4" fill="#3a1408" stroke="#1a0604" strokeWidth="0.4"/>
            <path
              d={`M${hx - lwHalf},${ly + 1.5}
                  Q${hx - lwHalf - 1},${ly + lhalf} ${hx - lwHalf},${ly + lh - 1.5}
                  Q${hx - lwHalf * 0.4},${ly + lh + 1.2} ${hx},${ly + lh + 1.4}
                  Q${hx + lwHalf * 0.4},${ly + lh + 1.2} ${hx + lwHalf},${ly + lh - 1.5}
                  Q${hx + lwHalf + 1},${ly + lhalf} ${hx + lwHalf},${ly + 1.5}
                  Q${hx + lwHalf * 0.4},${ly - 0.4} ${hx},${ly - 0.4}
                  Q${hx - lwHalf * 0.4},${ly - 0.4} ${hx - lwHalf},${ly + 1.5} Z`}
              fill="#c83030" stroke="#5a1a10" strokeWidth="0.8" strokeLinejoin="round"/>
            <ellipse cx={hx} cy={ly + lhalf} rx={lwHalf * 0.55} ry={lhalf * 0.7} fill="#f86040" opacity="0.5"/>
            {[0.25, 0.5, 0.75].map((t, j) => (
              <ellipse key={'rib' + j} cx={hx} cy={ly + lh * t} rx={lwHalf - 0.5 + Rsin(t * Math.PI) * 0.6} ry="0.6"
                fill="none" stroke="#7a1a10" strokeWidth="0.35" opacity="0.7"/>
            ))}
            <ellipse cx={hx} cy={ly + 1} rx={lwHalf - 0.2} ry="0.8" fill="#3a1408" stroke="#1a0604" strokeWidth="0.4"/>
            <ellipse cx={hx} cy={ly + lh - 1} rx={lwHalf - 0.2} ry="0.8" fill="#3a1408" stroke="#1a0604" strokeWidth="0.4"/>
            <line x1={hx} y1={ly + lh + 1.4} x2={hx} y2={ly + lh + 3.2} stroke="#daa520" strokeWidth="0.6"/>
            <path d={`M${hx - 1.2},${ly + lh + 3.4} L${hx},${ly + lh + 5.6} L${hx + 1.2},${ly + lh + 3.4}`}
              fill="#daa520" stroke="#a87810" strokeWidth="0.4" strokeLinejoin="round"/>
          </g>
        );
      })}
    </svg>);
};

export { HoiAnTown, CauChuaHoiAn, HoaDangLantern, HoiAnRowBoat, UnderwaterPlant, HoiAnSilhouetteTree };
