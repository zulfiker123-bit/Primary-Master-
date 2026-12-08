import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig, type Plugin } from 'vite';
import { VitePWA } from 'vite-plugin-pwa';

const ROOT_DIR = import.meta.dirname ?? path.dirname(fileURLToPath(import.meta.url));
const APP_VERSION = '4.1.5';
const BUILD_ID = `${APP_VERSION}-${Date.now().toString(36)}`;

function emitVersionJsonPlugin(): Plugin {
  const versionPayload = JSON.stringify(
    {
      version: APP_VERSION,
      buildId: BUILD_ID,
      builtAt: new Date().toISOString(),
    },
    null,
    2
  );

  return {
    name: 'emit-version-json',
    configureServer(server) {
      server.middlewares.use('/version.json', (_req, res) => {
        res.setHeader('Content-Type', 'application/json; charset=utf-8');
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
        res.end(versionPayload);
      });
    },
    closeBundle() {
      const distDir = path.resolve(ROOT_DIR, 'dist');
      if (fs.existsSync(distDir)) {
        fs.writeFileSync(path.join(distDir, 'version.json'), versionPayload, 'utf-8');
        const distUploadDir = path.join(distDir, 'assets', 'aistudio');
        if (fs.existsSync(distUploadDir)) {
          for (const entry of fs.readdirSync(distUploadDir)) {
            const lower = entry.toLowerCase();
            if (lower.endsWith('.pdf') || lower.startsWith('screenshot_')) {
              fs.rmSync(path.join(distUploadDir, entry), { force: true });
            }
          }
        }
      }
    },
  };
}

function safePwaDevEntryPlugin(): Plugin {
  return {
    name: 'safe-pwa-dev-entry',
    apply: 'serve',
    enforce: 'pre',
    transform(code, id) {
      if (!id.includes('@vite-plugin-pwa/pwa-entry-point-loaded')) {
        return null;
      }
      // In Vite 8, HMRClient.send() rejects asynchronously with SendBeforeConnectError
      // when HMR is disabled (DISABLE_HMR=true) or before WS connects.
      return code.replace(
        /function registerDevSW\(\) \{[\s\S]*?\n\}/,
        `function registerDevSW() {
  if (!import.meta.hot) return;
  let sent = false;
  const sendDevReady = () => {
    if (sent) return;
    sent = true;
    try {
      import.meta.hot?.send('vite-pwa-plugin:dev-ready');
    } catch {
      // Ignore if HMR transport is unavailable
    }
  };
  import.meta.hot.on('vite:ws:connect', sendDevReady);
}`
      );
    },
  };
}

export default defineConfig(() => {
  return {
    define: {
      __APP_VERSION__: JSON.stringify(APP_VERSION),
      __APP_BUILD_ID__: JSON.stringify(BUILD_ID),
    },
    plugins: [
      react(),
      tailwindcss(),
      emitVersionJsonPlugin(),
      safePwaDevEntryPlugin(),
      VitePWA({
        registerType: 'autoUpdate',
        useCredentials: true,
        includeAssets: [
          'icon.svg',
          'favicon.png',
          'apple-touch-icon.png',
          'pwa-192x192.png',
          'pwa-512x512.png',
          'pwa-maskable-512x512.png',
        ],
        manifest: {
          id: '/',
          name: 'প্রাইমারি মাস্টার',
          short_name: 'প্রাইমারি',
          description:
            'প্রাইমারি মাস্টার — অফলাইন ও ক্লাউড-সিঙ্কড প্রাথমিক শিক্ষক সহায়িকা: পাঠ পরিকল্পনা, প্রশ্ন-উত্তর, মাসকাবারি (M.R), মূল্যায়ন রেকর্ড, আবেদন, সনদ ও শিক্ষার্থীর তথ্য।',
          theme_color: '#0F2922',
          background_color: '#F6F7F4',
          display: 'standalone',
          orientation: 'portrait-primary',
          start_url: '/',
          scope: '/',
          lang: 'bn',
          icons: [
            {
              src: '/pwa-192x192.png',
              sizes: '192x192',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'any',
            },
            {
              src: '/pwa-maskable-512x512.png',
              sizes: '512x512',
              type: 'image/png',
              purpose: 'maskable',
            },
          ],
        },
        workbox: {
          globPatterns: ['**/*.{js,css,html,ico,png,jpg,jpeg,svg,woff,woff2}'],
          globIgnores: ['**/version.json', '**/assets/aistudio/**'],
          maximumFileSizeToCacheInBytes: 5 * 1024 * 1024,
          navigateFallback: '/index.html',
          navigateFallbackDenylist: [/^\/__\/auth/, /^\/__\/firebase/, /^\/api\//],
          cleanupOutdatedCaches: true,
          clientsClaim: true,
          skipWaiting: true,
          runtimeCaching: [
            {
              urlPattern: /\/version\.json(\?.*)?$/i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /^https:\/\/(identitytoolkit\.googleapis\.com|securetoken\.googleapis\.com|apis\.google\.com|accounts\.google\.com)\/.*/i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /^https:\/\/[^/]+\.firebaseapp\.com\/__\/.*/i,
              handler: 'NetworkOnly',
            },
            {
              urlPattern: /^https:\/\/fonts\.googleapis\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'google-fonts-cache',
                expiration: {
                  maxEntries: 15,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
            {
              urlPattern: /^https:\/\/fonts\.gstatic\.com\/.*/i,
              handler: 'CacheFirst',
              options: {
                cacheName: 'gstatic-fonts-cache',
                expiration: {
                  maxEntries: 20,
                  maxAgeSeconds: 60 * 60 * 24 * 365,
                },
                cacheableResponse: {
                  statuses: [0, 200],
                },
              },
            },
          ],
        },
        devOptions: {
          enabled: true,
          type: 'classic',
        },
      }),
    ],
    build: {
      outDir: 'dist',
      emptyOutDir: true,
      chunkSizeWarningLimit: 3000,
      rolldownOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (id.includes('/firebase/') || id.includes('/@firebase/')) {
                return 'vendor-firebase';
              }
              if (id.includes('/react/') || id.includes('/react-dom/')) {
                return 'vendor-react';
              }
              if (id.includes('/lucide-react/') || id.includes('/motion/')) {
                return 'vendor-ui';
              }
            }
            if (
              id.includes('/src/data/annualPlans') ||
              id.includes('/src/data/annualLessonPlans') ||
              id.includes('/src/data/sessionLessonPlans') ||
              id.includes('/src/data/dateWiseAnnualPlans')
            ) {
              return 'data-lesson-plans';
            }
            if (
              id.includes('/src/data/questionBank') ||
              id.includes('/src/data/richQuestionBank')
            ) {
              return 'data-question-bank';
            }
            return undefined;
          },
        },
      },
    },
    resolve: {
      alias: {
        '@': path.resolve(ROOT_DIR, '.'),
      },
    },
    server: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
    preview: {
      host: '0.0.0.0',
      port: 3000,
      allowedHosts: true as const,
    },
  };
});
