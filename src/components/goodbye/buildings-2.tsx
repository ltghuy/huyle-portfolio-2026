// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

/* ─── Lifeguard Beach House (Chòi cứu hộ biển) ─
   Stylised stilted hut: yellow plank cabin with shed-style roof, blue
   window + door glass, red/blue striped railing, red staircase coming
   down on the left, blue X-braced stilts and a red base sitting on sand.
   Topped with a small red-and-white flag waving on a pole. ─── */
const LifeguardHouse = ({ scale = 1, style = {} }) => {
  const w = 230 * scale,
    h = 240 * scale;
  // Palette — straw-yellow (màu rơm): warm golden tan instead of sunny orange-yellow
  const YELLOW = "#d4a44a";
  const YELLOW_SHADE = "#9c7430";
  const RED = "#d83a32";
  const RED_DARK = "#a02822";
  const BLUE = "#1f4ea8";
  const BLUE_DARK = "#16306a";
  const GLASS = "#1a3a6a";
  const GLASS_HI = "#5a8ac8";
  const WHITE = "#f6f1e4";
  const LINE = "#1c1810";
  return (
    <svg
      viewBox="0 0 230 240"
      overflow="visible"
      style={{ width: w, height: h, ...style }}
    >
      {/* Ground shadow */}
      <ellipse cx="125" cy="232" rx="95" ry="5" fill="rgba(40,28,16,0.28)" />

      {/* ===== FLAG (top, animated wave) — Việt Nam: red field with yellow 5-pointed star ===== */}
      <g style={{ transformOrigin: "178px 12px" }}>
        <line
          x1="178"
          y1="50"
          x2="178"
          y2="4"
          stroke={LINE}
          strokeWidth="2"
          strokeLinecap="round"
        />
        <circle
          cx="178"
          cy="3"
          r="2.2"
          fill={WHITE}
          stroke={LINE}
          strokeWidth="1"
        />
        <g
          className="anim-sway"
          style={{ transformOrigin: "178px 10px", animationDuration: "2.8s" }}
        >
          {/* Red field */}
          <path
            d="M178,6 L208,8 Q204,14 208,22 L178,20 Z"
            fill="#da251d"
            stroke={LINE}
            strokeWidth="1.2"
            strokeLinejoin="round"
          />
          {/* Yellow five-pointed star, centred on the flag */}
          <path
            d="M193,9 L194.2,12.4 L197.8,12.5 L194.9,14.6 L195.9,18 L193,16 L190.1,18 L191.1,14.6 L188.2,12.5 L191.8,12.4 Z"
            fill="#f5d020"
            stroke="#8a6010"
            strokeWidth="0.35"
            strokeLinejoin="round"
          />
        </g>
      </g>

      {/* ===== ROOF ===== shed-style, tilted up to the right */}
      {/* Back fascia (white edge along the top of roof) */}
      <path
        d="M70,68 L208,46 L210,50 L72,72 Z"
        fill={WHITE}
        stroke={LINE}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Roof slope (blue underside / soffit visible from below) */}
      <path
        d="M70,72 L208,50 L214,60 L74,82 Z"
        fill={BLUE}
        stroke={LINE}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Roof slat highlights */}
      <line
        x1="80"
        y1="76"
        x2="210"
        y2="55"
        stroke={BLUE_DARK}
        strokeWidth="0.6"
        opacity="0.7"
      />
      <line
        x1="90"
        y1="79"
        x2="212"
        y2="58"
        stroke={BLUE_DARK}
        strokeWidth="0.4"
        opacity="0.55"
      />

      {/* ===== CABIN BODY ===== */}
      {/* Main yellow box (left edge tucked under the front overhang at x=78) */}
      <rect
        x="78"
        y="72"
        width="126"
        height="86"
        fill={YELLOW}
        stroke={LINE}
        strokeWidth="1.6"
      />
      {/* Right-side shadow strip (sun comes from the left) */}
      <rect
        x="190"
        y="72"
        width="14"
        height="86"
        fill={YELLOW_SHADE}
        opacity="0.7"
      />
      {/* Vertical plank lines */}
      {Array.from({ length: 14 }).map((_, i) => (
        <line
          key={"pl-" + i}
          x1={82 + i * 9}
          y1="73"
          x2={82 + i * 9}
          y2="157"
          stroke={YELLOW_SHADE}
          strokeWidth="0.7"
          opacity="0.7"
        />
      ))}

      {/* Door frame (recessed orange surround) */}
      <rect
        x="96"
        y="82"
        width="40"
        height="66"
        fill={YELLOW_SHADE}
        stroke={LINE}
        strokeWidth="1.2"
      />
      {/* Double-leaf glass door */}
      <rect
        x="100"
        y="86"
        width="32"
        height="58"
        fill={GLASS}
        stroke={LINE}
        strokeWidth="1"
      />
      <line
        x1="116"
        y1="86"
        x2="116"
        y2="144"
        stroke={LINE}
        strokeWidth="1.2"
      />
      {/* Door glass diagonal highlights */}
      <path
        d="M102,140 L114,90"
        stroke={GLASS_HI}
        strokeWidth="1.6"
        opacity="0.7"
      />
      <path
        d="M106,142 L114,118"
        stroke={GLASS_HI}
        strokeWidth="1"
        opacity="0.55"
      />
      <path
        d="M118,140 L130,90"
        stroke={GLASS_HI}
        strokeWidth="1.6"
        opacity="0.7"
      />
      <path
        d="M122,142 L130,118"
        stroke={GLASS_HI}
        strokeWidth="1"
        opacity="0.55"
      />
      {/* Tiny door knobs */}
      <circle
        cx="113"
        cy="118"
        r="0.9"
        fill={WHITE}
        stroke={LINE}
        strokeWidth="0.4"
      />
      <circle
        cx="119"
        cy="118"
        r="0.9"
        fill={WHITE}
        stroke={LINE}
        strokeWidth="0.4"
      />

      {/* Side window (right of door) */}
      <rect
        x="156"
        y="92"
        width="30"
        height="26"
        fill={WHITE}
        stroke={LINE}
        strokeWidth="1.2"
      />
      <rect
        x="159"
        y="95"
        width="24"
        height="20"
        fill={GLASS}
        stroke={LINE}
        strokeWidth="0.6"
      />
      <path
        d="M160,113 L182,96"
        stroke={GLASS_HI}
        strokeWidth="1.4"
        opacity="0.75"
      />
      <path
        d="M165,114 L182,102"
        stroke={GLASS_HI}
        strokeWidth="0.9"
        opacity="0.55"
      />

      {/* ===== PLATFORM / DECK ===== (yellow floor strip under the cabin) */}
      <rect
        x="72"
        y="158"
        width="138"
        height="10"
        fill={YELLOW}
        stroke={LINE}
        strokeWidth="1.4"
      />
      <rect
        x="72"
        y="165"
        width="138"
        height="3"
        fill={YELLOW_SHADE}
        opacity="0.85"
      />

      {/* ===== RAILING ===== (in front of the deck) */}
      {/* Vertical balusters — alternating red / blue (mirrors the reference) */}
      {Array.from({ length: 14 }).map((_, i) => {
        const x = 80 + i * 10;
        const c = i % 2 === 0 ? RED : BLUE;
        return (
          <rect
            key={"bal-" + i}
            x={x}
            y="132"
            width="2.2"
            height="30"
            fill={c}
            stroke={LINE}
            strokeWidth="0.4"
          />
        );
      })}
      {/* Top rail (red) */}
      <rect
        x="72"
        y="130"
        width="138"
        height="4.5"
        fill={RED}
        stroke={LINE}
        strokeWidth="1.2"
      />
      {/* Middle rail (blue) */}
      <rect
        x="72"
        y="142"
        width="138"
        height="3.5"
        fill={BLUE}
        stroke={LINE}
        strokeWidth="1"
      />
      {/* Lower rail (red) */}
      <rect
        x="72"
        y="154"
        width="138"
        height="3.5"
        fill={RED}
        stroke={LINE}
        strokeWidth="1"
      />

      {/* ===== LIFEBUOYS hanging on the front of the railing ===== */}
      {[
        { cx: 96, cy: 144 },
        { cx: 186, cy: 144 },
      ].map((lb, i) => {
        const R = 9,
          ir = 4.2;
        return (
          <g key={"lb-" + i} transform={`translate(${lb.cx},${lb.cy})`}>
            {/* Hanging ropes from the top rail down to the buoy */}
            <line
              x1="-2.4"
              y1={130 - lb.cy}
              x2="-2.4"
              y2={-R + 1}
              stroke={LINE}
              strokeWidth="0.9"
            />
            <line
              x1="2.4"
              y1={130 - lb.cy}
              x2="2.4"
              y2={-R + 1}
              stroke={LINE}
              strokeWidth="0.9"
            />
            {/* Drop shadow on the deck behind */}
            <ellipse
              cx="1"
              cy="1.4"
              rx={R + 0.6}
              ry={R * 0.7}
              fill="rgba(0,0,0,0.18)"
            />
            {/* White donut body (even-odd fill leaves the centre hole transparent) */}
            <path
              d={`M ${R},0 A ${R},${R} 0 1 1 ${-R},0 A ${R},${R} 0 1 1 ${R},0 Z M ${ir},0 A ${ir},${ir} 0 1 0 ${-ir},0 A ${ir},${ir} 0 1 0 ${ir},0 Z`}
              fillRule="evenodd"
              fill="#fff"
              stroke={LINE}
              strokeWidth="1.3"
            />
            {/* Red diagonal quarters (top-right + bottom-left donut sectors) */}
            <path
              d={`M ${R},0 A ${R},${R} 0 0 0 0,${-R} L 0,${-ir} A ${ir},${ir} 0 0 1 ${ir},0 Z`}
              fill={RED}
              stroke={LINE}
              strokeWidth="0.7"
            />
            <path
              d={`M ${-R},0 A ${R},${R} 0 0 0 0,${R} L 0,${ir} A ${ir},${ir} 0 0 1 ${-ir},0 Z`}
              fill={RED}
              stroke={LINE}
              strokeWidth="0.7"
            />
            {/* Rope-wrap tick marks at the 4 cardinal points */}
            <line
              x1="0"
              y1={-R - 0.4}
              x2="0"
              y2={-ir + 0.4}
              stroke={LINE}
              strokeWidth="0.55"
              opacity="0.8"
            />
            <line
              x1="0"
              y1={ir - 0.4}
              x2="0"
              y2={R + 0.4}
              stroke={LINE}
              strokeWidth="0.55"
              opacity="0.8"
            />
            <line
              x1={-R - 0.4}
              y1="0"
              x2={-ir + 0.4}
              y2="0"
              stroke={LINE}
              strokeWidth="0.55"
              opacity="0.8"
            />
            <line
              x1={ir - 0.4}
              y1="0"
              x2={R + 0.4}
              y2="0"
              stroke={LINE}
              strokeWidth="0.55"
              opacity="0.8"
            />
            {/* Glossy highlight on the upper-left white quarter */}
            <path
              d={`M ${-R * 0.78},${-R * 0.32} Q ${-R * 0.45},${-R * 0.72} ${-R * 0.32},${-R * 0.78}`}
              fill="none"
              stroke="#fff"
              strokeWidth="1.1"
              opacity="0.65"
              strokeLinecap="round"
            />
          </g>
        );
      })}

      {/* ===== STAIRCASE (left side, descending) ===== */}
      {/* Stair stringer (diagonal red beam) — back side */}
      <path
        d="M22,212 L72,158 L80,158 L30,212 Z"
        fill={RED_DARK}
        stroke={LINE}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Steps */}
      {Array.from({ length: 7 }).map((_, i) => {
        const t0 = i / 7,
          t1 = (i + 1) / 7;
        const x0 = 72 - t0 * 50,
          y0 = 158 + t0 * 54;
        const x1 = 72 - t1 * 50,
          y1 = 158 + t1 * 54;
        return (
          <g key={"st-" + i}>
            <rect
              x={x1 - 1}
              y={y0 - 2}
              width="10"
              height="4"
              fill={RED}
              stroke={LINE}
              strokeWidth="0.8"
            />
            <rect
              x={x1 - 1}
              y={y0 + 2}
              width="4"
              height={y1 - y0}
              fill={RED_DARK}
              stroke={LINE}
              strokeWidth="0.6"
            />
          </g>
        );
      })}
      {/* Stair handrail (top diagonal) — red bar */}
      <line
        x1="22"
        y1="196"
        x2="72"
        y2="144"
        stroke={RED}
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <line x1="22" y1="196" x2="72" y2="144" stroke={LINE} strokeWidth="0.6" />
      {/* Handrail posts */}
      {[0, 1, 2, 3].map((i) => {
        const t = i / 3;
        const xb = 72 - t * 50;
        const yb = 158 + t * 54;
        const xt = 72 - t * 50;
        const yt = 144 + t * 52;
        return (
          <line
            key={"hp-" + i}
            x1={xb}
            y1={yb}
            x2={xt}
            y2={yt}
            stroke={RED_DARK}
            strokeWidth="1.4"
          />
        );
      })}

      {/* ===== STILTS (blue posts with X-bracing) ===== */}
      {/* 4 vertical posts holding the platform up */}
      {[80, 118, 158, 198].map((x, i) => (
        <rect
          key={"st-p-" + i}
          x={x - 3}
          y="168"
          width="6"
          height="50"
          fill={BLUE}
          stroke={LINE}
          strokeWidth="1"
        />
      ))}
      {/* X-braces between adjacent posts */}
      {[
        [80, 118],
        [118, 158],
        [158, 198],
      ].map(([a, b], i) => (
        <g key={"xb-" + i}>
          <line x1={a} y1="172" x2={b} y2="214" stroke={BLUE} strokeWidth="3" />
          <line
            x1={a}
            y1="172"
            x2={b}
            y2="214"
            stroke={BLUE_DARK}
            strokeWidth="0.6"
          />
          <line x1={b} y1="172" x2={a} y2="214" stroke={BLUE} strokeWidth="3" />
          <line
            x1={b}
            y1="172"
            x2={a}
            y2="214"
            stroke={BLUE_DARK}
            strokeWidth="0.6"
          />
        </g>
      ))}
      {/* Cross-tie at mid-height (subtle) */}
      <line
        x1="80"
        y1="193"
        x2="198"
        y2="193"
        stroke={BLUE_DARK}
        strokeWidth="1"
        opacity="0.55"
      />

      {/* ===== BASE PLATFORM (red) on the sand ===== */}
      <rect
        x="60"
        y="216"
        width="160"
        height="10"
        fill={RED}
        stroke={LINE}
        strokeWidth="1.4"
      />
      <rect x="60" y="222" width="160" height="4" fill={RED_DARK} />
      {/* Subtle plank lines on base */}
      {Array.from({ length: 8 }).map((_, i) => (
        <line
          key={"bp-" + i}
          x1={64 + i * 20}
          y1="217"
          x2={64 + i * 20}
          y2="225"
          stroke={RED_DARK}
          strokeWidth="0.6"
          opacity="0.8"
        />
      ))}
    </svg>
  );
};

export { LifeguardHouse };
