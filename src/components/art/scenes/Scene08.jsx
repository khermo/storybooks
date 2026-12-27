import React from 'react';
import Santa from '../Santa.jsx';
import Benny from '../Benny.jsx';
import Ruby from '../Ruby.jsx';
import Snowball from '../Snowball.jsx';
import Ollie from '../Ollie.jsx';
import { Gift, Heart, Moon, PineTree, Sparkle, StringLights } from '../SnowyBits.jsx';

export default function Scene08() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s8-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#07142e" />
          <stop offset="55%" stopColor="#1c3d72" />
          <stop offset="100%" stopColor="#5277a6" />
        </linearGradient>
        <linearGradient id="s8-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff8e8" />
          <stop offset="55%" stopColor="#eef6ff" />
          <stop offset="100%" stopColor="#bfd8f0" />
        </linearGradient>
        <radialGradient id="s8-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd166" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s8-moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff2bf" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#fff2bf" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#s8-sky)" />

      {/* Stars and moon */}
      <g fill="#fff">
        <circle cx="380" cy="110" r="2.5" opacity="0.85" />
        <circle cx="470" cy="196" r="2" opacity="0.7" />
        <circle cx="556" cy="96" r="2.8" opacity="0.8" />
        <circle cx="646" cy="220" r="2" opacity="0.65" />
        <circle cx="810" cy="330" r="2.2" opacity="0.75" />
        <circle cx="410" cy="300" r="2" opacity="0.65" />
        <Sparkle x={430} y={176} s={6} opacity={0.8} />
        <Sparkle x={604} y={168} s={5} opacity={0.7} />
        <Sparkle x={792} y={452} s={7} opacity={0.75} />
      </g>
      <circle cx="734" cy="202" r="170" fill="url(#s8-moonGlow)" />
      <Moon x={734} y={202} r={54} />

      {/* Distant hills and snow */}
      <path d="M0 1010 Q200 950 420 990 Q640 940 864 990 V1400 H0 Z" fill="#a5c0e2" opacity="0.72" />
      <PineTree x={812} y={1090} scale={0.72} fill="#1b4634" opacity={0.9} />
      <PineTree x={748} y={1068} scale={0.46} fill="#214d3a" opacity={0.8} />
      <PineTree x={486} y={1050} scale={0.38} fill="#214d3a" opacity={0.6} />

      {/* Cozy little cottage on the left */}
      <g>
        {/* Wall */}
        <rect x="38" y="578" width="300" height="602" rx="8" fill="#6e3e2b" />
        <rect x="38" y="578" width="300" height="602" rx="8" fill="#3d2115" opacity="0.18" />
        <g stroke="#3b2115" strokeWidth="4" opacity="0.35">
          <path d="M38 664 H338 M38 750 H338 M38 836 H338 M38 1010 H338 M134 664 V900 M228 664 V900" />
        </g>
        {/* Snowy roof */}
        <polygon points="2,596 188,424 374,596" fill="#54301f" />
        <polygon points="2,596 188,424 374,596" fill="#f3f9ff" />
        <polygon points="2,596 188,424 374,596" fill="#c8dcf2" opacity="0.3" />
        <path d="M2 596 Q96 562 188 580 Q280 562 374 596 L374 622 Q280 592 188 608 Q96 592 2 622 Z" fill="#fff8e8" />
        <path d="M78 592 Q150 542 220 496" stroke="#c7dcf1" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.7" />
        {/* Chimney */}
        <rect x="264" y="462" width="40" height="90" rx="6" fill="#7a3a2a" />
        <rect x="256" y="452" width="56" height="18" rx="6" fill="#fff8e8" />
        <path d="M284 438 q20 -18 2 -38 q-14 -16 8 -32" stroke="#dbe8f7" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.45" />
        {/* Glowing window */}
        <circle cx="120" cy="726" r="88" fill="#ffd166" opacity="0.16" />
        <rect x="76" y="674" width="88" height="106" rx="8" fill="#2c160e" />
        <rect x="85" y="683" width="70" height="88" rx="4" fill="#ffd166" />
        <path d="M120 683 V771 M85 727 H155" stroke="#2c160e" strokeWidth="6" />
        <rect x="66" y="778" width="108" height="12" rx="5" fill="#eef6ff" />
        {/* Door with wreath */}
        <rect x="238" y="896" width="76" height="156" rx="10" fill="#3e2014" />
        <rect x="246" y="906" width="60" height="146" rx="8" fill="#5a2f1c" />
        <circle cx="298" cy="984" r="5" fill="#f2c14e" />
        <circle cx="276" cy="962" r="15" fill="#2f8f6b" />
        <circle cx="276" cy="962" r="6" fill="#d64038" />
      </g>

      {/* Ollie perched on the snowy roof peak */}
      <Ollie x={188} y={446} scale={0.7} scarf />

      {/* Warm festive lights overhead */}
      <StringLights from={[20, 240]} to={[844, 226]} sag={42} count={13} bulb={8} />

      {/* Warm glow around the gift-giving spot */}
      <circle cx="460" cy="1010" r="310" fill="url(#s8-warm)" />

      {/* Snowy ground */}
      <path d="M0 1128 Q220 1060 470 1100 Q710 1130 864 1068 V1536 H0 Z" fill="url(#s8-snow)" />
      <path d="M0 1324 Q240 1246 520 1286 Q720 1320 864 1260 V1536 H0 Z" fill="#dfedfb" opacity="0.8" />

      {/* Pines behind the friends on the right */}
      <PineTree x={792} y={1150} scale={0.82} fill="#1b4634" opacity={0.95} />
      <PineTree x={724} y={1112} scale={0.5} fill="#214d3a" opacity={0.9} />

      {/* Santa delivering the presents */}
      <Santa x={268} y={1172} scale={0.98} wave />

      {/* Pile of wrapped presents */}
      <Gift x={366} y={1192} scale={0.76} color="#2f8f6b" ribbon="#ffd166" rotate={-5} />
      <Gift x={524} y={1192} scale={0.76} color="#2b6cb0" ribbon="#f4f8ff" rotate={5} />
      <Gift x={470} y={1108} scale={0.58} color="#7a5bc7" ribbon="#ffe27a" rotate={-6} />
      <Gift x={450} y={1200} scale={1.08} color="#d63c3c" ribbon="#ffd166" />

      {/* Friends gathered around, Ruby's tail tucked behind */}
      <Snowball x={548} y={1220} scale={0.76} cheer />
      <Benny x={624} y={1196} scale={0.84} wave />
      <Ruby x={690} y={1206} scale={0.58} cheer flip />

      {/* Floating hearts and sparkles */}
      <Heart x={530} y={860} size={22} fill="#ff8d9c" opacity={0.85} />
      <Heart x={392} y={808} size={15} fill="#ffd166" opacity={0.8} />
      <Sparkle x={342} y={860} s={10} fill="#ffe27a" opacity={0.9} />
      <Sparkle x={596} y={920} s={9} fill="#ffe27a" opacity={0.9} />
      <Sparkle x={462} y={770} s={8} fill="#fff" opacity={0.85} />
      <Sparkle x={694} y={872} s={8} fill="#ffe27a" opacity={0.85} />

      {/* Snow foreground and little footsteps */}
      <path d="M0 1400 Q190 1326 390 1366 Q610 1406 864 1326 V1536 H0 Z" fill="#f8fcff" />
      <path d="M0 1474 Q280 1394 550 1434 Q740 1454 864 1424 V1536 H0 Z" fill="#d4e7f8" opacity="0.75" />
      <g fill="#c0d8ee" opacity="0.75">
        <ellipse cx="384" cy="1332" rx="15" ry="8" transform="rotate(-16 384 1332)" />
        <ellipse cx="350" cy="1300" rx="13" ry="8" transform="rotate(-16 350 1300)" />
        <ellipse cx="322" cy="1268" rx="12" ry="7" transform="rotate(-16 322 1268)" />
      </g>
      <g fill="#fff" opacity="0.9">
        <circle cx="190" cy="560" r="3.5" />
        <circle cx="470" cy="590" r="4" />
        <circle cx="700" cy="650" r="3" />
        <circle cx="580" cy="510" r="3.5" />
        <circle cx="808" cy="740" r="4" />
        <circle cx="150" cy="1010" r="3" />
      </g>
    </svg>
  );
}
