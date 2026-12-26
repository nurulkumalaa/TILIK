import CaraKerja from '../komponen/CaraKerja.jsx';
import Muncul from '../komponen/Muncul.jsx';
import PasangAplikasi from '../komponen/PasangAplikasi.jsx';
import StripBesar from '../komponen/StripBesar.jsx';
import Tombol from '../komponen/Tombol.jsx';
import { NAMA_PANJANG } from '../config.js';

// Ruang bawah tambahan supaya ekor huruf p tidak terpotong.
const JUDUL_GRADASI =
  '-mb-[0.14em] block w-fit bg-linear-100 from-tinta from-10% via-hijau-tua via-55% to-(--hijau-terang) bg-clip-text pb-[0.14em] text-transparent print:bg-none print:text-tinta';

export default function Beranda() {
  return (
    <section id="beranda" aria-labelledby="judul-beranda">
      <div className="bg-linear-to-b from-emas-pucat from-75% to-transparent">
        <div className="mx-auto flex max-w-[1320px] flex-col pb-7 lg:grid lg:grid-cols-[minmax(590px,1fr)_minmax(0,530px)] lg:items-center lg:pb-0">
          <div className="mx-auto w-full min-w-0 px-5 tab:max-w-[560px] lg:mx-0 lg:max-w-none lg:pt-8 lg:pr-0 lg:pb-16 lg:pl-10">
            <Muncul
              sebagai="p"
              jeda={100}
              className="mt-5 text-sm font-semibold text-tinta-redup lg:mt-0 lg:mb-4 lg:text-base"
            >
              {NAMA_PANJANG}
            </Muncul>
            <h1
              id="judul-beranda"
              className="mt-6 text-pembuka tracking-[-0.03em] lg:mt-0 lg:tracking-[-0.02em]"
              data-judul
              tabIndex={-1}
            >
              <Muncul sebagai="span" dari="kiri" jeda={200} className={JUDUL_GRADASI}>
                Tilik dulu,
              </Muncul>
              <Muncul sebagai="span" dari="kiri" jeda={350} className={JUDUL_GRADASI}>
                {' '}
                baru santap
              </Muncul>
            </h1>
            <Muncul
              sebagai="p"
              jeda={500}
              className="mt-3.5 lg:mt-6 lg:max-w-[460px] lg:text-xl lg:leading-[30px]"
            >
              Tempel strip ke makanan, lalu foto. TILIK membaca perubahan warnanya untuk
              skrining awal boraks dan formalin.
            </Muncul>
            <Muncul
              jeda={650}
              className="mt-6 flex flex-col gap-3 lg:mt-8 lg:flex-row lg:flex-wrap"
            >
              <Tombol className="w-full lg:w-auto lg:px-9" href="#/panduan">
                Mulai uji
                <svg
                  className="panah flex-none"
                  aria-hidden="true"
                  viewBox="0 0 24 24"
                  width="20"
                  height="20"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M5 12 H19 M13 6 L19 12 L13 18" />
                </svg>
              </Tombol>
              <Tombol jenis="kedua" className="w-full lg:w-auto lg:px-6" href="#/scan">
                Strip sudah siap, langsung foto
              </Tombol>
            </Muncul>
          </div>
          <Muncul
            dari="kanan"
            jeda={300}
            className="order-first mx-auto w-full min-w-0 px-5 tab:max-w-[560px] lg:order-none lg:mx-0 lg:max-w-none lg:py-8 lg:pr-10 lg:pl-0"
          >
            <StripBesar />
          </Muncul>
        </div>
      </div>

      <CaraKerja />

      <section className="bagian pt-7 lg:pt-14" aria-labelledby="judul-persiapan">
        <Muncul
          sebagai="h2"
          id="judul-persiapan"
          className="mb-3 text-subjudul lg:mb-6 lg:text-[32px] lg:leading-[38px]"
        >
          Yang perlu disiapkan
        </Muncul>
        <ul className="kartu flex flex-col px-[18px] py-1 lg:flex-row lg:gap-6 lg:rounded-none lg:border-0 lg:bg-transparent lg:p-0 lg:shadow-none">
          <Muncul
            sebagai="li"
            className="flex items-center gap-4 border-b border-garis-pemisah py-3.5 last:border-b-0 lg:flex-1 lg:rounded-panel lg:border lg:bg-putih lg:p-5 lg:shadow-kartu lg:last:border-b"
          >
            <span
              className="flex size-[52px] flex-none items-center justify-center rounded-tombol bg-hijau-pucat"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 32 32"
                width="32"
                height="32"
                fill="none"
                stroke="var(--hijau-tua)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <g transform="rotate(-14 16 16)">
                  <rect
                    x="2.5"
                    y="10"
                    width="27"
                    height="12"
                    rx="2"
                    fill="var(--putih)"
                  />
                  <rect x="6.5" y="13" width="7" height="6" rx="1" fill="var(--emas)" />
                  <rect x="18" y="13" width="7" height="6" rx="1" fill="var(--emas)" />
                </g>
              </svg>
            </span>
            <span>Strip uji yang belum dipakai</span>
          </Muncul>
          <Muncul
            sebagai="li"
            jedaLaptop={150}
            className="flex items-center gap-4 border-b border-garis-pemisah py-3.5 last:border-b-0 lg:flex-1 lg:rounded-panel lg:border lg:bg-putih lg:p-5 lg:shadow-kartu lg:last:border-b"
          >
            <span
              className="flex size-[52px] flex-none items-center justify-center rounded-tombol bg-hijau-pucat"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 32 32"
                width="32"
                height="32"
                fill="none"
                stroke="var(--hijau-tua)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="6.5" width="26" height="19" rx="2.5" fill="var(--putih)" />
                <rect x="7" y="10" width="4.5" height="4.5" rx=".8" />
                <rect
                  x="20.5"
                  y="10"
                  width="4.5"
                  height="4.5"
                  rx=".8"
                  fill="var(--hijau-tua)"
                />
                <rect x="9" y="18" width="4.5" height="4.5" rx=".8" fill="var(--emas)" />
                <rect
                  x="18.5"
                  y="18"
                  width="4.5"
                  height="4.5"
                  rx=".8"
                  fill="var(--emas)"
                />
              </svg>
            </span>
            <span>
              Kartu acuan warna
              <br />
              <a
                className="inline-block py-1.5 font-bold text-hijau-tua underline hover:text-tinta"
                href="/kartu-acuan.svg"
                target="_blank"
                rel="noopener noreferrer"
              >
                Buka kartu untuk dicetak
              </a>
            </span>
          </Muncul>
          <Muncul
            sebagai="li"
            jedaLaptop={300}
            className="flex items-center gap-4 border-b border-garis-pemisah py-3.5 last:border-b-0 lg:flex-1 lg:rounded-panel lg:border lg:bg-putih lg:p-5 lg:shadow-kartu lg:last:border-b"
          >
            <span
              className="flex size-[52px] flex-none items-center justify-center rounded-tombol bg-hijau-pucat"
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 32 32"
                width="32"
                height="32"
                fill="none"
                stroke="var(--hijau-tua)"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 12 L15 7 L28 11 L17 16.5 Z" fill="var(--putih)" />
                <path d="M4 12 L17 16.5 V26 L4 21 Z" fill="var(--emas)" />
                <path d="M28 11 L17 16.5 V26 L28 20 Z" fill="var(--putih)" />
              </svg>
            </span>
            <span>Sepotong kecil makanan, terpisah dari yang akan dimakan</span>
          </Muncul>
        </ul>
      </section>

      <PasangAplikasi />

      <p className="bagian pt-[18px] pb-[22px] text-kecil leading-[21px] text-tinta-redup lg:pt-8 lg:pb-14 lg:text-base lg:leading-6">
        TILIK adalah alat skrining awal. Kepastian hanya dari uji laboratorium.
      </p>
    </section>
  );
}
