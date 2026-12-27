import React from 'react';

export default function Sprout({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  inShell = true,
  cheer = false,
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <ellipse cx="0" cy="6" rx="66" ry="12" fill="#16331f" opacity="0.2" />

      {!inShell && (
        <>
          <path d="M 30 -42 C 62 -44 84 -58 100 -76 C 84 -72 68 -62 52 -60 C 40 -58 32 -62 26 -68 Z" fill="#8fd98a" />
          <ellipse cx="-22" cy="-2" rx="20" ry="10" fill="#58b368" />
          <ellipse cx="22" cy="-2" rx="20" ry="10" fill="#58b368" />
          <ellipse cx="-20" cy="1" rx="10" ry="5" fill="#d9f7cf" opacity="0.8" />
          <ellipse cx="24" cy="1" rx="10" ry="5" fill="#d9f7cf" opacity="0.8" />
        </>
      )}

      {/* Body */}
      <ellipse cx="0" cy={inShell ? -66 : -58} rx="42" ry={inShell ? 40 : 50} fill="#93dc8e" />
      <ellipse cx={inShell ? 0 : 2} cy={inShell ? -56 : -44} rx="26" ry={inShell ? 28 : 32} fill="#d9f7cf" opacity="0.85" />

      {/* Tiny arms */}
      {cheer ? (
        <>
          <path d="M -34 -72 Q -58 -86 -62 -108" stroke="#93dc8e" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M 34 -72 Q 58 -86 62 -108" stroke="#93dc8e" strokeWidth="16" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <path d="M -32 -64 Q -52 -56 -54 -40" stroke="#93dc8e" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M 32 -64 Q 52 -56 54 -40" stroke="#93dc8e" strokeWidth="16" strokeLinecap="round" fill="none" />
        </>
      )}

      {/* Head */}
      <g transform={`translate(0 ${inShell ? -110 : -108})`}>
        <path d="M -14 -40 Q -22 -70 -4 -62 Q 6 -76 16 -60 Q 30 -66 20 -36 Z" fill="#58b368" />
        <circle cx="0" cy="0" r="48" fill="#93dc8e" />
        <ellipse cx="14" cy="16" rx="28" ry="20" fill="#d9f7cf" />
        <circle cx="32" cy="10" r="3.5" fill="#4b8c58" />
        <circle cx="-16" cy="-6" r="14" fill="#ffffff" />
        <circle cx="16" cy="-6" r="14" fill="#ffffff" />
        <circle cx="-14" cy="-4" r="8" fill="#1f3527" />
        <circle cx="18" cy="-4" r="8" fill="#1f3527" />
        <circle cx="-17" cy="-8" r="3" fill="#ffffff" />
        <circle cx="15" cy="-8" r="3" fill="#ffffff" />
        <ellipse cx="-30" cy="12" rx="10" ry="6" fill="#ff9a8b" opacity="0.6" />
        <ellipse cx="32" cy="14" rx="9" ry="6" fill="#ff9a8b" opacity="0.55" />
        <path d="M -8 16 Q 4 28 16 16" stroke="#356b42" strokeWidth="4.5" strokeLinecap="round" fill="none" />
      </g>

      {/* Egg shell bottom */}
      {inShell ? (
        <g>
          <path d="M -68 0 L -62 -54 L -44 -34 L -24 -60 L -2 -38 L 20 -60 L 42 -34 L 58 -56 L 68 0 Z" fill="#fff3dc" />
          <path d="M -62 -54 L -44 -34 L -24 -60 L -2 -38 L 20 -60 L 42 -34 L 58 -56" stroke="#f0dfbd" strokeWidth="6" strokeLinejoin="round" fill="none" />
          <g fill="#8ec96e" opacity="0.8">
            <circle cx="-40" cy="-16" r="8" />
            <circle cx="8" cy="-12" r="7" />
            <circle cx="42" cy="-18" r="8" />
            <circle cx="-8" cy="-22" r="5" />
          </g>
          <path d="M -68 0 Q 0 16 68 0" stroke="#d9c49c" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.8" />
        </g>
      ) : (
        <g transform="translate(0 -148) rotate(-8)">
          <path d="M -46 10 L -32 -16 L -16 -2 L 0 -22 L 18 -2 L 34 -18 L 46 10 Q 0 24 -46 10 Z" fill="#fff3dc" />
          <g fill="#8ec96e" opacity="0.8">
            <circle cx="-18" cy="2" r="6" />
            <circle cx="16" cy="0" r="5" />
          </g>
        </g>
      )}
    </g>
  );
}
