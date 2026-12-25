import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// The site is served from GitHub Pages at https://khermo.github.io/storybooks/.
// Keeping the base path in one place makes local preview match production.
export default defineConfig({
  plugins: [react()],
  base: '/storybooks/',
  build: {
    target: 'es2020',
    cssCodeSplit: true,
    assetsInlineLimit: 2048,
  },
});
