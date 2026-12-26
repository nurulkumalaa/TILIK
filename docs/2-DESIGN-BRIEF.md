> Catatan 26 Desember 2026: `DESIGN.md` versi 2 dan `docs/mockup-hangat/` sudah disetujui dan sekarang menjadi acuan tampilan. Bila ada perbedaan, ikuti `DESIGN.md` dan `docs/mockup-hangat/`; isi brief ini dipertahankan sebagai arsip.
>
> Susunan halaman juga berubah: Beranda, Panduan, Foto, Hasil, dan Edukasi menjadi satu halaman gulir dengan bar atas di semua ukuran layar. Menu bawah tidak dipakai lagi. Sumber isi edukasi dicatat tim di luar aplikasi dan tidak ditampilkan. Rinciannya di `DESIGN.md` bagian Susunan halaman.

# Design brief: Web TILIK

Versi 1.2, 26 Desember 2026. Dasar: `1-PRD.md` dan palet warna dari tim.

Mockup di `docs/mockup/` sudah disetujui dan menjadi acuan tampilan. Bila ada perbedaan antara brief ini dan mockup, ikuti mockup.

## 1. Design principles

1. **Hasil dibaca dari kata dulu, warna belakangan.** Setiap hasil harus tetap jelas dalam foto hitam putih. Alasannya: sebagian pengguna punya gangguan penglihatan warna.
2. **Tidak pernah menenangkan tanpa bukti.** Tidak ada centang hijau, perisai, atau kata "aman". Hijau tidak boleh muncul di area hasil.
3. **Satu layar, satu tugas, satu tombol utama.** Pengguna berdiri di dapur dengan satu tangan memegang HP.

## 2. Visual direction

**Dial antislop: ENERGY 2 / RHYTHM 2 / MOTION 1.** Beranda boleh berani, halaman uji harus tenang dan mudah ditebak. Gerakan hanya sebagai jawaban atas sentuhan pengguna.

**Mood:** lapak pasar pagi. Cerah, lugas, ramah, seperti papan harga yang ditulis besar.

**Ide utama:** permukaan kuning emas penuh dengan strip kertas besar di atasnya. Kuning diambil dari kunyit, bahan aktif zona boraks, jadi warnanya punya alasan.

**Referensi:** papan harga pasar tradisional, kertas indikator pH dengan skala warnanya, petunjuk di kemasan test kit.

**Dihindari:**
- Gradien ungu-biru, efek kaca, kartu melayang dengan bayangan di mana-mana.
- Daun, tetes air, dan perisai hijau seperti di mockup lama. Kesannya produk kesehatan yang sudah pasti benar.
- Lampu lalu lintas merah-kuning-hijau untuk hasil. Hijau akan dibaca sebagai "aman dimakan".
- Foto makanan stok.

## 3. Design tokens

### Warna

Lima warna pertama adalah palet tim. Sisanya turunan yang dibutuhkan supaya teks terbaca. Pakai kode hex di bawah, bukan mengambil warna dari gambar palet, karena warna di gambarnya sedikit berbeda dari kodenya.

| Token | Hex | Dipakai untuk | Jangan dipakai untuk |
|---|---|---|---|
| `merah` | #D40000 | Hasil "Terindikasi", pesan error | Tombol biasa, dekorasi |
| `merah-terang` | #E12C2C | Garis tepi blok Terindikasi, tombol hapus | Teks kecil di atas warna |
| `oranye` | #FFA500 | Hasil "Meragukan", garis peringatan | Teks (kontras ke putih hanya 2,0) |
| `emas` | #FFD700 | Permukaan pembuka, sorotan | Teks dan garis di atas putih (kontras 1,4) |
| `hijau` | #2D9B2B | Ikon besar, progres timer | Teks kecil, area hasil |
| `hijau-tua` | #1E6F1D | Tombol utama, link, menu aktif, cincin fokus | Area hasil |
| `tinta` | #2A1D0F | Teks utama | |
| `tinta-redup` | #6B5B45 | Teks pendukung | |
| `garis` | #8C7A5E | Garis tepi input | |
| `garis-pemisah` | #E5DCC8 | Garis pemisah antarbagian 1 px (`--garis-pemisah`) | Garis tepi input |
| `emas-pucat` | #FFF7D1 | Latar timer dan pesan | |
| `oranye-pucat` | #FFEDCC | Latar "Meragukan" dan "Belum divalidasi" | |
| `merah-pucat` | #FDE8E8 | Latar "Terindikasi" | |
| `putih` | #FFFFFF | Latar halaman | |

**Kenapa tombol memakai hijau-tua, bukan 2D9B2B:** teks putih di atas #2D9B2B hanya berkontras 3,6, di bawah batas 4,5 untuk teks biasa. Versi tuanya 6,3.

**Pembagian peran:** hijau untuk tindakan, emas untuk identitas, merah dan oranye hanya untuk hasil dan masalah. "Tidak terindikasi" sengaja netral: tinta di atas putih.

**Jumlah warna:** dalam satu layar hanya emas dan hijau yang aktif, ditambah netral. Merah dan oranye baru muncul bila ada status yang perlu disampaikan.

**Tema terang saja.** Warna strip harus dibandingkan di atas latar putih yang sama. Latar gelap membuat warna yang sama terlihat berbeda.

**Logo dan ikon aplikasi** belum ada dari tim. Sampai ada, pakai tulisan "TILIK" dan tandai sebagai sementara.

### Tipografi

**Atkinson Hyperlegible Next**, satu keluarga untuk semua teks. Font ini dirancang supaya huruf mirip seperti I, l, 1 mudah dibedakan oleh pembaca dengan penglihatan terbatas, sejalan dengan prinsip 1. Lisensinya OFL. Simpan di dalam aplikasi (`@fontsource-variable/atkinson-hyperlegible-next`) supaya tampil saat offline.

| Token | Ukuran / tinggi baris | Tebal | Dipakai untuk |
|---|---|---|---|
| `pembuka` | 56 / 56 px di HP, 96 / 92 px di laptop | 800 | Judul Beranda |
| `judul` | 32 / 36 | 800 | Judul halaman |
| `hasil` | 28 / 32 | 800 | Kategori hasil |
| `subjudul` | 20 / 26 | 700 | Judul bagian |
| `isi` | 17 / 26 | 400 | Teks utama |
| `kecil` | 15 / 22 | 400 | Keterangan |
| `timer` | 64 / 64, angka tabular | 800 | Hitungan waktu |

Tidak ada teks di bawah 15 px. Semua judul memakai huruf kapital di awal kalimat saja.

### Spacing, radius, shadow

- **Spacing:** 4, 8, 12, 16, 24, 32, 48 px. Tepi layar mobile 20 px.
- **Radius:** 0 untuk strip dan contoh warna (kertas dipotong lurus), 6 px untuk tombol dan input, 0 untuk blok pesan.
- **Shadow:** tidak ada. Pemisah memakai jarak dan garis 1 px `garis-pemisah` (`--garis-pemisah: #E5DCC8`), bukan untuk tepi input.

## 4. Screen inventory

| Screen | Alamat | Tujuan |
|---|---|---|
| Beranda | `#/` | Menjelaskan TILIK dan memulai uji |
| Panduan | `#/panduan` | Memandu langkah uji dan menghitung waktu |
| Foto | `#/scan` | Mengambil atau memilih foto |
| Paskan kotak | `#/scan` (setelah ada foto) | Menandai Putih, Abu, Boraks, Formalin |
| Hasil | `#/hasil` | Kategori per zona dan tindakan berikutnya |
| Riwayat | `#/riwayat` | Melihat hasil lama milik akun |
| Masuk | `#/masuk` | Login dengan Google atau kode email |
| Akun | `#/akun` | Nama tampilan, keluar, hapus akun |
| Privasi | `#/privasi` | Data yang disimpan dan tidak disimpan (sementara, belum ditinjau tim; dibuat di Tahap 6) |
| Edukasi | `#/edukasi` | Menjawab pertanyaan umum |

## 5. User flow

**J1. Uji pertama dari QR**
1. Pindai QR di kemasan → Beranda.
2. Tekan **Mulai uji** → Panduan.
3. Ikuti langkah, tempel strip, tekan **Mulai hitung waktu**.
4. Waktu habis → muncul ajakan foto. Tekan **Foto strip**.
5. Izinkan kamera, paskan kartu ke bingkai, tekan **Ambil foto**.
6. Geser kotak bila perlu, tekan **Baca warna**.
7. Hasil tampil → isi nama makanan → **Simpan ke riwayat**. Bila belum login, lanjut ke J5.

**J2. Foto ditolak**
Langkah 6 menampilkan penyebab dan perbaikannya → **Foto ulang** → kembali ke langkah 5. Posisi panduan dan timer tidak diulang.

**J3. Strip sudah siap**
Beranda → **Strip sudah siap, langsung foto** → langkah 5.

**J4. Melihat hasil lama**
Riwayat → (belum login: Masuk) → daftar hasil → pilih satu data → Hasil dengan data saat itu (ganti nama makanan dan hapus satu hasil dengan konfirmasi tersedia di sini).

**J5. Login saat menyimpan**
1. **Simpan ke riwayat** → halaman Masuk dengan kalimat "Masuk untuk menyimpan hasil tahu putih."
2. Tekan **Masuk dengan Google**, atau isi email, lalu ketik kode 6 angka.
3. Hasil terkirim sendiri → kembali ke Hasil dengan pesan "Tersimpan di riwayat."

**J6. Hapus akun**
Riwayat → Akun → **Hapus akun** → ketik HAPUS → akun dan riwayat terhapus → Beranda.

## 6. Layout per screen

Mobile, satu kolom, rata kiri. Menu di bawah layar: Beranda, Uji, Riwayat, Edukasi.

| Screen | Urutan isi dari atas | Primary action | Komponen |
|---|---|---|---|
| Beranda | Strip besar miring di atas emas, judul "Tilik dulu, baru santap", kepanjangan TILIK, satu kalimat penjelas, tombol; lalu di atas putih: yang perlu disiapkan, pasang di HP | Mulai uji | StripBesar, Tombol, Daftar |
| Panduan | Judul, 5 langkah bernomor, blok timer, tombol foto, pengingat membuang potongan uji | Sebelum waktu habis: Mulai hitung waktu. Sesudahnya: Foto strip | Langkah, Timer, Tombol |
| Foto | Judul, satu kalimat arahan, kamera dengan bingkai 3:2, tombol | Ambil foto | Kamera, Tombol, Pesan |
| Paskan kotak | Judul, arahan, foto dengan 4 kotak, pesan bila ditolak, tombol | Baca warna | KotakGeser, Pesan, Tombol |
| Hasil | Judul, blok Boraks, blok Formalin, form simpan (saat dibuka dari Riwayat: ganti nama makanan dan hapus satu hasil dengan konfirmasi), uji lagi, detail untuk tim (terlipat) | Simpan ke riwayat | BlokHasil, Skala, Input, Pesan |
| Riwayat | Judul, link ke Akun, daftar terbaru dulu, hapus semua (dengan konfirmasi). Ganti nama dan hapus satu hasil tidak ditaruh di sini | Tidak ada, daftar adalah isinya | BarisRiwayat, Tombol |
| Masuk | Judul, alasan perlu login, tombol Google, pemisah "atau", input email, data yang disimpan, link kebijakan privasi (`#/privasi`), link "Lanjut tanpa masuk" | Masuk dengan Google | Tombol, Input, InputKode, Pesan |
| Akun | Email, nama tampilan, Keluar, Hapus akun di paling bawah | Simpan nama | Input, Tombol |
| Privasi | Judul, tanda "Sementara, belum ditinjau tim", tabel data yang disimpan dan tidak disimpan dari `docs/11-SECURITY-STANDARDS.md` bagian 6 (tanpa klaim hukum) | Tidak ada | Tabel |
| Edukasi | Judul, pertanyaan yang bisa dibuka (sementara dari `frontend/src/data/edukasi.js` dengan penanda "sumber menunggu tim" bila belum ada; di Tahap 6 ambil dari Supabase dengan file lokal sebagai cadangan) | Tidak ada | Lipatan |

```
Beranda                    Hasil
+----------------------+   +----------------------+
| TILIK                |   | TILIK                |
|   /=== strip ======/ |   | Hasil skrining       |
| Tilik dulu,          |   | [! Belum divalidasi ]|
| baru santap    (emas)|   | Boraks               |
| [ Mulai uji       ]  |   | |#| Terindikasi      |
| [ Langsung foto   ]  |   |     ---|--|----^---  |
|----------------------|   |     Apa artinya      |
| Yang perlu disiapkan |   | Formalin             |
|  - strip, kartu, ... |   | |#| Tidak terindikasi|
|----------------------|   | [Simpan ke riwayat]  |
| Beranda Uji Riw. Edu |   | Beranda Uji Riw. Edu |
+----------------------+   +----------------------+
```

## 7. Component library

| Komponen | Variant | State |
|---|---|---|
| Tombol | utama (hijau-tua, teks putih), kedua (garis tinta), hapus (garis merah-terang) | normal, ditekan, fokus, nonaktif |
| Pesan | peringatan (oranye-pucat, garis tepi oranye keliling), error (merah-pucat, garis tepi merah keliling) | tampil, hilang |
| BlokHasil | tidakTerindikasi, meragukan, terindikasi, tidakDikenali | |
| Skala | boraks, formalin | dengan penanda, tanpa penanda (tidak dikenali) |
| Timer | | siap, berjalan, selesai |
| Kamera | | meminta izin, aktif, ditolak |
| KotakGeser | Putih, Abu, Boraks, Formalin | normal, digeser, fokus keyboard |
| BarisRiwayat | | normal, ditekan, fokus |
| Input | teks, email | kosong, terisi, fokus, salah |
| InputKode | 6 angka dalam satu kotak, `inputmode="numeric"`, `autocomplete="one-time-code"` | kosong, terisi, memeriksa, salah |
| TombolGoogle | mengikuti panduan merek Google | normal, memuat, fokus |
| Lipatan | | tertutup, terbuka |
| MenuBawah | | aktif (garis hijau-tua 4 px dan teks tebal), tidak aktif |

**Isi BlokHasil** (kata, simbol, dan warna selalu bersama):

| Kategori | Simbol | Warna | Kalimat |
|---|---|---|---|
| Tidak terindikasi | ○ | tinta di atas putih | Perubahan warna tidak terbaca. Ini belum membuktikan makanan bebas dari bahan tersebut. |
| Meragukan | △ | tinta di atas oranye-pucat | Warna sedikit berubah. Ulangi dengan strip baru. |
| Terindikasi | ● | merah di atas merah-pucat | Warna berubah jelas. Jangan dikonsumsi dulu, dan pastikan lewat uji laboratorium. |
| Warna tidak dikenali | ? | tinta di atas putih, garis putus-putus | Warnanya di luar rentang strip. Cek posisi kotak atau ulangi dengan strip baru. |

Warna di Skala berasal dari data kalibrasi, bukan dari palet. Skala tidak menampilkan angka.

## 8. State per screen kunci

| Screen | Empty | Loading | Error | Success | Offline |
|---|---|---|---|---|---|
| Panduan | Timer siap | Tidak ada | Tidak ada | "Waktu habis. Foto strip sekarang." | Sama seperti online |
| Foto | Bingkai kosong | "Membuka kamera" | "Kamera tidak bisa dibuka. Izinkan kamera di pengaturan browser, atau pakai Pilih foto." | Lanjut ke Paskan kotak | Sama seperti online |
| Paskan kotak | Tidak ada | Tidak ada, hitungannya sekejap | Penyebab dan perbaikan, misalnya "Foto terlalu gelap. Pindah ke tempat yang lebih terang." | Pindah ke Hasil | Sama seperti online |
| Hasil | "Belum ada hasil" dan tombol Foto strip | Tidak ada | "Hasil belum tersimpan. Coba lagi." | "Tersimpan di riwayat." | "Disimpan di HP. Akan dikirim saat ada internet." |
| Riwayat | Belum login: "Masuk untuk melihat riwayat." Sudah login: "Belum ada hasil yang disimpan" dan tombol Mulai uji | "Memuat riwayat" | "Riwayat tidak bisa dimuat. Periksa internet, lalu coba lagi." | Daftar tampil | Hasil yang belum terkirim tetap terlihat, ditandai "Belum terkirim" |
| Masuk | Form kosong | "Mengirim kode", tombol nonaktif | "Kode salah atau sudah kedaluwarsa. Minta kode baru." | Kembali ke halaman asal | "Butuh internet untuk masuk. Uji strip tetap bisa dilakukan." |

Aplikasi tidak perlu spanduk "Anda offline" di semua halaman, karena uji strip tetap jalan. Pesannya hanya muncul di Masuk dan Riwayat.

## 9. Responsive behaviour

| Lebar | Perilaku |
|---|---|
| Mobile, di bawah 600 px | Satu kolom, menu di bawah, tombol selebar layar |
| Tablet, 600–1023 px | Kolom isi maksimal 560 px di tengah, menu tetap di bawah, latar emas Beranda selebar layar |
| Desktop, 1024 px ke atas | Kolom isi maksimal 1160 px dengan tepi 40 px (halaman uji tetap satu kolom 560 px), menu pindah ke kanan atas. Halaman Foto mendahulukan **Pilih foto**, karena kamera laptop sulit diarahkan ke kartu |

Dirancang dari lebar 360 px. Tidak boleh ada geser ke samping, kecuali tabel di detail untuk tim.

## 10. Accessibility

**Kontras** (dihitung, batas WCAG AA 4,5 untuk teks dan 3 untuk komponen):

| Pasangan | Rasio |
|---|---|
| tinta / putih | 16,4 |
| tinta / emas | 11,7 |
| tinta / oranye-pucat | 14,2 |
| putih / hijau-tua (tombol) | 6,3 |
| merah / putih | 5,5 |
| merah / merah-pucat | 4,7 |
| tinta-redup / putih | 6,6 |
| garis / putih (tepi input) | 4,2 |
| hijau-tua / emas (cincin fokus) | 4,5 |

Kombinasi terlarang: teks oranye atau emas di atas putih, teks putih di atas #2D9B2B, merah di atas emas (3,9).

**Focus order:** logo, menu, lalu isi dari atas ke bawah. Di Paskan kotak: Putih, Abu, Boraks, Formalin, Baca warna, Foto ulang. Setelah pindah halaman, fokus ke `h1`.

**Keyboard:** semua tombol bisa dicapai dengan Tab. Kotak geser bergerak 1% per tekanan panah. Cincin fokus 3 px hijau-tua.

**ARIA dan semantik:**
- `nav` dengan `aria-label="Menu utama"`, menu aktif memakai `aria-current="page"`.
- Pesan penolakan foto memakai `role="alert"`, status simpan dan waktu habis memakai `role="status"`.
- Angka timer tidak dibacakan tiap detik (`aria-live="off"`).
- Kotak geser punya label, misalnya "Kotak Boraks. Geser dengan tombol panah."
- Simbol hasil `aria-hidden`, karena katanya sudah dibaca.

**Lainnya:** area sentuh minimal 44 × 44 px, teks bisa diperbesar 200%, animasi mati bila `prefers-reduced-motion` aktif.
