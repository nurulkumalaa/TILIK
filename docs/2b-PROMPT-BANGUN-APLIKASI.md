# Prompt: Bangun aplikasi TILIK dari nol

Buka folder repo TILIK di AI yang bisa membaca file (misalnya Claude Code), lalu salin prompt di bawah. Selesaikan dulu langkah 1–5 di `docs/9-DATABASE-ARCHITECTURE.md` bagian 7 sebelum tahap 6.

---

Kamu adalah senior frontend engineer. Bangun web TILIK (Tes Identifikasi Lewat Indikator Kertas) dari nol berdasarkan `docs/1-PRD.md` dan `docs/2-DESIGN-BRIEF.md`. Baca juga `docs/9` sampai `docs/12` dan `frontend/src/data/kalibrasi.json` sampai selesai sebelum menulis kode. Patuhi `docs/11-SECURITY-STANDARDS.md` dan `docs/12-CODING-STANDARDS.md`.

**Stack:** JavaScript (bukan TypeScript), React dengan Vite, `vite-plugin-pwa`, Canvas API, `@supabase/supabase-js`. Tanpa library komponen UI. **Prisma Client tidak boleh dipakai di aplikasi**; Prisma hanya untuk migrasi. Font disimpan di dalam aplikasi.

**Letak file:** seluruh aplikasi web dibuat di `frontend/`, dan jalankan perintah npm dari sana. Folder itu sudah berisi `README.md`, `.env.example`, dan `src/data/kalibrasi.json`; jangan ditimpa. `backend/` hanya diubah di tahap 6 dan 7. Saat di-deploy, Root Directory di hosting adalah `frontend`.

**Kerjakan bertahap. Berhenti dan tunggu persetujuan saya di akhir tiap tahap.**
1. Tulis rencana: struktur folder dan daftar file dengan satu kalimat tujuan. Belum ada kode.
2. Logika warna di `frontend/src/lib/warna.js` tanpa React, beserta tesnya.
3. Halaman Foto, Paskan kotak, dan Hasil.
4. Halaman Beranda, Panduan, Edukasi (pakai `frontend/src/data/edukasi.js` dulu; sumber yang belum ada ditulis "sumber menunggu tim").
5. PWA: pasang di HP dan offline. Sampai di sini seluruh uji harus jalan tanpa Supabase.
6. Login, Akun, Privasi (`#/privasi` dari `docs/11-SECURITY-STANDARDS.md` bagian 6 dengan tanda "Sementara, belum ditinjau tim", tanpa klaim hukum), dan Riwayat dengan Supabase, termasuk hasil yang tertahan saat offline. Ganti nama makanan dan hapus satu hasil ada di halaman Hasil saat dibuka dari Riwayat; Riwayat hanya berisi daftar dan hapus semua (tiap penghapusan pakai konfirmasi). Edukasi mengambil dari Supabase dengan file lokal sebagai cadangan.
7. Edge Function `hapus-akun` di `backend/supabase/functions/`.

Setiap tahap yang saya setujui: buat commit yang rapi sesuai `docs/7-PROMPT-GIT-COMMIT.md`, lalu push ke https://github.com/nurulkumalaa/TILIK.git.

Setelah tiap tahap, jelaskan dengan bahasa sederhana apa yang dibuat, file mana yang perlu saya baca, dan cara mengeceknya. Saya masih belajar.

**Antislop:** pakai antislop mode **during** untuk sesi ini. Muat skill sesuai pembagian di `CLAUDE.md`. Di tahap 3, 4, dan 6, tutup dengan laporan Delivery Gate dari skill `antislop`, dan buktikan tiap PASS. Yang belum dicek ditulis "belum dicek".

**Logika warna, ikuti persis:**
1. Ambil warna median dari tiap kotak: Putih, Abu, Boraks, Formalin.
2. Ubah sRGB ke linear. Untuk tiap kanal, kalikan warna zona dengan (linear 245 ÷ linear kotak Putih), lalu kembalikan ke sRGB.
3. Tolak foto bila:
   - kanal terbesar kotak Putih ≥ 253 (silau) atau < 110 (gelap);
   - rasio linear kanal terkecil dan terbesar kotak Putih < 0,2 (lampu terlalu berwarna);
   - kotak Abu setelah koreksi tidak berada di L* 38–70 atau kromanya > 12 (cahaya tidak merata);
   - simpangan baku terang di dalam zona > 20 (bayangan atau kotak tidak pas).
4. Zona `"metode": "lab"` (boraks): ubah ke CIELAB D65. Sambungkan `titik` menjadi garis, cari letak terdekat, dan interpolasi `skor`. Bila jarak ke garis > `jarakMaks`, kategorinya "tidakDikenali".
5. Zona `"metode": "magenta"` (formalin): magenta = (maks(R,G,B) − G) ÷ maks(R,G,B) × 100, lalu interpolasi `skor`. Bila warnanya tidak bernuansa merah muda (syarat: R ≥ B − 5 dan B ≥ G − 5) atau nilai magentanya < 10 (`MAGENTA_MIN`), kategorinya "tidakDikenali". Kontrol di jurnal 21,4%; di bawah 10% berarti kertas polos atau kotak meleset (TODO: ganti dengan data lab). Nilai `jarak` untuk formalin selalu `null`; jangan membandingkan `null` dengan `jarakMaks`.
6. Skor < `batas.bawah` = tidakTerindikasi, < `batas.atas` = meragukan, selain itu terindikasi.

**Tes yang wajib lolos:**
- Regresi kolom `a` di `data/boraks-wulandari-2022.csv` pada 200–700 ppm menghasilkan kemiringan 0,0186 dan intersep 13,50 (toleransi 0,05).
- Strip boraks kadar 0 dan 1000 ppm mendapat kategori yang sama di bawah tiga pengali cahaya linear: (0.8, 0.8, 0.8), (0.85, 0.62, 0.36), dan (0.5, 0.6, 0.75).
- Strip boraks kadar 0 di bawah (0.85, 0.62, 0.36) terbaca "meragukan" tanpa koreksi, dan "tidakTerindikasi" dengan koreksi.
- Foto gelap, silau, dan warna biru ditolak atau "tidakDikenali".
- Isi antrean localStorage `{}`, `[null]`, dan kategori asing tidak membuat aplikasi mati.
- Hasil yang ditahan saat pengguna A login tidak terkirim ke akun B.
- `backend/supabase/uji-keamanan.sql` menampilkan SEMUA UJI LOLOS.

**Aturan keras:**
- Jangan pernah menulis "aman" sebagai hasil. Jangan tampilkan ppm atau skor di hasil utama.
- Selama `"tervalidasi": false`, tampilkan di atas hasil: "Belum divalidasi. Acuan warnanya masih dari jurnal, bukan dari strip TILIK. Jangan pakai hasil ini untuk menilai makanan."
- Foto tidak boleh dikirim atau disimpan. Yang dikirim hanya angka warna, kategori, nama makanan, dan waktu.
- Uji strip tidak boleh meminta login.
- Kunci `sb_secret_`, kata sandi database, dan `DIRECT_URL` tidak boleh ada di folder `frontend/src/` atau di variabel berawalan `VITE_`.
- Jangan mengubah angka di `kalibrasi.json`.
- Nama produk, waktu tunggu, dan posisi kotak hanya ditulis di `frontend/src/config.js`.
- Token CSS `--garis-pemisah: #E5DCC8` hanya dipakai untuk garis pemisah, bukan tepi input.
- Bila PRD dan design brief bertentangan, berhenti dan tanyakan.
