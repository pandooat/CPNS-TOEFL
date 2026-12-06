-- LokaUji 2026 — Migrasi 004: Perluas Rentang exam_set untuk Sesi 4, 5, dan Ekspansi Mendatang
-- Jalankan file ini 1x di Neon SQL Editor (https://console.neon.tech)
-- Semua statement idempotent (aman dijalankan ulang).

DO $$
DECLARE
  c_name TEXT;
BEGIN
  FOR c_name IN
    SELECT con.conname
    FROM pg_constraint con
    INNER JOIN pg_class rel ON rel.oid = con.conrelid
    WHERE rel.relname = 'exam_sessions'
      AND con.contype = 'c'
      AND pg_get_constraintdef(con.oid) ILIKE '%exam_set%'
  LOOP
    EXECUTE format('ALTER TABLE exam_sessions DROP CONSTRAINT IF EXISTS %I', c_name);
  END LOOP;
END $$;

ALTER TABLE exam_sessions
  ADD CONSTRAINT exam_sessions_exam_set_check
  CHECK (exam_set IS NULL OR (exam_set BETWEEN 1 AND 20));
