import React from 'react';
import Ruby from '../Ruby.jsx';
import { Moon, PineTree, Sparkle } from '../SnowyBits.jsx';

export default function Scene02() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s2-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#07142f" />
          <stop offset="48%" stopColor="#183a72" />
          <stop offset="100%" stopColor="#4a78b8" />
        </linearGradient>
        <linearGradient id="s2-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f4faff" />
          <stop offset="100%" stopColor="#c7def5" />
        </linearGradient>
        <radialGradient id="s2-moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff2bf" stopOpacity="0.42" />
          <stop offset="100%" stopColor="#fff2bf" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#s2-sky)" />

      {/* Stars */}
      <g fill="#fff">
        <circle cx="90" cy="120" r="2.5" opacity="0.85" />
        <circle cx="210" cy="210" r="2" opacity="0.7" />
        <circle cx="330" cy="90" r="3" opacity="0.85" />
        <circle cx="470" cy="160" r="2.2" opacity="0.8" />
        <circle cx="580" cy="80" r="2.5" opacity="0.75" />
        <circle cx="790" cy="330" r="2" opacity="0.8" />
        <circle cx="760" cy="140" r="2.8" opacity="0.85" />
        <circle cx="120" cy="330" r="2" opacity="0.65" />
        <circle cx="410" cy="310" r="2.2" opacity="0.7" />
        <Sparkle x={260} y={150} s={6} opacity={0.8} />
        <Sparkle x={520} y={230} s={5} opacity={0.7} />
        <Sparkle x={620} y={330} s={7} opacity={0.75} />
      </g>

      {/* Big friendly moon */}
      <circle cx="684" cy="226" r="210" fill="url(#s2-moonGlow)" />
      <Moon x={684} y={226} r={72} />

      {/* Distant snowy ridges and pines */}
      <path d="M0 930 Q150 850 330 900 Q500 830 690 890 Q790 860 864 900 V1200 H0 Z" fill="#a9c6e8" opacity="0.75" />
      <path d="M0 1020 Q190 930 390 995 Q620 920 864 1000 V1300 H0 Z" fill="#c7ddf5" />
      <PineTree x={70} y={1010} scale={0.62} fill="#1a4433" opacity={0.7} />
      <PineTree x={158} y={985} scale={0.46} fill="#204d3a" opacity={0.65} />
      <PineTree x={792} y={1000} scale={0.66} fill="#1a4433" opacity={0.7} />
      <PineTree x={716} y={970} scale={0.44} fill="#204d3a" opacity={0.6} />

      {/* Snowy forest clearing */}
      <path d="M0 1160 Q220 1060 470 1120 Q700 1170 864 1090 V1536 H0 Z" fill="url(#s2-snow)" />
      <path d="M0 1310 Q270 1210 560 1280 Q760 1320 864 1280 V1536 H0 Z" fill="#e2effb" opacity="0.8" />

      {/* Fluffy snowbank on the left */}
      <path d="M-20 1360 Q30 1090 178 1062 Q310 1038 384 1160 Q440 1260 420 1536 H-20 Z" fill="#eef6ff" />
      <path d="M-20 1420 Q120 1280 292 1320 Q386 1344 420 1536 H-20 Z" fill="#d6e8f9" opacity="0.75" />
      <path d="M40 1170 Q142 1072 262 1096 Q176 1094 120 1168 Q82 1212 64 1276 Z" fill="#ffffff" opacity="0.9" />
      <g fill="#ffffff">
        <ellipse cx="86" cy="1212" rx="52" ry="15" />
        <ellipse cx="188" cy="1160" rx="46" ry="13" />
        <ellipse cx="298" cy="1228" rx="38" ry="11" />
        <ellipse cx="156" cy="1310" rx="52" ry="16" />
        <Sparkle x={120} y={1110} s={10} fill="#fff" opacity={0.95} />
        <Sparkle x={266} y={1120} s={8} fill="#fff" opacity={0.85} />
        <Sparkle x={340} y={1246} s={7} fill="#fff" opacity={0.8} />
      </g>
      {/* Little snowball pile */}
      <circle cx="296" cy="1352" r="42" fill="#f8fcff" />
      <circle cx="258" cy="1380" r="30" fill="#e6f1fc" />
      <circle cx="332" cy="1390" r="26" fill="#f2f9ff" />
      <path d="M268 1344 Q286 1322 310 1336" stroke="#c7ddf5" strokeWidth="5" strokeLinecap="round" fill="none" />

      {/* Footprints leading to Ruby */}
      <g fill="#bcd5ee" opacity="0.75">
        <ellipse cx="356" cy="1196" rx="13" ry="8" transform="rotate(-22 356 1196)" />
        <ellipse cx="382" cy="1136" rx="12" ry="7" transform="rotate(-18 382 1136)" />
        <ellipse cx="394" cy="1082" rx="11" ry="7" transform="rotate(-14 394 1082)" />
      </g>

      {/* Snow puffs under jumping Ruby */}
      <g fill="#ffffff">
        <circle cx="418" cy="1046" r="18" opacity="0.9" />
        <circle cx="450" cy="1066" r="14" opacity="0.8" />
        <circle cx="528" cy="1060" r="16" opacity="0.85" />
        <circle cx="554" cy="1038" r="11" opacity="0.8" />
      </g>

      {/* Foreground pines framing the scene */}
      <PineTree x={118} y={1460} scale={1.32} fill="#163d2d" />
      <PineTree x={796} y={1440} scale={1.2} fill="#163d2d" flip />

      {/* Ruby the fox playing in the snow */}
      <g transform="rotate(-7 478 1000)">
        <Ruby x={478} y={1004} scale={1.36} cheer />
      </g>

      {/* A little snowflake scatter in the air */}
      <g fill="#fff" opacity="0.9">
        <circle cx="520" cy="620" r="4" />
        <circle cx="580" cy="700" r="3" />
        <circle cx="430" cy="560" r="3.5" />
        <circle cx="660" cy="640" r="4" />
        <circle cx="740" cy="560" r="3" />
        <Sparkle x={600} y={590} s={7} fill="#fff" opacity={0.85} />
        <Sparkle x={390} y={700} s={6} fill="#fff" opacity={0.75} />
      </g>
    </svg>
  );
}
