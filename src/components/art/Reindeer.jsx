import React from 'react';

export default function Reindeer({
  x = 0,
  y = 0,
  scale = 1,
  flip = false,
  leaping = true,
  bell = true,
}) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      {leaping ? (
        <>
          {/* Back legs stretched behind */}
          <path d="M-54 -106 Q-88 -96 -104 -62" stroke="#8f5a35" strokeWidth="21" strokeLinecap="round" fill="none" />
          <path d="M-104 -62 L-126 -48" stroke="#8f5a35" strokeWidth="16" strokeLinecap="round" fill="none" />
          <path d="M-126 -48 L-134 -42" stroke="#2a170f" strokeWidth="15" strokeLinecap="round" fill="none" />
          <path d="M-34 -100 Q-54 -72 -64 -46" stroke="#81502f" strokeWidth="19" strokeLinecap="round" fill="none" />
          <path d="M-64 -46 L-78 -34" stroke="#2a170f" strokeWidth="15" strokeLinecap="round" fill="none" />
          {/* Front legs reaching forward */}
          <path d="M56 -104 Q94 -96 112 -64" stroke="#8f5a35" strokeWidth="21" strokeLinecap="round" fill="none" />
          <path d="M112 -64 L132 -54" stroke="#2a170f" strokeWidth="15" strokeLinecap="round" fill="none" />
          <path d="M40 -96 Q66 -72 80 -46" stroke="#81502f" strokeWidth="19" strokeLinecap="round" fill="none" />
          <path d="M80 -46 L96 -38" stroke="#2a170f" strokeWidth="15" strokeLinecap="round" fill="none" />
        </>
      ) : (
        <>
          <rect x="-78" y="-100" width="24" height="104" rx="12" fill="#81502f" />
          <rect x="-50" y="-100" width="24" height="104" rx="12" fill="#8f5a35" />
          <rect x="30" y="-100" width="24" height="104" rx="12" fill="#8f5a35" />
          <rect x="58" y="-100" width="24" height="104" rx="12" fill="#81502f" />
          <rect x="-79" y="-10" width="26" height="16" rx="6" fill="#2a170f" />
          <rect x="-51" y="-10" width="26" height="16" rx="6" fill="#2a170f" />
          <rect x="29" y="-10" width="26" height="16" rx="6" fill="#2a170f" />
          <rect x="57" y="-10" width="26" height="16" rx="6" fill="#2a170f" />
        </>
      )}

      {/* Tail */}
      <ellipse cx="-94" cy="-122" rx="20" ry="15" transform="rotate(-18 -94 -122)" fill="#a96d43" />
      <ellipse cx="-102" cy="-124" rx="10" ry="8" fill="#f4ead8" />

      {/* Body */}
      <ellipse cx="0" cy="-112" rx="94" ry="54" fill="#9a6239" />
      <ellipse cx="4" cy="-94" rx="64" ry="30" fill="#b57c50" />
      <ellipse cx="-24" cy="-136" rx="42" ry="20" fill="#b57c50" opacity="0.45" />

      {/* Neck joining body and head */}
      <path d="M48 -142 Q68 -192 98 -220 L130 -198 Q114 -142 82 -92 Z" fill="#9a6239" />
      <path d="M66 -138 Q86 -180 106 -204" stroke="#b57c50" strokeWidth="14" strokeLinecap="round" fill="none" opacity="0.5" />

      {/* Antlers */}
      <path
        d="M92 -242 Q82 -278 60 -294 M82 -266 Q100 -284 104 -306 M74 -280 Q52 -286 42 -272"
        stroke="#6b4a2f"
        strokeWidth="8"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M102 -242 Q108 -276 126 -292 M112 -268 Q130 -278 142 -266"
        stroke="#7a5638"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />

      {/* Ear */}
      <path d="M78 -230 Q62 -258 88 -248 Q98 -242 98 -224 Z" fill="#9a6239" />
      <path d="M82 -234 Q74 -248 86 -241 Z" fill="#e7b6a5" />

      {/* Head */}
      <ellipse cx="104" cy="-214" rx="40" ry="32" fill="#a96d43" />
      <ellipse cx="134" cy="-202" rx="24" ry="19" fill="#c99062" />
      <ellipse cx="154" cy="-200" rx="9" ry="8" fill="#2a170f" />
      <ellipse cx="151" cy="-203" rx="3" ry="2.4" fill="#9c7a63" opacity="0.7" />
      <path d="M140 -190 Q148 -184 156 -188" stroke="#5a3a22" strokeWidth="3.5" strokeLinecap="round" fill="none" />

      {/* Eye */}
      <circle cx="108" cy="-228" r="7.5" fill="#24130c" />
      <circle cx="105" cy="-231" r="2.6" fill="#fff" />
      <ellipse cx="96" cy="-210" rx="9" ry="6" fill="#ef8f7f" opacity="0.45" />

      {/* Collar + jingle bell */}
      <path d="M74 -176 Q98 -164 120 -182" stroke="#d64038" strokeWidth="16" strokeLinecap="round" fill="none" />
      {bell && (
        <g transform="translate(98 -162)">
          <circle r="12" fill="#ffd166" stroke="#b7861e" strokeWidth="3" />
          <path d="M-6 2 H6 M0 -4 V7" stroke="#b7861e" strokeWidth="3" strokeLinecap="round" />
          <circle cx="-4" cy="-5" r="3" fill="#fff6cf" opacity="0.8" />
        </g>
      )}
    </g>
  );
}
