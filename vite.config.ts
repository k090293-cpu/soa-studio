import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    allowedHosts: ['localhost', '.sandbox.novita.ai', '.e2b.dev', '.trycloudflare.com'],
  },
  preview: {
    allowedHosts: ['localhost', '.sandbox.novita.ai', '.e2b.dev', '.trycloudflare.com'],
  },
});
