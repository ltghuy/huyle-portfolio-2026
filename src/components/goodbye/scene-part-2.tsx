// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";
import { DragonFruitTree, SnailShell, Starfish } from "./animals";
import { ScallopShell } from "./beach";
import { WoodSignpost } from "./buildings";
import { LifeguardHouse } from "./buildings-2";
import { Cactus, GroundCoconut, LushPalm } from "./plants";
import { BeachBush } from "./vehicles";
import { GrassTuft, StickyNote } from "../elements";

const GoodbyeScenePart2 = () => (
  <React.Fragment>
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "14%",
        bottom: "20%",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <GroundCoconut scale={1.05} />
    </div>
    {/* Right palm-cluster base */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        right: "7%",
        bottom: "20.5%",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <GroundCoconut scale={1.2} />
    </div>
    <div
      className="cutout"
      style={{
        position: "absolute",
        right: "4%",
        bottom: "20%",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <GroundCoconut scale={1.0} />
    </div>

    {/* Existing right-side lounger replaced by the cluster above. */}

    {/* ───────── MID-BEACH LONE PALM (rider crosses under it) ───────── */}
    <div
      className="cutout anim-sway"
      style={{
        position: "absolute",
        left: "54%",
        bottom: "22%",
        zIndex: 56,
        animationDelay: "0.4s",
      }}
    >
      <LushPalm scale={1.0} tilt={4} />
    </div>

    {/* ───────── RIGHT-SIDE PALM CLUSTER ───────── */}
    <div
      className="cutout anim-sway"
      style={{
        position: "absolute",
        right: "6%",
        bottom: "22%",
        zIndex: 58,
        animationDelay: "0.3s",
      }}
    >
      <LushPalm scale={1.5} tilt={-5} />
    </div>
    <div
      className="cutout anim-sway"
      style={{
        position: "absolute",
        right: "15%",
        bottom: "22%",
        zIndex: 57,
        animationDelay: "0.9s",
      }}
    >
      <LushPalm scale={1.2} tilt={6} />
    </div>
    {/* ───────── BEACH GRASS + SEASHELLS scattered along the dune line ───────── */}
    {/* ───────── LARGE CACTI on the foreground beach ─────────
         Tight cluster (~42-46%) sitting together as a single bush, in the
         open stretch between the camper-van/lounger zone (13-33%) and the
         mid-beach lone palm (54%). */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "42%",
        bottom: "22%",
        zIndex: 56,
        pointerEvents: "none",
      }}
    >
      <Cactus scale={1.6} arms="both" />
    </div>
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "44%",
        bottom: "21.5%",
        zIndex: 56,
        pointerEvents: "none",
      }}
    >
      <Cactus scale={1.9} arms="right" />
    </div>
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "46%",
        bottom: "22%",
        zIndex: 56,
        pointerEvents: "none",
      }}
    >
      <Cactus scale={1.3} arms="left" />
    </div>
    {/* Little bush nestled into the cactus cluster for grounding */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "43.5%",
        bottom: "21%",
        zIndex: 55,
        pointerEvents: "none",
      }}
    >
      <BeachBush scale={0.75} color="#46895a" />
    </div>

    {/* ───────── WOODEN DIRECTION SIGNPOSTS spread across the foreground beach
         ─ chunky orange plank arrows on brown posts, sitting in the open
         sand stretches on either side of the cactus cluster. ───────── */}
    {/* Signpost #1 — LEFT of the camper van, on the far-left edge of the
         foreground beach. Slightly smaller scale so it doesn't crowd the
         palm/ball cluster to its right. */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "1.5%",
        bottom: "21%",
        zIndex: 56,
        pointerEvents: "none",
      }}
    >
      <WoodSignpost
        scale={0.85}
        planks={[
          { text: "MEKONG", dir: "left", y: 60, width: 118 },
          { text: "SEA", dir: "right", y: 118, width: 100 },
        ]}
      />
    </div>
    {/* Signpost #2 — small, distant perspective — planted on the rocky
         island BESIDE the lighthouse cliff. Sized down (~scale 0.4) so it
         reads as a faraway landmark, not a foreground prop. */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "67.5%",
        bottom: "33%",
        zIndex: 16,
        pointerEvents: "none",
      }}
    >
      <WoodSignpost
        scale={0.4}
        planks={[
          { text: "HOI AN", dir: "left", y: 70, width: 122 },
          { text: "HANOI", dir: "right", y: 130, width: 120 },
        ]}
      />
    </div>

    {/* ───────── ROWS OF DRAGON FRUIT TREES (Cây Thanh Long, đặc sản Phan
         Thiết) — two staggered rows along the shoreline horizon at the
         same sea-level as the lighthouse, immediately to its right. The
         back row is smaller and sits slightly higher (deeper perspective)
         and is offset between the front row so the orchard reads as a
         dense planting rather than a thin line. ───────── */}
    {/* === BACK ROW — smaller, staggered between front-row gaps, deeper === */}
    {[
      { l: "73.9%", s: 0.36, v: "b", t: 0 },
      { l: "75.5%", s: 0.4, v: "a", t: -1 },
      { l: "77.1%", s: 0.34, v: "c", t: 0 },
      { l: "78.6%", s: 0.38, v: "d", t: 0 },
      { l: "80.2%", s: 0.36, v: "a", t: 1 },
      { l: "81.7%", s: 0.4, v: "b", t: 0 },
      { l: "83.3%", s: 0.32, v: "c", t: 0 },
      { l: "84.9%", s: 0.38, v: "d", t: -1 },
      { l: "86.5%", s: 0.36, v: "a", t: 0 },
    ].map((d, i) => (
      <div
        key={"dft-back-" + i}
        className="cutout"
        style={{
          position: "absolute",
          left: d.l,
          bottom: "36.2%",
          zIndex: 13,
          pointerEvents: "none",
          opacity: 0.92,
        }}
      >
        <DragonFruitTree scale={d.s} variant={d.v} tilt={d.t} />
      </div>
    ))}
    {/* === FRONT ROW — larger, in front of the back row === */}
    {[
      { l: "73%", s: 0.5, v: "a", t: 0 },
      { l: "74.7%", s: 0.44, v: "c", t: 0 },
      { l: "76.2%", s: 0.54, v: "b", t: -2 },
      { l: "77.8%", s: 0.48, v: "d", t: 0 },
      { l: "79.4%", s: 0.42, v: "c", t: 2 },
      { l: "80.8%", s: 0.52, v: "a", t: 0 },
      { l: "82.5%", s: 0.46, v: "b", t: -1 },
      { l: "84.1%", s: 0.5, v: "d", t: 0 },
      { l: "85.7%", s: 0.44, v: "a", t: 0 },
      { l: "87.3%", s: 0.48, v: "c", t: 1 },
    ].map((d, i) => (
      <div
        key={"dft-" + i}
        className="cutout"
        style={{
          position: "absolute",
          left: d.l,
          bottom: "34%",
          zIndex: 14,
          pointerEvents: "none",
        }}
      >
        <DragonFruitTree scale={d.s} variant={d.v} tilt={d.t} />
      </div>
    ))}
    {/* Signpost #3 — single playful plank near the far right, before the
         lifeguard house — sends the rider off with a wave goodbye. */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "82%",
        bottom: "21%",
        zIndex: 56,
        pointerEvents: "none",
      }}
    >
      <WoodSignpost
        scale={0.8}
        planks={[{ text: "SEE YOU AGAIN", dir: "right", y: 90, width: 178 }]}
      />
    </div>

    {/* ───────── BEACH GRASS, SHELLS, STARFISH scattered on the brown sand band ─────────
         Placed at bottom 25–37% — which is the visible .ground-surface band where
         the van/lounger sit. Below that (~0–25%) is the empty area that bleeds the
         sea band's blue — shells must NOT land there. */}
    {[
      // Far-left area near van + lounger
      { l: "4%", b: "26%", kind: "star", c: "#e87a3a", s: 0.55 },
      { l: "7%", b: "32%", kind: "shell", c: "#f0c0a0", s: 0.5 },
      { l: "10%", b: "28%", kind: "scallop", c: "#f4c08a", s: 0.4 },
      { l: "13%", b: "34%", kind: "snail", c: "#f4d8a0", s: 0.55 },
      // Mid-left
      { l: "18%", b: "27%", kind: "star", c: "#daa520", s: 0.4 },
      { l: "21%", b: "32%", kind: "scallop", c: "#f4c8a0", s: 0.5 },
      { l: "24%", b: "26%", kind: "shell", c: "#e8a8b8", s: 0.45 },
      { l: "28%", b: "30%", kind: "snail", c: "#e8c890", s: 0.6 },
      { l: "32%", b: "27%", kind: "star", c: "#d8453a", s: 0.7 },
      // Mid-beach (along the bike rider's path)
      { l: "36%", b: "32%", kind: "shell", c: "#f0d090", s: 0.5 },
      { l: "40%", b: "26%", kind: "scallop", c: "#f0b890", s: 0.4 },
      { l: "44%", b: "29%", kind: "snail", c: "#f4d8a0", s: 0.45 },
      { l: "48%", b: "34%", kind: "star", c: "#e87a3a", s: 0.55 },
      { l: "52%", b: "27%", kind: "shell", c: "#e8a8b8", s: 0.4 },
      { l: "56%", b: "31%", kind: "snail", c: "#f0d090", s: 0.5 },
      { l: "60%", b: "26%", kind: "star", c: "#daa520", s: 0.65 },
      { l: "64%", b: "33%", kind: "scallop", c: "#e8b888", s: 0.45 },
      { l: "68%", b: "28%", kind: "shell", c: "#f0c0a0", s: 0.5 },
      // Right-side
      { l: "72%", b: "34%", kind: "star", c: "#d8453a", s: 0.4 },
      { l: "76%", b: "27%", kind: "snail", c: "#e8c890", s: 0.55 },
      { l: "80%", b: "31%", kind: "scallop", c: "#f4c08a", s: 0.6 },
      { l: "84%", b: "26%", kind: "shell", c: "#f0d8a0", s: 0.4 },
      { l: "88%", b: "34%", kind: "star", c: "#e87a3a", s: 0.5 },
      { l: "92%", b: "26%", kind: "snail", c: "#f4d090", s: 0.45 },
      { l: "94%", b: "32%", kind: "scallop", c: "#e8b888", s: 0.4 },
    ].map((p, i) => {
      const tilt = ((i * 53) % 80) - 40; // pseudo-random rotation per item
      const wrap = (child) => (
        <div
          key={i}
          style={{
            position: "absolute",
            left: p.l,
            bottom: p.b,
            zIndex: 12,
            transform: `rotate(${tilt}deg)`,
          }}
        >
          {child}
        </div>
      );
      if (p.kind === "grass")
        return wrap(<GrassTuft scale={1.4} variant={p.v} />);
      if (p.kind === "star") return wrap(<Starfish scale={p.s} color={p.c} />);
      if (p.kind === "snail")
        return wrap(<SnailShell scale={p.s} color={p.c} />);
      if (p.kind === "scallop")
        return wrap(<ScallopShell scale={p.s} color={p.c} />);
      // 'shell' — small oval seashell
      const size = 26 * p.s;
      return wrap(
        <svg
          viewBox="0 0 24 22"
          width={size}
          height={size * 0.92}
          overflow="visible"
        >
          <ellipse cx="12" cy="21" rx="9" ry="1.5" fill="rgba(60,40,20,0.22)" />
          <path
            d="M12,3 Q22,8 18,19 Q12,22 6,19 Q2,8 12,3 Z"
            fill={p.c}
            stroke="#7a5a3a"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M12,5 L12,18"
            stroke="#7a5a3a"
            strokeWidth="1"
            opacity="0.6"
          />
          <path
            d="M8,8 Q12,11 16,8"
            stroke="#7a5a3a"
            strokeWidth="0.9"
            fill="none"
            opacity="0.55"
          />
          <path
            d="M7,12 Q12,14 17,12"
            stroke="#7a5a3a"
            strokeWidth="0.9"
            fill="none"
            opacity="0.5"
          />
        </svg>,
      );
    })}

    {/* ───────── LIFEGUARD BEACH HOUSE — final beach landmark, sits behind the
        "Made with… trà đá" sticky-note so the note reads like a label on the hut ───────── */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        right: "1%",
        bottom: "20%",
        zIndex: 55,
        pointerEvents: "none",
      }}
    >
      <LifeguardHouse scale={1.35} />
    </div>

    {/* ───────── FINAL THANK-YOU TAG removed per teammate request ───────── */}
    {false && (
      <div
        style={{ position: "absolute", right: "4%", top: "32%", zIndex: 25 }}
      >
        <StickyNote color="note-red" rotation={4} style={{ width: 220 }}>
          <div
            style={{
              fontFamily: "'Caveat',cursive",
              fontSize: 38,
              color: "#c83030",
              textAlign: "center",
              lineHeight: 1,
            }}
          >
            Made with
            <br />❤ &nbsp; trà đá
          </div>
          <div
            className="hw"
            style={{
              fontSize: 16,
              textAlign: "center",
              marginTop: 4,
              color: "#5a4a3a",
            }}
          >
            Huy Le · 2026
          </div>
        </StickyNote>
      </div>
    )}
  </React.Fragment>
);

export { GoodbyeScenePart2 };
