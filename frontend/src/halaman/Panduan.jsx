import { useState } from 'react';
import Timer from '../komponen/Timer.jsx';

const LANGKAH_AWAL = [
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
];

const LANGKAH_AKHIR = {
  judul: 'Taruh strip di kartu acuan, lalu foto.',
  isi: 'Cari cahaya merata, tanpa lampu kilat.',
};

export default function Panduan() {
  const [keadaanTimer, setKeadaanTimer] = useState('siap');
  const waktuHabis = keadaanTimer === 'selesai';

  return (
    <main className="halaman panduan">
      <h1 className="panduan__judul" tabIndex={-1}>
        Cara menguji
      </h1>
      <div className="panduan__isi">
        <div className="panduan__kiri">
          <ol className="panduan__langkah panduan__langkah--awal">
            {LANGKAH_AWAL.map((langkah, indeks) => (
              <li key={langkah.judul} className="panduan__langkah-item">
                <span className="panduan__nomor">{indeks + 1}</span>
                <span className="panduan__teks">
                  <strong>{langkah.judul}</strong>
                  <br />
                  {langkah.isi}
                </span>
              </li>
            ))}
          </ol>
          <ol className="panduan__langkah panduan__langkah--akhir" start={5}>
            <li className="panduan__langkah-item">
              <span className="panduan__nomor">5</span>
              <span className="panduan__teks">
                <strong>{LANGKAH_AKHIR.judul}</strong>
                <br />
                {LANGKAH_AKHIR.isi}
              </span>
            </li>
          </ol>
        </div>
        <div className="panduan__kanan">
          <Timer onKeadaan={setKeadaanTimer} />
          <a
            className={`tombol ${waktuHabis ? 'tombol--utama' : 'tombol--kedua'} panduan__foto`}
            href="#/scan"
          >
            Foto strip
          </a>
          <p className="panduan__peringatan">
            <strong>Buang makanan yang sudah ditempeli strip.</strong> Jangan dimakan.
          </p>
        </div>
      </div>
    </main>
  );
}
