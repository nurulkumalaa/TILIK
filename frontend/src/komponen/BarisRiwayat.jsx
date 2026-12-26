import { TEKS_KATEGORI } from '../lib/teks.js';
import { jam } from '../lib/tanggal.js';
import Ikon from './Ikon.jsx';

const WARNA_KATA = {
  tidakTerindikasi: '',
  tidakDikenali: '',
  meragukan: 'font-semibold text-teks-meragukan',
  terindikasi: 'font-semibold text-merah',
};

function warnaCss([r, g, b]) {
  return `rgb(${r}, ${g}, ${b})`;
}

function Kategori({ nama, kategori }) {
  const teks = TEKS_KATEGORI[kategori];
  return (
    <span className={`flex gap-2 ${WARNA_KATA[kategori]}`}>
      <span aria-hidden="true" className="w-3.5 flex-none text-center">
        {teks.simbol}
      </span>
      {nama}: {teks.nama.toLowerCase()}
    </span>
  );
}

/** Satu hasil di daftar. Tanpa href berarti belum terkirim dan tidak bisa dibuka. */
export default function BarisRiwayat({ hasil, href }) {
  const isi = (
    <>
      <span
        aria-hidden="true"
        className="flex flex-none -rotate-6 gap-1 rounded-lg border border-garis-pemisah bg-putih p-1.5"
      >
        {[hasil.zona.boraks, hasil.zona.formalin].map((zona, urutan) => (
          <span
            key={urutan === 0 ? 'boraks' : 'formalin'}
            className="h-[26px] w-[18px] rounded-sm"
            style={{ backgroundColor: warnaCss(zona.rgb) }}
          />
        ))}
      </span>
      <span className="min-w-0 flex-1">
        <span className="flex items-baseline justify-between gap-3">
          <strong className="min-w-0 text-[17px] font-bold wrap-anywhere">
            {hasil.makanan}
          </strong>
          <span className="flex-none text-kecil text-tinta-redup">
            {jam(hasil.diujiPada)}
          </span>
        </span>
        <span className="mt-0.5 block text-[15px] leading-[23px]">
          <Kategori nama="Boraks" kategori={hasil.zona.boraks.kategori} />
          <Kategori nama="Formalin" kategori={hasil.zona.formalin.kategori} />
        </span>
      </span>
    </>
  );
  const tata = 'flex items-center gap-3 py-4 md:gap-4';

  return (
    <li className="border-b border-garis-pemisah last:border-b-0">
      {href ? (
        <a href={href} className={`group ${tata}`}>
          {isi}
          <span className="text-tinta-redup transition-transform group-hover:translate-x-0.5">
            <Ikon nama="kanan" ukuran={18} />
          </span>
        </a>
      ) : (
        <div className={tata}>{isi}</div>
      )}
    </li>
  );
}
