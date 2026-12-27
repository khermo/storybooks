import React from 'react';
import Rory from '../Rory.jsx';
import Trixie from '../Trixie.jsx';
import Pip from '../Pip.jsx';
import Spike from '../Spike.jsx';
import Sprout from '../Sprout.jsx';
import {
  Sun,
  Cloud,
  Volcano,
  PalmTree,
  Fern,
  Butterfly,
  Flower,
  GrassTuft,
  Rock,
} from '../PrehistoricBits.jsx';
import { Sparkle, Heart } from '../../SnowyBits.jsx';

const RAINBOW = [
  ['#ff6b6b', 560],
  ['#ffa94d', 520],
  ['#ffe066', 480],
  ['#8ce07a', 440],
  ['#6cc6ff', 400],
  ['#b39bff', 360],
];

export default function DinoScene08() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ds8-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3c9bdb" />
          <stop offset="50%" stopColor="#95d8ef" />
          <stop offset="100%" stopColor="#ffe6b8" />
        </linearGradient>
        <linearGradient id="ds8-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#93d97a" />
          <stop offset="100%" stopColor="#2f7a45" />
        </linearGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#ds8-sky)" />

      {/* Big happy rainbow */}
      <g fill="none" strokeWidth="26" strokeLinecap="round" opacity="0.72">
        {RAINBOW.map(([color, r]) => (
          <path key={color} d={`M ${432 - r} 1200 A ${r} ${r} 0 0 1 ${432 + r} 1200`} stroke={color} />
        ))}
      </g>

      <Sun x={720} y={250} r={48} />
      <Cloud x={170} y={290} s={0.85} opacity={0.82} />
      <Cloud x={600} y={420} s={0.62} opacity={0.68} />
      <Cloud x={310} y={470} s={0.5} opacity={0.62} />

      {/* Distant hills and a faraway volcano */}
      <path d="M0 1000 Q 180 920 390 960 Q 600 900 864 965 V1536 H0 Z" fill="#8fd08d" opacity="0.78" />
      <Volcano x={150} y={995} scale={0.62} opacity={0.8} smoke={false} />
      <path d="M0 1045 Q 220 970 470 1015 Q 690 990 864 1035 V1536 H0 Z" fill="#6dbf73" opacity="0.9" />

      {/* Palms framing the party */}
      <PalmTree x={92} y={1040} scale={1.2} flip />
      <PalmTree x={790} y={1035} scale={1.15} />
      <Fern x={130} y={1120} scale={0.75} />
      <Fern x={770} y={1120} scale={0.8} flip />

      {/* Meadow */}
      <path d="M0 1095 Q 220 1020 460 1065 Q 690 1100 864 1040 V1536 H0 Z" fill="url(#ds8-ground)" />
      <path d="M0 1295 Q 250 1210 540 1260 Q 730 1285 864 1240 V1536 H0 Z" fill="#3d9352" opacity="0.85" />
      <path d="M0 1425 Q 270 1345 560 1395 Q 750 1425 864 1385 V1536 H0 Z" fill="#2c7a44" opacity="0.85" />

      {/* The whole dinosaur gang */}
      <Pip x={250} y={540} scale={0.82} tilt={-8} />
      <Trixie x={192} y={1185} scale={0.5} happy />
      <Spike x={652} y={1185} scale={0.52} flip happy />
      <Rory x={400} y={1190} scale={0.68} wave />
      <Sprout x={512} y={1182} scale={0.66} inShell={false} cheer />

      {/* Foreground flowers */}
      <Rock x={748} y={1238} scale={0.6} fill="#8a9a8e" />
      <GrassTuft x={168} y={1236} scale={1.15} fill="#2c7a44" />
      <GrassTuft x={640} y={1242} scale={1.15} fill="#2c7a44" />
      <Flower x={136} y={1190} scale={0.78} color="#ff9a7a" />
      <Flower x={352} y={1236} scale={0.72} color="#ffd166" />
      <Flower x={490} y={1232} scale={0.68} color="#ff9dce" />
      <Flower x={722} y={1180} scale={0.74} color="#ffd166" />
      <Flower x={610} y={1220} scale={0.66} color="#ff9a7a" />
      <Butterfly x={690} y={820} scale={0.9} rotate={-10} />
      <Butterfly x={320} y={860} scale={0.8} rotate={12} color="#ffb8d9" color2="#ff8fc0" />
      <Butterfly x={432} y={980} scale={0.68} rotate={-6} />

      <Heart x={404} y={800} size={20} fill="#ff8d9c" opacity={0.9} />
      <Heart x={560} y={760} size={15} fill="#ffd166" opacity={0.85} />      <Sparkle x={330} y={690} s={9} fill="#fff8cf" opacity={0.9} />
      <Sparkle x={610} y={660} s={9} fill="#fff8cf" opacity={0.9} />
      <Sparkle x={432} y={530} s={11} fill="#fff6c7" opacity={0.9} />
      <Sparkle x={252} y={880} s={8} fill="#fff6c7" opacity={0.82} />
      <Sparkle x={748} y={730} s={9} fill="#fff6c7" opacity={0.85} />
      <Sparkle x={700} y={980} s={7} fill="#fff6c7" opacity={0.8} />
      <Sparkle x={180} y={1020} s={8} fill="#fff6c7" opacity={0.8} />
    </svg>
  );
}
