import { defineConfig, Plugin, Connect } from 'vite';
import react from '@vitejs/plugin-react';
import { resolve } from 'path';

// Pages that get a slash added when visited without one (e.g. /citas -> /citas/)
const SLASHLESS_PAGES = ['/citas', '/citas/international'];

const addTrailingSlash: Connect.NextHandleFunction = (req, res, next) => {
  const url = req.url ? req.url.split('?')[0] : '';
  if (SLASHLESS_PAGES.includes(url)) {
    const search = req.url && req.url.includes('?') ? req.url.slice(req.url.indexOf('?')) : '';
    res.writeHead(301, { Location: url + '/' + search });
    res.end();
    return;
  }
  next();
};

// Automatically redirects /citas to /citas/ so visiting without a trailing slash works seamlessly
function trailingSlashRedirect(): Plugin {
  return {
    name: 'trailing-slash-redirect',
    configurePreviewServer(server) {
      server.middlewares.use(addTrailingSlash);
    },
    configureServer(server) {
      server.middlewares.use(addTrailingSlash);
    }
  };
}

export default defineConfig({
  plugins: [react(), trailingSlashRedirect()],
  base: '/citas/',
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        // Unlisted page for international guests; nothing on the main page links to it.
        international: resolve(__dirname, 'international/index.html'),
      },
    },
  },
  server: {
    port: 5173,
    host: true,
    allowedHosts: true,
  },
  preview: {
    port: 4173,
    host: true,
    allowedHosts: true,
  }
});
