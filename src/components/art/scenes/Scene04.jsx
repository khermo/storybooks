import React from 'react';
import Benny from '../Benny.jsx';
import Ruby from '../Ruby.jsx';
import Snowball from '../Snowball.jsx';
import Ollie from '../Ollie.jsx';
import ChristmasTree from '../ChristmasTree.jsx';
import { Gift, PineTree, Sparkle, StarShape } from '../SnowyBits.jsx';

export default function Scene04() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s4-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06102a" />
          <stop offset="55%" stopColor="#163365" />
          <stop offset="100%" stopColor="#426aa4" />
        </linearGradient>
        <linearGradient id="s4-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4faff" />
          <stop offset="100%" stopColor="#c3dcf4" />
        </linearGradient>
        <radialGradient id="s4-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff0a8" stopOpacity="0.34" />
          <stop offset="55%" stopColor="#ffd166" stopOpacity="0.12" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#s4-sky)" />

      {/* Starry sky */}
      <g fill="#fff">
        <circle cx="80" cy="100" r="2.5" opacity="0.85" />
        <circle cx="176" cy="220" r="2" opacity="0.7" />
        <circle cx="270" cy="90" r="2.8" opacity="0.8" />
        <circle cx="610" cy="120" r="2.4" opacity="0.8" />
        <circle cx="710" cy="210" r="3" opacity="0.85" />
        <circle cx="790" cy="90" r="2.2" opacity="0.75" />
        <circle cx="760" cy="330" r="2" opacity="0.7" />
        <circle cx="120" cy="380" r="2" opacity="0.65" />
        <Sparkle x={330} y={170} s={6} opacity={0.75} />
        <Sparkle x={640} y={280} s={5} opacity={0.7} />
        <Sparkle x={540} y={100} s={6} opacity={0.75} />
        <Sparkle x={208} y={300} s={5} opacity={0.65} />
      </g>

      {/* Distant hills and pines */}
      <path d="M0 1150 Q220 1080 440 1120 Q660 1070 864 1130 V1400 H0 Z" fill="#9fbde0" opacity="0.7" />
      <PineTree x={54} y={1230} scale={1.05} fill="#1a4432" opacity={0.9} />
      <PineTree x={814} y={1228} scale={1.1} fill="#1a4432" opacity={0.9} />
      <PineTree x={140} y={1190} scale={0.66} fill="#204d3a" opacity={0.8} />
      <PineTree x={748} y={1190} scale={0.6} fill="#204d3a" opacity={0.8} />

      {/* Warm golden glow around the tree */}
      <circle cx="432" cy="740" r="430" fill="url(#s4-glow)" />

      {/* Snowy ground */}
      <path d="M0 1220 Q220 1150 460 1190 Q690 1230 864 1150 V1536 H0 Z" fill="url(#s4-snow)" />
      <path d="M0 1350 Q240 1260 520 1310 Q720 1340 864 1280 V1536 H0 Z" fill="#e0eefb" opacity="0.85" />
      <ellipse cx="432" cy="1362" rx="300" ry="64" fill="#b9d5ef" opacity="0.55" />

      {/* The big Christmas tree */}
      <ChristmasTree x={432} y={1320} scale={0.98} starGlow />

      {/* A twinkling ornament right where little fingers tap */}
      <g>
        <circle cx="302" cy="848" r="62" fill="url(#s4-glow)" />
        <line x1="302" y1="786" x2="302" y2="812" stroke="#e3b54f" strokeWidth="4" />
        <circle cx="302" cy="848" r="33" fill="#e64545" stroke="#9c1f1f" strokeWidth="3" />
        <ellipse cx="291" cy="837" rx="10" ry="6" fill="#fff" opacity="0.6" />
        <path d="M284 860 Q302 872 320 860" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.4" />
      </g>

      {/* Wrapped presents under the tree */}
      <Gift x={392} y={1246} scale={0.72} color="#2b6cb0" ribbon="#f4f8ff" rotate={-4} />
      <Gift x={474} y={1248} scale={0.84} color="#d63c3c" ribbon="#ffd166" />
      <Gift x={534} y={1240} scale={0.62} color="#2f8f6b" ribbon="#ffe27a" rotate={5} />

      {/* Friends decorating together */}
      <Benny x={196} y={1192} scale={1.1} wave />
      <Ollie x={306} y={1056} scale={0.74} scarf />
      <Ruby x={636} y={1192} scale={1.08} cheer />
      <Snowball x={548} y={1204} scale={0.94} cheer />

      {/* Little hiking path in the snow */}
      <g fill="#bdd6ef" opacity="0.7">
        <ellipse cx="700" cy="1470" rx="16" ry="9" transform="rotate(18 700 1470)" />
        <ellipse cx="660" cy="1430" rx="14" ry="8" transform="rotate(18 660 1430)" />
        <ellipse cx="620" cy="1390" rx="13" ry="8" transform="rotate(18 620 1390)" />
      </g>

      {/* Sparkles and snowflakes */}
      <Sparkle x={152} y={700} s={9} opacity={0.85} />
      <Sparkle x={728} y={740} s={10} opacity={0.85} />
      <Sparkle x={706} y={480} s={7} opacity={0.75} />
      <Sparkle x={184} y={500} s={7} opacity={0.75} />
      <Sparkle x={348} y={412} s={9} fill="#ffe4a3" opacity={0.9} />
      <Sparkle x={520} y={398} s={8} fill="#ffe4a3" opacity={0.85} />
      <Sparkle x={432} y={188} s={12} fill="#fff6cf" opacity={0.95} />
      <StarShape x={764} y={560} r={12} fill="#ffe27a" glow />
      <g fill="#fff" opacity="0.9">
        <circle cx="300" cy="560" r="3.5" />
        <circle cx="592" cy="610" r="4" />
        <circle cx="252" cy="1020" r="3" />
        <circle cx="688" cy="1000" r="3.5" />
        <circle cx="480" cy="470" r="3" />
      </g>
    </svg>
  );
}
