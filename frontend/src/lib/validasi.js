import { TEKS_KATEGORI } from './teks.js';

export const PANJANG_NAMA = 60;

const POLA_UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** @param {unknown} nilai */
export function uuidSah(nilai) {
  return typeof nilai === 'string' && POLA_UUID.test(nilai);
}

/**
 * Merapikan spasi dan membatasi panjang. Dipakai untuk nama makanan dan nama tampilan.
 * @param {unknown} nilai
 * @returns {string} kosong bila tidak ada isinya
 */
export function rapikanNama(nilai) {
  if (typeof nilai !== 'string') return '';
  return [...nilai.replace(/\s+/g, ' ').trim()].slice(0, PANJANG_NAMA).join('').trim();
}

function rgbSah(warna) {
  return (
    Array.isArray(warna) &&
    warna.length === 3 &&
    warna.every((nilai) => Number.isInteger(nilai) && nilai >= 0 && nilai <= 255)
  );
}

function zonaSah(zona) {
  return (
    Boolean(zona) &&
    Object.hasOwn(TEKS_KATEGORI, zona.kategori) &&
    Number.isFinite(zona.skor) &&
    zona.skor >= 0 &&
    zona.skor <= 100 &&
    (zona.jarak === null || Number.isFinite(zona.jarak)) &&
    rgbSah(zona.rgbAsli) &&
    rgbSah(zona.rgb)
  );
}

/**
 * Memeriksa bentuk satu hasil, baik dari HP maupun dari server.
 * @param {unknown} hasil
 */
export function hasilSah(hasil) {
  return (
    typeof hasil === 'object' &&
    hasil !== null &&
    uuidSah(hasil.id) &&
    rapikanNama(hasil.makanan) !== '' &&
    typeof hasil.versi === 'string' &&
    !Number.isNaN(Date.parse(hasil.diujiPada)) &&
    zonaSah(hasil.zona?.boraks) &&
    zonaSah(hasil.zona?.formalin)
  );
}
