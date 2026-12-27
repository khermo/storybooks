import React from 'react';
import Benny from '../Benny.jsx';
import Ruby from '../Ruby.jsx';
import Snowball from '../Snowball.jsx';
import Ollie from '../Ollie.jsx';
import Santa from '../Santa.jsx';
import Reindeer from '../Reindeer.jsx';
import Sleigh from '../Sleigh.jsx';
import { Heart, Moon, PineTree, Sparkle, StarShape } from '../SnowyBits.jsx';

export default function Scene10() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s10-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#060f24" />
          <stop offset="50%" stopColor="#17325f" />
          <stop offset="100%" stopColor="#3f6499" />
        </linearGradient>
        <linearGradient id="s10-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff9ec" />
          <stop offset="50%" stopColor="#f0f8ff" />
          <stop offset="100%" stopColor="#bcd6ef" />
        </linearGradient>
        <radialGradient id="s10-warm" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ffe4a3" stopOpacity="0.32" />
          <stop offset="100%" stopColor="#ffd166" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="s10-moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff2bf" stopOpacity="0.36" />
          <stop offset="100%" stopColor="#fff2bf" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#s10-sky)" />

      {/* Soft northern lights */}
      <g style={{ filter: 'blur(34px)' }}>
        <ellipse cx="210" cy="300" rx="250" ry="52" fill="#4fd2bc" opacity="0.2" />
        <ellipse cx="470" cy="370" rx="220" ry="46" fill="#7f9bff" opacity="0.16" />
        <ellipse cx="650" cy="290" rx="200" ry="44" fill="#ff8fb8" opacity="0.12" />
      </g>

      {/* Stars */}
      <g fill="#fff">
        <circle cx="90" cy="120" r="2.5" opacity="0.85" />
        <circle cx="170" cy="250" r="2" opacity="0.7" />
        <circle cx="250" cy="110" r="2.8" opacity="0.8" />
        <circle cx="350" cy="200" r="2.2" opacity="0.75" />
        <circle cx="450" cy="96" r="2.6" opacity="0.8" />
        <circle cx="560" cy="190" r="2" opacity="0.7" />
        <circle cx="640" cy="310" r="2" opacity="0.65" />
        <circle cx="812" cy="230" r="2.6" opacity="0.85" />
        <circle cx="826" cy="450" r="2.2" opacity="0.75" />
        <circle cx="110" cy="470" r="2" opacity="0.65" />
        <Sparkle x={300} y={160} s={6} opacity={0.8} />
        <Sparkle x={410} y={270} s={5} opacity={0.7} />
        <Sparkle x={770} y={108} s={6} opacity={0.8} />
        <Sparkle x={182} y={380} s={6} opacity={0.75} />
      </g>

      {/* Moon and distant sleigh flying home */}
      <circle cx="726" cy="180" r="160" fill="url(#s10-moonGlow)" />
      <Moon x={726} y={180} r={54} />
      <path
        d="M282 452 Q370 414 500 350"
        stroke="#ffe4a3"
        strokeWidth="5"
        strokeLinecap="round"
        strokeDasharray="1 20"
        fill="none"
        opacity="0.6"
      />
      <Sparkle x={300} y={442} s={10} fill="#ffe4a3" opacity={0.85} />
      <Sparkle x={366} y={412} s={7} fill="#fff6cf" opacity={0.8} />
      <Sparkle x={428} y={382} s={9} fill="#ffe4a3" opacity={0.85} />
      <Sparkle x={486} y={356} s={6} fill="#fff" opacity={0.8} />
      <Reindeer x={706} y={312} scale={0.34} />
      <Sleigh x={582} y={344} scale={0.42} />
      <path d="M652 322 Q680 300 716 270" stroke="#8a5a2c" strokeWidth="2.4" strokeLinecap="round" fill="none" opacity="0.7" />

      {/* Distant snowy village on the hills */}
      <path d="M0 930 Q200 850 430 900 Q650 850 864 910 V1300 H0 Z" fill="#9ab8dc" opacity="0.78" />
      <PineTree x={54} y={1040} scale={0.78} fill="#173f2e" opacity={0.92} />
      <PineTree x={814} y={1034} scale={0.82} fill="#173f2e" opacity={0.92} />
      <PineTree x={366} y={1000} scale={0.42} fill="#1f4937" opacity={0.8} />
      <g>
        {/* Tiny village homes */}
        <rect x="92" y="924" width="64" height="44" fill="#7a3a33" />
        <polygon points="82,924 124,888 166,924" fill="#f6fbff" />
        <path d="M82 924 Q103 916 124 920 Q145 916 166 924" stroke="#fff" strokeWidth="5" strokeLinecap="round" fill="none" />
        <rect x="116" y="940" width="16" height="18" rx="3" fill="#ffd166" />

        <rect x="190" y="892" width="54" height="38" fill="#6d4036" />
        <polygon points="182,892 217,862 252,892" fill="#f6fbff" />
        <rect x="210" y="906" width="14" height="15" rx="3" fill="#ffd166" />

        <rect x="752" y="936" width="58" height="40" fill="#7a3a33" />
        <polygon points="742,936 781,904 820,936" fill="#f6fbff" />
        <rect x="772" y="950" width="15" height="17" rx="3" fill="#ffd166" />
      </g>

      {/* Warm glow over the farewell group */}
      <circle cx="440" cy="900" r="400" fill="url(#s10-warm)" />

      {/* Snowy hill the friends stand on */}
      <path d="M0 1082 Q220 966 480 1006 Q720 1042 864 966 V1536 H0 Z" fill="url(#s10-snow)" />
      <path d="M0 1310 Q230 1210 500 1250 Q710 1280 864 1210 V1536 H0 Z" fill="#dcebf9" opacity="0.8" />
      <path d="M0 1430 Q270 1340 560 1390 Q740 1420 864 1380 V1536 H0 Z" fill="#f8fcff" />

      {/* Little trail of footprints heading home */}
      <g fill="#bcd5ee" opacity="0.8">
        <ellipse cx="500" cy="1210" rx="15" ry="8" transform="rotate(-14 500 1210)" />
        <ellipse cx="540" cy="1180" rx="14" ry="8" transform="rotate(-14 540 1180)" />
        <ellipse cx="574" cy="1152" rx="13" ry="7" transform="rotate(-14 574 1152)" />
      </g>

      {/* Snow mound for Ollie */}
      <ellipse cx="196" cy="1118" rx="82" ry="22" fill="#eef6ff" />
      <ellipse cx="196" cy="1126" rx="60" ry="13" fill="#cfe2f4" opacity="0.8" />

      {/* Ruby's tail tucks behind Benny */}
      <Ruby x={472} y={1116} scale={1.0} />

      {/* Benny waving goodbye */}
      <Benny x={310} y={1124} scale={1.1} flip wave />

      {/* Snowball hopping and waving */}
      <Snowball x={566} y={1128} scale={0.82} wave />

      {/* Santa waving from the right */}
      <Santa x={704} y={1126} scale={0.74} flip wave />

      {/* Ollie cheering on the snow mound */}
      <Ollie x={206} y={1120} scale={0.82} cheer />

      {/* Little festive decorations */}
      <StarShape x={204} y={838} r={13} fill="#ffe27a" glow />
      <StarShape x={664} y={804} r={11} fill="#ffe27a" glow />
      <StarShape x={810} y={706} r={9} fill="#fff2b0" glow />
      <Heart x={392} y={756} size={22} fill="#ff8d9c" opacity={0.88} />
      <Heart x={492} y={790} size={15} fill="#ffd166" opacity={0.8} />
      <Sparkle x={262} y={860} s={10} fill="#ffe27a" opacity={0.9} />
      <Sparkle x={618} y={740} s={10} fill="#ffe27a" opacity={0.9} />
      <Sparkle x={130} y={744} s={9} fill="#fff" opacity={0.85} />
      <Sparkle x={760} y={840} s={8} fill="#fff" opacity={0.85} />
      <Sparkle x={428} y={640} s={9} fill="#fff" opacity={0.85} />
      <Sparkle x={78} y={900} s={8} fill="#ffe27a" opacity={0.85} />

      {/* Soft snowflakes in front */}
      <g fill="#fff" opacity="0.9">
        <circle cx="250" cy="610" r="4" />
        <circle cx="550" cy="560" r="3.5" />
        <circle cx="760" cy="540" r="4" />
        <circle cx="120" cy="600" r="3" />
        <circle cx="400" cy="520" r="3.5" />
        <circle cx="670" cy="460" r="3" />
      </g>
    </svg>
  );
}
