// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";
import { SunLounger, TropicalCocktail } from "./beach";
import { LighthouseCliff, StiltHouse } from "./buildings";
import { CamperVan, Surfboard, WoodSideTable } from "./misc";
import { GroundCoconut, LushPalm, StrawUmbrella } from "./plants";
import { BeachBall, DistantIsle, SmallIsland } from "./terrain";
import { CoracleBoat, OceanShip } from "./vehicles";
import { Bird, Cloud, CoconutTree, Ground, Sampan, StickyNote } from "../elements";

const GoodbyeScenePart1 = () => (
  <React.Fragment>
    <Ground type="sand" />

    {/* === SKY GRADIENT WASH — tropical bluer-up, paler-near-horizon === */}
    <div
      style={{
        position: "absolute",
        inset: 0,
        zIndex: 1,
        pointerEvents: "none",
        background:
          "linear-gradient(180deg, rgba(140,200,235,0.18) 0%, rgba(190,225,240,0.12) 45%, rgba(220,240,235,0.20) 65%, transparent 100%)",
      }}
    ></div>

    {/* === DEEP-BLUE SEA BAND === */}
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: "22%",
        height: "24%",
        zIndex: 3,
        pointerEvents: "none",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "linear-gradient(180deg, rgba(150,210,225,0.0) 0%, rgba(100,180,210,0.55) 10%, rgba(60,140,185,0.85) 38%, rgba(40,108,160,0.95) 70%, rgba(28,82,128,1) 100%)",
        }}
      ></div>
      {/* Sun glitter band on water */}
      <div
        style={{
          position: "absolute",
          left: "52%",
          top: "12%",
          width: "14%",
          height: "60%",
          background:
            "radial-gradient(ellipse at center, rgba(255,245,200,0.55), rgba(255,230,160,0) 70%)",
          pointerEvents: "none",
        }}
      ></div>
      <div className="river-flow beach-sea-streaks"></div>
    </div>

    {/* ───────── LIGHTHOUSE on a rocky island (right-side coastal landmark) ───────── */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "60%",
        bottom: "34%",
        zIndex: 15,
        pointerEvents: "none",
      }}
    >
      <LighthouseCliff scale={0.95} />
    </div>

    {/* ───────── Flanking sandy islands (static, no big rolling wave) ───────── */}
    {/* Left brown sandy island */}
    <div
      style={{
        position: "absolute",
        left: "30%",
        bottom: "38%",
        zIndex: 14,
        pointerEvents: "none",
      }}
    >
      <SmallIsland scale={0.65} />
    </div>
    {/* Right brown sandy island */}
    <div
      style={{
        position: "absolute",
        left: "54%",
        bottom: "38%",
        zIndex: 14,
        pointerEvents: "none",
      }}
    >
      <SmallIsland scale={1.0} flip={true} />
    </div>

    {/* === DISTANT PALM SILHOUETTES (left far horizon) === */}
    <div
      data-parallax="0.05"
      style={{
        position: "absolute",
        left: "14%",
        bottom: "36%",
        zIndex: 4,
        opacity: 0.32,
        pointerEvents: "none",
      }}
    >
      <CoconutTree scale={1.6} />
    </div>
    <div
      data-parallax="0.05"
      style={{
        position: "absolute",
        left: "18%",
        bottom: "36%",
        zIndex: 4,
        opacity: 0.28,
        pointerEvents: "none",
      }}
    >
      <CoconutTree scale={1.2} />
    </div>
    <div
      data-parallax="0.05"
      style={{
        position: "absolute",
        left: "21%",
        bottom: "36%",
        zIndex: 4,
        opacity: 0.25,
        pointerEvents: "none",
      }}
    >
      <CoconutTree scale={1.4} />
    </div>

    {/* ───────── FISHING VILLAGE (Làng Chài) on the left coast — small
         cluster of stilt houses + scattered coracle boats (thuyền thúng)
         with fishermen, on the mid-distance water just to the LEFT of
         the lighthouse. Sized small for distant perspective. ───────── */}
    {/* Stilt-house cluster on the shore */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "3%",
        bottom: "34%",
        zIndex: 11,
        pointerEvents: "none",
      }}
    >
      <StiltHouse scale={0.65} roof="thatch" />
    </div>
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "7.2%",
        bottom: "33.5%",
        zIndex: 12,
        pointerEvents: "none",
      }}
    >
      <StiltHouse scale={0.78} roof="tin" />
    </div>
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "11.5%",
        bottom: "34.5%",
        zIndex: 11,
        pointerEvents: "none",
      }}
    >
      <StiltHouse scale={0.55} roof="thatch" flip={true} />
    </div>
    {/* Coracle boats (thuyền thúng) bobbing on the water — varied poses,
         scattered across the mid-distance sea band. */}
    <div
      data-parallax="0.10"
      style={{
        position: "absolute",
        left: "6%",
        bottom: "40%",
        zIndex: 13,
        pointerEvents: "none",
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "5.5s" }}
      >
        <CoracleBoat scale={0.55} pose="paddle" />
      </div>
    </div>
    <div
      data-parallax="0.11"
      style={{
        position: "absolute",
        left: "17%",
        bottom: "41%",
        zIndex: 13,
        pointerEvents: "none",
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "6s", animationDelay: "0.8s" }}
      >
        <CoracleBoat scale={0.65} pose="net" flip={true} />
      </div>
    </div>
    <div
      data-parallax="0.09"
      style={{
        position: "absolute",
        left: "27%",
        bottom: "39.5%",
        zIndex: 13,
        pointerEvents: "none",
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "5s", animationDelay: "1.6s" }}
      >
        <CoracleBoat scale={0.45} pose="paddle" />
      </div>
    </div>
    <div
      data-parallax="0.12"
      style={{
        position: "absolute",
        left: "42%",
        bottom: "41%",
        zIndex: 13,
        pointerEvents: "none",
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "5.8s", animationDelay: "0.4s" }}
      >
        <CoracleBoat scale={0.5} pose="net" />
      </div>
    </div>
    <div
      data-parallax="0.10"
      style={{
        position: "absolute",
        left: "50%",
        bottom: "39%",
        zIndex: 13,
        pointerEvents: "none",
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "6.2s", animationDelay: "2.1s" }}
      >
        <CoracleBoat scale={0.42} pose="empty" flip={true} />
      </div>
    </div>

    {/* === CLOUDS === */}
    <div
      data-parallax="0.22"
      style={{ position: "absolute", left: "6%", top: "6%", zIndex: 2 }}
    >
      <div className="cutout anim-float-slow">
        <Cloud scale={2.6} />
      </div>
    </div>
    <div
      data-parallax="0.28"
      style={{ position: "absolute", left: "46%", top: "10%", zIndex: 2 }}
    >
      <div className="cutout anim-float" style={{ animationDelay: "1.4s" }}>
        <Cloud scale={1.9} />
      </div>
    </div>
    <div
      data-parallax="0.24"
      style={{ position: "absolute", left: "74%", top: "4%", zIndex: 2 }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDelay: "2.2s" }}
      >
        <Cloud scale={2.2} />
      </div>
    </div>

    {/* === SEAGULLS over the water === */}
    <div
      data-parallax="0.16"
      style={{ position: "absolute", left: "32%", top: "20%", zIndex: 5 }}
    >
      <div className="anim-float" style={{ animationDelay: "0.3s" }}>
        <Bird scale={1.6} />
      </div>
    </div>
    <div
      data-parallax="0.16"
      style={{ position: "absolute", left: "54%", top: "15%", zIndex: 5 }}
    >
      <div className="anim-float-slow" style={{ animationDelay: "1s" }}>
        <Bird scale={1.9} />
      </div>
    </div>
    <div
      data-parallax="0.16"
      style={{ position: "absolute", left: "70%", top: "22%", zIndex: 5 }}
    >
      <div className="anim-float" style={{ animationDelay: "1.6s" }}>
        <Bird scale={1.4} />
      </div>
    </div>

    {/* ───────── DISTANT MISTY ISLANDS — small humped silhouettes sitting
         on the horizon, partially obscured by the mist band drawn below. ───────── */}
    <div
      data-parallax="0.04"
      style={{
        position: "absolute",
        left: "2%",
        bottom: "41%",
        zIndex: 4,
        pointerEvents: "none",
        opacity: 0.7,
      }}
    >
      <DistantIsle scale={0.55} shape="twin" color="#1e3550" />
    </div>
    <div
      data-parallax="0.04"
      style={{
        position: "absolute",
        left: "22%",
        bottom: "42%",
        zIndex: 4,
        pointerEvents: "none",
        opacity: 0.55,
      }}
    >
      <DistantIsle scale={0.7} shape="peak" color="#243c58" />
    </div>
    <div
      data-parallax="0.04"
      style={{
        position: "absolute",
        left: "44%",
        bottom: "42.5%",
        zIndex: 4,
        pointerEvents: "none",
        opacity: 0.5,
      }}
    >
      <DistantIsle scale={0.5} shape="low" color="#2a4060" />
    </div>
    <div
      data-parallax="0.04"
      style={{
        position: "absolute",
        left: "68%",
        bottom: "41.5%",
        zIndex: 4,
        pointerEvents: "none",
        opacity: 0.6,
      }}
    >
      <DistantIsle scale={0.65} shape="long" color="#1f3a56" flip={true} />
    </div>
    <div
      data-parallax="0.04"
      style={{
        position: "absolute",
        left: "86%",
        bottom: "42%",
        zIndex: 4,
        pointerEvents: "none",
        opacity: 0.5,
      }}
    >
      <DistantIsle scale={0.45} shape="peak" color="#26405e" flip={true} />
    </div>

    {/* ───────── MIST BAND across the horizon — soft white-blue haze that
         partially veils the distant islands and faraway ships. ───────── */}
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: "39%",
        height: "7%",
        zIndex: 7,
        pointerEvents: "none",
        background:
          "linear-gradient(180deg, rgba(220,232,240,0) 0%, rgba(208,222,234,0.55) 45%, rgba(214,226,236,0.45) 65%, rgba(220,232,240,0) 100%)",
        filter: "blur(2px)",
      }}
    ></div>
    {/* Secondary thinner mist wisp, slightly offset for layered depth */}
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: "43%",
        height: "4%",
        zIndex: 7,
        pointerEvents: "none",
        background:
          "linear-gradient(180deg, rgba(225,235,242,0) 0%, rgba(215,228,238,0.40) 50%, rgba(225,235,242,0) 100%)",
        filter: "blur(3px)",
      }}
    ></div>

    {/* === DISTANT OCEAN SHIPS (thuyền trùng dương) === */}
    {/* Big freighter near the horizon, behind the lighthouse */}
    <div
      data-parallax="0.10"
      style={{
        position: "absolute",
        left: "8%",
        bottom: "34%",
        zIndex: 6,
        pointerEvents: "none",
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "7s" }}
      >
        <OceanShip scale={0.85} variant="freighter" />
      </div>
    </div>
    {/* Mid-distance tanker on the right */}
    <div
      data-parallax="0.12"
      style={{
        position: "absolute",
        left: "78%",
        bottom: "30%",
        zIndex: 6,
        pointerEvents: "none",
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "8s", animationDelay: "1.2s" }}
      >
        <OceanShip scale={0.7} variant="tanker" flip={true} />
      </div>
    </div>
    {/* Small distant freighter further out */}
    <div
      data-parallax="0.08"
      style={{
        position: "absolute",
        left: "42%",
        bottom: "37%",
        zIndex: 5,
        pointerEvents: "none",
        opacity: 0.85,
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "9s", animationDelay: "0.6s" }}
      >
        <OceanShip scale={0.5} variant="freighter" flip={true} />
      </div>
    </div>
    {/* Original Sampan kept as a small fishing boat in the foreground */}
    <div
      data-parallax="0.14"
      style={{ position: "absolute", left: "20%", bottom: "26%", zIndex: 6 }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "6s" }}
      >
        <Sampan scale={0.5} />
      </div>
    </div>
    {/* Extra freighter further left, deeper horizon */}
    <div
      data-parallax="0.07"
      style={{
        position: "absolute",
        left: "30%",
        bottom: "39%",
        zIndex: 5,
        pointerEvents: "none",
        opacity: 0.78,
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "10s", animationDelay: "2.4s" }}
      >
        <OceanShip scale={0.42} variant="freighter" />
      </div>
    </div>
    {/* Second tanker mid-sea, between the islands */}
    <div
      data-parallax="0.11"
      style={{
        position: "absolute",
        left: "50%",
        bottom: "32%",
        zIndex: 6,
        pointerEvents: "none",
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "7.5s", animationDelay: "1.8s" }}
      >
        <OceanShip scale={0.6} variant="tanker" />
      </div>
    </div>
    {/* Tiny freighter on the far right horizon */}
    <div
      data-parallax="0.06"
      style={{
        position: "absolute",
        left: "92%",
        bottom: "38%",
        zIndex: 5,
        pointerEvents: "none",
        opacity: 0.7,
      }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "11s", animationDelay: "3s" }}
      >
        <OceanShip scale={0.38} variant="freighter" flip={true} />
      </div>
    </div>
    {/* Second Sampan further right, mid-distance */}
    <div
      data-parallax="0.13"
      style={{ position: "absolute", left: "36%", bottom: "28%", zIndex: 6 }}
    >
      <div
        className="cutout anim-float-slow"
        style={{ animationDuration: "5.5s", animationDelay: "0.9s" }}
      >
        <Sampan scale={0.42} />
      </div>
    </div>

    {/* === CRASHING WAVE FOAM at the shoreline — REMOVED per request === */}

    {/* === FOREGROUND SAND DUNE — curvy mound across the bottom of the scene === */}
    <svg
      viewBox="0 0 2000 220"
      preserveAspectRatio="none"
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: "22%",
        width: "100%",
        height: 80,
        zIndex: 10,
        pointerEvents: "none",
      }}
    >
      <path
        d="M0,200 Q150,140 300,170 Q450,210 600,165 Q780,120 950,160 Q1140,200 1300,150 Q1480,110 1660,160 Q1840,200 2000,170 L2000,220 L0,220 Z"
        fill="#e3cd9c"
        stroke="#b89868"
        strokeWidth="1.4"
      />
      <path
        d="M0,200 Q150,140 300,170 Q450,210 600,165 Q780,120 950,160 Q1140,200 1300,150 Q1480,110 1660,160 Q1840,200 2000,170"
        fill="none"
        stroke="#a88858"
        strokeWidth="1"
        opacity="0.55"
      />
      {/* Speckle */}
      <g fill="#9a7c4a" opacity="0.35">
        {Array.from({ length: 60 }).map((_, i) => (
          <circle
            key={i}
            cx={i * 34 + ((i * 17) % 23)}
            cy={180 + ((i * 13) % 30)}
            r={i % 3 === 0 ? 1.4 : 1}
          />
        ))}
      </g>
    </svg>

    {/* ───────── HERO TEXT (top-left) ───────── */}
    <div style={{ position: "absolute", left: "3%", top: "6%", zIndex: 25 }}>
      <div
        style={{
          fontFamily: "'Caveat',cursive",
          fontSize: 34,
          color: "#9a7a5a",
          transform: "rotate(-1deg)",
        }}
      >
        Journey's end
      </div>
      <div
        className="hw-hero"
        style={{ marginTop: 4, color: "#2a2520", fontSize: 78, lineHeight: 1 }}
      >
        <span className="c-vn-red">Thank You</span> &mdash;{" "}
        <span className="c-vn-gold">See You Again</span>
      </div>
      <div
        className="hw-title"
        style={{ fontSize: 30, marginTop: 10, color: "#5a4a3a" }}
      >
        Thank you for riding with me 🚲
      </div>
      <div
        className="hw"
        style={{ fontSize: 22, marginTop: 8, color: "#9a7a5a", maxWidth: 420 }}
      >
        Thanks for riding along — see you on the next journey.
      </div>
    </div>

    {/* ───────── GOODBYE STICKY NOTE ───────── */}
    <div style={{ position: "absolute", left: "34%", top: "7%", zIndex: 25 }}>
      <StickyNote color="note-blue" rotation={-3} style={{ width: 280 }}>
        <h3
          style={{
            fontFamily: "'Patrick Hand',cursive",
            fontSize: 26,
            margin: "4px 0 8px",
          }}
        >
          See you again! 👋
        </h3>
        <div
          className="hw"
          style={{ fontSize: 20, lineHeight: 1.6, color: "#3a2a1a" }}
        >
          ✉ letrangiahuy0507@gmail.com
          <br />
          💼 linkedin.com/in/ltghuy
          <br />
          🌐 my-porfolio-2022.vercel.app
          <br />
          📱 +84 79 9668 255
        </div>
      </StickyNote>
    </div>

    {/* ───────── SURFBOARDS — only the TOP HALF is visible; the bottom half is
         "buried" by clipping the wrapper. Sand mound sits in front for depth. ───────── */}
    <div
      style={{
        position: "absolute",
        left: "13%",
        bottom: "22%",
        zIndex: 56,
        display: "flex",
        alignItems: "flex-start",
        gap: 6,
        pointerEvents: "none",
      }}
    >
      <div
        data-comment-anchor="a64b71380e-svg-503-5"
        style={{
          width: 46,
          height: 114,
          overflow: "hidden",
          transform: "rotate(-6deg)",
          transformOrigin: "bottom center",
        }}
      >
        <Surfboard
          scale={1.9}
          color="#d8453a"
          accent="#fff"
          pattern="chevron"
        />
      </div>
      <div
        style={{
          width: 46,
          height: 114,
          overflow: "hidden",
          transform: "rotate(4deg)",
          transformOrigin: "bottom center",
        }}
      >
        <Surfboard scale={1.9} color="#7ab0c8" accent="#fff" pattern="stripe" />
      </div>
    </div>
    {/* Sand mound in front of the buried portion — sells the "planted in sand" effect. */}
    <div
      style={{
        position: "absolute",
        left: "11.5%",
        bottom: "18%",
        width: "140px",
        height: "60px",
        zIndex: 57,
        pointerEvents: "none",
      }}
    >
      <svg viewBox="0 0 140 60" width="100%" height="100%" overflow="visible">
        <path
          d="M -10,60 Q 30,18 70,16 Q 110,18 150,60 Z"
          fill="#e8c98a"
          stroke="#a8884a"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        <path
          d="M 0,52 Q 30,22 70,20"
          fill="none"
          stroke="#c8a05a"
          strokeWidth="1.1"
          opacity="0.5"
        />
        <path
          d="M 70,20 Q 110,22 138,52"
          fill="none"
          stroke="#c8a05a"
          strokeWidth="1.1"
          opacity="0.5"
        />
        <circle cx="30" cy="42" r="1" fill="#a08254" opacity="0.5" />
        <circle cx="60" cy="34" r="1" fill="#a08254" opacity="0.5" />
        <circle cx="96" cy="40" r="1" fill="#a08254" opacity="0.5" />
        <circle cx="112" cy="48" r="1" fill="#a08254" opacity="0.5" />
      </svg>
    </div>

    {/* ───────── TWO BIG LEANING PALMS WITH A HAMMOCK ───────── */}
    {/* Left palm — leans to the right */}
    <div
      className="cutout anim-sway"
      style={{
        position: "absolute",
        left: "12%",
        bottom: "22%",
        zIndex: 58,
        animationDuration: "5.5s",
      }}
    >
      <LushPalm scale={1.55} tilt={6} />
    </div>
    {/* Right palm — leans to the left, scaled 1.5x wider per teammate feedback
         so its canopy reads as a proper mái che over the camper/lounger. */}
    <div
      className="cutout anim-sway"
      data-comment-anchor="37182339fb-rightpalm"
      style={{
        position: "absolute",
        left: "24%",
        bottom: "22%",
        zIndex: 57,
        animationDelay: "0.8s",
        animationDuration: "5s",
      }}
    >
      <LushPalm scale={2.1} tilt={-8} />
    </div>
    {/* Hammock removed per user request. */}

    {/* ───────── STRAW UMBRELLA + SUN LOUNGER planted between the two palms ─────────
        The pole sits in the sand between the leaning palms; the lounger reclines
        beside it under the shade. Layered so the lounger sits IN FRONT of the
        umbrella pole (closer to camera) but the umbrella canopy is above both. */}
    {/* ───────── RETRO CAMPER VAN — the centrepiece between the two leaning palms ─────────
        Sits on the sand between the two big left palms, with the surfboard
        on its roof and wheels touching the dune. zIndex 44 keeps it BEHIND
        the palm trunks (47–48) for a depth-cue: palms in foreground, van just
        behind. */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "13%",
        bottom: "21%",
        zIndex: 56,
        pointerEvents: "none",
      }}
    >
      <CamperVan scale={0.95} color="#1ba6d4" />
    </div>

    {/* ───────── STRAW UMBRELLA — relocated next to the camper van, shading the lounger ───────── */}
    <div
      className="cutout"
      data-comment-anchor="30aec8478a-svg-458-5"
      style={{
        position: "absolute",
        left: "27%",
        bottom: "22%",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <StrawUmbrella scale={1.5} />
    </div>
    {/* Lounger directly under the umbrella, just to the right of the van */}
    <div
      className="cutout"
      style={{
        position: "absolute",
        left: "26.5%",
        bottom: "22%",
        zIndex: 58,
        pointerEvents: "none",
      }}
    >
      <SunLounger scale={0.75} flip={true} accent="#d8453a" />
    </div>
    {/* Side-table + cocktail beside the lounger */}
    <div
      style={{
        position: "absolute",
        left: "33%",
        bottom: "22%",
        zIndex: 58,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: "50%",
          bottom: "83px",
          transform: "translateX(-50%)",
        }}
      >
        <TropicalCocktail scale={0.46} />
      </div>
      <WoodSideTable scale={0.9} />
    </div>

    {/* ───────── SUMMER BEACH PROPS — beach balls, sunglasses, cocktail ─────────
        Scattered across the sand to give a vacation/Summer Beach vibe.
        The cocktail sits on a small "sand table" next to the lounger;
        sunglasses lie on the sand nearby; beach balls roll across the dune. */}

    {/* Sunglasses removed per user request. */}

    {/* ───────── BEACH BALLS — resting UNDER palm trees (at trunk bases) ───────── */}
    {/* Red ball at the base of the far-left palm */}
    <div
      className="cutout anim-float"
      style={{
        position: "absolute",
        left: "7.5%",
        bottom: "21%",
        zIndex: 59,
        pointerEvents: "none",
        animationDuration: "4.5s",
      }}
    >
      <BeachBall scale={1.1} color="#e84a3a" />
    </div>
    {/* Blue ball under the mid-beach lone palm */}
    <div
      className="cutout anim-float"
      style={{
        position: "absolute",
        left: "55%",
        bottom: "20.5%",
        zIndex: 59,
        pointerEvents: "none",
        animationDuration: "5s",
        animationDelay: "0.7s",
      }}
    >
      <BeachBall scale={0.85} color="#3a8acc" />
    </div>
    {/* Yellow ball at the base of the right palm cluster */}
    <div
      className="cutout anim-float"
      style={{
        position: "absolute",
        right: "14%",
        bottom: "21%",
        zIndex: 59,
        pointerEvents: "none",
        animationDuration: "4.8s",
        animationDelay: "1.2s",
      }}
    >
      <BeachBall scale={1.0} color="#f0c040" />
    </div>

    {/* ───────── GROUND COCONUTS — two husked coconuts at each palm-trunk base ───────── */}
    <div
      className="cutout"
      data-comment-anchor="c532e26b7b-path-486-9"
      style={{
        position: "absolute",
        left: "11.5%",
        bottom: "20.5%",
        zIndex: 60,
        pointerEvents: "none",
      }}
    >
      <GroundCoconut scale={1.2} />
    </div>
  </React.Fragment>
);

export { GoodbyeScenePart1 };
