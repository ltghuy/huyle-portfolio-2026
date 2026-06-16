// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

/* ─── Ocean-going Ship (thuyền trùng dương) — distant cargo freighter
   silhouette sitting on the horizon. Long dark hull, stacked container
   blocks, a bridge tower with two slim smokestacks. Reads well small
   against the dark sea band. Pass `variant` to vary the silhouette. ─── */
const OceanShip = ({
  scale = 1,
  flip = false,
  variant = "freighter",
  style = {},
}) => {
  const W = 200,
    H = 60;
  const HULL = "#10243a"; // hull body (dark navy)
  const HULL_DK = "#081424"; // hull shadow / waterline
  const DECK = "#2a4a6a"; // upper deck / bridge
  const TRIM = "#d8d4cc"; // light rail / window strip
  const RUST = "#8a3a24"; // red waterline accent
  const C1 = "#b34a30",
    C2 = "#3a7ab0",
    C3 = "#d8b034",
    C4 = "#3a6a4a"; // container colors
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
      {/* === HULL — long slim body, bow points right === */}
      <path
        d="M 8,40 Q 4,46 14,52 L 174,52 Q 188,52 196,46 L 192,40 Z"
        fill={HULL}
        stroke={HULL_DK}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Red waterline stripe along the bottom */}
      <path
        d="M 12,48 L 188,48"
        stroke={RUST}
        strokeWidth="2"
        strokeLinecap="round"
        opacity="0.9"
      />
      {/* Tiny portholes along the hull */}
      <g fill={TRIM} opacity="0.9">
        {[24, 38, 52, 66, 80, 94, 108, 122, 136, 150, 164].map((x, i) => (
          <circle key={i} cx={x} cy="44" r="1.2" />
        ))}
      </g>

      {variant === "freighter" && (
        <>
          {/* === STACKED CONTAINERS along the deck === */}
          <g stroke={HULL_DK} strokeWidth="1.2">
            {/* Row 1 (bottom) */}
            <rect x="20" y="28" width="18" height="12" fill={C1} />
            <rect x="40" y="28" width="18" height="12" fill={C2} />
            <rect x="60" y="28" width="18" height="12" fill={C3} />
            <rect x="80" y="28" width="18" height="12" fill={C4} />
            <rect x="100" y="28" width="18" height="12" fill={C1} />
            {/* Row 2 (top) */}
            <rect x="30" y="18" width="18" height="10" fill={C2} />
            <rect x="50" y="18" width="18" height="10" fill={C3} />
            <rect x="70" y="18" width="18" height="10" fill={C1} />
            <rect x="90" y="18" width="18" height="10" fill={C4} />
          </g>
          {/* === BRIDGE TOWER (white, right side) === */}
          <rect
            x="138"
            y="14"
            width="28"
            height="26"
            fill={TRIM}
            stroke={HULL_DK}
            strokeWidth="1.2"
          />
          {/* Bridge windows — dark strip */}
          <rect x="140" y="18" width="24" height="4" fill={HULL_DK} />
          <rect
            x="140"
            y="26"
            width="24"
            height="3"
            fill={HULL_DK}
            opacity="0.7"
          />
          {/* Smokestacks */}
          <rect x="150" y="2" width="4" height="14" fill={HULL_DK} />
          <rect x="158" y="2" width="4" height="14" fill={HULL_DK} />
          <ellipse cx="152" cy="2" rx="2.4" ry="0.8" fill={HULL_DK} />
          <ellipse cx="160" cy="2" rx="2.4" ry="0.8" fill={HULL_DK} />
        </>
      )}

      {variant === "tanker" && (
        <>
          {/* === Long flat deck with pipes and round tanks === */}
          <rect
            x="18"
            y="32"
            width="120"
            height="8"
            fill={DECK}
            stroke={HULL_DK}
            strokeWidth="1.2"
          />
          <g fill={TRIM} stroke={HULL_DK} strokeWidth="1">
            <circle cx="38" cy="30" r="5" />
            <circle cx="58" cy="30" r="5" />
            <circle cx="78" cy="30" r="5" />
            <circle cx="98" cy="30" r="5" />
            <circle cx="118" cy="30" r="5" />
          </g>
          {/* Pipe spine */}
          <line
            x1="28"
            y1="34"
            x2="130"
            y2="34"
            stroke={HULL_DK}
            strokeWidth="1.4"
          />
          {/* Bridge tower (taller, narrower) */}
          <rect
            x="146"
            y="10"
            width="22"
            height="30"
            fill={TRIM}
            stroke={HULL_DK}
            strokeWidth="1.2"
          />
          <rect x="148" y="14" width="18" height="3" fill={HULL_DK} />
          <rect x="148" y="20" width="18" height="3" fill={HULL_DK} />
          <rect x="148" y="26" width="18" height="3" fill={HULL_DK} />
          {/* Single fat smokestack */}
          <rect
            x="154"
            y="-4"
            width="6"
            height="14"
            fill={RUST}
            stroke={HULL_DK}
            strokeWidth="1.2"
          />
          <rect x="154" y="3" width="6" height="2" fill={HULL_DK} />
        </>
      )}

      {/* === BOW WAKE — small white foam at the front === */}
      <g fill="#ffffff" opacity="0.85">
        <ellipse cx="192" cy="52" rx="6" ry="1.6" />
        <ellipse cx="198" cy="50" rx="3" ry="1" />
      </g>
      {/* === STERN ripple === */}
      <g fill="#ffffff" opacity="0.6">
        <ellipse cx="10" cy="52" rx="4" ry="1.2" />
        <ellipse cx="2" cy="50" rx="2.4" ry="0.8" />
      </g>
    </svg>
  );
};


/* ─── Coracle Boat (Thuyền Thúng) ─── traditional round Vietnamese
   bamboo-basket fishing boat with a fisherman in a conical hat (nón lá)
   either paddling or hauling a net. Sized small for mid-distance use on
   the water. Pass `pose: 'paddle' | 'net' | 'empty'` to vary the figure. */
const CoracleBoat = ({
  scale = 1,
  pose = "paddle",
  flip = false,
  style = {},
}) => {
  const W = 80,
    H = 56;
  const BASKET = "#a07640";
  const BASKET_DK = "#5a3416";
  const BASKET_RIM = "#6a4222";
  const HAT = "#dab268";
  const HAT_DK = "#7a5018";
  const SKIN = "#d6a878";
  const SHIRT = "#3a6a8a";
  const SHIRT_DK = "#244660";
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
      {/* Water ripples around the boat */}
      <g
        fill="none"
        stroke="#8ec0d8"
        strokeWidth="0.9"
        strokeLinecap="round"
        opacity="0.7"
      >
        <path d="M 4,44 Q 12,42 22,44" />
        <path d="M 56,44 Q 66,42 76,44" />
        <path d="M 2,50 Q 14,48 28,50" />
        <path d="M 50,50 Q 64,48 78,50" />
      </g>
      {/* Soft shadow under the boat */}
      <ellipse cx="40" cy="44" rx="30" ry="3.5" fill="rgba(20,40,60,0.28)" />
      {/* Outer rim — darker brown */}
      <ellipse
        cx="40"
        cy="38"
        rx="30"
        ry="9.5"
        fill={BASKET_RIM}
        stroke={BASKET_DK}
        strokeWidth="1.4"
      />
      {/* Basket interior — lighter weaved bamboo */}
      <ellipse
        cx="40"
        cy="36"
        rx="28"
        ry="7.5"
        fill={BASKET}
        stroke={BASKET_DK}
        strokeWidth="0.8"
      />
      {/* Woven texture — concentric arcs across the basket */}
      <g stroke={BASKET_DK} strokeWidth="0.5" fill="none" opacity="0.65">
        <path d="M 14,34 Q 40,38 66,34" />
        <path d="M 16,36 Q 40,39 64,36" />
        <path d="M 18,38 Q 40,40 62,38" />
        <path d="M 20,40 Q 40,41 60,40" />
      </g>
      {/* Cross-weave radial spokes */}
      <g stroke={BASKET_DK} strokeWidth="0.4" opacity="0.5">
        <line x1="14" y1="36" x2="22" y2="32" />
        <line x1="26" y1="32" x2="30" y2="30" />
        <line x1="50" y1="30" x2="54" y2="32" />
        <line x1="58" y1="32" x2="66" y2="36" />
      </g>
      {/* Highlight on top edge */}
      <path
        d="M 16,32 Q 40,28 64,32"
        fill="none"
        stroke="#d4a472"
        strokeWidth="0.8"
        opacity="0.75"
      />

      {/* === Fisherman figure (skip if pose === 'empty') === */}
      {pose !== "empty" && (
        <g>
          {/* Body — torso in shirt */}
          <path
            d="M 36,28 L 36,20 Q 36,17 40,17 Q 44,17 44,20 L 44,28 Z"
            fill={SHIRT}
            stroke={SHIRT_DK}
            strokeWidth="0.6"
          />
          {/* Head */}
          <circle
            cx="40"
            cy="15"
            r="2.5"
            fill={SKIN}
            stroke="#5a3416"
            strokeWidth="0.5"
          />
          {/* Nón lá (conical hat) — pointed cone */}
          <path
            d="M 33,12 L 40,4 L 47,12 Z"
            fill={HAT}
            stroke={HAT_DK}
            strokeWidth="0.7"
            strokeLinejoin="round"
          />
          <path
            d="M 33,12 Q 40,14 47,12"
            fill="none"
            stroke={HAT_DK}
            strokeWidth="0.5"
            opacity="0.7"
          />
          {pose === "paddle" && (
            <React.Fragment>
              {/* Paddle held diagonally across the body */}
              <line
                x1="22"
                y1="14"
                x2="56"
                y2="32"
                stroke="#7a4a22"
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Paddle blade */}
              <path
                d="M 18,11 Q 14,12 14,16 L 22,18 Z"
                fill={BASKET}
                stroke={BASKET_DK}
                strokeWidth="0.6"
              />
              {/* Arms holding paddle */}
              <line
                x1="37"
                y1="22"
                x2="32"
                y2="20"
                stroke={SHIRT}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <line
                x1="42"
                y1="24"
                x2="48"
                y2="28"
                stroke={SHIRT}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
            </React.Fragment>
          )}
          {pose === "net" && (
            <React.Fragment>
              {/* Arm raised, hauling net */}
              <line
                x1="37"
                y1="22"
                x2="30"
                y2="14"
                stroke={SHIRT}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              <line
                x1="43"
                y1="22"
                x2="50"
                y2="28"
                stroke={SHIRT}
                strokeWidth="1.6"
                strokeLinecap="round"
              />
              {/* Net draped over the side of the boat */}
              <g stroke="#f4f0d8" strokeWidth="0.5" fill="none" opacity="0.85">
                <path d="M 30,14 Q 24,22 22,34" />
                <path d="M 30,14 Q 22,20 18,32" />
                <path d="M 22,20 Q 18,26 16,32" />
                <path d="M 20,24 L 26,28 M 18,30 L 24,32" />
              </g>
              {/* Net weights */}
              <g fill={BASKET_DK}>
                <circle cx="22" cy="34" r="0.7" />
                <circle cx="18" cy="32" r="0.7" />
                <circle cx="16" cy="32" r="0.7" />
              </g>
            </React.Fragment>
          )}
        </g>
      )}
    </svg>
  );
};


/* ─── Beach Bush — small clump of rounded green foliage. Three overlapping
   leaf masses with a hint of darker shadow underneath. Used to dot the
   sand line along the shore for a tropical-scrub feel. ─── */
const BeachBush = ({
  scale = 1,
  color = "#3a7a48",
  shadow = "#214a2a",
  style = {},
}) => {
  const W = 90,
    H = 50;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      {/* Soft sand shadow */}
      <ellipse cx="45" cy="46" rx="34" ry="3" fill="#000" opacity="0.18" />
      {/* Back bulb (darker, recessed) */}
      <ellipse
        cx="34"
        cy="30"
        rx="22"
        ry="18"
        fill={shadow}
        stroke="#143018"
        strokeWidth="1.6"
      />
      <ellipse
        cx="60"
        cy="32"
        rx="20"
        ry="16"
        fill={shadow}
        stroke="#143018"
        strokeWidth="1.6"
      />
      {/* Front main canopy */}
      <ellipse
        cx="46"
        cy="26"
        rx="26"
        ry="20"
        fill={color}
        stroke="#143018"
        strokeWidth="1.6"
      />
      {/* Highlights — lighter dabs */}
      <ellipse cx="36" cy="20" rx="10" ry="6" fill="#6ab070" opacity="0.7" />
      <ellipse cx="56" cy="24" rx="8" ry="5" fill="#6ab070" opacity="0.55" />
      {/* Tiny leaf marks for texture */}
      <g stroke="#143018" strokeWidth="0.9" fill="none" opacity="0.55">
        <path d="M 30,16 Q 32,22 30,28" />
        <path d="M 44,12 Q 46,20 44,28" />
        <path d="M 58,16 Q 60,24 58,32" />
      </g>
      {/* Few stems peeking at the base */}
      <g stroke="#4a3018" strokeWidth="1.4" strokeLinecap="round">
        <line x1="40" y1="44" x2="40" y2="48" />
        <line x1="52" y1="44" x2="52" y2="48" />
      </g>
    </svg>
  );
};

export { OceanShip, CoracleBoat, BeachBush };
