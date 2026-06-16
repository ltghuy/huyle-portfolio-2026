"use client";
import React, { useState, useEffect, useRef, useCallback } from "react";
import { HeroScene, AboutScene, SkillsScene, ExperienceScene, HighlightsScene } from "@/scenes";
import { CharOnBike, CharOnBoat, CharWalking, IrrawaddyDolphin, Sun, WalkingCat } from "@/components/elements";
import { GoodbyeScene } from "@/components/goodbye";

/* ═══════════════════════════════════════════
   NAVIGATION + APP — FIXED character
   ═══════════════════════════════════════════ */
const sceneLabels = ['Vinh Long', 'Can Tho', 'Saigon → Hoi An', 'Da Nang → Hue', 'Hanoi', 'See you again'];

/* ═══════════════════════════════════════════
   SCENE WINDOWING + PREFETCH
   ───────────────────────────────────────────
   Each scene is a heavy SVG subtree, so mounting all of them up front
   makes the first paint slow and janky. Instead we mount only a small
   window of scenes around the rider and PREFETCH the next one a step
   ahead, so it is fully painted off-screen before it scrolls into view
   (no pop-in). A not-yet-revealed slot renders a width-matched empty
   placeholder that carries the same data attributes — the scroll engine
   measures every [data-scene] for the seamless-loop math, so each slot
   must always occupy its exact width whether or not its content is live.
   ═══════════════════════════════════════════ */
const sceneConfig = [
  { key: 'hero', width: '200vw', scene: 'hero', vehicle: 'bike', label: '01 — Hello', className: 'scene', Component: HeroScene },
  { key: 'about', width: '180vw', scene: 'about', vehicle: 'boat', label: '02 — About', className: 'scene', Component: AboutScene },
  { key: 'skills', width: '200vw', scene: 'skills', vehicle: 'bike', label: '03 — Skills', className: 'scene scene-night', Component: SkillsScene },
  { key: 'experience', width: '240vw', scene: 'experience', vehicle: 'boat', label: '04 — Experience', className: 'scene', Component: ExperienceScene },
  { key: 'highlights', width: '170vw', scene: 'highlights', vehicle: 'boat', label: '05 — Highlights', className: 'scene', Component: HighlightsScene },
  { key: 'goodbye', width: '200vw', scene: 'goodbye', vehicle: 'bike', label: '06 — See You Again', className: 'scene', Component: GoodbyeScene }
] as const;

// Original sequence + duplicate sequence (the duplicate powers the seamless infinite loop).
const sceneSlots = [...sceneConfig, ...sceneConfig];
const totalSlots = sceneSlots.length;

type SceneMeta = (typeof sceneConfig)[number];

const SceneSlot = ({ meta, revealed }: { meta: SceneMeta; revealed: boolean }) => {
  if (revealed) return <meta.Component />;
  // Placeholder: same element type, class and fixed width as the real scene,
  // so revealing it later causes zero layout shift and keeps the loop math exact.
  return (
    <section
      className={meta.className}
      style={{ width: meta.width }}
      data-scene={meta.scene}
      data-vehicle={meta.vehicle}
      data-screen-label={meta.label}
      aria-hidden="true" />);
};


const NavDots = ({ activeIndex, onNavigate }) =>
<div className="nav-dots">
    {sceneLabels.map((name, i) =>
  <div key={name} className={`nav-dot ${i === activeIndex ? 'active' : ''}`}
  title={name} onClick={() => onNavigate(i)} style={{ position: 'relative' }}>
        <span className="nav-label">{name}</span>
      </div>
  )}
  </div>;


const App = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const celestialRef = useRef<HTMLDivElement>(null);
  // The character's transform (vehicle X-offset + bridge arch lift) is written
  // straight to this node inside the scroll rAF, rather than through React state.
  // Driving it from state re-rendered the whole scene tree on every frame of a
  // bridge crossing, which made the movement stutter.
  const charRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const [vehicle, setVehicle] = useState('bike');
  const [sceneName, setSceneName] = useState('hero');
  const [pastHoanKiem, setPastHoanKiem] = useState(false);
  const [dolphinOnWater, setDolphinOnWater] = useState(false);
  const [hint, setHint] = useState(true);

  // Prefetch window: mount the current slot, its neighbour, and the NEXT slot
  // ahead of the rider. Once a slot is revealed it stays mounted, so scrolling
  // back is instant and we never thrash heavy SVG subtrees in and out.
  const revealedRef = useRef<Set<number>>(new Set([0, 1]));
  const [revealedVersion, setRevealedVersion] = useState(0);
  // Re-measure hook for the scroll engine, invoked after newly prefetched
  // scenes mount so the cached [data-scene] references stay fresh.
  const remeasureRef = useRef<(() => void) | null>(null);

  const ensureRevealed = useCallback((slotIndex: number) => {
    if (slotIndex < 0) return;
    const want = [slotIndex];
    if (slotIndex > 0) want.push(slotIndex - 1);
    want.push((slotIndex + 1) % totalSlots); // prefetch the next section, wrapping into the loop
    let changed = false;
    for (const s of want) {
      if (!revealedRef.current.has(s)) {
        revealedRef.current.add(s);
        changed = true;
      }
    }
    if (changed) setRevealedVersion((v) => v + 1);
  }, []);

  useEffect(() => {
    const el = containerRef.current;if (!el) return;
    const h = (e) => {
      if (Math.abs(e.deltaY) > Math.abs(e.deltaX)) {
        e.preventDefault();
        el.scrollLeft += e.deltaY;
      }
    };
    el.addEventListener('wheel', h, { passive: false });
    return () => el.removeEventListener('wheel', h);
  }, []);

  useEffect(() => {
    const el = containerRef.current;if (!el) return;let raf = 0;
    // ── Perf: cache DOM lookups outside the rAF callback so we don't run
    //    three full querySelectorAll() passes on every single scroll frame.
    //    Recompute only on resize.
    let scenesArr: HTMLElement[] = [];
    let parallaxArr: { el: HTMLElement; f: number }[] = [];
    let bridgesArr: HTMLElement[] = [];
    let originalCount = 0;
    let originalWidth = 0;
    const measure = () => {
      scenesArr = Array.from(el.querySelectorAll<HTMLElement>('[data-scene]'));
      parallaxArr = Array.from(el.querySelectorAll<HTMLElement>('[data-parallax]')).map((px) => ({ el: px, f: parseFloat(px.dataset.parallax ?? '') || 0 }));
      bridgesArr = Array.from(el.querySelectorAll<HTMLElement>('[data-bridge-arch]'));
      originalCount = scenesArr.length / 2;
      originalWidth = 0;
      for (let i = 0; i < originalCount; i++) originalWidth += scenesArr[i].offsetWidth;
    };
    measure();
    // Expose measure so the prefetch effect can refresh cached node references
    // once a newly revealed scene replaces its placeholder.
    remeasureRef.current = measure;
    const onResize = () => measure();
    window.addEventListener('resize', onResize);

    // ── Perf: while the user is actively scrolling, add a body class that
    //    swaps the expensive `url(#crayon)` SVG turbulence/displacement filters
    //    on every .cutout for a cheap drop-shadow (see vn-styles.css). The
    //    crayon wobble is a static texture — invisible at speed — so dropping
    //    it during motion gives ~3-4x scroll FPS.
    let scrollEndTimer;
    const h = () => {
      if (!document.body.classList.contains('is-scrolling')) {
        document.body.classList.add('is-scrolling');
      }
      clearTimeout(scrollEndTimer);
      scrollEndTimer = setTimeout(() => document.body.classList.remove('is-scrolling'), 160);
      cancelAnimationFrame(raf);raf = requestAnimationFrame(() => {
        const sx = el.scrollLeft,vw = el.clientWidth;
        if (sx > 60) setHint(false);
        const scenes = scenesArr;
        const totalScenes = scenes.length;
        // Seamless loop: jump back when crossing into duplicate
        if (sx >= originalWidth) {
          el.scrollLeft = sx - originalWidth;
          return;
        }
        // Active scene — trigger right at the character FIGURE's viewport position
        // (wrapper left:28% + ~120px to land on the rider's body, not the sprite's left edge).
        // This way the vehicle flips the instant the rider's body crosses a scene boundary,
        // instead of waiting for the whole wide boat sprite to clear the threshold.
        const charTriggerPx = vw * 0.28 + 120;
        let acc = 0;
        let rawSlot = -1;
        let currentVehicle = 'bike';
        scenes.forEach((s, i) => {const sw = s.offsetWidth;if (sx + charTriggerPx >= acc && sx + charTriggerPx < acc + sw) {rawSlot = i;currentVehicle = s.dataset.vehicle || 'bike';setActive(i % originalCount);setVehicle(currentVehicle);setSceneName(s.dataset.scene || 'hero');}acc += sw;});
        // Prefetch the section ahead of the rider so it paints before it enters view.
        ensureRevealed(rawSlot);

        // === Dolphin land-rule check ===
        // The dolphin sprite is FIXED at viewport-left 17%, but the scenes scroll past it.
        // When we are mid-transition between Hero (land) and About (Mekong water), the 17%
        // viewport-x can still be hovering over land paddy/dirt — a fish on land. We resolve
        // which scene's track segment lives under the dolphin's viewport-x and only allow it
        // to render when that scene is a water scene (data-vehicle="boat"). This is the same
        // rule as the original visibility flag, just spatially-aware instead of character-aware.
        {
          const dolphinTrackX = sx + vw * 0.17;
          let dAcc = 0;
          let onWater = false;
          for (let i = 0; i < scenes.length; i++) {
            const sw = scenes[i].offsetWidth;
            if (dolphinTrackX >= dAcc && dolphinTrackX < dAcc + sw) {
              onWater = scenes[i].dataset.vehicle === 'boat';
              break;
            }
            dAcc += sw;
          }
          setDolphinOnWater(onWater);
        }
        // ── Perf: iterate cached parallax list rather than re-running the
        //    selector and re-parsing the dataset float on every frame.
        for (let _pi = 0; _pi < parallaxArr.length; _pi++) {
          parallaxArr[_pi].el.style.transform = `translateX(${sx * parallaxArr[_pi].f}px)`;
        }

        // === TIME-OF-DAY SKY + CELESTIAL TRACKING ===
        // Continuous time-of-day across all scenes, with smooth sun↔moon crossfades at horizon points.
        //   Sections 0+1 (Hero + About) share ONE day arc: morning → noon → afternoon.
        //   Section  2  (Skills)       — one night arc: moon rises right → zenith → sets left.
        //   Section  3  (Experience)   — one day arc: morning → noon → afternoon (within the single scene).
        //   Section  4  (Highlights)   — one night arc.
        //   Section  5  (Contact)      — final day arc that lands on a sunset palette.
        // Day arcs sweep the sun LEFT→RIGHT; night arcs sweep the moon RIGHT→LEFT so the body always
        // arrives at the next arc's starting horizon at the SAME on-screen position and size —
        // letting us crossfade sun↔moon in place instead of dipping below the horizon.
        {
          // === Sky/celestial uses the CHARACTER's content-X (not raw scroll-left),
          //     so the sky/sun match where the rider visually IS, not where the
          //     viewport's left edge points to. Without this, the sky would still
          //     read "Hội An night" for the first ~16% of the daytime Goodbye scene
          //     because the character (at viewport 28%) crosses the boundary
          //     well before the viewport's left edge does. ===
          let skyContentX = sx + charTriggerPx;
          // Wrap into the original (non-duplicate) range, matching the seamless-loop jump.
          if (skyContentX >= originalWidth) skyContentX -= originalWidth;
          let _acc = 0;
          let sceneIdxFrac = 0;
          for (let i = 0; i < originalCount; i++) {
            const sw = scenes[i].offsetWidth;
            if (skyContentX >= _acc && skyContentX < _acc + sw) {
              sceneIdxFrac = i + (skyContentX - _acc) / sw;
              break;
            }
            _acc += sw;
          }

          // --- Map sceneIdxFrac → arcProgress (each integer unit = one horizon-to-horizon arc).
          //   sceneIdxFrac 0..2  → arcProgress 0..1   (Hero+About combined day arc)
          //   sceneIdxFrac 2..3  → arcProgress 1..2   (Skills night arc)
          //   sceneIdxFrac 3..4  → arcProgress 2..3   (Experience day arc)
          //   sceneIdxFrac 4..5  → arcProgress 3..4   (Highlights night arc)
          //   sceneIdxFrac 5..6  → arcProgress 4..5   (Contact final day arc → sunset)
          const arcProgress = sceneIdxFrac <= 2 ? sceneIdxFrac / 2 : sceneIdxFrac - 1;
          const segmentIdx = Math.min(3, Math.floor(arcProgress));
          const segmentT = Math.max(0, Math.min(1, arcProgress - segmentIdx));
          const isNightArc = segmentIdx % 2 === 1; // 0,2 = day; 1,3 = night

          // --- Sky color anchors (sceneIdxFrac → palette). Sub-phases inside day arcs cover
          //     morning / noon / afternoon; night arcs lerp afternoon→night→morning across the scene.
          const SKY = {
            morning: { top: [255, 217, 176], bot: [200, 224, 255], glow: 'rgba(255,200,120,0.55)', glow2: 'rgba(255,170, 80,0.30)' },
            noon: { top: [136, 200, 240], bot: [232, 244, 255], glow: 'rgba(255,230,130,0.65)', glow2: 'rgba(255,200, 90,0.30)' },
            afternoon: { top: [248, 208, 152], bot: [188, 212, 232], glow: 'rgba(248,180, 92,0.60)', glow2: 'rgba(232,140, 60,0.32)' },
            night: { top: [26, 32, 64], bot: [10, 16, 40], glow: 'rgba(232,224,180,0.50)', glow2: 'rgba(184,176,128,0.22)' },
            hoianNight: { top: [28, 20, 44], bot: [8, 6, 16], glow: 'rgba(245,232,160,0.55)', glow2: 'rgba(200,168,100,0.28)' },
            sunset: { top: [248, 128, 96], bot: [240, 168, 200], glow: 'rgba(255,140, 80,0.65)', glow2: 'rgba(232, 96, 56,0.32)' }
          };
          const ANCHORS = [
          { at: 0.0, ph: SKY.morning },
          { at: 1.0, ph: SKY.noon },
          { at: 2.0, ph: SKY.afternoon },
          { at: 2.5, ph: SKY.night },
          { at: 3.0, ph: SKY.morning },
          { at: 3.5, ph: SKY.noon },
          { at: 4.0, ph: SKY.afternoon },
          { at: 4.5, ph: SKY.hoianNight },
          { at: 4.999, ph: SKY.hoianNight },
          { at: 5.0, ph: SKY.morning },
          { at: 5.5, ph: SKY.noon },
          { at: 6.0, ph: SKY.noon }];

          let fromA = ANCHORS[0],toA = ANCHORS[1];
          for (let i = 0; i < ANCHORS.length - 1; i++) {
            if (sceneIdxFrac >= ANCHORS[i].at && sceneIdxFrac <= ANCHORS[i + 1].at) {
              fromA = ANCHORS[i];toA = ANCHORS[i + 1];break;
            }
          }
          if (sceneIdxFrac > ANCHORS[ANCHORS.length - 1].at) {
            fromA = toA = ANCHORS[ANCHORS.length - 1];
          }
          const span = toA.at - fromA.at;
          let tSky = span > 0 ? (sceneIdxFrac - fromA.at) / span : 0;
          if (tSky < 0) tSky = 0;if (tSky > 1) tSky = 1;
          const eased = tSky < 0.5 ? 2 * tSky * tSky : 1 - Math.pow(-2 * tSky + 2, 2) / 2;

          const lerp = (a, b, k) => Math.round(a + (b - a) * k);
          const lerpRGB = (a, b, k) => `rgb(${lerp(a[0], b[0], k)}, ${lerp(a[1], b[1], k)}, ${lerp(a[2], b[2], k)})`;
          const skyTop = lerpRGB(fromA.ph.top, toA.ph.top, eased);
          const skyBot = lerpRGB(fromA.ph.bot, toA.ph.bot, eased);
          document.body.style.setProperty('--sky-top', skyTop);
          document.body.style.setProperty('--sky-bot', skyBot);

          const cel = celestialRef.current;
          if (cel) {
            // === Continuous clockwise orbit around a fixed centre ===
            // Replaces the previous "per-segment rise-and-bounce" arc whose direction flipped
            // between day arcs (L→R) and night arcs (R→L), causing the body to JUMP backwards
            // at every segment boundary. Now the body traces a single CW ellipse around a fixed
            // centre: as scroll advances, θ advances monotonically — no reversal.
            //   θ=0          → top (12 o'clock)
            //   θ=π/2        → right (3)
            //   θ=π          → bottom (6)
            //   θ=3π/2       → left  (9)
            // The orbit centre sits ABOVE viewport mid and Ry is shallow, so the body stays in
            // the upper sky for the whole revolution (never dips below the scene foreground).
            // Pace: one full CW revolution every 2 arc segments — about once per pair of scenes.
            const theta = arcProgress * Math.PI;
            const centerX_vw = 0;
            const centerY_vh = -20;
            const Rx = 40;
            const Ry = 20;
            const arcX = centerX_vw + Rx * Math.sin(theta);
            const arcY = centerY_vh - Ry * Math.cos(theta);
            cel.style.transform = `translate(${arcX}vw, ${arcY}vh)`;

            // --- SPATIAL SUN / MOON SPLIT.
            // Each scene is either "day" or "night"; at every day↔night boundary the
            // backdrop changes abruptly. We find the nearest such boundary in the viewport,
            // then clip the sun and the moon so the SUN is only rendered over the day half
            // and the MOON only over the night half. When the boundary cuts THROUGH the
            // celestial, the user sees the body smoothly morphing — half sun, half moon —
            // exactly at the same on-screen position and size.
            const SCENE_IS_DAY = [true, true, false, true, false, true]; // Hero,About,Skills,Experience,Highlights,Goodbye
            const celCenterX = vw * 0.5 + arcX * vw / 100; // viewport px of celestial center
            let acc2 = 0;
            let bestB: { viewportX: number; leftIsDay: boolean; dist: number } | null = null; // nearest boundary
            for (let i = 0; i < scenes.length; i++) {
              if (i > 0) {
                const prevIsDay = SCENE_IS_DAY[(i - 1) % originalCount];
                const thisIsDay = SCENE_IS_DAY[i % originalCount];
                if (prevIsDay !== thisIsDay) {
                  const viewportX = acc2 - sx;
                  if (viewportX > -400 && viewportX < vw + 400) {
                    const dist = Math.abs(viewportX - celCenterX);
                    if (bestB === null || dist < bestB.dist) {
                      bestB = { viewportX, leftIsDay: prevIsDay, dist };
                    }
                  }
                }
              }
              acc2 += scenes[i].offsetWidth;
            }

            // Fallback "ambient" body when no boundary is nearby: which scene is the
            // celestial currently floating over (use its viewport X, not the rider's)?
            let ambientIsDay = !isNightArc;
            {
              const celContentX = sx + celCenterX;
              let acc3 = 0;
              for (let i = 0; i < scenes.length; i++) {
                const sw = scenes[i].offsetWidth;
                if (celContentX >= acc3 && celContentX < acc3 + sw) {
                  ambientIsDay = SCENE_IS_DAY[i % originalCount];
                  break;
                }
                acc3 += sw;
              }
            }

            // Convert boundary's viewport-X into celestial-local px (the celestial element
            // is 200×200 with its center at celCenterX), then build clip-path insets so the
            // sun keeps its DAY half and the moon keeps its NIGHT half.
            let sunVisOut = 1,moonVisOut = 0;
            let sunMask = 'none',moonMask = 'none';
            // Feather width (in local px, element is 200px wide). Kept tiny so the boundary
            // is a crisp half/half split forming ONE closed circle (sun-half | moon-half),
            // with just enough soft edge to anti-alias the seam.
            const FEATHER = 4;
            if (bestB) {
              const bxLocal = 100 + (bestB.viewportX - celCenterX);
              if (bxLocal <= -FEATHER / 2) {
                // Whole celestial sits on the RIGHT side of the boundary.
                const rightIsDay = !bestB.leftIsDay;
                sunVisOut = rightIsDay ? 1 : 0;
                moonVisOut = rightIsDay ? 0 : 1;
              } else if (bxLocal >= 200 + FEATHER / 2) {
                // Whole celestial sits on the LEFT side of the boundary.
                sunVisOut = bestB.leftIsDay ? 1 : 0;
                moonVisOut = bestB.leftIsDay ? 0 : 1;
              } else {
                // Boundary cuts through (or near) the celestial — apply a feathered mask so
                // the sun and moon cross-fade across a soft strip instead of meeting at a hard edge.
                const bxC = bxLocal;
                const a = bxC - FEATHER / 2; // start of fade
                const b = bxC + FEATHER / 2; // end of fade
                sunVisOut = 1;moonVisOut = 1;
                if (bestB.leftIsDay) {
                  // Sun keeps LEFT (day) half; moon keeps RIGHT (night) half.
                  sunMask = `linear-gradient(to right, #000 ${a}px, rgba(0,0,0,0) ${b}px)`;
                  moonMask = `linear-gradient(to right, rgba(0,0,0,0) ${a}px, #000 ${b}px)`;
                } else {
                  // Moon keeps LEFT (night) half; sun keeps RIGHT (day) half.
                  moonMask = `linear-gradient(to right, #000 ${a}px, rgba(0,0,0,0) ${b}px)`;
                  sunMask = `linear-gradient(to right, rgba(0,0,0,0) ${a}px, #000 ${b}px)`;
                }
              }
            } else {
              sunVisOut = ambientIsDay ? 1 : 0;
              moonVisOut = ambientIsDay ? 0 : 1;
            }

            cel.style.setProperty('--cel-sun-vis', String(sunVisOut));
            cel.style.setProperty('--cel-moon-vis', String(moonVisOut));
            cel.style.setProperty('--cel-sun-mask', sunMask);
            cel.style.setProperty('--cel-moon-mask', moonMask);
            cel.style.setProperty('--cel-glow-color', eased < 0.5 ? fromA.ph.glow : toA.ph.glow);
            cel.style.setProperty('--cel-glow-color2', eased < 0.5 ? fromA.ph.glow2 : toA.ph.glow2);
          }
        }

        // === Dolphin visibility tracking — hide after passing Hồ Gươm ===
        // Hồ Gươm at Highlights 58% → abs track pos = 9.186*vw, char at 28% viewport
        // → char reaches Hồ Gươm at sx = 8.906*vw
        setPastHoanKiem(sx > 8.906 * vw);

        // === Bridge arch lift — lift character when riding over bridge ===
        const bridges = bridgesArr; // cached
        const charLeftPx = vw * 0.28 + 120; // character's effective center (rider body, matches charTriggerPx)
        let lift = 0;
        bridges.forEach((b) => {
          const rect = b.getBoundingClientRect();
          if (rect.left < charLeftPx && rect.right > charLeftPx) {
            const t = (charLeftPx - rect.left) / rect.width;
            lift = Math.sin(t * Math.PI) * 110; // 110px peak arch (taller bridge)
          }
        });
        // Write the arch lift straight to the DOM instead of through React state.
        // A short CSS transition on this node (see JSX) eases the lift between
        // coarse wheel steps so the rider glides over the bridge. A boat rides
        // the water surface, so it never takes the lift.
        const charEl = charRef.current;
        if (charEl) {
          charEl.style.transform = `translateY(${currentVehicle === 'boat' ? 0 : -lift}px)`;
        }
      });};
    el.addEventListener('scroll', h, { passive: true });
    return () => {
      el.removeEventListener('scroll', h);
      window.removeEventListener('resize', onResize);
      cancelAnimationFrame(raf);
      clearTimeout(scrollEndTimer);
      document.body.classList.remove('is-scrolling');
    };
  }, []);

  // After a prefetched scene swaps its placeholder for live content, refresh the
  // scroll engine's cached node lists so parallax/bridge tracking picks it up.
  useEffect(() => {
    remeasureRef.current?.();
  }, [revealedVersion]);

  const navTo = useCallback((idx) => {
    const el = containerRef.current;if (!el) return;
    ensureRevealed(idx); // prefetch the jump target so it is painted on arrival
    const scenes = el.querySelectorAll<HTMLElement>('[data-scene]');let x = 0;
    for (let i = 0; i < idx && i < scenes.length; i++) x += scenes[i].offsetWidth;
    el.scrollTo({ left: x, behavior: 'smooth' });
  }, [ensureRevealed]);

  useEffect(() => {
    const s = localStorage.getItem('giahuy-v5-scroll');
    if (s && containerRef.current) containerRef.current.scrollLeft = parseInt(s, 10);
  }, []);
  useEffect(() => {
    const el = containerRef.current;if (!el) return;
    const sv = () => localStorage.setItem('giahuy-v5-scroll', String(el.scrollLeft));
    el.addEventListener('scroll', sv, { passive: true });
    return () => el.removeEventListener('scroll', sv);
  }, []);

  return (
    <React.Fragment>
      {/* === Global crayon-texture filter definitions === */}
      <svg width="0" height="0" style={{ position: 'absolute' }}>
        <defs>
          {/* Wobbly hand-drawn edge + scratchy crayon-fill dropouts (used on artwork) */}
          <filter id="crayon" x="-10%" y="-10%" width="120%" height="120%">
            {/* 1) Generate wobble noise for edges */}
            <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves="3" seed="3" result="wobbleNoise" />
            <feDisplacementMap in="SourceGraphic" in2="wobbleNoise" scale="1.4" result="wobbled" />
            {/* 2) Generate scratchy fill-dropout noise (white patches where crayon missed) */}
            <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="11" result="fillNoise" />
            <feColorMatrix in="fillNoise" type="matrix" values="0 0 0 0 0.98
                                                                  0 0 0 0 0.97
                                                                  0 0 0 0 0.94
                                                                  0 0 0 2.3 -1.55"


            result="whitePatches" />
            <feComposite in="whitePatches" in2="wobbled" operator="in" result="maskedWhite" />
            <feMerge>
              <feMergeNode in="wobbled" />
              <feMergeNode in="maskedWhite" />
            </feMerge>
          </filter>
          {/* Subtler version for small elements */}
          <filter id="crayon-soft" x="-10%" y="-10%" width="120%" height="120%">
            <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="5" result="wobbleNoise" />
            <feDisplacementMap in="SourceGraphic" in2="wobbleNoise" scale="0.9" result="wobbled" />
            <feTurbulence type="fractalNoise" baseFrequency="1.1" numOctaves="2" seed="13" result="fillNoise" />
            <feColorMatrix in="fillNoise" type="matrix" values="0 0 0 0 0.98
                                                                  0 0 0 0 0.97
                                                                  0 0 0 0 0.94
                                                                  0 0 0 2.0 -1.4"


            result="whitePatches" />
            <feComposite in="whitePatches" in2="wobbled" operator="in" result="maskedWhite" />
            <feMerge>
              <feMergeNode in="wobbled" />
              <feMergeNode in="maskedWhite" />
            </feMerge>
          </filter>
          {/* Grainy crayon TEXTURE pattern — overlaid on fills */}
          <filter id="crayon-texture" x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="texture" />
            <feColorMatrix in="texture" type="matrix" values="0 0 0 0 0
                                                              0 0 0 0 0
                                                              0 0 0 0 0
                                                              0 0 0 0.18 0"


            result="grain" />
            <feComposite in="grain" in2="SourceGraphic" operator="in" result="grainIn" />
            <feMerge>
              <feMergeNode in="SourceGraphic" />
              <feMergeNode in="grainIn" data-comment-anchor="2114609183-section-502-1" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      <div className="scroll-container" ref={containerRef}>
        <div className="scroll-track">
          {/* Original sequence + duplicate sequence (seamless infinite loop).
              Each slot is mounted lazily and prefetched one step ahead. */}
          {sceneSlots.map((meta, i) =>
          <SceneSlot key={`${meta.key}-${i}`} meta={meta} revealed={revealedRef.current.has(i)} />
          )}
        </div>
      </div>

      {/* === DYNAMIC CELESTIAL BODY — single cute sun (or moon at night) that arcs across the sky in a
                    continuous CSS animation loop (rises → zenith → other horizon → bounces back). Sits at z-index 1
                    so every scene element (clouds, mountains, bridges, buildings) appears IN FRONT of it. The
                    scroll handler above only updates COLOR and which one (sun/moon) is visible — not position. === */}
      <div className="celestial" ref={celestialRef}>
        <div className="celestial-bob">
          {/* Sun — cute round face with rays. Rendered at scale 2 (200×200) so its disc
                      (r=24 in a 100-unit viewBox → 48px on screen) exactly matches the moon disc below,
                      and both discs share the same centre. This way when the day↔night boundary cuts
                      through the celestial body, the outline reads as ONE closed circle whose left half
                      is sun (with rays) and right half is moon. */}
          <div className="celestial-sun">
            <Sun scale={2} />
          </div>
          {/* Moon — full disc with cute face, drawn at the SAME effective size as the sun
                      (Sun is rendered at 180×180, so the moon also fits a r≈24 disc inside its
                      200×200 box → ~88px diameter). This way, when the day↔night arcs swap, both
                      celestial bodies overlap at the same on-screen position AND with the same
                      visual size, making the crossfade read as a single body morphing instead of
                      two bodies stacking. */}
          <div className="celestial-moon">
            <svg viewBox="0 0 100 100" style={{ width: '100%', height: '100%' }}>
              <defs>
                <radialGradient id="moonSurface" cx="0.36" cy="0.32" r="0.7">
                  <stop offset="0%" stopColor="#ffffff" />
                  <stop offset="45%" stopColor="#fff4c8" />
                  <stop offset="85%" stopColor="#f0d878" />
                  <stop offset="100%" stopColor="#b89858" />
                </radialGradient>
                <radialGradient id="moonGlow" cx="0.5" cy="0.5" r="0.5">
                  <stop offset="40%" stopColor="rgba(255,250,200,0)" />
                  <stop offset="75%" stopColor="rgba(255,240,170,0.45)" />
                  <stop offset="100%" stopColor="rgba(255,220,120,0)" />
                </radialGradient>
              </defs>
              {/* Outer warm halo */}
              <circle cx="50" cy="50" r="34" fill="url(#moonGlow)" />
              {/* Full moon disc — same r=24 as the sun's main body for matched silhouette */}
              <circle cx="50" cy="50" r="24" fill="url(#moonSurface)" stroke="#7a6a30" strokeWidth="2" />
              {/* Subtle craters for moon character (not visible during fast crossfade) */}
              <circle cx="58" cy="44" r="2.2" fill="#d8b878" opacity="0.55" />
              <circle cx="42" cy="56" r="1.8" fill="#d8b878" opacity="0.45" />
              <circle cx="56" cy="58" r="1.4" fill="#d8b878" opacity="0.5" />
              <circle cx="44" cy="42" r="1.2" fill="#d8b878" opacity="0.4" />
              {/* Cute sleepy face centered (mirrors Sun's face placement) */}
              <circle cx="42" cy="47" r="2.4" fill="#5a4a20" />
              <circle cx="58" cy="47" r="2.4" fill="#5a4a20" />
              <path d="M43,56 Q50,60 57,56" fill="none" stroke="#5a4a20" strokeWidth="2" strokeLinecap="round" />
            </svg>
          </div>
        </div>
      </div>

      {/* === DOLPHIN — fixed behind the boat, swims alongside only in About (Mekong) scene; HIDDEN in Hội An (Highlights) and Experience and after Hồ Gươm.
                    Also gated on `dolphinOnWater` so that when we are mid-transition between scenes
                    the dolphin doesn't briefly appear hovering over land paddy/dirt (the "cá không được lên bờ" rule). === */}
      {vehicle === 'boat' && sceneName !== 'experience' && sceneName !== 'highlights' && !pastHoanKiem && dolphinOnWater &&
      <div style={{
        position: 'fixed', left: '17%', bottom: '14%', zIndex: 49,
        pointerEvents: 'none',
        transform: 'scaleX(-1)', transformOrigin: 'center'
      }}>
          <div className="cutout anim-float-slow" style={{ animationDuration: '3.5s' }}>
            <IrrawaddyDolphin scale={1.05} />
          </div>
        </div>
      }

      {/* FIXED CHARACTER — bike on land, boat on water, walking on foot.
                  Each sprite is shifted horizontally so the RIDER'S BODY (not the sprite-left edge)
                  lands at the same viewport x-position (~28% + 120px). This keeps the rider anchored
                  across vehicle swaps and makes the vehicle change feel instant at scene boundaries. */}
      <div style={{
        position: 'fixed', left: '28%', bottom: vehicle === 'boat' ? '30%' : vehicle === 'walk' ? '32%' : '34%', zIndex: 50,
        pointerEvents: 'none',
        transition: 'bottom 0.5s ease',
        // Vehicle X-offset stays state-driven so the swap snaps instantly at a
        // scene boundary; the arch lift lives on the inner node below.
        transform: `translateX(${vehicle === 'boat' ? -120 : vehicle === 'walk' ? -50 : 0}px)`,
        willChange: 'transform'
      }}>
        <div ref={charRef} style={{ transition: 'transform 0.12s ease-out', willChange: 'transform' }}>
        {vehicle === 'boat' ?
        <div className="cutout char-on-boat-wrap" style={{ position: 'relative' }}>
            <CharOnBoat scale={1.575} />
            {/* === NIGHT BOAT HEADLIGHT — warm cone projecting forward at the bow; only in Hội An (night scene) === */}
            {sceneName === 'highlights' &&
          <React.Fragment>
                <div className="boat-headlight"></div>
                <div className="boat-headlight-bulb"></div>
              </React.Fragment>
          }
            {/* === BOAT WAKE — waves splashing on both sides === */}
            {/* Left side big wave */}
            <svg className="anim-boat-wake-left" viewBox="0 0 80 30" style={{ position: 'absolute', left: '-30px', bottom: '8px', width: 90, height: 34, pointerEvents: 'none' }}>
              <path d="M5,22 Q15,4 30,12 Q40,18 50,16 Q65,12 75,22 Q60,28 40,26 Q20,28 5,22 Z"
            fill="rgba(220,235,245,0.75)" stroke="#88b0c8" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M15,20 Q28,12 40,16 Q55,18 68,20" fill="none" stroke="white" strokeWidth="1" opacity="0.7" />
            </svg>
            {/* Right side big wave */}
            <svg className="anim-boat-wake-right" viewBox="0 0 80 30" style={{ position: 'absolute', right: '-30px', bottom: '8px', width: 90, height: 34, pointerEvents: 'none' }}>
              <path d="M5,22 Q15,4 30,12 Q40,18 50,16 Q65,12 75,22 Q60,28 40,26 Q20,28 5,22 Z"
            fill="rgba(220,235,245,0.75)" stroke="#88b0c8" strokeWidth="1.2" strokeLinejoin="round" />
              <path d="M15,20 Q28,12 40,16 Q55,18 68,20" fill="none" stroke="white" strokeWidth="1" opacity="0.7" />
            </svg>
            {/* Spray droplets — LEFT side */}
            <svg className="anim-spray-left" viewBox="0 0 30 30" style={{ position: 'absolute', left: '-22px', bottom: '20px', width: 30, height: 30, pointerEvents: 'none' }}>
              <circle cx="8" cy="20" r="2.5" fill="rgba(240,250,255,0.9)" stroke="#88b0c8" strokeWidth="0.6" />
              <circle cx="14" cy="14" r="1.8" fill="rgba(240,250,255,0.9)" stroke="#88b0c8" strokeWidth="0.5" />
              <circle cx="20" cy="22" r="1.4" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
              <circle cx="5" cy="10" r="1.2" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
            </svg>
            <svg className="anim-spray-left-2" viewBox="0 0 30 30" style={{ position: 'absolute', left: '-15px', bottom: '12px', width: 26, height: 26, pointerEvents: 'none' }}>
              <circle cx="10" cy="18" r="2" fill="rgba(240,250,255,0.9)" stroke="#88b0c8" strokeWidth="0.5" />
              <circle cx="16" cy="12" r="1.4" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
              <circle cx="22" cy="20" r="1.2" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
            </svg>
            {/* Spray droplets — RIGHT side */}
            <svg className="anim-spray-right" viewBox="0 0 30 30" style={{ position: 'absolute', right: '-22px', bottom: '20px', width: 30, height: 30, pointerEvents: 'none' }}>
              <circle cx="22" cy="20" r="2.5" fill="rgba(240,250,255,0.9)" stroke="#88b0c8" strokeWidth="0.6" />
              <circle cx="16" cy="14" r="1.8" fill="rgba(240,250,255,0.9)" stroke="#88b0c8" strokeWidth="0.5" />
              <circle cx="10" cy="22" r="1.4" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
              <circle cx="25" cy="10" r="1.2" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
            </svg>
            <svg className="anim-spray-right-2" viewBox="0 0 30 30" style={{ position: 'absolute', right: '-15px', bottom: '12px', width: 26, height: 26, pointerEvents: 'none' }}>
              <circle cx="20" cy="18" r="2" fill="rgba(240,250,255,0.9)" stroke="#88b0c8" strokeWidth="0.5" />
              <circle cx="14" cy="12" r="1.4" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
              <circle cx="8" cy="20" r="1.2" fill="rgba(240,250,255,0.85)" stroke="#88b0c8" strokeWidth="0.4" />
            </svg>
          </div> :
        vehicle === 'walk' ?
        <div style={{ display: 'flex', alignItems: 'flex-end', gap: '6px' }}>
            {/* Cat walking behind character */}
            <div className="cutout" style={{ marginBottom: '6px' }}><WalkingCat scale={1.5} /></div>
            <div className="cutout"><CharWalking scale={2.0} /></div>
          </div> :

        <div className="cutout"><CharOnBike scale={2.1} /></div>
        }
        </div>
      </div>

      {/* NavDots removed per user request */}
      {hint && <div className="scroll-hint">scroll ↕ to ride →</div>}
    </React.Fragment>);

};

export default App;
