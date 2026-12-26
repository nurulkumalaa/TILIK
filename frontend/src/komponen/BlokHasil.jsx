import Skala from './Skala.jsx';
import { TEKS_KATEGORI } from '../lib/teks.js';

// Hijau tidak boleh dipakai di sini. Lihat DESIGN.md.
const KATEGORI = {
  tidakTerindikasi: { blok: 'border-garis-pemisah bg-putih shadow-kartu', kata: '' },
  meragukan: { blok: 'border-oranye bg-oranye-pucat', kata: '' },
  terindikasi: { blok: 'border-merah-terang bg-merah-pucat', kata: 'text-merah' },
  tidakDikenali: { blok: 'border-dashed border-garis bg-putih shadow-kartu', kata: '' },
};

export default function BlokHasil({ nama, kategori, skor, titik, className = '' }) {
  const kunci = KATEGORI[kategori] ? kategori : 'tidakDikenali';
  const teks = TEKS_KATEGORI[kunci];
  const gaya = KATEGORI[kunci];

  return (
    <section
      data-kategori={kunci}
      className={`flex animate-muncul flex-col gap-2 rounded-panel border p-5 text-tinta ${gaya.blok} ${className}`}
    >
      <h3 className="font-bold">{nama}</h3>
      <p
        className={`mt-1 flex items-baseline gap-2 text-hasil tracking-[-0.02em] ${gaya.kata}`}
      >
        <span aria-hidden="true">{teks.simbol}</span>
        <span>{teks.nama}</span>
      </p>
      {titik && <Skala nama={nama} kategori={kategori} skor={skor} titik={titik} />}
      <p>{teks.kalimat}</p>
    </section>
  );
}
