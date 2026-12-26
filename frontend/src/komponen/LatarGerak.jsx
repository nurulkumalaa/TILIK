import { useEffect, useRef } from 'react';
import { geserBercak } from '../lib/latar.js';

const BERCAK = [
  {
    kelas: '-left-24 top-0 size-[340px] lg:size-[560px]',
    warna: 'var(--bercak-kuning)',
  },
  {
    kelas: '-right-24 top-[28%] size-[320px] lg:size-[520px]',
    warna: 'var(--bercak-merah-muda)',
  },
  {
    kelas: '-bottom-24 left-[12%] size-[340px] lg:size-[580px]',
    warna: 'var(--bercak-hijau)',
  },
];

/** Bercak warna pucat di belakang halaman, bergerak pelan mengikuti gulir. */
export default function LatarGerak() {
  const wadahRef = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    let bingkai = 0;

    function gerakkan() {
      bingkai = 0;
      [...wadahRef.current.children].forEach((bercak, indeks) => {
        const { x, y } = geserBercak(window.scrollY, indeks, window.innerWidth);
        bercak.style.translate = `${x}px ${y}px`;
      });
    }

    function saatGulir() {
      bingkai ||= window.requestAnimationFrame(gerakkan);
    }

    window.addEventListener('scroll', saatGulir, { passive: true });
    return () => {
      window.cancelAnimationFrame(bingkai);
      window.removeEventListener('scroll', saatGulir);
    };
  }, []);

  return (
    <div
      ref={wadahRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden"
    >
      {BERCAK.map(({ kelas, warna }) => (
        <div key={warna} className={`bercak ${kelas}`} style={{ '--warna': warna }} />
      ))}
    </div>
  );
}
