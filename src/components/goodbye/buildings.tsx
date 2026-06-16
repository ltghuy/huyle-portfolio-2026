// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

const LighthouseCliff = ({ scale = 1, style = {} }) => {
  const W = 280,
    H = 360;
  const cid = "c" + React.useId().replace(/:/g, "");
  // Palette tuned to read against both day & night skies (it sits on the
  // beach scene). Tower stays light, accents are deep red, structure is
  // a dark navy silhouette like the reference.
  const DARK = "#1c2230"; // silhouette stroke / shadowed side
  const TOWER = "#e9ecef"; // tower body (off-white)
  const SHADE = "#aab1bd"; // shaded side of tower
  const RED = "#b8312a"; // red bands & roof
  const REDDK = "#7a1f1c"; // red shadow
  const ROCK = "#3a4150"; // rock base
  const ROCKDK = "#22293a";
  const ROCKLT = "#5a6473";
  const GLOW = "#fff5b0"; // lantern light
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      <defs>
        <linearGradient id={`beam-${cid}`} x1="1" y1="0" x2="0" y2="0">
          <stop offset="0%" stopColor={GLOW} stopOpacity="0.55" />
          <stop offset="60%" stopColor={GLOW} stopOpacity="0.18" />
          <stop offset="100%" stopColor={GLOW} stopOpacity="0" />
        </linearGradient>
        <radialGradient id={`lamp-${cid}`} cx="0.5" cy="0.5" r="0.5">
          <stop offset="0%" stopColor="#fff" />
          <stop offset="50%" stopColor={GLOW} />
          <stop offset="100%" stopColor={GLOW} stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* ===================================================================
          LIGHT BEAM — wide cone shining to the upper-left, drawn first so
          everything else sits on top of it.
          =================================================================== */}
      <g transform="translate(140, 78)">
        <path d="M 0,0 L -180,-46 L -180,46 Z" fill={`url(#beam-${cid})`} />
      </g>

      {/* ===================================================================
          BACK ROCK MASS — silhouette behind the tower & house. Top edge
          rises up to MEET the bottom of the plinth and house so the
          structures look anchored, not floating.
          =================================================================== */}
      <path
        d="M 6,330
               L 16,308 L 34,294 L 56,282 L 80,272 L 104,266
               L 124,260 L 146,264 L 168,272 L 188,282
               L 210,288 L 232,286 L 252,294 L 268,308
               L 278,322 L 282,330 Z"
        fill={ROCKDK}
        stroke={DARK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />

      {/* ===================================================================
          KEEPER'S HOUSE — small attached cottage to the right of the tower.
          Body extends down to y=302 so the front rocks (drawn later) can
          overlap and hide the bottom edge.
          =================================================================== */}
      {/* House body */}
      <rect
        x="158"
        y="248"
        width="78"
        height="54"
        fill={TOWER}
        stroke={DARK}
        strokeWidth="1.8"
      />
      {/* Shaded right side of the house */}
      <rect x="216" y="248" width="20" height="54" fill={SHADE} opacity="0.9" />
      {/* Pitched roof */}
      <path
        d="M 152,250 L 197,222 L 242,250 Z"
        fill={REDDK}
        stroke={DARK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Roof highlight (lit slope) */}
      <path d="M 152,250 L 197,222 L 197,250 Z" fill={RED} />
      {/* Chimney */}
      <rect
        x="218"
        y="226"
        width="8"
        height="14"
        fill={DARK}
        stroke={DARK}
        strokeWidth="1"
      />
      {/* Door */}
      <rect
        x="170"
        y="266"
        width="14"
        height="32"
        fill={DARK}
        stroke={DARK}
        strokeWidth="1.2"
      />
      <circle cx="181" cy="282" r="1" fill={GLOW} />
      {/* Windows — warm-lit squares */}
      <rect
        x="194"
        y="262"
        width="14"
        height="14"
        fill={GLOW}
        stroke={DARK}
        strokeWidth="1.4"
      />
      <line x1="201" y1="262" x2="201" y2="276" stroke={DARK} strokeWidth="1" />
      <line x1="194" y1="269" x2="208" y2="269" stroke={DARK} strokeWidth="1" />

      {/* ===================================================================
          LIGHTHOUSE TOWER — tall white tower with red horizontal bands.
          Plinth extends down to y=290 so the front rocks can bury its base.
          =================================================================== */}
      {/* Base plinth — wider, dark stone, extends into the rocks */}
      <path
        d="M 92,290 L 108,248 L 154,248 L 170,290 Z"
        fill={DARK}
        stroke={DARK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Tower body — slightly tapered */}
      <path
        d="M 112,248 L 118,90 L 144,90 L 150,248 Z"
        fill={TOWER}
        stroke={DARK}
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      {/* Tower shaded right side */}
      <path
        d="M 134,248 L 137,90 L 144,90 L 150,248 Z"
        fill={SHADE}
        opacity="0.85"
      />
      {/* Red horizontal bands */}
      <path
        d="M 114,236 L 148,236 L 147,222 L 115,222 Z"
        fill={RED}
        stroke={DARK}
        strokeWidth="1.2"
      />
      <path
        d="M 115,196 L 147,196 L 146,180 L 116,180 Z"
        fill={RED}
        stroke={DARK}
        strokeWidth="1.2"
      />
      <path
        d="M 116,154 L 146,154 L 145,138 L 117,138 Z"
        fill={RED}
        stroke={DARK}
        strokeWidth="1.2"
      />
      {/* Door at the bottom of the tower */}
      <path
        d="M 124,248 L 124,234 Q 124,228 131,228 Q 138,228 138,234 L 138,248 Z"
        fill={DARK}
        stroke={DARK}
        strokeWidth="1.2"
      />
      {/* Tower windows */}
      <rect
        x="128"
        y="208"
        width="6"
        height="6"
        fill={GLOW}
        stroke={DARK}
        strokeWidth="1"
      />
      <rect
        x="128"
        y="166"
        width="6"
        height="6"
        fill={GLOW}
        stroke={DARK}
        strokeWidth="1"
      />
      <rect
        x="128"
        y="118"
        width="6"
        height="6"
        fill={GLOW}
        stroke={DARK}
        strokeWidth="1"
      />

      {/* === Gallery balcony just below the lantern room === */}
      <rect
        x="108"
        y="82"
        width="46"
        height="8"
        fill={DARK}
        stroke={DARK}
        strokeWidth="1.2"
      />
      <rect
        x="110"
        y="76"
        width="42"
        height="6"
        fill={TOWER}
        stroke={DARK}
        strokeWidth="1.2"
      />
      {/* Balcony railing posts */}
      <g fill={DARK}>
        <rect x="113" y="76" width="2" height="6" />
        <rect x="121" y="76" width="2" height="6" />
        <rect x="129" y="76" width="2" height="6" />
        <rect x="137" y="76" width="2" height="6" />
        <rect x="145" y="76" width="2" height="6" />
      </g>

      {/* === Lantern room (glass enclosure, dark frame, glowing center) === */}
      <rect
        x="116"
        y="56"
        width="30"
        height="20"
        fill={DARK}
        stroke={DARK}
        strokeWidth="1.4"
      />
      {/* Window panes */}
      <rect x="119" y="60" width="7" height="12" fill={GLOW} opacity="0.95" />
      <rect x="128" y="60" width="6" height="12" fill="#fff" opacity="0.85" />
      <rect x="136" y="60" width="7" height="12" fill={GLOW} opacity="0.95" />
      {/* Bright lamp glow at center */}
      <circle
        cx="131"
        cy="66"
        r="10"
        fill={`url(#lamp-${cid})`}
        opacity="0.85"
      />

      {/* === Red conical cap roof === */}
      <path
        d="M 112,56 L 131,30 L 150,56 Z"
        fill={RED}
        stroke={DARK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Roof shaded side */}
      <path d="M 131,30 L 150,56 L 131,56 Z" fill={REDDK} />
      {/* Roof rim */}
      <rect x="110" y="54" width="42" height="4" fill={DARK} />
      {/* Finial spike + ball */}
      <line
        x1="131"
        y1="30"
        x2="131"
        y2="14"
        stroke={DARK}
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle
        cx="131"
        cy="14"
        r="3"
        fill={RED}
        stroke={DARK}
        strokeWidth="1.4"
      />

      {/* ===================================================================
          FRONT ROCK MASS — drawn LAST so it overlaps the tower plinth and
          house base, making everything look firmly seated on the island.
          =================================================================== */}
      <path
        d="M 0,330
               L 8,316 L 26,306 L 50,296 L 76,288
               L 100,280 L 124,276 L 148,280 L 170,284
               L 192,292 L 218,296 L 244,302 L 264,310
               L 278,320 L 284,330 Z"
        fill={ROCK}
        stroke={DARK}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      {/* Individual rock chunks sitting on top of the front mass */}
      <g fill={ROCK} stroke={DARK} strokeWidth="1.4" strokeLinejoin="round">
        <path d="M 36,304 L 52,294 L 68,300 L 64,312 L 44,314 Z" />
        <path d="M 86,294 L 104,284 L 122,288 L 118,304 L 96,306 Z" />
        <path d="M 174,290 L 192,284 L 210,294 L 204,306 L 184,306 Z" />
        <path d="M 226,298 L 244,292 L 256,304 L 240,310 Z" />
      </g>
      {/* Rock highlights — top-left edges catch faint light */}
      <g
        stroke={ROCKLT}
        strokeWidth="1.2"
        fill="none"
        opacity="0.75"
        strokeLinecap="round"
      >
        <path d="M 12,316 L 28,308" />
        <path d="M 54,300 L 70,294" />
        <path d="M 100,286 L 118,280" />
        <path d="M 152,282 L 168,286" />
        <path d="M 196,296 L 214,290" />
        <path d="M 246,304 L 262,312" />
      </g>
      {/* Tiny pebbles in the very foreground */}
      <g fill={ROCKDK}>
        <ellipse cx="14" cy="328" rx="7" ry="2" />
        <ellipse cx="272" cy="326" rx="7" ry="2" />
        <ellipse cx="152" cy="326" rx="5" ry="1.6" />
      </g>

      {/* ===================================================================
          COASTAL VEGETATION — tiny bushes & a saguaro cactus tucked between
          the rocks. Drawn AFTER rocks so they sit on top of the stones.
          Use a desaturated palette so they read as scrub against dark rock.
          =================================================================== */}
      {/* Bush left of tower base */}
      <g>
        <ellipse cx="44" cy="296" rx="10" ry="6" fill="#244a2a" />
        <ellipse
          cx="40"
          cy="290"
          rx="9"
          ry="5.5"
          fill="#3a7a48"
          stroke="#143018"
          strokeWidth="1.2"
        />
        <ellipse
          cx="48"
          cy="293"
          rx="6"
          ry="4"
          fill="#3a7a48"
          stroke="#143018"
          strokeWidth="1.2"
        />
        <ellipse cx="38" cy="287" rx="3" ry="2" fill="#6ab070" opacity="0.7" />
      </g>
      {/* Small bush nestled between center rocks, just left of plinth */}
      <g>
        <ellipse
          cx="78"
          cy="290"
          rx="7"
          ry="4.5"
          fill="#3a7a48"
          stroke="#143018"
          strokeWidth="1.2"
        />
        <ellipse cx="74" cy="287" rx="3" ry="2" fill="#6ab070" opacity="0.7" />
      </g>
      {/* Bush right side, beside the house wall */}
      <g>
        <ellipse cx="248" cy="306" rx="11" ry="6.5" fill="#244a2a" />
        <ellipse
          cx="244"
          cy="300"
          rx="10"
          ry="6"
          fill="#3a7a48"
          stroke="#143018"
          strokeWidth="1.2"
        />
        <ellipse
          cx="254"
          cy="302"
          rx="6"
          ry="4"
          fill="#3a7a48"
          stroke="#143018"
          strokeWidth="1.2"
        />
        <ellipse cx="242" cy="297" rx="3" ry="2" fill="#6ab070" opacity="0.7" />
      </g>
      {/* Tiny saguaro cactus growing between rocks on the far-left of the island */}
      <g>
        {/* Main column */}
        <path
          d="M 16,308 L 16,286 Q 16,282 19,282 Q 22,282 22,286 L 22,308 Z"
          fill="#3f7a3a"
          stroke="#143018"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Right shaded side */}
        <path
          d="M 20,308 L 20,286 Q 20,283 22,283 L 22,308 Z"
          fill="#244a23"
          opacity="0.85"
        />
        {/* Side arm */}
        <path
          d="M 22,300 Q 27,300 27,296 L 27,292 Q 27,289 25,289 Q 22,289 22,292 Z"
          fill="#3f7a3a"
          stroke="#143018"
          strokeWidth="1.2"
          strokeLinejoin="round"
        />
        {/* Ridges */}
        <line
          x1="19"
          y1="288"
          x2="19"
          y2="306"
          stroke="#6aa05a"
          strokeWidth="0.8"
          opacity="0.8"
        />
        {/* Tiny flower */}
        <circle cx="19" cy="282" r="1.2" fill="#e84a6a" />
      </g>
      {/* Second small cactus on the right rocks */}
      <g>
        <path
          d="M 222,318 L 222,302 Q 222,299 224,299 Q 226,299 226,302 L 226,318 Z"
          fill="#3f7a3a"
          stroke="#143018"
          strokeWidth="1.1"
          strokeLinejoin="round"
        />
        <line
          x1="224"
          y1="303"
          x2="224"
          y2="316"
          stroke="#6aa05a"
          strokeWidth="0.7"
          opacity="0.8"
        />
        <circle cx="224" cy="299" r="1" fill="#e84a6a" />
      </g>
    </svg>
  );
};


/* ─── Stilt House (Nhà sàn ven biển) ─── small wooden fishing-village
   hut perched on stilts above the water/shore, with a thatched or
   tin roof and a tiny window. Sized for mid-distance use. */
const StiltHouse = ({
  scale = 1,
  flip = false,
  roof = "thatch",
  style = {},
}) => {
  const W = 90,
    H = 100;
  const WOOD = "#b48854";
  const WOOD_DK = "#5a3416";
  const WOOD_HI = "#d8a874";
  const ROOF = roof === "tin" ? "#7a4a32" : "#6a4520";
  const ROOF_HI = roof === "tin" ? "#c8704a" : "#9c6a30";
  const ROOF_DK = "#3a2010";
  const WINDOW = "#3a4858";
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
      {/* Water reflection shimmer below the stilts */}
      <g stroke="#8ec0d8" strokeWidth="0.7" fill="none" opacity="0.55">
        <line x1="6" y1="94" x2="84" y2="94" strokeDasharray="3 2.5" />
        <line x1="2" y1="98" x2="88" y2="98" strokeDasharray="4 3" />
      </g>
      {/* Soft shadow under the house */}
      <ellipse cx="45" cy="92" rx="32" ry="2.5" fill="rgba(20,30,40,0.32)" />

      {/* Stilts going down into the water */}
      <g stroke={WOOD_DK} strokeWidth="1.6" strokeLinecap="round">
        <line x1="14" y1="62" x2="14" y2="92" />
        <line x1="30" y1="62" x2="30" y2="92" />
        <line x1="60" y1="62" x2="60" y2="92" />
        <line x1="76" y1="62" x2="76" y2="92" />
      </g>
      {/* Cross-brace between stilts */}
      <line
        x1="14"
        y1="78"
        x2="30"
        y2="92"
        stroke={WOOD_DK}
        strokeWidth="0.9"
        opacity="0.7"
      />
      <line
        x1="60"
        y1="78"
        x2="76"
        y2="92"
        stroke={WOOD_DK}
        strokeWidth="0.9"
        opacity="0.7"
      />

      {/* House body — plank-wood wall */}
      <rect
        x="10"
        y="42"
        width="70"
        height="22"
        fill={WOOD}
        stroke={WOOD_DK}
        strokeWidth="1.4"
      />
      {/* Vertical plank lines */}
      <g stroke={WOOD_DK} strokeWidth="0.5" opacity="0.55">
        <line x1="22" y1="43" x2="22" y2="63" />
        <line x1="34" y1="43" x2="34" y2="63" />
        <line x1="46" y1="43" x2="46" y2="63" />
        <line x1="58" y1="43" x2="58" y2="63" />
        <line x1="70" y1="43" x2="70" y2="63" />
      </g>
      {/* Highlight strip along the top */}
      <rect x="10" y="42" width="70" height="2" fill={WOOD_HI} opacity="0.75" />

      {/* Door (left) */}
      <rect
        x="18"
        y="50"
        width="10"
        height="14"
        fill={WOOD_DK}
        stroke={WOOD_DK}
        strokeWidth="0.7"
      />
      {/* Window (right) */}
      <rect
        x="52"
        y="48"
        width="14"
        height="10"
        fill={WINDOW}
        stroke={WOOD_DK}
        strokeWidth="0.8"
      />
      <line
        x1="59"
        y1="48"
        x2="59"
        y2="58"
        stroke={WOOD_DK}
        strokeWidth="0.5"
      />
      <line
        x1="52"
        y1="53"
        x2="66"
        y2="53"
        stroke={WOOD_DK}
        strokeWidth="0.5"
      />

      {/* Roof — pitched, slightly overhanging */}
      <path
        d="M 4,42 L 45,18 L 86,42 Z"
        fill={ROOF}
        stroke={ROOF_DK}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* Roof lit side */}
      <path d="M 4,42 L 45,18 L 45,42 Z" fill={ROOF_HI} opacity="0.75" />
      {/* Roof thatch/tin lines */}
      <g stroke={ROOF_DK} strokeWidth="0.5" fill="none" opacity="0.7">
        <path d="M 12,40 L 22,28" />
        <path d="M 22,40 L 32,24" />
        <path d="M 32,40 L 42,20" />
        <path d="M 58,40 L 50,20" />
        <path d="M 68,40 L 60,24" />
        <path d="M 78,40 L 70,28" />
      </g>
      {/* Roof ridge cap */}
      <line
        x1="44"
        y1="18"
        x2="46"
        y2="18"
        stroke={ROOF_DK}
        strokeWidth="2.4"
        strokeLinecap="round"
      />
    </svg>
  );
};


/* ─── Wooden Beach Signpost ─── chunky arrow planks nailed to a brown
   wooden post, in the style of a cartoon "summer time" beach sign.
   Each plank is { text, dir: 'left' | 'right', y, width? }; the tip of
   the chevron points in `dir`. Stacks vertically along the post. */
const WoodSignpost = ({ scale = 1, planks = [], style = {} }) => {
  const W = 240,
    H = 280;
  const POST = "#6b4322";
  const POST_HI = "#8a5a2e";
  const POST_DK = "#3a2410";
  const PLANK = "#e89a40";
  const PLANK_HI = "#f5b860";
  const PLANK_LINE = "#6a2a08";
  const GRAIN = "#a04818";
  const cx = W / 2;
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      overflow="visible"
      style={{ width: W * scale, height: H * scale, ...style }}
    >
      {/* Sand shadow at base */}
      <ellipse cx={cx} cy={H - 6} rx="30" ry="4.5" fill="rgba(40,28,16,0.32)" />
      {/* Post body */}
      <rect
        x={cx - 9}
        y="22"
        width="18"
        height={H - 32}
        fill={POST}
        stroke={POST_DK}
        strokeWidth="1.8"
      />
      {/* Highlight on left side of post (sun comes from the left) */}
      <rect
        x={cx - 8}
        y="24"
        width="5"
        height={H - 36}
        fill={POST_HI}
        opacity="0.75"
      />
      {/* Wood grain on post */}
      <line
        x1={cx - 2}
        y1="28"
        x2={cx - 2}
        y2={H - 14}
        stroke={POST_DK}
        strokeWidth="0.6"
        opacity="0.5"
      />
      <line
        x1={cx + 4}
        y1="30"
        x2={cx + 4}
        y2={H - 12}
        stroke={POST_DK}
        strokeWidth="0.6"
        opacity="0.35"
      />
      {/* Rounded post cap */}
      <ellipse
        cx={cx}
        cy="22"
        rx="10"
        ry="4"
        fill={POST_HI}
        stroke={POST_DK}
        strokeWidth="1.8"
      />

      {planks.map((p, i) => {
        const py = p.y;
        const pw = p.width || 110;
        const ph = 38;
        const isLeft = p.dir === "left";
        const tipDepth = 18;
        let d, textX;
        if (isLeft) {
          const right = cx + 12;
          const left = right - pw;
          const tipX = left - tipDepth;
          d = `M ${right},${py}
               L ${right},${py + ph}
               L ${left + 8},${py + ph}
               L ${tipX},${py + ph / 2}
               L ${left + 8},${py}
               Z`;
          textX = (right + tipX) / 2 + 4;
        } else {
          const left = cx - 12;
          const right = left + pw;
          const tipX = right + tipDepth;
          d = `M ${left},${py}
               L ${left},${py + ph}
               L ${right - 8},${py + ph}
               L ${tipX},${py + ph / 2}
               L ${right - 8},${py}
               Z`;
          textX = (left + tipX) / 2 - 4;
        }
        return (
          <g
            key={i}
            style={{ filter: "drop-shadow(2px 3px 2px rgba(0,0,0,0.22))" }}
          >
            {/* Plank body */}
            <path
              d={d}
              fill={PLANK}
              stroke={PLANK_LINE}
              strokeWidth="2"
              strokeLinejoin="round"
            />
            {/* Highlight along the top edge */}
            <path
              d={
                isLeft
                  ? `M ${cx + 6},${py + 4} L ${cx + 12 - pw + 8},${py + 4} L ${cx + 12 - pw + 8 - tipDepth + 6},${py + ph / 2 - 2}`
                  : `M ${cx - 6},${py + 4} L ${cx - 12 + pw - 8},${py + 4} L ${cx - 12 + pw - 8 + tipDepth - 6},${py + ph / 2 - 2}`
              }
              stroke={PLANK_HI}
              strokeWidth="3"
              fill="none"
              opacity="0.55"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            {/* Wood grain — two wavy lines across the plank */}
            <g
              stroke={GRAIN}
              strokeWidth="1.1"
              opacity="0.55"
              strokeLinecap="round"
              fill="none"
            >
              {isLeft ? (
                <React.Fragment>
                  <path
                    d={`M ${cx + 4},${py + 12} Q ${cx - pw / 3},${py + 14} ${cx + 12 - pw + 4},${py + 11}`}
                  />
                  <path
                    d={`M ${cx + 6},${py + ph - 10} Q ${cx - pw / 3},${py + ph - 12} ${cx + 12 - pw + 4},${py + ph - 11}`}
                  />
                </React.Fragment>
              ) : (
                <React.Fragment>
                  <path
                    d={`M ${cx - 4},${py + 12} Q ${cx + pw / 3},${py + 14} ${cx - 12 + pw - 4},${py + 11}`}
                  />
                  <path
                    d={`M ${cx - 6},${py + ph - 10} Q ${cx + pw / 3},${py + ph - 12} ${cx - 12 + pw - 4},${py + ph - 11}`}
                  />
                </React.Fragment>
              )}
            </g>
            {/* Nails near the post end */}
            <circle
              cx={isLeft ? cx + 4 : cx - 4}
              cy={py + 7}
              r="1.4"
              fill={POST_DK}
            />
            <circle
              cx={isLeft ? cx + 4 : cx - 4}
              cy={py + ph - 7}
              r="1.4"
              fill={POST_DK}
            />
            {/* Text */}
            <text
              x={textX}
              y={py + ph / 2 + 7}
              textAnchor="middle"
              fontFamily="'Patrick Hand', cursive"
              fontSize="22"
              fontWeight="700"
              fill="#fff"
              stroke={PLANK_LINE}
              strokeWidth="1"
              paintOrder="stroke"
              letterSpacing="1"
            >
              {p.text}
            </text>
          </g>
        );
      })}
    </svg>
  );
};

export { LighthouseCliff, StiltHouse, WoodSignpost };
