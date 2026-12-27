import React from 'react';
import { Sparkle, StarShape } from '../SnowyBits.jsx';

export default function CoverBedtime() {
  return (
    <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cov6-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1a2748" />
          <stop offset="65%" stopColor="#243861" />
          <stop offset="100%" stopColor="#1a2949" />
        </linearGradient>
        <linearGradient id="cov6-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#06122e" />
          <stop offset="100%" stopColor="#254a86" />
        </linearGradient>
        <linearGradient id="cov6-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1c2644" />
          <stop offset="100%" stopColor="#101830" />
        </linearGradient>
        <linearGradient id="cov6-quilt" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3f6bb5" />
          <stop offset="100%" stopColor="#2a4b86" />
        </linearGradient>
        <radialGradient id="cov6-lamp" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe4a3" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#ffd166" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1152" fill="url(#cov6-wall)" />

      {/* Subtle starry wallpaper pattern */}
      <g fill="#8fa8dc" opacity="0.16">
        <circle cx="420" cy="120" r="4" />
        <circle cx="480" cy="260" r="3" />
        <circle cx="690" cy="130" r="4" />
        <circle cx="790" cy="260" r="3" />
        <circle cx="560" cy="380" r="3.5" />
        <circle cx="760" cy="430" r="3" />
        <circle cx="420" cy="430" r="3" />
      </g>

      {/* Floor */}
      <rect y="910" width="864" height="242" fill="url(#cov6-floor)" />
      <rect y="900" width="864" height="22" fill="#2d3c66" />

      {/* Arched night window */}
      <g>
        <path d="M78 530 V290 Q78 124 222 124 Q366 124 366 290 V530 Z" fill="#5a3d2a" />
        <path d="M104 506 V292 Q104 154 222 154 Q340 154 340 292 V506 Z" fill="url(#cov6-sky)" />
        {/* Moon and stars in window */}
        <path d="M244 246 A 58 58 0 1 1 182 320 A 46 46 0 1 0 244 246 Z" fill="#ffe9a8" />
        <g fill="#fff">
          <circle cx="150" cy="290" r="4" opacity="0.9" />
          <circle cx="188" cy="220" r="3" opacity="0.8" />
          <circle cx="286" cy="232" r="3.5" opacity="0.85" />
          <circle cx="300" cy="340" r="3" opacity="0.8" />
          <circle cx="152" cy="402" r="3.5" opacity="0.85" />
          <circle cx="272" cy="430" r="3" opacity="0.75" />
          <Sparkle x={176} y={336} s={6} opacity={0.85} />
          <Sparkle x={270} y={282} s={5} opacity={0.8} />
        </g>
        {/* Window mullions */}
        <rect x="216" y="158" width="12" height="348" fill="#5a3d2a" />
        <rect x="106" y="342" width="232" height="12" fill="#5a3d2a" />
        {/* Curtains */}
        <path d="M64 136 Q130 170 128 300 L122 548 Q88 566 54 550 Z" fill="#3f5a9a" />
        <path d="M380 136 Q314 170 316 300 L322 548 Q356 566 390 550 Z" fill="#3f5a9a" />
        <path d="M84 172 Q112 240 100 430" stroke="#5d7ac0" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.55" />
        <path d="M360 172 Q332 240 344 430" stroke="#5d7ac0" strokeWidth="7" strokeLinecap="round" fill="none" opacity="0.55" />
        {/* Window sill */}
        <rect x="60" y="528" width="324" height="26" rx="10" fill="#6b4a33" />
        <rect x="60" y="528" width="324" height="8" rx="4" fill="#8f6a4c" opacity="0.7" />
      </g>

      {/* Hanging moon-and-stars mobile */}
      <g>
        <path d="M690 0 V92" stroke="#c9b28c" strokeWidth="4" />
        <path d="M620 108 H760" stroke="#c9b28c" strokeWidth="6" strokeLinecap="round" />
        <path d="M620 108 L620 0 M760 108 L760 0" stroke="#c9b28c" strokeWidth="4" />
        <path d="M636 108 V196 M690 108 V236 M744 108 V178" stroke="#c9b28c" strokeWidth="3.5" />
        <path d="M622 196 A 24 24 0 1 1 594 228 A 19 19 0 1 0 622 196 Z" fill="#ffe9a8" />
        <StarShape x={690} y={258} r={24} fill="#ffd166" glow />
        <StarShape x={744} y={202} r={17} fill="#ffb347" />
        <circle cx="636" cy="188" r="5" fill="#fff6cf" />
      </g>

      {/* Bed */}
      <g>
        {/* Headboard */}
        <path d="M360 920 V614 Q360 520 456 520 H760 Q856 520 856 614 V920 Z" fill="#6b4226" />
        <path d="M388 920 V624 Q388 552 462 552 H754 Q828 552 828 624 V920 Z" fill="#7d5030" />
        <path d="M414 610 Q606 570 800 610" stroke="#94623c" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.55" />
        {/* Bed base */}
        <rect x="332" y="838" width="532" height="108" rx="26" fill="#54321d" />
        <rect x="348" y="814" width="500" height="62" rx="24" fill="#f2eadb" />
        {/* Pillow */}
        <rect x="580" y="642" width="218" height="98" rx="48" fill="#fff9ec" />
        <path d="M600 674 Q690 654 780 674 Q770 728 688 730 Q610 726 600 674 Z" fill="#e9dfca" opacity="0.8" />
      </g>

      {/* Sleeping teddy bear tucked into bed */}
      <g>
        {/* Ears */}
        <circle cx="480" cy="596" r="25" fill="#a96830" />
        <circle cx="480" cy="596" r="13" fill="#e9b47c" />
        <circle cx="560" cy="596" r="25" fill="#a96830" />
        <circle cx="560" cy="596" r="13" fill="#e9b47c" />
        {/* Head */}
        <circle cx="520" cy="646" r="62" fill="#bd7837" />
        <circle cx="496" cy="620" r="18" fill="#d08e4c" opacity="0.5" />
        {/* Nightcap */}
        <path d="M468 612 Q494 548 552 568 Q582 580 588 610 Q532 590 468 612 Z" fill="#3f6bb5" />
        <path d="M468 612 Q532 590 588 610" stroke="#fff9ec" strokeWidth="16" strokeLinecap="round" fill="none" />
        <circle cx="592" cy="610" r="17" fill="#fff9ec" />
        <circle cx="586" cy="604" r="5" fill="#e3d6bf" opacity="0.8" />
        {/* Face */}
        <ellipse cx="526" cy="664" rx="27" ry="21" fill="#f6d7a8" />
        <ellipse cx="526" cy="652" rx="11" ry="8.5" fill="#3a2115" />
        <ellipse cx="523" cy="649" rx="3.5" ry="2.4" fill="#9c7a63" opacity="0.7" />
        <path d="M526 660 Q518 670 508 664 M526 660 Q534 670 544 664" stroke="#3a2115" strokeWidth="4" strokeLinecap="round" fill="none" />
        <path d="M494 640 q11 8 22 0 M532 640 q11 8 22 0" stroke="#2a170f" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        <ellipse cx="482" cy="662" rx="10" ry="6" fill="#ee8d7c" opacity="0.55" />
        <ellipse cx="568" cy="662" rx="10" ry="6" fill="#ee8d7c" opacity="0.55" />
      </g>

      {/* Cozy patchwork quilt */}
      <path
        d="M338 920 V810 Q338 734 412 742 Q500 754 596 742 Q704 734 786 758 Q830 774 824 824 V920 Z"
        fill="url(#cov6-quilt)"
      />
      <path
        d="M338 810 Q338 734 412 742 Q500 754 596 742 Q704 734 786 758 L780 800 Q700 778 596 786 Q500 794 414 786 Q372 784 356 814 Z"
        fill="#fff6e6"
      />
      <path d="M338 810 Q338 734 412 742 Q500 754 596 742 Q704 734 786 758 L780 800 Q700 778 596 786 Q500 794 414 786 Q372 784 356 814 Z" fill="#e8dcc4" opacity="0.35" />
      <g fill="#ffe9a8" opacity="0.9">
        <StarShape x={430} y={848} r={17} fill="#ffe9a8" />
        <StarShape x={538} y={872} r={13} fill="#ffd166" />
        <StarShape x={642} y={848} r={16} fill="#ffe9a8" />
        <StarShape x={736} y={868} r={12} fill="#ffd166" />
      </g>
      <g fill="#7fc7e8" opacity="0.75">
        <circle cx="486" cy="900" r="8" />
        <circle cx="590" cy="830" r="6" />
        <circle cx="688" cy="898" r="7" />
        <circle cx="414" cy="888" r="6" />
      </g>
      <path d="M470 750 Q480 858 462 920 M618 752 Q632 858 616 920" stroke="#234175" strokeWidth="4" opacity="0.45" fill="none" />
      {/* Teddy paw resting on the quilt */}
      <ellipse cx="634" cy="782" rx="35" ry="28" fill="#b87333" />
      <ellipse cx="638" cy="786" rx="18" ry="14" fill="#e6b276" />
      <g fill="#c98b56">
        <circle cx="618" cy="768" r="7" />
        <circle cx="634" cy="760" r="7" />
        <circle cx="650" cy="768" r="7" />
      </g>

      {/* Warm lamp glow over the room */}
      <circle cx="236" cy="660" r="250" fill="url(#cov6-lamp)" />
      <circle cx="236" cy="660" r="150" fill="url(#cov6-lamp)" />

      {/* Nightstand with lamp and books */}
      <g>
        <rect x="136" y="742" width="174" height="196" rx="14" fill="#5f3a24" />
        <rect x="150" y="758" width="146" height="74" rx="9" fill="#7a4e30" />
        <rect x="150" y="848" width="146" height="74" rx="9" fill="#7a4e30" />
        <circle cx="223" cy="795" r="8" fill="#f2c14e" />
        <circle cx="223" cy="885" r="8" fill="#f2c14e" />
        <rect x="150" y="912" width="18" height="36" rx="6" fill="#4a2c1a" />
        <rect x="278" y="912" width="18" height="36" rx="6" fill="#4a2c1a" />
        {/* Books */}
        <rect x="164" y="716" width="88" height="14" rx="4" fill="#d76a5a" />
        <rect x="174" y="702" width="72" height="14" rx="4" fill="#f2c14e" />
        <rect x="160" y="728" width="104" height="14" rx="4" fill="#5c8fd6" />
        {/* Lamp */}
        <rect x="233" y="642" width="8" height="62" rx="4" fill="#c9a76a" />
        <ellipse cx="237" cy="706" rx="30" ry="8" fill="#c9a76a" />
        <path d="M200 640 L222 588 H252 L274 640 Z" fill="#ffd97a" />
        <path d="M200 640 L222 588 H238 L226 640 Z" fill="#fff0b8" opacity="0.55" />
        <ellipse cx="237" cy="642" rx="38" ry="7" fill="#f2c14e" />
        <circle cx="237" cy="660" r="30" fill="#ffe4a3" opacity="0.45" />
      </g>

      {/* Rug and floor toys */}
      <ellipse cx="470" cy="1020" rx="330" ry="74" fill="#3a4b7a" />
      <ellipse cx="470" cy="1020" rx="286" ry="58" fill="none" stroke="#8f6cae" strokeWidth="9" opacity="0.75" />
      <ellipse cx="470" cy="1020" rx="210" ry="40" fill="none" stroke="#6c8bd1" strokeWidth="6" strokeDasharray="16 12" opacity="0.65" />
      <g>
        <rect x="686" y="994" width="48" height="48" rx="8" fill="#d76a5a" transform="rotate(-7 710 1018)" />
        <rect x="730" y="1004" width="42" height="42" rx="8" fill="#f2c14e" transform="rotate(9 751 1025)" />
        <path d="M700 1018 l10 -12 l10 12 l-10 12 Z" fill="#fff6e6" />
        <circle cx="752" cy="1024" r="7" fill="#d76a5a" />
      </g>

      {/* Floating sleepy sparkles */}
      <Sparkle x={414} y={310} s={8} fill="#ffe9a8" opacity={0.85} />
      <Sparkle x={482} y={450} s={7} fill="#ffe9a8" opacity={0.75} />
      <Sparkle x={776} y={330} s={9} fill="#ffe9a8" opacity={0.8} />
      <Sparkle x={314} y={560} s={8} fill="#ffe9a8" opacity={0.8} />
    </svg>
  );
}
