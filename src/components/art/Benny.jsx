import React from 'react';

export default function Benny({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  wave = false,
  armsUp = false,
  sleepy = false,
  lookUp = false,
}) {
  const eyeY = lookUp ? -212 : -205;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="5" rx="82" ry="15" fill="#071226" opacity="0.26" />

      {/* Legs and paw pads */}
      <ellipse cx="-36" cy="-22" rx="32" ry="25" fill="#9c5b2a" />
      <ellipse cx="36" cy="-22" rx="32" ry="25" fill="#9c5b2a" />
      <ellipse cx="-36" cy="-19" rx="19" ry="14" fill="#d99a5e" />
      <ellipse cx="36" cy="-19" rx="19" ry="14" fill="#d99a5e" />

      {/* Body */}
      <path
        d="M-70 -66 C-80 -120 -62 -172 0 -176 C62 -172 80 -120 70 -66 C62 -14 34 2 0 2 C-34 2 -62 -14 -70 -66 Z"
        fill="#b87333"
      />
      <ellipse cx="0" cy="-84" rx="42" ry="60" fill="#e6b276" />
      <ellipse cx="0" cy="-92" rx="30" ry="44" fill="#f3d1a2" opacity="0.75" />

      {/* Arms */}
      {armsUp ? (
        <>
          <path d="M-58 -130 Q-104 -150 -100 -206" stroke="#b87333" strokeWidth="28" strokeLinecap="round" fill="none" />
          <path d="M58 -130 Q104 -150 100 -206" stroke="#b87333" strokeWidth="28" strokeLinecap="round" fill="none" />
          <circle cx="-100" cy="-210" r="17" fill="#b87333" />
          <circle cx="100" cy="-210" r="17" fill="#b87333" />
          <circle cx="-101" cy="-212" r="9" fill="#d99a5e" />
          <circle cx="101" cy="-212" r="9" fill="#d99a5e" />
        </>
      ) : wave ? (
        <>
          <path d="M-58 -130 Q-98 -112 -102 -66" stroke="#b87333" strokeWidth="28" strokeLinecap="round" fill="none" />
          <circle cx="-102" cy="-62" r="17" fill="#b87333" />
          <circle cx="-103" cy="-58" r="9" fill="#d99a5e" />
          <path d="M60 -132 Q108 -154 106 -212" stroke="#b87333" strokeWidth="28" strokeLinecap="round" fill="none" />
          <circle cx="106" cy="-216" r="18" fill="#b87333" />
          <circle cx="106" cy="-218" r="10" fill="#d99a5e" />
        </>
      ) : (
        <>
          <path d="M-60 -130 Q-98 -112 -100 -66" stroke="#b87333" strokeWidth="28" strokeLinecap="round" fill="none" />
          <path d="M60 -130 Q98 -112 100 -66" stroke="#b87333" strokeWidth="28" strokeLinecap="round" fill="none" />
          <circle cx="-100" cy="-62" r="17" fill="#b87333" />
          <circle cx="100" cy="-62" r="17" fill="#b87333" />
          <circle cx="-101" cy="-58" r="9" fill="#d99a5e" />
          <circle cx="101" cy="-58" r="9" fill="#d99a5e" />
        </>
      )}

      {/* Cozy red scarf */}
      <path d="M-58 -146 Q0 -120 58 -146 L62 -122 Q0 -96 -62 -122 Z" fill="#d64038" />
      <path d="M36 -114 L60 -118 L66 -62 L44 -58 Z" fill="#be352e" />
      <path d="M42 -64 L66 -68 L65 -56 L44 -52 Z" fill="#f5d8a8" opacity="0.8" />

      {/* Ears */}
      <circle cx="-52" cy="-246" r="27" fill="#a96830" />
      <circle cx="52" cy="-246" r="27" fill="#a96830" />
      <circle cx="-52" cy="-246" r="14" fill="#e9b47c" />
      <circle cx="52" cy="-246" r="14" fill="#e9b47c" />

      {/* Head */}
      <circle cx="0" cy="-192" r="72" fill="#bd7837" />
      <circle cx="-40" cy="-226" r="20" fill="#d08e4c" opacity="0.5" />

      {/* Face */}
      <ellipse cx="0" cy="-172" rx="36" ry="27" fill="#f6d7a8" />
      <ellipse cx="0" cy="-186" rx="14" ry="11" fill="#3a2115" />
      <ellipse cx="-3" cy="-190" rx="4.5" ry="3" fill="#9c7a63" opacity="0.7" />
      <path d="M0 -175 Q-10 -160 -23 -166" stroke="#3a2115" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M0 -175 Q10 -160 23 -166" stroke="#3a2115" strokeWidth="4.5" strokeLinecap="round" fill="none" />

      {sleepy ? (
        <>
          <path d="M-38 -204 q12 9 24 0" stroke="#2a170f" strokeWidth="5" strokeLinecap="round" fill="none" />
          <path d="M14 -204 q12 9 24 0" stroke="#2a170f" strokeWidth="5" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <circle cx="-26" cy={eyeY} r="8.5" fill="#2a170f" />
          <circle cx="26" cy={eyeY} r="8.5" fill="#2a170f" />
          <circle cx="-29" cy={eyeY - 3} r="2.8" fill="#fff" />
          <circle cx="23" cy={eyeY - 3} r="2.8" fill="#fff" />
        </>
      )}

      <ellipse cx="-44" cy="-182" rx="10" ry="6" fill="#ee8d7c" opacity="0.55" />
      <ellipse cx="44" cy="-182" rx="10" ry="6" fill="#ee8d7c" opacity="0.55" />
    </g>
  );
}
