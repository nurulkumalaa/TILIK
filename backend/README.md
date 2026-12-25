# Backend TILIK

Backend TILIK memakai Supabase, jadi tidak ada server yang perlu dinyalakan sendiri. Folder ini berisi struktur tabel dan aturan aksesnya.

| Isi | Gunanya |
|---|---|
| `prisma/` | Struktur tabel dan riwayat perubahannya |
| `supabase/keamanan.sql` | Siapa boleh membaca dan mengubah apa |
| `supabase/data-awal.sql` | Kalibrasi sementara dari jurnal |
| `supabase/uji-keamanan.sql` | Memastikan aturan aksesnya benar |
| `supabase/functions/` | Edge Function `hapus-akun`, dibuat di tahap 7 |

Cara menyiapkannya ada di `docs/9-DATABASE-ARCHITECTURE.md` bagian 7. Semua perintah `npm run db:...` dijalankan dari folder ini.
