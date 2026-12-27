import React from 'react';

export default function Trixie({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  lookUp = false,
  sleepy = false,
  happy = false,
}) {
  const eyeY = lookUp ? -14 : -6;
  const pupilY = lookUp ? -16 : -6;

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="6" cy="6" rx="140" ry="18" fill="#2a1b12" opacity="0.2" />

      {/* Tail */}
      <path d="M -98 -112 C -156 -118 -192 -138 -216 -166 C -190 -150 -152 -138 -96 -138 Z" fill="#f2a25c" />
      <path d="M -150 -128 C -176 -134 -196 -146 -210 -158" stroke="#ffd9a8" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.5" />
      <g fill="#fff2d2">
        <path d="M -182 -142 L -184 -176 L -162 -152 Z" />
        <path d="M -206 -160 L -224 -184 L -194 -172 Z" />
      </g>

      {/* Far legs */}
      <rect x="-72" y="-86" width="48" height="88" rx="24" fill="#d98a45" />
      <rect x="82" y="-86" width="48" height="88" rx="24" fill="#d98a45" />
      <ellipse cx="-48" cy="-3" rx="30" ry="11" fill="#c3773a" />
      <ellipse cx="106" cy="-3" rx="30" ry="11" fill="#c3773a" />

      {/* Body */}
      <ellipse cx="0" cy="-120" rx="122" ry="84" fill="#f2a25c" />
      <ellipse cx="14" cy="-92" rx="88" ry="48" fill="#ffd9a8" opacity="0.86" />
      <g fill="#e08f4b" opacity="0.72">
        <circle cx="-72" cy="-142" r="18" />
        <circle cx="-20" cy="-154" r="13" />
        <circle cx="32" cy="-136" r="17" />
        <circle cx="78" cy="-150" r="11" />
        <circle cx="-44" cy="-102" r="10" />
      </g>

      {/* Near legs */}
      <rect x="-106" y="-86" width="54" height="90" rx="27" fill="#e8974f" />
      <ellipse cx="-79" cy="-3" rx="35" ry="13" fill="#c9783c" />
      <rect x="44" y="-86" width="54" height="90" rx="27" fill="#f2a25c" />
      <ellipse cx="71" cy="-3" rx="35" ry="13" fill="#c9783c" />
      <g fill="#fff2d2" opacity="0.9">
        <ellipse cx="-58" cy="2" rx="7" ry="4" />
        <ellipse cx="-42" cy="3" rx="7" ry="4" />
        <ellipse cx="88" cy="2" rx="7" ry="4" />
        <ellipse cx="104" cy="3" rx="7" ry="4" />
      </g>

      {/* Frill */}
      <g transform="translate(82 -218)">
        <circle cx="-46" cy="-52" r="34" fill="#e2604f" />
        <circle cx="0" cy="-74" r="36" fill="#e2604f" />
        <circle cx="46" cy="-58" r="34" fill="#e2604f" />
        <ellipse cx="0" cy="0" rx="84" ry="84" fill="#e2604f" />
        <ellipse cx="0" cy="4" rx="64" ry="64" fill="#f07a54" />
        <g fill="#ffe2a6">
          <circle cx="-58" cy="-40" r="10" />
          <circle cx="-34" cy="-64" r="10" />
          <circle cx="2" cy="-74" r="11" />
          <circle cx="38" cy="-60" r="10" />
          <circle cx="60" cy="-34" r="9" />
          <circle cx="-62" cy="2" r="8" />
        </g>
      </g>

      {/* Head */}
      <g transform="translate(128 -176)">
        <ellipse cx="0" cy="0" rx="68" ry="60" fill="#f2a25c" />
        <path d="M 42 -26 Q 82 -22 92 4 Q 60 14 38 4 Z" fill="#ffd166" />
        <path d="M 50 4 Q 72 10 88 4" stroke="#c9783c" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.6" />
        <path d="M 20 -50 L 34 -112 L 50 -48 Z" fill="#fff2d2" />
        <path d="M -34 -52 L -30 -104 L -8 -56 Z" fill="#fff2d2" />
        <path d="M 62 -30 L 82 -76 L 86 -22 Z" fill="#fff2d2" />
        <circle cx="74" cy="-4" r="4" fill="#c9783c" />
        <ellipse cx="-12" cy="22" rx="13" ry="8" fill="#f47e72" opacity="0.6" />
        {sleepy ? (
          <path d="M -8 -4 Q 8 10 24 -4" stroke="#3a2013" strokeWidth="6" strokeLinecap="round" fill="none" />
        ) : (
          <>
            <circle cx="10" cy={eyeY} r="16" fill="#ffffff" />
            <circle cx="13" cy={pupilY} r="8.5" fill="#3a2013" />
            <circle cx="10" cy={pupilY - 4} r="3" fill="#ffffff" />
          </>
        )}
        {happy ? (
          <path d="M 34 22 Q 52 42 74 16 Q 54 22 34 22 Z" fill="#7a3a1e" />
        ) : (
          <path d="M 34 22 Q 52 34 70 16" stroke="#7a3a1e" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        )}
      </g>
    </g>
  );
}
