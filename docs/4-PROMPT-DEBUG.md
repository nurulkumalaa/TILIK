# Prompt: Debug error TILIK

Isi bagian dalam kurung siku, lalu salin semuanya.

---

Saya ada bug di TILIK. JANGAN tulis fix dulu.

**Konteks:** PWA React (Vite), JavaScript, Supabase. Logika warna di `frontend/src/lib/warna.js`, angka acuan dari tabel kalibrasi dengan cadangan `kalibrasi.json`, riwayat di Postgres dengan RLS.

- Error / perilaku yang tidak diharapkan: [TEMPEL ERROR DARI CONSOLE]
- Yang saya harapkan: [JELASKAN]
- Yang sebenarnya terjadi: [JELASKAN]
- Langkah untuk memunculkannya: [1, 2, 3]
- Perangkat dan browser: [contoh: Redmi Note 12, Chrome 140]
- Dibuka dari: [localhost / alamat HTTPS / aplikasi terpasang]
- Versi kalibrasi di detail hasil: [contoh: literatur-1]
- Status login: [belum login / pengguna biasa / tim lab / admin]
- Kode relevan: [TEMPEL ATAU TUNJUK FILE]
- Yang sudah saya coba: [DAFTAR]

Langkah 1: Restate masalahnya dengan kata-katamu sendiri supaya kita satu pemahaman.
Langkah 2: Daftar 3–5 kemungkinan root cause, urut berdasarkan probabilitas, tiap poin dengan alasan.
Langkah 3: Untuk tiap penyebab, beri satu cara tercepat untuk memastikan atau mencoretnya: satu log line, satu pengecekan, atau satu tes singkat.
Langkah 4: Berhenti dan tunggu hasil dari saya.
Langkah 5: Setelah penyebabnya terkonfirmasi, tulis fix paling minimal, jelaskan kenapa berhasil, dan beri tahu persis apa yang harus saya tes.

Aturan:
- Jangan shotgun perubahan. Jangan refactor kode yang tidak terkait. Jangan membetulkan hal yang tidak saya minta.
- **Jangan pernah mematikan RLS atau memakai secret key untuk "mengetes".** Kalau datanya kosong, periksa policy dan status login dulu.
- Jangan menempel kunci, kata sandi, atau token di chat.
- Kalau masalahnya hasil warna yang salah, **jangan menggeser `batas` atau `jarakMaks` supaya hasilnya cocok.** Cari tahu dulu apakah penyebabnya foto, posisi kotak, koreksi cahaya, atau kalibrasi.

---

## Cek cepat sebelum memakai prompt ini

| Gejala | Kemungkinan pertama | Cara cek |
|---|---|---|
| Kamera tidak muncul di HP | Alamat bukan HTTPS | Lihat awalan alamat. `http://192.168...` tidak bisa memakai kamera |
| Perubahan kode tidak terlihat | Service worker memakai versi lama | DevTools → Application → Service Workers → Unregister, lalu muat ulang |
| Layar putih | Error JavaScript, sering dari riwayat rusak | Buka Console. Coba di jendela samaran |
| Data kosong tanpa error | RLS menyaring baris, biasanya karena belum login | Cek `supabase.auth.getUser()` dan policy tabelnya |
| `permission denied for table` | Izin tabel belum ditulis | Jalankan ulang `backend/supabase/keamanan.sql` |
| Login Google kembali ke alamat yang salah | Redirect URL belum didaftarkan | Supabase → Authentication → URL Configuration |
| Kode email tidak datang | SMTP bawaan sangat dibatasi | Supabase → Authentication → Logs, lalu pasang SMTP sendiri |
| Semua permintaan gagal mendadak | Proyek gratis dijeda karena lama tidak dipakai | Buka dashboard Supabase, tekan Resume |
| Selalu "Warna tidak dikenali" | Kertas berbeda dari strip di jurnal | Bandingkan RGB koreksi dengan `titik` di kalibrasi. Kertas kunyit pekat memang akan ditolak |
| Foto selalu ditolak karena kertas putih | Kertas di antara kedua zona ikut berwarna, atau kotak belum pas | Lihat RGB kertas putih di Detail untuk tim. Harus paling terang di antara kedua zona |
