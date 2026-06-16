// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

/* ─── Retro Camper Van ───
   Classic VW-style camper: cream upper / coloured lower body, two windows,
   chrome bumpers, two wheels with hubcaps, a single surfboard strapped to
   the roof. Sized to fit naturally between two leaning palm trunks. */
const CamperVan = ({ scale = 1, color = "#e85a2a", style = {} }) => {
  const W = 380,
    H = 230;
  const cid = "c" + React.useId().replace(/:/g, "");
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      <defs>
        <linearGradient id={`van-body-${cid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="1" />
          <stop offset="100%" stopColor={color} stopOpacity="0.85" />
        </linearGradient>
      </defs>

      {/* Ground shadow */}
      <ellipse cx="190" cy="218" rx="160" ry="6" fill="rgba(60,40,20,0.28)" />

      {/* === SURFBOARD strapped on the roof === */}
      <g transform="translate(70, 64) rotate(-3)">
        <path
          d="M0,8 Q4,2 18,2 L 232,2 Q 246,2 250,8 L 250,16 Q 246,22 232,22 L 18,22 Q 4,22 0,16 Z"
          fill="#f8a648"
          stroke="#1f1a14"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <rect
          x="6"
          y="10"
          width="240"
          height="4"
          fill="#ffd07a"
          opacity="0.8"
        />
        <path
          d="M120,4 L 130,20"
          stroke="#7a4014"
          strokeWidth="1.1"
          opacity="0.7"
        />
        <path
          d="M150,4 L 160,20"
          stroke="#7a4014"
          strokeWidth="1.1"
          opacity="0.7"
        />
        <line
          x1="80"
          y1="0"
          x2="80"
          y2="22"
          stroke="#1f1a14"
          strokeWidth="2"
          opacity="0.7"
        />
        <line
          x1="170"
          y1="0"
          x2="170"
          y2="22"
          stroke="#1f1a14"
          strokeWidth="2"
          opacity="0.7"
        />
      </g>

      {/* === ROOF (cream) === */}
      <path
        d="M30,98 Q 30,80 50,78 L 332,78 Q 352,80 352,98
               L 352,108 L 30,108 Z"
        fill="#f4e6c8"
        stroke="#1f1a14"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <line
        x1="32"
        y1="108"
        x2="350"
        y2="108"
        stroke="#1f1a14"
        strokeWidth="1.6"
      />
      <line
        x1="32"
        y1="110"
        x2="350"
        y2="110"
        stroke="#c8a880"
        strokeWidth="0.8"
        opacity="0.7"
      />

      {/* === BODY (PTN brand blue) === */}
      <path
        d="M30,108 L 30,180 Q 30,194 44,196 L 336,196 Q 352,194 352,180 L 352,108 Z"
        fill={`url(#van-body-${cid})`}
        stroke="#1f1a14"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />

      {/* === PTN-logo green accent wave running across the lower body === */}
      <path
        d="M 30,176 Q 90,168 150,176 Q 210,184 270,176 Q 330,168 352,174 L 352,184 Q 330,178 270,186 Q 210,194 150,186 Q 90,178 30,186 Z"
        fill="#aac938"
        stroke="#5a6a18"
        strokeWidth="1"
        strokeLinejoin="round"
        opacity="0.95"
      />
      <path
        d="M 30,178 Q 90,170 150,178 Q 210,186 270,178 Q 330,170 352,176"
        fill="none"
        stroke="#dceb7a"
        strokeWidth="0.9"
        opacity="0.8"
      />

      {/* === SIDE WINDOWS === */}
      <path
        d="M50,114 L 142,114 Q 148,114 148,120 L 148,148 Q 148,154 142,154 L 50,154 Q 44,154 44,148 L 44,120 Q 44,114 50,114 Z"
        fill="#88b8d8"
        stroke="#1f1a14"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M170,114 L 332,114 Q 338,114 338,120 L 338,148 Q 338,154 332,154 L 170,154 Q 164,154 164,148 L 164,120 Q 164,114 170,114 Z"
        fill="#88b8d8"
        stroke="#1f1a14"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <path
        d="M52,118 L 60,118 L 50,134 L 50,128 Z"
        fill="#fff"
        opacity="0.55"
      />
      <path
        d="M172,118 L 184,118 L 162,142 L 162,132 Z"
        fill="#fff"
        opacity="0.45"
      />
      <path
        d="M250,118 L 262,118 L 240,142 L 240,132 Z"
        fill="#fff"
        opacity="0.4"
      />
      {/* B-pillar */}
      <rect
        x="148"
        y="110"
        width="16"
        height="48"
        fill={color}
        stroke="#1f1a14"
        strokeWidth="1.4"
      />
      <line
        x1="156"
        y1="112"
        x2="156"
        y2="156"
        stroke="#7a2a14"
        strokeWidth="1.1"
        opacity="0.55"
      />

      {/* Door handles + seam */}
      <rect x="208" y="166" width="14" height="3" rx="1.5" fill="#1f1a14" />
      <rect x="92" y="166" width="14" height="3" rx="1.5" fill="#1f1a14" />
      <line
        x1="156"
        y1="158"
        x2="156"
        y2="194"
        stroke="#7a2a14"
        strokeWidth="1.2"
        opacity="0.7"
      />

      {/* Chrome bumper */}
      <rect
        x="22"
        y="184"
        width="338"
        height="9"
        rx="3"
        fill="#d8d8d8"
        stroke="#1f1a14"
        strokeWidth="1.4"
      />
      <rect
        x="22"
        y="184"
        width="338"
        height="3"
        rx="1.5"
        fill="#fff"
        opacity="0.7"
      />

      {/* Headlight + tail-light */}
      <circle
        cx="338"
        cy="170"
        r="5.5"
        fill="#fff5b0"
        stroke="#1f1a14"
        strokeWidth="1.2"
      />
      <circle cx="338" cy="170" r="1.8" fill="#daa520" />
      <rect
        x="22"
        y="166"
        width="10"
        height="8"
        rx="1.5"
        fill="#fff5b0"
        stroke="#1f1a14"
        strokeWidth="1"
      />

      {/* Side vent slats */}
      <g stroke="#1f1a14" strokeWidth="1" opacity="0.7">
        <line x1="30" y1="164" x2="40" y2="164" />
        <line x1="30" y1="169" x2="40" y2="169" />
        <line x1="30" y1="174" x2="40" y2="174" />
      </g>

      {/* Wheels */}
      <g transform="translate(86, 196)">
        <circle
          cx="0"
          cy="0"
          r="22"
          fill="#1a1a1a"
          stroke="#0a0a0a"
          strokeWidth="1.6"
        />
        <circle
          cx="0"
          cy="0"
          r="14"
          fill="#d8d8d8"
          stroke="#1f1a14"
          strokeWidth="1.4"
        />
        <circle cx="0" cy="0" r="3" fill="#1f1a14" />
        <g stroke="#1f1a14" strokeWidth="1" opacity="0.65">
          <line x1="-10" y1="0" x2="10" y2="0" />
          <line x1="0" y1="-10" x2="0" y2="10" />
        </g>
      </g>
      <g transform="translate(296, 196)">
        <circle
          cx="0"
          cy="0"
          r="22"
          fill="#1a1a1a"
          stroke="#0a0a0a"
          strokeWidth="1.6"
        />
        <circle
          cx="0"
          cy="0"
          r="14"
          fill="#d8d8d8"
          stroke="#1f1a14"
          strokeWidth="1.4"
        />
        <circle cx="0" cy="0" r="3" fill="#1f1a14" />
        <g stroke="#1f1a14" strokeWidth="1" opacity="0.65">
          <line x1="-10" y1="0" x2="10" y2="0" />
          <line x1="0" y1="-10" x2="0" y2="10" />
        </g>
      </g>
      <path
        d="M62,196 Q 86,168 110,196"
        fill="none"
        stroke="#1f1a14"
        strokeWidth="1.4"
      />
      <path
        d="M272,196 Q 296,168 320,196"
        fill="none"
        stroke="#1f1a14"
        strokeWidth="1.4"
      />

      {/* Body gloss highlight */}
      <path
        d="M48,112 L 332,112"
        stroke="#fff"
        strokeWidth="1.2"
        opacity="0.35"
      />
      {/* Front V-emblem */}
      <path
        d="M334,162 L 344,158 L 354,162 L 344,176 Z"
        fill="#d8d8d8"
        stroke="#1f1a14"
        strokeWidth="1"
        opacity="0.85"
      />

      {/* === PTN COMPANY DECAL on the side panel ===
           Small white roundel with the PTN globe mark + "PTN Company Trip"
           text, sized like a vinyl sticker. Sits on the lower right-side
           body panel, just above the green wave accent. */}
      <g transform="translate(176, 162)">
        {/* Decal background sticker — soft cream rounded rectangle */}
        <rect
          x="-2"
          y="-10"
          width="154"
          height="22"
          rx="3"
          fill="#fff"
          stroke="#1f1a14"
          strokeWidth="0.7"
          opacity="0.96"
        />
        {/* Mini PTN logo mark — blue globe with the green wave */}
        <g transform="translate(8, 1)">
          <circle r="7" fill="#1ba6d4" stroke="#1f1a14" strokeWidth="0.7" />
          {/* Green wave swooping through the globe */}
          <path
            d="M -6,1.5 Q -2,-2 1.5,0 Q 5,2 6.5,-0.5"
            fill="none"
            stroke="#aac938"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          {/* Globe meridian under-curve */}
          <path
            d="M -5.5,3 Q 0,7 5.5,3"
            fill="none"
            stroke="#1f1a14"
            strokeWidth="0.5"
            opacity="0.7"
          />
        </g>
        {/* Text — "PTN" bold + "Company Trip" lighter, on one line */}
        <text
          x="21"
          y="5"
          fontFamily="'Patrick Hand', system-ui, sans-serif"
          fontSize="13"
          fontWeight="800"
          fill="#1a1a1a"
          letterSpacing="0.6"
        >
          PTN
        </text>
        <text
          x="43"
          y="5"
          fontFamily="'Patrick Hand', system-ui, sans-serif"
          fontSize="11"
          fontWeight="600"
          fill="#1a1a1a"
          letterSpacing="0.4"
        >
          Company Trip
        </text>
      </g>
    </svg>
  );
};


/* ─── Wooden Side Table — small round teak table for the cocktail ─── */
const WoodSideTable = ({ scale = 1, style = {} }) => {
  const W = 110,
    H = 130;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      <ellipse cx="55" cy="126" rx="42" ry="3" fill="rgba(60,40,20,0.24)" />
      <line
        x1="24"
        y1="122"
        x2="82"
        y2="42"
        stroke="#7a4a22"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <line
        x1="86"
        y1="122"
        x2="28"
        y2="42"
        stroke="#5a3416"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      <line
        x1="24"
        y1="122"
        x2="82"
        y2="42"
        stroke="#2a1808"
        strokeWidth="1"
        opacity="0.7"
      />
      <line
        x1="86"
        y1="122"
        x2="28"
        y2="42"
        stroke="#2a1808"
        strokeWidth="1"
        opacity="0.7"
      />
      <ellipse
        cx="55"
        cy="40"
        rx="42"
        ry="9"
        fill="#a06a36"
        stroke="#3a2010"
        strokeWidth="1.6"
      />
      <ellipse
        cx="55"
        cy="38"
        rx="42"
        ry="9"
        fill="#b87a40"
        stroke="#3a2010"
        strokeWidth="1.6"
      />
      <ellipse
        cx="55"
        cy="38"
        rx="32"
        ry="6"
        fill="none"
        stroke="#7a4a20"
        strokeWidth="0.7"
        opacity="0.55"
      />
      <ellipse
        cx="55"
        cy="38"
        rx="22"
        ry="4"
        fill="none"
        stroke="#7a4a20"
        strokeWidth="0.6"
        opacity="0.5"
      />
      <ellipse
        cx="55"
        cy="38"
        rx="12"
        ry="2.4"
        fill="none"
        stroke="#7a4a20"
        strokeWidth="0.6"
        opacity="0.5"
      />
      <ellipse cx="24" cy="123" rx="5" ry="2" fill="#3a2010" />
      <ellipse cx="86" cy="123" rx="5" ry="2" fill="#3a2010" />
    </svg>
  );
};


/* ─── Surfboard — vertical board, color-customizable ─── */
const Surfboard = ({
  scale = 1,
  color = "#7ab0c8",
  accent = "#fff",
  pattern = "stripe",
  style = {},
}) => {
  const s = scale;
  return (
    <svg
      viewBox="0 0 24 120"
      style={{ width: 24 * s, height: 120 * s, ...style }}
    >
      {/* Board outline — long surfboard shape */}
      <path
        d="M12,4 Q4,9 4,30 L4,98 Q4,112 12,118 Q20,112 20,98 L20,30 Q20,9 12,4 Z"
        fill={color}
        stroke="#1f2a35"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      {/* Pattern overlay */}
      {pattern === "stripe" && (
        <path
          d="M12,10 L12,112"
          stroke={accent}
          strokeWidth="1.4"
          opacity="0.75"
        />
      )}
      {pattern === "chevron" && (
        <g stroke={accent} strokeWidth="1.4" fill="none" opacity="0.85">
          <path d="M12,34 L8,42 M12,34 L16,42" />
          <path d="M12,52 L8,60 M12,52 L16,60" />
          <path d="M12,70 L8,78 M12,70 L16,78" />
        </g>
      )}
      {pattern === "dot" && (
        <g fill={accent} opacity="0.7">
          <circle cx="12" cy="38" r="1.8" />
          <circle cx="12" cy="58" r="1.8" />
          <circle cx="12" cy="78" r="1.8" />
          <circle cx="12" cy="98" r="1.8" />
        </g>
      )}
      {/* Highlight rim */}
      <path
        d="M8,16 Q6,30 6,58"
        fill="none"
        stroke="#ffffff"
        strokeWidth="0.8"
        opacity="0.4"
      />
      {/* Fin at the bottom */}
      <path d="M12,116 L9,124 L15,124 Z" fill="#1f2a35" />
    </svg>
  );
};

export { CamperVan, WoodSideTable, Surfboard };
