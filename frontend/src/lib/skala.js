/**
 * @typedef {[number, number, number]} RGB
 * @typedef {{ skor: number, rgb: RGB }} TitikSkala
 * @typedef {{ rgb: RGB, letak: number }} WarnaSkala
 */

function angkaSah(nilai) {
  return typeof nilai === 'number' && Number.isFinite(nilai);
}

function batasiSkor(skor) {
  return Math.min(100, Math.max(0, skor));
}

/**
 * Menyusun daftar warna dari titik kalibrasi. Letak tiap warna memakai skor 0-100.
 * @param {TitikSkala[]} titik
 * @returns {WarnaSkala[]}
 */
export function susunDaftarWarna(titik) {
  if (!Array.isArray(titik)) return [];
  return titik
    .filter((item) => angkaSah(item?.skor) && Array.isArray(item?.rgb))
    .map((item) => ({
      rgb: item.rgb,
      letak: batasiSkor(item.skor),
    }))
    .sort((a, b) => a.letak - b.letak);
}

/**
 * Letak penanda skala dari skor 0-100. Hasilnya null bila kategori tidak dikenali
 * atau skor bukan angka.
 * @param {number} skor
 * @param {string} kategori
 * @returns {number|null}
 */
export function letakPenanda(skor, kategori) {
  if (kategori === 'tidakDikenali') return null;
  if (!angkaSah(skor)) return null;
  return batasiSkor(skor);
}
