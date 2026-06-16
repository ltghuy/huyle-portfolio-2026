"use client";
import React from "react";
import { BambooBush, Bird, Cloud, CoconutTree, FlagTower, Flower, GrassTuft, Ground, Lantern, MaiTree, MountainRange, StickyNote } from "@/components/elements";

/* ═══════════════════════════════════════════
   SCENE 6 — Contact (Sunset Beach)
   LAND: Coconut trees, sand, flag tower, mai tree
   NO lotus (no water)
   ═══════════════════════════════════════════ */
const ContactScene = () =>
<section className="scene" style={{ width: '170vw' }} data-scene="contact" data-vehicle="walk" data-screen-label="06 — Contact">
    <Ground type="sand" />

    {/* Sunset overlay */}
    <div style={{ position: 'absolute', inset: 0, zIndex: 1, pointerEvents: 'none',
    background: 'linear-gradient(180deg, rgba(245,170,110,0.10) 0%, rgba(245,140,80,0.18) 50%, transparent 100%)' }}></div>

    {/* Mountain backdrop */}
    <div data-parallax="0.08" style={{ position: 'absolute', left: '25%', bottom: '36%', zIndex: 5 }}>
      <div className="cutout-sm" style={{ opacity: 0.5 }}><MountainRange scale={1.4} /></div>
    </div>

    {/* Sun moved to global dynamic celestial element (see <App />) */}

    {/* Clouds */}
    <div data-parallax="0.2" style={{ position: 'absolute', left: '5%', top: '1%', zIndex: 2 }}>
      <div className="cutout anim-float-slow"><Cloud scale={2.2} /></div>
    </div>
    <div data-parallax="0.3" style={{ position: 'absolute', right: '2%', top: '10%', zIndex: 2 }}>
      <div className="cutout anim-float" style={{ animationDelay: '1.2s' }}><Cloud scale={1.5} /></div>
    </div>

    {/* Main text */}
    <div style={{ position: 'absolute', left: '4%', top: '5%', zIndex: 20 }}>
      <div className="hw-hero" style={{ fontSize: 56 }}>See you again! 👋</div>
      <div className="hw" style={{ fontSize: 30, marginTop: 8, color: '#7a6a5a' }}>Let's build something amazing together</div>
    </div>

    {/* Contact card */}
    <div style={{ position: 'absolute', left: '4%', top: '32%', zIndex: 20 }}>
      <StickyNote color="note-gold" rotation={1} style={{ width: 300 }}>
        <h3 style={{ fontFamily: "'Patrick Hand',cursive", fontSize: 26 }}>Let's connect!</h3>
        <div className="hw" style={{ fontSize: 22, lineHeight: 1.7 }}>
          ✉ letrangiahuy0507@gmail.com<br />
          💼 linkedin.com/in/ltghuy<br />
          🌐 my-porfolio-2022.vercel.app<br />
          📱 +84 79 9668 255
        </div>
      </StickyNote>
    </div>

    {/* Hạ Long Bay — final northernmost destination */}
    {/* Flag Tower — Cột Cờ Hà Nội (moved from Highlights for goodbye-time patriotic farewell) */}
    <div className="cutout" style={{ position: 'absolute', left: '32%', bottom: '25%', zIndex: 13 }}>
      <FlagTower scale={3.5} />
    </div>

    {/* BIG Coconut trees */}
    <div className="cutout anim-sway" style={{ position: 'absolute', right: '3%', bottom: '25%', zIndex: 14 }}>
      <CoconutTree scale={3.8} />
    </div>
    <div className="cutout anim-sway" style={{ position: 'absolute', right: '16%', bottom: '25%', zIndex: 13, animationDelay: '0.7s' }}>
      <CoconutTree scale={2.8} />
    </div>

    {/* Mai tree — at grass tuft level */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '66%', bottom: '30%', zIndex: 13 }}>
      <MaiTree scale={2.4} />
    </div>

    {/* Bamboo bush */}
    <div className="cutout anim-sway" style={{ position: 'absolute', left: '30%', bottom: '25%', zIndex: 13, animationDelay: '0.4s' }}>
      <BambooBush scale={1.8} />
    </div>

    {/* Ground decorations */}
    {([['12%', '#f0b0c0'], ['22%', null], ['40%', '#e8c0b0'], ['58%', null], ['82%', '#f0c0b0']] as const).map(([l, c], i) =>
  <div key={i} className="cutout-sm" style={{ position: 'absolute', left: l, bottom: c ? '37%' : '36.5%', zIndex: 12 }}>
        {c ? <Flower scale={2.3} color={c} /> : <GrassTuft scale={2.2} variant={i} />}
      </div>
  )}

    {/* Birds flying into sunset */}
    <div data-parallax="0.15" style={{ position: 'absolute', left: '48%', top: '9%', zIndex: 2 }}>
      <div className="anim-float" style={{ animationDelay: '0.4s' }}><Bird scale={2} /></div>
    </div>
    <div data-parallax="0.15" style={{ position: 'absolute', left: '53%', top: '14%', zIndex: 2 }}>
      <div className="anim-float" style={{ animationDelay: '1s' }}><Bird scale={1.5} /></div>
    </div>

    {/* Floating lanterns */}
    <div className="cutout anim-lantern" style={{ position: 'absolute', left: '30%', top: '1%', zIndex: 5 }}><Lantern scale={1.5} color="#c83030" /></div>
    <div className="cutout anim-lantern" style={{ position: 'absolute', left: '25%', top: '4%', zIndex: 5, animationDelay: '0.6s' }}><Lantern scale={1.2} color="#daa520" /></div>
  </section>;

export { ContactScene };
