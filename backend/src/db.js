import fs from 'node:fs';
import path from 'node:path';
import { createClient } from '@supabase/supabase-js';
import { DatabaseSync } from 'node:sqlite';
import { config } from './config.js';

let adapter = null;

function mapRow(row) {
  if (!row) return null;
  return {
    id: row.id,
    occasion: row.occasion,
    receiverName: row.receiver_name,
    relationship: row.relationship,
    message: row.message,
    senderName: row.sender_name || null,
    giftCode: row.gift_code,
    createdAt: row.created_at,
    expiresAt: row.expires_at,
    status: row.status,
    revealedAt: row.revealed_at || null,
    claimedAt: row.claimed_at || null,
  };
}

function createSqliteAdapter() {
  const dbPath = config.sqlitePath;
  fs.mkdirSync(path.dirname(dbPath), { recursive: true });
  const db = new DatabaseSync(dbPath);

  db.exec(`
    PRAGMA journal_mode = WAL;
    PRAGMA foreign_keys = ON;
    CREATE TABLE IF NOT EXISTS gifts (
      id TEXT PRIMARY KEY,
      occasion TEXT NOT NULL CHECK (occasion IN ('christmas', 'new_year')),
      receiver_name TEXT NOT NULL,
      relationship TEXT NOT NULL CHECK (relationship IN ('friend', 'partner', 'parent', 'sibling', 'someone_special')),
      message TEXT NOT NULL,
      sender_name TEXT,
      gift_code TEXT NOT NULL UNIQUE,
      created_at TEXT NOT NULL,
      expires_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'claimed')),
      revealed_at TEXT,
      claimed_at TEXT
    );
    CREATE INDEX IF NOT EXISTS idx_gifts_expires_at ON gifts(expires_at);
  `);

  const stmtInsert = db.prepare(`
    INSERT INTO gifts (
      id, occasion, receiver_name, relationship, message, sender_name,
      gift_code, created_at, expires_at, status, revealed_at, claimed_at
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, 'active', NULL, NULL)
  `);
  const stmtFindById = db.prepare(`SELECT * FROM gifts WHERE id = ?`);
  const stmtFindByCode = db.prepare(`SELECT * FROM gifts WHERE gift_code = ?`);
  const stmtFindCode = db.prepare(`SELECT 1 FROM gifts WHERE gift_code = ?`);
  const stmtMarkRevealed = db.prepare(`
    UPDATE gifts
    SET revealed_at = COALESCE(revealed_at, ?)
    WHERE id = ?
  `);
  const stmtClaimAtomic = db.prepare(`
    UPDATE gifts
    SET status = 'claimed',
        claimed_at = ?,
        revealed_at = COALESCE(revealed_at, ?)
    WHERE id = ?
      AND status = 'active'
      AND expires_at > ?
  `);

  return {
    type: 'sqlite',
    async createGift(gift) {
      stmtInsert.run(
        gift.id,
        gift.occasion,
        gift.receiverName,
        gift.relationship,
        gift.message,
        gift.senderName || null,
        gift.giftCode,
        gift.createdAt,
        gift.expiresAt
      );
      return mapRow(stmtFindById.get(gift.id));
    },
    async findGiftById(id) {
      return mapRow(stmtFindById.get(id));
    },
    async findGiftByCode(code) {
      return mapRow(stmtFindByCode.get(code));
    },
    async isGiftCodeTaken(code) {
      return Boolean(stmtFindCode.get(code));
    },
    async markRevealed(id) {
      const now = new Date().toISOString();
      stmtMarkRevealed.run(now, id);
      return mapRow(stmtFindById.get(id));
    },
    async claimGiftAtomic(id) {
      const now = new Date().toISOString();
      const result = stmtClaimAtomic.run(now, now, id, now);
      if (result.changes === 1) {
        return { claimed: true, gift: mapRow(stmtFindById.get(id)) };
      }
      const existing = mapRow(stmtFindById.get(id));
      if (!existing) return { claimed: false, reason: 'NOT_FOUND', gift: null };
      if (existing.status === 'claimed') {
        return { claimed: false, reason: 'ALREADY_CLAIMED', gift: existing };
      }
      if (new Date(existing.expiresAt).getTime() <= Date.now()) {
        return { claimed: false, reason: 'EXPIRED', gift: existing };
      }
      return { claimed: false, reason: 'CONFLICT', gift: existing };
    },
  };
}

function createSupabaseAdapter() {
  const supabase = createClient(config.supabase.url, config.supabase.serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return {
    type: 'supabase',
    async createGift(gift) {
      const { data, error } = await supabase
        .from('gifts')
        .insert({
          id: gift.id,
          occasion: gift.occasion,
          receiver_name: gift.receiverName,
          relationship: gift.relationship,
          message: gift.message,
          sender_name: gift.senderName || null,
          gift_code: gift.giftCode,
          created_at: gift.createdAt,
          expires_at: gift.expiresAt,
          status: 'active',
        })
        .select('*')
        .single();
      if (error) throw error;
      return mapRow(data);
    },
    async findGiftById(id) {
      const { data, error } = await supabase
        .from('gifts')
        .select('*')
        .eq('id', id)
        .maybeSingle();
      if (error) throw error;
      return mapRow(data);
    },
    async findGiftByCode(code) {
      const { data, error } = await supabase
        .from('gifts')
        .select('*')
        .eq('gift_code', code)
        .maybeSingle();
      if (error) throw error;
      return mapRow(data);
    },
    async isGiftCodeTaken(code) {
      const { data, error } = await supabase
        .from('gifts')
        .select('id')
        .eq('gift_code', code)
        .maybeSingle();
      if (error) throw error;
      return Boolean(data);
    },
    async markRevealed(id) {
      const existing = await this.findGiftById(id);
      if (!existing) return null;
      if (existing.revealedAt) return existing;
      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from('gifts')
        .update({ revealed_at: now })
        .eq('id', id)
        .is('revealed_at', null)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      return mapRow(data) || existing;
    },
    async claimGiftAtomic(id) {
      const now = new Date().toISOString();
      const { data, error } = await supabase
        .from('gifts')
        .update({ status: 'claimed', claimed_at: now })
        .eq('id', id)
        .eq('status', 'active')
        .gt('expires_at', now)
        .select('*')
        .maybeSingle();
      if (error) throw error;
      if (data) {
        return { claimed: true, gift: mapRow(data) };
      }
      const existing = await this.findGiftById(id);
      if (!existing) return { claimed: false, reason: 'NOT_FOUND', gift: null };
      if (existing.status === 'claimed') {
        return { claimed: false, reason: 'ALREADY_CLAIMED', gift: existing };
      }
      if (new Date(existing.expiresAt).getTime() <= Date.now()) {
        return { claimed: false, reason: 'EXPIRED', gift: existing };
      }
      return { claimed: false, reason: 'CONFLICT', gift: existing };
    },
  };
}

export function getDb() {
  if (!adapter) {
    if (config.supabase.url && config.supabase.serviceRoleKey) {
      adapter = createSupabaseAdapter();
    } else {
      adapter = createSqliteAdapter();
    }
  }
  return adapter;
}
