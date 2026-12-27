import { useCallback, useEffect, useRef, useState } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useSound } from '../sound/SoundContext.jsx';
import {
  ChevronLeftIcon,
  HomeIcon,
  ReplayIcon,
  StarIcon,
} from './Icons.jsx';
import SoundToggle from './SoundToggle.jsx';
import StoryProgress from './StoryProgress.jsx';
import StoryScene from './StoryScene.jsx';

export default function StorybookReader({ story }) {
  const sceneEls = useRef([]);
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const reducedMotion = useReducedMotion();
  const { play } = useSound();
  const total = story.scenes.length;

  const registerScene = useCallback((index, el) => {
    sceneEls.current[index] = el;
  }, []);

  useEffect(() => {
    document.body.classList.add('is-reading');
    document.title = `${story.title} · My Little Storybooks`;
    return () => {
      document.body.classList.remove('is-reading');
    };
  }, [story.title]);

  // Track the scene nearest the middle of the viewport and update the
  // reading progress line. All reads are batched inside requestAnimationFrame.
  useEffect(() => {
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight || document.documentElement.clientHeight;
      const center = vh / 2;
      const elements = sceneEls.current;
      let best = 0;
      let bestDistance = Number.POSITIVE_INFINITY;

      for (let i = 0; i < elements.length; i += 1) {
        const el = elements[i];
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        const mid = rect.top + rect.height / 2;
        const distance = Math.abs(mid - center);
        if (distance < bestDistance) {
          bestDistance = distance;
          best = i;
        }
        const shift = Math.max(-1, Math.min(1, (mid - center) / vh));
        el.style.setProperty('--scene-progress', reducedMotion ? '0' : shift.toFixed(3));
      }

      setActiveIndex((prev) => (prev === best ? prev : best));

      const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
      const nextProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
      setProgress((prev) => (Math.abs(prev - nextProgress) > 0.002 ? nextProgress : prev));
    };

    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    window.addEventListener('orientationchange', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.removeEventListener('orientationchange', onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reducedMotion, total]);

  const currentScene = Math.min(total, activeIndex + 1);

  const handleReadAgain = () => {
    play('open');
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  return (
    <div className="reader">
      <StoryProgress progress={progress} current={currentScene} total={total} />

      <header className="reader-chrome">
        <a
          className="chrome-pill chrome-pill--library"
          href="#/"
          onClick={() => play('soft')}
          aria-label="Back to the storybook library"
        >
          <ChevronLeftIcon size={20} />
          <span>Library</span>
        </a>

        <div className="reader-counter" aria-hidden="true">
          <StarIcon size={11} />
          <span>
            {currentScene} <span className="reader-counter__slash">/</span> {total}
          </span>
        </div>

        <SoundToggle compact className="reader-chrome__sound" />
      </header>

      <main className="reader__main">
        <h1 className="sr-only">{story.title}</h1>

        {story.scenes.map((scene, index) => (
          <StoryScene
            key={scene.id}
            scene={scene}
            story={story}
            index={index}
            total={total}
            registerScene={registerScene}
            eager={index < 2}
          />
        ))}

        <section className="story-end" aria-labelledby="story-end-title">
          <div className="story-end__card">
            <span className="story-end__stars" aria-hidden="true">
              <StarIcon size={16} />
              <StarIcon size={28} />
              <StarIcon size={16} />
            </span>
            <p className="story-end__kicker">You finished the story!</p>
            <h2 id="story-end-title">The End</h2>
            <p className="story-end__text">
              {story.endingText ||
                'Thanks for reading with Benny, Ruby, Ollie, Snowball, and Santa.'}
            </p>
            <div className="story-end__actions">
              <button
                type="button"
                className="end-button end-button--primary"
                onClick={handleReadAgain}
              >
                <ReplayIcon size={20} />
                Read it again
              </button>
              <a
                className="end-button end-button--secondary"
                href="#/"
                onClick={() => play('soft')}
              >
                <HomeIcon size={20} />
                Back to library
              </a>
            </div>
            <p className="story-end__note">Made with love for little readers.</p>
          </div>
        </section>
      </main>
    </div>
  );
}
