import React from 'react';
import { Sparkle } from '../SnowyBits.jsx';

export default function CoverFarm() {
  return (
    <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cov4-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#62c3ee" />
          <stop offset="55%" stopColor="#c8ebfa" />
          <stop offset="100%" stopColor="#fff1c2" />
        </linearGradient>
        <linearGradient id="cov4-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#9ad46c" />
          <stop offset="100%" stopColor="#4c9c4d" />
        </linearGradient>
        <radialGradient id="cov4-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6c2" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ffe27a" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#ffe27a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1152" fill="url(#cov4-sky)" />

      {/* Morning sun */}
      <circle cx="700" cy="168" r="160" fill="url(#cov4-sun)" />
      <circle cx="700" cy="168" r="64" fill="#fff3b0" />

      {/* Fluffy clouds */}
      <g fill="#ffffff" opacity="0.88">
        <ellipse cx="160" cy="200" rx="86" ry="32" />
        <ellipse cx="222" cy="182" rx="60" ry="26" />
        <ellipse cx="104" cy="218" rx="54" ry="22" />
        <ellipse cx="500" cy="160" rx="66" ry="24" />
        <ellipse cx="546" cy="148" rx="44" ry="18" />
      </g>

      {/* Rolling green hills */}
      <path d="M0 690 Q200 580 430 650 Q650 710 864 610 V1152 H0 Z" fill="#b7df8e" opacity="0.9" />
      <path d="M0 780 Q220 690 480 750 Q700 800 864 730 V1152 H0 Z" fill="url(#cov4-hill)" />
      <path d="M0 920 Q240 850 500 890 Q720 920 864 880 V1152 H0 Z" fill="#7cc45e" />
      <path d="M0 1010 Q240 950 500 985 Q720 1010 864 980 V1152 H0 Z" fill="#5aaa4d" opacity="0.82" />

      {/* Field rows in the distance */}
      <g stroke="#b6e08a" strokeWidth="8" opacity="0.5" strokeLinecap="round">
        <path d="M40 820 Q180 790 320 806" />
        <path d="M70 850 Q190 824 300 836" />
        <path d="M560 808 Q680 786 820 800" />
        <path d="M590 836 Q690 816 800 830" />
      </g>

      {/* Big red barn */}
      <g>
        {/* Silo */}
        <rect x="506" y="436" width="72" height="260" rx="8" fill="#d9d2c5" />
        <path d="M506 500 H578 M506 566 H578 M506 632 H578" stroke="#b3a894" strokeWidth="4" />
        <path d="M506 436 Q542 380 578 436 Z" fill="#8f3a33" />
        <path d="M506 436 Q542 380 578 436 Z" fill="#fff" opacity="0.2" />
        {/* Barn body */}
        <rect x="596" y="520" width="220" height="236" fill="#cf3d36" />
        <rect x="596" y="520" width="220" height="236" fill="#9c2822" opacity="0.25" />
        {/* Gambrel roof */}
        <path d="M570 534 L620 440 L676 470 L706 442 L762 470 L818 440 L846 534 Z" fill="#5b3325" />
        <path d="M570 534 L620 440 L676 470 L706 442 L762 470 L818 440 L846 534 Z" fill="none" stroke="#fff" strokeWidth="10" strokeLinejoin="round" opacity="0.9" />
        <path d="M592 530 L624 462 L674 488 L704 464 L760 490 L816 462 L830 530 Z" fill="#7a2a22" opacity="0.55" />
        {/* White trims */}
        <rect x="596" y="520" width="220" height="14" fill="#fff7e8" />
        <rect x="596" y="520" width="14" height="236" fill="#fff7e8" />
        <rect x="802" y="520" width="14" height="236" fill="#fff7e8" />
        {/* Loft window */}
        <rect x="680" y="566" width="52" height="52" rx="6" fill="#3d1f17" />
        <rect x="680" y="566" width="52" height="52" rx="6" fill="none" stroke="#fff7e8" strokeWidth="7" />
        <path d="M706 566 V618 M680 592 H732" stroke="#fff7e8" strokeWidth="5" />
        {/* Big barn doors */}
        <rect x="664" y="648" width="84" height="108" rx="4" fill="#7c211c" />
        <rect x="664" y="648" width="84" height="108" rx="4" fill="none" stroke="#fff7e8" strokeWidth="7" />
        <path d="M664 648 L748 756 M748 648 L664 756" stroke="#fff7e8" strokeWidth="6" opacity="0.9" />
        <path d="M706 648 V756" stroke="#fff7e8" strokeWidth="5" />
      </g>

      {/* White picket fence */}
      <g>
        <rect x="0" y="812" width="864" height="12" rx="4" fill="#fff8ea" />
        <rect x="0" y="850" width="864" height="12" rx="4" fill="#fff8ea" />
        <g fill="#fff8ea">
          <path d="M34 784 l12 -16 l12 16 V878 H34 Z" />
          <path d="M122 784 l12 -16 l12 16 V878 H122 Z" />
          <path d="M210 784 l12 -16 l12 16 V878 H210 Z" />
          <path d="M298 784 l12 -16 l12 16 V878 H298 Z" />
          <path d="M386 784 l12 -16 l12 16 V878 H386 Z" />
          <path d="M474 784 l12 -16 l12 16 V878 H474 Z" />
          <path d="M562 784 l12 -16 l12 16 V878 H562 Z" />
          <path d="M650 784 l12 -16 l12 16 V878 H650 Z" />
          <path d="M738 784 l12 -16 l12 16 V878 H738 Z" />
          <path d="M826 784 l12 -16 l12 16 V878 H826 Z" />
        </g>
        <rect x="0" y="808" width="864" height="5" fill="#d9c9ae" opacity="0.5" />
      </g>

      {/* Hay bale */}
      <g transform="translate(492 938)">
        <ellipse cx="0" cy="20" rx="66" ry="14" fill="#3f7a3d" opacity="0.35" />
        <rect x="-62" y="-46" width="124" height="66" rx="14" fill="#e9bf4f" />
        <rect x="-62" y="-46" width="124" height="18" rx="9" fill="#f7d978" opacity="0.7" />
        <path d="M-38 -46 V20 M-14 -46 V20 M12 -46 V20 M38 -46 V20" stroke="#c2912c" strokeWidth="4" opacity="0.65" />
        <path d="M-54 -12 H54 M-54 6 H54" stroke="#b37f1f" strokeWidth="4" opacity="0.6" />
      </g>

      {/* Fluffy sheep in the foreground */}
      <g>
        <ellipse cx="268" cy="992" rx="120" ry="20" fill="#3f7a3d" opacity="0.35" />
        {/* Legs */}
        <rect x="206" y="930" width="24" height="62" rx="10" fill="#3f3530" />
        <rect x="252" y="934" width="24" height="58" rx="10" fill="#3f3530" />
        <rect x="304" y="934" width="24" height="60" rx="10" fill="#3f3530" />
        <rect x="348" y="930" width="24" height="62" rx="10" fill="#3f3530" />
        <rect x="200" y="976" width="34" height="16" rx="7" fill="#2a221e" />
        <rect x="246" y="978" width="34" height="16" rx="7" fill="#2a221e" />
        <rect x="298" y="978" width="34" height="16" rx="7" fill="#2a221e" />
        <rect x="342" y="976" width="34" height="16" rx="7" fill="#2a221e" />
        {/* Woolly body */}
        <g fill="#fbf7ee">
          <circle cx="220" cy="888" r="54" />
          <circle cx="278" cy="850" r="62" />
          <circle cx="338" cy="882" r="58" />
          <circle cx="274" cy="910" r="60" />
          <circle cx="182" cy="912" r="38" />
          <circle cx="372" cy="912" r="38" />
        </g>
        <g fill="#e9e2d2" opacity="0.7">
          <path d="M198 906 Q218 880 240 900 Q228 926 198 906 Z" />
          <path d="M304 878 Q330 852 352 876 Q340 902 304 878 Z" />
          <path d="M256 928 Q276 904 298 926 Q286 948 256 928 Z" />
        </g>
        {/* Sheep head */}
        <g transform="translate(392 868)">
          <ellipse cx="-16" cy="-26" rx="20" ry="14" transform="rotate(-30 -16 -26)" fill="#3f3530" />
          <ellipse cx="20" cy="-24" rx="20" ry="14" transform="rotate(30 20 -24)" fill="#3f3530" />
          <ellipse cx="2" cy="0" rx="48" ry="42" fill="#4a3d37" />
          <circle cx="-4" cy="-32" r="20" fill="#fbf7ee" />
          <circle cx="14" cy="-34" r="16" fill="#fbf7ee" />
          <circle cx="2" cy="-18" r="12" fill="#fbf7ee" opacity="0.9" />
          <ellipse cx="-14" cy="-6" rx="6" ry="7" fill="#fff" />
          <ellipse cx="18" cy="-6" rx="6" ry="7" fill="#fff" />
          <circle cx="-12" cy="-4" r="3.4" fill="#1e1612" />
          <circle cx="16" cy="-4" r="3.4" fill="#1e1612" />
          <path d="M-8 18 Q2 26 12 18" stroke="#2a1c16" strokeWidth="4" strokeLinecap="round" fill="none" />
          <ellipse cx="2" cy="10" rx="9" ry="6" fill="#e7a2a2" />
          <ellipse cx="-24" cy="10" rx="9" ry="6" fill="#ef8f8f" opacity="0.55" />
          <ellipse cx="28" cy="10" rx="9" ry="6" fill="#ef8f8f" opacity="0.55" />
        </g>
      </g>

      {/* Little yellow chick */}
      <g transform="translate(636 944)">
        <ellipse cx="0" cy="38" rx="44" ry="10" fill="#3f7a3d" opacity="0.35" />
        <path d="M-12 26 V46 M10 26 V46" stroke="#e68a1e" strokeWidth="6" strokeLinecap="round" />
        <path d="M-22 46 H-12 M2 46 H12" stroke="#e68a1e" strokeWidth="6" strokeLinecap="round" />
        <ellipse cx="0" cy="2" rx="42" ry="34" fill="#ffd95a" />
        <circle cx="18" cy="-28" r="26" fill="#ffe27a" />
        <path d="M-18 0 Q-32 8 -28 24 Q-10 20 -4 6 Z" fill="#f5bf3a" />
        <path d="M40 -26 L58 -20 L40 -14 Z" fill="#f08a24" />
        <circle cx="26" cy="-32" r="5.5" fill="#2a211c" />
        <circle cx="24" cy="-34" r="1.8" fill="#fff" />
        <ellipse cx="12" cy="-20" rx="6" ry="4" fill="#f59a6a" opacity="0.5" />
        <path d="M18 -52 Q24 -68 34 -58 Q28 -60 26 -50 Z" fill="#ffe27a" />
      </g>

      {/* Little flowers in the grass */}
      <g>
        <g transform="translate(86 1024)">
          <path d="M0 0 V34" stroke="#337a3a" strokeWidth="6" strokeLinecap="round" />
          <circle cx="0" cy="-4" r="8" fill="#fff" />
          <circle cx="-10" cy="4" r="7" fill="#fff" />
          <circle cx="10" cy="4" r="7" fill="#fff" />
          <circle cx="0" cy="4" r="6" fill="#ffc857" />
        </g>
        <g transform="translate(132 1054)">
          <path d="M0 0 V28" stroke="#337a3a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="0" cy="-4" r="7" fill="#ffd0e0" />
          <circle cx="-9" cy="4" r="6" fill="#ffd0e0" />
          <circle cx="9" cy="4" r="6" fill="#ffd0e0" />
          <circle cx="0" cy="3" r="5" fill="#ffc857" />
        </g>
        <g transform="translate(748 1034)">
          <path d="M0 0 V34" stroke="#337a3a" strokeWidth="6" strokeLinecap="round" />
          <circle cx="0" cy="-4" r="8" fill="#ffb3c7" />
          <circle cx="-10" cy="4" r="7" fill="#ffb3c7" />
          <circle cx="10" cy="4" r="7" fill="#ffb3c7" />
          <circle cx="0" cy="4" r="6" fill="#ffc857" />
        </g>
        <g transform="translate(800 1062)">
          <path d="M0 0 V28" stroke="#337a3a" strokeWidth="5" strokeLinecap="round" />
          <circle cx="0" cy="-4" r="7" fill="#fff" />
          <circle cx="-9" cy="4" r="6" fill="#fff" />
          <circle cx="9" cy="4" r="6" fill="#fff" />
          <circle cx="0" cy="3" r="5" fill="#ffc857" />
        </g>
      </g>

      {/* Butterflies and sparkles */}
      <g transform="translate(360 520)">
        <path d="M0 0 Q-22 -20 -28 0 Q-22 20 0 0 Z" fill="#ff9f43" />
        <path d="M0 0 Q22 -20 28 0 Q22 20 0 0 Z" fill="#ffc857" />
        <path d="M0 -8 V12" stroke="#5b3325" strokeWidth="3" strokeLinecap="round" />
      </g>
      <Sparkle x={430} y={360} s={10} fill="#fff8cf" opacity={0.9} />
      <Sparkle x={270} y={440} s={8} fill="#fff8cf" opacity={0.85} />
      <Sparkle x={600} y={390} s={8} fill="#fff8cf" opacity={0.8} />
      <Sparkle x={150} y={560} s={9} fill="#fff8cf" opacity={0.85} />
    </svg>
  );
}
