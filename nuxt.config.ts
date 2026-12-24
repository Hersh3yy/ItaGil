import tailwindcss from '@tailwindcss/vite'

// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  css: ['~/assets/main.css'],

  // Tailwind 4 runs as a Vite plugin (no PostCSS config needed).
  vite: {
      plugins: [tailwindcss()],
  },

  app: {
      head: {
          title: 'Itamar Gilboa, artist in Amsterdam',
          link: [
              { rel: 'icon', type: 'image/png', href: '/IG.png' },
              // The site font, loaded from the head (not a CSS @import chain) and
              // swapped in when ready, so text shows straight away.
              { rel: 'preconnect', href: 'https://fonts.googleapis.com' },
              { rel: 'preconnect', href: 'https://fonts.gstatic.com', crossorigin: '' },
              { rel: 'stylesheet', href: 'https://fonts.googleapis.com/css2?family=Carrois+Gothic&display=swap' }
          ],
          htmlAttrs: {
              lang: 'en'
          },
          meta: [
              {
                  name: 'description',
                  content: 'Itamar Gilboa is an artist in Amsterdam whose installations move between art, technology, science and environmental research.'
              },
              {
                  name: 'keywords',
                  content: 'amsterdam, art'
              }
          ],
          script: [
              {
                  src: 'https://cloud.umami.is/script.js',
                  'data-website-id': '401efe1a-859a-47ba-9b5c-0f62dbae4bb6',
                  defer: true
              }
          ]
      }
  },

  // Atomic folders (atoms / molecules / organisms) are for us; component names stay flat.
  components: [{ path: '~/components', pathPrefix: false }],

  modules: [
      '@nuxt/eslint',
      '@nuxt/image'
  ],

  // Artwork is served resized and as WebP: through Netlify Image CDN when built
  // on Netlify, through the built-in IPX locally. Only these hosts are allowed.
  image: {
      // Strapi-era images (bengijzel.ams3...) and images uploaded through VAMS
      // (ams3.digitaloceanspaces.com/bengijzel/...). Add VAMS-rust's storage
      // host here when uploads move there.
      domains: ['bengijzel.ams3.digitaloceanspaces.com', 'ams3.digitaloceanspaces.com'],
      presets: {
          artwork: { modifiers: { format: 'webp', quality: 80 } }
      }
  },

  runtimeConfig: {
      // Private keys (only available on server-side)
      resendApiKey: process.env.RESEND_API_KEY,
      resendFromEmail: process.env.RESEND_FROM_EMAIL || 'gilboaitamar@gmail.com',
      resendToEmail: process.env.RESEND_TO_EMAIL || 'gilboaitamar@gmail.com',
      // Content comes from VAMS through server/api/cms, so the key stays server-side.
      cmsBaseUrl: process.env.NUXT_CMS_BASE_URL || 'https://app.use-vams.me',
      // Left empty on purpose: Nuxt fills it from NUXT_CMS_API_KEY when the server runs.
      // Read here, the key would end up in the built files and Netlify's secret scan stops the build.
      cmsApiKey: '',
      // Public keys (exposed to client-side)
      public: {
          // Canonical links, Open Graph addresses and the sitemap use this.
          siteUrl: process.env.NUXT_PUBLIC_SITE_URL || 'https://itamargilboa.com'
      }
  },

  compatibilityDate: '2025-09-27'
})