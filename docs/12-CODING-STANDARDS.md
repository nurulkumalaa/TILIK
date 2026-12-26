# Coding standards TILIK

Tujuannya satu: anggota tim yang baru belajar bisa membuka file mana pun dan paham dalam lima menit.

## 1. Struktur folder

```
TILIK/
  CLAUDE.md              aturan singkat untuk AI
  DESIGN.md              ringkasan arah desain untuk antislop
  .opencode/skills/      skill antislop 4.1.7 (lisensi MIT)
  docs/                  PRD, desain, standar, dan prompt
  data/                  angka mentah dari jurnal (CSV)
  frontend/              aplikasi yang dibuka pengguna
    .env                 alamat Supabase dan publishable key
    public/              ikon, kartu acuan
    src/
      config.js          nama produk, waktu tunggu, posisi kotak
      lib/               logika murni tanpa React (warna.js, gambar.js)
      data/              Supabase, localStorage, dan kalibrasi bawaan
      komponen/          bagian tampilan yang dipakai ulang
      halaman/           satu file per halaman
      gaya/              token.css, tailwind.css, dan cara-kerja.css
    tests/               unit test
    e2e/                 tes Playwright
  backend/               struktur dan aturan database
    .env                 RAHASIA: DIRECT_URL
    prisma/              struktur tabel dan migrasi
    supabase/            keamanan.sql, data-awal.sql, uji-keamanan.sql,
                         dan siapkan-database.sql (dibuat otomatis)
```

`frontend/` dan `backend/` punya `package.json` masing-masing. Jangan membuat `package.json` di folder luar. `frontend/` tidak boleh mengimpor apa pun dari `backend/`.

**Arah import:** `halaman` → `komponen` → `data` → `lib`. `lib` tidak mengimpor apa pun dari React, Supabase, atau `data`.

## 2. Penamaan

| Jenis | Gaya | Contoh |
|---|---|---|
| Komponen dan filenya | PascalCase | `KotakGeser.jsx` |
| Fungsi dan variabel | camelCase, kata kerja untuk fungsi | `hitungSkor`, `hasilTerakhir` |
| Hook | awalan `use` | `useSesi` |
| File logika | camelCase | `warna.js` |
| Konstanta tetap | HURUF_BESAR | `WAKTU_TUNGGU_DETIK` |
| Tabel dan kolom | snake_case | `hasil_uji.diuji_pada` |
| Class CSS | kebab-case | `blok-hasil` |

Pakai bahasa Indonesia untuk istilah TILIK (hasil, zona, kalibrasi). Istilah teknis yang umum tetap Inggris (`props`, `state`, `error`). Satu hal satu nama: selalu "hasil", jangan kadang "result".

## 3. JavaScript

- JavaScript ES modules, bukan TypeScript. Fungsi di `lib/` dan `data/` diberi JSDoc untuk parameter dan hasilnya.
- `const` sebagai bawaan, `let` bila nilainya berubah, `var` dilarang.
- `async/await`, bukan `.then()` berantai.
- Keluar lebih awal daripada `if` bertumpuk. Maksimal dua tingkat.
- Satu fungsi satu tugas. Di atas sekitar 40 baris, pecah.
- Tidak ada angka ajaib. Batas dan ukuran diberi nama di `config.js` atau di atas file.
- Komentar menjelaskan **kenapa**, bukan mengulang isi kode.
- Tidak ada `console.log` dan kode yang di-comment out di `main`.

## 4. React

- Function component dan hook. Satu komponen per file.
- Yang bisa dihitung dari props atau state jangan disimpan sebagai state lagi.
- `useEffect` hanya untuk hal di luar React: kamera, timer, jaringan. Selalu bersihkan saat selesai.
- Komponen tidak memanggil Supabase langsung. Lewat `frontend/src/data/`.
- Setiap data dari jaringan punya empat keadaan: memuat, kosong, gagal, berhasil.
- State global hanya untuk sesi login, lewat satu Context. Tidak perlu Redux.

## 5. Supabase dan data

- `createClient` hanya dipanggil sekali, di `frontend/src/data/supabase.js`.
- Selalu periksa `error` dari setiap panggilan. Jangan menganggap data kosong berarti berhasil.
- Sebutkan kolom di `select`. Jangan `select('*')`.
- Daftar dibatasi dengan `range`, 20 baris per halaman.
- Nama database diubah ke nama aplikasi hanya di `frontend/src/data/pemetaan.js`.
- Kode error database diterjemahkan ke kalimat pengguna di satu tempat:

| Kode | Kalimat |
|---|---|
| `RIWAYAT_PENUH` | Riwayat penuh. Hapus beberapa hasil lama untuk menyimpan yang baru. |
| `VERSI_TIDAK_DIKENAL` | Aplikasi perlu diperbarui. Muat ulang halaman, lalu coba lagi. |
| Lainnya | Hasil belum tersimpan. Coba lagi. |

```js
// frontend/src/data/hasil.js
/**
 * Mengirim satu hasil ke akun yang sedang login. Aman diulang.
 * @param {object} hasil hasil dari analisis()
 */
export async function simpanHasil(hasil) {
  const { error } = await supabase.rpc('simpan_hasil', keDatabase(hasil));
  if (error) throw new GalatSimpan(pesanGalat(error), { cause: error });
}
```

## 6. CSS

- Tailwind CSS v4. Warna, huruf, dan radius tetap dari `gaya/token.css`, disambungkan lewat `@theme` di `gaya/tailwind.css`. Warna bawaan Tailwind dimatikan. Warna hex hanya boleh ada di `token.css` dan di data kalibrasi.
- Semua komponen memakai class Tailwind. Yang dipakai berulang ada di `gaya/tailwind.css`: `kartu`, `bagian`, dan `judul-bagian`. Tombol dan tautan bertampilan tombol selalu lewat `komponen/Tombol.jsx`.
- Animasi bertahap boleh punya file sendiri, misalnya `gaya/cara-kerja.css`.
- Tulis untuk mobile dulu, lalu `min-width` untuk layar lebih lebar.
- Tidak ada `!important` dan style inline, kecuali nilai yang dihitung (posisi kotak, warna strip).
- Hijau tidak boleh dipakai di area hasil.

## 7. Aksesibilitas

- `button` untuk aksi, `a` untuk pindah halaman. Tidak ada `div` yang bisa diklik.
- Setiap input punya `label`.
- Kategori selalu tampil dengan kata dan simbol.
- Setiap halaman dicoba dengan keyboard dan teks 200% sebelum digabung.

## 8. Tes

| Bagian | Jenis tes | Wajib |
|---|---|---|
| `lib/warna.js` | Unit test, termasuk angka dari jurnal | Ya, setiap perubahan |
| `data/pemetaan.js` dan antrean | Unit test, termasuk data rusak | Ya |
| `backend/supabase/keamanan.sql` | `uji-keamanan.sql` | Ya, setiap perubahan |
| Alur utama | Playwright | Sebelum rilis |

Setiap bug yang diperbaiki disertai tes yang gagal sebelum perbaikan.

## 9. Git

- `main` selalu bisa di-build. Kerjakan di branch: `fitur/login-google`, `perbaikan/kotak-geser`.
- Pesan commit mengikuti `7-PROMPT-GIT-COMMIT.md`.
- Satu pull request satu tujuan, idealnya di bawah 400 baris. Satu anggota tim lain membacanya dulu.

**Selesai berarti:**
- [ ] Sesuai requirement di PRD, sebutkan nomornya
- [ ] `npm run lint`, `npm test`, dan `npm run build` lolos di `frontend/`
- [ ] Dicoba di HP, bukan hanya di laptop
- [ ] Keadaan kosong, gagal, dan offline sudah dilihat
- [ ] Tidak ada rahasia di perubahan
- [ ] Dokumen diperbarui bila perilakunya berubah

## 10. Bekerja dengan AI

- Beri satu tugas kecil per permintaan, sebutkan file dan nomor requirement.
- Baca perubahan sebelum di-commit. Kalau tidak paham, minta dijelaskan dulu.
- Tampilan, teks, dan komentar mengikuti skill antislop. Pembagiannya ada di `CLAUDE.md`.
- AI tidak boleh mengubah angka kalibrasi, mematikan RLS, atau menambah paket tanpa persetujuan.
