# Prompt: Temukan celah keamanan TILIK

Jalankan setelah aplikasi jadi dan sebelum deploy.

---

Berperanlah sebagai application security engineer yang melakukan audit pre-launch pada codebase ini.

**Konteks:** TILIK adalah PWA React (Vite) yang berbicara langsung ke Supabase (Auth, Postgres dengan RLS, satu Edge Function). Tidak ada server lain. Foto diproses di browser. Riwayat akun ada di Postgres, hasil yang belum terkirim ada di localStorage. Standarnya ada di `docs/11-SECURITY-STANDARDS.md`. Aplikasi dibuka lewat QR di kemasan. Hasilnya memengaruhi keputusan orang untuk makan sesuatu, jadi **hasil yang salah atau bisa dipalsukan juga dihitung sebagai masalah keamanan.**

Review kategori umum berikut. Untuk yang tidak berlaku, tulis "tidak berlaku" beserta buktinya (perintah pencarian dan hasilnya), jangan diam saja:
- Autentikasi dan session handling
- Otorisasi dan insecure direct object reference
- Secret, key, atau token hardcoded, termasuk di hasil build
- Injection (SQL, NoSQL, command, XSS)
- API route yang tidak dilindungi, rate limiting, brute force
- Input validation dan sanitization
- CORS, security header, cookie flag
- Dependency yang rentan (`npm audit` dan `npm audit --omit=dev`, bedakan alat build dan kode yang sampai ke pengguna)
- Data sensitif di log atau pesan error

Lalu periksa risiko khusus TILIK:
1. **Jalankan `backend/supabase/uji-keamanan.sql`.** Lalu cari tabel, kolom, fungsi, atau view yang belum tercakup ujinya.
2. Dengan publishable key saja, tanpa login, tabel dan fungsi apa yang bisa dibaca atau dipanggil lewat REST API?
3. Login sebagai pengguna A. Bisakah membaca, mengubah, menghapus, atau menambah data pengguna B? Coba lewat REST langsung, bukan lewat tampilan.
4. Bisakah pengguna biasa menjadi anggota tim, mengubah kalibrasi, atau menandainya tervalidasi?
5. Cari `sb_secret_`, `service_role`, dan `postgresql://` di kode, riwayat git, dan folder `frontend/dist`.
6. Edge Function `hapus-akun`: apakah id pengguna diambil dari token, bukan dari isi permintaan?
7. Apakah redirect setelah login hanya menuju alamat yang diizinkan? Apakah token pernah muncul di URL, log, atau hash?
8. Isi antrean localStorage dengan `{}`, `[null]`, kategori yang tidak ada, dan tanggal rusak. Apakah aplikasi jadi layar putih permanen?
9. Nama makanan `<img src=x onerror=alert(1)>`. Apakah tampil sebagai teks?
10. Foto sangat besar atau file palsu berekstensi .jpg. Apakah tab hang atau mati?
11. Apakah ada permintaan jaringan yang membawa foto? Apakah hasil hanya terkirim ke Supabase, dan hanya setelah pengguna login lalu menekan Simpan? Buktikan dari tab Network dan kode.
12. Apakah kamera benar-benar berhenti setelah foto diambil dan saat pindah halaman?
13. Setelah kalibrasi diperbarui, berapa lama service worker masih memakai kalibrasi lama? Apakah hasil lama tetap menunjukkan versinya?
14. Apakah status "Belum divalidasi" bisa hilang tanpa sengaja?
15. Apakah Content-Security-Policy, Permissions-Policy (`camera=(self)`), dan `frame-ancestors 'none'` terpasang di hosting?
16. Siapa yang memegang domain di QR, dan apa yang terjadi bila domainnya habis masa berlaku?

Untuk tiap temuan, berikan:
- Severity: Critical / High / Medium / Low
- File dan baris
- Cara nyatanya dieksploitasi atau dipicu, dengan langkah yang bisa saya ulangi
- Fix kode yang pasti

Urutkan semua temuan berdasarkan severity. Pisahkan yang sudah kamu buktikan dan yang masih dugaan.

**JANGAN ubah kode apa pun sebelum saya approve.** Akhiri dengan daftar bernomor supaya saya bisa menjawab "kerjakan 1, 3, 4".

---

**Titik awal untuk nomor 15.** Header ini sudah dicoba di prototipe lama tanpa Supabase dan tidak memblokir kamera maupun mode offline. Bagian `connect-src` baru ditambahkan dan **belum dites**. Ganti `REF` dengan kode proyek Supabase. Format `frontend/vercel.json`:

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "Content-Security-Policy", "value": "default-src 'self'; connect-src 'self' https://REF.supabase.co; img-src 'self' blob: data:; media-src 'self' blob:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'" },
        { "key": "Permissions-Policy", "value": "camera=(self), microphone=(), geolocation=()" },
        { "key": "Referrer-Policy", "value": "no-referrer" },
        { "key": "X-Content-Type-Options", "value": "nosniff" }
      ]
    }
  ]
}
```
