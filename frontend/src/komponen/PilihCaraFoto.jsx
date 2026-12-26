import { useState } from 'react';
import { GambarGaleri, GambarKamera } from './GambarFoto.jsx';
import Ikon from './Ikon.jsx';
import IkonKamera from './IkonKamera.jsx';
import Muncul from './Muncul.jsx';
import Tombol from './Tombol.jsx';

const JUDUL_PANEL = 'text-subjudul lg:text-[28px] lg:leading-[34px]';

/** Dua cara memasukkan foto: kamera, atau foto yang sudah ada. */
export default function PilihCaraFoto({ onBukaKamera, onBukaPemilih, onFile }) {
  const [diseret, setDiseret] = useState(false);

  function saatSeret(peristiwa) {
    if (!peristiwa.dataTransfer.types.includes('Files')) return;
    peristiwa.preventDefault();
    setDiseret(true);
  }

  function saatKeluar(peristiwa) {
    if (peristiwa.currentTarget.contains(peristiwa.relatedTarget)) return;
    setDiseret(false);
  }

  function saatLepas(peristiwa) {
    peristiwa.preventDefault();
    setDiseret(false);
    onFile(peristiwa.dataTransfer.files[0]);
  }

  return (
    <div
      className="flex flex-col gap-3.5 lg:grid lg:grid-cols-[1.45fr_1fr] lg:gap-6"
      onDragEnter={saatSeret}
      onDragOver={saatSeret}
      onDragLeave={saatKeluar}
      onDrop={saatLepas}
    >
      <Muncul
        dari="kiri"
        className="flex flex-col gap-3 rounded-gambar bg-emas-pucat p-5 lg:grid lg:min-h-[372px] lg:grid-cols-[minmax(0,1fr)_minmax(0,1.25fr)] lg:grid-rows-[1fr_auto] lg:gap-x-2 lg:p-8"
      >
        <div>
          <h3 className={JUDUL_PANEL}>Foto pakai kamera</h3>
          <p className="mt-2.5 hidden lg:block">
            Bingkai di layar membantu mengepaskan kartu.
          </p>
        </div>
        <GambarKamera className="mx-auto w-full max-w-[270px] lg:col-start-2 lg:row-[1/span_2] lg:max-w-[360px] lg:self-center" />
        <Tombol onClick={onBukaKamera}>
          <IkonKamera />
          Buka kamera
        </Tombol>
      </Muncul>
      <Muncul
        dari="kanan"
        jedaLaptop={150}
        className={`flex items-center gap-4 rounded-gambar border p-4 lg:flex-col lg:items-stretch lg:justify-between lg:border-2 lg:border-dashed lg:p-[30px] ${
          diseret
            ? 'border-hijau-tua bg-hijau-pucat'
            : 'border-garis-pemisah bg-putih lg:border-garis-tombol'
        }`}
      >
        <GambarGaleri className="w-[104px] flex-none lg:order-1 lg:mx-auto lg:w-[250px]" />
        <div className="min-w-0 flex-1 lg:contents">
          <div>
            <h3 className="font-extrabold lg:text-[28px] lg:leading-[34px]">
              Sudah punya foto?
            </h3>
            <p className="mt-2.5 hidden lg:block">
              {diseret
                ? 'Lepaskan fotonya di sini.'
                : 'Seret ke sini, atau pilih dari perangkat.'}
            </p>
          </div>
          <Tombol
            jenis="kedua"
            className="mt-2.5 w-full lg:order-2 lg:mt-0"
            onClick={onBukaPemilih}
          >
            <Ikon nama="foto" />
            Pilih foto
          </Tombol>
        </div>
      </Muncul>
    </div>
  );
}
