import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Relative base so the built site works from GitHub Pages sub-paths.
// Output goes to docs/ on main (per deployment preference — no gh-pages branch).
export default defineConfig({
  plugins: [react()],
  base: './',
  build: { outDir: 'docs', emptyOutDir: true },
})
