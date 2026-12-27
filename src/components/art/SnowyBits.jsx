import React from 'react';

export function starPoints(cx, cy, outer, inner, points = 5, rotation = -Math.PI / 2) {
  const list = [];
  for (let i = 0; i < points * 2; i += 1) {
    const radius = i % 2 === 0 ? outer : inner;
    const angle = rotation + (Math.PI * i) / points;
    list.push(`${(cx + Math.cos(angle) * radius).toFixed(1)},${(cy + Math.sin(angle) * radius).toFixed(1)}`);
  }
  return list.join(' ');
}

export function StarShape({ x = 0, y = 0, r = 30, fill = '#ffe27a', glow = false, rotate = 0 }) {
  return (
    <g
      transform={`translate(${x} ${y}) rotate(${rotate})`}
      style={glow ? { filter: 'drop-shadow(0 0 10px rgba(255, 226, 122, 0.85)) drop-shadow(0 0 26px rgba(255, 209, 102, 0.5))' } : undefined}
    >
      <polygon
        points={starPoints(0, 0, r, r * 0.48)}
        fill={fill}
        stroke="#dfa62a"
        strokeWidth={Math.max(1.5, r * 0.06)}
        strokeLinejoin="round"
      />
      <polygon points={starPoints(0, 0, r * 0.64, r * 0.3)} fill="#fff6cf" opacity="0.55" />
    </g>
  );
}

export function Sparkle({ x = 0, y = 0, s = 10, fill = '#fff', opacity = 0.9 }) {
  const d = `M0 ${-s} Q ${s * 0.18} ${-s * 0.18} ${s} 0 Q ${s * 0.18} ${s * 0.18} 0 ${s} Q ${-s * 0.18} ${s * 0.18} ${-s} 0 Q ${-s * 0.18} ${-s * 0.18} 0 ${-s} Z`;
  return <path transform={`translate(${x} ${y})`} d={d} fill={fill} opacity={opacity} />;
}

export function Moon({ x = 0, y = 0, r = 70, opacity = 1 }) {
  return (
    <g opacity={opacity}>
      <circle
        cx={x}
        cy={y}
        r={r * 1.45}
        fill="#fff2bf"
        opacity="0.28"
        style={{ filter: 'blur(22px)' }}
      />
      <circle
        cx={x}
        cy={y}
        r={r}
        fill="#fff4c9"
        style={{ filter: 'drop-shadow(0 0 18px rgba(255, 244, 201, 0.55))' }}
      />
      <circle cx={x - r * 0.28} cy={y - r * 0.2} r={r * 0.16} fill="#efdfa8" opacity="0.65" />
      <circle cx={x + r * 0.22} cy={y + r * 0.18} r={r * 0.22} fill="#efdfa8" opacity="0.55" />
      <circle cx={x + r * 0.1} cy={y - r * 0.36} r={r * 0.1} fill="#efdfa8" opacity="0.5" />
      <circle cx={x - r * 0.4} cy={y + r * 0.34} r={r * 0.09} fill="#efdfa8" opacity="0.5" />
    </g>
  );
}

export function PineTree({
  x = 0,
  y = 0,
  scale = 1,
  fill = '#1d4a35',
  snow = true,
  opacity = 1,
  flip = false,
}) {
  const s = flip ? -scale : scale;
  return (
    <g transform={`translate(${x} ${y}) scale(${s} ${scale})`} opacity={opacity}>
      <rect x="-12" y="-56" width="24" height="58" rx="7" fill="#3d2618" />
      <path d="M0 -148 L-66 -56 Q0 -34 66 -56 Z" fill={fill} />
      <path d="M0 -226 L-54 -128 Q0 -106 54 -128 Z" fill={fill} />
      <path d="M0 -310 L-42 -198 Q0 -178 42 -198 Z" fill={fill} />
      <path d="M0 -310 L42 -198 L16 -206 Z" fill="#fff" opacity="0.08" />
      <path d="M0 -226 L54 -128 L22 -138 Z" fill="#fff" opacity="0.08" />
      <path d="M0 -148 L66 -56 L26 -68 Z" fill="#fff" opacity="0.08" />
      {snow && (
        <>
          <path d="M0 -310 L-42 -198 Q-26 -214 -5 -238 Z" fill="#eef6ff" opacity="0.72" />
          <path d="M0 -226 L-54 -128 Q-34 -144 -5 -170 Z" fill="#eef6ff" opacity="0.68" />
          <path d="M0 -148 L-66 -56 Q-40 -74 -6 -104 Z" fill="#eef6ff" opacity="0.64" />
          <ellipse cx="-36" cy="-60" rx="15" ry="7" fill="#ffffff" opacity="0.85" />
          <ellipse cx="28" cy="-132" rx="12" ry="6" fill="#ffffff" opacity="0.8" />
          <ellipse cx="-20" cy="-202" rx="10" ry="5" fill="#ffffff" opacity="0.8" />
        </>
      )}
    </g>
  );
}

export function Gift({ x = 0, y = 0, scale = 1, color = '#d63c3c', ribbon = '#ffd166', rotate = 0 }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${rotate}) scale(${scale})`}>
      <ellipse cx="0" cy="2" rx="56" ry="11" fill="#071226" opacity="0.25" />
      <rect x="-48" y="-90" width="96" height="90" rx="10" fill={color} />
      <rect x="0" y="-90" width="48" height="90" rx="10" fill="#000" opacity="0.1" />
      <rect x="-54" y="-102" width="108" height="26" rx="9" fill={color} />
      <rect x="-54" y="-102" width="108" height="10" rx="5" fill="#fff" opacity="0.16" />
      <rect x="-10" y="-102" width="20" height="102" fill={ribbon} />
      <rect x="-54" y="-60" width="108" height="18" fill={ribbon} />
      <rect x="-10" y="-102" width="6" height="102" fill="#fff" opacity="0.22" />
      <path d="M0 -102 C-12 -132 -48 -130 -44 -110 C-40 -94 -16 -96 0 -102 Z" fill={ribbon} />
      <path d="M0 -102 C12 -132 48 -130 44 -110 C40 -94 16 -96 0 -102 Z" fill={ribbon} />
      <path d="M0 -102 C12 -132 48 -130 44 -110 C40 -94 16 -96 0 -102 Z" fill="#000" opacity="0.1" />
      <circle cx="0" cy="-102" r="9" fill={ribbon} />
      <circle cx="-3" cy="-105" r="3.5" fill="#fff" opacity="0.35" />
    </g>
  );
}

export function StringLights({
  from = [0, 0],
  to = [864, 0],
  sag = 90,
  count = 12,
  colors = ['#ffd166', '#ff7b6b', '#7ad3ff', '#8de0a8'],
  bulb = 9,
  opacity = 1,
}) {
  const midX = (from[0] + to[0]) / 2;
  const midY = (from[1] + to[1]) / 2;
  const controlY = midY + sag * 2;
  const bulbs = Array.from({ length: count }, (_, i) => {
    const t = (i + 0.5) / count;
    const cx = (1 - t) * (1 - t) * from[0] + 2 * (1 - t) * t * midX + t * t * to[0];
    const cy = (1 - t) * (1 - t) * from[1] + 2 * (1 - t) * t * controlY + t * t * to[1];
    return { cx, cy, color: colors[i % colors.length] };
  });
  return (
    <g opacity={opacity}>
      <path d={`M${from[0]} ${from[1]} Q${midX} ${controlY} ${to[0]} ${to[1]}`} stroke="#2b2018" strokeWidth="3" fill="none" />
      {bulbs.map((b, i) => (
        <g key={i}>
          <circle cx={b.cx} cy={b.cy + bulb + 4} r={bulb * 2.4} fill={b.color} opacity="0.14" />
          <rect x={b.cx - bulb * 0.5} y={b.cy - 1} width={bulb} height={bulb * 0.75} rx="2" fill="#3d2b1e" />
          <ellipse cx={b.cx} cy={b.cy + bulb + 3} rx={bulb} ry={bulb * 1.15} fill={b.color} />
          <ellipse cx={b.cx - bulb * 0.3} cy={b.cy + bulb} rx={bulb * 0.3} ry={bulb * 0.45} fill="#fff" opacity="0.65" />
        </g>
      ))}
    </g>
  );
}

export function Heart({ x = 0, y = 0, size = 24, fill = '#ff7d8c', opacity = 0.9 }) {
  const s = size / 24;
  return (
    <path
      transform={`translate(${x} ${y}) scale(${s})`}
      d="M0 9 C-12 -1 -22 -8 -22 -16 C-22 -23 -16 -27 -10 -27 C-5 -27 -1 -24 0 -20 C1 -24 5 -27 10 -27 C16 -27 22 -23 22 -16 C22 -8 12 -1 0 9 Z"
      fill={fill}
      opacity={opacity}
    />
  );
}
