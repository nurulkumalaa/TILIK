import { useEffect, useState } from 'react';
import Hasil from './halaman/Hasil.jsx';
import Scan from './halaman/Scan.jsx';

const RUTE_SAH = new Set(['/scan', '/hasil']);

function bacaRute() {
  return window.location.hash.replace(/^#/, '') || '/scan';
}

export default function App() {
  const [rute, setRute] = useState(() => {
    const awal = bacaRute();
    return RUTE_SAH.has(awal) ? awal : '/scan';
  });
  const [hasil, setHasil] = useState(null);

  useEffect(() => {
    function sesuaikanRute() {
      const sekarang = bacaRute();
      if (!RUTE_SAH.has(sekarang)) {
        window.location.hash = '#/scan';
        return;
      }
      setRute(sekarang);
    }

    sesuaikanRute();
    window.addEventListener('hashchange', sesuaikanRute);
    return () => window.removeEventListener('hashchange', sesuaikanRute);
  }, []);

  useEffect(() => {
    const judul = document.querySelector('main h1');
    judul?.focus({ preventScroll: true });
  }, [rute]);

  return rute === '/hasil' ? <Hasil hasil={hasil} /> : <Scan onHasil={setHasil} />;
}
