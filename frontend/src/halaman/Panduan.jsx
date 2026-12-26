import { useState } from 'react';
import Timer from '../komponen/Timer.jsx';

const LANGKAH = [
  {
    judul: 'Ambil sepotong kecil makanan.',
    isi: 'Pisahkan dari yang akan dimakan.',
  },
  {
    judul: 'Basahi kalau kering.',
    isi: 'Kerupuk dan makanan kering lain perlu sedikit air bersih.',
  },
  {
    judul: 'Tempelkan kedua zona strip.',
    isi: 'Pastikan keduanya basah merata.',
  },
  {
    judul: 'Tunggu sampai waktunya habis.',
    isi: 'Terlalu cepat atau terlalu lama bisa mengubah hasil.',
  },
  {
    judul: 'Taruh strip di kartu acuan, lalu foto.',
    isi: 'Cari cahaya merata, tanpa lampu kilat.',
  },
];

export default function Panduan() {
  const [keadaanTimer, setKeadaanTimer] = useState('siap');
  const waktuHabis = keadaanTimer === 'selesai';

  return (
    <main className="halaman panduan">
      <h1 className="panduan__judul" tabIndex={-1}>
        Cara menguji
      </h1>
      <div className="panduan__isi">
        <ol className="panduan__langkah">
          {LANGKAH.map((langkah, indeks) => {
            const nomor = indeks + 1;
            const terakhir = indeks === LANGKAH.length - 1;
            return (
              <li key={langkah.judul} className="panduan__langkah-item">
                <span className="panduan__rel">
                  <span className="panduan__nomor">{nomor}</span>
                  {!terakhir && (
                    <span className="panduan__garis" aria-hidden="true" />
                  )}
                </span>
                <div className="panduan__isi-langkah">
                  <div className="panduan__teks">
                    <strong>{langkah.judul}</strong>
                    <br />
                    <span className="panduan__keterangan">{langkah.isi}</span>
                  </div>
                  {nomor === 4 && (
                    <div className="panduan__sisi panduan__sisi--timer">
                      <Timer onKeadaan={setKeadaanTimer} />
                    </div>
                  )}
                  {nomor === 5 && (
                    <div className="panduan__sisi panduan__sisi--foto">
                      <a
                        className={`tombol ${waktuHabis ? 'tombol--utama' : 'tombol--kedua'} panduan__foto`}
                        href="#/scan"
                      >
                        <svg
                          className="tombol__ikon"
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          width="20"
                          height="20"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 8 H7.5 L9 5.5 H15 L16.5 8 H20 V19 H4 Z" />
                          <circle cx="12" cy="13" r="3.4" />
                        </svg>
                        Foto strip
                      </a>
                    </div>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <p className="panduan__peringatan">
          <svg
            className="ikon-peringatan"
            aria-hidden="true"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path
              d="M12 4 L21 19.5 H3 Z"
              fill="var(--emas)"
              stroke="var(--oranye)"
            />
            <path
              d="M12 10 V14 M12 16.8 V17"
              stroke="var(--teks-peringatan)"
              strokeWidth="2"
            />
          </svg>
          <span>
            <strong>Buang makanan yang sudah ditempeli strip.</strong> Jangan
            dimakan.
          </span>
        </p>
      </div>
    </main>
  );
}
