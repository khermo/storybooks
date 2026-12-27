import React from 'react';

export default function Rory({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  wave = false,
  lookUp = false,
  sleepy = false,
  happy = false,
}) {
  const eyeY = lookUp ? -14 : -7;
  const pupilY = lookUp ? -16 : -7;

  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="4" cy="6" rx="118" ry="18" fill="#123723" opacity="0.22" />

      {/* Tail */}
      <path d="M -66 -122 C -128 -132 -170 -104 -202 -58 C -164 -70 -122 -52 -68 -34 Z" fill="#58b368" />
      <path d="M -128 -118 C -154 -110 -176 -88 -192 -66" stroke="#8bd695" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.55" />
      <g fill="#2f855a">
        <path d="M -176 -102 L -178 -132 L -154 -112 Z" />
        <path d="M -140 -124 L -138 -152 L -116 -130 Z" />
      </g>

      {/* Far legs */}
      <rect x="-38" y="-82" width="46" height="84" rx="23" fill="#459c5a" />
      <rect x="68" y="-82" width="46" height="84" rx="23" fill="#459c5a" />
      <ellipse cx="-15" cy="-3" rx="29" ry="11" fill="#38834d" />
      <ellipse cx="91" cy="-3" rx="29" ry="11" fill="#38834d" />

      {/* Back plates */}
      <g fill="#2f855a">
        <path d="M -138 -134 L -126 -162 L -108 -132 Z" />
        <path d="M -84 -172 L -68 -202 L -48 -170 Z" />
        <path d="M -22 -186 L -4 -218 L 16 -188 Z" />
      </g>

      {/* Body */}
      <ellipse cx="0" cy="-114" rx="106" ry="74" fill="#58b368" />
      <ellipse cx="12" cy="-92" rx="76" ry="44" fill="#8bd695" opacity="0.88" />
      <ellipse cx="4" cy="-126" rx="56" ry="28" fill="#72c47f" opacity="0.6" />

      {/* Spots */}
      <g fill="#3f9955" opacity="0.75">
        <circle cx="-56" cy="-126" r="20" />
        <circle cx="-6" cy="-140" r="14" />
        <circle cx="32" cy="-108" r="18" />
        <circle cx="-42" cy="-84" r="12" />
        <circle cx="68" cy="-132" r="13" />
        <circle cx="-96" cy="-98" r="10" />
      </g>

      {/* Near legs */}
      <rect x="-88" y="-82" width="52" height="86" rx="26" fill="#4aa45f" />
      <ellipse cx="-62" cy="-3" rx="33" ry="12" fill="#3a8a50" />
      <rect x="24" y="-82" width="52" height="86" rx="26" fill="#58b368" />
      <ellipse cx="50" cy="-3" rx="33" ry="12" fill="#3a8a50" />
      <g fill="#d9f3d2" opacity="0.9">
        <ellipse cx="-40" cy="0" rx="7" ry="4" />
        <ellipse cx="-24" cy="1" rx="7" ry="4" />
        <ellipse cx="72" cy="0" rx="7" ry="4" />
        <ellipse cx="88" cy="1" rx="7" ry="4" />
      </g>

      {/* Neck */}
      <path d="M 42 -164 C 56 -218 64 -258 90 -296 L 148 -278 C 126 -240 110 -198 98 -148 Z" fill="#58b368" />
      <path d="M 94 -160 C 104 -206 118 -246 142 -282 L 150 -276 C 126 -240 110 -198 98 -148 Z" fill="#b6ebb9" opacity="0.55" />
      <g fill="#2f855a">
        <path d="M 36 -202 L 42 -234 L 60 -206 Z" />
        <path d="M 56 -248 L 66 -278 L 82 -250 Z" />
      </g>
      <g fill="#3f9955" opacity="0.75">
        <circle cx="102" cy="-214" r="10" />
        <circle cx="118" cy="-252" r="8" />
        <circle cx="82" cy="-186" r="8" />
      </g>

      {/* Arm */}
      {wave ? (
        <>
          <path d="M 62 -128 Q 98 -140 112 -180" stroke="#4aa45f" strokeWidth="20" strokeLinecap="round" fill="none" />
          <circle cx="114" cy="-186" r="15" fill="#58b368" />
          <circle cx="116" cy="-188" r="8" fill="#8bd695" opacity="0.8" />
        </>
      ) : (
        <>
          <path d="M 60 -124 Q 88 -116 94 -92" stroke="#4aa45f" strokeWidth="20" strokeLinecap="round" fill="none" />
          <circle cx="96" cy="-88" r="14" fill="#58b368" />
        </>
      )}

      {/* Head */}
      <g transform="translate(112 -298)">
        <ellipse cx="0" cy="0" rx="58" ry="46" fill="#64bd72" />
        <ellipse cx="42" cy="12" rx="38" ry="26" fill="#b6ebb9" />
        <ellipse cx="42" cy="6" rx="27" ry="14" fill="#d3f5d2" opacity="0.55" />
        <path d="M -34 -38 Q -18 -66 8 -46 Q 22 -66 36 -42 Z" fill="#3f9955" />
        <ellipse cx="66" cy="4" rx="5" ry="4" fill="#2f6b45" />
        <ellipse cx="-14" cy="16" rx="13" ry="8" fill="#f08b7b" opacity="0.55" />
        {sleepy ? (
          <path d="M -8 -6 Q 6 6 20 -6" stroke="#1f3527" strokeWidth="6" strokeLinecap="round" fill="none" />
        ) : (
          <>
            <circle cx="6" cy={eyeY} r="16" fill="#ffffff" />
            <circle cx="9" cy={pupilY} r="8.5" fill="#1f3527" />
            <circle cx="6" cy={pupilY - 4} r="3" fill="#ffffff" />
          </>
        )}
        {happy ? (
          <path d="M 34 26 Q 50 42 66 24 Q 52 34 34 26 Z" fill="#2f6b45" />
        ) : (
          <path d="M 34 26 Q 50 36 66 22" stroke="#2f6b45" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        )}
      </g>
    </g>
  );
}
