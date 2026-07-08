import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

// ─────────────────────────────────────────────────────────────────────────
// IMPORTANT — GitHub Pages configuration
// `base` MUST match your repository name so built asset URLs resolve
// correctly when served from https://<user>.github.io/<repo>/
//
// This project is deployed to:
//   https://solutionsnetjlidi-dotcom.github.io/myworld-showcase/
// so base is set to "/myworld-showcase/".
//
// If you fork/rename the repository, update this value (and the
// "homepage" field in package.json if you add one) to match.
// ─────────────────────────────────────────────────────────────────────────
export default defineConfig({
  plugins: [react()],
  base: '/myworld-showcase/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
    rollupOptions: {
      output: {
        manualChunks: {
          three: ['three', '@react-three/fiber', '@react-three/drei'],
          vendor: ['react', 'react-dom', 'react-router-dom'],
          i18n: ['i18next', 'react-i18next', 'i18next-browser-languagedetector'],
          motion: ['framer-motion'],
        },
      },
    },
  },
})
