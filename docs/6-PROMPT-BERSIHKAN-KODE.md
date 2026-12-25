# Prompt: Bersihkan dan refactor dead code TILIK

---

Berperanlah sebagai senior engineer yang melakukan cleanup pass di repo TILIK. Kerjakan dalam dua fase dan berhenti di antaranya.

**FASE 1: AUDIT (jangan ubah apa pun)**

Temukan dan list, dengan bukti, yang benar-benar tidak terpakai. Pakai `npx knip` dari folder `frontend/` sebagai titik awal, lalu pastikan sendiri lewat pencarian teks.
- File, komponen, hook, util yang tidak terpakai
- Import, variabel, fungsi, export yang tidak terpakai
- Dependency yang tidak terpakai di `package.json`, di `frontend/` dan `backend/`
- Class CSS dan token warna yang tidak terpakai
- Warna hex yang ditulis langsung, padahal ada tokennya di design brief
- Blok kode yang di-comment out
- Logic yang terduplikasi di 2 tempat atau lebih, terutama konversi warna dan label kategori
- File yang sudah kebesaran dan sebaiknya dipecah

Sajikan sebagai tabel: item, file dan baris, bukti, risk level, confidence. Tandai apa pun yang confidence-nya di bawah 90%, dan JANGAN hapus itu. Lalu berhenti dan tunggu.

**Jangan dianggap sampah:**
- Field `satuan`, `sumber`, `alasanBatas`, dan `catatan` di `kalibrasi.json`. Kode mungkin tidak membacanya, tetapi itu asal-usul data.
- Semua CSV di `data/`.
- Semua file di `backend/prisma/migrations/`. Migrasi yang sudah dijalankan tidak boleh diubah atau dihapus.
- `backend/supabase/keamanan.sql` dan `backend/supabase/uji-keamanan.sql`.
- Komentar yang menjelaskan langkah hitungan warna.
- File yang dipanggil lewat alamat, bukan import: ikon PWA, kartu acuan, foto contoh.

**FASE 2: EKSEKUSI (hanya setelah saya approve)**
- Hapus yang sudah saya approve
- Extract logic terduplikasi ke shared utilities
- Pecah file yang kebesaran sesuai garis tanggung jawab

Aturan: behaviour harus tetap identik, tidak ada dependency baru, tidak ada rename public API. Jalankan `npm test` dan `npm run build` sebelum dan sesudah, lalu tunjukkan kedua hasilnya. Beri ringkasan tiap perubahan supaya saya bisa review diff-nya.
