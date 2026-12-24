# PRD — BelajarPas

## 1. Ringkasan
BelajarPas adalah aplikasi web statis satu halaman (SPA) dengan landing page, yang membantu siswa SMA dan mahasiswa mengenali gaya belajar dominan (Visual, Auditori, Kinestetik) lewat kuis 8 pertanyaan, formulir identitas dummy, dan halaman hasil beserta tips singkat.

- **Platform:** Web, mobile-first, di-host di Vercel
- **Stack:** React JS + Tailwind CSS + Vite
- **Bahasa antarmuka:** Bahasa Indonesia
- **Model data:** Tidak ada basis data, tidak ada login, tidak ada pengiriman/penyimpanan data nyata. Seluruh state hidup di memori browser selama sesi.

## 2. Target Pengguna
| Segmen | Karakteristik | Kebutuhan |
|---|---|---|
| Siswa SMA | 15–18 tahun, belajar untuk ujian & tugas | Cepat, tidak ribet, hasil mudah dipahami |
| Mahasiswa | 18–25 tahun, belajar mandiri & kelompok | Refleksi cara belajar, tips yang bisa langsung dipraktikkan |

## 3. Tujuan & Ruang Lingkup
**Tujuan:** pengguna menyelesaikan kuis dalam ±2 menit dan mendapatkan satu label gaya belajar + tips yang actionable.

**Dalam ruang lingkup:**
1. Landing page BelajarPas
2. Kuis 8 pertanyaan pilihan ganda
3. Penilaian otomatis → Visual / Auditori / Kinestetik
4. Formulir nama & email (dummy) sebelum hasil ditampilkan
5. Halaman hasil dengan tips singkat

**Di luar ruang lingkup (non-goals):**
- Penyimpanan jawaban/identitas (DB, localStorage, cookie, analytics)
- Autentikasi, akun, riwayat hasil
- Pengiriman email, integrasi API, newsletter
- Pertanyaan dinamis dari server, CMS, admin panel
- Multi-bahasa, social share, sertifikat

## 4. Alur Pengguna
```
Landing page --[Mulai Kuis]--> Kuis (soal 1..8) --[jawaban soal 8 + Lanjut]-->
Form Nama & Email --[Lihat Hasil]--> Halaman Hasil + Tips
                                         |--[Ulangi Kuis]--> Kuis (soal 1)
                                         |--[Kembali ke Beranda]--> Landing
```
- Setiap layar kuis punya tombol **Kembali** (kecuali soal 1: kembali ke landing).
- Form identitas punya tombol **Kembali ke Pertanyaan 8**; jawaban tetap tersimpan di state.
- Refresh halaman mengulang dari landing (state in-memory saja, sesuai batasan tanpa penyimpanan).

## 5. Fitur Detail

### 5.1 Landing Page
- **Header:** logo/wordmark `BelajarPas`, tautan anchor `Tentang` & `Cara Kerja`, tombol CTA `Mulai Kuis`.
- **Hero:** judul singkat (mis. "Kenali cara belajarmu, belajar jadi lebih pas"), subjudul 1–2 kalimat, CTA `Mulai Kuis`, microcopy `8 pertanyaan · ±2 menit · gratis`, ilustrasi abstrak ringan berbasis CSS/SVG (tanpa aset eksternal).
- **Bagian "3 Gaya Belajar":** tiga kartu ringkas Visual, Auditori, Kinestetik dengan warna aksen masing-masing + 1 kalimat penjelasan.
- **Bagian "Cara Kerja":** 3 langkah: jawab 8 pertanyaan → isi nama & email → lihat hasil & tips.
- **Footer:** nama produk + catatan singkat bahwa hasil bersifat refleksi ringan, bukan tes psikologi.

### 5.2 Kuis (8 Pertanyaan)
- Satu pertanyaan per layar, 3 pilihan ganda per pertanyaan.
- Setiap pilihan dipetakan ke tepat satu gaya: `visual`, `auditori`, atau `kinestetik`.
- Progres bar + label `Pertanyaan X dari 8`.
- Pilihan aktif ditandai secara visual; tombol `Lanjut` nonaktif sebelum ada pilihan (padahal bisa langsung lanjut setelah klik, tanpa klik tombol tambahan — lihat keputusan di §9).
- Tombol `Kembali` untuk revisi jawaban; jawaban sebelumnya tampak terpilih saat kembali.
- Semua pertanyaan wajib dijawab (tidak ada skip).

**Daftar pertanyaan & pemetaan opsi** (urutan opsi divariasikan agar tidak selalu V-A-K):

| # | Pertanyaan | Opsi A | Opsi B | Opsi C |
|---|---|---|---|---|
| 1 | Saat mempelajari bab baru, apa yang paling membantumu mengingatnya? | Membuat peta konsep atau diagram (V) | Mencoba langsung latihan/eksperimen kecil (K) | Mendiskusikan atau menjelaskannya dengan suara keras (A) |
| 2 | Ketika ada rumus atau definisi sulit, kamu lebih suka... | Mendengarkan penjelasan atau rekaman sampai paham (A) | Menuliskannya ulang dengan warna dan tanda (V) | Mempraktikkannya berulang kali sampai terbiasa (K) |
| 3 | Di kelas/kuliah, bentuk penjelasan mana yang paling membuatmu fokus? | Demo langsung atau praktikum (K) | Slide, gambar, atau video animasi (V) | Penjelasan lisan dari guru/dosen (A) |
| 4 | Saat mengerjakan tugas kelompok, peran yang paling nyaman bagimu adalah... | Menjadi penyampai atau mendiskusikan ide (A) | Membangun prototipe atau mencoba langkah langsung (K) | Merapikan catatan, poster, atau slide (V) |
| 5 | Kalau harus menghafal daftar isi, cara mana yang paling cepat dipakai? | Membayangkan halaman dan menulis peta daftar (V) | Menyusun kartu fisik sambil bergerak mengulang (K) | Membacanya berulang dengan suara keras atau mendengar rekaman (A) |
| 6 | Saat menemui soal yang bingung, langkah pertamamu biasanya... | Mencoba satu langkah perhitungan/percobaan dulu (K) | Menggambar sketsa atau memetakan informasi yang diketahui (V) | Bertanya atau memikirkan penjelasan dengan kata-kata (A) |
| 7 | Menjelang ujian, metode belajar yang paling sering kamu pilih: | Berdialog dengan teman atau menjelaskan ke diri sendiri (A) | Mengerjakan simulasi soal dan latihan langsung (K) | Menonton video ringkasan / membaca mind map (V) |
| 8 | Setelah belajar satu topik, apa bukti bahwa kamu benar-benar paham? | Bisa menjelaskannya dengan kalimat sendiri (A) | Bisa langsung menerapkannya pada kasus baru (K) | Bisa menggambarkan atau menuliskan rangkumannya (V) |

Distribusi maksimal tiap gaya: 8 poin (seimbang), 3 opsi setiap soal mencakup V, A, K.

### 5.3 Formulir Nama & Email (Dummy)
- Muncul **setelah** soal ke-8 dijawab, **sebelum** hasil ditampilkan.
- Field:
  - `Nama` — wajib, minimum 2 karakter, `autocomplete="name"`
  - `Email` — wajib, validasi format email bawaan browser (`type="email"`, `required`), `autocomplete="email"`
- Validasi: pesan error inline per field, fokus ke field pertama yang invalid, `aria-invalid` + `aria-describedby`.
- Keterangan jelas: "Nama dan email hanya dipakai untuk menampilkan hasil di halaman ini. Tidak disimpan dan tidak dikirim."
- Tombol `Lihat Hasil` (submit) dan `Kembali ke Pertanyaan 8`.
- Tidak ada POST, tidak ada `localStorage`, tidak ada logging isian.

### 5.4 Penilaian & Halaman Hasil
**Aturan penilaian:**
- Hitung jumlah pilihan untuk tiap gaya dari 8 jawaban (`skorV + skorA + skorK = 8`).
- Gaya dengan skor tertinggi = hasil dominan.
- **Tie-break deterministik:** jika terjadi seri untuk skor tertinggi, pilih gaya dari jawaban soal ke-8 bila termasuk dalam kandidat seri; jika masih seri, urutan prioritas `Visual > Auditori > Kinestetik`.
- Persentase tiap gaya = `round(skor / 8 * 100)`, disesuaikan metode sisa terbesar agar total tepat 100%. Tampilkan juga `X dari 8 jawaban`.

**Isi halaman hasil:**
- Sapaan personal: `Hai, {nama}!`
- Badge/judul sesuai gaya dominan, mis. `Gaya Belajarmu: Visual`
- Deskripsi singkat 1–2 kalimat tentang gaya tersebut
- Visualisasi proporsi 3 gaya (bar horizontal berwarna + persentase)
- Kartu **Tips Singkat**: 4 poin ringkas dan praktis sesuai gaya dominan
- Catatan kecil: email yang dimasukkan tidak dikirim/didisimpan (tampilkan alamat atau cukup teks generik — pilih teks generik agar tidak mengulang data sensitif)
- CTA: `Ulangi Kuis` (reset jawaban → soal 1, nama tetap atau ikut direset → ikut direset) dan `Kembali ke Beranda`

**Tips per gaya (4 poin):**
- **Visual:** buat mind map/peta konsep per bab; pakai warna berbeda untuk poin utama & contoh; ubah catatan menjadi diagram atau tabel; ulangi dengan menonton video ringkasan/meninjau slide.
- **Auditori:** jelaskan materi dengan suara keras ke diri sendiri atau teman; rekam penjelasan singkat lalu dengarkan ulang; diskusi kelompok saat membedah soal sulit; ubah poin kunci menjadi pertanyaan lisan untuk menguji ingatan.
- **Kinestetik:** belajar sambil mempraktikkan langsung (latihan, simulasi, eksperimen); pecah materi menjadi langkah kecil yang bisa dicoba; gunakan kartu fisik/whiteboard dan berdiri saat mengulang; terapkan konsep ke kasus nyata segera setelah membaca.

## 6. Validasi & Penanganan Error
| Kondisi | Perilaku |
|---|---|
| Belum pilih opsi di soal aktif | `Lanjut` nonaktif; tidak ada error agresif |
| Nama kosong / < 2 char | Error inline: "Masukkan nama minimal 2 karakter." |
| Email kosong / format salah | Error inline: "Masukkan alamat email yang valid." |
| Klik `Lihat Hasil` dengan isian invalid | Validasi native + pesan inline, fokus ke field pertama invalid |
| Refresh / tutup tab | State hilang, kembali ke landing (sesuai batasan dummy) |

## 7. Kebutuhan Non-Fungsional
- **Responsif:** nyaman dari 360px sampai 1440px+, mobile-first.
- **Aksesibilitas:** semantic HTML, label terhubung, opsi memakai input radio asli (tersembunyi secara visual), focus ring terlihat, `aria-live` untuk perubahan soal/error, kontras teks ≥ 4.5:1, target sentuh ≥ 44px, hormati `prefers-reduced-motion`.
- **Performa:** SPA statis, tanpa library animasi/UI tambahan; target LCP cepat, bundle ringan.
- **SEO dasar:** `<title>`, meta description, meta viewport, Open Graph title/description di `index.html`.
- **Privasi:** tidak ada data yang keluar dari perangkat pengguna.

## 8. Arsitektur & Deploy
- **Struktur minimal:**
  ```
  index.html
  package.json
  vite.config.js
  src/
    main.jsx
    index.css            # Tailwind + token warna
    App.jsx              # state machine layar
    data/questions.js    # 8 soal + pemetaan opsi
    data/results.js      # deskripsi & tips per gaya
    lib/scoring.js       # hitung skor, persentase, gaya dominan
    components/          # Header, Landing, Quiz, IdentityForm, Result
  ```
- **State:** `screen: 'landing' | 'quiz' | 'identity' | 'result'`, `currentIndex`, `answers` (array 8 berisi `null | 'visual' | 'auditori' | 'kinestetik'`), `identity: { nama, email }`. Turunan hasil dihitung murni dari `answers` di `lib/scoring.js`.
- **Tanpa router:** satu rute `/`, perpindahan layar lewat state React (cukup untuk alur linier ini).
- **Vercel:** import repo → Framework Preset `Vite`, Build Command `npm run build`, Output Directory `dist`. Tidak perlu `vercel.json` atau environment variable.

## 9. Keputusan & Asumsi
1. **3 opsi per soal (V/A/K):** lebih sederhana dan seimbang daripada 4 opsi dengan distractor; menghindari bias skor.
2. **Lanjut otomatis vs tombol Lanjut:** pilih **klik opsi langsung lanjut** ke soal berikutnya dengan jeda transisi ~180ms; tombol `Kembali` tetap ada. Lebih cepat untuk target usia SMA/mahasiswa. (Jika pengguna ingin review sebelum lanjut, ubah ke tombol `Lanjut` eksplisit.)
3. **Tie-break** seperti §5.4 agar hasil selalu tunggal dan deterministik, tanpa angka acak.
4. **Identitas bersifat dummy:** tidak dikirim, tidak disimpan; nama hanya dipakai untuk sapaan di halaman hasil.
5. **Hasil bukan diagnostik klinis:** disebut sebagai refleksi ringan di footer & hasil.

## 10. Kriteria Penerimaan
- [ ] Landing page tampil dengan hero, 3 kartu gaya belajar, cara kerja, CTA `Mulai Kuis`.
- [ ] Kuis menampilkan tepat 8 pertanyaan berurutan, progres akurat, bisa kembali mengubah jawaban.
- [ ] Tidak bisa masuk ke form sebelum 8 soal terjawab.
- [ ] Form nama & email muncul sebelum hasil; validasi inline bekerja; isian tidak dikirim/disimpan.
- [ ] Hasil menampilkan tepat satu gaya dominan + proporsi 3 gaya + 4 tips singkat + sapaan dengan nama.
- [ ] Perhitungan deterministik (termasuk tie-break) sesuai §5.4; total persentase 100%.
- [ ] `Ulangi Kuis` mereset jawaban & identitas ke soal 1; `Kembali ke Beranda` ke landing.
- [ ] Tampilan rapi di 360px dan desktop, keyboard & screen reader friendly, tanpa error console.
- [ ] `npm run build` sukses dan siap deploy di Vercel (preset Vite, `dist`).
