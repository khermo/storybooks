import React from 'react';
import Benny from '../Benny.jsx';
import { Sparkle } from '../SnowyBits.jsx';

export default function Scene01() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s1-wall" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#3f2618" />
          <stop offset="55%" stopColor="#2e1b12" />
          <stop offset="100%" stopColor="#1b0f0a" />
        </linearGradient>
        <linearGradient id="s1-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081630" />
          <stop offset="55%" stopColor="#193c74" />
          <stop offset="100%" stopColor="#4f78b5" />
        </linearGradient>
        <linearGradient id="s1-floor" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#452918" />
          <stop offset="100%" stopColor="#21120b" />
        </linearGradient>
        <radialGradient id="s1-fire" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd27a" stopOpacity="0.85" />
          <stop offset="55%" stopColor="#ff8a3d" stopOpacity="0.28" />
          <stop offset="100%" stopColor="#ff8a3d" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Cozy wooden wall */}
      <rect width="864" height="1536" fill="url(#s1-wall)" />
      <g stroke="#160c07" strokeWidth="4" opacity="0.32">
        <path d="M108 0 V1130 M216 0 V1130 M324 0 V1130 M432 0 V1130 M540 0 V1130 M648 0 V1130 M756 0 V1130" />
      </g>
      <path d="M0 160 H864 M0 340 H864 M0 520 H864" stroke="#160c07" strokeWidth="3" opacity="0.22" />
      <rect y="1116" width="864" height="38" fill="#1a0e08" />

      {/* Wooden floor and braided rug */}
      <rect y="1150" width="864" height="386" fill="url(#s1-floor)" />
      <path d="M0 1280 H864 M0 1420 H864" stroke="#1a0d07" strokeWidth="4" opacity="0.4" />
      <ellipse cx="432" cy="1330" rx="368" ry="128" fill="#7c2f2c" />
      <ellipse cx="432" cy="1330" rx="336" ry="110" fill="none" stroke="#d9a066" strokeWidth="10" opacity="0.75" />
      <ellipse cx="432" cy="1330" rx="270" ry="82" fill="none" stroke="#b5563f" strokeWidth="7" strokeDasharray="18 14" opacity="0.8" />

      {/* Red curtains framing the window */}
      <path d="M52 232 Q112 250 118 342 L112 648 Q80 668 40 654 Z" fill="#862b27" />
      <path d="M312 232 Q252 250 246 342 L252 648 Q284 668 324 654 Z" fill="#862b27" />
      <path d="M72 260 Q102 300 92 420 L84 630" stroke="#a33a34" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.6" />

      {/* Snowy window */}
      <path d="M84 662 V392 Q84 242 182 242 Q280 242 280 392 V662 Z" fill="#5a3a24" />
      <path d="M104 640 V392 Q104 266 182 266 Q260 266 260 392 V640 Z" fill="url(#s1-sky)" />
      {/* Snowy hills outside */}
      <path d="M104 594 Q140 570 182 584 Q224 568 260 592 V640 H104 Z" fill="#eaf4ff" />
      <path d="M104 612 Q156 592 216 606 Q244 598 260 610 V640 H104 Z" fill="#ffffff" opacity="0.85" />
      {/* Mullions */}
      <rect x="176" y="286" width="12" height="354" fill="#5a3a24" />
      <rect x="108" y="446" width="148" height="12" fill="#5a3a24" />
      {/* Snowflakes outside */}
      <g fill="#fff">
        <circle cx="132" cy="330" r="4" opacity="0.9" />
        <circle cx="212" cy="306" r="3.5" opacity="0.85" />
        <circle cx="236" cy="380" r="4.5" opacity="0.9" />
        <circle cx="152" cy="408" r="3.5" opacity="0.8" />
        <circle cx="222" cy="490" r="4" opacity="0.85" />
        <circle cx="136" cy="536" r="3.5" opacity="0.85" />
        <circle cx="198" cy="556" r="3" opacity="0.9" />
        <Sparkle x={232} y={342} s={5} opacity={0.8} />
        <Sparkle x={136} y={476} s={4} opacity={0.75} />
      </g>
      {/* Window sill with snow */}
      <rect x="66" y="656" width="232" height="24" rx="10" fill="#6b452b" />
      <path d="M76 656 Q108 634 150 646 Q196 632 288 654 Q280 660 264 656 Q190 644 140 658 Q106 652 76 660 Z" fill="#eef6ff" />

      {/* Fireplace */}
      <rect x="624" y="564" width="214" height="556" rx="18" fill="#5b3a2c" />
      <g stroke="#3a2319" strokeWidth="3" opacity="0.55">
        <path d="M624 650 H838 M624 740 H838 M624 990 H838 M624 1070 H838 M700 650 V740 M780 650 V740 M680 990 V1070 M770 990 V1070" />
      </g>
      <rect x="606" y="546" width="250" height="28" rx="10" fill="#3a2116" />
      <rect x="606" y="546" width="250" height="8" rx="4" fill="#6b4530" opacity="0.7" />
      <path d="M664 1104 V828 Q664 722 736 722 Q808 722 808 828 V1104 Z" fill="#1c0c07" />
      <circle cx="736" cy="950" r="184" fill="url(#s1-fire)" />
      {/* Logs and fire */}
      <rect x="678" y="1032" width="112" height="24" rx="12" transform="rotate(-9 734 1044)" fill="#4a2a17" />
      <rect x="686" y="1040" width="108" height="22" rx="11" transform="rotate(8 740 1051)" fill="#5e351d" />
      <path d="M684 1024 Q698 948 722 964 Q736 892 752 952 Q778 930 794 1024 Z" fill="#ff8a2a" />
      <path d="M702 1022 Q714 974 734 988 Q742 944 758 986 Q772 972 782 1022 Z" fill="#ffc247" />
      <path d="M720 1020 Q734 988 748 1020 Z" fill="#fff0a8" />
      {/* Stockings on the mantel */}
      <g>
        <path d="M676 572 L700 572 L704 628 Q704 646 684 640 L678 606 Z" fill="#c93434" />
        <rect x="672" y="564" width="32" height="14" rx="6" fill="#fff6e8" />
        <path d="M666 592 Q700 600 704 628 Q686 646 668 626 Z" fill="#861f1f" opacity="0.35" />
      </g>
      <g>
        <path d="M768 572 L792 572 L796 628 Q796 646 776 640 L770 606 Z" fill="#2f8f6b" />
        <rect x="764" y="564" width="32" height="14" rx="6" fill="#fff6e8" />
        <path d="M758 592 Q792 600 796 628 Q778 646 760 626 Z" fill="#1c5b43" opacity="0.35" />
      </g>
      {/* Mantel candle */}
      <rect x="722" y="516" width="20" height="32" rx="5" fill="#f7ead0" />
      <ellipse cx="732" cy="504" rx="8" ry="12" fill="#ffd166" />
      <circle cx="732" cy="510" r="24" fill="#ffd166" opacity="0.16" />

      {/* Bed headboard and pillow */}
      <path d="M168 1320 V902 Q168 786 286 786 L578 786 Q696 786 696 902 V1320 Z" fill="#6b4226" />
      <path d="M196 1320 V910 Q196 814 290 814 L574 814 Q668 814 668 910 V1320 Z" fill="#7d5030" />
      <path d="M226 900 Q432 856 638 900" stroke="#94623c" strokeWidth="8" strokeLinecap="round" fill="none" opacity="0.55" />
      <rect x="300" y="842" width="268" height="108" rx="52" fill="#f5ecda" />
      <path d="M324 878 Q432 852 544 878 Q540 922 432 934 Q326 924 324 878 Z" fill="#e7dac2" opacity="0.85" />
      <rect x="146" y="1200" width="572" height="124" rx="32" fill="#52311d" />

      {/* Benny waking up in bed */}
      <Benny x={430} y={1174} scale={1.22} wave />

      {/* Cozy patchwork quilt tucked over him */}
      <path
        d="M188 1320 V1098 Q188 1014 270 1022 Q340 1030 404 1018 Q468 1006 534 1020 Q616 1024 660 1058 Q680 1090 670 1132 V1320 Z"
        fill="#b73232"
      />
      <path
        d="M188 1098 Q188 1014 270 1022 Q340 1030 404 1018 Q468 1006 534 1020 Q616 1024 660 1058 L654 1094 Q604 1066 532 1062 Q464 1050 402 1062 Q338 1072 266 1062 Q226 1058 212 1100 Z"
        fill="#f4e6ca"
      />
      <g fill="#d9a066" opacity="0.5">
        <path d="M244 1136 l14 -18 l14 18 l-14 18 Z" />
        <path d="M334 1156 l14 -18 l14 18 l-14 18 Z" />
        <path d="M454 1134 l14 -18 l14 18 l-14 18 Z" />
        <path d="M556 1146 l14 -18 l14 18 l-14 18 Z" />
        <path d="M294 1236 l14 -18 l14 18 l-14 18 Z" />
        <path d="M506 1230 l14 -18 l14 18 l-14 18 Z" />
      </g>
      <path d="M412 1018 L424 1320" stroke="#962626" strokeWidth="4" opacity="0.35" />

      {/* Small bedside stool with warm cocoa */}
      <rect x="44" y="1150" width="112" height="22" rx="10" fill="#6b4226" />
      <rect x="58" y="1172" width="16" height="92" rx="6" fill="#52311d" />
      <rect x="126" y="1172" width="16" height="92" rx="6" fill="#52311d" />
      <rect x="78" y="1104" width="44" height="48" rx="10" fill="#e8d3ad" />
      <path d="M122 1114 Q146 1114 144 1130 Q140 1142 122 1138" stroke="#e8d3ad" strokeWidth="8" fill="none" />
      <ellipse cx="100" cy="1106" rx="22" ry="8" fill="#6b3d22" />
      <path d="M92 1088 q8 -12 0 -22 M108 1090 q8 -12 0 -22" stroke="#fff" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.4" />

      {/* Warm little sparkles around the room */}
      <Sparkle x={338} y={710} s={7} fill="#ffe4a3" opacity={0.75} />
      <Sparkle x={590} y={790} s={6} fill="#ffe4a3" opacity={0.65} />
      <Sparkle x={470} y={560} s={5} fill="#ffe4a3" opacity={0.5} />
    </svg>
  );
}
