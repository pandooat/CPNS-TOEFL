-- LokaUji 2026 — Migrasi 003: Index Leaderboard Tryout Akbar & Multi-Bookmark
-- Jalankan file ini 1x di Neon SQL Editor (https://console.neon.tech)
-- Semua statement idempotent (aman dijalankan ulang).

CREATE INDEX IF NOT EXISTS idx_exam_sessions_leaderboard
  ON exam_sessions(official_type, exam_set, mode, completed_at ASC)
  WHERE mode = 'cat' AND official_type IS NOT NULL;

ALTER TABLE user_progress
  ADD COLUMN IF NOT EXISTS bookmarked_formation_ids JSONB NOT NULL DEFAULT '[]'::jsonb,
  ADD COLUMN IF NOT EXISTS bookmarked_question_ids JSONB NOT NULL DEFAULT '[]'::jsonb;
