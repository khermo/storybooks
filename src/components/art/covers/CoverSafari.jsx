import React from 'react';
import { Sparkle } from '../SnowyBits.jsx';

export default function CoverSafari() {
  return (
    <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="cov5-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f58b4a" />
          <stop offset="45%" stopColor="#ffc06e" />
          <stop offset="100%" stopColor="#ffe7b3" />
        </linearGradient>
        <linearGradient id="cov5-ground" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0a24e" />
          <stop offset="100%" stopColor="#8f5b2c" />
        </linearGradient>
        <radialGradient id="cov5-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff6cf" stopOpacity="0.98" />
          <stop offset="55%" stopColor="#ffe08a" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#ffb347" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1152" fill="url(#cov5-sky)" />

      {/* Low glowing sun */}
      <circle cx="420" cy="372" r="230" fill="url(#cov5-sun)" />
      <circle cx="420" cy="372" r="134" fill="#fff0b8" opacity="0.95" />

      {/* Soft cloud streaks */}
      <g fill="#fff4dd" opacity="0.55">
        <ellipse cx="180" cy="220" rx="110" ry="16" />
        <ellipse cx="640" cy="180" rx="130" ry="18" />
        <ellipse cx="720" cy="310" rx="90" ry="14" />
        <ellipse cx="120" cy="350" rx="80" ry="12" />
      </g>

      {/* Distant birds */}
      <g fill="none" stroke="#7a4524" strokeWidth="4.5" strokeLinecap="round" opacity="0.75">
        <path d="M290 190 Q304 176 318 188 Q332 174 346 186" />
        <path d="M500 140 Q511 130 522 138 Q534 128 546 138" strokeWidth="3.5" />
        <path d="M620 240 Q630 230 640 238 Q651 228 662 238" strokeWidth="3.5" />
      </g>

      {/* Layered savanna hills */}
      <path d="M0 800 Q180 720 380 760 Q600 790 864 700 V1050 H0 Z" fill="#d78d4c" opacity="0.8" />
      <path d="M0 860 Q200 790 450 830 Q680 860 864 800 V1080 H0 Z" fill="#ba743d" opacity="0.85" />

      {/* Acacia tree on the right */}
      <g>
        <path d="M800 960 Q792 850 780 772 Q776 724 742 690 L760 678 Q800 712 806 764 Q818 856 830 960 Z" fill="#3d2a1c" />
        <path d="M784 760 Q740 700 690 668 M792 736 Q824 686 868 660 M780 750 Q756 704 724 680" stroke="#3d2a1c" strokeWidth="18" strokeLinecap="round" fill="none" />
        <ellipse cx="782" cy="632" rx="142" ry="42" fill="#4a462b" />
        <ellipse cx="692" cy="656" rx="86" ry="28" fill="#414026" />
        <ellipse cx="870" cy="648" rx="80" ry="30" fill="#414026" />
        <ellipse cx="762" cy="604" rx="100" ry="34" fill="#595530" opacity="0.75" />
        <ellipse cx="700" cy="640" rx="58" ry="16" fill="#6b6438" opacity="0.45" />
      </g>

      {/* Second distant acacia */}
      <g opacity="0.5">
        <path d="M110 840 L116 760 L102 730 L162 726 L148 762 L154 840 Z" fill="#4a3524" />
        <ellipse cx="128" cy="716" rx="84" ry="24" fill="#4f432b" />
        <ellipse cx="170" cy="734" rx="46" ry="15" fill="#443a25" />
      </g>

      {/* Golden savanna ground */}
      <path d="M0 920 Q220 860 470 900 Q700 930 864 880 V1152 H0 Z" fill="url(#cov5-ground)" />
      <path d="M0 1020 Q240 960 500 995 Q720 1020 864 980 V1152 H0 Z" fill="#9c652f" opacity="0.7" />
      <g stroke="#f0c06a" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.55">
        <path d="M40 1000 Q170 964 320 976" />
        <path d="M560 992 Q690 966 820 976" />
        <path d="M90 1050 Q200 1022 310 1032" />
      </g>

      {/* Cute tall giraffe */}
      <g>
        <ellipse cx="372" cy="990" rx="176" ry="26" fill="#5e3a1a" opacity="0.3" />

        {/* Tail */}
        <path d="M252 720 Q202 730 190 782" stroke="#e2a12e" strokeWidth="13" strokeLinecap="round" fill="none" />
        <ellipse cx="188" cy="790" rx="14" ry="22" transform="rotate(12 188 790)" fill="#7a4e25" />

        {/* Four legs */}
        <rect x="282" y="766" width="38" height="210" rx="17" fill="#eab03c" />
        <rect x="328" y="772" width="38" height="204" rx="17" fill="#f2b73c" />
        <rect x="392" y="772" width="38" height="204" rx="17" fill="#eab03c" />
        <rect x="438" y="766" width="38" height="210" rx="17" fill="#f2b73c" />
        <rect x="280" y="956" width="42" height="26" rx="9" fill="#7a4e25" />
        <rect x="326" y="956" width="42" height="26" rx="9" fill="#7a4e25" />
        <rect x="390" y="956" width="42" height="26" rx="9" fill="#7a4e25" />
        <rect x="436" y="956" width="42" height="26" rx="9" fill="#7a4e25" />
        <g fill="#b5761f" opacity="0.85">
          <ellipse cx="301" cy="834" rx="11" ry="15" />
          <ellipse cx="346" cy="886" rx="10" ry="13" />
          <ellipse cx="412" cy="846" rx="11" ry="14" />
          <ellipse cx="456" cy="902" rx="10" ry="13" />
          <ellipse cx="300" cy="924" rx="8" ry="10" />
          <ellipse cx="456" cy="836" rx="8" ry="10" />
        </g>

        {/* Neck */}
        <path d="M430 714 C474 600 466 484 498 386 L572 400 C560 500 566 616 524 764 Z" fill="#f2b73c" />
        <path d="M442 704 C482 596 474 486 502 394" stroke="#9c6420" strokeWidth="13" strokeLinecap="round" fill="none" opacity="0.9" />
        <g fill="#b5761f">
          <ellipse cx="498" cy="632" rx="17" ry="22" />
          <ellipse cx="512" cy="558" rx="15" ry="19" />
          <ellipse cx="520" cy="486" rx="14" ry="18" />
          <ellipse cx="530" cy="426" rx="12" ry="15" />
          <ellipse cx="478" cy="686" rx="13" ry="15" />
          <ellipse cx="544" cy="624" rx="9" ry="12" />
        </g>

        {/* Body */}
        <ellipse cx="372" cy="722" rx="146" ry="92" fill="#f2b73c" />
        <ellipse cx="384" cy="756" rx="102" ry="52" fill="#f9d47f" opacity="0.8" />
        <g fill="#b5761f">
          <ellipse cx="310" cy="688" rx="24" ry="18" />
          <ellipse cx="360" cy="662" rx="16" ry="22" />
          <ellipse cx="414" cy="706" rx="26" ry="18" />
          <ellipse cx="332" cy="748" rx="15" ry="12" />
          <ellipse cx="450" cy="756" rx="17" ry="14" />
          <ellipse cx="390" cy="682" rx="11" ry="12" />
          <ellipse cx="466" cy="692" rx="11" ry="15" />
          <ellipse cx="282" cy="726" rx="13" ry="12" />
        </g>

        {/* Head */}
        <ellipse cx="548" cy="376" rx="64" ry="46" fill="#f2b73c" />
        {/* Ossicones */}
        <path d="M530 338 L514 290 M562 336 L576 286" stroke="#c98a24" strokeWidth="11" strokeLinecap="round" fill="none" />
        <circle cx="512" cy="284" r="12" fill="#7a4e25" />
        <circle cx="578" cy="280" r="12" fill="#7a4e25" />
        {/* Ears */}
        <ellipse cx="496" cy="354" rx="27" ry="15" transform="rotate(-32 496 354)" fill="#eab03c" />
        <ellipse cx="496" cy="354" rx="16" ry="8" transform="rotate(-32 496 354)" fill="#f7b7a2" />
        <ellipse cx="604" cy="350" rx="26" ry="14" transform="rotate(28 604 350)" fill="#eab03c" />
        <ellipse cx="604" cy="350" rx="15" ry="8" transform="rotate(28 604 350)" fill="#f7b7a2" />
        {/* Snout */}
        <ellipse cx="602" cy="390" rx="35" ry="27" fill="#f8cc72" />
        <ellipse cx="618" cy="390" rx="7" ry="6" fill="#6d4a2b" />
        <path d="M596 404 Q608 414 621 404" stroke="#8a5a2c" strokeWidth="4" strokeLinecap="round" fill="none" />
        <ellipse cx="568" cy="398" rx="13" ry="8" fill="#f08b7b" opacity="0.45" />
        {/* Eye */}
        <circle cx="554" cy="366" r="17" fill="#ffffff" />
        <circle cx="558" cy="367" r="10" fill="#5b3b1f" />
        <circle cx="559" cy="367" r="6" fill="#1f130b" />
        <circle cx="554" cy="362" r="3.2" fill="#fff" />
        <path d="M538 348 Q552 340 568 346" stroke="#9c6420" strokeWidth="4" strokeLinecap="round" fill="none" />
      </g>

      {/* Foreground grass tufts */}
      <g stroke="#6f4a22" strokeWidth="8" strokeLinecap="round" fill="none">
        <path d="M40 1152 Q36 1090 18 1058 M52 1152 Q62 1090 84 1062 M64 1152 Q56 1104 48 1086" />
        <path d="M160 1152 Q160 1100 146 1072 M172 1152 Q184 1104 202 1084" />
        <path d="M680 1152 Q676 1098 658 1068 M694 1152 Q704 1096 726 1070 M706 1152 Q700 1110 690 1090" />
        <path d="M818 1152 Q814 1104 798 1078 M830 1152 Q842 1104 858 1084" stroke="#7a5228" />
      </g>

      {/* Warm sparkles */}
      <Sparkle x={250} y={430} s={11} fill="#fff6cf" opacity={0.9} />
      <Sparkle x={632} y={442} s={9} fill="#fff6cf" opacity={0.85} />
      <Sparkle x={714} y={520} s={8} fill="#fff6cf" opacity={0.8} />
      <Sparkle x={160} y={560} s={8} fill="#fff6cf" opacity={0.8} />
      <g fill="#fff6cf" opacity="0.8">
        <circle cx="320" cy="300" r="4" />
        <circle cx="560" cy="290" r="3.5" />
        <circle cx="750" cy="380" r="3.5" />
      </g>
    </svg>
  );
}
