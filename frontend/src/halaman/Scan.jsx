import { useEffect, useRef, useState } from 'react';
import KotakGeser from '../komponen/KotakGeser.jsx';
import Pesan from '../komponen/Pesan.jsx';
import Tombol from '../komponen/Tombol.jsx';
import { PESAN_FOTO, bacaFoto, posisiAwalKotak } from '../lib/gambar.js';

export default function Scan() {
  const [foto, setFoto] = useState(null);
  const [posisi, setPosisi] = useState(null);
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
    setPosisi((lama) => ({ ...lama, [nama]: titik }));
  }

  function bukaPemilih() {
    masukanRef.current?.click();
  }

  return (
    <main className="halaman scan">
      <h1>{foto ? 'Paskan kotak' : 'Foto strip'}</h1>
      <p className="scan__arahan">
        {foto
          ? 'Geser keempat kotak ke bagian strip yang sesuai.'
          : 'Pilih foto strip dari galeri HP atau komputer.'}
      </p>
      <Pesan>{pesan}</Pesan>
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
          <Tombol jenis="kedua" className="tombol--penuh" onClick={bukaPemilih}>
            Ganti foto
          </Tombol>
        </>
      ) : (
        <Tombol className="tombol--penuh" onClick={bukaPemilih}>
          Pilih foto
        </Tombol>
      )}
    </main>
  );
}
