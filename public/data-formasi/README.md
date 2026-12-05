# Dataset Statis Formasi SSCASN (`public/data-formasi/formasi.json`)

Loader di `src/utils/sscasnFormationLoader.ts` otomatis membaca `/data-formasi/formasi.json` dan mendukung hingga puluhan ribu baris formasi dengan pencarian multi-kata, filter jenjang/instansi/jenis formasi/disabilitas/bookmark, sorting, serta paginasi 24 item/halaman.

## Format JSON yang Didukung

### 1. Format Objek Standar (Direkomendasikan)
```json
{
  "source": "SSCASN BKN 2026",
  "updatedAt": "2026-12-03 20:05 WIB",
  "items": [
    {
      "id": "sscasn-2026-001",
      "pengadaan": "CPNS",
      "jenisFormasi": "UMUM",
      "jabatan": "Auditor Ahli Pertama",
      "instansi": "Badan Pengawasan Keuangan dan Pembangunan",
      "unitKerja": "Perwakilan Provinsi Jawa Tengah",
      "jenjang": "D-IV / S-1",
      "pendidikan": "S-1 AKUNTANSI | S-1 MANAJEMEN",
      "alokasi": 25,
      "usiaMin": 18,
      "usiaMax": 35,
      "gajiMin": 7200000,
      "gajiMax": 9400000,
      "disabilitas": true,
      "syarat": ["IPK minimal 3,00", "TOEFL >= 450"]
    }
  ]
}
```

### 2. Format Kompak Dictionary-Encoded (Hemat Bandwidth untuk 20.000+ Formasi)
```json
{
  "updatedAt": "2026-12-03 20:05 WIB",
  "pengadaan": ["CPNS"],
  "jenis": ["UMUM", "PENYANDANG DISABILITAS", "LULUSAN TERBAIK"],
  "instansi": ["Kementerian Keuangan", "BPKP"],
  "jenjang": ["SLTA", "D-III", "D-IV / S-1", "Profesi", "S-2", "S-3"],
  "data": [
    ["id-1", 0, 0, "Auditor Ahli Pertama", 1, "Unit Pusat", 2, "S-1 AKUNTANSI", 25, 18, 35, 7200000, 9400000, 1]
  ]
}
```

---

## Statistik Pelamar BKN per Instansi (`public/data-formasi/bkn-stats.json`)

Panel **Pendaftar & Persaingan per Instansi** pada `/formasi` membaca langsung `/data-formasi/bkn-stats.json` melalui `src/utils/bknApplicantStats.ts`.

Setiap kali BKN merilis data pelamar terbaru, cukup perbarui:
- `releasedAt`, `releasedLabel` (tanggal & jam rilis terbaru)
- `previousAt`, `previousLabel` (tanggal pembanding sebelumnya)
- `source` (sumber rilis resmi)
- `agencies[]`: perbarui `applicantsPrev`, `applicantsNow`, `submitted`, dan `seats` untuk masing-masing instansi.

Seluruh 4 kartu KPI nasional, 3 grafik (Keketatan, Volume & Submit, Lonjakan), tabel persaingan, sortir `Persaingan BKN terendah`, dan badge rasio BKN pada kartu formasi otomatis mengikuti file ini tanpa perlu mengubah kode UI.
