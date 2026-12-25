# BelajarPas: design.md

Arah desain untuk landing page dan alur kuis BelajarPas (kuis, form nama dan email, hasil). Stack: React + Tailwind CSS v4, hosting Vercel. Isi soal, opsi jawaban, dan teks hasil mengikuti yang sudah dibuat pemilik, dokumen ini tidak mengubahnya.

Reading this as: web app kuis + landing untuk siswa SMA dan mahasiswa, gaya minimalis lembut dan hangat, dial **ENERGY 2 / RHYTHM 2 / MOTION 2**.

Dial: ENERGY 2 / RHYTHM 2 / MOTION 2

## 1. Identitas

| Hal | Keputusan | Alasan (satu baris) |
|---|---|---|
| Kepribadian | Tenang, ramah, seperti teman belajar yang sabar | Target remaja dan mahasiswa, kuis tidak boleh terasa seperti ujian |
| Nama | "Pas" dari kata "pas" (cocok). Setiap elemen penting mengusung gagasan "keping yang pas" | Satu ide yang diulang membuat desain milik produk ini |
| Motif identitas | **Keping pas**: sudut persegi bulat dengan satu sudut (kiri bawah) hampir lancip | Satu bentuk khas, murah dibuat dengan CSS, mudah dikenali |
| Aksen | Peach, hanya di momen "pas" (lihat bagian 2) | Nol aksen terasa hambar, aksen di mana-mana jadi noise |
| Logo | Tidak ada logo. Wordmark teks "Belajar**Pas**" (Bricolage 700, "Pas" berwarna `primary`) | Pemilik tidak punya logo, jadi tidak mengarang simbol (R-23) |

Motif keping pas di CSS:

```css
.keping { border-radius: 20px 20px 20px 4px; }       /* kartu besar */
.keping-sm { border-radius: 12px 12px 12px 4px; }    /* opsi jawaban terpilih */
```

Dipakai hanya di: kartu pratinjau hero, opsi jawaban terpilih, kartu hasil, tanda logo. Elemen lain memakai radius biasa.

## 2. Warna

Palet inti: **sage (hijau abu lembut) + krem** dengan **satu aksen peach**. Netral (putih, ink) tidak dihitung. Alasan sage: tenang untuk fokus belajar, bukan biru-ungu bawaan AI. Alasan krem hangat: lebih lembut dari putih murni.

Tidak ada gradien. Tidak ada glow, blob, atau grid latar. Kedalaman datang dari lapisan warna datar (bg, surface, tint).

### Token (sudah dicek kontras, rasio terhadap latar yang dipakai)

| Token | Light | Dark | Dipakai untuk | Kontras |
|---|---|---|---|---|
| `bg` | `#FAF7F2` | `#1A221F` | latar halaman | |
| `surface` | `#FFFFFF` | `#232E2A` | kartu, input | |
| `tint` | `#E8F0EC` | `#2C3A35` | latar opsi terpilih, bagian selang-seling | |
| `ink` | `#22302B` | `#EAF0EC` | teks utama | 12.88 / 14.06 di bg |
| `muted` | `#566761` | `#A9BAB3` | teks sekunder, bantuan | 5.60 di bg, 5.16 di tint / 8.02 di bg, 5.87 di tint |
| `primary` | `#3F6F62` | `#8FC2B0` | tombol utama, tautan, progres | putih di primary 5.74 / on-primary dark 8.39 |
| `primary-hover` | `#2F5A4E` | `#A6D2C2` | hover tombol | putih di hover 7.80 |
| `primary-press` | `#254A40` | `#BBDDD0` | active tombol | putih 9.85 |
| `on-primary` | `#FFFFFF` | `#14201C` | teks di atas primary | |
| `control` | `#6F877D` | `#6E877D` | border input dan opsi (komponen UI, min 3:1) | 3.61 di bg, 3.33 di tint / 4.20 di bg, 3.63 di surface |
| `line` | `#CBD8D2` | `#3A4A44` | pemisah dekoratif saja, tidak membawa informasi | |
| `accent` | `#F2A66B` | `#F2A66B` | isian aksen (bukan teks di light) | ink di accent 6.84 |
| `accent-tint` | `#FCE9D8` | `#3A2C20` | latar sorotan hasil dominan | ink 11.66 / 11.64 |
| `accent-text` | `#B4561B` | `#F2A66B` | teks aksen kecil | 4.58 di bg / 8.08 di bg |
| `danger` | `#9B3B2E` | `#F0A092` | pesan galat | 6.42 di bg, 6.87 di putih / 6.79 di surface |

Aturan pakai:

- Teks `muted` tidak boleh lebih kecil dari 14px.
- `line` tidak boleh menjadi satu-satunya penanda tepi input atau opsi. Pakai `control`.
- Aksen peach hanya di dua tempat, keduanya momen "pas": (1) garis bawah pada kata "Pas" di H1 hero, (2) batang dan lencana gaya belajar dominan di halaman hasil. Tidak ada peach di tombol, tautan, ikon, atau latar bagian.
- Status tidak boleh hanya dari warna: galat memakai ikon + teks, opsi terpilih memakai centang + tebal border.

### Token CSS (Tailwind v4)

```css
@import "tailwindcss";
@custom-variant dark (&:where(.dark, .dark *));

:root {
  --bg:#FAF7F2; --surface:#FFFFFF; --tint:#E8F0EC;
  --ink:#22302B; --muted:#566761;
  --primary:#3F6F62; --primary-hover:#2F5A4E; --primary-press:#254A40; --on-primary:#FFFFFF;
  --control:#6F877D; --line:#CBD8D2;
  --accent:#F2A66B; --accent-tint:#FCE9D8; --accent-text:#B4561B;
  --danger:#9B3B2E;
  --ring:#3F6F62;
}
.dark {
  --bg:#1A221F; --surface:#232E2A; --tint:#2C3A35;
  --ink:#EAF0EC; --muted:#A9BAB3;
  --primary:#8FC2B0; --primary-hover:#A6D2C2; --primary-press:#BBDDD0; --on-primary:#14201C;
  --control:#6E877D; --line:#3A4A44;
  --accent:#F2A66B; --accent-tint:#3A2C20; --accent-text:#F2A66B;
  --danger:#F0A092;
  --ring:#8FC2B0;
}

@theme inline {
  --color-bg: var(--bg);           --color-surface: var(--surface);   --color-tint: var(--tint);
  --color-ink: var(--ink);         --color-muted: var(--muted);
  --color-primary: var(--primary); --color-primary-hover: var(--primary-hover);
  --color-primary-press: var(--primary-press); --color-on-primary: var(--on-primary);
  --color-control: var(--control); --color-line: var(--line);
  --color-accent: var(--accent);   --color-accent-tint: var(--accent-tint); --color-accent-text: var(--accent-text);
  --color-danger: var(--danger);   --color-ring: var(--ring);

  --font-display: "Bricolage Grotesque", ui-sans-serif, system-ui, sans-serif;
  --font-sans: "Plus Jakarta Sans", ui-sans-serif, system-ui, sans-serif;

  --radius-sm: 8px;  --radius-md: 12px;  --radius-lg: 20px;
  --ease-pas: cubic-bezier(.2,.7,.2,1);
}

@layer base {
  html { background: var(--bg); color: var(--ink); font-family: var(--font-sans); }
  a[href], button, summary, select, label[for], [role="button"], input[type="radio"] { cursor: pointer; }
  :disabled, [aria-disabled="true"] { cursor: not-allowed; }
  :focus-visible { outline: 3px solid var(--ring); outline-offset: 3px; }
}
@media (prefers-reduced-motion: reduce) {
  *, ::before, ::after { animation: none !important; transition: none !important; scroll-behavior: auto !important; }
}
```

Komponen memakai kelas semantik (`bg-surface text-ink border-control`), jadi tidak perlu awalan `dark:` per elemen. Kedua tema wajib berfungsi penuh (R-34).

### Tema

Default mengikuti `prefers-color-scheme`. Tombol tema di header (ikon bulan/matahari, `aria-label="Ganti ke tema gelap"`, `aria-pressed`). Pilihan tema disimpan di `localStorage` (kunci `bp-theme`), satu-satunya hal yang disimpan, bukan data pengguna. Alasan toggle: siswa belajar malam hari, tidak ada alasan produk untuk satu tema tetap (R-21).

## 3. Tipografi

| Peran | Font | Alasan |
|---|---|---|
| Display (H1, H2, judul soal) | **Bricolage Grotesque** 600/700 | Karakter ramah dan sedikit unik, bukan default AI (Inter, Geist, Space Grotesk) |
| Body, UI | **Plus Jakarta Sans** 400/500/600 | Dirancang dengan konteks Indonesia, terbaca jelas di ukuran kecil dan layar HP |

Muat dari Google Fonts dengan `display=swap` dan `preconnect`, hanya bobot yang dipakai. Tanpa monospace, tanpa huruf kapital ber-tracking lebar. Judul memakai sentence case.

| Gaya | Ukuran | Line-height | Catatan |
|---|---|---|---|
| H1 hero | `clamp(2.5rem, 1.5rem + 4vw, 4rem)` | 1.05 | display 700, tracking -0.02em |
| H2 bagian | `clamp(1.75rem, 1.2rem + 2vw, 2.5rem)` | 1.15 | display 600 |
| Judul soal | `clamp(1.375rem, 1.1rem + 1.2vw, 1.875rem)` | 1.25 | display 600 |
| Body besar | 1.125rem | 1.6 | subjudul hero |
| Body | 1rem (16px) | 1.6 | teks opsi 1.0625rem |
| Kecil | 0.875rem | 1.5 | bantuan form, catatan; minimum untuk teks `muted` |

Lebar baca maksimum 65 karakter (`max-w-prose`) untuk paragraf.

## 4. Bentuk, jarak, kedalaman

- **Radius**: `sm` 8px (input, segmen progres 4px), `md` 12px (tombol, opsi jawaban), `lg` 20px (kartu hero, hasil). Tidak ada elemen pil. Alasan: radius bervariasi menandai peran, input beda dari kartu (R-11).
- **Bayangan**: hanya SATU level, untuk satu elemen: kartu pratinjau di hero (`0 12px 32px -12px rgb(34 48 43 / .18)`, dark: tanpa bayangan, pakai border `line`). Elemen lain datar. Alasan: bayangan penanda elevasi, bukan hiasan (R-12).
- **Border**: input dan opsi memakai `control` 1.5px. Kartu non-interaktif memakai `line` 1px atau tanpa border.
- **Glass, glow, blur**: tidak dipakai.
- **Skala jarak**: kelipatan 4px. Wadah maks 1120px (landing), kolom kuis maks 640px, padding horizontal 20px (HP) / 32px (>= 768px).
- **Ritme vertikal sengaja bervariasi** (RHYTHM 2): hero 96/80px, gaya belajar 80px, alur 56px (rapat), penutup 112px. Alasan: whitespace sebagai struktur, bukan seragam.

## 5. Ikon

Set kecil buatan sendiri (SVG inline, garis 2px, ujung bulat), hanya yang dibutuhkan:

| Ikon | Dipakai di | Relevansi |
|---|---|---|
| Mata | gaya Visual | melihat |
| Telinga | gaya Auditori | mendengar |
| Tangan | gaya Kinestetik | menyentuh, praktik |
| Centang | opsi terpilih, daftar tips | penanda pilihan |
| Bulan/Matahari | tombol tema | tema |
| Peringatan (segitiga kecil) | pesan galat | galat tidak hanya dari warna |

Semua dekoratif diberi `aria-hidden="true"`, tombol ikon saja punya `aria-label`. Tidak ada sparkle, bintang, kilat, robot. Tidak ada emoji di UI. Alasan set sendiri: enam glyph tidak perlu pustaka, dan terlihat milik produk, bukan impor bawaan (R-04).

## 6. Layout dan komponen

### 6.1 Kerangka layar

Satu aplikasi, empat tampilan berurutan: `landing`, `kuis`, `form`, `hasil`. Cara berpindahnya (state atau router) bebas, desain tidak bergantung padanya. Header berbeda per tampilan:

- Landing: wordmark kiri, tautan `#gaya-belajar` dan `#alur`, tombol tema, tombol "Mulai Kuis 8 Soal". HP: tautan disembunyikan, sisakan wordmark, tema, dan tombol mulai (tidak ada menu hamburger, karena hanya dua tautan, dan tombol mulai adalah yang penting).
- Kuis, form, hasil: wordmark + tombol tema + "Keluar ke beranda" (tombol teks). Tidak ada navigasi lain, agar fokus.

Alasan kerangka minimal: satu fokus per layar, pengguna tidak boleh tersesat di tengah kuis.

### 6.2 Landing page

Bagian dibuat dari isi produk yang nyata (C-3). Tidak ada testimoni, statistik, bar logo "dipercaya oleh", harga, atau FAQ: belum ada datanya (R-17, R-18, R-28).

**Bagian 1: Hero** (asimetris: teks kiri 7 kolom, kartu kanan 5 kolom; HP: tumpuk, teks dulu)

- Fokus tunggal: tombol utama "Mulai Kuis 8 Soal".
- H1: "Cari tahu cara belajar yang **Pas** buat kamu." Kata "Pas" bergaris bawah peach tebal 6px, ditempel di bawah huruf (bukan highlighter blok).
- Subjudul: "Jawab 8 soal singkat. Kamu akan tahu apakah kamu cenderung belajar visual, auditori, atau kinestetik, lengkap dengan tips yang bisa langsung dicoba."
- Tombol utama + tautan teks sekunder "Lihat tiga gaya belajar" (menuju `#gaya-belajar`).
- Baris kecil di bawah tombol: "8 soal, 3 pilihan tiap soal. Tanpa daftar akun." (fakta produk).
- **Kartu kanan = soal 1 yang sungguhan dan bisa diklik**, bukan tangkapan layar palsu. Memakai komponen `Question` yang sama dengan halaman kuis. Memilih opsi langsung memulai kuis dengan soal 1 sudah terjawab dan membuka soal 2. Bentuk keping pas, satu-satunya bayangan di situs. Label kecil di atas kartu: "Coba soal pertamanya".
- Tidak ada gambar hero, jadi tidak ada masalah LCP gambar. LCP adalah H1 (teks).

**Bagian 2: Tiga gaya belajar** (`id="gaya-belajar"`, latar `tint`, tata letak daftar, bukan kartu sama rata)

- H2: "Tiga cara belajar yang umum" + satu kalimat pembuka.
- Tiga baris editorial kiri-kanan bergantian: kiri ikon besar (mata/telinga/tangan, 64px) + nama gaya, kanan penjelasan 2 kalimat dan satu contoh kebiasaan. Baris ganjil rata kiri, genap menukar sisi di layar >= 768px. HP: ikon di atas teks, semua rata kiri.
- Tanpa kotak, tanpa border, tanpa kotak berwarna di balik ikon. Pemisah hanya jarak dan garis `line` 1px antarbaris.
- Alasan bentuk baris: tiga gaya punya bobot setara tapi isi berbeda, daftar editorial lebih jujur daripada tiga kartu kembar (R-14).

**Bagian 3: Alur** (`id="alur"`, latar `bg`, padat)

- Tiga langkah nyata dari produk (R-05 dipatuhi karena alurnya memang tiga, bukan dipaksakan): "Jawab 8 soal", "Isi nama dan email", "Lihat gaya belajar dan tips".
- Bentuk: tiga baris vertikal dengan angka display besar (`01`, `02`, `03`) bertipe Bricolage, tanpa lingkaran dan tanpa ikon, satu kalimat per langkah.
- Langkah 2 menyatakan jujur: "Isian ini hanya untuk menampilkan namamu di hasil. Tidak disimpan."

**Bagian 4: Penutup** (latar `primary` datar, teks `on-primary`)

- Satu kalimat: "Delapan soal, satu hasil yang bisa kamu pakai malam ini." Tombol kontras tinggi (latar `surface`, teks `ink`): "Mulai Kuis 8 Soal".
- Tombol di sini memakai latar `surface` agar kontras terhadap `primary`.

**Footer**: satu baris. Wordmark, "BelajarPas adalah proyek demo. Nama dan email yang kamu isi tidak disimpan." Tanpa empat kolom tautan.

### 6.3 Layar kuis

Kolom tengah maks 640px, vertikal pas layar (`min-h-dvh`), tanpa scroll di HP 360x640 untuk soal pendek.

1. **Kepala progres**: teks "Soal 3 dari 8" (`aria-live="polite"` tidak perlu, fokus pindah ke judul soal) + 8 segmen bar (tinggi 6px, radius 4px, jarak 4px). Segmen selesai: `primary`; aktif: `primary` dengan kontur; berikutnya: `line`. Satu `<progress>` tersembunyi visual untuk pembaca layar: `aria-label="Kemajuan kuis"`, `value`, `max=8`.
2. **Judul soal** (`<h2 tabindex="-1">`, fokus dipindah ke sini tiap pindah soal).
3. **Opsi jawaban**: `<fieldset>` dengan `<legend>` = judul soal, tiga `<input type="radio">` bergaya kartu (input asli disembunyikan secara visual, label menjadi kartu).
   - Tinggi minimum 56px, padding 16px 20px, radius `md`, border 1.5px `control`, latar `surface`.
   - Hover: latar `tint`. Fokus keyboard: cincin 3px `ring`.
   - Terpilih: latar `tint`, border 2px `primary`, bentuk keping pas (`12px 12px 12px 4px`), centang `primary` muncul di kanan, teks tebal 600. Tiga penanda (warna, bentuk, centang) agar tidak bergantung pada warna.
   - Tidak ada label A/B/C, tidak ada ikon per opsi.
4. **Aksi**: tombol "Kembali" (sekunder, teks) kiri, "Lanjut" (primer) kanan. "Lanjut" nonaktif sampai ada jawaban dipilih (`disabled` + gaya redup, bukan hanya warna: teks "Pilih satu jawaban dulu" muncul sebagai bantuan di bawah). Soal 8: label berubah menjadi "Isi data untuk melihat hasil". Soal 1: "Kembali" tersembunyi, diganti "Keluar".
5. **Tidak auto-advance.** Alasan: salah ketuk di HP tidak bisa dibatalkan, pengguna butuh kendali.
6. Jawaban bisa diubah saat kembali; pilihan sebelumnya tetap terpilih.

### 6.4 Layar form

Judul: "Satu langkah lagi." Subjudul: "Isi nama dan emailmu untuk membuka hasilnya." Tidak ada tombol sosial atau kata sandi.

- Dua kolom ke satu: nama (`autocomplete="name"`), email (`type="email"`, `autocomplete="email"`, `inputmode="email"`). Label terlihat di atas setiap kolom (bukan placeholder saja). Placeholder jujur: `Nama panggilanmu`, `nama@email.com`.
- Tinggi input 48px, radius `sm`, border `control`.
- Catatan di bawah form, ukuran kecil, `muted`: "Hanya dipakai untuk menampilkan namamu di halaman hasil. Tidak disimpan dan tidak dikirim ke mana pun."
- Tombol primer lebar penuh di HP: "Lihat Hasil Gaya Belajarku". Tautan teks "Kembali ke soal 8".
- Validasi saat kirim (bukan saat mengetik): lihat tabel state. Setelah galat, fokus pindah ke kolom pertama yang salah.

### 6.5 Layar hasil

Satu fokus: nama gaya belajar.

- Keping pas besar (`lg`, latar `surface`, border `line`), isi berurutan:
  1. Sapaan kecil: "Halo, {nama}. Gaya belajarmu cenderung:" (nama di-escape oleh React, panjang dipotong dengan `break-words`).
  2. Nama gaya (display ukuran H1): "Visual" / "Auditori" / "Kinestetik" + ikon besar (96px, `primary`) di samping. Lencana peach kecil "Paling dominan" memakai latar `accent-tint`, teks `ink` (fungsional: menandai gaya dominan, bukan "AI Powered").
  3. Satu kalimat penjelasan gaya.
  4. **Rincian jawaban** (hanya bila skor per gaya tersedia dari penilaian, jangan diisi angka karangan): tiga batang horizontal (Visual, Auditori, Kinestetik) dengan teks "5 dari 8 jawaban". Panjang batang = jumlah jawaban nyata pengguna. Batang dominan `accent`, lainnya `primary` pudar (`tint` + isian `primary`). Angka tertulis, tidak bergantung warna.
  5. **Tips singkat**: daftar tiga tips bernomor, tiap tips satu kalimat pendek, centang `primary` sebagai penanda. Judul: "Tiga hal yang bisa kamu coba".
  6. Catatan kecil `muted`: "Ini gambaran kecenderungan dari jawabanmu, bukan diagnosis. Menggabungkan beberapa cara belajar sering lebih efektif."
- Aksi: tombol primer "Ulangi Kuis" (reset semua jawaban dan nama), tombol sekunder "Kembali ke beranda". Tidak ada tombol bagikan atau unduh (belum ada fungsinya).
- Ketiga gaya memakai palet dan tata letak sama; pembeda hanya ikon dan teks. Alasan: palet inti terbatas (R-29).

### 6.6 Tombol

| Varian | Gaya |
|---|---|
| Primer | latar `primary`, teks `on-primary`, 600, tinggi 48px (min 44), padding x 24px, radius `md`. Hover `primary-hover`, active `primary-press` + geser 1px ke bawah, disabled latar `tint` teks `muted` dengan border `control` putus-putus |
| Sekunder | transparan, border 1.5px `control`, teks `ink`. Hover latar `tint` |
| Teks | tanpa border, teks `primary` bergaris bawah saat hover |
| Ikon | 44x44px, `aria-label` wajib |

Tombol tanpa panah dekoratif (R-08). Label spesifik, tidak ada "Get Started" atau "Learn More".

## 7. Gerak (MOTION 2)

Gerak hanya untuk memandu perhatian pada momen penting. Tidak ada animasi berulang tanpa pemicu.

| Momen | Gerak | Durasi | Tujuan |
|---|---|---|---|
| Hover/focus kontrol | warna latar/border | 150ms | umpan balik |
| Pilih opsi | border+latar berubah, centang tergambar (stroke-dashoffset) | 180ms | konfirmasi pilihan |
| Pindah soal | soal lama keluar, baru masuk: fade + geser X 16px, arah sesuai maju/mundur | 220ms | menunjukkan arah |
| Segmen progres | isi melebar dari kiri | 250ms | kemajuan |
| Pindah ke form dan hasil | fade + naik 8px | 220ms | transisi antar tahap |
| Hasil muncul | batang tumbuh dari 0, jeda 80ms antarbatang, sekali | 500ms | menampilkan temuan |
| Scroll landing | bagian 2-4 fade + naik 8px sekali saat masuk viewport (`IntersectionObserver`) | 400ms | ritme baca |

Easing `cubic-bezier(.2,.7,.2,1)`. Hero tidak dianimasikan saat scroll (konten utama langsung terlihat). `prefers-reduced-motion: reduce` mematikan semuanya, termasuk pertumbuhan batang (batang langsung penuh). Tidak ada loop, tidak ada parallax.

## 8. State (R-27)

Aplikasi tidak memanggil server, jadi tidak ada loading data. State dipetakan jujur, bukan dipalsukan dengan spinner:

| State | Kondisi | Tampilan |
|---|---|---|
| **Kosong** | Pengguna sampai ke `form`/`hasil` tanpa jawaban lengkap (misal state hilang karena muat ulang) | Kembali ke landing otomatis. Bila perlu pesan: "Kuis belum selesai. Mulai dari soal pertama ya." di atas hero, `role="status"` |
| **Belum dipilih** | Soal tanpa jawaban | "Lanjut" nonaktif + bantuan "Pilih satu jawaban dulu" |
| **Memuat** | Hanya pemuatan font | `font-display: swap` + fallback `ui-sans-serif`. Tidak ada skeleton karena tidak ada data. Tombol kirim tidak diberi jeda palsu |
| **Galat nama** | Kosong atau hanya spasi | "Nama belum diisi. Tulis nama panggilanmu." |
| **Galat email** | Kosong atau format salah | "Email belum benar. Contoh: nama@email.com" |
| **Galat tak terduga** | Render gagal | `ErrorBoundary`: "Ada yang tidak beres di halaman ini." + tombol "Mulai Ulang" yang mereset ke landing |

Galat: teks di bawah kolom + ikon peringatan, warna `danger`, `aria-invalid="true"`, `aria-describedby` ke pesan, border kolom 2px `danger`. Ringkasan galat tidak diperlukan (hanya dua kolom).

## 9. Responsif dan aksesibilitas

- Titik henti Tailwind bawaan: dasar (HP 360px), `md` 768px, `lg` 1024px. Desain dimulai dari HP.
- Tanpa overflow horizontal dari 320px. Teks panjang pakai `break-words`. Target sentuh min 44px (opsi 56px).
- Hero: 1 kolom di bawah `lg`. Kartu soal 1 tampil di bawah teks, setelah tombol utama.
- Keyboard: Tab mengikuti urutan visual. Radio: panah mengganti pilihan, Space memilih. Enter mengaktifkan "Lanjut". Fokus berpindah ke judul tiap tahap (`h1`/`h2` dengan `tabindex="-1"`), tidak ada jebakan fokus.
- Dokumen: `<html lang="id">`, `<title>` unik per tahap (diperbarui lewat `document.title`), landmark `header`, `main`, `footer`, satu `h1` per tampilan, tanpa lompatan level. Meta viewport tanpa `user-scalable=no`.
- Kontras: semua teks sudah dicek >= 4.5:1, komponen UI >= 3:1 (lihat tabel token). Fokus 3px, dicek >= 3:1 di kedua tema.
- Semua gambar (tidak ada gambar raster) dan ikon ditangani di bagian 5.

## 10. Salinan (Bahasa Indonesia, tanpa em dash)

| Tempat | Teks |
|---|---|
| CTA utama | Mulai Kuis 8 Soal |
| CTA sekunder | Lihat tiga gaya belajar |
| Aksi kuis | Kembali, Lanjut, Isi data untuk melihat hasil |
| Aksi form | Lihat Hasil Gaya Belajarku |
| Aksi hasil | Ulangi Kuis, Kembali ke beranda |
| Keluar | Keluar ke beranda |

Nada: santai tapi rapi, "kamu", kalimat pendek, spesifik. Hindari kata: revolusioner, canggih, powerful, seamless, tanpa usaha, "AI". Tidak ada klaim akurasi ilmiah atau angka pengguna.

## 11. Alasan keputusan utama (R-31)

- Sage + krem: tenang, ramah mata saat belajar, jauh dari gradien biru-ungu.
- Satu aksen peach: menandai hanya momen "pas".
- Keping pas: satu motif ulang yang jadi identitas, murah dibuat.
- Kartu hero berupa soal asli: bukti produk bekerja, bukan tangkapan layar tiruan.
- Daftar editorial untuk tiga gaya: isi berbeda, bukan kartu kembar.
- Tanpa testimoni, statistik, FAQ: belum ada data nyata.
- Tanpa auto-advance: kendali pengguna, hindari salah ketuk.
- Hasil ditampilkan dari jawaban nyata (jumlah per gaya): jujur, tanpa angka karangan.
- Tombol tema: belajar malam hari, dan R-21 mengharuskan toggle bila tidak ada tema tetap.

## 12. Checklist pengiriman desain (antislop-ui)

- [ ] Palet dari token ini, tanpa gradien, glow, blob, grid
- [ ] Aksen peach hanya di dua tempat yang disebut
- [ ] Tanpa emoji di UI, tanpa em dash di teks
- [ ] Komposisi bagian bervariasi (hero asimetris, daftar editorial, baris angka, penutup datar)
- [ ] Tanpa bento, terminal palsu, tiga kolom harga, garis kiri berwarna, kotak bersarang
- [ ] Tanpa lencana di atas H1
- [ ] Semua tombol dan tautan punya tujuan nyata; tanpa kontrol plasebo
- [ ] Gerak sesuai tabel, tanpa loop, patuh `prefers-reduced-motion`
- [ ] Bayangan hanya di kartu hero, tanpa glass atau glow
- [ ] Setiap angka di UI berasal dari jawaban pengguna, bukan karangan
- [ ] Tema terang dan gelap sama-sama diuji
- [ ] Diuji di 360px, 768px, 1280px, dan hanya keyboard
- [ ] Tidak ada gambar raster. H1 sebagai LCP, tanpa skrip pihak ketiga yang memblokir render. Skor performa hanya dilaporkan bila diukur
