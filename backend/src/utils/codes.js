import crypto from 'node:crypto';

// Unambiguous uppercase alphanumeric alphabet (excludes 0, O, 1, I, L)
const CODE_ALPHABET = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';

/**
 * Generates a cryptographically secure, unguessable URL-safe gift ID.
 * 12 base64url chars => ~72 bits of entropy.
 */
export function generateGiftId() {
  return crypto.randomBytes(9).toString('base64url');
}

/**
 * Generates a unique human-friendly redemption code: AEORA-XXXX-XXXX
 */
export function generateGiftCode() {
  const bytes = crypto.randomBytes(8);
  let chars = '';
  for (let i = 0; i < 8; i += 1) {
    chars += CODE_ALPHABET[bytes[i] % CODE_ALPHABET.length];
  }
  return `AEORA-${chars.slice(0, 4)}-${chars.slice(4, 8)}`;
}

/**
 * Basic sanitization to strip control characters while keeping emojis & punctuation.
 */
export function sanitizeText(value, maxLen) {
  if (typeof value !== 'string') return '';
  return value
    // Remove ASCII control chars except newline and tab
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, '')
    .trim()
    .slice(0, maxLen);
}

/**
 * Validates that an ID looks like a legitimate opaque base64url token.
 */
export function isValidGiftId(id) {
  return typeof id === 'string' && /^[A-Za-z0-9_-]{8,32}$/.test(id);
}

export function isValidEmail(email) {
  if (typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (trimmed.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
}

/**
 * Validates the generated coupon code format: AEORA-XXXX-XXXX
 */
export function isValidGiftCode(code) {
  if (typeof code !== 'string') return false;
  return /^AEORA-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4}-[23456789ABCDEFGHJKMNPQRSTUVWXYZ]{4}$/.test(
    code.trim().toUpperCase()
  );
}
