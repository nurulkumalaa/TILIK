import { WAKTU_TUNGGU_DETIK } from '../config.js';

export const KUNCI_WAKTU_TARGET = 'tilik:waktu-target';

/**
 * Sisa detik menuju waktu target selesai, dibulatkan ke atas dan tidak pernah negatif.
 * @param {number} waktuTarget cap waktu selesai dalam milidetik
 * @param {number} [sekarang] waktu sekarang dalam milidetik
 * @returns {number}
 */
export function sisaDetik(waktuTarget, sekarang = Date.now()) {
  if (!Number.isFinite(waktuTarget) || !Number.isFinite(sekarang)) return 0;
  return Math.max(0, Math.ceil((waktuTarget - sekarang) / 1000));
}

/**
 * Mengubah jumlah detik menjadi menit:detik, misalnya 180 menjadi "3:00".
 * @param {number} detik
 * @returns {string}
 */
export function formatMenitDetik(detik) {
  const total = Number.isFinite(detik) ? Math.max(0, Math.floor(detik)) : 0;
  const menit = Math.floor(total / 60);
  const sisa = String(total % 60).padStart(2, '0');
  return `${menit}:${sisa}`;
}

/**
 * Memeriksa waktu target selesai. Nilai rusak, bukan angka, atau terlalu jauh
 * di masa depan dianggap belum mulai.
 * @param {unknown} nilai
 * @param {number} [sekarang]
 * @param {number} [lamaDetik]
 * @returns {number|null}
 */
export function periksaWaktuTarget(
  nilai,
  sekarang = Date.now(),
  lamaDetik = WAKTU_TUNGGU_DETIK,
) {
  if (typeof nilai !== 'number' || !Number.isFinite(nilai) || nilai <= 0) {
    return null;
  }
  if (!Number.isFinite(sekarang) || !Number.isFinite(lamaDetik)) return null;
  if (nilai - sekarang > lamaDetik * 1000) return null;
  return nilai;
}

/**
 * Membaca waktu target dari sessionStorage. Hanya angka waktu yang dipakai.
 * @param {number} [sekarang]
 * @param {number} [lamaDetik]
 * @returns {number|null}
 */
export function bacaWaktuTarget(
  sekarang = Date.now(),
  lamaDetik = WAKTU_TUNGGU_DETIK,
) {
  try {
    const mentah = sessionStorage.getItem(KUNCI_WAKTU_TARGET);
    if (mentah === null || mentah.trim() === '') return null;
    return periksaWaktuTarget(Number(mentah), sekarang, lamaDetik);
  } catch {
    return null;
  }
}

/**
 * Menyimpan waktu target selesai ke sessionStorage bila nilainya angka sah.
 * @param {number} waktuTarget
 */
export function simpanWaktuTarget(waktuTarget) {
  if (typeof waktuTarget !== 'number' || !Number.isFinite(waktuTarget)) return;
  try {
    sessionStorage.setItem(KUNCI_WAKTU_TARGET, String(waktuTarget));
  } catch {
    // Penyimpanan bisa diblokir browser; timer tetap jalan selama halaman terbuka.
  }
}

export function hapusWaktuTarget() {
  try {
    sessionStorage.removeItem(KUNCI_WAKTU_TARGET);
  } catch {
    // Tidak ada yang perlu dibersihkan bila penyimpanan tidak tersedia.
  }
}
