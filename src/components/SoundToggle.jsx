import { useSound } from '../sound/SoundContext.jsx';
import { SoundOnIcon, SoundOffIcon } from './Icons.jsx';

export default function SoundToggle({ compact = false, className = '' }) {
  const { enabled, toggle } = useSound();
  const label = enabled ? 'Sound effects on. Tap to mute.' : 'Sound effects off. Tap to turn on.';

  return (
    <button
      type="button"
      className={`sound-toggle ${compact ? 'sound-toggle--compact' : ''} ${className}`.trim()}
      onClick={toggle}
      aria-pressed={enabled}
      aria-label={label}
      title={label}
    >
      {enabled ? <SoundOnIcon size={compact ? 24 : 22} /> : <SoundOffIcon size={compact ? 24 : 22} />}
      {!compact && <span className="sound-toggle__label">{enabled ? 'Sound on' : 'Sound off'}</span>}
    </button>
  );
}
