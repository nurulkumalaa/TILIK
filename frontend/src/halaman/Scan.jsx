import { useEffect, useRef, useState } from 'react';
import IkonKamera from '../komponen/IkonKamera.jsx';
import Kamera from '../komponen/Kamera.jsx';
import KotakGeser from '../komponen/KotakGeser.jsx';
import Muncul from '../komponen/Muncul.jsx';
import Pesan from '../komponen/Pesan.jsx';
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

  async function pilihFoto(peristiwa) {
    const file = peristiwa.target.files?.[0];
    peristiwa.target.value = '';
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

  return (
    <section
      id="foto"
      ref={bagianRef}
      className="bagian flex flex-col gap-4 pt-6 pb-12 md:pt-8 lg:grid lg:grid-cols-[349px_minmax(0,560px)] lg:gap-[72px] lg:py-14"
      aria-labelledby="judul-foto"
    >
      <Muncul dari="kiri" className="flex flex-col gap-4">
        <h2 id="judul-foto" className="judul-bagian" data-judul tabIndex={-1}>
          {foto ? 'Paskan kotak' : 'Foto strip'}
        </h2>
        <p>{foto ? ARAHAN_PASKAN : ARAHAN_AWAL}</p>
      </Muncul>
      <Muncul dari="kanan" jedaLaptop={150} className="flex min-w-0 flex-col gap-4">
        <input
          ref={masukanRef}
          type="file"
          accept="image/jpeg,image/png"
          onChange={pilihFoto}
          hidden
        />
        {foto && posisi ? (
          <>
            <KotakGeser foto={foto} posisi={posisi} onUbahKotak={ubahKotak} />
            <Pesan>{pesan}</Pesan>
            <Tombol onClick={bacaWarna}>Baca warna</Tombol>
            <Tombol jenis="kedua" onClick={fotoUlang}>
              <IkonKamera />
              Foto ulang
            </Tombol>
          </>
        ) : (
          <>
            <Pesan>{pesan}</Pesan>
            {kameraAktif ? (
              <Kamera
                onAmbil={fotoDariKamera}
                onBatal={batalKamera}
                onGagal={gagalKamera}
              />
            ) : (
              <Tombol onClick={bukaKamera}>
                <IkonKamera />
                Buka kamera
              </Tombol>
            )}
            <Tombol jenis="kedua" onClick={bukaPemilih}>
              Pilih foto
            </Tombol>
            {kameraAktif && (
              <Tombol jenis="kedua" onClick={batalKamera}>
                Batal
              </Tombol>
            )}
          </>
        )}
      </Muncul>
    </section>
  );
}
