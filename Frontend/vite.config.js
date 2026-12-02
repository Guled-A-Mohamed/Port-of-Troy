import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

console.log('[vite.config] loaded');

export default defineConfig({
  plugins: [react()],

    server: {
      proxy: {
        '/api': {
          target: 'http://localhost/schoolproject/Port-of-Troy/Backend', // where Apache serves LanJson.php',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),    // /api/LanJson.php -> /LanJson.php

          configure: (proxy) => {
            proxy.on('proxyReq', (proxyReq) => {
                // The exact URL Vite is asking Apache for
                console.log('[proxy] ->', `${proxyReq.protocol}//${proxyReq.host}${proxyReq.path}`);
            });
            proxy.on('proxyRes', (proxyRes, req) => {
                console.log('[proxy] <-', proxyRes.statusCode, req.url);
            });
            proxy.on('error', (error) => {
                console.log('[proxy] error:', error.message);
            });
          },

        },
      },
    },
})
