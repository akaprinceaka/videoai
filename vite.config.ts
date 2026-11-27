import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
// Su GitHub Pages il sito vive in /videoai/ (il nome della repo); in sviluppo resta alla radice.
export default defineConfig(({ command }) => ({
  base: command === 'build' ? '/videoai/' : '/',
  plugins: [react()],
}))
