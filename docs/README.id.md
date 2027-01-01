# Ketahanan Finansial di Enam Negara ASEAN: Partial Proportional Odds Model

[English](../README.md) · **Bahasa Indonesia**

Seberapa mudah orang dewasa di Kamboja, Indonesia, Laos, Malaysia, Singapura, dan Vietnam mengumpulkan dana darurat dalam 30 hari? Repositori ini memodelkan jawabannya (sangat sulit, agak sulit, tidak sulit sama sekali) dengan regresi logistik ordinal pada data mikro Global Findex 2021. Asumsi proportional odds tidak terpenuhi, sehingga model akhirnya adalah Partial Proportional Odds Model (PPOM): pendidikan, wilayah tempat tinggal, dan akses internet berpengaruh berbeda di setiap batas kategori. Isinya analisis R Markdown, hasil model, dan dasbor interaktif dua bahasa.

- **Dasbor interaktif:** https://febrianggi.github.io/financial-resilience/
- **Analisis:** [`analysis/AnalisisFinancialResilience.Rmd`](../analysis/AnalisisFinancialResilience.Rmd)

## Temuan utama

- **Sebagian besar responden rentan secara finansial.** Dari 5.359 responden, 32,5% menjawab mendapat dana darurat akan sangat sulit, 39,1% agak sulit, dan hanya 28,4% tidak sulit sama sekali.
- **Konteks negara tetap berperan setelah dikontrol.** Dibanding Kamboja, Vietnam punya odds tertinggi untuk berada di kategori lebih tangguh (OR **3,40**, IK 95% 2,72 sampai 4,25) dan Laos terendah (OR **0,42**). Singapura lebih tinggi (1,32); Indonesia (0,67) dan Malaysia (0,80) lebih rendah.
- **Pendapatan naik bertahap.** Dibanding 20% termiskin, OR kuintil kedua, tengah, keempat, dan terkaya adalah 1,33; 1,45; 2,08; dan **3,08**.
- **Menabung dan bekerja.** Responden yang menabung dalam 12 bulan terakhir punya OR **1,72**; responden di luar angkatan kerja punya OR 0,68. Setiap tambahan satu tahun usia menaikkan odds sekitar 1,8% (OR 1,018).
- **Tiga efek berubah antar batas (non-proporsional).**
  - Tanpa akses internet, odds keluar dari "sangat sulit" turun lebih tajam (OR akhir **0,54**) dibanding odds mencapai "tidak sulit sama sekali" (0,68).
  - Pendidikan tinggi menaikkan odds di kedua batas (2,42 dan 2,69).
  - Tinggal di perkotaan hanya membantu di batas pertama (1,19, `p` = 0,029); di batas kedua tidak signifikan.
- **Kenapa PPOM.** Uji Brant menolak asumsi proportional odds (omnibus chi-square **191,46**, df 16, `p` < 0,001). Melepas asumsi itu untuk wilayah, pendidikan, dan akses internet menurunkan AIC dari 10.214,50 (PO) ke **10.192,18** (LR = 30,32, df 4, `p` < 0,001).
- **Kecocokan dan akurasi.** Uji LR simultan 1.625,52 (df 20, `p` < 0,001); McFadden pseudo R² 0,138, Nagelkerke 0,293. Perbandingan in-sample tanpa bobot menggunakan 5.359 baris estimasi yang sama. PPOM mencapai akurasi tepat 52,45%, rata-rata jarak absolut ordinal (MAD) 0,525 dan toleransi satu tingkat 95,04%. Jika selalu memilih kategori tengah, hasilnya 39,15%, 0,609 dan 100%. Dengan tiga kategori, pembanding ini otomatis memenuhi toleransi satu tingkat. Kemampuan pada data baru belum diuji.

Semua hasil adalah asosiasi dari data survei observasional, bukan efek kausal.

## Cara membaca dasbor

Dari halaman awal, pilih **Buka dashboard** untuk membuka [dasbor lengkap](https://febrianggi.github.io/financial-resilience/dashboard/). Pilih **Beranda** untuk kembali.

Di **Jawaban per negara**, pilih kategori jawaban dan negara. Batang menunjukkan sampel tanpa bobot. Persentase pilihan dibandingkan dengan seluruh responden dari enam negara. Survei Vietnam berlangsung pada 2022 dan lima negara lainnya pada 2021. Buka **Ringkasan**, **Negara**, **Simulator**, atau **Buka dashboard** untuk analisis lengkap. PPOM memakai bobot survei.

Tombol di kanan atas mengganti bahasa (**ID / EN**) dan tema (tombol bulan / matahari). Di dasbor, ringkasan model menampilkan **tangga ketahanan finansial**: porsi tiap jawaban beserta dua batas model (**Batas 1** dan **Batas 2**). Sebagian besar kartu punya tombol **Grafik / Tabel**, dan arahkan kursor ke batang, titik, atau sel untuk melihat nilai tepatnya.

Delapan tab:

1. **Ringkasan:** temuan utama dengan odds ratio penting, komposisi jawaban per negara, dan alasan model akhir berupa PPOM. Setiap temuan punya tombol untuk membuka tab rinciannya.
2. **Negara:** komposisi jawaban per negara dengan **Urutkan** (**Abjad**, **Paling sulit**, **Paling tangguh**), dan odds ratio negara dari model akhir.
3. **Profil:** pilih **Karakteristik** (pendidikan, pendapatan, usia, status kerja, wilayah, menabung, akses internet) dan ganti antara **Persen** dan **Jumlah**. Baris di bawah grafik memberi odds ratio yang sesuai dari model.
4. **Pemilihan model:** uji proportional odds (**LRT per prediktor** atau **Brant**), pemeriksaan multikolinearitas (adjusted GVIF), dan kandidat model yang diurutkan menurut **AIC** atau **BIC**.
5. **Odds ratio:** forest plot semua parameter dalam skala log. Saring dengan **Kelompok**, centang **Hanya yang signifikan**, atau centang **Bandingkan dengan model PO** untuk menampilkan odds ratio model PO awal. Tampilan tabel memuat estimate, OR asli, OR akhir, interval kepercayaan, dan `p`-value.
6. **Simulator:** pilih negara, usia, pendidikan, kuintil pendapatan, status kerja, wilayah, menabung, dan akses internet untuk melihat probabilitas tiap jawaban, berdampingan dengan profil rujukan yang tetap. **Contoh profil rentan**, **Contoh profil tangguh**, dan **Kembali ke profil rujukan** mengisi formulir sekali klik.
7. **Akurasi model:** uji LR simultan, devians G², pseudo R², confusion matrix (**Jumlah** atau **% per baris aktual**), dan metrik klasifikasi.
8. **Data & metode:** pembersihan data, variabel dan kategori rujukan, persamaan model, keterbatasan, dan referensi.

Sebaran jawaban di tab **Negara** dan **Profil** adalah hitungan sampel tanpa bobot; model memakai bobot survei `wgt`.

## Data

Sumber: World Bank, *Global Financial Inclusion (Global Findex) Database 2021*, World Bank Microdata Library, https://doi.org/10.48529/jq97-aj70. Enam negara ASEAN, penduduk berusia 15 tahun ke atas; survei tahun 2021 (Vietnam tahun 2022).

Data mikro tidak didistribusikan ulang di sini. Untuk menjalankan ulang analisis, daftar di Microdata Library, unduh data Global Findex 2021, lalu simpan berkas enam negara yang sudah dibersihkan sebagai `analysis/global_findex_asean_clean.csv` (dipisah titik koma; kolom `economy`, `economycode`, `year`, `fin24a`, `age`, `educ`, `inc_q`, `emp_in`, `urbanicity_f2f`, `saved`, `internetaccess`, `wgt`). Dasbor hanya memakai hasil model di [`data/results.json`](../data/results.json).

| Variabel | Peran | Keterangan | Kategori rujukan |
|---|---|---|---|
| `fin24a` (financial resilience) | Respons | Kesulitan mendapat dana darurat dalam 30 hari: sangat sulit, agak sulit, tidak sulit sama sekali | |
| `economy` | Kontrol | Negara | Kamboja |
| `age` | Prediktor | Usia dalam tahun | |
| `educ` | Prediktor | Dasar atau kurang, menengah, tinggi | Dasar atau kurang |
| `inc_q` | Prediktor | Kuintil pendapatan dalam negara | 20% termiskin |
| `emp_in` | Prediktor | Di dalam atau di luar angkatan kerja | Angkatan kerja |
| `urbanicity_f2f` | Prediktor | Perdesaan atau perkotaan | Perdesaan |
| `saved` | Prediktor | Menabung dalam 12 bulan terakhir | Tidak |
| `internetaccess` | Prediktor | Punya akses internet | Ya |

Pembersihan: 5.424 observasi; jawaban di luar kode 1 sampai 3 (tidak tahu, menolak), kode pendidikan 4 dan 5, serta kode internet 3 dianggap hilang; tersisa 5.359 observasi lengkap.

## Metode

1. **Multikolinearitas:** adjusted GVIF setiap prediktor (semuanya antara 1,02 dan 1,31).
2. **Model proportional odds:** logit kumulatif, `logit P(Y <= j | x) = alpha_j - x'beta`, berbobot, diestimasi dengan `ordinal::clm` (dan `MASS::polr` untuk uji Brant).
3. **Pemeriksaan asumsi:** uji Brant dan uji rasio likelihood per prediktor (model PO dibanding model yang sama dengan prediktor itu non-proporsional).
4. **Partial proportional odds model:** prediktor non-proporsional `z` punya koefisien sendiri di setiap batas, `logit P(Y <= j | x, z) = alpha_j + z'gamma_j - x'beta`. Sepuluh kandidat dibandingkan dan AIC terkecil dipilih (`PPOM_top3`: wilayah, pendidikan, akses internet).
5. **Inferensi dan kecocokan:** uji LR simultan terhadap model null, uji Wald, odds ratio dengan interval kepercayaan 95%, pseudo R² McFadden, Cox dan Snell, serta Nagelkerke, dan uji devians G² berkelompok.
6. **Klasifikasi:** setiap responden diprediksi ke kategori dengan probabilitas terbesar; akurasi tepat, akurasi toleransi satu tingkat, dan rata-rata jarak ordinal. Semua metrik tanpa bobot dan in-sample.

Untuk efek non-proporsional, `ordinal::clm` menaruh koefisien di sisi threshold, sehingga dasbor menampilkan OR akhir `exp(-estimate)` agar arahnya sama dengan efek proporsional, bersama interval kepercayaan yang ikut dibalik. Cutpoint model akhir tidak tercetak di laporan; simulator memakai nilai dari `coef(model_final)`, yang direproduksi oleh refit terpisah beserta AIC (10.192,18) dan semua koefisien laporan.

## Menjalankan di lokal

### 1. Dasbor

Dasbor membaca `data/results.json` dengan `fetch`, jadi jalankan server HTTP dari folder repo, jangan membuka berkasnya langsung:

```bash
python -m http.server 8000
```

Buka http://localhost:8000/ untuk halaman awal dan http://localhost:8000/dashboard/ untuk dasbor. Hentikan server dengan `Ctrl+C`.

### 2. Pemeriksaan

```bash
python tests/check_data.py
```

Baris terakhir berbunyi `OK: data and dashboard checks passed`. Jika `analysis/global_findex_asean_clean.csv` tersedia, pemeriksaan juga menghitung ulang jumlah respons, tabel negara, dan seluruh confusion matrix dari data mikro dengan koefisien simulator.

### 3. Mereproduksi analisis di R

Pasang R (4.3 atau lebih baru) dan paketnya:

```r
install.packages(c("tidyverse", "MASS", "ordinal", "car", "caret", "scales", "knitr", "kableExtra", "brant", "rmarkdown"))
```

Letakkan data bersih di samping berkas R Markdown, lalu knit:

```bash
Rscript -e 'rmarkdown::render("analysis/AnalisisFinancialResilience.Rmd")'
```

## Struktur repositori

| Path | Isi |
|---|---|
| [`dashboard/index.html`](../dashboard/index.html) | Dasbor interaktif (tanpa build, tanpa pustaka) |
| [`dashboard/base.css`](../dashboard/base.css) | Gaya bersama halaman awal dan dasbor |
| [`index.html`](../index.html) | Perbandingan negara dan pintasan ke dasbor |
| [`analysis/AnalisisFinancialResilience.Rmd`](../analysis/AnalisisFinancialResilience.Rmd) | Analisis lengkap dalam R Markdown |
| [`data/results.json`](../data/results.json) | Hasil model yang dipakai dasbor |
| [`tests/check_data.py`](../tests/check_data.py) | Pemeriksaan konsistensi hasil dan dasbor |
| [`tests/check_site.py`](../tests/check_site.py) | Membuka tiap halaman dan tab di Chrome; berjalan sebelum tiap deploy |
| [`docs/CHANGELOG.id.md`](CHANGELOG.id.md) ([English](CHANGELOG.md)) | Riwayat perubahan per commit |
| [`LICENSE`](../LICENSE) | Lisensi MIT untuk kode |

## Keterbatasan

- Data observasional potong lintang: odds ratio adalah asosiasi, bukan efek kausal.
- Satu gelombang survei (2021; Vietnam 2022), dikumpulkan saat pandemi COVID-19.
- Efek non-proporsional harus dibaca per batas; besarnya berbeda antar batas.
- Sebaran deskriptif tidak berbobot, sedangkan model berbobot.
- Model pilihan AIC (`PPOM_top3`) justru punya BIC tertinggi di antara semua kandidat; BIC memilih `PPOM_top1`.

## Referensi

- Demirgüç-Kunt, A., Klapper, L., Singer, D., & Ansar, S. (2022). *The Global Findex Database 2021: Financial inclusion, digital payments, and resilience in the age of COVID-19*. World Bank.
- Esquivias, M. A., Sethi, N., Ramandha, M. D., & Jayanti, A. D. (2021). Financial inclusion dynamics in Southeast Asia: An empirical investigation on three countries. *Business Strategy & Development, 4*(2), 203–215.
- McCullagh, P. (1980). Regression models for ordinal data. *Journal of the Royal Statistical Society: Series B, 42*(2), 109–142.
- Peterson, B., & Harrell, F. E. (1990). Partial proportional odds models for ordinal response variables. *Journal of the Royal Statistical Society: Series C, 39*(2), 205–217.
- Williams, R. (2006). Generalized ordered logit/partial proportional odds models for ordinal dependent variables. *The Stata Journal, 6*(1), 58–82.
- Wang, H. (2024). Ordinal logistic regression analysis in effective teaching practices. *Journal of Mathematics and Statistics, 20*(1), 13–17.

## Lisensi

Kode di repositori ini dirilis dengan [Lisensi MIT](../LICENSE). Data, gambar, dan pustaka dari sumber lain tetap mengikuti lisensi dan ketentuan masing-masing.
