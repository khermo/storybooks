import React from 'react';
import Santa from '../Santa.jsx';
import Reindeer from '../Reindeer.jsx';
import Sleigh from '../Sleigh.jsx';
import { Moon, PineTree, Sparkle } from '../SnowyBits.jsx';

export default function Scene06() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s6-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#050b18" />
          <stop offset="48%" stopColor="#13254b" />
          <stop offset="100%" stopColor="#2f5188" />
        </linearGradient>
        <linearGradient id="s6-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2f9ff" />
          <stop offset="100%" stopColor="#bfd7ee" />
        </linearGradient>
        <radialGradient id="s6-moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff2bf" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#fff2bf" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s6-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffd166" stopOpacity="0.3" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#s6-sky)" />

      {/* Deep starry sky */}
      <g fill="#fff">
        <circle cx="70" cy="110" r="2.5" opacity="0.85" />
        <circle cx="160" cy="210" r="2" opacity="0.7" />
        <circle cx="256" cy="92" r="3" opacity="0.85" />
        <circle cx="360" cy="190" r="2.2" opacity="0.75" />
        <circle cx="470" cy="84" r="2.6" opacity="0.8" />
        <circle cx="560" cy="160" r="2" opacity="0.7" />
        <circle cx="652" cy="88" r="2.8" opacity="0.85" />
        <circle cx="806" cy="120" r="2.4" opacity="0.8" />
        <circle cx="800" cy="450" r="2.2" opacity="0.7" />
        <circle cx="96" cy="420" r="2" opacity="0.65" />
        <circle cx="260" cy="360" r="2.2" opacity="0.7" />
        <circle cx="500" cy="360" r="2" opacity="0.65" />
        <circle cx="622" cy="420" r="2.2" opacity="0.7" />
        <Sparkle x={212} y={160} s={7} opacity={0.85} />
        <Sparkle x={430} y={150} s={6} opacity={0.8} />
        <Sparkle x={556} y={270} s={6} opacity={0.75} />
        <Sparkle x={96} y={286} s={7} opacity={0.8} />
        <Sparkle x={786} y={330} s={8} opacity={0.85} />
        <Sparkle x={320} y={450} s={5} opacity={0.7} />
      </g>

      {/* Glowing moon */}
      <circle cx="704" cy="206" r="200" fill="url(#s6-moonGlow)" />
      <Moon x={704} y={206} r={66} />

      {/* Soft night clouds */}
      <g fill="#7fa3d8" opacity="0.16">
        <ellipse cx="150" cy="480" rx="150" ry="28" />
        <ellipse cx="230" cy="506" rx="110" ry="22" />
        <ellipse cx="610" cy="440" rx="130" ry="22" />
        <ellipse cx="510" cy="466" rx="96" ry="18" />
      </g>

      {/* Magical star-trail behind the sleigh */}
      <g>
        <path
          d="M-20 900 Q70 850 140 762 Q184 706 232 672"
          stroke="#ffe4a3"
          strokeWidth="7"
          strokeLinecap="round"
          strokeDasharray="1 24"
          fill="none"
          opacity="0.75"
        />
        <path
          d="M-10 970 Q90 916 168 840 Q218 792 260 764"
          stroke="#bfe0ff"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray="1 30"
          fill="none"
          opacity="0.55"
        />
        <Sparkle x={58} y={856} s={13} fill="#ffe4a3" opacity={0.95} />
        <Sparkle x={112} y={798} s={10} fill="#fff6cf" opacity={0.9} />
        <Sparkle x={158} y={734} s={11} fill="#ffe4a3" opacity={0.9} />
        <Sparkle x={206} y={682} s={8} fill="#fff" opacity={0.9} />
        <Sparkle x={28} y={742} s={8} fill="#bfe0ff" opacity={0.75} />
        <circle cx="86" cy="884" r="4" fill="#ffe27a" opacity="0.85" />
        <circle cx="140" cy="772" r="3.5" fill="#fff" opacity="0.8" />
        <circle cx="192" cy="712" r="3" fill="#ffe27a" opacity="0.85" />
      </g>

      {/* Warm lantern aura */}
      <circle cx="532" cy="708" r="86" fill="url(#s6-warm)" />

      {/* Reindeer leaping ahead of the sleigh */}
      <Reindeer x={654} y={704} scale={0.72} />

      {/* Golden reins joining sleigh and reindeer */}
      <path d="M542 708 Q636 676 716 600" stroke="#8a5a2c" strokeWidth="5" strokeLinecap="round" fill="none" />
      <path d="M544 714 Q640 700 720 626" stroke="#8a5a2c" strokeWidth="3.5" strokeLinecap="round" fill="none" opacity="0.65" />

      {/* Santa seated in his sleigh */}
      <Santa x={374} y={726} scale={0.92} wave />

      {/* Sleigh drawn in front so Santa sits snugly inside */}
      <Sleigh x={360} y={760} scale={1.05} />

      {/* Snowy hills and a twinkling village below */}
      <path d="M0 1040 Q220 976 440 1014 Q660 1050 864 982 V1536 H0 Z" fill="#8fabd1" opacity="0.75" />
      <path d="M0 1156 Q220 1096 460 1132 Q700 1166 864 1104 V1536 H0 Z" fill="url(#s6-snow)" />

      {/* Tiny cozy village houses */}
      <g>
        {/* House 1 */}
        <circle cx="160" cy="1092" r="78" fill="url(#s6-warm)" />
        <rect x="118" y="1068" width="84" height="78" fill="#7a3a33" />
        <polygon points="108,1068 160,1022 212,1068" fill="#f4f9ff" />
        <polygon points="108,1068 160,1022 212,1068" fill="#c8dcf2" opacity="0.4" />
        <path d="M108 1068 Q134 1058 160 1064 Q186 1058 212 1068" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" />
        <rect x="150" y="1104" width="22" height="42" rx="3" fill="#4a251c" />
        <rect x="128" y="1092" width="18" height="20" rx="3" fill="#ffd166" />
        <rect x="178" y="1092" width="18" height="20" rx="3" fill="#ffd166" />
        {/* House 2 */}
        <circle cx="385" cy="1102" r="60" fill="url(#s6-warm)" />
        <rect x="352" y="1082" width="66" height="62" fill="#6d4036" />
        <polygon points="342,1082 385,1044 428,1082" fill="#f4f9ff" />
        <path d="M342 1082 Q364 1074 385 1078 Q406 1074 428 1082" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
        <rect x="376" y="1104" width="18" height="40" rx="3" fill="#ffd166" />
        {/* House 3 */}
        <circle cx="526" cy="1112" r="62" fill="url(#s6-warm)" />
        <rect x="496" y="1088" width="60" height="56" fill="#7a3a33" />
        <polygon points="488,1088 526,1054 564,1088" fill="#f4f9ff" />
        <path d="M488 1088 Q507 1080 526 1084 Q545 1080 564 1088" stroke="#fff" strokeWidth="6" strokeLinecap="round" fill="none" />
        <rect x="518" y="1108" width="16" height="36" rx="3" fill="#ffd166" />
        {/* Chimney smoke */}
        <path d="M544 1046 q16 -14 2 -30 q-12 -14 6 -26" stroke="#dbe8f7" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.4" />
      </g>

      <PineTree x={54} y={1210} scale={0.86} fill="#163c2d" />
      <PineTree x={812} y={1206} scale={0.9} fill="#163c2d" />
      <PineTree x={300} y={1190} scale={0.5} fill="#1e4434" opacity={0.94} />
      <PineTree x={640} y={1194} scale={0.56} fill="#1e4434" opacity={0.94} />
      <PineTree x={734} y={1210} scale={0.62} fill="#1a4030" opacity={0.94} />

      <path d="M0 1340 Q240 1250 520 1296 Q740 1330 864 1270 V1536 H0 Z" fill="#dfedfa" opacity="0.85" />
      <path d="M0 1440 Q260 1360 540 1400 Q740 1430 864 1390 V1536 H0 Z" fill="#f6fbff" opacity="0.9" />

      {/* Fallen snow sparkles */}
      <g fill="#fff" opacity="0.85">
        <Sparkle x={300} y={870} s={6} />
        <Sparkle x={600} y={880} s={8} />
        <Sparkle x={120} y={640} s={7} />
        <Sparkle x={780} y={900} s={7} />
        <circle cx="288" cy="980" r="4" />
        <circle cx="466" cy="940" r="3.5" />
        <circle cx="664" cy="980" r="4" />
        <circle cx="144" cy="1000" r="3.5" />
      </g>
    </svg>
  );
}
