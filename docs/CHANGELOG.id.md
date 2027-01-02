# Catatan Perubahan

Setiap commit di repositori ini, terbaru di atas. [English](CHANGELOG.md)

Status: `A` Ditambah · `M` Diubah · `D` Dihapus · `R` Diganti nama

## Daftar Isi

- [2027-01-02: Sembunyikan scrollbar abu-abu](#2027-01-02-sembunyikan-scrollbar-abu-abu)
- [`304faef` (2027-01-01): Tampilkan jawaban sebagai dua gerbang dan beri situs tampilannya sendiri](#304faef-2027-01-01-tampilkan-jawaban-sebagai-dua-gerbang-dan-beri-situs-tampilannya-sendiri)
- [`4934cf8` (2027-01-01): Periksa situs sebelum diterbitkan](#4934cf8-2027-01-01-periksa-situs-sebelum-diterbitkan)
- [`22d7e3b` (2026-12-29): Satukan gaya yang sama di kedua halaman](#22d7e3b-2026-12-29-satukan-gaya-yang-sama-di-kedua-halaman)
- [`63707b6` (2026-12-18): Bandingkan jawaban dana darurat per negara](#63707b6-2026-12-18-bandingkan-jawaban-dana-darurat-per-negara)
- [`74fbd1c` (2026-12-18): Hindari pembaruan ganda simulator dan tooltip](#74fbd1c-2026-12-18-hindari-pembaruan-ganda-simulator-dan-tooltip)
- [`209d7bb` (2026-12-16): Merapikan lokasi berkas](#209d7bb-2026-12-16-merapikan-lokasi-berkas)
- [`81d10e9` (2026-12-14): Menambahkan Lisensi MIT](#81d10e9-2026-12-14-menambahkan-lisensi-mit)
- [`5b4d1cf` (2026-12-13): Menghapus paket R dan aturan CSS yang tidak terpakai](#5b4d1cf-2026-12-13-menghapus-paket-r-dan-aturan-css-yang-tidak-terpakai)
- [`6202ddd` (2026-12-12): Membandingkan PPOM dengan kategori tengah](#6202ddd-2026-12-12-membandingkan-ppom-dengan-kategori-tengah)
- [`dcdffba` · 2026-12-08 — Langkah tengah netral pada skala jawaban dan kursor tangga](#dcdffba-2026-12-08-langkah-tengah-netral-pada-skala-jawaban-dan-kursor-tangga)
- [`870a17e` · 2026-12-07 — Analisis awal dan dasbor interaktif](#870a17e-2026-12-07-analisis-awal-dan-dasbor-interaktif)

## 2027-01-02: Sembunyikan scrollbar abu-abu

Scrollbar abu-abu di tepi kanan halaman sudah tidak tampil. Halaman tetap bisa digulir dengan roda mouse, sentuhan, dan keyboard.

### Ringkasan perubahan

- **Halaman dan panel (`dashboard/base.css`):** scrollbar halaman dan semua panel yang bergulir naik turun disembunyikan.
- **Tabel lebar (`dashboard/base.css`):** bagian yang bergulir ke samping tetap punya garis tipis tanpa panah, supaya pengguna mouse tahu masih ada isi lain.

### Berkas berubah (3)

- `M` `dashboard/base.css` — menyembunyikan scrollbar
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini, dan hash entri sebelumnya

## `304faef` (2027-01-01): Tampilkan jawaban sebagai dua gerbang dan beri situs tampilannya sendiri

Situs ini tampak seperti situs DBD dengan warna lain, dan hasil yang khas dari model ini, yaitu pengaruh yang berbeda di dua batas kategori, sulit ditemukan. Hasil itu kini membuka kedua halaman. Tidak ada hasil yang dihitung ulang.

### Ringkasan perubahan

- **Dua gerbang (`dashboard/gates.js`):** 5.359 jawaban digambar sebagai 100 orang yang dipisahkan dua gerbang. Tabel di bawahnya memuat odds ratio di tiap gerbang dengan interval 95%, atau menyebut bahwa belum ada bukti perbedaan.
- **Empat bagian, dari sebelumnya delapan tab (`dashboard/index.html`):** Dua gerbang, Negara, Coba profil, serta Model dan data. Tautan ke tab lama tetap membuka bagian yang memuat isinya.
- **Gaya buku tabungan (`dashboard/base.css`):** menu ungu di sisi kiri, gerbang tembaga, dan satu skala ungu dari terang ke gelap untuk tiga jawaban yang berurutan. Skala ini menggantikan merah, kuning, dan hijau. Kedua tema sudah disesuaikan.
- **Halaman awal (`index.html`):** dua gerbang, perbandingan negara, dan tautan ke kalkulator profil.

### Berkas berubah (8)

- `M` `README.md` — panduan membaca halaman yang baru
- `M` `dashboard/base.css` — gaya buku tabungan untuk kedua tema
- `A` `dashboard/gates.js` — gambar dan tabel dua gerbang yang dipakai kedua halaman
- `M` `dashboard/index.html` — susunan empat bagian dan teks baru
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/README.id.md` — panduan membaca halaman yang baru
- `M` `index.html` — halaman awal yang dibuka dengan dua gerbang

---

## `4934cf8` (2027-01-01): Periksa situs sebelum diterbitkan

GitHub kini membuka situs sebelum menerbitkannya. Bila ada yang rusak, langkah penerbitan tidak berjalan dan situs yang tayang tetap seperti semula.

### Ringkasan perubahan

- **Pemeriksaan situs (`tests/check_site.py`):** membuka halaman pada lebar desktop dan ponsel lalu mengeklik setiap tab. Pemeriksaan berhenti bila ada galat skrip, berkas hilang, tautan mati di dalam situs, halaman kosong, atau halaman yang bergeser ke samping.
- **Alur kerja (`.github/workflows/pages.yml`):** penerbitan menunggu pemeriksaan. Pull request diperiksa dan tidak diterbitkan.

### Berkas berubah (6)

- `A` `.github/workflows/pages.yml` — menjalankan pemeriksaan, lalu menerbitkan situs
- `M` `README.md` — mencantumkan pemeriksaan situs
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/README.id.md` — mencantumkan pemeriksaan situs
- `A` `tests/check_site.py` — membuka halaman dan tab di Chrome lalu melaporkan yang rusak

---

## `22d7e3b` (2026-12-29): Satukan gaya yang sama di kedua halaman

Halaman depan dan dashboard masing-masing memuat 80 baris awal gaya yang sama, sehingga perubahan bisa tertinggal di salah satunya.

### Ringkasan perubahan

- **Gaya bersama (`dashboard/base.css`):** warna, font, bilah atas, dan ikon tema sekarang ada di satu berkas yang dimuat kedua halaman. Tampilan keduanya tidak berubah.

### Berkas berubah (7)

- `A` `dashboard/base.css` — gaya bersama
- `M` `index.html` — memuat gaya bersama
- `M` `dashboard/index.html` — memuat gaya bersama
- `M` `README.md` — mencantumkan gaya bersama
- `M` `docs/README.id.md` — mencantumkan gaya bersama
- `M` `docs/CHANGELOG.id.md` — entri ini, dan hash entri sebelumnya
- `M` `docs/CHANGELOG.md` — entri ini dalam bahasa Inggris, dan hash entri sebelumnya

---

## `63707b6` (2026-12-18): Bandingkan jawaban dana darurat per negara

Tampilkan proporsi jawaban tanpa bobot di awal. PPOM berbobot, simulator, dan seluruh tab analisis tetap tersedia.

### Ringkasan perubahan

- **`index.html`** Halaman awal interaktif dengan pintasan ke dasbor lengkap.
- **`dashboard/index.html`** Gunakan palet halaman awal, pertahankan hasil model, dan tambahkan tautan Beranda.

### Berkas berubah (6)

- `M` `index.html` — Halaman awal interaktif dengan pintasan ke dasbor lengkap.
- `M` `dashboard/index.html` — Gunakan palet halaman awal, pertahankan hasil model, dan tambahkan tautan Beranda.
- `M` `README.md` — Jelaskan kontrol awal dalam bahasa Inggris.
- `M` `docs/README.id.md` — Jelaskan kontrol awal dalam bahasa Indonesia.
- `M` `docs/CHANGELOG.md` — Catat perubahan ini dan tautkan commit sebelumnya.
- `M` `docs/CHANGELOG.id.md` — Catat perubahan ini dan tautkan commit sebelumnya.

## `74fbd1c` (2026-12-18): Hindari pembaruan ganda simulator dan tooltip

Perubahan usia memperbarui simulator sekali per nilai. Grafik acuan dipakai kembali selama ukurannya tetap.

### Ringkasan perubahan

- **`dashboard/index.html`** Gunakan kembali isi tooltip dan perbarui posisinya sekali per bingkai.

### Berkas berubah (3)

- `M` `dashboard/index.html` — Gunakan kembali isi tooltip dan perbarui posisinya sekali per bingkai.
- `M` `docs/CHANGELOG.md` — Catat perubahan dan tautkan commit sebelumnya.
- `M` `docs/CHANGELOG.id.md` — Catat perubahan dan tautkan commit sebelumnya.

## `209d7bb` (2026-12-16): Merapikan lokasi berkas

Memindahkan README bahasa Indonesia dan catatan perubahan dwibahasa ke `docs/`, memperbarui tautan relatif dokumentasi, serta menyesuaikan `tests/check_data.py` ke `docs/README.id.md`.

### Berkas berubah (7)

- `M` `README.md` — Memperbarui tautan relatif dan struktur repositori
- `R` `CHANGELOG.id.md` -> `docs/CHANGELOG.id.md` — Dipindahkan dari `CHANGELOG.id.md` ke `docs/CHANGELOG.id.md`
- `M` `docs/CHANGELOG.id.md` — Mengisi hash commit sebelumnya dan mencatat penataan lokasi berkas
- `R` `CHANGELOG.md` -> `docs/CHANGELOG.md` — Dipindahkan dari `CHANGELOG.md` ke `docs/CHANGELOG.md`
- `M` `docs/CHANGELOG.md` — Mengisi hash commit sebelumnya dan mencatat penataan lokasi berkas
- `R` `README.id.md` -> `docs/README.id.md` — Dipindahkan dari `README.id.md` ke `docs/README.id.md`
- `M` `tests/check_data.py` — Menyesuaikan jalur pembacaan berkas terhadap lokasi baru

---

## `81d10e9` (2026-12-14): Menambahkan Lisensi MIT

Menambahkan Lisensi MIT untuk kode, sehingga orang lain boleh memakainya ulang asalkan pemberitahuan hak cipta tetap disertakan. Kedua README kini punya bagian Lisensi, yang juga menyebutkan bahwa data, gambar, dan pustaka dari sumber lain tetap mengikuti ketentuan masing-masing.

### Berkas berubah (5)

- `A` `LICENSE` — Teks Lisensi MIT beserta pemegang hak cipta
- `M` `README.md` — Menambahkan bagian License dan mencantumkan `LICENSE` di struktur repositori
- `M` `README.id.md` — Perubahan yang sama dalam bahasa Indonesia
- `M` `CHANGELOG.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini
- `M` `CHANGELOG.id.md` — Perubahan yang sama dalam bahasa Indonesia

---

## `5b4d1cf` (2026-12-13): Menghapus paket R dan aturan CSS yang tidak terpakai

Audit kode tidak terpakai menemukan paket R yang dimuat analisis tetapi tidak pernah dipanggil tanpa namespace, serta aturan CSS yang tidak dipakai elemen mana pun. Penghapusan ini tidak mengubah estimasi, tabel, maupun grafik.

### Ringkasan perubahan

- **Paket R (`analysis/AnalisisFinancialResilience.Rmd`):** `htmltools` dimuat tetapi tidak dipakai, jadi dihapus. `MASS`, `car`, dan `caret` hanya dipanggil sebagai `MASS::polr`, `car::vif`, dan `caret::confusionMatrix`, sehingga panggilan `library()`-nya juga dihapus; paketnya tetap dibutuhkan.
- **Gaya laporan (`analysis/AnalisisFinancialResilience.Rmd`):** menghapus `.badge-var`, `.key-grid`, `.key-card` (beserta `.label` dan `.value`), dan `.small-note` yang tidak dipakai laporan.
- **Gaya dasbor (`dashboard/index.html`):** menghapus kelas `.mono`, `.sr`, `.s6`, dan `.s8` yang tidak dipakai.
- **README (`README.md`, `README.id.md`):** perintah instalasi tidak lagi mencantumkan `htmltools`.

### Berkas berubah (6)

- `M` `CHANGELOG.id.md` — Mencatat pembersihan ini dan hash commit sebelumnya.
- `M` `CHANGELOG.md` — Mencatat pembersihan ini dan hash commit sebelumnya (bahasa Inggris).
- `M` `README.id.md` — Menghapus htmltools dari perintah instalasi.
- `M` `README.md` — Menghapus htmltools dari perintah instalasi (bahasa Inggris).
- `M` `analysis/AnalisisFinancialResilience.Rmd` — Menghapus empat panggilan library() dan lima aturan CSS yang tidak dipakai.
- `M` `dashboard/index.html` — Menghapus aturan .mono, .sr, .s6, dan .s8 yang tidak dipakai.

## `6202ddd` (2026-12-12): Membandingkan PPOM dengan kategori tengah

Seluruh metrik mengacu pada sampel estimasi yang sama tanpa bobot. Kategori tengah selalu memenuhi toleransi satu tingkat.

### Ringkasan perubahan

- **Metode (`dashboard/index.html`)** Menampilkan akurasi tepat, jarak ordinal dan toleransi untuk kedua aturan.
- **Interpretasi (`analysis/AnalisisFinancialResilience.Rmd`)** Menamai rasio odds yang dicakup tiap batas interval dan menjelaskan pembalikan batas.

### Berkas berubah (6)

- `M` `CHANGELOG.id.md` — Mencatat revisi ini dan menautkan commit sebelumnya.
- `M` `CHANGELOG.md` — Mencatat revisi ini dan menautkan commit sebelumnya.
- `M` `README.id.md` — Menampilkan akurasi tepat, jarak ordinal dan toleransi untuk kedua aturan. Menamai rasio odds yang dicakup tiap batas interval dan menjelaskan pembalikan batas.
- `M` `README.md` — Menampilkan akurasi tepat, jarak ordinal dan toleransi untuk kedua aturan. Menamai rasio odds yang dicakup tiap batas interval dan menjelaskan pembalikan batas.
- `M` `analysis/AnalisisFinancialResilience.Rmd` — Menamai rasio odds yang dicakup tiap batas interval dan menjelaskan pembalikan batas. Menampilkan akurasi tepat, jarak ordinal dan toleransi untuk kedua aturan.
- `M` `dashboard/index.html` — Menampilkan akurasi tepat, jarak ordinal dan toleransi untuk kedua aturan.

## `dcdffba` (2026-12-08): Langkah tengah netral pada skala jawaban dan kursor tangga

Menjadikan kategori jawaban tengah netral sungguhan agar skala bata, abu, pinus tidak lagi melewati cokelat keruh, dan menambahkan kursor tangga.

### Ringkasan perubahan

- **Skala divergen (`dashboard/index.html`):** **Agak sulit** berganti dari abu-cokelat hangat (#9A9284 terang, #6F6A61 gelap) ke netral sejuk (#A3A8A5 / #5E6663); kontras teks label tetap terjaga.
- **Tooltip (`dashboard/index.html`):** Esc menyembunyikan tooltip grafik.
- **Kursor kustom (`dashboard/index.html`):** kursor SVG data-URI dengan varian hover untuk tautan dan tombol; kolom teks tetap memakai kursor teks dan layar sentuh tidak menampilkannya.

### Berkas berubah (3)

- `M` `CHANGELOG.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini
- `M` `CHANGELOG.id.md` — Mengisi hash commit sebelumnya dan menambahkan entri ini (bahasa Indonesia)
- `M` `dashboard/index.html` — Warna tengah netral, kursor tangga, Esc menyembunyikan tooltip

---

## `870a17e` (2026-12-07): Analisis awal dan dasbor interaktif

Versi pertama repositori: analisis R Markdown tentang ketahanan finansial di enam negara ASEAN dengan Partial Proportional Odds Model, hasilnya dalam JSON, dan dasbor interaktif dua bahasa. Data mikro Global Findex tidak disertakan karena ketentuan World Bank; README menjelaskan cara memperolehnya.

### Ringkasan perubahan

- **Analisis (`analysis/AnalisisFinancialResilience.Rmd`):** pembersihan data, VIF, model PO, uji Brant dan LRT per prediktor, sepuluh kandidat PPOM, odds ratio, uji kecocokan, dan metrik klasifikasi.
- **Hasil (`data/results.json`):** semua tabel yang ditampilkan dasbor, diambil dari output R yang sudah di-knit, ditambah cutpoint model akhir dari `coef(model_final)` untuk simulator.
- **Dasbor (`dashboard/index.html`):** delapan tab (ringkasan, negara, profil responden, pemilihan model, odds ratio, simulator, akurasi model, data dan metode), toggle ID/EN dan terang/gelap, tombol grafik/tabel di setiap kartu, tab yang bisa dioperasikan dengan keyboard, serta tampilan saat memuat dan saat gagal. HTML, CSS, dan SVG biasa tanpa pustaka.
- **Pemeriksaan (`tests/check_data.py`):** memeriksa konsistensi hasil dan, jika data mikro bersih tersedia, menghitung ulang jumlah respons dan confusion matrix dari data.
- **Dokumen:** README dan catatan perubahan dalam bahasa Inggris dan Indonesia.

<details><summary>Berkas berubah (10)</summary>

- `A` `.gitignore` — mengabaikan CSV data mikro, HTML hasil knit, dan berkas sesi R
- `A` `CHANGELOG.id.md` — catatan perubahan bahasa Indonesia
- `A` `CHANGELOG.md` — catatan perubahan bahasa Inggris
- `A` `README.id.md` — gambaran, temuan, panduan dasbor, dan cara menjalankan (Indonesia)
- `A` `README.md` — gambaran, temuan, panduan dasbor, dan cara menjalankan (Inggris)
- `A` `analysis/AnalisisFinancialResilience.Rmd` — analisis lengkap dalam R Markdown
- `A` `dashboard/index.html` — dasbor interaktif
- `A` `data/results.json` — hasil model yang dibaca dasbor
- `A` `index.html` — mengarahkan root situs ke dasbor
- `A` `tests/check_data.py` — pemeriksaan konsistensi hasil dan dasbor

</details>
