# TILIK

**Tes Identifikasi Lewat Indikator Kertas.** Web pendamping strip uji untuk skrining awal boraks dan formalin pada makanan. Proyek PKM-K.

> Status: tahap uji coba. Patokan warnanya masih dari data jurnal, jadi hasilnya belum boleh dipakai untuk menilai makanan.

## Cara kerjanya

1. Pengguna menempelkan strip ke makanan, menunggu, lalu memotretnya.
2. Web mencari kertas putih di strip untuk mengoreksi cahaya foto.
3. Warna zona Boraks dan Formalin dicocokkan dengan data patokan.
4. Hasilnya tampil sebagai kategori, bukan kadar.

Semua pembacaan warna berjalan di perangkat pengguna. Foto tidak dikirim dan tidak disimpan. Akun Google hanya dibutuhkan untuk menyimpan riwayat.

## Isi folder

| Folder | Isi |
|---|---|
| [`frontend/`](frontend/README.md) | Aplikasi web React (Vite) + PWA |
| [`backend/`](backend/README.md) | Struktur tabel dan aturan akses Supabase |
| `docs/` | Kebutuhan produk, desain, keamanan, dan database |
| `data/` | Angka mentah dari jurnal |

## Menjalankan di komputer

Butuh Node.js 22 atau lebih baru.

```
cd frontend
npm install
npm run dev
```

Buka `http://localhost:5173`. Fitur akun baru aktif setelah `frontend/.env` diisi, contohnya ada di `frontend/.env.example`.

## Dokumen

| Dokumen | Isi |
|---|---|
| [`docs/0-SUMBER-DATA.md`](docs/0-SUMBER-DATA.md) | Asal angka warna dan data yang masih dibutuhkan dari lab |
| [`docs/1-PRD.md`](docs/1-PRD.md) | Kebutuhan produk |
| [`DESIGN.md`](DESIGN.md) | Arah desain |
| [`docs/9-DATABASE-ARCHITECTURE.md`](docs/9-DATABASE-ARCHITECTURE.md) | Rancangan database |
| [`docs/11-SECURITY-STANDARDS.md`](docs/11-SECURITY-STANDARDS.md) | Aturan keamanan |
| [`docs/12-CODING-STANDARDS.md`](docs/12-CODING-STANDARDS.md) | Aturan penulisan kode |
