import React from 'react';

export default function Snowball({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  cheer = false,
  wave = false,
  lookUp = false,
}) {
  const eyeY = lookUp ? -182 : -174;
  const waveUp = cheer || wave;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="5" rx="62" ry="12" fill="#071226" opacity="0.22" />

      {/* Fluffy tail */}
      <circle cx="-50" cy="-36" r="24" fill="#fff" />
      <circle cx="-56" cy="-42" r="13" fill="#e8f2fc" opacity="0.7" />

      {/* Tall ears */}
      <path d="M-34 -198 C-60 -244 -58 -298 -32 -304 C-8 -306 2 -260 -6 -200 Z" fill="#f4f9ff" />
      <path d="M34 -198 C60 -244 58 -298 32 -304 C8 -306 -2 -260 6 -200 Z" fill="#f4f9ff" />
      <path d="M-30 -212 C-47 -246 -45 -278 -29 -282 C-15 -282 -10 -252 -16 -214 Z" fill="#f7b8c8" />
      <path d="M30 -212 C47 -246 45 -278 29 -282 C15 -282 10 -252 16 -214 Z" fill="#f7b8c8" />

      {/* Feet */}
      <ellipse cx="-32" cy="-10" rx="28" ry="16" fill="#eaf3fd" />
      <ellipse cx="32" cy="-10" rx="28" ry="16" fill="#eaf3fd" />
      <ellipse cx="-32" cy="-8" rx="12" ry="8" fill="#f7b8c8" />
      <ellipse cx="32" cy="-8" rx="12" ry="8" fill="#f7b8c8" />

      {/* Body */}
      <ellipse cx="0" cy="-72" rx="55" ry="68" fill="#f4f9ff" />
      <path d="M20 -132 C58 -110 62 -50 30 -12 C52 -48 52 -100 20 -132 Z" fill="#d7e6f6" opacity="0.8" />
      <ellipse cx="0" cy="-68" rx="34" ry="46" fill="#ffffff" />

      {/* Little arms */}
      {cheer ? (
        <>
          <path d="M-40 -100 Q-76 -132 -74 -170" stroke="#f4f9ff" strokeWidth="19" strokeLinecap="round" fill="none" />
          <path d="M40 -100 Q76 -132 74 -170" stroke="#f4f9ff" strokeWidth="19" strokeLinecap="round" fill="none" />
          <circle cx="-74" cy="-174" r="12" fill="#f4f9ff" />
          <circle cx="74" cy="-174" r="12" fill="#f4f9ff" />
          <circle cx="-74" cy="-176" r="6.5" fill="#f7b8c8" />
          <circle cx="74" cy="-176" r="6.5" fill="#f7b8c8" />
        </>
      ) : waveUp ? (
        <>
          <ellipse cx="-45" cy="-88" rx="14" ry="23" transform="rotate(14 -45 -88)" fill="#eaf3fd" />
          <path d="M42 -104 Q80 -128 82 -170" stroke="#f4f9ff" strokeWidth="19" strokeLinecap="round" fill="none" />
          <circle cx="82" cy="-174" r="12" fill="#f4f9ff" />
          <circle cx="82" cy="-176" r="6.5" fill="#f7b8c8" />
        </>
      ) : (
        <>
          <ellipse cx="-47" cy="-86" rx="14" ry="23" transform="rotate(14 -47 -86)" fill="#eaf3fd" />
          <ellipse cx="47" cy="-86" rx="14" ry="23" transform="rotate(-14 47 -86)" fill="#eaf3fd" />
        </>
      )}

      {/* Blue scarf */}
      <path d="M-46 -138 Q0 -118 46 -138 L48 -118 Q0 -98 -48 -118 Z" fill="#3c78c8" />
      <path d="M28 -112 L48 -116 L54 -70 L36 -66 Z" fill="#3266ae" />
      <path d="M34 -70 L54 -74 L53 -63 L36 -59 Z" fill="#f5d8a8" opacity="0.8" />

      {/* Head */}
      <circle cx="0" cy="-166" r="56" fill="#f6fbff" />
      <circle cx="-36" cy="-190" r="15" fill="#ffffff" opacity="0.9" />

      {/* Whiskers */}
      <path
        d="M-28 -150 L-50 -146 M-28 -142 L-49 -134 M28 -150 L50 -146 M28 -142 L49 -134"
        stroke="#b9cde0"
        strokeWidth="2.5"
        strokeLinecap="round"
      />

      {/* Eyes and nose */}
      <circle cx="-22" cy={eyeY} r="8.5" fill="#24150f" />
      <circle cx="22" cy={eyeY} r="8.5" fill="#24150f" />
      <circle cx="-25" cy={eyeY - 3} r="2.8" fill="#fff" />
      <circle cx="19" cy={eyeY - 3} r="2.8" fill="#fff" />
      <path d="M-8 -153 Q0 -160 8 -153 Q5 -143 0 -142 Q-5 -143 -8 -153 Z" fill="#ee8aa0" />
      <path
        d="M0 -142 L0 -136 M0 -136 Q-7 -130 -14 -135 M0 -136 Q7 -130 14 -135"
        stroke="#8a5d6a"
        strokeWidth="3.2"
        strokeLinecap="round"
        fill="none"
      />
      <rect x="-5" y="-132" width="4.4" height="9" rx="2" fill="#fff" stroke="#c3d4e4" strokeWidth="1.2" />
      <rect x="0.6" y="-132" width="4.4" height="9" rx="2" fill="#fff" stroke="#c3d4e4" strokeWidth="1.2" />

      <ellipse cx="-36" cy="-152" rx="9" ry="5" fill="#f49bb0" opacity="0.55" />
      <ellipse cx="36" cy="-152" rx="9" ry="5" fill="#f49bb0" opacity="0.55" />
    </g>
  );
}
