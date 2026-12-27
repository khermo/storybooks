import React from 'react';

export default function Spike({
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
      <ellipse cx="-4" cy="6" rx="150" ry="18" fill="#2a1b12" opacity="0.2" />

      {/* Tail */}
      <path d="M -108 -110 C -168 -114 -206 -136 -232 -170 C -200 -162 -174 -144 -148 -132 C -122 -122 -100 -128 -88 -140 Z" fill="#f3b64a" />
      <path d="M -170 -136 C -194 -144 -212 -156 -224 -166" stroke="#ffe1a1" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.55" />
      <g fill="#fff2d2">
        <path d="M -212 -152 L -226 -192 L -196 -166 Z" />
        <path d="M -190 -140 L -192 -176 L -170 -148 Z" />
      </g>

      {/* Far legs */}
      <rect x="-64" y="-76" width="44" height="78" rx="21" fill="#d99432" />
      <rect x="72" y="-76" width="44" height="78" rx="21" fill="#d99432" />
      <ellipse cx="-42" cy="-3" rx="27" ry="10" fill="#bf7e27" />
      <ellipse cx="94" cy="-3" rx="27" ry="10" fill="#bf7e27" />

      {/* Back plates */}
      <g fill="#e8683f">
        <path d="M -152 -140 L -150 -186 L -116 -150 Z" />
        <path d="M -108 -172 L -96 -226 L -58 -178 Z" />
        <path d="M -54 -194 L -34 -254 L 6 -196 Z" />
        <path d="M 8 -200 L 34 -258 L 66 -192 Z" />
        <path d="M 66 -184 L 94 -232 L 116 -164 Z" />
        <path d="M 118 -156 L 142 -194 L 154 -138 Z" />
      </g>
      <g fill="#ffa63d" opacity="0.75">
        <path d="M -98 -188 L -92 -214 L -72 -188 Z" />
        <path d="M -42 -206 L -32 -236 L -12 -204 Z" />
        <path d="M 22 -210 L 36 -240 L 50 -200 Z" />
        <path d="M 80 -186 L 94 -214 L 100 -174 Z" />
      </g>

      {/* Body */}
      <ellipse cx="-6" cy="-118" rx="128" ry="82" fill="#f3b64a" />
      <ellipse cx="10" cy="-88" rx="94" ry="45" fill="#ffe1a1" opacity="0.88" />
      <g fill="#de9a37" opacity="0.72">
        <circle cx="-64" cy="-128" r="17" />
        <circle cx="-14" cy="-142" r="12" />
        <circle cx="38" cy="-124" r="16" />
        <circle cx="-102" cy="-104" r="11" />
        <circle cx="80" cy="-138" r="12" />
      </g>

      {/* Near legs */}
      <rect x="-102" y="-78" width="52" height="82" rx="25" fill="#f0aa3f" />
      <ellipse cx="-76" cy="-3" rx="33" ry="12" fill="#c8842e" />
      <rect x="36" y="-78" width="52" height="82" rx="25" fill="#f3b64a" />
      <ellipse cx="62" cy="-3" rx="33" ry="12" fill="#c8842e" />
      <g fill="#fff2d2" opacity="0.9">
        <ellipse cx="-56" cy="2" rx="7" ry="4" />
        <ellipse cx="-40" cy="3" rx="7" ry="4" />
        <ellipse cx="80" cy="2" rx="7" ry="4" />
        <ellipse cx="96" cy="3" rx="7" ry="4" />
      </g>

      {/* Head */}
      <g transform="translate(128 -150)">
        <ellipse cx="0" cy="0" rx="54" ry="46" fill="#f7bf5c" />
        <ellipse cx="38" cy="14" rx="32" ry="22" fill="#ffe1a1" />
        <ellipse cx="38" cy="8" rx="22" ry="11" fill="#fff0cb" opacity="0.6" />
        <circle cx="58" cy="6" r="4" fill="#a86a24" />
        <ellipse cx="-14" cy="18" rx="12" ry="7" fill="#f08b7b" opacity="0.55" />
        {sleepy ? (
          <path d="M -8 -6 Q 6 6 20 -6" stroke="#3a2013" strokeWidth="6" strokeLinecap="round" fill="none" />
        ) : (
          <>
            <circle cx="4" cy={eyeY} r="15" fill="#ffffff" />
            <circle cx="7" cy={pupilY} r="8" fill="#3a2013" />
            <circle cx="4" cy={pupilY - 4} r="3" fill="#ffffff" />
          </>
        )}
        {happy ? (
          <path d="M 28 26 Q 44 42 60 22 Q 46 30 28 26 Z" fill="#7a3a1e" />
        ) : (
          <path d="M 28 26 Q 44 36 60 20" stroke="#7a3a1e" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        )}
      </g>
    </g>
  );
}
