-- LokaUji 2026 — Migrasi 005: Flashcard & Spaced Repetition (FSRS-5) State
-- Jalankan file ini 1x di Neon SQL Editor (https://console.neon.tech) atau biarkan auto-migrate berjalan.
-- Semua statement idempotent (aman dijalankan ulang).

ALTER TABLE user_progress
  ADD COLUMN IF NOT EXISTS flashcard_state JSONB;
