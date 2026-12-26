import { uuidSah } from './validasi.js';

const HALAMAN_SENDIRI = ['riwayat', 'masuk', 'akun', 'privasi'];

// Urutan bagian di halaman utama. "menu" adalah butir bar atas yang menyala.
export const BAGIAN = [
  { id: 'beranda', rute: '/', menu: 'beranda' },
  { id: 'panduan', rute: '/panduan', menu: 'panduan' },
  { id: 'foto', rute: '/scan', menu: 'foto' },
  { id: 'hasil', rute: '/hasil', menu: 'foto' },
  { id: 'edukasi', rute: '/edukasi', menu: 'edukasi' },
];

export const MENU_ATAS = [
  { id: 'beranda', label: 'Beranda', rute: '/' },
  { id: 'panduan', label: 'Panduan', rute: '/panduan' },
  { id: 'foto', label: 'Foto', rute: '/scan' },
  { id: 'edukasi', label: 'Edukasi', rute: '/edukasi' },
];

/**
 * Menerjemahkan alamat (#/panduan) menjadi id bagian.
 * @param {string} hash
 * @param {boolean} [adaHasil]
 * @returns {string|null} null bila alamatnya tidak dikenal
 */
export function bagianDariHash(hash, adaHasil = false) {
  const rute = String(hash || '').replace(/^#/, '') || '/';
  const bagian = BAGIAN.find((butir) => butir.rute === rute);
  if (!bagian) return null;
  if (bagian.id === 'hasil' && !adaHasil) return 'foto';
  return bagian.id;
}

/**
 * Halaman yang berdiri sendiri, di luar halaman gulir.
 * @param {string} hash
 * @returns {{nama: string, id?: string}|null}
 */
export function halamanDariHash(hash) {
  const [, nama, id, ...sisa] = String(hash || '')
    .replace(/^#/, '')
    .split('/');
  if (sisa.length) return null;
  if (nama === 'riwayat' && id) return uuidSah(id) ? { nama: 'detail', id } : null;
  if (id !== undefined || !HALAMAN_SENDIRI.includes(nama)) return null;
  return { nama };
}

/**
 * Memilih bagian yang sedang dibaca: bagian terakhir yang tepi atasnya sudah
 * melewati garis baca. Di ujung bawah halaman, bagian terakhir yang dipilih.
 * @param {{id: string, atas: number}[]} posisi berurutan dari atas ke bawah
 * @param {number} garis jarak garis baca dari tepi atas layar
 * @param {boolean} [diUjungBawah]
 * @returns {string|null}
 */
export function bagianAktif(posisi, garis, diUjungBawah = false) {
  if (!posisi.length) return null;
  if (diUjungBawah) return posisi[posisi.length - 1].id;
  let aktif = posisi[0].id;
  for (const { id, atas } of posisi) {
    if (atas <= garis) aktif = id;
  }
  return aktif;
}

/** Butir menu yang menyala untuk sebuah bagian. Hasil dihitung sebagai Foto. */
export function menuDariBagian(id) {
  return BAGIAN.find((butir) => butir.id === id)?.menu ?? 'beranda';
}
