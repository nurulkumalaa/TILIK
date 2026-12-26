import { useEffect, useState } from 'react';

function bacaRute() {
  return window.location.hash.replace(/^#/, '') || '/scan';
}

export default function App() {
  const [rute, setRute] = useState(bacaRute);

  useEffect(() => {
    if (!window.location.hash) {
      window.location.hash = '#/scan';
    }

    const saatUbah = () => setRute(bacaRute());
    window.addEventListener('hashchange', saatUbah);
    return () => window.removeEventListener('hashchange', saatUbah);
  }, []);

  if (rute === '/scan') {
    return (
      <main className="halaman">
        <h1>Foto strip</h1>
      </main>
    );
  }

  return null;
}
