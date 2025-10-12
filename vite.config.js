
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Automatically set the correct base for GitHub Project Pages builds.
// The workflow provides BASE="/${{ github.event.repository.name }}/".
// For local dev or user/org pages, BASE can be '/'.
const BASE = process.env.BASE || '/clientPortfolio/'

export default defineConfig({
  plugins: [react()],
  base: BASE,
})
