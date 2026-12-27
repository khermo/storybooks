import React from 'react';
import Trixie from '../Trixie.jsx';
import {
  Sun,
  Cloud,
  PalmTree,
  Fern,
  Butterfly,
  Flower,
  GrassTuft,
  Footprint,
  Rock,
} from '../PrehistoricBits.jsx';
import { Sparkle } from '../../SnowyBits.jsx';

export default function DinoScene02() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ds2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3aa8dc" />
          <stop offset="55%" stopColor="#a2e1e9" />
          <stop offset="100%" stopColor="#e9f7c8" />
        </linearGradient>
        <linearGradient id="ds2-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#82cc6d" />
          <stop offset="100%" stopColor="#2f7a45" />
        </linearGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#ds2-sky)" />
      <Sun x={170} y={280} r={54} />
      <Cloud x={520} y={220} s={0.95} />
      <Cloud x={740} y={370} s={0.6} opacity={0.7} />
      <Cloud x={330} y={420} s={0.5} opacity={0.65} />

      {/* Distant jungle */}
      <path d="M0 980 Q 210 900 430 945 Q 660 900 864 965 V1536 H0 Z" fill="#8ccf8c" opacity="0.8" />
      <PalmTree x={150} y={985} scale={0.72} opacity={0.65} />
      <PalmTree x={690} y={965} scale={0.8} flip opacity={0.65} />
      <PalmTree x={430} y={975} scale={0.52} opacity={0.55} />
      <path d="M0 1040 Q 220 970 470 1015 Q 690 990 864 1035 V1536 H0 Z" fill="#6fbf6e" opacity="0.9" />

      {/* Sandy path curling through the clearing */}
      <path
        d="M 250 1536 C 310 1400 420 1290 462 1175 C 492 1085 456 1020 410 975 L 560 975 C 600 1030 608 1105 588 1185 C 556 1300 600 1410 690 1536 Z"
        fill="#ecd29a"
        opacity="0.92"
      />
      <path d="M 330 1350 Q 440 1250 500 1140" stroke="#d8b97a" strokeWidth="10" strokeDasharray="26 30" strokeLinecap="round" fill="none" opacity="0.45" />

      {/* Ground */}
      <path d="M0 1105 Q 260 1040 520 1080 Q 720 1108 864 1050 V1536 H0 Z" fill="url(#ds2-ground)" />
      <path d="M0 1300 Q 250 1210 540 1265 Q 730 1290 864 1240 V1536 H0 Z" fill="#3d9352" opacity="0.82" />
      <path d="M0 1430 Q 270 1350 560 1400 Q 750 1430 864 1390 V1536 H0 Z" fill="#2c7a44" opacity="0.85" />

      {/* Palms and ferns */}
      <PalmTree x={84} y={1035} scale={1.25} flip />
      <PalmTree x={786} y={1020} scale={1.06} />
      <Fern x={124} y={1120} scale={0.8} />
      <Fern x={774} y={1125} scale={0.8} flip />
      <Rock x={752} y={1232} scale={0.72} />

      {/* Trixie's trail of footprints */}
      <Footprint x={352} y={1222} scale={1.32} rotate={-18} fill="#a9864f" opacity={0.72} />
      <Footprint x={296} y={1150} scale={1.08} rotate={-24} fill="#a9864f" opacity={0.65} />
      <Footprint x={240} y={1096} scale={0.84} rotate={-28} fill="#a9864f" opacity={0.58} />
      <Footprint x={196} y={1052} scale={0.62} rotate={-30} fill="#a9864f" opacity={0.5} />

      {/* Trixie the triceratops */}
      <Trixie x={540} y={1175} scale={1.0} flip happy />

      {/* Foreground details */}
      <GrassTuft x={430} y={1240} scale={1.2} fill="#2f7a45" />
      <GrassTuft x={700} y={1235} scale={1.25} fill="#2f7a45" />
      <Flower x={710} y={1205} scale={0.85} color="#ff9a7a" />
      <Flower x={640} y={1232} scale={0.7} color="#ffd166" />
      <Flower x={160} y={1210} scale={0.75} color="#ff9dce" />
      <Butterfly x={300} y={720} scale={0.95} rotate={10} />
      <Butterfly x={720} y={640} scale={0.8} rotate={-14} color="#ffb8d9" color2="#ff8fc0" />

      <Sparkle x={420} y={520} s={8} fill="#fff8cf" opacity={0.85} />
      <Sparkle x={690} y={540} s={7} fill="#fff8cf" opacity={0.8} />
      <Sparkle x={590} y={880} s={8} fill="#fff6c7" opacity={0.8} />
      <Sparkle x={360} y={1230} s={7} fill="#fff6c7" opacity={0.8} />
    </svg>
  );
}
