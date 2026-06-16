// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rcos = (x) => Math.round(Math.cos(x) * 1e6) / 1e6;
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

/* ─── Dragon Fruit Tree (Cây Thanh Long) — Phan Thiết specialty.
   A tall grey concrete pillar with green cactus-like segments draping
   over the top, ringed by a black rubber tie, with bright magenta
   fruits at the segment tips and a brown soil mound at the base.
   Stylised silhouette — sized for distant-perspective use in the
   coastal mid-ground. ─── */
const DragonFruitTree = ({
  scale = 1,
  variant = "a",
  tilt = 0,
  style = {},
}) => {
  const W = 90,
    H = 140;
  const POST = "#a0a09c";
  const POST_DK = "#666660";
  const POST_HI = "#c0c0bc";
  const GREEN = "#3a6a36";
  const GREEN_DK = "#1a3a18";
  const GREEN_HI = "#6aa860";
  const FRUIT = "#d61f5a";
  const FRUIT_DK = "#8a1838";
  const FRUIT_HI = "#f06090";
  const BRACT = "#5a8030";
  const SOIL = "#5a3a20";
  const SOIL_DK = "#3a2418";

  /* Each variant defines:
     postY: top of the concrete pillar (smaller = taller pillar)
     crown: {rx, ry, cy} of the lush bushy top
     ring:  black tie-ring ellipse at the crown
     drapes: SVG path strings of the long hanging cactus arms
     blades: SVG path strings of the upward-fanning crown tips
     fruits: positions of the magenta dragon fruits */
  const VARIANTS = {
    /* A — tall, lush, balanced (the canonical mature plant) */
    a: {
      postY: 42,
      crown: { rx: 24, ry: 11, cy: 42 },
      inner: { rx: 22, ry: 9.5, cy: 38 },
      ring: { rx: 10, ry: 2.2, cy: 46 },
      drapes: [
        "M 24,38 Q 14,52 12,72 Q 11,82 16,82 L 20,80 Q 22,62 28,48 Z",
        "M 32,40 Q 26,56 24,76 Q 24,84 28,84 L 30,82 Q 32,66 36,52 Z",
        "M 40,42 Q 38,58 38,78 Q 38,86 42,86 L 44,84 Q 44,68 42,54 Z",
        "M 50,42 Q 52,58 52,78 Q 52,86 48,86 L 46,84 Q 46,68 48,54 Z",
        "M 58,40 Q 64,56 66,76 Q 66,84 62,84 L 60,82 Q 58,66 54,52 Z",
        "M 66,38 Q 76,52 78,72 Q 79,82 74,82 L 70,80 Q 68,62 62,48 Z",
      ],
      blades: [
        "M 22,40 L 14,32 L 18,42 Z",
        "M 28,32 L 22,22 L 28,34 Z",
        "M 38,30 L 36,18 L 42,32 Z",
        "M 52,30 L 54,18 L 48,32 Z",
        "M 62,32 L 68,22 L 62,34 Z",
        "M 68,40 L 76,32 L 72,42 Z",
      ],
      fruits: [
        { x: 12, y: 76 },
        { x: 24, y: 80 },
        { x: 40, y: 82 },
        { x: 50, y: 82 },
        { x: 66, y: 80 },
        { x: 78, y: 76 },
        { x: 18, y: 64, r: 0.85 },
        { x: 72, y: 64, r: 0.85 },
      ],
      flowers: [
        { x: 30, y: 30 },
        { x: 60, y: 30 },
        { x: 45, y: 24 },
      ],
    },
    /* B — shorter pillar, bushier rounded crown, sparser drapes */
    b: {
      postY: 58,
      crown: { rx: 26, ry: 13, cy: 58 },
      inner: { rx: 24, ry: 11, cy: 54 },
      ring: { rx: 11, ry: 2.4, cy: 62 },
      drapes: [
        "M 22,54 Q 14,68 12,88 Q 11,96 16,96 L 20,94 Q 22,76 28,62 Z",
        "M 36,56 Q 32,72 30,90 Q 30,98 34,98 L 36,96 Q 38,78 40,64 Z",
        "M 54,56 Q 58,72 60,90 Q 60,98 56,98 L 54,96 Q 52,78 50,64 Z",
        "M 68,54 Q 76,68 78,88 Q 79,96 74,96 L 70,94 Q 68,76 62,62 Z",
      ],
      blades: [
        "M 20,56 L 10,46 L 16,58 Z",
        "M 30,42 L 24,30 L 32,44 Z",
        "M 42,38 L 40,24 L 48,40 Z",
        "M 50,38 L 50,24 L 42,40 Z",
        "M 58,42 L 66,30 L 58,44 Z",
        "M 70,56 L 80,46 L 74,58 Z",
      ],
      fruits: [
        { x: 14, y: 92 },
        { x: 32, y: 94 },
        { x: 58, y: 94 },
        { x: 76, y: 92 },
        { x: 22, y: 80, r: 0.85 },
        { x: 68, y: 80, r: 0.85 },
        { x: 36, y: 56 },
        { x: 54, y: 56 },
      ],
      flowers: [
        { x: 22, y: 46 },
        { x: 68, y: 46 },
        { x: 45, y: 40 },
      ],
    },
    /* C — young/sparse plant: small crown, only a few short drapes */
    c: {
      postY: 64,
      crown: { rx: 18, ry: 8, cy: 64 },
      inner: { rx: 15, ry: 6, cy: 61 },
      ring: { rx: 8, ry: 1.8, cy: 68 },
      drapes: [
        "M 30,62 Q 24,76 22,94 Q 22,100 26,100 L 28,98 Q 30,84 34,72 Z",
        "M 46,64 Q 46,80 46,96 Q 46,102 50,102 L 52,100 Q 52,86 50,74 Z",
        "M 60,62 Q 66,76 68,94 Q 68,100 64,100 L 62,98 Q 60,84 56,72 Z",
      ],
      blades: [
        "M 28,60 L 22,50 L 26,62 Z",
        "M 36,54 L 34,42 L 40,56 Z",
        "M 54,54 L 56,42 L 50,56 Z",
        "M 62,60 L 68,50 L 64,62 Z",
      ],
      fruits: [
        { x: 22, y: 92 },
        { x: 50, y: 98 },
        { x: 68, y: 92 },
        { x: 28, y: 80, r: 0.85 },
        { x: 62, y: 80, r: 0.85 },
      ],
      flowers: [
        { x: 36, y: 52 },
        { x: 54, y: 52 },
      ],
    },
    /* D — wide-spreading top-heavy crown, asymmetric drapes */
    d: {
      postY: 38,
      crown: { rx: 28, ry: 9, cy: 38 },
      inner: { rx: 26, ry: 7.5, cy: 35 },
      ring: { rx: 12, ry: 2.2, cy: 42 },
      drapes: [
        "M 18,36 Q 8,52 6,74 Q 5,82 10,82 L 14,80 Q 16,60 22,46 Z",
        "M 30,38 Q 22,54 20,76 Q 20,84 24,84 L 26,82 Q 28,64 34,50 Z",
        "M 45,40 Q 44,52 44,68 Q 44,74 46,74 L 47,72 Q 47,58 46,46 Z",
        "M 60,38 Q 68,54 70,76 Q 70,84 66,84 L 64,82 Q 62,64 56,50 Z",
        "M 72,36 Q 82,52 84,74 Q 85,82 80,82 L 76,80 Q 74,60 68,46 Z",
      ],
      blades: [
        "M 16,36 L 6,28 L 12,38 Z",
        "M 26,28 L 20,16 L 28,30 Z",
        "M 38,26 L 36,12 L 44,28 Z",
        "M 52,26 L 54,12 L 46,28 Z",
        "M 64,28 L 70,16 L 64,30 Z",
        "M 74,36 L 84,28 L 78,38 Z",
      ],
      fruits: [
        { x: 8, y: 78 },
        { x: 22, y: 80 },
        { x: 46, y: 70 },
        { x: 68, y: 80 },
        { x: 82, y: 78 },
        { x: 14, y: 64, r: 0.85 },
        { x: 76, y: 64, r: 0.85 },
      ],
      flowers: [
        { x: 30, y: 26 },
        { x: 60, y: 26 },
        { x: 45, y: 22 },
      ],
    },
  };
  const v = VARIANTS[variant] || VARIANTS.a;
  const pillarTop = v.postY;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{
        width: W * scale,
        height: H * scale,
        transform: tilt ? `rotate(${tilt}deg)` : "none",
        transformOrigin: "bottom center",
        ...style,
      }}
    >
      {/* Ground shadow */}
      <ellipse cx="45" cy="135" rx="22" ry="3" fill="rgba(20,10,4,0.32)" />
      {/* Soil mound at the base */}
      <path
        d="M 22,134 Q 32,124 45,124 Q 58,124 68,134 L 68,138 L 22,138 Z"
        fill={SOIL}
        stroke={SOIL_DK}
        strokeWidth="0.8"
        strokeLinejoin="round"
      />
      <path
        d="M 22,134 Q 32,124 45,124 Q 58,124 68,134"
        fill="none"
        stroke={SOIL_DK}
        strokeWidth="0.6"
        opacity="0.6"
      />
      <g fill={SOIL_DK} opacity="0.7">
        <circle cx="30" cy="132" r="0.6" />
        <circle cx="40" cy="129" r="0.5" />
        <circle cx="52" cy="131" r="0.6" />
        <circle cx="60" cy="133" r="0.5" />
      </g>

      {/* Concrete pillar */}
      <rect
        x="42"
        y={pillarTop}
        width="6"
        height={126 - pillarTop}
        fill={POST}
        stroke={POST_DK}
        strokeWidth="0.7"
      />
      <rect
        x="42"
        y={pillarTop}
        width="1.8"
        height={126 - pillarTop}
        fill={POST_HI}
        opacity="0.85"
      />
      <rect
        x="46.2"
        y={pillarTop}
        width="1.8"
        height={126 - pillarTop}
        fill={POST_DK}
        opacity="0.45"
      />

      {/* Rope ties around the pillar (binding the cactus) */}
      <ellipse
        cx="45"
        cy={pillarTop + (124 - pillarTop) * 0.3}
        rx="4.5"
        ry="1.1"
        fill="#b88a3a"
        stroke="#5a3a14"
        strokeWidth="0.4"
      />
      <ellipse
        cx="45"
        cy={pillarTop + (124 - pillarTop) * 0.68}
        rx="4.5"
        ry="1.1"
        fill="#b88a3a"
        stroke="#5a3a14"
        strokeWidth="0.4"
      />

      {/* === Drooping cactus segments (drawn first so crown sits on top) === */}
      <g stroke={GREEN_DK} strokeWidth="0.7" strokeLinejoin="round">
        {v.drapes.map((d, i) => (
          <path key={"dr-" + i} d={d} fill={GREEN} />
        ))}
      </g>
      {/* Serrated edge accents on the outermost drape arms */}
      <g stroke={GREEN_DK} strokeWidth="0.5" fill="none" opacity="0.7">
        <path d="M 14,60 L 12,62 M 14,68 L 11,70 M 15,76 L 12,78" />
        <path d="M 76,60 L 78,62 M 76,68 L 79,70 M 75,76 L 78,78" />
      </g>

      {/* Crown mass — lush bushy top */}
      <ellipse
        cx="45"
        cy={v.crown.cy}
        rx={v.crown.rx}
        ry={v.crown.ry}
        fill={GREEN_DK}
      />
      <ellipse
        cx="45"
        cy={v.inner.cy}
        rx={v.inner.rx}
        ry={v.inner.ry}
        fill={GREEN}
      />
      <ellipse
        cx="43"
        cy={v.inner.cy - 3}
        rx={v.inner.rx * 0.7}
        ry={v.inner.ry * 0.45}
        fill={GREEN_HI}
        opacity="0.55"
      />

      {/* Outward-fanning blade tips on the crown */}
      <g fill={GREEN} stroke={GREEN_DK} strokeWidth="0.6">
        {v.blades.map((d, i) => (
          <path key={"bl-" + i} d={d} />
        ))}
      </g>

      {/* Black rubber tie ring at the crown */}
      <ellipse
        cx="45"
        cy={v.ring.cy}
        rx={v.ring.rx}
        ry={v.ring.ry}
        fill="#1a1a1a"
        stroke="#000"
        strokeWidth="0.5"
      />
      <ellipse
        cx="45"
        cy={v.ring.cy - 0.6}
        rx={v.ring.rx}
        ry={v.ring.ry * 0.45}
        fill="#3a3a3a"
        opacity="0.6"
      />

      {/* === Dragon fruits at segment tips === */}
      <g>
        {v.fruits.map((f, i) => {
          const r = f.r || 1; // size multiplier for the fruit
          return (
            <g key={"fr-" + i}>
              <path
                d={`M ${f.x - 2 * r},${f.y - 3 * r} L ${f.x - 3.5 * r},${f.y - 5 * r} L ${f.x - 1.5 * r},${f.y - 4 * r} Z`}
                fill={BRACT}
                stroke={GREEN_DK}
                strokeWidth="0.4"
              />
              <path
                d={`M ${f.x + 2 * r},${f.y - 3 * r} L ${f.x + 3.5 * r},${f.y - 5 * r} L ${f.x + 1.5 * r},${f.y - 4 * r} Z`}
                fill={BRACT}
                stroke={GREEN_DK}
                strokeWidth="0.4"
              />
              <path
                d={`M ${f.x},${f.y - 4 * r} L ${f.x - 0.8 * r},${f.y - 6.5 * r} L ${f.x + 0.8 * r},${f.y - 6.5 * r} Z`}
                fill={BRACT}
                stroke={GREEN_DK}
                strokeWidth="0.4"
              />
              <ellipse
                cx={f.x}
                cy={f.y}
                rx={2.8 * r}
                ry={3.4 * r}
                fill={FRUIT}
                stroke={FRUIT_DK}
                strokeWidth="0.6"
              />
              <ellipse
                cx={f.x - 0.8 * r}
                cy={f.y - 0.6 * r}
                rx={0.9 * r}
                ry={1.2 * r}
                fill={FRUIT_HI}
                opacity="0.85"
              />
            </g>
          );
        })}
      </g>

      {/* === Dragon fruit flowers (hoa thanh long) — large creamy-yellow
           star-shaped blossoms with a saffron-yellow centre. Drawn LAST so
           they sit in front of the crown foliage. === */}
      <g>
        {(v.flowers || []).map((f, i) => (
          <g key={"fl-" + i} transform={`translate(${f.x},${f.y})`}>
            {/* Outer wider petals (greenish-cream) — 8 petals */}
            {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => (
              <ellipse
                key={"op-" + a}
                cx="0"
                cy="-3.8"
                rx="1.3"
                ry="3.2"
                fill="#e8e4b8"
                stroke="#8a8048"
                strokeWidth="0.32"
                transform={`rotate(${a})`}
              />
            ))}
            {/* Inner narrower petals (creamy white) — offset by 22.5° */}
            {[22, 67, 112, 157, 202, 247, 292, 337].map((a) => (
              <ellipse
                key={"ip-" + a}
                cx="0"
                cy="-2.6"
                rx="0.9"
                ry="2.4"
                fill="#fcf6d8"
                stroke="#aa9a48"
                strokeWidth="0.28"
                transform={`rotate(${a})`}
              />
            ))}
            {/* Yellow flower centre with stamens */}
            <circle
              r="1.5"
              fill="#f4cc20"
              stroke="#9a7414"
              strokeWidth="0.32"
            />
            <circle cx="-0.4" cy="-0.4" r="0.55" fill="#fff4a0" />
            {/* Tiny stamen dots around the centre */}
            <g fill="#aa7414">
              <circle cx="0" cy="-1.1" r="0.25" />
              <circle cx="1" cy="-0.4" r="0.25" />
              <circle cx="-1" cy="-0.4" r="0.25" />
              <circle cx="0.7" cy="0.7" r="0.25" />
              <circle cx="-0.7" cy="0.7" r="0.25" />
            </g>
          </g>
        ))}
      </g>
    </svg>
  );
};


/* ─── Starfish — 5-armed sea star with stippled texture ─── */
const Starfish = ({ scale = 1, color = "#e87a3a", style = {} }) => {
  const S = 60;
  // 5-point star path — each arm is a rounded teardrop pointing outward
  const pts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2;
    pts.push([30 + Rcos(a) * 26, 30 + Rsin(a) * 26]);
  }
  const innerPts = [];
  for (let i = 0; i < 5; i++) {
    const a = (i * 2 * Math.PI) / 5 - Math.PI / 2 + Math.PI / 5;
    innerPts.push([30 + Rcos(a) * 11, 30 + Rsin(a) * 11]);
  }
  // Build a smooth star path with Q curves between outer & inner points
  let d = `M ${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < 5; i++) {
    const ip = innerPts[i];
    const op = pts[(i + 1) % 5];
    d += ` Q ${ip[0]},${ip[1]} ${op[0]},${op[1]}`;
  }
  d += " Z";
  return (
    <svg
      viewBox={`0 0 ${S} ${S}`}
      overflow="visible"
      style={{ width: S * scale, height: S * scale, ...style }}
    >
      <ellipse cx="30" cy="54" rx="22" ry="2.6" fill="rgba(60,40,20,0.22)" />
      <path
        d={d}
        fill={color}
        stroke="#7a3a14"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* lighter inner highlight */}
      <path
        d={d}
        fill="#fff"
        opacity="0.18"
        transform="translate(0,-1.5) scale(0.92) translate(2.4, 2.4)"
      />
      {/* Stippled dots along arms — classic starfish texture */}
      {[
        [30, 14],
        [30, 18],
        [30, 22],
        [46, 24],
        [50, 26],
        [44, 28],
        [40, 42],
        [44, 46],
        [38, 46],
        [20, 42],
        [16, 46],
        [22, 46],
        [14, 24],
        [10, 26],
        [16, 28],
      ].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.2" fill="#a83410" opacity="0.75" />
      ))}
      <circle cx="30" cy="30" r="2.2" fill="#a83410" opacity="0.85" />
    </svg>
  );
};


/* ─── Conch / Snail Shell — spiral with pointed tip ─── */
const SnailShell = ({ scale = 1, color = "#f4d8a0", style = {} }) => {
  const W = 50,
    H = 38;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      <ellipse cx="25" cy="36" rx="18" ry="2.4" fill="rgba(60,40,20,0.22)" />
      {/* Outer shell body — wide oval narrowing to a point on the right */}
      <path
        d="M 6,22 Q 6,6 22,4 Q 38,4 42,16 Q 46,28 36,32 Q 26,34 14,32 Q 4,30 6,22 Z"
        fill={color}
        stroke="#8a5a2a"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Spiral whorls — each line traces a rotation around the apex */}
      <path
        d="M 8,20 Q 12,8 24,8 Q 38,8 40,18"
        fill="none"
        stroke="#8a5a2a"
        strokeWidth="1.1"
        opacity="0.75"
      />
      <path
        d="M 11,22 Q 16,12 26,12 Q 36,12 38,20"
        fill="none"
        stroke="#8a5a2a"
        strokeWidth="0.9"
        opacity="0.65"
      />
      <path
        d="M 14,24 Q 20,16 28,16 Q 34,18 35,22"
        fill="none"
        stroke="#8a5a2a"
        strokeWidth="0.8"
        opacity="0.55"
      />
      {/* Opening (aperture) on the left */}
      <path
        d="M 6,22 Q 4,30 14,32"
        fill="#a87844"
        stroke="#5a3a18"
        strokeWidth="1.1"
        opacity="0.9"
      />
      {/* Highlight */}
      <ellipse cx="18" cy="12" rx="6" ry="2.2" fill="#fff" opacity="0.45" />
    </svg>
  );
};

export { DragonFruitTree, Starfish, SnailShell };
