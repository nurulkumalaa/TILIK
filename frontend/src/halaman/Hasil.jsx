import BlokHasil from '../komponen/BlokHasil.jsx';
import Lipatan from '../komponen/Lipatan.jsx';
import Muncul from '../komponen/Muncul.jsx';
import SimpanHasil from '../komponen/SimpanHasil.jsx';
import Tombol from '../komponen/Tombol.jsx';
import { useSesi } from '../data/KonteksSesi.js';
import kalibrasi from '../data/kalibrasi.json';

function teksRgb(rgb) {
  return rgb ? `RGB ${rgb.join(', ')}` : 'tidak tersedia';
}

function warnaLatar(rgb) {
  return rgb ? `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})` : 'var(--putih)';
}

function ContohWarna({ rgb }) {
  return (
    <span
      className="size-6 flex-none rounded-sm border border-garis"
      style={{ backgroundColor: warnaLatar(rgb) }}
      aria-hidden="true"
    />
  );
}

function DetailZona({ nama, zona }) {
  return (
    <div className="flex flex-col gap-2">
      <h3 className="text-lg font-bold">{nama}</h3>
      <ul className="flex flex-col gap-2 [&_li]:flex [&_li]:items-center [&_li]:gap-2">
        <li>
          <ContohWarna rgb={zona.rgbAsli} />
          <span>Sebelum koreksi cahaya: {teksRgb(zona.rgbAsli)}</span>
        </li>
        <li>
          <ContohWarna rgb={zona.rgb} />
          <span>Sesudah koreksi cahaya: {teksRgb(zona.rgb)}</span>
        </li>
        <li>Skor: {zona.skor}</li>
        <li>Jarak: {zona.jarak == null ? 'tidak dihitung' : zona.jarak}</li>
      </ul>
    </div>
  );
}

export default function Hasil({ hasil, onUjiLagi }) {
  const { tersedia } = useSesi();

  return (
    <section
      id="hasil"
      className="bagian flex flex-col gap-4 pt-6 pb-12 md:pt-8 lg:grid lg:grid-cols-[349px_minmax(0,560px)] lg:gap-[72px] lg:py-14"
      aria-labelledby="judul-hasil"
    >
      <Muncul
        sebagai="h2"
        dari="kiri"
        id="judul-hasil"
        className="judul-bagian"
        data-judul
        tabIndex={-1}
      >
        Hasil skrining
      </Muncul>
      <div className="flex min-w-0 flex-col gap-4">
        <Muncul>
          <BlokHasil
            nama="Boraks"
            kategori={hasil.zona.boraks.kategori}
            skor={hasil.zona.boraks.skor}
            titik={kalibrasi.zona.boraks.titik}
          />
        </Muncul>
        <Muncul jeda={150}>
          <BlokHasil
            nama="Formalin"
            kategori={hasil.zona.formalin.kategori}
            skor={hasil.zona.formalin.skor}
            titik={kalibrasi.zona.formalin.titik}
          />
        </Muncul>
        {tersedia && <SimpanHasil hasil={hasil} />}
        <Tombol jenis="kedua" onClick={onUjiLagi}>
          Uji lagi
        </Tombol>
        <Lipatan judul="Detail untuk tim">
          <p>Angka ini untuk tim peneliti, bukan kadar bahan di makanan.</p>
          <p>Versi kalibrasi: {kalibrasi.versi}</p>
          <DetailZona nama="Boraks" zona={hasil.zona.boraks} />
          <DetailZona nama="Formalin" zona={hasil.zona.formalin} />
          <div className="flex flex-col gap-2">
            <h3 className="text-lg font-bold">Kotak acuan</h3>
            <ul className="flex flex-col gap-2 [&_li]:flex [&_li]:items-center [&_li]:gap-2">
              <li>
                <ContohWarna rgb={hasil.warna?.putih} />
                <span>Putih: {teksRgb(hasil.warna?.putih)}</span>
              </li>
              <li>
                <ContohWarna rgb={hasil.warna?.abu} />
                <span>Abu: {teksRgb(hasil.warna?.abu)}</span>
              </li>
            </ul>
          </div>
        </Lipatan>
      </div>
    </section>
  );
}
