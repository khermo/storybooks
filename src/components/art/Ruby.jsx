import React from 'react';

export default function Ruby({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  cheer = false,
  lookUp = false,
}) {
  const eyeY = lookUp ? -193 : -186;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="5" rx="72" ry="13" fill="#071226" opacity="0.24" />

      {/* Big fluffy tail, connected at the lower back */}
      <path
        d="M-30 -60 C-112 -46 -164 -94 -146 -164"
        stroke="#e96328"
        strokeWidth="58"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M-30 -62 C-104 -52 -148 -90 -150 -134"
        stroke="#f27a3d"
        strokeWidth="22"
        strokeLinecap="round"
        fill="none"
        opacity="0.5"
      />
      <ellipse cx="-146" cy="-170" rx="24" ry="31" transform="rotate(28 -146 -170)" fill="#fff6ec" />

      {/* Legs */}
      <rect x="-44" y="-46" width="30" height="48" rx="14" fill="#d95722" />
      <rect x="14" y="-46" width="30" height="48" rx="14" fill="#d95722" />
      <rect x="-44" y="-14" width="30" height="16" rx="8" fill="#3a2115" />
      <rect x="14" y="-14" width="30" height="16" rx="8" fill="#3a2115" />

      {/* Body */}
      <path
        d="M-54 -30 C-68 -88 -52 -136 0 -136 C52 -136 68 -88 54 -30 C44 -2 -44 -2 -54 -30 Z"
        fill="#e96328"
      />
      <ellipse cx="0" cy="-82" rx="30" ry="46" fill="#fff6ec" />

      {cheer ? (
        <>
          <path d="M-44 -106 Q-86 -134 -86 -176" stroke="#e96328" strokeWidth="23" strokeLinecap="round" fill="none" />
          <path d="M44 -106 Q86 -134 86 -176" stroke="#e96328" strokeWidth="23" strokeLinecap="round" fill="none" />
          <circle cx="-86" cy="-180" r="13" fill="#e96328" />
          <circle cx="86" cy="-180" r="13" fill="#e96328" />
          <circle cx="-86" cy="-182" r="7" fill="#fff6ec" />
          <circle cx="86" cy="-182" r="7" fill="#fff6ec" />
        </>
      ) : (
        <>
          <path d="M-46 -108 Q-80 -88 -76 -48" stroke="#e96328" strokeWidth="23" strokeLinecap="round" fill="none" />
          <path d="M46 -108 Q80 -88 76 -48" stroke="#e96328" strokeWidth="23" strokeLinecap="round" fill="none" />
          <circle cx="-76" cy="-44" r="12" fill="#3a2115" />
          <circle cx="76" cy="-44" r="12" fill="#3a2115" />
        </>
      )}

      {/* Evergreen scarf */}
      <path d="M-48 -138 Q0 -118 48 -138 L50 -118 Q0 -96 -50 -118 Z" fill="#2f8f6b" />
      <path d="M30 -112 L50 -116 L56 -68 L38 -64 Z" fill="#287a5b" />
      <path d="M36 -68 L56 -72 L55 -61 L38 -57 Z" fill="#f5d8a8" opacity="0.8" />

      {/* Pointed ears */}
      <path d="M-52 -204 L-62 -282 L-12 -230 Z" fill="#e96328" />
      <path d="M52 -204 L62 -282 L12 -230 Z" fill="#e96328" />
      <path d="M-48 -220 L-54 -260 L-28 -230 Z" fill="#f7c8b0" />
      <path d="M48 -220 L54 -260 L28 -230 Z" fill="#f7c8b0" />
      <path d="M-62 -282 L-50 -252 L-64 -246 Z" fill="#3a2115" />
      <path d="M62 -282 L50 -252 L64 -246 Z" fill="#3a2115" />

      {/* Head */}
      <circle cx="0" cy="-168" r="58" fill="#eb6a2e" />

      {/* White cheek tufts */}
      <path d="M-50 -178 L-82 -162 L-56 -152 L-74 -134 L-40 -142 Z" fill="#fff6ec" />
      <path d="M50 -178 L82 -162 L56 -152 L74 -134 L40 -142 Z" fill="#fff6ec" />

      {/* Muzzle, nose and mouth */}
      <ellipse cx="0" cy="-150" rx="28" ry="23" fill="#fff6ec" />
      <ellipse cx="0" cy="-160" rx="11" ry="8" fill="#2a170f" />
      <ellipse cx="-3" cy="-163" rx="3.5" ry="2.2" fill="#8f6f5c" opacity="0.7" />
      <path d="M0 -153 Q-8 -140 -18 -146" stroke="#2a170f" strokeWidth="4" strokeLinecap="round" fill="none" />
      <path d="M0 -153 Q8 -140 18 -146" stroke="#2a170f" strokeWidth="4" strokeLinecap="round" fill="none" />

      {/* Eyes */}
      <circle cx="-24" cy={eyeY} r="8" fill="#2a170f" />
      <circle cx="24" cy={eyeY} r="8" fill="#2a170f" />
      <circle cx="-27" cy={eyeY - 3} r="2.6" fill="#fff" />
      <circle cx="21" cy={eyeY - 3} r="2.6" fill="#fff" />

      <ellipse cx="-38" cy="-166" rx="9" ry="5" fill="#f08b7b" opacity="0.5" />
      <ellipse cx="38" cy="-166" rx="9" ry="5" fill="#f08b7b" opacity="0.5" />
    </g>
  );
}
