import { useEffect, useState } from 'react';
import Beranda from './halaman/Beranda.jsx';
import Hasil from './halaman/Hasil.jsx';
import Scan from './halaman/Scan.jsx';
import Menu from './komponen/Menu.jsx';
import { NAMA_PRODUK } from './config.js';

const RUTE_SAH = new Set(['/', '/scan', '/hasil']);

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

  useEffect(() => {
    function sesuaikanRute() {
      const sekarang = bacaRute();
      if (!RUTE_SAH.has(sekarang)) {
        window.location.hash = '#/';
        return;
      }
      setRute(sekarang);
    }

    sesuaikanRute();
    window.addEventListener('hashchange', sesuaikanRute);
    return () => window.removeEventListener('hashchange', sesuaikanRute);
  }, []);

  useEffect(() => {
    window.scrollTo(0, 0);
    const judul = document.querySelector('main h1');
    judul?.focus({ preventScroll: true });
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
                <div className="merek__nama">{NAMA_PRODUK}</div>
              </div>
              <Menu rute={rute} />
            </div>
          </header>
          {rute === '/hasil' ? (
            <Hasil hasil={hasil} />
          ) : (
            <Scan onHasil={setHasil} />
          )}
        </>
      )}
    </div>
  );
}
