import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { storyHref } from '../hooks/useHashRoute.js';
import { useReveal } from '../hooks/useReveal.js';
import { useSound } from '../sound/SoundContext.jsx';
import BookCoverIllustration from './BookCoverIllustration.jsx';
import {
  ArrowRightIcon,
  ClockIcon,
  HeartIcon,
  SparkleIcon,
  StarIcon,
} from './Icons.jsx';
import SoundToggle from './SoundToggle.jsx';
import StorybookCard from './StorybookCard.jsx';

function seededRandom(seed) {
  let value = seed;
  return () => {
    value = (value * 16807) % 2147483647;
    return (value - 1) / 2147483646;
  };
}

function LibraryBackdrop() {
  const stars = useMemo(() => {
    const random = seededRandom(20261225);
    return Array.from({ length: 46 }, (_, i) => ({
      id: i,
      left: `${(random() * 100).toFixed(2)}%`,
      top: `${(random() * 68).toFixed(2)}%`,
      size: `${(1.4 + random() * 2.8).toFixed(2)}px`,
      opacity: (0.3 + random() * 0.55).toFixed(2),
      duration: `${(2.8 + random() * 4.2).toFixed(2)}s`,
      delay: `${(-random() * 6).toFixed(2)}s`,
      gold: random() > 0.68,
    }));
  }, []);

  return (
    <div className="library-backdrop" aria-hidden="true">
      <div className="library-backdrop__glow library-backdrop__glow--one" />
      <div className="library-backdrop__glow library-backdrop__glow--two" />
      <div className="library-backdrop__stars">
        {stars.map((star) => (
          <span
            key={star.id}
            className={`library-star ${star.gold ? 'library-star--gold' : ''}`}
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              '--star-opacity': star.opacity,
              '--twinkle-duration': star.duration,
              '--twinkle-delay': star.delay,
            }}
          />
        ))}
      </div>
      <svg
        className="library-backdrop__hills"
        viewBox="0 0 1440 430"
        preserveAspectRatio="none"
        focusable="false"
      >
        <defs>
          <linearGradient id="hillBack" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d3365" />
            <stop offset="100%" stopColor="#0d1b3f" />
          </linearGradient>
          <linearGradient id="hillMid" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#152a56" />
            <stop offset="100%" stopColor="#0a1533" />
          </linearGradient>
          <linearGradient id="hillFront" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0d1c42" />
            <stop offset="100%" stopColor="#071027" />
          </linearGradient>
        </defs>
        <path
          d="M0 210 C 150 140, 270 160, 420 205 C 590 255, 690 120, 880 155 C 1040 185, 1150 260, 1300 205 C 1360 182, 1410 178, 1440 190 L 1440 430 L 0 430 Z"
          fill="url(#hillBack)"
        />
        <path
          d="M0 285 C 170 230, 320 270, 500 300 C 680 330, 800 225, 990 250 C 1180 275, 1280 335, 1440 290 L 1440 430 L 0 430 Z"
          fill="url(#hillMid)"
        />
        <g fill="#0c193b" opacity=".9">
          <path d="M196 304 l 22 -68 l 22 68 z M208 264 l 10 -34 l 10 34 z" />
          <path d="M1130 292 l 26 -80 l 26 80 z M1144 246 l 12 -38 l 12 38 z" />
          <path d="M1188 318 l 18 -56 l 18 56 z" />
          <path d="M352 322 l 17 -52 l 17 52 z" />
        </g>
        <g>
          <rect x="628" y="268" width="54" height="42" rx="4" fill="#182b55" />
          <path d="M618 270 L 655 238 L 692 270 Z" fill="#f4e7d0" opacity=".85" />
          <rect x="668" y="248" width="10" height="22" fill="#182b55" />
          <rect x="646" y="284" width="13" height="15" rx="2" fill="#ffd47a" />
          <rect x="670" y="282" width="10" height="12" rx="2" fill="#ffd47a" opacity=".75" />
        </g>
        <path
          d="M0 350 C 220 300, 380 340, 570 365 C 760 390, 920 305, 1120 335 C 1250 355, 1340 380, 1440 355 L 1440 430 L 0 430 Z"
          fill="url(#hillFront)"
        />
      </svg>
    </div>
  );
}

function FeaturedBook({ story }) {
  const ref = useReveal();
  const { play } = useSound();

  const handleOpen = () => {
    play('open');
  };

  return (
    <div className="spotlight__inner reveal" ref={ref}>
      <div className="spotlight__kicker">
        <span className="spotlight__kicker-line" aria-hidden="true" />
        <SparkleIcon size={15} />
        <span>A story to share tonight</span>
        <span className="spotlight__kicker-line" aria-hidden="true" />
      </div>

      <a
        className="featured-book"
        href={storyHref(story.id)}
        onClick={handleOpen}
        aria-label={`Open ${story.title}: ${story.fullTitle}. Available now. About ${story.readingTime} minutes.`}
      >
        <span className="featured-book__halo" aria-hidden="true" />
        <span className="featured-book__stars" aria-hidden="true">
          <SparkleIcon className="featured-book__twinkle featured-book__twinkle--one" size={24} />
          <StarIcon className="featured-book__twinkle featured-book__twinkle--two" size={16} />
          <SparkleIcon className="featured-book__twinkle featured-book__twinkle--three" size={14} />
          <StarIcon className="featured-book__twinkle featured-book__twinkle--four" size={12} />
        </span>

        <span className="featured-book__cover">
          <BookCoverIllustration storyId={story.id} />
          <span className="featured-book__shade" aria-hidden="true" />
          <span className="featured-book__ribbon" aria-hidden="true" />
          <span className="featured-book__status">
            <StarIcon size={13} />
            Available now
          </span>
          <span className="featured-book__time">
            <ClockIcon size={14} />
            {story.readingTime} min
          </span>
          <span className="featured-book__cover-text">
            <span className="featured-book__series">
              {story.series || 'A Benny & Friends story'}
            </span>
            <span className="featured-book__title" id="featured-story-title">
              {story.shortTitle}
            </span>
          </span>
        </span>

        <span className="featured-book__info">
          <span className="featured-book__full-title">{story.fullTitle}</span>
          <span className="featured-book__desc">{story.description}</span>
          <span className="featured-book__meta">
            <span>
              <ClockIcon size={16} />
              {story.readingTime} min read
            </span>
            <span className="featured-book__dot" aria-hidden="true" />
            <span>{story.sceneCount} scenes</span>
            <span className="featured-book__dot" aria-hidden="true" />
            <span>Ages 1–4</span>
          </span>
          <span className="featured-book__cta">
            <span>Open storybook</span>
            <span className="featured-book__cta-icon" aria-hidden="true">
              <ArrowRightIcon size={20} />
            </span>
          </span>
        </span>
      </a>
    </div>
  );
}

export default function StorybookLibrary({ stories }) {
  const { play } = useSound();
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);

  const featured = useMemo(
    () => stories.find((story) => story.available) ?? stories[0],
    [stories],
  );
  const moreStories = useMemo(
    () => stories.filter((story) => story.id !== featured.id),
    [stories, featured],
  );
  const hasMoreAvailable = moreStories.some((story) => story.available);

  const handleComingSoon = useCallback(
    (story) => {
      play('magic');
      window.clearTimeout(toastTimer.current);
      setToast({ id: Date.now(), title: story.shortTitle });
      toastTimer.current = window.setTimeout(() => setToast(null), 2800);
    },
    [play],
  );

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const shelfHeaderRef = useReveal();

  return (
    <div className="library">
      <LibraryBackdrop />

      <header className="library-header">
        <div className="library-header__row">
          <p className="library-header__eyebrow">
            <SparkleIcon size={13} />
            <span>A little library of adventures</span>
          </p>
          <SoundToggle className="library-header__sound" />
        </div>
        <h1 className="library-title">
          <span>My Little</span> <em>Storybooks</em>
        </h1>
        <p className="library-subtitle">Little stories. Big adventures.</p>
        <div className="library-header__flourish" aria-hidden="true">
          <span />
          <StarIcon size={12} />
          <span />
        </div>
      </header>

      <main className="library-main">
        <section className="spotlight" aria-labelledby="featured-story-title">
          <FeaturedBook story={featured} />
        </section>

        <section className="shelf" aria-labelledby="shelf-title">
          <div className="shelf__heading reveal" ref={shelfHeaderRef}>
            <span className="shelf__ornament" aria-hidden="true">
              <StarIcon size={13} />
            </span>
            <h2 id="shelf-title">
              {hasMoreAvailable ? 'More stories to explore' : 'More storybooks on the way'}
            </h2>
            <p>
              {hasMoreAvailable
                ? 'Open another adventure, or peek at what is coming soon.'
                : 'New adventures are being lovingly illustrated.'}
            </p>
          </div>
          <ul className="shelf__grid">
            {moreStories.map((story, index) => (
              <StorybookCard
                key={story.id}
                story={story}
                index={index}
                onComingSoon={handleComingSoon}
              />
            ))}
          </ul>
        </section>

        <footer className="library-footer">
          <HeartIcon size={15} />
          <span>Made for little hands, cozy cuddles, and big imaginations.</span>
        </footer>
      </main>

      <div
        className={`soon-toast ${toast ? 'is-visible' : ''}`}
        role="status"
        aria-live="polite"
      >
        {toast && (
          <span className="soon-toast__inner" key={toast.id}>
            <span className="soon-toast__icon" aria-hidden="true">
              <SparkleIcon size={17} />
            </span>
            <span>
              <strong>{toast.title}</strong> is still being illustrated. Coming soon!
            </span>
          </span>
        )}
      </div>
    </div>
  );
}
