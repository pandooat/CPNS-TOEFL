# Panduan Setup Login Google + Neon PostgreSQL (5 Menit)

Sistem autentikasi Google OAuth 2.0 (PKCE) + database **Neon PostgreSQL** di proyek ini berjalan langsung melalui **Cloudflare Pages Functions** (`/functions/api/*`) tanpa perlu server backend terpisah.

## 1. Buat Database Gratis di Neon
1. Buka [console.neon.tech](https://console.neon.tech) dan buat project baru (misal: `lokauji-2026`, region `Singapore / ap-southeast-1` agar cepat dari Indonesia).
2. Buka menu **SQL Editor** di Neon Console.
3. Salin seluruh isi file `db/schema.sql` dari proyek ini lalu klik **Run** (aman dijalankan berulang kali).
4. Kembali ke **Dashboard / Connection Details**, pilih **Pooled connection**, lalu salin connection string `DATABASE_URL` (format `postgresql://...@ep-...-pooler....neon.tech/neondb?sslmode=require`).

## 2. Buat Google OAuth Client ID
1. Buka [Google Cloud Console — Credentials](https://console.cloud.google.com/apis/credentials).
2. Jika belum ada, lengkapi **OAuth consent screen** (External, nama aplikasi `LokaUji 2026`, scope `openid`, `email`, `profile`).
3. Klik **Create Credentials -> OAuth client ID -> Web application**.
4. Pada **Authorized JavaScript origins**, tambahkan:
   - `https://cpnstoefl.pages.dev`
   - *(Opsional uji lokal)* `http://localhost:8788`
5. Pada **Authorized redirect URIs**, tambahkan **persis**:
   - `https://cpnstoefl.pages.dev/api/auth/google/callback`
   - *(Opsional uji lokal)* `http://localhost:8788/api/auth/google/callback`
6. Simpan **Client ID** (`GOOGLE_CLIENT_ID`) dan **Client Secret** (`GOOGLE_CLIENT_SECRET`).

## 3. Pasang 3 Secret di Cloudflare Pages
1. Buka **Cloudflare Dashboard -> Workers & Pages -> `cpnstoefl` -> Settings -> Environment Variables**.
2. Tambahkan 3 variabel bertipe **Encrypted (Secret)** untuk **Production** (dan Preview jika perlu):
   - `DATABASE_URL` = connection string pooled dari Neon
   - `GOOGLE_CLIENT_ID` = Client ID dari Google Cloud
   - `GOOGLE_CLIENT_SECRET` = Client Secret dari Google Cloud
3. Deploy ulang `cpnstoefl` (`npx wrangler@3.114.17 pages deploy dist --project-name=cpnstoefl --branch=main`).

## 4. Arsitektur Keamanan yang Diterapkan
- **Zero credential di browser:** `DATABASE_URL` dan `GOOGLE_CLIENT_SECRET` hanya hidup di Cloudflare Edge server.
- **OAuth 2.0 + PKCE (`S256`) + CSRF `state`:** Verifikasi constant-time untuk mencegah interception & CSRF.
- **Session Cookie `HttpOnly; Secure; SameSite=Lax`:** Tidak disimpan di `localStorage`, hanya hash `SHA-256` yang tersimpan di tabel `auth_sessions` Neon DB sehingga logout langsung mencabut akses seketika.
- **SQL Injection & IDOR Proof:** 100% query terparameterisasi (`@neondatabase/serverless`) dan setiap query baca/tulis/hapus memfilter `WHERE user_id = ${user.id}` dari session terverifikasi.
