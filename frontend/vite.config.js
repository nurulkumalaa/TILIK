import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';
import { VitePWA } from 'vite-plugin-pwa';

export default defineConfig({
  // Font kecil tidak disisipkan sebagai data:, karena diblokir oleh aturan di vercel.json.
  build: { assetsInlineLimit: 0 },
  plugins: [
    react(),
    tailwindcss(),
    VitePWA({
      // Versi baru terpasang sendiri dan dipakai saat halaman dibuka lagi.
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      workbox: {
        globPatterns: ['**/*.{js,css,html,svg,png,woff2}'],
      },
      manifest: {
        id: '/',
        name: 'TILIK',
        short_name: 'TILIK',
        description: 'Tes Identifikasi Lewat Indikator Kertas',
        lang: 'id',
        start_url: '/',
        scope: '/',
        display: 'standalone',
        theme_color: '#FEF3C7',
        background_color: '#FBFAF5',
        icons: [
          {
            src: '/ikon-192.png',
            sizes: '192x192',
            type: 'image/png',
          },
          {
            src: '/ikon-512.png',
            sizes: '512x512',
            type: 'image/png',
          },
          {
            src: '/ikon-maskable-512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'maskable',
          },
        ],
      },
    }),
  ],
});
