import { useEffect, useRef, useState } from 'react';
import Beranda from './halaman/Beranda.jsx';
import Edukasi from './halaman/Edukasi.jsx';
import Hasil from './halaman/Hasil.jsx';
import Panduan from './halaman/Panduan.jsx';
import Scan from './halaman/Scan.jsx';
import Logo from './komponen/Logo.jsx';
import Menu from './komponen/Menu.jsx';
import { NAMA_PRODUK } from './config.js';
import { hapusWaktuTarget } from './lib/timer.js';

const RUTE_SAH = new Set(['/', '/panduan', '/scan', '/hasil', '/edukasi']);

function bacaRute() {
  return window.location.hash.replace(/^#/, '') || '/';
}

function ruteAwal() {
  const awal = bacaRute();
  return RUTE_SAH.has(awal) ? awal : '/';
}

export default function App() {
  const [rute, setRute] = useState(ruteAwal);
  const [hasil, setHasil] = useState(null);
  const pindahHalamanRef = useRef(false);

  useEffect(() => {
    function sesuaikanRute(tandaiPindah) {
      const sekarang = bacaRute();
      if (!RUTE_SAH.has(sekarang)) {
        window.location.hash = '#/';
        return;
      }
      if (tandaiPindah) pindahHalamanRef.current = true;
      setRute(sekarang);
    }

    function saatHashBerubah() {
      sesuaikanRute(true);
    }

    sesuaikanRute(false);
    window.addEventListener('hashchange', saatHashBerubah);
    return () => window.removeEventListener('hashchange', saatHashBerubah);
  }, []);

  useEffect(() => {
    if (!pindahHalamanRef.current) return;
    pindahHalamanRef.current = false;
    window.scrollTo(0, 0);
    const judul = document.querySelector('main h1');
    judul?.focus({ preventScroll: true });
  }, [rute]);

  useEffect(() => {
    if (rute === '/hasil') hapusWaktuTarget();
  }, [rute]);

  return (
    <div className="aplikasi">
      {rute === '/' ? (
        <Beranda />
      ) : (
        <>
          <header className="kepala">
            <div className="kepala__isi">
              <div className="merek">
                <div className="merek__nama">
                  <Logo />
                  <span>{NAMA_PRODUK}</span>
                </div>
              </div>
              <Menu rute={rute} />
            </div>
          </header>
          {rute === '/hasil' ? (
            <Hasil hasil={hasil} />
          ) : rute === '/panduan' ? (
            <Panduan />
          ) : rute === '/edukasi' ? (
            <Edukasi />
          ) : (
            <Scan onHasil={setHasil} />
          )}
        </>
      )}
    </div>
  );
}
