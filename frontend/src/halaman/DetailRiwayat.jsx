import { useEffect, useState } from 'react';
import BlokHasil from '../komponen/BlokHasil.jsx';
import DialogHapus from '../komponen/DialogHapus.jsx';
import DialogNama from '../komponen/DialogNama.jsx';
import HalamanSendiri from '../komponen/HalamanSendiri.jsx';
import Ikon from '../komponen/Ikon.jsx';
import Pesan from '../komponen/Pesan.jsx';
import Tombol from '../komponen/Tombol.jsx';
import kalibrasi from '../data/kalibrasi.json';
import { ambilSatuHasil, hapusHasil, ubahNamaMakanan } from '../data/hasil.js';
import { jam, tanggalLengkap } from '../lib/tanggal.js';

const KEMBALI = { href: '#/riwayat', label: 'Riwayat' };

export default function DetailRiwayat({ id }) {
  const [hasil, setHasil] = useState(undefined);
  const [galat, setGalat] = useState('');
  const [muatKe, setMuatKe] = useState(0);
  const [dialog, setDialog] = useState('');

  useEffect(() => {
    let batal = false;
    ambilSatuHasil(id)
      .then((data) => {
        if (!batal) setHasil(data);
      })
      .catch((kesalahan) => {
        if (!batal) setGalat(kesalahan.message);
      });
    return () => {
      batal = true;
    };
  }, [id, muatKe]);

  function tutup() {
    setDialog('');
  }

  async function ubahNama(makanan) {
    await ubahNamaMakanan(id, makanan);
    setHasil({ ...hasil, makanan });
    tutup();
  }

  async function hapus() {
    await hapusHasil(id);
    window.location.replace('#/riwayat');
  }

  if (!hasil) {
    return (
      <HalamanSendiri judul="Hasil tersimpan" kembali={KEMBALI}>
        {hasil === null && <p>Hasil ini sudah tidak ada di riwayatmu.</p>}
        {hasil === undefined && !galat && <p role="status">Memuat hasil</p>}
        <Pesan>{galat}</Pesan>
        {galat && (
          <Tombol
            jenis="kedua"
            onClick={() => {
              setGalat('');
              setMuatKe((nilai) => nilai + 1);
            }}
          >
            Coba lagi
          </Tombol>
        )}
      </HalamanSendiri>
    );
  }

  // Skala hanya benar untuk versi acuan yang sama dengan saat uji.
  const acuan = hasil.versi === kalibrasi.versi ? kalibrasi.zona : null;

  return (
    <HalamanSendiri
      judul={hasil.makanan}
      keterangan={`${tanggalLengkap(hasil.diujiPada)}, ${jam(hasil.diujiPada)}`}
      kembali={KEMBALI}
      aksi={
        <Tombol
          jenis="kedua"
          ukuran="kecil"
          className="flex-none"
          onClick={() => setDialog('nama')}
        >
          <Ikon nama="ubah" ukuran={18} />
          Ubah nama
        </Tombol>
      }
      samping={
        <Tombol jenis="hapus" ukuran="kecil" onClick={() => setDialog('hapus')}>
          <Ikon nama="hapus" />
          Hapus hasil ini
        </Tombol>
      }
    >
      <BlokHasil nama="Boraks" {...hasil.zona.boraks} titik={acuan?.boraks.titik} />
      <BlokHasil nama="Formalin" {...hasil.zona.formalin} titik={acuan?.formalin.titik} />
      {dialog === 'nama' && (
        <DialogNama awal={hasil.makanan} onSimpan={ubahNama} onTutup={tutup} />
      )}
      {dialog === 'hapus' && (
        <DialogHapus
          judul="Hapus hasil ini?"
          tombol="Hapus hasil"
          onSetuju={hapus}
          onTutup={tutup}
        >
          <p>
            Hasil <strong className="font-bold wrap-anywhere">{hasil.makanan}</strong>{' '}
            akan terhapus dan tidak bisa dikembalikan.
          </p>
        </DialogHapus>
      )}
    </HalamanSendiri>
  );
}
