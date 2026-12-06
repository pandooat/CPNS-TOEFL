-- LokaUji 2026 — Neon PostgreSQL Schema
-- Jalankan file ini satu kali di Neon SQL Editor (https://console.neon.tech)
-- Semua query aman diulang (idempotent) dan memakai strict constraints.

CREATE TABLE IF NOT EXISTS users (
  id TEXT PRIMARY KEY,
  google_sub TEXT NOT NULL UNIQUE,
  email TEXT NOT NULL UNIQUE,
  name TEXT NOT NULL,
  avatar_url TEXT,
  whatsapp TEXT,
  domicile_province TEXT,
  domicile_city TEXT,
  birth_date DATE,
  profile_completed_at TIMESTAMPTZ,
  tier TEXT NOT NULL DEFAULT 'member' CHECK (tier IN ('member', 'pro')),
  tier_expires_at TIMESTAMPTZ,
  role TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'superadmin')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  last_login_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_users_profile_completed ON users(profile_completed_at);
CREATE INDEX IF NOT EXISTS idx_users_tier ON users(tier);

-- Menyimpan SHA-256 hash dari session cookie (bukan token mentah),
-- sehingga session bisa dicabut seketika saat logout.
CREATE TABLE IF NOT EXISTS auth_sessions (
  token_hash TEXT PRIMARY KEY,
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  expires_at TIMESTAMPTZ NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_auth_sessions_user_id ON auth_sessions(user_id);
CREATE INDEX IF NOT EXISTS idx_auth_sessions_expires_at ON auth_sessions(expires_at);

-- Riwayat hasil simulasi CAT CPNS (SKD/SKB) & TOEFL ITP per user.
-- Primary key komposit (user_id, id) menjamin isolasi penuh antar akun.
CREATE TABLE IF NOT EXISTS exam_sessions (
  user_id TEXT NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  id TEXT NOT NULL,
  title TEXT NOT NULL,
  mode TEXT NOT NULL CHECK (mode IN ('cat', 'active')),
  official_type TEXT CHECK (official_type IS NULL OR official_type IN ('skd_real', 'skb_real', 'toefl_real')),
  exam_set SMALLINT CHECK (exam_set IS NULL OR (exam_set BETWEEN 1 AND 20)),
  completed_at TIMESTAMPTZ NOT NULL,
  duration_sec INTEGER NOT NULL CHECK (duration_sec >= 0),
  total_score INTEGER NOT NULL CHECK (total_score >= 0),
  max_score INTEGER NOT NULL CHECK (max_score >= 0),
  toefl_scaled SMALLINT CHECK (toefl_scaled IS NULL OR (toefl_scaled BETWEEN 310 AND 677)),
  payload JSONB NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  PRIMARY KEY (user_id, id)
);

CREATE INDEX IF NOT EXISTS idx_exam_sessions_user_completed
  ON exam_sessions(user_id, completed_at DESC);

CREATE INDEX IF NOT EXISTS idx_exam_sessions_leaderboard
  ON exam_sessions(official_type, exam_set, mode, completed_at ASC)
  WHERE mode = 'cat' AND official_type IS NOT NULL;

-- Progres belajar lintas perangkat: materi dikuasai, checklist SSCASN, bookmark, & target formasi.
CREATE TABLE IF NOT EXISTS user_progress (
  user_id TEXT PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
  mastered_material_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  sscasn_checklist_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  bookmarked_formation_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  bookmarked_question_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  participant_profile JSONB,
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);
