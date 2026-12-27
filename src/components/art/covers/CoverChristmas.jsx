import React from 'react';
import Benny from '../Benny.jsx';
import Ruby from '../Ruby.jsx';
import Snowball from '../Snowball.jsx';
import Ollie from '../Ollie.jsx';
import ChristmasTree from '../ChristmasTree.jsx';
import { Gift, Moon, PineTree, Sparkle, StarShape } from '../SnowyBits.jsx';

export default function CoverChristmas() {
  return (
    <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cov1-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06112b" />
          <stop offset="55%" stopColor="#17366b" />
          <stop offset="100%" stopColor="#4b74a8" />
        </linearGradient>
        <linearGradient id="cov1-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff9ea" />
          <stop offset="100%" stopColor="#c5dcf2" />
        </linearGradient>
        <radialGradient id="cov1-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe9a3" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1152" fill="url(#cov1-sky)" />

      {/* Stars and moon */}
      <g fill="#fff">
        <circle cx="80" cy="90" r="2.5" opacity="0.85" />
        <circle cx="260" cy="150" r="2" opacity="0.7" />
        <circle cx="360" cy="70" r="2.8" opacity="0.8" />
        <circle cx="470" cy="180" r="2.2" opacity="0.75" />
        <circle cx="600" cy="70" r="2.5" opacity="0.8" />
        <circle cx="760" cy="280" r="2.2" opacity="0.75" />
        <circle cx="450" cy="330" r="2" opacity="0.65" />
        <Sparkle x={310} y={220} s={6} opacity={0.8} />
        <Sparkle x={720} y={130} s={7} opacity={0.8} />
        <Sparkle x={520} y={250} s={5} opacity={0.7} />
      </g>
      <Moon x={162} y={170} r={58} />

      {/* Distant hills and pines */}
      <path d="M0 870 Q210 800 430 840 Q650 790 864 850 V1200 H0 Z" fill="#a3c1e2" opacity="0.75" />
      <PineTree x={52} y={940} scale={0.9} fill="#184130" opacity={0.9} />
      <PineTree x={814} y={930} scale={0.94} fill="#184130" opacity={0.9} />
      <PineTree x={772} y={900} scale={0.56} fill="#204b39" opacity={0.8} />
      <PineTree x={118} y={900} scale={0.52} fill="#204b39" opacity={0.8} />

      {/* Warm glow */}
      <circle cx="545" cy="560" r="360" fill="url(#cov1-glow)" />

      {/* Snowy ground */}
      <path d="M0 920 Q220 850 460 890 Q700 930 864 860 V1152 H0 Z" fill="url(#cov1-snow)" />
      <path d="M0 1030 Q250 950 520 990 Q720 1010 864 960 V1152 H0 Z" fill="#dfedfb" opacity="0.85" />

      {/* Little snow-dusted branch for Ollie */}
      <path d="M-20 700 Q90 668 220 678 Q270 682 296 664 Q292 694 262 704 Q160 712 80 728 Q28 736 -20 752 Z" fill="#4a2e1c" />
      <path d="M-10 704 Q92 676 214 684" stroke="#f1f8ff" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.9" />
      <Ollie x={150} y={684} scale={1.04} scarf />

      {/* Decorated tree */}
      <ChristmasTree x={558} y={1004} scale={0.74} starGlow />

      {/* Presents */}
      <Gift x={430} y={1012} scale={0.68} color="#2b6cb0" ribbon="#f4f8ff" rotate={-4} />
      <Gift x={478} y={1022} scale={0.6} color="#2f8f6b" ribbon="#ffe27a" rotate={4} />

      {/* Benny, Ruby and Snowball in the snow */}
      <Snowball x={716} y={1022} scale={1.06} wave />
      <Ruby x={582} y={1002} scale={1.3} flip />
      <Benny x={306} y={978} scale={1.48} wave />

      {/* Sparkles */}
      <StarShape x={676} y={478} r={13} fill="#ffe27a" glow />
      <Sparkle x={380} y={520} s={10} fill="#ffe27a" opacity={0.9} />
      <Sparkle x={262} y={650} s={8} fill="#fff" opacity={0.85} />
      <Sparkle x={790} y={620} s={9} fill="#fff" opacity={0.85} />
      <Sparkle x={520} y={410} s={7} fill="#fff" opacity={0.8} />
      <g fill="#fff" opacity="0.9">
        <circle cx="220" cy="470" r="4" />
        <circle cx="420" cy="430" r="3.5" />
        <circle cx="760" cy="400" r="4" />
        <circle cx="120" cy="420" r="3.5" />
        <circle cx="340" cy="360" r="3" />
      </g>
    </svg>
  );
}
