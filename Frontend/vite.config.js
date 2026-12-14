import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

console.log('[vite.config] loaded');

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      // Express backend (Guled)
      '/auth': 'http://127.0.0.1:8081',
      '/huizen': 'http://127.0.0.1:8081',
      '/users': 'http://127.0.0.1:8081',
      '/reserveringen': 'http://127.0.0.1:8081',

      // PHP via Apache (LanJson.php)
      '/api': {
        target: 'http://localhost/schoolproject/Port-of-Troy/Backend',
        changeOrigin: true,
        // /api/LanJson.php -> /LanJson.php
        rewrite: (path) => path.replace(/^\/api/, ''),
        configure: (proxy) => {
          // Log the exact URL Vite requests from Apache
          proxy.on('proxyReq', (proxyReq) => {
            console.log('[proxy] ->', `${proxyReq.protocol}//${proxyReq.host}${proxyReq.path}`);
          });
          // Log the status code Apache answered with
          proxy.on('proxyRes', (proxyRes, req) => {
            console.log('[proxy] <-', proxyRes.statusCode, req.url);
          });
          // Log connection errors (e.g. Apache not running)
          proxy.on('error', (error) => {
            console.log('[proxy] error:', error.message);
          });
        },
      },
    },
  },
})