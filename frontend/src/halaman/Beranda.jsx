import Logo from '../komponen/Logo.jsx';
import Menu from '../komponen/Menu.jsx';
import PasangAplikasi from '../komponen/PasangAplikasi.jsx';
import StripBesar from '../komponen/StripBesar.jsx';
import { NAMA_PANJANG, NAMA_PRODUK } from '../config.js';

export default function Beranda() {
  return (
    <>
      <header className="kepala kepala--beranda">
        <div className="kepala__isi">
          <div className="merek">
            <div className="merek__nama">
              <Logo />
              <span>{NAMA_PRODUK}</span>
            </div>
            <div className="merek__panjang">{NAMA_PANJANG}</div>
          </div>
          <Menu rute="/" />
        </div>
      </header>

      <main>
        <section className="beranda__pembuka" aria-labelledby="judul-beranda">
          <div className="beranda__teks">
            <h1 id="judul-beranda" className="beranda__judul" tabIndex={-1}>
              <span className="beranda__judul-baris">Cek dulu,</span>
              <span className="beranda__judul-baris"> baru santap</span>
            </h1>
            <p className="beranda__kalimat">
              Tempel strip ke makanan, lalu foto. TILIK membaca perubahan warnanya untuk
              skrining awal boraks dan formalin.
            </p>
            <div className="beranda__aksi">
              <a className="tombol tombol--utama" href="#/panduan">
                Mulai uji
                <svg
                  className="tombol__ikon"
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
              </a>
              <a className="tombol tombol--kedua beranda__tombol-kedua" href="#/scan">
                Strip sudah siap, langsung foto
              </a>
            </div>
          </div>
          <div className="beranda__gambar">
            <StripBesar />
          </div>
        </section>

        <section className="persiapan" aria-labelledby="judul-persiapan">
          <h2 id="judul-persiapan" className="persiapan__judul">
            Yang perlu disiapkan
          </h2>
          <ul className="persiapan__daftar">
            <li className="persiapan__item">
              <span className="persiapan__ikon" aria-hidden="true">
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
            </li>
            <li className="persiapan__item">
              <span className="persiapan__ikon" aria-hidden="true">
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
                  <rect
                    x="3"
                    y="6.5"
                    width="26"
                    height="19"
                    rx="2.5"
                    fill="var(--putih)"
                  />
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
                  className="persiapan__tautan"
                  href="/kartu-acuan.svg"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Buka kartu untuk dicetak
                </a>
              </span>
            </li>
            <li className="persiapan__item">
              <span className="persiapan__ikon" aria-hidden="true">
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
            </li>
          </ul>
        </section>

        <PasangAplikasi />

        <p className="beranda__penutup">
          TILIK adalah alat skrining awal. Kepastian hanya dari uji laboratorium.
        </p>
      </main>
    </>
  );
}
