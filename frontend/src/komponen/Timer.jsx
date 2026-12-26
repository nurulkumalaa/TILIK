import { useEffect, useState } from 'react';
import Tombol from './Tombol.jsx';
import { WAKTU_TUNGGU_DETIK } from '../config.js';
import {
  bacaWaktuTarget,
  formatMenitDetik,
  hapusWaktuTarget,
  simpanWaktuTarget,
  sisaDetik,
} from '../lib/timer.js';

const INTERVAL_PERBARUI_MS = 250;

export default function Timer({ onKeadaan }) {
  const [waktuTarget, setWaktuTarget] = useState(() => bacaWaktuTarget());
  const [sekarang, setSekarang] = useState(() => Date.now());
  const [tanyaBatal, setTanyaBatal] = useState(false);

  const lamaMs = WAKTU_TUNGGU_DETIK * 1000;
  const sisa =
    waktuTarget === null ? WAKTU_TUNGGU_DETIK : sisaDetik(waktuTarget, sekarang);
  const keadaan = waktuTarget === null ? 'siap' : sisa > 0 ? 'berjalan' : 'selesai';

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
    setTanyaBatal(false);
  }

  function kembaliKeAwal() {
    hapusWaktuTarget();
    setWaktuTarget(null);
    setTanyaBatal(false);
  }

  const sisaMs = waktuTarget === null ? lamaMs : Math.max(0, waktuTarget - sekarang);
  const persen = Math.min(100, Math.max(0, ((lamaMs - sisaMs) / lamaMs) * 100));

  return (
    <section
      aria-label="Penghitung waktu"
      className={`flex flex-col gap-4 rounded-panel p-5 transition-colors duration-500 lg:gap-6 lg:p-8 ${keadaan === 'selesai' ? 'bg-emas' : 'bg-emas-pucat'
        }`}
    >
      <div className="flex items-end justify-between gap-4">
        <span className="text-timer tracking-[-0.03em] tabular-nums">
          {formatMenitDetik(sisa)}
        </span>
        {keadaan !== 'selesai' && (
          <span className="text-kecil text-tinta-redup lg:text-lg lg:leading-7">
            menit
          </span>
        )}
      </div>
      <div
        className="h-2.5 overflow-hidden rounded-[5px] bg-[color-mix(in_srgb,var(--emas)_60%,var(--garis-pemisah))] lg:h-4"
        aria-hidden="true"
      >
        <div
          className="h-full rounded-[5px] bg-hijau-tua transition-[width] duration-300 ease-linear"
          style={{ width: `${persen}%` }}
        />
      </div>
      {keadaan === 'selesai' && (
        <p className="font-bold lg:text-lg lg:leading-7" role="status">
          Waktu habis. Foto strip sekarang.
        </p>
      )}
      {keadaan === 'siap' && (
        <Tombol onClick={mulai}>
          <svg
            className="flex-none"
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="18"
            height="18"
            fill="currentColor"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinejoin="round"
          >
            <path d="M7 5 L19 12 L7 19 Z" />
          </svg>
          Mulai hitung waktu
        </Tombol>
      )}
      {keadaan === 'berjalan' && !tanyaBatal && (
        <Tombol jenis="kedua" onClick={() => setTanyaBatal(true)}>
          Batalkan
        </Tombol>
      )}
      {keadaan === 'berjalan' && tanyaBatal && (
        <div role="group" aria-labelledby="tanya-batal" className="flex flex-col gap-3">
          <p id="tanya-batal">
            <strong className="block">Batalkan hitungan?</strong>
            Kalau strip sudah menempel, ulangi dengan strip baru.
          </p>
          <Tombol autoFocus onClick={() => setTanyaBatal(false)}>
            Lanjut menghitung
          </Tombol>
          <Tombol jenis="hapus" onClick={kembaliKeAwal}>
            Ya, batalkan
          </Tombol>
        </div>
      )}
      {keadaan === 'selesai' && (
        <Tombol jenis="kedua" onClick={kembaliKeAwal}>
          Ulangi waktu
        </Tombol>
      )}
    </section>
  );
}