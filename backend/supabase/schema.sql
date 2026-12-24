-- =====================================================================
-- AEORA — Hug in an Envelope
-- Supabase (PostgreSQL) Schema
-- Run this in your Supabase SQL Editor when connecting production DB.
-- =====================================================================

create table if not exists public.gifts (
  id             text primary key,
  occasion       text not null check (occasion in ('christmas', 'new_year')),
  receiver_name  text not null check (char_length(receiver_name) between 1 and 80),
  relationship   text not null check (relationship in ('friend', 'partner', 'parent', 'sibling', 'someone_special')),
  message        text not null check (char_length(message) between 1 and 600),
  sender_name    text check (sender_name is null or char_length(sender_name) <= 80),
  gift_code      text not null unique,
  created_at     timestamptz not null default now(),
  expires_at     timestamptz not null,
  status         text not null default 'active' check (status in ('active', 'claimed')),
  revealed_at    timestamptz,
  claimed_at     timestamptz
);

create index if not exists idx_gifts_expires_at on public.gifts (expires_at);
create index if not exists idx_gifts_status on public.gifts (status);

-- Strict Row Level Security:
-- Only the backend using SUPABASE_SERVICE_ROLE_KEY may access this table.
-- Public anon clients can NEVER list, enumerate, or read gifts directly.
alter table public.gifts enable row level security;

revoke all on public.gifts from anon, authenticated;

-- Privacy Note:
-- 1. Notice there is NO receiver_email column. Recipient emails used for
--    one-time delivery are NEVER stored until the receiver signs up themselves.
-- 2. Notice there is NO sender_email or sender_notified column. The sender
--    must NEVER know whether the receiver opened, claimed, or used the gift.
-- 3. Redemption updates must be atomic:
--    UPDATE public.gifts SET status = 'claimed', claimed_at = now()
--    WHERE id = $1 AND status = 'active' AND expires_at > now();
