import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

export default defineConfig({
  plugins: [react()],
 base: '/muse-oracle/',export default defineConfig({
  plugins: [react()],
  base: '/muse-oracle/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
})
