import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'
import tailwindcss from '@tailwindcss/vite'

const env = process.env.VITE_API_URL
const pre = process.env.VITE_API_PRESENTACION

// https://vite.dev/config/
export default defineConfig({
  base: '/bitapace/presentacion/',
  server: {
    proxy: {
      '/api': {
        // Prefijo para solicitudes de API
        // Debes colocar la URL de tu backend aqui
        target: env,
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, ''),
        secure: false,
      },
    },
  },
  plugins: [vue(), vueDevTools(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
