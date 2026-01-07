import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    outDir: 'dist',  // Output directory for build
  },
  server: {
    // Adding this will allow to fallback to index.html for all routes
    historyApiFallback: true,
  },
});
