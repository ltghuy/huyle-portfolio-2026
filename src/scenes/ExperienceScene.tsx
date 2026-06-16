"use client";
import React from "react";
import { AquaticPlantStrip, BaNaHillsCastle, BambooRaft, BigCanopyTree, BigRock, Bird, CableCarSystem, Cloud, ColorHeader, DuckPair, FishSchool, GoldenBridge, Ground, HaLongBay, HangingVine, Kite, Lantern, Lotus, StickyNote, SunWheel, WaterRipple, WaterSplash, Waterfall, WaveLine } from "@/components/elements";

/* ═══════════════════════════════════════════
   SCENE 4 — Đà Nẵng (Experience)
   WATER scene with Golden Bridge, Hạ Long Bay
   ═══════════════════════════════════════════ */
const experiences = [
{ title: 'Frontend Engineer', company: 'Naver Vietnam', period: 'Nov 2025 — Present',
  desc: 'Naver Care — AI symptom checker. Led V2 redesign. Lifted discovery +40%.' },
{ title: 'FE Lead', company: 'PTN Global', period: 'Feb 2024 — Nov 2025',
  desc: 'InjuryEx — Legal-tech. Bootstrapped architecture, led frontend team.' },
{ title: 'Frontend Engineer', company: 'PTN Global', period: 'Apr 2023 — Feb 2024',
  desc: 'Australian Epilepsy Project — Medical imaging with OHIF.' },
{ title: 'Frontend Engineer', company: 'Skyblaze Studios', period: 'Jan 2022 — Mar 2023',
  desc: 'ETech — Enterprise events. React Native + WebSocket.' }];


const ExperienceScene = () =>
<section className="scene" style={{ width: '240vw' }} data-scene="experience" data-vehicle="boat" data-screen-label="04 — Experience">
    <Ground type="river" />

    {/* Waves */}
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: '37%', zIndex: 11, overflow: 'hidden' }}>
      <div style={{ display: 'flex' }}>{Array.from({ length: 26 }).map((_, i) => <WaveLine key={i} width={200} style={{ flexShrink: 0, opacity: 0.4 }} />)}</div>
    </div>

    {/* Animated water ripples scattered on surface */}
    {([['8%', '34%', 0, 1], ['18%', '36%', 1.8, 1.2], ['32%', '34.5%', 0.6, 0.9],
  ['44%', '36%', 2.4, 1.1], ['56%', '34%', 1, 1], ['66%', '35.5%', 0.3, 1.3],
  ['78%', '34%', 1.6, 0.9], ['86%', '36%', 2.1, 1.1], ['94%', '34.5%', 0.8, 1]] as const).map(([l, b, d, sc], i) =>
  <div key={i} style={{ position: 'absolute', left: l, bottom: b, zIndex: 12, pointerEvents: 'none' }}>
        <WaterRipple scale={sc} delay={d} />
      </div>
  )}

    {/* Header */}
    <div style={{ position: 'absolute', left: '1.5%', top: '2%', zIndex: 20 }}>
      <StickyNote color="note-blue" rotation={-2} style={{ width: 220, textAlign: 'center' }}>
        <ColorHeader text="Experience" />
      </StickyNote>
    </div>

    {/* === SUN WHEEL Đà Nẵng — BACKGROUND layer (zIndex 2): covered by water surface AND Golden Bridge === */}
    <div className="cutout" style={{ position: 'absolute', left: '0%', bottom: '25%', zIndex: 2, opacity: 0.82, filter: 'drop-shadow(0 0 14px rgba(255,200,80,0.45))' }}>
      <SunWheel scale={1.6} />
    </div>

    {/* === BÀ NÀ HILLS CASTLE — background behind Golden Bridge, same layer as SunWheel === */}
    <div className="cutout" style={{ position: 'absolute', left: '7%', bottom: '25%', zIndex: 2, opacity: 0.78 }}>
      <BaNaHillsCastle scale={1.5} />
    </div>

    {/* Golden Bridge — stretched horizontally to extend toward the waterfall */}
    <div className="cutout" style={{ position: 'absolute', left: '5%', bottom: '24%', zIndex: 13, transform: 'scaleX(1.8)', transformOrigin: 'left bottom' }}>
      <GoldenBridge scale={2.4} data-comment-anchor="9333ad830c-path-343-7" />
    </div>

    {/* === CABLE CAR SYSTEM with integrated water pillars (3 pillars + 2 cable spans) === */}
    {/* Cable 1: Pillar A → Pillar B (junction) */}
    <div style={{ position: 'absolute', left: '14%', bottom: '30%', zIndex: 5, pointerEvents: 'none', width: '26%' }}>
      <CableCarSystem scale={1} tallPillars={true} pillarBottom={400} />
    </div>
    {/* Cable 2: Pillar B → Pillar C */}
    <div style={{ position: 'absolute', left: '37%', bottom: '30%', zIndex: 5, pointerEvents: 'none', width: '27%' }}>
      <CableCarSystem scale={1} tallPillars={true} pillarBottom={400} />
    </div>

    {/* Duck pair swimming under the Golden Bridge */}
    <div className="cutout" style={{ position: 'absolute', left: '11%', bottom: '33%', zIndex: 14 }}>
      <DuckPair scale={1.3} />
    </div>

    {/* Hạ Long Bay — on water (right side of Experience scene) */}
    <div className="cutout" style={{ position: 'absolute', right: '3%', bottom: '25%', zIndex: 12 }}>
      <HaLongBay scale={2.8} />
    </div>

    {/* === BACKGROUND ENRICHMENT — waterfall, ancient trees, aquatic plants === */}
    {/* Distant forest backdrop removed — to prevent covering Golden Bridge */}

    {/* Mountain backdrop fully removed — keeping only Golden Bridge + cable cars */}

    {/* Waterfall (between Golden Bridge and Hạ Long Bay) — back of the scene */}
    <div className="cutout" style={{ position: 'absolute', left: '38%', bottom: '38%', zIndex: 6, opacity: 0.95 }}>
      <Waterfall scale={1.6} />
    </div>
    {/* Big rocks at base of waterfall */}
    <div className="cutout" style={{ position: 'absolute', left: '36%', bottom: '35%', zIndex: 12 }}>
      <BigRock scale={1.2} variant={0} />
    </div>
    <div className="cutout" style={{ position: 'absolute', left: '46%', bottom: '34.5%', zIndex: 12 }}>
      <BigRock scale={1.5} variant={1} />
    </div>
    <div className="cutout" style={{ position: 'absolute', left: '42%', bottom: '34%', zIndex: 13 }}>
      <BigRock scale={1} variant={2} />
    </div>
    {/* Water splash at base */}
    <div style={{ position: 'absolute', left: '40%', bottom: '36%', zIndex: 13, pointerEvents: 'none' }}>
      <div className="anim-pulse" style={{ animationDuration: '1.5s' }}>
        <WaterSplash scale={1.2} />
      </div>
    </div>

    {/* === BIG CANOPY ANCIENT TREES (đại thụ) flanking the waterfall === */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '30%', bottom: '34%', zIndex: 7, animationDuration: '8s' }}>
      <BigCanopyTree scale={1.8} />
    </div>
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '52%', bottom: '34%', zIndex: 7, animationDelay: '1.2s', animationDuration: '8.5s' }}>
      <BigCanopyTree scale={1.7} />
    </div>
    {/* Hanging vines from trees */}
    <div className="anim-sway" style={{ position: 'absolute', left: '33%', bottom: '46%', zIndex: 8, transformOrigin: 'top center', animationDelay: '0.5s', animationDuration: '5s' }}>
      <HangingVine scale={1} length={130} />
    </div>
    <div className="anim-sway" style={{ position: 'absolute', left: '55%', bottom: '46%', zIndex: 8, transformOrigin: 'top center', animationDelay: '1.4s', animationDuration: '5.5s' }}>
      <HangingVine scale={0.9} length={110} />
    </div>

    {/* === INTENSE WATER SPLASH FX at waterfall base — foam, spray, mist === */}
    {/* Main central splash burst */}
    <div style={{ position: 'absolute', left: '40%', bottom: '35%', zIndex: 13, pointerEvents: 'none' }}>
      <div className="anim-pulse" style={{ animationDuration: '1.2s' }}>
        <WaterSplash scale={1.8} />
      </div>
    </div>
    {/* Side splashes — left */}
    <div style={{ position: 'absolute', left: '36%', bottom: '34%', zIndex: 13, pointerEvents: 'none' }}>
      <div className="anim-pulse" style={{ animationDuration: '1.5s', animationDelay: '0.3s' }}>
        <WaterSplash scale={1.3} />
      </div>
    </div>
    {/* Side splashes — right */}
    <div style={{ position: 'absolute', left: '48%', bottom: '34.5%', zIndex: 13, pointerEvents: 'none' }}>
      <div className="anim-pulse" style={{ animationDuration: '1.4s', animationDelay: '0.6s' }}>
        <WaterSplash scale={1.4} />
      </div>
    </div>
    {/* Smaller flank splashes */}
    <div style={{ position: 'absolute', left: '34%', bottom: '36%', zIndex: 13, pointerEvents: 'none' }}>
      <div className="anim-pulse" style={{ animationDuration: '1.8s', animationDelay: '0.9s' }}>
        <WaterSplash scale={0.9} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: '52%', bottom: '36%', zIndex: 13, pointerEvents: 'none' }}>
      <div className="anim-pulse" style={{ animationDuration: '1.7s', animationDelay: '0.2s' }}>
        <WaterSplash scale={1} />
      </div>
    </div>

    {/* === MIST CLOUDS rising from waterfall base === */}
    <svg style={{ position: 'absolute', left: '32%', bottom: '38%', width: 280, height: 80, zIndex: 11, pointerEvents: 'none' }} viewBox="0 0 280 80" overflow="visible">
      {/* White foam clouds rising and dissipating */}
      {[[40, 50, 14, 0], [80, 40, 18, 0.5], [130, 36, 22, 1], [180, 38, 20, 0.3], [220, 44, 16, 0.8], [250, 48, 14, 1.2]].map(([cx, cy, r, dly], i) =>
    <g key={i}>
          <ellipse cx={cx} cy={cy} rx={r} ry={r * 0.7} fill="white" opacity="0.85">
            <animate attributeName="cy" values={`${cy};${cy - 35};${cy}`} dur={`${4 + i * 0.5}s`} begin={`${dly}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0.7;0.3;0" dur={`${4 + i * 0.5}s`} begin={`${dly}s`} repeatCount="indefinite" />
            <animate attributeName="rx" values={`${r};${r * 1.6};${r * 2}`} dur={`${4 + i * 0.5}s`} begin={`${dly}s`} repeatCount="indefinite" />
          </ellipse>
        </g>
    )}
    </svg>

    {/* === FLYING WATER DROPLETS — bouncing droplets from impact === */}
    <svg style={{ position: 'absolute', left: '34%', bottom: '32%', width: 220, height: 90, zIndex: 14, pointerEvents: 'none' }} viewBox="0 0 220 90" overflow="visible">
      {[
    [50, 70, 0], [70, 76, 0.4], [90, 65, 0.2], [110, 70, 0.8],
    [130, 60, 0.5], [150, 72, 1], [170, 68, 0.3], [190, 74, 0.7]].
    map(([cx, cy, dly], i) =>
    <g key={i}>
          <ellipse cx={cx} cy={cy} rx="2.5" ry="3.5" fill="#aedaf0" stroke="#5a98c0" strokeWidth="0.6">
            <animate attributeName="cy" values={`${cy};${cy - 30};${cy + 5}`} dur="1.5s" begin={`${dly}s`} repeatCount="indefinite" />
            <animate attributeName="opacity" values="0;1;1;0" dur="1.5s" begin={`${dly}s`} repeatCount="indefinite" />
          </ellipse>
        </g>
    )}
    </svg>

    {/* === WHITE FOAM TRAIL on water surface around waterfall === */}
    <svg style={{ position: 'absolute', left: '30%', bottom: '33%', width: 320, height: 30, zIndex: 13, pointerEvents: 'none' }} viewBox="0 0 320 30" overflow="visible">
      <ellipse cx="60" cy="15" rx="40" ry="6" fill="white" opacity="0.55">
        <animate attributeName="rx" values="40;48;40" dur="3s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.5;0.7;0.5" dur="3s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="160" cy="15" rx="60" ry="8" fill="white" opacity="0.7">
        <animate attributeName="rx" values="60;70;60" dur="3.5s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.55;0.8;0.55" dur="3.5s" repeatCount="indefinite" />
      </ellipse>
      <ellipse cx="260" cy="15" rx="38" ry="6" fill="white" opacity="0.5">
        <animate attributeName="rx" values="38;46;38" dur="2.8s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.45;0.65;0.45" dur="2.8s" repeatCount="indefinite" />
      </ellipse>
    </svg>

    {/* === AQUATIC PLANTS along the river bank — lotus, lily pads, reeds === */}
    <div className="cutout-sm" style={{ position: 'absolute', left: '28%', bottom: '33%', zIndex: 13, opacity: 0.9 }}>
      <AquaticPlantStrip scale={1.3} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '58%', bottom: '33%', zIndex: 13, opacity: 0.9, transform: 'scaleX(-1)' }}>
      <AquaticPlantStrip scale={1.3} />
    </div>

    {/* === BAMBOO RAFT (Bè tre) drifting in the bay between karsts === */}
    <div className="anim-rock" style={{ position: 'absolute', right: '20%', bottom: '32%', zIndex: 13, animationDuration: '4s' }}>
      <BambooRaft scale={1.4} />
    </div>

    {/* Two Vietnamese kites — strings anchored to Hạ Long Bay karsts */}
    <div data-parallax="0.05" style={{ position: 'absolute', left: '42%', top: '3%', zIndex: 7 }}>
      <div className="anim-float-slow" style={{ animationDuration: '4s' }}>
        <Kite scale={1.4} color="#c83a2a" stringLength={420} stringAngle={42} />
      </div>
    </div>
    <div data-parallax="0.05" style={{ position: 'absolute', left: '58%', top: '9%', zIndex: 7 }}>
      <div className="anim-float" style={{ animationDuration: '3.5s', animationDelay: '0.7s' }}>
        <Kite scale={1.2} color="#2d8a4e" stringLength={380} stringAngle={40} />
      </div>
    </div>
    {/* White clouds near dragon (not over it) */}
    <div data-parallax="0.12" style={{ position: 'absolute', left: '20%', top: '11%' }}>
      <div className="cutout anim-float" style={{ animationDelay: '0.3s' }}><Cloud scale={1.2} /></div>
    </div>
    <div data-parallax="0.12" style={{ position: 'absolute', left: '55%', top: '10%' }}>
      <div className="cutout anim-float" style={{ animationDelay: '0.9s' }}><Cloud scale={1.1} /></div>
    </div>

    {/* Experience cards */}
    {experiences.map((exp, i) =>
  <div key={i} style={{ position: 'absolute', left: `${5 + i * 22}%`, top: `${i % 2 === 0 ? 20 : 13}%`, zIndex: 20 }}>
        <div className="exp-card torn-paper" style={{ width: 240, transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 1.5}deg)` }}>
          <div className="tape"></div>
          <h4>{exp.title}</h4>
          <div className="exp-company">{exp.company}</div>
          <div className="exp-period hw">{exp.period}</div>
          <div className="exp-desc hw">{exp.desc}</div>
        </div>
        <div className="cutout anim-lantern" style={{ position: 'absolute', top: '-55px', left: '50%', transform: 'translateX(-50%)', animationDelay: `${i * 0.4}s` }}>
          <Lantern scale={1.2} color={i % 2 === 0 ? '#c83030' : '#daa520'} />
        </div>
      </div>
  )}

    {/* Sampan boats — 2 pointed-tip */}
    {/* Lotus pond between Hạ Long Bay karst rocks — lotus + lily pads */}
    <div className="cutout" style={{ position: 'absolute', right: '12%', bottom: '30.5%', zIndex: 14 }}>
      <Lotus scale={2.2} />
    </div>
    <div className="cutout" style={{ position: 'absolute', right: '18%', bottom: '29.5%', zIndex: 14 }}>
      <Lotus scale={1.8} />
    </div>
    <div className="cutout" style={{ position: 'absolute', right: '24%', bottom: '30%', zIndex: 14 }}>
      <Lotus scale={2} />
    </div>
    {/* Lily pads on water surface — leaves rising above water */}
    <svg className="cutout" style={{ position: 'absolute', right: '10%', bottom: '30%', zIndex: 13, width: 80, height: 50 }} viewBox="0 0 80 50" overflow="visible">
      <ellipse cx="14" cy="42" rx="14" ry="5" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="2" />
      <path d="M14,42 L8,38" stroke="#2a5a1a" strokeWidth="1.2" />
      <ellipse cx="40" cy="38" rx="18" ry="5" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="2" />
      <path d="M40,38 L38,32" stroke="#2a5a1a" strokeWidth="1.2" />
      {/* Tall lotus leaf rising up */}
      <ellipse cx="30" cy="10" rx="9" ry="14" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="2" />
      <path d="M30,24 L30,42" stroke="#3a7a2a" strokeWidth="2.5" />
      <path d="M30,18 L25,12 M30,18 L35,12 M30,12 L30,8" stroke="#2a5a1a" strokeWidth="0.6" />
    </svg>
    <svg className="cutout" style={{ position: 'absolute', right: '22%', bottom: '32%', zIndex: 13, width: 70, height: 55 }} viewBox="0 0 70 55" overflow="visible">
      <ellipse cx="20" cy="47" rx="16" ry="5" fill="#5a9a48" stroke="#2a5a1a" strokeWidth="2" />
      {/* Tall lotus leaf */}
      <ellipse cx="38" cy="14" rx="10" ry="15" fill="#4a8a3a" stroke="#2a5a1a" strokeWidth="2" />
      <path d="M38,28 L38,47" stroke="#3a7a2a" strokeWidth="2.5" />
      <path d="M38,20 L33,14 M38,20 L43,14" stroke="#2a5a1a" strokeWidth="0.6" />
    </svg>

    {/* (Standalone cargo ghe removed) */}

    {/* Lotus on water */}
    <div className="cutout" style={{ position: 'absolute', left: '40%', bottom: '31%', zIndex: 12 }}>
      <Lotus scale={1.8} />
    </div>
    <div className="cutout" style={{ position: 'absolute', left: '62%', bottom: '31.5%', zIndex: 12 }}>
      <Lotus scale={1.4} />
    </div>

    {/* Fish school near waterfall — swimming in deeper water (above ground planks) */}
    <div style={{ position: 'absolute', left: '34%', bottom: '28%', zIndex: 11 }}>
      <FishSchool scale={1.3} direction="right" />
    </div>
    <div style={{ position: 'absolute', left: '52%', bottom: '30%', zIndex: 11 }}>
      <FishSchool scale={1.1} direction="left" />
    </div>

    {/* Sky clouds */}
    <div data-parallax="0.2" style={{ position: 'absolute', right: '8%', top: '3%' }}>
      <div className="cutout anim-float-slow"><Cloud scale={2} /></div>
    </div>

    {/* Birds */}
    <div data-parallax="0.18" style={{ position: 'absolute', left: '48%', top: '7%' }}>
      <div className="anim-float" style={{ animationDelay: '0.6s' }}><Bird scale={2} /></div>
    </div>
    <div data-parallax="0.18" style={{ position: 'absolute', left: '65%', top: '9%' }}>
      <div className="anim-float" style={{ animationDelay: '1.3s' }}><Bird scale={1.5} /></div>
    </div>
  </section>;

export { ExperienceScene };
