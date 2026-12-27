import React from 'react';

export default function Pip({ x = 0, y = 0, scale = 1, flip = false, tilt = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${tilt}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* Left wing */}
      <path d="M -8 -16 C -48 -62 -104 -84 -168 -72 C -146 -48 -130 -30 -116 -8 C -136 8 -112 24 -84 20 C -72 32 -50 30 -30 18 Z" fill="#b6a4f5" />
      <path d="M -10 -14 C -54 -54 -104 -72 -160 -68" stroke="#6f5fc4" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M -14 -8 C -50 -34 -86 -42 -116 -8" stroke="#6f5fc4" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />

      {/* Right wing */}
      <path d="M 8 -16 C 46 -64 102 -88 176 -74 C 150 -48 132 -30 118 -8 C 140 8 114 26 86 20 C 72 32 50 30 30 18 Z" fill="#c7b7ff" />
      <path d="M 10 -14 C 52 -56 104 -76 168 -70" stroke="#6f5fc4" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.7" />
      <path d="M 14 -8 C 50 -34 88 -44 118 -8" stroke="#6f5fc4" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />

      {/* Feet */}
      <path d="M -12 38 Q -22 52 -30 50 M -6 42 Q -10 58 -18 58" stroke="#ffb347" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M 12 38 Q 22 52 30 50 M 6 42 Q 10 58 18 58" stroke="#ffb347" strokeWidth="6" strokeLinecap="round" fill="none" />

      {/* Body */}
      <ellipse cx="0" cy="6" rx="34" ry="46" fill="#8e7be0" />
      <ellipse cx="2" cy="16" rx="22" ry="29" fill="#d9d0ff" opacity="0.82" />

      {/* Head crest */}
      <path d="M -12 -66 Q -50 -82 -76 -60 Q -44 -58 -22 -38 Z" fill="#ffd166" />
      <path d="M -24 -60 Q -46 -68 -62 -62" stroke="#e8a93a" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.7" />

      {/* Head */}
      <circle cx="10" cy="-50" r="36" fill="#8e7be0" />

      {/* Beak */}
      <path d="M 36 -50 Q 84 -42 94 -18 Q 66 -10 36 -28 Z" fill="#ffb347" />
      <path d="M 38 -26 Q 58 -16 76 -18 Q 56 -6 36 -16 Z" fill="#ff9638" />
      <path d="M 40 -30 Q 66 -28 88 -22" stroke="#b85f1e" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.6" />

      {/* Eye */}
      <circle cx="22" cy="-58" r="13" fill="#ffffff" />
      <circle cx="26" cy="-57" r="7" fill="#241a45" />
      <circle cx="23" cy="-61" r="2.8" fill="#ffffff" />

      {/* Blush and smile */}
      <ellipse cx="6" cy="-34" rx="10" ry="6" fill="#ff8fa3" opacity="0.6" />
      <path d="M 30 -30 Q 42 -24 52 -28" stroke="#8a4a1e" strokeWidth="3.5" strokeLinecap="round" fill="none" />
    </g>
  );
}
