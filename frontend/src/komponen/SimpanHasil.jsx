import { useRef, useState } from 'react';
import { useSesi } from '../data/KonteksSesi.js';
import { tahan } from '../data/antrean.js';
import { rapikanNama } from '../lib/validasi.js';
import Isian from './Isian.jsx';
import Pesan from './Pesan.jsx';
import Tombol from './Tombol.jsx';

const GALAT_UMUM = 'Hasil belum tersimpan. Coba lagi.';

/** Memberi nama lalu menyimpan satu hasil. Hasil selalu ditahan di HP dulu. */
export default function SimpanHasil({ hasil }) {
  const { keadaan, akun, kirim } = useSesi();
  const [nama, setNama] = useState('');
  const [galatNama, setGalatNama] = useState('');
  const [galat, setGalat] = useState('');
  const [tahap, setTahap] = useState('isi');
  const idRef = useRef(null);

  async function simpan(peristiwa) {
    peristiwa.preventDefault();
    const makanan = rapikanNama(nama);
    setGalat('');
    setGalatNama(makanan ? '' : 'Isi nama makanannya dulu.');
    if (!makanan) return;

    try {
      // Id yang sama dipakai lagi bila pengguna menekan Simpan dua kali.
      idRef.current ??= crypto.randomUUID();
      tahan({ ...hasil, id: idRef.current, makanan }, akun?.id ?? null);
    } catch {
      setGalat(GALAT_UMUM);
      return;
    }

    if (keadaan !== 'masuk') {
      window.location.hash = '#/masuk';
      return;
    }

    setTahap('mengirim');
    try {
      const laporan = await kirim();
      if (laporan?.pesan) {
        setGalat(laporan.pesan);
        setTahap('isi');
        return;
      }
      setTahap(laporan?.terputus ? 'tertunda' : 'tersimpan');
    } catch {
      setTahap('tertunda');
    }
  }

  if (tahap === 'tersimpan' || tahap === 'tertunda') {
    return (
      <section className="kartu flex flex-col gap-3.5 p-5">
        <p role="status" className="font-bold">
          {tahap === 'tersimpan'
            ? 'Tersimpan di riwayat.'
            : 'Disimpan di perangkat ini. Akan dikirim saat ada internet.'}
        </p>
        <Tombol jenis="kedua" href="#/riwayat">
          Lihat riwayat
        </Tombol>
      </section>
    );
  }

  return (
    <form onSubmit={simpan} className="kartu flex flex-col gap-3.5 p-5" noValidate>
      <Isian
        label="Nama makanan"
        nilai={nama}
        onUbah={setNama}
        galat={galatNama}
        placeholder="Misalnya tahu putih"
      />
      <Pesan>{galat}</Pesan>
      <Tombol type="submit" disabled={tahap === 'mengirim' || keadaan === 'memuat'}>
        {tahap === 'mengirim' ? 'Menyimpan' : 'Simpan ke riwayat'}
      </Tombol>
    </form>
  );
}
