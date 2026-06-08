import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: '/prepa-belle-ile/',
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['apple-touch-icon.png'],
      manifest: {
        name: 'Prépa GR340 · Belle-Île',
        short_name: 'Prépa GR340',
        description: 'Mon suivi d’entraînement — tour de Belle-Île, été 2026',
        lang: 'fr',
        start_url: '/prepa-belle-ile/',
        scope: '/prepa-belle-ile/',
        display: 'standalone',
        background_color: '#0c1115',
        theme_color: '#0c1115',
        orientation: 'portrait',
        icons: [
          { src: '/prepa-belle-ile/pwa-192x192.png', sizes: '192x192', type: 'image/png' },
          { src: '/prepa-belle-ile/pwa-512x512.png', sizes: '512x512', type: 'image/png' },
          { src: '/prepa-belle-ile/pwa-512x512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,png,svg,woff2}'],
        runtimeCaching: [
          {
            urlPattern: ({ url }) => url.host.includes('tile.openstreetmap.org'),
            handler: 'CacheFirst',
            options: {
              cacheName: 'osm-tiles',
              expiration: { maxEntries: 1000, maxAgeSeconds: 60 * 60 * 24 * 60 },
            },
          },
        ],
      },
    }),
  ],
})
