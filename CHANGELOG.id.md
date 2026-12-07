# Catatan Perubahan

Setiap commit di repositori ini, terbaru di atas. [English](CHANGELOG.md)

Status: `A` Ditambah · `M` Diubah · `D` Dihapus · `R` Diganti nama

## Daftar Isi

- [2026-12-07: Analisis awal dan dasbor interaktif](#2026-12-07-analisis-awal-dan-dasbor-interaktif)

## 2026-12-07: Analisis awal dan dasbor interaktif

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
