"use client";
import React from "react";
import { ArrowSign, BenThanhMarket, BitexcoSlim, CityTheatre, Cloud, ColorHeader, Crosswalk, CrosswalkSign, DistantCitySkyline, Fireworks, FlowerPot, Ground, LEDBillboard, Landmark81, Lantern, NoEntrySign, NotreDameSaigon, PartialCar, SaigonBus, SaigonDroneShow, SaigonRiverView, SaigonSkyline, SpeedSign, Star, StickyNote, StopSign, ThuThiemTunnel, TrafficLight } from "@/components/elements";

/* ═══════════════════════════════════════════
   SCENE 3 — Hội An (Skills)
   LAND: Hội An town, mai tree, đào tree, bamboo, street vendor
   ═══════════════════════════════════════════ */
const skillGroups = [
{ label: 'Frontend', items: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'React Native'], color: '#3a78a8' },
{ label: 'UI', items: ['MUI', 'Ant Design', 'TailwindCSS', 'Storybook'], color: '#8a4a8a' },
{ label: 'State & Data', items: ['Redux', 'Zustand', 'TanStack Query', 'React Flow'], color: '#2d8a4e' },
{ label: 'Testing', items: ['Jest', 'Playwright', 'SonarQube'], color: '#c85a3a' },
{ label: 'Cloud', items: ['AWS', 'Docker', 'Grafana'], color: '#4a6a9a' },
{ label: 'AI Tools', items: ['Cursor', 'Claude Code', 'GitHub Copilot'], color: '#daa520' }];


const SkillsScene = () =>
<section className="scene scene-night" style={{ width: '200vw' }} data-scene="skills" data-vehicle="bike" data-screen-label="03 — Skills">
    {/* === NIGHT OVERLAY — dark blue dimming the notebook background === */}
    <div className="night-overlay"></div>

    {/* === SKYLIGHT BEAMS — sweeping yellow spotlights across night sky === */}
    {[
  { left: '12%', delay: 0, dur: 7, dir: 1 },
  { left: '22%', delay: 2, dur: 8, dir: -1 },
  { left: '34%', delay: 1, dur: 9, dir: 1 },
  { left: '44%', delay: 3, dur: 7.5, dir: -1 },
  { left: '58%', delay: 0.5, dur: 8.5, dir: 1 },
  { left: '68%', delay: 2.5, dur: 7, dir: -1 },
  { left: '80%', delay: 1.5, dur: 9, dir: 1 },
  { left: '90%', delay: 3.5, dur: 8, dir: -1 }].
  map((beam, i) =>
  <div key={`skylight-${i}`}
  className={beam.dir > 0 ? 'skylight-beam-cw' : 'skylight-beam-ccw'}
  style={{
    position: 'absolute',
    left: beam.left,
    bottom: '38%',
    zIndex: 4,
    animationDelay: `${beam.delay}s`,
    animationDuration: `${beam.dur}s`,
    transformOrigin: '50% 100%',
    pointerEvents: 'none'
  }} data-comment-anchor="30aec8478a-svg-458-5">
        <svg width="60" height="460" viewBox="0 0 60 460" overflow="visible"
    style={{ display: 'block', transformOrigin: '50% 100%' }}>
          <defs>
            <linearGradient id={`skylight-grad-${i}`} x1="0.5" y1="1" x2="0.5" y2="0">
              <stop offset="0%" stopColor="#fff8c8" stopOpacity="0.85" />
              <stop offset="20%" stopColor="#ffe080" stopOpacity="0.55" />
              <stop offset="60%" stopColor="#ffd060" stopOpacity="0.22" />
              <stop offset="100%" stopColor="#ffc040" stopOpacity="0" />
            </linearGradient>
          </defs>
          {/* Cone beam — narrow at base, wider at top */}
          <polygon points="28,460 32,460 56,4 4,4" fill={`url(#skylight-grad-${i})`} />
          {/* Glow core */}
          <polygon points="29,460 31,460 38,4 22,4" fill="#fff8c8" opacity="0.35" />
          {/* Bright spot at origin */}
          <ellipse cx="30" cy="460" rx="6" ry="3" fill="#fff8c8" opacity="0.9" />
        </svg>
      </div>
  )}

    {/* MOON removed — replaced by global dynamic celestial element that follows the character. */}

    {/* === STARS scattered in night sky === */}
    {([['4%', '6%', 1.3, 0], ['10%', '12%', 0.9, 0.5], ['20%', '4%', 1.1, 1.2],
  ['32%', '8%', 0.8, 0.3], ['44%', '5%', 1.2, 0.8], ['56%', '10%', 0.95, 1.5],
  ['68%', '6%', 1.1, 0.2], ['80%', '12%', 0.85, 1], ['88%', '4%', 1, 0.6],
  ['16%', '16%', 0.7, 1.8], ['38%', '14%', 0.75, 0.4], ['62%', '16%', 0.8, 1.1],
  ['76%', '8%', 0.9, 1.3], ['48%', '18%', 0.7, 0.9]] as const).map(([l, t, sc, d], i) =>
  <div key={i} style={{ position: 'absolute', left: l, top: t, zIndex: 5 }}>
        <div className="star-twinkle" style={{ animationDelay: `${d}s` }}>
          <Star scale={sc} />
        </div>
      </div>
  )}

    <Ground type="saigon" />

    {/* Mountains removed — Skills is now pure urban cityscape */}

    {/* Hội An town moved to Highlights section */}

    {/* Lanterns hanging across sky — BLINKING for night vibe */}
    {([['3%', '0%', '#c83030', 2.2], ['14%', '3%', '#daa520', 1.8], ['26%', '1%', '#e88030', 1.6],
  ['40%', '2%', '#c83030', 1.4], ['52%', '1%', '#daa520', 1.6], ['90%', '0%', '#daa520', 1.8], ['97%', '3%', '#c83030', 1.4]] as const).map(([l, t, c, sc], i) =>
  <div key={i} className="cutout anim-lantern lantern-blink" style={{ position: 'absolute', left: l, top: t, zIndex: 6, animationDelay: `${i * 0.3}s`, '--blink-delay': `${i * 0.4}s` }}>
        <Lantern scale={sc} color={c} />
      </div>
  )}

    {/* Skills header */}
    <div style={{ position: 'absolute', left: '2%', top: '3%', zIndex: 20 }}>
      <StickyNote color="note-red" rotation={-2} style={{ width: 155, textAlign: 'center' }}>
        <ColorHeader text="Skills" data-comment-anchor="c532e26b7b-path-486-9" />
      </StickyNote>
    </div>

    {/* Skill badges — 2-column grid layout (3 groups per column) to stay above landscape */}
    <div style={{
    position: 'absolute', left: '14%', top: '3%', zIndex: 20,
    display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4px 28px', maxWidth: 720
  }} data-comment-anchor="a64b71380e-svg-503-5">
      {skillGroups.map((g) =>
    <div key={g.label} style={{ marginBottom: 1 }}>
          <div className="hw-title" style={{
            fontSize: 22,
            color: g.color,
            marginBottom: 4,
            fontWeight: 700,
            letterSpacing: '0.4px',
            filter: 'brightness(1.45) saturate(1.15)',
            textShadow: '0 0 6px rgba(0,0,0,0.85), 0 0 14px rgba(0,0,0,0.55), 0 1px 0 rgba(0,0,0,0.9)',
          }}>{g.label}</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
            {g.items.map((s, si) =>
        <div key={s} className="skill-badge" style={{
          transform: `rotate(${(si % 2 === 0 ? -1 : 1) * (0.5 + si % 3)}deg)`,
          fontSize: 17, padding: '3px 9px'
        }}>
                <span style={{ width: 7, height: 7, borderRadius: '50%', background: g.color, display: 'inline-block', border: '1.5px solid #555' }}></span>{s}
              </div>
        )}
          </div>
        </div>
    )}
    </div>

    {/* Street vendor replaced by 4 mini Vietnamese street scenes */}

    {/* Trees removed — Skills is pure urban Sài Gòn night scene */}

    {/* Nhà Rông moved to Highlights section */}

    {/* === DISTANT CITY SKYLINE — deep background, fills sky behind landmarks === */}
    <div className="cutout" style={{ position: 'absolute', left: '0%', bottom: '34%', zIndex: 4, opacity: 0.65 }}>
      <DistantCitySkyline scale={1.6} />
    </div>

    {/* Saigon Skyline (HCM City) — grand background skyline at center, tallest reaches clouds */}
    <div className="cutout" style={{ position: 'absolute', left: '15%', bottom: '26%', zIndex: 8, opacity: 0.92 }}>
      <SaigonSkyline scale={2.4} />
    </div>

    {/* === Yellow landmarks + right-side blue towers removed per request === */}

    {/* Notre Dame Saigon — placed at start of Skills section (where character enters) */}
    <div className="cutout" style={{ position: 'absolute', left: '8%', bottom: '34%', zIndex: 13 }}>
      <NotreDameSaigon scale={1.6} />
    </div>

    {/* Saigon Opera House (Nhà Hát Thành Phố) — right of Việt Nam Quốc Tự pagoda, larger scale + night lighting */}
    <div className="cutout opera-night-glow" style={{ position: 'absolute', left: '46%', bottom: '34%', zIndex: 13 }}>
      {/* Warm uplight aura behind building */}
      <div className="opera-light-aura"></div>
      <CityTheatre scale={1.7} />
      {/* Ground spotlights shining UP onto facade */}
      <div className="opera-spotlights">
        <div className="opera-spot" style={{ left: '12%' }}></div>
        <div className="opera-spot" style={{ left: '32%' }}></div>
        <div className="opera-spot" style={{ left: '50%' }}></div>
        <div className="opera-spot" style={{ left: '68%' }}></div>
        <div className="opera-spot" style={{ left: '85%' }}></div>
      </div>
    </div>

    {/* Bến Thành Market (Chợ Bến Thành) — LARGER + 1/3 left hidden behind Opera House */}
    <div className="cutout" style={{ position: 'absolute', left: '54%', bottom: '36%', zIndex: 11 }}>
      <BenThanhMarket scale={2.2} />
    </div>

    {/* === CROSSWALKS (Vạch kẻ đường) — placed inside the road lane where cars drive === */}
    {/* Crosswalk in front of Notre Dame Cathedral entrance */}
    <div style={{ position: 'absolute', left: '11%', bottom: '23%', zIndex: 23 }}>
      <div className="cutout-sm"><Crosswalk scale={1.5} /></div>
    </div>
    {/* Crosswalk in front of Opera House (Nhà Hát Thành Phố) main entrance */}
    <div style={{ position: 'absolute', left: '52%', bottom: '23%', zIndex: 23 }}>
      <div className="cutout-sm"><Crosswalk scale={1.5} /></div>
    </div>

    {/* === THỦ THIÊM TUNNEL (Hầm Thủ Thiêm) — aligned with road surface where cars drive === */}
    <div className="cutout" style={{ position: 'absolute', right: '0%', bottom: '5%', zIndex: 60 }}>
      <ThuThiemTunnel scale={1.4} data-comment-anchor="8a8c425775-path-6991-7" />
    </div>

    {/* === ROW OF CARS + BUSES DRIVING along lower lane boundary === */}
    <div className="car-row-clip">
      <div className="car-lane-1">
        <div className="cutout"><PartialCar scale={1.7} color="#c83a2a" /></div>
      </div>
      <div className="car-lane-2">
        <div className="cutout"><PartialCar scale={1.8} color="#1a6fb8" label="XanhSM" /></div>
      </div>
      <div className="car-lane-3">
        <div className="cutout"><SaigonBus scale={1.0} /></div>
      </div>
      <div className="car-lane-4">
        <div className="cutout"><PartialCar scale={1.76} color="#3a3530" /></div>
      </div>
      <div className="car-lane-5">
        <div className="cutout"><PartialCar scale={1.64} color="#dadadc" /></div>
      </div>
      <div className="car-lane-6">
        <div className="cutout"><SaigonBus scale={0.95} /></div>
      </div>
      <div className="car-lane-7">
        <div className="cutout"><PartialCar scale={1.72} color="#5aa850" /></div>
      </div>
      <div className="car-lane-8">
        <div className="cutout"><PartialCar scale={1.68} color="#f0c060" /></div>
      </div>
    </div>

    {/* === DRONE SHOW — above yacht, level with Bến Thành top === */}
    <div style={{ position: 'absolute', left: '78%', bottom: '62%', zIndex: 7, pointerEvents: 'none' }}>
      <SaigonDroneShow scale={1} />
    </div>

    {/* === Sông Sài Gòn night view — tall enough to show full skyline + water, clipped at Skills border === */}
    <div style={{ position: 'absolute', left: '62%', bottom: '35%', zIndex: 8, overflow: 'hidden', width: '38%', height: '50%' }}>
      <div className="cutout" style={{ position: 'absolute', left: 0, bottom: 0 }}>
        <SaigonRiverView scale={1.4} data-comment-anchor="9a1e6c8249-svg-6161-5" />
      </div>
    </div>

    {/* === AIRPLANES — confined to Skills section (overflow: hidden wrapper) === */}
    <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', zIndex: 6, pointerEvents: 'none' }}>
      <div className="airplane-flight-LR" style={{ position: 'absolute', top: '8%', left: 0, animationDelay: '0s' }}>
        <svg viewBox="0 0 80 24" width="100" height="30" overflow="visible">
          <ellipse cx="40" cy="12" rx="30" ry="3.5" fill="#f0f0ec" stroke="#3a3530" strokeWidth="0.8" />
          <path d="M68,12 Q74,12 70,10 L70,14 Q74,12 68,12 Z" fill="#3a78a8" stroke="#3a3530" strokeWidth="0.5" />
          <path d="M12,12 L4,4 L10,12 Z" fill="#3a78a8" stroke="#3a3530" strokeWidth="0.6" />
          <path d="M30,11 L24,4 L42,11 Z" fill="#c8c8c4" stroke="#3a3530" strokeWidth="0.6" />
          <path d="M30,13 L24,20 L42,13 Z" fill="#c8c8c4" stroke="#3a3530" strokeWidth="0.6" />
          {[28, 34, 40, 46, 52, 58].map((x, i) =>
        <circle key={i} cx={x} cy="11" r="1" fill="#f5dc70" opacity="0.95" />
        )}
          <circle cx="12" cy="12" r="1.2" fill="#c83a2a"><animate attributeName="opacity" values="0.4;1;0.4" dur="1s" repeatCount="indefinite" /></circle>
          <circle cx="68" cy="12" r="1.2" fill="#40e040"><animate attributeName="opacity" values="0.4;1;0.4" dur="1s" repeatCount="indefinite" /></circle>
        </svg>
      </div>
      <div className="airplane-flight-RL" style={{ position: 'absolute', top: '14%', right: 0, animationDelay: '8s' }}>
        <svg viewBox="0 0 80 24" width="80" height="24" overflow="visible" style={{ transform: 'scaleX(-1)' }}>
          <ellipse cx="40" cy="12" rx="30" ry="3.5" fill="#fff8e8" stroke="#3a3530" strokeWidth="0.8" />
          <path d="M68,12 Q74,12 70,10 L70,14 Q74,12 68,12 Z" fill="#c83a2a" stroke="#3a3530" strokeWidth="0.5" />
          <path d="M12,12 L4,4 L10,12 Z" fill="#c83a2a" stroke="#3a3530" strokeWidth="0.6" />
          <path d="M30,11 L24,4 L42,11 Z" fill="#c8c8c4" stroke="#3a3530" strokeWidth="0.6" />
          <path d="M30,13 L24,20 L42,13 Z" fill="#c8c8c4" stroke="#3a3530" strokeWidth="0.6" />
          {[28, 34, 40, 46, 52, 58].map((x, i) =>
        <circle key={i} cx={x} cy="11" r="1" fill="#f5dc70" opacity="0.95" />
        )}
          <circle cx="12" cy="12" r="1.2" fill="#40e040"><animate attributeName="opacity" values="0.4;1;0.4" dur="1s" repeatCount="indefinite" /></circle>
          <circle cx="68" cy="12" r="1.2" fill="#c83a2a"><animate attributeName="opacity" values="0.4;1;0.4" dur="1s" repeatCount="indefinite" /></circle>
        </svg>
      </div>
    </div>

    {/* ═══ HCM ICONIC SKYLINE — curated mix of landmarks + supporting towers ═══ */}

    {/* === BACKDROP TOWERS (sparse, tall, far back) === */}
    {/* Landmark 81 — left cluster with Notre Dame */}
    <div className="cutout" style={{ position: 'absolute', left: '14%', bottom: '30%', zIndex: 9, transform: 'translateY(20px)' }}>
      <Landmark81 scale={0.8} />
    </div>
    {/* Bitexco — left of yellow cluster (just before SaigonSkyline ends) */}
    <div className="cutout" style={{ position: 'absolute', left: '25%', bottom: '30%', zIndex: 9, transform: 'translateY(10px)' }}>
      <BitexcoSlim scale={0.8} />
    </div>
    {/* Supporting blue towers on the right — removed per request */}

    {/* === ICONIC LANDMARKS clustered with the modern tower group === */}
    {/* Notre Dame moved into yellow landmarks cluster above */}

    {/* Bến Thành moved into yellow landmarks cluster above */}

    {/* Vehicles now part of street scene components */}

    {/* All neon signs, billboards, and light strings removed for cleaner skyline */}

    {/* === Fireworks bursts in sky === */}
    {/* z=3: above the night-overlay (z=2) but behind the moon (z=4), airplanes (z=6) and drone show (z=7) so the bursts read as distant, deep-sky fireworks. */}
    <div style={{ position: 'absolute', left: '30%', top: '5%', zIndex: 3 }}>
      <Fireworks colors={['#f060f0', '#fff8c8', '#2af0f0', '#daa520']} delay={0} scale={1.6} />
    </div>
    <div style={{ position: 'absolute', left: '54%', top: '3%', zIndex: 3 }}>
      <Fireworks colors={['#daa520', '#f06060', '#fff8c8', '#60f0c0']} delay={0.8} scale={1.3} />
    </div>
    <div style={{ position: 'absolute', left: '74%', top: '7%', zIndex: 3 }}>
      <Fireworks colors={['#2af0f0', '#f060f0', '#f5dc70', '#fff8c8']} delay={1.4} scale={1.5} data-comment-anchor="344c513b13-circle-3788-9" />
    </div>
    <div style={{ position: 'absolute', left: '88%', top: '4%', zIndex: 3 }}>
      <Fireworks colors={['#f06060', '#daa520', '#fff8c8', '#3a78a8']} delay={0.4} scale={1.2} />
    </div>
    <div style={{ position: 'absolute', left: '20%', top: '8%', zIndex: 3 }}>
      <Fireworks colors={['#60f0c0', '#fff8c8', '#f060f0', '#f5dc70']} delay={1.8} scale={1.1} />
    </div>

    {/* Sky elements — darker clouds at night */}
    <div data-parallax="0.25" style={{ position: 'absolute', left: '40%', top: '2%', opacity: 0.45 }}>
      <div className="cutout anim-float-slow"><Cloud scale={1.8} /></div>
    </div>
    <div data-parallax="0.25" style={{ position: 'absolute', left: '62%', top: '4%', opacity: 0.45 }}>
      <div className="cutout anim-float"><Cloud scale={1.4} /></div>
    </div>

    {/* === LED Billboards on tall buildings (proportionate scale) === */}
    {/* Landmark 81 LED (top) */}
    <div style={{ position: 'absolute', left: '13.5%', bottom: '58%', zIndex: 13 }}>
      <div className="cutout"><LEDBillboard scale={0.6} width={70} height={20} text="L81" color="#daa520" /></div>
    </div>
    {/* Bitexco LED */}
    <div style={{ position: 'absolute', left: '26%', bottom: '50%', zIndex: 13 }}>
      <div className="cutout"><LEDBillboard scale={0.55} width={62} height={18} text="BITEXCO" color="#3aa8c8" /></div>
    </div>
    {/* Vincom-style LED on left office tower */}
    <div style={{ position: 'absolute', left: '18%', bottom: '46%', zIndex: 13 }}>
      <div className="cutout"><LEDBillboard scale={0.5} width={56} height={16} text="VINCOM" color="#e85040" /></div>
    </div>
    {/* Saigon Centre LED on apartment tower */}
    <div style={{ position: 'absolute', left: '21.5%', bottom: '54%', zIndex: 13 }}>
      <div className="cutout"><LEDBillboard scale={0.45} width={52} height={15} text="SAIGON" color="#f060c8" /></div>
    </div>
    {/* Pepsi / cola style LED on right office cluster */}
    <div style={{ position: 'absolute', left: '32.5%', bottom: '40%', zIndex: 13 }}>
      <div className="cutout"><LEDBillboard scale={0.5} width={56} height={16} text="PEPSI" color="#3aa8e8" /></div>
    </div>

    {/* === FLOWER POTS scattered throughout the city (in front of buildings) === */}
    {/* In front of Notre Dame */}
    <div style={{ position: 'absolute', left: '6%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#f06090', '#daa520', '#e85040']} /></div>
    </div>
    <div style={{ position: 'absolute', left: '13%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#a060d0', '#f06090', '#daa520']} /></div>
    </div>
    {/* Between Notre Dame and Bitexco */}
    <div style={{ position: 'absolute', left: '18%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#daa520', '#e85040', '#a060d0']} /></div>
    </div>
    {/* Near Opera House left */}
    <div style={{ position: 'absolute', left: '45%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#f06090', '#a060d0', '#daa520']} /></div>
    </div>
    {/* Front of Opera House center */}
    <div style={{ position: 'absolute', left: '49%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#e85040', '#daa520', '#f06090']} /></div>
    </div>
    {/* Right of Opera House */}
    <div style={{ position: 'absolute', left: '53%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#daa520', '#a060d0', '#e85040']} /></div>
    </div>
    {/* Between Bến Thành and River view */}
    <div style={{ position: 'absolute', left: '60%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#f06090', '#daa520', '#a060d0']} /></div>
    </div>
    {/* Mid-river area front */}
    <div style={{ position: 'absolute', left: '67%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#a060d0', '#e85040', '#daa520']} /></div>
    </div>
    {/* End of Skills */}
    <div style={{ position: 'absolute', left: '83%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#e85040', '#f06090', '#daa520']} /></div>
    </div>
    <div style={{ position: 'absolute', left: '92%', bottom: '34%', zIndex: 14 }}>
      <div className="cutout"><FlowerPot scale={0.85} colors={['#daa520', '#a060d0', '#f06090']} /></div>
    </div>

    {/* === Traffic signs + signals replacing flowers/grass on Saigon street === */}
    <div style={{ position: 'absolute', left: '22%', bottom: '35%', zIndex: 13 }}>
      <div className="cutout"><TrafficLight scale={1.3} /></div>
    </div>
    <div style={{ position: 'absolute', left: '32%', bottom: '35%', zIndex: 13 }}>
      <div className="cutout"><StopSign scale={1.2} /></div>
    </div>
    <div style={{ position: 'absolute', left: '44%', bottom: '35%', zIndex: 13 }}>
      <div className="cutout"><SpeedSign scale={1.2} limit="40" /></div>
    </div>
    <div style={{ position: 'absolute', left: '56%', bottom: '35%', zIndex: 13 }}>
      <div className="cutout"><TrafficLight scale={1.3} /></div>
    </div>
    <div style={{ position: 'absolute', left: '68%', bottom: '35%', zIndex: 13 }}>
      <div className="cutout"><ArrowSign scale={1.2} dir="right" color="#3a78a8" /></div>
    </div>
    <div style={{ position: 'absolute', left: '78%', bottom: '35%', zIndex: 13 }}>
      <div className="cutout"><CrosswalkSign scale={1.2} data-comment-anchor="33216f5fbf-polygon-6116-7" /></div>
    </div>
    <div style={{ position: 'absolute', left: '88%', bottom: '35%', zIndex: 13 }}>
      <div className="cutout"><NoEntrySign scale={1.2} /></div>
    </div>
  </section>;

export { SkillsScene };
