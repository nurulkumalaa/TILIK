import { useEffect, useRef, useState } from 'react';
import BarisRiwayat from '../komponen/BarisRiwayat.jsx';
import DialogHapus from '../komponen/DialogHapus.jsx';
import HalamanSendiri from '../komponen/HalamanSendiri.jsx';
import Ikon from '../komponen/Ikon.jsx';
import Pesan from '../komponen/Pesan.jsx';
import Tombol from '../komponen/Tombol.jsx';
import { useSesi } from '../data/KonteksSesi.js';
import { buang, milikAkun } from '../data/antrean.js';
import { ambilRiwayat, hapusSemuaHasil } from '../data/hasil.js';
import { kelompokkanPerHari } from '../lib/tanggal.js';

function Kosong() {
  return (
    <>
      <svg
        aria-hidden="true"
        viewBox="0 0 350 190"
        className="h-auto w-full rounded-gambar bg-emas-pucat"
      >
        <g transform="translate(75 52) rotate(-8 100 42)">
          <rect
            x="6"
            y="7"
            width="200"
            height="84"
            rx="6"
            fill="color-mix(in srgb, var(--emas) 40%, var(--garis-pemisah))"
          />
          <rect width="200" height="84" rx="6" fill="var(--putih)" />
          <rect x="20" y="16" width="70" height="52" rx="5" fill="var(--strip-boraks)" />
          <rect
            x="110"
            y="16"
            width="70"
            height="52"
            rx="5"
            fill="var(--strip-formalin)"
          />
        </g>
      </svg>
      <div>
        <h2 className="text-subjudul">Belum ada hasil yang disimpan</h2>
        <p className="mt-1.5">
          Setelah uji selesai, beri nama makanannya lalu tekan Simpan ke riwayat.
        </p>
      </div>
      <Tombol href="#/panduan">
        Mulai uji
        <Ikon nama="panah" />
      </Tombol>
    </>
  );
}

function BelumTerkirim({ daftar, onUlang, onBuang }) {
  const [sibuk, setSibuk] = useState(false);

  async function ulang() {
    setSibuk(true);
    await onUlang();
    setSibuk(false);
  }

  return (
    <section>
      <h2 className="mb-2 font-bold text-tinta-redup">Belum terkirim</h2>
      <div className="kartu px-4 pb-4">
        <ul>
          {daftar.map((hasil) => (
            <BarisRiwayat key={hasil.id} hasil={hasil} />
          ))}
        </ul>
        <div className="flex flex-wrap gap-3">
          <Tombol jenis="kedua" ukuran="kecil" onClick={ulang} disabled={sibuk}>
            {sibuk ? 'Mengirim' : 'Coba kirim lagi'}
          </Tombol>
          <Tombol jenis="hapus" ukuran="kecil" onClick={onBuang} disabled={sibuk}>
            Buang
          </Tombol>
        </div>
      </div>
    </section>
  );
}

export default function Riwayat() {
  const { akun, pesan, setPesan, perubahan, kirim } = useSesi();
  const [data, setData] = useState(null);
  const [galat, setGalat] = useState('');
  const [muatKe, setMuatKe] = useState(0);
  const [sibuk, setSibuk] = useState(false);
  const [tanya, setTanya] = useState('');
  const [tertahan, setTertahan] = useState(() => milikAkun(akun.id));
  const pesanRef = useRef(setPesan);

  useEffect(() => {
    let batal = false;
    ambilRiwayat()
      .then((hasil) => {
        if (batal) return;
        setData(hasil);
        setGalat('');
        setTertahan(milikAkun(akun.id));
      })
      .catch((kesalahan) => {
        if (!batal) setGalat(kesalahan.message);
      });
    return () => {
      batal = true;
    };
  }, [akun.id, perubahan, muatKe]);

  // Pesan "tersimpan" cukup terlihat sekali.
  useEffect(() => {
    const hapusPesan = pesanRef.current;
    return () => hapusPesan(null);
  }, []);

  async function muatLagi() {
    setSibuk(true);
    setGalat('');
    try {
      const lanjutan = await ambilRiwayat(data.berikutnya);
      const sudahAda = new Set(data.daftar.map(({ id }) => id));
      setData({
        ...lanjutan,
        daftar: [
          ...data.daftar,
          ...lanjutan.daftar.filter(({ id }) => !sudahAda.has(id)),
        ],
      });
    } catch (kesalahan) {
      setGalat(kesalahan.message);
    }
    setSibuk(false);
  }

  async function kirimUlang() {
    try {
      const laporan = await kirim();
      if (laporan?.pesan) setPesan({ jenis: 'error', isi: laporan.pesan });
      else if (laporan?.terputus) {
        setPesan({ jenis: 'error', isi: 'Belum ada internet. Coba lagi nanti.' });
      }
    } catch {
      setPesan({ jenis: 'error', isi: 'Belum ada internet. Coba lagi nanti.' });
    }
    setTertahan(milikAkun(akun.id));
  }

  async function buangTertahan() {
    const id = new Set(tertahan.map((butir) => butir.id));
    buang((butir) => id.has(butir.id));
    setTertahan([]);
    setPesan(null);
    setTanya('');
  }

  async function hapusSemua() {
    await hapusSemuaHasil(akun.id);
    setPesan(null);
    setTanya('');
    setTertahan([]);
    setData({ daftar: [], berikutnya: 0, jumlah: 0 });
  }

  const adaIsi = Boolean(data?.jumlah);
  const kosong = data && !adaIsi && !tertahan.length;

  return (
    <HalamanSendiri
      judul="Riwayat"
      keterangan={adaIsi ? `${data.jumlah} hasil tersimpan` : ''}
      aksi={
        <Tombol jenis="kedua" ukuran="kecil" className="flex-none" href="#/akun">
          <Ikon nama="orang" />
          Akun
        </Tombol>
      }
      samping={
        adaIsi && (
          <Tombol jenis="hapus" ukuran="kecil" onClick={() => setTanya('semua')}>
            <Ikon nama="hapus" />
            Hapus semua riwayat
          </Tombol>
        )
      }
    >
      {pesan?.jenis === 'berhasil' && (
        <p role="status" className="rounded-2xl bg-emas-pucat px-4 py-3.5 wrap-anywhere">
          {pesan.isi}
        </p>
      )}
      <Pesan>{pesan?.jenis === 'error' ? pesan.isi : ''}</Pesan>
      {tertahan.length > 0 && (
        <BelumTerkirim
          daftar={tertahan}
          onUlang={kirimUlang}
          onBuang={() => setTanya('tertahan')}
        />
      )}
      {!data && !galat && <p role="status">Memuat riwayat</p>}
      {kosong && <Kosong />}
      {adaIsi &&
        kelompokkanPerHari(data.daftar).map(({ hari, isi }) => (
          <section key={hari}>
            <h2 className="mb-2 font-bold text-tinta-redup">{hari}</h2>
            <ul className="kartu px-4">
              {isi.map((hasil) => (
                <BarisRiwayat
                  key={hasil.id}
                  hasil={hasil}
                  href={`#/riwayat/${hasil.id}`}
                />
              ))}
            </ul>
          </section>
        ))}
      <Pesan>{galat}</Pesan>
      {galat && !data && (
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
      {adaIsi && data.berikutnya < data.jumlah && (
        <Tombol jenis="kedua" onClick={muatLagi} disabled={sibuk}>
          {sibuk ? 'Memuat' : 'Tampilkan lebih banyak'}
        </Tombol>
      )}
      {tanya === 'tertahan' && (
        <DialogHapus
          judul="Buang yang belum terkirim?"
          tombol="Buang"
          onSetuju={buangTertahan}
          onTutup={() => setTanya('')}
        >
          <p>{tertahan.length} hasil belum masuk ke akunmu dan akan hilang.</p>
        </DialogHapus>
      )}
      {tanya === 'semua' && (
        <DialogHapus
          judul="Hapus semua riwayat?"
          tombol="Hapus semua"
          onSetuju={hapusSemua}
          onTutup={() => setTanya('')}
        >
          <p>{data.jumlah} hasil akan terhapus dan tidak bisa dikembalikan.</p>
        </DialogHapus>
      )}
    </HalamanSendiri>
  );
}
