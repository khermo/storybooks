import React from 'react';
import { Sparkle } from '../SnowyBits.jsx';

function Fish({ x = 0, y = 0, scale = 1, flip = false, color = '#ff9f43', fin = '#ffd166' }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -scale : scale} ${scale})`}>
      <path d="M44 0 L82 -26 Q70 0 82 26 Z" fill={fin} />
      <ellipse cx="0" cy="0" rx="48" ry="28" fill={color} />
      <path d="M-12 -26 Q4 -48 18 -24 Z" fill={fin} />
      <ellipse cx="6" cy="8" rx="26" ry="12" fill="#fff" opacity="0.22" />
      <circle cx="-22" cy="-6" r="7.5" fill="#fff" />
      <circle cx="-24" cy="-6" r="4" fill="#17263f" />
      <path d="M-40 6 Q-30 14 -18 8" stroke="#9c4324" strokeWidth="3" strokeLinecap="round" fill="none" />
      <path d="M8 -6 Q18 2 8 10" stroke="#c25c2c" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.6" />
    </g>
  );
}

export default function CoverSea() {
  return (
    <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cov3-sea" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#37a7e0" />
          <stop offset="45%" stopColor="#1468a8" />
          <stop offset="100%" stopColor="#062b58" />
        </linearGradient>
        <linearGradient id="cov3-sand" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f5d896" />
          <stop offset="100%" stopColor="#c99a56" />
        </linearGradient>
        <linearGradient id="cov3-whale" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#62b4ec" />
          <stop offset="100%" stopColor="#3d8fd6" />
        </linearGradient>
      </defs>

      <rect width="864" height="1152" fill="url(#cov3-sea)" />

      {/* Sun rays from above */}
      <g fill="#d6f2ff" opacity="0.1">
        <polygon points="130,0 250,0 470,760 260,760" />
        <polygon points="360,0 440,0 620,720 520,720" />
        <polygon points="560,0 680,0 820,700 690,700" />
      </g>

      {/* Bubbles */}
      <g fill="none" stroke="#d6f2ff" strokeWidth="4" opacity="0.55">
        <circle cx="160" cy="360" r="18" />
        <circle cx="210" cy="290" r="11" />
        <circle cx="130" cy="270" r="7" />
        <circle cx="700" cy="300" r="16" />
        <circle cx="752" cy="240" r="9" />
        <circle cx="666" cy="220" r="6" />
        <circle cx="410" cy="200" r="9" />
        <circle cx="446" cy="150" r="6" />
      </g>
      <g fill="#d6f2ff" opacity="0.55">
        <circle cx="154" cy="354" r="5" />
        <circle cx="694" cy="294" r="4" />
        <circle cx="204" cy="286" r="3" />
      </g>

      {/* Seabed */}
      <path d="M0 960 Q180 900 360 950 Q560 1000 720 950 Q800 926 864 946 V1152 H0 Z" fill="url(#cov3-sand)" />
      <path d="M0 1040 Q220 980 430 1020 Q660 1058 864 1000 V1152 H0 Z" fill="#b8894a" opacity="0.55" />

      {/* Wavy seaweed on the left */}
      <g>
        <path d="M108 1010 Q74 920 112 840 Q148 764 108 690" stroke="#2f9c6d" strokeWidth="24" strokeLinecap="round" fill="none" />
        <path d="M154 1020 Q132 944 160 876 Q188 810 162 752" stroke="#45b983" strokeWidth="18" strokeLinecap="round" fill="none" opacity="0.9" />
        <path d="M72 1022 Q46 962 70 904" stroke="#257f59" strokeWidth="16" strokeLinecap="round" fill="none" opacity="0.85" />
      </g>

      {/* Right coral garden */}
      <g>
        <path d="M736 1010 Q734 930 700 880 M736 950 Q768 916 762 860 M734 920 Q708 900 700 858" stroke="#ff7d8c" strokeWidth="18" strokeLinecap="round" fill="none" />
        <path d="M782 1014 Q792 958 826 922 M786 974 Q762 956 754 924" stroke="#ff9f6e" strokeWidth="14" strokeLinecap="round" fill="none" />
        <path d="M690 1014 Q676 960 650 930 M678 970 Q700 946 702 910" stroke="#ffc857" strokeWidth="12" strokeLinecap="round" fill="none" />
      </g>

      {/* Friendly fish friends */}
      <Fish x={652} y={472} scale={0.92} flip color="#ff9f43" fin="#ffd166" />
      <Fish x={174} y={516} scale={0.8} color="#ff7f6e" fin="#ffc857" />
      <Fish x={746} y={560} scale={0.62} flip color="#ffd166" fin="#ff9f43" />
      <Fish x={254} y={388} scale={0.55} color="#7fe0b0" fin="#c8ffdf" />

      {/* Jellyfish */}
      <g transform="translate(694 356)">
        <path d="M-40 0 Q-40 -48 0 -50 Q40 -48 40 0 Q20 12 0 4 Q-20 12 -40 0 Z" fill="#ffb3d1" opacity="0.82" />
        <path d="M-28 6 Q-34 32 -24 52 M-10 8 Q-14 36 -4 60 M10 8 Q16 34 8 56 M28 6 Q36 30 28 50" stroke="#ffd6e6" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.75" />
        <circle cx="-14" cy="-22" r="5" fill="#fff" opacity="0.6" />
      </g>

      {/* Big smiling whale */}
      <g>
        {/* Tail flukes behind body */}
        <path d="M640 650 C704 654 740 618 778 570 C790 632 802 668 838 698 C788 712 740 716 690 738 C664 730 642 702 620 686 Z" fill="#3d8fd6" />
        <path d="M650 660 C700 660 736 632 768 598" stroke="#7dc2f0" strokeWidth="12" strokeLinecap="round" fill="none" opacity="0.6" />
        {/* Body */}
        <path d="M214 656 C218 548 340 496 470 504 C586 510 680 568 698 654 C706 730 602 788 468 790 C334 792 210 744 214 656 Z" fill="url(#cov3-whale)" />
        <path d="M226 690 C290 772 496 812 660 720 C606 788 506 792 432 790 C332 790 262 752 226 690 Z" fill="#d9efff" opacity="0.9" />
        {/* Belly grooves */}
        <path d="M270 706 Q380 758 530 748 M300 732 Q390 772 498 766" stroke="#9fcbf0" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.75" />
        {/* Flipper */}
        <path d="M420 700 C392 744 352 766 308 762 C346 742 370 716 384 688 Z" fill="#2f7fc4" />
        {/* Dorsal fin */}
        <path d="M470 506 Q500 460 544 494 Q518 512 502 522 Z" fill="#2f7fc4" />
        {/* Face */}
        <circle cx="300" cy="612" r="26" fill="#ffffff" />
        <circle cx="304" cy="614" r="14" fill="#17325c" />
        <circle cx="298" cy="607" r="5" fill="#fff" />
        <path d="M226 660 Q268 698 336 680" stroke="#1b5a96" strokeWidth="6" strokeLinecap="round" fill="none" />
        <ellipse cx="260" cy="678" rx="18" ry="10" fill="#ff98a8" opacity="0.55" />
        {/* Water spout */}
        <g stroke="#c9efff" strokeWidth="9" strokeLinecap="round" fill="none" opacity="0.9">
          <path d="M436 520 Q420 460 390 438" />
          <path d="M446 520 Q454 452 486 432" />
        </g>
        <g fill="#c9efff" opacity="0.9">
          <circle cx="380" cy="430" r="8" />
          <circle cx="492" cy="424" r="8" />
          <circle cx="432" cy="404" r="6" />
        </g>
      </g>

      {/* Starfish and shells on the sand */}
      <g transform="translate(560 1030)">
        <path d="M0 -34 L10 -10 L36 -8 L16 10 L22 36 L0 22 L-22 36 L-16 10 L-36 -8 L-10 -10 Z" fill="#ff8a5c" stroke="#c95c34" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="0" cy="2" r="5" fill="#ffd0b8" opacity="0.8" />
      </g>
      <g transform="translate(180 1062)">
        <path d="M-26 12 Q-30 -22 0 -26 Q30 -22 26 12 Q0 22 -26 12 Z" fill="#ffe3d0" stroke="#d9a07a" strokeWidth="3" />
        <path d="M0 -24 V16 M-12 -20 Q-16 0 -8 16 M12 -20 Q16 0 8 16" stroke="#d9a07a" strokeWidth="2.5" fill="none" />
      </g>
      {/* Tiny sea grass tufts */}
      <g stroke="#3da374" strokeWidth="7" strokeLinecap="round" fill="none">
        <path d="M420 1048 Q412 1018 426 996 M448 1052 Q452 1022 438 1004 M470 1050 Q482 1028 474 1008" />
        <path d="M760 1052 Q752 1026 766 1008 M786 1056 Q792 1030 780 1012" />
      </g>

      {/* Sparkles of light */}
      <Sparkle x={522} y={360} s={12} fill="#d6f2ff" opacity={0.85} />
      <Sparkle x={310} y={330} s={10} fill="#d6f2ff" opacity={0.8} />
      <Sparkle x={610} y={620} s={9} fill="#fff" opacity={0.7} />
      <Sparkle x={140} y={640} s={9} fill="#d6f2ff" opacity={0.75} />
      <Sparkle x={800} y={470} s={8} fill="#d6f2ff" opacity={0.7} />
    </svg>
  );
}
