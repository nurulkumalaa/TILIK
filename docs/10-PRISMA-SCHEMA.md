# Prisma schema TILIK

File aslinya: [`backend/prisma/schema.prisma`](../backend/prisma/schema.prisma). Dokumen ini hanya menjelaskan. Kalau keduanya berbeda, yang benar adalah file aslinya.

**Versi: Prisma 7.10.1, dikunci.** Prisma 8 sudah rilis, tetapi panduan Supabase masih memakai cara versi 7. Jangan naik versi tanpa mencoba migrasinya di proyek percobaan.

`npm install` menampilkan 4 peringatan "high" dari paket di dalam Prisma. Prisma di sini hanya alat di laptop dan tidak ikut ke aplikasi pengguna. Jangan jalankan `npm audit fix --force`, karena perintah itu memasang Prisma 8.

**Yang sudah dites** (Postgres 16 di komputer, 26 Desember 2026): skema valid, SQL migrasi, `keamanan.sql`, `data-awal.sql`, dan `uji-keamanan.sql` lolos. **Belum dites:** perintah `prisma migrate` dan proyek Supabase asli.

## Hubungan tabel

```mermaid
erDiagram
  profil ||--o| anggota_tim : "bisa punya peran"
  profil ||--o{ hasil_uji : "punya"
  hasil_uji ||--|{ pembacaan_zona : "2 zona"
  versi_kalibrasi ||--o{ hasil_uji : "dipakai oleh"
  versi_kalibrasi ||--|{ aturan_zona : "2 zona"
  aturan_zona ||--|{ titik_kalibrasi : "punya"
  versi_kalibrasi ||--o| pengaturan_aplikasi : "sedang aktif"
  batch_strip ||--|{ strip_uji : "berisi"
  strip_uji ||--|{ foto_lab : "difoto"
  artikel_edukasi
```

## Tabel

| Model | Tabel | Isi | Catatan penting |
|---|---|---|---|
| Profil | `profil` | Satu baris per akun | `id` sama dengan `auth.users.id`, dibuat trigger |
| AnggotaTim | `anggota_tim` | Peran ADMIN, LAB, KONTEN | Diisi hanya lewat SQL Editor |
| HasilUji | `hasil_uji` | Makanan, waktu, versi kalibrasi | `id` dibuat di HP |
| PembacaanZona | `pembacaan_zona` | Kategori dan warna per zona | Tidak bisa diubah setelah disimpan |
| VersiKalibrasi | `versi_kalibrasi` | Kode dan status validasi | Terkunci setelah `diterbitkan_pada` terisi |
| AturanZona | `aturan_zona` | Metode, batas, sumber | Tepat satu per zona per versi |
| TitikKalibrasi | `titik_kalibrasi` | Kadar, skor, warna acuan | `lab` untuk boraks, `magenta` untuk formalin |
| PengaturanAplikasi | `pengaturan_aplikasi` | Kalibrasi yang sedang dipakai | Selalu satu baris |
| BatchStrip | `batch_strip` | Satu kali produksi strip | |
| StripUji | `strip_uji` | Satu strip, satu kadar | `kelompok` memisahkan KALIBRASI dan UJI per strip |
| FotoLab | `foto_lab` | Warna dari satu foto | HP, cahaya, dan menit baca dicatat |
| ArtikelEdukasi | `artikel_edukasi` | Isi halaman Edukasi | `sumber` wajib diisi |

## Yang tidak terlihat di schema.prisma

Prisma tidak mengelola hal-hal ini, jadi semuanya ada di `backend/supabase/keamanan.sql`:
- RLS, policy, dan izin tiap peran
- Batas nilai, misalnya RGB 0–255 dan skor 0–100
- Trigger: membuat profil, menghapus riwayat saat akun dihapus, batas 500 hasil
- Fungsi `simpan_hasil` dan `terbitkan_kalibrasi`

**`diperbarui_pada` diisi trigger, bukan `@updatedAt`.** `@updatedAt` hanya bekerja lewat Prisma Client, yang tidak kita pakai.

## Mengubah tabel

Semua perintah dijalankan dari folder `backend/`.

1. Ubah `backend/prisma/schema.prisma`.
2. Di proyek **percobaan**, jalankan `npm run db:ubah -- --name nama_perubahan`. Prisma membuat file migrasi baru.
3. Baca file SQL-nya. Pastikan tidak ada `DROP` yang tidak kamu maksud.
4. Tabel atau kolom baru: tulis izinnya di `backend/supabase/keamanan.sql` dan ujinya di `backend/supabase/uji-keamanan.sql`.
5. Jalankan kedua file itu di proyek percobaan sampai lolos.
6. Commit semuanya bersama, lalu ulangi di proyek asli dengan `npm run db:deploy`, `keamanan.sql`, dan `uji-keamanan.sql`.

**Jangan pernah:**
- Menjalankan `prisma migrate dev`, `migrate reset`, atau `db push` ke proyek asli. Perintah itu bisa menghapus data.
- Mengubah file migrasi yang sudah pernah dijalankan.
- Mengubah tabel lewat Table Editor Supabase. Strukturnya akan berbeda dari Prisma.
- Menambahkan tabel milik Supabase (`auth.*`) ke schema.prisma.

## Contoh dari aplikasi

```js
// Menyimpan hasil
const { error } = await supabase.rpc('simpan_hasil', {
  p_id: hasil.id,
  p_makanan: 'Tahu putih',
  p_diuji_pada: hasil.waktu,
  p_versi: 'literatur-1',
  p_pembacaan: [
    { zona: 'BORAKS', kategori: 'TERINDIKASI', skor: 65, jarak: 1, rgb_asli: [237, 141, 101], rgb: [255, 176, 162] },
    { zona: 'FORMALIN', kategori: 'TIDAK_TERINDIKASI', skor: 0, jarak: 0, rgb_asli: [216, 147, 130], rgb: [233, 184, 207] },
  ],
});

// Membaca riwayat. RLS otomatis menyaring hanya milik pengguna yang login.
const { data } = await supabase
  .from('hasil_uji')
  .select('id, makanan, diuji_pada, versi_kalibrasi(kode, tervalidasi), pembacaan_zona(zona, kategori, skor, jarak, rgb_asli, rgb)')
  .order('diuji_pada', { ascending: false })
  .range(0, 19);
```
