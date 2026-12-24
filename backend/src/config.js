import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '..', '.env') });

const parseOrigins = (raw) =>
  (raw || '')
    .split(',')
    .map((o) => o.trim().replace(/\/$/, ''))
    .filter(Boolean);

const emailProvider = (() => {
  if (process.env.BREVO_API_KEY?.trim()) return 'brevo';
  if (process.env.RESEND_API_KEY?.trim()) return 'resend';
  if (
    process.env.SMTP_HOST?.trim() &&
    process.env.SMTP_USER?.trim() &&
    process.env.SMTP_PASS?.trim()
  ) {
    return 'smtp';
  }
  return 'none';
})();

export const config = {
  port: Number(process.env.PORT || 5050),
  nodeEnv: process.env.NODE_ENV || 'development',
  publicAppUrl: (process.env.PUBLIC_APP_URL || '').replace(/\/$/, ''),
  mainSiteUrl: (process.env.MAIN_SITE_URL || 'https://www.aeora.com').replace(/\/$/, ''),
  allowedOrigins: parseOrigins(
    process.env.ALLOWED_ORIGINS ||
      'http://localhost:5173,http://127.0.0.1:5173,https://gift.aeora.com'
  ),
  giftExpiryDays: Math.max(1, Math.min(365, Number(process.env.GIFT_EXPIRY_DAYS || 90))),
  // Optional server-to-server key for main Aeora backend coupon verification (never expose to frontend)
  adminApiKey: process.env.ADMIN_API_KEY?.trim() || '',
  supabase: {
    url: process.env.SUPABASE_URL?.trim() || '',
    serviceRoleKey: process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() || '',
  },
  sqlitePath:
    process.env.SQLITE_DB_PATH?.trim() ||
    path.resolve(__dirname, '..', 'data', 'aeora_gifts.db'),
  email: {
    provider: emailProvider,
    configured: emailProvider !== 'none',
    from: process.env.EMAIL_FROM?.trim() || 'Aeora <gifts@aeora.com>',
    replyTo: process.env.EMAIL_REPLY_TO?.trim() || undefined,
    brevoApiKey: process.env.BREVO_API_KEY?.trim() || '',
    resendApiKey: process.env.RESEND_API_KEY?.trim() || '',
    smtp: {
      host: process.env.SMTP_HOST?.trim() || '',
      port: Number(process.env.SMTP_PORT || 587),
      secure: String(process.env.SMTP_SECURE || 'false').toLowerCase() === 'true',
      user: process.env.SMTP_USER?.trim() || '',
      pass: process.env.SMTP_PASS?.trim() || '',
    },
  },
  validOccasions: new Set(['christmas', 'new_year']),
  validRelationships: new Set([
    'friend',
    'partner',
    'parent',
    'sibling',
    'someone_special',
  ]),
  limits: {
    receiverNameMax: 80,
    senderNameMax: 80,
    messageMax: 500,
  },
};
