import React from 'react';
import Rory from '../Rory.jsx';
import {
  Sun,
  Cloud,
  Volcano,
  PalmTree,
  Fern,
  Butterfly,
  Flower,
  GrassTuft,
  NestBack,
  NestFront,
} from '../PrehistoricBits.jsx';
import { Sparkle } from '../../SnowyBits.jsx';

export default function DinoScene01() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ds1-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f9fd4" />
          <stop offset="52%" stopColor="#8fdcdf" />
          <stop offset="100%" stopColor="#ffe9b5" />
        </linearGradient>
        <linearGradient id="ds1-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#86cf6f" />
          <stop offset="100%" stopColor="#2f7a45" />
        </linearGradient>
        <radialGradient id="ds1-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff3b0" stopOpacity="0.55" />
          <stop offset="100%" stopColor="#fff3b0" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#ds1-sky)" />
      <Sun x={650} y={430} r={56} />
      <Cloud x={210} y={270} s={1.05} />
      <Cloud x={520} y={200} s={0.7} opacity={0.7} />
      <Cloud x={760} y={620} s={0.55} opacity={0.55} />

      {/* Distant prehistoric hills */}
      <path d="M0 1000 Q 160 910 340 950 Q 540 890 864 960 V1536 H0 Z" fill="#9bd594" opacity="0.75" />
      <Volcano x={640} y={990} s={0.78} opacity={0.85} smoke={false} />
      <path d="M0 1040 Q 200 960 430 1010 Q 660 960 864 1030 V1536 H0 Z" fill="#79c47c" opacity="0.85" />

      {/* Palms framing the clearing */}
      <PalmTree x={86} y={1030} scale={1.28} />
      <PalmTree x={792} y={1045} scale={1.12} flip />
      <Fern x={760} y={1090} scale={0.85} flip />
      <Fern x={120} y={1100} scale={0.7} />

      {/* Ground */}
      <path d="M0 1110 Q 230 1040 460 1085 Q 690 1118 864 1055 V1536 H0 Z" fill="url(#ds1-ground)" />
      <ellipse cx="432" cy="1150" rx="290" ry="125" fill="url(#ds1-warm)" />
      <path d="M0 1300 Q 250 1210 540 1265 Q 730 1290 864 1240 V1536 H0 Z" fill="#3d9352" opacity="0.82" />
      <path d="M0 1430 Q 270 1350 560 1400 Q 750 1430 864 1390 V1536 H0 Z" fill="#2c7a44" opacity="0.85" />

      {/* Cozy nest and Rory */}
      <NestBack x={432} y={1158} scale={1.16} />
      <Rory x={432} y={1152} scale={0.96} wave />
      <NestFront x={432} y={1166} scale={1.16} />

      {/* Foreground details */}
      <GrassTuft x={160} y={1225} scale={1.3} fill="#2f7a45" />
      <GrassTuft x={704} y={1215} scale={1.35} fill="#2f7a45" />
      <Flower x={188} y={1198} scale={0.9} color="#ff9a7a" />
      <Flower x={690} y={1190} scale={0.82} color="#ffd166" />
      <Flower x={742} y={1130} scale={0.7} color="#ff9dce" />
      <Butterfly x={640} y={720} scale={1.05} rotate={-12} />
      <Butterfly x={262} y={640} scale={0.8} rotate={14} color="#ffd166" color2="#ff9f4a" />

      <Sparkle x={500} y={480} s={10} fill="#fff8cf" opacity={0.9} />
      <Sparkle x={742} y={600} s={8} fill="#fff8cf" opacity={0.8} />
      <Sparkle x={300} y={480} s={7} fill="#fff8cf" opacity={0.75} />
      <Sparkle x={360} y={900} s={9} fill="#fff6c7" opacity={0.85} />
      <Sparkle x={520} y={880} s={8} fill="#fff6c7" opacity={0.8} />
    </svg>
  );
}
