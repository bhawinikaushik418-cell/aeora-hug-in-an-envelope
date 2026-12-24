/**
 * Lightweight in-memory sliding-window rate limiter per IP + bucket.
 * For multi-instance production deployments, replace with Redis or edge rate limiting.
 */
export function createRateLimiter({ windowMs = 60_000, max = 30, message = 'Too many requests. Please wait a moment and try again.' }) {
  const hits = new Map();

  // Periodic cleanup to avoid unbounded memory growth
  const cleanup = setInterval(() => {
    const now = Date.now();
    for (const [key, entries] of hits.entries()) {
      const fresh = entries.filter((ts) => now - ts < windowMs);
      if (fresh.length === 0) hits.delete(key);
      else hits.set(key, fresh);
    }
  }, Math.max(windowMs, 60_000));
  cleanup.unref?.();

  return (req, res, next) => {
    const ip =
      req.headers['x-forwarded-for']?.toString().split(',')[0].trim() ||
      req.socket?.remoteAddress ||
      'unknown';
    const now = Date.now();
    const entries = (hits.get(ip) || []).filter((ts) => now - ts < windowMs);

    if (entries.length >= max) {
      res.status(429).json({ ok: false, error: message, code: 'RATE_LIMITED' });
      return;
    }

    entries.push(now);
    hits.set(ip, entries);
    next();
  };
}
