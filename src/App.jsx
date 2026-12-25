import { useEffect } from 'react';
import StorybookLibrary from './components/StorybookLibrary.jsx';
import StorybookReader from './components/StorybookReader.jsx';
import { getStoryById, storyRegistry } from './data/storyRegistry.js';
import { christmasStoryData } from './stories/christmas/story.js';
import { useHashRoute } from './hooks/useHashRoute.js';
import { SoundProvider } from './sound/SoundContext.jsx';

export default function App() {
  const route = useHashRoute();
  const requestedStory = route.name === 'story' ? getStoryById(route.storyId) : null;
  const activeStory = requestedStory?.available ? { ...requestedStory, ...christmasStoryData } : null;

  // A refreshed deep link, unknown title, or coming-soon URL always lands
  // safely on the library instead of a 404 page.
  useEffect(() => {
    if (route.name === 'story' && !activeStory) {
      const { pathname, search } = window.location;
      window.history.replaceState(null, '', `${pathname}${search}#/`);
    }
  }, [route, activeStory]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (!activeStory) {
      document.title = 'My Little Storybooks';
    }
  }, [route.name, route.storyId, activeStory]);

  return (
    <SoundProvider>
      {activeStory ? (
        <StorybookReader story={activeStory} />
      ) : (
        <StorybookLibrary stories={storyRegistry} />
      )}
    </SoundProvider>
  );
}
