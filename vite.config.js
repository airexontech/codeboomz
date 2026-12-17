import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Makes `npm run preview` serve the prerendered pages the way .htaccess does.
const previewPages = () => ({
  name: 'preview-prerendered-pages',
  configurePreviewServer(server) {
    server.middlewares.use((req, res, next) => {
      const path = decodeURIComponent(req.url.split('?')[0]);
      if (path === '/' || /\.\w+$/.test(path) || path.includes('..')) return next();
      const page = join('dist', 'pages', `${path.replace(/\/$/, '')}.html`);
      const found = existsSync(page);
      res.statusCode = found ? 200 : 404;
      res.setHeader('Content-Type', 'text/html; charset=utf-8');
      res.end(readFileSync(found ? page : 'dist/404.html'));
    });
  },
});

// https://vitejs.dev/config/
export default defineConfig(({ isSsrBuild }) => ({
  plugins: [react(), previewPages()],
  server: {
    port: 3000,
    open: false
  },
  ssr: { noExternal: ['react-router-dom', 'react-router', '@remix-run/router', 'lucide-react'] },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    copyPublicDir: !isSsrBuild,
    sourcemap: false
  }
}));
