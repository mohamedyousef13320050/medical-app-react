import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // Locally "/"; GitHub Pages build sets VITE_BASE_PATH=/medical-app-react/
  base: process.env.VITE_BASE_PATH || "/",
})
