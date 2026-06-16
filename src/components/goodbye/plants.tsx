// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

/* ─── Saguaro Cactus — classic desert silhouette with an upright main column
   and one or two side arms. Vertical ridges, small dot pattern for areoles,
   and a soft tan sand shadow. Sized so it sits cleanly on the dune. ─── */
const Cactus = ({ scale = 1, arms = "both", style = {} }) => {
  const W = 80,
    H = 130;
  const GREEN = "#3f7a3a";
  const SHADE = "#244a23";
  const RIDGE = "#6aa05a";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      {/* Sand shadow */}
      <ellipse cx="40" cy="124" rx="22" ry="3.5" fill="#000" opacity="0.22" />

      {/* === Main column — tall, rounded top === */}
      <path
        d="M 30,124 L 30,40 Q 30,20 40,20 Q 50,20 50,40 L 50,124 Z"
        fill={GREEN}
        stroke="#143018"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Shaded right side of the column */}
      <path
        d="M 44,124 L 44,40 Q 44,24 50,22 L 50,124 Z"
        fill={SHADE}
        opacity="0.85"
      />
      {/* Vertical ridges on the column */}
      <g
        stroke={RIDGE}
        strokeWidth="1.2"
        fill="none"
        opacity="0.8"
        strokeLinecap="round"
      >
        <line x1="34" y1="44" x2="34" y2="118" />
        <line x1="40" y1="36" x2="40" y2="120" />
        <line x1="46" y1="44" x2="46" y2="118" />
      </g>

      {/* === Left arm (if arms = both or left) === */}
      {(arms === "both" || arms === "left") && (
        <g>
          <path
            d="M 30,76 Q 14,76 14,62 L 14,46 Q 14,38 22,38 Q 30,38 30,46 Z"
            fill={GREEN}
            stroke="#143018"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          {/* Arm shading */}
          <path
            d="M 22,42 L 22,76 Q 14,76 14,62 L 14,50 Z"
            fill={SHADE}
            opacity="0.6"
          />
          <line
            x1="22"
            y1="44"
            x2="22"
            y2="74"
            stroke={RIDGE}
            strokeWidth="1.1"
            opacity="0.7"
          />
        </g>
      )}

      {/* === Right arm (if arms = both or right) === */}
      {(arms === "both" || arms === "right") && (
        <g>
          <path
            d="M 50,68 Q 66,68 66,54 L 66,42 Q 66,34 58,34 Q 50,34 50,42 Z"
            fill={GREEN}
            stroke="#143018"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
          <path
            d="M 58,38 L 58,68 Q 66,68 66,54 L 66,46 Z"
            fill={SHADE}
            opacity="0.7"
          />
          <line
            x1="58"
            y1="40"
            x2="58"
            y2="66"
            stroke={RIDGE}
            strokeWidth="1.1"
            opacity="0.7"
          />
        </g>
      )}

      {/* Areole dots (spine clusters) — small dark marks along the ridges */}
      <g fill="#143018" opacity="0.7">
        <circle cx="34" cy="60" r="0.9" />
        <circle cx="34" cy="78" r="0.9" />
        <circle cx="34" cy="96" r="0.9" />
        <circle cx="40" cy="52" r="0.9" />
        <circle cx="40" cy="70" r="0.9" />
        <circle cx="40" cy="88" r="0.9" />
        <circle cx="40" cy="106" r="0.9" />
        <circle cx="46" cy="60" r="0.9" />
        <circle cx="46" cy="78" r="0.9" />
        <circle cx="46" cy="96" r="0.9" />
      </g>

      {/* Optional flower bud at the top */}
      <ellipse cx="40" cy="20" rx="3" ry="2" fill="#e84a6a" opacity="0.9" />
    </svg>
  );
};


/* ─── Straw Beach Umbrella ─── thatched-cone palapa with wooden pole */
const StrawUmbrella = ({ scale = 1, style = {} }) => {
  const W = 180,
    H = 280;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      {/* Wooden pole */}
      <rect
        x="86"
        y="80"
        width="8"
        height="200"
        rx="2"
        fill="#8a6238"
        stroke="#3a2410"
        strokeWidth="1.6"
      />
      <line
        x1="89"
        y1="82"
        x2="89"
        y2="280"
        stroke="#a87850"
        strokeWidth="1.2"
        opacity="0.6"
      />
      <line
        x1="93"
        y1="82"
        x2="93"
        y2="280"
        stroke="#5a3a18"
        strokeWidth="0.8"
        opacity="0.5"
      />

      {/* === Thatched canopy — three layers of straw fringe === */}
      {/* Back layer (darker, deeper roof) */}
      <path
        d="M90,8 L 14,118 Q 90,108 166,118 Z"
        fill="#a07c46"
        stroke="#4a3018"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Mid layer */}
      <path
        d="M90,24 L 28,108 Q 90,100 152,108 Z"
        fill="#b8904a"
        stroke="#5a3a1c"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      {/* Top peak — small straw tuft */}
      <path
        d="M90,6 L 78,24 L 90,18 L 102,24 Z"
        fill="#6a4a22"
        stroke="#3a2410"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M90,6 L 84,2 L 90,12 L 96,2 Z"
        fill="#5a3a1a"
        stroke="#3a2410"
        strokeWidth="0.9"
      />

      {/* === Straw fringes hanging from the canopy edge === */}
      {Array.from({ length: 28 }).map((_, i) => {
        const t = i / 27;
        const x = 14 + t * 152;
        // Vertical centre of the fringe sits just below the canopy curve
        const yBase = 108 + Rsin(t * Math.PI) * 10;
        const len = 12 + Rsin(i * 1.7) * 3 + (i % 3 === 0 ? 4 : 0);
        return (
          <line
            key={"fr-" + i}
            x1={x}
            y1={yBase}
            x2={x + Rsin(i * 0.7) * 1.5}
            y2={yBase + len}
            stroke={i % 2 ? "#6a4824" : "#8a6238"}
            strokeWidth={i % 4 === 0 ? 1.6 : 1.1}
            strokeLinecap="round"
            opacity="0.92"
          />
        );
      })}

      {/* Straw texture lines on the canopy surface */}
      <g stroke="#5a3a1a" strokeWidth="0.7" opacity="0.55">
        <line x1="32" y1="106" x2="44" y2="50" />
        <line x1="50" y1="108" x2="60" y2="38" />
        <line x1="70" y1="102" x2="78" y2="20" />
        <line x1="90" y1="100" x2="90" y2="14" />
        <line x1="110" y1="102" x2="104" y2="20" />
        <line x1="128" y1="106" x2="120" y2="38" />
        <line x1="146" y1="108" x2="136" y2="50" />
      </g>
      <g stroke="#3a2410" strokeWidth="0.5" opacity="0.45">
        <line x1="40" y1="110" x2="50" y2="42" />
        <line x1="60" y1="106" x2="68" y2="28" />
        <line x1="80" y1="102" x2="84" y2="18" />
        <line x1="100" y1="100" x2="96" y2="18" />
        <line x1="118" y1="104" x2="112" y2="28" />
        <line x1="138" y1="108" x2="130" y2="42" />
      </g>

      {/* Cast shadow on the sand at the pole base */}
      <ellipse cx="90" cy="278" rx="22" ry="3" fill="rgba(60,40,20,0.18)" />
    </svg>
  );
};


/* ─── Ground Coconut — a single fallen coconut on sand ─── */
const GroundCoconut = ({ scale = 1, style = {} }) => {
  const S = 50;
  return (
    <svg
      viewBox={`0 0 ${S} ${S}`}
      overflow="visible"
      style={{ width: S * scale, height: S * scale, ...style }}
    >
      <ellipse cx="25" cy="44" rx="18" ry="3" fill="rgba(60,40,20,0.28)" />
      <ellipse
        cx="25"
        cy="28"
        rx="19"
        ry="16"
        fill="#6a4424"
        stroke="#2a1808"
        strokeWidth="1.6"
      />
      <ellipse cx="20" cy="22" rx="12" ry="7" fill="#8a6238" opacity="0.85" />
      <ellipse cx="19" cy="19" rx="5" ry="2.4" fill="#b8895a" opacity="0.7" />
      <g stroke="#3a2010" strokeWidth="0.8" opacity="0.55" fill="none">
        <path d="M10,28 Q 25,22 40,28" />
        <path d="M10,32 Q 25,30 40,32" />
        <path d="M11,36 Q 25,38 39,36" />
        <path d="M14,22 Q 22,20 30,22" />
      </g>
      <circle cx="25" cy="24" r="1.2" fill="#2a1808" />
      <circle cx="30" cy="26" r="1.2" fill="#2a1808" />
      <circle cx="28" cy="30" r="1.2" fill="#2a1808" />
    </svg>
  );
};


/* ─── Lush leaning palm — bigger, more frond-y than CoconutTree, with tilt ─── */
const LushPalm = ({ scale = 1, tilt = 0, style = {} }) => {
  const w = 180 * scale,
    h = 360 * scale;
  return (
    <svg
      viewBox="0 0 180 360"
      overflow="visible"
      style={{
        width: w,
        height: h,
        transform: `rotate(${tilt}deg)`,
        transformOrigin: "bottom center",
        ...style,
      }}
    >
      {/* Trunk — slight curve, ring-textured */}
      <path
        d="M86,355 Q82,250 88,160 Q93,90 96,30"
        fill="none"
        stroke="#6a4828"
        strokeWidth="14"
        strokeLinecap="round"
      />
      <path
        d="M86,355 Q82,250 88,160 Q93,90 96,30"
        fill="none"
        stroke="#8a6238"
        strokeWidth="9"
        strokeLinecap="round"
      />
      {/* Ring marks down the trunk */}
      {Array.from({ length: 14 }).map((_, i) => {
        const y = 60 + i * 22;
        const x = 96 - (y - 30) * 0.05 + (i % 2 ? 1 : -1);
        return (
          <line
            key={i}
            x1={x - 6}
            y1={y}
            x2={x + 6}
            y2={y - 2}
            stroke="#4a3018"
            strokeWidth="1.6"
            opacity="0.75"
          />
        );
      })}
      {/* Coconuts clustered at the crown — fuller bunch with highlights */}
      <circle
        cx="86"
        cy="36"
        r="7.5"
        fill="#5a3a1a"
        stroke="#2a1808"
        strokeWidth="1.3"
      />
      <ellipse cx="83" cy="33" rx="2.4" ry="1.4" fill="#a87850" opacity="0.8" />
      <circle
        cx="96"
        cy="32"
        r="7"
        fill="#6a4422"
        stroke="#2a1808"
        strokeWidth="1.3"
      />
      <ellipse
        cx="93"
        cy="29"
        rx="2.2"
        ry="1.3"
        fill="#a87850"
        opacity="0.75"
      />
      <circle
        cx="106"
        cy="36"
        r="7"
        fill="#5a3a1a"
        stroke="#2a1808"
        strokeWidth="1.3"
      />
      <ellipse
        cx="103"
        cy="33"
        rx="2.2"
        ry="1.3"
        fill="#a87850"
        opacity="0.8"
      />
      <circle
        cx="100"
        cy="44"
        r="6.5"
        fill="#4a2e14"
        stroke="#2a1808"
        strokeWidth="1.3"
      />
      <ellipse cx="98" cy="42" rx="2" ry="1.2" fill="#8a5c34" opacity="0.7" />
      <circle
        cx="90"
        cy="45"
        r="5.5"
        fill="#6a4422"
        stroke="#2a1808"
        strokeWidth="1.2"
      />
      <ellipse
        cx="88"
        cy="43"
        rx="1.8"
        ry="1.1"
        fill="#a87850"
        opacity="0.75"
      />
      {/* Crown fronds — long curving leaves, layered for fullness */}
      <g
        fill="#2a6a32"
        stroke="#173e1c"
        strokeWidth="1.4"
        strokeLinejoin="round"
      >
        {/* Upper left */}
        <path d="M96,30 Q60,5 10,2 Q40,18 70,30 Q40,30 18,42 Q56,38 92,38 Z" />
        {/* Upper right */}
        <path d="M96,30 Q140,5 180,8 Q150,20 120,32 Q156,30 178,46 Q140,40 100,38 Z" />
        {/* Mid left — droops down */}
        <path d="M94,34 Q44,40 4,76 Q44,58 80,52 Q50,66 30,96 Q70,68 96,46 Z" />
        {/* Mid right */}
        <path d="M98,34 Q150,40 180,76 Q146,58 110,52 Q150,68 168,100 Q124,72 100,46 Z" />
        {/* Lower left — heaviest droop */}
        <path d="M92,42 Q60,70 24,118 Q60,86 90,68 Q70,100 56,138 Q86,96 96,56 Z" />
        {/* Lower right */}
        <path d="M100,42 Q138,70 168,116 Q138,86 104,68 Q128,100 138,138 Q108,98 98,56 Z" />
      </g>
      {/* Lighter highlight strokes on a few fronds */}
      <g
        fill="none"
        stroke="#7ac0a0"
        strokeWidth="0.9"
        opacity="0.55"
        strokeLinecap="round"
      >
        <path d="M96,30 Q70,16 22,8" />
        <path d="M96,30 Q124,16 172,12" />
        <path d="M94,36 Q56,46 16,82" />
        <path d="M98,36 Q140,46 174,84" />
        <path d="M92,44 Q70,68 36,122" />
        <path d="M100,44 Q130,66 158,120" />
      </g>
    </svg>
  );
};

export { Cactus, StrawUmbrella, GroundCoconut, LushPalm };
