import { useEffect, useState } from 'react';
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
    <section className="pasang" aria-labelledby="judul-pasang">
      <h2 id="judul-pasang" className="pasang__judul">
        <svg
          className="pasang__ikon"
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
      <p className="pasang__isi">
        Setelah dipasang, uji strip bisa dilakukan tanpa internet.
      </p>
      {status.bisaPasang ? (
        <button type="button" className="pasang__tombol" onClick={mintaPasang}>
          Pasang
        </button>
      ) : (
        <p className="pasang__petunjuk">
          Tekan tombol Bagikan di browser, lalu pilih Tambah ke Layar Utama.
        </p>
      )}
    </section>
  );
}
