import React from 'react';

export default function BookCoverIllustration({ storyId }) {
  const covers = {
    'christmas-adventure': (
      <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="cov-1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#081024" />
            <stop offset="60%" stopColor="#12244c" />
            <stop offset="100%" stopColor="#1f3b73" />
          </linearGradient>
        </defs>
        <rect width="864" height="1152" fill="url(#cov-1)" />
        <path d="M0 900 Q432 820 864 900 L864 1152 L0 1152 Z" fill="#e8f3ff" />
        <polygon points="432,220 220,620 320,620 180,860 300,860 140,1050 724,1050 564,860 684,860 544,620 644,620" fill="#173b27" />
        <circle cx="432" cy="220" r="45" fill="#ffea75" />
        <circle cx="432" cy="450" r="14" fill="#ff4d4d" />
        <circle cx="350" cy="700" r="12" fill="#ffcc00" />
        <circle cx="510" cy="680" r="12" fill="#3399ff" />
        {/* Cute Bear Benny silhouette */}
        <circle cx="432" cy="950" r="60" fill="#b87333" />
        <circle cx="400" cy="910" r="18" fill="#b87333" />
        <circle cx="464" cy="910" r="18" fill="#b87333" />
      </svg>
    ),
    'dinosaur-adventure': (
      <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="cov-2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1b4d2b" />
            <stop offset="100%" stopColor="#0d2616" />
          </linearGradient>
        </defs>
        <rect width="864" height="1152" fill="url(#cov-2)" />
        <circle cx="700" cy="200" r="90" fill="#ffe066" opacity="0.8" />
        {/* Little friendly dinosaur */}
        <ellipse cx="432" cy="750" rx="140" ry="110" fill="#48bb78" />
        <circle cx="530" cy="620" r="70" fill="#48bb78" />
        <circle cx="550" cy="610" r="12" fill="#1a202c" />
        <path d="M432 640 Q470 580 500 600" stroke="#2f855a" strokeWidth="12" fill="none" />
      </svg>
    ),
    'under-the-sea': (
      <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="cov-3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3182ce" />
            <stop offset="100%" stopColor="#1a365d" />
          </linearGradient>
        </defs>
        <rect width="864" height="1152" fill="url(#cov-3)" />
        {/* Bubbles */}
        <circle cx="300" cy="400" r="15" fill="#63b3ed" opacity="0.6" />
        <circle cx="330" cy="350" r="8" fill="#63b3ed" opacity="0.7" />
        <circle cx="600" cy="500" r="22" fill="#63b3ed" opacity="0.5" />
        {/* Friendly Whale/Turtle */}
        <ellipse cx="432" cy="700" rx="180" ry="100" fill="#4299e1" />
        <circle cx="550" cy="670" r="15" fill="#1a365d" />
      </svg>
    ),
    'farm-friends': (
      <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="cov-4" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4fd1c5" />
            <stop offset="50%" stopColor="#f6ad55" />
            <stop offset="100%" stopColor="#ed8936" />
          </linearGradient>
        </defs>
        <rect width="864" height="1152" fill="url(#cov-4)" />
        {/* Red Barn silhouette */}
        <polygon points="232,800 232,550 432,400 632,550 632,800" fill="#e53e3e" />
        <rect x="382" y="650" width="100" height="150" fill="#742a2a" rx="10" />
      </svg>
    ),
    'safari-adventure': (
      <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="cov-5" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f6ad55" />
            <stop offset="100%" stopColor="#dd6b20" />
          </linearGradient>
        </defs>
        <rect width="864" height="1152" fill="url(#cov-5)" />
        <circle cx="720" cy="220" r="90" fill="#fffaf0" opacity="0.9" />
        {/* Giraffe neck/head */}
        <rect x="400" y="450" width="70" height="500" rx="35" fill="#ecc94b" />
        <circle cx="435" cy="420" r="50" fill="#ecc94b" />
      </svg>
    ),
    'bedtime-stories': (
      <svg viewBox="0 0 864 1152" className="cover-vector" width="100%" height="100%" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <linearGradient id="cov-6" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1a202c" />
            <stop offset="50%" stopColor="#2d3748" />
            <stop offset="100%" stopColor="#4a5568" />
          </linearGradient>
        </defs>
        <rect width="864" height="1152" fill="url(#cov-6)" />
        {/* Crescent Moon */}
        <path d="M600 250 A 100 100 0 1 1 500 150 A 120 120 0 1 0 600 250 Z" fill="#feebc8" />
        <circle cx="300" cy="400" r="3" fill="#fff" />
        <circle cx="700" cy="600" r="4" fill="#fff" />
        <circle cx="200" cy="700" r="3.5" fill="#fff" />
      </svg>
    )
  };

  return covers[storyId] || covers['christmas-adventure'];
}
