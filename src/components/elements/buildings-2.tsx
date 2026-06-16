// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rcos = (x) => Math.round(Math.cos(x) * 1e6) / 1e6;
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

// Deterministic per-cell "lit window" decision. Replaces Math.random() so the
// server-rendered and client-hydrated markup match (Math.random() differs each call
// and breaks hydration). Distinct `seed`s keep each building's pattern unique.
const litCell = (row: number, col: number, threshold: number, seed = 0) =>
  ((((row * 73856093) ^ (col * 19349663) ^ (seed * 83492791)) >>> 0) % 1000) / 1000 > threshold;

/* ─── Saigon Skyline (HCMC) — multi-building urban cluster ─── */
const SaigonSkyline = ({ scale = 1, style = {} }) => {
  const s = 480 * scale;
  return (
    <svg viewBox="0 0 480 240" overflow="visible"
    style={{ width: s, height: s * 0.5, ...style }}>

      {/* ═══ FAR-LEFT: Small Art-Deco hotel (like Caravelle) ═══ */}
      <g>
        <rect x="6" y="148" width="36" height="92" fill="#1a3a5a" stroke="#555" strokeWidth="1.5" />
        {/* Triangular roof feature */}
        <polygon points="24,148 16,138 32,138" fill="#1a3a5a" stroke="#555" strokeWidth="1.5" />
        {/* Antenna */}
        <line x1="24" y1="138" x2="24" y2="124" stroke="#555" strokeWidth="1.2" />
        <circle cx="24" cy="124" r="1.5" fill="#c83a2a" />
        {/* Window grid — many small lit windows */}
        {Array.from({ length: 12 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) =>
        <rect key={`l-${row}-${col}`}
        x={9 + col * 6.5} y={154 + row * 7}
        width="3" height="3.5"
        fill={litCell(row, col, 0.35, 1) ? '#f5dc80' : '#3a4a6a'} />
        )
        )}
      </g>

      {/* ═══ LEFT: Vietcombank-style office tower ═══ */}
      <g>
        <rect x="50" y="112" width="44" height="128" fill="#264a6a" stroke="#555" strokeWidth="1.5" />
        {/* Stepped top */}
        <rect x="58" y="100" width="28" height="14" fill="#264a6a" stroke="#555" strokeWidth="1.5" />
        <rect x="64" y="88" width="16" height="14" fill="#264a6a" stroke="#555" strokeWidth="1.5" />
        {/* Antenna */}
        <line x1="72" y1="88" x2="72" y2="74" stroke="#555" strokeWidth="1.2" />
        {/* Windows */}
        {Array.from({ length: 16 }).map((_, row) =>
        Array.from({ length: 6 }).map((_, col) =>
        <rect key={`m-${row}-${col}`}
        x={54 + col * 6.5} y={116 + row * 7.5}
        width="3.5" height="4"
        fill={litCell(row, col, 0.4, 2) ? '#f5dc80' : '#3a4a6a'} />
        )
        )}
      </g>

      {/* ═══ Center-left: Modern apartment tower ═══ */}
      <g>
        <rect x="102" y="80" width="38" height="160" fill="#1a4a6a" stroke="#555" strokeWidth="1.5" />
        {/* Crown */}
        <rect x="108" y="72" width="26" height="10" fill="#1a4a6a" stroke="#555" strokeWidth="1.5" />
        {/* Helipad-like top */}
        <ellipse cx="121" cy="72" rx="9" ry="2" fill="#2a5a7a" stroke="#555" strokeWidth="1" />
        {/* Windows — gridded */}
        {Array.from({ length: 22 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) =>
        <rect key={`a-${row}-${col}`}
        x={106 + col * 6.5} y={84 + row * 7}
        width="3.5" height="4"
        fill={litCell(row, col, 0.38, 3) ? '#f5dc80' : '#3a4a6a'} />
        )
        )}
      </g>

      {/* ═══ CENTER: BITEXCO FINANCIAL TOWER with iconic helipad ═══ */}
      <g>
        {/* Tapered base shape */}
        <path d="M150,240 L155,90 Q158,52 168,40 Q178,52 181,90 L186,240 Z"
        fill="#3a6a8a" stroke="#3a3530" strokeWidth="2" />
        {/* Inner highlight */}
        <path d="M157,238 L161,90 Q164,55 168,46 L168,238 Z"
        fill="#4a7a9a" opacity="0.6" />
        {/* Helipad disc (iconic Bitexco feature) */}
        <ellipse cx="195" cy="98" rx="14" ry="3" fill="#7aa0c0" stroke="#3a3530" strokeWidth="1.5" />
        <ellipse cx="195" cy="96.5" rx="14" ry="1.5" fill="#9ac0e0" opacity="0.5" />
        <line x1="183" y1="98" x2="180" y2="100" stroke="#3a3530" strokeWidth="1.5" />
        <line x1="207" y1="98" x2="210" y2="100" stroke="#3a3530" strokeWidth="1.5" />
        {/* Antenna */}
        <line x1="168" y1="40" x2="168" y2="22" stroke="#555" strokeWidth="1.5" />
        <circle cx="168" cy="22" r="2" fill="#c83a2a" />
        {/* Vertical window lines */}
        {[155, 162, 168, 174, 181].map((x, i) =>
        <line key={i} x1={x} y1="90" x2={x + (x > 168 ? 5 : -5) * (240 - 90) / 300} y2="240" stroke="#1a3a4a" strokeWidth="0.4" opacity="0.6" />
        )}
        {/* Horizontal floor bands */}
        {Array.from({ length: 28 }).map((_, i) => {
          const y = 96 + i * 5;
          const w = 25 - i * 0.05;
          return <line key={i} x1={168 - w / 2} y1={y} x2={168 + w / 2} y2={y} stroke="#1a3a4a" strokeWidth="0.4" opacity="0.5" />;
        })}
      </g>

      {/* ═══ LANDMARK 81 — TALLEST building, dominant ═══ */}
      <g>
        {/* Stepped tapered structure */}
        <path d="M218,240 L222,75 Q226,30 240,16 Q254,30 258,75 L262,240 Z"
        fill="#264a6a" stroke="#3a3530" strokeWidth="2" />
        {/* Highlight side */}
        <path d="M225,238 L228,76 Q231,35 240,22 L240,238 Z" fill="#3a6a8a" opacity="0.55" />
        {/* Top spire */}
        <line x1="240" y1="16" x2="240" y2="0" stroke="#555" strokeWidth="1.8" />
        <circle cx="240" cy="0" r="2.5" fill="#daa520" />
        {/* Window bands */}
        {Array.from({ length: 38 }).map((_, i) => {
          const y = 80 + i * 4.2;
          const w = 38 - i * 0.15;
          return <line key={i} x1={240 - w / 2} y1={y} x2={240 + w / 2} y2={y} stroke="#1a3a4a" strokeWidth="0.45" opacity="0.6" />;
        })}
        {/* Vertical bamboo-stalk inspired lines */}
        {[225, 232, 240, 248, 255].map((x, i) =>
        <line key={i} x1={x} y1="76" x2={x + (x - 240) * 0.05} y2="240" stroke="#1a3a4a" strokeWidth="0.5" opacity="0.5" />
        )}
      </g>

      {/* ═══ Mid-right: Modern office building with angular top ═══ */}
      <g>
        <path d="M270,240 L274,118 L302,98 L306,240 Z" fill="#1a4a6a" stroke="#555" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Highlight side */}
        <path d="M277,238 L280,120 L300,104 L300,238 Z" fill="#2a5a7a" opacity="0.55" />
        {/* Windows */}
        {Array.from({ length: 18 }).map((_, row) =>
        Array.from({ length: 5 }).map((_, col) =>
        <rect key={`r-${row}-${col}`}
        x={278 + col * 5.5} y={122 + row * 6.5}
        width="3.5" height="3.5"
        fill={litCell(row, col, 0.4, 4) ? '#f5dc80' : '#3a4a6a'} />
        )
        )}
      </g>

      {/* ═══ CẦU BA SON (Thủ Thiêm 2) — arch pylon w/ symmetric fan cables ═══ */}
      <g>
        {/* Tall arch-shape pylon — two curves joining at top, hollow inside */}
        <path d="M305,194 Q300,140 312,80 Q320,46 325,32 Q330,46 338,80 Q350,140 345,194 L340,194 Q346,140 335,82 Q328,52 325,42 Q322,52 315,82 Q304,140 310,194 Z"
        fill="#eef0f2" stroke="#3a3530" strokeWidth="1.5" strokeLinejoin="round" />
        {/* Highlight on inner edge of arch */}
        <path d="M311,194 Q305,140 314,82 Q321,50 325,40 Q326,50 326,80 Q321,140 313,194 Z"
        fill="#fff" opacity="0.4" />
        {/* Pylon top finial */}
        <circle cx="325" cy="30" r="2.5" fill="#daa520" />
        <line x1="325" y1="30" x2="325" y2="22" stroke="#daa520" strokeWidth="1" />

        {/* Cables — LEFT side, 12 strands fanning symmetric */}
        {Array.from({ length: 12 }).map((_, i) => {
          const ty = 38 + i * 8;
          const bx = 196 + i * 9.5;
          return (
            <line key={`cl-ba-${i}`} x1={324} y1={ty} x2={bx} y2={194}
            stroke="#bcc4cc" strokeWidth="0.65" className="baSon-cable"
            style={{ animationDelay: `${i * 0.16}s` }} />);

        })}
        {/* Cables — RIGHT side, 12 strands fanning symmetric (mirror) */}
        {Array.from({ length: 12 }).map((_, i) => {
          const ty = 38 + i * 8;
          const bx = 414 - i * 9.5;
          return (
            <line key={`cr-ba-${i}`} x1={326} y1={ty} x2={bx} y2={194}
            stroke="#bcc4cc" strokeWidth="0.65" className="baSon-cable"
            style={{ animationDelay: `${0.08 + i * 0.16}s` }} />);

        })}

        {/* Bridge deck — symmetric, long horizontal road */}
        <rect x="190" y="194" width="230" height="6" fill="#3a4a5a" stroke="#222" strokeWidth="1" />
        {/* Pylon base on deck */}
        <rect x="314" y="193" width="22" height="4" fill="#d8dce0" stroke="#3a3530" strokeWidth="0.8" />
        {/* Deck lights — small yellow dots along railing */}
        {Array.from({ length: 23 }).map((_, i) =>
        <circle key={`dl-${i}`} cx={196 + i * 10} cy={193} r="0.9" fill="#f5dc80" opacity="0.9" />
        )}
        {/* Bridge railing line */}
        <line x1="190" y1="192" x2="420" y2="192" stroke="#daa520" strokeWidth="0.7" />

        {/* === VEHICLES on bridge — cars + motorbikes moving in both directions === */}
        {/* Car 1 — red, left-to-right (front of bridge) */}
        <g className="baSon-vehicle-lr" style={{ animationDelay: '0s', animationDuration: '11s' }}>
          <rect x="190" y="187" width="11" height="4" rx="1" fill="#c83030" stroke="#3a1a10" strokeWidth="0.4" />
          <rect x="192" y="185" width="7" height="2.5" rx="0.5" fill="#8a2020" stroke="#3a1a10" strokeWidth="0.3" />
          <circle cx="193" cy="191.5" r="1" fill="#1a1010" />
          <circle cx="199" cy="191.5" r="1" fill="#1a1010" />
          <rect x="199.5" y="188" width="1" height="1" fill="#f5dc80" />
          <rect x="190.5" y="189" width="0.8" height="0.8" fill="#c83030" />
        </g>
        {/* Car 2 — blue, right-to-left (back lane) */}
        <g className="baSon-vehicle-rl" style={{ animationDelay: '2s', animationDuration: '9s' }}>
          <rect x="410" y="187" width="10" height="4" rx="1" fill="#2a6090" stroke="#1a3050" strokeWidth="0.4" />
          <rect x="411" y="185" width="7" height="2.5" rx="0.5" fill="#1a4070" stroke="#1a3050" strokeWidth="0.3" />
          <circle cx="412" cy="191.5" r="1" fill="#1a1010" />
          <circle cx="418" cy="191.5" r="1" fill="#1a1010" />
          <rect x="410" y="188" width="1" height="1" fill="#f5dc80" />
        </g>
        {/* Car 3 — yellow taxi, left-to-right (slower) */}
        <g className="baSon-vehicle-lr" style={{ animationDelay: '4s', animationDuration: '13s' }}>
          <rect x="190" y="187" width="12" height="4" rx="1" fill="#e8c040" stroke="#7a5010" strokeWidth="0.4" />
          <rect x="192" y="185" width="8" height="2.5" rx="0.5" fill="#b08020" stroke="#7a5010" strokeWidth="0.3" />
          <rect x="193" y="185.5" width="6" height="1" fill="#1a1010" opacity="0.4" />
          <circle cx="193" cy="191.5" r="1" fill="#1a1010" />
          <circle cx="200" cy="191.5" r="1" fill="#1a1010" />
          <rect x="200.5" y="188" width="1" height="1" fill="#f5dc80" />
          {/* TAXI sign */}
          <rect x="194" y="183.5" width="4" height="1.5" rx="0.3" fill="#fff" stroke="#7a5010" strokeWidth="0.3" />
        </g>
        {/* Car 4 — white, right-to-left (faster) */}
        <g className="baSon-vehicle-rl" style={{ animationDelay: '6s', animationDuration: '8s' }}>
          <rect x="410" y="187" width="10" height="4" rx="1" fill="#e8e8ec" stroke="#3a3530" strokeWidth="0.4" />
          <rect x="411" y="185" width="7" height="2.5" rx="0.5" fill="#b8b8bc" stroke="#3a3530" strokeWidth="0.3" />
          <circle cx="412" cy="191.5" r="1" fill="#1a1010" />
          <circle cx="418" cy="191.5" r="1" fill="#1a1010" />
          <rect x="410" y="188" width="1" height="1" fill="#f5dc80" />
        </g>
        {/* Motorbike — small, fast, left-to-right */}
        <g className="baSon-vehicle-lr" style={{ animationDelay: '1s', animationDuration: '7s' }}>
          <circle cx="191" cy="190.5" r="1.3" fill="none" stroke="#1a1010" strokeWidth="0.6" />
          <circle cx="196" cy="190.5" r="1.3" fill="none" stroke="#1a1010" strokeWidth="0.6" />
          <path d="M191,190.5 L194,188 L196,190.5" stroke="#3a78a8" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <circle cx="194" cy="186.5" r="0.8" fill="#daa520" />
          <rect x="193.5" y="185" width="1" height="1.5" fill="#a03020" />
        </g>
        {/* Motorbike 2 — right-to-left */}
        <g className="baSon-vehicle-rl" style={{ animationDelay: '3.5s', animationDuration: '6.5s' }}>
          <circle cx="415" cy="190.5" r="1.3" fill="none" stroke="#1a1010" strokeWidth="0.6" />
          <circle cx="420" cy="190.5" r="1.3" fill="none" stroke="#1a1010" strokeWidth="0.6" />
          <path d="M415,190.5 L418,188 L420,190.5" stroke="#c83030" strokeWidth="1.2" strokeLinecap="round" fill="none" />
          <circle cx="418" cy="186.5" r="0.8" fill="#daa520" />
          <rect x="417.5" y="185" width="1" height="1.5" fill="#2a6090" />
        </g>
      </g>

      {/* ═══ Office cluster ═══ */}
      <g>
        <rect x="388" y="148" width="26" height="92" fill="#264a6a" stroke="#555" strokeWidth="1.5" />
        {Array.from({ length: 12 }).map((_, row) =>
        Array.from({ length: 3 }).map((_, col) =>
        <rect key={`o-${row}-${col}`}
        x={391 + col * 7} y={154 + row * 7}
        width="4" height="4"
        fill={litCell(row, col, 0.4, 5) ? '#f5dc80' : '#3a4a6a'} />
        )
        )}
      </g>

      {/* ═══ FAR-RIGHT: VIỆT NAM QUỐC TỰ PAGODA (tall multi-tier) ═══ */}
      <g>
        {(() => {
          const cx = 445; // center X
          const tiers = 9; // number of stacked tiers
          const baseY = 240; // ground
          const baseW = 36; // width at bottom tier
          const topW = 20; // width at top tier
          const tierH = 14; // height per body section
          const roofH = 5; // roof thickness
          const padW = 7; // roof overhang width beyond body
          return Array.from({ length: tiers }).map((_, i) => {
            const t = i / (tiers - 1); // 0 at bottom -> 1 at top
            const bodyW = baseW - (baseW - topW) * t;
            const yBody = baseY - (tierH + roofH) * (i + 1);
            const yRoof = yBody;
            const yRoofTop = yRoof - roofH;
            const halfBody = bodyW / 2;
            const halfRoof = bodyW / 2 + padW * (1 - t * 0.3);
            return (
              <g key={`tier-${i}`}>
                {/* Body */}
                <rect x={cx - halfBody} y={yBody} width={bodyW} height={tierH}
                fill="#daa520" stroke="#7a4a10" strokeWidth="1" />
                {/* Body interior glow lines */}
                <line x1={cx - halfBody + 2} y1={yBody + tierH * 0.5}
                x2={cx + halfBody - 2} y2={yBody + tierH * 0.5}
                stroke="#b08a30" strokeWidth="0.4" opacity="0.6" />
                {/* Window slits */}
                <rect x={cx - 2} y={yBody + 2} width="4" height={tierH - 4}
                fill="#7a3010" stroke="#3a1810" strokeWidth="0.4" />
                {/* Roof with curling tips (path) */}
                <path d={`M${cx - halfRoof - 2},${yRoof}
                         Q${cx - halfRoof - 3},${yRoof - 2.5} ${cx - halfRoof + 1},${yRoof - 1}
                         L${cx - halfRoof + 3},${yRoofTop}
                         L${cx + halfRoof - 3},${yRoofTop}
                         L${cx + halfRoof - 1},${yRoof - 1}
                         Q${cx + halfRoof + 3},${yRoof - 2.5} ${cx + halfRoof + 2},${yRoof}
                         Z`}
                fill="#7a3010" stroke="#3a1810" strokeWidth="1" strokeLinejoin="round" />
                {/* Roof highlight */}
                <path d={`M${cx - halfRoof + 3},${yRoofTop + 0.5}
                         L${cx + halfRoof - 3},${yRoofTop + 0.5}`}
                stroke="#9a4818" strokeWidth="0.5" opacity="0.7" />
              </g>);

          });
        })()}
        {/* Ground floor base (wider plinth) */}
        <rect x="425" y="234" width="40" height="8" fill="#daa520" stroke="#7a4a10" strokeWidth="1.5" />
        <rect x="422" y="238" width="46" height="4" fill="#5a3a20" stroke="#3a2010" strokeWidth="1" />
        {/* Doorway in plinth */}
        <rect x="440" y="222" width="10" height="14" fill="#7a3010" stroke="#3a1810" strokeWidth="0.8" />
        {/* Spire on top */}
        <line x1="445" y1={240 - (14 + 5) * 9 - 3} x2="445" y2={240 - (14 + 5) * 9 - 14} stroke="#3a1810" strokeWidth="1.2" />
        <circle cx="445" cy={240 - (14 + 5) * 9 - 16} r="1.8" fill="#daa520" stroke="#7a4a10" strokeWidth="0.6" />
        <line x1="445" y1={240 - (14 + 5) * 9 - 17.5} x2="445" y2={240 - (14 + 5) * 9 - 22} stroke="#3a1810" strokeWidth="0.8" />
      </g>
    </svg>);

};


/* ─── Nhà Hát Thành Phố (Saigon Opera House) — detailed French colonial neoclassical ─── */
const CityTheatre = ({ scale = 1, style = {} }) => {
  const s = 280 * scale;
  return (
    <svg viewBox="0 0 280 240" overflow="visible"
    style={{ width: s, height: s * 0.857, ...style }}>
      {/* ========== STAIRS at base ========== */}
      <rect x="40" y="230" width="200" height="6" fill="#6a6058" stroke="#3a3530" strokeWidth="0.8" />
      <rect x="50" y="224" width="180" height="6" fill="#7a7068" stroke="#3a3530" strokeWidth="0.8" />
      <rect x="60" y="218" width="160" height="6" fill="#8a8078" stroke="#3a3530" strokeWidth="0.8" />
      <rect x="70" y="212" width="140" height="6" fill="#9a9088" stroke="#3a3530" strokeWidth="0.8" />
      {/* Step lines */}
      <line x1="50" y1="227" x2="230" y2="227" stroke="#5a5048" strokeWidth="0.3" />
      <line x1="60" y1="221" x2="220" y2="221" stroke="#5a5048" strokeWidth="0.3" />
      <line x1="70" y1="215" x2="210" y2="215" stroke="#5a5048" strokeWidth="0.3" />

      {/* ========== LEFT WING ========== */}
      <rect x="4" y="130" width="66" height="82" fill="#e8d2b8" stroke="#7a5040" strokeWidth="1.2" />
      {/* Left wing base */}
      <rect x="2" y="212" width="70" height="8" fill="#b09078" stroke="#7a5040" strokeWidth="1" />
      {/* Left wing mansard roof */}
      <path d="M2,130 L8,108 L66,108 L72,130 Z" fill="#3a4858" stroke="#1a2030" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="0" y="128" width="74" height="4" fill="#5a5048" stroke="#3a3530" strokeWidth="0.6" />
      {/* Left wing tall arched window */}
      <path d="M22,206 L22,150 Q22,138 35,138 Q48,138 48,150 L48,206 Z"
      fill="#f5f0e8" stroke="#7a5040" strokeWidth="1.5" />
      <path d="M26,202 L26,150 Q26,142 35,142 Q44,142 44,150 L44,202 Z"
      fill="#3a4860" stroke="#7a5040" strokeWidth="0.6" />
      <path d="M26,202 L26,150 Q26,142 35,142 Q44,142 44,150 L44,202 Z"
      fill="#f5dc70" opacity="0.5" />
      {/* Window cross divider */}
      <line x1="35" y1="142" x2="35" y2="202" stroke="#7a5040" strokeWidth="0.5" />
      <line x1="26" y1="170" x2="44" y2="170" stroke="#7a5040" strokeWidth="0.5" />
      <line x1="26" y1="185" x2="44" y2="185" stroke="#7a5040" strokeWidth="0.5" />
      {/* Decorative scroll on window top */}
      <path d="M28,140 Q35,134 42,140" fill="none" stroke="#c89858" strokeWidth="1" strokeLinecap="round" />
      {/* Left dormer (small window in roof) */}
      <circle cx="37" cy="118" r="5" fill="#1a2030" stroke="#5a5048" strokeWidth="1.2" />
      <line x1="32" y1="118" x2="42" y2="118" stroke="#5a5048" strokeWidth="0.5" />
      <line x1="37" y1="113" x2="37" y2="123" stroke="#5a5048" strokeWidth="0.5" />
      {/* Left wing decorative panel */}
      <rect x="54" y="150" width="10" height="40" fill="#f0e2c8" stroke="#a0805a" strokeWidth="0.6" />
      <circle cx="59" cy="160" r="2" fill="#c89858" stroke="#7a5040" strokeWidth="0.4" />
      <circle cx="59" cy="180" r="2" fill="#c89858" stroke="#7a5040" strokeWidth="0.4" />

      {/* ========== RIGHT WING (mirror of left) ========== */}
      <rect x="210" y="130" width="66" height="82" fill="#e8d2b8" stroke="#7a5040" strokeWidth="1.2" />
      <rect x="208" y="212" width="70" height="8" fill="#b09078" stroke="#7a5040" strokeWidth="1" />
      <path d="M208,130 L214,108 L272,108 L278,130 Z" fill="#3a4858" stroke="#1a2030" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="206" y="128" width="74" height="4" fill="#5a5048" stroke="#3a3530" strokeWidth="0.6" />
      <path d="M232,206 L232,150 Q232,138 245,138 Q258,138 258,150 L258,206 Z"
      fill="#f5f0e8" stroke="#7a5040" strokeWidth="1.5" />
      <path d="M236,202 L236,150 Q236,142 245,142 Q254,142 254,150 L254,202 Z"
      fill="#3a4860" stroke="#7a5040" strokeWidth="0.6" />
      <path d="M236,202 L236,150 Q236,142 245,142 Q254,142 254,150 L254,202 Z"
      fill="#f5dc70" opacity="0.5" />
      <line x1="245" y1="142" x2="245" y2="202" stroke="#7a5040" strokeWidth="0.5" />
      <line x1="236" y1="170" x2="254" y2="170" stroke="#7a5040" strokeWidth="0.5" />
      <line x1="236" y1="185" x2="254" y2="185" stroke="#7a5040" strokeWidth="0.5" />
      <path d="M238,140 Q245,134 252,140" fill="none" stroke="#c89858" strokeWidth="1" strokeLinecap="round" />
      {/* Right dormer */}
      <circle cx="247" cy="118" r="5" fill="#1a2030" stroke="#5a5048" strokeWidth="1.2" />
      <line x1="242" y1="118" x2="252" y2="118" stroke="#5a5048" strokeWidth="0.5" />
      <line x1="247" y1="113" x2="247" y2="123" stroke="#5a5048" strokeWidth="0.5" />
      <rect x="216" y="150" width="10" height="40" fill="#f0e2c8" stroke="#a0805a" strokeWidth="0.6" />
      <circle cx="221" cy="160" r="2" fill="#c89858" stroke="#7a5040" strokeWidth="0.4" />
      <circle cx="221" cy="180" r="2" fill="#c89858" stroke="#7a5040" strokeWidth="0.4" />

      {/* ========== CENTRAL SECTION ========== */}
      {/* Main body */}
      <rect x="70" y="112" width="140" height="100" fill="#e8d2b8" stroke="#7a5040" strokeWidth="1.5" />
      {/* Lower base */}
      <rect x="66" y="212" width="148" height="8" fill="#b09078" stroke="#7a5040" strokeWidth="1" />
      {/* Central body decorative band */}
      <rect x="70" y="196" width="140" height="4" fill="#c0a888" opacity="0.7" />

      {/* ========== MANSARD ROOF (central) ========== */}
      <path d="M66,112 L80,72 L200,72 L214,112 Z" fill="#3a4858" stroke="#1a2030" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Roof shadow */}
      <path d="M66,112 L80,72 L80,108 L66,112 Z" fill="#2a3848" opacity="0.5" />
      <path d="M214,112 L200,72 L200,108 L214,112 Z" fill="#2a3848" opacity="0.5" />
      {/* Top ridge */}
      <rect x="80" y="70" width="120" height="4" fill="#5a5048" stroke="#3a3530" strokeWidth="0.6" />

      {/* ========== ROOF MEDALLIONS (2 dark portholes) ========== */}
      <circle cx="100" cy="94" r="7" fill="#1a2030" stroke="#daa520" strokeWidth="1.5" />
      <circle cx="100" cy="94" r="4" fill="#2a3848" stroke="#daa520" strokeWidth="0.6" />
      <line x1="93" y1="94" x2="107" y2="94" stroke="#daa520" strokeWidth="0.4" />
      <line x1="100" y1="87" x2="100" y2="101" stroke="#daa520" strokeWidth="0.4" />
      <circle cx="180" cy="94" r="7" fill="#1a2030" stroke="#daa520" strokeWidth="1.5" />
      <circle cx="180" cy="94" r="4" fill="#2a3848" stroke="#daa520" strokeWidth="0.6" />
      <line x1="173" y1="94" x2="187" y2="94" stroke="#daa520" strokeWidth="0.4" />
      <line x1="180" y1="87" x2="180" y2="101" stroke="#daa520" strokeWidth="0.4" />

      {/* ========== CENTRAL ARCH (large arched window above entrance) ========== */}
      {/* Arch outer frame */}
      <path d="M88,196 L88,140 Q88,108 140,108 Q192,108 192,140 L192,196 Z"
      fill="#f5f0e8" stroke="#7a5040" strokeWidth="2" />
      {/* Arch keystone */}
      <path d="M134,108 L140,100 L146,108 Z" fill="#f5f0e8" stroke="#7a5040" strokeWidth="1" strokeLinejoin="round" />
      {/* Decorative fresco semicircle (above balcony) */}
      <path d="M96,160 L96,144 Q96,116 140,116 Q184,116 184,144 L184,160 Z"
      fill="#a8d4c4" stroke="#7a5040" strokeWidth="1" />
      {/* Fresco medallions — little portrait roundels */}
      <circle cx="112" cy="138" r="4" fill="#f0d8b8" stroke="#7a5040" strokeWidth="0.5" />
      <circle cx="126" cy="128" r="4" fill="#e8c8a8" stroke="#7a5040" strokeWidth="0.5" />
      <circle cx="140" cy="124" r="4" fill="#f0d8b8" stroke="#7a5040" strokeWidth="0.5" />
      <circle cx="154" cy="128" r="4" fill="#e8c8a8" stroke="#7a5040" strokeWidth="0.5" />
      <circle cx="168" cy="138" r="4" fill="#f0d8b8" stroke="#7a5040" strokeWidth="0.5" />
      {/* Plaque under fresco */}
      <rect x="118" y="152" width="44" height="6" fill="#3a4860" stroke="#daa520" strokeWidth="0.5" />
      <text x="140" y="156.5" fontFamily="serif" fontSize="3.5" fontWeight="bold" fill="#daa520" textAnchor="middle">OPERA HOUSE</text>

      {/* ========== BALCONY DOORS (below fresco arch) ========== */}
      <rect x="110" y="168" width="60" height="36" fill="#3a4860" stroke="#7a5040" strokeWidth="1.2" />
      <path d="M118,204 L118,180 Q118,170 128,170 Q138,170 138,180 L138,204 Z"
      fill="#3a4860" stroke="#7a5040" strokeWidth="0.6" />
      <path d="M142,204 L142,180 Q142,170 152,170 Q162,170 162,180 L162,204 Z"
      fill="#3a4860" stroke="#7a5040" strokeWidth="0.6" />
      {/* Door warm light glow */}
      <rect x="112" y="170" width="56" height="30" fill="#f5dc70" opacity="0.6" />
      {/* Door grid */}
      <line x1="128" y1="170" x2="128" y2="204" stroke="#7a5040" strokeWidth="0.5" />
      <line x1="140" y1="170" x2="140" y2="204" stroke="#7a5040" strokeWidth="0.5" />
      <line x1="152" y1="170" x2="152" y2="204" stroke="#7a5040" strokeWidth="0.5" />

      {/* ========== IRON BALCONY RAILING ========== */}
      <rect x="104" y="205" width="72" height="5" fill="#1a1a1a" stroke="#3a3530" strokeWidth="0.6" />
      <rect x="100" y="203" width="80" height="3" fill="#daa520" stroke="#7a5040" strokeWidth="0.4" />
      {/* Railing balusters */}
      {[106, 116, 126, 136, 146, 156, 166].map((x, i) =>
      <rect key={`bal-${i}`} x={x} y="206" width="1.5" height="5" fill="#1a1a1a" />
      )}

      {/* ========== CARYATIDS (2 white sculpted female figures flanking entrance) ========== */}
      {[105, 175].map((cx, i) =>
      <g key={`car-${i}`}>
          {/* Plinth */}
          <rect x={cx - 4} y="206" width="8" height="5" fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.5" />
          {/* Body (draped robe) */}
          <path d={`M${cx - 3},206 L${cx - 3},188 Q${cx - 3},182 ${cx},180 Q${cx + 3},182 ${cx + 3},188 L${cx + 3},206 Z`}
        fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.6" />
          {/* Body drape lines */}
          <line x1={cx - 1} y1="190" x2={cx - 1.5} y2="204" stroke="#c8b098" strokeWidth="0.3" />
          <line x1={cx + 1} y1="190" x2={cx + 1.5} y2="204" stroke="#c8b098" strokeWidth="0.3" />
          {/* Head */}
          <circle cx={cx} cy="177" r="3" fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.5" />
          {/* Raised arms holding up roof */}
          <line x1={cx - 1.5} y1="175" x2={cx - 1.5} y2="170" stroke="#f5f0e8" strokeWidth="1.5" strokeLinecap="round" />
          <line x1={cx + 1.5} y1="175" x2={cx + 1.5} y2="170" stroke="#f5f0e8" strokeWidth="1.5" strokeLinecap="round" />
          {/* Capital they support */}
          <rect x={cx - 4} y="168" width="8" height="3" fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.5" />
        </g>
      )}

      {/* ========== MAIN ENTRANCE (3 doors under balcony) ========== */}
      <rect x="108" y="212" width="64" height="8" fill="#1a1a1a" stroke="#7a5040" strokeWidth="0.8" />
      <rect x="110" y="212" width="18" height="8" fill="#3a2010" stroke="#7a5040" strokeWidth="0.6" />
      <rect x="131" y="212" width="18" height="8" fill="#3a2010" stroke="#7a5040" strokeWidth="0.6" />
      <rect x="152" y="212" width="18" height="8" fill="#3a2010" stroke="#7a5040" strokeWidth="0.6" />

      {/* ========== TOP PEDIMENT WITH 3 SCULPTED ANGELS ========== */}
      {/* Pediment base */}
      <rect x="108" y="68" width="64" height="6" fill="#5a5048" stroke="#3a3530" strokeWidth="0.6" />
      {/* Pediment cartouche/shield */}
      <path d="M124,68 Q124,52 140,48 Q156,52 156,68 Z"
      fill="#f5f0e8" stroke="#a0805a" strokeWidth="1" strokeLinejoin="round" />
      {/* Shield emblem inside cartouche */}
      <rect x="134" y="58" width="12" height="8" rx="1" fill="#daa520" stroke="#7a5040" strokeWidth="0.5" />
      <text x="140" y="64" fontFamily="serif" fontSize="5" fontWeight="bold" fill="#3a2010" textAnchor="middle">★</text>

      {/* Left angel */}
      <g>
        <path d="M118,68 L118,54 Q118,48 124,46 Q126,48 124,54 Q120,60 122,68 Z"
        fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.6" />
        <circle cx="122" cy="46" r="2" fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.4" />
        {/* Wing */}
        <path d="M124,52 Q120,46 116,44" fill="none" stroke="#f5f0e8" strokeWidth="2" strokeLinecap="round" />
        <path d="M124,52 Q118,48 114,48" fill="none" stroke="#f5f0e8" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      {/* Right angel (mirror) */}
      <g>
        <path d="M162,68 L162,54 Q162,48 156,46 Q154,48 156,54 Q160,60 158,68 Z"
        fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.6" />
        <circle cx="158" cy="46" r="2" fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.4" />
        <path d="M156,52 Q160,46 164,44" fill="none" stroke="#f5f0e8" strokeWidth="2" strokeLinecap="round" />
        <path d="M156,52 Q162,48 166,48" fill="none" stroke="#f5f0e8" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      {/* Central crown angel */}
      <g>
        <path d="M136,46 L136,36 Q136,30 140,28 Q144,30 144,36 L144,46 Z"
        fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.6" />
        <circle cx="140" cy="26" r="2.5" fill="#f5f0e8" stroke="#a0805a" strokeWidth="0.5" />
        {/* Wings spread */}
        <path d="M138,34 Q132,30 128,32" fill="none" stroke="#f5f0e8" strokeWidth="2" strokeLinecap="round" />
        <path d="M142,34 Q148,30 152,32" fill="none" stroke="#f5f0e8" strokeWidth="2" strokeLinecap="round" />
        <path d="M138,38 Q132,38 130,40" fill="none" stroke="#f5f0e8" strokeWidth="1.5" strokeLinecap="round" />
        <path d="M142,38 Q148,38 150,40" fill="none" stroke="#f5f0e8" strokeWidth="1.5" strokeLinecap="round" />
      </g>
      {/* Flag pole on top */}
      <line x1="140" y1="24" x2="140" y2="12" stroke="#3a3530" strokeWidth="1" />
      <rect x="140" y="13" width="10" height="5" fill="#c83a2a" stroke="#5a1a10" strokeWidth="0.4" />
      <polygon points="144,14.5 145,16 147,16.2 145.5,17.5 146,19 144,18 142,19 142.5,17.5 141,16.2 143,16" fill="#f5dc70" />
    </svg>);

};


/* ─── Shop Front Row (Phố mua sắm) — lit street shops ─── */
const ShopFrontRow = ({ scale = 1, style = {} }) => {
  const s = 280 * scale;
  return (
    <svg viewBox="0 0 280 100" overflow="visible"
    style={{ width: s, height: s * 0.36, ...style }}>

      {/* ═══ Shop 1 — Phở Restaurant ═══ */}
      <rect x="4" y="22" width="62" height="76" fill="#f0c878" stroke="#5a3a1a" strokeWidth="1.5" />
      {/* Awning */}
      <path d="M2,32 L66,32 L60,22 L8,22 Z" fill="#c83030" stroke="#5a1a10" strokeWidth="1.2" strokeLinejoin="round" />
      <line x1="8" y1="32" x2="62" y2="32" stroke="#5a1a10" strokeWidth="0.5" />
      {/* Neon Sign */}
      <rect x="14" y="36" width="42" height="10" rx="2" fill="#1a1a2a" stroke="#daa520" strokeWidth="1" />
      <text x="35" y="43" fontFamily="serif" fontSize="6" fontWeight="bold" fill="#f5dc70" textAnchor="middle">PHO HANOI</text>
      {/* Lit window */}
      <rect x="10" y="52" width="22" height="40" fill="#f5dc70" stroke="#5a3a1a" strokeWidth="1" />
      {/* Door */}
      <rect x="38" y="58" width="24" height="36" fill="#3a2a1a" stroke="#5a3a1a" strokeWidth="1" />
      <rect x="40" y="60" width="20" height="20" fill="#f5dc70" opacity="0.85" />
      <circle cx="55" cy="76" r="0.6" fill="#daa520" />
      {/* Customer silhouettes inside (sitting at tables) */}
      <circle cx="16" cy="72" r="2.5" fill="#1a1a2a" opacity="0.4" />
      <circle cx="26" cy="72" r="2.5" fill="#1a1a2a" opacity="0.4" />
      {/* Hanging lantern */}
      <line x1="20" y1="32" x2="20" y2="34" stroke="#3a2a1a" strokeWidth="0.5" />
      <ellipse cx="20" cy="36" rx="2.5" ry="3" fill="#c83030" stroke="#5a1a10" strokeWidth="0.6" />

      {/* ═══ Shop 2 — Café Sữa Đá (yellow/cream) ═══ */}
      <rect x="68" y="18" width="62" height="80" fill="#f5e8b0" stroke="#5a3a1a" strokeWidth="1.5" />
      {/* Awning */}
      <path d="M66,28 L130,28 L126,18 L70,18 Z" fill="#3a7a3a" stroke="#1a5a1a" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Neon Sign */}
      <rect x="76" y="32" width="46" height="10" rx="2" fill="#1a1a2a" stroke="#f0a040" strokeWidth="1" />
      <text x="99" y="39" fontFamily="serif" fontSize="6" fontWeight="bold" fill="#f0c060" textAnchor="middle">CAFÉ SAIGON</text>
      {/* Storefront with people */}
      <rect x="74" y="48" width="50" height="44" fill="#f5dc70" stroke="#5a3a1a" strokeWidth="1" />
      {/* Tables */}
      <rect x="78" y="74" width="14" height="2" fill="#7a5a2a" />
      <rect x="82" y="76" width="6" height="14" fill="#7a5a2a" />
      <rect x="98" y="74" width="14" height="2" fill="#7a5a2a" />
      <rect x="102" y="76" width="6" height="14" fill="#7a5a2a" />
      {/* People silhouettes */}
      <circle cx="85" cy="70" r="2" fill="#1a1a2a" opacity="0.5" />
      <rect x="83" y="71" width="4" height="5" fill="#1a1a2a" opacity="0.5" />
      <circle cx="105" cy="70" r="2" fill="#1a1a2a" opacity="0.5" />
      <rect x="103" y="71" width="4" height="5" fill="#1a1a2a" opacity="0.5" />

      {/* ═══ Shop 3 — Shopping (clothing) ═══ */}
      <rect x="132" y="22" width="60" height="76" fill="#e8b8d0" stroke="#5a3a1a" strokeWidth="1.5" />
      <path d="M130,32 L194,32 L188,22 L136,22 Z" fill="#7a3a8a" stroke="#3a1a5a" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="140" y="36" width="44" height="10" rx="2" fill="#1a1a2a" stroke="#f060a0" strokeWidth="1" />
      <text x="162" y="43" fontFamily="serif" fontSize="5" fontWeight="bold" fill="#f060a0" textAnchor="middle">FASHION</text>
      {/* Window display — mannequins */}
      <rect x="138" y="50" width="52" height="44" fill="#f8e8f0" stroke="#5a3a1a" strokeWidth="1" />
      {/* Mannequin 1 */}
      <circle cx="148" cy="60" r="3" fill="#e8b8a8" stroke="#5a3a1a" strokeWidth="0.6" />
      <path d="M144,65 L152,65 L154,82 L142,82 Z" fill="#c83030" stroke="#5a1a10" strokeWidth="0.6" />
      {/* Mannequin 2 */}
      <circle cx="162" cy="60" r="3" fill="#e8b8a8" stroke="#5a3a1a" strokeWidth="0.6" />
      <path d="M158,65 L166,65 L168,82 L156,82 Z" fill="#daa520" stroke="#5a3a10" strokeWidth="0.6" />
      {/* Mannequin 3 */}
      <circle cx="176" cy="60" r="3" fill="#e8b8a8" stroke="#5a3a1a" strokeWidth="0.6" />
      <path d="M172,65 L180,65 L182,82 L170,82 Z" fill="#2a6a8a" stroke="#1a4a6a" strokeWidth="0.6" />

      {/* ═══ Shop 4 — Karaoke / Entertainment (neon) ═══ */}
      <rect x="194" y="18" width="58" height="80" fill="#3a1a4a" stroke="#5a3a1a" strokeWidth="1.5" />
      <path d="M192,28 L254,28 L250,18 L196,18 Z" fill="#1a1a2a" stroke="#000" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Bright neon karaoke sign */}
      <rect x="202" y="32" width="42" height="14" rx="2" fill="#1a1a2a" stroke="#ff00ff" strokeWidth="1.5" />
      <text x="223" y="42" fontFamily="serif" fontSize="7" fontWeight="bold" fill="#f060f0" textAnchor="middle">KARAOKE</text>
      {/* Music notes */}
      <text x="206" y="56" fontSize="10" fill="#daa520">♪</text>
      <text x="218" y="60" fontSize="8" fill="#f060f0">♫</text>
      <text x="234" y="56" fontSize="10" fill="#daa520">♪</text>
      {/* Glowing window */}
      <rect x="200" y="62" width="48" height="32" fill="#5a2a6a" stroke="#3a1a4a" strokeWidth="1" />
      {/* Disco light effect */}
      <circle cx="224" cy="76" r="6" fill="#f060f0" opacity="0.4" />
      <circle cx="210" cy="78" r="4" fill="#daa520" opacity="0.5" />
      <circle cx="238" cy="78" r="4" fill="#2af0f0" opacity="0.5" />

      {/* ═══ Shop 5 — Souvenir Shop ═══ */}
      <rect x="254" y="22" width="24" height="76" fill="#c8e8b0" stroke="#5a3a1a" strokeWidth="1.5" />
      <path d="M252,32 L278,32 L276,22 L256,22 Z" fill="#daa520" stroke="#5a3a10" strokeWidth="1.2" strokeLinejoin="round" />
      <rect x="256" y="36" width="20" height="8" rx="1" fill="#1a1a2a" stroke="#f5dc70" strokeWidth="0.8" />
      <text x="266" y="42" fontFamily="serif" fontSize="4" fontWeight="bold" fill="#f5dc70" textAnchor="middle">SOUVENIRS</text>
      {/* Items on display */}
      <ellipse cx="262" cy="58" rx="4" ry="3" fill="#e8dcc0" stroke="#5a3a1a" strokeWidth="0.6" />
      <ellipse cx="270" cy="62" rx="3" ry="2.5" fill="#c83030" stroke="#5a1a10" strokeWidth="0.6" />
      <rect x="258" y="72" width="6" height="10" fill="#daa520" stroke="#5a3a10" strokeWidth="0.6" />
      <rect x="266" y="70" width="6" height="14" fill="#7a3a8a" stroke="#3a1a5a" strokeWidth="0.6" />

      {/* === STREET LAMPS between shops === */}
      {[66, 130, 192].map((x, i) =>
      <g key={`lamp-${i}`}>
          <line x1={x} y1="100" x2={x} y2="10" stroke="#3a3530" strokeWidth="1.5" />
          <circle cx={x} cy="8" r="3.5" fill="#f5dc70" stroke="#3a3530" strokeWidth="0.8" />
          <circle cx={x} cy="8" r="8" fill="#f5dc70" opacity="0.18" />
        </g>
      )}
    </svg>);

};


/* ─── Modern High-Rise Tower — customizable height, color, style ─── */
const ModernTower = ({ scale = 1, height = 220, width = 60, color = '#5a7090', accent = '#8aa8c0', topStyle = 'flat', style = {} }) => {
  const s = scale;
  const w = width;
  const h = height;
  return (
    <svg viewBox={`0 0 ${w + 20} ${h + 10}`} overflow="visible"
    style={{ width: (w + 20) * s, height: (h + 10) * s, ...style }}>
      {/* Tower body */}
      <rect x="10" y="10" width={w} height={h} fill={color} stroke="#1a1a20" strokeWidth="2" />
      {/* Vertical center accent stripe */}
      <rect x={10 + w * 0.42} y="12" width={w * 0.16} height={h - 4} fill={accent} opacity="0.4" />
      {/* Window grid */}
      {Array.from({ length: Math.floor(h / 14) }).map((_, row) =>
      <g key={row}>
          {Array.from({ length: Math.floor(w / 10) }).map((_, col) => {
          const lit = (row * 7 + col * 3) % 5 < 2;
          return (
            <rect key={col}
            x={14 + col * 10}
            y={18 + row * 14}
            width="6" height="8"
            fill={lit ? '#f5dc70' : '#1a1a3a'}
            stroke="#1a1a20" strokeWidth="0.3"
            opacity={lit ? 0.85 : 0.7} />);

        })}
        </g>
      )}
      {/* Top — different styles */}
      {topStyle === 'flat' &&
      <rect x="6" y="6" width={w + 8} height="6" fill={accent} stroke="#1a1a20" strokeWidth="1.5" />
      }
      {topStyle === 'pyramid' &&
      <>
          <polygon points={`10,10 ${10 + w / 2},-6 ${10 + w},10`} fill={accent} stroke="#1a1a20" strokeWidth="1.5" strokeLinejoin="round" />
          <line x1={10 + w / 2} y1="-6" x2={10 + w / 2} y2="-22" stroke="#1a1a20" strokeWidth="1" />
          <circle cx={10 + w / 2} cy="-23" r="1.5" fill="#c83a2a" />
        </>
      }
      {topStyle === 'antenna' &&
      <>
          <rect x={10 + w * 0.3} y="2" width={w * 0.4} height="10" fill={accent} stroke="#1a1a20" strokeWidth="1.2" />
          <line x1={10 + w / 2} y1="2" x2={10 + w / 2} y2="-22" stroke="#1a1a20" strokeWidth="1.2" />
          <circle cx={10 + w / 2} cy="-23" r="2" fill="#c83a2a" className="anim-pulse" />
        </>
      }
      {topStyle === 'crown' &&
      <>
          <rect x="8" y="6" width={w + 4} height="6" fill={accent} stroke="#1a1a20" strokeWidth="1.5" />
          <rect x={10 + w * 0.15} y="-4" width={w * 0.7} height="10" fill={color} stroke="#1a1a20" strokeWidth="1.5" />
          <rect x={10 + w * 0.35} y="-12" width={w * 0.3} height="8" fill={accent} stroke="#1a1a20" strokeWidth="1.5" />
        </>
      }
      {topStyle === 'helipad' &&
      <>
          <ellipse cx={10 + w / 2} cy="8" rx={w / 2 + 4} ry="4" fill="#3a3530" stroke="#1a1a20" strokeWidth="1.5" />
          <ellipse cx={10 + w / 2} cy="6" rx={w / 2 - 2} ry="3" fill="#888" stroke="#1a1a20" strokeWidth="0.8" />
          <text x={10 + w / 2} y="8" fontFamily="sans-serif" fontSize="5" fontWeight="bold" fill="#fff" textAnchor="middle">H</text>
        </>
      }
    </svg>);

};


/* ─── Tilted Skyscraper (Lệch giống Bitexco / nghiêng kiểu đặc biệt) ─── */
const SlimTower = ({ scale = 1, height = 280, color = '#3a5070', accent = '#7a9ac0', style = {} }) => {
  const s = scale;
  return (
    <svg viewBox={`0 0 70 ${height + 10}`} overflow="visible"
    style={{ width: 70 * s, height: (height + 10) * s, ...style }}>
      {/* Narrow body */}
      <polygon points={`14,${height} 56,${height} 50,10 20,10`} fill={color} stroke="#1a1a20" strokeWidth="2" />
      {/* Vertical gold accent */}
      <line x1="35" y1="12" x2="35" y2={height - 4} stroke={accent} strokeWidth="3" opacity="0.5" />
      {/* Window grid */}
      {Array.from({ length: Math.floor(height / 14) }).map((_, row) =>
      <g key={row}>
          {[18, 28, 38, 48].map((x, col) => {
          const lit = (row * 5 + col * 3) % 5 < 2;
          return (
            <rect key={col}
            x={x - 2 + row * 0.05} y={20 + row * 14}
            width="6" height="8"
            fill={lit ? '#f5dc70' : '#1a1a3a'}
            stroke="#1a1a20" strokeWidth="0.3"
            opacity={lit ? 0.85 : 0.7} />);

        })}
        </g>
      )}
      {/* Top — sharp point */}
      <polygon points="20,10 35,-12 50,10" fill={accent} stroke="#1a1a20" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="35" y1="-12" x2="35" y2="-32" stroke="#1a1a20" strokeWidth="1" />
      <circle cx="35" cy="-33" r="2" fill="#c83a2a" className="anim-pulse" />
    </svg>);

};


/* ─── Notre Dame Cathedral (Nhà Thờ Đức Bà) — detailed Gothic w/ Virgin Mary statue ─── */
const NotreDameSaigon = ({ scale = 1, style = {} }) => {
  const s = 200 * scale;
  return (
    <svg viewBox="0 0 200 340" overflow="visible"
    style={{ width: s, height: s * 1.7, ...style }}>
      {/* ====== MAIN CENTRAL FACADE ====== */}
      {/* Lower base */}
      <rect x="60" y="260" width="80" height="72" fill="#c87850" stroke="#5a2a10" strokeWidth="2" />
      {/* Mid facade */}
      <rect x="66" y="180" width="68" height="80" fill="#c87850" stroke="#5a2a10" strokeWidth="2" />
      {/* Upper triangular gable */}
      <polygon points="66,180 100,142 134,180" fill="#c87850" stroke="#5a2a10" strokeWidth="2" strokeLinejoin="round" />
      {/* Gable trim */}
      <line x1="66" y1="180" x2="100" y2="144" stroke="#daa520" strokeWidth="0.6" opacity="0.7" />
      <line x1="100" y1="144" x2="134" y2="180" stroke="#daa520" strokeWidth="0.6" opacity="0.7" />
      {/* Small cross on top of gable */}
      <path d="M100,138 L100,128 M96,132 L104,132" stroke="#3a3530" strokeWidth="1.5" strokeLinecap="round" />

      {/* === Decorative trefoil window in gable === */}
      <circle cx="100" cy="165" r="5" fill="#daa520" stroke="#5a2a10" strokeWidth="1" />
      <circle cx="100" cy="165" r="5" fill="none" stroke="#5a2a10" strokeWidth="0.5" />

      {/* === Rose window (large central stained glass) === */}
      <circle cx="100" cy="205" r="14" fill="#3a78a8" stroke="#5a2a10" strokeWidth="1.8" />
      <circle cx="100" cy="205" r="14" fill="#daa520" opacity="0.5" />
      {/* Rose window spokes */}
      {[0, 45, 90, 135, 180, 225, 270, 315].map((a, i) => {
        const r = a * Math.PI / 180;
        return (
          <line key={`rs-${i}`}
          x1={100} y1={205}
          x2={100 + 13 * Rcos(r)} y2={205 + 13 * Rsin(r)}
          stroke="#5a2a10" strokeWidth="0.7" />);

      })}
      <circle cx="100" cy="205" r="4" fill="#c83a2a" stroke="#5a2a10" strokeWidth="0.8" />
      <circle cx="100" cy="205" r="1.5" fill="#f5dc80" />

      {/* === Tall arched windows on facade (3 below rose) === */}
      {[78, 100, 122].map((cx, i) =>
      <g key={`fw-${i}`}>
          <path d={`M${cx - 5},258 L${cx - 5},240 Q${cx - 5},232 ${cx},232 Q${cx + 5},232 ${cx + 5},240 L${cx + 5},258 Z`}
        fill="#3a78a8" stroke="#5a2a10" strokeWidth="1" />
          <line x1={cx} y1="232" x2={cx} y2="258" stroke="#5a2a10" strokeWidth="0.6" />
          <line x1={cx - 5} y1="245" x2={cx + 5} y2="245" stroke="#5a2a10" strokeWidth="0.5" />
        </g>
      )}

      {/* === Main entrance — large pointed arch === */}
      <path d="M82,332 L82,294 Q82,278 100,278 Q118,278 118,294 L118,332 Z"
      fill="#3a1a05" stroke="#5a2a10" strokeWidth="1.8" />
      <path d="M82,332 L82,294 Q82,278 100,278 Q118,278 118,294 L118,332 Z"
      fill="none" stroke="#daa520" strokeWidth="0.6" opacity="0.6" />
      {/* Door inset */}
      <path d="M86,328 L86,296 Q86,282 100,282 Q114,282 114,296 L114,328 Z"
      fill="#2a1005" stroke="#5a2a10" strokeWidth="0.6" />
      {/* Door handle */}
      <circle cx="107" cy="312" r="1" fill="#daa520" />

      {/* === Side arched doors (smaller) === */}
      <path d="M64,332 L64,304 Q64,294 72,294 Q80,294 80,304 L80,332 Z"
      fill="#3a1a05" stroke="#5a2a10" strokeWidth="1.2" />
      <path d="M120,332 L120,304 Q120,294 128,294 Q136,294 136,304 L136,332 Z"
      fill="#3a1a05" stroke="#5a2a10" strokeWidth="1.2" />

      {/* === Brick texture lines on main facade === */}
      {[230, 250, 270, 290, 310].map((y) =>
      <line key={`brk-${y}`} x1="60" y1={y} x2="140" y2={y} stroke="#5a2a10" strokeWidth="0.3" opacity="0.45" />
      )}

      {/* ====== LEFT TOWER ====== */}
      {/* Tower base */}
      <rect x="24" y="170" width="38" height="162" fill="#c87850" stroke="#5a2a10" strokeWidth="2" />
      {/* Tower top decorative band */}
      <rect x="22" y="166" width="42" height="6" fill="#5a2a10" />
      <rect x="20" y="168" width="46" height="2" fill="#daa520" opacity="0.6" />
      {/* Brick texture */}
      {[185, 205, 225, 250, 275, 300, 320].map((y) =>
      <line key={`lbk-${y}`} x1="24" y1={y} x2="62" y2={y} stroke="#5a2a10" strokeWidth="0.3" opacity="0.45" />
      )}
      {/* Tower windows — three rows of paired tall arches */}
      {[185, 235, 285].map((y, ri) =>
      <g key={`lw-${ri}`}>
          <path d={`M30,${y + 28} L30,${y + 4} Q30,${y - 6} 36,${y - 6} Q42,${y - 6} 42,${y + 4} L42,${y + 28} Z`}
        fill="#3a1a05" stroke="#5a2a10" strokeWidth="0.8" />
          <path d={`M44,${y + 28} L44,${y + 4} Q44,${y - 6} 50,${y - 6} Q56,${y - 6} 56,${y + 4} L56,${y + 28} Z`}
        fill="#3a1a05" stroke="#5a2a10" strokeWidth="0.8" />
        </g>
      )}
      {/* Tower pinnacles at corners */}
      <polygon points="22,166 25,154 28,166" fill="#888" stroke="#3a3530" strokeWidth="0.8" />
      <polygon points="58,166 61,154 64,166" fill="#888" stroke="#3a3530" strokeWidth="0.8" />
      {/* Spire base */}
      <rect x="24" y="160" width="38" height="10" fill="#888" stroke="#3a3530" strokeWidth="1" />
      {/* Tall Gothic spire */}
      <polygon points="24,160 43,60 62,160" fill="#9a9a9a" stroke="#3a3530" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Spire highlight */}
      <polygon points="30,158 43,62 43,158" fill="#bbbbbc" opacity="0.5" />
      {/* Spire window slits */}
      <polygon points="39,130 47,130 43,105" fill="#3a1a05" stroke="#5a2a10" strokeWidth="0.5" />
      {/* Spire tip + decorative ball */}
      <polygon points="40,75 43,60 46,75" fill="#daa520" stroke="#5a2a10" strokeWidth="0.8" />
      <circle cx="43" cy="55" r="2.2" fill="#daa520" stroke="#5a2a10" strokeWidth="0.6" />
      <line x1="43" y1="55" x2="43" y2="34" stroke="#3a3530" strokeWidth="1.5" />
      {/* Cross on left tower */}
      <path d="M43,34 L43,18 M37,24 L49,24" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />

      {/* ====== RIGHT TOWER ====== */}
      <rect x="138" y="170" width="38" height="162" fill="#c87850" stroke="#5a2a10" strokeWidth="2" />
      <rect x="136" y="166" width="42" height="6" fill="#5a2a10" />
      <rect x="134" y="168" width="46" height="2" fill="#daa520" opacity="0.6" />
      {[185, 205, 225, 250, 275, 300, 320].map((y) =>
      <line key={`rbk-${y}`} x1="138" y1={y} x2="176" y2={y} stroke="#5a2a10" strokeWidth="0.3" opacity="0.45" />
      )}
      {[185, 235, 285].map((y, ri) =>
      <g key={`rw-${ri}`}>
          <path d={`M144,${y + 28} L144,${y + 4} Q144,${y - 6} 150,${y - 6} Q156,${y - 6} 156,${y + 4} L156,${y + 28} Z`}
        fill="#3a1a05" stroke="#5a2a10" strokeWidth="0.8" />
          <path d={`M158,${y + 28} L158,${y + 4} Q158,${y - 6} 164,${y - 6} Q170,${y - 6} 170,${y + 4} L170,${y + 28} Z`}
        fill="#3a1a05" stroke="#5a2a10" strokeWidth="0.8" />
        </g>
      )}
      <polygon points="136,166 139,154 142,166" fill="#888" stroke="#3a3530" strokeWidth="0.8" />
      <polygon points="172,166 175,154 178,166" fill="#888" stroke="#3a3530" strokeWidth="0.8" />
      <rect x="138" y="160" width="38" height="10" fill="#888" stroke="#3a3530" strokeWidth="1" />
      <polygon points="138,160 157,60 176,160" fill="#9a9a9a" stroke="#3a3530" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="144,158 157,62 157,158" fill="#bbbbbc" opacity="0.5" />
      <polygon points="153,130 161,130 157,105" fill="#3a1a05" stroke="#5a2a10" strokeWidth="0.5" />
      <polygon points="154,75 157,60 160,75" fill="#daa520" stroke="#5a2a10" strokeWidth="0.8" />
      <circle cx="157" cy="55" r="2.2" fill="#daa520" stroke="#5a2a10" strokeWidth="0.6" />
      <line x1="157" y1="55" x2="157" y2="34" stroke="#3a3530" strokeWidth="1.5" />
      <path d="M157,34 L157,18 M151,24 L163,24" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />

      {/* ====== VIRGIN MARY STATUE (Tượng Đức Mẹ) in front ====== */}
      {/* Pedestal */}
      <rect x="86" y="320" width="28" height="20" fill="#7a4a10" stroke="#3a2010" strokeWidth="1.5" />
      <rect x="84" y="316" width="32" height="5" fill="#5a3010" stroke="#3a2010" strokeWidth="1" />
      <rect x="82" y="312" width="36" height="5" fill="#7a4a10" stroke="#3a2010" strokeWidth="1" />
      {/* Pedestal inscription */}
      <rect x="90" y="325" width="20" height="8" fill="#3a2010" opacity="0.5" />
      {/* Halo / aureole glow */}
      <circle cx="100" cy="272" r="12" fill="#fff5a8" opacity="0.35" />
      <circle cx="100" cy="272" r="8" fill="#fff5a8" opacity="0.5" />
      {/* Statue body — draped robe */}
      <path d="M92,312 L92,290 Q92,278 100,275 Q108,278 108,290 L108,312 Z"
      fill="#e8e8ec" stroke="#5a5560" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Robe drape lines */}
      <path d="M95,295 Q97,302 95,310" stroke="#b8b8c0" strokeWidth="0.6" fill="none" />
      <path d="M100,290 L100,310" stroke="#b8b8c0" strokeWidth="0.6" />
      <path d="M105,295 Q103,302 105,310" stroke="#b8b8c0" strokeWidth="0.6" fill="none" />
      {/* Arms folded — hands in prayer */}
      <ellipse cx="100" cy="288" rx="4" ry="3" fill="#f0d8c0" stroke="#5a5560" strokeWidth="0.6" />
      {/* Head veil */}
      <ellipse cx="100" cy="272" rx="5" ry="6" fill="#e8e8ec" stroke="#5a5560" strokeWidth="1" />
      {/* Face */}
      <ellipse cx="100" cy="274" rx="3.5" ry="4.5" fill="#f0d8c0" stroke="#5a5560" strokeWidth="0.6" />
      {/* Veil draping on sides */}
      <path d="M95,272 Q92,280 94,288" stroke="#5a5560" strokeWidth="0.6" fill="none" />
      <path d="M105,272 Q108,280 106,288" stroke="#5a5560" strokeWidth="0.6" fill="none" />
      {/* Closed eyes — contemplative */}
      <path d="M98,274 Q99,274.5 100,274" stroke="#3a2520" strokeWidth="0.4" fill="none" />
      <path d="M101,274 Q102,274.5 103,274" stroke="#3a2520" strokeWidth="0.4" fill="none" />
      {/* Crown of stars */}
      <circle cx="96" cy="267" r="0.6" fill="#f5dc80" />
      <circle cx="100" cy="265" r="0.7" fill="#f5dc80" />
      <circle cx="104" cy="267" r="0.6" fill="#f5dc80" />
    </svg>);

};


/* ─── Bến Thành Market (Chợ Bến Thành) — yellow with clock tower ─── */
const BenThanhMarket = ({ scale = 1, style = {} }) => {
  const s = 200 * scale;
  return (
    <svg viewBox="0 0 200 170" overflow="visible"
    style={{ width: s, height: s * 0.85, ...style }}>
      {/* Left wing */}
      <rect x="10" y="92" width="60" height="68" fill="#f0c060" stroke="#7a4a10" strokeWidth="2" />
      <path d="M10,92 L40,68 L70,92 Z" fill="#c83a2a" stroke="#5a1a10" strokeWidth="2" strokeLinejoin="round" />
      {/* Right wing */}
      <rect x="130" y="92" width="60" height="68" fill="#f0c060" stroke="#7a4a10" strokeWidth="2" />
      <path d="M130,92 L160,68 L190,92 Z" fill="#c83a2a" stroke="#5a1a10" strokeWidth="2" strokeLinejoin="round" />
      {/* Side arched doors */}
      <path d="M22,160 L22,128 Q22,118 32,118 Q42,118 42,128 L42,160 Z" fill="#3a2010" stroke="#5a2a10" strokeWidth="1.5" />
      <path d="M142,160 L142,128 Q142,118 152,118 Q162,118 162,128 L162,160 Z" fill="#3a2010" stroke="#5a2a10" strokeWidth="1.5" />
      {/* Side windows */}
      <rect x="50" y="110" width="14" height="14" fill="#3a78a8" stroke="#5a2a10" strokeWidth="1" />
      <rect x="170" y="110" width="14" height="14" fill="#3a78a8" stroke="#5a2a10" strokeWidth="1" />

      {/* Center clock tower base */}
      <rect x="68" y="60" width="64" height="100" fill="#f0c060" stroke="#7a4a10" strokeWidth="2" />
      {/* Main entrance arch */}
      <path d="M85,160 L85,118 Q85,100 100,100 Q115,100 115,118 L115,160 Z" fill="#3a2010" stroke="#5a2a10" strokeWidth="1.5" />
      <text x="100" y="148" fontFamily="serif" fontSize="7" fontWeight="bold" fill="#f0c060" textAnchor="middle">BEN THANH MARKET</text>

      {/* Clock tower middle */}
      <rect x="76" y="20" width="48" height="44" fill="#f0c060" stroke="#7a4a10" strokeWidth="2" />
      {/* Clock face — with WORKING rotating hands */}
      <circle cx="100" cy="42" r="14" fill="#3a8a8a" stroke="#5a2a10" strokeWidth="2" />
      <circle cx="100" cy="42" r="11" fill="#fff" stroke="#5a2a10" strokeWidth="1" />
      {/* Hour markers — 12 small ticks around the dial */}
      {Array.from({ length: 12 }).map((_, i) => {
        const a = (i * 30 - 90) * Math.PI / 180;
        const x1 = 100 + 9 * Rcos(a);
        const y1 = 42 + 9 * Rsin(a);
        const x2 = 100 + 10.5 * Rcos(a);
        const y2 = 42 + 10.5 * Rsin(a);
        return <line key={'tk-' + i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#3a3530" strokeWidth={i % 3 === 0 ? 1 : 0.5} />;
      })}
      {/* HOUR HAND — slow rotation via SMIL (most reliable in SVG) */}
      <g>
        <animateTransform attributeName="transform" type="rotate"
        from="0 100 42" to="360 100 42" dur="120s" repeatCount="indefinite" />
        <line x1="100" y1="42" x2="100" y2="34" stroke="#3a3530" strokeWidth="1.8" strokeLinecap="round" />
      </g>
      {/* MINUTE HAND — medium rotation */}
      <g>
        <animateTransform attributeName="transform" type="rotate"
        from="0 100 42" to="360 100 42" dur="20s" repeatCount="indefinite" />
        <line x1="100" y1="42" x2="100" y2="30" stroke="#3a3530" strokeWidth="1.2" strokeLinecap="round" />
      </g>
      {/* SECOND HAND — fastest, red */}
      <g>
        <animateTransform attributeName="transform" type="rotate"
        from="0 100 42" to="360 100 42" dur="4s" repeatCount="indefinite" />
        <line x1="100" y1="42" x2="100" y2="32" stroke="#c83030" strokeWidth="0.7" strokeLinecap="round" />
      </g>
      {/* Center dot */}
      <circle cx="100" cy="42" r="1.8" fill="#3a3530" />

      {/* Clock tower roof — pyramid */}
      <polygon points="76,20 100,-6 124,20" fill="#c83a2a" stroke="#5a1a10" strokeWidth="2" strokeLinejoin="round" />
      <polygon points="92,8 100,-6 108,8" fill="#daa520" opacity="0.6" />
      {/* Flag pole + flag */}
      <line x1="100" y1="-6" x2="100" y2="-22" stroke="#3a3530" strokeWidth="1.2" />
      <rect x="100" y="-20" width="10" height="6" fill="#c83a2a" stroke="#5a1a10" strokeWidth="0.6" />
      <polygon points="105,-20 106,-17 109,-17 107,-15 108,-14 105,-15 102,-14 103,-15 101,-17 104,-17" fill="#f5dc70" transform="translate(0,2)" />

      {/* Lit windows on side wings */}
      <rect x="20" y="138" width="6" height="8" fill="#f5dc70" opacity="0.85" stroke="#5a2a10" strokeWidth="0.4" />
      <rect x="50" y="138" width="6" height="8" fill="#f5dc70" opacity="0.85" stroke="#5a2a10" strokeWidth="0.4" />
      <rect x="148" y="138" width="6" height="8" fill="#f5dc70" opacity="0.85" stroke="#5a2a10" strokeWidth="0.4" />
      <rect x="178" y="138" width="6" height="8" fill="#f5dc70" opacity="0.85" stroke="#5a2a10" strokeWidth="0.4" />
    </svg>);

};


/* ─── Landmark 81 — Vietnam's tallest skyscraper, blue-teal w/ tapered crown ─── */
const Landmark81 = ({ scale = 1, style = {} }) => {
  const s = 80 * scale;
  return (
    <svg viewBox="0 0 80 380" overflow="visible"
    style={{ width: s, height: s * 4.75, ...style }}>
      {/* Tower base — tapered */}
      <polygon points="22,360 58,360 50,40 30,40" fill="#3a6878" stroke="#1a2530" strokeWidth="2" strokeLinejoin="round" />
      {/* Vertical glass strip */}
      <line x1="40" y1="40" x2="40" y2="355" stroke="#7aaac0" strokeWidth="2" opacity="0.6" />
      <line x1="34" y1="40" x2="33" y2="355" stroke="#7aaac0" strokeWidth="1" opacity="0.4" />
      <line x1="46" y1="40" x2="47" y2="355" stroke="#7aaac0" strokeWidth="1" opacity="0.4" />
      {/* Window grid — lit yellow windows pulse on/off (blink) at staggered
           intervals via the .tower-window-lit class. Dark windows stay dark. */}
      {Array.from({ length: 28 }).map((_, row) => {
        const y = 50 + row * 11;
        const taper = row * 0.07;
        const lit = [row * 3 % 4 < 2, row * 5 % 4 < 2, row * 7 % 4 < 2];
        // Pseudo-random delays per window to avoid synchronized blinking
        const dly = (n) => `${((row * 13 + n * 29) % 36) * 0.1}s`;
        return (
          <g key={row}>
            <rect x={31 + taper} y={y} width="5" height="6"
              fill={lit[0] ? '#f5dc70' : '#1a2540'}
              opacity="0.85" stroke="#1a2530" strokeWidth="0.2"
              className={lit[0] ? 'tower-window-lit' : undefined}
              style={lit[0] ? { animationDelay: dly(1) } : undefined} />
            <rect x={37} y={y} width="5" height="6"
              fill={lit[1] ? '#f5dc70' : '#1a2540'}
              opacity="0.85" stroke="#1a2530" strokeWidth="0.2"
              className={lit[1] ? 'tower-window-lit' : undefined}
              style={lit[1] ? { animationDelay: dly(2) } : undefined} />
            <rect x={43 - taper} y={y} width="5" height="6"
              fill={lit[2] ? '#f5dc70' : '#1a2540'}
              opacity="0.85" stroke="#1a2530" strokeWidth="0.2"
              className={lit[2] ? 'tower-window-lit' : undefined}
              style={lit[2] ? { animationDelay: dly(3) } : undefined} />
          </g>);

      })}
      {/* Crown — geometric stacked */}
      <polygon points="30,40 50,40 47,20 33,20" fill="#5a8aa0" stroke="#1a2530" strokeWidth="1.5" strokeLinejoin="round" />
      <polygon points="33,20 47,20 44,2 36,2" fill="#7aaac0" stroke="#1a2530" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Antenna */}
      <line x1="40" y1="2" x2="40" y2="-30" stroke="#1a2530" strokeWidth="1.5" />
      <circle cx="40" cy="-32" r="2.5" fill="#c83a2a" className="anim-pulse" />
    </svg>);

};


/* ─── Bitexco-style tower (vertical, helipad bowl) ─── */
const BitexcoSlim = ({ scale = 1, style = {} }) => {
  const s = 70 * scale;
  return (
    <svg viewBox="0 0 70 320" overflow="visible"
    style={{ width: s, height: s * 4.57, ...style }}>
      {/* Body */}
      <polygon points="20,310 50,310 46,30 24,30" fill="#5a8aa0" stroke="#1a2530" strokeWidth="2" />
      {/* Glass reflections */}
      <line x1="30" y1="30" x2="32" y2="305" stroke="#aac8dc" strokeWidth="1.5" opacity="0.5" />
      <line x1="40" y1="30" x2="40" y2="305" stroke="#aac8dc" strokeWidth="1" opacity="0.4" />
      {/* Window grid — lit windows blink with staggered delays */}
      {Array.from({ length: 22 }).map((_, row) => {
        const y = 42 + row * 12;
        const lit = [row * 3 % 5 < 2, row * 5 % 5 < 2, row * 7 % 5 < 2];
        const dly = (n) => `${((row * 11 + n * 31) % 36) * 0.1}s`;
        return (
          <g key={row}>
            <rect x="26" y={y} width="5" height="6"
              fill={lit[0] ? '#f5dc70' : '#1a2540'} opacity="0.85"
              className={lit[0] ? 'tower-window-lit' : undefined}
              style={lit[0] ? { animationDelay: dly(1) } : undefined} />
            <rect x="32" y={y} width="5" height="6"
              fill={lit[1] ? '#f5dc70' : '#1a2540'} opacity="0.85"
              className={lit[1] ? 'tower-window-lit' : undefined}
              style={lit[1] ? { animationDelay: dly(2) } : undefined} />
            <rect x="38" y={y} width="5" height="6"
              fill={lit[2] ? '#f5dc70' : '#1a2540'} opacity="0.85"
              className={lit[2] ? 'tower-window-lit' : undefined}
              style={lit[2] ? { animationDelay: dly(3) } : undefined} />
          </g>);

      })}
      {/* Helipad bowl */}
      <ellipse cx="35" cy="30" rx="22" ry="6" fill="#3a4858" stroke="#1a2530" strokeWidth="1.5" />
      <ellipse cx="35" cy="26" rx="20" ry="5" fill="#5a7088" stroke="#1a2530" strokeWidth="1.2" />
      <ellipse cx="35" cy="25" rx="14" ry="3" fill="#888" stroke="#1a2530" strokeWidth="0.6" />
      <text x="35" y="27" fontFamily="sans-serif" fontSize="4" fontWeight="bold" fill="#fff" textAnchor="middle">H</text>
      {/* Spire */}
      <polygon points="32,30 35,8 38,30" fill="#5a8aa0" stroke="#1a2530" strokeWidth="1.5" strokeLinejoin="round" />
      <line x1="35" y1="8" x2="35" y2="-12" stroke="#1a2530" strokeWidth="1.5" />
      <circle cx="35" cy="-14" r="2" fill="#c83a2a" className="anim-pulse" />
    </svg>);

};

export { SaigonSkyline, CityTheatre, ShopFrontRow, ModernTower, SlimTower, NotreDameSaigon, BenThanhMarket, Landmark81, BitexcoSlim };
