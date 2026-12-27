import React from 'react';

export function Sun({ x = 0, y = 0, r = 56, glow = true }) {
  return (
    <g>
      {glow && (
        <circle
          cx={x}
          cy={y}
          r={r * 2.3}
          fill="#ffe27a"
          opacity="0.32"
          style={{ filter: 'blur(22px)' }}
        />
      )}
      <circle cx={x} cy={y} r={r * 1.5} fill="#fff0a8" opacity="0.32" />
      <circle
        cx={x}
        cy={y}
        r={r * 1.48}
        fill="none"
        stroke="#fff3b0"
        strokeWidth={Math.max(3, r * 0.08)}
        strokeLinecap="round"
        strokeDasharray={`${r * 0.26} ${r * 0.2}`}
        opacity="0.55"
      />
      <circle cx={x} cy={y} r={r} fill="#fff3b0" />
      <circle cx={x - r * 0.28} cy={y - r * 0.28} r={r * 0.34} fill="#fffbe0" opacity="0.72" />
    </g>
  );
}

export function Cloud({ x = 0, y = 0, s = 1, opacity = 0.85 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} fill="#ffffff" opacity={opacity}>
      <ellipse cx="0" cy="10" rx="74" ry="24" />
      <ellipse cx="36" cy="-4" rx="44" ry="23" />
      <ellipse cx="-36" cy="0" rx="34" ry="18" />
      <ellipse cx="4" cy="-17" rx="32" ry="19" />
    </g>
  );
}

export function Volcano({ x = 0, y = 0, s = 1, opacity = 1, smoke = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} opacity={opacity}>
      <path
        d="M -214 0 Q -132 -140 -68 -304 L -26 -304 Q -10 -282 12 -304 L 54 -304 Q 116 -150 214 0 Z"
        fill="#6ea894"
      />
      <path
        d="M -68 -304 Q -38 -246 -122 -94 Q -46 -166 -20 -270 Z"
        fill="#8ec8b0"
        opacity="0.5"
      />
      <path
        d="M 12 -286 Q 76 -156 132 -62"
        stroke="#4f8f7f"
        strokeWidth="16"
        strokeLinecap="round"
        fill="none"
        opacity="0.34"
      />
      <ellipse cx="-8" cy="-302" rx="38" ry="10" fill="#3f7a6c" opacity="0.7" />
      <ellipse cx="-8" cy="-300" rx="20" ry="6" fill="#ffcf7a" opacity="0.55" />
      {smoke && (
        <g fill="#fff7e8">
          <circle cx="-24" cy="-328" r="22" opacity="0.55" />
          <circle cx="-10" cy="-368" r="30" opacity="0.46" />
          <circle cx="14" cy="-414" r="24" opacity="0.36" />
          <circle cx="26" cy="-454" r="17" opacity="0.26" />
        </g>
      )}
    </g>
  );
}

export function PalmTree({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  opacity = 1,
  trunk = '#8a5a34',
  leaves = ['#2f7d4d', '#3b9259', '#286b44', '#35874f', '#2a6e45'],
}) {
  const s = flip ? -scale : scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${scale})`} opacity={opacity}>
      {/* Curved trunk */}
      <path
        d="M -24 0 C -14 -126 0 -262 44 -414 L 78 -406 C 36 -262 24 -126 22 0 Z"
        fill={trunk}
      />
      <path
        d="M -6 -46 C 2 -150 12 -262 50 -398"
        stroke="#b07a4e"
        strokeWidth="7"
        strokeLinecap="round"
        strokeDasharray="14 18"
        fill="none"
        opacity="0.55"
      />
      <ellipse cx="0" cy="208" rx="70" ry="16" fill="#1f4a30" opacity="0" />
      {/* Fronds */}
      <g>
        <path d="M 58 -404 Q -46 -474 -162 -434 Q -58 -424 52 -390 Z" fill={leaves[0]} />
        <path d="M 58 -398 Q -64 -388 -148 -312 Q -44 -340 54 -378 Z" fill={leaves[1]} />
        <path d="M 58 -404 Q 44 -526 106 -568 Q 106 -474 68 -402 Z" fill={leaves[1]} />
        <path d="M 58 -404 Q 152 -474 256 -424 Q 164 -418 66 -390 Z" fill={leaves[3]} />
        <path d="M 58 -398 Q 174 -366 248 -292 Q 156 -330 62 -378 Z" fill={leaves[2]} />
        <path d="M 58 -404 Q -34 -526 -118 -504 Q -34 -472 52 -394 Z" fill={leaves[4]} />
        <path d="M 58 -400 Q 128 -470 188 -492 Q 134 -452 68 -392 Z" fill={leaves[3]} />
      </g>
      {/* Leaf veins */}
      <g stroke="#1f5c3b" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.45">
        <path d="M 52 -398 Q -30 -444 -124 -438" />
        <path d="M 54 -390 Q -34 -374 -104 -330" />
        <path d="M 64 -402 Q 142 -448 220 -430" />
        <path d="M 62 -390 Q 148 -366 208 -314" />
        <path d="M 58 -404 Q 60 -476 98 -534" />
      </g>
      {/* Coconuts */}
      <circle cx="46" cy="-392" r="17" fill="#6b4426" />
      <circle cx="72" cy="-388" r="15" fill="#7b5130" />
      <circle cx="60" cy="-374" r="14" fill="#5e3b21" />
    </g>
  );
}

export function Fern({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  fill = '#2f7d4d',
  fill2 = '#3b9259',
  opacity = 1,
}) {
  const s = flip ? -scale : scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${scale})`} opacity={opacity}>
      <path d="M 0 0 Q -74 -58 -172 -52 Q -84 -26 0 0 Z" fill={fill} opacity="0.9" />
      <path d="M 0 0 Q 78 -68 178 -58 Q 86 -28 0 0 Z" fill={fill} opacity="0.9" />
      <path d="M 0 0 Q -66 -108 -148 -162 Q -72 -158 -8 -44 Z" fill={fill2} />
      <path d="M 0 0 Q -24 -146 -70 -236 Q -20 -170 16 -46 Z" fill={fill2} />
      <path d="M 0 0 Q 34 -150 96 -226 Q 34 -148 12 -40 Z" fill={fill} />
      <path d="M 0 0 Q 88 -104 174 -128 Q 92 -114 14 -26 Z" fill={fill2} />
      <g stroke="#1f5c3b" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.45">
        <path d="M -4 -12 Q -60 -98 -130 -148" />
        <path d="M 2 -14 Q 30 -126 82 -200" />
        <path d="M 6 -10 Q 76 -84 146 -110" />
        <path d="M -8 -8 Q -62 -40 -140 -48" />
      </g>
    </g>
  );
}

export function BigLeaf({ x = 0, y = 0, scale = 1, rotate = 0, flip = false, fill = '#2f7d4d', vein = '#7ac984' }) {
  const s = flip ? -scale : scale;
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${s} ${scale})`}>
      <path d="M 0 0 C 40 -74 144 -114 236 -92 C 204 -8 112 54 0 42 Z" fill={fill} />
      <path d="M 10 12 C 82 -8 152 -50 224 -88" stroke={vein} strokeWidth="6" fill="none" strokeLinecap="round" opacity="0.55" />
      <path
        d="M 68 -16 Q 92 -42 122 -50 M 112 -36 Q 136 -62 164 -68 M 128 -8 Q 164 -14 190 -28"
        stroke={vein}
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
        opacity="0.42"
      />
    </g>
  );
}

export function Butterfly({
  x = 0,
  y = 0,
  scale = 1,
  rotate = 0,
  color = '#ffc857',
  color2 = '#ff9f4a',
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M 0 -6 Q -16 -40 -30 -30 Q -16 -10 0 -6 Z" fill={color2} />
      <path d="M 0 -6 Q 16 -40 30 -30 Q 16 -10 0 -6 Z" fill={color} />
      <path d="M 0 0 Q -30 -22 -36 0 Q -28 24 0 0 Z" fill={color} />
      <path d="M 0 0 Q 30 -22 36 0 Q 28 24 0 0 Z" fill={color2} />
      <g fill="#fff" opacity="0.45">
        <circle cx="-20" cy="-2" r="4" />
        <circle cx="20" cy="-2" r="4" />
      </g>
      <path d="M 0 -16 V 14" stroke="#5e4126" strokeWidth="3.2" strokeLinecap="round" />
      <circle cx="0" cy="-19" r="4" fill="#5e4126" />
      <path
        d="M 0 -19 Q -9 -30 -14 -28 M 0 -19 Q 9 -30 14 -28"
        stroke="#5e4126"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </g>
  );
}

export function Rock({ x = 0, y = 0, scale = 1, fill = '#8a9a8e', opacity = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} opacity={opacity}>
      <path
        d="M -78 0 Q -92 -42 -52 -68 Q -22 -96 16 -88 Q 62 -82 84 -40 Q 98 -14 84 0 Z"
        fill={fill}
      />
      <path d="M -52 -68 Q -22 -96 16 -88 Q 44 -82 64 -58 Q 20 -74 -20 -56 Z" fill="#fff" opacity="0.18" />
      <ellipse cx="-38" cy="-14" rx="30" ry="14" fill="#4f8f5f" opacity="0.55" />
      <ellipse cx="44" cy="-8" rx="24" ry="12" fill="#4f8f5f" opacity="0.45" />
    </g>
  );
}

export function Footprint({ x = 0, y = 0, scale = 1, rotate = 0, fill = '#b89c63', opacity = 0.55 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`} fill={fill} opacity={opacity}>
      <ellipse cx="0" cy="8" rx="21" ry="16" />
      <ellipse cx="-20" cy="-11" rx="8" ry="13" transform="rotate(-24 -20 -11)" />
      <ellipse cx="0" cy="-19" rx="8.5" ry="14" />
      <ellipse cx="20" cy="-11" rx="8" ry="13" transform="rotate(24 20 -11)" />
    </g>
  );
}

export function Flower({ x = 0, y = 0, scale = 1, color = '#ff8e7a', center = '#ffd166', stem = '#3b8a4f' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path d="M 0 0 Q -8 -26 -2 -46" stroke={stem} strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M 0 -14 Q 18 -26 26 -18 Q 12 -8 0 -10 Z" fill={stem} />
      <g fill={color}>
        <circle cx="0" cy="-58" r="10" />
        <circle cx="-11" cy="-47" r="10" />
        <circle cx="11" cy="-47" r="10" />
        <circle cx="-7" cy="-36" r="10" />
        <circle cx="7" cy="-36" r="10" />
      </g>
      <circle cx="0" cy="-46" r="7" fill={center} />
    </g>
  );
}

export function GrassTuft({ x = 0, y = 0, scale = 1, fill = '#2f7a45', opacity = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`} fill={fill} opacity={opacity}>
      <path d="M 0 0 Q -10 -30 -30 -46 Q -8 -34 4 -10 Z" />
      <path d="M 0 0 Q -2 -36 4 -58 Q 10 -32 6 0 Z" />
      <path d="M 0 0 Q 16 -30 34 -40 Q 18 -22 8 -2 Z" />
    </g>
  );
}

export function NestBack({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <ellipse cx="0" cy="0" rx="164" ry="52" fill="#6b4426" />
      <ellipse cx="0" cy="-8" rx="148" ry="40" fill="#4f321d" />
      <path
        d="M -150 -12 Q -78 20 0 16 Q 78 20 150 -12"
        stroke="#9a7048"
        strokeWidth="10"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <path
        d="M -136 4 Q -62 30 0 28 Q 62 30 136 4"
        stroke="#8a5f3a"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        opacity="0.7"
      />
    </g>
  );
}

export function NestFront({ x = 0, y = 0, scale = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${scale})`}>
      <path
        d="M -166 0 Q -160 46 -76 60 Q 0 72 76 60 Q 160 46 166 0 Q 120 26 0 30 Q -120 26 -166 0 Z"
        fill="#8a5c36"
      />
      <path
        d="M -150 12 Q -86 46 0 50 Q 86 46 150 12"
        stroke="#a87848"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M -120 38 Q -52 62 0 62 Q 52 62 120 38"
        stroke="#6b4426"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />
      <g stroke="#b98857" strokeWidth="4" strokeLinecap="round" opacity="0.65">
        <path d="M -86 42 L -64 54 M -20 52 L 4 64 M 44 50 L 68 58 M -124 22 L -104 36" />
      </g>
    </g>
  );
}

export function Egg({
  x = 0,
  y = 0,
  scale = 1,
  rotate = 0,
  fill = '#fff6e6',
  speck = '#8ec96e',
  cracked = false,
}) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <path d="M 0 -74 C 42 -74 60 -30 58 4 C 56 38 32 60 0 60 C -32 60 -56 38 -58 4 C -60 -30 -42 -74 0 -74 Z" fill={fill} />
      <path d="M 0 -74 C -42 -74 -60 -30 -58 4 C -56 30 -42 48 -24 56 C -38 36 -44 6 -40 -22 C -36 -48 -20 -66 0 -74 Z" fill="#ffffff" opacity="0.5" />
      <g fill={speck} opacity="0.78">
        <circle cx="-22" cy="-20" r="12" />
        <circle cx="18" cy="-32" r="9" />
        <circle cx="26" cy="8" r="12" />
        <circle cx="-12" cy="18" r="8" />
        <circle cx="-34" cy="26" r="7" />
        <circle cx="6" cy="40" r="7" />
      </g>
      {cracked && (
        <path
          d="M -34 -18 L -18 -2 L -30 12 L -12 26 L -22 44 M -18 -2 L 0 -12 L 12 2 L 28 -8"
          stroke="#b99a6a"
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
          fill="none"
        />
      )}
    </g>
  );
}
