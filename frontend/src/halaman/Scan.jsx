import { useEffect, useRef, useState } from 'react';
import Ikon from '../komponen/Ikon.jsx';
import IkonKamera from '../komponen/IkonKamera.jsx';
import Kamera from '../komponen/Kamera.jsx';
import KotakGeser from '../komponen/KotakGeser.jsx';
import Muncul from '../komponen/Muncul.jsx';
import Pesan from '../komponen/Pesan.jsx';
import PilihCaraFoto from '../komponen/PilihCaraFoto.jsx';
import Tombol from '../komponen/Tombol.jsx';
import kalibrasi from '../data/kalibrasi.json';
import {
  PESAN_FOTO,
  ambilPikselKotak,
  bacaFoto,
  hitungGeometri,
  posisiAwalKotak,
} from '../lib/gambar.js';
import { PESAN_FOTO_DITOLAK } from '../lib/teks.js';
import { analisisWarna } from '../lib/warna.js';

const ARAHAN_AWAL = 'Letakkan strip di atas kartu acuan, lalu foto seluruh kartu.';
const ARAHAN_KAMERA = 'Paskan seluruh kartu di dalam bingkai.';
const ARAHAN_PASKAN =
  'Pastikan tiap kotak berada di dalam bagian kartu dengan nama yang sama. Geser bila belum pas.';

export default function Scan({ onHasil, onBuangHasil }) {
  const [foto, setFoto] = useState(null);
  const [posisi, setPosisi] = useState(null);
  const [kameraAktif, setKameraAktif] = useState(false);
  const [pesan, setPesan] = useState('');
  const masukanRef = useRef(null);
  const urutanRef = useRef(0);
  const bagianRef = useRef(null);

  useEffect(() => {
    if (!foto?.url) return undefined;
    return () => URL.revokeObjectURL(foto.url);
  }, [foto]);

  // Kamera tidak boleh menyala saat bagian ini sudah digulir keluar layar.
  useEffect(() => {
    if (!kameraAktif) return undefined;
    const pengamat = new IntersectionObserver(([catatan]) => {
      if (!catatan.isIntersecting) setKameraAktif(false);
    });
    pengamat.observe(bagianRef.current);
    return () => pengamat.disconnect();
  }, [kameraAktif]);

  function pilihFoto(peristiwa) {
    const file = peristiwa.target.files?.[0];
    peristiwa.target.value = '';
    terimaFile(file);
  }

  async function terimaFile(file) {
    if (!file) return;

    const urutan = urutanRef.current + 1;
    urutanRef.current = urutan;
    setKameraAktif(false);
    setPesan('');

    try {
      const hasil = await bacaFoto(file);
      if (urutan !== urutanRef.current) {
        URL.revokeObjectURL(hasil.url);
        return;
      }
      const awal = posisiAwalKotak(hasil.lebar, hasil.tinggi);
      setFoto(hasil);
      setPosisi(awal.kotak);
    } catch (galat) {
      if (urutan !== urutanRef.current) return;
      setPesan(galat.message || PESAN_FOTO.RUSAK);
    }
  }

  function ubahKotak(nama, titik) {
    onBuangHasil();
    setPesan('');
    setPosisi((lama) => ({ ...lama, [nama]: titik }));
  }

  function bacaWarna() {
    if (!foto || !posisi) return;
    const { sisiKotak } = hitungGeometri(foto.lebar, foto.tinggi);
    const piksel = ambilPikselKotak(foto.kanvas, posisi, sisiKotak);
    const hasil = analisisWarna(piksel, kalibrasi);
    if (!hasil.lolos) {
      setPesan(PESAN_FOTO_DITOLAK[hasil.sebab] || '');
      return;
    }
    setPesan('');
    onHasil(hasil);
  }

  function bukaPemilih() {
    masukanRef.current?.click();
  }

  function bukaKamera() {
    setPesan('');
    setKameraAktif(true);
  }

  function batalKamera() {
    setKameraAktif(false);
  }

  function gagalKamera(pesanKamera) {
    setKameraAktif(false);
    setPesan(pesanKamera);
  }

  function fotoDariKamera(hasil) {
    urutanRef.current += 1;
    setPesan('');
    setKameraAktif(false);
    const awal = posisiAwalKotak(hasil.lebar, hasil.tinggi);
    setFoto(hasil);
    setPosisi(awal.kotak);
  }

  function fotoUlang() {
    onBuangHasil();
    urutanRef.current += 1;
    setKameraAktif(false);
    setPesan('');
    setFoto(null);
    setPosisi(null);
  }

  const memilih = !foto && !kameraAktif;

  return (
    <section
      id="foto"
      ref={bagianRef}
      className={`bagian flex flex-col gap-4 pt-6 pb-12 md:pt-8 lg:py-14 ${
        memilih
          ? 'lg:gap-7'
          : 'lg:grid lg:grid-cols-[349px_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-x-[72px] lg:gap-y-6'
      }`}
      aria-labelledby="judul-foto"
    >
      <Muncul
        dari="kiri"
        className={`flex flex-col gap-4 ${
          memilih ? 'lg:flex-row lg:items-end lg:justify-between' : ''
        }`}
      >
        <h2 id="judul-foto" className="judul-bagian" data-judul tabIndex={-1}>
          {foto ? 'Paskan kotak' : 'Foto strip'}
        </h2>
        <p>{foto ? ARAHAN_PASKAN : kameraAktif ? ARAHAN_KAMERA : ARAHAN_AWAL}</p>
      </Muncul>
      <input
        ref={masukanRef}
        type="file"
        accept="image/jpeg,image/png"
        onChange={pilihFoto}
        hidden
      />
      {/* Di laptop tombolnya di samping foto, supaya selalu terlihat. */}
      <div className={`flex min-w-0 flex-col gap-4 ${memilih ? '' : 'lg:contents'}`}>
        {foto && posisi && (
          <>
            <div
              className={`lg:col-start-2 lg:row-[1/span_2] ${
                foto.tinggi > foto.lebar ? 'lg:max-w-[440px]' : ''
              }`}
            >
              <KotakGeser foto={foto} posisi={posisi} onUbahKotak={ubahKotak} />
            </div>
            <div className="flex flex-col gap-4 lg:col-start-1 lg:row-start-2">
              <Pesan>{pesan}</Pesan>
              <Tombol onClick={bacaWarna}>Baca warna</Tombol>
              <Tombol jenis="kedua" onClick={fotoUlang}>
                <IkonKamera />
                Foto ulang
              </Tombol>
            </div>
          </>
        )}
        {kameraAktif && (
          <Kamera onAmbil={fotoDariKamera} onBatal={batalKamera} onGagal={gagalKamera}>
            <Tombol jenis="kedua" onClick={batalKamera}>
              Batal
            </Tombol>
          </Kamera>
        )}
        {memilih && (
          <>
            <Pesan>{pesan}</Pesan>
            <PilihCaraFoto
              onBukaKamera={bukaKamera}
              onBukaPemilih={bukaPemilih}
              onFile={terimaFile}
            />
          </>
        )}
        {memilih && (
          <p className="flex gap-2 text-kecil text-tinta-redup">
            <Ikon nama="gembok" ukuran={18} />
            Foto dibaca di perangkat ini, tidak dikirim atau disimpan.
          </p>
        )}
      </div>
    </section>
  );
}
