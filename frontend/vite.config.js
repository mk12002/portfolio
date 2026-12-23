import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
      '@assets': path.resolve(__dirname, './public/assets')
    }
  },
  server: {
    host: '0.0.0.0',
    port: 5000,
    allowedHosts: true
  },
  esbuild: {
    drop: ['console', 'debugger'], // Remove console logs in production
  },
  build: {
    minify: 'esbuild',
    manifest: true, // read by scripts/prerender.mjs for preload hints, then removed
    rollupOptions: {
      output: {
        manualChunks: {
          'react-vendor': ['react', 'react-dom', 'react-router-dom'],
          'animation-vendor': ['framer-motion'],
        },
      },
    },
    chunkSizeWarningLimit: 1000,
  },
  optimizeDeps: {
    include: ['react', 'react-dom', 'framer-motion'],
  },
})
