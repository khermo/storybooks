import React from 'react';

export default function Santa({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  wave = true,
  lookUp = false,
}) {
  const eyeY = lookUp ? -268 : -262;
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="5" rx="96" ry="17" fill="#071226" opacity="0.28" />

      {/* Boots */}
      <path d="M-64 -42 L-10 -42 L-10 -2 L-78 -2 C-86 -2 -88 -14 -80 -18 L-64 -22 Z" fill="#241610" />
      <path d="M64 -42 L10 -42 L10 -2 L78 -2 C86 -2 88 -14 80 -18 L64 -22 Z" fill="#241610" />
      <rect x="-64" y="-52" width="54" height="16" rx="7" fill="#fff7ef" />
      <rect x="10" y="-52" width="54" height="16" rx="7" fill="#fff7ef" />

      {/* Arms */}
      {wave ? (
        <>
          <path d="M-72 -154 Q-122 -138 -120 -84" stroke="#d33131" strokeWidth="33" strokeLinecap="round" fill="none" />
          <path d="M-133 -96 L-108 -84" stroke="#fff7ef" strokeWidth="35" strokeLinecap="round" />
          <circle cx="-119" cy="-72" r="18" fill="#2f6b4f" />
          <path d="M74 -154 Q126 -162 134 -222" stroke="#d33131" strokeWidth="33" strokeLinecap="round" fill="none" />
          <path d="M119 -204 L138 -218" stroke="#fff7ef" strokeWidth="35" strokeLinecap="round" />
          <circle cx="136" cy="-238" r="19" fill="#2f6b4f" />
          <circle cx="131" cy="-244" r="11" fill="#3f8061" opacity="0.7" />
        </>
      ) : (
        <>
          <path d="M-72 -154 Q-122 -138 -120 -84" stroke="#d33131" strokeWidth="33" strokeLinecap="round" fill="none" />
          <path d="M-133 -96 L-108 -84" stroke="#fff7ef" strokeWidth="35" strokeLinecap="round" />
          <circle cx="-119" cy="-72" r="18" fill="#2f6b4f" />
          <path d="M72 -154 Q122 -138 120 -84" stroke="#d33131" strokeWidth="33" strokeLinecap="round" fill="none" />
          <path d="M133 -96 L108 -84" stroke="#fff7ef" strokeWidth="35" strokeLinecap="round" />
          <circle cx="119" cy="-72" r="18" fill="#2f6b4f" />
        </>
      )}

      {/* Coat */}
      <path
        d="M-84 -58 C-92 -142 -68 -190 0 -194 C68 -190 92 -142 84 -58 C70 -28 -70 -28 -84 -58 Z"
        fill="#d33131"
      />
      <path
        d="M40 -192 C76 -162 88 -110 78 -64 C70 -44 56 -32 38 -26 C64 -72 66 -142 40 -192 Z"
        fill="#b32626"
        opacity="0.7"
      />
      <rect x="-8" y="-192" width="16" height="132" fill="#fff7ef" opacity="0.9" />
      <path d="M-82 -72 Q0 -46 82 -72 L78 -44 Q0 -20 -78 -44 Z" fill="#fff7ef" />

      {/* Belt */}
      <rect x="-80" y="-132" width="160" height="28" rx="4" fill="#2a1a12" />
      <rect x="-20" y="-139" width="40" height="42" rx="8" fill="#ffd166" stroke="#b7861e" strokeWidth="5" />
      <rect x="-9" y="-128" width="18" height="20" rx="3" fill="#2a1a12" />

      {/* Head */}
      <circle cx="0" cy="-252" r="57" fill="#f6c7a6" />
      <circle cx="-54" cy="-248" r="12" fill="#f0b995" />
      <circle cx="54" cy="-248" r="12" fill="#f0b995" />
      <circle cx="-38" cy="-276" r="16" fill="#f9d7bc" opacity="0.6" />

      {/* Beard */}
      <path
        d="M-52 -240 C-88 -208 -82 -158 -48 -134 C-34 -100 34 -100 48 -134 C82 -158 88 -208 52 -240 C38 -222 26 -224 16 -238 C6 -218 -6 -218 -16 -238 C-26 -224 -38 -222 -52 -240 Z"
        fill="#fffaf4"
      />
      <path
        d="M-36 -196 Q-28 -170 -14 -148 M36 -196 Q28 -170 14 -148 M0 -178 L0 -136"
        stroke="#eadfd3"
        strokeWidth="3.5"
        strokeLinecap="round"
        fill="none"
        opacity="0.8"
      />

      {/* Face */}
      <circle cx="-21" cy={eyeY} r="6.5" fill="#2a170f" />
      <circle cx="21" cy={eyeY} r="6.5" fill="#2a170f" />
      <circle cx="-23" cy={eyeY - 2.5} r="2.2" fill="#fff" />
      <circle cx="19" cy={eyeY - 2.5} r="2.2" fill="#fff" />
      <path d="M-34 -278 Q-21 -285 -8 -279" stroke="#fffaf4" strokeWidth="6" strokeLinecap="round" fill="none" />
      <path d="M34 -278 Q21 -285 8 -279" stroke="#fffaf4" strokeWidth="6" strokeLinecap="round" fill="none" />
      <ellipse cx="-37" cy="-244" rx="10" ry="6" fill="#ef8f7f" opacity="0.55" />
      <ellipse cx="37" cy="-244" rx="10" ry="6" fill="#ef8f7f" opacity="0.55" />
      <ellipse cx="0" cy="-244" rx="14" ry="11" fill="#e68f78" />
      <ellipse cx="-4" cy="-248" rx="4" ry="2.5" fill="#f7b9a6" opacity="0.8" />

      {/* Mustache */}
      <path d="M0 -234 Q-22 -252 -46 -232 Q-40 -214 -14 -218 Q-4 -220 0 -228 Z" fill="#fffaf4" />
      <path d="M0 -234 Q22 -252 46 -232 Q40 -214 14 -218 Q4 -220 0 -228 Z" fill="#fffaf4" />

      {/* Hat */}
      <path
        d="M-62 -288 C-66 -334 -18 -358 22 -354 C52 -350 70 -328 68 -296 C30 -312 -24 -308 -62 -288 Z"
        fill="#d33131"
      />
      <path d="M-42 -330 Q-12 -350 20 -346" stroke="#e85b5b" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.7" />
      <path
        d="M-68 -290 C-32 -310 34 -314 70 -290 C76 -280 72 -268 62 -264 C28 -286 -30 -284 -60 -264 C-70 -268 -72 -280 -68 -290 Z"
        fill="#fffaf4"
      />
      <circle cx="64" cy="-338" r="21" fill="#fffaf4" />
      <circle cx="59" cy="-344" r="9" fill="#ffffff" opacity="0.8" />
    </g>
  );
}
