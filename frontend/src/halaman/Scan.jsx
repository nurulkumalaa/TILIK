import { useEffect, useRef, useState } from 'react';
import Kamera from '../komponen/Kamera.jsx';
import KotakGeser from '../komponen/KotakGeser.jsx';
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

export default function Scan({ onHasil }) {
  const [foto, setFoto] = useState(null);
  const [posisi, setPosisi] = useState(null);
  const [kameraAktif, setKameraAktif] = useState(false);
  const [pesan, setPesan] = useState('');
  const masukanRef = useRef(null);
  const urutanRef = useRef(0);

  useEffect(() => {
    if (!foto?.url) return undefined;
    return () => URL.revokeObjectURL(foto.url);
  }, [foto]);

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
    window.location.hash = '#/hasil';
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
    urutanRef.current += 1;
    setKameraAktif(false);
    setPesan('');
    setFoto(null);
    setPosisi(null);
  }

  return (
    <main className="halaman scan">
      <h1 tabIndex={-1}>{foto ? 'Paskan kotak' : 'Foto strip'}</h1>
      <p className="scan__arahan">{foto ? ARAHAN_PASKAN : ARAHAN_AWAL}</p>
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
          <Tombol className="tombol--penuh" onClick={bacaWarna}>
            Baca warna
          </Tombol>
          <Tombol jenis="kedua" className="tombol--penuh" onClick={fotoUlang}>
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
            <Tombol className="tombol--penuh" onClick={bukaKamera}>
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
              Buka kamera
            </Tombol>
          )}
          <Tombol jenis="kedua" className="tombol--penuh" onClick={bukaPemilih}>
            Pilih foto
          </Tombol>
          {kameraAktif && (
            <Tombol jenis="kedua" className="tombol--penuh" onClick={batalKamera}>
              Batal
            </Tombol>
          )}
        </>
      )}
    </main>
  );
}
