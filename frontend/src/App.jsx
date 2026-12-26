import { useCallback, useEffect, useRef, useState } from 'react';
import Beranda from './halaman/Beranda.jsx';
import Edukasi from './halaman/Edukasi.jsx';
import Hasil from './halaman/Hasil.jsx';
import Panduan from './halaman/Panduan.jsx';
import Scan from './halaman/Scan.jsx';
import BarAtas from './komponen/BarAtas.jsx';
import { BAGIAN, bagianAktif, bagianDariHash, menuDariBagian } from './lib/gulir.js';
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

export default function App() {
  const [aktif, setAktif] = useState('beranda');
  const [hasil, setHasil] = useState(null);
  const [ujiKe, setUjiKe] = useState(0);
  const [fotoKe, setFotoKe] = useState(0);
  const adaHasilRef = useRef(false);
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
      if (tujuanRef.current) return;
      const posisi = BAGIAN.flatMap(({ id }) => {
        const elemen = document.getElementById(id);
        return elemen ? [{ id, atas: elemen.getBoundingClientRect().top }] : [];
      });
      const akar = document.documentElement;
      const diUjungBawah =
        window.scrollY > 0 && window.scrollY + window.innerHeight >= akar.scrollHeight - 2;
      setAktif(menuDariBagian(bagianAktif(posisi, window.innerHeight * 0.35, diUjungBawah)));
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
      const id = bagianDariHash(window.location.hash, adaHasilRef.current);
      if (!id) gantiAlamat('/');
      pergiKe(id ?? 'beranda', pilihan);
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

    if (bagianDariHash(window.location.hash) !== 'beranda') {
      ikutiAlamat({ halus: false, fokus: false });
    }
    window.addEventListener('hashchange', saatAlamatBerubah);
    document.addEventListener('click', saatKlik);
    return () => {
      window.removeEventListener('hashchange', saatAlamatBerubah);
      document.removeEventListener('click', saatKlik);
    };
  }, [pergiKe]);

  function terimaHasil(baru) {
    adaHasilRef.current = true;
    hapusWaktuTarget();
    setUjiKe((nilai) => nilai + 1);
    setHasil(baru);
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
      <BarAtas aktif={aktif} />
      <main>
        <Beranda />
        <Panduan key={`panduan-${ujiKe}`} />
        <Scan key={`foto-${fotoKe}`} onHasil={terimaHasil} onBuangHasil={buangHasil} />
        {hasil && <Hasil hasil={hasil} onUjiLagi={ujiLagi} />}
        <Edukasi />
      </main>
    </>
  );
}
