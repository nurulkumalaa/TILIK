import { useState } from 'react';
import IkonKamera from '../komponen/IkonKamera.jsx';
import Muncul from '../komponen/Muncul.jsx';
import Pesan from '../komponen/Pesan.jsx';
import Timer from '../komponen/Timer.jsx';
import Tombol from '../komponen/Tombol.jsx';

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
    <section
      id="panduan"
      aria-labelledby="judul-panduan"
      className="bagian pt-8 pb-6 lg:py-14 lg:text-lg lg:leading-7"
    >
      <Muncul
        sebagai="h2"
        dari="kiri"
        id="judul-panduan"
        className="judul-bagian mb-5 lg:mb-4"
        data-judul
        tabIndex={-1}
      >
        Cara menguji
      </Muncul>
      <div className="flex flex-col lg:grid lg:grid-cols-[34px_minmax(0,1fr)_minmax(0,380px)] lg:items-start lg:gap-x-6">
        <ol className="lg:contents">
          {LANGKAH.map((langkah, indeks) => {
            const nomor = indeks + 1;
            const terakhir = indeks === LANGKAH.length - 1;
            return (
              <li key={langkah.judul} className="flex gap-4 lg:contents">
                <span className="flex w-[34px] flex-none flex-col items-center lg:col-start-1 lg:self-stretch">
                  <Muncul
                    sebagai="span"
                    dari="kecil"
                    className="flex size-[34px] flex-none items-center justify-center rounded-full bg-hijau-tua font-extrabold text-putih lg:size-9"
                  >
                    {nomor}
                  </Muncul>
                  {!terakhir && (
                    <span className="w-0.5 flex-1 bg-garis-langkah" aria-hidden="true" />
                  )}
                </span>
                <div
                  className={`min-w-0 flex-1 pt-1 lg:contents ${terakhir ? '' : 'pb-6'}`}
                >
                  <Muncul
                    className={`min-w-0 lg:col-start-2 lg:pt-1 ${terakhir ? '' : 'lg:pb-6'}`}
                  >
                    <strong className="block font-bold">{langkah.judul}</strong>
                    <span className="text-tinta-redup">{langkah.isi}</span>
                  </Muncul>
                  {nomor === 4 && (
                    <Muncul
                      dari="kanan"
                      jedaLaptop={200}
                      className="mt-4 min-w-0 lg:col-start-3 lg:row-[1/span_3] lg:mt-0"
                    >
                      <Timer onKeadaan={setKeadaanTimer} />
                    </Muncul>
                  )}
                  {nomor === 5 && (
                    <Muncul
                      dari="kanan"
                      jedaLaptop={200}
                      className="mt-3.5 min-w-0 lg:col-start-3 lg:row-start-4 lg:mt-4"
                    >
                      <Tombol jenis={waktuHabis ? 'utama' : 'kedua'} href="#/scan">
                        <IkonKamera />
                        Foto strip
                      </Tombol>
                    </Muncul>
                  )}
                </div>
              </li>
            );
          })}
        </ol>
        <Muncul
          dari="kanan"
          jedaLaptop={200}
          className="mt-6 lg:col-start-3 lg:row-start-5 lg:mt-4"
        >
          <Pesan jenis="peringatan" role={undefined}>
            <strong>Buang makanan yang sudah ditempeli strip.</strong> Jangan dimakan.
          </Pesan>
        </Muncul>
      </div>
    </section>
  );
}
