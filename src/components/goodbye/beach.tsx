// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

/* ─── Sunglasses ─── black aviator-style lying on sand */
const Sunglasses = ({ scale = 1, style = {} }) => {
  const W = 90,
    H = 36;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      {/* Shadow */}
      <ellipse cx="45" cy="30" rx="40" ry="3" fill="rgba(60,40,20,0.2)" />
      {/* Left lens */}
      <ellipse
        cx="22"
        cy="18"
        rx="18"
        ry="13"
        fill="#1a1a1a"
        stroke="#0a0a0a"
        strokeWidth="1.6"
      />
      {/* Right lens */}
      <ellipse
        cx="68"
        cy="18"
        rx="18"
        ry="13"
        fill="#1a1a1a"
        stroke="#0a0a0a"
        strokeWidth="1.6"
      />
      {/* Bridge */}
      <path
        d="M40,18 Q 45,12 50,18"
        fill="none"
        stroke="#0a0a0a"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      {/* Lens highlights — gives glassy reflective feel */}
      <ellipse cx="16" cy="13" rx="6" ry="3" fill="#fff" opacity="0.55" />
      <ellipse cx="62" cy="13" rx="6" ry="3" fill="#fff" opacity="0.55" />
      {/* Temples (arms folded forward) */}
      <line
        x1="4"
        y1="20"
        x2="-2"
        y2="14"
        stroke="#0a0a0a"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <line
        x1="86"
        y1="20"
        x2="92"
        y2="14"
        stroke="#0a0a0a"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
};


/* ─── Tropical Cocktail ─── glass with orange juice, lemon slice, straw + tiny umbrella */
const TropicalCocktail = ({ scale = 1, style = {} }) => {
  const W = 90,
    H = 130;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      {/* Shadow */}
      <ellipse cx="45" cy="126" rx="28" ry="3" fill="rgba(60,40,20,0.22)" />
      {/* Glass — hi-ball, slightly tapered */}
      <path
        d="M28,50 L 22,118 Q 22,124 28,124 L 62,124 Q 68,124 68,118 L 62,50 Z"
        fill="#cce8f0"
        fillOpacity="0.55"
        stroke="#1f3a4a"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Orange juice liquid (top fill) */}
      <path
        d="M28,56 L 24,118 Q 24,122 28,122 L 62,122 Q 66,122 66,118 L 62,56 Z"
        fill="#f49a3a"
      />
      {/* Surface highlight on liquid */}
      <ellipse cx="45" cy="58" rx="17" ry="3" fill="#ffd07a" />
      {/* Glass shine */}
      <path
        d="M32,58 L 30,114"
        stroke="#fff"
        strokeWidth="2"
        opacity="0.55"
        strokeLinecap="round"
      />
      {/* Lemon slice perched on the rim */}
      <g transform="translate(40, 44)">
        <ellipse
          cx="14"
          cy="6"
          rx="14"
          ry="6"
          fill="#fff5b0"
          stroke="#7a5a14"
          strokeWidth="1.2"
        />
        <ellipse cx="14" cy="6" rx="10" ry="4" fill="#ffe060" />
        {/* Lemon segments */}
        <line
          x1="14"
          y1="2"
          x2="14"
          y2="10"
          stroke="#c89a14"
          strokeWidth="0.6"
          opacity="0.6"
        />
        <line
          x1="6"
          y1="6"
          x2="22"
          y2="6"
          stroke="#c89a14"
          strokeWidth="0.6"
          opacity="0.6"
        />
        <line
          x1="9"
          y1="3"
          x2="19"
          y2="9"
          stroke="#c89a14"
          strokeWidth="0.5"
          opacity="0.5"
        />
        <line
          x1="9"
          y1="9"
          x2="19"
          y2="3"
          stroke="#c89a14"
          strokeWidth="0.5"
          opacity="0.5"
        />
      </g>
      {/* Straw — angled out of the glass */}
      <line
        x1="48"
        y1="60"
        x2="36"
        y2="14"
        stroke="#e8407a"
        strokeWidth="3.6"
        strokeLinecap="round"
      />
      <line
        x1="48"
        y1="60"
        x2="36"
        y2="14"
        stroke="#fff"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.55"
      />
      {/* Tiny paper umbrella above the straw */}
      <g transform="translate(34, 4) rotate(-12)">
        <path
          d="M-12,8 Q 0,-4 12,8 Z"
          fill="#d8453a"
          stroke="#1f1a14"
          strokeWidth="1"
          strokeLinejoin="round"
        />
        <path
          d="M-6,4.6 Q 0,-1 6,4.6"
          fill="#fff5b0"
          stroke="#1f1a14"
          strokeWidth="0.7"
        />
        <line
          x1="-12"
          y1="8"
          x2="12"
          y2="8"
          stroke="#1f1a14"
          strokeWidth="0.6"
        />
        <line x1="0" y1="0" x2="0" y2="14" stroke="#5a3a14" strokeWidth="0.9" />
        <circle
          cx="0"
          cy="-1"
          r="1.2"
          fill="#daa520"
          stroke="#3a2a14"
          strokeWidth="0.5"
        />
      </g>
    </svg>
  );
};


/* ─── Sun Lounger / Beach Deck Chair ───
   Classic X-frame folding deck-chair: black metal X-frames on each side,
   one continuous striped fabric strung from top-of-back-rest down through
   a deep sag and back up to the front-of-seat bar. Matches the reference
   look (red/white vertical stripes on a sagging panel). */
const SunLounger = ({
  scale = 1,
  flip = false,
  accent = "#d8453a",
  style = {},
}) => {
  const W = 240,
    H = 200;
  const FRAME = "#1a1410"; // near-side frame ink-black
  const FRAME_BG = "#3a302a"; // far-side frame, slightly lighter for depth
  const STROKE = "#0a0606";
  const FABRIC_BASE = "#f4ede0";

  const cid = "c" + React.useId().replace(/:/g, "");
  const clipId = `lounger-fab-${cid}`;

  // Fabric outline — one continuous loop. Top edge goes from top-of-back
  // (60,28) sagging down through the middle to the seat-front (220,108),
  // then a slightly-lower bottom edge returns from seat-front to top-of-back.
  const fabricPath = `
    M 64,28
    C 52,90 60,162 130,172
    C 200,162 218,148 218,108
    L 232,108
    C 232,158 218,176 130,186
    C 50,172 48,90 76,28
    Z
  `;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{
        width: W * scale,
        height: H * scale,
        transform: flip ? "scaleX(-1)" : "none",
        ...style,
      }}
    >
      <defs>
        <clipPath id={clipId}>
          <path d={fabricPath} />
        </clipPath>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="125" cy="188" rx="108" ry="4" fill="rgba(60,40,20,0.22)" />

      {/* === FAR-SIDE FRAME (drawn first — partially behind the fabric) === */}
      <line
        x1="222"
        y1="180"
        x2="78"
        y2="26"
        stroke={FRAME_BG}
        strokeWidth="4"
        strokeLinecap="round"
      />
      <line
        x1="62"
        y1="180"
        x2="230"
        y2="108"
        stroke={FRAME_BG}
        strokeWidth="4"
        strokeLinecap="round"
      />

      {/* === FABRIC (clipped striped panel) === */}
      <g clipPath={`url(#${clipId})`}>
        <rect x="0" y="0" width={W} height={H} fill={FABRIC_BASE} />
        {/* Vertical stripes running the length of the fabric */}
        {[48, 64, 80, 96, 112, 128, 144, 160, 176, 192, 208, 224, 240].map(
          (x, i) => (
            <rect key={i} x={x} y="0" width="9" height={H} fill={accent} />
          ),
        )}
        {/* Soft inner shadow at the sag (gives the fabric a bowl-curve feel) */}
        <ellipse cx="135" cy="178" rx="80" ry="14" fill="rgba(0,0,0,0.18)" />
      </g>
      {/* Fabric outline on top */}
      <path
        d={fabricPath}
        fill="none"
        stroke={STROKE}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* === NEAR-SIDE X-FRAME (heavy black bars in front of the fabric) === */}
      {/* Back-rest bar: from front-bottom corner to top-back */}
      <line
        x1="200"
        y1="180"
        x2="58"
        y2="28"
        stroke={FRAME}
        strokeWidth="6"
        strokeLinecap="round"
      />
      {/* Seat bar: from back-bottom corner to seat-front-top */}
      <line
        x1="40"
        y1="180"
        x2="208"
        y2="108"
        stroke={FRAME}
        strokeWidth="6"
        strokeLinecap="round"
      />

      {/* === HORIZONTAL CROSS-BARS (the rails the fabric is sewn around) === */}
      <line
        x1="58"
        y1="28"
        x2="78"
        y2="28"
        stroke={FRAME}
        strokeWidth="5"
        strokeLinecap="round"
      />
      <line
        x1="208"
        y1="108"
        x2="232"
        y2="108"
        stroke={FRAME}
        strokeWidth="5"
        strokeLinecap="round"
      />

      {/* === Feet (small rubber caps where the frame touches sand) === */}
      <ellipse cx="40" cy="180" rx="6" ry="2.6" fill={STROKE} />
      <ellipse cx="62" cy="180" rx="5" ry="2.2" fill={STROKE} opacity="0.85" />
      <ellipse cx="200" cy="180" rx="6" ry="2.6" fill={STROKE} />
      <ellipse cx="222" cy="180" rx="5" ry="2.2" fill={STROKE} opacity="0.85" />
    </svg>
  );
};


/* ─── Hammock — cloth slung between two palm trunks, with rope coils
       wrapping each trunk. cssWidth is a CSS length (vw / %) so the hammock
       scales with the section instead of breaking at different viewport widths. ─── */
const Hammock = ({ cssWidth = "17.86vw", color = "#4a6238", style = {} }) => {
  // Fixed viewBox coordinate space — CSS width scales the whole SVG uniformly.
  const W = 240;
  const sag = W * 0.3;
  const tieW = 20;
  const tieH = 26;
  const yTop = 6;
  const yEnd = yTop + tieH / 2;
  const H = yEnd + sag + 20;
  const stroke = "#1f2c14";
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      style={{ width: cssWidth, height: "auto", overflow: "visible", ...style }}
    >
      {/* === Cloth — catenary sag between the two wraps === */}
      <path
        d={`M${tieW},${yEnd} Q${W / 2},${yEnd + sag} ${W - tieW},${yEnd}
                L${W - tieW},${yEnd + 14} Q${W / 2},${yEnd + sag + 14} ${tieW},${yEnd + 14} Z`}
        fill={color}
        stroke={stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Cloth stripes */}
      <path
        d={`M${tieW + 4},${yEnd + 4} Q${W / 2},${yEnd + sag + 4} ${W - tieW - 4},${yEnd + 4}`}
        fill="none"
        stroke="#6b8a55"
        strokeWidth="0.8"
        opacity="0.7"
      />
      <path
        d={`M${tieW + 6},${yEnd + 8} Q${W / 2},${yEnd + sag + 8} ${W - tieW - 6},${yEnd + 8}`}
        fill="none"
        stroke="#6b8a55"
        strokeWidth="0.8"
        opacity="0.7"
      />

      {/* === Left trunk wrap — three horizontal rope coils, overlaying the palm trunk === */}
      {[0, 1, 2].map((i) => (
        <ellipse
          key={"L" + i}
          cx={tieW / 2}
          cy={yTop + 3 + i * 8}
          rx={tieW / 2}
          ry="2.2"
          fill="#8a6244"
          stroke="#3a2a1a"
          strokeWidth="0.7"
        />
      ))}
      {/* === Right trunk wrap — three horizontal rope coils === */}
      {[0, 1, 2].map((i) => (
        <ellipse
          key={"R" + i}
          cx={W - tieW / 2}
          cy={yTop + 3 + i * 8}
          rx={tieW / 2}
          ry="2.2"
          fill="#8a6244"
          stroke="#3a2a1a"
          strokeWidth="0.7"
        />
      ))}
    </svg>
  );
};


/* ─── Scallop / Fan Shell — ribbed fan-shape with hinge at the bottom ─── */
const ScallopShell = ({ scale = 1, color = "#f4c08a", style = {} }) => {
  const W = 50,
    H = 44;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      <ellipse cx="25" cy="42" rx="18" ry="2.4" fill="rgba(60,40,20,0.22)" />
      {/* Fan body */}
      <path
        d="M 25,38 Q 4,30 6,14 Q 14,4 25,2 Q 36,4 44,14 Q 46,30 25,38 Z"
        fill={color}
        stroke="#8a5a2a"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Ribs radiating from hinge */}
      <g stroke="#8a5a2a" strokeWidth="1" fill="none" opacity="0.7">
        <path d="M 25,38 Q 18,28 10,16" />
        <path d="M 25,38 Q 20,26 14,10" />
        <path d="M 25,38 Q 22,24 20,6" />
        <path d="M 25,38 Q 25,22 25,4" />
        <path d="M 25,38 Q 28,24 30,6" />
        <path d="M 25,38 Q 30,26 36,10" />
        <path d="M 25,38 Q 32,28 40,16" />
      </g>
      {/* Hinge knob */}
      <ellipse
        cx="25"
        cy="36"
        rx="4"
        ry="2.2"
        fill="#8a5a2a"
        stroke="#5a3a18"
        strokeWidth="1"
      />
      <ellipse cx="22" cy="12" rx="4" ry="2" fill="#fff" opacity="0.45" />
    </svg>
  );
};

export { Sunglasses, TropicalCocktail, SunLounger, Hammock, ScallopShell };
