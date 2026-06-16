"use client";
import React from "react";
import { AncientTree, AquaticPlantStrip, BananaLeafPlant, BigCanopyTree, BigRock, Bird, BroadTree, Cloud, ColorHeader, CypressTree, DenseForestBackdrop, DistantMangrove, FernPlant, Fish, FishSchool, FishingNet, Ground, HangingVine, JungleBush, Lotus, MonsteraPlant, MountainRange, PineTree, RainShower, RoundCanopyTree, StickyNote, TallGrassCluster, TurtleTower, UmbrellaTree, WaterRipple, WaterSplash, Waterfall, WaveLine } from "@/components/elements";

/* ═══════════════════════════════════════════
   SCENE 2 — Cần Thơ (Mekong · About)
   WATER: Boats, lotus, waves
   NO trees in the water — trees only at bank edges
   ═══════════════════════════════════════════ */
const AboutScene = () =>
<section className="scene" style={{ width: '180vw' }} data-scene="about" data-vehicle="boat" data-screen-label="02 — About">
    <Ground type="mekong" />

    {/* === FISHING NET LIFT (Vó đánh cá) — A-frame on Hero bank, X-crossed bamboo poles with curved net over Mekong water === */}
    <div style={{ position: 'absolute', left: '-7%', bottom: '25%', zIndex: 25, pointerEvents: 'none',
    transform: 'scaleX(-1)', transformOrigin: 'center' }}>
      <FishingNet scale={1.9} />
    </div>

    {/* === School of fish swimming under the fishing net (on the water surface) === */}
    <div style={{ position: 'absolute', left: '2%', bottom: '28%', zIndex: 14, pointerEvents: 'none' }}>
      <div className="anim-float-slow" style={{ animationDuration: '5s' }}>
        <FishSchool scale={1.3} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: '8%', bottom: '31%', zIndex: 14, pointerEvents: 'none' }}>
      <div className="anim-float" style={{ animationDuration: '4s', animationDelay: '0.8s' }}>
        <Fish scale={1.1} color="#daa040" />
      </div>
    </div>
    <div style={{ position: 'absolute', left: '5%', bottom: '33%', zIndex: 14, pointerEvents: 'none' }}>
      <div className="anim-float-slow" style={{ animationDuration: '6s', animationDelay: '1.4s' }}>
        <Fish scale={0.9} color="#c85a3a" />
      </div>
    </div>
    <div style={{ position: 'absolute', left: '12%', bottom: '29%', zIndex: 14, pointerEvents: 'none' }}>
      <div className="anim-float" style={{ animationDuration: '4.5s', animationDelay: '0.4s' }}>
        <Fish scale={1} color="#3a78a8" />
      </div>
    </div>

    {/* Mountain backdrop */}
    <div data-parallax="0.08" style={{ position: 'absolute', left: '40%', bottom: '36%', zIndex: 5 }}>
      <div className="cutout-sm" style={{ opacity: 0.5 }}><MountainRange scale={1.4} /></div>
    </div>

    {/* Waves at water surface */}
    <div style={{ position: 'absolute', left: 0, right: 0, bottom: '37%', zIndex: 11, overflow: 'hidden' }}>
      <div style={{ display: 'flex' }}>{Array.from({ length: 18 }).map((_, i) => <WaveLine key={i} width={200} style={{ flexShrink: 0, opacity: 0.5 }} />)}</div>
    </div>

    {/* Animated water ripples scattered on surface */}
    {([['12%', '34%', 0, 1.2], ['28%', '36%', 1.5, 0.9], ['46%', '34.5%', 0.8, 1.1],
  ['62%', '36%', 2.2, 0.8], ['80%', '34%', 1.2, 1], ['92%', '35.5%', 0.5, 1.3]] as const).map(([l, b, d, sc], i) =>
  <div key={i} style={{ position: 'absolute', left: l, bottom: b, zIndex: 12, pointerEvents: 'none' }}>
        <WaterRipple scale={sc} delay={d} />
      </div>
  )}

    {/* Sky */}
    <div data-parallax="0.2" style={{ position: 'absolute', right: '8%', top: '1%' }}>
      <div className="cutout anim-float-slow" style={{ animationDelay: '0.5s' }}><Cloud scale={2.2} /></div>
    </div>
    <div data-parallax="0.3" style={{ position: 'absolute', left: '45%', top: '0%' }}>
      <div className="cutout anim-float" style={{ animationDelay: '1.8s' }}><Cloud scale={1.6} /></div>
    </div>
    <div data-parallax="0.25" style={{ position: 'absolute', left: '15%', top: '5%' }}>
      <div className="cutout anim-float-slow" style={{ animationDelay: '1.2s' }}><Cloud scale={1.4} /></div>
    </div>

    {/* About header */}
    <div style={{ position: 'absolute', left: '3%', top: '3%', zIndex: 20 }}>
      <StickyNote color="note-purple" rotation={-3} style={{ width: 200, textAlign: 'center' }}>
        <ColorHeader text="About Me" />
      </StickyNote>
    </div>

    {/* About text */}
    <div style={{ position: 'absolute', left: '17%', top: '4%', zIndex: 20, maxWidth: 460 }}>
      <div className="hw" style={{ fontSize: 25, lineHeight: 1.5 }}>
        Software Engineer with <strong>4+ years</strong> building production-grade
        web platforms across <strong>healthcare, legal-tech</strong> and <strong>enterprise</strong> domains.
        <br /><br />
        Specialist in <strong>React, Next.js, TypeScript</strong> — focused on <strong>Frontend
        Architecture</strong> &amp; <strong>AI-Native Development</strong>, building products that make
        real-world impact. ⚡
      </div>
    </div>

    {/* Journey card */}
    <div style={{ position: 'absolute', right: '4%', top: '3%', zIndex: 20 }}>
      <StickyNote color="note-gold" rotation={2} style={{ width: 460 }}>
        <h3 style={{ fontFamily: "'Patrick Hand',cursive", fontSize: 30 }}>My Journey 🗺️</h3>
        <div className="hw" style={{ fontSize: 24, lineHeight: 1.7, whiteSpace: 'nowrap' }}>
          🏡 <strong>Vinh Long</strong> — born &amp; raised<br />
          🎓 <strong>Can Tho</strong> — Can Tho University · ~8 years<br />
          🏙️ <strong>Saigon</strong> — Frontend &amp; AI-Native<br />
          🏅 PSM I — Scrum.org
        </div>
      </StickyNote>
    </div>

    {/* (Standalone cargo ghe removed) */}

    {/* === AQUATIC PLANTS (Cây thuỷ sinh) — fills the gap between Hero's village backdrop and the About scene's mangrove forest === */}
    <div data-parallax="0.1" style={{ position: 'absolute', left: '0%', bottom: '32%', zIndex: 6, opacity: 0.85, display: 'flex', flexWrap: 'nowrap', fontSize: 0, pointerEvents: 'none' }}>
      <div className="cutout-sm" style={{ display: 'block', marginRight: '-2px' }}><AquaticPlantStrip scale={1.4} /></div>
      <div className="cutout-sm" style={{ display: 'block', transform: 'scaleX(-1)' }}><AquaticPlantStrip scale={1.4} /></div>
    </div>

    {/* === DISTANT MANGROVE FOREST (Rừng ngập mặn xa) — to the right of Hồ Hoàn Kiếm / Tháp Rùa === */}
    <div className="cutout-sm" style={{ position: 'absolute', left: '70%', bottom: '36%', zIndex: 6, opacity: 0.55 }}>
      <DistantMangrove scale={1.4} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '85%', bottom: '36%', zIndex: 6, opacity: 0.5 }}>
      <DistantMangrove scale={1} />
    </div>

    {/* === MAJESTIC WATERFALL CLUSTER (đá + rừng nhiệt đới rậm đại thụ + dây leo + bọt nước văng) === */}

    {/* === DENSE FOREST BACKDROP — dozens of silhouette trees creating depth === */}
    <div className="cutout-sm" style={{ position: 'absolute', left: '32%', bottom: '36%', zIndex: 3, opacity: 0.9 }}>
      <DenseForestBackdrop scale={1.2} />
    </div>

    {/* === DISTANT TREES — second layer of depth (small, faded, blurred, varied species mixed) === */}
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '36%', bottom: '36%', zIndex: 4, opacity: 0.45, filter: 'blur(0.6px)', animationDelay: '0s', animationDuration: '8s' }}>
      <CypressTree scale={0.9} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '40%', bottom: '36%', zIndex: 4, opacity: 0.45, filter: 'blur(0.6px)', animationDelay: '0.5s', animationDuration: '8.5s' }}>
      <BroadTree scale={0.7} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '46%', bottom: '36%', zIndex: 4, opacity: 0.45, filter: 'blur(0.6px)', animationDelay: '1s', animationDuration: '7.5s' }} data-comment-anchor="cc05d72da5-svg-199-5">
      <UmbrellaTree scale={0.7} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '52%', bottom: '36%', zIndex: 4, opacity: 0.45, filter: 'blur(0.6px)', animationDelay: '1.5s', animationDuration: '8s' }}>
      <RoundCanopyTree scale={0.75} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '58%', bottom: '36%', zIndex: 4, opacity: 0.45, filter: 'blur(0.6px)', animationDelay: '0.8s', animationDuration: '8.2s' }}>
      <PineTree scale={0.85} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '64%', bottom: '36%', zIndex: 4, opacity: 0.45, filter: 'blur(0.6px)', animationDelay: '1.3s', animationDuration: '7.8s' }}>
      <CypressTree scale={0.8} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '70%', bottom: '36%', zIndex: 4, opacity: 0.45, filter: 'blur(0.6px)', animationDelay: '0.3s', animationDuration: '8.5s' }}>
      <BroadTree scale={0.75} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '76%', bottom: '36%', zIndex: 4, opacity: 0.45, filter: 'blur(0.6px)', animationDelay: '1.8s', animationDuration: '8s' }}>
      <UmbrellaTree scale={0.75} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '82%', bottom: '36%', zIndex: 4, opacity: 0.45, filter: 'blur(0.6px)', animationDelay: '1.1s', animationDuration: '7.6s' }}>
      <RoundCanopyTree scale={0.7} />
    </div>

    {/* === MID LAYER — shuffled species, no two same adjacent === */}
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '34%', bottom: '34%', zIndex: 5, opacity: 0.75, animationDelay: '0.6s', animationDuration: '7s' }}>
      <UmbrellaTree scale={1.1} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '42%', bottom: '34%', zIndex: 5, opacity: 0.75, animationDelay: '1.4s', animationDuration: '7.2s' }}>
      <BroadTree scale={1} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '50%', bottom: '34%', zIndex: 5, opacity: 0.75, animationDelay: '0.3s', animationDuration: '6.9s' }}>
      <CypressTree scale={1.2} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '58%', bottom: '34%', zIndex: 5, opacity: 0.75, animationDelay: '1.6s', animationDuration: '7.4s' }}>
      <RoundCanopyTree scale={1.05} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '66%', bottom: '34%', zIndex: 5, opacity: 0.75, animationDelay: '0.8s', animationDuration: '7.1s' }}>
      <PineTree scale={1.15} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '74%', bottom: '34%', zIndex: 5, opacity: 0.75, animationDelay: '1.9s', animationDuration: '6.8s' }}>
      <UmbrellaTree scale={1.05} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '80%', bottom: '34%', zIndex: 5, opacity: 0.75, animationDelay: '0.5s', animationDuration: '7.3s' }}>
      <BroadTree scale={1.1} />
    </div>

    {/* === FOREGROUND — large detailed trees with hanging vines, BIG CANOPY taller than waterfall === */}
    {/* MASSIVE big canopy tree (left) — scaled UP to tower above waterfall (~bottom 60%) */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '32%', bottom: '32%', zIndex: 7, animationDuration: '8s' }}>
      <BigCanopyTree scale={2.1} />
    </div>
    {/* Hanging vines from big canopy left */}
    <div className="anim-sway" style={{ position: 'absolute', left: '36%', bottom: '52%', zIndex: 8, transformOrigin: 'top center', animationDelay: '0.5s', animationDuration: '5s' }}>
      <HangingVine scale={1.1} length={150} />
    </div>
    <div className="anim-sway" style={{ position: 'absolute', left: '43%', bottom: '52%', zIndex: 8, transformOrigin: 'top center', animationDelay: '1.2s', animationDuration: '5.5s' }}>
      <HangingVine scale={0.9} length={120} />
    </div>

    {/* MASSIVE big canopy tree (right) — also taller than waterfall */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '68%', bottom: '32%', zIndex: 7, animationDelay: '1.2s', animationDuration: '8.5s' }}>
      <BigCanopyTree scale={2} />
    </div>
    {/* Hanging vines from big canopy right */}
    <div className="anim-sway" style={{ position: 'absolute', left: '73%', bottom: '52%', zIndex: 8, transformOrigin: 'top center', animationDelay: '0.8s', animationDuration: '5.2s' }}>
      <HangingVine scale={1.1} length={160} />
    </div>
    <div className="anim-sway" style={{ position: 'absolute', left: '79%', bottom: '52%', zIndex: 8, transformOrigin: 'top center', animationDelay: '1.5s', animationDuration: '5.8s' }}>
      <HangingVine scale={0.95} length={130} />
    </div>

    {/* Ancient tree (middle anchor) */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '50%', bottom: '32%', zIndex: 8, animationDelay: '1.5s', animationDuration: '6.8s' }}>
      <AncientTree scale={1.4} />
    </div>
    {/* Hanging vine in middle */}
    <div className="anim-sway" style={{ position: 'absolute', left: '53%', bottom: '46%', zIndex: 9, transformOrigin: 'top center', animationDelay: '0.3s', animationDuration: '5s' }}>
      <HangingVine scale={0.95} length={110} />
    </div>

    {/* Mid-distance medium trees — mixed species (no adjacent duplicates) */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '45%', bottom: '32%', zIndex: 9, animationDelay: '0.5s', animationDuration: '5.5s' }}>
      <UmbrellaTree scale={1.1} />
    </div>
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '56%', bottom: '32%', zIndex: 8, animationDelay: '0.9s', animationDuration: '6.3s' }}>
      <RoundCanopyTree scale={1.2} />
    </div>
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '62%', bottom: '32%', zIndex: 9, animationDelay: '0.3s', animationDuration: '5.8s' }}>
      <BroadTree scale={1.3} />
    </div>
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '83%', bottom: '32%', zIndex: 9, animationDelay: '1.1s', animationDuration: '6.4s' }}>
      <RoundCanopyTree scale={1.05} />
    </div>

    {/* === GROUND LAYER — diverse bushes, ferns, split-leaf plants, tall grass === */}
    <div className="cutout-sm" style={{ position: 'absolute', left: '38%', bottom: '31%', zIndex: 10 }}>
      <BananaLeafPlant scale={0.7} data-comment-anchor="d2c66b9d2a-path-7289-9" />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '42%', bottom: '31%', zIndex: 11 }}>
      <JungleBush scale={1.1} variant={0} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '46%', bottom: '31%', zIndex: 10 }}>
      <TallGrassCluster scale={1.1} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '49%', bottom: '31%', zIndex: 11 }}>
      <FernPlant scale={1} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '54%', bottom: '31%', zIndex: 10 }}>
      <MonsteraPlant scale={1} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '60%', bottom: '31%', zIndex: 11 }}>
      <JungleBush scale={0.95} variant={2} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '64%', bottom: '31%', zIndex: 10 }}>
      <BananaLeafPlant scale={0.95} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '69%', bottom: '31%', zIndex: 11 }}>
      <TallGrassCluster scale={1} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '74%', bottom: '31%', zIndex: 10 }}>
      <MonsteraPlant scale={0.95} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '78%', bottom: '31%', zIndex: 11 }}>
      <JungleBush scale={1} variant={1} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '82%', bottom: '31%', zIndex: 10 }}>
      <FernPlant scale={1.05} />
    </div>

    {/* Birds fluttering between trees and rocks */}
    <div className="anim-bird-flutter" style={{ position: 'absolute', left: '46%', bottom: '54%', zIndex: 16, pointerEvents: 'none' }}>
      <Bird scale={2.2} />
    </div>
    <div className="anim-bird-flutter-2" style={{ position: 'absolute', left: '70%', bottom: '54%', zIndex: 16, pointerEvents: 'none' }}>
      <Bird scale={1.8} />
    </div>
    <div className="anim-bird-flutter-mirror" style={{ position: 'absolute', left: '68%', bottom: '50%', zIndex: 16, pointerEvents: 'none' }}>
      <Bird scale={2} />
    </div>
    <div className="anim-bird-flutter-3" style={{ position: 'absolute', left: '42%', bottom: '50%', zIndex: 16, pointerEvents: 'none' }}>
      <Bird scale={1.6} />
    </div>

    {/* Rain shower over waterfall + Hồ Gươm cluster */}
    <div style={{ position: 'absolute', left: '44%', top: '0%', zIndex: 17, pointerEvents: 'none' }}>
      <RainShower width={520} height={420} />
    </div>

    {/* Waterfall — behind Tháp Rùa */}
    <div className="cutout" style={{ position: 'absolute', left: '52%', bottom: '36%', zIndex: 8 }}>
      <Waterfall scale={1.3} />
    </div>

    {/* Big rocks at the base of waterfall — creating splash zones */}
    <div className="cutout" style={{ position: 'absolute', left: '49%', bottom: '34%', zIndex: 13 }}>
      <BigRock scale={1.4} variant={0} />
    </div>
    <div className="cutout" style={{ position: 'absolute', left: '60%', bottom: '34.5%', zIndex: 13 }}>
      <BigRock scale={1.2} variant={1} />
    </div>
    <div className="cutout" style={{ position: 'absolute', left: '54%', bottom: '33%', zIndex: 14 }}>
      <BigRock scale={0.9} variant={2} />
    </div>
    <div className="cutout" style={{ position: 'absolute', left: '46%', bottom: '33.5%', zIndex: 14 }}>
      <BigRock scale={0.8} variant={2} />
    </div>
    <div className="cutout" style={{ position: 'absolute', left: '65%', bottom: '33%', zIndex: 14 }}>
      <BigRock scale={1} variant={2} />
    </div>

    {/* Water splash effects bursting at waterfall base */}
    <div style={{ position: 'absolute', left: '50%', bottom: '32%', zIndex: 15, pointerEvents: 'none' }}>
      <div className="anim-pulse" style={{ animationDuration: '1.5s' }}>
        <WaterSplash scale={1.2} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: '57%', bottom: '32.5%', zIndex: 15, pointerEvents: 'none' }}>
      <div className="anim-pulse" style={{ animationDuration: '1.8s', animationDelay: '0.4s' }}>
        <WaterSplash scale={0.9} />
      </div>
    </div>
    <div style={{ position: 'absolute', left: '54%', bottom: '31.5%', zIndex: 14, pointerEvents: 'none' }}>
      <div className="anim-pulse" style={{ animationDuration: '1.2s', animationDelay: '0.7s' }}>
        <WaterSplash scale={0.7} />
      </div>
    </div>

    {/* Tháp Rùa (Turtle Tower, Hồ Hoàn Kiếm) — sits on water */}
    <div className="cutout" style={{ position: 'absolute', left: '58%', bottom: '30%', zIndex: 15 }}>
      <TurtleTower scale={2.55} />
    </div>

    {/* Lotus floating on water (NOT on land) */}
    <div className="cutout" style={{ position: 'absolute', left: '25%', bottom: '31%', zIndex: 12 }}>
      <Lotus scale={2} />
    </div>

    {/* Cá Nược (Irrawaddy Dolphin) — moved to App-level fixed wrapper; swims behind the boat in water scenes */}
    <div className="cutout" style={{ position: 'absolute', left: '58%', bottom: '31.5%', zIndex: 12 }}>
      <Lotus scale={1.5} />
    </div>
    <div className="cutout" style={{ position: 'absolute', left: '85%', bottom: '31%', zIndex: 12 }}>
      <Lotus scale={1.7} />
    </div>

    {/* No coconut trees here — this is a water scene (no land for trees) */}

    {/* Birds */}
    <div data-parallax="0.2" style={{ position: 'absolute', left: '30%', top: '12%' }}>
      <div className="anim-float"><Bird scale={2} /></div>
    </div>
    <div data-parallax="0.2" style={{ position: 'absolute', left: '62%', top: '9%' }}>
      <div className="anim-float" style={{ animationDelay: '1s' }}><Bird scale={1.6} /></div>
    </div>
  </section>;

export { AboutScene };
