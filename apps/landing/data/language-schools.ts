import type { LocalizedText } from "@/lib/i18n";

/**
 * ============================================================================
 *  DATA SEKOLAH BAHASA JEPANG — halaman landing /study-info
 * ============================================================================
 *
 * ⚠️ SEMUA DATA DI BAWAH MASIH CONTOH (isPlaceholder: true).
 *    Ganti dengan data sekolah asli yang sudah bekerja sama dengan Nande Nihon.
 *    Selama `isPlaceholder` true, kartu menampilkan label "Contoh".
 *
 * Cara menambah sekolah (lihat juga docs/paid-class-packages-and-study-info.md):
 *   1. Copy satu objek, ubah `slug` (unik, kebab-case → jadi URL /study-info/<slug>).
 *   2. Isi data. `tuitionPerYearYen: null` → tampil "Hubungi kami".
 *   3. Gambar: taruh di public/images/study-info/<slug>.jpg lalu isi `image`,
 *      atau URL upload R2. Kosongkan untuk memakai gambar placeholder.
 *   4. Set `isPlaceholder: false` setelah data sudah benar.
 *
 * Pendaftaran: tombol "Daftar lewat Nande Nihon" membuka WhatsApp admin
 * (nomor dari lib/contact.ts) dengan pesan otomatis berisi nama sekolah.
 */

export type LanguageSchool = {
  slug: string;
  name: string;
  isPlaceholder: boolean;
  city: string;
  prefecture: string;
  image?: string;
  summary: LocalizedText;
  description: LocalizedText;
  /** Intake months, e.g. ["April", "Oktober"]. */
  intakes: LocalizedText[];
  duration: LocalizedText;
  /** Approximate tuition per year in JPY. `null` = "Hubungi kami". */
  tuitionPerYearYen: number | null;
  /** Minimum Japanese level required to apply, e.g. "N5 / 150 jam belajar". */
  minimumLevel: LocalizedText;
  highlights: LocalizedText[];
  requirements: LocalizedText[];
  /** Official school website, optional. */
  website?: string;
};

export const LANGUAGE_SCHOOLS: LanguageSchool[] = [
  {
    slug: "contoh-sekolah-tokyo",
    name: "Contoh Sekolah Bahasa Jepang Tokyo",
    isPlaceholder: true,
    city: "Tokyo",
    prefecture: "Tokyo",
    summary: {
      id: "Sekolah bahasa di pusat kota dengan program persiapan universitas.",
      en: "A city-centre language school with a university preparation program.",
      ja: "大学進学準備コースのある都心の日本語学校。",
    },
    description: {
      id: "Deskripsi contoh. Jelaskan profil sekolah, suasana belajar, jumlah siswa internasional, dan dukungan yang diberikan (asrama, kerja paruh waktu, bimbingan lanjut studi).",
      en: "Sample description. Describe the school profile, learning environment, international students, and support provided (dormitory, part-time work, further-study guidance).",
      ja: "説明の例です。学校の特徴、学習環境、留学生数、サポート内容（寮、アルバイト、進学指導）などを記載してください。",
    },
    intakes: [
      { id: "April", en: "April", ja: "4月" },
      { id: "Oktober", en: "October", ja: "10月" },
    ],
    duration: { id: "1,5 – 2 tahun", en: "1.5 – 2 years", ja: "1年6か月〜2年" },
    tuitionPerYearYen: null,
    minimumLevel: { id: "N5 / 150 jam belajar", en: "N5 / 150 study hours", ja: "N5 / 学習時間150時間" },
    highlights: [
      { id: "Program persiapan universitas", en: "University preparation program", ja: "大学進学準備コース" },
      { id: "Asrama tersedia", en: "Dormitory available", ja: "寮あり" },
    ],
    requirements: [
      { id: "Ijazah minimal SMA/SMK", en: "High school diploma or equivalent", ja: "高校卒業以上" },
      { id: "Sertifikat JLPT N5 atau setara", en: "JLPT N5 certificate or equivalent", ja: "JLPT N5または同等の資格" },
      { id: "Paspor yang masih berlaku", en: "Valid passport", ja: "有効なパスポート" },
    ],
  },
  {
    slug: "contoh-sekolah-osaka",
    name: "Contoh Sekolah Bahasa Jepang Osaka",
    isPlaceholder: true,
    city: "Osaka",
    prefecture: "Osaka",
    summary: {
      id: "Fokus percakapan dan persiapan kerja di Jepang.",
      en: "Focused on conversation and preparing to work in Japan.",
      ja: "会話力と日本での就職準備に重点を置いた学校。",
    },
    description: {
      id: "Deskripsi contoh. Ganti dengan informasi sekolah asli.",
      en: "Sample description. Replace with the real school information.",
      ja: "説明の例です。実際の学校情報に置き換えてください。",
    },
    intakes: [
      { id: "Januari", en: "January", ja: "1月" },
      { id: "April", en: "April", ja: "4月" },
      { id: "Juli", en: "July", ja: "7月" },
      { id: "Oktober", en: "October", ja: "10月" },
    ],
    duration: { id: "1 – 2 tahun", en: "1 – 2 years", ja: "1年〜2年" },
    tuitionPerYearYen: null,
    minimumLevel: { id: "N5 / 150 jam belajar", en: "N5 / 150 study hours", ja: "N5 / 学習時間150時間" },
    highlights: [
      { id: "Kelas persiapan kerja", en: "Job preparation class", ja: "就職準備クラス" },
      { id: "4 kali intake per tahun", en: "4 intakes per year", ja: "年4回入学" },
    ],
    requirements: [
      { id: "Ijazah minimal SMA/SMK", en: "High school diploma or equivalent", ja: "高校卒業以上" },
      { id: "Paspor yang masih berlaku", en: "Valid passport", ja: "有効なパスポート" },
    ],
  },
  {
    slug: "contoh-sekolah-fukuoka",
    name: "Contoh Sekolah Bahasa Jepang Fukuoka",
    isPlaceholder: true,
    city: "Fukuoka",
    prefecture: "Fukuoka",
    summary: {
      id: "Biaya hidup lebih terjangkau dengan kelas kecil.",
      en: "More affordable living costs with small class sizes.",
      ja: "生活費が比較的安く、少人数クラスの学校。",
    },
    description: {
      id: "Deskripsi contoh. Ganti dengan informasi sekolah asli.",
      en: "Sample description. Replace with the real school information.",
      ja: "説明の例です。実際の学校情報に置き換えてください。",
    },
    intakes: [
      { id: "April", en: "April", ja: "4月" },
      { id: "Oktober", en: "October", ja: "10月" },
    ],
    duration: { id: "1,5 – 2 tahun", en: "1.5 – 2 years", ja: "1年6か月〜2年" },
    tuitionPerYearYen: null,
    minimumLevel: { id: "N5 / 150 jam belajar", en: "N5 / 150 study hours", ja: "N5 / 学習時間150時間" },
    highlights: [
      { id: "Kelas kecil", en: "Small classes", ja: "少人数クラス" },
      { id: "Biaya hidup terjangkau", en: "Affordable living costs", ja: "生活費が手頃" },
    ],
    requirements: [
      { id: "Ijazah minimal SMA/SMK", en: "High school diploma or equivalent", ja: "高校卒業以上" },
      { id: "Paspor yang masih berlaku", en: "Valid passport", ja: "有効なパスポート" },
    ],
  },
];

export function findSchoolBySlug(slug: string): LanguageSchool | undefined {
  return LANGUAGE_SCHOOLS.find((school) => school.slug === slug);
}
