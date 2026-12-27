import React from 'react';
import Rory from '../Rory.jsx';
import Trixie from '../Trixie.jsx';
import Pip from '../Pip.jsx';
import Sprout from '../Sprout.jsx';
import {
  PalmTree,
  Fern,
  BigLeaf,
  Butterfly,
  Flower,
  GrassTuft,
  NestBack,
  NestFront,
  Rock,
} from '../PrehistoricBits.jsx';
import { Sparkle, Heart } from '../../SnowyBits.jsx';

export default function DinoScene07() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ds7-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#47a9d8" />
          <stop offset="55%" stopColor="#a4e2d2" />
          <stop offset="100%" stopColor="#fff0bd" />
        </linearGradient>
        <linearGradient id="ds7-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#8ed274" />
          <stop offset="100%" stopColor="#2f7a45" />
        </linearGradient>
        <radialGradient id="ds7-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6c2" stopOpacity="0.8" />
          <stop offset="55%" stopColor="#ffe27a" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffe27a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#ds7-sky)" />

      {/* Magical sunbeams */}
      <path d="M 500 0 L 760 0 L 520 1250 L 180 1250 Z" fill="#fff8cf" opacity="0.2" />
      <path d="M 300 0 L 400 0 L 140 1180 L 30 1180 Z" fill="#fff8cf" opacity="0.12" />

      {/* Distant grove */}
      <path d="M0 970 Q 200 895 430 940 Q 660 890 864 955 V1536 H0 Z" fill="#82c98c" opacity="0.72" />
      <path d="M0 1025 Q 220 955 460 1000 Q 690 975 864 1020 V1536 H0 Z" fill="#63b075" opacity="0.86" />
      <PalmTree x={136} y={1010} scale={0.82} />
      <PalmTree x={738} y={1000} scale={0.9} flip />

      {/* Canopy leaves */}
      <BigLeaf x={-30} y={60} rotate={50} scale={1.3} />
      <BigLeaf x={-40} y={10} rotate={26} scale={1.05} fill="#3b9259" />
      <BigLeaf x={894} y={110} rotate={130} scale={1.25} />
      <BigLeaf x={904} y={30} rotate={154} scale={1.0} fill="#3b9259" />

      {/* Grove floor */}
      <path d="M0 1075 Q 220 1000 460 1045 Q 690 1075 864 1015 V1536 H0 Z" fill="url(#ds7-ground)" />
      <ellipse cx="432" cy="1120" rx="320" ry="190" fill="url(#ds7-glow)" />
      <path d="M0 1300 Q 250 1210 540 1265 Q 730 1290 864 1240 V1536 H0 Z" fill="#3d9352" opacity="0.85" />
      <path d="M0 1430 Q 270 1350 560 1400 Q 750 1430 864 1390 V1536 H0 Z" fill="#2c7a44" opacity="0.85" />

      {/* Pip celebrating above */}
      <Pip x={664} y={556} scale={0.95} tilt={-8} />

      {/* Friends gathered around the nest */}
      <Rory x={240} y={1200} scale={0.74} wave />
      <Trixie x={652} y={1200} scale={0.68} flip happy />

      {/* The nest with Sprout hatching out */}
      <NestBack x={432} y={1158} scale={1.25} />
      <Sprout x={432} y={1146} scale={1.18} cheer />
      <NestFront x={432} y={1166} scale={1.25} />

      {/* Broken eggshell pieces on the grass */}
      <g transform="translate(160 1232) rotate(-16)">
        <path d="M -32 0 Q -24 -28 0 -30 Q 26 -30 32 0 Z" fill="#fff3dc" />
        <path d="M -24 -6 L -12 -18 L 0 -6 L 12 -18 L 24 -4" stroke="#f0dfbd" strokeWidth="4" strokeLinejoin="round" fill="none" />
        <circle cx="0" cy="-10" r="5" fill="#8ec96e" opacity="0.8" />
      </g>
      <g transform="translate(716 1212) rotate(14)">
        <path d="M -28 0 Q -20 -24 0 -26 Q 22 -26 28 0 Z" fill="#fff3dc" />
        <path d="M -20 -6 L -8 -16 L 2 -6 L 14 -14 L 22 -4" stroke="#f0dfbd" strokeWidth="4" strokeLinejoin="round" fill="none" />
        <circle cx="2" cy="-9" r="4.5" fill="#8ec96e" opacity="0.8" />
      </g>

      {/* Foreground details */}
      <Fern x={100} y={1215} scale={0.95} />
      <Fern x={810} y={1225} scale={0.9} flip />
      <Rock x={736} y={1236} scale={0.55} fill="#8a9a8e" />
      <GrassTuft x={228} y={1245} scale={1.15} fill="#2c7a44" />
      <GrassTuft x={640} y={1242} scale={1.15} fill="#2c7a44" />
      <Flower x={140} y={1190} scale={0.75} color="#ff9a7a" />
      <Flower x={752} y={1170} scale={0.75} color="#ffd166" />
      <Flower x={592} y={1196} scale={0.68} color="#ff9dce" />
      <Butterfly x={300} y={800} scale={0.95} rotate={10} />
      <Butterfly x={610} y={760} scale={0.85} rotate={-12} color="#ffb8d9" color2="#ff8fc0" />
      <Butterfly x={720} y={880} scale={0.75} rotate={8} />

      <Heart x={392} y={780} size={22} fill="#ff8d9c" opacity={0.9} />
      <Heart x={494} y={812} size={16} fill="#ffd166" opacity={0.85} />
      <Sparkle x={330} y={680} s={10} fill="#fff8cf" opacity={0.9} />
      <Sparkle x={560} y={700} s={9} fill="#fff8cf" opacity={0.85} />
      <Sparkle x={432} y={620} s={10} fill="#fff6c7" opacity={0.9} />
      <Sparkle x={250} y={960} s={8} fill="#fff6c7" opacity={0.85} />
      <Sparkle x={630} y={980} s={8} fill="#fff6c7" opacity={0.85} />
      <Sparkle x={180} y={560} s={8} fill="#ffd9a0" opacity={0.8} />
      <Sparkle x={750} y={470} s={8} fill="#ffd9a0" opacity={0.8} />
    </svg>
  );
}
