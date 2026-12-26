# PRD: Web TILIK (Tes Identifikasi Lewat Indikator Kertas)

Versi 1.1, 26 Desember 2026. Dasar: PDF konsep "Cek Dulu, Baru Santap" (disebut *Konsep*), draft proposal PKM-K (disebut *Proposal*), dan jawaban pertanyaan klarifikasi. Perubahan dari 1.0: riwayat pindah ke akun di Supabase.

**Keputusan yang sudah dikunci**

| Topik | Keputusan |
|---|---|
| Pengguna utama | Konsumen rumah tangga |
| Isi MVP | Panduan, scan, hasil, edukasi, login, dan riwayat akun |
| Bentuk hasil | Kategori saja, tanpa ppm dan tanpa skor |
| Penyimpanan | Supabase. **Uji strip bisa tanpa login. Menyimpan dan melihat riwayat harus login.** |
| Definisi selesai | Tervalidasi dengan strip asli TILIK |
| Teknologi | JavaScript, React (Vite), PWA, Supabase, Prisma untuk struktur tabel |
| Warna | Palet tim: D40000, E12C2C, FFA500, FFD700, 2D9B2B |
| Data warna | Sementara dari jurnal, lihat `0-SUMBER-DATA.md` |

## 1. Problem statement

Konsumen yang membeli tahu, mi basah, bakso, atau ikan tidak bisa tahu dengan mata apakah makanan itu mengandung boraks atau formalin. Keduanya dilarang sebagai bahan tambahan pangan (Proposal, 1.1), tetapi masih ditemukan: 9 dari 41 sampel di Pasar Baros positif (Proposal, 1.1).

Alat uji yang ada menyulitkan konsumen karena perlu preparasi sampel, reagen tambahan, atau tafsir yang rumit, dan harganya mahal (Konsep, hal. 1). Pembanding di Konsep hal. 8 berharga Rp749.250 sampai Rp2.275.000.

Strip TILIK mengurangi kerumitan itu, tetapi menyisakan satu masalah: **membaca perubahan warna dengan mata itu subjektif**, lebih sulit lagi di bawah lampu kuning atau bagi orang dengan gangguan penglihatan warna. Web TILIK menyelesaikan bagian ini.

Yang dirugikan bila web salah membaca:
- **Negatif palsu**: orang merasa tenang dan tetap makan. Ini risiko terberat.
- **Positif palsu**: pedagang jujur dituduh, makanan dibuang.

## 2. Target user dan persona

Target utama: orang yang belanja dan memasak untuk rumah tangga, memakai HP Android kelas menengah.

**Persona 1: Bu Rina, 38 tahun, ibu dua anak**
- Belanja tahu dan mi basah di pasar pagi, menguji di dapur dengan lampu kuning.
- Butuh: langkah singkat dan jawaban yang jelas harus berbuat apa.
- Hambatan: tangan basah, kuota terbatas, malas membuat akun. Karena itu login tidak boleh menghalangi uji pertama.

**Persona 2: Dimas, 21 tahun, mahasiswa kos dengan buta warna merah-hijau**
- Membeli bakso dan memasak sendiri. Tidak bisa membedakan kuning ke kemerahan dengan yakin.
- Butuh: hasil dalam kata dan bentuk, bukan hanya warna.
- Hambatan: kebiasaan memotret asal, sinyal kos lemah.

Kedua persona adalah gambaran awal, **belum dari wawancara** (lihat pertanyaan terbuka Q8).

## 3. Goals dan non-goals

**Goals**
1. Pengguna baru bisa menyelesaikan satu uji tanpa bantuan orang lain.
2. Pembacaan tetap sama di bawah lampu yang berbeda.
3. Foto yang tidak layak ditolak, bukan ditebak.
4. Pengguna paham bahwa hasilnya skrining awal, bukan uji laboratorium.
5. Akurasi pembacaan terukur dengan strip TILIK sendiri.

**Non-goals**
- Menampilkan kadar ppm atau batas "aman". Kedua bahan dilarang, jadi tidak ada batas aman untuk ditampilkan.
- Menggantikan uji laboratorium atau menjadi bukti hukum.
- Menilai pedagang, lokasi, atau merek.
- Mendeteksi zat lain (rhodamin B, pestisida).
- Pembayaran di dalam aplikasi.
- Menyimpan foto pengguna di server.

## 4. User stories

| ID | Cerita |
|---|---|
| US1 | Sebagai pembeli strip, saya ingin memindai QR di kemasan dan langsung melihat cara uji, supaya tidak perlu memasang apa pun dulu. |
| US2 | Sebagai Bu Rina, saya ingin ada hitungan waktu, supaya saya memotret di saat yang tepat. |
| US3 | Sebagai Bu Rina, saya ingin memotret strip di dapur berlampu kuning, supaya tidak perlu mencari lampu khusus. |
| US4 | Sebagai Dimas, saya ingin hasil ditulis dengan kata dan simbol, supaya tidak bergantung pada warna. |
| US5 | Sebagai pengguna, saya ingin diberi tahu kalau foto saya jelek dan cara memperbaikinya, supaya tidak mendapat hasil yang salah. |
| US6 | Sebagai pengguna, saya ingin tahu tindakan setelah melihat hasil, supaya tidak bingung atau panik. |
| US7 | Sebagai pengguna, saya ingin menyimpan hasil dengan nama makanannya, supaya bisa membandingkan belanjaan berikutnya. |
| US8 | Sebagai Dimas, saya ingin aplikasi tetap jalan tanpa sinyal, supaya bisa menguji di kos. |
| US9 | Sebagai tim lab TILIK, saya ingin melihat nilai warna setelah koreksi, supaya bisa menyusun kalibrasi. |
| US10 | Sebagai Bu Rina, saya ingin login dan melihat riwayat saya di HP lain, supaya data tidak hilang saat ganti HP. |
| US11 | Sebagai pengguna, saya ingin menghapus akun beserta seluruh riwayatnya, supaya data saya tetap di tangan saya. |

## 5. Daftar fitur

| MVP | v2 | Nanti |
|---|---|---|
| F1 Panduan dan timer | Katalog dan link pesan | Grafik tren pribadi |
| F2 Scan dan cek kualitas foto | Deteksi kartu otomatis | Chatbot edukasi |
| F3 Hasil kategori | Mode data lab dengan ekspor CSV | Ppm, hanya bila validasi mendukung |
| F4 Riwayat akun | Foto strip sebelum dan sesudah | |
| F5 Edukasi | Bahasa daerah atau Inggris | |
| F6 PWA: pasang dan offline | Halaman tim untuk mengelola kalibrasi dan edukasi | |
| F7 Login dan akun | | |

**Peta risiko per wilayah tidak direncanakan.** Alat skrining dengan positif palsu bisa merugikan pedagang di lokasi itu.

Catatan: katalog produk adalah luaran wajib PKM-K. Karena tidak masuk MVP web, tim perlu membuatnya di luar web (misalnya PDF).

## 6. Functional requirement MVP

Kata "harus" berarti wajib sebelum rilis.

### F1. Panduan dan timer
| ID | Requirement |
|---|---|
| F1.1 | Harus menampilkan langkah uji berurutan, termasuk membasahi makanan kering (Konsep, hal. 1). |
| F1.2 | Harus meminta potongan makanan terpisah dan menyuruh membuangnya setelah uji (Konsep, hal. 8). |
| F1.3 | Timer harus benar walau layar HP sempat mati. |
| F1.4 | Lama tunggu harus bisa diubah di satu tempat (file konfigurasi). Sementara 180 detik (lihat Q3). |

### F2. Scan
| ID | Requirement |
|---|---|
| F2.1 | Harus bisa memotret langsung dan memilih foto dari galeri. |
| F2.2 | Pengguna harus bisa menggeser dua kotak: Boraks dan Formalin. |
| F2.3 | Harus mengoreksi cahaya memakai kertas putih strip, yang dicari otomatis di antara kedua zona. Kalau tidak ditemukan, foto ditolak. |
| F2.4 | Harus menolak foto yang terlalu gelap, silau, berlampu sangat berwarna, atau cahayanya tidak merata, disertai cara memperbaiki. |
| F2.5 | Foto tidak boleh dikirim ke mana pun dan tidak boleh disimpan. |

### F3. Hasil
| ID | Requirement |
|---|---|
| F3.1 | Harus menampilkan satu kategori per zona: Tidak terindikasi, Meragukan, Terindikasi, atau Warna tidak dikenali. |
| F3.2 | Tiap kategori harus memakai kata dan simbol, tidak hanya warna. |
| F3.3 | Tidak boleh memakai kata "aman" sebagai hasil, dan tidak boleh menampilkan ppm atau skor pada hasil utama. |
| F3.4 | "Tidak terindikasi" harus disertai penjelasan bahwa itu belum membuktikan makanan bebas bahan tersebut. |
| F3.5 | Peringatan "Belum divalidasi" dan sumber jurnal tidak ditampilkan di hasil, atas keputusan pemilik proyek pada 26 Desember 2026. Status `tervalidasi` tetap `false` di `kalibrasi.json` sampai data tim lab lolos kriteria. |
| F3.6 | Nilai RGB, skor, dan versi kalibrasi harus tersedia di bagian lipat untuk tim. |

### F4. Riwayat
| ID | Requirement |
|---|---|
| F4.1 | Pengguna yang login harus bisa menyimpan hasil dengan nama makanan, maksimal 500 hasil per akun. |
| F4.2 | Tiap data harus menyimpan versi kalibrasi dan status validasi saat uji dilakukan. |
| F4.3 | Pengguna harus bisa menghapus satu hasil atau semua riwayat, dengan konfirmasi. Ganti nama makanan dan hapus satu hasil ada di halaman Hasil saat dibuka dari Riwayat; halaman Riwayat hanya berisi daftar dan tombol hapus semua. |
| F4.4 | Data tertahan di HP yang rusak tidak boleh membuat aplikasi mati. |
| F4.5 | Pengguna hanya boleh melihat, mengganti nama, dan menghapus riwayatnya sendiri. Aturan ini dijaga di database, bukan hanya di tampilan. |
| F4.6 | Bila pengguna menekan Simpan sebelum login, hasil ditahan di HP, lalu dikirim setelah login berhasil. |
| F4.7 | Bila sedang offline, hasil ditahan di HP dan dikirim saat online. Pengiriman ulang tidak boleh menggandakan data. |

### F5. Edukasi
| ID | Requirement |
|---|---|
| F5.1 | Harus menjelaskan boraks, formalin, cara kerja strip, batas strip, dan tindakan bila terindikasi. |
| F5.2 | Isinya harus diperiksa tim pangan. Sumbernya dicatat tim di luar aplikasi dan tidak ditampilkan. Sementara memakai `frontend/src/data/edukasi.js`; di Tahap 6 mengambil dari Supabase dengan file lokal sebagai cadangan. |

### F6. PWA
| ID | Requirement |
|---|---|
| F6.1 | Harus bisa dipasang di Android dan iPhone. |
| F6.2 | Seluruh alur uji harus jalan tanpa internet setelah kunjungan pertama. Login dan riwayat butuh internet. |
| F6.3 | Bila Supabase tidak bisa dihubungi, aplikasi harus memakai kalibrasi terakhir yang tersimpan, atau kalibrasi bawaan. |

### F7. Login dan akun
| ID | Requirement |
|---|---|
| F7.1 | Harus bisa masuk dengan Google. |
| F7.2 | Harus bisa masuk dengan kode 6 angka lewat email, tanpa kata sandi. Aktif setelah SMTP sendiri terpasang (Q12). |
| F7.3 | Login hanya diminta saat pengguna menyimpan hasil atau membuka Riwayat. |
| F7.4 | Setelah login, pengguna harus kembali ke halaman asal, bukan ke Beranda. |
| F7.5 | Harus ada tombol Keluar. Keluar menghapus data akun dari HP itu. |
| F7.6 | Harus ada Hapus akun yang menghapus akun dan seluruh riwayat, dengan konfirmasi. |
| F7.7 | Halaman Masuk harus menjelaskan data apa yang disimpan dan menautkan kebijakan privasi (`#/privasi`, dibuat di Tahap 6 dari `docs/11-SECURITY-STANDARDS.md` bagian 6, tanpa klaim hukum). |

## 7. Data model

Ringkasan. Rincian ada di `9-DATABASE-ARCHITECTURE.md` dan `10-PRISMA-SCHEMA.md`.

| Entitas | Field kunci |
|---|---|
| **Profil** | `id` (sama dengan akun Supabase), `nama_tampilan` |
| **HasilUji** | `id`, `profil_id`, `versi_id`, `makanan`, `diuji_pada` |
| **PembacaanZona** | `hasil_id`, `zona`, `kategori`, `skor`, `jarak`, `rgb_asli`, `rgb` (setelah koreksi) |
| **VersiKalibrasi** | `kode`, `tervalidasi`, `diterbitkan_pada` |
| **AturanZona** | `versi_id`, `zona`, `metode`, `satuan`, `sumber`, `batas_bawah`, `batas_atas`, `jarak_maks` |
| **TitikKalibrasi** | `aturan_id`, `kadar`, `skor`, `lab` atau `magenta`, `rgb` |
| **BatchStrip, StripUji, FotoLab** | Data uji lab per batch, per strip, dan per foto |
| **ArtikelEdukasi** | `slug`, `judul`, `isi`, `sumber`, `terbit` |

Relasi: satu Profil punya banyak HasilUji. Satu HasilUji punya dua PembacaanZona dan merujuk satu VersiKalibrasi.

## 8. Edge case dan failure state

| Kejadian | Perilaku yang diminta |
|---|---|
| Izin kamera ditolak | Jelaskan cara mengizinkan, tombol Pilih foto tetap ada |
| Dibuka tanpa HTTPS | Arahkan ke Pilih foto |
| File bukan gambar | "Foto tidak bisa dibuka. Pakai foto JPG atau PNG." |
| Kotak tidak pas, atau strip tanpa kertas putih | Tolak, minta kotak dipaskan ke tengah warna |
| Warna di luar rentang strip | Kategori "Warna tidak dikenali", tanpa tebakan |
| Kedua zona berubah | Tampilkan apa adanya. Bisa karena kedua bahan ada, atau gangguan silang (lihat Q2) |
| Makanan basa (soda kue, air abu) | Kurkumin bisa memerah tanpa boraks. Perlu peringatan setelah uji lab (lihat Q2) |
| Makanan berwarna kuat (saus, kunyit) | Belum ditangani (lihat Q5) |
| Difoto terlalu cepat atau lambat | Timer membantu, tetapi aplikasi tidak bisa memastikan |
| Strip lama atau lembap | Belum bisa dikenali. Perlu tanggal kedaluwarsa di kemasan |
| Penyimpanan HP penuh atau diblokir | Hasil tetap tampil, muncul pesan gagal menyimpan |
| Simpan ditekan tanpa login | Hasil ditahan, buka halaman Masuk, lalu kirim otomatis |
| Sesi login habis | Minta masuk lagi, hasil yang tertahan tidak hilang |
| Pengguna B login di HP yang masih menahan hasil pengguna A | Hasil yang ditahan saat A login tidak boleh masuk ke akun B |
| Riwayat sudah 500 hasil | "Riwayat penuh. Hapus beberapa hasil lama untuk menyimpan yang baru." |
| Supabase mati atau proyek dijeda | Uji tetap jalan, Riwayat menampilkan pesan dan tombol Coba lagi |
| Data tertahan di HP rusak | Abaikan data rusak, aplikasi tetap terbuka |

## 9. Success metrics

Angka target di bawah adalah **usulan**, perlu disetujui tim dan dosen pembimbing (Q4).

| Metrik | Cara ukur | Usulan |
|---|---|---|
| Negatif palsu | Strip dengan kadar di atas batas deteksi yang terbaca "Tidak terindikasi" | ≤ 5% |
| Positif palsu | Strip kontrol 0 yang terbaca "Terindikasi" | ≤ 10% |
| Konsistensi antar-HP | Strip sama, 3 HP, kategori sama | ≥ 90% |
| Konsistensi antar-cahaya | Strip sama, 2 jenis cahaya, kategori sama | ≥ 90% |
| Selesai tanpa bantuan | Uji ke 10 orang rumah tangga | ≥ 8 orang |
| Paham batas alat | Peserta menjawab benar bahwa "Tidak terindikasi" bukan jaminan | ≥ 8 dari 10 |

Tidak ada analitik di aplikasi, jadi metrik diukur lewat uji langsung. Riwayat pengguna tidak dipakai untuk riset.

**MVP selesai bila** kalibrasi memakai data strip TILIK, metrik diukur dengan strip yang tidak dipakai saat kalibrasi, target yang disetujui tercapai, `backend/supabase/uji-keamanan.sql` lolos, dan versi baru diterbitkan dengan `tervalidasi = true`.

## 10. Open questions

| No | Pertanyaan | Siapa | Dampak |
|---|---|---|---|
| Q1 | Berapa kadar formalin terendah yang terbaca strip TILIK? Jurnal acuan baru terlihat mata pada 17%. Apakah pigmen kulit buah naga layak dipakai untuk makanan? | Lab | **Menentukan apakah zona formalin bisa dirilis** |
| Q2 | Bagaimana respons tiap zona terhadap bahan lain: boraks di zona formalin, basa di zona boraks? | Lab | Isi peringatan dan batas kategori |
| Q3 | Berapa menit waktu baca yang benar? Konsep menyebut 3–5 menit (hal. 7), mockup 2 menit (hal. 2), jurnal boraks sekitar 1 jam. | Lab | F1.4 |
| Q4 | Target akurasi mana yang disetujui? | Tim, dosen | Definisi selesai |
| Q5 | Makanan apa saja yang didukung? Konsep menyebut tahu, mi basah, bakso, ikan, kerupuk (hal. 9). | Lab | Panduan dan edukasi |
| Q6 | Apakah strip mengandung asam? Reaksi kurkumin dan borat di jurnal butuh suasana asam. | Lab | Formulasi, keamanan kontak pangan |
| Q7 | Kemasan final: gantungan akrilik (Proposal 1.3) atau kotak geser 5 × 3 cm (Proposal 3.2.3)? Berapa ukuran strip, dan apakah kertas di antara kedua zona tetap putih? | Tim, Lab | Posisi kotak, koreksi cahaya |
| Q8 | Apakah masalah kedua persona cocok dengan hasil wawancara pengguna? | Tim | Prioritas fitur |
| Q9 | Domain web apa yang dicetak di QR, dan siapa yang memperpanjangnya? | Tim | QR mati atau disalahgunakan |
| Q10 | Apakah perlu izin untuk klaim deteksi pada produk ini? | Tim, dosen | Kata-kata pemasaran |
| Q11 | Siapa pemegang akun Supabase, Google Cloud, dan GitHub tim, dan siapa cadangannya? | Tim | Akses hilang bila satu orang berhalangan |
| Q12 | Layanan email (SMTP) apa yang dipakai untuk kode login? | Tim | F7.2 |
| Q13 | Siapa yang menulis kebijakan privasi, dan berapa usia minimal pengguna? | Tim, dosen | F7.7 |
| Q14 | Apakah pengguna boleh ditanya izin supaya hasilnya dipakai riset di v2? | Tim, dosen | Tabel dan persetujuan baru |
