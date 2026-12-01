# Design System & Blueprint: Platform Latihan Soal CPNS & TOEFL

Dokumen ini adalah panduan desain (*Design System*) yang diadaptasi dari referensi visual bergaya **Vibrant Modern EdTech**—memadukan estetika bersih dengan aksen warna biru elektrik, kuning neon, garis *grid* geometris, serta komponen berbentuk kapsul (*pill-shaped*) yang ramah dan energik.

---

## 1. Identitas Visual & Palet Warna

Desain ini menggunakan latar belakang putih bersih agar fokus belajar tetap terjaga, dipadukan dengan warna aksen cerah untuk mendorong motivasi dan interaksi (*gamification feel*).

### Warna Utama (*Brand Colors*)
*   **Electric Blue (Primary):** `#0091FF` — Digunakan untuk logo, judul utama, tombol aksi utama (*Primary CTA*), garis *grid*, dan ikon panah.
*   **Neon Lime-Yellow (Accent):** `#E6F000` — Digunakan untuk status menu aktif, *highlight* kata kunci pada judul, tombol aksi sekunder, dan indikator profil.
*   **Vibrant Gradient (Container):** `linear-gradient(135deg, #00A8FF 0%, #7CE800 50%, #E6F000 100%)` — Digunakan sebagai bingkai pembungkus seksi unggulan (*Featured Section*).

### Warna Netral & Latar Belakang
*   **Pure White (Surface):** `#FFFFFF` — Latar belakang utama dan kartu (*card*).
*   **Soft Ambient Glow:** Radial gradient sangat halus dari biru muda (`rgba(0, 145, 255, 0.08)`) dan kuning (`rgba(230, 240, 0, 0.08)`) di belakang elemen utama.
*   **Grid Lines:** `rgba(0, 145, 255, 0.15)` (garis tipis `1px`) dengan titik pertemuan (*node*) berwarna `#0091FF` berukuran `6px x 6px`.
*   **Charcoal (Heading Text):** `#1E293B`
*   **Slate Gray (Body Text):** `#64748B`

### Warna Semantik (Khusus Latihan Soal)
*   **Jawaban Benar (Success):** `#10B981` (Hijau Emerald)
*   **Jawaban Salah (Error):** `#EF4444` (Merah Cerah)
*   **Ragu-ragu / Tandai (Warning):** `#F59E0B` (Kuning Amber)

---

## 2. Tipografi

Menggunakan jenis huruf *Geometric Sans-Serif* yang modern, bulat, dan sangat mudah dibaca untuk soal-soal panjang (seperti *Reading Comprehension* TOEFL atau soal cerita TKP CPNS).

*   **Font Family:** `Plus Jakarta Sans` atau `Poppins` (Google Fonts).
*   **Skala Tipografi:**
    *   **Hero Title:** `40px - 48px` | `ExtraBold (800)` | Line-height: `1.15`
    *   **Section Title:** `24px - 28px` | `Bold (700)` | Line-height: `1.3`
    *   **Card Title:** `18px - 20px` | `Bold (700)`
    *   **Body / Teks Soal:** `16px` | `Regular (400)` | Line-height: `1.6` (penting untuk kenyamanan membaca soal panjang)
    *   **Button / Badge:** `14px - 15px` | `SemiBold (600)`

---

## 3. Komponen UI Utama

### A. Tombol (*Pill Buttons*)
*   **Primary Button:** Latar `#0091FF`, teks `#FFFFFF`, `border-radius: 9999px`, *soft blue shadow* (`0 8px 20px rgba(0, 145, 255, 0.3)`).
    *   *Contoh:* "Mulai Tryout", "Kerjakan Soal".
*   **Secondary Button (dengan Ikon):** Latar `#E6F000`, teks `#1E293B`, `border-radius: 9999px`, dilengkapi lingkaran biru `#0091FF` di sisi kanan berisi ikon panah putih.
    *   *Contoh:* "Lihat Progres >", "Pembahasan >".

### B. Kartu Materi & Paket Soal (*Cards*)
*   **Bentuk:** `border-radius: 20px` hingga `24px`.
*   **Efek:** Bayangan lembut (`0 12px 30px rgba(0, 0, 0, 0.08)`), efek *hover* terangkat (`translateY(-4px)`).
*   **Variasi:** Kartu berasio potret (`3:4`) untuk katalog paket Tryout, dengan *badge* kategori di pojok atas (misal: "GRATIS", "HOTS", "CAT BKN").

### C. Dekorasi Khas Referensi
*   **Text Highlight:** Kata kunci pada judul dibungkus dengan latar belakang `#E6F000`, `padding: 2px 12px`, `border-radius: 10px`.
*   **Blueprint Grid Background:** Garis bantu vertikal dan horizontal tipis di latar belakang dengan titik biru kecil di persimpangannya, memberikan kesan terstruktur dan akademis.

---

## 4. Struktur Halaman Utama (*Landing Page / Dashboard*)

Mengadaptasi langsung susunan dari gambar referensi ke konteks CPNS & TOEFL:

### 1. Navigation Bar (Header)
*   **Kiri:** Logo platform dalam kapsul biru (`#0091FF`) dengan ikon topi toga/buku.
*   **Tengah:** Menu navigasi (`Beranda` dengan kapsul kuning aktif, `Latihan CPNS`, `Latihan TOEFL`, `Riwayat Nilai`).
*   **Kanan:** Tombol profil berbentuk lingkaran kuning (`#E6F000`) di dalam lingkaran biru (`#0091FF`) yang sedikit menonjol di sudut kanan atas.

### 2. Hero Section
*   **Kolom Kiri:**
    *   Judul Baris 1 (Biru): **"Siap Lulus Tes"**
    *   Judul Baris 2 (Hitam + Highlight Kuning): **"CPNS & `TOEFL`"** (disertai dekorasi ikon kursor biru di sebelahnya).
    *   Deskripsi singkat: *"Platform latihan soal berbasis CAT dan simulasi TOEFL Prediction dengan pembahasan lengkap, timer otomatis, dan analisis skor real-time."*
    *   Aksi: Tombol Biru **"Mulai Latihan"** & Tombol Kuning **"Lihat Skor Saya >"**.
*   **Kolom Kanan:**
    *   Mockup *smartphone* atau tampilan antarmuka aplikasi ujian (CAT/Skor TOEFL) yang dibingkai kotak *rounded* berwarna kuning neon (`#E6F000`) di belakangnya.

### 3. Seksi Unggulan: "Tryout Populer" (Adaptasi *View My Feed*)
*   **Wadah:** Latar belakang gradien penuh (Biru ke Kuning) yang membungkus satu kartu putih besar (`border-radius: 28px`).
*   **Header Seksi:** Kapsul biru bertuliskan **"Tryout Populer"** dengan ikon panah kuning.
*   **Konten (Grid 3 Kolom):**
    1.  **Tryout Akbar SKD CPNS 2026** (110 Soal • 100 Menit)
    2.  **TOEFL ITP Prediction Full Test** (140 Soal • 115 Menit)
    3.  **Mini Quiz Harian (Campuran)** (15 Soal • 15 Menit)

### 4. Seksi Kategori 1: "Latihan Soal CPNS (SKD)" (Adaptasi *My Portfolio Social Media*)
*   **Latar:** Putih bersih dengan garis *grid* biru tipis.
*   **Judul:** **"Latihan Soal CPNS (SKD)"** rata kiri.
*   **Konten (Grid 4 Kolom Kartu Potret):**
    1.  **TWK** (Tes Wawasan Kebangsaan)
    2.  **TIU** (Tes Intelegensia Umum)
    3.  **TKP** (Tes Karakteristik Pribadi)
    4.  **SKB** (Seleksi Kompetensi Bidang)

### 5. Seksi Kategori 2: "Persiapan TOEFL" (Adaptasi *My Portfolio Instastory*)
*   **Wadah:** Kotak besar *rounded* dengan latar gradien Cyan-ke-Kuning.
*   **Judul:** **"Persiapan TOEFL"** di dalam kotak gradien.
*   **Konten (Grid 3 Kolom):**
    1.  **Listening Comprehension** (Dilengkapi ikon *headphone* & audio player)
    2.  **Structure & Written Expression** (Fokus tata bahasa)
    3.  **Reading Comprehension** (Fokus pemahaman teks)

---

## 5. Panduan Halaman Ujian (*CAT / Quiz Interface*)

Agar halaman pengerjaan soal tetap konsisten dengan desain di atas namun tetap fokus (tidak melelahkan mata):

*   **Top Bar:** Menampilkan Judul Tes di kiri, **Timer Hitung Mundur** di tengah (dalam kapsul kuning `#E6F000` yang berubah merah jika waktu `< 5 menit`), dan tombol **"Selesai Ujian"** di kanan.
*   **Area Soal (Kiri - 70%):**
    *   Kartu putih bersih (`border-radius: 20px`) dengan garis *grid* sangat samar di luar kartu.
    *   Khusus TOEFL *Listening*, sediakan pemutar audio berbentuk kapsul biru.
    *   Pilihan jawaban (A, B, C, D, E) berbentuk kotak *rounded* dengan border tipis; berubah menjadi latar biru muda (`rgba(0, 145, 255, 0.1)`) dan border `#0091FF` saat dipilih.
*   **Navigasi Nomor Soal (Kanan - 30%):**
    *   Grid angka `5xN` di dalam kartu putih.
    *   **Sudah dijawab:** Kotak Biru (`#0091FF`), teks putih.
    *   **Ragu-ragu:** Kotak Kuning (`#E6F000`), teks gelap.
    *   **Belum dijawab:** Kotak Abu-abu terang (`#F1F5F9`).

---

## 6. Responsivitas (*Breakpoints*)

*   **Desktop (`>= 1024px`):** Grid 4 kolom untuk CPNS, 3 kolom untuk TOEFL & Tryout Populer, Hero 2 kolom.
*   **Tablet (`768px - 1023px`):** Grid 2 kolom untuk semua kartu, Hero tetap 2 kolom dengan ukuran font disesuaikan.
*   **Mobile (`< 768px`):** Semua grid menjadi 1 kolom (atau *horizontal scroll/carousel* untuk kartu paket soal agar tidak terlalu panjang ke bawah), navigasi berubah menjadi *hamburger menu* atau *bottom navigation bar*.