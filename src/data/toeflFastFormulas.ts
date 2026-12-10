import type { ExamCategory, UniversalQuestion } from '../types/question';

export type ToeflFormulaGroup =
  | 'TOEFL_LISTENING'
  | 'TOEFL_STRUCTURE'
  | 'TOEFL_READING';

export interface ToeflFastFormulaCard {
  id: string;
  group: ToeflFormulaGroup;
  title: string;
  badge: string;
  targetTime: string;
  formula: string;
  subFormula?: string;
  whenToUse: string;
  exampleProblem: string;
  exampleSteps: string;
  exampleAnswer: string;
  trapWarning: string;
  matchKeywords: string[];
}

export const TOEFL_FORMULA_GROUP_META: Record<
  ToeflFormulaGroup,
  { label: string; short: string; desc: string }
> = {
  TOEFL_LISTENING: {
    label: 'Section 1 · Listening Comprehension',
    short: 'Listening',
    desc: 'Part A Short Dialogues (Speaker B, Idiom, Double Negative, Wish) serta strategi Read-Ahead Part B & C.',
  },
  TOEFL_STRUCTURE: {
    label: 'Section 2 · Structure & Written Expression',
    short: 'Structure & WE',
    desc: 'Hukum S+V, Appositive, Reduced Clause, Negative/Conditional Inversion, Parallelism, dan Error ID 4 detik.',
  },
  TOEFL_READING: {
    label: 'Section 3 · Reading Comprehension',
    short: 'Reading',
    desc: 'Skimming Main Idea, Scanning Urutan Paragraf, Negative Factual EXCEPT, Vocabulary, Reference & Inference.',
  },
};

export const TOEFL_FAST_FORMULAS: ToeflFastFormulaCard[] = [
  // ======================== SECTION 1: LISTENING (6 KARTU) ========================
  {
    id: 'frm-toefl-list-speaker2',
    group: 'TOEFL_LISTENING',
    title: 'Hukum Emas Part A: Fokus Speaker B + Parafrase',
    badge: '60% Section 1',
    targetTime: '≤ 12 detik',
    formula: 'Jawaban Part A = Parafrase Makna Speaker B (Baris Kedua) | Coret Opsi Bunyi Mirip',
    subFormula: '85% jawaban benar tidak mengulang kata persis dari audio, melainkan memakai sinonim maknanya',
    whenToUse:
      'Berlaku untuk seluruh 30 soal Short Dialogues (Listening Part A), terutama saat dialog berlangsung cepat dan ada kata jebakan.',
    exampleProblem: 'Man: "Did you finish the lab report?" — Woman: "I barely got started on it."',
    exampleSteps: 'Fokus ucapan Woman ("barely got started" = hampir belum mulai) → cari parafrase "has done very little work".',
    exampleAnswer: 'She has hardly begun writing the report',
    trapWarning: 'Jebakan ETS #1 (Similar Sounds): hindari opsi yang bunyinya mirip (mis. "started" → "starved" atau "report" → "airport").',
    matchKeywords: ['part a', 'restatement', 'passive', 'speaker', 'implied'],
  },
  {
    id: 'frm-toefl-list-negatives',
    group: 'TOEFL_LISTENING',
    title: 'Double Negative, Almost Negative & Negative Comparative',
    badge: 'ETS Favorit',
    targetTime: '≤ 12 detik',
    formula: 'Not + Negatif (un-/dis-/in-) = Positif Kuat | Couldn’t be + Comparative = Paling (Superlative)',
    subFormula: 'Almost Negative: hardly, barely, scarcely, rarely, seldom, only → bermakna HAMPIR TIDAK ADA',
    whenToUse:
      'Saat Speaker B mengucapkan "not displeased", "hardly any", "couldn’t be happier", atau "no one is more qualified than...".',
    exampleProblem: 'Woman: "What did Professor Miller think of your essay?" — Man: "He was not displeased with it."',
    exampleSteps: 'Dua bentuk negatif ("not" + "dis-") saling meniadakan → "not displeased" = pleased / satisfied.',
    exampleAnswer: 'The professor was satisfied with the essay',
    trapWarning: 'Pada "couldn’t be better" atau "no one is smarter", JANGAN pilih makna negatif — justru artinya SANGAT BAIK / PALING PINTAR!',
    matchKeywords: ['double negative', 'almost negative', 'negative comparative', 'hardly', 'seldom', 'rarely', 'not'],
  },
  {
    id: 'frm-toefl-list-wish-cond',
    group: 'TOEFL_LISTENING',
    title: 'Contrary-to-Fact Wishes & Conditionals (Kenyataan Terbalik)',
    badge: 'Wajib Kuasai',
    targetTime: '≤ 12 detik',
    formula: 'Wish / If (Positif) → Kenyataan NEGATIF | Wish / If (Negatif) → Kenyataan POSITIF',
    subFormula: 'Past (V2/were) = fakta SEKARANG terbalik · Past Perfect (had + V3) = fakta LAMPAU terbalik',
    whenToUse:
      'Begitu mendengar kata "I wish...", "If only...", atau "If I had known..." di Listening Part A.',
    exampleProblem: 'Man: "I wish I had submitted the grant form before Friday."',
    exampleSteps: 'Kalimat wish berbentuk positif ("had submitted") → artinya kenyataan di masa lalu adalah NEGATIF (ia belum/terlambat mengumpulkan).',
    exampleAnswer: 'He missed the Friday submission deadline',
    trapWarning: 'Jangan memilih opsi yang sama persis dengan harapannya! "Wish" di TOEFL ITP selalu berlawanan dengan fakta nyata.',
    matchKeywords: ['wish', 'contrary-to-fact', 'conditional', 'type 3', 'assumption'],
  },
  {
    id: 'frm-toefl-list-idioms',
    group: 'TOEFL_LISTENING',
    title: 'Idiom & Phrasal Verbs Wajib Hafal Part A',
    badge: 'Lumbung Poin',
    targetTime: '≤ 10 detik',
    formula: 'call off = cancel | put off = postpone | turn down = reject | get over = recover',
    subFormula: 'hit the books = study hard · out of the question = impossible · up in the air = undecided · in the same boat = same situation',
    whenToUse:
      'Setiap kali Speaker B memakai frasa idiomatik yang tidak bisa diterjemahkan kata per kata secara literal.',
    exampleProblem: 'Woman: "They had to put off the seminar until next Thursday."',
    exampleSteps: 'Phrasal verb "put off" selalu bermakna menunda (postpone/reschedule), bukan membatalkan permanen.',
    exampleAnswer: 'The seminar has been postponed',
    trapWarning: 'Hati-hati makna literal: "hit the books" bukan memukul buku, dan "cost an arm and a leg" berarti sangat mahal.',
    matchKeywords: ['idiom', 'phrasal verb', 'put off', 'call off', 'turn down', 'get over', 'hit the books', 'boat'],
  },
  {
    id: 'frm-toefl-list-suggest-agree',
    group: 'TOEFL_LISTENING',
    title: 'Suggestions, Emphatic Agreement & Surprise Assumptions',
    badge: 'Pola Rutin',
    targetTime: '≤ 12 detik',
    formula: 'Why not / How about / Let’s → Suggests | Tell me about it / I’ll say → Strongly Agrees',
    subFormula: 'Surprise ("Then you DID pass!" / "So she IS coming!"): Speaker B sebelumnya mengira SEBALIKNYA',
    whenToUse:
      'Saat Speaker B memberi saran, menyatakan setuju penuh secara idiomatik, atau kaget dengan penekanan nada pada auxiliary (did/is/was).',
    exampleProblem: 'Man: "The acoustics in this lecture hall are terrible." — Woman: "Tell me about it!"',
    exampleSteps: '"Tell me about it" BUKAN meminta penjelasan, melainkan idiom persetujuan penuh ("I completely agree").',
    exampleAnswer: 'She strongly agrees that the acoustics are poor',
    trapWarning: 'Pada "So you DID finish the project!", pertanyaan selalu menanyakan apa yang DIKIRA pembicara sebelumnya (ia mengira belum selesai).',
    matchKeywords: ['suggestion', 'agreement', 'surprise', 'emphatic', 'tell me about it', 'how about', 'agree'],
  },
  {
    id: 'frm-toefl-list-partbc',
    group: 'TOEFL_LISTENING',
    title: 'Read-Ahead & Alur Kronologis Part B & C (Dialog & Kuliah)',
    badge: '40% Section 1',
    targetTime: '15 dtk awal',
    formula: 'Baca Opsi Dulu (Read-Ahead) → 15 Detik Pertama = Main Topic → Urutan Soal = Urutan Audio',
    subFormula: 'Kalimat penutup dialog/kuliah hampir selalu menjawab "What will the speaker probably do/discuss next?"',
    whenToUse:
      'Saat jeda instruksi sebelum Longer Conversations (Part B) dan Academic Mini-Lectures (Part C) diputar.',
    exampleProblem: 'Sebelum audio Part C mulai, 4 opsi soal #1 menyebut: marine life, deep-sea light, coral reefs, ocean currents.',
    exampleSteps: 'Prediksi topik: biologi laut. Tangkap kalimat pembuka profesor untuk Soal #1, lalu ikuti rincian secara berurutan untuk Soal #2–#4.',
    exampleAnswer: 'Kunci topik utama sejak 2 kalimat pertama',
    trapWarning: 'Jangan panik jika mendengar istilah ilmiah asing di Part C — ETS selalu menjelaskan definisinya tepat di kalimat berikutnya.',
    matchKeywords: ['part b', 'part c', 'longer conversation', 'academic talk', 'advisor', 'lecture'],
  },

  // ======================== SECTION 2: STRUCTURE & WRITTEN EXPRESSION (7 KARTU) ========================
  {
    id: 'frm-toefl-str-sv-core',
    group: 'TOEFL_STRUCTURE',
    title: 'Hukum Wajib S + V, Jumlah Connector & Jebakan Preposisi',
    badge: 'Pola #1 ETS',
    targetTime: '≤ 20 detik',
    formula: '1 Klausa = Wajib 1 Subject + 1 Verb | Jumlah Connector = Jumlah Verb − 1',
    subFormula: 'Coret frasa preposisi (of/in/on/with/along with)! · The number of = Singular (is) · A number of = Plural (are)',
    whenToUse:
      'Langkah pertama di SEMUA soal Structure No. 1–15 dan pengecekan Subject-Verb Agreement di Written Expression.',
    exampleProblem: 'The collection of ancient ceramic vessels _____ displayed in the east wing.',
    exampleSteps: 'Coret "of ancient ceramic vessels" (prepositional phrase) → Subject asli = "The collection" (tunggal) → butuh Verb tunggal "is".',
    exampleAnswer: 'is',
    trapWarning: 'Jangan mencocokkan Verb dengan kata benda jamak di belakang "of" (vessels)! Cek juga "One of the + Plural Noun" → Verb tetap SINGULAR.',
    matchKeywords: ['subject-verb', 'subject & verb', 'prepositional', 'number of', 'one of the', 'every / each'],
  },
  {
    id: 'frm-toefl-str-appositive',
    group: 'TOEFL_STRUCTURE',
    title: 'Rumus Appositive (Di Antara 2 Koma / Awal Kalimat)',
    badge: 'Lumbung Poin',
    targetTime: '≤ 15 detik',
    formula: 'S, [Appositive = Noun Phrase], V  |  [Appositive = Noun Phrase], S + V',
    subFormula: 'ATURAN MUTLAK: Di dalam Appositive TIDAK BOLEH ada Subject/Verb utama tambahan!',
    whenToUse:
      'Saat melihat dua koma mengapit bagian kosong di tengah kalimat atau bagian kosong di awal kalimat diikuti koma lalu Subject + Verb.',
    exampleProblem: 'Marie Curie, _____ to win two Nobel Prizes, pioneered research on radioactivity.',
    exampleSteps: 'Sudah ada Subject (Marie Curie) dan Verb (pioneered) → bagian antara koma wajib Noun Phrase tanpa verb utama.',
    exampleAnswer: 'the first person (Noun Phrase murni)',
    trapWarning: 'Langsung coret opsi yang diawali "who was...", "she was...", atau mengandung Verb utama jika kalimat sudah punya Verb utama.',
    matchKeywords: ['appositive', 'main verb', 'initial', 'phrase'],
  },
  {
    id: 'frm-toefl-str-clauses-reduced',
    group: 'TOEFL_STRUCTURE',
    title: 'Adverb Clause vs Preposition & Reduced Clause (V-ing vs V3)',
    badge: 'Wajib Kuasai',
    targetTime: '≤ 25 detik',
    formula: 'Although / Because + S + V  |  Despite / Because of + Noun Phrase',
    subFormula: 'Reduced Clause: Makna AKTIF = V-ing (conducting) · Makna PASIF = V3 (signed / discovered — tanpa be)',
    whenToUse:
      'Saat memilih kata hubung pertentangan/sebab-akibat atau bentuk participle (V-ing vs V3) yang menerangkan kata benda atau di awal kalimat.',
    exampleProblem: 'The manuscript _____ in the desert cave dates back to the third century.',
    exampleSteps: 'Sudah ada Verb utama ("dates back"). Naskah itu "ditemukan" (makna PASIF) → gunakan Reduced Adjective Clause bentuk V3 ("discovered").',
    exampleAnswer: 'discovered (V3 pasif)',
    trapWarning: 'Jangan pernah menulis "Despite of..." (yang benar: "Despite" tanpa "of", atau "In spite of").',
    matchKeywords: ['reduced', 'participle', 'although', 'despite', 'because', 'clause', 'noun clause', 'relative'],
  },
  {
    id: 'frm-toefl-str-inversion',
    group: 'TOEFL_STRUCTURE',
    title: 'Negative, Place & Conditional Inversion (Skor 550+)',
    badge: 'Pembeda 550+',
    targetTime: '≤ 20 detik',
    formula: 'Negative Awal (Never/Rarely/Not only/Only after) + Aux + S + V',
    subFormula: 'Conditional Tanpa "If": Had + S + V3 (Type 3) · Were + S (Type 2) · Should + S + V1 (Type 1)',
    whenToUse:
      'Begitu kata pertama kalimat adalah ekspresi negatif (Rarely, Never, Seldom, Not only, Only after/by) atau klausa pengandaian tanpa "if".',
    exampleProblem: 'Rarely _____ such an intense geomagnetic storm been recorded near the equator.',
    exampleSteps: '"Rarely" di awal kalimat memicu inversi → Aux ("has") harus mendahului Subject ("such an intense geomagnetic storm") sebelum V3 ("been recorded").',
    exampleAnswer: 'has',
    trapWarning: 'Pada "Only after + klausa, [Aux + S + V]", inversi terjadi pada KLAUSA UTAMA (setelah koma), bukan di dalam klausa setelah "Only after"!',
    matchKeywords: ['inversion', 'negative', 'conditional', 'place expression', 'not only', 'had', 'were', 'should'],
  },
  {
    id: 'frm-toefl-str-parallel',
    group: 'TOEFL_STRUCTURE',
    title: 'Parallel Structure, Correlative Pairs & Comparison (That/Those Of)',
    badge: 'Lumbung Poin',
    targetTime: '≤ 20 detik',
    formula: 'both A and B | either A or B | neither A nor B | not only A but also B',
    subFormula: 'Perbandingan Setara: Singular → "than that of..." | Plural → "than those of..."',
    whenToUse:
      'Setiap kali melihat and, but, or, pasangan korelatif, atau perbandingan dua hal (iklim Kota A vs iklim Kota B).',
    exampleProblem: 'The mineral density of volcanic soil is significantly higher than _____ desert sand.',
    exampleSteps: 'Yang dibandingkan adalah "mineral density" (tunggal) vs kepadatan mineral pasir gurun → wajib pakai "that of".',
    exampleAnswer: 'that of',
    trapWarning: 'Cek pasangan salah di Written Expression: "neither... or" (salah → nor), "both... as well as" (salah → and), "between... to" (salah → and).',
    matchKeywords: ['parallel', 'correlative', 'comparison', 'that of', 'those of', 'both', 'between'],
  },
  {
    id: 'frm-toefl-str-double-subj',
    group: 'TOEFL_STRUCTURE',
    title: 'Double Comparative, Subjunctive & So...That vs Such...That',
    badge: 'FR Rutin ETS',
    targetTime: '≤ 20 detik',
    formula: 'The + Comparative..., the + Comparative... | Suggest/Insist/Essential + that + S + V1 (bare)',
    subFormula: 'so + Adj/Adv + that + S + V  |  such + (a/an) + Adj + Noun + that + S + V',
    whenToUse:
      'Pada kalimat "The higher..., the...", kata kerja perintah/saran (recommend, demand, insist, imperative), atau hubungan sebab-akibat so/such...that.',
    exampleProblem: 'The committee recommended that every applicant _____ the portfolio before Monday.',
    exampleSteps: 'Kata "recommended that" memicu Subjunctive Mood → wajib bare infinitive (V1 murni tanpa -s, -ed, atau is/are).',
    exampleAnswer: 'submit (atau "be" untuk bentuk pasif)',
    trapWarning: 'Jangan memakai "submits" setelah "recommended that every applicant..." meskipun subjeknya tunggal! Subjunctive selalu V1 murni.',
    matchKeywords: ['double comparative', 'subjunctive', 'so...that', 'such...that', 'comparative', 'causative'],
  },
  {
    id: 'frm-toefl-we-checklist',
    group: 'TOEFL_STRUCTURE',
    title: 'Checklist 4 Detik Written Expression (No. 16–40 Error ID)',
    badge: '25 Soal WE',
    targetTime: '≤ 25 detik',
    formula: 'Cek Urut: (1) Word Form (Adj+N · Adv+V) → (2) Uncountable (tanpa -s) → (3) Prep + V-ing → (4) Pronoun',
    subFormula: 'Uncountable Wajib Hafal: information, equipment, research, furniture, evidence (pakai much/little, BUKAN many/few)',
    whenToUse:
      'Untuk memindai 4 kata bergaris bawah (A, B, C, D) pada 25 soal Written Expression dengan cepat dan sistematis.',
    exampleProblem: 'The laboratory purchased several new [equipments] to measure thermal conductivity accurately.',
    exampleSteps: '"equipment" adalah Uncountable Noun → tidak pernah boleh diberi akhiran "-s" dan tidak dipasangkan dengan "many/several".',
    exampleAnswer: 'equipments (seharusnya: equipment / pieces of equipment)',
    trapWarning: 'Waspadai jebakan "Preposition + to": frasa seperti "dedicated to", "look forward to", "accustomed to" wajib diikuti V-ing (Gerund), bukan V1!',
    matchKeywords: ['written expression', 'word form', 'uncountable', 'gerund', 'pronoun', 'another', 'alike', 'few vs little', 'person vs field'],
  },

  // ======================== SECTION 3: READING COMPREHENSION (5 KARTU) ========================
  {
    id: 'frm-toefl-read-mainidea',
    group: 'TOEFL_READING',
    title: 'Rumus Skimming Main Idea & Primary Purpose',
    badge: '5 dari 5 Teks',
    targetTime: '≤ 45 detik',
    formula: 'Main Idea = Sintesis Kalimat Pertama Paragraf 1 + Paragraf 2 + Paragraf 3',
    subFormula: 'Eliminasi 2 Ekstrem: Coret opsi TERLALU SEMPIT (hanya 1 detail) & TERLALU LUAS (melebihi teks)',
    whenToUse:
      'Pada pertanyaan pembuka setiap bacaan: "What does the passage mainly discuss?", "What is the main topic?", atau "What is the author’s main purpose?".',
    exampleProblem: 'P1 membahas asumsi lama laut dalam; P2 penemuan ventilasi hidrotermal 1977; P3 mekanisme kemosintesis.',
    exampleSteps: 'Gabungkan 3 kalimat pembuka → tolak opsi yang hanya menyebut tahun 1977 (terlalu sempit). Pilih rangkuman ekosistem ventilasi laut dalam.',
    exampleAnswer: 'Opsi yang merangkum seluruh paragraf secara proporsional',
    trapWarning: 'Opsi yang mengutip satu kalimat teks secara persis sering menjadi jebakan karena hanya mewakili 1 paragraf, bukan keseluruhan teks.',
    matchKeywords: ['main idea', 'main purpose', 'rhetorical', 'purpose', 'organization'],
  },
  {
    id: 'frm-toefl-read-detail-order',
    group: 'TOEFL_READING',
    title: 'Question-First Scanning & Aturan Urutan Paragraf',
    badge: '40% Section 3',
    targetTime: '≤ 50 detik',
    formula: 'Baca Soal Dulu → Ambil Keyword Unik (Nama/Angka/Istilah) → Scan Teks → Cari Parafrase',
    subFormula: 'Urutan soal Reading ITP SELALU mengalir urut dari atas (Paragraf 1) ke bawah (Paragraf terakhir)!',
    whenToUse:
      'Untuk soal Stated Detail ("According to the passage...", "Which of the following is true about...").',
    exampleProblem: 'Soal #2 sudah ketemu di akhir Paragraf 1; Soal #3 menanyakan "Why did the coral lose its color?"',
    exampleSteps: 'Tidak perlu baca ulang dari awal! Mulai scan tepat di bawah lokasi jawaban Soal #2 (Paragraf 2) dengan keyword "coral / color".',
    exampleAnswer: 'Parafrase kalimat yang memuat keyword di Paragraf 2',
    trapWarning: 'Jawaban benar hampir selalu berbentuk PARAFRASE (sinonim/struktur berbeda), bukan copy-paste mentah yang makna utamanya dibelokkan.',
    matchKeywords: ['stated detail', 'detail', 'according to', 'definition', 'cause'],
  },
  {
    id: 'frm-toefl-read-except',
    group: 'TOEFL_READING',
    title: 'Trik Anti-Terbalik Negative Factual (NOT / EXCEPT)',
    badge: 'Rawan Terkecoh',
    targetTime: '≤ 60 detik',
    formula: '3 Opsi = BENAR di Teks (Coret!) | 1 Opsi = SALAH atau TIDAK DISEBUTKAN = Jawaban Benar',
    subFormula: 'Beri tanda silang (✗) di tiap opsi yang terbukti ada di teks agar tidak salah pilih karena buru-buru',
    whenToUse:
      'Setiap kali melihat huruf kapital "NOT", "EXCEPT", atau "LEAST likely" pada pertanyaan Reading.',
    exampleProblem: 'All of the following are mentioned as factors causing tulip striping EXCEPT...',
    exampleSteps: 'Scan daftar faktor di paragraf terkait → centang/coret 3 faktor yang disebut teks → 1 opsi yang tidak disebut/bertentangan adalah kunci.',
    exampleAnswer: 'Satu-satunya opsi yang absen atau bertolak belakang dengan teks',
    trapWarning: 'Kesalahan tersering: peserta terburu-buru melihat opsi A cocok dengan teks lalu langsung klik A — lupa bahwa soal memakai kata EXCEPT!',
    matchKeywords: ['except', 'negative factual', 'not mentioned', 'not true'],
  },
  {
    id: 'frm-toefl-read-vocab-ref',
    group: 'TOEFL_READING',
    title: 'Lumbung Poin ≤ 35 Detik: Vocabulary-in-Context & Pronoun Reference',
    badge: 'Poin Tercepat',
    targetTime: '≤ 35 detik',
    formula: 'Vocab: Cek Petunjuk Konteks (koma/kontras/contoh) + Uji Substitusi | Reference: Lihat KE BELAKANG + Cek Singular/Plural',
    subFormula: 'Pronoun "it/its/this" → wajib Noun TUNGGAL sebelumnya · "they/them/their/these" → wajib Noun JAMAK sebelumnya',
    whenToUse:
      'Pada soal "The word X in paragraph Y is closest in meaning to..." dan "The word they/it in paragraph Y refers to...".',
    exampleProblem: '"...once regarded as a barren desert populated only by sparse scavengers." Arti kata "barren"?',
    exampleSteps: 'Konteks "desert" + "only by sparse scavengers" = nyaris tanpa kehidupan → uji substitusi "lifeless desert" → cocok sempurna!',
    exampleAnswer: 'lifeless (tandus / hampa kehidupan)',
    trapWarning: 'Pada Pronoun Reference, langsung coret opsi yang jumlahnya (singular vs plural) tidak cocok dengan kata gantinya sebelum membaca panjang.',
    matchKeywords: ['vocabulary', 'pronoun reference', 'reference', 'context', 'closest in meaning'],
  },
  {
    id: 'frm-toefl-read-inference',
    group: 'TOEFL_READING',
    title: 'Rumus Inference & Transition (1 Langkah Logis Tanpa Ekstrem)',
    badge: 'HOTS Reading',
    targetTime: '≤ 55 detik',
    formula: 'Inference Sah = Fakta Teks + 1 Langkah Deduksi Logis | Coret Kata Ekstrem (always, never, all, only)',
    subFormula: 'Transition: "Preceding paragraph" → baca Kalimat PERTAMA teks · "Following paragraph" → baca Kalimat TERAKHIR teks',
    whenToUse:
      'Pada soal "It can be inferred/implied from the passage that..." dan soal transisi paragraf sebelum/sesudah teks.',
    exampleProblem: 'Teks menyebut: "Unlike tropospheric ash that settles within days, stratospheric aerosols persist for years." Apa inferensinya?',
    exampleSteps: 'Tarik 1 langkah logis dari perbandingan "days vs years" → dampak iklim letusan stratosfer berlangsung jauh lebih lama daripada troposfer.',
    exampleAnswer: 'Simpulan proporsional yang 100% berakar dari kontras teks',
    trapWarning: 'Jangan memakai pengetahuan umum di luar teks! Opsi yang benar di dunia nyata tetap SALAH jika tidak didukung premis di dalam bacaan.',
    matchKeywords: ['inference', 'inferred', 'implied', 'author', 'transition'],
  },
];

export function matchQuestionsForToeflFormula(
  card: ToeflFastFormulaCard,
  allQuestions: UniversalQuestion[]
): UniversalQuestion[] {
  const catOnly = allQuestions.filter((q) => q.category === (card.group as ExamCategory));
  const kws = card.matchKeywords.map((k) => k.toLowerCase());
  const strict = catOnly.filter((q) => {
    const hay = `${q.subtopic} ${q.patternName ?? ''} ${q.prompt} ${q.mnemonic ?? ''} ${q.fastTrick ?? ''} ${q.toeflPart ?? ''}`.toLowerCase();
    return kws.some((kw) => hay.includes(kw));
  });
  if (strict.length >= 3) return strict.slice(0, 15);
  const seen = new Set(strict.map((q) => q.id));
  const merged = [...strict];
  for (const q of catOnly) {
    if (!seen.has(q.id)) {
      seen.add(q.id);
      merged.push(q);
    }
    if (merged.length >= 10) break;
  }
  return merged;
}
