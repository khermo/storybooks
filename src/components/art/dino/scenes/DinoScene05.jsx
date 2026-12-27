import React from 'react';
import Rory from '../Rory.jsx';
import Trixie from '../Trixie.jsx';
import Pip from '../Pip.jsx';
import {
  Sun,
  Cloud,
  Volcano,
  PalmTree,
  Fern,
  Butterfly,
  Flower,
  GrassTuft,
  Footprint,
  Rock,
} from '../PrehistoricBits.jsx';
import { Sparkle } from '../../SnowyBits.jsx';

export default function DinoScene05() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="ds5-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4aa6dc" />
          <stop offset="52%" stopColor="#a6dbe8" />
          <stop offset="100%" stopColor="#ffddb4" />
        </linearGradient>
        <linearGradient id="ds5-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#88cd6d" />
          <stop offset="100%" stopColor="#2f7a45" />
        </linearGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#ds5-sky)" />
      <Sun x={756} y={286} r={50} />
      <Cloud x={190} y={290} s={0.95} opacity={0.85} />
      <Cloud x={680} y={450} s={0.7} opacity={0.65} />
      <Cloud x={420} y={220} s={0.55} opacity={0.6} />

      {/* Distant hills */}
      <path d="M0 990 Q 170 915 350 952 Q 530 895 864 958 V1536 H0 Z" fill="#95d28d" opacity="0.72" />

      {/* The sleepy little volcano */}
      <Volcano x={470} y={1000} scale={1.3} />
      <path d="M 446 620 Q 420 560 446 500" stroke="#fff7e8" strokeWidth="7" strokeLinecap="round" strokeDasharray="6 18" fill="none" opacity="0.5" />

      <path d="M0 1045 Q 220 975 470 1018 Q 700 995 864 1038 V1536 H0 Z" fill="#6fbf6e" opacity="0.9" />

      {/* Winding trail toward the volcano */}
      <path
        d="M 250 1536 C 330 1390 420 1270 470 1150 C 500 1080 480 1030 450 1000 L 580 1000 C 590 1050 570 1110 550 1180 C 520 1300 580 1410 670 1536 Z"
        fill="#e8cf99"
        opacity="0.9"
      />
      <path d="M 350 1360 Q 460 1250 510 1130" stroke="#d4b578" strokeWidth="10" strokeDasharray="24 28" strokeLinecap="round" fill="none" opacity="0.45" />

      {/* Ground */}
      <path d="M0 1100 Q 230 1025 470 1070 Q 700 1105 864 1045 V1536 H0 Z" fill="url(#ds5-ground)" />
      <path d="M0 1300 Q 250 1210 540 1265 Q 730 1290 864 1240 V1536 H0 Z" fill="#3d9352" opacity="0.82" />
      <path d="M0 1430 Q 270 1350 560 1400 Q 750 1430 864 1390 V1536 H0 Z" fill="#2c7a44" opacity="0.85" />

      {/* Palms and ferns */}
      <PalmTree x={86} y={1060} scale={1.18} flip />
      <PalmTree x={792} y={1050} scale={1.12} />
      <Fern x={140} y={1130} scale={0.72} />
      <Fern x={760} y={1140} scale={0.8} flip />
      <Rock x={706} y={1238} scale={0.7} fill="#8a9a8e" />

      {/* Footprints continuing toward the volcano */}
      <Footprint x={455} y={1205} scale={1.15} rotate={-18} fill="#a9864f" opacity={0.62} />
      <Footprint x={492} y={1135} scale={0.9} rotate={-22} fill="#a9864f" opacity={0.55} />
      <Footprint x={518} y={1072} scale={0.68} rotate={-24} fill="#a9864f" opacity={0.5} />

      {/* Friends on the trail */}
      <Pip x={232} y={610} scale={0.78} tilt={6} />
      <Trixie x={248} y={1190} scale={0.74} />
      <Rory x={648} y={1195} scale={0.8} flip lookUp />

      {/* Foreground details */}
      <GrassTuft x={330} y={1240} scale={1.2} fill="#2f7a45" />
      <GrassTuft x={560} y={1245} scale={1.15} fill="#2f7a45" />
      <GrassTuft x={120} y={1240} scale={1.1} fill="#2f7a45" />
      <Flower x={300} y={1210} scale={0.8} color="#ff9a7a" />
      <Flower x={590} y={1215} scale={0.72} color="#ffd166" />
      <Flower x={760} y={1180} scale={0.68} color="#ff9dce" />
      <Butterfly x={620} y={820} scale={0.85} rotate={-10} />
      <Butterfly x={300} y={760} scale={0.72} rotate={12} color="#ffb8d9" color2="#ff8fc0" />

      <Sparkle x={330} y={470} s={8} fill="#fff8cf" opacity={0.85} />
      <Sparkle x={600} y={520} s={9} fill="#fff8cf" opacity={0.8} />
      <Sparkle x={470} y={880} s={9} fill="#fff6c7" opacity={0.8} />
      <Sparkle x={640} y={960} s={7} fill="#fff6c7" opacity={0.8} />
    </svg>
  );
}
