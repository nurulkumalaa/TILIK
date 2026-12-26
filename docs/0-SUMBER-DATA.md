# Sumber data warna TILIK

Status: **sementara**. Data ini dari strip buatan peneliti lain. Cukup untuk membangun dan mendemokan aplikasi, belum cukup untuk memvalidasi strip TILIK.

Tidak ditemukan dataset foto publik untuk strip kunyit–boraks atau kulit buah naga–formalin (dicari di Mendeley Data, Kaggle, dan Zenodo lewat mesin pencari, 26 Desember 2026). Jadi angka diambil dari tabel jurnal.

Kedua CSV sudah disusun menjadi `frontend/src/data/kalibrasi.json`, siap dipakai aplikasi. Kolom `rgb` di file itu hanya untuk gambar skala: zona boraks hasil konversi dari Lab, zona formalin warna ilustrasi.

## Dipakai di aplikasi

| Zona | Sumber | Data yang diambil | File |
|---|---|---|---|
| Boraks | Wulandari dkk. (2022), *Paper Strip Based on Nanoemulsion of Curcumin as Boric Acid Detection*, IJASEIT 12(2), Tabel III hal. 816. https://doi.org/10.18517/IJASEIT.12.2.11550 (cadangan: https://www.academia.edu/125147266/Paper_Strip_Based_on_Nanoemulsion_of_Curcumin_as_Boric_Acid_Detection) | L\*, a\*, b\* pada 20 kadar asam borat, 0–10.000 ppm | `data/boraks-wulandari-2022.csv` |
| Formalin | Susanti dkk. (2026), *Paper Substrate Optimization for Colorimetric Formaldehyde Detection Using Crude Betacyanin from Red Dragon Fruit Peel*, NRFHH 6(22s), Tabel 2 hal. 1761. https://nrfhh.com/index.php/journal/article/view/4767/2844 | Persen magenta pada 5 kadar formalin, n = 5 | `data/formalin-susanti-2026.csv` |

## Pemeriksaan yang sudah dilakukan

- Regresi a\* 200–700 ppm dihitung ulang dari CSV: y = 0,0186x + 13,50. Jurnal mencetak y = 0,0186x + 13,497. **Cocok.**
- Hue dihitung ulang dari a\* dan b\*: 18 dari 20 baris cocok. Baris 200 dan 400 ppm tidak cocok (tercetak 31,81° dan 39,34°, hasil hitung 57,11° dan 53,80°). Karena itu kolom Hue **tidak dipakai**.
- **Kedua CSV sudah dicocokkan dengan PDF asli** dari ketua tim (26 Desember 2026): 20 baris boraks dan 5 baris formalin cocok semua. Yang dibetulkan hanya nomor halaman Tabel III, dari 815 menjadi 816.
- **Data jurnal yang tidak dipakai untuk kalibrasi dijadikan tes** di `frontend/tests/jurnal.test.js`:

| Data | Hasil di pembaca warna TILIK |
|---|---|
| Tabel III hal. 816, semua kadar asam borat | 0-100 ppm tidak terindikasi, 200-300 ppm meragukan, 400 ppm ke atas terindikasi |
| Tabel II hal. 815, asam borat dicampur 9 bahan lain | 7 terindikasi, 2 meragukan (Zn dan benzoat), tidak ada yang lolos sebagai tidak terindikasi |
| Tabel I hal. 814, 9 bahan lain tanpa asam borat | Tidak ada yang terindikasi. Sebagian besar "tidak dikenali", karena warna dasar strip di tabel itu berbeda |
| Assaat dkk. (2026) Tabel 2 hal. 227, 30 bacaan ikan tanpa formalin | 28 tidak terindikasi, 1 meragukan, 1 tidak dikenali, tidak ada yang terindikasi |

## Batas data ini

1. **Zatnya asam borat, bukan boraks.** Untuk jumlah boron yang sama, 1 ppm asam borat setara 1,54 ppm boraks dekahidrat. Jadi 200 ppm asam borat ≈ 308 ppm boraks.
2. **Strip kurkumin di jurnal mengandung asam oksalat dan HCl**, dan warnanya dibaca setelah sekitar 1 jam. TILIK menargetkan 3–5 menit (PDF konsep hal. 7). Pada menit ke-3 warnanya mungkin belum selesai berubah, sehingga boraks bisa terlewat (hal. 815).
3. **Kadar formalin di jurnal sangat tinggi.** Kadar terendah yang diuji 7%, ambang terlihat mata 17%. Angka ini jauh di atas kebutuhan skrining makanan.
4. **Warna kertas berbeda.** Strip jurnal kuning pucat. Kertas kunyit pekat akan terbaca "Warna tidak dikenali" sampai kalibrasinya diganti.
5. **Strip formalin yang belum basah terbaca "Meragukan".** Sebelum dicelup, strip Whatman 41 sudah 55,0 ± 5,15% magenta (Tabel 1 hal. 1760), lebih pekat daripada kontrol 0% setelah dicelup (21,4%, Tabel 2 hal. 1761). Strip harus benar-benar basah merata sebelum difoto.
6. **Makanan asam bisa mengganggu zona formalin.** Penulisnya menyebut bahan asam kuat bukan formalin dapat ikut mengubah warna (hal. 1765).
7. **Cahaya acuan alat ukur (iluminan) tidak disebut** di kedua jurnal.

## Sumber pembanding (tidak dipakai untuk kalibrasi)

| Sumber | Gunanya |
|---|---|
| Assaat dkk. (2026), JKPK 11(2), 220-232. https://doi.org/10.20961/jkpk.v11i1.118520 | Strip **daging** buah naga merah untuk kesegaran ikan, dibaca lewat RGB HP. Tidak menguji formalin, jadi tidak bisa jadi acuan kadar. Berguna sebagai pendukung cara membaca warna dengan HP (rumus RGB ke Lab hal. 228) dan sebagai bukti bahwa warna pigmennya ikut berubah oleh ikan dan waktu (Tabel 2 hal. 227). |
| Sulkha (2023), skripsi UIN Malang. http://etheses.uin-malang.ac.id/52919/7/17630044.pdf | Paling mirip TILIK: kertas kurkumin difoto HP, 200–800 ppm boraks, y = 0,050x + 68,011, R² 0,995 (hal. 63). Tabel 4.2 (hal. 57) perlu dibuka manual. |
| Sensor kertas dan smartphone untuk boraks di mi basah, Chemistry Notes Undana. https://ejurnal.undana.ac.id/index.php/CN/article/download/26342/9314 | Rentang 0,05–1,0 dan 30–100 ppm, dengan HCl. Menunjukkan kepekaan yang bisa dikejar. |
| Suhud dkk. (2024), IJFAC 9(2), 74–81. https://ijfac.unsri.ac.id/index.php/ijfac/article/download/371/179 | Kertas kurkumin dan sensor RGB, 50–500 ppm, kanal merah R² 0,9698. |
| Kertas kurkumin komersial (MANA90747). https://www.avantorsciences.com/si/sl/product/26481112/test-strips-tumeric-paper-for-qualitative-detection-of-borates | Sampel harus diasamkan ke pH 1–2. Tanpa borat, basa kuat pun membuat kertas merah kecokelatan. |
| Uji kulit buah naga dan formalin. https://www.researchgate.net/publication/365173793_Bahan_Organik_Rumah_Tangga_sebagai_Pendeteksi_Formalin_pada_Makanan | Batas deteksi minimum kulit buah naga 50% formalin. Memperkuat masalah nomor 3. |
| Kulit buah naga dan boraks, Edubio. https://www.edubio.ftk.uinjambi.ac.id/index.php/edubio/article/download/226/186/934 | Pigmennya memudar pada suasana basa, termasuk karena boraks. Zona formalin bisa terganggu. |

## Yang tetap harus diuji tim

Minimal per zona: 5 kadar × 5 strip, termasuk kontrol 0. Foto tiap strip dengan 3 HP dan 2 jenis cahaya. Simpan ke tabel lab di Supabase, atau sebagai CSV dengan kolom: `zona, kadar, satuan, ulangan, hp, cahaya, menit_baca, r, g, b`. Nilai r, g, b diambil dari warna setelah koreksi cahaya yang ditampilkan aplikasi.

**Syarat strip:** kertas di antara zona Boraks dan zona Formalin harus tetap putih, tidak kena kunyit atau buah naga. Aplikasi memakainya sebagai patokan cahaya. Lebar bagian putih minimal kira-kira sepersepuluh panjang strip. Catat juga apakah bagian itu berubah warna setelah strip ditempel ke makanan.
