import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/fraunces/wght.css';
import '@fontsource-variable/fraunces/wght-italic.css';
import '@fontsource-variable/nunito/index.css';
import './styles/global.css';
import './styles/library.css';
import './styles/reader.css';
import App from './App.jsx';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
);

// Optional PWA support: the library can be added to an iPhone Home Screen and
// previously loaded stories keep working offline. Registration only happens in
// production builds, and the scope follows the /storybooks/ base path.
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    const swUrl = `${import.meta.env.BASE_URL}sw.js`;
    navigator.serviceWorker.register(swUrl, { scope: import.meta.env.BASE_URL }).catch(() => {
      // Offline support is a progressive enhancement; ignore registration errors.
    });
  });
}
