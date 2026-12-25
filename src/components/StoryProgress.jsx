/**
 * Slim, fixed progress line and an accessible progressbar for the story.
 */
export default function StoryProgress({ progress = 0, current = 1, total = 1 }) {
  const clamped = Math.max(0, Math.min(1, progress));
  return (
    <>
      <div className="story-progress" aria-hidden="true">
        <span className="story-progress__bar" style={{ transform: `scaleX(${clamped})` }} />
      </div>
      <div
        className="sr-only"
        role="progressbar"
        aria-label="Story progress"
        aria-valuemin={1}
        aria-valuemax={total}
        aria-valuenow={current}
        aria-valuetext={`Scene ${current} of ${total}`}
      />
    </>
  );
}
