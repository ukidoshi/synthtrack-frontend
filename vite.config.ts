import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'

export default defineConfig(({ mode, isPreview }) => {
  const env = loadEnv(mode, '.', 'SYNTHTRACK_')
  const https = mode === 'lan' && isPreview ? {
    key: readFileSync(env.SYNTHTRACK_TLS_KEY || 'certs/synthtrack-key.pem'),
    cert: readFileSync(env.SYNTHTRACK_TLS_CERT || 'certs/synthtrack.pem'),
  } : undefined
  return {
    base: './',
    build: { outDir: mode === 'pages' ? 'dist-pages' : 'dist' },
    plugins: [
      react(),
      {
        name: 'synthtrack-manifest',
        transformIndexHtml: () => mode === 'pages'
          ? [{ tag: 'link', attrs: { rel: 'manifest', href: './manifest.webmanifest' }, injectTo: 'head' }]
          : [],
      },
    ],
    preview: {
      host: https ? env.SYNTHTRACK_LAN_HOST || '127.0.0.1' : 'localhost',
      port: 3443,
      strictPort: true,
      https,
    },
    server: {
      port: 3000,
      proxy: {
        '/api': {
          target: env.SYNTHTRACK_API || 'http://127.0.0.1:80',
          changeOrigin: true,
        },
        '^/s3/synthesis-app-media/': {
          target: env.SYNTHTRACK_S3 || 'http://localhost:9000',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/s3/, ''),
        },
      },
    },
  }
})
