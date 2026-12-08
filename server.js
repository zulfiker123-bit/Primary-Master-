import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.join(__dirname, 'dist');
const indexHtmlPath = path.join(distDir, 'index.html');

const app = express();
app.disable('x-powered-by');

app.use(
  '/assets',
  express.static(path.join(distDir, 'assets'), {
    maxAge: '1y',
    immutable: true,
    fallthrough: true,
  })
);

app.use(
  express.static(distDir, {
    index: false,
    setHeaders(res, filePath) {
      const base = path.basename(filePath).toLowerCase();
      if (
        base === 'index.html' ||
        base === 'version.json' ||
        base === 'sw.js' ||
        base === 'manifest.webmanifest'
      ) {
        res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
        res.setHeader('Pragma', 'no-cache');
        res.setHeader('Expires', '0');
      }
    },
  })
);

app.get('/health', (_req, res) => {
  res.status(200).json({ ok: true, built: fs.existsSync(indexHtmlPath) });
});

app.get('*', (req, res, next) => {
  if (req.method !== 'GET') return next();
  if (!fs.existsSync(indexHtmlPath)) {
    return res
      .status(503)
      .send('Application build not found. Please run "npm run build" before starting the server.');
  }
  res.setHeader('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate');
  return res.sendFile(indexHtmlPath);
});

const rawPort = process.env.PORT;
const port = rawPort && /^\d+$/.test(rawPort) ? Number(rawPort) : rawPort || 3000;

if (typeof port === 'number') {
  app.listen(port, '0.0.0.0', () => {
    console.log(`Primary Master server listening on http://0.0.0.0:${port}`);
  });
} else {
  app.listen(port, () => {
    console.log(`Primary Master server listening on ${port}`);
  });
}
