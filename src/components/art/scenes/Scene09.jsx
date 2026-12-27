import React from 'react';
import Benny from '../Benny.jsx';
import Ruby from '../Ruby.jsx';
import Snowball from '../Snowball.jsx';
import Ollie from '../Ollie.jsx';
import ChristmasTree from '../ChristmasTree.jsx';
import { Gift, Heart, Moon, PineTree, Sparkle } from '../SnowyBits.jsx';

export default function Scene09() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s9-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#091530" />
          <stop offset="55%" stopColor="#1d3b6d" />
          <stop offset="100%" stopColor="#4c74a8" />
        </linearGradient>
        <linearGradient id="s9-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff9ea" />
          <stop offset="50%" stopColor="#f1f8ff" />
          <stop offset="100%" stopColor="#c1daf1" />
        </linearGradient>
        <radialGradient id="s9-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe4a3" stopOpacity="0.42" />
          <stop offset="55%" stopColor="#ffd166" stopOpacity="0.16" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#s9-sky)" />

      {/* Starry sky */}
      <g fill="#fff">
        <circle cx="96" cy="128" r="2.5" opacity="0.85" />
        <circle cx="196" cy="236" r="2" opacity="0.7" />
        <circle cx="296" cy="104" r="2.8" opacity="0.8" />
        <circle cx="612" cy="122" r="2.4" opacity="0.8" />
        <circle cx="766" cy="226" r="2.6" opacity="0.85" />
        <circle cx="808" cy="116" r="2.2" opacity="0.75" />
        <circle cx="124" cy="420" r="2" opacity="0.65" />
        <Sparkle x={224} y={184} s={6} opacity={0.8} />
        <Sparkle x={646} y={210} s={6} opacity={0.75} />
        <Sparkle x={384} y={160} s={5} opacity={0.7} />
      </g>
      <Moon x={152} y={204} r={40} opacity={0.9} />

      {/* Distant hills and trees */}
      <path d="M0 1110 Q220 1040 450 1080 Q670 1040 864 1090 V1400 H0 Z" fill="#a3c0e2" opacity="0.7" />
      <PineTree x={54} y={1226} scale={0.96} fill="#1a4432" opacity={0.9} />
      <PineTree x={814} y={1218} scale={1} fill="#1a4432" opacity={0.9} />
      <PineTree x={150} y={1170} scale={0.54} fill="#204d3a" opacity={0.75} />
      <PineTree x={728} y={1160} scale={0.56} fill="#204d3a" opacity={0.75} />

      {/* Warm glow wrapping the whole group */}
      <circle cx="432" cy="900" r="450" fill="url(#s9-warm)" />

      {/* Snowy ground */}
      <path d="M0 1190 Q220 1120 460 1160 Q700 1190 864 1130 V1536 H0 Z" fill="url(#s9-snow)" />
      <path d="M0 1350 Q240 1270 520 1310 Q720 1340 864 1280 V1536 H0 Z" fill="#deecfa" opacity="0.8" />

      {/* Big glowing tree behind the friends */}
      <ChristmasTree x={432} y={1335} scale={1.0} starGlow />

      {/* Presents nestled on both sides */}
      <Gift x={166} y={1248} scale={0.8} color="#d63c3c" ribbon="#ffd166" rotate={-5} />
      <Gift x={700} y={1244} scale={0.78} color="#2b6cb0" ribbon="#f4f8ff" rotate={4} />

      {/* Ruby's fluffy tail tucks behind Benny */}
      <Ruby x={558} y={1192} scale={1.04} />

      {/* Benny leaning in for the hug */}
      <Benny x={322} y={1196} scale={1.1} />

      {/* Snowball hopping into the middle of the hug */}
      <Snowball x={440} y={1218} scale={0.9} cheer />

      {/* Ollie fluttering right onto Snowball's ears to join the hug */}
      <Ollie x={438} y={1002} scale={0.82} cheer />

      {/* Little hearts and sparkles */}
      <Heart x={404} y={756} size={24} fill="#ff8d9c" opacity={0.9} />
      <Heart x={488} y={724} size={17} fill="#ffa18f" opacity={0.8} />
      <Heart x={350} y={792} size={13} fill="#ffd166" opacity={0.8} />
      <Heart x={548} y={802} size={14} fill="#ffc1cb" opacity={0.8} />
      <Sparkle x={250} y={876} s={10} fill="#ffe27a" opacity={0.9} />
      <Sparkle x={628} y={868} s={10} fill="#ffe27a" opacity={0.9} />
      <Sparkle x={708} y={700} s={8} fill="#fff" opacity={0.85} />
      <Sparkle x={172} y={670} s={8} fill="#fff" opacity={0.85} />
      <Sparkle x={432} y={880} s={8} fill="#ffe27a" opacity={0.85} />

      {/* Foreground snow */}
      <path d="M0 1400 Q190 1326 390 1366 Q610 1406 864 1326 V1536 H0 Z" fill="#f8fcff" />
      <path d="M0 1470 Q280 1398 550 1430 Q740 1450 864 1420 V1536 H0 Z" fill="#d6e8f9" opacity="0.75" />
      <g fill="#fff" opacity="0.9">
        <circle cx="286" cy="620" r="3.5" />
        <circle cx="600" cy="560" r="4" />
        <circle cx="730" cy="820" r="3" />
        <circle cx="150" cy="920" r="3.5" />
        <circle cx="480" cy="600" r="3" />
      </g>
    </svg>
  );
}
