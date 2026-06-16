// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

/* ─── Small distant Island — brown sandy dune with palm silhouettes.
   Placed IN FRONT of the wave so it covers the boundary where the wave
   meets the sea (zIndex > wave). Tall enough to clip the wave's bottom. ─── */
const SmallIsland = ({ scale = 1, flip = false, style = {} }) => {
  const W = 220,
    H = 170;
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
      {/* === Tall sandy dune — brown sand, gradient for depth === */}
      <defs>
        <linearGradient id={`isle-${W}-${H}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d8a868" />
          <stop offset="100%" stopColor="#9a6a30" />
        </linearGradient>
      </defs>
      <path
        d="M -10,160
               C 10,138 30,108 60,80
               C 90,52 120,38 142,40
               C 170,44 190,68 208,100
               C 218,118 222,140 222,160
               L 222,170 L -10,170 Z"
        fill={`url(#isle-${W}-${H})`}
        stroke="#5a3a18"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Highlight on dune top */}
      <path
        d="M 20,138 C 50,108 90,72 140,58 C 180,52 200,72 214,98"
        fill="none"
        stroke="#f0c890"
        strokeWidth="1.4"
        opacity="0.5"
      />
      {/* Texture dots on the sand */}
      <g fill="#7a4a18" opacity="0.55">
        <circle cx="40" cy="140" r="1.4" />
        <circle cx="80" cy="120" r="1.1" />
        <circle cx="110" cy="100" r="1.3" />
        <circle cx="150" cy="110" r="1" />
        <circle cx="180" cy="130" r="1.4" />
        <circle cx="60" cy="152" r="1" />
        <circle cx="130" cy="152" r="1.2" />
        <circle cx="190" cy="148" r="1.1" />
      </g>

      {/* === Tall palm tree (slightly leaning right) === */}
      <g transform="translate(90, 8)">
        {/* Trunk — brown */}
        <path
          d="M 6,86 Q 2,50 8,8"
          fill="none"
          stroke="#6a4424"
          strokeWidth="5"
          strokeLinecap="round"
        />
        <path
          d="M 6,86 Q 2,50 8,8"
          fill="none"
          stroke="#8a6238"
          strokeWidth="3"
          strokeLinecap="round"
        />
        {/* Trunk ring marks */}
        <g stroke="#4a3018" strokeWidth="1" opacity="0.7">
          <line x1="3" y1="30" x2="9" y2="30" />
          <line x1="3" y1="50" x2="9" y2="50" />
          <line x1="3" y1="70" x2="9" y2="70" />
        </g>
        {/* Frond crown — green palm fronds */}
        <g
          fill="#2a6a32"
          stroke="#173e1c"
          strokeWidth="1.2"
          strokeLinejoin="round"
        >
          <path d="M 8,8 Q -8,-2 -22,4 Q -8,2 8,8 Z" />
          <path d="M 8,8 Q 0,-12 -8,-18 Q 4,-8 8,2 Z" />
          <path d="M 8,8 Q 8,-12 16,-18 Q 14,-6 12,4 Z" />
          <path d="M 8,8 Q 22,-4 32,2 Q 18,2 8,8 Z" />
          <path d="M 8,12 Q -10,12 -22,22 Q -6,12 8,12 Z" />
          <path d="M 8,12 Q 24,12 36,22 Q 22,12 8,12 Z" />
        </g>
      </g>

      {/* === Shorter second palm === */}
      <g transform="translate(150, 28)">
        <path
          d="M 4,68 Q 2,38 5,6"
          fill="none"
          stroke="#6a4424"
          strokeWidth="3.5"
          strokeLinecap="round"
        />
        <path
          d="M 4,68 Q 2,38 5,6"
          fill="none"
          stroke="#8a6238"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <g
          fill="#2a6a32"
          stroke="#173e1c"
          strokeWidth="1"
          strokeLinejoin="round"
        >
          <path d="M 5,6 Q -6,-2 -16,2 Q -4,0 5,6 Z" />
          <path d="M 5,6 Q 0,-10 -4,-14 Q 4,-6 7,0 Z" />
          <path d="M 5,6 Q 6,-10 12,-14 Q 10,-4 8,2 Z" />
          <path d="M 5,6 Q 16,-2 26,2 Q 14,0 5,6 Z" />
          <path d="M 5,10 Q -8,10 -16,18 Q -4,10 5,10 Z" />
          <path d="M 5,10 Q 18,10 26,18 Q 14,10 5,10 Z" />
        </g>
      </g>
    </svg>
  );
};


/* ─── Big Rolling Wave — organic flowing curl matching the cumulus-foam style.
   Single asymmetric S-curve body, top crest defined entirely by a scalloped
   row of cloud-shaped foam puffs, vertical white drip ribbons down the body,
   and detached cloud-puff foam blobs floating in the water around the base.
   No hard outlines — body color blends with the sea. ─── */
const BigWave = ({ scale = 1, flip = false, style = {} }) => {
  const W = 460,
    H = 260;
  const cid = "c" + React.useId().replace(/:/g, "");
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
        <linearGradient id={`wave-body-${cid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c8cb9" />
          <stop offset="55%" stopColor="#1f6ea0" />
          <stop offset="100%" stopColor="#1c5278" />
        </linearGradient>
      </defs>

      {/* ===== BODY — single organic asymmetric curve, tapers smoothly into the sea
           on both sides. No hard horizontal bottom edge. ===== */}
      <path
        d="M -20,210
               C 20,206 50,196 70,180
               C 86,158 96,124 108,92
               C 120,58 144,38 174,32
               C 208,28 240,42 264,68
               C 286,92 300,124 312,150
               C 322,170 336,188 358,196
               C 386,206 416,206 480,210
               L 480,260 L -20,260 Z"
        fill={`url(#wave-body-${cid})`}
      />

      {/* Darker swirl on the back/inside of the curl — gives the rolling cylinder feel */}
      <path
        d="M 110,90 C 124,60 152,42 184,42 C 216,42 240,60 256,90
               C 240,70 214,58 188,60 C 158,64 130,82 116,108 Z"
        fill="#0f4068"
        opacity="0.55"
      />

      {/* ===== FOAM CREST — scalloped row of cumulus-cloud puffs defining the top ===== */}
      {/* Anchor puffs along the crest (bumpy silhouette) */}
      {[
        { cx: 60, cy: 92, r1: 14, r2: 12 },
        { cx: 82, cy: 72, r1: 16, r2: 13 },
        { cx: 108, cy: 56, r1: 18, r2: 15 },
        { cx: 134, cy: 44, r1: 18, r2: 15 },
        { cx: 162, cy: 36, r1: 20, r2: 17 },
        { cx: 190, cy: 34, r1: 20, r2: 17 },
        { cx: 216, cy: 40, r1: 19, r2: 16 },
        { cx: 240, cy: 52, r1: 18, r2: 15 },
        { cx: 264, cy: 68, r1: 17, r2: 14 },
        { cx: 286, cy: 88, r1: 16, r2: 13 },
        { cx: 308, cy: 112, r1: 16, r2: 12 },
        { cx: 332, cy: 138, r1: 16, r2: 12 },
        { cx: 358, cy: 160, r1: 15, r2: 11 },
      ].map((p, i) => (
        <g key={"foam-" + i}>
          {/* Outer puff */}
          <ellipse cx={p.cx} cy={p.cy} rx={p.r1} ry={p.r2} fill="#ffffff" />
        </g>
      ))}
      {/* Soft inner highlight on the foam — pale cyan band */}
      {[
        { cx: 84, cy: 78, rx: 10, ry: 7 },
        { cx: 124, cy: 52, rx: 12, ry: 8 },
        { cx: 168, cy: 42, rx: 13, ry: 9 },
        { cx: 212, cy: 46, rx: 12, ry: 8 },
        { cx: 254, cy: 62, rx: 10, ry: 7 },
        { cx: 294, cy: 96, rx: 9, ry: 6 },
        { cx: 326, cy: 134, rx: 9, ry: 6 },
      ].map((p, i) => (
        <ellipse
          key={"inner-" + i}
          cx={p.cx}
          cy={p.cy}
          rx={p.rx}
          ry={p.ry}
          fill="#e8f6fb"
        />
      ))}
      {/* Subtle shadow on the underside of the foam */}
      {[
        { cx: 72, cy: 100, rx: 12, ry: 5 },
        { cx: 110, cy: 68, rx: 14, ry: 5 },
        { cx: 156, cy: 54, rx: 16, ry: 5 },
        { cx: 200, cy: 50, rx: 16, ry: 5 },
        { cx: 244, cy: 64, rx: 14, ry: 5 },
        { cx: 280, cy: 98, rx: 12, ry: 5 },
        { cx: 320, cy: 130, rx: 12, ry: 5 },
      ].map((p, i) => (
        <ellipse
          key={"shadow-" + i}
          cx={p.cx}
          cy={p.cy}
          rx={p.rx}
          ry={p.ry}
          fill="#b8dfee"
          opacity="0.6"
        />
      ))}

      {/* ===== VERTICAL DRIP RIBBONS — white streaks flowing down inside the wave ===== */}
      <g
        fill="none"
        stroke="#ffffff"
        strokeWidth="2.6"
        opacity="0.9"
        strokeLinecap="round"
      >
        <path d="M 100,80 C 102,110 106,150 102,186" />
        <path d="M 138,72 C 144,110 152,150 156,194" />
        <path d="M 184,72 C 192,118 204,160 212,200" />
        <path d="M 230,82 C 244,130 258,170 268,202" />
        <path d="M 274,108 C 290,144 302,178 308,202" />
      </g>
      <g
        fill="none"
        stroke="#ffffff"
        strokeWidth="1.4"
        opacity="0.6"
        strokeLinecap="round"
      >
        <path d="M 118,90 C 122,130 130,170 130,200" />
        <path d="M 160,82 C 168,124 176,170 184,206" />
        <path d="M 206,80 C 218,124 232,168 240,202" />
        <path d="M 250,90 C 264,134 276,172 284,204" />
      </g>

      {/* ===== SPLASH DROPLETS flying off the crest ===== */}
      <g fill="#ffffff">
        <ellipse cx=" 80" cy="50" rx="5.5" ry="4" />
        <ellipse cx="118" cy="14" rx="4.5" ry="3.4" />
        <ellipse cx="158" cy="10" rx="4" ry="3" />
        <ellipse cx="196" cy="10" rx="3.5" ry="2.6" />
        <ellipse cx="232" cy="18" rx="4.5" ry="3.2" />
        <ellipse cx="276" cy="42" rx="4" ry="3" />
        <ellipse cx="304" cy="74" rx="3.4" ry="2.6" />
        <ellipse cx="338" cy="110" rx="3.2" ry="2.4" />
        <ellipse cx="140" cy="24" rx="2.4" ry="1.8" />
        <ellipse cx="180" cy="20" rx="2.6" ry="2" />
        <ellipse cx="220" cy="26" rx="2.4" ry="1.8" />
        <ellipse cx="100" cy="32" rx="2" ry="1.5" />
      </g>

      {/* ===== DETACHED FOAM-CLOUD PUFFS floating on the sea around the wave base ===== */}
      {/* Each puff = a chain of overlapping circles forming a cloud silhouette */}
      <g fill="#ffffff">
        {/* Left-of-wave puff */}
        <ellipse cx=" 30" cy="218" rx="14" ry="8" />
        <ellipse cx=" 16" cy="222" rx="10" ry="6" />
        <ellipse cx=" 44" cy="220" rx="10" ry="6" />
        {/* Right of curl, mid-puff */}
        <ellipse cx="180" cy="232" rx="18" ry="9" />
        <ellipse cx="162" cy="234" rx="12" ry="7" />
        <ellipse cx="198" cy="234" rx="12" ry="7" />
        {/* Far right small puff */}
        <ellipse cx="396" cy="226" rx="14" ry="7" />
        <ellipse cx="382" cy="230" rx="9" ry="6" />
        <ellipse cx="408" cy="228" rx="9" ry="5" />
      </g>
      {/* Highlight on the floating puffs */}
      <g fill="#e8f6fb">
        <ellipse cx=" 28" cy="216" rx="8" ry="3" />
        <ellipse cx="178" cy="228" rx="10" ry="4" />
        <ellipse cx="394" cy="224" rx="8" ry="3" />
      </g>

      {/* ===== TINY BUBBLES scattered in the water ===== */}
      <g fill="#ffffff" opacity="0.9">
        <circle cx=" 70" cy="234" r="2" />
        <circle cx=" 88" cy="246" r="1.4" />
        <circle cx="112" cy="240" r="1.6" />
        <circle cx="140" cy="248" r="1.4" />
        <circle cx="232" cy="244" r="1.8" />
        <circle cx="258" cy="250" r="1.4" />
        <circle cx="288" cy="240" r="1.6" />
        <circle cx="324" cy="248" r="1.4" />
        <circle cx="352" cy="240" r="1.8" />
        <circle cx="372" cy="252" r="1.4" />
        <circle cx="430" cy="244" r="1.6" />
      </g>
    </svg>
  );
};


/* ─── Distant Misty Isle — flat blue-grey silhouette that sits on the horizon
   behind the mist band. Pure shape; no trees or detail so it reads as
   a faraway landmass. Pass a `shape` variant for different silhouettes. ─── */
const DistantIsle = ({
  scale = 1,
  flip = false,
  color = "#1f3a55",
  shape = "low",
  style = {},
}) => {
  const W = 260,
    H = 46;
  const PATHS = {
    low: "M 0,46 Q 50,30 120,22 Q 190,16 260,32 L 260,46 Z",
    twin: "M 0,46 Q 30,20 60,22 Q 90,32 120,28 Q 150,18 180,22 Q 210,30 260,36 L 260,46 Z",
    peak: "M 0,46 Q 40,36 90,20 Q 130,4 170,18 Q 210,30 260,38 L 260,46 Z",
    long: "M 0,46 Q 80,28 160,26 Q 220,24 260,34 L 260,46 Z",
  };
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
      <path d={PATHS[shape]} fill={color} />
      {/* Soft lighter ridgeline catching faint atmospheric light */}
      <path
        d={PATHS[shape].replace(/L 260,46 Z$/, "")}
        fill="none"
        stroke="#5a7090"
        strokeWidth="1.2"
        opacity="0.45"
      />
    </svg>
  );
};


/* ─── Beach Ball ─── classic red/white panelled ball */
const BeachBall = ({ scale = 1, color = "#e84a3a", style = {} }) => {
  const S = 60;
  return (
    <svg
      viewBox={`0 0 ${S} ${S}`}
      overflow="visible"
      style={{ width: S * scale, height: S * scale, ...style }}
    >
      <defs>
        <radialGradient
          id={`bb-light-${color.replace("#", "")}`}
          cx="0.32"
          cy="0.28"
          r="0.7"
        >
          <stop offset="0%" stopColor="#fff" stopOpacity="0.65" />
          <stop offset="50%" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle
        cx="30"
        cy="30"
        r="26"
        fill="#fff"
        stroke="#2a1a14"
        strokeWidth="1.6"
      />
      {/* Coloured panels */}
      <path d="M30,4 A 26,26 0 0,1 56,30 L 30,30 Z" fill={color} />
      <path d="M30,56 A 26,26 0 0,1 4,30 L 30,30 Z" fill={color} />
      {/* Panel dividers */}
      <circle
        cx="30"
        cy="30"
        r="26"
        fill="none"
        stroke="#2a1a14"
        strokeWidth="1.6"
      />
      <line
        x1="4"
        y1="30"
        x2="56"
        y2="30"
        stroke="#2a1a14"
        strokeWidth="1.1"
        opacity="0.6"
      />
      <line
        x1="30"
        y1="4"
        x2="30"
        y2="56"
        stroke="#2a1a14"
        strokeWidth="1.1"
        opacity="0.6"
      />
      {/* Highlight */}
      <circle
        cx="30"
        cy="30"
        r="26"
        fill={`url(#bb-light-${color.replace("#", "")})`}
      />
      {/* Cast shadow */}
      <ellipse cx="30" cy="58" rx="20" ry="2.4" fill="rgba(60,40,20,0.22)" />
    </svg>
  );
};


/* ─── Surfer silhouette holding a board ─── */
const BeachStandee = ({ scale = 1, style = {} }) => {
  const s = 90 * scale;
  return (
    <svg
      viewBox="0 0 90 150"
      style={{ width: s, height: 150 * scale, ...style }}
    >
      {/* Surfboard standing tall beside body */}
      <path
        d="M58,18 Q50,26 50,46 L50,128 Q50,140 58,144 Q66,140 66,128 L66,46 Q66,26 58,18 Z"
        fill="#22323f"
        opacity="0.92"
      />
      <path
        d="M58,22 L58,140"
        stroke="#5a7088"
        strokeWidth="0.8"
        opacity="0.7"
      />
      {/* Figure */}
      <g fill="#1a2530">
        {/* Head */}
        <circle cx="32" cy="20" r="8" />
        {/* Neck */}
        <rect x="30" y="26" width="4" height="4" />
        {/* Torso — slight contour */}
        <path d="M22,32 Q22,28 26,28 L40,28 Q44,28 44,32 L46,64 Q46,68 42,68 L26,68 Q22,68 22,64 Z" />
        {/* Bicep that holds surfboard */}
        <path d="M44,40 L52,60 L48,64 L40,46 Z" />
        {/* Left arm hanging */}
        <path d="M22,40 L18,72 L22,74 L26,46 Z" />
        {/* Trunks */}
        <path d="M24,68 L24,84 L34,84 L34,68 Z" opacity="0.85" />
        <path d="M34,68 L34,84 L44,84 L44,68 Z" opacity="0.85" />
        {/* Legs */}
        <path d="M26,84 L24,128 L30,128 L32,86 Z" />
        <path d="M34,86 L36,128 L42,128 L42,84 Z" />
      </g>
      {/* Wet-sand shadow under feet */}
      <ellipse cx="44" cy="132" rx="22" ry="3" fill="#000" opacity="0.18" />
    </svg>
  );
};

export { SmallIsland, BigWave, DistantIsle, BeachBall, BeachStandee };
