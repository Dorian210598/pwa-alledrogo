import type { Plugin } from 'vite'

// Workaround: Nuxt 3.17 on Windows incorrectly processes Vite virtual module
// IDs (prefixed with \0) in nuxt:components:imports, causing a path.relative() crash.
const fixNuxtWindowsVirtualModules: Plugin = {
  name: 'fix-nuxt-windows-virtual-modules',
  enforce: 'post',
  configResolved(config) {
    for (const plugin of config.plugins) {
      if (plugin.name === 'nuxt:components:imports' && plugin.transform) {
        const original = typeof plugin.transform === 'function'
          ? plugin.transform
          : (plugin.transform as any).handler
        const patched = function (this: any, code: string, id: string) {
          if (id.startsWith('\0')) return null
          return original.call(this, code, id)
        }
        if (typeof plugin.transform === 'function') {
          plugin.transform = patched
        } else {
          ;(plugin.transform as any).handler = patched
        }
      }
    }
  }
}

export default defineNuxtConfig({
  compatibilityDate: '2024-11-01',
  devtools: { enabled: true },

  modules: [
    '@vite-pwa/nuxt'
  ],

  vite: {
    plugins: [
      fixNuxtWindowsVirtualModules,
    ],
    build: {
      sourcemap: false,
    }
  },

  postcss: {
    plugins: {
      '@tailwindcss/postcss': {}
    }
  },


  app: {
    head: {
      title: 'Allegro - Najlepsze ceny i oferty online',
      htmlAttrs: { lang: 'pl' },
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        { name: 'description', content: 'Allegro - kup i sprzedaj online. Miliony ofert, szybka dostawa i bezpieczne zakupy.' },
        { name: 'theme-color', content: '#FF5A00' }
      ],
      link: [
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
        { rel: 'apple-touch-icon', href: '/icons/icon-192.png' },
        { rel: 'manifest', href: '/manifest.webmanifest' },
        {
          rel: 'stylesheet',
          href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap'
        }
      ]
    }
  },

  pwa: {
    registerType: 'autoUpdate',
    manifest: {
      name: 'Allegro',
      short_name: 'Allegro',
      description: 'Allegro - kup i sprzedaj online',
      lang: 'pl',
      theme_color: '#FF5A00',
      background_color: '#FFFFFF',
      display: 'standalone',
      start_url: '/',
      scope: '/',
      icons: [
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any' },
        { src: '/icons/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'maskable' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any' },
        { src: '/icons/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }
      ]
    },
    workbox: {
      navigateFallback: '/',
      globPatterns: ['**/*.{js,css,html,png,svg,ico}']
    },
    client: {
      installPrompt: 'pwa-install-prompt'
    },
    devOptions: {
      enabled: false
    }
  }
})
