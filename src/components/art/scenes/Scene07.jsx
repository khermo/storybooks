import React from 'react';
import Benny from '../Benny.jsx';
import Ruby from '../Ruby.jsx';
import Snowball from '../Snowball.jsx';
import Ollie from '../Ollie.jsx';
import Santa from '../Santa.jsx';
import ChristmasTree from '../ChristmasTree.jsx';
import { Gift, Heart, Moon, PineTree, Sparkle, StarShape } from '../SnowyBits.jsx';

const STAR = { x: 432, y: 273 };

export default function Scene07() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s7-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06102a" />
          <stop offset="55%" stopColor="#173566" />
          <stop offset="100%" stopColor="#4a70a6" />
        </linearGradient>
        <linearGradient id="s7-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff9e8" />
          <stop offset="55%" stopColor="#eef6ff" />
          <stop offset="100%" stopColor="#c0d9f1" />
        </linearGradient>
        <radialGradient id="s7-starGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff8d6" stopOpacity="0.75" />
          <stop offset="35%" stopColor="#ffe27a" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s7-treeGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe9a3" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#s7-sky)" />

      {/* Stars and crescent moon */}
      <g fill="#fff">
        <circle cx="96" cy="110" r="2.5" opacity="0.85" />
        <circle cx="200" cy="220" r="2" opacity="0.7" />
        <circle cx="282" cy="96" r="2.8" opacity="0.8" />
        <circle cx="620" cy="110" r="2.4" opacity="0.8" />
        <circle cx="774" cy="238" r="2.6" opacity="0.85" />
        <circle cx="800" cy="100" r="2.2" opacity="0.75" />
        <circle cx="600" cy="356" r="2" opacity="0.7" />
        <circle cx="104" cy="440" r="2" opacity="0.65" />
        <Sparkle x={162} y={336} s={6} opacity={0.75} />
        <Sparkle x={706} y={356} s={6} opacity={0.75} />
        <Sparkle x={546} y={172} s={5} opacity={0.7} />
      </g>
      <Moon x={152} y={204} r={40} opacity={0.9} />

      {/* Distant hills and pines */}
      <path d="M0 1100 Q220 1040 450 1080 Q670 1040 864 1090 V1400 H0 Z" fill="#a3c0e2" opacity="0.7" />
      <PineTree x={58} y={1196} scale={0.94} fill="#1a4432" opacity={0.9} />
      <PineTree x={814} y={1186} scale={0.98} fill="#1a4432" opacity={0.9} />
      <PineTree x={142} y={1160} scale={0.56} fill="#204d3a" opacity={0.8} />
      <PineTree x={740} y={1152} scale={0.58} fill="#204d3a" opacity={0.8} />

      {/* Warm golden radiance from the star and tree */}
      <circle cx={STAR.x} cy={STAR.y} r="390" fill="url(#s7-starGlow)" />
      <circle cx="432" cy="820" r="400" fill="url(#s7-treeGlow)" />

      {/* Snowy golden-lit ground */}
      <path d="M0 1190 Q220 1130 460 1170 Q700 1200 864 1140 V1536 H0 Z" fill="url(#s7-snow)" />
      <path d="M0 1340 Q240 1260 520 1300 Q720 1330 864 1270 V1536 H0 Z" fill="#dcebf9" opacity="0.8" />

      {/* Christmas tree glowing beneath the star */}
      <ChristmasTree x={432} y={1336} scale={1.02} star={false} starGlow />

      {/* Extra rays shimmering around the star */}
      <g transform={`translate(${STAR.x} ${STAR.y})`}>
        <g stroke="#fff4c2" strokeWidth="6" strokeLinecap="round" opacity="0.55">
          <path d="M0 -96 V-134 M0 96 V134 M-96 0 H-134 M96 0 H134" />
          <path d="M68 -68 L94 -94 M-68 -68 L-94 -94 M68 68 L94 94 M-68 68 L-94 94" strokeWidth="5" opacity="0.75" />
        </g>
        <Sparkle x={0} y={-100} s={15} fill="#fff8d6" opacity={0.95} />
        <Sparkle x={-98} y={32} s={11} fill="#ffe27a" opacity={0.9} />
        <Sparkle x={98} y={26} s={12} fill="#ffe27a" opacity={0.9} />
        <Sparkle x={-44} y={-92} s={9} fill="#fff" opacity={0.85} />
        <StarShape x={0} y={0} r={76} fill="#fff2b0" glow />
      </g>

      {/* Presents tucked by the roots */}
      <Gift x={392} y={1246} scale={0.7} color="#2b6cb0" ribbon="#f4f8ff" rotate={-4} />
      <Gift x={480} y={1250} scale={0.76} color="#d63c3c" ribbon="#ffd166" rotate={3} />

      {/* Santa proudly waving beside the starry tree */}
      <Santa x={666} y={1214} scale={0.78} flip wave />

      {/* Ollie cheering on the left */}
      <Ollie x={176} y={1200} scale={0.86} cheer />

      {/* Ruby's tail tucks behind Benny */}
      <Ruby x={480} y={1204} scale={1.02} cheer />

      {/* Benny throwing his paws up */}
      <Benny x={312} y={1204} scale={1.08} armsUp />

      {/* Snowball hopping with joy */}
      <Snowball x={590} y={1220} scale={0.82} cheer />

      {/* Happy floating hearts */}
      <Heart x={408} y={706} size={24} fill="#ff8d9c" opacity={0.85} />
      <Heart x={478} y={760} size={17} fill="#ff9f8d" opacity={0.75} />
      <Heart x={366} y={778} size={13} fill="#ffd166" opacity={0.7} />
      <Heart x={626} y={770} size={15} fill="#ffb3c7" opacity={0.75} />

      {/* Foreground snow and magical sparkles */}
      <path d="M0 1400 Q190 1330 390 1370 Q610 1410 864 1330 V1536 H0 Z" fill="#f8fcff" />
      <path d="M0 1470 Q280 1390 550 1430 Q740 1450 864 1420 V1536 H0 Z" fill="#d4e7f8" opacity="0.75" />
      <g fill="#ffe27a">
        <Sparkle x={258} y={1110} s={9} opacity={0.9} />
        <Sparkle x={636} y={1096} s={9} opacity={0.9} />
        <Sparkle x={736} y={900} s={8} opacity={0.85} />
        <Sparkle x={140} y={920} s={8} opacity={0.85} />
        <Sparkle x={566} y={530} s={7} opacity={0.8} />
        <Sparkle x={296} y={510} s={7} opacity={0.8} />
      </g>
      <g fill="#fff" opacity="0.9">
        <circle cx="250" cy="830" r="3.5" />
        <circle cx="606" cy="790" r="4" />
        <circle cx="670" cy="640" r="3" />
        <circle cx="190" cy="690" r="3" />
        <circle cx="500" cy="900" r="3.5" />
      </g>
    </svg>
  );
}
