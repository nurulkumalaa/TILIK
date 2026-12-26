import { useEffect, useRef, useState } from 'react';
import Ikon from './Ikon.jsx';
import Logo from './Logo.jsx';
import { NAMA_PRODUK } from '../config.js';
import { MENU_ATAS } from '../lib/gulir.js';

const MENU_RIWAYAT = { id: 'riwayat', label: 'Riwayat', rute: '/riwayat' };

/** riwayat bernilai benar bila fitur akun tersedia. */
export default function BarAtas({ aktif, riwayat = false }) {
  const daftarRef = useRef(null);
  const [penanda, setPenanda] = useState(null);

  useEffect(() => {
    const daftar = daftarRef.current;
    if (!daftar) return undefined;

    function ukur() {
      const tautan = daftar.querySelector('[aria-current]');
      if (!tautan) return;
      const teks = tautan.firstElementChild;
      setPenanda({
        kiri: tautan.offsetLeft + teks.offsetLeft,
        lebar: teks.offsetWidth,
      });
    }

    ukur();
    // Lebar tulisan berubah saat font selesai dimuat atau layar diputar.
    const pengamat = new ResizeObserver(ukur);
    pengamat.observe(daftar);
    for (const tautan of daftar.querySelectorAll('a')) pengamat.observe(tautan);
    return () => pengamat.disconnect();
  }, [aktif]);

  const diBeranda = aktif === 'beranda';
  const menu = riwayat ? [...MENU_ATAS, MENU_RIWAYAT] : MENU_ATAS;

  return (
    <header
      className={`sticky top-0 z-20 border-b pt-[env(safe-area-inset-top)] transition-colors duration-300 ${diBeranda
          ? 'border-transparent bg-emas-pucat'
          : 'border-garis-pemisah bg-putih/90 backdrop-blur-md'
        }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-[1320px] items-center justify-between gap-2 px-5 lg:px-10">
        <a
          href="#/"
          aria-label={`${NAMA_PRODUK}, ke atas halaman`}
          className="relative flex h-full min-w-11 items-center gap-2.5 text-[22px] font-extrabold text-tinta"
        >
          <Logo />
          <span className="hidden min-[480px]:inline">{NAMA_PRODUK}</span>
          {riwayat && diBeranda && (
            <span
              aria-hidden="true"
              className="absolute bottom-0 left-0 h-[3px] w-7 rounded-t-full bg-hijau-tua md:hidden"
            />
          )}
        </a>
        <nav aria-label="Menu utama" className="h-full">
          <div ref={daftarRef} className="relative flex h-full items-stretch">
            {menu.map(({ id, label, rute }) => (
              <a
                key={id}
                href={`#${rute}`}
                aria-current={aktif === id ? 'location' : undefined}
                // Di HP hanya muat empat butir, jadi Beranda diwakili oleh logo.
                className={`relative ${riwayat && id === 'beranda' ? 'hidden md:flex' : 'flex'} min-w-11 items-center justify-center px-2 text-sm font-semibold transition-colors duration-200 hover:text-tinta md:px-4 md:text-base ${aktif === id ? 'text-hijau-tua' : 'text-tinta-redup'
                  }`}
              >
                {id === 'riwayat' ? (
                  <span className="flex items-center gap-2">
                    <Ikon nama="jam" ukuran={22} />
                    <span className="sr-only md:not-sr-only">{label}</span>
                  </span>
                ) : (
                  <span>{label}</span>
                )}
              </a>
            ))}
            {penanda?.lebar > 0 && (
              <span
                aria-hidden="true"
                className="absolute bottom-0 left-0 h-[3px] rounded-t-full bg-hijau-tua transition-[transform,width] duration-300 ease-out"
                style={{
                  width: `${penanda.lebar}px`,
                  transform: `translateX(${penanda.kiri}px)`,
                }}
              />
            )}
          </div>
        </nav>
      </div>
    </header>
  );
}
