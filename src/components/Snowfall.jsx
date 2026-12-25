import { useMemo } from 'react';

function seededRandom(seed) {
  let value = Math.abs(seed) % 2147483646 || 1;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

/**
 * A lightweight layer of CSS-animated snow. It pauses automatically whenever
 * its scene is off-screen (see reader.css) and is removed for reduced motion.
 */
export default function Snowfall({ count = 16, seed = 1 }) {
  const flakes = useMemo(() => {
    const random = seededRandom(seed * 7919 + 13);
    return Array.from({ length: count }, (_, index) => {
      const size = 3 + random() * 5.5;
      return {
        id: index,
        left: `${(random() * 104 - 2).toFixed(2)}%`,
        size: `${size.toFixed(2)}px`,
        duration: `${(9 + random() * 9).toFixed(2)}s`,
        delay: `${(-random() * 16).toFixed(2)}s`,
        drift: `${((random() - 0.5) * 90).toFixed(1)}px`,
        opacity: (0.4 + random() * 0.5).toFixed(2),
        blur: random() > 0.72 ? '1.2px' : '0px',
        round: random() > 0.72,
      };
    });
  }, [count, seed]);

  return (
    <div className="snowfall" aria-hidden="true">
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className={`snowfall__flake ${flake.round ? 'snowfall__flake--round' : ''}`}
          style={{
            left: flake.left,
            width: flake.size,
            height: flake.round ? flake.size : `calc(${flake.size} * 1.55)`,
            opacity: flake.opacity,
            filter: `blur(${flake.blur})`,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
            '--flake-drift': flake.drift,
          }}
        />
      ))}
    </div>
  );
}
