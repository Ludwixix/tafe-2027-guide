import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  base: '/tafe-2027-guide/',
  plugins: [react()],
  server: {
    port: 5173,
    strictPort: false,
  },
});
