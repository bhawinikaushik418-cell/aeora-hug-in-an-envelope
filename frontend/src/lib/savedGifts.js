/**
 * Privacy-first local storage helper for "Save for later".
 * Saved gifts stay exclusively on the recipient's own device.
 * The sender is NEVER informed.
 */
const STORAGE_KEY = 'aeora_saved_hugs_v1';

export function getSavedGifts() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function isGiftSaved(giftId) {
  return getSavedGifts().some((item) => item.id === giftId);
}

export function saveGiftLocally(gift) {
  if (!gift?.id) return getSavedGifts();
  const list = getSavedGifts().filter((item) => item.id !== gift.id);
  const entry = {
    id: gift.id,
    occasion: gift.occasion,
    receiverName: gift.receiverName,
    senderName: gift.senderName || null,
    status: gift.status || 'active',
    giftCode: gift.giftCode || null,
    expiresAt: gift.expiresAt || null,
    savedAt: new Date().toISOString(),
  };
  const updated = [entry, ...list].slice(0, 30);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return updated;
}

export function removeSavedGift(giftId) {
  const updated = getSavedGifts().filter((item) => item.id !== giftId);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore
  }
  return updated;
}
