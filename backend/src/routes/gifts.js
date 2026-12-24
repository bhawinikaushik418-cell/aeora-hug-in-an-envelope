import crypto from 'node:crypto';
import express from 'express';
import { config } from '../config.js';
import { getDb } from '../db.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import {
  generateGiftCode,
  generateGiftId,
  isValidEmail,
  isValidGiftCode,
  isValidGiftId,
  sanitizeText,
} from '../utils/codes.js';
import { sendGiftEmail } from '../utils/email.js';

const router = express.Router();

const createLimiter = createRateLimiter({ windowMs: 60_000, max: 20 });
const emailLimiter = createRateLimiter({ windowMs: 60_000, max: 10 });
const actionLimiter = createRateLimiter({ windowMs: 60_000, max: 40 });
const verifyLimiter = createRateLimiter({ windowMs: 60_000, max: 60 });

function isUniqueConstraintError(err) {
  const code = String(err?.code || err?.errcode || '');
  const msg = String(err?.message || '');
  return (
    code === '23505' ||
    code === 'SQLITE_CONSTRAINT_UNIQUE' ||
    code === 'SQLITE_CONSTRAINT_PRIMARYKEY' ||
    msg.includes('UNIQUE constraint failed') ||
    msg.includes('duplicate key value violates unique constraint')
  );
}

function timingSafeKeyMatch(provided, expected) {
  if (typeof provided !== 'string' || !expected) return false;
  const a = Buffer.from(provided.trim());
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

function buildShareUrl(req, giftId) {
  // Always prefer explicit PUBLIC_APP_URL (e.g. https://gift.aeora.com).
  // Otherwise fall back cleanly to the request origin / host for preview & local runs.
  let baseUrl = config.publicAppUrl;
  if (!baseUrl) {
    const originHeader = req.get('origin');
    if (originHeader) {
      baseUrl = originHeader.replace(/\/$/, '');
    } else if (req.get('host')) {
      baseUrl = `${req.protocol}://${req.get('host')}`;
    } else {
      baseUrl = 'http://localhost:5173';
    }
  }
  return `${baseUrl}/g/${giftId}`;
}

function getEffectiveStatus(gift) {
  if (gift.status === 'claimed') return 'claimed';
  if (new Date(gift.expiresAt).getTime() <= Date.now()) return 'expired';
  return 'active';
}

function toRecipientPayload(gift, { includeCode = false } = {}) {
  const effectiveStatus = getEffectiveStatus(gift);
  const canShowCode =
    includeCode || Boolean(gift.revealedAt) || effectiveStatus === 'claimed';

  return {
    id: gift.id,
    occasion: gift.occasion,
    receiverName: gift.receiverName,
    relationship: gift.relationship,
    message: gift.message,
    senderName: gift.senderName,
    createdAt: gift.createdAt,
    expiresAt: gift.expiresAt,
    status: effectiveStatus,
    isRevealed: Boolean(gift.revealedAt) || effectiveStatus === 'claimed',
    claimedAt: effectiveStatus === 'claimed' ? gift.claimedAt : null,
    // Only expose gift code once revealed/claimed (never on expired unrevealed cards)
    giftCode:
      effectiveStatus === 'claimed' || (canShowCode && effectiveStatus === 'active')
        ? gift.giftCode
        : null,
    mainSiteUrl: config.mainSiteUrl,
  };
}

/**
 * POST /api/gifts
 * Creates a brand new sealed gift.
 * PRIVACY: Returns ONLY creation/share details — NEVER returns giftCode or redemption tracking fields.
 */
router.post('/', createLimiter, async (req, res, next) => {
  try {
    const db = getDb();
    const { occasion, receiverName, relationship, message, senderName } = req.body || {};

    if (!config.validOccasions.has(occasion)) {
      res.status(400).json({
        ok: false,
        error: 'Please choose either Christmas or New Year.',
      });
      return;
    }

    const cleanReceiver = sanitizeText(receiverName, config.limits.receiverNameMax);
    if (!cleanReceiver) {
      res.status(400).json({
        ok: false,
        error: "Please enter who the gift is for.",
      });
      return;
    }

    if (!config.validRelationships.has(relationship)) {
      res.status(400).json({
        ok: false,
        error: 'Please select a valid relationship.',
      });
      return;
    }

    const cleanMessage = sanitizeText(message, config.limits.messageMax);
    if (!cleanMessage) {
      res.status(400).json({
        ok: false,
        error: 'Please write a short note before sealing the envelope.',
      });
      return;
    }

    // Sender name is genuinely optional
    const cleanSender =
      typeof senderName === 'string'
        ? sanitizeText(senderName, config.limits.senderNameMax) || null
        : null;

    // Generate unique opaque ID & unique gift code with DB-level collision retry
    const now = new Date();
    const expires = new Date(now.getTime() + config.giftExpiryDays * 86_400_000);
    let created = null;

    for (let attempt = 0; attempt < 6; attempt += 1) {
      let id = generateGiftId();
      for (let i = 0; i < 4; i += 1) {
        const existing = await db.findGiftById(id);
        if (!existing) break;
        id = generateGiftId();
      }

      let giftCode = generateGiftCode();
      for (let i = 0; i < 4; i += 1) {
        const taken = await db.isGiftCodeTaken(giftCode);
        if (!taken) break;
        giftCode = generateGiftCode();
      }

      try {
        created = await db.createGift({
          id,
          occasion,
          receiverName: cleanReceiver,
          relationship,
          message: cleanMessage,
          senderName: cleanSender,
          giftCode,
          createdAt: now.toISOString(),
          expiresAt: expires.toISOString(),
        });
        break;
      } catch (err) {
        if (!isUniqueConstraintError(err) || attempt === 5) throw err;
      }
    }

    const shareUrl = buildShareUrl(req, created.id);

    // PRIVACY GUARANTEE: Response contains NO giftCode, NO status, NO revealed/claimed state.
    res.status(201).json({
      ok: true,
      gift: {
        id: created.id,
        occasion: created.occasion,
        receiverName: created.receiverName,
        senderName: created.senderName,
        createdAt: created.createdAt,
        expiresAt: created.expiresAt,
        shareUrl,
      },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/gifts/verify-code
 * Server-to-server coupon verification hook for the main Aeora website (www.aeora.com).
 * Protected by ADMIN_API_KEY (fail-closed: returns 503 if unset, 401 if invalid).
 * PRIVACY: Never returns senderName, receiverName, message, or reveal state.
 */
router.post('/verify-code', verifyLimiter, async (req, res, next) => {
  try {
    if (!config.adminApiKey) {
      res.status(503).json({
        ok: false,
        code: 'VERIFY_NOT_CONFIGURED',
        error: 'Coupon verification API is disabled until ADMIN_API_KEY is set on the backend.',
      });
      return;
    }

    const providedKey = req.get('x-aeora-api-key');
    if (!timingSafeKeyMatch(providedKey, config.adminApiKey)) {
      res.status(401).json({
        ok: false,
        error: 'Unauthorized.',
      });
      return;
    }

    const rawCode = typeof req.body?.giftCode === 'string' ? req.body.giftCode.trim().toUpperCase() : '';
    if (!isValidGiftCode(rawCode)) {
      res.status(400).json({
        ok: false,
        valid: false,
        error: 'Invalid coupon code format.',
      });
      return;
    }

    const db = getDb();
    const gift = await db.findGiftByCode(rawCode);
    if (!gift) {
      res.status(404).json({
        ok: false,
        valid: false,
        error: 'Coupon code not found.',
      });
      return;
    }

    const effectiveStatus = getEffectiveStatus(gift);
    res.json({
      ok: true,
      valid: effectiveStatus === 'active',
      status: effectiveStatus,
      occasion: gift.occasion,
      expiresAt: gift.expiresAt,
      claimedAt: effectiveStatus === 'claimed' ? gift.claimedAt : null,
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/gifts/:id
 * Fetches a gift for the RECIPIENT experience (`/g/:id`).
 */
router.get('/:id', actionLimiter, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidGiftId(id)) {
      res.status(404).json({ ok: false, error: 'We could not find this envelope.' });
      return;
    }

    const db = getDb();
    const gift = await db.findGiftById(id);
    if (!gift) {
      res.status(404).json({ ok: false, error: 'We could not find this envelope.' });
      return;
    }

    res.json({
      ok: true,
      gift: toRecipientPayload(gift),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * GET /api/gifts/:id/share-meta
 * Safe endpoint for reloading the Share page (`/share/:id`).
 * PRIVACY: NEVER exposes whether the receiver opened, revealed, or claimed the gift, nor the giftCode.
 */
router.get('/:id/share-meta', actionLimiter, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidGiftId(id)) {
      res.status(404).json({ ok: false, error: 'Gift not found.' });
      return;
    }

    const db = getDb();
    const gift = await db.findGiftById(id);
    if (!gift) {
      res.status(404).json({ ok: false, error: 'Gift not found.' });
      return;
    }

    res.json({
      ok: true,
      gift: {
        id: gift.id,
        occasion: gift.occasion,
        receiverName: gift.receiverName,
        senderName: gift.senderName,
        message: gift.message,
        createdAt: gift.createdAt,
        expiresAt: gift.expiresAt,
        shareUrl: buildShareUrl(req, gift.id),
      },
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/gifts/:id/reveal
 * Triggered when the receiver scratches the foil or clicks "Reveal without scratching".
 * Marks revealed_at privately and returns the unique gift code.
 */
router.post('/:id/reveal', actionLimiter, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidGiftId(id)) {
      res.status(404).json({ ok: false, error: 'We could not find this envelope.' });
      return;
    }

    const db = getDb();
    const existing = await db.findGiftById(id);
    if (!existing) {
      res.status(404).json({ ok: false, error: 'We could not find this envelope.' });
      return;
    }

    const effectiveStatus = getEffectiveStatus(existing);
    if (effectiveStatus === 'expired') {
      res.status(410).json({
        ok: false,
        code: 'EXPIRED',
        error: 'This gift has passed its expiry date.',
        gift: toRecipientPayload(existing),
      });
      return;
    }

    const updated = await db.markRevealed(id);
    if (!updated) {
      res.status(404).json({ ok: false, error: 'We could not find this envelope.' });
      return;
    }
    res.json({
      ok: true,
      gift: toRecipientPayload(updated, { includeCode: true }),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/gifts/:id/claim
 * Atomically claims a gift. Prevents duplicate redemptions and expired claims.
 * PRIVACY: Does NOT notify the sender.
 */
router.post('/:id/claim', actionLimiter, async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!isValidGiftId(id)) {
      res.status(404).json({ ok: false, error: 'We could not find this envelope.' });
      return;
    }

    const db = getDb();
    const result = await db.claimGiftAtomic(id);

    if (!result.claimed) {
      if (result.reason === 'NOT_FOUND') {
        res.status(404).json({ ok: false, error: 'We could not find this envelope.' });
        return;
      }
      if (result.reason === 'ALREADY_CLAIMED') {
        res.status(409).json({
          ok: false,
          code: 'ALREADY_CLAIMED',
          error: 'This hug has already been claimed.',
          gift: toRecipientPayload(result.gift, { includeCode: true }),
        });
        return;
      }
      if (result.reason === 'EXPIRED') {
        res.status(410).json({
          ok: false,
          code: 'EXPIRED',
          error: 'This gift has expired and can no longer be claimed.',
          gift: toRecipientPayload(result.gift),
        });
        return;
      }
      res.status(409).json({
        ok: false,
        code: 'CONFLICT',
        error: 'Could not claim this gift right now. Please try again.',
      });
      return;
    }

    res.json({
      ok: true,
      message: 'Your hug is claimed and waiting for you.',
      gift: toRecipientPayload(result.gift, { includeCode: true }),
    });
  } catch (err) {
    next(err);
  }
});

/**
 * POST /api/gifts/:id/send-email
 * Sends the one-time gift invitation email via configured provider (Resend or SMTP).
 * PRIVACY: Does NOT store or log the recipient's email address anywhere.
 * HONESTY: Returns 503 if email service credentials are not configured.
 */
router.post('/:id/send-email', emailLimiter, async (req, res, next) => {
  try {
    const { id } = req.params;
    const { recipientEmail } = req.body || {};

    if (!isValidGiftId(id)) {
      res.status(404).json({ ok: false, error: 'Gift not found.' });
      return;
    }

    if (!isValidEmail(recipientEmail)) {
      res.status(400).json({
        ok: false,
        error: 'Please enter a valid recipient email address.',
      });
      return;
    }

    if (!config.email.configured) {
      res.status(503).json({
        ok: false,
        configured: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error:
          'Email delivery is not configured on the server yet. Add RESEND_API_KEY or SMTP credentials in backend/.env to enable direct sending.',
      });
      return;
    }

    const db = getDb();
    const gift = await db.findGiftById(id);
    if (!gift) {
      res.status(404).json({ ok: false, error: 'Gift not found.' });
      return;
    }

    const shareUrl = buildShareUrl(req, gift.id);
    const delivery = await sendGiftEmail({
      to: recipientEmail.trim(),
      receiverName: gift.receiverName,
      senderName: gift.senderName,
      occasion: gift.occasion,
      shareUrl,
    });

    res.json({
      ok: true,
      configured: true,
      provider: delivery.provider,
      message: 'Your hug has been sent by email. (The recipient address was not stored.)',
    });
  } catch (err) {
    if (err.code === 'EMAIL_NOT_CONFIGURED') {
      res.status(503).json({
        ok: false,
        configured: false,
        code: 'EMAIL_NOT_CONFIGURED',
        error: err.message,
      });
      return;
    }
    if (err.code === 'EMAIL_PROVIDER_ERROR') {
      res.status(502).json({
        ok: false,
        configured: true,
        code: 'EMAIL_PROVIDER_ERROR',
        error: err.message,
      });
      return;
    }
    next(err);
  }
});

export default router;
