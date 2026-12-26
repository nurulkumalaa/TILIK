// Satu pengamat dipakai bersama oleh semua elemen yang muncul saat digulir.
let pengamat = null;

/**
 * Apa yang terjadi pada elemen setelah posisinya berubah.
 * Elemen yang sudah lewat ke atas tetap tampil. Yang kembali ke bawah layar
 * disembunyikan lagi, supaya bisa muncul sekali lagi.
 * @param {{masuk: boolean, atas: number, tinggi: number, lebar: number, tinggiLayar: number}} posisi
 * @returns {boolean|null} null berarti biarkan seperti sekarang
 */
export function tentukanTampil({ masuk, atas, tinggi, lebar, tinggiLayar }) {
  if (masuk) return true;
  const disembunyikan = tinggi === 0 && lebar === 0;
  if (disembunyikan) return null;
  return atas < tinggiLayar;
}

function perbarui(daftar) {
  for (const { target, isIntersecting, boundingClientRect } of daftar) {
    const tampil = tentukanTampil({
      masuk: isIntersecting,
      atas: boundingClientRect.top,
      tinggi: boundingClientRect.height,
      lebar: boundingClientRect.width,
      tinggiLayar: window.innerHeight,
    });
    if (tampil !== null) target.toggleAttribute('data-tampil', tampil);
  }
}

/**
 * @param {Element} elemen
 * @returns {() => void} pembersih
 */
export function amatiMuncul(elemen) {
  if (!('IntersectionObserver' in window)) {
    elemen.setAttribute('data-tampil', '');
    return () => {};
  }
  pengamat ??= new IntersectionObserver(perbarui);
  pengamat.observe(elemen);
  return () => pengamat.unobserve(elemen);
}
