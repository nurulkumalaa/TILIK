import { useEffect, useState } from 'react';
import DialogHapus from '../komponen/DialogHapus.jsx';
import HalamanSendiri from '../komponen/HalamanSendiri.jsx';
import Ikon from '../komponen/Ikon.jsx';
import Isian from '../komponen/Isian.jsx';
import Pesan from '../komponen/Pesan.jsx';
import Tombol from '../komponen/Tombol.jsx';
import { useSesi } from '../data/KonteksSesi.js';
import { milikAkun } from '../data/antrean.js';
import {
  ambilNamaTampilan,
  hapusAkun,
  keluar,
  simpanNamaTampilan,
} from '../data/sesi.js';
import { rapikanNama } from '../lib/validasi.js';

export default function Akun() {
  const { akun } = useSesi();
  const [nama, setNama] = useState(null);
  const [galat, setGalat] = useState('');
  const [tersimpan, setTersimpan] = useState(false);
  const [sibuk, setSibuk] = useState(false);
  const [dialog, setDialog] = useState('');

  useEffect(() => {
    let batal = false;
    ambilNamaTampilan(akun.id)
      .then((isi) => {
        if (!batal) setNama(isi);
      })
      .catch((kesalahan) => {
        if (!batal) setGalat(kesalahan.message);
      });
    return () => {
      batal = true;
    };
  }, [akun.id]);

  async function simpan(peristiwa) {
    peristiwa.preventDefault();
    const rapi = rapikanNama(nama);
    setSibuk(true);
    setGalat('');
    setTersimpan(false);
    try {
      await simpanNamaTampilan(akun.id, rapi);
      setNama(rapi);
      setTersimpan(true);
    } catch (kesalahan) {
      setGalat(kesalahan.message);
    }
    setSibuk(false);
  }

  async function keluarSekarang() {
    await keluar(akun.id);
    window.location.replace('#/');
  }

  async function mintaKeluar() {
    if (milikAkun(akun.id).length) {
      setDialog('keluar');
      return;
    }
    setSibuk(true);
    setGalat('');
    try {
      await keluarSekarang();
    } catch (kesalahan) {
      setGalat(kesalahan.message);
      setSibuk(false);
    }
  }

  async function hapus() {
    await hapusAkun(akun.id);
    window.location.replace('#/');
  }

  return (
    <HalamanSendiri
      judul="Akun"
      keterangan={`Masuk sebagai ${akun.email}`}
      kembali={{ href: '#/riwayat', label: 'Riwayat' }}
    >
      <form onSubmit={simpan} className="kartu flex flex-col gap-3.5 p-5">
        <Isian
          label="Nama tampilan"
          nilai={nama ?? ''}
          disabled={nama === null}
          onUbah={(isi) => {
            setNama(isi);
            setTersimpan(false);
          }}
        />
        <Tombol type="submit" disabled={sibuk || nama === null}>
          Simpan nama
        </Tombol>
        {tersimpan && <p role="status">Nama tersimpan.</p>}
      </form>
      <Pesan>{galat}</Pesan>
      <Tombol jenis="kedua" onClick={mintaKeluar} disabled={sibuk}>
        Keluar
      </Tombol>
      <p className="-mt-1.5 text-kecil text-tinta-redup">
        Riwayatmu tetap tersimpan dan muncul lagi saat kamu masuk.
      </p>
      <section className="mt-3 rounded-panel border border-merah-terang bg-putih p-5">
        <h2 className="text-lg leading-[26px] font-extrabold">Hapus akun</h2>
        <p className="mt-1.5 mb-3.5">
          Akun dan semua riwayat ikut terhapus dan tidak bisa dikembalikan.
        </p>
        <Tombol jenis="hapus" ukuran="kecil" onClick={() => setDialog('hapus')}>
          <Ikon nama="hapus" />
          Hapus akun
        </Tombol>
      </section>
      {dialog === 'keluar' && (
        <DialogHapus
          judul="Ada hasil yang belum terkirim"
          tombol="Keluar dan hapus"
          persetujuan="Saya yakin hasil itu boleh hilang."
          onSetuju={keluarSekarang}
          onTutup={() => setDialog('')}
        >
          <p>
            Kalau keluar sekarang, hasil itu hilang. Sambungkan internet dulu supaya
            terkirim.
          </p>
        </DialogHapus>
      )}
      {dialog === 'hapus' && (
        <DialogHapus
          judul="Hapus akun?"
          tombol="Hapus akun"
          persetujuan="Saya yakin. Akun dan riwayat ini tidak bisa dikembalikan."
          onSetuju={hapus}
          onTutup={() => setDialog('')}
        >
          <p>Akun dan semua riwayatmu akan hilang selamanya.</p>
        </DialogHapus>
      )}
    </HalamanSendiri>
  );
}
