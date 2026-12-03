-- LokaUji 2026 — Migrasi 002: Profil Wajib Peserta, Tier Akses, & Superadmin
-- Jalankan file ini 1x di Neon SQL Editor (https://console.neon.tech)
-- Semua statement idempotent (aman dijalankan ulang).

ALTER TABLE users
  ADD COLUMN IF NOT EXISTS whatsapp TEXT,
  ADD COLUMN IF NOT EXISTS domicile_province TEXT,
  ADD COLUMN IF NOT EXISTS domicile_city TEXT,
  ADD COLUMN IF NOT EXISTS birth_date DATE,
  ADD COLUMN IF NOT EXISTS profile_completed_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS tier TEXT NOT NULL DEFAULT 'member'
    CHECK (tier IN ('member', 'pro')),
  ADD COLUMN IF NOT EXISTS tier_expires_at TIMESTAMPTZ,
  ADD COLUMN IF NOT EXISTS role TEXT NOT NULL DEFAULT 'user'
    CHECK (role IN ('user', 'superadmin'));

CREATE INDEX IF NOT EXISTS idx_users_profile_completed
  ON users(profile_completed_at);

CREATE INDEX IF NOT EXISTS idx_users_tier
  ON users(tier);

ALTER TABLE user_progress
  ADD COLUMN IF NOT EXISTS participant_profile JSONB;
