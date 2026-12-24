# Design — BelajarPas

## 1. Arah Visual
Soft, minimalist, interaktif. Permukaan bersih, warna pastel rendah saturasi, sudut membulat, bayangan halus, ruang kosong lega. Interaksi terasa ringan lewat hover/selected state dan transisi pendek — tanpa animasi berat atau pustaka UI.

**Prinsip:**
- Satu fokus per layar, maksimal satu CTA utama.
- Teks gelap di atas latar terang, kontras aman (≥ 4.5:1 untuk body).
- Warna aksen hanya untuk menandai gaya belajar, progres, dan aksi utama.
- Tanpa gambar eksternal; dekorasi dari bentuk CSS/SVG inline.

## 2. Sistem Warna
| Peran | Token | Hex | Pemakaian |
|---|---|---|---|
| Latar halaman | `canvas` | `#FAF8F5` | Background seluruh aplikasi |
| Permukaan kartu | `surface` | `#FFFFFF` | Kartu soal, kartu hasil, form |
| Teks utama | `ink` | `#2E3330` | Judul, pertanyaan |
| Teks sekunder | `muted` | `#6B726E` | Subjudul, keterangan, label |
| Border halus | `line` | `#E8E5E0` | Garis kartu & input |
| CTA utama | `primary` | `#5F8D7E` | Tombol `Mulai Kuis`, `Lihat Hasil` |
| CTA hover | `primary-dark` | `#4E786A` | State hover/focus |
| Latar CTA lembut | `primary-soft` | `#E7F1EC` | Badge, highlight netral |

**Warna per gaya belajar:**
| Gaya | Aksen | Latar lembut | Hex aksen | Hex latar |
|---|---|---|---|---|
| Visual | Lavender | Lavender mist | `#7E72C4` | `#F0EDFB` |
| Auditori | Sage | Sage mist | `#5F8D7E` | `#E7F1EC` |
| Kinestetik | Peach | Peach mist | `#C97C5D` | `#FBEDE5` |

Error: `#C25B53` dengan latar `#FDECEA`. Teks di atas latar lembut tetap memakai `ink` / aksen gelap agar kontras terjaga.

## 3. Tipografi
- **Font:** `Plus Jakarta Sans` (Google Fonts, dengan fallback `system-ui, -apple-system, sans-serif`). lighter: cukup system font bila ingin nol request eksternal.
- **Skala:**
  - Hero H1: `clamp(2rem, 5vw, 3.25rem)`, weight 700, leading 1.15, tracking -0.02em
  - Judul layar (H2): `1.75rem–2.25rem`, weight 700
  - Pertanyaan: `1.25rem–1.5rem`, weight 600
  - Body: `1rem`, leading 1.6
  - Label/meta: `0.8125rem–0.875rem`, weight 500–600
- Maksimal lebar teks ±65 karakter untuk kenyamanan baca.

## 4. Spacing, Radius, Elevasi
- **Container:** `max-w-5xl` (landing), `max-w-2xl` (kuis, form, hasil).
- **Padding:** `16px` mobile, `24px` sm, `48px` lg; jarak antar seksi `72px–96px`.
- **Radius:** `12px` input & tombol, `16px` opsi, `24px` kartu besar, `9999px` badge & progress bar.
- **Bayangan:** `0 1px 2px rgba(46,51,48,.04), 0 8px 24px rgba(46,51,48,.05)` pada kartu utama; tanpa bayangan tebal.
- **Border:** `1px solid #E8E5E0`, menjadi aksen 2px saat opsi dipilih.
- **Target sentuh:** tombol & opsi minimal `48px` tinggi.

## 5. Layout per Layar

### 5.1 Landing Page
```
┌──────────────────────────────────────────────┐
│ ◉ BelajarPas        Tentang  Cara Kerja [Mulai Kuis] │  sticky, blur tipis
├──────────────────────────────────────────────┤
│  [kiri]                        [kanan]        │
│  Badge:KENALI GAYA BELAJARMU    Ilustrasi     │
│  H1: Kenali cara belajarmu,     abstrak:      │
│      belajar jadi lebih pas     3 kartu       │
│  Subjudul 1–2 kalimat          melayang      │
│  [Mulai Kuis]                  (V/A/K)       │
│  8 pertanyaan · ±2 menit · gratis            │
├──────────────────────────────────────────────┤
│  Tiga Gaya Belajar                            │
│  ┌────────┐ ┌────────┐ ┌────────┐             │
│  │ Visual │ │Auditori│ │Kinest. │  kartu warna│
│  └────────┘ └────────┘ └────────┘             │
├──────────────────────────────────────────────┤
│  Cara Kerja: 1 Jawab 8 soal → 2 Isi identitas │
│              → 3 Lihat hasil & tips           │
├──────────────────────────────────────────────┤
│  BelajarPas · hasil refleksi ringan, bukan tes │
└──────────────────────────────────────────────┘
```
Mobile: hero 1 kolom (teks lalu ilustrasi diperkecil/sembunyikan), header menyisakan logo + tombol CTA, 3 kartu bertumpuk.

### 5.2 Kuis
```
┌────────────────────────────────────────┐
│ ◉ BelajarPas                    Keluar │
│ ████████████░░░░░░  Pertanyaan 3 dari 8│
│                                        │
│ ┌────────────────────────────────────┐ │
│ │ Saat mengerjakan tugas kelompok...  │ │
│ │                                    │ │
│ │ ┌────────────────────────────────┐ │ │
│ │ │  A  Menjadi penyampai...    ○  │ │ │
│ │ └────────────────────────────────┘ │ │
│ │ ┌────────────────────────────────┐ │ │
│ │ │  B  Membangun prototipe...  ○  │ │ │
│ │ └────────────────────────────────┘ │ │
│ │ ┌────────────────────────────────┐ │ │
│ │ │  C  Merapikan catatan...    ●  │ │ │  ← dipilih: border aksen + latar soft
│ │ └────────────────────────────────┘ │ │
│ └────────────────────────────────────┘ │
│  ← Kembali                             │
└────────────────────────────────────────┘
```
- Klik opsi → tandai terpilih ~180ms, lalu lanjut otomatis ke soal berikutnya.
- Soal 8 → klik opsi langsung ke formulir identitas.
- `Kembali` di soal 1 kembali ke landing; `Keluar` kembali ke landing & reset state.
- Opsi memakai `<input type="radio">` asli ( visually hidden ) di dalam `<label>` supaya keyboard & screen reader bekerja.

### 5.3 Formulir Identitas
```
┌────────────────────────────────────────┐
│  Hampir selesai                        │
│  Siapa yang akan menerima hasil ini?    │
│                                        │
│  Nama                                  │
│  ┌────────────────────────────────────┐│
│  │ Nama lengkap                       ││
│  └────────────────────────────────────┘│
│  Email                                 │
│  ┌────────────────────────────────────┐│
│  │ nama@email.com                     ││
│  └────────────────────────────────────┘│
│  ⓘ Nama & email hanya untuk tampilan   │
│    hasil. Tidak disimpan atau dikirim.  │
│                                        │
│  [ Lihat Hasil ]                       │
│  ← Kembali ke Pertanyaan 8             │
└────────────────────────────────────────┘
```
- Error inline muncul di bawah field, berwarna `#C25B53`, dengan ikon kecil; border input berubah merah.
- Tombol `Lihat Hasil` memakai `type="submit"` + validasi HTML5 (`required`, `minLength={2}`, `type="email"`) didampingi pesan kustom.

### 5.4 Halaman Hasil
```
┌────────────────────────────────────────┐
│  Hai, Rani!                            │
│  ┌──────────────────────────────────┐  │
│  │ ● GAYA BELAJARMU: VISUAL         │  │  badge warna lavender
│  └──────────────────────────────────┘  │
│  H2: Belajar paling pas saat kamu bisa │
│      melihat dan memetakan informasi.  │
│  Deskripsi 1–2 kalimat.                │
│                                        │
│  Proporsi jawabanmu                    │
│  Visual    ████████████░░░░  5/8  63%  │
│  Auditori  █████░░░░░░░░░░░  2/8  25%  │
│  Kinest.   ██░░░░░░░░░░░░░░  1/8  12%  │
│                                        │
│  ┌──────────────────────────────────┐  │
│  │ Tips belajar untukmu              │  │
│  │ 1. Buat mind map per bab...       │  │
│  │ 2. Pakai warna berbeda...         │  │
│  │ 3. ...                            │  │
│  │ 4. ...                            │  │
│  └──────────────────────────────────┘  │
│  [ Ulangi Kuis ]   Kembali ke Beranda  │
│  Catatan: identitas tidak disimpan.    │
└────────────────────────────────────────┘
```
- Warna badge, judul aksen, dan bar mengikuti gaya dominan; bar gaya lain tetap memakai warna gayanya sendiri.
- Tip ditampilkan sebagai daftar bernomor sederhana dengan ikon centang/angka small di latar warna gaya.

## 6. Interaksi & Animasi
| Elemen | Interaksi |
|---|---|
| Tombol CTA | hover: darken + `translateY(-1px)`; active: `translateY(0)`; focus-visible: ring 3px aksen |
| Opsi kuis | hover: border aksen lembut + latar `#FAF8F5`; dipilih: border 2px aksen gaya + latar soft + ikon centang; transisi `150ms ease-out` |
| Progress bar | lebar `transition-[width] duration-300 ease-out` |
| Perpindahan layar | fade + sedikit naik (`translateY(8px) → 0`, `220ms`) via satu class CSS |
| Input form | focus: border `primary` + ring lembut; error: border & teks merah |
| Hasil | bar proporsi animasi lebar dari 0 ke nilai akhir (`500ms ease-out`) |

Semua animasi dimatikan/dipermudah pada `@media (prefers-reduced-motion: reduce)`. Tidak ada library animasi.

## 7. Aksesibilitas
- Satu `<h1>` per layar; urutan heading logis.
- Radio group kuis memakai `<fieldset>` + `<legend>` untuk pertanyaan, 3 `<label>` berisi `<input type="radio">`.
- `aria-live="polite"` pada indikator progres & pesan error.
- `focus-visible` terlihat di semua elemen interaktif; fokus otomatis ke heading pertanyaan saat soal berganti (opsional, bila tidak mengganggu).
- Kontras: `ink #2E3330` di `canvas #FAF8F5` ≈ 12.6:1; `muted #6B726E` di `#FAF8F5` ≈ 4.9:1; aksen dipakai untuk border/badge, bukan teks body kecil.
- Tombol `Keluar`/`Kembali` punya `aria-label` deskriptif bila teksnya ambigu.

## 8. Responsif
| Breakpoint | Perilaku |
|---|---|
| `< 640px` | 1 kolom, header ringkas (logo + CTA), padding 16px, hero tanpa ilustrasi besar, kartu opsi full-width |
| `640–1023px` | Container lebih lega, kartu gaya 3 kolom atau 2+1, teks pertanyaan lebih besar |
| `≥ 1024px` | Hero 2 kolom, 3 kartu gaya sejajar, container `max-w-5xl` / konten kuis `max-w-2xl` tetap terpusat |

## 9. Implementasi Ringkas
- **Tailwind CSS v4** dengan `@import "tailwindcss";` di `src/index.css` + `@theme` untuk token warna & font; plugin `@tailwindcss/vite` di `vite.config.js` (tanpa `tailwind.config.js`).
- **Komponen:** `Header`, `LandingPage`, `QuizScreen`, `IdentityForm`, `ResultScreen`, `StyleBadge`.
- **State utama di `App.jsx`:** `screen`, `currentIndex`, `answers`, `identity`; fungsi murni di `src/lib/scoring.js` (`calculateResult(answers) → { dominant, scores, percentages, total }`).
- **Cek mandiri:** satu file `src/lib/scoring.test.js` berbasis `node:assert` (tanpa framework) menguji skor, tie-break soal 8, prioritas V>A>K, dan total persentase 100%.
- **Vercel:** Framework Preset `Vite`, build `npm run build`, output `dist`; tanpa env var.

## 10. Yang Dilewatkan (ponytail)
- Tanpa router/URL per layar: alur linier cukup dengan state React. Tambahkan `react-router` bila butuh deep-link ke hasil atau tombol Back browser per langkah.
- Tanpa penyimpanan session: sesuai syarat dummy. Tambahkan `sessionStorage` hanya bila pengguna minta jawaban bertahan saat refresh.
- Tanpa pustaka ikon/animasi: SVG inline + CSS cukup untuk skala ini.
