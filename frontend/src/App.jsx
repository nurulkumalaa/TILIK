import { useEffect } from 'react';
import Scan from './halaman/Scan.jsx';

function bacaRute() {
  return window.location.hash.replace(/^#/, '') || '/scan';
}

function arahkanKeScan() {
  if (bacaRute() !== '/scan') {
    window.location.hash = '#/scan';
  }
}

export default function App() {
  useEffect(() => {
    arahkanKeScan();
    window.addEventListener('hashchange', arahkanKeScan);
    return () => window.removeEventListener('hashchange', arahkanKeScan);
  }, []);

  return <Scan />;
}
