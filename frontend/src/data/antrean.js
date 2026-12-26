// Hasil yang belum terkirim, disimpan di HP. Foto tidak pernah masuk ke sini.
import { hasilSah } from '../lib/validasi.js';

export const KUNCI_ANTREAN = 'tilik-antrean';
// Hasil yang ditahan sebelum masuk tidak boleh ikut ke akun orang lain yang
// meminjam HP ini nanti, jadi umurnya dibatasi.
export const UMUR_TANPA_PEMILIK_MS = 60 * 60 * 1000;

function butirSah(butir, sekarang) {
  if (!hasilSah(butir) || !Number.isFinite(butir.ditahanPada)) return false;
  if (typeof butir.pemilik === 'string') return true;
  return butir.pemilik === null && sekarang - butir.ditahanPada < UMUR_TANPA_PEMILIK_MS;
}

function tulis(daftar) {
  if (daftar.length) localStorage.setItem(KUNCI_ANTREAN, JSON.stringify(daftar));
  else localStorage.removeItem(KUNCI_ANTREAN);
}

/** Membaca antrean. Isi yang rusak atau kedaluwarsa dilewati. */
export function bacaAntrean(sekarang = Date.now()) {
  try {
    const mentah = JSON.parse(localStorage.getItem(KUNCI_ANTREAN) ?? '[]');
    if (!Array.isArray(mentah)) return [];
    return mentah.filter((butir) => butirSah(butir, sekarang));
  } catch {
    return [];
  }
}

/**
 * Menahan satu hasil. Hasil dengan id yang sama diganti.
 * @param {object} hasil
 * @param {string|null} pemilik id akun, atau null bila belum masuk
 */
export function tahan(hasil, pemilik, sekarang = Date.now()) {
  const { id, makanan, diujiPada, versi, zona } = hasil;
  const lain = bacaAntrean(sekarang).filter((butir) => butir.id !== id);
  tulis([
    ...lain,
    { id, makanan, diujiPada, versi, zona, pemilik, ditahanPada: sekarang },
  ]);
}

/** Hasil milik satu akun, termasuk yang ditahan tepat sebelum akun itu masuk. */
export function milikAkun(akunId, sekarang = Date.now()) {
  return bacaAntrean(sekarang).filter(
    (butir) => butir.pemilik === akunId || butir.pemilik === null,
  );
}

export function tanpaPemilik(sekarang = Date.now()) {
  return bacaAntrean(sekarang).filter((butir) => butir.pemilik === null);
}

/** @param {(butir: object) => boolean} pilih butir yang dibuang */
export function buang(pilih) {
  tulis(bacaAntrean().filter((butir) => !pilih(butir)));
}
