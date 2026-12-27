import { useRef } from 'react';
import { storyHref } from '../hooks/useHashRoute.js';
import { useReducedMotion } from '../hooks/useReducedMotion.js';
import { useReveal } from '../hooks/useReveal.js';
import { useSound } from '../sound/SoundContext.jsx';
import BookCoverIllustration from './BookCoverIllustration.jsx';
import { ClockIcon, SparkleIcon } from './Icons.jsx';

export default function StorybookCard({ story, index, onComingSoon }) {
  const cardRef = useRef(null);
  const revealRef = useReveal();
  const reducedMotion = useReducedMotion();
  const { play } = useSound();
  const tilt = [-1.4, 1.2, -0.8, 1.4, -1.1][index % 5];
  const available = Boolean(story.available);

  const handleClick = () => {
    const card = cardRef.current;
    if (card && !reducedMotion && typeof card.animate === 'function') {
      card.animate(
        [
          { transform: 'translateY(0) rotate(0deg) scale(1)' },
          { transform: 'translateY(-7px) rotate(-2.2deg) scale(1.035)', offset: 0.45 },
          { transform: 'translateY(0) rotate(1.1deg) scale(0.995)', offset: 0.78 },
          { transform: 'translateY(0) rotate(0deg) scale(1)' },
        ],
        { duration: 620, easing: 'cubic-bezier(.3,1.4,.5,1)' },
      );
    }
    if (available) {
      play('open');
    } else {
      onComingSoon?.(story);
    }
  };

  const label = available
    ? `Open ${story.title}: ${story.fullTitle}. Available now. About ${story.readingTime} minutes.`
    : `${story.title}. Coming soon. ${story.description} Estimated reading time ${story.readingTime} minutes.`;

  const Tag = available ? 'a' : 'button';
  const tagProps = available ? { href: storyHref(story.id) } : { type: 'button' };

  return (
    <li
      ref={revealRef}
      className="shelf__item reveal"
      style={{ '--tilt': `${tilt}deg`, '--stagger': index }}
    >
      <Tag
        {...tagProps}
        className={`book-card ${available ? 'book-card--available' : ''}`.trim()}
        ref={cardRef}
        onClick={handleClick}
        aria-label={label}
      >
        <span className="book-card__cover">
          <BookCoverIllustration storyId={story.id} />
          <span className="book-card__shade" aria-hidden="true" />
          <span
            className={`book-card__status ${
              available ? 'book-card__status--ready' : ''
            }`.trim()}
          >
            <SparkleIcon size={12} />
            {available ? 'Read now' : 'Coming soon'}
          </span>
          <span className="book-card__cover-title">{story.shortTitle}</span>
        </span>
        <span className="book-card__body">
          <span className="book-card__desc">{story.description}</span>
          <span className="book-card__meta">
            <ClockIcon size={15} />
            {story.readingTime} min story
            <span className="book-card__dot" aria-hidden="true" />
            Ages 1–4
          </span>
        </span>
      </Tag>
    </li>
  );
}
