"use client";
import React from "react";
import { ColorHeader, Ground, Lantern, MountainRange, Star, StickyNote, ThienMuPagoda } from "@/components/elements";
import { CauChuaHoiAn, HoaDangLantern, HoiAnRowBoat, HoiAnSilhouetteTree, HoiAnTown, UnderwaterPlant } from "@/components/hoian";

/* ═══════════════════════════════════════════
   SCENE 5 — Sài Gòn / Night (Highlights)
   LAND: Lanterns, mai tree, broad trees, bamboo
   NO lotus (not water)
   ═══════════════════════════════════════════ */
const highlights = [
{ icon: '📈', text: 'Lifted symptom-discovery success rate by ~40%' },
{ icon: '🎨', text: 'Led V2 redesign of Naver Healthcare design system — adopted org-wide' },
{ icon: '⚡', text: '30–40% faster shipping with AI-augmented workflows' },
{ icon: '🛠️', text: 'Built VSCode extensions + dev-productivity tools' },
{ icon: '🏅', text: 'Professional Scrum Master™ I (PSM I) certified' }];


const HighlightsScene = () =>
<section className="scene" style={{ width: '170vw' }} data-scene="highlights" data-vehicle="boat" data-screen-label="05 — Highlights">
    {/* === NIGHT OVERLAY — dark blue dimming the notebook background to evening === */}
    <div className="night-overlay"></div>

    <Ground type="hoian-river" />

    {/* Animated water-flow ripples drifting across the river surface */}
    <div className="river-flow"></div>

    {/* MOON removed — replaced by global dynamic celestial element that follows the character (see <Celestial /> in <App />). */}

    {/* Mountain backdrop */}
    <div data-parallax="0.08" style={{ position: 'absolute', left: '18%', bottom: '36%', zIndex: 5 }}>
      <div className="cutout-sm" style={{ opacity: 0.6 }}><MountainRange scale={1.5} /></div>
    </div>

    {/* Header */}
    <div style={{ position: 'absolute', left: '3%', top: '3%', zIndex: 20 }}>
      <StickyNote color="note-red" rotation={-2.5} style={{ width: 200, textAlign: 'center' }}>
        <ColorHeader text="Highlights" />
      </StickyNote>
    </div>

    {/* Highlight cards — rendered as torn-paper sticky notes to match the
    Experience section's visual treatment. Laid out in a calm zigzag band
    along the TOP of the scene with a wider 20% stride so each card stands
    on its own — no overlapping bubbles. */}
    {highlights.map((h, i) =>
  <div key={i} style={{ position: 'absolute', left: `${4 + i * 20}%`, top: `${i % 2 === 0 ? 14 : 24}%`, zIndex: 20 }}>
        <div className="exp-card torn-paper" style={{ width: 240, transform: `rotate(${(i % 2 === 0 ? -1 : 1) * 1.5}deg)` }}>
          <div className="tape"></div>
          <div style={{ fontSize: 32, marginBottom: 4, lineHeight: 1 }}>{h.icon}</div>
          <div className="hw" style={{ fontSize: 21, lineHeight: 1.45, color: '#2a2520' }}>{h.text}</div>
        </div>
      </div>
  )}

    {/* Lantern rows — pared from 8 to 5 spaced lanterns so the warm dots feel intentional
    rather than crowded. They tuck into the gaps between the highlight cards' two
    y-bands rather than fighting them. */}
    {([['10%', '1%', '#c83030', 2.0], ['30%', '0.5%', '#daa520', 1.7],
  ['50%', '1.5%', '#e88030', 1.9], ['72%', '0.5%', '#daa520', 1.8],
  ['90%', '1%', '#c83030', 1.6]] as const).map(([l, t, c, sc], i) =>
  <div key={i} className="cutout anim-lantern lantern-blink" style={{ position: 'absolute', left: l, top: t, zIndex: 5, animationDelay: `${i * 0.3}s, ${i * 0.2}s`, '--blink-delay': `${i * 0.2}s` }}>
        <Lantern scale={sc} color={c} />
      </div>
  )}

    {/* Stars — 4 instead of 6, only the bigger glints. */}
    {[['14%', '5%'], ['38%', '3%'], ['62%', '7%'], ['86%', '4%']].map(([l, t], i) =>
  <div key={i} data-parallax={0.06 + i * 0.03} style={{ position: 'absolute', left: l, top: t }}>
        <div className="cutout-sm anim-pulse" style={{ animationDelay: `${i * 0.5}s` }}><Star scale={1.8 + i % 2 * 0.4} /></div>
      </div>
  )}

    {/* === EVERYTHING IS RIVER in this scene — pagodas float on water with reflection rings, no land/trees/hills === */}

    {/* Reusable water reflection base — placed under each landmark to suggest it stands on a pier/island in the river */}
    {/* Chùa Thiên Mụ — left side, floats on river */}
    <div style={{ position: 'absolute', left: '6%', bottom: '32%', zIndex: 9 }}>
      <svg viewBox="0 0 260 60" overflow="visible" style={{ width: 260, height: 60, position: 'absolute', left: 0, bottom: -18, pointerEvents: 'none' }}>
        {/* Warm reflection halo on water */}
        <ellipse cx="130" cy="38" rx="118" ry="14" fill="rgba(255, 180, 80, 0.10)" />
        <ellipse cx="130" cy="38" rx="100" ry="9" fill="rgba(255, 200, 100, 0.08)" />
        {/* Ripple rings */}
        <ellipse cx="130" cy="38" rx="110" ry="11" fill="none" stroke="#daa520" strokeWidth="0.6" opacity="0.35" />
        <ellipse cx="130" cy="42" rx="118" ry="10" fill="none" stroke="#c87830" strokeWidth="0.5" opacity="0.25" />
        <ellipse cx="130" cy="46" rx="124" ry="9" fill="none" stroke="#e89040" strokeWidth="0.4" opacity="0.2" />
      </svg>
      <div className="cutout" style={{ position: 'relative', zIndex: 1 }}><ThienMuPagoda scale={2.4} data-comment-anchor="4017179072-rect-2055-13" /></div>
    </div>
    {/* Chùa Một Cột removed — keeping only Thên Mụ (left) and Hội An town (right) so
    the middle of the river stays open for the bridge silhouette and silhouette tree. */}
    {/* Hội An town — right side, sits on river quay-line (no green hill) */}
    <div style={{ position: 'absolute', right: '0%', bottom: '32%', zIndex: 9 }}>
      <svg viewBox="0 0 300 60" overflow="visible" style={{ width: 300, height: 60, position: 'absolute', left: 0, bottom: -18, pointerEvents: 'none' }}>
        <ellipse cx="150" cy="38" rx="140" ry="14" fill="rgba(255, 180, 80, 0.10)" />
        <ellipse cx="150" cy="38" rx="120" ry="9" fill="rgba(255, 200, 100, 0.08)" />
        <ellipse cx="150" cy="38" rx="135" ry="12" fill="none" stroke="#daa520" strokeWidth="0.6" opacity="0.35" />
        <ellipse cx="150" cy="42" rx="142" ry="11" fill="none" stroke="#c87830" strokeWidth="0.5" opacity="0.25" />
        <ellipse cx="150" cy="46" rx="148" ry="10" fill="none" stroke="#e89040" strokeWidth="0.4" opacity="0.2" />
      </svg>
      <div className="cutout" style={{ position: 'relative', zIndex: 1 }}><HoiAnTown scale={2.8} data-comment-anchor="f287453fd5-ellipse-593-11" /></div>
    </div>

    {/* Silhouette dry tree — right of Chùa Một Cột, branches lean RIGHT (away from Chùa Cầu on the left).
    Trunk emerges from water at ~28% bottom and crown rises above the bridge; twigs reach toward HoiAnTown. */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '44%', bottom: '28%', zIndex: 8, pointerEvents: 'none', transformOrigin: 'bottom left' }}>
      <HoiAnSilhouetteTree scale={1.8} />
    </div>

    {/* === SAKURA GROVE — two extra blossom trees flanking the centerpiece tree, sized down
    and slightly faded so they recede into the background. Together with the central
    tree they form a soft "anh đào" grove that picks up the Japanese-romantic register
    the user asked for, without overpowering Chùa Cầu or the Hội An town. === */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '20%', bottom: '30%', zIndex: 7, pointerEvents: 'none', opacity: 0.85, transformOrigin: 'bottom center', animationDelay: '1.2s', animationDuration: '5.5s' }}>
      <HoiAnSilhouetteTree scale={1.0} />
    </div>
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '72%', bottom: '30%', zIndex: 7, pointerEvents: 'none', opacity: 0.92, transformOrigin: 'bottom right', animationDelay: '0.6s', animationDuration: '4.8s' }}>
      <HoiAnSilhouetteTree scale={1.15} />
    </div>

    {/* === CẦU CHÙA HỘI AN BRIDGE — spans the river directly. Wrapped in a pulsing warm glow to mimic flickering lantern light from inside the pavilion. === */}
      <div data-bridge-arch="true" style={{ position: 'absolute', left: '7%', bottom: '26%', zIndex: 11, transform: 'scaleX(1.6)', transformOrigin: 'left bottom', pointerEvents: 'none' }}>
      <div className="cutout"><CauChuaHoiAn scale={2.8} /></div>
    </div>

    {/* === BRIDGE WATER REFLECTION — replaces the rock outcrop that previously covered
    the four bridge piers. A single soft warm halo under the bridge anchors it to
    the river surface (so it doesn't read as floating) without competing visually
    with Chùa Cầu, the pagodas, or the blossom trees. === */}
    <svg viewBox="0 0 600 80" overflow="visible" preserveAspectRatio="none"
  style={{ position: 'absolute', left: '8%', bottom: '20%', width: '52%', height: 80, zIndex: 12, pointerEvents: 'none' }}>
      <ellipse cx="300" cy="40" rx="280" ry="22" fill="rgba(255, 180, 80, 0.10)" />
      <ellipse cx="300" cy="40" rx="240" ry="14" fill="rgba(255, 210, 120, 0.08)" />
      <ellipse cx="300" cy="40" rx="270" ry="18" fill="none" stroke="#daa520" strokeWidth="0.7" opacity="0.32" />
      <ellipse cx="300" cy="46" rx="285" ry="15" fill="none" stroke="#c87830" strokeWidth="0.5" opacity="0.22" />
      <ellipse cx="300" cy="52" rx="295" ry="12" fill="none" stroke="#e89040" strokeWidth="0.4" opacity="0.18" />
    </svg>

    {/* === Decorative trees + nhà rông removed — section is entirely river, no land features === */}

    {/* === SAKURA PETAL DRIFT — a thin layer of pink petals slowly falling across the
    scene. Each petal uses the `sakura-drift` keyframe (vn-styles.css) for a long,
    diagonal trajectory with gentle rotation. Numbers are kept modest (10) so the
    air feels populated by stray petals rather than a snowstorm. === */}
    {[
  ['8%', '90%', '0s', '14s', '#f7c4d4'],
  ['18%', '82%', '3s', '17s', '#fadbe5'],
  ['28%', '88%', '6s', '15s', '#f1a8c0'],
  ['38%', '78%', '1s', '16s', '#f7c4d4'],
  ['48%', '92%', '4s', '18s', '#fadbe5'],
  ['58%', '84%', '7s', '15s', '#f1a8c0'],
  ['66%', '88%', '2s', '17s', '#f7c4d4'],
  ['76%', '80%', '5s', '16s', '#fadbe5'],
  ['86%', '92%', '8s', '18s', '#f1a8c0'],
  ['94%', '82%', '10s', '15s', '#f7c4d4']].
  map(([l, t, delay, dur, c], i) =>
  <span key={`sk${i}`} className="sakura-petal" style={{ left: l, top: t, animationDelay: delay, animationDuration: dur, '--petal-color': c }} />
  )}

    {/* === MOONLIT MIST — a low translucent band hugging the water surface so the river
    dissolves into the lanterns above it. Soft pink-warm tint, very low opacity,
    sits between the underwater plants and the row boats. === */}
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: '18%', height: 90, zIndex: 15, pointerEvents: 'none',
    background: 'linear-gradient(180deg, rgba(255,220,232,0) 0%, rgba(255,210,225,0.10) 45%, rgba(255,200,220,0.16) 70%, rgba(255,200,220,0) 100%)',
    filter: 'blur(8px)' }}></div>

    {/* ═══════════════════════════════════════
    FIREFLIES — reduced from 35 to 14 carefully placed dots. Three loose clusters
    (sky, mid-air near the lanterns, low over the water) give the romantic feel
    without the static-noise look of a wide scatter.
    ═══════════════════════════════════════ */}
    {[
  // High sky
  ['12%', '82%', '0.0s', '0.5s'], ['38%', '78%', '1.4s', '1.2s'],
  ['64%', '84%', '0.7s', '0.3s'], ['88%', '76%', '2.1s', '0.9s'],
  // Mid — around the bridge / pagoda crowns
  ['22%', '54%', '1.5s', '0.7s'], ['46%', '58%', '0.5s', '1.3s'],
  ['70%', '52%', '2.0s', '0.4s'], ['92%', '56%', '0.8s', '1.6s'],
  // Low — skimming the water surface
  ['16%', '20%', '0.3s', '0.9s'], ['34%', '24%', '1.6s', '1.3s'],
  ['50%', '16%', '0.9s', '0.5s'], ['68%', '22%', '2.0s', '1.1s'],
  ['82%', '18%', '1.1s', '0.7s'], ['94%', '24%', '0.5s', '1.6s']].
  map(([l, b, bd, dd], i) =>
  <span key={`ff${i}`} className="firefly"
  style={{ left: l, bottom: b, animationDelay: `${bd}, ${dd}` }} />
  )}

    {/* ═══════════════════════════════════════
    UNDERWATER PLANTS — 5 evenly-spaced tufts (down from 10) so the river bed reads
    as a calm silhouette line rather than a busy weed bed.
    ═══════════════════════════════════════ */}
    {([
  ['8%', 0, 1.6], ['28%', 1, 1.5], ['48%', 2, 1.7],
  ['68%', 1, 1.5], ['88%', 0, 1.6]] as const).
  map(([l, v, sc], i) =>
  <div key={`up${i}`} style={{ position: 'absolute', left: l, bottom: '12%', zIndex: 13, pointerEvents: 'none' }}>
        <div className="cutout-sm anim-sway" style={{ animationDelay: `${i * 0.4}s` }}>
          <UnderwaterPlant scale={sc} variant={v} />
        </div>
      </div>
  )}

    {/* ═══════════════════════════════════════
    ROW BOATS — trimmed from 5 to 3 Hội An ghe drifting back & forth so the river
    feels populated but not crowded. Each container uses bottom positioning + inner div
    pinned to bottom:0 so the boat sits AT the given water-level percentage.
    ═══════════════════════════════════════ */}
    {[
  { bottom: '14%', lane: 'boat-lane-1', color: 'orange', delay: '0s' },
  { bottom: '9%', lane: 'boat-lane-3', color: 'red', delay: '1.1s' },
  { bottom: '4%', lane: 'boat-lane-5', color: 'teal', delay: '0.5s' }].
  map((b, i) =>
  <div key={`boat${i}`} style={{ position: 'absolute', left: 0, right: 0, bottom: b.bottom, zIndex: 16, pointerEvents: 'none', overflow: 'hidden', height: '140px' }}>
        <div className={b.lane} style={{ position: 'absolute', bottom: 0 }}>
          {/* Boats now sail straight — boat-rock removed so they don't bob up/down. */}
          <div className="cutout">
            <HoiAnRowBoat scale={1.18} color={b.color} />
          </div>
        </div>
      </div>
  )}

    {/* ═══════════════════════════════════════
    HOA ĐĂNG FESTIVAL — corner of Hội An night river
    Floating paper lanterns drift downstream across the dark
    foreground water (the "empty brown band" below the river).
    ═══════════════════════════════════════ */}
    <div className="hoadang-row-clip">
      {/* Subtle ripple lines on the water surface */}
      <svg viewBox="0 0 1000 380" preserveAspectRatio="none" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', opacity: 0.3, pointerEvents: 'none' }}>
        <path d="M0,60 Q200,52 400,62 T800,58 T1000,64" fill="none" stroke="#daa520" strokeWidth="0.8" opacity="0.4" />
        <path d="M0,140 Q250,132 500,142 T900,136 T1000,140" fill="none" stroke="#c87830" strokeWidth="0.7" opacity="0.35" />
        <path d="M0,220 Q300,212 600,222 T1000,218" fill="none" stroke="#e89040" strokeWidth="0.6" opacity="0.3" />
        <path d="M0,300 Q200,292 500,302 T1000,296" fill="none" stroke="#daa520" strokeWidth="0.5" opacity="0.28" />
        <path d="M0,350 Q280,344 560,352 T1000,348" fill="none" stroke="#c87830" strokeWidth="0.4" opacity="0.25" />
      </svg>

      {/* 6 hoa đăng drifting in staggered lanes (down from 10 — fewer paper lanterns
      on the water keeps each one feeling like a wish rather than a swarm). */}
      <div className="hoadang-lane hoadang-lane-1">
        <div className="hoadang-bob lantern-blink" style={{ '--blink-delay': '0.0s' }}>
          <HoaDangLantern scale={1.8} color="#daa520" />
        </div>
      </div>
      <div className="hoadang-lane hoadang-lane-3">
        <div className="hoadang-bob lantern-blink" style={{ '--blink-delay': '0.8s' }}>
          <HoaDangLantern scale={2.2} color="#e85a30" />
        </div>
      </div>
      <div className="hoadang-lane hoadang-lane-5">
        <div className="hoadang-bob lantern-blink" style={{ '--blink-delay': '0.2s' }}>
          <HoaDangLantern scale={2.5} color="#f0a8c0" />
        </div>
      </div>
      <div className="hoadang-lane hoadang-lane-7">
        <div className="hoadang-bob lantern-blink" style={{ '--blink-delay': '0.6s' }}>
          <HoaDangLantern scale={2.8} color="#c83030" />
        </div>
      </div>
      <div className="hoadang-lane hoadang-lane-9">
        <div className="hoadang-bob lantern-blink" style={{ '--blink-delay': '0.9s' }}>
          <HoaDangLantern scale={2.2} color="#daa520" />
        </div>
      </div>
      <div className="hoadang-lane hoadang-lane-6">
        <div className="hoadang-bob lantern-blink" style={{ '--blink-delay': '1.0s' }}>
          <HoaDangLantern scale={1.9} color="#e89030" />
        </div>
      </div>
    </div>
  </section>;

export { HighlightsScene };
