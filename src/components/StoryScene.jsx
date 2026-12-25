import {
  useCallback,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
} from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useSound } from '../sound/SoundContext.jsx';
import { StarIcon } from './Icons.jsx';
import MagicLights from './MagicLights.jsx';
import Snowfall from './Snowfall.jsx';

const TONE_COLORS = {
  gold: ['#fff6c7', '#ffd166', '#ffb347', '#ffffff', '#ffe09a'],
  snow: ['#ffffff', '#d6ecff', '#fff0b8', '#b9ddff', '#ffffff'],
  berry: ['#ffd166', '#ff9a8a', '#8fe0a8', '#fff2c7', '#ffffff'],
};

const REACTIONS = {
  bounce: {
    duration: 700,
    easing: 'cubic-bezier(.34, 1.45, .5, 1)',
    frames: [
      { transform: 'translateY(0) scale(1)' },
      { transform: 'translateY(-1.7%) scale(1.03)', offset: 0.38 },
      { transform: 'translateY(0.3%) scale(0.994)', offset: 0.72 },
      { transform: 'translateY(0) scale(1)' },
    ],
  },
  jump: {
    duration: 820,
    easing: 'cubic-bezier(.3, .9, .4, 1)',
    frames: [
      { transform: 'translateY(0) scale(1) rotate(0deg)' },
      { transform: 'translateY(-3.6%) scale(1.035) rotate(-1.1deg)', offset: 0.36 },
      { transform: 'translateY(0.4%) scale(0.99) rotate(0.8deg)', offset: 0.7 },
      { transform: 'translateY(0) scale(1) rotate(0deg)' },
    ],
  },
  wiggle: {
    duration: 760,
    easing: 'ease-in-out',
    frames: [
      { transform: 'rotate(0deg) scale(1)' },
      { transform: 'rotate(-1.4deg) scale(1.018)', offset: 0.2 },
      { transform: 'rotate(1.4deg) scale(1.018)', offset: 0.42 },
      { transform: 'rotate(-1deg) scale(1.012)', offset: 0.62 },
      { transform: 'rotate(0.7deg) scale(1.006)', offset: 0.8 },
      { transform: 'rotate(0deg) scale(1)' },
    ],
  },
  glow: {
    duration: 1050,
    easing: 'cubic-bezier(.3, .7, .3, 1)',
    frames: [
      { transform: 'scale(1)', filter: 'brightness(1) saturate(1)' },
      { transform: 'scale(1.027)', filter: 'brightness(1.16) saturate(1.08)', offset: 0.45 },
      { transform: 'scale(1)', filter: 'brightness(1) saturate(1)' },
    ],
  },
  puff: {
    duration: 720,
    easing: 'cubic-bezier(.3, 1.4, .5, 1)',
    frames: [
      { transform: 'scale(1)' },
      { transform: 'scale(1.042) rotate(0.5deg)', offset: 0.4 },
      { transform: 'scale(0.994) rotate(-0.3deg)', offset: 0.75 },
      { transform: 'scale(1)' },
    ],
  },
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

function makeParticles(count, tone) {
  const palette = TONE_COLORS[tone] || TONE_COLORS.gold;
  return Array.from({ length: count }, (_, index) => {
    const angle = (Math.PI * 2 * index) / count + Math.random() * 0.55;
    const distance = 32 + Math.random() * 58;
    return {
      id: index,
      dx: `${Math.cos(angle) * distance}px`,
      dy: `${Math.sin(angle) * distance - 10}px`,
      size: `${4 + Math.random() * 6}px`,
      delay: `${(Math.random() * 0.06).toFixed(2)}s`,
      color: palette[index % palette.length],
    };
  });
}

export default function StoryScene({
  scene,
  index,
  total,
  registerScene,
  eager = false,
}) {
  const sectionRef = useRef(null);
  const artRef = useRef(null);
  const planeRef = useRef(null);
  const motionRef = useRef(null);
  const timersRef = useRef(new Set());
  const feedbackKeyRef = useRef(0);

  const [plane, setPlane] = useState(null);
  const [visible, setVisible] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const [lightsOn, setLightsOn] = useState(Boolean(scene.lights));
  const [feedback, setFeedback] = useState(null);
  const [bursts, setBursts] = useState([]);
  const [touched, setTouched] = useState(() => new Set());
  const [imgFailed, setImgFailed] = useState(false);

  const reducedMotion = useReducedMotion();
  const { play } = useSound();

  const later = useCallback((fn, ms) => {
    const timer = window.setTimeout(() => {
      timersRef.current.delete(timer);
      fn();
    }, ms);
    timersRef.current.add(timer);
    return timer;
  }, []);

  useEffect(
    () => () => {
      timersRef.current.forEach((timer) => window.clearTimeout(timer));
      timersRef.current.clear();
    },
    [],
  );

  // Let the reader find each scene element for progress and parallax tracking.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    registerScene?.(index, el);
    return () => registerScene?.(index, null);
  }, [index, registerScene]);

  // Reveal each scene once, and track whether it is currently on screen.
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    if (!('IntersectionObserver' in window)) {
      setVisible(true);
      setRevealed(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          setVisible(entry.isIntersecting && entry.intersectionRatio > 0.02);
          if (entry.isIntersecting && entry.intersectionRatio >= 0.3) {
            setRevealed(true);
          }
        }
      },
      { threshold: [0, 0.02, 0.3, 0.55] },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Map the illustration to the art panel with the same geometry as
  // object-fit: cover, so that tappable hotspots stay aligned with the artwork
  // on every screen shape.
  useLayoutEffect(() => {
    const art = artRef.current;
    if (!art) return undefined;

    const measure = () => {
      const cw = art.clientWidth;
      const ch = art.clientHeight;
      if (!cw || !ch) return;
      const aspect = scene.imageAspect || 9 / 16;
      let width;
      let height;
      if (cw / ch > aspect) {
        width = cw;
        height = cw / aspect;
      } else {
        height = ch;
        width = ch * aspect;
      }
      const left = (cw - width) / 2;
      const top = (ch - height) / 2;
      setPlane((prev) => {
        if (
          prev &&
          Math.abs(prev.width - width) < 0.6 &&
          Math.abs(prev.height - height) < 0.6 &&
          Math.abs(prev.left - left) < 0.6 &&
          Math.abs(prev.top - top) < 0.6
        ) {
          return prev;
        }
        return { width, height, left, top };
      });
    };

    measure();
    let observer;
    if ('ResizeObserver' in window) {
      observer = new ResizeObserver(measure);
      observer.observe(art);
    }
    window.addEventListener('resize', measure);
    window.addEventListener('orientationchange', measure);
    return () => {
      observer?.disconnect();
      window.removeEventListener('resize', measure);
      window.removeEventListener('orientationchange', measure);
    };
  }, [scene.imageAspect]);

  const spawnBurst = useCallback(
    (x, y, { count = 11, tone = 'gold' } = {}) => {
      if (reducedMotion) return;
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 6)}`;
      const burst = { id, x, y, tone, particles: makeParticles(count, tone) };
      setBursts((prev) => [...prev.slice(-3), burst]);
      later(() => {
        setBursts((prev) => prev.filter((item) => item.id !== id));
      }, 980);
    },
    [later, reducedMotion],
  );

  const showFeedback = useCallback(
    (item, text, top, place) => {
      feedbackKeyRef.current += 1;
      setFeedback({
        key: feedbackKeyRef.current,
        text,
        left: clamp(item.x, 15, 85),
        top: clamp(top, 3, 97),
        place,
      });
      later(() => setFeedback(null), 2050);
    },
    [later],
  );

  const runReaction = useCallback(
    (item) => {
      if (reducedMotion) return;
      const motion = motionRef.current;
      if (!motion || typeof motion.animate !== 'function') return;
      const reaction = REACTIONS[item.effect] || REACTIONS.bounce;
      motion.style.transformOrigin = `${item.x}% ${item.y}%`;
      motion.getAnimations().forEach((animation) => animation.cancel());
      motion.animate(reaction.frames, {
        duration: reaction.duration,
        easing: reaction.easing,
        fill: 'none',
      });
    },
    [reducedMotion],
  );

  const handleInteraction = useCallback(
    (item) => {
      setTouched((prev) => {
        if (prev.has(item.id)) return prev;
        const next = new Set(prev);
        next.add(item.id);
        return next;
      });

      const place = item.bubble || (item.y > 34 ? 'above' : 'below');
      const bubbleTop =
        place === 'above' ? item.y - item.h / 2 - 1.2 : item.y + item.h / 2 + 1.2;

      if (item.type === 'lights') {
        const nextOn = !lightsOn;
        setLightsOn(nextOn);
        play(nextOn ? item.sound || 'lights' : 'soft');
        const text = nextOn
          ? item.feedback || 'Twinkle, twinkle!'
          : item.feedbackOff || 'Night-night, lights!';
        showFeedback(item, text, bubbleTop, place);
        spawnBurst(item.x, item.y, { count: 12, tone: nextOn ? 'gold' : 'snow' });
        return;
      }

      play(item.sound || 'chime');
      showFeedback(item, item.feedback || 'Hooray!', bubbleTop, place);
      spawnBurst(item.x, item.y, {
        count: item.effect === 'glow' ? 16 : 11,
        tone: item.tone || 'gold',
      });
      runReaction(item);
    },
    [lightsOn, play, runReaction, showFeedback, spawnBurst],
  );

  const handleSnowTap = useCallback(
    (event) => {
      const planeEl = planeRef.current;
      let x = 50;
      let y = 50;
      if (planeEl && (event.clientX || event.clientY)) {
        const rect = planeEl.getBoundingClientRect();
        x = clamp(((event.clientX - rect.left) / rect.width) * 100, 3, 97);
        y = clamp(((event.clientY - rect.top) / rect.height) * 100, 3, 97);
      }
      play('sparkle');
      if (reducedMotion) {
        if (planeEl) {
          feedbackKeyRef.current += 1;
          setFeedback({
            key: feedbackKeyRef.current,
            text: 'Twinkle!',
            left: clamp(x, 15, 85),
            top: clamp(y + 4, 5, 95),
            place: 'below',
          });
          later(() => setFeedback(null), 1600);
        }
        return;
      }
      spawnBurst(x, y, { count: 9, tone: 'snow' });
    },
    [later, play, reducedMotion, spawnBurst],
  );

  const snowCount = scene.snow?.count ?? 16;
  const snowSeed = scene.snow?.seed ?? index + 11;
  const sceneStyle = scene.tint ? { '--scene-tint': scene.tint } : undefined;

  return (
    <section
      ref={sectionRef}
      className={`scene ${index === 0 ? 'scene--opening' : ''} ${
        index === total - 1 ? 'scene--finale' : ''
      } ${visible ? 'is-visible' : ''} ${revealed ? 'is-revealed' : ''}`}
      style={sceneStyle}
      data-scene={index + 1}
      aria-labelledby={`scene-title-${scene.id}`}
    >
      <div className="scene__spread">
        <div className="scene__art" ref={artRef}>
          {plane && (
            <div
              className="art-plane"
              ref={planeRef}
              style={{
                width: `${plane.width}px`,
                height: `${plane.height}px`,
                left: `${plane.left}px`,
                top: `${plane.top}px`,
              }}
            >
              <div className="art-plane__motion" ref={motionRef}>
                <img
                  className="art-plane__img"
                  src={scene.image}
                  alt={scene.alt}
                  width="864"
                  height="1536"
                  loading={eager ? 'eager' : 'lazy'}
                  fetchPriority={eager ? 'high' : 'auto'}
                  decoding="async"
                  draggable="false"
                  onError={() => setImgFailed(true)}
                />
                {imgFailed && (
                  <div className="art-plane__fallback" style={{
                    position: 'absolute',
                    inset: 0,
                    background: 'linear-gradient(180deg, #0a1530 0%, #162c5c 40%, #1f3a6d 70%, #0a1530 100%)',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    justifyContent: 'center',
                    padding: '32px',
                    textAlign: 'center',
                    color: '#fff7e9',
                    zIndex: 3
                  }}>
                    <div style={{ fontSize: '46px', marginBottom: '14px' }}>🎄</div>
                    <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '24px', color: '#f6c453', marginBottom: '10px' }}>
                      {scene.title}
                    </h3>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '17px', maxWidth: '300px', lineHeight: 1.5, opacity: 0.9 }}>
                      {scene.text}
                    </p>
                  </div>
                )}
                <div className="art-plane__tone" aria-hidden="true" />

                <button
                  type="button"
                  className="snow-tap"
                  tabIndex={-1}
                  aria-label="Make sparkles in the snow"
                  onClick={handleSnowTap}
                />

                {scene.lights && (
                  <MagicLights
                    top={scene.lights.top}
                    left={scene.lights.left}
                    right={scene.lights.right}
                    lit={revealed}
                    on={lightsOn}
                  />
                )}

                {scene.interactions.map((item, itemIndex) => (
                  <button
                    key={item.id}
                    type="button"
                    className={`hotspot ${
                      touched.has(item.id) ? 'is-touched' : ''
                    }`}
                    style={{
                      left: `${item.x}%`,
                      top: `${item.y}%`,
                      width: `${item.w}%`,
                      height: `${item.h}%`,
                      '--ring-delay': `${0.7 + itemIndex * 0.45}s`,
                    }}
                    onClick={() => handleInteraction(item)}
                    aria-label={item.label}
                  >
                    <span className="hotspot__ring" aria-hidden="true" />
                  </button>
                ))}

                {feedback && (
                  <div
                    key={feedback.key}
                    className={`talk-bubble talk-bubble--${feedback.place}`}
                    style={{ left: `${feedback.left}%`, top: `${feedback.top}%` }}
                    role="status"
                    aria-live="polite"
                  >
                    <span className="talk-bubble__inner">{feedback.text}</span>
                  </div>
                )}

                {bursts.length > 0 && (
                  <div className="sparkle-layer" aria-hidden="true">
                    {bursts.map((burst) => (
                      <div
                        key={burst.id}
                        className={`sparkle-burst sparkle-burst--${burst.tone}`}
                        style={{ left: `${burst.x}%`, top: `${burst.y}%` }}
                      >
                        {burst.particles.map((particle) => (
                          <span
                            key={particle.id}
                            className="sparkle-burst__particle"
                            style={{
                              '--dx': particle.dx,
                              '--dy': particle.dy,
                              '--size': particle.size,
                              '--delay': particle.delay,
                              '--color': particle.color,
                            }}
                          />
                        ))}
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          )}

          <div className="scene__art-shade" aria-hidden="true" />

          {scene.opening && (
            <div className="scene__story-title">
              <span className="scene__story-kicker">A Christmas story</span>
              <span className="scene__story-name">
                The Little Bear’s <em>Christmas Adventure</em>
              </span>
            </div>
          )}

          <Snowfall count={snowCount} seed={snowSeed} />
        </div>

        <div className="scene__page">
          <div className="caption">
            <span className="caption__kicker" id={`scene-title-${scene.id}`}>
              <span className="caption__number">Scene {scene.number}</span>
              <StarIcon size={11} />
              <span>{scene.title}</span>
            </span>
            <p className="caption__text">{scene.text}</p>
            <span className="caption__ornament" aria-hidden="true">
              <span />
              <StarIcon size={12} />
              <span />
            </span>
          </div>
          <p className="scene__tap-note" aria-hidden="true">
            Tap the picture to play
          </p>
        </div>
      </div>
    </section>
  );
}
