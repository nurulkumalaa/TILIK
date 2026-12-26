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
  const kalimat =
    letak === null
      ? `Skala warna ${nama}. Penanda tidak ditampilkan.`
      : `Skala warna ${nama}. Penanda di bagian ${namaKategori}.`;

  return (
    <div className="flex flex-col gap-2" role="img" aria-label={kalimat}>
      <div className="pt-3.5" aria-hidden="true">
        <div
          className="relative h-[18px] rounded-full"
          style={{ backgroundImage: buatGradien(daftar) }}
        >
          {letak !== null && (
            <span
              className="pointer-events-none absolute -top-1.5 -ml-[3px] box-content h-[30px] w-1.5 animate-geser-penanda rounded-[3px] border-2 border-putih bg-tinta"
              style={{ left: `${letak}%` }}
            />
          )}
        </div>
      </div>
      <div
        className="flex justify-between gap-2 text-kecil text-tinta-redup"
        aria-hidden="true"
      >
        <span>Belum berubah</span>
        <span>Berubah jelas</span>
      </div>
    </div>
  );
}
