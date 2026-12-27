import React from 'react';
import Rory from '../Rory.jsx';
import Trixie from '../Trixie.jsx';
import {
  PalmTree,
  Fern,
  BigLeaf,
  Butterfly,
  Flower,
  GrassTuft,
  Footprint,
  Rock,
} from '../PrehistoricBits.jsx';
import { Sparkle } from '../../SnowyBits.jsx';

export default function DinoScene04() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ds4-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#2f8fc2" />
          <stop offset="55%" stopColor="#7ecdc6" />
          <stop offset="100%" stopColor="#d7efb7" />
        </linearGradient>
        <linearGradient id="ds4-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6fbf62" />
          <stop offset="100%" stopColor="#256b3d" />
        </linearGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#ds4-sky)" />

      {/* Sunbeams filtering through the canopy */}
      <path d="M 560 0 L 760 0 L 470 1210 L 250 1210 Z" fill="#fff8cf" opacity="0.16" />
      <path d="M 300 0 L 380 0 L 170 1150 L 60 1150 Z" fill="#fff8cf" opacity="0.1" />

      {/* Distant dense jungle */}
      <path d="M0 980 Q 190 900 420 945 Q 650 895 864 960 V1536 H0 Z" fill="#78c084" opacity="0.7" />
      <path d="M0 1030 Q 210 960 450 1005 Q 680 975 864 1025 V1536 H0 Z" fill="#59a56a" opacity="0.85" />
      <PalmTree x={140} y={1015} scale={0.82} />
      <PalmTree x={730} y={1000} scale={0.9} flip />
      <PalmTree x={430} y={990} scale={0.56} opacity={0.8} />

      {/* Canopy framing the top corners */}
      <BigLeaf x={-30} y={70} rotate={52} scale={1.35} />
      <BigLeaf x={-40} y={20} rotate={30} scale={1.1} fill="#3b9259" />
      <BigLeaf x={894} y={120} rotate={128} scale={1.3} />
      <BigLeaf x={904} y={40} rotate={150} scale={1.05} fill="#3b9259" />

      {/* Forest floor */}
      <path d="M0 1060 Q 220 990 460 1030 Q 690 1060 864 1000 V1536 H0 Z" fill="url(#ds4-ground)" />
      <path d="M0 1300 Q 250 1210 540 1265 Q 730 1290 864 1240 V1536 H0 Z" fill="#2f7d49" opacity="0.85" />
      <path d="M0 1430 Q 270 1350 560 1400 Q 750 1430 864 1390 V1536 H0 Z" fill="#235f38" opacity="0.85" />

      {/* Rory and Trixie following the trail */}
      <Trixie x={232} y={1185} scale={0.64} />
      <Rory x={515} y={1190} scale={0.68} />

      {/* Trail of giant mystery footprints */}
      <Footprint x={660} y={1208} scale={1.3} rotate={-14} fill="#cfae72" opacity={0.9} />
      <Footprint x={720} y={1132} scale={1.0} rotate={-20} fill="#cfae72" opacity={0.85} />
      <Footprint x={742} y={1062} scale={0.74} rotate={-24} fill="#cfae72" opacity={0.8} />
      <Footprint x={736} y={1000} scale={0.56} rotate={-26} fill="#cfae72" opacity={0.72} />
      <Footprint x={714} y={948} scale={0.42} rotate={-28} fill="#cfae72" opacity={0.65} />

      {/* Fronds and flowers in the foreground */}
      <Fern x={104} y={1215} scale={1.0} />
      <Fern x={806} y={1240} scale={0.9} flip />
      <Rock x={770} y={1205} scale={0.6} fill="#7e9484" />
      <GrassTuft x={300} y={1235} scale={1.15} fill="#235f38" />
      <GrassTuft x={640} y={1245} scale={1.2} fill="#235f38" />
      <Flower x={352} y={1218} scale={0.75} color="#ffd166" />
      <Flower x={718} y={1170} scale={0.72} color="#ff9a7a" />
      <Flower x={180} y={1200} scale={0.68} color="#ff9dce" />
      <Butterfly x={720} y={760} scale={0.85} rotate={-10} />
      <Butterfly x={250} y={780} scale={0.75} rotate={12} color="#ffb8d9" color2="#ff8fc0" />

      <Sparkle x={760} y={900} s={9} fill="#fff8cf" opacity={0.85} />
      <Sparkle x={690} y={985} s={7} fill="#fff8cf" opacity={0.8} />
      <Sparkle x={600} y={1060} s={6} fill="#fff8cf" opacity={0.75} />
      <Sparkle x={530} y={620} s={8} fill="#fff8cf" opacity={0.7} />
      <Sparkle x={470} y={760} s={7} fill="#fff8cf" opacity={0.65} />
    </svg>
  );
}
