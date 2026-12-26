# Rencana Frontend TILIK

Dokumen hasil Tahap 1 (`docs/2b-PROMPT-BANGUN-APLIKASI.md`), disetujui 26 Desember 2026. Menjadi acuan struktur folder, pembagian tahap, dan keputusan yang dikunci sebelum menulis kode.

## Keputusan yang dikunci

1. **Kebijakan privasi (`#/privasi`):** dibuat di `frontend/src/halaman/Privasi.jsx` pada Tahap 6. Isinya bersumber dari `docs/11-SECURITY-STANDARDS.md` bagian 6, diberi tanda **"Sementara, belum ditinjau tim"**, dan tidak memuat klaim hukum buatan.
2. **Ganti nama dan hapus hasil:** tombol ganti nama makanan dan hapus satu hasil berada di halaman **Hasil** saat dibuka dari **Riwayat**. Halaman **Riwayat** hanya berisi daftar hasil dan tombol hapus semua. Setiap penghapusan memakai konfirmasi.
3. **Sumber isi Edukasi:** Tahap 4 memakai file lokal `frontend/src/data/edukasi.js`. Di Tahap 6 aplikasi mengambil artikel dari Supabase dan memakai file lokal sebagai cadangan. Sumber tidak boleh dikarang; bagian yang belum ada sumbernya ditulis **"sumber menunggu tim"**.
4. **Token garis pemisah:** tambahkan `--garis-pemisah: #E5DCC8` di `frontend/src/gaya/token.css`. Token ini hanya untuk garis pemisah antarbagian, bukan tepi input (tepi input tetap memakai `--garis: #8C7A5E`).
5. **Nilai `jarak` Formalin:** selalu `null`. Kategori `"tidakDikenali"` pada metode `magenta` ditentukan dari aturan nuansa merah muda (`R >= B - 5` dan `B >= G - 5`), dan `null` tidak boleh dibandingkan dengan `jarakMaks`.
> **Berubah 27 Desember 2026:** kartu acuan, kotak Putih, dan kotak Abu dihapus. Patokan cahaya sekarang kertas putih strip yang dicari otomatis di garis antara kotak Boraks dan Formalin (`cariKertasPutih` di `frontend/src/lib/warna.js`). Nomor 6 dan penyebutan empat kotak di bawah hanya catatan lama.

6. **Kartu acuan cetak (`kartu-acuan.svg`):** ditambahkan di Tahap 3 dengan ukuran cetak **150 × 100 mm** (rasio 3:2). Titik tengah keempat kotak dihitung dari lebar dan tinggi kartu:
   - Putih: `(0.20, 0.25)`
   - Abu (`#808080`): `(0.80, 0.25)`
   - Boraks: `(0.28, 0.70)`
   - Formalin: `(0.72, 0.70)`
   Angka proporsi yang sama dipakai di `frontend/src/config.js`.
7. **Foto contoh sintetis:** skrip `frontend/tests/buat-foto-contoh.js` ditambahkan di Tahap 3 untuk membuat foto kartu sintetis dari `kalibrasi.json` (kadar 0, boraks 1000 ppm di lampu kuning, dan foto gelap). Hasilnya khusus untuk pengujian, tidak ikut ke aplikasi maupun `dist/`.
8. **Tombol dan form "Simpan ke riwayat":** baru ditampilkan pada **Tahap 6** (tidak tampil pada Tahap 3–5).
9. **Menu navigasi (`MenuBawah`):** hanya menampilkan tautan ke halaman yang sudah jadi pada tahap itu:
   - Tahap 3: `Uji`
   - Tahap 4: `Beranda`, `Uji`, `Edukasi`
   - Tahap 6: `Beranda`, `Uji`, `Riwayat`, `Edukasi`

## Aturan arah import

- `halaman/` boleh mengimpor dari `komponen/`, `data/`, dan `lib/`.
- `komponen/` dan `data/` boleh mengimpor dari `lib/`.
- `lib/` berdiri sendiri: tidak mengimpor React, Supabase, atau `data/`.

## Pohon folder `frontend/`

```text
frontend/
├── README.md                    (sudah ada)
├── .env.example                 (sudah ada)
├── package.json
├── package-lock.json
├── vite.config.js
├── eslint.config.js
├── index.html
├── public/
│   ├── kartu-acuan.svg
│   ├── ikon-192.png
│   ├── ikon-512.png
│   ├── ikon-maskable-512.png
│   └── apple-touch-icon.png
├── src/
│   ├── main.jsx
│   ├── App.jsx
│   ├── config.js
│   ├── lib/
│   │   ├── warna.js
│   │   ├── gambar.js
│   │   ├── timer.js
│   │   ├── validasi.js
│   │   └── teks.js
│   ├── data/
│   │   ├── kalibrasi.json       (sudah ada)
│   │   ├── supabase.js
│   │   ├── pemetaan.js
│   │   ├── kalibrasi.js
│   │   ├── antrean.js
│   │   ├── hasil.js
│   │   ├── sesi.js
│   │   ├── SesiContext.jsx
│   │   └── edukasi.js
│   ├── komponen/
│   │   ├── Tombol.jsx
│   │   ├── Pesan.jsx
│   │   ├── BlokHasil.jsx
│   │   ├── Skala.jsx
│   │   ├── Timer.jsx
│   │   ├── Kamera.jsx
│   │   ├── KotakGeser.jsx
│   │   ├── BarisRiwayat.jsx
│   │   ├── Input.jsx
│   │   ├── InputKode.jsx
│   │   ├── TombolGoogle.jsx
│   │   ├── Lipatan.jsx
│   │   ├── MenuBawah.jsx
│   │   └── StripBesar.jsx
│   ├── halaman/
│   │   ├── Beranda.jsx
│   │   ├── Panduan.jsx
│   │   ├── Scan.jsx
│   │   ├── Hasil.jsx
│   │   ├── Riwayat.jsx
│   │   ├── Masuk.jsx
│   │   ├── Akun.jsx
│   │   ├── Privasi.jsx
│   │   └── Edukasi.jsx
│   └── gaya/
│       ├── token.css
│       └── style.css
├── tests/
│   ├── warna.test.js
│   ├── buat-foto-contoh.js
│   ├── timer.test.js
│   ├── pemetaan.test.js
│   └── antrean.test.js
└── e2e/
    └── uji-strip.spec.js
```

## Daftar file per tahap

### Sudah ada (jangan ditimpa)
- `frontend/README.md` — Catatan singkat cara menjalankan perintah web di folder `frontend/`.
- `frontend/.env.example` — Contoh dua variabel Supabase (`VITE_SUPABASE_URL` dan `VITE_SUPABASE_PUBLISHABLE_KEY`) tanpa nilai rahasia.
- `frontend/src/data/kalibrasi.json` — Acuan warna sementara dari jurnal untuk Boraks dan Formalin (`tervalidasi: false`).

### Tahap 2 — Logika warna dan unit test
- `frontend/package.json` — Daftar paket aplikasi serta perintah `dev`, `build`, `lint`, dan `test`.
- `frontend/package-lock.json` — Pengunci versi paket agar pemasangan selalu sama.
- `frontend/eslint.config.js` — Aturan pengecekan kerapian dan kesalahan kode JavaScript/React.
- `frontend/src/config.js` — Satu tempat untuk nama produk, waktu tunggu timer (sementara 180 detik), posisi awal keempat kotak (sesuai proporsi `kartu-acuan.svg`), batas ukuran foto (15 MB), dan daftar rute sah.
- `frontend/src/lib/warna.js` — Mengambil warna median, mengoreksi cahaya, memeriksa kelayakan foto, dan menghitung kategori Boraks (CIELAB) serta Formalin (magenta, `jarak` selalu `null`, kategori `tidakDikenali` dari aturan nuansa merah muda tanpa membandingkan `null` ke `jarakMaks`).
- `frontend/tests/warna.test.js` — Menguji regresi jurnal boraks, kestabilan di tiga cahaya, efek koreksi cahaya pada kadar 0, serta penolakan foto gelap, silau, dan biru.

### Tahap 3 — Halaman Foto, Paskan kotak, dan Hasil
- `frontend/index.html` — Kerangka HTML utama tempat aplikasi React dipasang dengan tema terang.
- `frontend/vite.config.js` — Pengaturan build Vite untuk React (bagian PWA ditambah di Tahap 5).
- `frontend/public/kartu-acuan.svg` — Kartu acuan siap cetak 150 × 100 mm (rasio 3:2) dengan kotak Putih `(0.20, 0.25)`, Abu `#808080` `(0.80, 0.25)`, Boraks `(0.28, 0.70)`, dan Formalin `(0.72, 0.70)`.
- `frontend/tests/buat-foto-contoh.js` — Skrip pengujian untuk membuat foto kartu sintetis dari `kalibrasi.json` (kadar 0, boraks 1000 ppm di lampu kuning, dan foto gelap) yang tidak ikut ke aplikasi.
- `frontend/src/main.jsx` — Titik masuk aplikasi yang memuat font lokal Atkinson Hyperlegible Next, CSS token, dan CSS global.
- `frontend/src/App.jsx` — Pengatur rute `#/`, kerangka menu utama, dan pembungkus sesi.
- `frontend/src/gaya/token.css` — Seluruh token warna (termasuk `--garis-pemisah: #E5DCC8` khusus pemisah), huruf, spasi, dan radius.
- `frontend/src/gaya/style.css` — Gaya global mobile-first, tata letak tablet/desktop, fokus keyboard, dan `prefers-reduced-motion`.
- `frontend/src/lib/gambar.js` — Memeriksa jenis dan ukuran file foto, menggambar ke Canvas, serta membaca piksel dan posisi kotak tanpa mengirim atau menyimpan foto.
- `frontend/src/lib/teks.js` — Menyimpan kata, simbol, kalimat kategori hasil, dan format tanggal bahasa Indonesia.
- `frontend/src/komponen/Tombol.jsx` — Tombol varian `utama`, `kedua`, dan `hapus` lengkap dengan semua state.
- `frontend/src/komponen/Pesan.jsx` — Blok pesan `peringatan` dan `error` dengan `role="alert"` atau `role="status"`.
- `frontend/src/komponen/BlokHasil.jsx` — Menampilkan kategori satu zona dengan kata, simbol, warna, dan penjelasan tanpa ppm atau skor.
- `frontend/src/komponen/Skala.jsx` — Menampilkan batang warna acuan dari data kalibrasi tanpa angka, dengan penanda bila dikenali.
- `frontend/src/komponen/Kamera.jsx` — Membuka kamera bingkai 3:2, memberi pesan bila ditolak/tanpa HTTPS, dan langsung mematikan kamera saat selesai atau pindah halaman.
- `frontend/src/komponen/KotakGeser.jsx` — Menampilkan foto dengan empat kotak (Putih, Abu, Boraks, Formalin) yang bisa digeser dengan sentuhan, mouse, dan tombol panah.
- `frontend/src/komponen/Input.jsx` — Kotak isian teks atau email dengan `label` terhubung dan pesan error.
- `frontend/src/komponen/Lipatan.jsx` — Panel buka-tutup untuk "Detail untuk tim" dan daftar Edukasi.
- `frontend/src/komponen/MenuBawah.jsx` — Menu navigasi yang hanya menampilkan halaman yang sudah jadi di tahap itu, berada di bawah layar mobile/tablet dan pindah ke kanan atas di desktop.
- `frontend/src/halaman/Scan.jsx` — Layar `#/scan` untuk mengambil/memilih foto lalu mengepaskan keempat kotak beserta pesan perbaikan bila foto ditolak.
- `frontend/src/halaman/Hasil.jsx` — Layar `#/hasil` untuk peringatan validasi, hasil kedua zona, uji lagi, dan lipatan tim; tombol/form "Simpan ke riwayat" serta aksi ganti nama dan hapus satu hasil (saat dibuka dari Riwayat) baru aktif di Tahap 6.

### Tahap 4 — Halaman Beranda, Panduan, dan Edukasi
- `frontend/src/lib/timer.js` — Menghitung sisa detik berdasarkan waktu target selesai agar akurat walau layar HP sempat mati.
- `frontend/src/data/edukasi.js` — Menyimpan tanya jawab edukasi lokal sementara dengan penanda `"sumber menunggu tim"` pada poin yang sumbernya belum ada (di Tahap 6 diperbarui agar mengambil dari Supabase dengan file ini sebagai cadangan).
- `frontend/src/komponen/StripBesar.jsx` — Ilustrasi strip kertas dua zona untuk pembuka halaman Beranda.
- `frontend/src/komponen/Timer.jsx` — Tampilan hitungan mundur angka tabular besar dengan progres dan tombol mulai/ulang.
- `frontend/src/halaman/Beranda.jsx` — Layar `#/` berlapis emas dengan judul, strip besar, tombol **Mulai uji** dan **Strip sudah siap, langsung foto**, daftar persiapan, serta info pasang di HP.
- `frontend/src/halaman/Panduan.jsx` — Layar `#/panduan` berisi 5 langkah uji berurutan, timer, tombol ke foto, dan pengingat membuang potongan uji.
- `frontend/src/halaman/Edukasi.jsx` — Layar `#/edukasi` yang menampilkan lipatan tanya jawab edukasi beserta sumbernya.
- `frontend/tests/timer.test.js` — Menguji ketepatan timer saat waktu disimulasikan melompat karena layar mati.

### Tahap 5 — PWA (pasang di HP dan offline)
- `frontend/public/ikon-192.png` — Ikon sementara 192×192 px untuk layar utama HP.
- `frontend/public/ikon-512.png` — Ikon sementara 512×512 px untuk tampilan pembuka aplikasi.
- `frontend/public/ikon-maskable-512.png` — Ikon sementara bertepi aman untuk berbagai bentuk ikon Android.
- `frontend/public/apple-touch-icon.png` — Ikon sementara 180×180 px untuk pemasangan di iPhone.

*(Tahap 5 juga menambahkan pengaturan `vite-plugin-pwa` di `frontend/vite.config.js` dan tautan ikon di `frontend/index.html`. Sampai tahap ini seluruh uji harus jalan tanpa Supabase.)*

### Tahap 6 — Login, Akun, Privasi, dan Riwayat (Supabase)
- `frontend/src/lib/validasi.js` — Memeriksa bentuk data `localStorage` dan input (nama makanan, email, kode 6 angka) agar data rusak tidak mematikan aplikasi.
- `frontend/src/data/supabase.js` — Membuat satu klien Supabase dengan `flowType: 'pkce'`, dan bernilai kosong bila variabel `VITE_` belum diisi.
- `frontend/src/data/pemetaan.js` — Mengubah nama field/kategori antara aplikasi dan database serta menerjemahkan kode error database ke kalimat pengguna.
- `frontend/src/data/kalibrasi.js` — Memuat kalibrasi dari HP atau cadangan `kalibrasi.json`, lalu memperbaruinya dari Supabase untuk uji berikutnya.
- `frontend/src/data/antrean.js` — Mengelola hasil tertahan di `localStorage` (`tilik-antrean`) dengan pemisahan pemilik akun (`profil_id`).
- `frontend/src/data/hasil.js` — Memanggil `simpan_hasil`, mengambil riwayat per 20 baris, mengganti nama makanan, menghapus satu/semua hasil, dan menguras antrean saat online.
- `frontend/src/data/sesi.js` — Menangani login Google, kode email 6 angka, ubah nama profil, keluar akun (sekaligus hapus data akun di HP), dan hapus akun.
- `frontend/src/data/SesiContext.jsx` — Menyediakan satu Context dan hook `useSesi` untuk status login dan sinkronisasi antrean.
- `frontend/src/komponen/BarisRiwayat.jsx` — Menampilkan satu ringkasan hasil di daftar riwayat, termasuk penanda "Belum terkirim".
- `frontend/src/komponen/InputKode.jsx` — Kotak isian kode verifikasi 6 angka (`inputmode="numeric"`, `autocomplete="one-time-code"`).
- `frontend/src/komponen/TombolGoogle.jsx` — Tombol **Masuk dengan Google** sesuai panduan merek Google.
- `frontend/src/halaman/Masuk.jsx` — Layar `#/masuk` dengan alasan login, data yang disimpan, tombol Google, kode email, tautan `#/privasi`, dan "Lanjut tanpa masuk".
- `frontend/src/halaman/Riwayat.jsx` — Layar `#/riwayat` yang hanya memuat daftar hasil terbaru dulu (beserta yang belum terkirim), tautan ke Akun, dan tombol hapus semua dengan konfirmasi.
- `frontend/src/halaman/Akun.jsx` — Layar `#/akun` untuk email, ubah nama tampilan, keluar, dan hapus akun dengan konfirmasi ketik `HAPUS`.
- `frontend/src/halaman/Privasi.jsx` — Layar `#/privasi` berisi tabel data yang disimpan/tidak dari `docs/11-SECURITY-STANDARDS.md` bagian 6 dengan tanda **"Sementara, belum ditinjau tim"** dan tanpa klaim hukum.
- `frontend/tests/pemetaan.test.js` — Menguji konversi aplikasi–database dan terjemahan kode error.
- `frontend/tests/antrean.test.js` — Menguji antrean terhadap data rusak (`{}`, `[null]`, kategori asing) dan pemisahan hasil akun A dan B.

*(Tahap 6 juga menampilkan tombol/form "Simpan ke riwayat" di `Hasil.jsx`, menampilkan ganti nama makanan dan hapus satu hasil dengan konfirmasi saat `Hasil.jsx` dibuka dari Riwayat, memperbarui `edukasi.js` agar membaca dari Supabase dengan cadangan lokal, dan menampilkan seluruh 4 tautan di `MenuBawah.jsx`.)*

### Sebelum rilis — Tes E2E
- `frontend/e2e/uji-strip.spec.js` — Menguji alur utama dari Beranda sampai Hasil (termasuk foto ditolak dan offline) di browser tanpa login.

### Di luar `frontend/`
- Hapus akun memakai fungsi database `hapus_akun_saya()` di `keamanan.sql`, bukan Edge Function.
