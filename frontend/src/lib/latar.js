const PERIODE_GULIR = 420;
const LEBAR_AYUN_MAKS = 300;

/**
 * Posisi sebuah bercak latar untuk jarak gulir tertentu. Di puncak halaman
 * bercak ada di tempat asalnya.
 * @param {number} gulir jarak gulir dalam piksel
 * @param {number} indeks urutan bercak, supaya geraknya tidak seragam
 * @param {number} lebarLayar
 * @returns {{x: number, y: number}}
 */
export function geserBercak(gulir, indeks, lebarLayar) {
  const ayun = Math.min(LEBAR_AYUN_MAKS, lebarLayar * 0.24);
  const arah = indeks % 2 === 0 ? 1 : -1;
  const sudut = gulir / (PERIODE_GULIR + indeks * 60);
  return {
    x: Math.round(Math.sin(sudut) * ayun * arah),
    y: Math.round((1 - Math.cos(sudut)) * 40 * arah),
  };
}
