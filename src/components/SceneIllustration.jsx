import React from 'react';

export default function SceneIllustration({ sceneNumber, title }) {
  const illustrations = {
    1: (
      // Cozy den interior with fireplace and window
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#081024" />
            <stop offset="50%" stopColor="#102347" />
            <stop offset="100%" stopColor="#1a3468" />
          </linearGradient>
          <linearGradient id="fire-glow" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ff9933" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#cc3300" stopOpacity="0.2" />
          </linearGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-1)" />
        {/* Cozy Wooden Wall & Window */}
        <rect x="0" y="0" width="864" height="1536" fill="#2c1a0e" opacity="0.4" />
        {/* Window with Snow */}
        <rect x="180" y="250" width="220" height="280" rx="110" fill="#112244" stroke="#5a3d28" strokeWidth="16" />
        <path d="M190 320 Q290 300 390 320 L390 520 L190 520 Z" fill="#b0d4ff" opacity="0.85" />
        {/* Snowflakes outside window */}
        <circle cx="230" cy="360" r="4" fill="#ffffff" opacity="0.9" />
        <circle cx="310" cy="400" r="5" fill="#ffffff" opacity="0.8" />
        <circle cx="260" cy="460" r="3" fill="#ffffff" opacity="0.9" />
        {/* Fireplace */}
        <rect x="460" y="600" width="320" height="380" rx="20" fill="#3a2213" stroke="#1f1108" strokeWidth="12" />
        <path d="M500 750 Q620 620 740 750 Z" fill="url(#fire-glow)" />
        <circle cx="620" cy="720" r="40" fill="#ffcc00" opacity="0.9" />
        <circle cx="610" cy="710" r="20" fill="#ffffff" opacity="0.95" />
        {/* Benny's Cozy Bed */}
        <rect x="120" y="850" width="420" height="320" rx="30" fill="#8c5830" />
        <rect x="140" y="880" width="380" height="260" rx="25" fill="#d9534f" />
        {/* Benny Sleeping/Waking in Bed */}
        <circle cx="280" cy="940" r="80" fill="#b87333" /> {/* head */}
        <circle cx="245" cy="915" r="22" fill="#b87333" /> {/* left ear */}
        <circle cx="315" cy="915" r="22" fill="#b87333" /> {/* right ear */}
        <ellipse cx="280" cy="960" rx="30" ry="20" fill="#d29054" /> {/* muzzle */}
        <circle cx="280" cy="952" r="8" fill="#2b1810" /> {/* nose */}
        <path d="M265 972 Q280 985 295 972" stroke="#2b1810" strokeWidth="4" strokeLinecap="round" fill="none" />
        {/* Sparkly magical ambient glow */}
        <circle cx="400" cy="300" r="3" fill="#fff" opacity="0.6" />
        <circle cx="700" cy="200" r="4" fill="#fff" opacity="0.8" />
        <circle cx="150" cy="700" r="3.5" fill="#fff" opacity="0.7" />
      </svg>
    ),
    2: (
      // Ruby playing in the snow
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1b3d" />
            <stop offset="100%" stopColor="#22427c" />
          </linearGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-2)" />
        {/* Snow hills */}
        <path d="M0 1100 Q300 950 864 1050 L864 1536 L0 1536 Z" fill="#e8f3ff" />
        <path d="M0 1250 Q500 1100 864 1200 L864 1536 L0 1536 Z" fill="#ffffff" opacity="0.9" />
        {/* Pine trees in background */}
        <polygon points="120,1100 160,950 200,1100" fill="#1b3b2b" opacity="0.7" />
        <polygon points="700,1050 750,900 800,1050" fill="#1b3b2b" opacity="0.7" />
        {/* Ruby the Red Fox jumping */}
        <g transform="translate(420, 780)">
          <ellipse cx="0" cy="60" rx="90" ry="70" fill="#e65c00" /> {/* body */}
          <circle cx="-60" cy="20" r="60" fill="#e65c00" /> {/* head */}
          <polygon points="-110,-15 -80,-50 -60,-15" fill="#e65c00" /> {/* left ear */}
          <polygon points="-30,-15 -10,-50 10,-15" fill="#e65c00" /> {/* right ear */}
          <polygon points="-100,-20 -80,-40 -70,-20" fill="#fff" />
          <ellipse cx="-75" cy="35" rx="35" ry="25" fill="#fff" /> {/* white muzzle */}
          <circle cx="-90" cy="30" r="8" fill="#1a0f0a" /> {/* nose */}
          <path d="M40 30 Q120 -20 160 50 Q120 70 80 40 Z" fill="#e65c00" /> {/* fluffy tail */}
          <path d="M130 35 Q150 45 160 50 Q140 60 120 45 Z" fill="#ffffff" /> {/* tail tip */}
        </g>
      </svg>
    ),
    3: (
      // Friends together in the woods
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d1f3d" />
            <stop offset="100%" stopColor="#1f3d6e" />
          </linearGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-3)" />
        {/* Snowy Ground */}
        <path d="M0 1050 Q432 980 864 1050 L864 1536 L0 1536 Z" fill="#e8f3ff" />
        {/* Pine trees */}
        <polygon points="200,1050 280,750 360,1050" fill="#163828" />
        <polygon points="560,1050 640,700 720,1050" fill="#163828" />
        {/* Ollie the Owl on branch */}
        <path d="M220 750 L340 750" stroke="#4a2e18" strokeWidth="16" strokeLinecap="round" />
        <ellipse cx="280" cy="700" rx="45" ry="55" fill="#8c5830" />
        <circle cx="260" cy="690" r="15" fill="#fff" />
        <circle cx="300" cy="690" r="15" fill="#fff" />
        <circle cx="260" cy="690" r="6" fill="#000" />
        <circle cx="300" cy="690" r="6" fill="#000" />
        <polygon points="280,705 270,720 290,720" fill="#e69500" />
        {/* Benny & Ruby & Snowball */}
        <circle cx="480" cy="920" r="75" fill="#b87333" /> {/* Benny */}
        <circle cx="620" cy="960" r="60" fill="#e65c00" /> {/* Ruby */}
        <circle cx="340" cy="980" r="45" fill="#ffffff" /> {/* Snowball bunny */}
        <circle cx="340" cy="940" r="35" fill="#ffffff" />
      </svg>
    ),
    4: (
      // Decorating the Christmas Tree
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071026" />
            <stop offset="100%" stopColor="#18325c" />
          </linearGradient>
          <radialGradient id="star-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#fff7cc" stopOpacity="1" />
            <stop offset="100%" stopColor="#ffaa00" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-4)" />
        {/* Snow ground */}
        <path d="M0 1150 Q432 1080 864 1150 L864 1536 L0 1536 Z" fill="#eef5ff" />
        {/* Giant Christmas Tree */}
        <polygon points="432,320 200,750 320,750 160,1020 300,1020 120,1300 744,1300 564,1020 704,1020 544,750 664,750" fill="#173b27" />
        {/* Tree Trunk */}
        <rect x="392" y="1300" width="80" height="150" fill="#52301c" />
        {/* Glowing Ornaments & Lights */}
        <circle cx="432" cy="500" r="18" fill="#ffcc00" />
        <circle cx="350" cy="700" r="15" fill="#ff4d4d" />
        <circle cx="510" cy="680" r="15" fill="#3399ff" />
        <circle cx="280" cy="900" r="16" fill="#ffcc00" />
        <circle cx="580" cy="880" r="16" fill="#ff4d4d" />
        <circle cx="432" cy="850" r="18" fill="#33cc66" />
        <circle cx="220" cy="1150" r="16" fill="#ff9933" />
        <circle cx="640" cy="1120" r="16" fill="#cc66ff" />
        {/* Star on top */}
        <circle cx="432" cy="320" r="60" fill="url(#star-glow)" />
        <polygon points="432,270 445,305 480,310 455,335 462,370 432,350 402,370 409,335 384,310 419,305" fill="#ffea75" />
      </svg>
    ),
    5: (
      // The Missing Star
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-5" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#08142c" />
            <stop offset="100%" stopColor="#1a3463" />
          </linearGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-5)" />
        <path d="M0 1150 Q432 1080 864 1150 L864 1536 L0 1536 Z" fill="#eef5ff" />
        <polygon points="432,320 200,750 320,750 160,1020 300,1020 120,1300 744,1300 564,1020 704,1020 544,750 664,750" fill="#173b27" />
        <rect x="392" y="1300" width="80" height="150" fill="#52301c" />
        {/* Empty Treetop Spot / Question mark ring */}
        <circle cx="432" cy="320" r="40" fill="none" stroke="#ffea75" strokeWidth="6" strokeDasharray="12 8" opacity="0.8" />
        {/* Friends looking up */}
        <circle cx="400" cy="1020" r="65" fill="#b87333" /> {/* Benny looking up */}
        <circle cx="520" cy="1050" r="55" fill="#e65c00" /> {/* Ruby looking up */}
      </svg>
    ),
    6: (
      // Santa in Sleigh with Reindeer
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-6" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#050b18" />
            <stop offset="50%" stopColor="#14264c" />
            <stop offset="100%" stopColor="#203d73" />
          </linearGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-6)" />
        {/* Glowing moon */}
        <circle cx="700" cy="250" r="80" fill="#fffae0" opacity="0.9" />
        {/* Magical Sleigh & Santa */}
        <g transform="translate(250, 450)">
          {/* Sleigh */}
          <path d="M50 200 L300 200 Q350 200 370 250 L320 280 L20 280 Z" fill="#cc2929" stroke="#b38600" strokeWidth="8" />
          {/* Santa Claus */}
          <circle cx="220" cy="140" r="45" fill="#ffccb3" /> {/* face */}
          <path d="M175 140 Q220 80 265 140 Z" fill="#cc2929" /> {/* hat */}
          <circle cx="265" cy="135" r="15" fill="#ffffff" /> {/* pompom */}
          <path d="M175 150 Q220 200 265 150 Z" fill="#ffffff" /> {/* beard */}
          <rect x="180" y="210" width="120" height="90" rx="15" fill="#cc2929" />
          {/* Reindeer silhouette */}
          <g transform="translate(380, -80)">
            <ellipse cx="0" cy="200" rx="55" ry="35" fill="#8c5830" />
            <circle cx="50" cy="150" r="25" fill="#8c5830" />
            <path d="M50 125 L35 90 M50 125 L65 90" stroke="#5a3d28" strokeWidth="6" strokeLinecap="round" />
          </g>
        </g>
        <path d="M0 1250 Q432 1180 864 1250 L864 1536 L0 1536 Z" fill="#eef5ff" />
      </svg>
    ),
    7: (
      // The Christmas Star Placed
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-7" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#071026" />
            <stop offset="100%" stopColor="#1a3666" />
          </linearGradient>
          <radialGradient id="bright-star-glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
            <stop offset="50%" stopColor="#ffea75" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#ff9900" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-7)" />
        <path d="M0 1150 Q432 1080 864 1150 L864 1536 L0 1536 Z" fill="#eef5ff" />
        <polygon points="432,320 200,750 320,750 160,1020 300,1020 120,1300 744,1300 564,1020 704,1020 544,750 664,750" fill="#173b27" />
        <rect x="392" y="1300" width="80" height="150" fill="#52301c" />
        {/* Super Bright Glowing Golden Star */}
        <circle cx="432" cy="320" r="120" fill="url(#bright-star-glow)" />
        <polygon points="432,250 450,300 500,310 460,345 472,395 432,370 392,395 404,345 364,310 414,300" fill="#fff7cc" stroke="#ffaa00" strokeWidth="3" />
        {/* Friends Cheering */}
        <circle cx="360" cy="1020" r="55" fill="#b87333" />
        <circle cx="500" cy="1040" r="50" fill="#e65c00" />
      </svg>
    ),
    8: (
      // Christmas Presents
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-8" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#08142c" />
            <stop offset="100%" stopColor="#1e3a6e" />
          </linearGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-8)" />
        <path d="M0 1100 Q432 1020 864 1100 L864 1536 L0 1536 Z" fill="#eef5ff" />
        {/* Stack of Wrapped Presents */}
        {/* Present 1 */}
        <rect x="330" y="900" width="220" height="180" rx="10" fill="#cc2929" />
        <rect x="420" y="900" width="40" height="180" fill="#ffcc00" />
        <rect x="330" y="970" width="220" height="40" fill="#ffcc00" />
        {/* Present 2 */}
        <rect x="220" y="1000" width="160" height="130" rx="8" fill="#2b6cb0" />
        <rect x="280" y="1000" width="30" height="130" fill="#e2e8f0" />
        {/* Present 3 */}
        <rect x="520" y="960" width="180" height="140" rx="8" fill="#38a169" />
        <rect x="595" y="960" width="30" height="140" fill="#fed7d7" />
        {/* Santa Smiling */}
        <circle cx="432" cy="650" r="85" fill="#ffccb3" />
        <path d="M360,650 Q432,540 504,650 Z" fill="#cc2929" />
        <circle cx="504" cy="635" r="22" fill="#fff" />
        <path d="M370,670 Q432,740 494,670 Z" fill="#fff" />
      </svg>
    ),
    9: (
      // A Christmas Group Hug
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-9" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0b1836" />
            <stop offset="100%" stopColor="#203f75" />
          </linearGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-9)" />
        <path d="M0 1100 Q432 1020 864 1100 L864 1536 L0 1536 Z" fill="#eef5ff" />
        {/* Group Hug Circle of Friends */}
        <circle cx="432" cy="880" r="140" fill="#1f4228" opacity="0.9" />
        <circle cx="360" cy="850" r="65" fill="#b87333" /> {/* Benny */}
        <circle cx="500" cy="850" r="55" fill="#e65c00" /> {/* Ruby */}
        <circle cx="430" cy="780" r="45" fill="#8c5830" /> {/* Ollie */}
        <circle cx="432" cy="980" r="45" fill="#ffffff" /> {/* Snowball */}
        {/* Twinkling lights overhead */}
        <circle cx="200" cy="400" r="8" fill="#ffcc00" />
        <circle cx="400" cy="350" r="10" fill="#ff4d4d" />
        <circle cx="660" cy="420" r="9" fill="#3399ff" />
      </svg>
    ),
    10: (
      // Waving Goodbye / Finale
      <svg viewBox="0 0 864 1536" className="scene-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="bg-sky-10" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#060d1f" />
            <stop offset="50%" stopColor="#12254c" />
            <stop offset="100%" stopColor="#1c3766" />
          </linearGradient>
        </defs>
        <rect width="864" height="1536" fill="url(#bg-sky-10)" />
        <path d="M0 1100 Q432 1020 864 1100 L864 1536 L0 1536 Z" fill="#eef5ff" />
        {/* Waving Friends */}
        <circle cx="300" cy="920" r="65" fill="#b87333" /> {/* Benny */}
        <circle cx="432" cy="950" r="60" fill="#e65c00" /> {/* Ruby */}
        <circle cx="560" cy="920" r="50" fill="#ffffff" /> {/* Snowball */}
        {/* Santa flying away in distance */}
        <g transform="translate(600, 350) scale(0.4)">
          <path d="M50 200 L300 200 Q350 200 370 250 L320 280 L20 280 Z" fill="#cc2929" />
        </g>
        {/* Starry Night */}
        <circle cx="200" cy="200" r="3" fill="#fff" opacity="0.9" />
        <circle cx="400" cy="150" r="4" fill="#fff" opacity="0.8" />
        <circle cx="750" cy="180" r="3.5" fill="#fff" opacity="0.95" />
      </svg>
    )
  };

  return illustrations[sceneNumber] || illustrations[1];
}
