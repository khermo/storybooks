import React from 'react';
import Benny from '../Benny.jsx';
import Ruby from '../Ruby.jsx';
import Ollie from '../Ollie.jsx';
import Snowball from '../Snowball.jsx';
import { Moon, PineTree, Sparkle } from '../SnowyBits.jsx';

export default function Scene03() {
  return (
    <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <defs>
        <linearGradient id="s3-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#081731" />
          <stop offset="52%" stopColor="#1b3c75" />
          <stop offset="100%" stopColor="#4d77b4" />
        </linearGradient>
        <linearGradient id="s3-snow" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f2f9ff" />
          <stop offset="100%" stopColor="#c2dbf3" />
        </linearGradient>
        <radialGradient id="s3-moonGlow" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#fff2bf" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#fff2bf" stopOpacity="0" />
        </radialGradient>
      </defs>

      <rect width="864" height="1536" fill="url(#s3-sky)" />

      {/* Stars and moon */}
      <g fill="#fff">
        <circle cx="110" cy="90" r="2.5" opacity="0.85" />
        <circle cx="250" cy="170" r="2" opacity="0.7" />
        <circle cx="390" cy="80" r="2.6" opacity="0.8" />
        <circle cx="500" cy="190" r="2.2" opacity="0.75" />
        <circle cx="590" cy="110" r="3" opacity="0.85" />
        <circle cx="790" cy="300" r="2.2" opacity="0.8" />
        <circle cx="330" cy="270" r="2" opacity="0.65" />
        <Sparkle x={690} y={120} s={6} opacity={0.8} />
        <Sparkle x={440} y={230} s={5} opacity={0.7} />
        <Sparkle x={560} y={50} s={5} opacity={0.7} />
      </g>
      <circle cx="716" cy="216" r="160" fill="url(#s3-moonGlow)" />
      <Moon x={716} y={216} r={56} />

      {/* Distant forest */}
      <path d="M0 960 Q200 900 420 945 Q640 890 864 940 V1300 H0 Z" fill="#a7c4e6" opacity="0.75" />
      <PineTree x={56} y={1010} scale={0.7} fill="#1c4635" opacity={0.72} />
      <PineTree x={150} y={975} scale={0.5} fill="#204c39" opacity={0.65} />
      <PineTree x={690} y={970} scale={0.56} fill="#204c39" opacity={0.65} />
      <PineTree x={786} y={1000} scale={0.76} fill="#1c4635" opacity={0.72} />
      <PineTree x={610} y={990} scale={0.42} fill="#234f3c" opacity={0.6} />

      {/* Snowy clearing */}
      <path d="M0 1100 Q220 1010 460 1070 Q690 1120 864 1040 V1536 H0 Z" fill="url(#s3-snow)" />
      <path d="M0 1310 Q210 1190 500 1260 Q700 1300 864 1240 V1536 H0 Z" fill="#e3f0fc" opacity="0.85" />

      {/* Big storybook pine with a low branch for Ollie */}
      <rect x="68" y="860" width="72" height="676" rx="26" fill="#3d2618" />
      <path d="M104 900 V1536" stroke="#2b1a10" strokeWidth="6" opacity="0.55" />
      <path d="M78 1050 Q98 1080 82 1120 M128 1160 Q110 1190 128 1220 M88 1320 Q106 1350 86 1390" stroke="#2b1a10" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.55" />
      <PineTree x={102} y={1000} scale={2.35} fill="#163d2c" snow={false} />
      {/* Snow-dusted canopy highlights */}
      <path d="M102 302 Q78 430 42 520 Q70 486 102 464 Q130 486 160 520 Q124 430 102 302 Z" fill="#eaf4ff" opacity="0.25" />
      <path d="M102 418 Q66 566 16 684 Q54 640 102 610 Q148 640 188 684 Q138 566 102 418 Z" fill="#eaf4ff" opacity="0.2" />
      {/* Thick branch reaching right */}
      <path d="M112 898 Q220 862 372 878 Q432 884 470 862 Q470 894 438 908 Q330 918 214 930 Q150 936 112 954 Z" fill="#4a2e1c" />
      <path d="M132 898 Q224 872 354 884 Q408 888 448 872" stroke="#eef6ff" strokeWidth="10" strokeLinecap="round" fill="none" opacity="0.85" />
      <path d="M146 914 Q250 896 360 898" stroke="#2b1a10" strokeWidth="4" strokeLinecap="round" fill="none" opacity="0.5" />

      {/* Ollie the owl perched on the branch */}
      <Ollie x={258} y={900} scale={1.36} scarf />

      {/* Snowball the bunny on the right */}
      <Snowball x={606} y={1124} scale={1.28} wave />

      {/* Benny and Ruby discovering their friends */}
      <Ruby x={200} y={1222} scale={1.0} lookUp flip />
      <Benny x={384} y={1214} scale={1.2} wave />

      {/* Snow foreground */}
      <path d="M0 1390 Q180 1310 380 1360 Q600 1420 864 1320 V1536 H0 Z" fill="#f6fbff" />
      <path d="M0 1460 Q260 1380 520 1430 Q720 1460 864 1420 V1536 H0 Z" fill="#d5e8f9" opacity="0.8" />
      <g fill="#ffffff">
        <ellipse cx="120" cy="1450" rx="60" ry="16" opacity="0.9" />
        <ellipse cx="700" cy="1410" rx="70" ry="18" opacity="0.85" />
        <ellipse cx="430" cy="1500" rx="86" ry="18" opacity="0.8" />
      </g>

      {/* Footprints and snow sparkles */}
      <g fill="#bcd5ee" opacity="0.8">
        <ellipse cx="456" cy="1356" rx="13" ry="8" transform="rotate(-12 456 1356)" />
        <ellipse cx="492" cy="1316" rx="12" ry="7" transform="rotate(-16 492 1316)" />
        <ellipse cx="512" cy="1272" rx="11" ry="7" transform="rotate(-20 512 1272)" />
      </g>
      <Sparkle x={470} y={700} s={7} opacity={0.8} />
      <Sparkle x={690} y={620} s={8} opacity={0.8} />
      <Sparkle x={730} y={1010} s={9} opacity={0.85} />
      <Sparkle x={396} y={1104} s={8} fill="#ffe4a3" opacity={0.75} />

      {/* Tiny floating snowflakes */}
      <g fill="#fff" opacity="0.9">
        <circle cx="352" cy="540" r="3.5" />
        <circle cx="482" cy="430" r="4" />
        <circle cx="636" cy="520" r="3" />
        <circle cx="770" cy="650" r="4" />
        <circle cx="428" cy="660" r="3" />
        <circle cx="560" cy="380" r="3" />
      </g>
    </svg>
  );
}
