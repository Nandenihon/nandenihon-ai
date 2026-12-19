# Paket Kelas Berbayar & Info Study — Catatan Developer

Branch: `feature/paid-class-packages-and-study-info`
App yang disentuh: **landing** saja (`apps/landing`). Student portal & admin portal **belum** diubah.

Dokumen ini menjelaskan apa yang sudah dibuat, file mana yang perlu diedit, dan
langkah lanjutan yang **belum** dikerjakan.

---

## Ringkasan

| # | Fitur | Status | URL |
|---|-------|--------|-----|
| 1 | Template paket kelas (N5 Basic gratis, N5 Menengah / N5 Lanjutan / N4 berbayar) | ✅ Tampilan di landing (harga masih "segera diumumkan") | `/class#paket` |
| 2 | Halaman Info Study (sekolah bahasa Jepang + daftar via Nande Nihon) | ✅ Halaman list + detail, data masih contoh | `/study-info`, `/study-info/<slug>` |
| 3 | Catatan / workflow ini | ✅ | `docs/paid-class-packages-and-study-info.md` |

Semua teks UI tersedia dalam 3 bahasa (ID / EN / JA) lewat `?lang=en` / `?lang=ja`.

---

## 1. Paket Kelas

### Rencana founder

| Paket | Level kelas (`classLevel`) | Status |
|-------|---------------------------|--------|
| N5 Basic | `N5 Basic` | Gratis |
| N5 Menengah (intermediate) | `N5 Menengah` | Berbayar |
| N5 Lanjutan (advanced) | `N5 Lanjutan` | Berbayar |
| N4 | `N4` | Berbayar |

> `classLevel` **sengaja** sama persis dengan pilihan "Level soal test" di admin
> portal (Portal Kelas → `TEST_LEVELS` di
> `apps/admin-portal/app/components/EnrollmentClassManager.tsx` dan
> `VALID_TEST_LEVELS` di `apps/admin-portal/app/api/enrollment/classes/route.ts`).
> Jadi setiap kelas di database sudah otomatis "tahu" dia masuk paket apa lewat
> kolom `enrollment_classes.level`. Jangan ubah salah satunya tanpa mengubah yang lain.

### File

| File | Isi |
|------|-----|
| `apps/landing/data/class-packages.ts` | **Sumber data paket** (harga, benefit, badge). Edit di sini. |
| `apps/landing/components/class/PackageSection.tsx` | Tampilan kartu paket. |
| `apps/landing/app/class/page.tsx` | Section dipasang di bawah hero halaman `/class`. |
| `apps/landing/lib/i18n.ts` → `classPackages` | Teks judul/tombol section (ID/EN/JA). |

### Cara mengubah paket (tanpa sentuh komponen)

Buka `apps/landing/data/class-packages.ts`:

```ts
{
  id: "n5-intermediate",
  classLevel: "N5 Menengah",
  isFree: false,
  price: null,            // null  → "Harga segera diumumkan"
                          // 750000 → "Rp 750.000 / program"
  originalPrice: 900000,  // opsional, tampil dicoret (promo)
  highlighted: true,      // kartu diberi border biru
  badge: { id: "Paling Populer" },
  benefits: [
    { text: { id: "Kelas live via Zoom" }, included: true },   // ✔
    { text: { id: "Sertifikat" },          included: false },  // ✘ dicoret
  ],
}
```

- Teks bertipe `LocalizedText` = `{ id, en?, ja? }`. `id` wajib; `en`/`ja` kosong → otomatis pakai `id`.
- Urutan kartu = urutan di array `CLASS_PACKAGES`.
- ⚠️ Semua benefit saat ini **placeholder** — tunggu keputusan founder.
- Tombol "Daftar Sekarang" → `<student portal>/register` (pendaftaran memang lewat student portal).
- Link "Tanya paket via WhatsApp" → nomor di `apps/landing/lib/contact.ts`.

### ⚠️ Yang BELUM tersambung (penting!)

Section paket **hanya tampilan**. Alur pendaftaran/pembayaran yang sebenarnya masih:

```
Student portal: register → Pilih Kelas & Tes → lolos tes → bayar Rp50.000 (QRIS) → admin verifikasi → jadi student
```

Nominal **Rp50.000 di-hardcode** di dua tempat:

- `apps/student-portal/app/api/payment/route.ts` (`PAYMENT_AMOUNT`) ← yang disimpan ke DB
- `apps/student-portal/app/dashboard/payment/page.tsx` (`PAYMENT_AMOUNT`) ← yang ditampilkan

Belum ada perbedaan gratis vs berbayar — N5 Basic pun tetap diminta bayar.

### Workflow lanjutan (rekomendasi urutan)

**Tahap A — Finalisasi konten (non-teknis, cukup edit data)**
1. Minta founder mengisi tabel: nama paket, harga, harga promo (jika ada), daftar benefit.
2. Update `apps/landing/data/class-packages.ts`, cek `/class#paket` di 3 bahasa.

**Tahap B — Pindahkan data paket ke package bersama**
Supaya student portal & admin bisa memakai data yang sama:
1. Pindahkan `class-packages.ts` ke `packages/types/src/class-package.ts`
   (ganti import `LocalizedText` → definisikan di `@repo/types`), export dari `packages/types/src/index.ts`.
2. Landing: ganti import `@/data/class-packages` → `@repo/types`.

**Tahap C — Sambungkan ke pembayaran student portal**
1. `GET/POST /api/payment` (student portal): hitung nominal **di server** dari
   `findPackageByClassLevel(attempt.class_level).price` — jangan pernah percaya `amount` dari client.
   (Query `findPassedAttemptWithoutPayment` di `packages/database/src/admission-test-mysql.ts`
   perlu ikut mengembalikan `c.level`.)
2. Halaman pembayaran: tampilkan nominal dari response API, bukan konstanta.
3. **Paket gratis (N5 Basic)**: putuskan bersama founder/admin —
   a) lolos tes langsung jadi student (auto-verify, buat fungsi baru yang memanggil logika
   yang sama dengan `verifyPayment` tanpa bukti bayar), atau
   b) tetap lewat antrean admin tanpa upload bukti.
4. Selama `price === null` untuk paket berbayar → tampilkan "harga belum tersedia" dan
   **blok** pembayaran (jangan jatuh ke Rp0).
5. Katalog kelas (`apps/student-portal/app/dashboard/class-catalog/page.tsx`): tampilkan
   badge paket + harga per kelas.
   Catatan bug yang ada: filter level di katalog memakai `N5/N4/N3/...` sedangkan kelas
   tersimpan sebagai `N5 Basic`, `N5 Menengah`, dst → filter "N5" tidak akan cocok. Ganti opsi
   filternya dengan daftar `classLevel` paket.
6. Admin (Verifikasi Pembayaran / Portal Kelas): tampilkan nama paket di samping kelas.

**Tahap D (opsional) — Harga bisa diubah admin tanpa deploy**
Jika harga sering berubah: buat tabel `class_packages` (+ halaman admin CRUD), lalu
ganti sumber data dari file ke DB. Ikuti pola tabel idempotent yang sudah ada
(`CREATE TABLE IF NOT EXISTS` + `addColumnIfMissing`, lihat `packages/database/src/enrollment-mysql.ts`).
Simpan nominal di `class_test_payments.amount` saat bayar (sudah ada) supaya riwayat tidak berubah
ketika harga naik.

---

## 2. Info Study (Sekolah Bahasa Jepang)

### Konsep

Siswa melihat info sekolah bahasa di Jepang, lalu mendaftar **lewat Nande Nihon**.
Pendaftaran saat ini = tombol WhatsApp ke admin Nande Nihon dengan pesan otomatis:

> "Halo Nande Nihon, saya tertarik mendaftar ke {nama sekolah} ({kota}). Mohon info selanjutnya."

Tidak ada tabel database baru.

### File

| File | Isi |
|------|-----|
| `apps/landing/data/language-schools.ts` | **Sumber data sekolah.** Edit di sini. |
| `apps/landing/app/study-info/page.tsx` | Halaman list: hero, 4 langkah daftar, filter kota, kartu sekolah, CTA konsultasi. |
| `apps/landing/app/study-info/[slug]/page.tsx` | Halaman detail sekolah. |
| `apps/landing/components/study-info/SchoolCard.tsx` | Kartu sekolah. |
| `apps/landing/components/study-info/shared.ts` | Helper: link WhatsApp, format Yen, `withLanguage`. |
| `apps/landing/lib/i18n.ts` → `studyInfoPage`, `nav.studyInfo` | Teks UI (ID/EN/JA). |
| `apps/landing/components/layout/Navbar.tsx` | Menu **Informasi → Info Study**. |

### Menambah / mengganti sekolah

⚠️ Tiga sekolah yang ada sekarang adalah **CONTOH** (`isPlaceholder: true`, tampil label "Contoh").
Jangan rilis ke production sebelum diganti data asli dari sekolah yang benar-benar bekerja sama.

1. Copy satu objek di `LANGUAGE_SCHOOLS`.
2. `slug` unik, kebab-case → menjadi URL `/study-info/<slug>`.
3. `tuitionPerYearYen: null` → tampil "Hubungi kami"; angka → format ¥.
4. Gambar: simpan di `apps/landing/public/images/study-info/<slug>.jpg` lalu isi
   `image: "/images/study-info/<slug>.jpg"` (atau URL R2). Kosong → `placeholder.jpg`.
   (`images.unoptimized: true` di `next.config.ts`, jadi URL eksternal bisa langsung dipakai.)
5. `website` opsional → muncul link "Website resmi" di halaman detail.
6. Set `isPlaceholder: false`.
7. Filter kota muncul otomatis bila ada > 1 kota.

### Workflow lanjutan (opsional)

- **Form pendaftaran tersimpan di DB** (kalau WhatsApp tidak cukup untuk tracking):
  tabel `study_abroad_inquiries` (nama, email, WA, sekolah, intake, status), API `POST /api/study-info`
  di landing, halaman admin baru di `apps/admin-portal/app/dashboard/study-info/`
  + item sidebar di `DashboardSidebar.tsx`. Bisa meniru pola fitur Konseling
  (`apps/landing/app/api/counseling/route.ts` + `packages/database/src/counseling-mysql.ts`).
- **Data sekolah dikelola admin** (CRUD) bila jumlah sekolah banyak / sering berubah —
  pola seperti merchandise (`packages/database/src/merchandise-mysql.ts`).
- Hubungkan ke paket kelas: tampilkan "level minimal" sekolah → rekomendasi paket kelas
  Nande Nihon yang perlu diambil sebelum berangkat.

---

## Cara test lokal

```bash
npm install
npm run dev:landing
```

- `http://localhost:3000/class#paket` — 4 kartu paket, N5 Basic "Gratis", lainnya "Harga segera diumumkan".
- `http://localhost:3000/study-info` — list + filter kota; `?lang=en`, `?lang=ja`.
- `http://localhost:3000/study-info/contoh-sekolah-tokyo` — detail; tombol WhatsApp berisi nama sekolah.
- `http://localhost:3000/study-info/slug-salah` — halaman 404.
- Navbar → Informasi → Info Study (desktop & mobile).

Halaman paket dan Info Study **tidak butuh database**. `npm run build` untuk landing sudah lolos di branch ini.

### Catatan environment

Kalau build/dev gagal dengan `Cannot find module '@repo/database'` padahal file ada, kemungkinan
folder proyek pernah dipindah dan symlink `node_modules/@repo/*` masih menunjuk ke path lama.
Jalankan `npm install` di root untuk membuat ulang link workspace.
