import { useEffect, useState } from 'react';
import Muncul from './Muncul.jsx';
import Tombol from './Tombol.jsx';
import { ambilStatusPasang, mintaPasang, pantauPasang } from '../lib/pasang.js';

export default function PasangAplikasi() {
  const [status, setStatus] = useState(ambilStatusPasang);

  useEffect(() => {
    return pantauPasang(setStatus);
  }, []);

  if (status.terpasang || (!status.bisaPasang && !status.ios)) {
    return null;
  }

  return (
    <Muncul
      sebagai="section"
      className="mx-5 mt-4 rounded-panel bg-hijau-pucat p-5 tab:mx-auto tab:max-w-[520px] lg:mt-6 lg:w-[calc(100%-80px)] lg:max-w-[1240px]"
      aria-labelledby="judul-pasang"
    >
      <h2
        id="judul-pasang"
        className="flex items-center gap-2.5 text-lg leading-[26px] font-extrabold"
      >
        <svg
          className="flex-none"
          aria-hidden="true"
          viewBox="0 0 24 24"
          width="24"
          height="24"
          fill="none"
          stroke="var(--hijau-tua)"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <rect x="7" y="3" width="10" height="18" rx="2.5" fill="var(--putih)" />
          <path d="M11 18 H13" />
        </svg>
        Pasang TILIK di HP
      </h2>
      <p className="mt-1.5 mb-3.5">
        Setelah dipasang, uji strip bisa dilakukan tanpa internet.
      </p>
      {status.bisaPasang ? (
        <Tombol jenis="kedua" className="px-6" onClick={mintaPasang}>
          Pasang
        </Tombol>
      ) : (
        <p className="font-semibold">
          Tekan tombol Bagikan di browser, lalu pilih Tambah ke Layar Utama.
        </p>
      )}
    </Muncul>
  );
}
