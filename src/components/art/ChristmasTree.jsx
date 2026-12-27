import React from 'react';
import { StarShape } from './SnowyBits.jsx';

const TIER =
  'M0 0 C26 40 74 116 130 184 C176 236 226 292 244 336 C252 354 238 366 214 360 C188 354 162 360 140 372 C116 384 92 382 70 370 C46 358 24 362 0 376 C-24 362 -46 358 -70 370 C-92 382 -116 384 -140 372 C-162 360 -188 354 -214 360 C-238 366 -252 354 -244 336 C-226 292 -176 236 -130 184 C-74 116 -26 40 0 0 Z';

const LAYERS = [
  { y: -540, sx: 1, sy: 1.12, fill: '#153d29' },
  { y: -670, sx: 0.82, sy: 1.08, fill: '#1a4830' },
  { y: -790, sx: 0.64, sy: 1.02, fill: '#1f5438' },
  { y: -900, sx: 0.46, sy: 0.98, fill: '#245f3f' },
  { y: -990, sx: 0.3, sy: 0.92, fill: '#2a6a46' },
];

const ORNAMENTS = [
  [-150, -168, 22, '#e64545'],
  [128, -160, 20, '#f5c542'],
  [-48, -142, 18, '#4aa3ff'],
  [42, -236, 22, '#e64545'],
  [-132, -292, 20, '#f5c542'],
  [148, -312, 22, '#8a6cf0'],
  [-32, -362, 18, '#4aa3ff'],
  [92, -414, 20, '#f5c542'],
  [-102, -472, 18, '#e64545'],
  [60, -522, 18, '#4aa3ff'],
  [-40, -602, 16, '#f5c542'],
  [62, -662, 16, '#e64545'],
  [-10, -742, 14, '#f5c542'],
  [-84, -720, 13, '#4aa3ff'],
  [88, -762, 12, '#f5c542'],
];

const LIGHTS = [
  [-186, -214, '#ffd166'],
  [-108, -194, '#ff7b6b'],
  [-16, -210, '#7ad3ff'],
  [78, -196, '#8de0a8'],
  [174, -224, '#ffd166'],
  [-146, -326, '#8de0a8'],
  [-64, -310, '#ffd166'],
  [24, -318, '#ff7b6b'],
  [112, -334, '#7ad3ff'],
  [-98, -446, '#7ad3ff'],
  [-18, -430, '#ffd166'],
  [62, -454, '#ff7b6b'],
  [-58, -560, '#ffd166'],
  [12, -568, '#8de0a8'],
  [40, -628, '#7ad3ff'],
  [-30, -700, '#ffd166'],
  [14, -812, '#ff7b6b'],
];

export default function ChristmasTree({
  x = 0,
  y = 0,
  scale = 1,
  star = true,
  starGlow = false,
  lights = true,
  ornaments = true,
  snowy = true,
  dim = false,
}) {
  const lightOpacity = dim ? 0.45 : 1;
  const ornamentOpacity = dim ? 0.8 : 1;
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      {/* Trunk */}
      <path d="M-34 0 L-28 -130 L28 -130 L34 0 Z" fill="#5a341e" />
      <path d="M4 0 L2 -130 L26 -130 L30 0 Z" fill="#3f2414" opacity="0.6" />

      {/* Branches */}
      {LAYERS.map((layer, i) => (
        <g key={i} transform={`translate(0 ${layer.y}) scale(${layer.sx} ${layer.sy})`}>
          <path d={TIER} fill={layer.fill} />
          <path d="M0 0 C26 40 74 116 130 184 L70 130 L26 62 Z" fill="#3f8a5f" opacity="0.18" />
        </g>
      ))}

      {/* Snow resting on the boughs */}
      {snowy && (
        <g fill="#eef7ff" opacity="0.66">
          <path d="M-236 -170 Q-190 -206 -150 -224 Q-180 -186 -198 -160 Z" />
          <path d="M-188 -330 Q-146 -362 -112 -372 Q-142 -336 -160 -308 Z" />
          <path d="M-130 -480 Q-98 -504 -72 -508 Q-96 -480 -112 -458 Z" />
          <ellipse cx="-72" cy="-126" rx="34" ry="9" />
          <ellipse cx="50" cy="-132" rx="26" ry="8" />
          <ellipse cx="188" cy="-156" rx="18" ry="7" />
          <ellipse cx="-84" cy="-276" rx="24" ry="7" />
          <ellipse cx="116" cy="-300" rx="17" ry="6" />
          <ellipse cx="-48" cy="-420" rx="16" ry="6" />
        </g>
      )}

      {/* Golden garland swags */}
      <path
        d="M-192 -244 Q-96 -190 0 -254 Q96 -318 190 -264 M-150 -384 Q-70 -338 0 -396 Q70 -454 142 -406 M-100 -508 Q-44 -470 4 -520 Q48 -566 96 -526"
        stroke="#f2c14e"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
        opacity={dim ? 0.5 : 0.85}
      />

      {/* Twinkling lights */}
      {lights && (
        <g opacity={lightOpacity}>
          {LIGHTS.map(([lx, ly, color], i) => (
            <g key={i}>
              <circle cx={lx} cy={ly} r="14" fill={color} opacity="0.22" />
              <circle cx={lx} cy={ly} r="5.5" fill={color} />
              <circle cx={lx - 1.5} cy={ly - 1.5} r="2" fill="#fff" opacity="0.75" />
            </g>
          ))}
        </g>
      )}

      {/* Ornaments */}
      {ornaments && (
        <g opacity={ornamentOpacity}>
          {ORNAMENTS.map(([ox, oy, or, color], i) => (
            <g key={i}>
              <line x1={ox} y1={oy - or - 8} x2={ox} y2={oy - or + 2} stroke="#d9b25a" strokeWidth="2.5" />
              <circle cx={ox} cy={oy} r={or} fill={color} stroke="#00000033" strokeWidth="2" />
              <ellipse cx={ox - or * 0.32} cy={oy - or * 0.34} rx={or * 0.3} ry={or * 0.2} fill="#fff" opacity="0.55" />
              <path
                d={`M${ox - or * 0.5} ${oy + or * 0.35} Q${ox} ${oy + or * 0.62} ${ox + or * 0.5} ${oy + or * 0.35}`}
                stroke="#fff"
                strokeWidth={or * 0.14}
                strokeLinecap="round"
                fill="none"
                opacity="0.35"
              />
            </g>
          ))}
        </g>
      )}

      {/* Star topper */}
      {star && <StarShape x={0} y={-1042} r={58} glow={starGlow} />}
    </g>
  );
}
