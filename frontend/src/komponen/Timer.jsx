import { useEffect, useState } from 'react';
import { WAKTU_TUNGGU_DETIK } from '../config.js';
import {
  bacaWaktuTarget,
  formatMenitDetik,
  simpanWaktuTarget,
  sisaDetik,
} from '../lib/timer.js';

const INTERVAL_PERBARUI_MS = 250;

export default function Timer({ onKeadaan }) {
  const [waktuTarget, setWaktuTarget] = useState(() => bacaWaktuTarget());
  const [sekarang, setSekarang] = useState(() => Date.now());

  const lamaMs = WAKTU_TUNGGU_DETIK * 1000;
  const sisa = waktuTarget === null ? WAKTU_TUNGGU_DETIK : sisaDetik(waktuTarget, sekarang);
  const keadaan =
    waktuTarget === null ? 'siap' : sisa > 0 ? 'berjalan' : 'selesai';

  useEffect(() => {
    onKeadaan?.(keadaan);
  }, [keadaan, onKeadaan]);

  useEffect(() => {
    if (keadaan !== 'berjalan') return undefined;

    const segarkan = () => setSekarang(Date.now());
    const saatTerlihat = () => {
      if (document.visibilityState === 'visible') segarkan();
    };

    segarkan();
    const id = window.setInterval(segarkan, INTERVAL_PERBARUI_MS);
    document.addEventListener('visibilitychange', saatTerlihat);
    window.addEventListener('focus', segarkan);

    return () => {
      window.clearInterval(id);
      document.removeEventListener('visibilitychange', saatTerlihat);
      window.removeEventListener('focus', segarkan);
    };
  }, [keadaan, waktuTarget]);

  function mulai() {
    const target = Date.now() + lamaMs;
    simpanWaktuTarget(target);
    setSekarang(Date.now());
    setWaktuTarget(target);
  }

  const sisaMs =
    waktuTarget === null ? lamaMs : Math.max(0, waktuTarget - sekarang);
  const persen = Math.min(100, Math.max(0, ((lamaMs - sisaMs) / lamaMs) * 100));

  return (
    <section className={`timer timer--${keadaan}`} aria-label="Penghitung waktu">
      <div className="timer__atas">
        <span className="timer__angka">{formatMenitDetik(sisa)}</span>
        {keadaan !== 'selesai' && <span className="timer__satuan">menit</span>}
      </div>
      <div className="timer__batang" aria-hidden="true">
        <div className="timer__isi" style={{ width: `${persen}%` }} />
      </div>
      {keadaan === 'selesai' && (
        <p className="timer__status" role="status">
          Waktu habis. Foto strip sekarang.
        </p>
      )}
      {keadaan === 'siap' ? (
        <button
          type="button"
          className="tombol tombol--utama timer__tombol"
          onClick={mulai}
        >
          <svg
            className="tombol__ikon"
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M7 5 L19 12 L7 19 Z" fill="currentColor" />
          </svg>
          Mulai hitung waktu
        </button>
      ) : (
        <button
          type="button"
          className="tombol tombol--kedua timer__tombol"
          onClick={mulai}
        >
          Ulangi waktu
        </button>
      )}
    </section>
  );
}
