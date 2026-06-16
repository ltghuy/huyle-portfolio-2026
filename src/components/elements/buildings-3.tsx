// @ts-nocheck
// Machine-generated SVG paper-craft art.
"use client";
import React from "react";

// Deterministic, SSR-stable trig helpers (server/client floats match).
const Rcos = (x) => Math.round(Math.cos(x) * 1e6) / 1e6;
const Rsin = (x) => Math.round(Math.sin(x) * 1e6) / 1e6;

/* ─── Distant City Skyline (Đường chân trời xa — khu chung cư + cao ốc Sài Gòn) ─── */
const DistantCitySkyline = ({ scale = 1, style = {} }) => {
  const s = 1000 * scale;
  return (
    <svg viewBox="0 0 1000 200" overflow="visible"
    style={{ width: s, height: s * 0.2, ...style }}>
      <g opacity="0.85">
        {/* === CLUSTER 1 (left): apartment + office mix === */}
        {/* Apartment block */}
        <rect x="6" y="80" width="48" height="118" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => {
          const lit = (r * 3 + c * 2) % 5 < 3;
          return <rect key={'a1-' + r + '-' + c} x={9 + c * 9} y={84 + r * 5} width="3.5" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <rect x="6" y="76" width="48" height="4" fill="#3a3530" />

        {/* Tall slim office */}
        <rect x="62" y="40" width="22" height="158" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 30 }).map((_, r) => Array.from({ length: 2 }).map((_, c) => {
          const lit = (r * 5 + c * 3) % 6 < 4;
          return <rect key={'b1-' + r + '-' + c} x={66 + c * 9} y={45 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <line x1="73" y1="40" x2="73" y2="26" stroke="#3a3530" strokeWidth="0.8" />
        <circle cx="73" cy="26" r="1" fill="#c83a2a"><animate attributeName="opacity" values="0.4;1;0.4" dur="1.6s" repeatCount="indefinite" /></circle>

        {/* Mid office */}
        <rect x="92" y="95" width="38" height="103" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 19 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 4 + c * 2) % 5 < 3;
          return <rect key={'c1-' + r + '-' + c} x={95 + c * 9} y={99 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Modern condo with green LED accent */}
        <rect x="138" y="55" width="26" height="143" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 27 }).map((_, r) => Array.from({ length: 2 }).map((_, c) => {
          const lit = (r * 7 + c * 3) % 5 < 3;
          return <rect key={'d1-' + r + '-' + c} x={142 + c * 9} y={60 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <line x1="151" y1="60" x2="151" y2="195" stroke="#40e040" strokeWidth="0.8" opacity="0.6">
          <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2.1s" repeatCount="indefinite" />
        </line>

        {/* === CLUSTER 2: residential block + offices === */}
        <rect x="172" y="105" width="42" height="93" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 17 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 3 + c * 2) % 5 < 3;
          return <rect key={'e1-' + r + '-' + c} x={175 + c * 9.5} y={109 + r * 5} width="3.5" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Tall office with antenna */}
        <rect x="222" y="58" width="32" height="140" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 26 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 5 + c * 3) % 6 < 4;
          return <rect key={'f1-' + r + '-' + c} x={226 + c * 9} y={63 + r * 5} width="3.5" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <line x1="238" y1="58" x2="238" y2="40" stroke="#3a3530" strokeWidth="0.8" />
        <line x1="234" y1="50" x2="242" y2="50" stroke="#3a3530" strokeWidth="0.5" />
        <circle cx="238" cy="40" r="1.2" fill="#c83a2a"><animate attributeName="opacity" values="0.4;1;0.4" dur="1.4s" repeatCount="indefinite" /></circle>

        {/* Modern stepped tower */}
        <rect x="262" y="78" width="36" height="120" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        <rect x="268" y="70" width="24" height="8" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        <rect x="274" y="64" width="12" height="6" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 3 + c * 4) % 5 < 3;
          return <rect key={'g1-' + r + '-' + c} x={266 + c * 10} y={84 + r * 5} width="3.5" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* === CLUSTER 3: skyscraper district === */}
        {/* Pink LED tower (Times Square style) */}
        <rect x="308" y="68" width="32" height="130" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 24 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 5 + c * 2) % 5 < 3;
          return <rect key={'h1-' + r + '-' + c} x={312 + c * 9} y={73 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <rect x="310" y="100" width="28" height="22" fill="#c83a8a" opacity="0.5">
          <animate attributeName="opacity" values="0.3;0.7;0.3" dur="2s" repeatCount="indefinite" />
        </rect>

        {/* Crown tower */}
        <rect x="348" y="42" width="38" height="156" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 29 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 5 + c * 3) % 6 < 4;
          return <rect key={'i1-' + r + '-' + c} x={352 + c * 8} y={47 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        {/* Stepped crown */}
        <rect x="356" y="32" width="22" height="10" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        <rect x="362" y="22" width="10" height="10" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        <line x1="367" y1="22" x2="367" y2="8" stroke="#3a3530" strokeWidth="0.8" />
        <circle cx="367" cy="8" r="1.2" fill="#c83a2a"><animate attributeName="opacity" values="0.4;1;0.4" dur="1.6s" repeatCount="indefinite" /></circle>

        {/* === CLUSTER 4: condos + hotels === */}
        <rect x="394" y="98" width="34" height="100" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 18 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 4 + c * 3) % 5 < 3;
          return <rect key={'j1-' + r + '-' + c} x={398 + c * 9.5} y={102 + r * 5} width="3.5" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Red-brick hotel (Liberty Central style) */}
        <rect x="436" y="115" width="36" height="83" fill="#3a2828" stroke="#5a3838" strokeWidth="0.5" />
        {Array.from({ length: 15 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 3 + c) % 4 < 2;
          return <rect key={'k1-' + r + '-' + c} x={440 + c * 8} y={119 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Tall slim office */}
        <rect x="480" y="55" width="22" height="143" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 27 }).map((_, r) => Array.from({ length: 2 }).map((_, c) => {
          const lit = (r * 5 + c * 4) % 6 < 4;
          return <rect key={'l1-' + r + '-' + c} x={484 + c * 9} y={60 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <line x1="491" y1="55" x2="491" y2="36" stroke="#3a3530" strokeWidth="0.8" />
        <circle cx="491" cy="36" r="1" fill="#c83a2a"><animate attributeName="opacity" values="0.4;1;0.4" dur="1.8s" repeatCount="indefinite" /></circle>

        {/* === CLUSTER 5: mid-block ApartmentBlock + office === */}
        <rect x="510" y="80" width="48" height="118" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 22 }).map((_, r) => Array.from({ length: 5 }).map((_, c) => {
          const lit = (r * 3 + c * 2) % 5 < 3;
          return <rect key={'m1-' + r + '-' + c} x={513 + c * 9} y={84 + r * 5} width="3.5" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <rect x="510" y="76" width="48" height="4" fill="#3a3530" />

        {/* Modern tapered tower */}
        <path d="M566,198 L570,42 Q572,28 580,18 Q588,28 590,42 L594,198 Z"
        fill="#1a2840" stroke="#2a3a50" strokeWidth="0.6" />
        {Array.from({ length: 30 }).map((_, i) => {
          const y = 48 + i * 5;
          const w = 22 - i * 0.12;
          return <line key={'n1-' + i} x1={580 - w / 2} y1={y} x2={580 + w / 2} y2={y} stroke={i % 3 === 0 ? '#f5dc70' : '#3a4a6a'} strokeWidth="0.5" opacity="0.7" />;
        })}
        <line x1="580" y1="18" x2="580" y2="2" stroke="#3a3530" strokeWidth="0.8" />
        <circle cx="580" cy="2" r="1.2" fill="#c83a2a"><animate attributeName="opacity" values="0.3;1;0.3" dur="1.5s" repeatCount="indefinite" /></circle>

        {/* === CLUSTER 6: condos with rooftop antennas === */}
        <rect x="606" y="105" width="42" height="93" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 17 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 4 + c) % 5 < 3;
          return <rect key={'o1-' + r + '-' + c} x={609 + c * 9.5} y={109 + r * 5} width="3.5" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Tall office cylindrical */}
        <path d="M656,198 L658,68 Q658,52 668,48 Q678,52 678,68 L680,198 Z"
        fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 25 }).map((_, r) => Array.from({ length: 2 }).map((_, c) => {
          const lit = (r * 3 + c * 5) % 6 < 4;
          return <rect key={'p1-' + r + '-' + c} x={662 + c * 8} y={75 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        {/* Dome top */}
        <ellipse cx="668" cy="48" rx="11" ry="4" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        <line x1="668" y1="44" x2="668" y2="32" stroke="#3a3530" strokeWidth="0.6" />
        <circle cx="668" cy="32" r="1" fill="#c83a2a"><animate attributeName="opacity" values="0.4;1;0.4" dur="1.7s" repeatCount="indefinite" /></circle>

        {/* === CLUSTER 7: glass office + apartment === */}
        <rect x="688" y="62" width="30" height="136" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 25 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 5 + c * 2) % 5 < 3;
          return <rect key={'q1-' + r + '-' + c} x={691 + c * 8.5} y={67 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        {/* Glass reflection lines */}
        <line x1="697" y1="62" x2="697" y2="198" stroke="#3aa8c8" strokeWidth="0.5" opacity="0.4" />
        <line x1="710" y1="62" x2="710" y2="198" stroke="#3aa8c8" strokeWidth="0.5" opacity="0.4" />

        <rect x="726" y="92" width="40" height="106" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 20 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 3 + c * 2) % 5 < 3;
          return <rect key={'r1-' + r + '-' + c} x={729 + c * 9} y={96 + r * 5} width="3.5" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* === CLUSTER 8: final right area mix === */}
        {/* Tall skyscraper with helipad */}
        <rect x="774" y="50" width="28" height="148" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 28 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 4 + c * 3) % 5 < 3;
          return <rect key={'s1-' + r + '-' + c} x={777 + c * 8} y={55 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        {/* Helipad on top */}
        <ellipse cx="788" cy="50" rx="11" ry="3" fill="#3a4858" stroke="#1a2840" strokeWidth="0.6" />
        <ellipse cx="788" cy="49" rx="9" ry="2" fill="#5a7088" stroke="#1a2840" strokeWidth="0.4" />
        <line x1="788" y1="48" x2="788" y2="36" stroke="#3a3530" strokeWidth="0.6" />
        <circle cx="788" cy="36" r="1" fill="#c83a2a"><animate attributeName="opacity" values="0.4;1;0.4" dur="1.4s" repeatCount="indefinite" /></circle>

        {/* Mid condo */}
        <rect x="806" y="92" width="36" height="106" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 20 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 3 + c * 4) % 5 < 3;
          return <rect key={'t1-' + r + '-' + c} x={809 + c * 8.5} y={96 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Pink LED tower */}
        <rect x="850" y="72" width="28" height="126" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 23 }).map((_, r) => Array.from({ length: 3 }).map((_, c) => {
          const lit = (r * 5 + c * 2) % 5 < 3;
          return <rect key={'u1-' + r + '-' + c} x={853 + c * 8.5} y={77 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <line x1="864" y1="77" x2="864" y2="196" stroke="#e040c0" strokeWidth="1" opacity="0.7">
          <animate attributeName="opacity" values="0.3;0.8;0.3" dur="2s" repeatCount="indefinite" />
        </line>

        {/* Small apartment */}
        <rect x="884" y="118" width="34" height="80" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 14 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 3 + c * 2) % 5 < 3;
          return <rect key={'v1-' + r + '-' + c} x={887 + c * 8} y={122 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}

        {/* Right-edge tall slim */}
        <rect x="926" y="60" width="22" height="138" fill="#1a2840" stroke="#2a3a50" strokeWidth="0.5" />
        {Array.from({ length: 26 }).map((_, r) => Array.from({ length: 2 }).map((_, c) => {
          const lit = (r * 5 + c * 3) % 6 < 4;
          return <rect key={'w1-' + r + '-' + c} x={930 + c * 9} y={65 + r * 5} width="3" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
        <line x1="937" y1="60" x2="937" y2="42" stroke="#3a3530" strokeWidth="0.7" />
        <circle cx="937" cy="42" r="1" fill="#c83a2a"><animate attributeName="opacity" values="0.4;1;0.4" dur="1.5s" repeatCount="indefinite" /></circle>

        {/* Final corner condo */}
        <rect x="956" y="108" width="40" height="90" fill="#1a2a3a" stroke="#2a3a4a" strokeWidth="0.5" />
        {Array.from({ length: 16 }).map((_, r) => Array.from({ length: 4 }).map((_, c) => {
          const lit = (r * 3 + c * 4) % 5 < 3;
          return <rect key={'x1-' + r + '-' + c} x={959 + c * 9} y={112 + r * 5} width="3.5" height="3" fill={lit ? '#f5dc70' : '#3a4a6a'} opacity="0.85" />;
        }))}
      </g>
    </svg>);

};


/* ─── Thu Thiem Tunnel (Hầm Thủ Thiêm) — SIDE view: arch faces left, cars drive INTO it ─── */
const ThuThiemTunnel = ({ scale = 1, style = {} }) => {
  const s = 220 * scale;
  return (
    <svg viewBox="0 0 220 250" overflow="visible" style={{ ...{ width: s, height: s * 1.136, ...style }, height: "680px" }}>
      <defs>
        <linearGradient id="tunnel-depth" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a1510" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#0a0508" stopOpacity="1" />
          <stop offset="100%" stopColor="#000" stopOpacity="1" />
        </linearGradient>
        <linearGradient id="tunnel-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9a8a78" />
          <stop offset="60%" stopColor="#7a6a58" />
          <stop offset="100%" stopColor="#5a4a38" />
        </linearGradient>
      </defs>

      {/* === TALL HILL/GREENERY on top of tunnel === */}
      <path d="M0,150 Q35,60 110,40 Q170,50 220,110 L220,250 L0,250 Z"
      fill="#7a6a48" stroke="#4a3a18" strokeWidth="2" />
      {/* Mountain ridge texture lines */}
      <path d="M30,120 Q80,75 130,68" fill="none" stroke="#5a4a28" strokeWidth="1" opacity="0.5" />
      <path d="M50,140 Q100,98 160,92" fill="none" stroke="#5a4a28" strokeWidth="1" opacity="0.4" />
      {/* Greenery — multiple layers for depth */}
      <ellipse cx="40" cy="130" rx="50" ry="28" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" />
      <ellipse cx="105" cy="80" rx="60" ry="22" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.5" />
      <ellipse cx="180" cy="120" rx="45" ry="22" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.5" />
      <ellipse cx="70" cy="50" rx="45" ry="18" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1.2" opacity="0.85" />
      <ellipse cx="160" cy="55" rx="40" ry="16" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1.2" opacity="0.85" />
      {/* Trees on top */}
      <circle cx="20" cy="120" r="10" fill="#5a9a48" />
      <circle cx="50" cy="115" r="12" fill="#4a8a38" />
      <circle cx="90" cy="70" r="13" fill="#5a9a48" />
      <circle cx="125" cy="65" r="11" fill="#4a8a38" />
      <circle cx="155" cy="80" r="12" fill="#5a9a48" />
      <circle cx="185" cy="110" r="10" fill="#4a8a38" />
      <circle cx="210" cy="125" r="9" fill="#5a9a48" />
      {/* Tree trunks for height */}
      <rect x="48" y="115" width="4" height="14" fill="#5a3a18" />
      <rect x="88" y="70" width="4" height="16" fill="#5a3a18" />
      <rect x="123" y="65" width="4" height="14" fill="#5a3a18" />

      {/* === CONCRETE FACADE on the LEFT (where cars enter) === */}
      <path d="M0,248 L0,165 Q4,158 14,156 L14,248 Z"
      fill="url(#tunnel-wall)" stroke="#4a3a28" strokeWidth="2" />

      {/* === ARCH ENTRANCE (faces left, TALLER for cars to enter) === */}
      {/* Outer arch frame — concrete */}
      <path d="M14,248 L14,195 Q14,150 60,150 Q106,150 106,195 L106,248 Z"
      fill="#8a7a60" stroke="#4a3a18" strokeWidth="2.5" />
      {/* Inner archway — dark interior where cars disappear */}
      <path d="M22,248 L22,200 Q22,160 60,160 Q98,160 98,200 L98,248 Z"
      fill="url(#tunnel-depth)" stroke="#2a1810" strokeWidth="2" />
      {/* Arch trim band (light color) */}
      <path d="M22,200 Q22,160 60,160 Q98,160 98,200"
      fill="none" stroke="#daca9a" strokeWidth="2.5" />
      {/* Inner arch second level */}
      <path d="M28,200 Q28,168 60,168 Q92,168 92,200"
      fill="none" stroke="#aa9a78" strokeWidth="1.2" opacity="0.7" />

      {/* === DARK TUNNEL INTERIOR (cars disappear into this) === */}
      {/* Road descending into tunnel — perspective trapezoid */}
      <path d="M22,248 L30,200 L90,200 L98,248 Z" fill="#1a1510" />
      {/* Lane divider in tunnel */}
      <line x1="60" y1="210" x2="60" y2="248" stroke="#daa520" strokeWidth="1.5" strokeDasharray="4,3" opacity="0.8" />

      {/* === CEILING LIGHTS inside tunnel — flicker animation === */}
      <circle cx="38" cy="188" r="2" fill="#ffe080" opacity="0.95">
        <animate attributeName="opacity" values="0.5;1;0.5" dur="2s" repeatCount="indefinite" />
      </circle>
      <circle cx="60" cy="178" r="2" fill="#ffe080" opacity="0.95">
        <animate attributeName="opacity" values="0.7;1;0.7" dur="2.4s" repeatCount="indefinite" />
      </circle>
      <circle cx="82" cy="188" r="2" fill="#ffe080" opacity="0.95">
        <animate attributeName="opacity" values="0.6;1;0.6" dur="1.8s" repeatCount="indefinite" />
      </circle>
      {/* Additional smaller lights deeper in (fading into dark) */}
      <circle cx="50" cy="204" r="1.2" fill="#daa860" opacity="0.6">
        <animate attributeName="opacity" values="0.4;0.8;0.4" dur="2.1s" repeatCount="indefinite" />
      </circle>
      <circle cx="70" cy="204" r="1.2" fill="#daa860" opacity="0.6">
        <animate attributeName="opacity" values="0.5;0.9;0.5" dur="1.9s" repeatCount="indefinite" />
      </circle>

      {/* === Sign above the arch === */}
      {/* Blue HẦM THỦ THIÊM sign on top of arch */}
      <rect x="32" y="138" width="56" height="14" rx="1" fill="#1a4a78" stroke="#0a2a48" strokeWidth="0.8" />
      <text x="60" y="148" fontFamily="sans-serif" fontSize="7" fontWeight="bold" fill="white" textAnchor="middle">THU THIEM TUNNEL</text>

      {/* No-entry circle */}
      <circle cx="106" cy="144" r="5" fill="#c83030" stroke="#fff" strokeWidth="0.8" />
      <rect x="102" y="143" width="8" height="2" fill="#fff" />

      {/* Speed limit sign (60 km/h) */}
      <circle cx="14" cy="144" r="5" fill="white" stroke="#c83030" strokeWidth="1.2" />
      <text x="14" y="146.5" fontFamily="sans-serif" fontSize="5" fontWeight="bold" fill="#1a1510" textAnchor="middle">60</text>

      {/* === ROAD APPROACHING TUNNEL (in front, where cars drive) === */}
      <rect x="0" y="240" width="22" height="10" fill="#3a3530" />
      <rect x="2" y="244" width="6" height="1.6" fill="#fff" opacity="0.7" />
      <rect x="12" y="244" width="6" height="1.6" fill="#fff" opacity="0.7" />

      {/* === FAR-SIDE WALL (right of arch) === */}
      <path d="M106,248 L106,195 Q106,150 130,150 L130,248 Z"
      fill="#8a7a60" stroke="#4a3a18" strokeWidth="2" />
      {/* Outer ridge — going further into mountain */}
      <path d="M130,248 L130,150 Q140,148 158,154 L158,248 Z" fill="#7a6a48" stroke="#4a3a18" strokeWidth="1.5" />
      <path d="M158,248 L158,154 Q175,160 195,164 L195,248 Z" fill="#6a5a38" stroke="#4a3a18" strokeWidth="1.5" />
      <path d="M195,248 L195,164 Q210,170 220,176 L220,248 Z" fill="#5a4a28" stroke="#4a3a18" strokeWidth="1.5" />

      {/* Greenery on top of right side */}
      <ellipse cx="115" cy="150" rx="8" ry="3" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1" />
      <ellipse cx="145" cy="152" rx="10" ry="3" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1" />
      <ellipse cx="180" cy="158" rx="12" ry="4" fill="#3a7a3a" stroke="#2a5a2a" strokeWidth="1" />
      <ellipse cx="210" cy="170" rx="8" ry="3" fill="#4a8a4a" stroke="#2a5a2a" strokeWidth="1" />

      {/* Drainage grate on left wall */}
      <rect x="5" y="240" width="6" height="6" fill="#3a2a18" stroke="#1a1008" strokeWidth="0.4" />
      <line x1="5" y1="242" x2="11" y2="242" stroke="#1a1008" strokeWidth="0.3" />
      <line x1="5" y1="244" x2="11" y2="244" stroke="#1a1008" strokeWidth="0.3" />
    </svg>);

};


/* ─── Water Pillar (Trụ cáp treo cắm xuống mặt nước) — large steel cable car support tower ─── */
const WaterPillar = ({ scale = 1, height = 200, style = {} }) => {
  const s = 60 * scale;
  const h = height * scale;
  return (
    <svg viewBox={`0 0 60 ${height}`} overflow="visible" style={{ width: s, height: h, ...style }}>
      <defs>
        <linearGradient id="pillar-grad" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#5a5a5a" />
          <stop offset="50%" stopColor="#9a9a9a" />
          <stop offset="100%" stopColor="#5a5a5a" />
        </linearGradient>
      </defs>

      {/* === MAIN TOWER COLUMN (gray steel, tapered with widened top + base) === */}
      {/* Wide top platform/shoulders */}
      <path d={`M5,30 L10,15 L50,15 L55,30 L52,40 L8,40 Z`}
      fill="url(#pillar-grad)" stroke="#2a2a2a" strokeWidth="2" strokeLinejoin="round" />
      {/* Top horizontal arm (where cable attaches) */}
      <rect x="8" y="22" width="44" height="6" fill="#6a6a6a" stroke="#2a2a2a" strokeWidth="1.5" />
      <line x1="30" y1="15" x2="30" y2="22" stroke="#3a3a3a" strokeWidth="1.2" />
      {/* Cable attachment hooks at top */}
      <circle cx="30" cy="15" r="3" fill="#daa520" stroke="#7a5010" strokeWidth="1" />
      <circle cx="30" cy="15" r="1.5" fill="#3a2a18" />

      {/* === MAIN COLUMN (slim middle, wider at base) === */}
      <path d={`M14,40 L18,${height - 25} L42,${height - 25} L46,40 Z`}
      fill="url(#pillar-grad)" stroke="#2a2a2a" strokeWidth="2" strokeLinejoin="round" />
      {/* Highlight band on left */}
      <path d={`M16,40 L20,${height - 25}`} fill="none" stroke="#bababa" strokeWidth="1.5" opacity="0.6" />
      {/* Shadow band on right */}
      <path d={`M44,40 L40,${height - 25}`} fill="none" stroke="#3a3a3a" strokeWidth="1.5" opacity="0.7" />

      {/* === INTERNAL STRUCTURE (X-bracing visible through cutouts) === */}
      {Array.from({ length: Math.floor((height - 80) / 40) }).map((_, i) => {
        const y1 = 50 + i * 40;
        const y2 = y1 + 35;
        return (
          <g key={i} stroke="#3a3a3a" strokeWidth="1" opacity="0.7">
            <line x1="22" y1={y1} x2="38" y2={y2} />
            <line x1="38" y1={y1} x2="22" y2={y2} />
            <line x1="22" y1={y1} x2="38" y2={y1} />
          </g>);

      })}

      {/* === BASE PLATFORM (wider, in water) === */}
      <path d={`M10,${height - 25} L18,${height - 25} L18,${height - 8} L10,${height - 8} Z`}
      fill="#7a7a7a" stroke="#2a2a2a" strokeWidth="1.5" />
      <path d={`M42,${height - 25} L50,${height - 25} L50,${height - 8} L42,${height - 8} Z`}
      fill="#7a7a7a" stroke="#2a2a2a" strokeWidth="1.5" />
      <rect x="10" y={height - 25} width="40" height="4" fill="#5a5a5a" stroke="#2a2a2a" strokeWidth="1" />

      {/* === GREEN ALGAE/MOSS at water line === */}
      <ellipse cx="30" cy={height - 8} rx="22" ry="3" fill="#3a7a3a" opacity="0.6" />
      <path d={`M14,${height - 10} Q18,${height - 13} 22,${height - 10}`} fill="#3a7a3a" stroke="none" />
      <path d={`M38,${height - 10} Q42,${height - 13} 46,${height - 10}`} fill="#3a7a3a" stroke="none" />

      {/* === WATER SPLASH + RIPPLE at base === */}
      <ellipse cx="30" cy={height - 4} rx="26" ry="3" fill="#5a98c8" opacity="0.55" />
      <ellipse cx="30" cy={height - 4} rx="32" ry="4" fill="none" stroke="#a8d8e8" strokeWidth="1.5" opacity="0.65" />
      <ellipse cx="30" cy={height - 2} rx="36" ry="3.5" fill="none" stroke="#a8d8e8" strokeWidth="1" opacity="0.4" />
    </svg>);

};


/* ─── Sun Wheel Đà Nẵng (Vòng quay Mặt Trời) — distant background view ─── */
const SunWheel = ({ scale = 1, style = {} }) => {
  const s = 240 * scale;
  const cx = 120,cy = 120,r = 90;
  // 24 spokes & 24 cabins
  const N = 24;
  return (
    <svg viewBox="0 0 240 220" overflow="visible" style={{ ...{ width: s, height: s * 0.917, ...style }, height: "520px" }}>
      <defs>
        <radialGradient id="sw-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8a8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#fff8a8" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Soft glow halo */}
      <circle cx={cx} cy={cy} r={r + 14} fill="url(#sw-glow)" opacity="0.7" />

      {/* === Wheel rotating group (slow rotation) === */}
      <g style={{ transformOrigin: cx + 'px ' + cy + 'px', animation: 'sunwheel-spin 60s linear infinite' }}>
        {/* Outer rim — double ring */}
        <circle cx={cx} cy={cy} r={r} fill="none" stroke="#daa520" strokeWidth="3.5" style={{ opacity: 0.3 }} />
        <circle cx={cx} cy={cy} r={r - 6} fill="none" stroke="#c8a020" strokeWidth="1.5" opacity="0.8" />

        {/* Spokes */}
        {Array.from({ length: N }).map((_, i) => {
          const a = i / N * Math.PI * 2;
          const x1 = cx + Rcos(a) * 8;
          const y1 = cy + Rsin(a) * 8;
          const x2 = cx + Rcos(a) * (r - 2);
          const y2 = cy + Rsin(a) * (r - 2);
          return <line key={'sp' + i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#daa520" strokeWidth="1.2" opacity="0.85" />;
        })}

        {/* Cabins on rim — gold + red alternating, illuminated */}
        {Array.from({ length: N }).map((_, i) => {
          const a = i / N * Math.PI * 2;
          const cx2 = cx + Rcos(a) * r;
          const cy2 = cy + Rsin(a) * r;
          const colors = ['#c83030', '#daa520', '#f0c060', '#daa520'];
          const color = colors[i % 4];
          return (
            <g key={'c' + i}>
              {/* Cabin glow */}
              <circle cx={cx2} cy={cy2} r="6" fill={color} opacity="0.4" />
              {/* Cabin body — small rounded rect (axis-aligned for distant view) */}
              <rect x={cx2 - 4} y={cy2 - 3} width="8" height="6" rx="2" fill={color} stroke="#1a1510" strokeWidth="0.6" />
              {/* Window */}
              <rect x={cx2 - 3} y={cy2 - 2} width="6" height="3" fill="#f8e8a0" opacity="0.85" />
              {/* Connector to rim */}
              <line x1={cx2} y1={cy2 - 4} x2={cx + Rcos(a) * (r - 2)} y2={cy + Rsin(a) * (r - 2)} stroke="#3a3530" strokeWidth="0.5" opacity="0.6" />
            </g>);

        })}

        {/* Central hub */}
        <circle cx={cx} cy={cy} r="10" fill="#5a4030" stroke="#1a1510" strokeWidth="1.5" />
        <circle cx={cx} cy={cy} r="5" fill="#daa520" stroke="#1a1510" strokeWidth="1" />
        <circle cx={cx} cy={cy} r="2" fill="#1a1510" />
      </g>

      {/* === Support structure (does NOT rotate) === */}
      {/* A-frame support legs */}
      <line x1={cx} y1={cy} x2={cx - 70} y2="215" stroke="#5a5a5a" strokeWidth="4" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx + 70} y2="215" stroke="#5a5a5a" strokeWidth="4" strokeLinecap="round" />
      <line x1={cx} y1={cy} x2={cx - 50} y2="215" stroke="#7a7a7a" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      <line x1={cx} y1={cy} x2={cx + 50} y2="215" stroke="#7a7a7a" strokeWidth="2.5" strokeLinecap="round" opacity="0.7" />
      {/* Cross bracing on legs */}
      <line x1={cx - 35} y1="180" x2={cx - 25} y2="180" stroke="#5a5a5a" strokeWidth="1.5" />
      <line x1={cx + 25} y1="180" x2={cx + 35} y2="180" stroke="#5a5a5a" strokeWidth="1.5" />
      <line x1={cx - 50} y1="200" x2={cx - 30} y2="200" stroke="#5a5a5a" strokeWidth="1.5" />
      <line x1={cx + 30} y1="200" x2={cx + 50} y2="200" stroke="#5a5a5a" strokeWidth="1.5" />
      {/* Base platform */}
      <rect x={cx - 80} y="213" width="160" height="6" fill="#5a4030" stroke="#1a1510" strokeWidth="1" />
    </svg>);

};


/* ─── Bà Nà Hills Castle — French medieval-style castle background ─── */
const BaNaHillsCastle = ({ scale = 1, style = {} }) => {
  const s = 360 * scale;
  return (
    <svg viewBox="0 0 360 280" overflow="visible" style={{ width: s, height: s * 0.778, ...style }}>
      <defs>
        <linearGradient id="bna-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#a89880"/>
          <stop offset="50%" stopColor="#988870"/>
          <stop offset="100%" stopColor="#786858"/>
        </linearGradient>
        <linearGradient id="bna-roof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#c8a868"/>
          <stop offset="100%" stopColor="#8a6840"/>
        </linearGradient>
      </defs>

      {/* === MAIN OUTER WALL (long horizontal castle wall base) === */}
      <rect x="20" y="180" width="320" height="70" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="2"/>
      {/* Crenellations (battlements) along top of wall */}
      {Array.from({length:20}).map((_,i)=>(
        <rect key={'cren'+i} x={22+i*16} y="172" width="10" height="10" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="1.2"/>
      ))}
      {/* Vertical stripes (banners) */}
      {[60, 120, 180, 240, 300].map((x,i)=>(
        <rect key={'banner'+i} x={x} y="190" width="4" height="40" fill="#daa520" opacity="0.7" stroke="#5a3010" strokeWidth="0.5"/>
      ))}
      {/* Stone texture lines */}
      <line x1="20" y1="200" x2="340" y2="200" stroke="#5a4a38" strokeWidth="0.6" opacity="0.4"/>
      <line x1="20" y1="220" x2="340" y2="220" stroke="#5a4a38" strokeWidth="0.6" opacity="0.4"/>
      <line x1="20" y1="240" x2="340" y2="240" stroke="#5a4a38" strokeWidth="0.6" opacity="0.4"/>

      {/* === CENTRAL CASTLE COMPLEX (main body) === */}
      <rect x="110" y="100" width="140" height="80" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="2"/>
      <line x1="110" y1="120" x2="250" y2="120" stroke="#5a4a38" strokeWidth="0.6" opacity="0.5"/>
      <line x1="110" y1="140" x2="250" y2="140" stroke="#5a4a38" strokeWidth="0.6" opacity="0.5"/>
      <line x1="110" y1="160" x2="250" y2="160" stroke="#5a4a38" strokeWidth="0.6" opacity="0.5"/>
      {/* Main entrance arch */}
      <path d="M170,180 L170,150 Q170,130 180,130 Q190,130 190,150 L190,180 Z"
        fill="#2a1a0a" stroke="#5a3010" strokeWidth="1.2"/>
      {/* Arched windows on main body */}
      <path d="M125,140 L125,120 Q125,110 132,110 Q139,110 139,120 L139,140 Z"
        fill="#3a78a8" stroke="#3a2a18" strokeWidth="0.8"/>
      <path d="M148,140 L148,120 Q148,110 155,110 Q162,110 162,120 L162,140 Z"
        fill="#3a78a8" stroke="#3a2a18" strokeWidth="0.8"/>
      <path d="M200,140 L200,120 Q200,110 207,110 Q214,110 214,120 L214,140 Z"
        fill="#3a78a8" stroke="#3a2a18" strokeWidth="0.8"/>
      <path d="M222,140 L222,120 Q222,110 229,110 Q236,110 236,120 L236,140 Z"
        fill="#3a78a8" stroke="#3a2a18" strokeWidth="0.8"/>

      {/* === BIG ROUND TOWER on the RIGHT === */}
      <rect x="240" y="60" width="60" height="130" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="2"/>
      {/* Crenellated top of tower */}
      {Array.from({length:6}).map((_,i)=>(
        <rect key={'rtcr'+i} x={244+i*10} y="52" width="6" height="10" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="1"/>
      ))}
      {/* Conical roof */}
      <polygon points="240,60 270,15 300,60" fill="url(#bna-roof)" stroke="#5a3010" strokeWidth="2" strokeLinejoin="round"/>
      <line x1="270" y1="15" x2="270" y2="5" stroke="#5a3010" strokeWidth="1.5"/>
      <circle cx="270" cy="3" r="2" fill="#daa520" stroke="#5a3010" strokeWidth="0.6"/>
      {/* Small windows */}
      <rect x="252" y="80" width="6" height="8" fill="#1a3a5a" stroke="#3a2a18" strokeWidth="0.6"/>
      <rect x="276" y="80" width="6" height="8" fill="#1a3a5a" stroke="#3a2a18" strokeWidth="0.6"/>
      <rect x="252" y="110" width="6" height="8" fill="#1a3a5a" stroke="#3a2a18" strokeWidth="0.6"/>
      <rect x="276" y="110" width="6" height="8" fill="#1a3a5a" stroke="#3a2a18" strokeWidth="0.6"/>
      <path d="M258,150 L258,135 Q258,128 263,128 Q268,128 268,135 L268,150 Z"
        fill="#3a78a8" stroke="#3a2a18" strokeWidth="0.7"/>

      {/* === CENTER TALL POINTED TOWER === */}
      <rect x="166" y="50" width="36" height="60" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="2"/>
      <polygon points="166,50 184,12 202,50" fill="url(#bna-roof)" stroke="#5a3010" strokeWidth="2" strokeLinejoin="round"/>
      <line x1="184" y1="12" x2="184" y2="3" stroke="#5a3010" strokeWidth="1.5"/>
      <circle cx="184" cy="2" r="1.5" fill="#daa520"/>
      <rect x="176" y="68" width="6" height="10" fill="#3a78a8" stroke="#3a2a18" strokeWidth="0.6"/>
      <rect x="186" y="68" width="6" height="10" fill="#3a78a8" stroke="#3a2a18" strokeWidth="0.6"/>

      {/* === LEFT MEDIUM TOWER === */}
      <rect x="118" y="80" width="34" height="100" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="2"/>
      <polygon points="118,80 135,42 152,80" fill="url(#bna-roof)" stroke="#5a3010" strokeWidth="2" strokeLinejoin="round"/>
      <line x1="135" y1="42" x2="135" y2="34" stroke="#5a3010" strokeWidth="1.5"/>
      <circle cx="135" cy="33" r="1.5" fill="#daa520"/>
      <rect x="128" y="100" width="5" height="8" fill="#3a78a8" stroke="#3a2a18" strokeWidth="0.5"/>
      <rect x="138" y="100" width="5" height="8" fill="#3a78a8" stroke="#3a2a18" strokeWidth="0.5"/>

      {/* === SMALL TOWERS (decorative spires) at front === */}
      {/* Left mini tower */}
      <rect x="80" y="155" width="20" height="35" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="1.5"/>
      <polygon points="80,155 90,135 100,155" fill="url(#bna-roof)" stroke="#5a3010" strokeWidth="1.5" strokeLinejoin="round"/>
      <line x1="90" y1="135" x2="90" y2="128" stroke="#5a3010" strokeWidth="1"/>
      {/* Right mini tower */}
      <rect x="306" y="155" width="20" height="35" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="1.5"/>
      <polygon points="306,155 316,135 326,155" fill="url(#bna-roof)" stroke="#5a3010" strokeWidth="1.5" strokeLinejoin="round"/>
      <line x1="316" y1="135" x2="316" y2="128" stroke="#5a3010" strokeWidth="1"/>

      {/* Two small front spires near the gate */}
      <rect x="150" y="155" width="14" height="25" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="1.2"/>
      <polygon points="150,155 157,140 164,155" fill="url(#bna-roof)" stroke="#5a3010" strokeWidth="1.2" strokeLinejoin="round"/>
      <rect x="196" y="155" width="14" height="25" fill="url(#bna-wall)" stroke="#3a2a18" strokeWidth="1.2"/>
      <polygon points="196,155 203,140 210,155" fill="url(#bna-roof)" stroke="#5a3010" strokeWidth="1.2" strokeLinejoin="round"/>
    </svg>
  );
};

export { DistantCitySkyline, ThuThiemTunnel, WaterPillar, SunWheel, BaNaHillsCastle };
