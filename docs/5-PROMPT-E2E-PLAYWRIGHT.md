# Prompt: E2E test TILIK dengan Playwright

---

Setup end-to-end testing untuk TILIK dengan Playwright. Aplikasi ini PWA React (Vite), JavaScript, dengan login dan riwayat di Supabase.

1. Install dan konfigurasi Playwright di folder `frontend/`. Jalankan tes pada hasil build (`npm run build` lalu `npm run preview`), bukan mode dev, supaya service worker ikut teruji. Tambahkan config local dan CI, retry 2 kali di CI, trace dan screenshot saat gagal. Pakai dua perangkat: Android Chrome (dengan kamera tiruan Chromium) dan iPhone Safari.
2. Periksa codebase, lalu cocokkan daftar journey di bawah. Tambah, ubah, atau coret dengan alasan. **Berhenti dan tunggu saya approve SEBELUM menulis tes apa pun.**
3. Untuk tiap journey yang disetujui, tulis happy path dan failure state yang realistis.
4. Utamakan selector berbasis role dan label. Tambahkan `data-testid` hanya bila role tidak cukup.
5. Buat auth fixture supaya tes yang sudah login tidak mengulang login: buat pengguna uji lewat Supabase lokal, masuk sekali, lalu simpan `storageState`. Google login tidak dites otomatis. Buat juga fixture antrean localStorage: kosong, berisi, dan rusak.
6. Buat foto uji sintetis lewat skrip dari `frontend/src/data/kalibrasi.json`, supaya hasil yang benar sudah diketahui. **Pakai Supabase lokal (`supabase start`), jangan pernah database asli.** Tiap tes memakai pengguna sendiri yang dihapus setelahnya.
7. Tambahkan npm script: `test:e2e`, `test:e2e:ui`, `test:e2e:ci`.
8. Tambahkan GitHub Actions yang menjalankan unit test dan E2E di tiap PR.

Jelaskan cara menjalankan semuanya dengan bahasa sederhana.

**Usulan journey untuk saya approve:**

| No | Journey | Happy path | Failure state |
|---|---|---|---|
| 1 | Uji dari foto galeri | Foto kadar tinggi terbaca Terindikasi, foto kontrol terbaca Tidak terindikasi | Foto gelap, silau, file bukan gambar |
| 2 | Lampu kuning | Strip sama, lampu berbeda, kategori sama | Lampu sangat berwarna ditolak |
| 3 | Uji dengan kamera | Kamera terbuka, foto diambil, 4 kotak muncul | Izin kamera ditolak, Pilih foto tetap jalan |
| 4 | Geser kotak | Digeser dengan mouse dan tombol panah | Kotak di tempat salah ditolak atau tidak dikenali |
| 5 | Timer | Hitungan selesai dan muncul ajakan foto (pakai jam tiruan) | Tab ditutup sebentar, sisa waktu tetap benar |
| 6 | Login lalu simpan | Uji tanpa login, tekan Simpan, masuk, hasil terkirim sendiri | Kode salah, sesi habis, batal masuk |
| 7 | Riwayat | Lihat, ganti nama, hapus satu, hapus semua | Kosong, gagal dimuat, antrean rusak |
| 8 | Dua pengguna | A dan B masing-masing hanya melihat datanya | Hasil tertahan milik A tidak masuk ke akun B |
| 9 | Hapus akun | Akun dan riwayat hilang | Batal di konfirmasi |
| 10 | Offline | Alur 1 selesai tanpa jaringan, hasil terkirim sekali saat online lagi | Kunjungan pertama tanpa jaringan |
| 11 | Kejujuran hasil | Setiap hasil memuat kalimat bahwa ini belum membuktikan, atau perlu uji laboratorium | Kata "aman" dan "ppm" tidak pernah muncul di hasil utama |

**Tidak bisa dites secara reliable, jelaskan juga di laporanmu:**
- Login Google sungguhan. Halamannya milik Google dan menolak browser otomatis. Cek manual.
- Akurasi warna kamera HP sungguhan. Kamera tiruan tidak punya lensa dan cahaya. Uji ini dilakukan manual dengan strip asli.
- Pemasangan di layar utama iPhone dan dialog pasang Android. Cek manual sebelum rilis.
- Safari di Playwright bukan Safari iOS asli, jadi kamera iPhone tetap perlu dicoba di perangkatnya.
