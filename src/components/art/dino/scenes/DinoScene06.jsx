import React from 'react';
import Rory from '../Rory.jsx';
import Trixie from '../Trixie.jsx';
import Pip from '../Pip.jsx';
import {
  PalmTree,
  Fern,
  BigLeaf,
  Butterfly,
  Flower,
  GrassTuft,
  NestBack,
  NestFront,
  Egg,
  Rock,
} from '../PrehistoricBits.jsx';
import { Sparkle } from '../../SnowyBits.jsx';

export default function DinoScene06() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ds6-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3b9fd6" />
          <stop offset="55%" stopColor="#8fdcd6" />
          <stop offset="100%" stopColor="#e6f5c4" />
        </linearGradient>
        <linearGradient id="ds6-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#82cc6f" />
          <stop offset="100%" stopColor="#2c7544" />
        </linearGradient>
        <radialGradient id="ds6-glow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6c2" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#ffe27a" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ffe27a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#ds6-sky)" />

      {/* Warm sunbeams in the hidden grove */}
      <path d="M 560 0 L 760 0 L 460 1230 L 220 1230 Z" fill="#fff8cf" opacity="0.16" />
      <path d="M 330 0 L 420 0 L 200 1120 L 90 1120 Z" fill="#fff8cf" opacity="0.1" />

      {/* Distant grove */}
      <path d="M0 970 Q 200 895 430 940 Q 660 890 864 955 V1536 H0 Z" fill="#7cc488" opacity="0.72" />
      <path d="M0 1025 Q 220 955 460 1000 Q 690 975 864 1020 V1536 H0 Z" fill="#5eab70" opacity="0.86" />
      <PalmTree x={132} y={1010} scale={0.82} />
      <PalmTree x={742} y={1000} scale={0.9} flip />

      {/* Canopy leaves */}
      <BigLeaf x={-30} y={60} rotate={50} scale={1.3} />
      <BigLeaf x={-40} y={10} rotate={26} scale={1.05} fill="#3b9259" />
      <BigLeaf x={894} y={110} rotate={130} scale={1.25} />
      <BigLeaf x={904} y={30} rotate={154} scale={1.0} fill="#3b9259" />

      {/* Grove floor */}
      <path d="M0 1075 Q 220 1000 460 1045 Q 690 1075 864 1015 V1536 H0 Z" fill="url(#ds6-ground)" />
      <ellipse cx="432" cy="1150" rx="300" ry="150" fill="url(#ds6-glow)" opacity="0.7" />
      <path d="M0 1300 Q 250 1210 540 1265 Q 730 1290 864 1240 V1536 H0 Z" fill="#38904f" opacity="0.85" />
      <path d="M0 1430 Q 270 1350 560 1400 Q 750 1430 864 1390 V1536 H0 Z" fill="#286c40" opacity="0.85" />

      {/* Pip keeps watch from above */}
      <Pip x={668} y={520} scale={0.88} tilt={-6} />

      {/* Rory and Trixie discover the giant egg */}
      <Rory x={245} y={1190} scale={0.76} lookUp />
      <Trixie x={655} y={1190} scale={0.68} flip lookUp />

      {/* Glowing egg in its warm nest */}
      <circle cx="432" cy="1075" r="205" fill="url(#ds6-glow)" />
      <NestBack x={432} y={1158} scale={1.25} />
      <Egg x={432} y={1085} scale={1.38} />
      <NestFront x={432} y={1166} scale={1.25} />

      {/* Foreground details */}
      <Fern x={104} y={1220} scale={0.95} />
      <Fern x={806} y={1230} scale={0.9} flip />
      <Rock x={178} y={1224} scale={0.55} fill="#8a9a8e" />
      <GrassTuft x={320} y={1240} scale={1.15} fill="#286c40" />
      <GrassTuft x={590} y={1242} scale={1.15} fill="#286c40" />
      <Flower x={698} y={1212} scale={0.75} color="#ff9a7a" />
      <Flower x={168} y={1180} scale={0.7} color="#ffd166" />
      <Butterfly x={610} y={760} scale={0.85} rotate={-10} />
      <Butterfly x={270} y={700} scale={0.75} rotate={12} color="#ffb8d9" color2="#ff8fc0" />

      <Sparkle x={432} y={760} s={10} fill="#fff8cf" opacity={0.9} />
      <Sparkle x={330} y={1000} s={9} fill="#fff6c7" opacity={0.85} />
      <Sparkle x={536} y={1000} s={9} fill="#fff6c7" opacity={0.85} />
      <Sparkle x={640} y={940} s={7} fill="#fff6c7" opacity={0.8} />
      <Sparkle x={250} y={930} s={7} fill="#fff6c7" opacity={0.8} />
    </svg>
  );
}
