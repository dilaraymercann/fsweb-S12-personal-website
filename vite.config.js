import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  test: {
    environment: 'jsdom',
    globals: true,
    // Node 25+ ships its own localStorage, which shadows jsdom's
    execArgv: ['--no-experimental-webstorage'],
    setupFiles: './src/setupTests.js',
  },
})
