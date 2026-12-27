import React from 'react';
import { Sparkle } from '../SnowyBits.jsx';

export default function CoverDinosaur() {
  return (
    <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cov2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#54b9e8" />
          <stop offset="45%" stopColor="#a7e3e6" />
          <stop offset="100%" stopColor="#e8f6c8" />
        </linearGradient>
        <linearGradient id="cov2-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#7fc96a" />
          <stop offset="100%" stopColor="#2f7a45" />
        </linearGradient>
        <radialGradient id="cov2-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6c2" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#ffe27a" stopOpacity="0.4" />
          <stop offset="100%" stopColor="#ffe27a" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1152" fill="url(#cov2-sky)" />

      {/* Warm sun */}
      <circle cx="686" cy="182" r="150" fill="url(#cov2-sun)" />
      <circle cx="686" cy="182" r="62" fill="#fff3b0" />
      <circle cx="686" cy="182" r="86" fill="none" stroke="#fff3b0" strokeWidth="5" opacity="0.5" strokeDasharray="14 18" />

      {/* Clouds */}
      <g fill="#ffffff" opacity="0.8">
        <ellipse cx="160" cy="210" rx="84" ry="30" />
        <ellipse cx="218" cy="194" rx="58" ry="26" />
        <ellipse cx="108" cy="226" rx="54" ry="22" />
        <ellipse cx="540" cy="140" rx="70" ry="24" />
        <ellipse cx="588" cy="128" rx="48" ry="20" />
      </g>

      {/* Distant volcano and mountains */}
      <path d="M0 780 Q140 690 280 742 Q400 610 520 742 Q660 680 864 760 V960 H0 Z" fill="#8ec8a4" opacity="0.8" />
      <path d="M70 760 Q170 560 270 740 Q220 706 170 726 Q130 700 70 760 Z" fill="#6ea894" opacity="0.7" />
      <path d="M450 750 Q520 630 600 750 Z" fill="#7bb39e" opacity="0.65" />

      {/* Flying pterodactyls */}
      <g fill="none" stroke="#4e7a72" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" opacity="0.8">
        <path d="M350 250 Q372 228 392 244 Q414 224 436 242" />
        <path d="M560 320 Q576 304 592 316 Q610 300 626 314" strokeWidth="4.5" opacity="0.8" />
      </g>

      {/* Rolling jungle ground */}
      <path d="M0 880 Q220 800 460 850 Q680 890 864 820 V1152 H0 Z" fill="url(#cov2-ground)" />
      <path d="M0 980 Q240 910 500 950 Q720 980 864 930 V1152 H0 Z" fill="#3d9352" opacity="0.75" />
      <path d="M0 1060 Q220 1000 470 1030 Q700 1050 864 1010 V1152 H0 Z" fill="#2c7a44" opacity="0.65" />

      {/* Cute brachiosaurus: tail, plates, neck, body, head */}
      {/* Tail */}
      <path d="M300 768 C214 744 158 770 110 714 C124 790 204 846 310 830 Z" fill="#58b368" />
      <path d="M110 714 C102 730 112 750 126 758 C132 742 126 724 110 714 Z" fill="#4aa45f" />
      {/* Back spikes */}
      <g fill="#2f855a">
        <path d="M488 696 L502 662 L520 686 Z" />
        <path d="M510 636 L520 604 L540 624 Z" />
        <path d="M524 572 L532 540 L552 558 Z" />
        <path d="M538 508 L546 478 L566 496 Z" />
        <path d="M420 694 L430 666 L450 690 Z" />
        <path d="M356 706 L366 678 L386 702 Z" />
        <path d="M294 728 L302 704 L322 724 Z" />
      </g>
      {/* Legs */}
      <rect x="292" y="786" width="66" height="118" rx="30" fill="#4aa45f" />
      <rect x="398" y="800" width="62" height="108" rx="28" fill="#459c5a" />
      <rect x="462" y="780" width="66" height="122" rx="30" fill="#58b368" />
      <rect x="516" y="756" width="62" height="112" rx="28" fill="#4aa45f" />
      <ellipse cx="325" cy="902" rx="38" ry="14" fill="#3a8a50" />
      <ellipse cx="429" cy="906" rx="35" ry="13" fill="#3a8a50" />
      <ellipse cx="495" cy="900" rx="38" ry="14" fill="#3a8a50" />
      <ellipse cx="547" cy="866" rx="35" ry="13" fill="#3a8a50" />
      {/* Neck */}
      <path d="M464 742 C496 648 500 540 568 466 L628 500 C600 584 598 696 550 800 Z" fill="#58b368" />
      {/* Body */}
      <ellipse cx="404" cy="778" rx="158" ry="98" fill="#58b368" />
      <ellipse cx="414" cy="812" rx="112" ry="56" fill="#8bd695" opacity="0.65" />
      {/* Spots */}
      <g fill="#3f9955" opacity="0.75">
        <circle cx="334" cy="742" r="24" />
        <circle cx="392" cy="720" r="16" />
        <circle cx="428" cy="782" r="21" />
        <circle cx="488" cy="752" r="15" />
        <circle cx="354" cy="816" r="14" />
        <circle cx="542" cy="620" r="16" />
        <circle cx="548" cy="562" r="12" />
        <circle cx="566" cy="676" r="13" />
      </g>
      {/* Head */}
      <path d="M556 454 C540 416 566 386 610 388 C662 390 690 420 682 456 C674 494 626 504 590 490 C572 484 562 470 556 454 Z" fill="#64bd72" />
      <ellipse cx="646" cy="466" rx="38" ry="24" fill="#a8e3b0" />
      <circle cx="618" cy="432" r="16" fill="#ffffff" />
      <circle cx="623" cy="433" r="8.5" fill="#1f3527" />
      <circle cx="620" cy="430" r="3" fill="#fff" />
      <ellipse cx="590" cy="462" rx="13" ry="8" fill="#f08b7b" opacity="0.55" />
      <path d="M646 476 Q660 486 674 476" stroke="#2f6b45" strokeWidth="4" strokeLinecap="round" fill="none" />
      <circle cx="678" cy="450" r="4.5" fill="#2f6b45" />
      {/* Tiny arms */}
      <path d="M536 786 Q566 796 570 816" stroke="#4aa45f" strokeWidth="16" strokeLinecap="round" fill="none" />

      {/* Dinosaur egg nest */}
      <g>
        <ellipse cx="206" cy="946" rx="92" ry="30" fill="#7a5634" />
        <ellipse cx="206" cy="936" rx="78" ry="24" fill="#9a7048" />
        <ellipse cx="172" cy="918" rx="24" ry="32" fill="#fff3dc" />
        <ellipse cx="212" cy="908" rx="26" ry="36" fill="#fff8ea" />
        <ellipse cx="250" cy="920" rx="23" ry="30" fill="#f7ead0" />
        <g fill="#8ec96e" opacity="0.75">
          <circle cx="166" cy="906" r="5" />
          <circle cx="180" cy="922" r="4" />
          <circle cx="206" cy="894" r="5" />
          <circle cx="218" cy="912" r="4" />
          <circle cx="246" cy="910" r="4.5" />
          <circle cx="256" cy="928" r="3.5" />
        </g>
        <path d="M126 946 Q206 970 286 946" stroke="#5e4126" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.6" />
      </g>

      {/* Tropical leaves and ferns framing the scene */}
      <g>
        {/* Left palm leaves */}
        <path d="M-20 720 Q60 650 150 682 Q80 700 20 760 Z" fill="#2f7d4d" />
        <path d="M-20 660 Q40 560 128 580 Q62 612 14 690 Z" fill="#3b9259" />
        <path d="M-10 800 Q52 746 110 776 Q58 790 8 836 Z" fill="#286b44" />
        {/* Right tropical leaves */}
        <path d="M880 700 Q810 640 724 672 Q790 690 846 752 Z" fill="#2f7d4d" />
        <path d="M880 640 Q824 550 744 568 Q806 604 850 682 Z" fill="#3b9259" />
        <path d="M870 790 Q812 742 760 770 Q808 786 856 830 Z" fill="#286b44" />
        {/* Ferns bottom left */}
        <g stroke="#1f613a" strokeWidth="9" strokeLinecap="round" fill="none">
          <path d="M40 1080 Q64 990 44 920" />
          <path d="M44 960 Q14 944 8 920 M46 984 Q78 966 88 940 M46 1014 Q18 1000 10 978 M50 1044 Q80 1032 90 1010" strokeWidth="7" />
        </g>
        <g stroke="#1f613a" strokeWidth="9" strokeLinecap="round" fill="none">
          <path d="M812 1080 Q792 990 816 916" />
          <path d="M814 958 Q842 940 850 916 M810 988 Q780 972 772 946 M808 1018 Q838 1004 846 982 M804 1048 Q776 1036 768 1014" strokeWidth="7" />
        </g>
      </g>

      {/* Butterflies and sparkles */}
      <g transform="translate(318 372)">
        <path d="M0 0 Q-26 -22 -32 0 Q-26 22 0 0 Z" fill="#ffc857" />
        <path d="M0 0 Q26 -22 32 0 Q26 22 0 0 Z" fill="#ffb238" />
        <path d="M0 -10 V14" stroke="#5e4126" strokeWidth="3" strokeLinecap="round" />
      </g>
      <g transform="translate(704 420) scale(0.8)">
        <path d="M0 0 Q-26 -22 -32 0 Q-26 22 0 0 Z" fill="#ff9f7a" />
        <path d="M0 0 Q26 -22 32 0 Q26 22 0 0 Z" fill="#ff7f5c" />
        <path d="M0 -10 V14" stroke="#5e4126" strokeWidth="3" strokeLinecap="round" />
      </g>
      <Sparkle x={440} y={560} s={10} fill="#fff8cf" opacity={0.9} />
      <Sparkle x={720} y={560} s={9} fill="#fff8cf" opacity={0.85} />
      <Sparkle x={270} y={520} s={8} fill="#fff8cf" opacity={0.85} />
      <Sparkle x={616} y={700} s={8} fill="#fff8cf" opacity={0.8} />
    </svg>
  );
}
