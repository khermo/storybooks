import React from 'react';
import Benny from '../Benny.jsx';
import Ruby from '../Ruby.jsx';
import Ollie from '../Ollie.jsx';
import Snowball from '../Snowball.jsx';
import ChristmasTree from '../ChristmasTree.jsx';
import { Moon, PineTree, Sparkle, StarShape, starPoints } from '../SnowyBits.jsx';

const STAR_X = 432;
const STAR_Y = 330;

export default function Scene05() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s5-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#08142c" />
          <stop offset="55%" stopColor="#193769" />
          <stop offset="100%" stopColor="#476da4" />
        </linearGradient>
        <linearGradient id="s5-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f1f8ff" />
          <stop offset="100%" stopColor="#bcd6f0" />
        </linearGradient>
        <radialGradient id="s5-starGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe27a" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffe27a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#s5-sky)" />

      {/* Starry night */}
      <g fill="#fff">
        <circle cx="120" cy="140" r="2.5" opacity="0.85" />
        <circle cx="214" cy="250" r="2" opacity="0.7" />
        <circle cx="286" cy="92" r="2.8" opacity="0.8" />
        <circle cx="560" cy="120" r="2.4" opacity="0.8" />
        <circle cx="770" cy="150" r="2.6" opacity="0.85" />
        <circle cx="626" cy="360" r="2" opacity="0.7" />
        <circle cx="110" cy="430" r="2" opacity="0.65" />
        <circle cx="792" cy="490" r="2.2" opacity="0.7" />
        <Sparkle x={302} y={190} s={6} opacity={0.8} />
        <Sparkle x={580} y={258} s={5} opacity={0.7} />
        <Sparkle x={690} y={104} s={6} opacity={0.75} />
        <Sparkle x={228} y={372} s={5} opacity={0.65} />
      </g>
      <Moon x={704} y={214} r={56} />

      {/* Distant hills and trees */}
      <path d="M0 1130 Q230 1050 460 1100 Q680 1050 864 1110 V1420 H0 Z" fill="#9dbbe0" opacity="0.72" />
      <PineTree x={62} y={1190} scale={1.0} fill="#183f2f" opacity={0.9} />
      <PineTree x={812} y={1182} scale={1.04} fill="#183f2f" opacity={0.9} />
      <PineTree x={142} y={1150} scale={0.6} fill="#204b39" opacity={0.8} />
      <PineTree x={734} y={1146} scale={0.6} fill="#204b39" opacity={0.8} />

      {/* Cool moonlit ground */}
      <path d="M0 1180 Q230 1120 470 1160 Q700 1190 864 1120 V1536 H0 Z" fill="url(#s5-snow)" />
      <path d="M0 1320 Q240 1240 520 1280 Q720 1310 864 1250 V1536 H0 Z" fill="#dfedfa" opacity="0.85" />

      {/* Tree without its star */}
      <ChristmasTree x={432} y={1320} scale={0.95} star={false} dim />
      <Sparkle x={432} y={302} s={12} fill="#fff6cf" opacity={0.9} />

      {/* The magical outline where the star belongs */}
      <circle cx={STAR_X} cy={STAR_Y} r={138} fill="url(#s5-starGlow)" />
      <polygon
        points={starPoints(STAR_X, STAR_Y, 68, 33)}
        fill="rgba(255,226,122,0.08)"
        stroke="#ffe27a"
        strokeWidth="6"
        strokeDasharray="14 12"
        strokeLinejoin="round"
      />
      <StarShape x={STAR_X} y={STAR_Y} r={22} fill="#ffe27a" glow />
      <text
        x={636}
        y={548}
        textAnchor="middle"
        fontSize="56"
        fontWeight="700"
        fontFamily="Georgia, 'Times New Roman', serif"
        fill="#ffe27a"
        opacity="0.92"
      >
        ?
      </text>
      <Sparkle x={330} y={262} s={9} fill="#ffe27a" opacity={0.9} />
      <Sparkle x={538} y={258} s={8} fill="#ffe27a" opacity={0.85} />
      <Sparkle x={556} y={376} s={7} fill="#fff" opacity={0.8} />

      {/* Little golden trail hinting where the star rolled away */}
      <g fill="#ffe27a" opacity="0.85">
        <circle cx="578" cy="444" r="4" />
        <circle cx="624" cy="466" r="3.5" opacity="0.8" />
        <circle cx="668" cy="502" r="3" opacity="0.65" />
        <Sparkle x={712} y={540} s={8} opacity={0.7} />
      </g>

      {/* Snow mound for Ollie on the left */}
      <ellipse cx="216" cy="1194" rx="86" ry="26" fill="#eef6ff" />
      <ellipse cx="216" cy="1204" rx="64" ry="15" fill="#cfe2f4" opacity="0.8" />
      <Ollie x={224} y={1192} scale={0.76} lookUp />

      {/* Ruby's fluffy tail tucks behind Benny */}
      <Ruby x={530} y={1204} scale={1.06} lookUp />

      {/* Friends looking high up at the treetop */}
      <Benny x={360} y={1204} scale={1.14} lookUp />
      <Snowball x={688} y={1214} scale={0.95} lookUp />

      {/* Foreground snow drifts */}
      <path d="M0 1340 Q190 1260 390 1308 Q610 1358 864 1260 V1536 H0 Z" fill="#f6fbff" />
      <path d="M0 1430 Q280 1340 540 1390 Q730 1420 864 1380 V1536 H0 Z" fill="#d3e6f8" opacity="0.8" />
      <g fill="#fff" opacity="0.9">
        <circle cx="286" cy="620" r="3.5" />
        <circle cx="622" cy="560" r="4" />
        <circle cx="180" cy="740" r="3" />
        <circle cx="742" cy="760" r="3.5" />
        <circle cx="520" cy="690" r="3" />
      </g>
    </svg>
  );
}
