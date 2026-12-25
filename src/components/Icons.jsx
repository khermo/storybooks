/**
 * Small, hand-drawn interface icons. Illustrations are separate assets;
 * these icons are only used for buttons, badges, and small ornaments.
 */

function Svg({ children, size = 24, className = '', strokeWidth = 1.9, filled = false, ...rest }) {
  return (
    <svg
      className={className}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill={filled ? 'currentColor' : 'none'}
      stroke={filled ? 'none' : 'currentColor'}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...rest}
    >
      {children}
    </svg>
  );
}

export function SparkleIcon(props) {
  return (
    <Svg {...props} filled>
      <path d="M12 1.8c.5 5.4 2.6 7.6 8 8.2-5.4.6-7.5 2.8-8 8.2-.5-5.4-2.6-7.6-8-8.2 5.4-.6 7.5-2.8 8-8.2Z" />
      <path d="M19.2 15.2c.2 2.1 1.1 3 3.2 3.2-2.1.2-3 1.1-3.2 3.2-.2-2.1-1.1-3-3.2-3.2 2.1-.2 3-1.1 3.2-3.2Z" opacity=".7" />
    </Svg>
  );
}

export function StarIcon(props) {
  return (
    <Svg {...props} filled strokeWidth={1.4}>
      <path d="M12 2.4c.7 0 1.3.4 1.6 1l2.2 4.5 4.9.7c1.4.2 1.9 1.9.9 2.9l-3.5 3.5.8 4.9c.2 1.4-1.2 2.4-2.4 1.8L12 19.4l-4.4 2.3c-1.3.7-2.7-.4-2.4-1.8l.8-4.9-3.5-3.5c-1-1-.5-2.7.9-2.9l4.9-.7 2.2-4.5c.3-.6.8-1 1.5-1Z" />
    </Svg>
  );
}

export function ClockIcon(props) {
  return (
    <Svg {...props}>
      <circle cx="12" cy="12" r="8.6" />
      <path d="M12 7.6v4.8l3.1 1.9" />
    </Svg>
  );
}

export function ArrowRightIcon(props) {
  return (
    <Svg {...props} strokeWidth={2.2}>
      <path d="M4.5 12h14" />
      <path d="m13 6.5 5.5 5.5L13 17.5" />
    </Svg>
  );
}

export function ChevronLeftIcon(props) {
  return (
    <Svg {...props} strokeWidth={2.4}>
      <path d="M14.5 5.5 8 12l6.5 6.5" />
    </Svg>
  );
}

export function SoundOnIcon(props) {
  return (
    <Svg {...props} strokeWidth={2}>
      <path d="M4 9.6v4.8h3.3l4.4 3.7V5.9L7.3 9.6H4Z" fill="currentColor" stroke="currentColor" />
      <path d="M15.1 9.2a4 4 0 0 1 0 5.6" />
      <path d="M17.7 6.6a7.7 7.7 0 0 1 0 10.8" />
    </Svg>
  );
}

export function SoundOffIcon(props) {
  return (
    <Svg {...props} strokeWidth={2}>
      <path d="M4 9.6v4.8h3.3l4.4 3.7V5.9L7.3 9.6H4Z" fill="currentColor" stroke="currentColor" />
      <path d="m15.6 9.4 5 5.2" />
      <path d="m20.6 9.4-5 5.2" />
    </Svg>
  );
}

export function ReplayIcon(props) {
  return (
    <Svg {...props} strokeWidth={2.2}>
      <path d="M4.2 12a7.8 7.8 0 1 0 2.5-5.7" />
      <path d="M4 4.6v4.9h4.9" />
    </Svg>
  );
}

export function HomeIcon(props) {
  return (
    <Svg {...props} strokeWidth={2}>
      <path d="M4 11.2 12 4.5l8 6.7" />
      <path d="M6.4 9.8v9.1h11.2v-9.1" />
      <path d="M10.1 18.9v-4.6h3.8v4.6" />
    </Svg>
  );
}

export function HeartIcon(props) {
  return (
    <Svg {...props} filled>
      <path d="M12 20.4c-.3 0-.6-.1-.8-.3C7 16.7 3.5 14 3.5 9.7 3.5 6.9 5.7 5 8.2 5c1.6 0 3 .8 3.8 2 .8-1.2 2.2-2 3.8-2 2.5 0 4.7 1.9 4.7 4.7 0 4.3-3.5 7-7.7 10.4-.2.2-.5.3-.8.3Z" />
    </Svg>
  );
}

export function CloseIcon(props) {
  return (
    <Svg {...props} strokeWidth={2.4}>
      <path d="m6.5 6.5 11 11" />
      <path d="m17.5 6.5-11 11" />
    </Svg>
  );
}
