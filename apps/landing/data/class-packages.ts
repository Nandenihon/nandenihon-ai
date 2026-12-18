import type { LocalizedText } from "@/lib/i18n";

/**
 * ============================================================================
 *  TEMPLATE PAKET KELAS — satu-satunya sumber data paket di landing /class
 * ============================================================================
 *
 * Founder plan (belum final):
 *   - N5 Basic        → GRATIS
 *   - N5 Menengah     → BERBAYAR
 *   - N5 Lanjutan     → BERBAYAR
 *   - N4              → BERBAYAR
 *
 * Cara mengubah (lihat juga docs/paid-class-packages-and-study-info.md):
 *   - Harga belum ditentukan → biarkan `price: null`, UI menampilkan "Harga segera diumumkan".
 *   - Harga sudah final      → isi `price` dalam Rupiah, contoh `price: 750000`.
 *   - Ada harga coret/promo  → isi `originalPrice` (lebih besar dari `price`).
 *   - Isi benefit paket      → edit array `benefits`. `included: false` tampil dicoret
 *                              (berguna untuk perbandingan "paket ini dapat A, B, tidak dapat C").
 *   - Teks: `id` wajib, `en` / `ja` opsional (kalau kosong otomatis pakai `id`).
 *
 * `classLevel` HARUS sama persis dengan nilai `level` kelas di admin portal
 * (Portal Kelas → "Level soal test"): "N5 Basic" | "N5 Menengah" | "N5 Lanjutan" | "N4".
 * Ini yang nanti dipakai untuk menyambungkan paket ↔ kelas ↔ pembayaran.
 *
 * ⚠️ Semua benefit di bawah masih CONTOH/PLACEHOLDER — ganti sesuai keputusan founder.
 * ⚠️ Belum tersambung ke pembayaran: student portal masih memakai nominal tetap
 *    (lihat apps/student-portal/app/api/payment/route.ts).
 */

export type ClassPackageId = "n5-basic" | "n5-intermediate" | "n5-advanced" | "n4";

/** Must match the `level` values accepted by admin-portal /api/enrollment/classes. */
export type ClassLevel = "N5 Basic" | "N5 Menengah" | "N5 Lanjutan" | "N4";

export type ClassPackageBenefit = {
  text: LocalizedText;
  /** false = shown struck-through, to compare what a tier does NOT include. */
  included: boolean;
};

export type ClassPackage = {
  id: ClassPackageId;
  classLevel: ClassLevel;
  name: LocalizedText;
  description: LocalizedText;
  isFree: boolean;
  /** Price in IDR. `null` = not decided yet ("Harga segera diumumkan"). Ignored when isFree. */
  price: number | null;
  /** Optional struck-through price for promos. */
  originalPrice?: number | null;
  /** Shown after the price, e.g. "/ program". */
  pricePeriod?: LocalizedText;
  /** Visually emphasised card (e.g. "Paling Populer"). */
  highlighted?: boolean;
  badge?: LocalizedText;
  benefits: ClassPackageBenefit[];
};

export const CLASS_PACKAGES: ClassPackage[] = [
  {
    id: "n5-basic",
    classLevel: "N5 Basic",
    name: { id: "N5 Basic", en: "N5 Basic", ja: "N5 ベーシック" },
    description: {
      id: "Mulai dari nol. Kenalan dengan huruf dan kosakata dasar bahasa Jepang.",
      en: "Start from zero. Get to know Japanese scripts and basic vocabulary.",
      ja: "ゼロからスタート。日本語の文字と基本語彙を学びます。",
    },
    isFree: true,
    price: 0,
    badge: { id: "Gratis", en: "Free", ja: "無料" },
    benefits: [
      { text: { id: "Materi Hiragana & Katakana", en: "Hiragana & Katakana materials", ja: "ひらがな・カタカナ教材" }, included: true },
      { text: { id: "Grup belajar komunitas", en: "Community study group", ja: "コミュニティ学習グループ" }, included: true },
      { text: { id: "Tes penempatan", en: "Placement test", ja: "クラス分けテスト" }, included: true },
      { text: { id: "Kelas live via Zoom bersama mentor", en: "Live Zoom class with a mentor", ja: "メンターとのZoomライブ授業" }, included: false },
      { text: { id: "Koreksi tugas personal", en: "Personal assignment feedback", ja: "課題の個別添削" }, included: false },
      { text: { id: "Sertifikat", en: "Certificate", ja: "修了証" }, included: false },
    ],
  },
  {
    id: "n5-intermediate",
    classLevel: "N5 Menengah",
    name: { id: "N5 Menengah", en: "N5 Intermediate", ja: "N5 中級" },
    description: {
      id: "Perkuat tata bahasa dan percakapan sehari-hari level N5.",
      en: "Strengthen N5 grammar and everyday conversation.",
      ja: "N5レベルの文法と日常会話を強化します。",
    },
    isFree: false,
    price: null,
    pricePeriod: { id: "/ program", en: "/ program", ja: "/ コース" },
    highlighted: true,
    badge: { id: "Paling Populer", en: "Most Popular", ja: "人気No.1" },
    benefits: [
      { text: { id: "Semua benefit N5 Basic", en: "Everything in N5 Basic", ja: "N5ベーシックの全内容" }, included: true },
      { text: { id: "Kelas live via Zoom bersama mentor", en: "Live Zoom class with a mentor", ja: "メンターとのZoomライブ授業" }, included: true },
      { text: { id: "Rekaman kelas bisa ditonton ulang", en: "Class recordings to rewatch", ja: "授業の録画視聴" }, included: true },
      { text: { id: "Tugas & koreksi personal", en: "Assignments & personal feedback", ja: "課題と個別添削" }, included: true },
      { text: { id: "Simulasi ujian JLPT", en: "JLPT mock exam", ja: "JLPT模擬試験" }, included: false },
      { text: { id: "Sertifikat", en: "Certificate", ja: "修了証" }, included: false },
    ],
  },
  {
    id: "n5-advanced",
    classLevel: "N5 Lanjutan",
    name: { id: "N5 Lanjutan", en: "N5 Advanced", ja: "N5 上級" },
    description: {
      id: "Siap ujian JLPT N5 dengan latihan soal dan simulasi.",
      en: "Get ready for the JLPT N5 with practice questions and mock exams.",
      ja: "問題演習と模擬試験でJLPT N5に備えます。",
    },
    isFree: false,
    price: null,
    pricePeriod: { id: "/ program", en: "/ program", ja: "/ コース" },
    benefits: [
      { text: { id: "Semua benefit N5 Menengah", en: "Everything in N5 Intermediate", ja: "N5中級の全内容" }, included: true },
      { text: { id: "Simulasi ujian JLPT N5", en: "JLPT N5 mock exam", ja: "JLPT N5模擬試験" }, included: true },
      { text: { id: "E-book latihan soal", en: "Practice e-book", ja: "問題集（電子書籍）" }, included: true },
      { text: { id: "Sertifikat", en: "Certificate", ja: "修了証" }, included: true },
      { text: { id: "Konsultasi belajar 1-on-1", en: "1-on-1 study consultation", ja: "1対1の学習相談" }, included: false },
    ],
  },
  {
    id: "n4",
    classLevel: "N4",
    name: { id: "N4", en: "N4", ja: "N4" },
    description: {
      id: "Naik level ke N4: tata bahasa lanjutan, kanji, dan persiapan JLPT N4.",
      en: "Level up to N4: advanced grammar, kanji, and JLPT N4 preparation.",
      ja: "N4へレベルアップ：応用文法、漢字、JLPT N4対策。",
    },
    isFree: false,
    price: null,
    pricePeriod: { id: "/ program", en: "/ program", ja: "/ コース" },
    benefits: [
      { text: { id: "Materi tata bahasa & kanji N4", en: "N4 grammar & kanji materials", ja: "N4文法・漢字教材" }, included: true },
      { text: { id: "Kelas live via Zoom bersama mentor", en: "Live Zoom class with a mentor", ja: "メンターとのZoomライブ授業" }, included: true },
      { text: { id: "Tugas & koreksi personal", en: "Assignments & personal feedback", ja: "課題と個別添削" }, included: true },
      { text: { id: "Simulasi ujian JLPT N4", en: "JLPT N4 mock exam", ja: "JLPT N4模擬試験" }, included: true },
      { text: { id: "Sertifikat", en: "Certificate", ja: "修了証" }, included: true },
      { text: { id: "Konsultasi belajar 1-on-1", en: "1-on-1 study consultation", ja: "1対1の学習相談" }, included: true },
    ],
  },
];

export function findPackageByClassLevel(level: string): ClassPackage | undefined {
  return CLASS_PACKAGES.find((item) => item.classLevel === level);
}
