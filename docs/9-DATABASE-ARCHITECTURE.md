# Database architecture TILIK

Versi 1.0, 26 Desember 2026. Database: Supabase (Postgres). Rincian tabel ada di `10-PRISMA-SCHEMA.md`.

## 1. Gambaran besar

```mermaid
flowchart LR
  HP["Aplikasi React di HP"] -- "publishable key + token login" --> API["Supabase API"]
  API -- "RLS menyaring baris" --> DB[("Postgres")]
  HP --> AUTH["Supabase Auth"]
  LAPTOP["Laptop developer"] -- "Prisma migrate" --> DB
```

Tidak ada server buatan sendiri. Yang menjaga data adalah **RLS** (Row Level Security): aturan di dalam database yang menentukan baris mana yang boleh dilihat tiap orang.

## 2. Keputusan utama

| Keputusan | Alasan |
|---|---|
| Aplikasi memakai `supabase-js`, bukan Prisma Client | Prisma Client butuh server dan kata sandi database. Aplikasi kita berjalan di browser, jadi kata sandi itu akan terlihat semua orang. |
| Prisma hanya untuk struktur tabel dan migrasi | Skemanya mudah dibaca, dan setiap perubahan tercatat di git. |
| Aturan akses ditulis di `backend/supabase/keamanan.sql` | Prisma tidak mengelola RLS, trigger, dan izin. |
| Uji strip tanpa login, simpan dan lihat riwayat dengan login | Orang yang baru membeli strip tidak boleh terhalang. |
| Kalibrasi punya versi yang tidak bisa diubah setelah terbit | Hasil lama harus tetap bisa dijelaskan dengan acuan saat itu. |
| Peran tim di tabel terpisah dari profil | Pengguna boleh mengubah profilnya, jadi peran tidak boleh ada di sana. |
| Foto tidak disimpan, hanya angka warnanya | Lebih privat dan hemat kuota. |

## 3. Siapa boleh apa

| Data | Tanpa login | Pengguna | LAB | KONTEN | ADMIN |
|---|---|---|---|---|---|
| Kalibrasi terbit | baca | baca | baca | baca | baca |
| Kalibrasi draf | | | baca, tulis | | baca, tulis, **terbitkan** |
| Riwayat sendiri | | baca, buat, ganti nama, hapus | sama | sama | sama |
| Riwayat orang lain | | | | | |
| Data lab | | | baca, tulis | | baca, tulis |
| Artikel terbit | baca | baca | baca | baca | baca |
| Artikel draf | | | | baca, tulis | baca, tulis |

Admin pun **tidak** bisa melihat riwayat pengguna lewat aplikasi. Orang yang memegang akun Supabase tetap bisa melihatnya di dashboard, jadi batasi siapa yang punya akses itu.

## 4. Alur data

**Membuka aplikasi**
1. Pakai kalibrasi terakhir yang tersimpan di HP. Bila belum ada, pakai `frontend/src/data/kalibrasi.json` bawaan.
2. Di belakang layar, baca `pengaturan_aplikasi`, lalu versi, aturan, dan titik yang aktif.
3. Simpan untuk uji berikutnya. Kalibrasi tidak boleh berganti di tengah satu uji.

**Menyimpan hasil**
1. Aplikasi membuat `id` dengan `crypto.randomUUID()` saat hasil keluar.
2. Hasil masuk antrean di HP (`tilik-antrean`), dengan catatan `profil_id` bila sudah login.
3. Bila login dan online, panggil `simpan_hasil(...)`. Fungsi ini menyimpan hasil dan kedua zonanya sekaligus, atau tidak sama sekali.
4. Berhasil: hapus dari antrean. Gagal karena jaringan: coba lagi saat online. Mengirim `id` yang sama dua kali aman.
5. Antrean milik akun A tidak pernah dikirim saat akun B login. Antrean tanpa pemilik dikirim ke akun yang login untuk menyimpannya, dan kedaluwarsa setelah satu jam.

**Menghapus akun**
1. Aplikasi memanggil fungsi database `hapus_akun_saya()` dengan token pengguna.
2. Fungsi mengambil id dari token, bukan dari kiriman aplikasi, lalu menghapus akun itu.
3. Trigger menghapus `profil`, dan riwayatnya ikut terhapus.

Rencana awal memakai Edge Function dengan secret key. Fungsi database dipilih karena tidak perlu menyimpan secret key di mana pun.

**Menerbitkan kalibrasi**
1. LAB membuat versi baru sebagai draf, lengkap dengan dua zona.
2. ADMIN memanggil `terbitkan_kalibrasi('kode-versi')`.
3. Database menolak bila zonanya belum dua atau titiknya kurang dari dua. Setelah terbit, versi itu terkunci.

## 5. Padanan nama

| Di aplikasi (`kalibrasi.json`, `warna.js`) | Di database |
|---|---|
| `tidakTerindikasi`, `meragukan`, `terindikasi`, `tidakDikenali` | `TIDAK_TERINDIKASI`, `MERAGUKAN`, `TERINDIKASI`, `TIDAK_DIKENALI` |
| `boraks`, `formalin` | `BORAKS`, `FORMALIN` |
| `lab`, `magenta` (metode) | `LAB`, `MAGENTA` |
| `versi` | `versi_kalibrasi.kode` |
| `batas.bawah`, `batas.atas`, `jarakMaks` | `batas_bawah`, `batas_atas`, `jarak_maks` |

Pengubahannya ditulis di satu file saja: `frontend/src/data/pemetaan.js`.

## 6. Login

- **Google** untuk versi pertama. Tidak bergantung pada pengiriman email.
- **Kode email 6 angka** menyusul setelah SMTP sendiri terpasang. Layanan email bawaan Supabase hanya untuk percobaan dan dibatasi 2 email per jam. Pakai kode, bukan link, karena link dari email bisa terbuka di luar aplikasi yang terpasang di HP.
- Pakai `flowType: 'pkce'` di `createClient`. Alamat halaman kita memakai tanda `#`, dan cara login lama juga menaruh token di sana, jadi keduanya bisa bentrok.

## 7. Menyiapkan dari nol

1. Buat proyek di Supabase. Pilih region terdekat (Singapura) dan simpan kata sandi databasenya di pengelola kata sandi.
2. Buka SQL Editor, tempel seluruh isi `backend/supabase/siapkan-database.sql`, lalu Run. Harus muncul **DATABASE SIAP**. Cukup sekali.
3. Di SQL Editor, jalankan `backend/supabase/uji-keamanan.sql`. Harus muncul **SEMUA UJI LOLOS**.
4. Buat login Google di Google Cloud, lalu isi Client ID dan Client Secret di Authentication, Providers, Google.
5. Authentication, URL Configuration: isi alamat web dan `http://localhost:5173`.
6. Salin `frontend/.env.example` menjadi `frontend/.env`, isi alamat proyek dan publishable key.
7. Login sekali di aplikasi, lalu jadikan dirimu admin lewat SQL Editor:
   ```sql
   insert into public.anggota_tim (profil_id, peran)
   select id, 'ADMIN' from auth.users where email = 'emailmu@contoh.com';
   ```

`siapkan-database.sql` dibuat otomatis dari migrasi Prisma, `keamanan.sql`, dan `data-awal.sql`. Setelah mengubah salah satunya, jalankan `npm run db:gabung` di `backend/`.

**Mengubah struktur tabel nanti:** ubah `schema.prisma`, buat migrasi baru, isi `DIRECT_URL` di `backend/.env` dengan alamat Session pooler (port 5432), jalankan `npm run db:deploy`, lalu jalankan lagi `keamanan.sql` dan `uji-keamanan.sql` di SQL Editor.

## 8. Operasional

- **Proyek gratis dijeda setelah sekitar seminggu tanpa aktivitas.** Buka dashboard beberapa hari sebelum demo atau penilaian.
- **Paket gratis tidak punya cadangan otomatis.** Ekspor data lab ke CSV setiap selesai satu batch.
- Pakai dua proyek: satu untuk percobaan, satu untuk data asli.
- Kapasitas: satu hasil uji hanya beberapa ratus byte, dan tiap akun dibatasi 500 hasil.

## 9. Pertanyaan terbuka

| No | Pertanyaan |
|---|---|
| D1 | Siapa pemilik proyek Supabase dan siapa cadangannya? (PRD Q11) |
| D2 | Berapa lama riwayat akun yang tidak aktif disimpan? |
| D3 | Region Singapura berarti data disimpan di luar Indonesia. Apakah ini perlu ditulis di kebijakan privasi? |
