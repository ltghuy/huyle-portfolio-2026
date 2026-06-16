"use client";
import React from "react";
import { BabyChick, BambooBush, BambooFence, BananaTree, Bird, BroadTree, BuffaloPlow, Cloud, CoconutTree, Dragon, DuckCoop, Flower, FruitTree, GrassTuft, Ground, Haystack, MountainRange, PondDuck, RiceField, Rooster, StarFruitTree, TallBananaTree, ThatchedHut, VietnameseVillageBackdrop, VillagePond, WhiteHen } from "@/components/elements";

const HeroScene = () =>
<section className="scene" style={{ width: '200vw' }} data-scene="hero" data-vehicle="bike" data-screen-label="01 — Hello">
    <Ground type="paddy" />

    {/* Mountain range backdrop — furthest layer (sky-line) */}
    <div data-parallax="0.05" style={{ position: 'absolute', left: '15%', bottom: '38%', zIndex: 4 }}>
      <div className="cutout-sm" style={{ opacity: 0.65 }}><MountainRange scale={1.6} /></div>
    </div>

    {/* Vietnamese village landscape (distant view) — spans the ENTIRE Hero section (200vw) */}
    <div data-parallax="0.08" style={{ position: 'absolute', left: 0, right: 0, bottom: '28%', zIndex: 5, opacity: 0.8, display: 'flex', flexWrap: 'nowrap', fontSize: 0, overflow: 'hidden', filter: 'blur(0.4px)', pointerEvents: 'none' }}>
      <div className="cutout-sm" style={{ display: 'block', marginRight: '-2px' }}><VietnameseVillageBackdrop scale={1.5} /></div>
      <div className="cutout-sm" style={{ display: 'block', transform: 'scaleX(-1)', marginRight: '-2px' }}><VietnameseVillageBackdrop scale={1.5} /></div>
      <div className="cutout-sm" style={{ display: 'block', marginRight: '-2px' }}><VietnameseVillageBackdrop scale={1.5} /></div>
      <div className="cutout-sm" style={{ display: 'block', transform: 'scaleX(-1)' }}><VietnameseVillageBackdrop scale={1.5} /></div>
    </div>

    {/* Sky — Sun moved to global dynamic celestial element (see <App />) */}
    <div data-parallax="0.25" style={{ position: 'absolute', left: '2%', top: '2%' }}>
      <div className="cutout anim-float-slow"><Cloud scale={2.8} /></div>
    </div>
    <div data-parallax="0.35" style={{ position: 'absolute', right: '15%', top: '10%' }}>
      <div className="cutout anim-float" style={{ animationDelay: '2s' }}><Cloud scale={1.8} /></div>
    </div>
    <div data-parallax="0.3" style={{ position: 'absolute', left: '42%', top: '4%' }}>
      <div className="cutout anim-float" style={{ animationDelay: '2.8s' }}><Cloud scale={2} /></div>
    </div>

    {/* Dragon flying high — z-index 6 so the global celestial sun (z=4) tucks neatly behind it */}
    <div data-parallax="0.12" style={{ position: 'absolute', left: '52%', top: '1%', zIndex: 6 }}>
      <div className="cutout anim-dragon"><Dragon scale={1.8} /></div>
    </div>

    {/* Birds */}
    <div data-parallax="0.2" style={{ position: 'absolute', left: '30%', top: '14%' }}>
      <div className="anim-float" style={{ animationDelay: '0.5s' }}><Bird scale={2.2} /></div>
    </div>
    <div data-parallax="0.2" style={{ position: 'absolute', left: '36%', top: '18%' }}>
      <div className="anim-float" style={{ animationDelay: '1.2s' }}><Bird scale={1.6} /></div>
    </div>
    <div data-parallax="0.2" style={{ position: 'absolute', left: '70%', top: '13%' }}>
      <div className="anim-float" style={{ animationDelay: '0.8s' }}><Bird scale={1.8} /></div>
    </div>

    {/* Hero text — shifted right and up */}
    <div style={{ position: 'absolute', left: '10%', bottom: '57%', zIndex: 20 }}>
      <div style={{ fontSize: 36, fontFamily: "'Caveat',cursive", color: '#9a8a7a', transform: 'rotate(-1deg)' }}>Hello! 👋</div>
      <div className="hw-hero" style={{ marginTop: 4, color: '#2a2520', fontSize: 68 }}>
        I'm <span className="c-vn-red">Huy Le</span>
      </div>
      <div className="hw-title" style={{ fontSize: 36, marginTop: 8, color: '#5a5048' }}> Software Engineer · AI-Native Development

    </div>
      <div className="hw" style={{ fontSize: 26, marginTop: 14, color: '#9a8a7a' }}>From the Mekong Delta, Vietnam 🇻🇳</div>
    </div>

    {/* === DISTANT HORIZON TREELINE (varied silhouette layer behind everything) === */}
    {/* Mix of coconut, broad, mai, and bamboo trees with varied scales — never overlaps adjacent scenes */}
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '15%', bottom: '27%', zIndex: 5, opacity: 0.45, animationDuration: '7s' }}>
      <CoconutTree scale={1.3} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '20%', bottom: '27%', zIndex: 4, opacity: 0.4, animationDelay: '1.2s', animationDuration: '6.5s' }}>
      <BroadTree scale={1.1} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '26%', bottom: '27%', zIndex: 5, opacity: 0.5, animationDelay: '0.5s', animationDuration: '7.5s' }}>
      <CoconutTree scale={1.8} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '32%', bottom: '27%', zIndex: 4, opacity: 0.4, animationDelay: '1.8s', animationDuration: '6.8s' }}>
      <BambooBush scale={0.9} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '38%', bottom: '27%', zIndex: 5, opacity: 0.45, animationDelay: '0.8s', animationDuration: '7.2s' }}>
      <CoconutTree scale={1.2} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '44%', bottom: '27%', zIndex: 4, opacity: 0.5, animationDelay: '1.5s', animationDuration: '7s' }}>
      <BroadTree scale={1.4} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '52%', bottom: '27%', zIndex: 5, opacity: 0.4, animationDelay: '0.3s', animationDuration: '6.7s' }}>
      <CoconutTree scale={1.6} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '60%', bottom: '27%', zIndex: 4, opacity: 0.45, animationDelay: '1s', animationDuration: '7.3s' }}>
      <BambooBush scale={1.1} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '66%', bottom: '27%', zIndex: 5, opacity: 0.5, animationDelay: '2s', animationDuration: '6.9s' }}>
      <CoconutTree scale={1.4} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '72%', bottom: '27%', zIndex: 4, opacity: 0.4, animationDelay: '0.6s', animationDuration: '7.4s' }}>
      <BroadTree scale={1.2} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '78%', bottom: '27%', zIndex: 5, opacity: 0.45, animationDelay: '1.3s', animationDuration: '7.1s' }}>
      <CoconutTree scale={1} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '84%', bottom: '27%', zIndex: 4, opacity: 0.4, animationDelay: '0.4s', animationDuration: '7.6s' }}>
      <BambooBush scale={0.95} />
    </div>
    <div className="cutout-sm anim-sway" style={{ position: 'absolute', left: '90%', bottom: '27%', zIndex: 5, opacity: 0.45, animationDelay: '1.7s', animationDuration: '6.9s' }}>
      <CoconutTree scale={1.5} />
    </div>

        {/* Rice field — wider, with buffalo and haystack */}
    <div className="cutout" style={{ position: 'absolute', left: '36%', bottom: '24%', zIndex: 11, opacity: 0.9 }}>
      <RiceField scale={3.2} />
    </div>
    <div className="cutout" style={{ position: 'absolute', left: '42%', bottom: '25%', zIndex: 60 }}>
      <BuffaloPlow scale={2.6} />
    </div>
    {/* Haystack — right of buffalo, on ground (FOREGROUND — covers character) */}
    <div className="cutout" style={{ position: 'absolute', left: '58%', bottom: '23%', zIndex: 60 }}>
      <Haystack scale={3.2} />
    </div>

    {/* === CHICKEN FAMILY at haystack base — animated === */}
    {/* Rooster pecking grain at base of haystack */}
    <div className="cutout anim-peck" style={{ position: 'absolute', left: '55%', bottom: '25%', zIndex: 13 }}>
      <Rooster scale={1.1} />
    </div>
    {/* White hen pecking grain on the other side */}
    <div className="cutout anim-peck-2" style={{ position: 'absolute', left: '65%', bottom: '25%', zIndex: 13 }}>
      <WhiteHen scale={1} />
    </div>
    {/* Baby chicks hopping and waddling around the parents */}
    <div className="cutout anim-hop" style={{ position: 'absolute', left: '58%', bottom: '25%', zIndex: 14 }}>
      <div className="anim-waddle"><BabyChick scale={0.9} /></div>
    </div>
    <div className="cutout anim-hop-2" style={{ position: 'absolute', left: '61%', bottom: '25%', zIndex: 14 }}>
      <div className="anim-waddle-2"><BabyChick scale={0.85} /></div>
    </div>
    <div className="cutout anim-hop-3" style={{ position: 'absolute', left: '67%', bottom: '25%', zIndex: 14 }}>
      <div className="anim-waddle"><BabyChick scale={0.95} /></div>
    </div>
    <div className="cutout anim-hop-4" style={{ position: 'absolute', left: '53%', bottom: '25%', zIndex: 14 }}>
      <div className="anim-waddle-2"><BabyChick scale={0.8} /></div>
    </div>

    {/* Buffalo plowing on rice field */}


    {/* Duck Coop (Chuồng vịt nhỏ) — placed at the base of the starfruit tree (FOREGROUND — covers character) */}
    <div className="cutout" style={{ position: 'absolute', left: '70%', bottom: '24.5%', zIndex: 55 }}>
      <DuckCoop scale={1.6} />
    </div>

    {/* === VIETNAMESE COUNTRYSIDE CLUSTER (left side) === */}
    {/* BIG Bamboo bush — taller than character (FOREGROUND) */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '1%', bottom: '25%', zIndex: 55, animationDelay: '0.3s' }}>
      <BambooBush scale={2.2} />
    </div>

    {/* Banana tree (Cây chuối) — near bamboo (FOREGROUND) */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '8%', bottom: '25%', zIndex: 55, animationDelay: '0.6s' }}>
      <BananaTree scale={2} />
    </div>

    {/* Fruit tree (Cây ăn trái — xoài/cam) behind the hut */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '13%', bottom: '25%', zIndex: 11, animationDelay: '0.9s' }}>
      <FruitTree scale={1.7} fruitColor="#f0a040" />
    </div>

    {/* Tall banana tree BEHIND the hut (taller than house, FOREGROUND) */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '21%', bottom: '25%', zIndex: 55, animationDelay: '0.4s', animationDuration: '5s' }}>
      <TallBananaTree scale={1.7} />
    </div>

    {/* Thatched-roof hut (Nhà tranh) — traditional countryside house (FOREGROUND — covers character) */}
    <div className="cutout" style={{ position: 'absolute', left: '18%', bottom: '25%', zIndex: 60 }}>
      <ThatchedHut scale={2.0} />
    </div>

    {/* Bamboo fence (Hàng rào tre) — in front of the hut */}
    <div className="cutout" style={{ position: 'absolute', left: '23%', bottom: '25%', zIndex: 14 }}>
      <BambooFence scale={1.4} segments={4} />
    </div>

    {/* Small flower clumps along the bamboo fence */}
    <div className="cutout-sm" style={{ position: 'absolute', left: '23.5%', bottom: '25%', zIndex: 15 }}>
      <Flower scale={1.6} color="#f0a0b0" />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '25%', bottom: '25%', zIndex: 15 }}>
      <Flower scale={1.5} color="#daa520" />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '26.5%', bottom: '25%', zIndex: 15 }}>
      <Flower scale={1.4} color="#c8a8d8" />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '28%', bottom: '25%', zIndex: 15 }}>
      <Flower scale={1.5} color="#f0a0b0" />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '29.5%', bottom: '25%', zIndex: 15 }}>
      <Flower scale={1.4} color="#f8c870" />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '31%', bottom: '25%', zIndex: 15 }}>
      <Flower scale={1.5} color="#e870a0" />
    </div>
    {/* Grass tufts mixed in */}
    <div className="cutout-sm" style={{ position: 'absolute', left: '24.3%', bottom: '25%', zIndex: 14 }}>
      <GrassTuft scale={1.3} variant={0} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '27.3%', bottom: '25%', zIndex: 14 }}>
      <GrassTuft scale={1.4} variant={2} />
    </div>
    <div className="cutout-sm" style={{ position: 'absolute', left: '30.3%', bottom: '25%', zIndex: 14 }}>
      <GrassTuft scale={1.3} variant={1} />
    </div>

    {/* Second banana tree — right side of hut (FOREGROUND) */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '32%', bottom: '25%', zIndex: 55, animationDelay: '1.2s' }}>
      <BananaTree scale={1.7} />
    </div>

    {/* Second fruit tree — citrus (orange/lime) — right of second banana */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '34%', bottom: '25%', zIndex: 11, animationDelay: '0.5s' }}>
      <FruitTree scale={1.5} fruitColor="#e83a3a" />
    </div>

    {/* Large mango tree (Cây Xoài) — FOREGROUND, covers character when passing */}
    <div className="cutout anim-sway" style={{ position: 'absolute', right: '12%', bottom: '26%', zIndex: 55, animationDuration: '5s' }}>
      <StarFruitTree scale={2.4} />
    </div>

    {/* === VILLAGE POND (Ao làng) — wider, animated ripples, lotus blooms === */}
    <div className="cutout" style={{ position: 'absolute', left: '80%', bottom: '24%', zIndex: 12 }}>
      <VillagePond scale={1.4} />
    </div>
    {/* Fishing net moved to About scene (straddles river bank boundary) */}
    {/* Two ducks swimming around the pond in elliptical orbit */}
    <div className="anim-duck-swim" style={{ position: 'absolute', left: '83%', bottom: '25.5%', zIndex: 13 }}>
      <div className="anim-duck-paddle"><PondDuck scale={1.4} /></div>
    </div>
    <div className="anim-duck-swim-2" style={{ position: 'absolute', left: '83%', bottom: '26.5%', zIndex: 13 }}>
      <div className="anim-duck-paddle" style={{ animationDelay: '0.4s' }}><PondDuck scale={1.2} /></div>
    </div>

    {/* Coconut trees at far right */}
    <div className="cutout anim-sway" style={{ position: 'absolute', right: '1%', bottom: '25%', zIndex: 13, animationDelay: '0.7s' }}>
      <CoconutTree scale={3} />
    </div>

    {/* Ground decorations — grass + flowers */}
    {([['8%', '#f0b0c0'], ['16%', null], ['38%', '#e8c8a0'], ['82%', '#f0c0b0'], ['90%', null]] as const).map(([l, c], i) =>
  <div key={i} className="cutout-sm" style={{ position: 'absolute', left: l, bottom: c ? '37%' : '36.5%', zIndex: 12 }}>
        {c ? <Flower scale={2.2} color={c} /> : <GrassTuft scale={2.2} variant={i} />}
      </div>
  )}
  </section>;

export { HeroScene };
