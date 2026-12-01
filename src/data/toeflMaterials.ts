import type { StudyMaterialItem } from '../types/question';
import type { BlueprintSummaryItem } from './cpnsMaterials';

export const TOEFL_BLUEPRINT_SUMMARY: BlueprintSummaryItem[] = [
  {
    code: 'SEC 1',
    title: 'Listening Comprehension',
    questionCount: '50 Soal (Part A, B, C)',
    passingGrade: 'Skala ETS 31–68',
    scoringRule: 'Audio diputar 1x · Tanpa penalti salah',
    timeNote: '±35 menit (Fokus Speaker B & Main Idea)',
  },
  {
    code: 'SEC 2',
    title: 'Structure & Written Expression',
    questionCount: '40 Soal (15 Str + 25 WE)',
    passingGrade: 'Skala ETS 31–68',
    scoringRule: 'Paling cepat naik skornya',
    timeNote: '25 menit (~37 detik/soal)',
  },
  {
    code: 'SEC 3',
    title: 'Reading Comprehension',
    questionCount: '50 Soal (5 Teks Akademik)',
    passingGrade: 'Skala ETS 31–67',
    scoringRule: 'Question-First Scanning',
    timeNote: '55 menit (~11 menit/teks)',
  },
  {
    code: 'ITP',
    title: 'Skor Total & Syarat CPNS',
    questionCount: '140 Soal · 115 Menit',
    passingGrade: 'Skala 310–677 (CEFR A2–C1)',
    scoringRule: '((S1 + S2 + S3) × 10) / 3',
    timeNote: 'CPNS Umum ≥450 · Kemlu/LPDP ≥500–550',
  },
];

export const TOEFL_HIGH_FREQ_MATERIALS: StudyMaterialItem[] = [
  // ======================== SECTION 1: LISTENING (3 MATERI) ========================
  {
    id: 'mat-toefl-list-parta',
    track: 'TOEFL',
    category: 'TOEFL_LISTENING',
    group: 'TOEFL',
    title: 'Listening Part A: Short Dialogues (Speaker B, Idiom, Negatives & Restatement)',
    subtopicTag: 'TOEFL Listening · Part A',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'ETS TOEFL ITP · 30 dari 50 Soal Listening',
    estimatedShare: '30 soal (60% Section 1)',
    summary:
      'Bagian terbesar Listening ITP. Kunci utamanya bukan memahami setiap kata, melainkan menangkap makna tersirat (restatement/paraphrase) dari Pembicara Kedua (Speaker B) dan menghindari jebakan bunyi mirip (similar sounds).',
    keyPoints: [
      'Fokus pada Speaker B (baris kedua): 85% jawaban benar merupakan parafrase makna dari ucapan pembicara kedua.',
      'Hindari Similar Sounds Trap: Opsi yang memuat kata persis sama atau berbunyi mirip dengan audio hampir selalu jebakan.',
      'Negative & Double Negative: "not unhappy" = happy; "couldn’t be better" = very good; "hardly/rarely/seldom" bermakna negatif.',
      'Contrary-to-Fact Conditionals & Wishes: "I wish I had studied" berarti kenyataannya ia TIDAK belajar; "If he had arrived earlier..." berarti ia terlambat.',
      'Idiom & Phrasal Verbs Wajib: call off (cancel), put off (postpone), get over (recover), run into (meet by chance), out of the question (impossible), hit the books (study hard).',
    ],
    formulasOrRules: [
      'Rumus Part A: Fokus Speaker B + Cari Sinonim/Parafrase + Coret Kata Berbunyi Mirip!',
      'Sugesti: "Why not...?" / "Let’s..." / "How about...?" -> cari opsi "suggests/recommends".',
    ],
    hotsTrap:
      'Peserta sering langsung memilih opsi yang mengandung kata persis seperti yang baru didengar di audio, padahal ETS sengaja menaruh kata identik di opsi jebakan.',
    fastStrategy:
      'Saat jeda 12 detik antar soal, langsung baca sekilas 4 opsi soal berikutnya untuk menebak topik dan pertanyaan yang akan muncul.',
    matchKeywords: ['part a', 'short dialogue', 'idiom', 'implied', 'negative', 'speaker', 'suggestion'],
  },
  {
    id: 'mat-toefl-list-partb',
    track: 'TOEFL',
    category: 'TOEFL_LISTENING',
    group: 'TOEFL',
    title: 'Listening Part B: Longer Conversations (Campus Life & Urutan Pertanyaan)',
    subtopicTag: 'TOEFL Listening · Part B',
    frequency: 'SERING_KELUAR',
    frCoverage: 'ETS TOEFL ITP · 2 Percakapan Panjang (7–8 Soal)',
    estimatedShare: '7–8 dari 50 soal Listening',
    summary:
      'Percakapan akademik di lingkungan kampus Amerika (pendaftaran kuliah, riset perpustakaan, tugas dosen, kegiatan mahasiswa). Jawaban soal muncul berurutan mengikuti alur percakapan.',
    keyPoints: [
      'Anticipate the Topic: Baca 4 opsi soal pertama sebelum audio mulai untuk memprediksi tema percakapan.',
      'Pertanyaan 1 hampir selalu menanyakan Main Topic / Masalah Utama yang disebutkan pada 2–3 kalimat pertama.',
      'Urutan jawaban soal 1 -> 2 -> 3 -> 4 selalu kronologis mengikuti urutan percakapan dari awal sampai akhir.',
      'Perhatikan keputusan akhir ("What will the student probably do next?") di bagian penutup percakapan.',
    ],
    hotsTrap:
      'Peserta sering melamun menunggu akhir dialog lalu lupa detail kecil yang disebutkan di awal (seperti syarat dokumen atau batas waktu).',
    fastStrategy:
      'Tangkap 5W+1H di 15 detik pertama (siapa berbicara, di mana, masalah apa) lalu ikuti alur opsi soal secara berurutan.',
    matchKeywords: ['part b', 'longer conversation', 'campus', 'library', 'advisor', 'conversation'],
  },
  {
    id: 'mat-toefl-list-partc',
    track: 'TOEFL',
    category: 'TOEFL_LISTENING',
    group: 'TOEFL',
    title: 'Listening Part C: Academic Talks / Mini-Lectures (Sains, Sejarah & Seni)',
    subtopicTag: 'TOEFL Listening · Part C',
    frequency: 'SERING_KELUAR',
    frCoverage: 'ETS TOEFL ITP · 3 Monolog Kuliah (12–13 Soal)',
    estimatedShare: '12–13 dari 50 soal Listening',
    summary:
      'Kuliah singkat 1–2 menit dari seorang profesor tentang biologi, geologi, astronomi, sejarah Amerika, atau arsitektur. Menguji ide pokok, klasifikasi/contoh, dan rincian sebab-akibat.',
    keyPoints: [
      'Kalimat pembuka dosen hampir selalu menjawab pertanyaan Main Topic ("Today we’re going to examine...").',
      'Catat mental (atau ikuti urutan) contoh spesifik, perbandingan 2 konsep, dan alasan mengapa suatu fenomena terjadi.',
      'Waspadai penanda transisi dosen: "However...", "In contrast...", "The main reason is...", "Next week we will...".',
      'Kalimat penutup kuliah sering ditanyakan sebagai "What will the professor probably discuss next?"',
    ],
    hotsTrap:
      'Istilah ilmiah yang terdengar asing membuat panik; padahal ETS selalu mendefinisikan istilah teknis tersebut tepat setelah mengucapkannya.',
    fastStrategy:
      'Jangan terhenti memikirkan satu istilah asing. Fokus pada definisi sederhananya, fungsi/manfaat, dan contoh yang diberikan dosen.',
    matchKeywords: ['part c', 'talk', 'lecture', 'monolog', 'bioluminescence', 'skyscraper', 'academic'],
  },

  // ======================== SECTION 2: STRUCTURE & WRITTEN EXPRESSION (5 MATERI) ========================
  {
    id: 'mat-toefl-str-sva',
    track: 'TOEFL',
    category: 'TOEFL_STRUCTURE',
    group: 'TOEFL',
    title: 'Structure: Subject-Verb Agreement, Prepositional Phrases & Appositives',
    subtopicTag: 'TOEFL Structure · S-V & Appositive',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'ETS TOEFL ITP · Keluar di Setiap Paket Tes',
    estimatedShare: '8–10 dari 40 soal Structure',
    summary:
      'Pola nomor 1 paling sering keluar di Section 2. ETS menyisipkan frasa preposisi panjang atau appositive di antara Subjek dan Kata Kerja agar peserta terkecoh menentukan bentuk singular/plural.',
    keyPoints: [
      'Object of Preposition (setelah in, of, with, along with, as well as, together with) BUKAN Subjek kalimat!',
      'Appositive berada di antara dua koma (S, appositive, V) atau di awal sebelum koma (Appositive, S + V) dan TIDAK boleh mengandung Verb utama.',
      'The number of + Plural Noun + SINGULAR Verb vs A number of + Plural Noun + PLURAL Verb.',
      'Indefinite pronouns (each, every, everyone, neither, either, one of the + plural noun) selalu memakai SINGULAR Verb.',
    ],
    formulasOrRules: [
      'Coret semua prepositional phrase (of/in/with...) untuk menemukan Subjek asli!',
      'The number of = Singular (is/was) · A number of = Plural (are/were).',
    ],
    hotsTrap:
      'Contoh jebakan: "The collection of rare manuscripts (are -> IS) displayed..." — kata "manuscripts" berada setelah "of", sehingga subjek aslinya tetap "collection" (tunggal).',
    fastStrategy:
      'Selalu cek dulu apakah kalimat sudah punya 1 Subjek dan 1 Main Verb. Coret semua kata di antara koma atau setelah preposisi.',
    matchKeywords: ['subject', 'agreement', 'appositive', 'number of', 'prepositional', 'singular'],
  },
  {
    id: 'mat-toefl-str-clauses',
    track: 'TOEFL',
    category: 'TOEFL_STRUCTURE',
    group: 'TOEFL',
    title: 'Structure: Clauses, Connectors & Reduced Clauses (Participles)',
    subtopicTag: 'TOEFL Structure · Clauses & Reduced',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'ETS TOEFL ITP · 7–9 Soal Wajib',
    estimatedShare: '7–9 dari 40 soal Structure',
    summary:
      'Menguji jumlah klausa vs jumlah connector, perbedaan Adverb Clause (Although/Because) vs Preposition (Despite/Because of), Noun Clause (what/that/whether), serta Reduced Adjective/Adverb Clause (V-ing aktif vs V3 pasif).',
    keyPoints: [
      'Rumus Emas Klausa: Jumlah Connector = Jumlah Verb (klausa) dikurangi 1. Jika ada 2 Verb, wajib ada tepat 1 Connector!',
      'Although / Even though / Because + S + V (klausa); Despite / In spite of / Because of / Due to + Noun Phrase (bukan klausa).',
      'Reduced Adjective Clause: V-ing untuk makna AKTIF ("The scientist conducting the study..."); V3 untuk makna PASIF ("The treaty signed in 1945...").',
      'Noun Clause Connector ("What he discovered was...", "That the climate is warming is...") bisa berfungsi sebagai Subjek tunggal kalimat.',
    ],
    formulasOrRules: [
      '2 Verb = Wajib 1 Connector · 1 Verb = 0 Connector.',
      'Aktif = V-ing · Pasif = V3 (tanpa be jika sudah direduksi).',
    ],
    hotsTrap:
      'Peserta sering tertukar memilih "Despite" sebelum S+V atau memilih V-ing padahal subjek benda mati bermakna pasif (seharusnya V3).',
    fastStrategy:
      'Hitung jumlah Verb utama di kalimat soal terlebih dahulu dalam 5 detik. Jika sudah ada 1 Verb utama, jangan tambah Verb utama lagi tanpa connector!',
    matchKeywords: ['clause', 'connector', 'reduced', 'participle', 'although', 'despite', 'noun clause'],
  },
  {
    id: 'mat-toefl-str-parallel',
    track: 'TOEFL',
    category: 'TOEFL_STRUCTURE',
    group: 'TOEFL',
    title: 'Structure & WE: Parallel Structure & Correlative Conjunctions',
    subtopicTag: 'TOEFL Structure · Parallelism',
    frequency: 'LUMBUNG_POIN',
    frCoverage: 'ETS TOEFL ITP · 5–7 Soal Lumbung Poin',
    estimatedShare: '5–7 dari 40 soal Structure',
    summary:
      'Konjungsi koordinatif (and, but, or) dan konjungsi berpasangan (both...and, either...or, neither...nor, not only...but also) mewajibkan struktur gramatikal yang persis setara di kedua sisinya.',
    keyPoints: [
      'Pasangan Wajib Hafal: both...and, either...or, neither...nor, not only...but also, between...and, from...to.',
      'Kesejajaran Bentuk: Noun-Noun-Noun, Adj-Adj-Adj, V-ing-V-ing-V-ing, atau to V1-to V1-to V1.',
      'Kesejajaran Perbandingan: "The climate of Seattle is milder than THAT of Chicago" (bandingkan iklim dengan iklim, bukan iklim dengan kota!).',
    ],
    formulasOrRules: [
      'both + A + and + B | neither + A + nor + B | not only + A + but also + B (A dan B wajib satu kelas kata!).',
    ],
    hotsTrap:
      'ETS sering memasangkan "not only... and also" atau "neither... or", atau mencampur 2 Noun + 1 Adjective dalam deret koma ("accuracy, clarity, and concise" -> seharusnya "conciseness").',
    fastStrategy:
      'Begitu melihat kata "and", "or", "both", "neither", atau "not only" di Written Expression, langsung cek kesejajaran kiri dan kanannya!',
    matchKeywords: ['parallel', 'correlative', 'neither', 'not only', 'both', 'comparison'],
  },
  {
    id: 'mat-toefl-str-inversion',
    track: 'TOEFL',
    category: 'TOEFL_STRUCTURE',
    group: 'TOEFL',
    title: 'Structure: Negative Inversion, Conditionals & Subjunctive',
    subtopicTag: 'TOEFL Structure · Inversion & Conditionals',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'ETS TOEFL ITP · Soal Pembeda Skor 550+',
    estimatedShare: '4–6 dari 40 soal Structure',
    summary:
      'Pola tingkat lanjut penentu skor tinggi: pembalikan urutan Auxiliary + Subject setelah kata negatif di awal kalimat, inversi kalimat pengandaian (Had/Were/Should), serta pola Subjunctive.',
    keyPoints: [
      'Negative Inversion: Jika kalimat diawali Never, Rarely, Seldom, Hardly, Scarcely, Not only, Only after/by/when, Little -> urutan dibalik menjadi [Aux + S + V]! Contoh: "Rarely does the volcano erupt..."',
      'Place Expression Inversion: Di awal kalimat untuk menyatakan lokasi ("On the top of the hill stands a lighthouse").',
      'Conditional Inversion (tanpa "if"): Type 1 (Should + S + V1), Type 2 (Were + S + to V1 / Noun), Type 3 (Had + S + V3, S + would have V3).',
      'Double Comparative: "The + comparative..., the + comparative..." (Contoh: "The higher the altitude, the lower the air pressure").',
      'Subjunctive: Setelah demand, insist, recommend, suggest, essential/imperative + that + S + V1 (bare infinitive, tanpa -s/-ed).',
    ],
    formulasOrRules: [
      'Negative Awal Kalimat -> Aux + S + V (Never have I seen / Not only did she...)',
      'Had + S + V3 = If + S + had + V3.',
    ],
    hotsTrap:
      'Peserta memilih urutan normal S+V setelah "Not only" atau "Rarely" di awal kalimat karena terdengar biasa di telinga.',
    fastStrategy:
      'Cek kata pertama kalimat soal: jika berupa kata negatif (Not only, Never, Rarely, Only...) atau "The more...", langsung cari pola inversi atau pasangan "the + comparative".',
    matchKeywords: ['inversion', 'negative', 'conditional', 'subjunctive', 'double comparative', 'rarely', 'had'],
  },
  {
    id: 'mat-toefl-we-wordform',
    track: 'TOEFL',
    category: 'TOEFL_STRUCTURE',
    group: 'TOEFL',
    title: 'Written Expression: Word Forms, Countable/Uncountable & Word Choice',
    subtopicTag: 'TOEFL Written Expression · Error ID',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'ETS TOEFL ITP · Nomor 16–40 (Error Identification)',
    estimatedShare: '12–16 dari 25 soal Written Expression',
    summary:
      'Mayoritas soal nomor 16–40 (mencari 1 bagian bergaris bawah yang salah) menguji kesalahan kelas kata (Word Form), kata benda countable/uncountable, pronoun, dan diksi umum.',
    keyPoints: [
      'Word Form (Noun / Verb / Adj / Adv): Adj menerangkan Noun ("rapid growth"); Adv menerangkan Verb/Adj/Adv ("grew rapidly", "extremely accurate"). Akhiran Noun: -tion, -ment, -ity, -ness, -ance; Adj: -al, -ous, -ive, -ful, -ic; Adv: -ly.',
      'Person vs Thing Noun: Jangan tukar profesi/orang dengan bidangnya (misal "architecture" vs "architect", "economy" vs "economist").',
      'Countable vs Uncountable: many / few / a number of + Plural Countable; much / little / an amount of + Uncountable (information, equipment, research, furniture — tanpa -s!).',
      'Other vs Another: another + Singular Countable; other + Plural/Uncountable; others (berdiri sendiri tanpa noun).',
      'Make vs Do, Like vs Alike (alike hanya di posisi predikat), So...that vs Such...that, Preposition + Gerund (V-ing).',
    ],
    formulasOrRules: [
      'Noun + Noun (compound) atau Adj + Noun; Adv + Adj + Noun.',
      'Preposition (in, on, of, by, for, without, after) + V-ing (Gerund)!',
    ],
    hotsTrap:
      'Kata "information", "equipment", "research", dan "evidence" sering diberi akhiran "-s" atau dipasangkan dengan "many" di soal Written Expression.',
    fastStrategy:
      'Periksa 4 kata bergaris bawah satu per satu berdasarkan tetangga kiri-kanannya (artikel a/an/the, preposisi, bentuk kata kerja, dan kesesuaian tunggal/jamak).',
    matchKeywords: ['written expression', 'word form', 'uncountable', 'error', 'pronoun', 'other', 'gerund', 'alike'],
  },

  // ======================== SECTION 3: READING COMPREHENSION (3 MATERI) ========================
  {
    id: 'mat-toefl-read-mainidea',
    track: 'TOEFL',
    category: 'TOEFL_READING',
    group: 'TOEFL',
    title: 'Reading: Main Idea, Primary Purpose & Text Organization',
    subtopicTag: 'TOEFL Reading · Main Idea',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'ETS TOEFL ITP · Muncul di 5 dari 5 Teks Bacaan',
    estimatedShare: '8–10 dari 50 soal Reading',
    summary:
      'Hampir setiap teks Reading dibuka dengan pertanyaan "What does the passage mainly discuss?" atau "What is the author’s main purpose?". Jawabannya selalu merangkum kalimat pertama setiap paragraf.',
    keyPoints: [
      'Baca kalimat pertama (topic sentence) dari Paragraf 1, 2, dan 3 untuk merangkai gambaran utuh teks.',
      'Tolak opsi yang terlalu sempit (hanya membahas 1 paragraf/detail) dan opsi yang terlalu luas (melebihi cakupan teks).',
      'Untuk pertanyaan "What is the tone/purpose?", pilih nada objektif/informatif akademik (to explain, to describe, to analyze, to trace) — teks TOEFL ITP jarang bernada emosional/sarkastik.',
    ],
    hotsTrap:
      'Opsi jebakan sering mengutip kalimat yang benar-benar ada di Paragraf 2 secara persis, sehingga terasa benar padahal terlalu sempit untuk menjadi Main Idea seluruh teks.',
    fastStrategy:
      'Gunakan Question-First Strategy: baca soal Main Idea -> skimming kalimat pertama tiap paragraf -> eliminasi opsi terlalu sempit/luas.',
    matchKeywords: ['main idea', 'mainly discuss', 'purpose', 'topic', 'organization', 'primary'],
  },
  {
    id: 'mat-toefl-read-detail',
    track: 'TOEFL',
    category: 'TOEFL_READING',
    group: 'TOEFL',
    title: 'Reading: Stated Detail, Negative Factual (EXCEPT/NOT) & Inference',
    subtopicTag: 'TOEFL Reading · Detail & Inference',
    frequency: 'WAJIB_KUASAI',
    frCoverage: 'ETS TOEFL ITP · 50% Soal Reading',
    estimatedShare: '20–25 dari 50 soal Reading',
    summary:
      'Pertanyaan fakta tersurat, pengecualian ("All of the following are true EXCEPT..."), serta kesimpulan tersirat ("It can be inferred from the passage that...").',
    keyPoints: [
      'Stated Detail: Cari kata kunci unik (nama, angka, istilah) dengan scanning, baca 1 kalimat sebelum & sesudahnya, lalu pilih PARAFRASE yang tepat.',
      'Negative Factual (NOT / EXCEPT): 3 opsi disebutkan benar dalam teks, 1 opsi bertentangan atau tidak pernah disebutkan — itulah jawabannya!',
      'Inference: Kesimpulan logis 1 langkah dari fakta teks (bukan tebakan liar di luar teks). Hindari kata ekstrem seperti "always", "never", "only", "all" kecuali memang dinyatakan teks.',
    ],
    hotsTrap:
      'Pada soal EXCEPT/NOT, peserta sering lupa kata "EXCEPT" karena terburu-buru lalu malah memilih pernyataan pertama yang benar di teks!',
    fastStrategy:
      'Urutan soal Reading ITP mengikuti urutan paragraf dari atas ke bawah. Jika Soal 2 ada di Paragraf 1, maka Soal 3 pasti berada di bawahnya (Paragraf 1 akhir atau Paragraf 2).',
    matchKeywords: ['detail', 'except', 'not mentioned', 'inferred', 'inference', 'according to', 'factual'],
  },
  {
    id: 'mat-toefl-read-vocab',
    track: 'TOEFL',
    category: 'TOEFL_READING',
    group: 'TOEFL',
    title: 'Reading: Vocabulary-in-Context & Pronoun Reference',
    subtopicTag: 'TOEFL Reading · Vocab & Reference',
    frequency: 'LUMBUNG_POIN',
    frCoverage: 'ETS TOEFL ITP · 12–16 Soal Cepat',
    estimatedShare: '12–16 dari 50 soal Reading',
    summary:
      'Lumbung poin tercepat di Reading! Menentukan sinonim kata akademik berdasarkan petunjuk konteks kalimat serta mencari rujukan kata ganti (it, they, its, them, which, these).',
    keyPoints: [
      'Vocabulary-in-Context: Jangan langsung mengandalkan arti kamus umum! Cek petunjuk konteks: definisi setelah koma/or, tanda kontras (however, although, unlike), dan contoh (such as).',
      'Uji Substitusi: Masukkan opsi jawaban ke dalam kalimat asli teks — cek apakah maknanya tetap logis dan kelas katanya cocok.',
      'Pronoun Reference: Jawaban HAMPIR SELALU berada SEBELUM kata ganti tersebut (di kalimat yang sama atau 1 kalimat sebelumnya). Cocokkan singular (it/its/this) vs plural (they/them/their/these)!',
    ],
    formulasOrRules: [
      'Pronoun Reference: Selalu lihat KE BELAKANG (sebelum pronoun) & cocokkan Singular vs Plural!',
    ],
    hotsTrap:
      'Kata umum punya arti akademik khusus di TOEFL (contoh: "state" = menyatakan/kondisi, "vessel" = pembuluh/kapal, "minute" = sangat kecil, "bear" = menanggung/menghasilkan).',
    fastStrategy:
      'Kerjakan soal Vocabulary dan Reference lebih cepat (≤ 35 detik/soal) agar punya sisa waktu untuk soal Inference dan EXCEPT.',
    matchKeywords: ['vocabulary', 'closest in meaning', 'refers to', 'pronoun', 'context', 'reference'],
  },

  // ======================== STRATEGI & UPDATE 2026 (1 MATERI) ========================
  {
    id: 'mat-toefl-strategy-2026',
    track: 'TOEFL',
    category: 'TOEFL_STRUCTURE',
    group: 'TOEFL',
    title: 'Panduan Skor TOEFL ITP (310–677), Syarat CPNS & Update TOEFL iBT 2026',
    subtopicTag: 'Strategi & Regulasi 2026',
    frequency: 'SERING_KELUAR',
    frCoverage: 'Riset ETS & CPNS 2026 Terbaru',
    estimatedShare: 'Panduan Wajib Sebelum Tes Real',
    summary:
      'Memahami cara kerja skala psikometrik ETS (310–677), syarat sertifikat resmi untuk CPNS Indonesia, serta perbedaan TOEFL ITP dengan perombakan besar TOEFL iBT mulai Januari 2026.',
    keyPoints: [
      'Rumus Skor TOEFL ITP: Konversi jumlah benar tiap section ke skala 31–68 (L), 31–68 (S), 31–67 (R), lalu Total = ((L + S + R) × 10) / 3.',
      'Target Skor Benar untuk 500+: Minimal ~30/50 Listening (51), ~25/40 Structure (49), ~33/50 Reading (50) -> Total = 500! Tidak ada pengurangan nilai untuk jawaban salah, jadi WAJIB isi semua nomor.',
      'Syarat CPNS Indonesia: Mayoritas instansi (Kemlu, Kemenkeu, BPKP, MA, Kejaksaan, KKP) mengakui TOEFL ITP resmi ETS/IIEF (masa berlaku 2 tahun) dengan ambang batas 450–550+ tergantung formasi (waspadai sertifikat Prediction tidak resmi).',
      'Update TOEFL iBT 2026 (Efektif 21 Jan 2026): Durasi dipangkas menjadi ~90 menit, Reading & Listening bersifat Multistage Adaptive, urutan menjadi Reading -> Listening -> Writing -> Speaking, dan menggunakan skala Band 1–6 (kelipatan 0.5 setara CEFR) di samping konversi 0–120.',
    ],
    formulasOrRules: [
      'Skala CEFR TOEFL ITP: C1 ≥ 627 · B2 ≥ 543 · B1 ≥ 460 · Target Aman CPNS Pusat ≥ 500.',
      'ZERO PENALTY: Jangan pernah kosongkan jawaban di TOEFL ITP!',
    ],
    hotsTrap:
      'Banyak pelamar CPNS gagal seleksi administrasi karena mengunggah sertifikat TOEFL Prediction non-ETS atau sertifikat yang sudah lewat masa berlaku 2 tahun.',
    fastStrategy:
      'Fokus tingkatkan Structure & Written Expression lebih dulu (pola paling cepat dikuasai dalam 1–2 minggu) sambil melatih Listening harian dan scanning Reading.',
    matchKeywords: ['toefl', 'structure', 'score', 'itp', 'ibt', 'cpns'],
  },
];
