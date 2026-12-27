import React from 'react';

export default function Ollie({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  lookUp = false,
  cheer = false,
  scarf = true,
}) {
  const eyeY = lookUp ? -133 : -126;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* Tail feathers behind */}
      <path d="M-12 -8 L-22 22 L-4 12 L2 26 L10 10 Z" fill="#5d3a25" />

      {/* Wings */}
      {cheer ? (
        <>
          <path d="M-50 -122 Q-96 -136 -112 -176 Q-74 -170 -48 -136 Z" fill="#6f442c" />
          <path d="M50 -122 Q96 -136 112 -176 Q74 -170 48 -136 Z" fill="#6f442c" />
        </>
      ) : (
        <>
          <path d="M-50 -120 C-86 -104 -92 -58 -62 -28 C-54 -54 -50 -88 -50 -120 Z" fill="#6f442c" />
          <path d="M50 -120 C86 -104 92 -58 62 -28 C54 -54 50 -88 50 -120 Z" fill="#6f442c" />
        </>
      )}

      {/* Ear tufts */}
      <path d="M-38 -166 L-56 -212 L-18 -186 Z" fill="#74482f" />
      <path d="M38 -166 L56 -212 L18 -186 Z" fill="#74482f" />

      {/* Body */}
      <path
        d="M0 -188 C46 -188 68 -142 62 -88 C56 -26 30 2 0 2 C-30 2 -56 -26 -62 -88 C-68 -142 -46 -188 0 -188 Z"
        fill="#8a5a3c"
      />
      <path
        d="M18 -182 C48 -160 60 -122 58 -84 C54 -34 34 -4 10 0 C36 -26 44 -74 38 -122 C34 -150 28 -168 18 -182 Z"
        fill="#6f442c"
        opacity="0.45"
      />
      <ellipse cx="0" cy="-72" rx="40" ry="58" fill="#f1d5a8" />

      {/* Feather scallops */}
      <path
        d="M-20 -86 q10 9 20 0 M0 -86 q10 9 20 0 M-30 -62 q10 9 20 0 M-10 -62 q10 9 20 0 M10 -62 q10 9 20 0 M-20 -38 q10 9 20 0 M0 -38 q10 9 20 0"
        stroke="#cfa877"
        strokeWidth="4"
        strokeLinecap="round"
        fill="none"
        opacity="0.85"
      />

      {scarf && (
        <>
          <path d="M-46 -66 Q0 -44 46 -66 L50 -46 Q0 -22 -50 -46 Z" fill="#d64038" />
          <path d="M24 -38 L46 -42 L52 -4 L32 0 Z" fill="#be352e" />
        </>
      )}

      {/* Big eyes */}
      <circle cx="-24" cy="-126" r="25" fill="#fff5e0" />
      <circle cx="24" cy="-126" r="25" fill="#fff5e0" />
      <circle cx="-24" cy={eyeY} r="14.5" fill="#f2b134" />
      <circle cx="24" cy={eyeY} r="14.5" fill="#f2b134" />
      <circle cx="-24" cy={eyeY} r="8" fill="#24130c" />
      <circle cx="24" cy={eyeY} r="8" fill="#24130c" />
      <circle cx="-28" cy={eyeY - 5} r="3.2" fill="#fff" />
      <circle cx="20" cy={eyeY - 5} r="3.2" fill="#fff" />

      {/* Beak */}
      <path d="M0 -118 L-14 -102 L0 -84 L14 -102 Z" fill="#f6a623" />
      <path d="M-14 -102 L0 -84 L14 -102" fill="none" stroke="#c97a10" strokeWidth="3" strokeLinejoin="round" />
      <path d="M0 -118 L0 -102" stroke="#d68a14" strokeWidth="3" strokeLinecap="round" />

      {/* Talons */}
      <path
        d="M-24 0 l-11 10 M-24 0 l0 12 M-24 0 l11 10 M24 0 l-11 10 M24 0 l0 12 M24 0 l11 10"
        stroke="#f6a623"
        strokeWidth="6"
        strokeLinecap="round"
      />
    </g>
  );
}
