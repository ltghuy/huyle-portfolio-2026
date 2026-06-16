// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rcos = (x) => Math.round(Math.cos(x) * 1e6) / 1e6;
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

const Lantern = ({ scale = 1, color = '#c83030', style = {} }) => {
  const lt = color === '#c83030' ? '#e85040' : color === '#daa520' ? '#f0c840' : '#e8a060';
  return (
    <svg viewBox="0 0 30 50" style={{ width: 18 * scale, height: 30 * scale, ...style }}>
      <line x1="15" y1="0" x2="15" y2="8" stroke="#8a6a3a" strokeWidth="1.5" />
      <rect x="11" y="7" width="8" height="4" rx="1" fill="#8a6a3a" stroke="#555" strokeWidth="1" />
      <ellipse cx="15" cy="26" rx="12" ry="16" fill={color} stroke="#555" strokeWidth="2" />
      <ellipse cx="15" cy="26" rx="8" ry="14" fill={lt} opacity="0.35" />
      <line x1="15" y1="42" x2="15" y2="48" stroke={color} strokeWidth="1.5" /><circle cx="15" cy="48" r="1.5" fill={color} />
    </svg>);

};


/* ─── Street Vendor (Quán hàng rong) ─── */
const StreetVendor = ({ scale = 1, style = {} }) => {
  const s = 140 * scale;
  return (
    <svg viewBox="0 0 100 130" overflow="visible" style={{ width: s * 0.71, height: s * 0.93, ...style }}>
      {/* === CART body === */}
      <rect x="15" y="68" width="70" height="28" rx="2" fill="#8a6a3a" stroke="#3a2010" strokeWidth="2.5" />
      <line x1="17" y1="76" x2="83" y2="76" stroke="#5a3a1a" strokeWidth="1" opacity="0.6" />
      <line x1="17" y1="84" x2="83" y2="84" stroke="#5a3a1a" strokeWidth="1" opacity="0.6" />
      <line x1="17" y1="92" x2="83" y2="92" stroke="#5a3a1a" strokeWidth="1" opacity="0.6" />
      {/* Wheels */}
      <circle cx="27" cy="102" r="11" fill="none" stroke="#3a2010" strokeWidth="2.5" />
      <circle cx="27" cy="102" r="2.5" fill="#3a2010" />
      {[0, 60, 120, 180, 240, 300].map((a) => {const r = a * Math.PI / 180;return <line key={a} x1={27 + 3 * Rcos(r)} y1={102 + 3 * Rsin(r)} x2={27 + 10 * Rcos(r)} y2={102 + 10 * Rsin(r)} stroke="#666" strokeWidth="0.8" />;})}
      <circle cx="73" cy="102" r="11" fill="none" stroke="#3a2010" strokeWidth="2.5" />
      <circle cx="73" cy="102" r="2.5" fill="#3a2010" />
      {[0, 60, 120, 180, 240, 300].map((a) => {const r = a * Math.PI / 180;return <line key={'r' + a} x1={73 + 3 * Rcos(r)} y1={102 + 3 * Rsin(r)} x2={73 + 10 * Rcos(r)} y2={102 + 10 * Rsin(r)} stroke="#666" strokeWidth="0.8" />;})}
      {/* Handle */}
      <line x1="85" y1="72" x2="98" y2="58" stroke="#5a3a1a" strokeWidth="3" strokeLinecap="round" />
      {/* === CANOPY === */}
      <path d="M5,42 Q50,18 95,42" fill="#c83030" stroke="#3a2010" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M5,42 L5,48 Q50,24 95,48 L95,42" fill="#a82020" />
      {/* Yellow stripes */}
      <line x1="20" y1="38" x2="22" y2="48" stroke="#daa520" strokeWidth="2.5" />
      <line x1="37" y1="30" x2="37" y2="48" stroke="#daa520" strokeWidth="2.5" />
      <line x1="63" y1="30" x2="63" y2="48" stroke="#daa520" strokeWidth="2.5" />
      <line x1="80" y1="38" x2="78" y2="48" stroke="#daa520" strokeWidth="2.5" />
      {/* Umbrella pole */}
      <line x1="50" y1="28" x2="50" y2="68" stroke="#3a2010" strokeWidth="3" />
      {/* === BOWLS === */}
      <path d="M25,68 Q25,54 37,52 Q49,54 49,68" fill="white" stroke="#3a2010" strokeWidth="2" />
      <ellipse cx="37" cy="55" rx="12" ry="2.5" fill="#d4a860" />
      <path d="M53,68 Q53,54 65,52 Q77,54 77,68" fill="white" stroke="#3a2010" strokeWidth="2" />
      <ellipse cx="65" cy="55" rx="12" ry="2.5" fill="#d4a860" />
      {/* Steam */}
      <path d="M33,50 Q35,40 33,30" fill="none" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
        <animate attributeName="d" values="M33,50 Q35,40 33,30;M33,50 Q31,40 33,30;M33,50 Q35,40 33,30" dur="2s" repeatCount="indefinite" />
      </path>
      <path d="M65,50 Q67,40 65,30" fill="none" stroke="#aaa" strokeWidth="1.5" strokeLinecap="round" opacity="0.6">
        <animate attributeName="d" values="M65,50 Q67,40 65,30;M65,50 Q63,40 65,30;M65,50 Q67,40 65,30" dur="2.3s" repeatCount="indefinite" />
      </path>
      {/* Herbs in bowls */}
      <circle cx="33" cy="55" r="2" fill="#5a9a3a" />
      <circle cx="39" cy="54" r="1.5" fill="#4a8a2a" />
      <circle cx="61" cy="55" r="2" fill="#5a9a3a" />
      <circle cx="69" cy="54" r="1.5" fill="#4a8a2a" />
      {/* Sign */}
      <rect x="41" y="36" width="22" height="14" rx="1" fill="#f5e6a3" stroke="#3a2010" strokeWidth="1.5" />
      <text x="52" y="46" textAnchor="middle" fill="#3a2010" fontSize="7" fontWeight="bold" fontFamily="'Patrick Hand',cursive">Bun Bo</text>
    </svg>);

};


/* ─── Neon Sign ─── floating decoration */
const NeonSign = ({ text = 'CITY VIBES', color = '#f060f0', scale = 1, style = {} }) => {
  const s = 100 * scale;
  return (
    <svg viewBox="0 0 100 30" overflow="visible"
    style={{ width: s, height: s * 0.3, ...style }}>
      <rect x="2" y="2" width="96" height="26" rx="4" fill="#1a1a2a" stroke={color} strokeWidth="2" />
      <text x="50" y="20" fontFamily="serif" fontSize="13" fontWeight="bold" fill={color} textAnchor="middle"
      style={{ filter: `drop-shadow(0 0 4px ${color})` }}>{text}</text>
    </svg>);

};


/* ─── Fireworks burst — colorful sky decoration ─── */
const Fireworks = ({ scale = 1, color = '#f060f0', colors, delay = 0, style = {} }) => {
  const s = 100 * scale;
  // Multicolor palette: caller can pass `colors` array; otherwise derive a
  // vibrant 4-color palette anchored to the legacy `color` prop.
  const palette = colors && colors.length ?
    colors : [color, '#fff8c8', '#f5dc70', '#f060c8'];
  return (
    <svg viewBox="0 0 100 100" overflow="visible"
    style={{ width: s, height: s, ...style }}>
      <g style={{ animation: `fw-burst 2.4s ease-out infinite`, animationDelay: `${delay}s`, transformOrigin: '50px 50px' }}>
        {/* Rays — each ray picks its own color from the palette */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a = i * Math.PI * 2 / 16;
          const x2 = 50 + Rcos(a) * 36;
          const y2 = 50 + Rsin(a) * 36;
          const c = palette[i % palette.length];
          return (
            <line key={i} x1="50" y1="50" x2={x2} y2={y2}
            stroke={c} strokeWidth="1.5" strokeLinecap="round"
            opacity="0.85" />);

        })}
        {/* Outer sparkle dots — offset palette so dots & rays don't match */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a = i * Math.PI * 2 / 16;
          const x = 50 + Rcos(a) * 40;
          const y = 50 + Rsin(a) * 40;
          const c = palette[(i + 2) % palette.length];
          return <circle key={`d-${i}`} cx={x} cy={y} r="2" fill={c} />;
        })}
        {/* Inner mid-ring sparkles — smaller, another color rotation */}
        {Array.from({ length: 8 }).map((_, i) => {
          const a = i * Math.PI * 2 / 8 + Math.PI / 8;
          const x = 50 + Rcos(a) * 22;
          const y = 50 + Rsin(a) * 22;
          const c = palette[(i + 1) % palette.length];
          return <circle key={`m-${i}`} cx={x} cy={y} r="1.3" fill={c} opacity="0.95" />;
        })}
        {/* Center */}
        <circle cx="50" cy="50" r="3" fill="#fff" stroke={palette[0]} strokeWidth="1" />
      </g>
    </svg>);

};


/* ─── Light String (Dây đèn) — colored bulbs strung across ─── */
const LightString = ({ width = 400, color1 = '#f060f0', color2 = '#daa520', color3 = '#2af0f0', scale = 1, style = {} }) => {
  const w = width * scale;
  // Cable curves down in middle (catenary)
  const points = [];
  const bulbCount = Math.floor(width / 18);
  for (let i = 0; i <= bulbCount; i++) {
    const t = i / bulbCount;
    const x = t * width;
    const sag = Rsin(t * Math.PI) * 22;
    const y = 6 + sag;
    points.push({ x, y, color: [color1, color2, color3][i % 3] });
  }
  return (
    <svg viewBox={`0 0 ${width} 50`} overflow="visible"
    style={{ width: w, height: w * (50 / width), ...style }}>
      {/* Cable */}
      <path d={`M0,6 Q${width / 2},${6 + 28} ${width},6`}
      fill="none" stroke="#3a3530" strokeWidth="0.8" opacity="0.6" />
      {/* Bulbs */}
      {points.map((p, i) =>
      <g key={i} className="light-bulb" style={{ animationDelay: `${i * 0.15}s` }}>
          <circle cx={p.x} cy={p.y + 6} r="3.5" fill={p.color}
        style={{ filter: `drop-shadow(0 0 4px ${p.color})` }} />
          <circle cx={p.x} cy={p.y + 6} r="1.5" fill="#fff" opacity="0.7" />
          {/* Wire to bulb */}
          <line x1={p.x} y1={p.y} x2={p.x} y2={p.y + 3} stroke="#3a3530" strokeWidth="0.6" />
        </g>
      )}
    </svg>);

};


/* ─── Big Neon Billboard — vertical/tall sign ─── */
const NeonBillboard = ({ text1 = 'CITY', text2 = 'NIGHT', color = '#f060f0', scale = 1, style = {} }) => {
  const s = 80 * scale;
  return (
    <svg viewBox="0 0 80 100" overflow="visible"
    style={{ width: s, height: s * 1.25, ...style }}>
      {/* Pole */}
      <rect x="36" y="78" width="8" height="22" fill="#3a3530" stroke="#1a1a2a" strokeWidth="1" />
      {/* Billboard frame */}
      <rect x="6" y="8" width="68" height="72" rx="3" fill="#1a1a2a" stroke={color} strokeWidth="2.5"
      style={{ filter: `drop-shadow(0 0 6px ${color})` }} />
      {/* Inner glow */}
      <rect x="10" y="12" width="60" height="64" rx="2" fill="none" stroke={color} strokeWidth="1" opacity="0.5" />
      {/* Text */}
      <text x="40" y="38" fontFamily="serif" fontSize="20" fontWeight="bold" fill={color}
      textAnchor="middle"
      style={{ filter: `drop-shadow(0 0 4px ${color})` }}>{text1}</text>
      <text x="40" y="64" fontFamily="serif" fontSize="20" fontWeight="bold" fill="#daa520"
      textAnchor="middle"
      style={{ filter: `drop-shadow(0 0 4px #daa520)` }}>{text2}</text>
      {/* Decorative line */}
      <line x1="14" y1="46" x2="66" y2="46" stroke={color} strokeWidth="1.2" opacity="0.7" />
      {/* Corner stars */}
      <text x="14" y="20" fontSize="10" fill={color}>★</text>
      <text x="60" y="20" fontSize="10" fill={color}>★</text>
    </svg>);

};


/* ─── Sign Painter Shop (Vẽ Bảng Hiệu) — old sign-painting workshop ─── */
const SignPainter = ({ scale = 1, style = {} }) => {
  const s = 180 * scale;
  return (
    <svg viewBox="0 0 180 130" overflow="visible"
    style={{ width: s, height: s * 0.72, ...style }}>
      {/* Shop facade */}
      <rect x="6" y="38" width="100" height="92" fill="#d8c890" stroke="#5a3a1a" strokeWidth="2" />
      {/* Tile roof */}
      <path d="M2,38 L8,28 L104,28 L110,38 Z" fill="#7a3010" stroke="#3a1a05" strokeWidth="1.5" strokeLinejoin="round" />
      {/* Tile lines */}
      <line x1="6" y1="33" x2="106" y2="33" stroke="#5a1a05" strokeWidth="0.6" opacity="0.6" />
      {/* Main hanging sign — QUẢNG CÁO */}
      <rect x="20" y="44" width="80" height="20" fill="#f5e0c0" stroke="#3a3530" strokeWidth="1.5" />
      <rect x="20" y="44" width="20" height="20" fill="#3a78a8" stroke="#3a3530" strokeWidth="1.5" />
      <text x="30" y="59" fontFamily="serif" fontSize="11" fontWeight="bold" fill="#daa520" textAnchor="middle">SIGN</text>
      <text x="70" y="58" fontFamily="serif" fontSize="9" fontWeight="bold" fill="#c83a2a" textAnchor="middle">PAINTING</text>
      {/* Sign hanging chains */}
      <line x1="20" y1="44" x2="20" y2="38" stroke="#3a3530" strokeWidth="1" />
      <line x1="100" y1="44" x2="100" y2="38" stroke="#3a3530" strokeWidth="1" />

      {/* Shutter door */}
      <rect x="18" y="68" width="32" height="60" fill="#8a6a3a" stroke="#3a2010" strokeWidth="1.5" />
      {Array.from({ length: 10 }).map((_, i) =>
      <line key={i} x1="18" y1={70 + i * 6} x2="50" y2={70 + i * 6} stroke="#5a3a10" strokeWidth="0.6" />
      )}
      
      {/* Small posters on wall */}
      <rect x="56" y="74" width="22" height="32" fill="#f0c878" stroke="#3a3530" strokeWidth="1" />
      <text x="67" y="84" fontFamily="serif" fontSize="6" fontWeight="bold" fill="#c83a2a" textAnchor="middle">BUN BO</text>
      <text x="67" y="94" fontFamily="serif" fontSize="5" fill="#3a3530" textAnchor="middle">ANCIENT CAPITAL</text>
      <ellipse cx="67" cy="100" rx="6" ry="2" fill="#c83a2a" opacity="0.5" />
      
      <rect x="82" y="74" width="22" height="32" fill="#f5e8d0" stroke="#3a3530" strokeWidth="1" />
      <text x="93" y="88" fontFamily="serif" fontSize="6" fontWeight="bold" fill="#daa520" textAnchor="middle">HONDA</text>
      <text x="93" y="98" fontFamily="serif" fontSize="5" fill="#3a3530" textAnchor="middle">DREAM</text>

      {/* Workshop area on right side */}
      {/* Easel with sign being painted */}
      <line x1="118" y1="76" x2="115" y2="128" stroke="#3a2010" strokeWidth="1.8" />
      <line x1="148" y1="76" x2="151" y2="128" stroke="#3a2010" strokeWidth="1.8" />
      <line x1="120" y1="100" x2="146" y2="100" stroke="#3a2010" strokeWidth="1.2" />
      {/* Sign canvas */}
      <rect x="116" y="78" width="36" height="22" fill="#fff" stroke="#3a3530" strokeWidth="1.5" />
      <text x="134" y="91" fontFamily="serif" fontSize="6" fontWeight="bold" fill="#c83a2a" textAnchor="middle">BRIGHT LIGHTS</text>
      <line x1="120" y1="94" x2="148" y2="94" stroke="#3a3530" strokeWidth="0.4" opacity="0.5" />

      {/* Old man sitting and painting */}
      {/* Stool */}
      <rect x="125" y="118" width="10" height="6" fill="#c83a2a" stroke="#5a1a10" strokeWidth="0.8" />
      {/* Body */}
      <rect x="126" y="105" width="10" height="14" fill="#3a3530" stroke="#1a1a10" strokeWidth="0.8" />
      {/* Head */}
      <circle cx="131" cy="100" r="3.5" fill="#e8b888" stroke="#3a3530" strokeWidth="0.8" />
      {/* White hair */}
      <path d="M127,99 Q131,95 135,99" fill="#d0d0d0" stroke="#3a3530" strokeWidth="0.5" />
      {/* Arm holding brush */}
      <line x1="129" y1="107" x2="126" y2="92" stroke="#e8b888" strokeWidth="2" strokeLinecap="round" />
      <line x1="126" y1="92" x2="124" y2="88" stroke="#3a3530" strokeWidth="1.2" strokeLinecap="round" />

      {/* Paint cans on floor */}
      <ellipse cx="110" cy="125" rx="3" ry="1" fill="#5a3a1a" />
      <rect x="107" y="120" width="6" height="6" fill="#c83a2a" stroke="#3a3530" strokeWidth="0.8" />
      <rect x="114" y="121" width="5" height="5" fill="#3a78a8" stroke="#3a3530" strokeWidth="0.8" />
      <rect x="120" y="122" width="5" height="4" fill="#daa520" stroke="#3a3530" strokeWidth="0.8" />

      {/* Cat lying nearby */}
      <ellipse cx="160" cy="124" rx="8" ry="3" fill="white" stroke="#3a3530" strokeWidth="0.8" />
      <circle cx="166" cy="121" r="2.5" fill="white" stroke="#3a3530" strokeWidth="0.8" />
      <path d="M164,119 L163,117 L165,118 Z" fill="#3a3530" />
      <path d="M168,119 L169,117 L167,118 Z" fill="#3a3530" />
      <path d="M154,122 Q149,121 152,118" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M154,122 Q149,121 152,118" fill="none" stroke="#3a3530" strokeWidth="0.5" />

      {/* Tree on right */}
      <rect x="171" y="100" width="4" height="28" fill="#5a3a1a" />
      <ellipse cx="173" cy="92" rx="9" ry="12" fill="#5a9a48" stroke="#3a7028" strokeWidth="1.2" />
      <ellipse cx="170" cy="96" rx="4" ry="5" fill="#6aaa58" opacity="0.7" />
      
      {/* Label */}
      <text x="90" y="142" fontFamily="serif" fontSize="9" fontWeight="bold" fill="#7a5a3a" textAnchor="middle">SIGN PAINTING</text>
    </svg>);

};


/* ─── Hàng Rong (Street Vendors) — vendors + kids playing ─── */
const HangRong = ({ scale = 1, style = {} }) => {
  const s = 180 * scale;
  return (
    <svg viewBox="0 0 180 130" overflow="visible"
    style={{ width: s, height: s * 0.72, ...style }}>
      {/* Awning */}
      <path d="M40,38 L120,38 L120,28 L42,28 Z" fill="#fff" stroke="#3a3530" strokeWidth="1.5" />
      {/* Awning stripes */}
      <rect x="42" y="28" width="10" height="10" fill="#c83a2a" />
      <rect x="62" y="28" width="10" height="10" fill="#c83a2a" />
      <rect x="82" y="28" width="10" height="10" fill="#c83a2a" />
      <rect x="102" y="28" width="10" height="10" fill="#c83a2a" />
      {/* Awning frame */}
      <line x1="40" y1="38" x2="40" y2="42" stroke="#3a3530" strokeWidth="1" />
      <line x1="120" y1="38" x2="120" y2="42" stroke="#3a3530" strokeWidth="1" />

      {/* Storefront wall */}
      <rect x="44" y="42" width="74" height="74" fill="#e8d8a0" stroke="#5a3a1a" strokeWidth="1.5" />
      {/* Folding gate */}
      {Array.from({ length: 14 }).map((_, i) =>
      <line key={i} x1={46 + i * 5} y1="46" x2={46 + i * 5} y2="110" stroke="#8a7a62" strokeWidth="1.5" />
      )}
      <rect x="44" y="42" width="74" height="74" fill="none" stroke="#5a3a1a" strokeWidth="1.5" />

      {/* Vendors sitting */}
      {/* Vendor 1 - woman with nón lá */}
      <circle cx="62" cy="80" r="4" fill="#e8b888" stroke="#3a3530" strokeWidth="0.8" />
      <polygon points="62,72 55,80 69,80" fill="#e8dcc0" stroke="#3a3530" strokeWidth="1" />
      <ellipse cx="62" cy="80" rx="7" ry="1" fill="none" stroke="#3a3530" strokeWidth="0.6" />
      {/* Body */}
      <path d="M58,85 Q55,98 59,108 L67,108 Q70,98 67,85 Z" fill="#3a78a8" stroke="#1a4a78" strokeWidth="0.8" />
      
      {/* Vendor 2 - older man with bag */}
      <circle cx="85" cy="68" r="4" fill="#e8b888" stroke="#3a3530" strokeWidth="0.8" />
      <ellipse cx="85" cy="65" rx="4.5" ry="2" fill="#e8e0d0" />
      {/* Body */}
      <path d="M80,72 Q77,85 82,100 L90,100 Q93,85 90,72 Z" fill="#5a8a5a" stroke="#3a6a3a" strokeWidth="0.8" />
      {/* Basket of goods */}
      <path d="M70,78 L88,78 L86,86 L72,86 Z" fill="#daa520" stroke="#5a3a10" strokeWidth="0.8" strokeLinejoin="round" />
      <line x1="72" y1="80" x2="86" y2="80" stroke="#5a3a10" strokeWidth="0.4" />
      <line x1="73" y1="82" x2="85" y2="82" stroke="#5a3a10" strokeWidth="0.4" />
      
      {/* Vendor 3 - older man on stool */}
      <circle cx="103" cy="72" r="4" fill="#e8b888" stroke="#3a3530" strokeWidth="0.8" />
      {/* Hat */}
      <path d="M99,69 L107,69 L107,72 L99,72 Z" fill="#5a8a5a" stroke="#3a3530" strokeWidth="0.6" />
      <path d="M97,72 L109,72" stroke="#3a3530" strokeWidth="0.8" />
      <path d="M99,75 Q103,82 107,75" fill="#7a5a3a" stroke="#3a2010" strokeWidth="0.6" />
      <path d="M99,79 Q103,90 107,79" fill="#5a8a5a" stroke="#3a6a3a" strokeWidth="0.8" />
      
      {/* === STREET CART (small Bún Bò cart) === */}
      <rect x="6" y="78" width="32" height="22" fill="#fff" stroke="#3a3530" strokeWidth="1.5" />
      <rect x="8" y="80" width="28" height="6" fill="#c83a2a" stroke="#3a3530" strokeWidth="0.8" />
      <text x="22" y="85" fontFamily="serif" fontSize="4" fontWeight="bold" fill="#fff" textAnchor="middle">3-COLOR CHE</text>
      {/* Wheels */}
      <circle cx="14" cy="106" r="5" fill="#1a1a10" stroke="#3a3530" strokeWidth="1" />
      <circle cx="14" cy="106" r="2" fill="#888" />
      <circle cx="32" cy="106" r="5" fill="#1a1a10" stroke="#3a3530" strokeWidth="1" />
      <circle cx="32" cy="106" r="2" fill="#888" />
      {/* Handle */}
      <line x1="38" y1="83" x2="42" y2="80" stroke="#5a3a1a" strokeWidth="1.5" strokeLinecap="round" />
      
      {/* Boy with hat playing — running */}
      <circle cx="40" cy="92" r="3" fill="#e8b888" stroke="#3a3530" strokeWidth="0.6" />
      {/* Hat */}
      <path d="M37,91 L43,91 L43,92 L37,92 Z" fill="#daa520" stroke="#3a3530" strokeWidth="0.5" />
      {/* Body */}
      <rect x="38" y="95" width="4" height="6" fill="#3a78a8" stroke="#1a4a78" strokeWidth="0.6" />
      {/* Legs running */}
      <line x1="39" y1="101" x2="36" y2="108" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />
      <line x1="41" y1="101" x2="44" y2="108" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />
      <ellipse cx="35" cy="109" rx="2" ry="0.8" fill="#3a3530" />
      <ellipse cx="45" cy="109" rx="2" ry="0.8" fill="#3a3530" />
      
      {/* Dog running with kid */}
      <ellipse cx="124" cy="106" rx="6" ry="3" fill="white" stroke="#3a3530" strokeWidth="0.8" />
      <circle cx="130" cy="103" r="2.5" fill="white" stroke="#3a3530" strokeWidth="0.8" />
      <path d="M128,101 L127,99 L129,100 Z" fill="#3a3530" />
      <path d="M131,101 L132,99 L130,100 Z" fill="#3a3530" />
      <circle cx="130" cy="103" r="0.4" fill="#000" />
      <line x1="120" y1="105" x2="116" y2="108" stroke="#3a3530" strokeWidth="2" strokeLinecap="round" />
      <line x1="125" y1="108" x2="125" y2="112" stroke="#3a3530" strokeWidth="1.5" strokeLinecap="round" />
      <line x1="129" y1="108" x2="129" y2="112" stroke="#3a3530" strokeWidth="1.5" strokeLinecap="round" />
      {/* Tail wagging */}
      <path d="M118,104 Q114,100 116,98" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" />
      <path d="M118,104 Q114,100 116,98" fill="none" stroke="#3a3530" strokeWidth="0.5" />

      {/* Hanging lamp */}
      <line x1="80" y1="42" x2="80" y2="48" stroke="#3a3530" strokeWidth="0.6" />
      <ellipse cx="80" cy="52" rx="4" ry="5" fill="#daa520" stroke="#3a3530" strokeWidth="0.8" />
      <ellipse cx="80" cy="52" rx="9" ry="6" fill="#f5dc70" opacity="0.25" />

      {/* Floor tiles */}
      <rect x="42" y="112" width="78" height="3" fill="#c0a878" stroke="#5a3a1a" strokeWidth="0.5" />

      {/* Label */}
      <text x="90" y="128" fontFamily="serif" fontSize="9" fontWeight="bold" fill="#7a5a3a" textAnchor="middle">STREET FOOD</text>
    </svg>);

};


/* ─── Traffic Light (Đèn tín hiệu giao thông 3 đèn) ─── */
const TrafficLight = ({ scale = 1, style = {} }) => {
  const s = 60 * scale;
  return (
    <svg viewBox="0 0 30 80" overflow="visible" style={{ width: s * 0.5, height: s * 1.33, ...style }}>
      <rect x="13" y="40" width="4" height="38" fill="#3a3530" stroke="#1a1510" strokeWidth="0.6" />
      <rect x="11" y="76" width="8" height="3" fill="#1a1510" />
      <rect x="6" y="4" width="18" height="38" rx="3" fill="#1a1510" stroke="#3a3530" strokeWidth="1.2" />
      <rect x="6" y="4" width="18" height="2" fill="#3a3530" />
      {/* RED light — TWO red phases matching car stops: 22-37% (light 1) and 63-78% (light 2) */}
      <circle cx="15" cy="13" r="4.5" fill="#5a1010" stroke="#1a1510" strokeWidth="0.6">
        <animate attributeName="fill"
        values="#5a1010; #5a1010; #ff2020; #ff2020; #5a1010; #5a1010; #ff2020; #ff2020; #5a1010; #5a1010"
        keyTimes="0; 0.22; 0.23; 0.37; 0.38; 0.63; 0.64; 0.78; 0.79; 1"
        dur="14s" repeatCount="indefinite" />
      </circle>
      {/* YELLOW light — brief transitions before & after each red */}
      <circle cx="15" cy="23" r="4.5" fill="#5a4a10" stroke="#1a1510" strokeWidth="0.6">
        <animate attributeName="fill"
        values="#5a4a10; #5a4a10; #ffdc40; #5a4a10; #5a4a10; #ffdc40; #5a4a10; #5a4a10; #ffdc40; #5a4a10; #5a4a10; #ffdc40; #5a4a10"
        keyTimes="0; 0.20; 0.22; 0.23; 0.36; 0.38; 0.39; 0.61; 0.63; 0.64; 0.77; 0.79; 1"
        dur="14s" repeatCount="indefinite" />
      </circle>
      {/* GREEN light — ON when cars are moving */}
      <circle cx="15" cy="33" r="4.5" fill="#1a4a1a" stroke="#1a1510" strokeWidth="0.6">
        <animate attributeName="fill"
        values="#40e040; #40e040; #1a4a1a; #1a4a1a; #40e040; #40e040; #1a4a1a; #1a4a1a; #40e040; #40e040"
        keyTimes="0; 0.20; 0.22; 0.38; 0.40; 0.61; 0.63; 0.79; 0.81; 1"
        dur="14s" repeatCount="indefinite" />
      </circle>
      <path d="M5,4 L4,2 L26,2 L25,4 Z" fill="#3a3530" />
    </svg>);

};


/* ─── Stop Sign (Biển STOP đỏ) ─── */
const StopSign = ({ scale = 1, style = {} }) => {
  const s = 50 * scale;
  return (
    <svg viewBox="0 0 30 70" overflow="visible" style={{ width: s * 0.43, height: s * 1, ...style }}>
      <rect x="13" y="28" width="4" height="40" fill="#888" stroke="#3a3530" strokeWidth="0.6" />
      <rect x="11" y="66" width="8" height="3" fill="#1a1510" />
      <polygon points="9,4 21,4 27,10 27,22 21,28 9,28 3,22 3,10"
      fill="#c83030" stroke="#fff" strokeWidth="1.5" />
      <polygon points="9,4 21,4 27,10 27,22 21,28 9,28 3,22 3,10"
      fill="none" stroke="#3a1010" strokeWidth="0.5" />
      <text x="15" y="19" fontFamily="sans-serif" fontSize="7" fontWeight="bold" fill="#fff" textAnchor="middle">STOP</text>
    </svg>);

};


/* ─── Directional Arrow Sign (Biển chỉ đường) ─── */
const ArrowSign = ({ scale = 1, dir = 'right', color = '#3a78a8', style = {} }) => {
  const s = 50 * scale;
  return (
    <svg viewBox="0 0 36 70" overflow="visible" style={{ width: s * 0.51, height: s * 1, ...style }}>
      <rect x="16" y="28" width="4" height="40" fill="#888" stroke="#3a3530" strokeWidth="0.6" />
      <rect x="14" y="66" width="8" height="3" fill="#1a1510" />
      {dir === 'right' ?
      <polygon points="2,8 22,8 22,4 34,16 22,28 22,24 2,24" fill={color} stroke="#fff" strokeWidth="1.2" /> :

      <polygon points="34,8 14,8 14,4 2,16 14,28 14,24 34,24" fill={color} stroke="#fff" strokeWidth="1.2" />
      }
    </svg>);

};


/* ─── No Entry Sign (Biển cấm) ─── */
const NoEntrySign = ({ scale = 1, style = {} }) => {
  const s = 50 * scale;
  return (
    <svg viewBox="0 0 30 70" overflow="visible" style={{ width: s * 0.43, height: s * 1, ...style }}>
      <rect x="13" y="28" width="4" height="40" fill="#888" stroke="#3a3530" strokeWidth="0.6" />
      <rect x="11" y="66" width="8" height="3" fill="#1a1510" />
      <circle cx="15" cy="16" r="13" fill="#c83030" stroke="#fff" strokeWidth="2" />
      <rect x="6" y="14" width="18" height="4" fill="#fff" stroke="#fff" strokeWidth="0.4" />
    </svg>);

};


/* ─── Speed Limit Sign (Biển giới hạn tốc độ) ─── */
const SpeedSign = ({ scale = 1, limit = '40', style = {} }) => {
  const s = 50 * scale;
  return (
    <svg viewBox="0 0 30 70" overflow="visible" style={{ width: s * 0.43, height: s * 1, ...style }}>
      <rect x="13" y="28" width="4" height="40" fill="#888" stroke="#3a3530" strokeWidth="0.6" />
      <rect x="11" y="66" width="8" height="3" fill="#1a1510" />
      <circle cx="15" cy="16" r="13" fill="#fff" stroke="#c83030" strokeWidth="3" />
      <text x="15" y="21" fontFamily="sans-serif" fontSize="11" fontWeight="bold" fill="#1a1a1a" textAnchor="middle">{limit}</text>
    </svg>);

};


/* ─── Pedestrian Crossing Sign (Biển người đi bộ) ─── */
const CrosswalkSign = ({ scale = 1, style = {} }) => {
  const s = 50 * scale;
  return (
    <svg viewBox="0 0 30 70" overflow="visible" style={{ width: s * 0.43, height: s * 1, ...style }}>
      <rect x="13" y="28" width="4" height="40" fill="#888" stroke="#3a3530" strokeWidth="0.6" />
      <rect x="11" y="66" width="8" height="3" fill="#1a1510" />
      <polygon points="15,2 28,15 15,28 2,15" fill="#f8c020" stroke="#1a1510" strokeWidth="1.5" />
      {/* Pedestrian icon — centered horizontally on sign center (x=15) */}
      <circle cx="15" cy="10" r="1.5" fill="#1a1010" />
      <path d="M15,12 L15,18 M13,14 L17,14 M15,18 L13,22 M15,18 L17,22" stroke="#1a1010" strokeWidth="1.2" strokeLinecap="round" fill="none" />
    </svg>);

};


/* ─── LED Billboard (Biển hiệu LED treo trên tòa nhà) ─── */
const LEDBillboard = ({ scale = 1, width = 80, height = 28, text = 'SAIGON', color = '#c83030', style = {} }) => {
  const patternId = 'led-pattern-' + text.replace(/\s/g, '');
  const shadowStyle = { filter: 'drop-shadow(0 0 3px ' + color + ')' };
  return (
    <svg viewBox={'0 0 ' + (width + 8) + ' ' + (height + 8)} overflow="visible"
    style={{ width: (width + 8) * scale, height: (height + 8) * scale, ...style }}>
      <rect x="2" y="2" width={width + 4} height={height + 4} rx="2" fill="#1a1510" stroke="#3a3530" strokeWidth="1.2" />
      <rect x="4" y="4" width={width} height={height} fill="#1a1a2a" stroke="#3a3530" strokeWidth="0.5" />
      <defs>
        <pattern id={patternId} x="0" y="0" width="3" height="3" patternUnits="userSpaceOnUse">
          <circle cx="1.5" cy="1.5" r="0.3" fill="#3a3530" />
        </pattern>
      </defs>
      <rect x="4" y="4" width={width} height={height} fill={'url(#' + patternId + ')'} />
      <text x={(width + 8) / 2} y={(height + 8) / 2 + 3}
      fontFamily="sans-serif" fontSize={Math.min(height * 0.55, 14)}
      fontWeight="bold" fill={color} textAnchor="middle" style={shadowStyle}>
        {text}
        <animate attributeName="opacity" values="0.7;1;0.7" dur="1.4s" repeatCount="indefinite" />
      </text>
      <rect x="0" y="6" width="3" height="4" fill="#3a3530" />
      <rect x={width + 5} y="6" width="3" height="4" fill="#3a3530" />
      <rect x="0" y={height - 2} width="3" height="4" fill="#3a3530" />
      <rect x={width + 5} y={height - 2} width="3" height="4" fill="#3a3530" />
    </svg>);

};


/* ─── Saigon Drone Show — drones rise up and form "EVAN ♥ SAI GON" text ─── */
const SaigonDroneShow = ({ scale = 1, style = {} }) => {
  const s = 560 * scale;
  // Letter patterns — 5 cols × 5 rows for each glyph (X = drone, . = empty)
  const patterns = {
    E: ['XXXXX', 'X....', 'XXXX.', 'X....', 'XXXXX'],
    V: ['X...X', 'X...X', 'X...X', '.X.X.', '..X..'],
    A: ['.XXX.', 'X...X', 'XXXXX', 'X...X', 'X...X'],
    N: ['X...X', 'XX..X', 'X.X.X', 'X..XX', 'X...X'],
    S: ['.XXXX', 'X....', '.XXX.', '....X', 'XXXX.'],
    I: ['XXXXX', '..X..', '..X..', '..X..', 'XXXXX'],
    G: ['.XXXX', 'X....', 'X..XX', 'X...X', '.XXXX'],
    O: ['.XXX.', 'X...X', 'X...X', 'X...X', '.XXX.'],
    // Heart glyph — two lobes on top, point at bottom
    '♥': ['XX.XX', 'XXXXX', 'XXXXX', '.XXX.', '..X..']
  };
  // Text split into 3 lines (per Evan's request): EVAN / ♥ / SAI GON
  const lines = ['EVAN', '♥', 'SAI GON'];
  const cellSize = 5;
  const letterSpacing = 2;  // cols between glyphs
  const spaceWidth = 3;     // narrower gap for ' '
  const lineGap = 3;        // empty rows between text lines
  const glyphRows = 5;

  // Measure each line's width in cols
  const measureLine = (line) => {
    let cols = 0;
    for (let i = 0; i < line.length; i++) {
      cols += line[i] === ' ' ? spaceWidth : 5;
      if (i < line.length - 1) cols += letterSpacing;
    }
    return cols;
  };
  const lineCols = lines.map(measureLine);
  const totalCols = Math.max(...lineCols);
  const totalRows = lines.length * glyphRows + (lines.length - 1) * lineGap;

  const dronesAll = [];
  const heartDrones = [];   // tracked separately so we can color them red

  lines.forEach((line, lineIdx) => {
    const xStart = (totalCols - lineCols[lineIdx]) / 2; // center each line
    const yBase = lineIdx * (glyphRows + lineGap);
    let xOffset = xStart;
    for (let i = 0; i < line.length; i++) {
      const ch = line[i];
      if (ch === ' ') {
        xOffset += spaceWidth + letterSpacing;
        continue;
      }
      const p = patterns[ch];
      const isHeart = ch === '♥';
      for (let row = 0; row < 5; row++) {
        for (let col = 0; col < 5; col++) {
          if (p[row][col] === 'X') {
            const drone = {
              x: (xOffset + col) * cellSize + cellSize / 2,
              y: (yBase + row) * cellSize + cellSize / 2
            };
            (isHeart ? heartDrones : dronesAll).push(drone);
          }
        }
      }
      xOffset += 5 + letterSpacing;
    }
  });
  const w = totalCols * cellSize;
  const h = totalRows * cellSize;

  // Add some "swarm" drones that arrive earlier and surround the text
  const swarmDrones = [];
  for (let i = 0; i < 40; i++) {
    const angle = i / 40 * Math.PI * 2;
    const rx = w * 0.7 + i % 3 * 10;
    const ry = h * 0.55 + i % 3 * 8;
    swarmDrones.push({
      x: w / 2 + Rcos(angle) * rx,
      y: h / 2 + Rsin(angle) * ry,
      delay: 0.05 * i
    });
  }

  return (
    <svg viewBox={'-30 -20 ' + (w + 60) + ' ' + (h + 60)} overflow="visible"
    style={{ width: s, height: s * (h + 60) / (w + 60), ...style }}>
      <defs>
        <radialGradient id="drone-glow">
          <stop offset="0%" stopColor="#fff8c8" stopOpacity="1" />
          <stop offset="40%" stopColor="#ffe080" stopOpacity="0.7" />
          <stop offset="100%" stopColor="#ffc040" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="drone-glow-heart">
          <stop offset="0%" stopColor="#fff0f0" stopOpacity="1" />
          <stop offset="40%" stopColor="#ff8898" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#e83a4a" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Swarm circle drones (arrive first, surround the text) */}
      {swarmDrones.map((d, i) =>
      <g key={'sw-' + i} className="drone-rise" style={{ animationDelay: d.delay + 's' }}>
          <circle cx={d.x} cy={d.y} r="2.2" fill="url(#drone-glow)" />
          <circle cx={d.x} cy={d.y} r="0.9" fill="#fff8c8" />
        </g>
      )}

      {/* Drones forming "EVAN  SAI GON" text (warm gold) */}
      {dronesAll.map((d, i) => {
        const delay = 4 + i * 0.035; // staggered, after swarm
        return (
          <g key={'d-' + i} className="drone-rise" style={{ animationDelay: delay + 's' }}>
            <circle cx={d.x} cy={d.y} r="2.5" fill="url(#drone-glow)" />
            <circle cx={d.x} cy={d.y} r="1.1" fill="#fff8c8" />
          </g>);

      })}

      {/* Heart drones — same rise animation, warm-red glow */}
      {heartDrones.map((d, i) => {
        const delay = 5.2 + i * 0.05;
        return (
          <g key={'h-' + i} className="drone-rise drone-heart" style={{ animationDelay: delay + 's' }}>
            <circle cx={d.x} cy={d.y} r="2.8" fill="url(#drone-glow-heart)" />
            <circle cx={d.x} cy={d.y} r="1.2" fill="#ffe6ea" />
          </g>);

      })}
    </svg>);

};


/* ─── Crosswalk (Vạch kẻ đường người đi bộ — fits on road only, points toward building entrance) ─── */
const Crosswalk = ({ scale = 1, style = {} }) => {
  const s = 42 * scale;
  return (
    <svg viewBox="0 0 42 60" overflow="visible" style={{ width: s, height: s * 1.43, ...style }}>
      {/* Zebra stripes — 5 horizontal bars stacked vertically (fits on road, perpendicular to pedestrian path) */}
      {Array.from({ length: 5 }).map((_, i) => {
        const y = 1 + i * 12;
        return (
          <rect key={i}
          x="2" y={y} width="38" height="7"
          fill="#f0f0ec"
          stroke="#8a8580" strokeWidth="0.4"
          opacity="0.95"
          rx="0.6" />);

      })}
      {/* Top highlight on each stripe for 3D depth */}
      {Array.from({ length: 5 }).map((_, i) => {
        const y = 1 + i * 12;
        return (
          <rect key={'h-' + i}
          x="2" y={y} width="38" height="2"
          fill="#ffffff" opacity="0.55" rx="0.6" />);

      })}
    </svg>);

};

export { Lantern, StreetVendor, NeonSign, Fireworks, LightString, NeonBillboard, SignPainter, HangRong, TrafficLight, StopSign, ArrowSign, NoEntrySign, SpeedSign, CrosswalkSign, LEDBillboard, SaigonDroneShow, Crosswalk };
