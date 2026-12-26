# DESIGN.md: arah desain TILIK

Versi 2.1, "Revisi hangat", dipilih pemilik proyek pada 26 Desember 2026. Acuan tampilannya ada di `docs/mockup-hangat/`. Bila berbeda dengan `docs/2-DESIGN-BRIEF.md` atau `docs/mockup/`, ikuti file ini.

- **Identitas:** alat skrining makanan untuk dapur rumah. Lugas dan jujur, tidak menjanjikan kepastian.
- **Suasana:** hangat, alami, dan lapang.
- **Motif:** strip kertas dengan dua zona warna, muncul di Beranda, logo, dan ikon.
- **Huruf:** Plus Jakarta Sans, disimpan di dalam aplikasi (`@fontsource-variable/plus-jakarta-sans`).
- **Tema:** terang saja.
- **Dial: ENERGY 2 / RHYTHM 2 / MOTION 2**

Latar krem, sudut membulat, bayangan tipis, ikon di menu, dan panah di tombol "Mulai uji" adalah pilihan pemilik proyek, bukan bawaan. Jangan diganti tanpa persetujuannya.

## Warna

Nama token lama dipertahankan supaya perubahan kode sedikit.

| Token | Hex | Dipakai untuk |
|---|---|---|
| `--latar` (baru) | #FBFAF5 | Latar halaman |
| `--putih` | #FFFFFF | Kartu, tombol kedua |
| `--tinta` | #26302B | Teks utama |
| `--tinta-redup` | #5A635D | Teks pendukung |
| `--emas` | #FCD34D | Latar strip di Beranda, timer selesai |
| `--emas-pucat` | #FEF3C7 | Bagian atas Beranda, kartu timer |
| `--hijau-tua` dan `--hijau` | #0E4D34 | Tombol utama, tautan, menu aktif, nomor langkah, batang waktu, cincin fokus |
| `--hijau-pucat` (baru) | #E4EFE6 | Alas ikon, kartu pasang aplikasi |
| `--garis-pemisah` | #E7E3D5 | Garis tepi kartu, pemisah |
| `--garis` | #7F8F86 | Garis tepi input |
| `--garis-tombol` (baru) | #A9BDB0 | Garis tepi tombol kedua |
| `--garis-langkah` (baru) | #A9C2B1 | Garis penghubung langkah |
| `--merah` | #C40000 | Kata "Terindikasi", pesan error |
| `--merah-terang` | #F2B8B8 | Garis tepi blok Terindikasi |
| `--merah-pucat` | #FDECEC | Latar blok Terindikasi |
| `--oranye-pucat` | #FDEBC4 | Latar peringatan dan "Meragukan" |
| `--oranye` | #B45309 | Ikon peringatan, garis tepi "Meragukan" |
| `--teks-peringatan` (baru) | #4A3008 | Teks di atas oranye-pucat |

Warna strip (`--strip-*`) tidak berubah, karena mengikuti data jurnal.

## Bentuk

- Radius: kartu 18 px, tombol 14 px, gambar strip di Beranda 22 px, bagian atas Beranda 28 px di dua sudut bawah.
- Kartu: latar putih, garis tepi 1 px `--garis-pemisah`, bayangan `0 1px 2px rgba(38,48,43,.05), 0 6px 18px rgba(38,48,43,.05)`.
- Bayangan hanya untuk kartu putih. Kartu berwarna tidak memakai bayangan.

## Susunan halaman

- Satu halaman gulir: Beranda, Panduan, Foto, Hasil, Edukasi. Hasil hanya ada setelah foto berhasil dibaca, dan hilang begitu fotonya diganti atau kotaknya digeser.
- Bar atas menempel di semua ukuran layar: logo, Beranda, Panduan, Foto, Edukasi. Garis hijau menandai bagian yang sedang dibaca; Hasil dihitung sebagai Foto. Tidak ada menu bawah.
- Bar berwarna `--emas-pucat` saat di Beranda dan putih di bagian lain.
- Di laptop, Foto, Hasil, dan Edukasi memakai dua kolom: judul di kiri, isi di kanan.
- Satu `h1` di Beranda, judul bagian lain `h2`. Setelah menu ditekan, fokus pindah ke judul bagiannya.
- Gulir halus dimatikan bila pengguna memilih kurangi gerakan.
- Masuk, Riwayat, detail hasil, Akun, dan Privasi adalah halaman terpisah dengan kerangka yang sama (`HalamanSendiri.jsx`). Mockup-nya disetujui pada 26 Desember 2026.
- Bila fitur akun aktif, bar atas di HP memuat Panduan, Foto, Edukasi, dan ikon jam untuk Riwayat. Beranda diwakili oleh logo.
- Menghapus selalu lewat jendela konfirmasi. Tombol hapusnya terkunci sampai kotak persetujuan dicentang.

## Gerakan

- Satu gerakan utama: ilustrasi "Cara kerja TILIK" di Beranda (`CaraKerja.jsx`, `gaya/cara-kerja.css`), empat langkah berulang dari tempel sampai baca hasil.
- Punya tombol jeda, berhenti saat keluar layar, dan tidak berjalan sendiri bila pengguna memilih kurangi gerakan. Menekan salah satu langkah menghentikan putaran di langkah itu.
- Hasil di ilustrasi selalu ditulis "Contoh hasil", tanpa angka.
- Setelah foto dibaca, kedua blok hasil muncul lembut dan penanda skala bergeser dari ujung kiri ke tempatnya, kurang dari 1,5 detik.
- Lipatan membuka halus, penanda bar atas bergeser, dan tombol turun sedikit saat ditekan.
- Gerakan lain hanya menjawab sentuhan pengguna. Bagian halaman tidak muncul satu per satu saat digulir.

## Login Google

- Tombolnya putih dengan logo Google berwarna asli (`public/google.svg`), sesuai panduan merek Google. Jangan diberi warna TILIK.

## Yang tidak berubah

- Hijau tidak dipakai di blok hasil. "Tidak terindikasi" tetap netral: tinta di atas putih.
- Hasil selalu memakai kata dan simbol, tidak hanya warna.
- Tidak ada kata "aman" sebagai hasil, dan tidak ada ppm atau skor di hasil utama.
