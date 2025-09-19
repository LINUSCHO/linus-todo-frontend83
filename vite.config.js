import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'https://port-0-linus-todo-mongo-backend-mfr8wmcdb32db5a7.sel3.cloudtype.app',
        changeOrigin: true,
        secure: true,
        rewrite: (path) => path.replace(/^\/api/, '/api'),
        configure: (proxy, options) => {
          proxy.on('proxyReq', (proxyReq, req, res) => {
            proxyReq.setHeader('Origin', 'https://port-0-linus-todo-mongo-backend-mfr8wmcdb32db5a7.sel3.cloudtype.app');
          });
        }
      }
    }
  }
})
