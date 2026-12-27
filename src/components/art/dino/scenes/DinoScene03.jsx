import React from 'react';
import Rory from '../Rory.jsx';
import Trixie from '../Trixie.jsx';
import Pip from '../Pip.jsx';
import {
  Sun,
  Cloud,
  PalmTree,
  Fern,
  Butterfly,
  Flower,
  GrassTuft,
} from '../PrehistoricBits.jsx';
import { Sparkle } from '../../SnowyBits.jsx';

export default function DinoScene03() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ds3-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3aa0de" />
          <stop offset="52%" stopColor="#9adff0" />
          <stop offset="100%" stopColor="#e8f6d6" />
        </linearGradient>
        <linearGradient id="ds3-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#84cd70" />
          <stop offset="100%" stopColor="#2f7a45" />
        </linearGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#ds3-sky)" />
      <Sun x={712} y={230} r={50} />
      <Cloud x={230} y={260} s={1.05} opacity={0.85} />
      <Cloud x={580} y={390} s={0.72} opacity={0.7} />
      <Cloud x={130} y={520} s={0.6} opacity={0.65} />

      {/* Distant hills */}
      <path d="M0 990 Q 200 910 430 955 Q 660 905 864 970 V1536 H0 Z" fill="#93d392" opacity="0.75" />
      <path d="M0 1045 Q 220 975 470 1015 Q 690 995 864 1040 V1536 H0 Z" fill="#72c274" opacity="0.85" />

      {/* Palms framing the clearing */}
      <PalmTree x={110} y={1040} scale={1.34} />
      <PalmTree x={778} y={1030} scale={1.3} flip />
      <Fern x={142} y={1110} scale={0.72} />
      <Fern x={752} y={1110} scale={0.78} flip />

      {/* Ground */}
      <path d="M0 1110 Q 230 1035 480 1085 Q 700 1120 864 1055 V1536 H0 Z" fill="url(#ds3-ground)" />
      <path d="M0 1300 Q 250 1210 540 1265 Q 730 1290 864 1240 V1536 H0 Z" fill="#3d9352" opacity="0.82" />
      <path d="M0 1430 Q 270 1350 560 1400 Q 750 1430 864 1390 V1536 H0 Z" fill="#2c7a44" opacity="0.85" />

      {/* Rory and Trixie looking up at Pip */}
      <Rory x={245} y={1190} scale={0.84} lookUp />
      <Trixie x={650} y={1190} scale={0.8} flip lookUp />

      {/* Pip the pterodactyl swooping overhead */}
      <Pip x={560} y={590} scale={1.25} tilt={-8} />
      <path d="M 360 720 Q 320 760 340 800" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeDasharray="4 16" fill="none" opacity="0.55" />
      <path d="M 700 690 Q 740 720 720 760" stroke="#ffffff" strokeWidth="5" strokeLinecap="round" strokeDasharray="4 16" fill="none" opacity="0.5" />

      {/* Foreground details */}
      <GrassTuft x={500} y={1230} scale={1.2} fill="#2f7a45" />
      <GrassTuft x={140} y={1235} scale={1.15} fill="#2f7a45" />
      <Flower x={510} y={1205} scale={0.85} color="#ff9a7a" />
      <Flower x={118} y={1180} scale={0.75} color="#ffd166" />
      <Flower x={748} y={1190} scale={0.75} color="#ff9dce" />
      <Butterfly x={690} y={880} scale={0.85} rotate={-8} />
      <Butterfly x={370} y={790} scale={0.7} rotate={12} color="#ffb8d9" color2="#ff8fc0" />

      <Sparkle x={440} y={430} s={8} fill="#fff8cf" opacity={0.85} />
      <Sparkle x={690} y={500} s={9} fill="#fff8cf" opacity={0.8} />
      <Sparkle x={300} y={720} s={7} fill="#fff6c7" opacity={0.8} />
      <Sparkle x={540} y={760} s={8} fill="#fff6c7" opacity={0.85} />
    </svg>
  );
}
