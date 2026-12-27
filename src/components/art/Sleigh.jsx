import React from 'react';

export default function Sleigh({ x = 0, y = 0, scale = 1, flip = false, lanternGlow = true }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {/* Gift sack tucked behind the seat */}
      <path
        d="M-150 -68 C-178 -104 -170 -156 -136 -170 C-108 -180 -86 -158 -82 -128 C-78 -104 -88 -82 -104 -64 Z"
        fill="#3b7a57"
      />
      <path d="M-142 -164 Q-120 -144 -106 -108" stroke="#2f6446" strokeWidth="8" strokeLinecap="round" fill="none" />
      <path d="M-136 -170 Q-124 -180 -112 -174" stroke="#f2c14e" strokeWidth="8" strokeLinecap="round" fill="none" />
      <circle cx="-124" cy="-172" r="8" fill="#f2c14e" />

      {/* Runners and struts */}
      <path
        d="M-156 34 Q-178 34 -176 14 Q-174 -2 -150 0 L146 0 Q180 2 180 -28"
        stroke="#d9a441"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M-140 26 L-146 0 M-56 26 L-56 0 M56 26 L56 0 M144 26 L136 0"
        stroke="#b7861e"
        strokeWidth="7"
        strokeLinecap="round"
      />

      {/* Sleigh body */}
      <path
        d="M-138 -20 L-138 -84 Q-138 -112 -108 -112 L96 -112 Q126 -112 138 -88 Q150 -62 180 -48 Q170 -28 142 -28 L-118 -28 Q-138 -28 -138 -20 Z"
        fill="#c93030"
        stroke="#8f1e1e"
        strokeWidth="4"
      />
      <path d="M-134 -102 L102 -102 Q126 -102 136 -82" stroke="#f2c14e" strokeWidth="6" fill="none" strokeLinecap="round" />
      <path d="M-124 -30 L140 -30" stroke="#f2c14e" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M-82 -66 q30 -24 60 0 q30 24 60 0"
        stroke="#f2c14e"
        strokeWidth="5"
        strokeLinecap="round"
        fill="none"
      />
      <path d="M-118 -84 Q-104 -104 -84 -96" stroke="#e05353" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.8" />

      {/* High curved seat back */}
      <path
        d="M-140 -104 Q-168 -138 -136 -166 Q-108 -152 -110 -110 Z"
        fill="#b32727"
        stroke="#8f1e1e"
        strokeWidth="4"
      />
      <path d="M-138 -112 Q-156 -136 -136 -154" stroke="#f2c14e" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* Front lantern */}
      <path d="M164 -52 L164 -32" stroke="#f2c14e" strokeWidth="4" strokeLinecap="round" />
      <rect x="154" y="-64" width="20" height="26" rx="5" fill="#f7c35b" stroke="#b7861e" strokeWidth="3" />
      <path d="M154 -64 Q164 -78 174 -64 Z" fill="#b7861e" />
      {lanternGlow && (
        <>
          <circle cx="164" cy="-50" r="42" fill="#ffd166" opacity="0.12" />
          <circle cx="164" cy="-50" r="24" fill="#ffd166" opacity="0.22" />
        </>
      )}
      <circle cx="164" cy="-51" r="7" fill="#fff6cf" />

      {/* Harness ring at the front */}
      <circle cx="180" cy="-48" r="9" fill="none" stroke="#d9a441" strokeWidth="5" />
    </g>
  );
}
