import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// During development, any request to /api is forwarded to the Express server.
// This means the React code can call fetch('/api/expenses') with no CORS setup.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': 'http://localhost:5000',
    },
  },
});
