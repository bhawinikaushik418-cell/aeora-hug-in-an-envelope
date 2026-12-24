import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import { config } from './config.js';
import { getDb } from './db.js';
import giftsRouter from './routes/gifts.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();

// Trust reverse proxy headers (Render / Railway / Nginx / Cloudflare)
app.set('trust proxy', 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: 'cross-origin' },
    contentSecurityPolicy: false,
  })
);

app.use(
  cors((req, callback) => {
    const origin = req.get('origin');
    const allow = { origin: true, credentials: false, methods: ['GET', 'POST', 'OPTIONS'] };
    if (!origin) return callback(null, allow);

    const normalized = origin.replace(/\/$/, '');
    const sameOrigin = `${req.protocol}://${req.get('host')}`;
    const isAllowed =
      normalized === sameOrigin ||
      (config.publicAppUrl && normalized === config.publicAppUrl) ||
      config.allowedOrigins.includes(normalized) ||
      (config.nodeEnv !== 'production' && /^http:\/\/(localhost|127\.0\.0\.1):\d+$/.test(normalized));

    if (isAllowed) return callback(null, allow);
    return callback(new Error(`Origin ${origin} not allowed by CORS`));
  })
);

app.use(express.json({ limit: '64kb' }));

// Initialize DB early
const db = getDb();

// Health & capabilities endpoint (never exposes secrets)
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'aeora-hug-in-an-envelope',
    database: db.type,
    emailConfigured: config.email.configured,
    emailProvider: config.email.provider,
    giftExpiryDays: config.giftExpiryDays,
    mainSiteUrl: config.mainSiteUrl,
  });
});

app.use('/api/gifts', giftsRouter);

// Optional single-service production mode: serve built frontend/dist if present
const distDir = path.resolve(__dirname, '..', '..', 'frontend', 'dist');
if (fs.existsSync(distDir)) {
  app.use(
    express.static(distDir, {
      setHeaders(res, filePath) {
        // Never cache index.html so rebuilt hashed asset bundles load immediately
        if (filePath.endsWith('.html')) {
          res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
        } else if (filePath.includes(`${path.sep}assets${path.sep}`)) {
          res.setHeader('Cache-Control', 'public, max-age=86400');
        }
      },
    })
  );
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.setHeader('Cache-Control', 'no-cache, no-store, must-revalidate');
    res.sendFile(path.join(distDir, 'index.html'));
  });
} else {
  app.get('/', (_req, res) => {
    res.json({
      ok: true,
      service: 'Aeora — Hug in an Envelope API',
      health: '/api/health',
    });
  });
}

// Error handler
app.use((err, _req, res, _next) => {
  if (err?.message?.includes('not allowed by CORS')) {
    res.status(403).json({ ok: false, error: 'Cross-origin request blocked.' });
    return;
  }
  console.error('[API Error]', err?.message || err);
  res.status(500).json({
    ok: false,
    error: 'Something went wrong on our side. Please try again in a moment.',
  });
});

app.listen(config.port, () => {
  console.log(`\n✨ Aeora — Hug in an Envelope API`);
  console.log(`   Port:      http://localhost:${config.port}`);
  console.log(`   Database:  ${db.type}`);
  console.log(
    `   Email:     ${config.email.configured ? `configured (${config.email.provider})` : 'not configured (returns honest 503)'}`
  );
  console.log(`   App URL:   ${config.publicAppUrl || '(auto-detected from request host)'}\n`);
});
