import { useId } from 'react';

const BULB_COLORS = ['#ff6b5a', '#ffd166', '#74d68f', '#6bbcff', '#ff9dce'];
const BULB_COUNT = 12;

function wireY(x) {
  return 9 + 23 * Math.abs(Math.sin((Math.PI * x) / 180));
}

function buildWirePath() {
  let path = `M 0 ${wireY(0).toFixed(2)}`;
  for (let x = 6; x <= 360; x += 6) {
    path += ` L ${x} ${wireY(x).toFixed(2)}`;
  }
  return path;
}

const WIRE_PATH = buildWirePath();
const BULBS = Array.from({ length: BULB_COUNT }, (_, index) => {
  const x = 16 + (index * (360 - 32)) / (BULB_COUNT - 1);
  const y = wireY(x);
  return {
    x,
    y,
    color: BULB_COLORS[index % BULB_COLORS.length],
    delay: `${(0.18 + index * 0.085).toFixed(2)}s`,
  };
});

/**
 * A hand-drawn string of glowing bulbs that lives above the artwork. The bulbs
 * illuminate one by one when the scene is revealed, and can be switched on
 * and off by tapping them.
 */
export default function MagicLights({ top = 16, left = 7, right = 7, lit = false, on = true }) {
  const id = useId().replace(/:/g, '');
  return (
    <div
      className={`magic-lights ${lit ? 'is-lit' : ''} ${on ? 'is-on' : ''}`}
      style={{ top: `${top}%`, left: `${left}%`, right: `${right}%` }}
      aria-hidden="true"
    >
      <svg viewBox="0 0 360 68" preserveAspectRatio="xMidYMid meet" focusable="false">
        <defs>
          <linearGradient id={`${id}-wire`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5e4330" />
            <stop offset="100%" stopColor="#2d1e1a" />
          </linearGradient>
        </defs>
        <path
          d={`${WIRE_PATH} L 360 6 L 0 6 Z`}
          fill="none"
          stroke="rgba(20, 16, 24, 0.28)"
          strokeWidth="2.6"
          strokeLinejoin="round"
          transform="translate(0 2.4)"
        />
        <path
          d={WIRE_PATH}
          fill="none"
          stroke={`url(#${id}-wire)`}
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {BULBS.map((bulb, index) => (
          <g
            key={index}
            className="bulb"
            style={{ '--bulb-color': bulb.color, '--bulb-delay': bulb.delay }}
          >
            <circle className="bulb__halo" cx={bulb.x} cy={bulb.y + 8} r="16" fill={bulb.color} />
            <rect x={bulb.x - 2.6} y={bulb.y - 0.5} width="5.2" height="5.8" rx="1.6" fill="#4b3628" />
            <ellipse className="bulb__glass" cx={bulb.x} cy={bulb.y + 8} rx="5.4" ry="7.8" fill={bulb.color} />
            <ellipse className="bulb__shine" cx={bulb.x - 1.7} cy={bulb.y + 5.6} rx="1.5" ry="2.4" fill="#fff" opacity="0.72" />
          </g>
        ))}
      </svg>
    </div>
  );
}
