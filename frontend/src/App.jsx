import { useCallback, useEffect, useRef, useState } from 'react';
import Akun from './halaman/Akun.jsx';
import Beranda from './halaman/Beranda.jsx';
import DetailRiwayat from './halaman/DetailRiwayat.jsx';
import Edukasi from './halaman/Edukasi.jsx';
import Hasil from './halaman/Hasil.jsx';
import Masuk from './halaman/Masuk.jsx';
import Panduan from './halaman/Panduan.jsx';
import Privasi from './halaman/Privasi.jsx';
import Riwayat from './halaman/Riwayat.jsx';
import Scan from './halaman/Scan.jsx';
import BarAtas from './komponen/BarAtas.jsx';
import LatarGerak from './komponen/LatarGerak.jsx';
import { useSesi } from './data/KonteksSesi.js';
import {
  BAGIAN,
  bagianAktif,
  bagianDariHash,
  halamanDariHash,
  menuDariBagian,
} from './lib/gulir.js';
import kalibrasi from './data/kalibrasi.json';
import { hapusWaktuTarget } from './lib/timer.js';

const JEDA_SELESAI_GULIR_MS = 140;
const JEDA_MULAI_GULIR_MS = 500;

function gulirKe(id, { halus = true, fokus = true } = {}) {
  const bagian = document.getElementById(id);
  if (!bagian) return;
  const kurangiGerak = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  bagian.scrollIntoView({ behavior: halus && !kurangiGerak ? 'smooth' : 'instant' });
  if (fokus) bagian.querySelector('[data-judul]')?.focus({ preventScroll: true });
}

function gantiAlamat(rute) {
  window.history.replaceState(window.history.state, '', `#${rute}`);
}

// Riwayat, detail, dan akun butuh akun. Selain itu diarahkan ke halaman Masuk.
function HalamanLain({ halaman }) {
  const { keadaan } = useSesi();
  if (halaman.nama === 'privasi') return <Privasi />;
  if (halaman.nama === 'masuk' || keadaan !== 'masuk') return <Masuk />;
  if (halaman.nama === 'akun') return <Akun />;
  if (halaman.nama === 'detail')
    return <DetailRiwayat key={halaman.id} id={halaman.id} />;
  return <Riwayat />;
}

export default function App() {
  const { tersedia, keadaan } = useSesi();
  const [halaman, setHalaman] = useState(() =>
    tersedia ? halamanDariHash(window.location.hash) : null,
  );
  const [aktif, setAktif] = useState('beranda');
  const [hasil, setHasil] = useState(null);
  const [ujiKe, setUjiKe] = useState(0);
  const [fotoKe, setFotoKe] = useState(0);
  const adaHasilRef = useRef(false);
  const diHalamanLainRef = useRef(Boolean(halaman));
  const tujuanRef = useRef(null);
  const jedaRef = useRef(0);

  // Penanda langsung pindah ke tujuan, tidak singgah di bagian yang dilewati.
  const pergiKe = useCallback((id, pilihan) => {
    window.clearTimeout(jedaRef.current);
    tujuanRef.current = id;
    jedaRef.current = window.setTimeout(() => {
      tujuanRef.current = null;
    }, JEDA_MULAI_GULIR_MS);
    setAktif(menuDariBagian(id));
    gulirKe(id, pilihan);
  }, []);

  useEffect(() => {
    let bingkai = 0;

    function perbarui() {
      bingkai = 0;
      if (tujuanRef.current || diHalamanLainRef.current) return;
      const posisi = BAGIAN.flatMap(({ id }) => {
        const elemen = document.getElementById(id);
        return elemen ? [{ id, atas: elemen.getBoundingClientRect().top }] : [];
      });
      const akar = document.documentElement;
      const diUjungBawah =
        window.scrollY > 0 &&
        window.scrollY + window.innerHeight >= akar.scrollHeight - 2;
      setAktif(
        menuDariBagian(bagianAktif(posisi, window.innerHeight * 0.35, diUjungBawah)),
      );
    }

    function saatGulir() {
      if (tujuanRef.current) {
        window.clearTimeout(jedaRef.current);
        jedaRef.current = window.setTimeout(() => {
          tujuanRef.current = null;
        }, JEDA_SELESAI_GULIR_MS);
        return;
      }
      if (bingkai) return;
      bingkai = window.requestAnimationFrame(perbarui);
    }

    perbarui();
    window.addEventListener('scroll', saatGulir, { passive: true });
    window.addEventListener('resize', saatGulir);
    return () => {
      window.cancelAnimationFrame(bingkai);
      window.clearTimeout(jedaRef.current);
      window.removeEventListener('scroll', saatGulir);
      window.removeEventListener('resize', saatGulir);
    };
  }, []);

  useEffect(() => {
    function ikutiAlamat(pilihan) {
      const lain = tersedia ? halamanDariHash(window.location.hash) : null;
      const dariHalamanLain = diHalamanLainRef.current;
      diHalamanLainRef.current = Boolean(lain);
      setHalaman(lain);
      if (lain) return;

      const id = bagianDariHash(window.location.hash, adaHasilRef.current) ?? 'beranda';
      if (!bagianDariHash(window.location.hash)) gantiAlamat('/');
      if (!dariHalamanLain) {
        pergiKe(id, pilihan);
        return;
      }
      // Halaman gulir baru tampil di bingkai berikutnya.
      window.requestAnimationFrame(() => pergiKe(id, { ...pilihan, halus: false }));
    }

    function saatAlamatBerubah() {
      ikutiAlamat();
    }

    // Menekan tautan ke alamat yang sama tidak memicu hashchange.
    function saatKlik(peristiwa) {
      const tautan = peristiwa.target.closest?.('a[href^="#/"]');
      if (!tautan || tautan.hash !== (window.location.hash || '#/')) return;
      peristiwa.preventDefault();
      ikutiAlamat();
    }

    if (!diHalamanLainRef.current && bagianDariHash(window.location.hash) !== 'beranda') {
      ikutiAlamat({ halus: false, fokus: false });
    }
    window.addEventListener('hashchange', saatAlamatBerubah);
    document.addEventListener('click', saatKlik);
    return () => {
      window.removeEventListener('hashchange', saatAlamatBerubah);
      document.removeEventListener('click', saatKlik);
    };
  }, [pergiKe, tersedia]);

  // Halaman lain dimulai dari atas, dengan fokus di judulnya.
  const kunciHalaman = halaman ? `${halaman.nama}-${halaman.id ?? ''}-${keadaan}` : '';
  useEffect(() => {
    if (!kunciHalaman) return;
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.querySelector('#halaman-lain [data-judul]')?.focus({ preventScroll: true });
  }, [kunciHalaman]);

  function terimaHasil(baru) {
    adaHasilRef.current = true;
    hapusWaktuTarget();
    setUjiKe((nilai) => nilai + 1);
    setHasil({ ...baru, versi: kalibrasi.versi, diujiPada: new Date().toISOString() });
    gantiAlamat('/hasil');
    // Menunggu satu bingkai supaya bagian Hasil sudah ada di halaman.
    window.requestAnimationFrame(() => pergiKe('hasil'));
  }

  // Hasil lama tidak boleh tertinggal di bawah foto yang baru.
  function buangHasil() {
    if (!adaHasilRef.current) return;
    adaHasilRef.current = false;
    setHasil(null);
    gantiAlamat('/scan');
  }

  function ujiLagi() {
    buangHasil();
    setFotoKe((nilai) => nilai + 1);
    window.requestAnimationFrame(() => pergiKe('foto'));
  }

  return (
    <>
      <LatarGerak />
      <BarAtas aktif={halaman ? 'riwayat' : aktif} riwayat={tersedia} />
      {/* Isi yang masuk dari samping tidak boleh melebarkan halaman. */}
      <main className="overflow-x-clip">
        {/* Disembunyikan, bukan dilepas, supaya hasil dan timer tidak hilang. */}
        <div hidden={Boolean(halaman)}>
          <Beranda />
          <Panduan key={`panduan-${ujiKe}`} />
          <Scan key={`foto-${fotoKe}`} onHasil={terimaHasil} onBuangHasil={buangHasil} />
          {hasil && <Hasil key={`hasil-${ujiKe}`} hasil={hasil} onUjiLagi={ujiLagi} />}
          <Edukasi />
        </div>
        {halaman && (
          <div id="halaman-lain">
            <HalamanLain halaman={halaman} />
          </div>
        )}
      </main>
    </>
  );
}
