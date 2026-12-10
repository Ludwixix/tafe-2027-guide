import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative asset URLs, not '/tafe-2027-guide/'. A local-first field guide gets
  // opened from a phone's Files app and from whatever sub-path a host serves, and
  // an absolute base silently 404s every asset in both cases (blank page).
  // './' still resolves correctly on GitHub Pages at /tafe-2027-guide/ because the
  // refs are relative to index.html itself.
  base: './',
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
