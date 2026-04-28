import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",   // ✅ THIS FIXES YOUR ISSUE
    globals: true,
    setupFiles: "./src/tests/setupTests.js"
  },
})
