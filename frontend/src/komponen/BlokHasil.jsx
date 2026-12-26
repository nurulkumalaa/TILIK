import { TEKS_KATEGORI } from '../lib/teks.js';

const VARIAN = {
  tidakTerindikasi: 'tidak-terindikasi',
  meragukan: 'meragukan',
  terindikasi: 'terindikasi',
  tidakDikenali: 'tidak-dikenali',
};

export default function BlokHasil({ nama, kategori }) {
  const teks = TEKS_KATEGORI[kategori] || TEKS_KATEGORI.tidakDikenali;
  const varian = VARIAN[kategori] || VARIAN.tidakDikenali;

  return (
    <section className={`blok-hasil blok-hasil--${varian}`}>
      <h2 className="blok-hasil__zona">{nama}</h2>
      <p className="blok-hasil__kategori">
        <span className="blok-hasil__simbol" aria-hidden="true">
          {teks.simbol}
        </span>
        <span className="blok-hasil__nama">{teks.nama}</span>
      </p>
      <p className="blok-hasil__kalimat">{teks.kalimat}</p>
    </section>
  );
}
