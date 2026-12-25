import { useEffect, useState } from 'react';

export function parseHash(hash = '') {
  const clean = hash.replace(/^#\/?/, '').split('?')[0];
  const parts = clean.split('/').filter(Boolean);
  if (parts[0] === 'story' && parts[1]) {
    return { name: 'story', storyId: decodeURIComponent(parts[1]) };
  }
  return { name: 'library' };
}

export function storyHref(storyId) {
  return `#/story/${encodeURIComponent(storyId)}`;
}

export function libraryHref() {
  return '#/';
}

/**
 * Hash-based routing keeps every page refresh safe on GitHub Pages:
 * the server only ever sees /storybooks/, while the story lives after the #.
 */
export function useHashRoute() {
  const [route, setRoute] = useState(() => parseHash(window.location.hash));

  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener('hashchange', onChange);
    return () => window.removeEventListener('hashchange', onChange);
  }, []);

  return route;
}
