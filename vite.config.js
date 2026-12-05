import { defineConfig, loadEnv } from 'vite';
import react from '@vitejs/plugin-react';
import { fileURLToPath, URL } from 'node:url';
import { Buffer } from 'node:buffer';
import process from 'node:process';

/**
 * Middleware lokal khusus `vite dev` agar endpoint serverless `/api/leo-chat`
 * bisa dites langsung di preview tanpa perlu Vercel CLI. Di produksi (Vercel),
 * file `api/leo-chat.js` tetap berjalan sebagai serverless function bawaan.
 */
function localApiPlugin(env) {
  return {
    name: 'synnnw-local-api',
    configureServer(server) {
      server.middlewares.use('/api/leo-chat', async (req, res, next) => {
        if (req.method !== 'POST') return next();
        // Sinkronkan env lokal ke process.env untuk handler serverless
        for (const [k, v] of Object.entries(env)) {
          if (process.env[k] === undefined && v !== undefined) process.env[k] = v;
        }
        try {
          const chunks = [];
          for await (const chunk of req) chunks.push(chunk);
          const raw = Buffer.concat(chunks).toString('utf8');
          req.body = raw ? JSON.parse(raw) : {};
        } catch {
          req.body = {};
        }
        const wrappedRes = {
          statusCode: 200,
          setHeader(k, v) { res.setHeader(k, v); },
          status(code) { this.statusCode = code; return this; },
          json(payload) {
            res.statusCode = this.statusCode;
            res.setHeader('Content-Type', 'application/json; charset=utf-8');
            res.end(JSON.stringify(payload));
          },
        };
        try {
          const mod = await import('./api/leo-chat.js');
          await mod.default(req, wrappedRes);
        } catch (err) {
          res.statusCode = 500;
          res.setHeader('Content-Type', 'application/json; charset=utf-8');
          res.end(JSON.stringify({ error: err?.message || 'Server error' }));
        }
      });
    },
  };
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '');
  return {
    plugins: [react(), localApiPlugin(env)],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
  };
});
