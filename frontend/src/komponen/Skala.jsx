import { letakPenanda, susunDaftarWarna } from '../lib/skala.js';
import { TEKS_KATEGORI } from '../lib/teks.js';

function warnaCss(rgb) {
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

function buatGradien(daftar) {
  if (!daftar.length) return 'var(--putih)';
  const berhenti = daftar.map((item) => `${warnaCss(item.rgb)} ${item.letak}%`);
  return `linear-gradient(90deg, ${berhenti.join(', ')})`;
}

export default function Skala({ nama, kategori, skor, titik }) {
  const daftar = susunDaftarWarna(titik);
  const letak = letakPenanda(skor, kategori);
  const namaKategori = TEKS_KATEGORI[kategori]?.nama;
  const kalimat = letak === null
    ? `Skala warna ${nama}. Penanda tidak ditampilkan.`
    : `Skala warna ${nama}. Penanda di bagian ${namaKategori}.`;

  return (
    <div className="skala" role="img" aria-label={kalimat}>
      <div className="skala__jalur" aria-hidden="true">
        <div className="skala__batang" style={{ backgroundImage: buatGradien(daftar) }}>
          {letak !== null && (
            <span className="skala__penanda" style={{ left: `${letak}%` }} />
          )}
        </div>
      </div>
      <div className="skala__ujung" aria-hidden="true">
        <span>Belum berubah</span>
        <span>Berubah jelas</span>
      </div>
    </div>
  );
}
