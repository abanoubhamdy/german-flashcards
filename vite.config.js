import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// The repo is served from https://<user>.github.io/german-flashcards/,
// so every asset URL needs that prefix. Vite handles it from `base`.
export default defineConfig({
  base: '/german-flashcards/',
  plugins: [react()],
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: './src/test-setup.js',
    css: false,
  },
})
