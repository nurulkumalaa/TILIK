# Security standards TILIK

Aturan wajib. Kode yang melanggar bagian "harus" tidak boleh digabung ke `main`.

## 1. Kunci dan rahasia

| Nama | Boleh ada di | Kalau bocor |
|---|---|---|
| Publishable key (`sb_publishable_...`) | Aplikasi, repo | Tidak masalah, selama RLS menyala |
| Secret key (`sb_secret_...`) | Hanya Edge Function | **Darurat.** Kunci ini melewati semua RLS |
| `DIRECT_URL` dan kata sandi database | Hanya `backend/.env` di laptop | **Darurat.** Akses penuh ke database |
| Google client secret, kata sandi SMTP | Hanya dashboard Supabase | Darurat |

- Repo GitHub TILIK **publik**. Anggap semua yang di-commit langsung dibaca orang.
- `.env` harus ada di `.gitignore`. Yang di-commit hanya `.env.example` tanpa nilai asli.
- Rahasia hanya di `backend/.env`. `frontend/.env` hanya berisi dua nilai `VITE_` yang memang boleh dilihat orang.
- Variabel berawalan `VITE_` ikut masuk ke aplikasi dan bisa dibaca siapa saja. Hanya boleh berisi alamat proyek dan publishable key.
- **Bila rahasia sempat ter-commit:** ganti kuncinya dulu di dashboard, baru bersihkan repo. Menghapus filenya saja tidak cukup, karena tetap ada di riwayat git.
- Jangan menempel kunci di chat AI, grup WhatsApp, atau screenshot.

## 2. Database

1. RLS harus menyala di semua tabel skema `public`.
2. Setiap tabel dimulai dari `revoke all`, lalu diberi izin seperlunya. Izin menentukan aksi yang boleh, policy menentukan baris yang boleh.
3. Policy memakai `(select auth.uid())`, bukan id yang dikirim aplikasi.
4. Policy `update` harus punya `using` dan `with check`, supaya pemilik data tidak bisa dipindahkan.
5. Fungsi `security definer` harus berada di skema `privat`, memakai `set search_path = ''`, dan `execute`-nya dicabut dari `public`.
6. View harus dibuat dengan `security_invoker = true`.
7. Peran tim hanya dibaca dari `anggota_tim`, tidak dari data yang bisa diubah pengguna seperti `user_metadata`.
8. Setiap perubahan `keamanan.sql` harus diikuti uji baru di `uji-keamanan.sql`. Minimal: pemiliknya bisa, pengguna lain tidak bisa, tanpa login tidak bisa.
9. RLS tidak boleh dimatikan untuk mencari penyebab bug, walau sebentar.

## 3. Login dan sesi

- Hanya Google dan kode email. Tidak menyimpan kata sandi.
- Redirect URL di Supabase ditulis lengkap, tanpa `*` untuk alamat asli.
- Alamat tujuan setelah login dipilih dari daftar halaman di aplikasi, tidak diambil mentah dari URL.
- Pakai alur PKCE. Token tidak boleh ada di URL, log, atau pesan error.
- Tombol Keluar menghapus sesi, riwayat yang tersimpan sementara, dan antrean milik akun itu. Bila ada hasil yang belum terkirim, beri tahu pengguna dulu.
- Akun Supabase, Google Cloud, dan GitHub milik tim harus memakai verifikasi dua langkah.

## 4. Aplikasi

- Semua teks dari pengguna ditampilkan lewat React biasa. `dangerouslySetInnerHTML`, `innerHTML`, dan `eval` dilarang. Artikel edukasi ditampilkan sebagai teks, bukan HTML.
- Data dari localStorage dan dari server diperiksa bentuknya sebelum dipakai.
- Token login ada di localStorage, jadi satu celah XSS berarti akun bisa diambil alih. Karena itu Content-Security-Policy **wajib** aktif di hosting. Contohnya ada di `3-PROMPT-AUDIT-KEAMANAN.md`.
- Skrip dari luar (analitik, iklan, widget chat) tidak boleh dipasang tanpa persetujuan tim.
- Kamera dimatikan segera setelah foto diambil dan saat pindah halaman.
- File yang dipilih dibatasi 15 MB dan harus bisa dibuka sebagai gambar.

## 5. Hapus akun

- Memakai fungsi database `hapus_akun_saya()`. Id pengguna diambil dari token yang sudah diperiksa, tidak dari isi permintaan.
- Bila nanti ada Edge Function: hanya menerima metode yang dibutuhkan dan asal dari alamat web TILIK.
- Pesan error ke pengguna bersifat umum, tanpa token dan email.

## 6. Privasi

| Data | Disimpan | Kenapa |
|---|---|---|
| Email dan nama dari Google | Ya, di Supabase Auth | Untuk login |
| Nama makanan, waktu, kategori, angka warna | Ya, setelah Simpan ditekan | Riwayat |
| Foto | Tidak | Tidak dibutuhkan |
| Lokasi, kontak, nama pedagang | Tidak | Tidak dibutuhkan, dan bisa merugikan orang lain |

- Halaman Masuk menyebutkan data yang disimpan sebelum pengguna login.
- Riwayat pengguna tidak dipakai untuk riset atau konten media sosial tanpa izin terpisah.
- Penghapusan akun harus benar-benar menghapus riwayat, bukan menyembunyikannya.
- Kebijakan privasi perlu ditinjau dosen atau orang yang paham UU Pelindungan Data Pribadi sebelum rilis. Dokumen ini bukan nasihat hukum.

## 7. Kejujuran hasil

Di TILIK, hasil yang menyesatkan sama seriusnya dengan data bocor.
- `tervalidasi` hanya boleh `true` setelah kriteria PRD bagian 9 tercapai.
- Hanya ADMIN yang bisa menerbitkan kalibrasi. Versi terbit tidak bisa diubah.
- Bila kalibrasi gagal dimuat, pakai versi terakhir yang lengkap. Jangan mencampur dua versi.

## 8. Dependency

- `package-lock.json` harus di-commit. Di CI pakai `npm ci`.
- Paket baru harus punya alasan di pesan commit.
- Jalankan `npm audit --omit=dev` sebelum rilis. Temuan High dan Critical harus selesai dulu.
- Aktifkan Dependabot dan secret scanning di GitHub.

## 9. Checklist sebelum online

- [ ] `uji-keamanan.sql` lolos di proyek asli
- [ ] Security Advisor di dashboard Supabase tidak menampilkan error
- [ ] Tidak ada `sb_secret_`, `service_role`, atau `postgresql://` di `frontend/dist` dan riwayat git
- [ ] Redirect URL hanya berisi alamat yang dipakai
- [ ] Header keamanan terpasang, dan login, kamera, serta offline tetap jalan
- [ ] Login dicoba dengan dua akun, masing-masing hanya melihat riwayatnya
- [ ] Hapus akun dicoba, riwayatnya hilang dari database
- [ ] Kebijakan privasi terpasang
- [ ] Verifikasi dua langkah aktif di semua akun tim
- [ ] Prompt nomor 3 sudah dijalankan dan temuan High ke atas selesai

## 10. Kalau terjadi kebocoran

1. Ganti kunci yang bocor di dashboard Supabase.
2. Bila data pengguna mungkin terbaca, jeda proyeknya.
3. Catat waktu, apa yang bocor, dan siapa yang terdampak.
4. Beri tahu tim dan dosen pembimbing hari itu juga untuk memutuskan pemberitahuan ke pengguna.
5. Tambahkan uji supaya kejadian yang sama tertangkap.
